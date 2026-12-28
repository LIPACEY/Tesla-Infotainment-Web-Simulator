<div align="center">

# Tesla Model 3 · 中文中控屏

**[▶ 在线体验](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/)**　　[下载离线版 ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip)　　[查看全屏效果](docs/screenshots/cn-full-hd.png)

中国大陆版 · 焕新版 Model 3　/　实时三维　/　离线路网

[启动](#本地启动)　·　[操作](#操作指南)　·　[参数](#外观与里程)　·　[头像与设备](#驾驶员与设备)　·　[地图](#地图与定位)　·　[性能](#性能实测)　·　[AI 分工](#ai-分工)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/screenshots/cn-park-hefei.png">
  <img src="docs/screenshots/cn-parking.webp" alt="从合肥包河驻车主页展开车辆视图，再按右上角小地图恢复分屏的实际页面录制" width="100%">
</picture>

[16∶10 标准布局](docs/screenshots/cn-park-hefei.png)　·　[16∶9 全屏](docs/screenshots/cn-full-hd.png)　·　[展开车辆](docs/screenshots/cn-park-wide.png)　·　[夜间](docs/screenshots/cn-night.png)

</div>

左侧是可以旋转、换色和开合部件的焕新版 Model 3，右侧是可拖动、缩放和搜索的中文地图。拖动中间的分隔条，车身随视角展开，导航收进右上角。返回分屏后，刚才的缩放、地图位置和路线仍在。

> **AI 开发的交互原型**　项目由使用者提出需求，AI 编写代码，用于学习和研究中文车机界面。与 Tesla 无隶属关系，无法控制实车。

[打开在线版](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/) 后，点 **全屏** 或按 <kbd>F</kbd>。试着把中间的竖条向右拉，再点右上角的小地图。点底栏温度可以拖动气流，点屏幕外的 **参数** 可以换车漆、头像或设备。

## 本地启动

下载并完整解压 [项目 ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip)，**双击 `index.html` 即可体验。** 请保留 `src` 和 `public` 两个目录。驻车页、合肥与上海地图以及车辆模型均可离线使用。

需要测试浏览器定位或修改代码时，在项目根目录启动本地服务。

```powershell
node server.mjs
```

打开 [本机预览](http://127.0.0.1:4173/)，点车机外的 **全屏** 或按 <kbd>F</kbd>。浏览器不允许原生全屏时，页面会隐藏工具栏，铺满可用窗口。

![16∶9 全屏驻车主页，左侧车辆和右侧合肥地图延伸到两侧边缘](docs/screenshots/cn-full-hd.png)

全屏时，车身、文字和图标等比缩放，地图、车辆区域和底栏根据屏幕宽高重新排布。横屏保持左车右图，较窄的竖屏改为上车下图，可以上下拖动分隔条。窗口模式仍保留 16∶10 的设计比例，方便在外侧调整参数。

## 操作指南

- **展开车辆**　在驻车挡点按或拖动车辆和地图之间的竖条。拖动时可中途反向。点右上小地图、向左拖右边缘或按 <kbd>Esc</kbd> 恢复分屏。
- **旋转与开合**　拖动车身旋转，滚轮或双指缩放。点前备箱、后备箱或充电口，转动车身后可点车门热点。双击车身或按 <kbd>R</kbd> 复位视角。
- **行程与胎压**　在车模下方横滑切换媒体、行程、胎压，也可以点下方的三个圆点。
- **调节风向**　点底栏温度，按住主驾或副驾气流上下调节高度，向两侧拉开分流。支持两指分别调两边。双击某侧复位，也可以聚焦后用方向键和 <kbd>Home</kbd>。
- **换挡与相机**　点左上角的 P R N D，选择 R 查看模拟倒车影像。重新打开页面会回到 P 挡。
- **设置与应用**　底栏小车打开 14 类设置。点电量进入充电页，点省略号查找应用、打开能量或后屏幕、调整快捷应用。
- **退出全屏**　轻触车辆区域顶部的浅灰短横线，点「退出全屏」。鼠标移到屏幕顶边也会显示按钮，移开后约 2.6 秒自动收起。键盘可按 <kbd>F</kbd> 或 <kbd>Esc</kbd>。窗口模式下 <kbd>Esc</kbd> 优先收起当前面板。

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-vent.png"><img src="docs/screenshots/cn-vent.png" alt="左右两个空调出风口分别向上和向下分流"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-reverse.png"><img src="docs/screenshots/cn-reverse.png" alt="倒车界面，三路视角来自同一个虚拟车库"></a></td>
  </tr>
  <tr>
    <td align="center">前排空调 · 双侧独立风向</td>
    <td align="center">倒车影像 · 同一车库的多机位渲染</td>
  </tr>
</table>

## 外观与里程

在窗口模式点 **参数 → 车辆**。车机画面会为设置面板让出空间，输入时可以直接看效果。选择「完成」收起面板，「恢复默认」只还原车辆页的参数。

![外部参数面板，红色新春车模与行程卡实时联动](docs/screenshots/cn-parameters.png)

- **车辆外观**可选经典银、珍珠白、星空灰、深海蓝、烈焰红，搭配原车、新春和圣诞共 15 种组合。新春灯笼和圣诞驯鹿是本项目设计的节日装饰。
- **里程与电量**可改里程表、行程 A、自充电以来、满电续航和电量。顶部可切换公里数或百分比。演示续航按满电续航乘以当前电量比例估算。
- **屏幕模式**支持日间、夜间和自动。自动模式以设备本地时间为准，19 点至次日 6 点使用夜间主题。

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-lunar.png"><img src="docs/screenshots/cn-lunar.png" alt="新春车身，红色车漆、灯笼与福字"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-winter.png"><img src="docs/screenshots/cn-winter.png" alt="夜间圣诞车身，白色车漆、鹿角和雪花"></a></td>
  </tr>
  <tr>
    <td align="center">新春 · 烈焰红</td>
    <td align="center">圣诞 · 珍珠白</td>
  </tr>
</table>

参数、部分车辆设置和自定义底栏保存在当前浏览器的本地存储中。在线版、双击版与本机 HTTP 版各自保存偏好。风向只保留到本次页面关闭或刷新。

## 驾驶员与设备

点 **参数 → 驾驶员**，选择或新增资料，更改用户名和头像。全屏时点地图上方的「已保存」或头像，再点 **管理驾驶员资料**。打开「驻车显示头像和用户名」后，驻车主页、控制面板、电话和音乐页会显示同一张照片。

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-profile.png"><img src="docs/screenshots/cn-profile.png" alt="驾驶员选择、用户名与十张可选头像"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-devices.png"><img src="docs/screenshots/cn-devices.png" alt="手机、已配对蓝牙设备、Wi-Fi 与移动信号"></a></td>
  </tr>
  <tr>
    <td align="center">驾驶员 · 10 张预设头像与常用地点</td>
    <td align="center">设备 · 模拟连接与信号</td>
  </tr>
</table>

- **头像**　挑选一张[预设照片](public/assets/avatars/SOURCES.md)，或点「上传图片」从本机选择。拖动调整构图，使用滑块或滚轮缩放，点「使用头像」保存。
- **驾驶员**　最多 8 份资料。每份资料独立保存用户名、头像、手机、蓝牙设备和通讯录。车辆名称由所有驾驶员共用，点「控制 → 软件」中的车名也能修改。
- **常用地点**　在当前离线地图搜索「住宅」及「公司」的目的地。合肥和上海分别保存，展开车辆后点快捷按钮即可预览路线。
- **设备**　修改手机名称和显示号码，添加或切换蓝牙设备及 Wi-Fi 网络，点旁边的「···」改名或移除。每份资料可保存 1 部手机和 7 台蓝牙媒体设备。可选 4G、5G、LTE 和信号格数。最多保存 8 个 Wi-Fi 网络。Wi-Fi 与移动网络由整车共用。
- **通讯录**　每位驾驶员可管理 24 个联系人，支持修改姓名、号码和备注。连接当前驾驶员的手机后点联系人模拟通话。切换驾驶员或断开手机时自动结束。

**资料只存于当前浏览器。** 上传图片限 12 MB、5000 万像素以内，支持 JPG、PNG、WebP 以及浏览器可解码的 GIF、AVIF。页面只保留 256 × 256 的静态缩略图，不保存原图、文件名或拍摄信息。模拟器不会扫描设备、读取真实通讯录、索取 Wi-Fi 密码或拨号。

在共用电脑上建议使用虚构资料，同一浏览器中的其他使用者也可以切换驾驶员。演示结束后可分别还原驾驶员资料和设备。清理浏览器的站点数据也会清除这些偏好。

## 地图与定位

默认显示合肥包河。点地图右侧的地球图标，或点右下角地名，可切换到上海静安。试着搜索「合肥南站」或「静安寺」，再点选目的地看路线。闪电图标显示充电地点，定位针把地图移回当前车位。

要看所在地区，打开 **地球图标 → 定位到我附近**，在浏览器里按需授权。推荐使用 [HTTPS 在线版](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/) 或本机预览。页面不会在启动时请求位置。

| 地图来源 | 覆盖与行为 |
| --- | --- |
| [合肥包河](docs/screenshots/cn-park-hefei.png) · [上海静安](docs/screenshots/cn-park-shanghai.png) | 真实 OpenStreetMap 离线数据。两地主要地点覆盖中心点向四周各约 8.4 km、14.3 km。在覆盖范围内定位时优先读取本地路网。 |
| [其他地区的附近地图](docs/screenshots/cn-nearby.png) | 根据粗略位置向 OpenFreeMap 请求周边矢量瓦片。图中用杭州的模拟坐标演示。只支持局部浏览，地名和道路完整度取决于当地数据。 |
| 权限与隐私 | 定位仅使用一次，前端将坐标取至小数点后三位，不写入本地存储。地图服务可从瓦片编号与网络请求推知大致区域。拒绝授权、取消或请求失败时保留当前地图。 |

地图与路网均由本地代码绘制与检索，后台没有持续位置跟踪。设备定位、坐标系、数据日期及补绘地物可能产生偏差。余位、交通、预计耗时和电量只作演示，**请勿用于实际驾驶或充电决策**。

## 性能实测

在同一台电脑、同一版本 Chromium 145、1600 × 1000 视口下，分别测试本轮优化前后的驻车页。启动数据取三次新浏览器上下文的中位数，交互使用相同的 90 步鼠标轨迹。测试通过本机 HTTP 服务进行。

| 场景 | 优化前 | 当前版本 |
| --- | ---: | ---: |
| 前 3 秒加载的资源体积 | 15.73 MiB | **3.60 MiB** |
| 首次内容绘制 | 124 ms | **72 ms** |
| 地图首次就绪 | 240 ms | 254 ms |
| CPU 降速 4 倍 · 地图首次就绪 | 1,096 ms | **780 ms** |
| CPU 降速 4 倍 · 启动时最长动画回调间隔 | 612 ms | **115 ms** |
| CPU 降速 4 倍 · 前 3 秒长任务阻塞时间 | 1,106 ms | **193 ms** |
| CPU 降速 4 倍 · 地图拖动回调间隔 P95 | 83.4 ms | **16.7–16.8 ms** |

分屏展开和收回各约 0.58 秒。CPU 降速 4 倍时，空调风向和三维旋转的回调间隔 P95 均在 16.7–16.8 毫秒之间。P95 表示约 95% 的回调间隔在该数值以内。长任务阻塞时间按每次主线程任务超出 50 毫秒的部分累计。

浏览器回调只能反映页面调度节奏。车机实际显示帧率还取决于屏幕、浏览器和图形芯片。普通速度下，本轮地图第一次就绪略慢了约 14 毫秒。首次转动车模、开盖或操作其他实时部件时才加载三维数据，等待期间保留驻车图，并记住最新操作。HTTP 版优先加载 3.67 MiB 的压缩模型，压缩数据不可用时可回退到 10.38 MiB 的原始 GLB。双击版的本地脚本包含相同的压缩模型。

<details>
<summary><b>画质与渲染方式</b></summary>

- **地图**　在支持的浏览器里用 Worker 和 OffscreenCanvas 绘制矢量路网。手指移动时复用视口周围的地图，按移动速度决定何时补图。浏览器禁用 Worker 时使用同一套绘制代码。
- **车辆**　62 个网格与 179,692 个三角面全部保留。构建时按部件整理顶点，逐个核对每个三角面的属性。原始贴图已由车机材质替代，运行时无需再解码这些贴图。保留原有反射、材质和抗锯齿。驻车主页和常规分屏切换无需先初始化 WebGL。
- **画面对比**　使用同一个 Chromium 分别加载压缩副本与原始 GLB。前备箱打开、展开后前后备箱打开、新春红色、旋转视角四组车身区域截图的像素差都为零。
- **动画**　保留原车 33 帧透视序列和节日样式图集。优先解码关键视角，在空闲时段分批准备其余帧。空调拖动到边界时，只有风向实际变化才重绘气流。

</details>

## AI 分工

**DeepSeek 1214　×　GPT 6.3 Astra　×　Opus 5.6**

下表是项目提出者指定的三位 AI 协作角色设定，按工作内容编排。模型版本和角色分工属于创作设定，无法据此核实各版本的实际参与情况。

| 协作角色 | 负责方向 | 代表工作 |
| --- | --- | --- |
| **DeepSeek 1214** | 工程基础 | 搭建 HTML、CSS 和 JavaScript 框架，接入 Three.js，组织挡位、开合部件和车辆状态。 |
| **GPT 6.3 Astra** | 界面与图形 | 对照大陆版驻车实拍，调整车身材质、镜头、路网、分屏动效和多尺寸全屏，优化加载与渲染。 |
| **Opus 5.6** | 体验与验收 | 梳理驾驶员和设备联动，设计风向手势与异常场景，整理回归用例、截图和使用说明。 |

**实际工程来源**　项目提出者提供了由 DeepSeek 生成的初版工程，决定外观、交互目标并负责最终验收。OpenAI Codex 在此基础上完成中文界面重构、三维和地图适配、个性化、全屏、性能优化、测试与文档。

第三方模型、头像照片、地图和软件由各自作者提供。详见[素材与数据说明](NOTICE.md)。

<details>
<summary><b>更多页面截图与对照依据</b></summary>

| 分类 | 查看原图 |
| --- | --- |
| 导航 | [路线预览](docs/screenshots/cn-route.png) · [夜间路线](docs/screenshots/cn-route-night.png) · [附近超充站](docs/screenshots/cn-chargers.png) |
| 车辆 | [前后备箱](docs/screenshots/cn-park-open.png) · [控制](docs/screenshots/cn-controls.png) · [动态](docs/screenshots/cn-dynamics.png) · [充电](docs/screenshots/cn-charging.png) |
| 应用 | [应用菜单](docs/screenshots/cn-launcher.png) · [空调](docs/screenshots/cn-climate.png) · [音乐](docs/screenshots/cn-music.png) · [能量](docs/screenshots/cn-energy.png) · [后屏幕](docs/screenshots/cn-rear.png) |

布局主要参照汽车之家的[合肥包河驻车实拍](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490003.html)，并结合同组的[展开车辆](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490013.html)、[空调](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490012.html)、[倒车](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490001.html)、[控制](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490007.html)、[动态](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490002.html)和[充电](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490004.html)进行目测对照。风向交互参考 [Model 3 车主手册](https://www.tesla.cn/ownersmanual/model3/zh_cn/GUID-CED714A6-5EED-4CDC-86B9-39131F5D2FA6.html)。

1600 × 1000 设计画布中车辆区宽 614 像素，地图区宽 986 像素，底栏高 84 像素。不同软件版本、地图源、字体和镜头透视都会影响观感，无法保证逐像素一致。

</details>

<details>
<summary><b>演示范围与设备兼容性</b></summary>

- 车辆部件是近似开合结构。实时旋转、开合和灯光需要 WebGL 2。缺少支持时使用预渲染车图，仍支持换色、节日样式、分屏和地图。
- 切换车模与地图时，静止车辆使用同一 GLB 相机轨迹生成的透视帧。旋转或开盖后改用实时 3D，纯软件渲染时，分屏拖动期间会保留车身上一帧，停稳后再更新机位，部件开合也会简化。系统开启减少动态效果后将简化过渡。
- 相机显示虚拟车库的静态渲染，没有实时视频。天气、能量曲线、电话、蓝牙、媒体和车辆控制均为模拟。音乐页没有音频，部分应用只有图标或提示。
- 在线版和离线版均使用设备已安装的字体。项目不附带原手册字体，数字宽度和字重可能与截图略有不同。

</details>

<details>
<summary><b>开发、回归与 GitHub Pages 部署</b></summary>

运行页面无需安装依赖。HTTP 服务直接读取 `src` 模块。以下构建流程已在 Node.js 24 上验证。改动 JavaScript 或 GLB 后运行 `npm run build`，将 `public/local/` 中的产物与源码一起提交。修改矢量瓦片解码依赖时先运行 `npm run build:tiles`。

```powershell
npm ci

# 生成独立静态目录，同时更新双击版
npm run build:preview

# 在本地开发服务运行时查看子目录版本
# http://127.0.0.1:4173/dist/
```

[GitHub Pages](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/) 直接从 `main` 分支根目录发布，入口为 `index.html`。推送该分支后，GitHub 会自动更新站点。`.nojekyll` 用于直接发布静态文件。`dist/` 是供其他静态服务器使用的精简包，只收录运行资源、必要说明和许可，无需提交。

```powershell
python -m pip install playwright Pillow
python -m playwright install chromium

# 断网打开磁盘入口
python tools/verify.py
python tools/verify-interactions.py
python tools/verify-personalization.py
python tools/verify-rendering.py

# 另一个终端运行 node server.mjs 后，在子路径测试静态预览
python tools/verify.py --url http://127.0.0.1:4173/dist/
python tools/verify-interactions.py --url http://127.0.0.1:4173/dist/
python tools/verify-personalization.py --url http://127.0.0.1:4173/dist/
python tools/verify-rendering.py --url http://127.0.0.1:4173/dist/
python tools/verify-vehicle.py --url http://127.0.0.1:4173/dist/

# 可选。使用杭州的模拟位置请求真实瓦片并更新演示截图
python tools/verify.py --url http://127.0.0.1:4173/ --screenshots
python tools/verify-interactions.py --url http://127.0.0.1:4173/ --screenshots --online
python tools/verify-personalization.py --url http://127.0.0.1:4173/ --screenshots
python tools/render-demo.py

# 单独运行性能测试，避免并行任务干扰测量
python tools/measure-startup.py --verbose
python tools/measure-interactions.py --cpu 4
python tools/measure-motion.py
python tools/measure-motion.py --software
```

测试用独立 Chromium 环境，覆盖 9 种全屏尺寸、15 种车模组合、分屏中断与反向、空调双触点、定位失败和取消，以及地图、车辆、设置、应用和 WebGL 回退。渲染测试额外覆盖连续缩放、平移后点击地标、旋转屏幕、后台绘图失败和模型延迟加载。个性化测试使用程序生成的色块验证头像裁剪，检查离线保存、资料切换、地址选择、设备连接、文本转义和存储空间不足等情况。

| 模块 | 源码 |
| --- | --- |
| 车机与外部工具 | [页面](index.html) · [界面状态](src/tesla.js) · [全屏与参数](src/simulator.js) · [分屏与卡片](src/motion.js) |
| 个性化 | [资料与默认值](src/identity.js) · [编辑面板](src/personal.js) · [头像裁剪](src/avatar.js) · [回归测试](tools/verify-personalization.py) |
| 车辆与空调 | [车模](src/vehicle.js) · [模型打包](tools/pack-vehicle.mjs) · [旋转与缩放](src/orbit.js) · [材质](src/studio.js) · [节日装饰](src/seasonal.js) · [风向手势](src/climate.js) |
| 导航 | [地图](src/map.js) · [绘制](src/map-painter.js) · [后台调度](src/map-renderer.js) · [Worker](src/map-worker.js) · [附近路网](src/nearby.js) · [路线](src/routing.js) · [离线数据处理](tools/prepare-map.py) |
| 渲染 | [车图](tools/render-cars.py) · [过渡帧](tools/render-transition.py) · [样式](tools/render-styles.py) · [多色车图](tools/render-variants.py) · [三维车库](tools/render-garage.py) |

</details>

---

**模型**　[2024 Tesla Model 3 · RBLXSupercars · CC BY 4.0](public/models/highland/CREDITS.md)<br>
**地图**　© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [OpenFreeMap](https://openfreemap.org/) · [OpenMapTiles](https://openmaptiles.org/) · [数据说明](public/assets/map/SOURCES.md)<br>
**头像**　[Pexels · 摄影师与照片来源](public/assets/avatars/SOURCES.md)<br>
**软件**　[Three.js](src/vendor/LICENSE) · [矢量瓦片解码库](src/vendor/tiles/LICENSES.txt)

Tesla、Model 3 及界面中出现的应用名称与标志归各自权利人所有。
