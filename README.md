# Dream Home Game

Dream Home Game 是 2D / 2.5D 游戏项目及其美术资产管理仓库。

项目采用 **2D Sprite + Oblique 空间投影 + Shader-driven presentation** 路线。2.5D 仅描述空间与视觉表现，不代表制作 3D 模型或 3D 项目。

## 子项目

- [Dream Art Studio](docs/dream-art-studio/README.md)：AI-native 2D / 2.5D 美术资产生产工作台，负责标准管理、生图、Sprite 加工、预览、验收和资产交付。

## 美术资产原则

1. 原始生成结果、加工过程文件和正式发布资产分开保存。
2. 一个资产表达一个明确主体或明确部件。
3. 资产具有稳定 ID、地面锚点、占地信息和来源记录。
4. 可调色区域通过明确的 Mask 表达，不依赖运行时猜测颜色。
5. 自动化检查负责技术质量，人工负责最终视觉验收。
6. 不覆盖原始来源文件；修订通过新版本或新资产 ID 追踪。

## 文档入口

- [Dream Art Studio 项目文档](docs/dream-art-studio/README.md)
- [资产管理规范](docs/ASSET_MANAGEMENT.md)（规划中）
- [美术风格指南](docs/ART_STYLE_GUIDE.md)（规划中）
- [Shader 遮罩规范](docs/SHADER_MASK_SPEC.md)（规划中）

## 资产状态

`inbox` → `working` → `review` → `approved` → `deprecated`

只有经过人工批准的 `approved` 资产允许进入游戏正式构建。
