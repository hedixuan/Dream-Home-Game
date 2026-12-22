# Dream Art Studio 实施路线图

状态：项目基线已建立；M1 桌面工作台首个可用切片已提交，仍需在 Windows 环境完成安装与运行验收。

## M0 — 项目基线与决策收口

- [x] 项目企划书、架构基线、目录规划、关键技术决策
- [ ] World Grid 规范与灰盒验证
- [ ] Art Style 规范
- [ ] Asset / Generation Schema

## M1 — 桌面工程骨架与首个工作台切片

- [x] pnpm workspace 与 Electron / React / TypeScript / Vite
- [x] Electron Main / Preload / Renderer 安全边界
- [x] 类型化 IPC 与 Zod 输入校验（资产 ID）
- [x] 本地文件导入、原始副本存储、JSON 资产索引
- [x] Canvas 2D 场景预览、Sprite 摆放/拖动、网格和属性检查
- [ ] Windows 安装包构建与真实设备验收
- [ ] Vitest / Playwright 自动化测试与 CI

验收：Windows 可启动桌面应用；Renderer 无 Node.js 直通权限；本地导入资产可重启后重新加载。

## M2 — 生成任务闭环

- [ ] Asset Family / Standard 读取
- [ ] GenerationTask Schema
- [ ] Provider 接口与能力描述
- [ ] ComfyUI Provider
- [ ] 首个云端 Provider（服务商待定）
- [ ] 任务持久化、状态机、重试与恢复
- [ ] 候选图与来源元数据归档

## M3 — Sprite 加工闭环

- [ ] Sharp 确定性处理
- [ ] Alpha / 尺寸 / 边缘检查
- [ ] 背景移除 Provider 接口
- [ ] Mask 生成与检查
- [ ] 部件分离工作流（允许人工校正）
- [ ] Manifest 生成

## M4 — 2D 资产预览与验收

- [ ] Anchor / Footprint 编辑
- [ ] 层级排序编辑
- [ ] Mask / 季节色彩预览
- [ ] 人工审核状态持久化
- [ ] 场景组合保存与加载

## M5 — 资产库与交付

- [ ] Asset Library 检索和分类
- [ ] 版本与废弃策略
- [ ] 正式资产导出
- [ ] Git / Git LFS 入库辅助
- [ ] 资产质量报告

## 实施纪律

1. 先跑通一条树木资产闭环，再扩展其他 Asset Family。
2. 每个 Milestone 先定义验收测试，再实现。
3. 原始生成图不可覆盖；所有派生文件可追溯到来源与处理步骤。
4. AI 可辅助检查，不可自动批准正式资产。
5. 由项目负责人最终验收；开发阶段持续在独立分支交付。
