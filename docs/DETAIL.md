# Session date folders

Gives each Session its own folder in the workspace, named by the date and time
the Session first writes a file (or by the Session title, per the setting), and
keeps that Session's file output inside it.

## What it does

It uses two cooperating mechanisms so that **both** relative-path writes and
absolute-path / shell writes end up inside the Session folder:

1. **First built-in write** — when a Session is about to run its first
   file-producing tool (`write`, `edit`, or `apply_patch`), the plugin creates a
   folder next to where the Session was working and moves the Session's working
   directory onto it. The in-flight call is asked to retry once with the same
   relative path, so the file is created inside the new folder; every later
   relative write resolves there too.

2. **Turn-end sweep** — at the end of each turn (`agent/turn-stopping`) the
   plugin scans the **top level of the workspace root** and moves any *new*
   media/document files (images, video, audio, `.pdf`, `.docx`, `.pptx`,
   `.xlsx`, `.zip`, `.srt`, …) that appeared during this Session into the
   Session folder. This catches files that generation tools (image/video
   exporters, ffmpeg, scripts) write with **absolute paths** or via
   `pwsh Copy-Item …`, which the working-directory switch cannot redirect.

The sweep only touches the root's top-level files, only media/document
extensions (never code or config), and only files modified at or after the
Session was created — so pre-existing files and other Sessions' folders are left
alone. Sweeping at turn end (not per tool) keeps previews / `present` working
during the turn.

- A Session that never produces a file creates **no** folder.

## Setting: folder naming

The plugin has one setting, **Folder naming** (`naming`). You can change it from
a friendly on-screen control instead of editing config by hand:

- **In Settings** there is a dedicated page, **会话文件夹 / Session folders**, in
  the settings navigation (beside 模型, 插件管理, 鲸鱼娘备份, …). It has a big page
  header, two large choice cards, a short explanation of each mode, and a line
  showing the current choice. This is the primary interface for the setting.
- **Under the chat box** there is a small always-visible card: two big buttons,
  📅 **按日期 / By date** and 📝 **按标题 / By title**. The active one is
  highlighted with a ✓; click the other to switch.
- **On this plugin's page in Plugins** there is a larger panel with the same two
  big buttons and short examples, made to be easy for anyone (including a child)
  to understand.

All three controls edit the same setting through the shared config-form service,
so a change made anywhere is reflected everywhere.

The two modes:

- `date` (default) — name the folder by the local date and time, for example
  `2026-11-25-19-37-04`.
- `title` — name the folder after the Session title, for example
  `Fix the login redirect`. An empty or missing title falls back to the date
  stamp. Characters Windows forbids (`< > : " / \ | ? *`), control characters,
  a leading or trailing dot/space, and reserved device names are sanitized; the
  name is capped at 80 characters.

Switching restarts the plugin so the new mode applies to Sessions that write
files after the change; folders created earlier keep their names.

## 重命名文件夹（右键二级菜单）

在左侧会话列表右键任意会话 → **重命名文件夹**，展开一个二级菜单，三种方式：

- **用会话标题命名**：文件夹名 = `会话标题-日期`。
- **自定义命名…**：弹窗输入任意名字（可点「用会话标题」快速填入），文件夹名 = `名字-日期`。
- **取消标题命名（只保留日期）**：去掉名字，文件夹名只剩 `日期`。

规则：

- 名字在前、**日期在后且保留不变**，例如 `红木香广告-2026-12-10-13-21-28`。
- 名字里的 Windows 非法字符会被替换；同名自动加 `-2`、`-3`。
- 仅对**已打开（正在会话里）且已有文件夹**的会话生效，否则会提示先打开该会话。
  重命名后会同步更新会话的工作目录，下次恢复仍指向新文件夹。

## 打开会话文件夹（右键一级菜单）

右键某个会话 → **打开会话文件夹**，会在系统的文件管理器（Windows 资源管理器）里
直接打开该会话的文件夹。同样只对**已打开且有文件夹**的会话生效。

## Behaviour and limits

### DSH 版本兼容

- 本插件支持 DSH 0.2 与 0.3（`engines.dsh: ^0.2.3-alpha.2 || ^0.3.0-rc.1`）。
- 0.3 起公开的 `Agent` 只有 `id`，不再有 `.session`；插件用 `ctx.sessions.get(agent.id)`
  取 Session（`inject` 因此增加了 `sessions`）。0.2 的 `agent.session` 依旧可用。

- The working-directory move is recorded in the Session log as a
  `workspace-root/change` event, so it survives reloads and resume.
- The turn-end sweep is what guarantees absolute-path and shell-written outputs
  are collected too; it is controlled by the `sweepRoot` setting (default on)
  and `strategy` (`move` removes the original from the root, `copy` keeps both).
- Only tools that resolve paths against the Session working directory are
  redirected by mechanism 1 — the built-in `write`, `edit`, and `apply_patch`
  tools. Anything they (or shell commands) write with an absolute path outside
  the folder is caught by mechanism 2 at turn end.
- If a Session's working directory was already moved by something else before
  the first write (for example a worktree), the plugin leaves it untouched.
- When two Sessions resolve to the same name (same second, or same title), the
  later one gets a `-2`, `-3`, … suffix.

## 分叉会话折叠（Forked-session folding）

- 在会话上点击/右键「分叉会话」后，插件会记录「原会话 -> 分叉会话」的父子关系（保存在 DSH_HOME/storage/session-date-folders-prefs.json）。
- 分叉出来的会话默认**折叠**在原会话下面，原会话行会显示 ork N 标记和 ▸/▾ 展开/收起按钮（也可在会话右键菜单里切换）。
- 会话右键菜单里会多出「展开分叉会话 / 折叠分叉会话」。
- 仅记录插件加载之后**新建**的普通分叉；侧边会话（side）不记录。已存在的历史分叉无法自动识别。
- 折叠通过给对应行加 CSS display:none 实现，不改变会话本身的数据。

## 会话完成提示音（Completion sound）

- 任意会话回合结束（running: true -> false）时播放提示音（子智能体会话不响）。
- 在「设置 → 会话文件夹」页底部有【会话完成提示音】选择：关闭 / 叮 / 叮咚 / 悦耳 / 水滴，并带「试听」按钮。
- 提示音用 WebAudio 实时合成，不需要额外音频文件；设置保存在 DSH_HOME/storage/session-date-folders-prefs.json。
- 如果浏览器自动播放策略拦截，先在设置页点一次「试听」即可解锁发声。

## 设置页改版（v1.10.0）

- 设置导航改名为「会话文件夹设置」，页内分两个子选项：「文件夹」与「会话通知音」。
- 「会话通知音」：选择提示音（关闭/叮/叮咚/悦耳/水滴）、音量滑块（0-100%）、试听。提示音改为 HTMLAudio 内联 WAV 播放，并在首次点击时解锁自动播放。
- 「文件夹」：命名方式 + 「删除会话时同时删除文件夹」开关（默认关闭）。开启后当会话被删除（api-session/removed 且会话日志目录已消失）时，同时删除该会话的文件夹。
- 设置页、对话框、按钮改用 DSH 暗色/亮色主题 token（--dsw-alias-bg-layer-1/2、--dsw-alias-border-l1、--dsw-alias-label-primary 等），适配暗色界面。
- 设置命名空间同时兼容 session-date-folders 与 include:session-date-folders。
