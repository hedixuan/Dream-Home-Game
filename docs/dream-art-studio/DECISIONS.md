# Dream Art Studio Architecture Decision Records

本文件记录已形成的架构决策及其边界。被推翻的决策不得直接删除，应追加替代决策。

## ADR-001 — 2D-first 的 2.5D 美术生产

**状态：Accepted**

只生产 2D Sprite、透明图层、Mask 和图像序列等 2D 资产。2.5D 是空间投影与视觉表现方式，不意味着引入 3D 模型制作流程。

## ADR-002 — 本地桌面应用

**状态：Accepted**

采用 Windows 优先的 Electron 桌面应用。原因：本地文件工作流、Node.js 图片处理生态、ComfyUI 接入和批量任务管理。首期不建设云端 SaaS。

## ADR-003 — Electron + React + TypeScript

**状态：Accepted**

Renderer 使用 React + TypeScript + Vite；Main 负责本地应用服务。开启 contextIsolation，禁用 nodeIntegration，使用最小化 preload API。

## ADR-004 — 原生 Canvas 2D，不引入 PixiJS

**状态：Accepted**

预览工作区是资产检查与组合工具，不是游戏渲染器。首期使用 Canvas 2D；只有出现可测量的性能或表现需求时，才评估 WebGL2 专用预览模块。

## ADR-005 — Sharp 用于确定性图片处理

**状态：Accepted**

Sharp 用于裁切、缩放、格式转换、合成和通道操作。背景移除、语义分割等模型能力必须通过独立 Provider 接入。

## ADR-006 — SQLite + 文件系统

**状态：Accepted**

SQLite 管理元数据和任务状态；文件系统保存图片。数据库、缓存和原始生成批次默认不进入 Git；经批准的正式资产、规范和 Manifest 可入库。

## ADR-007 — Provider Adapter

**状态：Accepted**

云端图像模型和 ComfyUI 通过统一 Provider 契约接入。模型专属参数隔离在 providerOptions，不污染通用领域模型。

## ADR-008 — 人工最终验收

**状态：Accepted**

自动化检查只能报告技术问题或提供辅助评分。正式资产批准由用户明确完成，AI 不得自我批准。