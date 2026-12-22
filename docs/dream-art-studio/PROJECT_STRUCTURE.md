# Dream Art Studio 目录结构规划

本目录结构是目标结构，不代表所有目录已实现。采用 pnpm workspace，先保持少量包，只有出现独立复用边界时才拆包。

```text
Dream-Home-Game/
├─ apps/
│  └─ dream-art-studio/
│     ├─ electron/
│     │  ├─ main/
│     │  ├─ preload/
│     │  └─ ipc/
│     ├─ renderer/
│     │  ├─ app/
│     │  ├─ features/
│     │  │  ├─ standards/
│     │  │  ├─ generation/
│     │  │  ├─ processing/
│     │  │  ├─ preview/
│     │  │  └─ library/
│     │  ├─ components/
│     │  └─ styles/
│     ├─ resources/
│     └─ package.json
├─ packages/
│  ├─ domain/
│  ├─ application/
│  ├─ contracts/
│  ├─ providers/
│  │  ├─ image-generation/
│  │  └─ image-processing/
│  ├─ image-pipeline/
│  └─ persistence/
├─ standards/
│  ├─ world-grid/
│  ├─ art-style/
│  └─ asset-families/
├─ references/
│  └─ README.md
├─ assets/
│  ├─ inbox/
│  ├─ working/
│  ├─ review/
│  └─ approved/
├─ docs/
│  └─ dream-art-studio/
├─ scripts/
├─ package.json
├─ pnpm-workspace.yaml
└─ README.md
```

## 目录职责

- apps/dream-art-studio：桌面应用入口，不放可复用领域规则。
- packages/domain：Asset、GenerationTask、Standard、Family 等纯领域模型。
- packages/application：生成、加工、验收、导出用例。
- packages/contracts：跨进程 DTO、Provider 接口和 Manifest Schema。
- packages/providers：模型与处理服务适配器。
- packages/image-pipeline：确定性图片加工流水线。
- packages/persistence：SQLite Repository 和迁移。
- standards：可版本化、可读取的项目美术规范。
- references：参考图索引、来源、授权和用途记录；大图可外置。
- assets：经过流程管理的项目资产，不存放应用缓存。
- docs：产品、架构、决策、规范和操作说明。

## Workspace 数据与仓库数据

用户生成的原始图片、模型缓存、数据库和临时文件默认放在用户指定的 Workspace，不默认写入 Git 仓库。仓库只保存规范、源码、示例 Fixture、Manifest，以及明确批准入库的正式资产。

## 命名约定

- 文件和目录：kebab-case。
- TypeScript 类型：PascalCase。
- 变量和函数：camelCase。
- 常量：UPPER_SNAKE_CASE（仅真正常量）。
- 资产 ID：稳定、小写、snake_case，例如 tree_pine_001。
- 任务 ID：带类别前缀或 UUID，不能依赖显示名称作为身份。