/**
 * @local/dsh-session-date-folders
 *
 * 给每个会话一个专属文件夹，并把该会话生成的文件收进去。
 *
 * 两种机制配合，覆盖“相对路径写入”和“绝对路径 / shell 写入”两类情况：
 *
 * 1) 首次用内置 write/edit/apply_patch 写文件时：在会话原本的工作区根目录下
 *    创建 `<工作区>/<名字>/`，把会话的工作目录切到它，并让这一次调用重试，于是
 *    后续相对路径写入都落在该文件夹里。
 *
 * 2) 每个回合结束时（agent/turn-stopping）：扫描工作区根目录（仅顶层文件），
 *    把本会话期间新产生、且落在文件夹之外的“产物类”文件（图片/视频/音频/
 *    文档等）移动到会话文件夹里。
 *
 * 为什么需要第 2 种：很多生成类工具（无界画布导出、ffmpeg、脚本）会用绝对
 * 路径或 `pwsh Copy-Item $ws\...` 直接把文件写到工作区根目录。`tools/pre-execute`
 * 只能 allow/deny，不能改写参数；工作目录的切换也管不到绝对路径。只有在回合
 * 结束时按“文件系统事实”回收，才能真正把它们收回文件夹。放在回合结束而不是
 * 每步之后，是为了让同一个回合内的预览 / present 仍能读到原路径。
 *
 * 文件夹命名可配置：日期时间戳（默认）或会话标题；标题为空时退回日期戳。
 */

import { mkdir, readdir, stat, rename, copyFile, unlink, readFile, writeFile, rm, rmdir } from 'node:fs/promises'
import { resolve as resolvePath, dirname, join, basename, extname } from 'node:path'
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'

/**
 * 从运行中的 DSH 安装里解析 schemastery。bundle 是从工作区 link 过来的，
 * 直接 import 解析不到；schemastery 在 DSH CLI 包的 node_modules 里。尝试多个
 * 锚点，因为不同启动方式环境不同。都失败时 Config 为 undefined，插件仍按
 * 原始 config.naming 以 date 默认工作。
 */
function loadSchemastery() {
  const anchors = []
  if (process.env.DSH_INSTALL_DIR) anchors.push(join(process.env.DSH_INSTALL_DIR, 'package.json'))
  try {
    anchors.push(join(dirname(process.execPath), 'resources', 'app.asar', 'dsh', 'node_modules', '@deepseek-ai', 'dsh', 'package.json'))
  } catch {}
  for (const anchor of anchors) {
    try {
      const mod = createRequire(anchor)('@deepseek-ai/schemastery')
      const z = mod.default ?? mod
      if (z && typeof z.object === 'function') return z
    } catch {}
  }
  return undefined
}

const z = loadSchemastery()

// ── 偏好（完成提示音 + 分叉会话折叠关系）────────────────────────────────────
// 存在 DSH_HOME/storage 下，跨端口/重启保留（localStorage 会随端口变化）。
const SOUND_VALUES = ['off', 'ding', 'dingdong', 'chime', 'pop', 'opencode', 'bell', 'marimba', 'bubble', 'success', 'soft']
const RUN_EFFECTS = ['off', 'marquee', 'breath', 'flow', 'neon', 'rainbow']

function prefsPath() {
  const home = process.env.DSH_HOME || join(process.env.USERPROFILE || process.cwd(), '.dsh')
  return join(home, 'storage', 'session-date-folders-prefs.json')
}

function normalizePrefs(raw) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  const sound = SOUND_VALUES.includes(src.sound) ? src.sound : 'chime'
  const volumeRaw = Number(src.volume)
  const volume = Number.isFinite(volumeRaw) ? Math.max(0, Math.min(1, volumeRaw)) : 0.8
  const deleteFolderOnDelete = src.deleteFolderOnDelete === true
  const runEffect = RUN_EFFECTS.includes(src.runEffect) ? src.runEffect : 'marquee'
  const doneDotColor = typeof src.doneDotColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(src.doneDotColor) ? src.doneDotColor : '#22c55e'
  const folders = {}
  if (src.folders && typeof src.folders === 'object' && !Array.isArray(src.folders)) {
    for (const [sessionId, folder] of Object.entries(src.folders)) {
      if (typeof sessionId === 'string' && sessionId !== '' && typeof folder === 'string' && folder !== '') folders[sessionId] = folder
    }
  }
  const links = {}
  if (src.links && typeof src.links === 'object' && !Array.isArray(src.links)) {
    for (const [parentId, children] of Object.entries(src.links)) {
      if (typeof parentId !== 'string' || parentId === '' || !Array.isArray(children)) continue
      const list = [...new Set(children.filter((c) => typeof c === 'string' && c !== '' && c !== parentId))]
      if (list.length > 0) links[parentId] = list
    }
  }
  const collapsed = {}
  if (src.collapsed && typeof src.collapsed === 'object' && !Array.isArray(src.collapsed)) {
    for (const [parentId, value] of Object.entries(src.collapsed)) {
      if (typeof parentId === 'string' && parentId !== '' && value === true) collapsed[parentId] = true
    }
  }
  return { sound, volume, deleteFolderOnDelete, runEffect, doneDotColor, folders, links, collapsed }
}

let prefsCache = null

async function loadPrefs() {
  if (prefsCache) return prefsCache
  try {
    const raw = await readFile(prefsPath(), 'utf8')
    prefsCache = normalizePrefs(JSON.parse(raw))
  } catch {
    prefsCache = normalizePrefs({})
  }
  return prefsCache
}

async function savePrefs() {
  const file = prefsPath()
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(prefsCache, null, 2), 'utf8')
  return prefsCache
}

