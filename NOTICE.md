# Model 3 中控界面研究 · 素材与数据说明

这是个人发起的非官方界面模拟项目，使用 DeepSeek 和 OpenAI Codex 编写与改进。项目未接入实车，未获 Tesla 官方授权或背书。Tesla、Model 3 及界面中展示的应用名称和标志归各自权利人所有。

## 部署时保留的说明

直接上传 `dist` 时，构建工具已包含本文件及下方链接的署名和许可。转存或重新打包时，请保留这些文件的相对路径。

The static build includes this notice and the linked credits for the [3D model](public/models/highland/CREDITS.md), [maps](public/assets/map/SOURCES.md), [portraits](public/assets/avatars/SOURCES.md), [Three.js](src/vendor/LICENSE) and [tile decoder](src/vendor/tiles/LICENSES.txt). Keep these documents together when redistributing the build.

## 车辆与画面

2024 Tesla Model 3 模型的作者为 [RBLXSupercars](https://sketchfab.com/RBLXSupercars)，下载页上传者为 brandonleong28。分件版本来自 [e96031413/TESLA-Model3](https://github.com/e96031413/TESLA-Model3)。本项目修改了材质、车身部件、轮盖、灯光和相机，添加节日装饰，并渲染静帧、过渡帧和车库视图。模型采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，详见[署名与修改记录](public/models/highland/CREDITS.md)及[许可原文](public/models/highland/LICENSE-CC-BY-4.0.txt)。

## 地图与位置

合肥和上海的本地路网使用 Geofabrik 提供的 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 数据，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。其他地区的附近地图按需使用 [OpenFreeMap](https://openfreemap.org/) 与 [OpenMapTiles](https://openmaptiles.org/)。详见[范围、处理流程与定位说明](public/assets/map/SOURCES.md)。

## 驾驶员头像

十张可选照片来自 Pexels，已按头像大小裁切并压缩。[摄影师、原图与许可](public/assets/avatars/SOURCES.md)列出了对应来源。驾驶员在浏览器里选择的个人照片不属于项目素材，也不会进入预览包。

## 第三方软件

- [Three.js 与配套加载模块](src/vendor/LICENSE)
- [Mapbox Vector Tile、Point Geometry 和 Pbf](src/vendor/tiles/LICENSES.txt)

上述许可仅覆盖对应素材、数据或软件。保留这些说明不代表整个项目及所有商标均按同一许可授权。
