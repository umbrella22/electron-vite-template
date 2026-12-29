# 构建与打包

## 桌面构建

在仓库根目录运行下列命令。只检查编译结果时使用 `build:desktop`，需要检查安装包内容时使用 `build:dir`。

```bash
pnpm run build:desktop  # 仅编译主进程、preload 和渲染进程
pnpm run build:dir      # 编译并生成免安装目录
pnpm run build          # 编译并生成当前平台的安装包
```

`apps/desktop/ikaros.config.mjs` 是构建入口。Ikaros 的 `desktopClient` 平台将三个目标输出到 `apps/desktop/dist/electron/`。

| 目标 | 构建工具 | 产物 |
| --- | --- | --- |
| 主进程 | Rspack | `main/main.cjs` |
| preload | Rspack | `main/preload.cjs` |
| 渲染进程 | Vite、Vue 和 Vue JSX 插件 | `renderer/index.html` 和静态资源 |

运行以下命令查看开发与生产模式的构建计划和诊断摘要。去掉 `--redact` 会生成完整报告，分享前请检查环境变量。

```bash
pnpm --filter desktop exec ikaros inspect -p desktopClient --command server --redact
pnpm --filter desktop exec ikaros inspect -p desktopClient -m prod --redact
```

## electron-builder 配置

打包配置在 `apps/desktop/build.json`。

- `files: ["dist/electron/**/*"]`——指定应用代码目录，运行时外部依赖仍须声明在应用的 `dependencies` 中。
- `directories.output: "build"`——安装包输出到 `apps/desktop/build/`；
- `afterPack` 钩子（`afterPack.mjs`）负责把 `rootLib/<平台>/<架构>` 的二进制资源拷入应用。注意 **electron-builder 26.17 校验钩子必须位于应用目录内**，因此该文件不能移动到 `tools/build`；
- Windows 图标在 `apps/desktop/build/icons/`。

各平台产物：Windows 生成 nsis 安装器，macOS 生成 dmg（本机装有签名证书时会自动签名），Linux 生成 AppImage/deb。

## Web 版本

```bash
pnpm run build:web
```

仅构建渲染层为纯 Web 应用（`apps/desktop/dist/web`）。注意 Web 环境下不可调用任何 electron API；可用 `window.ipcBridge` 是否存在来区分运行环境。

## 环境文件

`apps/desktop/env/` 下按 `.env.环境名` 约定存放 dotenv 文件，`-m` 参数选择环境（未传时用 `.env`）。桌面和 Web 构建默认使用 `prod`。渲染层通过编译期宏 `__CONFIG__` 读取公开配置，请勿在其中放入密钥。

## 主进程产物形态

主进程使用单文件 CommonJS 入口 `main.cjs`，Node.js 内置模块、Electron 和 `semver` 保持外部引用。启用[字节码保护](/guide/bytecode)后，`main.cjs` 负责加载同目录下的 `main.bin`。

## 常见问题

- **打包出的应用启动即崩溃**：检查 `apps/desktop/package.json` 的 `main` 字段是否指向 `./dist/electron/main/main.cjs`，以及 `dist` 是否由当前代码构建（改完代码记得重新构建再打包）；
- **依赖装完但构建找不到模块**：确认依赖声明在使用它的包里。pnpm 严格解析下"别人装了我也能用"（幽灵依赖）不再成立；
- **签名失败（macOS）**：CI 或无证书环境可在环境变量中设置 `CSC_IDENTITY_AUTO_DISCOVERY=false` 跳过签名。