/** 记住某个会话对应的文件夹（用于「删除会话时同时删除文件夹」）。 */
async function rememberFolder(sessionId, folder) {
  const id = String(sessionId ?? '')
  if (!id || typeof folder !== 'string' || folder === '') return
  try {
    const prefs = await loadPrefs()
    if (prefs.folders[id] === folder) return
    prefs.folders[id] = folder
    await savePrefs()
  } catch { /* ignore */ }
}

/** 会话日志目录是否还存在（区分“会话被删除”与“Host 关闭”。 */
async function sessionLogDirExists(sessionId) {
  const home = process.env.DSH_HOME || join(process.env.USERPROFILE || process.cwd(), '.dsh')
  const root = join(home, 'sessions')
  let dirs
  try { dirs = await readdir(root, { withFileTypes: true }) } catch { return false }
  for (const d of dirs) {
    if (!d.isDirectory()) continue
    try {
      const st = await stat(join(root, d.name, String(sessionId)))
      if (st.isDirectory()) return true
    } catch { /* continue */ }
  }
  return false
}

/** 内置的“写文件”工具：用工作目录切换 + 重试来归位。 */
const FILE_WRITING_TOOLS = new Set(['write', 'edit', 'apply_patch'])

/**
 * 回收时认可的“产物类”扩展名。只收这些，绝不碰代码 / 配置（.js/.ts/.json…），
 * 以免把正在开发的项目文件搬走。
 */
const OUTPUT_EXTENSIONS = new Set([
  // 图片
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp', '.tif', '.tiff', '.avif', '.svg', '.ico',
  // 视频
  '.mp4', '.webm', '.mov', '.mkv', '.avi', '.m4v',
  // 音频
  '.mp3', '.wav', '.flac', '.ogg', '.m4a', '.aac',
  // 文档 / 字幕 / 压缩
  '.pdf', '.docx', '.doc', '.pptx', '.ppt', '.xlsx', '.xls', '.csv',
  '.srt', '.ass', '.vtt', '.zip',
  // 3D
  '.glb', '.gltf', '.obj', '.ply', '.stl', '.fbx',
])

/**
 * DSH services used by the plugin.
 *
 * `sessions` is required since DSH 0.3: the public `Agent` is now only
 * `{ readonly id }` (it no longer carries `.session`), so the Session object is
 * looked up through `ctx.sessions.get(agent.id)`.
 */
export const inject = ['tools', 'workingDirectory', 'sessions']

/** 本地时间戳，例如 2026-11-25-19-37-04。 */
function stamp(date) {
  const p = (n) => String(n).padStart(2, '0')
  return (
    `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}` +
    `-${p(date.getHours())}-${p(date.getMinutes())}-${p(date.getSeconds())}`
  )
}

/**
 * 把会话标题变成一个安全的目录名：去掉路径分隔符与 Windows 禁用字符、去掉首尾
 * 点和空格、限制长度。无可用内容时返回 ''。
 */
export function sanitizeFolderName(title) {
  if (typeof title !== 'string') return ''
  let name = title
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/[<>:"/\\|?*]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[.\s]+|[.\s]+$/g, '')
  if (name.length > 80) name = name.slice(0, 80).replace(/[.\s]+$/g, '')
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(name)) name = name + '_'
  return name
}

/** 按配置的命名方式得到基础文件夹名；退回日期戳。 */
export function baseName(naming, ctx, session) {
  if (naming === 'title') {
    try {
      const titleService = ctx.get('sessionTitle')
      const snapshot = titleService?.get?.(session)
      const safe = sanitizeFolderName(snapshot?.title)
      if (safe.length > 0) return safe
    } catch {
      // 退回日期戳
    }
  }
  return stamp(new Date())
}

/** 如果 parent/base 已存在，追加 -2、-3… 返回一个尚不存在的路径（不创建）。 */
async function uniquePath(parent, base) {
  let candidate = resolvePath(parent, base)
  for (let i = 2; ; i++) {
    try {
      await stat(candidate)
      candidate = resolvePath(parent, `${base}-${i}`)
    } catch {
      return candidate
    }
  }
}

/** 在 parent 下创建目录（若 base 已存在则加 -2、-3…），返回最终路径。 */
async function uniqueFolder(parent, base) {
  const candidate = await uniquePath(parent, base)
  await mkdir(candidate)
  return candidate
}

/** 返回一个 parent 下尚不存在的路径（追加 -2、-3…），不创建。 */
async function pathIfFree(parent, base) {
  let candidate = resolvePath(parent, base)
  for (let i = 2; ; i++) {
    try {
      await stat(candidate)
      candidate = resolvePath(parent, `${base}-${i}`)
    } catch {
      return candidate
    }
  }
}

/** 提取文件夹名的日期前缀，例如 `2026-12-10-13-21-28` 或 `2026-12-10`。没有则返回 ''。 */
function datePrefixOf(name) {
  const m = /^(\d{4}-\d{2}-\d{2}(?:-\d{2}-\d{2}-\d{2})?)/.exec(String(name || ''))
  return m ? m[1] : ''
}

/**
 * 把一个文件夹名拆成「日期」和「文字名字」两部分，兼容两种顺序：
 *   日期在前 `2026-12-10-13-21-28-红木香` / 文字在前 `红木香-2026-12-10-13-21-28`
 * 返回 { prefix, namePart }；识别不到日期时 prefix 为 ''、namePart 即整个名字。
 */
function parseFolderName(raw) {
  const name = String(raw || '')
  const DATE = '(\\d{4}-\\d{2}-\\d{2}(?:-\\d{2}-\\d{2}-\\d{2})?)'
  let m = new RegExp('^' + DATE + '[-_\\s]?(.*)$').exec(name)
  if (m) return { prefix: m[1], namePart: (m[2] || '').replace(/^[-_\s]+|[-_\s]+$/g, '') }
  m = new RegExp('^(.*?)[-_\\s]?' + DATE + '$').exec(name)
  if (m) return { prefix: m[2], namePart: (m[1] || '').replace(/^[-_\s]+|[-_\s]+$/g, '') }
  return { prefix: '', namePart: name }
}

