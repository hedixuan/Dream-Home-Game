# Dream Art Studio Desktop App

本目录是 Electron 桌面应用的工程入口。当前仅建立 workspace 占位和边界说明，尚未实现可运行的 Electron / React 应用。

## 目标技术

- Electron Main / Preload
- React + TypeScript + Vite Renderer
- Native Canvas 2D Preview
- Typed IPC + Zod validation

## 开发约束

- Renderer 不直接访问 Node.js API。
- 所有文件、数据库和 Provider 操作经由 Main 暴露的受控 API。
- 不在 Renderer 中保存 Provider API Key。
- 具体实现按 docs/dream-art-studio/ROADMAP.md 的 M1 验收标准推进。
