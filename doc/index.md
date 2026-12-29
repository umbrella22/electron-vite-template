---
layout: home

hero:
  name: electron-vite-template
  tagline: pnpm monorepo 架构的 Electron + Vue3 桌面应用模板 —— 域分组类型化 IPC、contextBridge 安全模型、可选字节码保护
  image:
    src: /logo.png
    alt: electron-vite-template
  actions:
    - theme: brand
      text: 快速上手
      link: /guide/getting-started
    - theme: alt
      text: 项目介绍
      link: /guide/
    - theme: alt
      text: GitHub
      link: https://github.com/umbrella22/electron-vite-template

features:
  - icon: 📡
    title: 域分组类型化 IPC
    details: 所有通道在一份合同里按域声明（app:openWin、browser:selectTab），通道名、载荷、返回值全链路类型推导，漏实现直接编译报错
  - icon: 🛡️
    title: 安全模型开箱即用
    details: 全窗口 contextIsolation + sandbox，渲染进程唯一通道是 preload 暴露的白名单桥，渲染层零 Node 访问能力
  - icon: 📦
    title: pnpm monorepo
    details: apps/desktop 应用本体 + packages/ipc-contract 共享合同 + tools 构建工具链，边界清晰、依赖严格
  - icon: ⚡️
    title: Ikaros 4 构建
    details: Vite 提供渲染层热更新，Rspack 编译主进程和 preload。运行 ikaros inspect 可查看三个目标的构建计划和诊断信息。
  - icon: 🔒
    title: 可选字节码保护
    details: 主进程可编译为 V8 字节码（QQ 同源方案），两文件实现、零额外工具链，默认构建完全不受影响
  - icon: 🔄
    title: 双更新方案
    details: electron-updater 整包更新与增量热更新并存，热更新支持主进程与渲染进程内容替换，无需重新下载安装包
---
