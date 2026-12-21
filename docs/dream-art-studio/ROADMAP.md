# Dream Art Studio 实施路线图

状态：立项基线。每个 Milestone 必须有独立验收记录；未实现能力不得标记完成。

## M0 — 项目基线与决策收口

- [x] 项目企划书
- [x] 技术架构基线
- [x] 目标目录结构
- [x] 关键技术决策记录
- [ ] World Grid 规范与灰盒验证
- [ ] Art Style 规范
- [ ] Asset / Generation Schema

验收：规范之间不存在冲突，机器可读取 Schema 有版本和 Fixture。

## M1 — 桌面工程骨架

- [ ] pnpm workspace
- [ ] Electron Main / Preload / Renderer
- [ ] React + TypeScript + Vite
- [ ] IPC 类型契约和 Zod 校验
- [ ] SQLite 初始化与迁移
- [ ] Workspace 路径配置
- [ ] Vitest、Playwright、CI 基础

验收：Windows 开发环境可启动桌面应用；Renderer 无 Node.js 直通权限；测试可运行。

## M2 — 生成任务闭环

- [ ] Asset Family / Standard 读取
- [ ] GenerationTask Schema
- [ ] Provider 接口与能力描述
- [ ] ComfyUI Provider
- [ ] 首个云端 Provider（具体服务商另行决策）
- [ ] 任务持久化、状态机、重试与恢复
- [ ] 候选图与来源元数据归档

验收：同一任务可重现其输入配置；应用重启后任务状态可解释、可恢复或明确中断。

## M3 — Sprite 加工闭环

- [ ] Sharp 确定性处理
- [ ] Alpha / 尺寸 / 边缘检查
- [ ] 背景移除 Provider 接口
- [ ] Mask 生成与检查
- [ ] 部件分离工作流（允许人工校正）
- [ ] Manifest 生成

验收：原图不被覆盖；所有派生文件可追溯到来源与处理步骤。

## M4 — 2D 资产预览与验收

- [ ] Canvas 2D Stage
- [ ] 透明背景和网格
- [ ] Sprite 组合、选择、变换
- [ ] Anchor / Footprint 编辑与展示
- [ ] 层级排序
- [ ] Mask / 季节色彩预览
- [ ] 人工审核状态

验收：一组资产可在同一空间标准下组合检查，并记录验收结果。

## M5 — 资产库与交付

- [ ] Asset Library 检索和分类
- [ ] 版本与废弃策略
- [ ] 正式资产导出
- [ ] Git / Git LFS 入库辅助
- [ ] 资产质量报告

验收：approved 资产可按项目规范导出，来源、许可、规范版本和 Manifest 完整。

## 实施纪律

1. 按 M0 → M5 顺序推进，除非明确记录依赖调整。
2. 每个 Milestone 先定义验收测试，再实现。
3. 先跑通一条树木资产闭环，再扩展其他 Asset Family。
4. 不以页面完成度代替生产闭环验收。
5. 不自动提交、合并或发布；由项目负责人最终验收。