/** 用「名字 + 日期」拼出文件夹名（日期在后）；任一部分为空时优雅退化。 */
function composeFolderName(namePart, prefix) {
  const safe = sanitizeFolderName(String(namePart || ''))
  if (safe && prefix) return `${safe}-${prefix}`
  if (safe) return safe
  return prefix || ''
}

/** 在操作系统的文件管理器里打开一个文件夹（Windows 资源管理器 / macOS Finder / Linux）。 */
function openFolderInOs(folder) {
  const cmd = process.platform === 'win32' ? 'explorer.exe'
    : process.platform === 'darwin' ? 'open' : 'xdg-open'
  const child = spawn(cmd, [folder], { detached: true, stdio: 'ignore' })
  child.on('error', () => {})
  child.unref()
}

/**
 * 把 source 放进 folder：move=true 移动，false 复制。名字冲突时加 -1/-2…
 * 返回目标路径，或在无法放置时返回 null。
 */
async function placeFile(folder, source, move) {
  const original = basename(source)
  const ext = extname(original)
  const stem = ext === '' ? original : original.slice(0, original.length - ext.length) || 'file'
  for (let i = 1; i < 10_000; i++) {
    const name = i === 1 ? original : `${stem}-${i}${ext}`
    const target = join(folder, name)
    try {
      await stat(target)
      continue // 已存在，换下一个名字
    } catch {
      // 目标不存在，可放入
    }
    if (move) {
      try {
        await rename(source, target)
      } catch (error) {
        if (error && error.code === 'EXDEV') {
          await copyFile(source, target)
          await unlink(source)
        } else {
          throw error
        }
      }
    } else {
      await copyFile(source, target)
    }
    return target
  }
  return null
}

/** 插件设置（可在设置页 / 插件页修改）。 */
export const Config = z
  ? z.object({
      naming: z
        .union([z.const('date'), z.const('title')])
        .default('date')
        .description('How to name each Session folder: a date-time stamp, or the Session title.'),
      strategy: z
        .union([z.const('move'), z.const('copy')])
        .default('move')
        .description('Move generated files into the folder (move) or keep a copy (copy).'),
      sweepRoot: z
        .boolean()
        .default(true)
        .description('On turn end, move newly generated media/document files from the workspace root into the Session folder.'),
    })
  : undefined

