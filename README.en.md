# Session Date Folders — DeepSeek Harness plugin

[简体中文](README.md) | **English**

Give every DeepSeek Harness (DSH) session its own dated folder, and automatically
collect the files the session generates into that folder.

## Features

- **One folder per session** — on the session's first file write, the plugin
  creates a folder in the workspace and moves the session's working directory
  into it, so later relative writes land there.
- **Turn-end sweep** — at the end of each turn it moves the session's freshly
  generated media/document files (images, video, audio, `.pdf`, `.docx`, …) from
  the workspace root into the session folder. This also catches files written via
  **absolute paths** or `pwsh`/scripts, which a working-directory switch alone
  cannot redirect.
- **Settings UI** — switch the auto-naming mode (**by date** / **by title**) from
  the Settings page, the plugin page, or a small card under the composer.
- **Right-click rename (submenu)** — right-click a session → **Rename folder**:
  - **Use session title** → `title-date`
  - **Custom name…** (dialog input, with a "use session title" shortcut) → `name-date`
  - **Remove title (date only)** → `date`
  The date always stays after the name.
- **Open folder (top-level)** — right-click a session → **Open session folder** to open that session's folder in the OS file manager.
- **Forked-session folding** — after forking a session, the fork child folds under its source (marked `fork N`, toggle with ▸/▾ or the context menu; new forks start collapsed).
- **Session notification sound** — plays a sound when any session finishes a reply (default: Chime). In Settings → Session folder settings → Session notification sound choose the sound (Off / OpenCode style / Ding / Ding-dong / Chime / Bell / Marimba / Bubble / Success / Soft / Pop), adjust the volume and preview; also available on the plugin page and in the dropdown under the composer.
- **Delete folder with session** — toggle in Settings → Session folder settings → Folder (off by default): when a session is deleted (moved to trash), also delete its folder on disk.
- **Rewind to here** — a circular-arrow button on user/assistant message actions: forks the session at the event before that message, opens the new session and archives the source.
- **Running effects** — while a session is replying, an effect (Marquee / Breath / Flow / Neon / Rainbow, chosen with a live preview in Settings → Session folder settings → Running effects) animates right under the title; when done it stops and a small bell (color configurable, only for completed-unread sessions; disappears once viewed) shows at the end. The official spinner is kept.
- **Message actions** — the user's own messages get "Rewind to here" and "Fork session" buttons (fork starts a new session from that message and nests it under the source).

## Naming

- `naming = date` (default): folder = a date-time stamp, e.g. `2026-12-10-13-21-28`.
- `naming = title`: the session title at creation time; an empty title falls back to the date.
- After a right-click rename the name is always `name-date`, e.g. `red-rose-ad-2026-12-10-13-21-28`.
- Windows-forbidden characters are replaced; duplicate names get `-2`, `-3`.

## Install

In the DSH desktop app, use the plugin manager's "install from local directory"
pointed at this repo, or link it in the profile:

```yaml
# profile package.json
"@local/dsh-session-date-folders": "link:<path-to-this-repo>"
```

`cordis.patch.yml` inserts the plugin row into the composition.

## Config

| key | default | meaning |
| --- | --- | --- |
| `naming` | `date` | auto-folder naming: `date` / `title` |
| `strategy` | `move` | collect outputs by moving (`move`) or copying (`copy`) |
| `sweepRoot` | `true` | move new root-level outputs into the folder at turn end |

## Limits

- The right-click "Rename folder" only works for an **open** session (a live
  agent) that already has a folder, because renaming must also update the
  session's persisted working directory.
- The turn-end sweep only scans the workspace **top level** and only
  media/document extensions; it never touches code or config.

## Compatibility

- Supports DSH **0.3** (`engines.dsh: ^0.2.3-alpha.2 || ^0.3.0-rc.1`).
- Since 0.3 the public `Agent` no longer carries `.session`, so the plugin resolves
  the Session through `ctx.sessions.get(agent.id)`; the 0.2 `agent.session` shape is
  still supported, so both versions work.

## License

MIT
