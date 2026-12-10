# 会话日期文件夹 · Session Date Folders

一个 DeepSeek Harness (DSH) 插件：给每个会话一个专属文件夹，命名带日期，并自动把该会话生成的文件收进这个文件夹。

A DeepSeek Harness plugin that gives every session its own dated folder and automatically collects the files the session generates into it.

## 功能 Features

- **每个会话一个文件夹**：会话第一次保存文件时，在会话工作区里创建文件夹，并把工作目录切进去。
- **回合结束自动归集**：每个回合结束时，把工作区根目录里本会话新生成的图片/视频/音频/文档等产物，移动进会话文件夹——包括用绝对路径或 `pwsh`/脚本写出来的文件。
- **可视化设置**：在「设置 → 会话文件夹」页、插件页、以及聊天框下方小卡片里，切换命名方式（按日期 / 按标题）。
- **右键重命名（二级菜单）**：右键某个会话 →「重命名文件夹」→
  - 用会话标题命名 → `标题-日期`
  - 自定义命名…（弹窗输入，可一键填入标题）→ `名字-日期`
  - 取消标题命名（只保留日期）→ `日期`
  日期始终保留在名字后面。

## 命名规则 Naming

- `naming = date`（默认）：文件夹 = 日期时间戳，例如 `2026-12-10-13-21-28`。
- `naming = title`：创建时用会话标题，空标题退回日期。
- 右键重命名后统一形如：`名字-日期`，例如 `红木香广告-2026-12-10-13-21-28`。
- Windows 非法字符会被替换；同名自动加 `-2`、`-3`。

## 安装 Install

在 DSH 桌面版的插件管理里「安装本地目录」指向本仓库目录，或用本地链接：

```yaml
# profile package.json
"@local/dsh-session-date-folders": "link:<此仓库路径>"
```

`cordis.patch.yml` 会把插件那一行插入组合。

## 配置 Config

| 键 | 默认 | 说明 |
| --- | --- | --- |
| `naming` | `date` | 自动建文件夹时的命名方式：`date` / `title` |
| `strategy` | `move` | 归集产物用移动(`move`)还是复制(`copy`) |
| `sweepRoot` | `true` | 回合结束是否把根目录新产物收进会话文件夹 |

## 已知限制 Limits

- 「右键重命名文件夹」仅对**已打开**（正在会话里）且已有文件夹的会话生效，因为改名要同步更新会话的工作目录。
- 回合结束归集只扫工作区**顶层**文件、只认产物类扩展名（图片/视频/音频/文档等），不碰代码与配置。

## 许可 License

MIT
