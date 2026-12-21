# Dream Art Studio 技术架构

- 版本：1.0
- 状态：架构基线 / 待实施验证

## 1. 总体架构

采用 Electron + React + TypeScript 的本地桌面应用。Renderer 负责界面与交互；Electron Main 负责受控应用服务、文件系统、数据库和任务编排；图像处理与模型接入通过独立模块和 Provider 接口实现。

```text
Renderer (React)
  ├─ Standards & References UI
  ├─ Generation Studio UI
  ├─ Sprite Processing UI
  ├─ Asset Preview UI (Canvas 2D)
  └─ Asset Library UI
          │ typed IPC / preload API
Electron Main
  ├─ Application Services
  ├─ Generation Orchestrator
  ├─ Processing Pipeline
  ├─ Asset Library Service
  ├─ Workspace Service
  └─ Task Recovery
          │
Domain / Application Packages
  ├─ standards
  ├─ generation
  ├─ assets
  ├─ processing
  └─ preview contracts
          │
Infrastructure Adapters
  ├─ SQLite + Drizzle
  ├─ Filesystem
  ├─ Sharp
  ├─ Cloud Image Providers
  └─ ComfyUI Provider
```

## 2. 技术选型基线

| 领域 | 选择 | 说明 |
|---|---|---|
| Desktop | Electron | Windows 优先；Node.js 本地生态 |
| UI | React + TypeScript | 工作台界面 |
| Build | Vite | Renderer 开发构建 |
| Package manager | pnpm workspace | 单仓多包 |
| UI primitives | Tailwind CSS + shadcn/ui | 管理界面，不承担画布渲染 |
| State | Zustand | 本地交互状态 |
| Server/cache state | TanStack Query | 异步任务和持久化数据 |
| 2D preview | Native Canvas 2D | 网格、Sprite、锚点、组合预览 |
| Image processing | Sharp | 裁切、缩放、合成、格式与 Alpha 处理 |
| Database | SQLite + Drizzle | 任务、资产、标准索引 |
| Validation | Zod | IPC DTO、任务、Manifest 校验 |
| Tests | Vitest + Playwright | 单元、集成和桌面 UI 测试 |
| AI generation | Provider Adapter | 隔离模型和服务商差异 |

不引入 PixiJS、游戏引擎、Rust/Tauri 或 3D DCC 工具作为首期依赖。

## 3. 分层与依赖规则

- domain：纯类型、规则、状态机和校验，不依赖 Electron、React、Sharp 或 Provider。
- application：用例编排，只依赖 domain 和抽象端口。
- infrastructure：SQLite、文件系统、Sharp、ComfyUI、云端 API 的具体实现。
- desktop/main：组合根、IPC、生命周期和权限边界。
- desktop/renderer：展示和交互，通过 preload 暴露的类型化 API 访问能力。

依赖方向只能由外向内指向抽象；domain 不得反向依赖 UI 或基础设施。

## 4. Electron 安全边界

- 开启 contextIsolation。
- 禁用 nodeIntegration。
- Renderer 不得直接访问 Node.js、文件系统或 API Key。
- 通过 preload 暴露最小化、类型化 API。
- IPC 参数在 Main 侧使用 Zod 校验。
- 文件操作限制在用户配置的 Workspace 和明确授权路径。
- 外部 URL、模型端点和文件导入必须校验。
- 密钥优先使用操作系统安全存储；不得写入项目配置、日志或 Git。

## 5. 任务执行模型

生图和图像处理均视为持久化长任务，而不是一次性 UI 请求。

建议状态：
queued → running → succeeded | failed | cancelled

另有 retry_wait 状态用于退避重试。每个任务记录输入快照、Provider、模型标识、参数、标准版本、参考图版本、输出文件和错误摘要。

应用重启后扫描 running 状态任务，并依据 Provider 能力恢复查询；无法恢复的任务转为 interrupted，等待用户重试或处理。禁止静默重复扣费式提交。

## 6. Provider 契约

Generation Provider 至少提供：
- capability discovery
- submit generation
- query job
- cancel job（仅在服务商支持时）
- normalize provider errors

通用任务模型不应强行包含所有模型专属参数。模型专属参数放在经过 Schema 校验的 providerOptions 中，同时保存原始请求快照。

## 7. 图像处理边界

Sharp 负责确定性图像操作：裁切、缩放、合成、通道处理、格式转换和基础检查。背景移除、语义分割、部件识别等 AI 能力通过独立 Processing Provider 接入，不伪装成 Sharp 的内建能力。

原始生成文件只读保存。每个加工步骤产生新的派生文件，并记录来源和处理参数。

## 8. Canvas 2D 预览边界

Canvas 2D 仅用于资产检查与组合预览，不承担游戏运行时渲染。首期支持：
- 透明棋盘背景和图片查看
- 网格叠加
- Sprite 拖放、平移、缩放
- Anchor / Footprint / Bounds 辅助线
- 简单层级排序
- Mask 与季节调色预览（按需）

不实现物理、粒子、游戏动画系统或完整关卡编辑器。

## 9. 持久化策略

SQLite 保存结构化元数据；文件系统保存原图、派生图和正式资产。数据库路径、Workspace 路径和应用安装目录分离。正式资产通过导出流程进入 Dream Home Game 的资产目录；数据库和临时缓存默认不进入 Git。

## 10. 可观测性

每个任务有稳定 ID、结构化日志、阶段耗时、重试次数和关联文件。日志不得包含 API Key、授权头或敏感本地路径之外的个人信息。