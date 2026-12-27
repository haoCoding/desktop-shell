# Desktop Shell

跨平台桌面应用脚手架，基于 Tauri 2 + React + TypeScript。窗口、导航、设置、托盘和打包都已配好，加上你的页面就是一个应用。

*A cross-platform desktop app starter built with Tauri 2, React and TypeScript.*

## 功能

- 自定义标题栏（macOS 保留系统的红绿灯按钮）
- 侧边导航，一个数组配置全部页面
- 主题：跟随系统 / 浅色 / 深色
- 中文、英文界面，首次启动按系统语言选择
- 设置自动保存
- 系统托盘：关闭窗口时收进托盘，从托盘菜单退出
- 只运行一个实例，再次启动会唤出已有窗口
- 记住窗口的大小和位置
- GitHub Actions 构建 Windows、macOS、Linux 安装包

## 开发

需要 Node.js、Rust，以及 [Tauri 的系统依赖](https://v2.tauri.app/start/prerequisites/)。

```sh
npm install
npm run tauri dev     # 开发
npm test              # 测试
npm run tauri build   # 打包，产物在 src-tauri/target/release/bundle
```

## 添加页面

1. 在 `src/pages/` 下新建组件。
2. 在 `src/i18n.ts` 的 `nav` 里加上中英文名称。
3. 在 `src/pages.ts` 的数组里加一项。

## 改成你自己的应用

| 要改的内容 | 位置 |
|---|---|
| 应用名 | `src-tauri/tauri.conf.json` 的 `productName` 和窗口 `title`、`src-tauri/tauri.macos.conf.json` 的窗口 `title`、`index.html` 的 `<title>` |
| 应用标识（必须唯一，决定设置的存放目录） | `src-tauri/tauri.conf.json` 的 `identifier` |
| 包名、作者、仓库地址 | `src-tauri/Cargo.toml`、`package.json` |
| 图标 | 替换 `app-icon.svg`，运行 `npm run tauri icon app-icon.svg`，再删掉生成的 `src-tauri/icons/android` 和 `ios` |
| 窗口尺寸 | `tauri.conf.json` 和 `tauri.macos.conf.json` 都要改：后者会整体替换前者的窗口配置 |

## 发布

版本号只在 `src-tauri/Cargo.toml` 里维护。改完版本号或包名后，在 `src-tauri` 下运行 `cargo check`，把更新后的 `Cargo.lock` 一起提交，否则 CI 会失败。然后推送标签，GitHub Actions 会构建各平台安装包并创建一个草稿 Release：

```sh
git tag v0.1.0
git push origin v0.1.0
```

安装包没有用开发者证书签名（macOS 用的是临时签名）。首次打开时，Windows SmartScreen 会警告，macOS 需要在“系统设置 → 隐私与安全性”里手动允许。正式分发前请配置 [Windows](https://v2.tauri.app/distribute/sign/windows/) 和 [macOS](https://v2.tauri.app/distribute/sign/macos/) 的代码签名。

## 许可证

[MIT](LICENSE)
