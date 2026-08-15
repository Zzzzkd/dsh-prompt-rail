# DSH Prompt Rail（消息跳转条）

[English](README.md) | 中文

**Prompt Rail** 是 DeepSeek Harness Web 会话页的紧凑纵向提示词快速跳转条。每一条横杠对应一条**当前已加载的普通用户提示词**。悬停或键盘聚焦会展示预览；点击会滚动跳转到对应提示词。

![Prompt Rail](assets/screenshots/message-jump-rail.png)

## 效果

- 跳转条贴近会话侧边栏并保持上下居中。
- 每条都有 10px 高的可点击吸附区域；默认可见横杠为 8px × 3px 的浅色线。
- 悬停／聚焦项为深色 28px，附近横杠依次递减为 20px、14px、10px。
- 点击会记录当前选中提示词。鼠标离开后，全部横杠恢复默认长度，但选中项保持深色。
- assistant、工具、命令、steering 和注入上下文行不会进入导航；仅有一条提示词时也会显示。

## 源码仓库一键安装

Web 会话页需要 `conversation.chat.navigator` slot。安装器支持两种情况：

- Harness 已声明该 slot：构建 Harness 并安装 Prompt Rail；
- 已知的较早 Harness 版本：先应用对应的小型兼容补丁，再构建并安装 Prompt Rail。

当前版本支持尚未声明 slot 的提交 `fe2dc3101960bcb17ce4c6f7204b68a70200ed3d`。安装器遇到未知提交或存在未提交改动的仓库时，会在修改源码前停止。

将 Prompt Rail checkout 与官方 Harness checkout 放在同一目录下，然后在 Harness 根目录执行这一条安装命令：

```sh
node ../dsh-prompt-rail/compat/install.mjs
```

插件目录或 profile 不同时，显式指定：

```sh
node /path/to/dsh-prompt-rail/compat/install.mjs --harness-root /path/to/deepseek-harness --profile web
```

安装器会运行 `pnpm install`、重新生成公开客户端 slot 目录、构建 Harness，并将本插件以本地 `link:` 依赖加入选定 profile。请保留该路径中的 Prompt Rail checkout。它不会启动常驻服务；完成后执行：

```sh
pnpm dsh web
```

### Windows 一键安装并重启

Windows 源码 checkout 可在 Harness 根目录执行：

```bat
.\plugins\dsh-prompt-rail\install-and-restart.bat
```

脚本只会停止监听 3080 端口且命令行可识别为 `dsh web` 的 Node 进程，然后运行安装器、启动新的 Web 服务、等待端口可用并打开页面。如果 3080 被其他应用占用，脚本会停止并拒绝结束该应用。插件独立 clone 时也一样：在 Harness 根目录执行 `..\dsh-prompt-rail\install-and-restart.bat`。

如果更高版本的官方 Harness 仍未合入 slot，应先更新 Prompt Rail。安装器必须包含该提交对应的精确兼容补丁。

## 在已兼容的 Harness 上安装或更新

在 GitHub 发布带标签的 Release 后，已声明该 slot 的 Harness 可以直接安装不可变的发布归档：

```sh
dsh plugin --profile web add https://github.com/Zzzzkd/dsh-prompt-rail/archive/refs/tags/v0.1.0.tar.gz
```

安装后重启 `dsh web`。升级时，把命令中的标签换成新版本即可。

## 开发

开发时目录应为同级 checkout：

```text
workspace/
├─ dsh/                       # DeepSeek Harness checkout
└─ dsh-prompt-rail/
```

然后执行：

```sh
pnpm install
pnpm run check
```

`lib/` 会提交到仓库，因为 profile 安装时不会运行构建脚本，而是直接加载预构建的 Host 与浏览器文件。

## 发布检查清单

1. 为每一个要支持但未声明 slot 的 Harness 提交添加精确兼容补丁。
2. 执行 `pnpm run check`，并在干净的匹配 checkout 中运行 `node compat/install.mjs --apply-only`。
3. 提交源码、`lib/`、`compat/`、README、截图和 lockfile。
4. 推送 `v0.1.0` 标签，并以该标签创建 GitHub Release。
5. 在 Release 说明中写明兼容的 Harness 版本和提交哈希。

## 许可证

MIT
