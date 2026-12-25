window.__ModuleLoader__.load({
  id: '@local/dsh-session-date-folders',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    // The Host settings namespace for this bundle's row. DSH 0.3 uses the row id
    // (`session-date-folders`); older builds used the profile entry id. Try both.
    const NAMESPACE_CANDIDATES = ['session-date-folders', 'include:session-date-folders']
    const VALUE_PATH = 'naming'

    // Shared copy. Kept inline so the client half has no extra files.
    const T = {
      navLabel: '会话文件夹设置',
      sectionTitle: '会话文件夹设置',
      sectionDesc: '每个会话第一次保存文件时，自动为它建一个文件夹，把该会话生成的文件放进去。这里设置文件夹的命名方式、删除行为与通知音。',
      panelTitle: '会话文件夹命名方式',
      panelIntro:
        '每个会话第一次保存文件时，会自动建一个文件夹来放它的文件。下面选择文件夹用什么名字。',
      helpDate: '用会话第一次写文件时的本地日期和时间命名，例如 2026-11-25-19-37-04，一个会话一个文件夹，不会重名。',
      helpTitle: '用会话的标题命名，例如「修好登录跳转」，更方便辨认。标题为空时会自动退回按日期命名。',
      helpLimit: '从未写文件的会话不会创建空文件夹；如果两个会话名字相同，后一个会自动加上 -2、-3 区分。',
      cardTitle: '新建文件夹的名字',
      dateLabel: '按日期时间',
      dateExample: '例如 2026-11-25-19-37-04',
      titleLabel: '按会话标题',
      titleExample: '例如「修好登录跳转」',
      saving: '正在保存…',
      saved: '已保存 ✓',
      failed: '保存失败，请稍后再试',
      readOnly: '此设置当前为只读，无法从界面修改。',
      loading: '正在读取设置…',
      unavailable: '设置服务未连接到本页面，请在「插件」页面打开本插件来修改。',
      current: '当前：',
      menuRename: '重命名文件夹',
      menuOpenFolder: '打开会话文件夹',
      menuOpenFail: '打开文件夹失败',
      menuByTitle: '用会话标题命名',
      menuCustom: '自定义命名…',
      menuClearTitle: '取消标题命名（只保留日期）',
      menuFail: '重命名文件夹失败',
      menuCleanup: '删除与清理',
      menuDeleteSession: '删除会话（移到回收站）',
      menuPurgeSession: '彻底删除会话（不可恢复）',
      menuDeleteSessionFolder: '彻底删除会话并删除文件夹',
      menuDeleteFolderOnly: '仅删除会话文件夹',
      menuDeleteFail: '删除失败',
      rewindTitle: '倒回至此处',
      rewindHint: '倒回至此处\n将此消息及其后的所有内容从对话中移除。',
      rewindConfirm: '倒回至此处？\n将此消息及其后的所有内容从对话中移除。',
      rewindFail: '倒回失败',
      dlgTitle: '重命名会话文件夹',
      dlgIntro: '给这个会话的文件夹起个名字。日期会自动保留在名字后面，例如「名字-日期」。',
      dlgNameLabel: '文件夹名字',
      dlgPlaceholder: '输入名字，或点下面用会话标题',
      dlgUseTitle: '用会话标题',
      dlgPreviewPrefix: '将改为：',
      dlgConfirm: '重命名',
      dlgCancel: '取消',
      dlgBusy: '正在重命名…',
      dlgEmpty: '名字不能为空',
      dlgFail: '重命名失败',
      tabFolder: '文件夹',
      tabSound: '会话通知音',
      tabFx: '运行动效',
      soundTitle: '会话通知音',
      soundIntro: '任何会话回复结束（回合完成）时播放通知音。选一个喜欢的，可点「试听」。',
      volumeLabel: '音量',
      deleteTitle: '删除会话时同时删除文件夹',
      deleteDesc: '开启后，在会话里删除（移到回收站/彻底删除）该会话时，同时删除它在磁盘上的文件夹。默认关闭。',
      soundOff: '关闭',
      soundDing: '叮',
      soundDingDong: '叮咚',
      soundChime: '悦耳',
      soundPop: '水滴',
      soundTest: '试听',
      soundOpenCode: 'OpenCode 风格',
      soundBell: '铃音',
      soundMarimba: '木琴',
      soundBubble: '气泡',
      soundSuccess: '完成',
      soundSoft: '轻柔',
      fxTitle: '会话运行中动效',
      fxIntro: '会话正在回复运行时，在会话标题下方显示动效；回复结束后动效停止，并在末尾显示一个小铃铛（颜色可自定义，仅未查看的已完成会话显示）。官方自带的转圈保留。',
      fxOff: '关闭',
      fxMarquee: '跑马灯',
      fxBreath: '呼吸灯',
      fxFlow: '流光',
      fxNeon: '霓虹',
      fxRainbow: '彩虹',
      dotLabel: '结束铃铛颜色',
      dotHint: '会话回复结束且未查看时，末尾显示这个小铃铛。',
      fxPreview: '结束铃铛预览',
      fxPreviewTitle: '效果预览',
      forkHereTitle: '分叉会话',
      forkHereHint: '从此消息分叉会话\n以这条消息为起点创建一个新会话。',
      forkHereConfirm: '从此消息分叉会话？\n将基于这条消息及之前的内容创建一个新会话。',
      forkHereFail: '分叉失败',
      forkTitle: '分叉会话折叠',
      forkDesc: '在会话上点「分叉会话」后，分叉出来的会话会缩进显示在原会话下面（后面标记 fork），可以点箭头展开/收起。新分叉默认展开显示。',
      forkExpand: '展开分叉会话',
      forkCollapse: '折叠分叉会话',
      forkMenuExpand: '展开分叉会话',
      forkMenuCollapse: '折叠分叉会话',
    }

    const SOUND_OPTIONS = [
      ['off', '🔇', 'soundOff'],
      ['opencode', '🧑‍💻', 'soundOpenCode'],
      ['ding', '🔔', 'soundDing'],
      ['dingdong', '🎐', 'soundDingDong'],
      ['chime', '✨', 'soundChime'],
      ['bell', '🔔', 'soundBell'],
      ['marimba', '🪵', 'soundMarimba'],
      ['bubble', '🫧', 'soundBubble'],
      ['success', '🎉', 'soundSuccess'],
      ['soft', '🌙', 'soundSoft'],
      ['pop', '💧', 'soundPop'],
    ]
    const FX_OPTIONS = [
      ['off', '⏹️', 'fxOff'],
      ['marquee', '✨', 'fxMarquee'],
      ['breath', '🌙', 'fxBreath'],
      ['flow', '🌊', 'fxFlow'],
      ['neon', '💡', 'fxNeon'],
      ['rainbow', '🌈', 'fxRainbow'],
    ]
    let workspaceApi = null
    const runState = { running: new Set(), unread: new Set() }
    let refreshRunEffects = null
    let runningPollerStarted = false

    // Single shared transition handler for running effects / bell / sound.
    function applyRunningState(sessionId, isRunning) {
      const id = String(sessionId)
      if (!id || (isRunning !== true && isRunning !== false)) return
      const wasRunning = runState.running.has(id)
      if (isRunning) runState.running.add(id)
      else runState.running.delete(id)
      if (wasRunning === isRunning) return
      if (!isRunning) {
        // Immediate DOM cleanup so the bar vanishes even if a scheduled apply is delayed.
        try {
          const rows = document.querySelectorAll('[data-row-key="session:' + id + '"]')
          for (const row of rows) {
            for (const ch of Array.from(row.children)) {
              if (ch.getAttribute && ch.getAttribute('data-sdf-fx') === 'bar') ch.remove()
            }
          }
        } catch (e) { /* ignore */ }
      }
      try { if (refreshRunEffects) refreshRunEffects() } catch (e) { /* ignore */ }
      if (wasRunning && isRunning === false) {
        try {
          const snd = prefsStore.get().sound
          if (snd && snd !== 'off') playSound(snd)
        } catch (e) { /* ignore */ }
      }
    }

    // Host-authoritative running poller: api running snapshot beats every other source.
    function installRunningPoller() {
      if (runningPollerStarted) return
      runningPollerStarted = true
      let pollTick = 0
      const pollRunning = async () => {
        pollTick += 1
        if (pollTick % 5 === 0) { try { refreshPrefsQuiet() } catch (e) { /* ignore */ } }
        try {
          const data = await postApi({ op: 'running-get' })
          if (!data || !Array.isArray(data.running)) return
          const hostSet = new Set(data.running.map(String))
          for (const id of hostSet) {
            if (!runState.running.has(id)) applyRunningState(id, true)
          }
          for (const id of Array.from(runState.running)) {
            if (!hostSet.has(id)) applyRunningState(id, false)
          }
        } catch (e) { /* ignore */ }
      }
      try {
        pollRunning()
        const timer = setInterval(pollRunning, 400)
        if (typeof window !== 'undefined' && window.addEventListener) {
          window.addEventListener('beforeunload', () => { try { clearInterval(timer) } catch (e) { /* ignore */ } })
        }
      } catch (e) { /* ignore */ }
    }

    // ── Tiny shared store for the rename dialog (module-scoped) ────────────
    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        get: () => state,
        set(next) { state = next; listeners.forEach((f) => f()) },
        subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
      }
    }
    const renameDialog = createStore({
      open: false, sessionId: '', title: '', datePrefix: '', name: '', busy: false, error: '',
    })
    function useRenameDialog() {
      const [, force] = React.useState(0)
      React.useEffect(() => renameDialog.subscribe(() => force((x) => x + 1)), [])
      return renameDialog.get()
    }
    const API_URL = '/session-date-folders/api'
    function postApi(payload) {
      return fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-dsh-plugin': 'session-date-folders' },
        body: JSON.stringify(payload),
      }).then(async (res) => {
        let data = {}
        try { data = await res.json() } catch (e) { /* ignore */ }
        if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || ('HTTP ' + (res && res.status)))
        return data
      })
    }
    function withTimeout(promise, ms, label) {
      return new Promise((resolve, reject) => {
        let done = false
        const timer = setTimeout(() => {
          if (done) return
          done = true
          reject(new Error((label || '����') + '��ʱ'))
        }, ms)
        Promise.resolve(promise).then((v) => { if (done) return; done = true; clearTimeout(timer); resolve(v) }, (e) => { if (done) return; done = true; clearTimeout(timer); reject(e) })
      })
    }

    function bellSvg(color, size) {
      const s = size || 14
      return h('svg', {
        width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: color,
        strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
        style: { display: 'block', filter: 'drop-shadow(0 0 4px ' + color + ')' },
      },
        h('path', { d: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9' }),
        h('path', { d: 'M13.73 21a2 2 0 0 1-3.46 0' }))
    }

    function previewName(name, prefix) {
      const n = String(name || '').trim()
      if (n && prefix) return `${n}-${prefix}`
      return n || prefix || ''
    }
    async function openRenameDialog(sessionId, title) {
      const info = await postApi({ op: 'info', sessionId })
      renameDialog.set({
        open: true, sessionId,
        title: title || '',
        datePrefix: info.datePrefix || '',
        name: info.namePart || title || '',
        busy: false, error: '',
      })
    }

    // ── Preferences: completion sound + fork-fold links + delete behaviour ──
    const prefsStore = createStore({ loaded: false, sound: 'chime', volume: 0.8, deleteFolderOnDelete: false, runEffect: 'marquee', doneDotColor: '#22c55e', links: {}, collapsed: {} })
    function applyPrefs(data) {
      if (!data) return
      prefsStore.set({
        loaded: true,
        sound: data.sound || 'chime',
        volume: typeof data.volume === 'number' ? data.volume : 0.8,
        deleteFolderOnDelete: data.deleteFolderOnDelete === true,
        runEffect: data.runEffect || 'marquee',
        doneDotColor: typeof data.doneDotColor === 'string' ? data.doneDotColor : '#22c55e',
        links: data.links || {},
        collapsed: data.collapsed || {},
      })
    }
    async function refreshPrefs() {
      try { applyPrefs(await postApi({ op: 'prefs-get' })) } catch (e) { /* ignore */ }
    }
    async function refreshPrefsQuiet() {
      try { applyPrefs(await withTimeout(postApi({ op: 'prefs-get' }), 5000, 'ˢ������')) } catch (e) { /* ignore */ }
    }
    function usePrefs() {
      const [, force] = React.useState(0)
      React.useEffect(() => prefsStore.subscribe(() => force((x) => x + 1)), [])
      return prefsStore.get()
    }
    async function toggleFork(parentId, collapsed) {
      try { applyPrefs(await postApi({ op: 'fork-toggle', parentId, collapsed })) } catch (e) { /* ignore */ }
    }

    // 用 HTMLAudio + 内联 WAV 播放（比 WebAudio 更稳，音量直接可控）
    const SOUND_SEGMENTS = {
      ding: [[880, 0, 0.35]],
      dingdong: [[784, 0, 0.25], [587, 0.18, 0.45]],
      chime: [[523.25, 0, 0.35], [659.25, 0.12, 0.35], [783.99, 0.24, 0.6]],
      pop: [[600, 0, 0.15], [900, 0.06, 0.2]],
      opencode: [
        [659.25, 0, 0.16, { gain: 0.5, decay: 7, harmonics: [[2, 0.25], [3, 0.08]] }],
        [987.77, 0.12, 0.5, { gain: 0.55, decay: 4.5, harmonics: [[2, 0.22], [4, 0.06]] }],
      ],
      bell: [[1046.5, 0, 0.6, { gain: 0.5, decay: 3.5, harmonics: [[2.01, 0.4], [3, 0.2], [4.2, 0.1], [5.4, 0.05]] }]],
      marimba: [
        [392, 0, 0.35, { gain: 0.55, decay: 8, harmonics: [[4, 0.3], [9, 0.1]] }],
        [523.25, 0.12, 0.4, { gain: 0.5, decay: 7, harmonics: [[4, 0.25]] }],
      ],
      bubble: [
        [600, 0, 0.09, { gain: 0.5, decay: 10 }],
        [800, 0.07, 0.09, { gain: 0.5, decay: 10 }],
        [1150, 0.14, 0.18, { gain: 0.45, decay: 8 }],
      ],
      success: [
        [523.25, 0, 0.22, { gain: 0.45, decay: 6 }],
        [659.25, 0.1, 0.22, { gain: 0.45, decay: 6 }],
        [783.99, 0.2, 0.5, { gain: 0.5, decay: 4.5, harmonics: [[2, 0.15]] }],
      ],
      soft: [
        [440, 0, 0.3, { gain: 0.35, decay: 5 }],
        [554.37, 0.18, 0.4, { gain: 0.35, decay: 5 }],
      ],
    }
    const soundUrlCache = {}
    function makeToneWav(segments) {
      const sampleRate = 44100
      const total = (segments && segments.length ? Math.max(...segments.map((s) => s[1] + s[2])) : 0.02) + 0.05
      const len = Math.floor(total * sampleRate)
      const data = new Float32Array(len)
      for (const seg of segments) {
        const [freq, start, dur, opts] = seg
        const o = opts || {}
        const gain = o.gain ?? 0.6
        const decay = o.decay ?? 5
        const harmonics = o.harmonics || null
        const s0 = Math.floor(start * sampleRate)
        const n = Math.floor(dur * sampleRate)
        for (let i = 0; i < n && s0 + i < len; i++) {
          const t = i / sampleRate
          const env = Math.min(1, i / (sampleRate * 0.008)) * Math.exp(-t * decay)
          let sample = Math.sin(2 * Math.PI * freq * t)
          if (harmonics) {
            for (const [ratio, amp] of harmonics) sample += Math.sin(2 * Math.PI * freq * ratio * t) * amp
          }
          data[s0 + i] += sample * env * gain
        }
      }
      const buf = new ArrayBuffer(44 + len * 2)
      const view = new DataView(buf)
      const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)) }
      writeStr(0, 'RIFF'); view.setUint32(4, 36 + len * 2, true); writeStr(8, 'WAVE'); writeStr(12, 'fmt ')
      view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true)
      view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true)
      writeStr(36, 'data'); view.setUint32(40, len * 2, true)
      for (let i = 0; i < len; i++) {
        const v = Math.max(-1, Math.min(1, data[i]))
        view.setInt16(44 + i * 2, Math.round(v * 32767), true)
      }
      const bytes = new Uint8Array(buf)
      let binary = ''
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
      return 'data:audio/wav;base64,' + btoa(binary)
    }
    function playSound(kind) {
      if (!kind || kind === 'off') return
      try {
        const url = soundUrlCache[kind] || (soundUrlCache[kind] = makeToneWav(SOUND_SEGMENTS[kind] || SOUND_SEGMENTS.chime))
        const audio = new Audio(url)
        const vol = Number(prefsStore.get().volume)
        audio.volume = Number.isFinite(vol) ? Math.max(0, Math.min(1, vol)) : 0.8
        const p = audio.play()
        if (p && typeof p.then === 'function') p.then(() => {}, () => playSynthFallback(kind))
        else setTimeout(() => { try { if (audio.paused) playSynthFallback(kind) } catch (e) { /* ignore */ } }, 200)
      } catch (e) { playSynthFallback(kind) }
    }
    let fallbackAudioCtx = null
    function playSynthFallback(kind) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext
        if (!AC) return
        if (!fallbackAudioCtx) fallbackAudioCtx = new AC()
        if (fallbackAudioCtx.state === 'suspended') { try { fallbackAudioCtx.resume() } catch (e) { /* ignore */ } }
        const volRaw = Number(prefsStore.get().volume)
        const vol = Number.isFinite(volRaw) ? Math.max(0, Math.min(1, volRaw)) : 0.8
        const segs = SOUND_SEGMENTS[kind] || SOUND_SEGMENTS.chime
        const t0 = fallbackAudioCtx.currentTime
        for (const seg of segs) {
          const [freq, start, dur, opts] = seg
          const o = opts || {}
          const osc = fallbackAudioCtx.createOscillator()
          const g = fallbackAudioCtx.createGain()
          osc.type = 'sine'
          osc.frequency.setValueAtTime(freq, t0 + start)
          g.gain.setValueAtTime(0.0001, t0 + start)
          g.gain.exponentialRampToValueAtTime(Math.max(0.0001, (o.gain || 0.6) * vol), t0 + start + 0.01)
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur)
          osc.connect(g); g.connect(fallbackAudioCtx.destination)
          osc.start(t0 + start); osc.stop(t0 + start + dur + 0.05)
        }
      } catch (e) { /* ignore */ }
    }
    if (typeof document !== 'undefined') {
      const unlockSynth = () => {
        try {
          const AC = window.AudioContext || window.webkitAudioContext
          if (!AC) return
          if (!fallbackAudioCtx) fallbackAudioCtx = new AC()
          if (fallbackAudioCtx.state === 'suspended') fallbackAudioCtx.resume().catch(() => {})
        } catch (e) { /* ignore */ }
        document.removeEventListener('pointerdown', unlockSynth, true)
        document.removeEventListener('keydown', unlockSynth, true)
      }
      try {
        document.addEventListener('pointerdown', unlockSynth, true)
        document.addEventListener('keydown', unlockSynth, true)
      } catch (e) { /* ignore */ }
    }
    async function saveSound(val) {
      try { applyPrefs(await postApi({ op: 'sound-set', value: val })) } catch (e) { /* ignore */ }
      playSound(val === 'off' ? 'ding' : val)
    }
    async function saveVolume(v) {
      try { applyPrefs(await postApi({ op: 'volume-set', value: v })) } catch (e) { /* ignore */ }
    }
    async function saveDeleteFolder(v) {
      try { applyPrefs(await postApi({ op: 'delete-folder-set', value: v })) } catch (e) { /* ignore */ }
    }
    async function deleteFolderOnly(sessionId) {
      await postApi({ op: 'delete-folder', sessionId })
      await refreshPrefs()
    }
    function collectForkDescendants(sessionId) {
      const links = prefsStore.get().links || {}
      const out = []
      const seen = new Set([sessionId])
      const walk = (id) => {
        for (const cid of (links[id] || [])) {
          if (seen.has(cid)) continue
          seen.add(cid)
          out.push(cid)
          walk(cid)
        }
      }
      walk(sessionId)
      return out
    }
    async function archiveOne(sessionId) {
      try {
        if (workspaceApi && typeof workspaceApi.archiveSession === 'function') {
          await withTimeout(workspaceApi.archiveSession(sessionId, { stopActivity: true }), 15000, '�鵵�Ự')
          return true
        }
      } catch (e) { /* ignore */ }
      return false
    }
    async function trashSession(sessionId) {
      const ids = [sessionId, ...collectForkDescendants(sessionId)]
      let archivedAny = false
      for (const id of ids) {
        if (await archiveOne(id)) archivedAny = true
      }
      await refreshPrefsQuiet()
      if (!archivedAny) throw new Error('�鵵�Ựʧ��')
    }
    async function historyDeleteOne(sessionId) {
      try {
        const res = await withTimeout(fetch('/dsh-plugin-tool-management/api', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-dsh-plugin': 'dsh-plugin-tool-management' },
          body: JSON.stringify({ op: 'history-delete', args: { sessionId } }),
        }), 20000, 'ɾ���Ự')
        let data = null
        try { data = await res.json() } catch (e) { /* ignore */ }
        return !!(res.ok && data && data.ok === true)
      } catch (e) { return false }
    }
    async function purgeSession(sessionId) {
      const ids = [sessionId, ...collectForkDescendants(sessionId)]
      for (const id of ids) {
        try { await archiveOne(id) } catch (e) { /* ignore */ }
        try { await historyDeleteOne(id) } catch (e) { /* ignore */ }
      }
      await refreshPrefsQuiet()
    }
    async function deleteSessionAndFolder(sessionId) {
      const ids = [sessionId, ...collectForkDescendants(sessionId)]
      for (const id of ids) {
        try { await archiveOne(id) } catch (e) { /* ignore */ }
        try { await historyDeleteOne(id) } catch (e) { /* ignore */ }
      }
      try { await withTimeout(deleteFolderOnly(sessionId), 8000, 'ɾ���ļ���') } catch (e) { /* ignore */ }
      await refreshPrefsQuiet()
    }
    // Unlock HTML audio playback on the first user gesture (silent clip), so
    // completion sounds are allowed later without requiring another click.
    if (typeof document !== 'undefined') {
      let audioUnlocked = false
      const unlock = () => {
        if (audioUnlocked) return
        audioUnlocked = true
        try {
          const a = new Audio(makeToneWav([]))
          a.volume = 0
          const p = a.play()
          if (p && typeof p.catch === 'function') p.catch(() => {})
        } catch (e) { /* ignore */ }
        document.removeEventListener('pointerdown', unlock, true)
        document.removeEventListener('keydown', unlock, true)
      }
      try {
        document.addEventListener('pointerdown', unlock, true)
        document.addEventListener('keydown', unlock, true)
      } catch (e) { /* ignore */ }
    }

    function ForkToggle(props) {
      const sessionId = props && props.sessionId
      const prefs = usePrefs()
      const kids = (prefs.links && prefs.links[sessionId]) || []
      if (!sessionId || kids.length === 0) return null
      const collapsed = !!(prefs.collapsed && prefs.collapsed[sessionId])
      return h('button', {
        type: 'button',
        title: collapsed ? T.forkExpand : T.forkCollapse,
        'aria-label': (collapsed ? T.forkExpand : T.forkCollapse) + ' (' + kids.length + ')',
        onClick: (e) => { e.stopPropagation(); e.preventDefault(); toggleFork(sessionId, !collapsed) },
        style: {
          width: 16, height: 16, padding: 0, border: 'none', background: 'transparent',
          color: 'inherit', cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 10, lineHeight: 1, opacity: 0.75, flex: '0 0 auto',
        },
      }, collapsed ? '▸' : '▾')
    }

    function ForkBadge(props) {
      const sessionId = props && props.sessionId
      const prefs = usePrefs()
      const kids = (prefs.links && prefs.links[sessionId]) || []
      if (!sessionId || kids.length === 0) return null
      return h('span', {
        title: T.forkTitle,
        style: {
          fontSize: 10, lineHeight: '16px', opacity: 0.6, padding: '0 4px', borderRadius: 6,
          background: 'var(--dsw-alias-bg-layer-2)', whiteSpace: 'nowrap',
        },
      }, 'fork ' + kids.length)
    }

    function noopSelectorHook(selector) { return selector ? selector(null) : null }

    // Headless overlay: injects CSS (hide collapsed fork descendants / indent children)
    // and watches session running state to play the completion sound.
    function SessionEffects(props) {
      const prefs = usePrefs()
      const useStatus = props && typeof props.useSessionStatus === 'function' ? props.useSessionStatus : noopSelectorHook
      const useSessionsHook = props && typeof props.useSessions === 'function' ? props.useSessions : noopSelectorHook
      const statuses = useStatus((s) => s)
      const byId = useSessionsHook((s) => (s ? s.byId : null))
      const prevRef = React.useRef(null)
      React.useEffect(() => {
        if (!statuses || typeof statuses.forEach !== 'function') return
        if (!prevRef.current) {
          const m = new Map()
          statuses.forEach((st, id) => m.set(id, st ? st.running : undefined))
          prevRef.current = m
          return
        }
        const prev = prevRef.current
        statuses.forEach((st, id) => {
          const now = st ? st.running : undefined
          const was = prev.get(id)
          if (was === true && now === false) {
            const summary = byId && byId[id]
            if (!summary || summary.origin !== 'subagent') {
              const snd = prefsStore.get().sound
              if (snd && snd !== 'off') playSound(snd)
            }
          }
          prev.set(id, now)
        })
        for (const id of Array.from(prev.keys())) if (!statuses.has(id)) prev.delete(id)
      }, [statuses])
      const links = prefs.links || {}
      const collapsed = prefs.collapsed || {}
      const hidden = []
      const seen = new Set()
      const walk = (id) => {
        const kids = links[id] || []
        for (const c of kids) { if (!seen.has(c)) { seen.add(c); hidden.push(c); walk(c) } }
      }
      for (const pid of Object.keys(links)) { if (collapsed[pid]) walk(pid) }
      const rules = []
      for (const id of hidden) rules.push(`[data-row-key="session:${id}"]{display:none !important;}`)
      for (const pid of Object.keys(links)) {
        for (const c of (links[pid] || [])) {
          rules.push(`[data-row-key="session:${c}"]{padding-inline-start:calc(var(--dsh-sidebar-row-padding,8px) + 18px) !important;}`)
        }
      }
      return h('style', { 'data-plugin-css': 'session-date-folders-effects' }, rules.join('\n'))
    }

    function SoundPicker() {
      const prefs = usePrefs()
      const [saving, setSaving] = React.useState(false)
      React.useEffect(() => { if (!prefs.loaded) refreshPrefs() }, [prefs.loaded])
      const [volume, setVolume] = React.useState(typeof prefs.volume === 'number' ? prefs.volume : 0.8)
      const volTimer = React.useRef(null)
      React.useEffect(() => { if (typeof prefs.volume === 'number') setVolume(prefs.volume) }, [prefs.volume])
      const changeVolume = (v) => {
        setVolume(v)
        if (volTimer.current) clearTimeout(volTimer.current)
        volTimer.current = setTimeout(() => {
          saveVolume(v)
          const snd = prefsStore.get().sound
          playSound(snd === 'off' ? 'ding' : snd)
        }, 180)
      }
      const options = SOUND_OPTIONS.map(([val, emoji, key]) => [val, emoji, T[key]])
      const choose = async (val) => {
        if (saving) return
        setSaving(true)
        try { await saveSound(val) } finally { setSaving(false) }
      }
      return h('div', {
        style: {
          border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 14,
          padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12,
          background: 'var(--dsw-alias-bg-layer-1)',
        },
      },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
          h('div', { style: { fontWeight: 700, fontSize: 15 } }, T.soundTitle),
          h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.soundIntro),
        ),
        h('div', { role: 'radiogroup', 'aria-label': T.soundTitle, style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
          options.map(([val, emoji, label]) => {
            const active = prefs.sound === val
            return h('button', {
              key: val, type: 'button', role: 'radio', 'aria-checked': active ? 'true' : 'false',
              onClick: () => choose(val),
              style: {
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 10,
                cursor: saving ? 'default' : 'pointer', font: 'inherit', fontSize: 13,
                fontWeight: active ? 700 : 500,
                border: active ? '2px solid var(--dsw-alias-brand-primary)' : '1px solid var(--dsw-alias-border-l1)',
                background: active ? 'var(--dsw-alias-bg-layer-2)' : 'var(--dsw-alias-bg-layer-1)',
                color: 'var(--dsw-alias-label-primary)',
              },
            }, emoji + ' ' + label)
          }),
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          h('span', { style: { fontSize: 13, opacity: 0.8, minWidth: 44 } }, T.volumeLabel),
          h('input', {
            type: 'range', min: 0, max: 100, step: 1,
            value: Math.round(volume * 100),
            'aria-label': T.volumeLabel,
            onChange: (e) => changeVolume(Number(e.target.value) / 100),
            style: { flex: 1, maxWidth: 260, accentColor: 'var(--dsw-alias-brand-primary)' },
          }),
          h('span', { style: { fontSize: 12, opacity: 0.7, minWidth: 36 } }, Math.round(volume * 100) + '%'),
        ),
        h('button', {
          type: 'button',
          onClick: () => playSound(prefs.sound === 'off' ? 'ding' : prefs.sound),
          style: {
            alignSelf: 'flex-start', padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
            font: 'inherit', fontSize: 12, border: '1px solid var(--dsw-alias-border-l1)',
            background: 'var(--dsw-alias-bg-layer-2)', color: 'inherit',
          },
        }, '▶ ' + T.soundTest),
      )
    }

    // The modal, rendered in shell.overlay. Reads the shared store above.
    function RenameDialog() {
      const st = useRenameDialog()
      const [name, setName] = React.useState('')
      React.useEffect(() => { if (st.open) setName(st.name || '') }, [st.open, st.sessionId])
      if (!st.open) return null
      const close = () => renameDialog.set({ ...renameDialog.get(), open: false })
      const confirm = async () => {
        const clean = String(name || '').trim()
        if (!clean) { renameDialog.set({ ...renameDialog.get(), error: T.dlgEmpty }); return }
        renameDialog.set({ ...renameDialog.get(), busy: true, error: '' })
        try {
          await postApi({ op: 'rename', sessionId: st.sessionId, name: clean })
          renameDialog.set({ ...renameDialog.get(), open: false })
        } catch (e) {
          renameDialog.set({ ...renameDialog.get(), busy: false, error: (e && e.message) || T.dlgFail })
        }
      }
      const onKey = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); confirm() }
        else if (e.key === 'Escape') { e.preventDefault(); close() }
      }
      return h('div', {
        style: {
          position: 'fixed', inset: 0, zIndex: 1000, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.38)',
        },
        onMouseDown: (e) => { if (e.target === e.currentTarget) close() },
      },
      h('div', {
        role: 'dialog', 'aria-modal': 'true', 'aria-label': T.dlgTitle,
        style: {
          width: 'min(440px, 92vw)', background: 'var(--dsw-alias-bg-layer-1)',
          color: 'var(--dsw-alias-label-primary)',
          border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 16,
          padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14,
          boxShadow: '0 12px 40px rgba(0,0,0,0.28)',
        },
      },
        h('div', { style: { fontWeight: 700, fontSize: 16 } }, T.dlgTitle),
        h('div', { style: { fontSize: 13, opacity: 0.75, lineHeight: 1.5 } }, T.dlgIntro),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
          h('div', { style: { fontSize: 12, fontWeight: 600, opacity: 0.8 } }, T.dlgNameLabel),
          h('input', {
            type: 'text', value: name, autoFocus: true, onKeyDown: onKey,
            placeholder: T.dlgPlaceholder,
            onChange: (e) => setName(e.target.value),
            style: {
              padding: '10px 12px', borderRadius: 10, fontSize: 14, font: 'inherit',
              border: '1px solid var(--dsw-alias-border-l1)',
              background: 'var(--dsw-alias-bg-layer-1)', color: 'inherit',
            },
          }),
          h('button', {
            type: 'button',
            onClick: () => setName(st.title || ''),
            style: {
              alignSelf: 'flex-start', padding: '5px 10px', borderRadius: 8, cursor: 'pointer',
              fontSize: 12, font: 'inherit', border: '1px solid var(--dsw-alias-border-l1)',
              background: 'var(--dsw-alias-bg-layer-2)', color: 'inherit',
            },
          }, '「' + T.dlgUseTitle + '」'),
        ),
        h('div', { style: { fontSize: 12, opacity: 0.8 } },
          T.dlgPreviewPrefix, h('b', null, previewName(name, st.datePrefix))),
        st.error ? h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-state-error-primary)' } }, st.error) : null,
        h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 } },
          h('button', {
            type: 'button', onClick: close, disabled: st.busy,
            style: {
              padding: '8px 16px', borderRadius: 10, cursor: st.busy ? 'default' : 'pointer',
              font: 'inherit', fontSize: 14, border: '1px solid var(--dsw-alias-border-l1)',
              background: 'var(--dsw-alias-bg-layer-1)', color: 'inherit',
            },
          }, T.dlgCancel),
          h('button', {
            type: 'button', onClick: confirm, disabled: st.busy,
            style: {
              padding: '8px 16px', borderRadius: 10, cursor: st.busy ? 'default' : 'pointer',
              font: 'inherit', fontSize: 14, fontWeight: 600,
              border: '1px solid var(--dsw-alias-brand-primary)',
              background: 'var(--dsw-alias-brand-primary)', color: '#fff',
            },
          }, st.busy ? T.dlgBusy : T.dlgConfirm),
        ),
      ))
    }

    /** True when the snapshot carries a usable config value. */
    function namingOf(value) {
      return value && value.naming === 'title' ? 'title' : 'date'
    }

    // ── Shared presentational parts ────────────────────────────────────────

    function StatusLine(props) {
      const { saving, failed } = props
      if (failed) {
        return h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-state-error-primary)' } }, T.failed)
      }
      if (saving) return h('span', { style: { fontSize: 12, opacity: 0.7 } }, T.saving)
      return h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-state-success-primary)' } }, T.saved)
    }

    function BigChoice(props) {
      const { emoji, title, example, active, disabled, onClick } = props
      return h('button', {
        type: 'button',
        role: 'radio',
        'aria-checked': active ? 'true' : 'false',
        disabled,
        onClick,
        style: {
          display: 'flex', alignItems: 'center', gap: 12, flex: '1 1 220px',
          padding: '14px 16px', borderRadius: 14, textAlign: 'left', font: 'inherit',
          cursor: disabled ? 'default' : 'pointer', minHeight: 62,
          border: active
            ? '2px solid var(--dsw-alias-brand-primary)'
            : '2px solid var(--dsw-alias-border-l1)',
          background: active
            ? 'var(--dsw-alias-bg-layer-2)'
            : 'var(--dsw-alias-bg-layer-1)',
          color: 'var(--dsw-alias-label-primary)',
        },
      },
        h('span', { 'aria-hidden': true, style: { fontSize: 28, lineHeight: 1 } }, emoji),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 3 } },
          h('span', { style: { fontWeight: 700, fontSize: 15 } }, title),
          h('span', { style: { fontSize: 12, opacity: 0.7 } }, example),
        ),
        active
          ? h('span', { 'aria-hidden': true, style: { marginLeft: 'auto', fontSize: 18 } }, '✓')
          : null)
    }

    // ── Page panel: uses the owner-supplied ConfigPageForm { state, mutate } ─
    //
    // `props.form` is provided by the Plugins page for this bundle's config slot.
    //   form.state  → ConfigFormSnapshot { status, value, writable, ... }
    //   form.mutate → (ops[], expectedRevision?) => Promise<boolean>
    // The page re-renders this component whenever `state` changes, so we read
    // straight from the prop (no local subscription needed).

    function PagePanel(props) {
      const form = props && props.form
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const [touched, setTouched] = React.useState(false)

      if (!form || !form.state) {
        return h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.unavailable)
      }

      const state = form.state
      if (state.status === 'loading') {
        return h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.loading)
      }
      if (state.status === 'unavailable') {
        return h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.unavailable)
      }

      const naming = namingOf(state.value)
      const writable = state.writable === true
      const disabled = saving || !writable

      const choose = async (next) => {
        if (!form || saving || !writable) return
        setTouched(true)
        setFailed(false)
        setSaving(true)
        try {
          const ok = await form.mutate([{ op: 'set', path: [VALUE_PATH], value: next }])
          if (ok === false) setFailed(true)
        } catch (e) {
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14, padding: '6px 0' } },
        h('div', { style: { fontWeight: 700, fontSize: 16 } }, T.panelTitle),
        h('div', { style: { fontSize: 13, opacity: 0.8, lineHeight: 1.5 } }, T.panelIntro),
        h('div', {
          role: 'radiogroup', 'aria-label': T.panelTitle,
          style: { display: 'flex', gap: 12, flexWrap: 'wrap' },
        },
          h(BigChoice, {
            emoji: '📅', title: T.dateLabel, example: T.dateExample,
            active: naming === 'date', disabled, onClick: () => choose('date'),
          }),
          h(BigChoice, {
            emoji: '📝', title: T.titleLabel, example: T.titleExample,
            active: naming === 'title', disabled, onClick: () => choose('title'),
          }),
        ),
        !writable ? h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-state-error-primary)' } }, T.readOnly) : null,
        touched ? h(StatusLine, { saving, failed }) : null,
        h(SoundPicker, {}))
    }

    // ── Dock card: reads/writes through the shared `configForms` service ─────
    //
    // The composer dock receives no owner form, so we resolve the same form the
    // Plugins page uses via ctx.configForms.get(NAMESPACE), and subscribe to it.

    function useConfigForm(ctx) {
      const [snap, setSnap] = React.useState(null)
      const [form, setForm] = React.useState(null)

      React.useEffect(() => {
        if (!ctx) return undefined
        let svc
        try {
          svc = ctx.get ? ctx.get('configForms') : ctx.configForms
        } catch (e) {
          return undefined
        }
        if (!svc || typeof svc.get !== 'function') return undefined
        const forms = []
        for (const ns of NAMESPACE_CANDIDATES) {
          try {
            const f = svc.get(ns)
            if (f) forms.push(f)
          } catch (e) { /* try next */ }
        }
        if (forms.length === 0) return undefined
        const pick = () => {
          let chosen = forms[0]
          for (const f of forms) {
            const s = f.getSnapshot ? f.getSnapshot() : null
            if (s && s.status === 'ready') { chosen = f; break }
          }
          if (chosen !== forms[0]) {
            const firstSnap = forms[0].getSnapshot ? forms[0].getSnapshot() : null
            if (!firstSnap || firstSnap.status === 'unavailable') {
              for (const f of forms) {
                const s = f.getSnapshot ? f.getSnapshot() : null
                if (s && s.status !== 'unavailable') { chosen = f; break }
              }
            }
          }
          setForm(chosen)
          setSnap(chosen.getSnapshot ? chosen.getSnapshot() : null)
        }
        pick()
        const offs = forms.map((f) => (typeof f.subscribe === 'function' ? f.subscribe(pick) : null)).filter(Boolean)
        return () => offs.forEach((off) => off())
      }, [ctx])

      return { form, snap }
    }

    function DockButton(props) {
      const { emoji, label, active, disabled, onClick } = props
      return h('button', {
        type: 'button', role: 'radio', 'aria-checked': active ? 'true' : 'false',
        disabled, onClick,
        style: {
          display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 10,
          cursor: disabled ? 'default' : 'pointer', font: 'inherit', fontSize: 13,
          fontWeight: active ? 700 : 500,
          border: active
            ? '2px solid var(--dsw-alias-brand-primary)'
            : '1px solid var(--dsw-alias-border-l1)',
          background: active
            ? 'var(--dsw-alias-bg-layer-2)'
            : 'var(--dsw-alias-bg-layer-1)',
          color: 'var(--dsw-alias-label-primary)',
        },
      },
        h('span', { 'aria-hidden': true }, emoji),
        h('span', null, label),
        active ? h('span', { 'aria-hidden': true }, '✓') : null)
    }

    function DockCard(props) {
      const ctx = props && props.ctx
      const { form, snap } = useConfigForm(ctx)
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const prefs = usePrefs()

      // Hide silently when the service/namespace isn't available on this surface.
      if (!form || !snap || snap.status === 'unavailable' || snap.status === 'loading') return null

      const naming = namingOf(snap.value)
      const writable = snap.writable === true
      const disabled = saving || !writable

      const choose = async (next) => {
        if (!form || saving || !writable) return
        setFailed(false)
        setSaving(true)
        try {
          let ok = false
          if (typeof form.set === 'function') ok = await form.set(VALUE_PATH, next)
          else ok = await form.mutate([{ op: 'set', path: [VALUE_PATH], value: next }])
          if (ok === false) setFailed(true)
        } catch (e) {
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }

      return h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
          margin: '6px 2px 0', padding: '8px 10px', borderRadius: 12, fontSize: 13,
          background: 'var(--dsw-alias-bg-layer-2)',
          border: '1px solid var(--dsw-alias-border-l1)',
        },
      },
        h('span', { style: { fontWeight: 700 } }, '📁 ' + T.cardTitle),
        failed ? h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-state-error-primary)' } }, T.failed) : null,
        h('div', {
          role: 'radiogroup', 'aria-label': T.cardTitle,
          style: { display: 'flex', gap: 8, marginLeft: 'auto' },
        },
          h(DockButton, { emoji: '📅', label: T.dateLabel, active: naming === 'date', disabled, onClick: () => choose('date') }),
          h(DockButton, { emoji: '📝', label: T.titleLabel, active: naming === 'title', disabled, onClick: () => choose('title') }),
        ),
        h('select', {
          'aria-label': T.soundTitle, title: T.soundTitle,
          value: prefs.sound || 'off',
          onChange: (e) => saveSound(e.target.value),
          style: {
            marginLeft: 4, padding: '4px 6px', borderRadius: 8, font: 'inherit', fontSize: 12,
            border: '1px solid var(--dsw-alias-border-l1)',
            background: 'var(--dsw-alias-bg-layer-1)', color: 'inherit',
          },
        },
          SOUND_OPTIONS.map(([v, emoji, key]) => h('option', { key: v, value: v }, emoji + ' ' + T[key]))),
        )
    }

    // ── Settings page section (sidebar entry under ⚙ Settings) ────────────────
    //
    // Registered into `settings.section`, so it appears as its own page in the
    // Settings navigation (like 模型 / 插件管理 / 鲸鱼娘备份). Reads and writes the
    // `naming` config through the shared `configForms` service, exactly like the
    // dock card, but laid out as a full settings page.

    function DeleteFolderSetting() {
      const prefs = usePrefs()
      React.useEffect(() => { if (!prefs.loaded) refreshPrefs() }, [prefs.loaded])
      const [busy, setBusy] = React.useState(false)
      const toggle = async () => {
        if (busy) return
        setBusy(true)
        try { await saveDeleteFolder(!prefs.deleteFolderOnDelete) } finally { setBusy(false) }
      }
      return h('div', {
        style: {
          border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 14,
          padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12,
          background: 'var(--dsw-alias-bg-layer-1)',
        },
      },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
          h('div', { style: { fontWeight: 700, fontSize: 15 } }, T.deleteTitle),
          h('div', { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.5 } }, T.deleteDesc),
        ),
        h('button', {
          type: 'button', role: 'switch', 'aria-checked': prefs.deleteFolderOnDelete ? 'true' : 'false',
          onClick: toggle, disabled: busy,
          style: {
            alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 10,
            padding: '6px 12px', borderRadius: 999, border: '1px solid var(--dsw-alias-border-l1)',
            background: prefs.deleteFolderOnDelete ? 'var(--dsw-alias-bg-layer-2)' : 'var(--dsw-alias-bg-layer-1)',
            color: 'var(--dsw-alias-label-primary)', cursor: busy ? 'default' : 'pointer', font: 'inherit', fontSize: 13,
          },
        },
          h('span', {
            'aria-hidden': true,
            style: {
              width: 34, height: 18, borderRadius: 9, position: 'relative', flex: '0 0 auto',
              background: prefs.deleteFolderOnDelete ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-state-idle-primary)',
              transition: 'background .15s',
            },
          }, h('span', {
            style: {
              position: 'absolute', top: 2, left: prefs.deleteFolderOnDelete ? 18 : 2,
              width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left .15s',
            },
          })),
          h('span', null, prefs.deleteFolderOnDelete ? '已开启' : '已关闭'),
        ),
      )
    }

    function SettingsSection(props) {
      const ctx = props && props.ctx
      const { form, snap } = useConfigForm(ctx)
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const [saved, setSaved] = React.useState(false)
      const [tab, setTab] = React.useState('folder')

      const ready = !!form && !!snap && snap.status !== 'unavailable' && snap.status !== 'loading'
      const naming = namingOf(snap && snap.value)
      const writable = !!(snap && snap.writable === true)
      const disabled = saving || !writable

      const choose = async (next) => {
        if (!form || saving || !writable || next === naming) return
        setFailed(false)
        setSaved(false)
        setSaving(true)
        try {
          let ok
          if (typeof form.set === 'function') ok = await form.set(VALUE_PATH, next)
          else ok = await form.mutate([{ op: 'set', path: [VALUE_PATH], value: next }])
          if (ok === false) setFailed(true)
          else setSaved(true)
        } catch (e) {
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }

      const tabButton = (id, label) => h('button', {
        key: id, type: 'button', role: 'tab', 'aria-selected': tab === id ? 'true' : 'false',
        onClick: () => setTab(id),
        style: {
          padding: '7px 16px', borderRadius: 999, cursor: 'pointer', font: 'inherit', fontSize: 13,
          fontWeight: tab === id ? 700 : 500,
          border: tab === id ? '2px solid var(--dsw-alias-brand-primary)' : '1px solid var(--dsw-alias-border-l1)',
          background: tab === id ? 'var(--dsw-alias-bg-layer-2)' : 'var(--dsw-alias-bg-layer-1)',
          color: 'var(--dsw-alias-label-primary)',
        },
      }, label)

      let body
      if (tab === 'fx') {
        body = h(RunEffectPicker, {})
      } else if (tab === 'sound') {
        body = h(React.Fragment, null,
          h(SoundPicker, {}),
          h('div', {
            style: {
              fontSize: 13, lineHeight: 1.7, opacity: 0.85,
              padding: '14px 16px', borderRadius: 12,
              background: 'var(--dsw-alias-bg-layer-2)',
              border: '1px solid var(--dsw-alias-border-l1)',
            },
          },
            h('div', { style: { fontWeight: 600 } }, T.forkTitle),
            h('div', { style: { marginTop: 4, opacity: 0.85 } }, T.forkDesc),
          ),
        )
      } else if (!ready) {
        const msg = (!form || !snap || snap.status === 'unavailable') ? T.unavailable : T.loading
        body = h(React.Fragment, null,
          h(DeleteFolderSetting, {}),
          h('div', { style: { fontSize: 14, opacity: 0.7 } }, msg),
        )
      } else {
        body = h(React.Fragment, null,
          h(DeleteFolderSetting, {}),
          h('div', {
            style: {
              border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 14,
              padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 14,
              background: 'var(--dsw-alias-bg-layer-1)',
            },
          },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
              h('div', { style: { fontWeight: 700, fontSize: 15 } }, T.panelTitle),
              h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.panelIntro),
            ),
            h('div', {
              role: 'radiogroup', 'aria-label': T.panelTitle,
              style: { display: 'flex', gap: 12, flexWrap: 'wrap' },
            },
              h(BigChoice, {
                emoji: '📅', title: T.dateLabel, example: T.dateExample,
                active: naming === 'date', disabled, onClick: () => choose('date'),
              }),
              h(BigChoice, {
                emoji: '📝', title: T.titleLabel, example: T.titleExample,
                active: naming === 'title', disabled, onClick: () => choose('title'),
              }),
            ),
            !writable
              ? h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-state-error-primary)' } }, T.readOnly)
              : null,
            (saving || failed || saved)
              ? h('div', { style: { minHeight: 18 } },
                  failed
                    ? h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-state-error-primary)' } }, T.failed)
                    : saving
                      ? h('span', { style: { fontSize: 12, opacity: 0.7 } }, T.saving)
                      : h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-state-success-primary)' } }, T.saved))
              : null,
          ),
          h('div', {
            style: {
              fontSize: 13, lineHeight: 1.7, opacity: 0.85,
              padding: '14px 16px', borderRadius: 12,
              background: 'var(--dsw-alias-bg-layer-2)',
              border: '1px solid var(--dsw-alias-border-l1)',
            },
          },
            h('div', null, h('b', null, T.dateLabel + '：'), T.helpDate),
            h('div', { style: { marginTop: 6 } }, h('b', null, T.titleLabel + '：'), T.helpTitle),
            h('div', { style: { marginTop: 6, opacity: 0.8 } }, T.helpLimit),
            h('div', { style: { marginTop: 10, fontWeight: 600 } }, T.current + (naming === 'title' ? T.titleLabel : T.dateLabel)),
          ),
        )
      }

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 860 } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 14 } },
          h('div', {
            'aria-hidden': true,
            style: {
              width: 48, height: 48, borderRadius: 12, flex: '0 0 auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
              background: 'var(--dsw-alias-bg-layer-2)',
            },
          }, '📁'),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 3 } },
            h('div', { style: { fontWeight: 700, fontSize: 20 } }, T.sectionTitle),
            h('div', { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.5 } }, T.sectionDesc),
          ),
        ),
        h('div', { role: 'tablist', 'aria-label': T.sectionTitle, style: { display: 'flex', gap: 8 } },
          tabButton('folder', T.tabFolder),
          tabButton('sound', T.tabSound),
          tabButton('fx', T.tabFx),
        ),
        body,
      )
    }

    function RunEffectPicker() {
      const prefs = usePrefs()
      const [saving, setSaving] = React.useState(false)
      React.useEffect(() => { if (!prefs.loaded) refreshPrefs() }, [prefs.loaded])
      const choose = async (val) => {
        if (saving) return
        setSaving(true)
        try { applyPrefs(await postApi({ op: 'run-effect-set', value: val })) } catch (e) { /* ignore */ }
        finally { setSaving(false) }
      }
      const setColor = async (val) => {
        try { applyPrefs(await postApi({ op: 'dot-color-set', value: val })) } catch (e) { /* ignore */ }
      }
      const dotColor = /^#[0-9a-fA-F]{6}$/.test(prefs.doneDotColor || '') ? prefs.doneDotColor : '#22c55e'
      const currentFx = FX_OPTIONS.find(([v]) => v === (prefs.runEffect || 'marquee')) || FX_OPTIONS[1]
      const currentFxLabel = currentFx[1] + ' ' + T[currentFx[2]]
      return h('div', {
        style: {
          border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 14,
          padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12,
          background: 'var(--dsw-alias-bg-layer-1)',
        },
      },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
          h('div', { style: { fontWeight: 700, fontSize: 15 } }, T.fxTitle),
          h('div', { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.5 } }, T.fxIntro),
        ),
        h('div', { role: 'radiogroup', 'aria-label': T.fxTitle, style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
          FX_OPTIONS.map(([val, emoji, key]) => {
            const active = (prefs.runEffect || 'marquee') === val
            return h('button', {
              key: val, type: 'button', role: 'radio', 'aria-checked': active ? 'true' : 'false',
              onClick: () => choose(val),
              style: {
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 10,
                cursor: saving ? 'default' : 'pointer', font: 'inherit', fontSize: 13,
                fontWeight: active ? 700 : 500,
                border: active ? '2px solid var(--dsw-alias-brand-primary)' : '1px solid var(--dsw-alias-border-l1)',
                background: active ? 'var(--dsw-alias-bg-layer-2)' : 'var(--dsw-alias-bg-layer-1)',
                color: 'var(--dsw-alias-label-primary)',
              },
            }, emoji + ' ' + T[key])
          }),
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          h('span', { style: { fontSize: 13, opacity: 0.8, minWidth: 88 } }, T.dotLabel),
          h('input', {
            type: 'color', value: dotColor, onInput: (e) => setColor(e.target.value),
            style: { width: 44, height: 28, padding: 0, border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 6, background: 'transparent', cursor: 'pointer' },
          }),
          h('span', { style: { fontSize: 12, opacity: 0.7 } }, dotColor),
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 14px', borderRadius: 10, background: 'var(--dsw-alias-bg-layer-2)', border: '1px solid var(--dsw-alias-border-l1)' } },
          h('div', { style: { fontSize: 13, fontWeight: 600 } }, T.fxPreviewTitle + '：' + currentFxLabel),
          h('div', { style: { fontSize: 13, opacity: 0.85 } }, '会话标题'),
          (prefs.runEffect || 'marquee') !== 'off'
            ? h('div', { style: { position: 'relative', height: 2, borderRadius: 2, overflow: 'hidden' } },
                h('span', { className: 'sdf-fx-inner sdf-fx-' + (prefs.runEffect || 'marquee') }))
            : null,
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 10, background: 'var(--dsw-alias-bg-layer-2)' } },
          h('span', { style: { fontSize: 12, opacity: 0.8 } }, T.fxPreview),
          h('span', { style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } }, bellSvg(dotColor, 14)),
          h('span', { style: { fontSize: 11, opacity: 0.6, marginLeft: 4 } }, T.dotHint),
        ),
      )
    }

    // "倒回至此处" action on user / assistant messages: fork at the event
    // before the target message, open the new session and archive the source.
    function RewindAction(props) {
      const hookSessionId = props && typeof props.useSession === 'function' ? props.useSession((s) => (s ? s.sessionId : undefined)) : undefined
      const sessionId = (props && props.sessionId) || hookSessionId
      const messageId = props && props.messageId
      const [busy, setBusy] = React.useState(false)
      if (!sessionId || !messageId) return null
      const onClick = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (busy) return
        try {
          if (typeof window.confirm === 'function' && !window.confirm(T.rewindConfirm)) return
        } catch (err) { /* ignore */ }
        setBusy(true)
        try {
          const res = await postApi({ op: 'rewind', sessionId, messageId })
          const childId = res && res.sessionId
          if (childId) {
            try { workspaceApi?.openSession?.(childId) } catch (err) { /* ignore */ }
            try { await workspaceApi?.archiveSession?.(sessionId, { stopActivity: true }) } catch (err) { /* ignore */ }
          }
        } catch (err) {
          try { if (typeof window.alert === 'function') window.alert(T.rewindFail + '：' + ((err && err.message) || err)) } catch (e2) { /* ignore */ }
        } finally {
          setBusy(false)
        }
      }
      return h('button', {
        type: 'button',
        title: T.rewindHint,
        'aria-label': T.rewindTitle,
        disabled: busy,
        onClick,
        style: {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 24, height: 24, padding: 0, border: 'none', background: 'transparent',
          color: 'inherit', cursor: busy ? 'default' : 'pointer', borderRadius: 6,
          opacity: busy ? 0.45 : 0.8, flex: '0 0 auto',
        },
      }, h('svg', {
        width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      }, h('path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }), h('path', { d: 'M3 3v5h5' })))
    }

    // 会话完成后的小铃铛：通过行内 trailing 槽位渲染，交给 React 管理布局，避免挤压标题。
    function CompletionBell(props) {
      const sessionId = props && props.sessionId
      const unread = typeof props.useSessionStatus === 'function'
        ? props.useSessionStatus((snap) => {
            if (!snap || typeof snap.get !== 'function' || !sessionId) return false
            const st = snap.get(sessionId)
            return !!(st && st.completionUnread)
          })
        : false
      const prefs = usePrefs()
      const color = /^#[0-9a-fA-F]{6}$/.test(prefs.doneDotColor || '') ? prefs.doneDotColor : '#22c55e'
      if (!sessionId || !unread) return null
      return h('span', {
        title: '会话已完成（未查看）',
        'aria-label': '会话已完成（未查看）',
        style: {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 16, height: 16, marginLeft: 4, flex: '0 0 auto',
          color: color, filter: 'drop-shadow(0 0 4px ' + color + ')',
        },
      }, bellSvg(color, 13))
    }

    let toastText = null
    function showToast(message) {
      try {
        if (typeof document === 'undefined') return
        let el = document.getElementById('sdf-toast')
        if (!el) {
          el = document.createElement('div')
          el.id = 'sdf-toast'
          el.style.cssText = 'position:fixed;left:50%;bottom:36px;transform:translateX(-50%);z-index:99999;padding:8px 16px;border-radius:10px;font-size:13px;line-height:1.4;background:var(--dsw-alias-bg-overlay,#2a2a2a);color:var(--dsw-alias-label-primary,#fff);box-shadow:0 4px 16px rgba(0,0,0,.35);pointer-events:none;opacity:0;transition:opacity .15s;'
          ;(document.body || document.documentElement).appendChild(el)
        }
        el.textContent = message
        el.style.opacity = '1'
        clearTimeout(showToast._t)
        showToast._t = setTimeout(() => { try { el.style.opacity = '0' } catch (e) { /* ignore */ } }, 1800)
      } catch (e) { /* ignore */ }
    }
    async function openSessionFolderWithToast(sessionId) {
      try {
        const res = await postApi({ op: 'open', sessionId })
        if (res && res.ok === false) { showToast(res.error || '无会话文件夹'); return }
      } catch (err) {
        const msg = String((err && err.message) || err || '')
        showToast(msg.includes('无会话文件夹') ? '无会话文件夹' : (T.menuOpenFail + (msg ? '：' + msg : '')))
      }
    }

    let lastPrefsRefreshAt = 0
    function refreshPrefsThrottled() {
      const now = Date.now()
      if (now - lastPrefsRefreshAt < 1500) return
      lastPrefsRefreshAt = now
      refreshPrefs()
    }

    // 行内「打开会话文件夹」按钮：只有确实存在会话文件夹的会话才渲染。
    function FolderRowAction(props) {
      const sessionId = props && props.sessionId
      if (!sessionId) return null
      const onClick = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        await openSessionFolderWithToast(sessionId)
      }
      return h('button', {
        type: 'button',
        title: T.menuOpenFolder,
        'aria-label': T.menuOpenFolder,
        onClick,
        onMouseEnter: (e) => { try { e.currentTarget.style.background = 'var(--dsw-alias-bg-overlay)' } catch (err) { /* ignore */ } },
        onMouseLeave: (e) => { try { e.currentTarget.style.background = 'transparent' } catch (err) { /* ignore */ } },
        style: {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 28, height: 28, padding: 6, border: 'none', borderRadius: 8,
          background: 'transparent', color: 'inherit', cursor: 'pointer', flex: '0 0 auto',
        },
      }, h('svg', {
        width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      },
        h('path', { d: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z' }),
      ))
    }

    // "分叉会话" action on user messages: fork including that message, open child.
    function ForkHereAction(props) {
      const hookSessionId = props && typeof props.useSession === 'function' ? props.useSession((s) => (s ? s.sessionId : undefined)) : undefined
      const sessionId = (props && props.sessionId) || hookSessionId
      const messageId = props && props.messageId
      const [busy, setBusy] = React.useState(false)
      if (!sessionId || !messageId) return null
      const onClick = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (busy) return
        try {
          if (typeof window.confirm === 'function' && !window.confirm(T.forkHereConfirm)) return
        } catch (err) { /* ignore */ }
        setBusy(true)
        try {
          const res = await postApi({ op: 'fork-here', sessionId, messageId })
          const childId = res && res.sessionId
          if (childId) {
            try { applyPrefs(await postApi({ op: 'fork-link-add', parentId: sessionId, childId })) } catch (err) { /* ignore */ }
            try { workspaceApi?.openSession?.(childId) } catch (err) { /* ignore */ }
          }
        } catch (err) {
          try { if (typeof window.alert === 'function') window.alert(T.forkHereFail + '：' + ((err && err.message) || err)) } catch (e2) { /* ignore */ }
        } finally {
          setBusy(false)
        }
      }
      return h('button', {
        type: 'button',
        title: T.forkHereHint,
        'aria-label': T.forkHereTitle,
        disabled: busy,
        onClick,
        style: {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 24, height: 24, padding: 0, border: 'none', background: 'transparent',
          color: 'inherit', cursor: busy ? 'default' : 'pointer', borderRadius: 6,
          opacity: busy ? 0.45 : 0.8, flex: '0 0 auto',
        },
      }, h('svg', {
        width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      },
        h('circle', { cx: 6, cy: 5, r: 2.2 }),
        h('circle', { cx: 18, cy: 5, r: 2.2 }),
        h('circle', { cx: 12, cy: 19, r: 2.2 }),
        h('path', { d: 'M6 7.2v2.3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7.2' }),
        h('path', { d: 'M12 11.5V16.8' }),
      ))
    }

    // Combined sidebar FX:
    //  - fork folding: nest child rows under their parent, round chevron toggle,
    //    "fork" chip on children
    //  - running effect bar under the session title + completion bell (unread)
    // One scoped observer, one idempotent apply pass, no cross-triggering.
    function installSidebarFx() {
      if (typeof document === 'undefined') return
      let scheduled = false
      let observer = null
      let lastCss = ''
      const SVG_NS = 'http://www.w3.org/2000/svg'
      const inSidebar = (node) => {
        const el = node && node.nodeType === 1 ? node : (node && node.parentElement)
        if (!el || !el.closest) return false
        try {
          return !!(el.closest('[data-sidebar-list-area]') || el.closest('[role="tree"]') || el.closest('[data-row-key^="session:"]'))
        } catch (e) { return false }
      }
      const touchesSidebar = (m) => {
        if (inSidebar(m.target)) return true
        const list = m.addedNodes || []
        for (const n of list) {
          if (!n || n.nodeType !== 1) continue
          try {
            if ((n.matches && (n.matches('[data-sidebar-list-area]') || n.matches('[role="tree"]') || n.matches('[data-row-key^="session:"]'))) || (n.querySelector && n.querySelector('[data-row-key^="session:"]'))) return true
          } catch (e) { /* ignore */ }
        }
        return false
      }
      const observe = () => {
        try { observer.observe(document.body, { childList: true, subtree: true }) } catch (e) { /* ignore */ }
      }

      function makeToggle() {
        const wrap = document.createElement('span')
        wrap.setAttribute('data-sdf-fork-ui', 'toggle')
        wrap.style.cssText = 'display:inline-flex;align-items:center;margin-left:4px;flex:0 0 auto;'
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.style.cssText = 'width:26px;height:26px;padding:0;border:none;border-radius:50%;background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;transition:background .15s;'
        const svg = document.createElementNS(SVG_NS, 'svg')
        svg.setAttribute('width', '16')
        svg.setAttribute('height', '16')
        svg.setAttribute('viewBox', '0 0 24 24')
        svg.setAttribute('fill', 'none')
        svg.setAttribute('stroke', 'currentColor')
        svg.setAttribute('stroke-width', '2.4')
        svg.setAttribute('stroke-linecap', 'round')
        svg.setAttribute('stroke-linejoin', 'round')
        svg.style.cssText = 'display:block;'
        const poly = document.createElementNS(SVG_NS, 'polyline')
        poly.setAttribute('points', '6 9 12 15 18 9')
        svg.appendChild(poly)
        btn.appendChild(svg)
        btn.addEventListener('mouseenter', () => { btn.style.background = 'var(--dsw-alias-bg-overlay)' })
        btn.addEventListener('mouseleave', () => { btn.style.background = 'transparent' })
        wrap.appendChild(btn)
        return wrap
      }
      function makeChip() {
        const chip = document.createElement('span')
        chip.setAttribute('data-sdf-fork-ui', 'chip')
        chip.textContent = 'fork'
        chip.style.cssText = 'font-size:10px;line-height:16px;opacity:0.65;padding:0 5px;margin-left:6px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);white-space:nowrap;flex:0 0 auto;'
        return chip
      }
      function makeBell() {
        const wrap = document.createElement('span')
        wrap.setAttribute('data-sdf-fx', 'dot')
        wrap.title = '会话已完成（未查看）'
        const svg = document.createElementNS(SVG_NS, 'svg')
        svg.setAttribute('width', '14')
        svg.setAttribute('height', '14')
        svg.setAttribute('viewBox', '0 0 24 24')
        svg.setAttribute('fill', 'none')
        svg.setAttribute('stroke', 'currentColor')
        svg.setAttribute('stroke-width', '2')
        svg.setAttribute('stroke-linecap', 'round')
        svg.setAttribute('stroke-linejoin', 'round')
        const p1 = document.createElementNS(SVG_NS, 'path')
        p1.setAttribute('d', 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9')
        const p2 = document.createElementNS(SVG_NS, 'path')
        p2.setAttribute('d', 'M13.73 21a2 2 0 0 1-3.46 0')
        svg.appendChild(p1)
        svg.appendChild(p2)
        wrap.appendChild(svg)
        return wrap
      }

      const ensureStyle = () => {
        let st = document.querySelector('style[data-plugin-css="session-date-folders-effects"]')
        if (!st) {
          st = document.createElement('style')
          st.setAttribute('data-plugin-css', 'session-date-folders-effects')
          ;(document.head || document.documentElement).appendChild(st)
        }
        return st
      }

      const applyNow = () => {
        scheduled = false
        try {
          if (observer) observer.disconnect()
          const prefs = prefsStore.get()
          const links = prefs.links || {}
          const collapsed = prefs.collapsed || {}
          const effect = prefs.runEffect || 'marquee'
          const dotColor = /^#[0-9a-fA-F]{6}$/.test(prefs.doneDotColor || '') ? prefs.doneDotColor : '#22c55e'

          const hidden = []
          const seen = new Set()
          const walkHide = (id) => {
            for (const c of (links[id] || [])) {
              if (!seen.has(c)) { seen.add(c); hidden.push(c); walkHide(c) }
            }
          }
          for (const pid of Object.keys(links)) if (collapsed[pid]) walkHide(pid)

          const cssParts = []
          for (const id of hidden) cssParts.push('[data-row-key="session:' + id + '"]{display:none !important;}')
          for (const pid of Object.keys(links)) {
            for (const c of (links[pid] || [])) {
              cssParts.push('[data-row-key="session:' + c + '"]{padding-inline-start:calc(var(--dsh-sidebar-row-padding,8px) + 18px) !important;}')
            }
          }
          // ���� �� CSS order �ѷֲ��ӻỰ�ŵ����Ự���·������ᶯ React ������ DOM �ڵ㣩����
          ;(function applyOrder() {
            try {
              const rowsInDoc = Array.from(document.querySelectorAll('[data-row-key^="session:"]'))
              if (rowsInDoc.length === 0) return
              const byId = new Map()
              for (const r of rowsInDoc) byId.set((r.getAttribute('data-row-key') || '').slice('session:'.length), r)
              // ��ԭʼ˳���в���ֲ����У����ص�Ҳ�𣩣��ٰ����ǲ嵽�������Ự֮�󣨵ݹ飩��
              const isDescendant = new Map()
              const markDesc = (pid, root) => {
                for (const cid of (links[pid] || [])) {
                  if (isDescendant.has(cid)) continue
                  isDescendant.set(cid, root)
                  markDesc(cid, root)
                }
              }
              for (const pid of Object.keys(links)) if (byId.has(pid)) markDesc(pid, pid)
              const containerOf = new Map()
              for (const r of rowsInDoc) {
                const parent = r.parentElement
                if (!parent || !parent.children) continue
                if (!containerOf.has(parent)) containerOf.set(parent, [])
                containerOf.get(parent).push(r)
              }
              for (const [container, rows] of containerOf) {
                // ȥ�����ڷֲ������У��������ǵ� DOM �ڵ��ݴ棩
                const rootsInContainer = rows.filter((r) => !isDescendant.has((r.getAttribute('data-row-key') || '').slice('session:'.length)))
                const buildSequence = (rootRows) => {
                  const seq = []
                  for (const r of rootRows) {
                    seq.push(r)
                    const id = (r.getAttribute('data-row-key') || '').slice('session:'.length)
                    const walk = (pid) => {
                      for (const cid of (links[pid] || [])) {
                        const child = byId.get(cid)
                        if (child && child.parentElement === container) { seq.push(child); walk(cid) }
                      }
                    }
                    walk(id)
                  }
                  return seq
                }
                const sequence = buildSequence(rootsInContainer)
                const nonSession = Array.from(container.children).filter((ch) => !(ch.getAttribute && ch.getAttribute('data-row-key') && ch.getAttribute('data-row-key').startsWith('session:')))
                // �� CSS grid + order ��ʵ���Ӿ�˳�򣨲��ƶ��ڵ㣩
                if (sequence.length > 0) {
                  container.style.display = 'grid'
                  container.style.gridAutoFlow = 'row'
                  for (const ch of nonSession) ch.style.order = '-1'
                  sequence.forEach((r, idx) => { r.style.order = String(idx) })
                }
              }
            } catch (e) { /* ignore */ }
          })()

          cssParts.push(
            '[data-sdf-fork-ui="toggle"] svg { display: block; transition: transform .15s; transform: rotate(0deg); }',
            '[data-sdf-fork-ui="toggle"][data-collapsed="1"] svg { transform: rotate(-90deg); }',
            '[data-sdf-fx="bar"] { position: absolute; left: 30px; right: 14px; bottom: 2px; height: 2px; border-radius: 2px; overflow: hidden; pointer-events: none; z-index: 2; }',
            '.sdf-fx-inner { position: absolute; top: 0; bottom: 0; border-radius: 2px; }',
            '.sdf-fx-marquee { width: 42%; background: linear-gradient(90deg, transparent, var(--dsw-alias-brand-primary), transparent); animation: sdf-marquee 1.3s linear infinite; }',
            '@keyframes sdf-marquee { 0% { left: -42%; } 100% { left: 100%; } }',
            '.sdf-fx-breath { left: 0; width: 100%; background: var(--dsw-alias-brand-primary); animation: sdf-breath 1.6s ease-in-out infinite; }',
            '@keyframes sdf-breath { 0%, 100% { opacity: 0.25; box-shadow: 0 0 2px transparent; } 50% { opacity: 1; box-shadow: 0 0 8px var(--dsw-alias-brand-primary); } }',
            '.sdf-fx-flow { width: 60%; background: linear-gradient(90deg, transparent, #7dd3fc, var(--dsw-alias-brand-primary), transparent); animation: sdf-marquee 0.9s linear infinite; }',
            '.sdf-fx-neon { left: 0; width: 100%; background: linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6, #22d3ee); background-size: 200% 100%; animation: sdf-neon 1.4s linear infinite; }',
            '.sdf-fx-rainbow { left: 0; width: 100%; background: linear-gradient(90deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7, #ef4444); background-size: 200% 100%; animation: sdf-neon 1.1s linear infinite; }',
            '@keyframes sdf-neon { 0% { background-position: 0% 0; } 100% { background-position: 200% 0; } }',
            '[data-sdf-fx="dot"] { width: 14px; height: 14px; display: inline-flex; align-items: center; justify-content: center; margin-left: 6px; flex: 0 0 auto; pointer-events: none; }',
          )
          const css = cssParts.join('\n')
          const st = ensureStyle()
          if (lastCss !== css) { st.textContent = css; lastCss = css }

          const rowOf = (id) => {
            const rows = document.querySelectorAll('[data-row-key="session:' + id + '"]')
            return rows.length > 0 ? rows[0] : null
          }
          const keep = new Set()
          const keepFx = new Set()

          for (const pid of Object.keys(links)) {
            const parentRow = rowOf(pid)
            const kids = links[pid] || []
            if (!parentRow || kids.length === 0) continue
            // ֻ�е�ǰ������ȷʵ��������һ���ֲ��ӻỰ��ʱ������ʾ�۵���ť��
            const hasAnyChildRow = (function check(id) {
              for (const cid of (links[id] || [])) {
                if (rowOf(cid)) return true
                if (check(cid)) return true
              }
              return false
            })(pid)
            if (!hasAnyChildRow) continue
            const isCollapsed = !!collapsed[pid]

            let wrap = null
            for (const child of parentRow.children) {
              if (child.getAttribute('data-sdf-fork-ui') === 'toggle') { wrap = child; break }
            }
            if (!wrap) { wrap = makeToggle(); parentRow.appendChild(wrap) }
            keep.add(wrap)
            const btn = wrap.firstElementChild
            const svg = btn.firstElementChild
            btn.onclick = (e) => { e.preventDefault(); e.stopPropagation(); toggleFork(pid, !isCollapsed) }
            const flag = isCollapsed ? '1' : '0'
            wrap.dataset.collapsed = flag
            btn.dataset.collapsed = flag
            btn.dataset.count = String(kids.length)
            btn.title = isCollapsed ? T.forkExpand : T.forkCollapse
            btn.setAttribute('aria-label', (isCollapsed ? T.forkExpand : T.forkCollapse) + ' (' + kids.length + ')')

            // �����ⲿ�ᶯ React �������нڵ㣺ֻ�����зֲ��ӻỰ�м� fork ��ǡ�
            const markChildren = (parentId) => {
              for (const cid of (links[parentId] || [])) {
                const row = rowOf(cid)
                if (row) {
                  let chip = null
                  for (const child of row.children) {
                    if (child.getAttribute('data-sdf-fork-ui') === 'chip') { chip = child; break }
                  }
                  if (!chip) { chip = makeChip(); row.appendChild(chip) }
                  keep.add(chip)
                }
                markChildren(cid)
              }
            }
            markChildren(pid)
          }

          const rows = document.querySelectorAll('[data-row-key^="session:"]')
          for (const row of rows) {
            const key = row.getAttribute('data-row-key') || ''
            const id = key.slice('session:'.length)
            const isRunning = runState.running.has(id)
            row.style.position = 'relative'
            let bar = null
            for (const ch of row.children) { if (ch.getAttribute('data-sdf-fx') === 'bar') { bar = ch; break } }
            if (isRunning && effect !== 'off') {
              if (!bar) {
                bar = document.createElement('span')
                bar.setAttribute('data-sdf-fx', 'bar')
                const inner = document.createElement('span')
                inner.setAttribute('data-sdf-fx-inner', '1')
                bar.appendChild(inner)
                row.appendChild(bar)
              }
              keepFx.add(bar)
              const inner = bar.firstElementChild
              if (inner) {
                const cls = 'sdf-fx-inner sdf-fx-' + effect
                if (inner.className !== cls) inner.className = cls
              }
              const titleEl = (() => {
                for (const ch of row.children) {
                  if (ch.getAttribute('data-sdf-fx')) continue
                  if (ch.getAttribute('data-sdf-fork-ui')) continue
                  const cls = typeof ch.className === 'string' ? ch.className : ''
                  if (ch.tagName === 'SPAN' && /title/i.test(cls)) return ch
                }
                const spans = row.querySelectorAll(':scope > span')
                return spans.length > 1 ? spans[1] : null
              })()
              if (titleEl) {
                const left = titleEl.offsetLeft
                const width = titleEl.offsetWidth || 80
                const top = titleEl.offsetTop + titleEl.offsetHeight - 1
                bar.style.left = left + 'px'
                bar.style.width = width + 'px'
                bar.style.right = 'auto'
                bar.style.top = top + 'px'
                bar.style.bottom = 'auto'
              }
            } else if (bar) {
              bar.remove()
            }
          }

          for (const el of document.querySelectorAll('[data-sdf-fork-ui]')) {
            if (!keep.has(el)) el.remove()
          }
          for (const el of document.querySelectorAll('[data-sdf-fx]')) {
            if (!keepFx.has(el)) el.remove()
          }
          if (observer) observe()
        } catch (e) {
          if (observer) observe()
        }
      }

      const schedule = () => {
        if (scheduled) return
        scheduled = true
        setTimeout(applyNow, 60)
      }
      refreshRunEffects = schedule
      prefsStore.subscribe(schedule)
      try { window.addEventListener('resize', schedule) } catch (e) { /* ignore */ }
      try {
        observer = new MutationObserver((mutations) => {
          for (const m of mutations) {
            if (touchesSidebar(m)) { schedule(); break }
          }
        })
        observe()
      } catch (e) { /* ignore */ }
      schedule()
    }

    // Direct sound watcher: api-session/status events + uiSession.sessionStatus fallback.
    function installSoundWatcher(ctx) {
      const observeRunning = (sessionId, isRunning) => applyRunningState(sessionId, isRunning)
      try {
        ctx.inject(['remote'], (scope) => {
          try {
            const remote = scope.remote || (typeof scope.get === 'function' ? scope.get('remote') : undefined)
            if (!remote || typeof remote.$on !== 'function') return
            const off = remote.$on('api-session/status', (sessionId, isRunning) => observeRunning(sessionId, isRunning))
            if (typeof off === 'function' && typeof scope.effect === 'function') scope.effect(() => off)
          } catch (e) { /* ignore */ }
        })
      } catch (e) { /* ignore */ }
      try {
        ctx.inject(['uiSession.sessionStatus'], (scope) => {
          try {
            const status = (typeof scope.get === 'function' ? scope.get('uiSession.sessionStatus') : undefined)
              || scope['uiSession.sessionStatus']
              || (scope.uiSession && scope.uiSession.sessionStatus)
            if (!status || typeof status.subscribe !== 'function') return
            const prev = new Map()
            const update = () => {
              const snap = status.getSnapshot ? status.getSnapshot() : null
              if (!snap || typeof snap.forEach !== 'function') return
              snap.forEach((st, id) => {
                const now = st ? st.running : undefined
                if (st && st.completionUnread === true) runState.unread.add(String(id))
                else runState.unread.delete(String(id))
                if (prev.get(id) !== now) {
                  prev.set(id, now)
                  if (now === true || now === false) observeRunning(id, now)
                }
              })
              try { if (refreshRunEffects) refreshRunEffects() } catch (e) { /* ignore */ }
            }
            update()
            const off = status.subscribe(update)
            if (typeof off === 'function' && typeof scope.effect === 'function') scope.effect(() => off)
          } catch (e) { /* ignore */ }
        })
      } catch (e) { /* ignore */ }
      try {
        ctx.inject(['sessions'], (scope) => {
          try {
            const svc = (typeof scope.get === 'function' ? scope.get('sessions') : scope.sessions) || scope.sessions
            const list = svc && svc.list
            if (!list || typeof list.subscribe !== 'function') return
            const prev = new Map()
            const update = () => {
              const snap = list.getSnapshot ? list.getSnapshot() : null
              if (!snap || !snap.byId) return
              for (const [id, row] of Object.entries(snap.byId)) {
                const now = row ? row.running : undefined
                if (typeof now === 'boolean' && prev.get(id) !== now) {
                  prev.set(id, now)
                  observeRunning(id, now)
                }
              }
            }
            update()
            const off = list.subscribe(update)
            if (typeof off === 'function' && typeof scope.effect === 'function') scope.effect(() => off)
          } catch (e) { /* ignore */ }
        })
      } catch (e) { /* ignore */ }
    }

    return {
      // `slots` is required; `configForms` is optional — a deployment without the
      // settings UI still loads this plugin, and the settings page/dock simply hide.
      inject: ['slots'],
      apply(ctx) {
        // Load prefs (sound + fork links) and record ordinary forks.
        void refreshPrefs()
        try {
          const uw = ctx.get ? ctx.get('uiWorkspace') : undefined
          if (uw) workspaceApi = uw
        } catch (e) { /* ignore */ }
        try {
          ctx.inject(['uiWorkspace'], (scope) => {
            try { workspaceApi = scope.uiWorkspace || (scope.get && scope.get('uiWorkspace')) || workspaceApi } catch (e) { /* ignore */ }
          })
        } catch (e) { /* ignore */ }
        installSidebarFx()
        installRunningPoller()
        installSoundWatcher(ctx)
        ctx.inject(['sessions'], (scope) => {
          try {
            const svc = (typeof scope.get === 'function' ? scope.get('sessions') : scope.sessions) || scope.sessions
            if (!svc || svc.__sessionDateFoldersForkWrapped) return
            const orig = svc.fork
            if (typeof orig !== 'function') return
            const wrapped = function (opts) {
              const result = orig.apply(this, arguments)
              if (opts && typeof opts.sessionId === 'string' && (!opts.origin || opts.origin !== 'side')) {
                Promise.resolve(result).then(async (childId) => {
                  if (typeof childId === 'string' && childId && childId !== opts.sessionId) {
                    try { applyPrefs(await postApi({ op: 'fork-link-add', parentId: opts.sessionId, childId })) } catch (e) { /* ignore */ }
                  }
                }).catch(() => {})
              }
              return result
            }
            try { svc.fork = wrapped } catch (e) { /* ignore */ }
            if (svc.fork !== wrapped) {
              try { Object.defineProperty(svc, 'fork', { value: wrapped, configurable: true, writable: true }) } catch (e) { /* ignore */ }
            }
            if (svc.fork === wrapped) svc.__sessionDateFoldersForkWrapped = true
          } catch (e) { /* ignore */ }
        })

        // 1) A real page in the Settings sidebar (like 模型 / 插件管理 / 鲸鱼娘备份).
        ctx.inject(['configForms'], (scope) => {
          scope.slots.inject('settings.section', () => scope.slots.register({
            name: 'settings.section',
            id: 'session-date-folders',
            order: 17,
            label: () => T.navLabel,
          }, () => h(SettingsSection, { ctx: scope })))
        })

        // 2) Also keep the panel on this bundle's page in Plugins.
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config', id: 'session-date-folders-panel',
          key: '@local/dsh-session-date-folders', order: 5,
        }, (props) => h(PagePanel, { form: props && props.form })))

        // 3) Compact always-visible card under the composer.
        ctx.inject(['configForms'], (scope) => {
          scope.slots.inject('conversation.composer.dock', () => scope.slots.register({
            name: 'conversation.composer.dock', id: 'session-date-folders-dock', order: 40,
          }, () => h(DockCard, { ctx: scope })))
        })

        // 3.5) The custom-name dialog, rendered in the frame-wide overlay layer.
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'session-date-folders-rename-dialog', order: 60,
        }, () => h(RenameDialog, {})))

        // 4.5) Message actions: "倒回至此处" only on the user's own messages.
        ctx.slots.inject('conversation.chat.user-actions', () => ctx.slots.register({
          name: 'conversation.chat.user-actions', id: 'session-date-folders-rewind-user', order: 30,
        }, (props) => h(RewindAction, props)))
        ctx.slots.inject('conversation.chat.user-actions', () => ctx.slots.register({
          name: 'conversation.chat.user-actions', id: 'session-date-folders-fork-user', order: 31,
        }, (props) => h(ForkHereAction, props)))

        // 4.4) 会话行操作：有会话文件夹的会话在行尾显示「打开会话文件夹」按钮。
        ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action', id: 'session-date-folders-open-folder', order: 90,
        }, (props) => h(FolderRowAction, props)))

        // 4.5) 会话行尾槽位：已完成未查看的小铃铛（React 渲染，不手改行 DOM）。
        ctx.slots.inject('sidebar.session.row.trailing', () => ctx.slots.register({
          name: 'sidebar.session.row.trailing', id: 'session-date-folders-completion-bell', order: 5,
        }, (props) => h(CompletionBell, props)))

        // 4) 会话右键菜单：一级「打开会话文件夹」+ 一级「重命名文件夹 ›」二级菜单
        //    （用会话标题命名 / 自定义命名… / 取消标题命名）。
        ctx.inject(['contextMenus'], (scope) => {
          const renameTo = (sessionId, name) => postApi({ op: 'rename', sessionId, name })
          const openFolder = (sessionId) => openSessionFolderWithToast(sessionId)
          scope.effect(() => scope.contextMenus.register({
            id: 'session-date-folders.session-menu',
            target: 'session',
            order: 205,
            resolve: (target) => {
              const actions = [
                {
                  id: 'open-folder',
                  label: T.menuOpenFolder,
                  failureLabel: T.menuOpenFail,
                  run: () => openFolder(target.sessionId),
                },
              ]
              actions.push({
                  id: 'rename-folder',
                  label: T.menuRename,
                  icon: { key: 'workspace.rename' },
                  children: [
                    {
                      id: 'rename-by-title',
                      label: T.menuByTitle,
                      failureLabel: T.menuFail,
                      run: () => renameTo(target.sessionId, target.displayTitle),
                    },
                    {
                      id: 'rename-custom',
                      label: T.menuCustom,
                      failureLabel: T.menuFail,
                      run: () => openRenameDialog(target.sessionId, target.displayTitle),
                    },
                    {
                      id: 'rename-clear',
                      label: T.menuClearTitle,
                      failureLabel: T.menuFail,
                      run: () => renameTo(target.sessionId, ''),
                    },
                  ],
                })
              actions.push({
                id: 'cleanup-folder',
                label: T.menuCleanup,
                children: [
                  {
                    id: 'delete-session',
                    label: T.menuDeleteSession,
                    failureLabel: T.menuDeleteFail,
                    run: () => trashSession(target.sessionId),
                  },
                  {
                    id: 'purge-session',
                    label: T.menuPurgeSession,
                    failureLabel: T.menuDeleteFail,
                    run: () => purgeSession(target.sessionId),
                  },
                  {
                    id: 'delete-session-and-folder',
                    label: T.menuDeleteSessionFolder,
                    failureLabel: T.menuDeleteFail,
                    run: () => deleteSessionAndFolder(target.sessionId),
                  },
                  {
                    id: 'delete-folder-only',
                    label: T.menuDeleteFolderOnly,
                    failureLabel: T.menuDeleteFail,
                    run: () => deleteFolderOnly(target.sessionId),
                  },
                ],
              })
              return actions
            },
          }), 'session-date-folders: session menu')
        })
      },
    }
  },
})