export function apply(ctx, config) {
  const naming = (config && config.naming) === 'title' ? 'title' : 'date'
  const strategy = (config && config.strategy) === 'copy' ? 'copy' : 'move'
  const sweepRoot = config == null || config.sweepRoot !== false

  // 本进程内已重定向的会话（真正的持久事实是 workspace-root/change 事件；
  // 这里只为关闭同一回合内并发写文件的竞态）。
  const redirected = new WeakSet()
  // 每个会话已回收的源路径，避免重复处理。
  const swept = new WeakMap()
  // 后台权威的运行状态快照：由 SessionController 的 api-session/status 事件更新。
  const runningSessions = new Map()
  // 级联删除分叉子会话时的去重表，避免多个 removed 监听同时处理同一子会话。
  const deletingSessions = new Set()
  try {
    ctx.on('api-session/status', (sessionId, running) => {
      const id = String(sessionId ?? '')
      if (!id) return
      if (running === true) runningSessions.set(id, true)
      else runningSessions.delete(id)
    }, { global: true })
  } catch (e) { /* ignore */ }

  ctx.logger?.info?.(`session-date-folders: plugin activated (naming=${naming}, strategy=${strategy})`)

  /** 会话的原始工作区根目录（header.cwd），没有则 null。 */
  function originalRoot(session) {
    const cwd = session?.header?.cwd
    return typeof cwd === 'string' && cwd !== '' ? cwd : null
  }

  /**
   * 取 agent 对应的 Session。
   *
   * DSH 0.3 起公开的 `Agent` 只有 `id`，不再挂 `.session`；Session 要经
   * `ctx.sessions.get(agent.id)` 查。这里同时兼容 0.2（`agent.session` 还在）与
   * 0.3，避免升级后又回退时两边都能跑。
   */
  function sessionOf(agent) {
    if (!agent) return undefined
    if (agent.session) return agent.session
    const id = agent.id
    if (id === undefined || id === null) return undefined
    try {
      const sessions = ctx.get('sessions')
      if (sessions && typeof sessions.get === 'function') return sessions.get(id)
    } catch {
      // 没有 sessions 服务时只能返回 undefined
    }
    return undefined
  }

  /** 是否子会话（不单独建文件夹）。 */
  function isSubagent(session) {
    const header = session?.header || {}
    return header.origin === 'subagent' || header.parentSession || Number(header.delegationDepth ?? 0) > 0
  }

  /**
   * 确保会话已有文件夹并返回它；没有则创建并把工作目录切进去。没有原始根目录或
   * 出错时返回 null。已被切到别处（本插件文件夹或 worktree）则沿用当前目录。
   */
  async function ensureFolder(agent, session) {
    const root = originalRoot(session)
    if (!root) return null
    const current = ctx.workingDirectory.get(session)
    if (current && resolvePath(current) !== resolvePath(root)) return current

    const folder = await uniqueFolder(root, baseName(naming, ctx, session))
    await ctx.workingDirectory.set(agent, folder)
    redirected.add(session)
    await rememberFolder(session.id, folder)
    ctx.logger?.info?.(`session-date-folders: Session ${String(session.id)} now writes in ${folder}`)
    return folder
  }

  /**
   * 回合结束时清理空会话文件夹：如果本会话文件夹里什么都没留下，就删除空文件夹、
   * 把工作目录退回工作区根目录并清掉映射；以后真有内容产出时再重新新建。
   */
  async function cleanupEmptySessionFolder(agent, session) {
    try {
      const root = originalRoot(session)
      if (!root) return
      const current = ctx.workingDirectory.get(session)
      if (!current || resolvePath(current) === resolvePath(root)) return
      let entries
      try { entries = await readdir(current) } catch { return }
      if (entries.length > 0) return
      await rmdir(current)
      await ctx.workingDirectory.set(agent, root)
      try { redirected.delete(session) } catch { /* ignore */ }
      const prefs = await loadPrefs()
      if (prefs.folders && prefs.folders[session.id]) {
        delete prefs.folders[session.id]
        await savePrefs()
      }
      ctx.logger?.info?.(`session-date-folders: 会话 ${String(session.id)} 本回合未产出内容，已移除空文件夹 ${current} 并退回工作区根目录`)
    } catch (error) {
      ctx.logger?.warn?.(`session-date-folders: 清理空文件夹失败：${String(error && error.message ? error.message : error)}`)
    }
  }

  /**
   * 回合结束回收：把工作区根目录顶层、本会话期间新产生的“产物类”文件放进会话
   * 文件夹。只扫顶层文件、不递归，绝不碰代码/配置，也不碰别的会话子目录。
   */
  async function sweepOutputs(agent, session) {
    if (!sweepRoot) return
    const root = originalRoot(session)
    if (!root) return

    const created = Number(session?.header?.createdAt) || 0
    const floor = created > 0 ? created - 5000 : 0 // 容忍一点时钟误差，同时排除历史旧文件

    let done = swept.get(session)
    if (!done) { done = new Set(); swept.set(session, done) }

    // 先扫描工作区根目录顶层，挑出候选产物（不递归、只认产物扩展名、只认本会话新文件）。
    let entries
    try {
      entries = await readdir(root, { withFileTypes: true })
    } catch {
      return
    }
    const candidates = []
    for (const entry of entries) {
      if (!entry.isFile()) continue
      const name = entry.name
      const ext = extname(name).toLowerCase()
      if (!OUTPUT_EXTENSIONS.has(ext)) continue
      const source = join(root, name)
      if (done.has(source)) continue
      let info
      try {
        info = await stat(source)
      } catch {
        continue
      }
      if (!info.isFile()) continue
      if (floor > 0 && info.mtimeMs < floor) continue // 会话之前的旧文件不动
      candidates.push(source)
    }

    // 没有任何候选：不创建文件夹（“从未产出文件的会话不建空目录”）。
    if (candidates.length === 0) return

    // 有候选才确保文件夹存在（没有就建并把工作目录切进去）。
    const folder = await ensureFolder(agent, session)
    if (!folder) return
    if (resolvePath(folder) === resolvePath(root)) return

    let moved = 0
    for (const source of candidates) {
      try {
        const target = await placeFile(folder, source, strategy === 'move')
        if (target) { done.add(source); moved++ }
      } catch (error) {
        ctx.logger?.warn?.(`session-date-folders: 回收 ${basename(source)} 失败：${String(error && error.message ? error.message : error)}`)
      }
    }
    if (moved > 0) {
      ctx.logger?.info?.(`session-date-folders: Session ${String(session.id)} 回收了 ${moved} 个产物到 ${folder}`)
    }
  }

  /**
   * 定位会话当前文件夹：只对“已打开（有活 agent）且已有文件夹”的会话有效。
   * 这样重命名后能同步更新持久化的工作目录（workspace-root/change）。
   */
  function locateSessionFolder(sessionId) {
    let agents
    try { agents = ctx.get('agents') } catch { agents = undefined }
    const agent = agents && typeof agents.get === 'function' ? agents.get(String(sessionId)) : undefined
    const session = sessionOf(agent)
    if (!agent || !session) return { ok: false, error: '请先打开这个会话（右键操作需要会话处于打开状态）。' }
    const root = originalRoot(session)
    const folder = ctx.workingDirectory.get(session)
    if (!root || !folder || resolvePath(folder) === resolvePath(root)) {
      return { ok: false, error: '这个会话还没有生成文件夹。' }
    }
    void rememberFolder(session.id, folder)
    return { ok: true, agent, session, folder }
  }

  /** 返回当前文件夹信息，供客户端预填输入框：{ folder, datePrefix, namePart }。 */
  function folderInfo(sessionId) {
    const located = locateSessionFolder(sessionId)
    if (located.ok === false) return located
    const current = basename(located.folder)
    const parsed = parseFolderName(current)
    return { ok: true, folder: current, datePrefix: parsed.prefix, namePart: parsed.namePart }
  }

  /**
   * 重命名会话当前文件夹：名字在前、日期在后（日期保留不变）。
   * 仅对“已打开且已有文件夹”的会话生效。
   */
  async function renameSessionFolder(sessionId, rawName) {
    const located = locateSessionFolder(sessionId)
    if (located.ok === false) return located
    const { agent, session, folder } = located
    const current = basename(folder)
    const parsed = parseFolderName(current)
    const nextBase = composeFolderName(rawName, parsed.prefix)
    if (!nextBase) return { ok: false, error: '名字不能为空。' }
    if (nextBase === current) return { ok: true, folder, unchanged: true }
    const parent = dirname(folder)
    const target = await pathIfFree(parent, nextBase)
    await rename(folder, target)
    await ctx.workingDirectory.set(agent, target)
    await rememberFolder(session.id, target)
    ctx.logger?.info?.(`session-date-folders: 会话 ${String(session.id)} 文件夹改名为 ${target}`)
    return { ok: true, folder: target, name: basename(target) }
  }

  /** 在资源管理器里打开该会话的文件夹。 */
  /** 从现有会话文件夹名（<日期>-<名字>）或日期戳推出会话日期前缀。 */
  function datePrefixFromFolderName(name) {
    const m = /^(\d{4}-\d{2}-\d{2}-\d{2}-\d{2}-\d{2})(?:-|$)/.exec(String(name || ''))
    return m ? m[1] : null
  }
  /** 由会话创建时间生成与新建文件夹一致的日期前缀（本地时间）。 */
  function datePrefixFromCreatedAt(createdAt) {
    const ms = Number(createdAt)
    if (!Number.isFinite(ms) || ms <= 0) return null
    const d = new Date(ms)
    const p = (n) => String(n).padStart(2, '0')
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + '-' + p(d.getMinutes()) + '-' + p(d.getSeconds())
  }
  /** 在工作区根目录下查找属于该会话的日期文件夹：按日期前缀或已存映射匹配。 */
  async function findSessionFolderUnderRoot(root, datePrefix, knownFolder) {
    if (!root) return null
    let names = []
    try {
      const entries = await readdir(root, { withFileTypes: true })
      for (const e of entries) if (e.isDirectory()) names.push(e.name)
    } catch { return null }
    if (datePrefix) {
      for (const n of names) if (n === datePrefix) return join(root, n)
      for (const n of names) if (n.startsWith(datePrefix + '-')) return join(root, n)
    }
    if (knownFolder) {
      const base = basename(knownFolder)
      for (const n of names) if (n === base || n.startsWith(base + '-')) return join(root, n)
      for (const n of names) {
        const prefix = datePrefixFromFolderName(n)
        if (prefix && knownFolder.includes(prefix)) return join(root, n)
      }
    }
    return null
  }
  /**
   * 解析会话要打开的文件夹：
   * 1) 会话当前工作目录已经切到自己的日期文件夹（非根目录）→ 打开它；
   * 2) 已存文件夹映射（存在则用）；
   * 3) 工作区根目录下已存在属于本会话的日期文件夹（按会话日期/映射名匹配）；
   * 4) 都没有时：若会话有工作区根目录，新建该会话的日期文件夹再打开（进入会话文件夹内部）。
   */
  async function resolveOpenFolder(sessionId) {
    const id = String(sessionId ?? '')
    if (!id) return { ok: false, error: '无效的会话' }
    let agent
    try { agent = ctx.get('agents')?.get?.(id) } catch { agent = undefined }
    const session = sessionOf(agent)
    let root = null
    let current = null
    let createdAt = 0
    if (agent && session) {
      root = originalRoot(session)
      current = ctx.workingDirectory.get(session)
      createdAt = Number(session?.header?.createdAt) || 0
      if (root && current && resolvePath(current) !== resolvePath(root)) return { ok: true, folder: current }
    }
    const prefs = await loadPrefs()
    const known = prefs.folders[id] || null
    if (known) {
      try { if ((await stat(known)).isDirectory()) return { ok: true, folder: known } } catch { /* ignore */ }
    }
    if (!root) {
      try {
        const persist = ctx.get('sessionPersistence')
        if (persist && typeof persist.stat === 'function') {
          const snap = await persist.stat(id)
          const h = snap && snap.header
          if (h) {
            if (typeof h.cwd === 'string' && h.cwd !== '') root = h.cwd
            createdAt = createdAt || Number(h.createdAt) || 0
          }
        }
      } catch { /* ignore */ }
    }
    if (root) {
      const datePrefix = createdAt ? datePrefixFromCreatedAt(createdAt) : null
      const existing = await findSessionFolderUnderRoot(root, datePrefix, known)
      if (existing) return { ok: true, folder: existing }
      if (datePrefix) {
        try {
          const folder = await uniqueFolder(root, datePrefix)
          return { ok: true, folder: folder }
        } catch { /* ignore */ }
      }
      return { ok: true, folder: root }
    }
    if (current) return { ok: true, folder: current }
    return { ok: false, error: '找不到这个会话的文件夹。' }
  }

  async function openSessionFolder(sessionId) {
    const resolved = await resolveOpenFolder(sessionId)
    if (resolved.ok === false) return resolved
    openFolderInOs(resolved.folder)
    ctx.logger?.info?.(`session-date-folders: 打开文件夹 ${resolved.folder}`)
    return { ok: true, folder: resolved.folder }
  }

  /** 仅删除该会话在磁盘上的文件夹（会话保留）。 */
  async function deleteSessionFolder(sessionId) {
    const id = String(sessionId ?? '')
    if (!id) return { ok: false, error: '无效的会话' }
    let agent
    try { agent = ctx.get('agents')?.get?.(id) } catch { agent = undefined }
    const session = sessionOf(agent)
    let folder = null
    let root = null
    if (agent && session) {
      root = originalRoot(session)
      const cur = ctx.workingDirectory.get(session)
      if (root && cur && resolvePath(cur) !== resolvePath(root)) folder = cur
    }
    if (!folder) {
      const prefs = await loadPrefs()
      folder = prefs.folders[id] || null
    }
    if (!folder) return { ok: false, error: '这个会话没有可删除的文件夹。' }
    if (root && resolvePath(folder) === resolvePath(root)) return { ok: false, error: '不会删除工作区根目录。' }
    const prefs = await loadPrefs()
    try {
      const st = await stat(folder)
      if (!st.isDirectory()) return { ok: false, error: '目标不是文件夹。' }
      await rm(folder, { recursive: true, force: true })
    } catch (error) {
      if (!(error && error.code === 'ENOENT')) {
        return { ok: false, error: String(error && error.message ? error.message : error) }
      }
    }
    // 如果会话还活着并指向被删掉的文件夹，把工作目录退回原工作区根目录。
    if (agent && session && root) {
      try {
        const cur = ctx.workingDirectory.get(session)
        if (cur && resolvePath(cur) === resolvePath(folder)) await ctx.workingDirectory.set(agent, root)
      } catch { /* ignore */ }
    }
    if (prefs.folders[id]) {
      delete prefs.folders[id]
      await savePrefs()
    }
    ctx.logger?.info?.(`session-date-folders: 已删除会话 ${id} 的文件夹 ${folder}`)
    return { ok: true, folder }
  }

  /**
   * 倒回至某条消息之前：用 sessionController.fork 在目标消息的 seq 前截断，
   * 生成一个只包含该消息之前历史的新会话（DSH 0.3 已移除官方 rewind）。
   */
  async function rewindToMessage(sessionId, messageId) {
    const sid = String(sessionId ?? '')
    const mid = String(messageId ?? '')
    if (!sid || !mid) return { ok: false, error: '无效的会话或消息' }
    let session
    try { session = ctx.get('sessions')?.get?.(sid) } catch { session = undefined }
    if (!session) return { ok: false, error: '请先打开这个会话。' }
    let events = []
    try { events = session.snapshotEvents ? session.snapshotEvents() : (session.events || []) } catch { events = [] }
    let targetSeq = -1
    for (const ev of events) {
      if (!ev || typeof ev.seq !== 'number') continue
      if (ev.type === 'user/message' && ev.data && ev.data.id === mid) { targetSeq = ev.seq; break }
      if (ev.type === 'assistant/message' && ev.data && ev.data.message && ev.data.message.id === mid) { targetSeq = ev.seq; break }
    }
    if (targetSeq < 0) return { ok: false, error: '没有找到这条消息。' }
    if (targetSeq === 0) return { ok: false, error: '不能倒回到第一条消息之前。' }
    const atSeq = targetSeq - 1
    const controller = ctx.get('sessionController')
    if (!controller || typeof controller.fork !== 'function') {
      return { ok: false, error: '当前环境不支持倒回（缺少 sessionController）。' }
    }
    let result
    try {
      result = await controller.fork({ sessionId: sid, atSeq })
    } catch (error) {
      return { ok: false, error: String(error && error.message ? error.message : error) }
    }
    const childId = result && result.sessionId
    if (!childId) return { ok: false, error: '倒回失败。' }
    ctx.logger?.info?.(`session-date-folders: 倒回会话 ${sid} 至 seq ${atSeq} -> ${childId}`)
    return { ok: true, sessionId: childId, sourceSessionId: sid, atSeq }
  }

  /** 从某条消息处分叉：包含该消息（截断到该消息的 seq）生成新会话。 */
  async function forkFromMessage(sessionId, messageId) {
    const sid = String(sessionId ?? '')
    const mid = String(messageId ?? '')
    if (!sid || !mid) return { ok: false, error: '无效的会话或消息' }
    let session
    try { session = ctx.get('sessions')?.get?.(sid) } catch { session = undefined }
    if (!session) return { ok: false, error: '请先打开这个会话。' }
    let events = []
    try { events = session.snapshotEvents ? session.snapshotEvents() : (session.events || []) } catch { events = [] }
    let targetSeq = -1
    for (const ev of events) {
      if (!ev || typeof ev.seq !== 'number') continue
      if (ev.type === 'user/message' && ev.data && ev.data.id === mid) { targetSeq = ev.seq; break }
      if (ev.type === 'assistant/message' && ev.data && ev.data.message && ev.data.message.id === mid) { targetSeq = ev.seq; break }
    }
    if (targetSeq < 0) return { ok: false, error: '没有找到这条消息。' }
    const controller = ctx.get('sessionController')
    if (!controller || typeof controller.fork !== 'function') {
      return { ok: false, error: '当前环境不支持分叉（缺少 sessionController）。' }
    }
    let result
    try {
      result = await controller.fork({ sessionId: sid, atSeq: targetSeq })
    } catch (error) {
      return { ok: false, error: String(error && error.message ? error.message : error) }
    }
    const childId = result && result.sessionId
    if (!childId) return { ok: false, error: '分叉失败。' }
    ctx.logger?.info?.(`session-date-folders: 从消息 seq ${targetSeq} 分叉会话 ${sid} -> ${childId}`)
    return { ok: true, sessionId: childId, sourceSessionId: sid, atSeq: targetSeq }
  }

  // ── 偏好操作：提示音 / 分叉会话折叠 ─────────────────────────────────────
  async function prefsGet() {
    const prefs = await loadPrefs()
    let pruned = false
    for (const [sid, folder] of Object.entries(prefs.folders || {})) {
      let ok = false
      try { ok = (await stat(folder)).isDirectory() } catch { ok = false }
      if (!ok) { delete prefs.folders[sid]; pruned = true }
    }
    if (pruned) await savePrefs()
    return { ok: true, ...prefs }
  }

  async function soundSet(value) {
    if (!SOUND_VALUES.includes(value)) return { ok: false, error: '未知的提示音' }
    const prefs = await loadPrefs()
    prefs.sound = value
    await savePrefs()
    return { ok: true, ...prefs }
  }

  async function runEffectSet(value) {
    if (!RUN_EFFECTS.includes(value)) return { ok: false, error: '未知的运行效果' }
    const prefs = await loadPrefs()
    prefs.runEffect = value
    await savePrefs()
    return { ok: true, ...prefs }
  }

  async function dotColorSet(value) {
    if (typeof value !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(value)) return { ok: false, error: '无效的颜色' }
    const prefs = await loadPrefs()
    prefs.doneDotColor = value
    await savePrefs()
    return { ok: true, ...prefs }
  }

  async function volumeSet(value) {
    const v = Number(value)
    if (!Number.isFinite(v)) return { ok: false, error: '无效的音量' }
    const prefs = await loadPrefs()
    prefs.volume = Math.max(0, Math.min(1, v))
    await savePrefs()
    return { ok: true, ...prefs }
  }

  async function deleteFolderSet(value) {
    const prefs = await loadPrefs()
    prefs.deleteFolderOnDelete = value === true
    await savePrefs()
    return { ok: true, ...prefs }
  }

  async function forkLinkAdd(parentId, childId) {
    if (typeof parentId !== 'string' || parentId === '' || typeof childId !== 'string' || childId === '' || parentId === childId) {
      return { ok: false, error: '无效的分叉会话' }
    }
    const prefs = await loadPrefs()
    // child 只能归属一个父会话
    for (const [pid, kids] of Object.entries(prefs.links)) {
      if (pid === parentId) continue
      const next = kids.filter((k) => k !== childId)
      if (next.length > 0) prefs.links[pid] = next
      else delete prefs.links[pid]
    }
    const list = prefs.links[parentId] ? [...prefs.links[parentId]] : []
    if (!list.includes(childId)) list.push(childId)
    prefs.links[parentId] = list
    // 新分叉默认展开，嵌套显示在父会话下方（点箭头可收起）
    delete prefs.collapsed[parentId]
    await savePrefs()
    return { ok: true, ...prefs }
  }

  async function forkToggle(parentId, collapsed) {
    if (typeof parentId !== 'string' || parentId === '') return { ok: false, error: '无效的会话' }
    const prefs = await loadPrefs()
    if (collapsed) prefs.collapsed[parentId] = true
    else delete prefs.collapsed[parentId]
    await savePrefs()
    return { ok: true, ...prefs }
  }

  // ── 0) HTTP 接口：客户端右键菜单调用它（重命名文件夹 / 打开会话文件夹） ───
  ctx.inject(['webServer'], (scope) => {
    const sendJson = (res, status, payload) => {
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify(payload))
    }
    const readBody = (req) => new Promise((resolve) => {
      const chunks = []
      let size = 0
      req.on('data', (c) => {
        const buf = Buffer.isBuffer(c) ? c : Buffer.from(String(c))
        size += buf.length
        if (size > 1_000_000) { resolve(''); try { req.destroy() } catch {} return }
        chunks.push(buf)
      })
      req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
      req.on('error', () => resolve(''))
    })
    scope.effect(() => scope.webServer.register({
      kind: 'exact',
      path: '/session-date-folders/api',
      auth: 'anonymous',
      handler: async (req, res) => {
        try {
          if (String(req.method || 'POST').toUpperCase() !== 'POST') { sendJson(res, 405, { ok: false, error: 'method not allowed' }); return }
          if (String(req.headers['x-dsh-plugin'] || '') !== 'session-date-folders') { sendJson(res, 403, { ok: false, error: 'missing plugin header' }); return }
          const body = JSON.parse((await readBody(req)) || '{}')
          let result
          if (body.op === 'info') result = folderInfo(body.sessionId)
          else if (body.op === 'rename') result = await renameSessionFolder(body.sessionId, body.name)
          else if (body.op === 'open') result = openSessionFolder(body.sessionId)
          else if (body.op === 'delete-folder') result = await deleteSessionFolder(body.sessionId)
          else if (body.op === 'rewind') result = await rewindToMessage(body.sessionId, body.messageId)
          else if (body.op === 'fork-here') result = await forkFromMessage(body.sessionId, body.messageId)
          else if (body.op === 'prefs-get') result = await prefsGet()
          else if (body.op === 'running-get') result = { ok: true, running: [...runningSessions.keys()] }
          else if (body.op === 'sound-set') result = await soundSet(body.value)
          else if (body.op === 'run-effect-set') result = await runEffectSet(body.value)
          else if (body.op === 'dot-color-set') result = await dotColorSet(body.value)
          else if (body.op === 'volume-set') result = await volumeSet(body.value)
          else if (body.op === 'delete-folder-set') result = await deleteFolderSet(body.value === true)
          else if (body.op === 'fork-link-add') result = await forkLinkAdd(body.parentId, body.childId)
          else if (body.op === 'fork-toggle') result = await forkToggle(body.parentId, body.collapsed === true)
          else { sendJson(res, 400, { ok: false, error: 'unknown op' }); return }
          sendJson(res, result.ok === false ? 400 : 200, result)
        } catch (error) {
          sendJson(res, 500, { ok: false, error: String(error && error.message ? error.message : error) })
        }
      },
    }), 'session-date-folders: rename api route')
  })

  // ── 1) 首次内置写文件：切换到会话文件夹并让本次调用重试 ──────────────────
  ctx.on('tools/pre-execute', async (exec, next) => {
    try {
      const name = exec.name
      const agent = exec.agent
      if (!agent || !FILE_WRITING_TOOLS.has(name)) return next()

      const session = sessionOf(agent)
      if (!session) return next()

      const root = originalRoot(session)
      const current = ctx.workingDirectory.get(session)
      // 已被切到别处（例如恢复的会话、或已被本插件切过）——不再新建第二个文件夹。
      if (root === null || (current && resolvePath(current) !== resolvePath(root))) {
        redirected.add(session)
        return next()
      }

      const folder = await uniqueFolder(root, baseName(naming, ctx, session))
      await ctx.workingDirectory.set(agent, folder)
      redirected.add(session)
      await rememberFolder(session.id, folder)

      ctx.logger?.info?.(`session-date-folders: Session ${String(session.id)} now writes in ${folder}`)
      return {
        kind: 'deny',
        reason:
          `This Session's files belong in ${JSON.stringify(folder)}, which is now its working directory. ` +
          `Retry the ${name} call with the same relative file path (or an absolute path inside that folder) ` +
          `so the file is created there.`,
      }
    } catch (error) {
      ctx.logger?.warn?.(`session-date-folders: ${String(error && error.message ? error.message : error)}`)
      return next()
    }
  }, { prepend: true })

  // ── 2) 回合结束：把绝对路径 / shell 写进根目录的产物收回会话文件夹 ─────────
  ctx.on('agent/turn-stopping', async (payload) => {
    try {
      const agent = payload && payload.agent
      const session = sessionOf(agent)
      if (!agent || !session) return
      if (isSubagent(session)) return // 子会话不单独建文件夹
      await sweepOutputs(agent, session)
      await cleanupEmptySessionFolder(agent, session)
    } catch (error) {
      ctx.logger?.warn?.(`session-date-folders: 回合结束回收失败：${String(error && error.message ? error.message : error)}`)
    }
  })

  // 已有文件夹的会话（打开时）也记住映射，供删除时清理。
  ctx.on('agent/created', async (payload) => {
    try {
      const agent = payload && payload.agent
      const session = sessionOf(agent)
      if (!session) return
      const root = originalRoot(session)
      const folder = ctx.workingDirectory.get(session)
      if (root && folder && resolvePath(folder) !== resolvePath(root)) await rememberFolder(session.id, folder)
    } catch { /* ignore */ }
  })

  /** 彻底删除一个分叉子会话：先归档，再调用 dsh-plugin-tool-management 的 history-delete；失败时尝试回收站接口。 */
  async function deleteSessionCompletely(sessionId) {
    let archived = false
    try {
      const reg = ctx.get('workspaceRegistry')
      if (reg && typeof reg.archiveSession === 'function') {
        try { await reg.archiveSession(sessionId, { stopActivity: true }); archived = true } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
    const web = ctx.get('webServer')
    let origin = null
    try { origin = web && typeof web.getOrigin === 'function' ? web.getOrigin() : null } catch (e) { origin = null }
    if (!origin) return false
    const base = String(origin).replace(/\/+$/, '')
    // 1) dsh-plugin-tool-management API: history-delete (仅允许已归档会话)
    try {
      const res = await fetch(base + '/dsh-plugin-tool-management/api', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-dsh-plugin': 'dsh-plugin-tool-management' },
        body: JSON.stringify({ op: 'history-delete', args: { sessionId } }),
      })
      let data = null
      try { data = await res.json() } catch { /* ignore */ }
      if (res.ok && data && data.ok === true) return true
      ctx.logger?.warn?.('session-date-folders: tool-management 删除 ' + sessionId + ' 返回 HTTP ' + res.status + ' ' + JSON.stringify(data))
    } catch (error) {
      ctx.logger?.warn?.('session-date-folders: 调用 tool-management 删除 ' + sessionId + ' 失败：' + String(error && error.message ? error.message : error))
    }
    // 2) fallback: dsh-archive-trash moveToTrash
    try {
      const res = await fetch(base + '/dsh-archive-trash', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'delete', sessionIds: [sessionId] }),
      })
      let data = null
      try { data = await res.json() } catch { /* ignore */ }
      if (res.ok && data && data.ok !== false) return true
    } catch (error) { /* ignore */ }
    return archived
  }

  // 删除会话（真正从磁盘删除）时：级联删除分叉后代、按设置删文件夹，并清理链接。
  // 注意：api-session/removed 也会因会话从内存卸载（关闭窗口/切换）触发，
  // 所以必须等一会儿并确认会话日志目录确实已消失，才当作“已删除”。
  ctx.on('api-session/removed', async (sessionId) => {
    try {
      const id = String(sessionId ?? '')
      if (!id) return
      const prefs = await loadPrefs()
      const descendants = []
      const seen = new Set([id])
      const collect = (pid) => {
        for (const cid of (prefs.links[pid] || [])) {
          if (seen.has(cid)) continue
          seen.add(cid)
          descendants.push(cid)
          collect(cid)
        }
      }
      collect(id)
      const hasFolder = !!prefs.folders[id]
      const needsCheck = descendants.length > 0 || hasFolder || !!prefs.links[id] || !!prefs.collapsed[id]
      if (!needsCheck) return
      await new Promise((resolve) => setTimeout(resolve, 250))
      const stillExists = await sessionLogDirExists(id)
      if (stillExists) return // 只是卸载/归档，不是删除
      // 级联删除分叉后代
      for (const cid of descendants) {
        if (deletingSessions.has(cid)) continue
        let exists = true
        try { exists = await sessionLogDirExists(cid) } catch (e) { exists = true }
        if (!exists) continue
        deletingSessions.add(cid)
        try {
          const ok = await deleteSessionCompletely(cid)
          if (!ok) ctx.logger?.warn?.('session-date-folders: 级联删除分叉子会话 ' + cid + ' 未完成')
        } finally {
          setTimeout(() => { try { deletingSessions.delete(cid) } catch { /* ignore */ } }, 2500)
        }
      }
      let changed = false
      const folder = prefs.folders[id]
      if (folder) {
        if (prefs.deleteFolderOnDelete) {
          try {
            await rm(folder, { recursive: true, force: true })
            ctx.logger?.info?.('session-date-folders: 会话 ' + id + ' 已删除，同时删除文件夹 ' + folder)
          } catch (error) {
            ctx.logger?.warn?.('session-date-folders: 删除文件夹 ' + folder + ' 失败：' + String(error && error.message ? error.message : error))
          }
        }
        delete prefs.folders[id]
        changed = true
      }
      // 清理父/子链接与折叠状态
      for (const [pid, kids] of Object.entries(prefs.links)) {
        if (pid === id) { delete prefs.links[pid]; changed = true; continue }
        const next = kids.filter((k) => k !== id)
        if (next.length !== kids.length) {
          if (next.length > 0) prefs.links[pid] = next
          else delete prefs.links[pid]
          changed = true
        }
      }
      if (prefs.collapsed[id]) { delete prefs.collapsed[id]; changed = true }
      if (changed) await savePrefs()
    } catch (error) {
      ctx.logger?.warn?.('session-date-folders: 处理会话删除失败：' + String(error && error.message ? error.message : error))
    }
  })
}
