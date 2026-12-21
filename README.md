# Dream Home Game

Dream Home Game 的游戏美术资产与生产规范仓库。

本仓库采用 **AI-assisted 2D asset production + Sprite composition + Shader-driven presentation** 路线。资产以独立、可复用的 Sprite 为基本单位，通过统一的风格规范、锚点、遮罩和元数据进行管理。

## 当前状态

- 美术基准：Style Reference 01（用户提供的卡通森林场景参考图）
- 空间视角：Oblique
- 游戏渲染：Sprite
- 资产生产：AI 生成 + 程序化处理
- 运行时表现：Sprite 组合、深度排序、Shader 调色

## 文档入口

- [资产管理规范与使用说明](docs/ASSET_MANAGEMENT.md)
- [美术风格指南](docs/ART_STYLE_GUIDE.md)
- [固定资产生成提示词](docs/ART_ASSET_GENERATION_PROMPT.md)
- [Shader 遮罩与部件规范](docs/SHADER_MASK_SPEC.md)
- [资产目录](assets/)

## 核心原则

1. 原始生成结果、处理过程文件和正式发布资产分开保存。
2. 一个资产只表达一个明确主体或一个明确部件。
3. 资产必须具有稳定 ID、地面锚点、占地信息和来源记录。
4. 可调色区域必须通过明确的遮罩表达，不依赖运行时猜测颜色。
5. 自动化检查负责技术质量，人工负责最终视觉验收。
6. 不覆盖原始来源文件；修订通过新版本或新资产 ID 追踪。

## 资产状态

`inbox` → `working` → `review` → `approved` → `deprecated`

只有 `approved/` 中的资源允许进入游戏正式构建。
