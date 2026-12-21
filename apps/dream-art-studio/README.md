# Dream Art Studio

Dream Art Studio 是面向 2D / 2.5D 游戏美术资产生产的本地桌面工作台。

## 当前可用能力（M1 首个切片）

- Electron 桌面窗口，启用 context isolation、禁用 Node integration。
- 通过受限 Preload API 导入本地 PNG / JPG / WebP / GIF。
- 图片复制到应用数据目录，资产清单保存在本地 JSON。
- 资产库搜索、预览和移除清单记录。
- Canvas 2D Sprite 场景摆放、拖动、网格开关、缩放和属性检查。
- Vite 浏览器预览模式（不提供本地文件导入能力）。

## 开发

运行 pnpm install 后，执行：
pnpm --filter @dream-art-studio/desktop dev

构建 Windows 安装包：
pnpm --filter @dream-art-studio/desktop build

## 本地数据

应用数据位于 Electron userData 下的 dream-art-studio/：
- assets/：导入图片的原始副本。
- library.json：资产索引。

导入不会修改源文件。当前版本的场景组合仍是内存态，尚未实现项目文件保存、Anchor / Footprint 编辑、图像加工和 AI Provider。
