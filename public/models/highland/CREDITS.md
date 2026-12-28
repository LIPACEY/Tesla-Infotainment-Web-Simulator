# 2024 Tesla Model 3 Highland · 模型署名

- 作品名为 **2024 Tesla Model 3**，原文件署名 [RBLXSupercars](https://sketchfab.com/RBLXSupercars)。
- [原始作品链接](https://sketchfab.com/3d-models/2024-tesla-model-3-fd22be415215453693d67e33aa7812d0)来自模型元数据。镜像维护者说明收录时原链接已不可用。[下载页](https://sketchfab.com/3d-models/tesla-model-3-2024-36c52f3f89f6439c90310f14e8ff33f2)的上传者为 brandonleong28。两项署名均予以保留。
- 原始 GLB 由 [Carbon-Footprint-AI-Visualizer 镜像](https://github.com/erictfree/Carbon-Footprint-AI-Visualizer/blob/af4bef33ca371b24c1f043486f09a13571f4919b/models/tesla-model-3-2024/source/2024_tesla_model_3.glb)提供。镜像版本为 `af4bef33ca371b24c1f043486f09a13571f4919b`。
- 原始下载文件的 SHA-256 为 `6ef6933d93ee0812d4049446a38e9b46273cab03b21be1e2ef1d502eccdb684b`。该值用于标识上游原始文件，当前工程内保存的是分件版。
- 许可为 [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)（CC BY 4.0），附[许可全文](LICENSE-CC-BY-4.0.txt)。

## 分件与本地修改

本工程沿用 [e96031413/TESLA-Model3](https://github.com/e96031413/TESLA-Model3) 分件后的 `highland.glb`。上游按连通部件拆分车门、机盖、车窗、灯具、车轮、座椅与车体，将车长归一为 4.72 米，保留原始顶点属性、179,692 个三角面及作者和许可信息。见[上游说明存档](UPSTREAM.md)。

本地显示逻辑位于 [vehicle.js](../../../src/vehicle.js) 和 [studio.js](../../../src/studio.js)。项目调整了车漆、前灯、玻璃、空气动力学轮盖、地面阴影和倒影，增加车门、前备箱、后备箱和充电口的演示开合效果。原模型的后盖与车身连在一起，后盖分界与充电口为近似处理。车身与机械结构仅供界面展示。

`parked.webp`、`wide.webp`、`reverse.webp`、`drive.webp` 由上述模型和材质渲染。`public/local/highland.bin` 是针对车机渲染制作的 gzip 压缩副本，双击版的 `public/local/highland.js` 包含同一份数据。构建时按车身部件重排索引，移除被自定义材质替代的原始贴图，保留全部三角面、顶点属性和署名。原始分件文件仍在 `highland.glb`。模型、纹理和上述衍生成果沿用 CC BY 4.0。分享模型或包含模型的图像时请保留署名、许可链接和修改说明。

## 画面资源与复用

所有过渡帧以 `public/` 为基准引用。静态部署时请保留 `models/highland/`、`local/` 和 `assets/` 的相对位置。`models/highland/` 提供车模和图集，`local/` 提供压缩数据与离线脚本，`assets/` 包含[地图](../../assets/map/SOURCES.md)、[头像](../../assets/avatars/SOURCES.md)与相机画面。

本次改版还用同一分件模型制作了以下图像，模型部分的署名与许可同上。

- `motion/` 和 `variants/` 中的过渡帧、各车漆静帧以及新春、圣诞车图使用同一个虚拟相机轨迹。[节日装饰](../../../src/seasonal.js)由本项目另行建模，包括灯笼、结花、福字、鹿角、铃铛和雪花。两种设计均为模拟外观。
- `public/assets/cameras/` 内四张 WebP 是在同一虚拟地下车库中渲染的不同机位。车库、车位、立柱、灯光、道路标线、视角及镜头效果由项目生成，画面中的车辆使用上述模型。
- 界面截图和 README 动图展示的车辆也使用上述模型。

模型由独立作者制作，未使用 Tesla 工程 CAD。界面项目与原作者及 Tesla 无隶属或背书关系。
