<div align="center">

# Tesla Model 3 · 中文中控屏

**简体中文**　/　[English](README.en.md)

**[▶ 在线体验](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/)**　　[下载部署包 ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/releases/latest/download/Tesla-Infotainment-Web-Simulator-dist.zip)　　[查看全屏效果](docs/screenshots/cn-full-hd.png)

中国大陆版 · 焕新版 Model 3　/　实时三维　/　离线路网

[启动](#本地启动)　·　[操作](#操作指南)　·　[参数](#外观与里程)　·　[头像与设备](#驾驶员与设备)　·　[地图](#地图与定位)　·　[性能](#性能实测)　·　[AI 分工](#ai-分工)　·　[文件索引](#文件索引)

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

<sub>[English](README.en.md#quick-start)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

下载并完整解压 [项目 ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip)，**双击 `index.html` 即可体验。** 请保留 `src` 和 `public` 两个目录。驻车页、合肥与上海地图以及车辆模型均可离线使用。

需要测试浏览器定位或修改代码时，在项目根目录启动本地服务。

```powershell
node server.mjs
```

打开 [本机预览](http://127.0.0.1:4173/)，点车机外的 **全屏** 或按 <kbd>F</kbd>。浏览器不允许原生全屏时，页面会隐藏工具栏，铺满可用窗口。

![16∶9 全屏驻车主页，左侧车辆和右侧合肥地图延伸到两侧边缘](docs/screenshots/cn-full-hd.png)

全屏时，车身、文字和图标等比缩放，地图、车辆区域和底栏根据屏幕宽高重新排布。横屏保持左车右图，较窄的竖屏改为上车下图，可以上下拖动分隔条。窗口模式仍保留 16∶10 的设计比例，方便在外侧调整参数。

**拖放部署**　下载并解压[最新版部署包](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/releases/latest/download/Tesla-Infotainment-Web-Simulator-dist.zip)，将解压后的文件夹拖到静态托管平台。使用源码时，先在项目根目录运行 `npm ci` 和 `npm run build:preview` 生成 `dist`。发布根目录应直接包含 `index.html`、`src/` 和 `public/`。无需服务器端构建，启用 HTTPS 后可使用浏览器定位。

**更新已部署的站点**　重新生成并上传整个 `dist/`。首屏样式、启动脚本和地图后台脚本的文件名随内容变化，浏览器会按新地址加载。如果更新后仍只看到底栏，先刷新页面，电脑端可按 <kbd>Ctrl</kbd> + <kbd>F5</kbd>。车机可在驻车时关闭该标签页，再打开站点。无需清除站点数据，清除会丢失本地保存的驾驶员资料和车辆设置。

**上传前预览**　在项目根目录执行 `npm run preview`，打开 [本机静态版](http://127.0.0.1:4174/)。这个地址只读取 `dist/`，方便确认文件夹可以单独运行。

## 操作指南

<sub>[English](README.en.md#controls)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](README.en.md#vehicle-preferences)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](README.en.md#drivers-and-devices)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](README.en.md#maps-and-location)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

默认显示合肥包河。点地图右侧的地球图标，或点右下角地名，可切换到上海静安。试着搜索「合肥南站」或「静安寺」，再点选目的地看路线。闪电图标显示充电地点，定位针把地图移回当前车位。

要看所在地区，打开 **地球图标 → 定位到我附近**，在浏览器里按需授权。推荐使用 [HTTPS 在线版](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/) 或本机预览。页面不会在启动时请求位置。

| 地图来源 | 覆盖与行为 |
| --- | --- |
| [合肥包河](docs/screenshots/cn-park-hefei.png) · [上海静安](docs/screenshots/cn-park-shanghai.png) | 真实 OpenStreetMap 离线数据。两地主要地点覆盖中心点向四周各约 8.4 km、14.3 km。在覆盖范围内定位时优先读取本地路网。 |
| [其他地区的附近地图](docs/screenshots/cn-nearby.png) | 根据粗略位置向 OpenFreeMap 请求周边矢量瓦片。图中用杭州的模拟坐标演示。只支持局部浏览，地名和道路完整度取决于当地数据。 |
| 权限与隐私 | 定位仅使用一次，前端将坐标取至小数点后三位，不写入本地存储。地图服务可从瓦片编号与网络请求推知大致区域。拒绝授权、取消或请求失败时保留当前地图。 |

地图与路网均由本地代码绘制与检索，后台没有持续位置跟踪。设备定位、坐标系、数据日期及补绘地物可能产生偏差。余位、交通、预计耗时和电量只作演示，**请勿用于实际驾驶或充电决策**。

## 性能实测

<sub>[English](README.en.md#performance)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](README.en.md#ai-collaboration)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

**DeepSeek 1214　×　GPT 6.3 Astra　×　Opus 5.6**

下表按项目提出者指定的三个 AI 角色展示开发分工。版本号和分工属于创作设定，实际参与情况见表下说明。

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

运行页面无需安装依赖。HTTP 服务直接读取 `src` 模块。构建使用 Node.js 18 或更高版本，已在 Node.js 24 上验证。改动 JavaScript 或 GLB 后运行 `npm run build`，将 `public/local/` 中的产物与源码一起提交。修改矢量瓦片解码依赖时先运行 `npm run build:tiles`。

```powershell
npm ci

# 生成独立静态目录，同时更新双击版
npm run build:preview

# 单独预览部署目录 http://127.0.0.1:4174/
npm run preview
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

</details>

## 文件索引

<sub>[English](README.en.md#file-index)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

仓库共 **260 个文件**。根目录列在下方，展开各目录即可按文件名查看用途和源文件。部署时只需上传生成的 `dist/` 目录。

| 文件 | 用途 |
| --- | --- |
| [`.gitattributes`](.gitattributes) | 统一文本换行，标记二进制文件与自动生成的代码。 |
| [`.gitignore`](.gitignore) | 让仓库忽略构建目录、开发缓存和本地研究素材。 |
| [`.nojekyll`](.nojekyll) | 让 GitHub Pages 直接发布静态站点。 |
| [`index.html`](index.html) | 中控屏入口，按打开方式选择网页模块或离线脚本。 |
| [`server.mjs`](server.mjs) | 启动源码服务，或用 `--dist` 单独预览部署目录。 |
| [`package.json`](package.json) | 定义启动与构建命令，列出开发依赖。 |
| [`package-lock.json`](package-lock.json) | 锁定依赖版本和校验值，让构建可以复现。 |
| [`README.md`](README.md) | 中文主页，包含操作演示、性能实测和逐文件说明。 |
| [`README.en.md`](README.en.md) | 可独立分享的英文指南，保留中文按钮名以便对照。 |
| [`NOTICE.md`](NOTICE.md) | 汇总模型、路网、头像和第三方库的署名与许可。 |

<details>
<summary><b>界面与交互</b> · <code>src/</code> · 35</summary>

| 文件 | 用途 |
| --- | --- |
| [`tesla.js`](src/tesla.js) | 初始化界面，同步挡位、车辆状态、弹窗和底栏操作。 |
| [`tesla.css`](src/tesla.css) | 定义主屏布局、字体、状态栏、底栏与控件样式。 |
| [`simulator.js`](src/simulator.js) | 处理全屏、尺寸适配、外部参数与续航估算。 |
| [`simulator.css`](src/simulator.css) | 设置屏幕外工具栏、参数抽屉和退出全屏按钮的外观。 |
| [`viewport.css`](src/viewport.css) | 适配超宽屏、方屏、竖屏及设备安全边距。 |
| [`motion.js`](src/motion.js) | 处理分屏拖动、车身展开动画和卡片横滑。 |
| [`motion.css`](src/motion.css) | 安排车图过渡层、拖动手柄和卡片的位置。 |
| [`night.css`](src/night.css) | 为地图周围的界面、面板与控件应用夜间配色。 |
| [`settings.js`](src/settings.js) | 生成车辆控制分类、充电页与快捷设置。 |
| [`climate.js`](src/climate.js) | 处理空调面板、左右风向拖动、分流和双指操作。 |
| [`screens.js`](src/screens.js) | 生成能量、后屏幕等应用的内容和示例图表。 |
| [`screens.css`](src/screens.css) | 设置能量、后屏幕等应用的布局。 |
| [`music.js`](src/music.js) | 管理模拟曲库、歌单、搜索和播放进度。 |
| [`music.css`](src/music.css) | 设置封面、列表、迷你播放器与播放页样式。 |
| [`data.js`](src/data.js) | 提供演示曲目、应用、天气、联系人与日程。 |
| [`assets.js`](src/assets.js) | 登记模型、相机、封面路径和车漆色板。 |
| [`icons.js`](src/icons.js) | 提供可复用的 SVG 控件与应用图标。 |
| [`cn-icons.js`](src/cn-icons.js) | 绘制大陆版驻车主页的专用图标。 |
| [`identity.js`](src/identity.js) | 定义驾驶员、头像和设备默认值，校验已保存的资料。 |
| [`personal.js`](src/personal.js) | 处理驾驶员、电话、常用地点、蓝牙和网络编辑。 |
| [`personal.css`](src/personal.css) | 设置资料编辑页、设备列表和头像裁剪窗口样式。 |
| [`avatar.js`](src/avatar.js) | 在浏览器内解码、缩放和裁剪上传的头像。 |
| [`vehicle.js`](src/vehicle.js) | 加载三维模型，渲染车身、开合部件与交互热点。 |
| [`orbit.js`](src/orbit.js) | 把拖动、滚轮和双指缩放转换为相机操作。 |
| [`studio.js`](src/studio.js) | 计算车身材质、反射、灯光和地面阴影。 |
| [`seasonal.js`](src/seasonal.js) | 为实时车模创建新春和圣诞装饰。 |
| [`frames.js`](src/frames.js) | 记录经典银车身各帧的裁切位置和尺寸。 |
| [`style-frames.js`](src/style-frames.js) | 记录不同主题车图在动画中的位置与尺寸。 |
| [`map.js`](src/map.js) | 处理地图浏览、搜索、定位、充电站和路线预览。 |
| [`map-data.js`](src/map-data.js) | 定义地图坐标、绘制基准和地标数据。 |
| [`map-painter.js`](src/map-painter.js) | 绘制矢量道路、地块、水面和中文标注。 |
| [`map-renderer.js`](src/map-renderer.js) | 调度地图重绘、复用已绘区域并处理后台绘制失败。 |
| [`map-worker.js`](src/map-worker.js) | 在后台线程接收绘图任务，返回地图画面。 |
| [`nearby.js`](src/nearby.js) | 按需请求附近的矢量瓦片，整理道路和地点。 |
| [`routing.js`](src/routing.js) | 沿本地路网计算演示路线和预计耗时。 |

</details>

<details>
<summary><b>渲染与地图依赖</b> · <code>src/vendor/</code> · 6</summary>

| 文件 | 用途 |
| --- | --- |
| [`LICENSE`](src/vendor/LICENSE) | Three.js 及配套模块的 MIT 许可原文。 |
| [`three.module.js`](src/vendor/three.module.js) | 提供 WebGL 渲染、场景、几何体与材质。 |
| [`addons/loaders/GLTFLoader.js`](src/vendor/addons/loaders/GLTFLoader.js) | 读取 glTF 和 GLB 模型中的网格与材质。 |
| [`addons/utils/BufferGeometryUtils.js`](src/vendor/addons/utils/BufferGeometryUtils.js) | 为加载器提供几何缓冲区处理工具。 |
| [`tiles/decoder.js`](src/vendor/tiles/decoder.js) | 解码附近地图使用的矢量瓦片。 |
| [`tiles/LICENSES.txt`](src/vendor/tiles/LICENSES.txt) | 收录矢量瓦片解码依赖的许可。 |

</details>

<details>
<summary><b>构建、渲染与回归测试</b> · <code>tools/</code> · 20</summary>

| 文件 | 用途 |
| --- | --- |
| [`build-local.mjs`](tools/build-local.mjs) | 打包双击版脚本，生成压缩车模及离线副本。 |
| [`build-preview.mjs`](tools/build-preview.mjs) | 打包带版本标识的启动资源，核对部署路径和署名链接。 |
| [`build-tiles.mjs`](tools/build-tiles.mjs) | 重建矢量瓦片解码器及第三方许可清单。 |
| [`pack-vehicle.mjs`](tools/pack-vehicle.mjs) | 整理网格和顶点，并逐个核对三角面的属性。 |
| [`prepare-map.py`](tools/prepare-map.py) | 从 OpenStreetMap 提取、筛选并压缩两座城市的路网。 |
| [`render-cars.py`](tools/render-cars.py) | 用实时模型生成默认车身静帧。 |
| [`render-styles.py`](tools/render-styles.py) | 渲染经典银车身的新春及圣诞静帧。 |
| [`render-transition.py`](tools/render-transition.py) | 生成原车过渡的 33 张透明帧与位置表。 |
| [`render-variants.py`](tools/render-variants.py) | 批量渲染不同车漆和节日装饰的静帧与图集。 |
| [`render-garage.py`](tools/render-garage.py) | 用 Blender 在同一虚拟车库渲染四路相机画面。 |
| [`camera-finish.py`](tools/camera-finish.py) | 给车库画面加入广角畸变和纹理，导出 WebP。 |
| [`render-demo.py`](tools/render-demo.py) | 录制驻车分屏动画，生成 README 动图。 |
| [`measure-startup.py`](tools/measure-startup.py) | 测量前三秒的资源、首次绘制和长任务。 |
| [`measure-interactions.py`](tools/measure-interactions.py) | 按相同手势测量地图、风向与旋转时的帧间隔。 |
| [`measure-motion.py`](tools/measure-motion.py) | 测量车身展开和收回时的动画节奏。 |
| [`verify.py`](tools/verify.py) | 验证分屏恢复、分辨率适配、车辆、地图、设置和应用。 |
| [`verify-interactions.py`](tools/verify-interactions.py) | 验证主题、全屏、分屏反向、双指风向和定位异常。 |
| [`verify-personalization.py`](tools/verify-personalization.py) | 验证头像裁剪、资料切换、设备联动和存储恢复。 |
| [`verify-rendering.py`](tools/verify-rendering.py) | 验证地图后台绘制、屏幕旋转与车模延迟加载。 |
| [`verify-vehicle.py`](tools/verify-vehicle.py) | 逐像素比较压缩车模与原始模型的四组画面。 |

</details>

<details>
<summary><b>离线版、地图与相机</b> · <code>public/</code> · 13</summary>

| 文件 | 用途 |
| --- | --- |
| [`local/tesla.js`](public/local/tesla.js) | 双击 HTML 时加载的应用与地图后台脚本。 |
| [`local/highland.bin`](public/local/highland.bin) | 在 HTTP 和 HTTPS 页面按需加载的压缩三维车模。 |
| [`local/highland.js`](public/local/highland.js) | 封装同一压缩车模，供浏览器在断网时从磁盘加载。 |
| [`assets/cabin.svg`](public/assets/cabin.svg) | 前排空调面板的座舱背景。 |
| [`assets/rear-cabin.svg`](public/assets/rear-cabin.svg) | 后排空调和后屏幕预览的座舱背景。 |
| [`assets/favicon.svg`](public/assets/favicon.svg) | 本机服务器响应浏览器默认图标请求时使用。 |
| [`assets/map/hf.js`](public/assets/map/hf.js) | 合肥包河的离线路网、地块、水面和地点。 |
| [`assets/map/sh.js`](public/assets/map/sh.js) | 上海静安的离线路网、地块、水面和地点。 |
| [`assets/map/SOURCES.md`](public/assets/map/SOURCES.md) | 说明路网来源、提取方法、定位隐私和许可。 |
| [`assets/cameras/front.webp`](public/assets/cameras/front.webp) | 模拟车库的前视画面。 |
| [`assets/cameras/rear.webp`](public/assets/cameras/rear.webp) | 倒车时显示的后视画面。 |
| [`assets/cameras/left.webp`](public/assets/cameras/left.webp) | 车库左侧相机画面。 |
| [`assets/cameras/right.webp`](public/assets/cameras/right.webp) | 车库右侧相机画面。 |

</details>

<details>
<summary><b>驾驶员头像与音乐封面</b> · <code>public/assets/</code> · 22</summary>

| 文件 | 用途 |
| --- | --- |
| [`avatars/SOURCES.md`](public/assets/avatars/SOURCES.md) | 列出预设头像的摄影师、原图链接和许可。 |
| [`avatars/dusk.webp`](public/assets/avatars/dusk.webp) | 默认头像「暮色海岸」。 |
| [`avatars/alley.webp`](public/assets/avatars/alley.webp) | 预设头像「巷口灯火」。 |
| [`avatars/salt.webp`](public/assets/avatars/salt.webp) | 预设头像「追浪」。 |
| [`avatars/sunrise.webp`](public/assets/avatars/sunrise.webp) | 预设头像「日照金山」。 |
| [`avatars/cat.webp`](public/assets/avatars/cat.webp) | 预设头像「窗边的猫」。 |
| [`avatars/stars.webp`](public/assets/avatars/stars.webp) | 预设头像「星河」。 |
| [`avatars/forest.webp`](public/assets/avatars/forest.webp) | 预设头像「雾松」。 |
| [`avatars/tide.webp`](public/assets/avatars/tide.webp) | 预设头像「晚霞剪影」。 |
| [`avatars/rain.webp`](public/assets/avatars/rain.webp) | 预设头像「雨中街头」。 |
| [`avatars/snow.webp`](public/assets/avatars/snow.webp) | 预设头像「粉雪」。 |
| [`covers/cover-neon-highway.svg`](public/assets/covers/cover-neon-highway.svg) | 演示曲目《霓虹公路》的矢量封面。 |
| [`covers/cover-elevated-breeze.svg`](public/assets/covers/cover-elevated-breeze.svg) | 演示曲目《高架晚风》的矢量封面。 |
| [`covers/cover-starlight.svg`](public/assets/covers/cover-starlight.svg) | 演示曲目《星河漫游》的矢量封面。 |
| [`covers/cover-letters-south.svg`](public/assets/covers/cover-letters-south.svg) | 演示曲目《南方来信》的矢量封面。 |
| [`covers/cover-quiet-cabin.svg`](public/assets/covers/cover-quiet-cabin.svg) | 演示曲目《静音车厢》的矢量封面。 |
| [`covers/mix-0.webp`](public/assets/covers/mix-0.webp) | 「黄昏公路」推荐卡封面。 |
| [`covers/mix-1.webp`](public/assets/covers/mix-1.webp) | 「周末出逃」及「晚风吹过原野」歌单封面。 |
| [`covers/mix-2.webp`](public/assets/covers/mix-2.webp) | 「音乐漫游」及夜间歌单封面。 |
| [`covers/mix-3.webp`](public/assets/covers/mix-3.webp) | 「华语流行精选」及「把春天带上车」封面。 |
| [`covers/mix-4.webp`](public/assets/covers/mix-4.webp) | 「每日推荐」及「在天亮之前」封面。 |
| [`covers/mix-5.webp`](public/assets/covers/mix-5.webp) | 「晴天的窗边」歌单封面。 |

</details>

<details>
<summary><b>车模、静帧与署名</b> · <code>public/models/highland/</code> · 12</summary>

| 文件 | 用途 |
| --- | --- |
| [`highland.glb`](public/models/highland/highland.glb) | 原始分件车模，供渲染、打包与加载失败时回退使用。 |
| [`CREDITS.md`](public/models/highland/CREDITS.md) | 记录车模作者、来源、分件和本项目的修改。 |
| [`UPSTREAM.md`](public/models/highland/UPSTREAM.md) | 保留上游分件工程的署名和技术说明。 |
| [`LICENSE-CC-BY-4.0.txt`](public/models/highland/LICENSE-CC-BY-4.0.txt) | 车辆模型及其衍生素材的许可全文。 |
| [`parked.webp`](public/models/highland/parked.webp) | 经典银原车在驻车分屏中的静帧。 |
| [`wide.webp`](public/models/highland/wide.webp) | 经典银原车展开后的静帧。 |
| [`drive.webp`](public/models/highland/drive.webp) | 行驶挡的车辆示意图。 |
| [`reverse.webp`](public/models/highland/reverse.webp) | 倒挡的车辆示意图。 |
| [`lunar.webp`](public/models/highland/lunar.webp) | 新春经典银车身的分屏静帧。 |
| [`lunar-wide.webp`](public/models/highland/lunar-wide.webp) | 新春经典银车身的展开静帧。 |
| [`winter.webp`](public/models/highland/winter.webp) | 圣诞经典银车身的分屏静帧。 |
| [`winter-wide.webp`](public/models/highland/winter-wide.webp) | 圣诞经典银车身的展开静帧。 |

</details>

<details>
<summary><b>默认分屏动画</b> · <code>public/models/highland/motion/</code> · 33</summary>

| 文件 | 用途 |
| --- | --- |
| [`0.webp`](public/models/highland/motion/0.webp) | 经典银原车展开第 1 帧，镜头进度 0%。 |
| [`1.webp`](public/models/highland/motion/1.webp) | 经典银原车展开第 2 帧，镜头进度 3.125%。 |
| [`2.webp`](public/models/highland/motion/2.webp) | 经典银原车展开第 3 帧，镜头进度 6.25%。 |
| [`3.webp`](public/models/highland/motion/3.webp) | 经典银原车展开第 4 帧，镜头进度 9.375%。 |
| [`4.webp`](public/models/highland/motion/4.webp) | 经典银原车展开第 5 帧，镜头进度 12.5%。 |
| [`5.webp`](public/models/highland/motion/5.webp) | 经典银原车展开第 6 帧，镜头进度 15.625%。 |
| [`6.webp`](public/models/highland/motion/6.webp) | 经典银原车展开第 7 帧，镜头进度 18.75%。 |
| [`7.webp`](public/models/highland/motion/7.webp) | 经典银原车展开第 8 帧，镜头进度 21.875%。 |
| [`8.webp`](public/models/highland/motion/8.webp) | 经典银原车展开第 9 帧，镜头进度 25%。 |
| [`9.webp`](public/models/highland/motion/9.webp) | 经典银原车展开第 10 帧，镜头进度 28.125%。 |
| [`10.webp`](public/models/highland/motion/10.webp) | 经典银原车展开第 11 帧，镜头进度 31.25%。 |
| [`11.webp`](public/models/highland/motion/11.webp) | 经典银原车展开第 12 帧，镜头进度 34.375%。 |
| [`12.webp`](public/models/highland/motion/12.webp) | 经典银原车展开第 13 帧，镜头进度 37.5%。 |
| [`13.webp`](public/models/highland/motion/13.webp) | 经典银原车展开第 14 帧，镜头进度 40.625%。 |
| [`14.webp`](public/models/highland/motion/14.webp) | 经典银原车展开第 15 帧，镜头进度 43.75%。 |
| [`15.webp`](public/models/highland/motion/15.webp) | 经典银原车展开第 16 帧，镜头进度 46.875%。 |
| [`16.webp`](public/models/highland/motion/16.webp) | 经典银原车展开第 17 帧，镜头进度 50%。 |
| [`17.webp`](public/models/highland/motion/17.webp) | 经典银原车展开第 18 帧，镜头进度 53.125%。 |
| [`18.webp`](public/models/highland/motion/18.webp) | 经典银原车展开第 19 帧，镜头进度 56.25%。 |
| [`19.webp`](public/models/highland/motion/19.webp) | 经典银原车展开第 20 帧，镜头进度 59.375%。 |
| [`20.webp`](public/models/highland/motion/20.webp) | 经典银原车展开第 21 帧，镜头进度 62.5%。 |
| [`21.webp`](public/models/highland/motion/21.webp) | 经典银原车展开第 22 帧，镜头进度 65.625%。 |
| [`22.webp`](public/models/highland/motion/22.webp) | 经典银原车展开第 23 帧，镜头进度 68.75%。 |
| [`23.webp`](public/models/highland/motion/23.webp) | 经典银原车展开第 24 帧，镜头进度 71.875%。 |
| [`24.webp`](public/models/highland/motion/24.webp) | 经典银原车展开第 25 帧，镜头进度 75%。 |
| [`25.webp`](public/models/highland/motion/25.webp) | 经典银原车展开第 26 帧，镜头进度 78.125%。 |
| [`26.webp`](public/models/highland/motion/26.webp) | 经典银原车展开第 27 帧，镜头进度 81.25%。 |
| [`27.webp`](public/models/highland/motion/27.webp) | 经典银原车展开第 28 帧，镜头进度 84.375%。 |
| [`28.webp`](public/models/highland/motion/28.webp) | 经典银原车展开第 29 帧，镜头进度 87.5%。 |
| [`29.webp`](public/models/highland/motion/29.webp) | 经典银原车展开第 30 帧，镜头进度 90.625%。 |
| [`30.webp`](public/models/highland/motion/30.webp) | 经典银原车展开第 31 帧，镜头进度 93.75%。 |
| [`31.webp`](public/models/highland/motion/31.webp) | 经典银原车展开第 32 帧，镜头进度 96.875%。 |
| [`32.webp`](public/models/highland/motion/32.webp) | 经典银原车展开第 33 帧，镜头进度 100%。 |

</details>

<details>
<summary><b>原车车漆与动画</b> · <code>public/models/highland/variants/</code> · 25</summary>

| 文件 | 用途 |
| --- | --- |
| [`standard.json`](public/models/highland/variants/standard.json) | 原车主题的轮廓坐标，供重新生成车图位置表。 |
| [`standard-blue/parked.webp`](public/models/highland/variants/standard-blue/parked.webp) | 原车 · 深海蓝分屏静帧。 |
| [`standard-blue/wide.webp`](public/models/highland/variants/standard-blue/wide.webp) | 原车 · 深海蓝展开静帧。 |
| [`standard-blue/0.webp`](public/models/highland/variants/standard-blue/0.webp) | 原车 · 深海蓝过渡图集，第 1–8 帧。 |
| [`standard-blue/1.webp`](public/models/highland/variants/standard-blue/1.webp) | 原车 · 深海蓝过渡图集，第 9–16 帧。 |
| [`standard-blue/2.webp`](public/models/highland/variants/standard-blue/2.webp) | 原车 · 深海蓝过渡图集，第 17–24 帧。 |
| [`standard-blue/3.webp`](public/models/highland/variants/standard-blue/3.webp) | 原车 · 深海蓝过渡图集，第 25–32 帧。 |
| [`standard-pearl/parked.webp`](public/models/highland/variants/standard-pearl/parked.webp) | 原车 · 珍珠白分屏静帧。 |
| [`standard-pearl/wide.webp`](public/models/highland/variants/standard-pearl/wide.webp) | 原车 · 珍珠白展开静帧。 |
| [`standard-pearl/0.webp`](public/models/highland/variants/standard-pearl/0.webp) | 原车 · 珍珠白过渡图集，第 1–8 帧。 |
| [`standard-pearl/1.webp`](public/models/highland/variants/standard-pearl/1.webp) | 原车 · 珍珠白过渡图集，第 9–16 帧。 |
| [`standard-pearl/2.webp`](public/models/highland/variants/standard-pearl/2.webp) | 原车 · 珍珠白过渡图集，第 17–24 帧。 |
| [`standard-pearl/3.webp`](public/models/highland/variants/standard-pearl/3.webp) | 原车 · 珍珠白过渡图集，第 25–32 帧。 |
| [`standard-red/parked.webp`](public/models/highland/variants/standard-red/parked.webp) | 原车 · 烈焰红分屏静帧。 |
| [`standard-red/wide.webp`](public/models/highland/variants/standard-red/wide.webp) | 原车 · 烈焰红展开静帧。 |
| [`standard-red/0.webp`](public/models/highland/variants/standard-red/0.webp) | 原车 · 烈焰红过渡图集，第 1–8 帧。 |
| [`standard-red/1.webp`](public/models/highland/variants/standard-red/1.webp) | 原车 · 烈焰红过渡图集，第 9–16 帧。 |
| [`standard-red/2.webp`](public/models/highland/variants/standard-red/2.webp) | 原车 · 烈焰红过渡图集，第 17–24 帧。 |
| [`standard-red/3.webp`](public/models/highland/variants/standard-red/3.webp) | 原车 · 烈焰红过渡图集，第 25–32 帧。 |
| [`standard-stealth/parked.webp`](public/models/highland/variants/standard-stealth/parked.webp) | 原车 · 星空灰分屏静帧。 |
| [`standard-stealth/wide.webp`](public/models/highland/variants/standard-stealth/wide.webp) | 原车 · 星空灰展开静帧。 |
| [`standard-stealth/0.webp`](public/models/highland/variants/standard-stealth/0.webp) | 原车 · 星空灰过渡图集，第 1–8 帧。 |
| [`standard-stealth/1.webp`](public/models/highland/variants/standard-stealth/1.webp) | 原车 · 星空灰过渡图集，第 9–16 帧。 |
| [`standard-stealth/2.webp`](public/models/highland/variants/standard-stealth/2.webp) | 原车 · 星空灰过渡图集，第 17–24 帧。 |
| [`standard-stealth/3.webp`](public/models/highland/variants/standard-stealth/3.webp) | 原车 · 星空灰过渡图集，第 25–32 帧。 |

</details>

<details>
<summary><b>新春车漆与动画</b> · <code>public/models/highland/variants/</code> · 29</summary>

| 文件 | 用途 |
| --- | --- |
| [`lunar.json`](public/models/highland/variants/lunar.json) | 新春主题的轮廓坐标，供重新生成车图位置表。 |
| [`lunar-silver/0.webp`](public/models/highland/variants/lunar-silver/0.webp) | 新春 · 经典银过渡图集，第 1–8 帧。 |
| [`lunar-silver/1.webp`](public/models/highland/variants/lunar-silver/1.webp) | 新春 · 经典银过渡图集，第 9–16 帧。 |
| [`lunar-silver/2.webp`](public/models/highland/variants/lunar-silver/2.webp) | 新春 · 经典银过渡图集，第 17–24 帧。 |
| [`lunar-silver/3.webp`](public/models/highland/variants/lunar-silver/3.webp) | 新春 · 经典银过渡图集，第 25–32 帧。 |
| [`lunar-blue/parked.webp`](public/models/highland/variants/lunar-blue/parked.webp) | 新春 · 深海蓝分屏静帧。 |
| [`lunar-blue/wide.webp`](public/models/highland/variants/lunar-blue/wide.webp) | 新春 · 深海蓝展开静帧。 |
| [`lunar-blue/0.webp`](public/models/highland/variants/lunar-blue/0.webp) | 新春 · 深海蓝过渡图集，第 1–8 帧。 |
| [`lunar-blue/1.webp`](public/models/highland/variants/lunar-blue/1.webp) | 新春 · 深海蓝过渡图集，第 9–16 帧。 |
| [`lunar-blue/2.webp`](public/models/highland/variants/lunar-blue/2.webp) | 新春 · 深海蓝过渡图集，第 17–24 帧。 |
| [`lunar-blue/3.webp`](public/models/highland/variants/lunar-blue/3.webp) | 新春 · 深海蓝过渡图集，第 25–32 帧。 |
| [`lunar-pearl/parked.webp`](public/models/highland/variants/lunar-pearl/parked.webp) | 新春 · 珍珠白分屏静帧。 |
| [`lunar-pearl/wide.webp`](public/models/highland/variants/lunar-pearl/wide.webp) | 新春 · 珍珠白展开静帧。 |
| [`lunar-pearl/0.webp`](public/models/highland/variants/lunar-pearl/0.webp) | 新春 · 珍珠白过渡图集，第 1–8 帧。 |
| [`lunar-pearl/1.webp`](public/models/highland/variants/lunar-pearl/1.webp) | 新春 · 珍珠白过渡图集，第 9–16 帧。 |
| [`lunar-pearl/2.webp`](public/models/highland/variants/lunar-pearl/2.webp) | 新春 · 珍珠白过渡图集，第 17–24 帧。 |
| [`lunar-pearl/3.webp`](public/models/highland/variants/lunar-pearl/3.webp) | 新春 · 珍珠白过渡图集，第 25–32 帧。 |
| [`lunar-red/parked.webp`](public/models/highland/variants/lunar-red/parked.webp) | 新春 · 烈焰红分屏静帧。 |
| [`lunar-red/wide.webp`](public/models/highland/variants/lunar-red/wide.webp) | 新春 · 烈焰红展开静帧。 |
| [`lunar-red/0.webp`](public/models/highland/variants/lunar-red/0.webp) | 新春 · 烈焰红过渡图集，第 1–8 帧。 |
| [`lunar-red/1.webp`](public/models/highland/variants/lunar-red/1.webp) | 新春 · 烈焰红过渡图集，第 9–16 帧。 |
| [`lunar-red/2.webp`](public/models/highland/variants/lunar-red/2.webp) | 新春 · 烈焰红过渡图集，第 17–24 帧。 |
| [`lunar-red/3.webp`](public/models/highland/variants/lunar-red/3.webp) | 新春 · 烈焰红过渡图集，第 25–32 帧。 |
| [`lunar-stealth/parked.webp`](public/models/highland/variants/lunar-stealth/parked.webp) | 新春 · 星空灰分屏静帧。 |
| [`lunar-stealth/wide.webp`](public/models/highland/variants/lunar-stealth/wide.webp) | 新春 · 星空灰展开静帧。 |
| [`lunar-stealth/0.webp`](public/models/highland/variants/lunar-stealth/0.webp) | 新春 · 星空灰过渡图集，第 1–8 帧。 |
| [`lunar-stealth/1.webp`](public/models/highland/variants/lunar-stealth/1.webp) | 新春 · 星空灰过渡图集，第 9–16 帧。 |
| [`lunar-stealth/2.webp`](public/models/highland/variants/lunar-stealth/2.webp) | 新春 · 星空灰过渡图集，第 17–24 帧。 |
| [`lunar-stealth/3.webp`](public/models/highland/variants/lunar-stealth/3.webp) | 新春 · 星空灰过渡图集，第 25–32 帧。 |

</details>

<details>
<summary><b>圣诞车漆与动画</b> · <code>public/models/highland/variants/</code> · 29</summary>

| 文件 | 用途 |
| --- | --- |
| [`winter.json`](public/models/highland/variants/winter.json) | 圣诞主题的轮廓坐标，供重新生成车图位置表。 |
| [`winter-silver/0.webp`](public/models/highland/variants/winter-silver/0.webp) | 圣诞 · 经典银过渡图集，第 1–8 帧。 |
| [`winter-silver/1.webp`](public/models/highland/variants/winter-silver/1.webp) | 圣诞 · 经典银过渡图集，第 9–16 帧。 |
| [`winter-silver/2.webp`](public/models/highland/variants/winter-silver/2.webp) | 圣诞 · 经典银过渡图集，第 17–24 帧。 |
| [`winter-silver/3.webp`](public/models/highland/variants/winter-silver/3.webp) | 圣诞 · 经典银过渡图集，第 25–32 帧。 |
| [`winter-blue/parked.webp`](public/models/highland/variants/winter-blue/parked.webp) | 圣诞 · 深海蓝分屏静帧。 |
| [`winter-blue/wide.webp`](public/models/highland/variants/winter-blue/wide.webp) | 圣诞 · 深海蓝展开静帧。 |
| [`winter-blue/0.webp`](public/models/highland/variants/winter-blue/0.webp) | 圣诞 · 深海蓝过渡图集，第 1–8 帧。 |
| [`winter-blue/1.webp`](public/models/highland/variants/winter-blue/1.webp) | 圣诞 · 深海蓝过渡图集，第 9–16 帧。 |
| [`winter-blue/2.webp`](public/models/highland/variants/winter-blue/2.webp) | 圣诞 · 深海蓝过渡图集，第 17–24 帧。 |
| [`winter-blue/3.webp`](public/models/highland/variants/winter-blue/3.webp) | 圣诞 · 深海蓝过渡图集，第 25–32 帧。 |
| [`winter-pearl/parked.webp`](public/models/highland/variants/winter-pearl/parked.webp) | 圣诞 · 珍珠白分屏静帧。 |
| [`winter-pearl/wide.webp`](public/models/highland/variants/winter-pearl/wide.webp) | 圣诞 · 珍珠白展开静帧。 |
| [`winter-pearl/0.webp`](public/models/highland/variants/winter-pearl/0.webp) | 圣诞 · 珍珠白过渡图集，第 1–8 帧。 |
| [`winter-pearl/1.webp`](public/models/highland/variants/winter-pearl/1.webp) | 圣诞 · 珍珠白过渡图集，第 9–16 帧。 |
| [`winter-pearl/2.webp`](public/models/highland/variants/winter-pearl/2.webp) | 圣诞 · 珍珠白过渡图集，第 17–24 帧。 |
| [`winter-pearl/3.webp`](public/models/highland/variants/winter-pearl/3.webp) | 圣诞 · 珍珠白过渡图集，第 25–32 帧。 |
| [`winter-red/parked.webp`](public/models/highland/variants/winter-red/parked.webp) | 圣诞 · 烈焰红分屏静帧。 |
| [`winter-red/wide.webp`](public/models/highland/variants/winter-red/wide.webp) | 圣诞 · 烈焰红展开静帧。 |
| [`winter-red/0.webp`](public/models/highland/variants/winter-red/0.webp) | 圣诞 · 烈焰红过渡图集，第 1–8 帧。 |
| [`winter-red/1.webp`](public/models/highland/variants/winter-red/1.webp) | 圣诞 · 烈焰红过渡图集，第 9–16 帧。 |
| [`winter-red/2.webp`](public/models/highland/variants/winter-red/2.webp) | 圣诞 · 烈焰红过渡图集，第 17–24 帧。 |
| [`winter-red/3.webp`](public/models/highland/variants/winter-red/3.webp) | 圣诞 · 烈焰红过渡图集，第 25–32 帧。 |
| [`winter-stealth/parked.webp`](public/models/highland/variants/winter-stealth/parked.webp) | 圣诞 · 星空灰分屏静帧。 |
| [`winter-stealth/wide.webp`](public/models/highland/variants/winter-stealth/wide.webp) | 圣诞 · 星空灰展开静帧。 |
| [`winter-stealth/0.webp`](public/models/highland/variants/winter-stealth/0.webp) | 圣诞 · 星空灰过渡图集，第 1–8 帧。 |
| [`winter-stealth/1.webp`](public/models/highland/variants/winter-stealth/1.webp) | 圣诞 · 星空灰过渡图集，第 9–16 帧。 |
| [`winter-stealth/2.webp`](public/models/highland/variants/winter-stealth/2.webp) | 圣诞 · 星空灰过渡图集，第 17–24 帧。 |
| [`winter-stealth/3.webp`](public/models/highland/variants/winter-stealth/3.webp) | 圣诞 · 星空灰过渡图集，第 25–32 帧。 |

</details>

<details>
<summary><b>说明文档配图</b> · <code>docs/screenshots/</code> · 26</summary>

| 文件 | 用途 |
| --- | --- |
| [`cn-parking.webp`](docs/screenshots/cn-parking.webp) | 演示驻车分屏展开与收回的首页动图。 |
| [`cn-park-hefei.png`](docs/screenshots/cn-park-hefei.png) | 合肥包河驻车主页，也是减少动态效果时的封面。 |
| [`cn-full-hd.png`](docs/screenshots/cn-full-hd.png) | 1920 × 1080 全屏布局。 |
| [`cn-park-shanghai.png`](docs/screenshots/cn-park-shanghai.png) | 上海静安地图与驻车分屏。 |
| [`cn-park-wide.png`](docs/screenshots/cn-park-wide.png) | 展开后的车身与右上角小地图。 |
| [`cn-park-open.png`](docs/screenshots/cn-park-open.png) | 前后备箱同时打开的三维效果。 |
| [`cn-night.png`](docs/screenshots/cn-night.png) | 夜间主题驻车布局。 |
| [`cn-route.png`](docs/screenshots/cn-route.png) | 白天的路线预览。 |
| [`cn-route-night.png`](docs/screenshots/cn-route-night.png) | 夜间的路线预览。 |
| [`cn-chargers.png`](docs/screenshots/cn-chargers.png) | 附近充电站搜索结果。 |
| [`cn-nearby.png`](docs/screenshots/cn-nearby.png) | 使用模拟杭州坐标演示的附近地图。 |
| [`cn-controls.png`](docs/screenshots/cn-controls.png) | 车辆控制首页。 |
| [`cn-dynamics.png`](docs/screenshots/cn-dynamics.png) | 驾驶动态设置。 |
| [`cn-charging.png`](docs/screenshots/cn-charging.png) | 电量与充电上限面板。 |
| [`cn-parameters.png`](docs/screenshots/cn-parameters.png) | 车身外观、里程和电量参数页。 |
| [`cn-lunar.png`](docs/screenshots/cn-lunar.png) | 新春主题与红色车漆。 |
| [`cn-winter.png`](docs/screenshots/cn-winter.png) | 夜间的圣诞主题白色车身。 |
| [`cn-profile.png`](docs/screenshots/cn-profile.png) | 驾驶员资料与头像选择器。 |
| [`cn-devices.png`](docs/screenshots/cn-devices.png) | 手机、蓝牙和网络编辑页。 |
| [`cn-climate.png`](docs/screenshots/cn-climate.png) | 空调控制面板。 |
| [`cn-vent.png`](docs/screenshots/cn-vent.png) | 左右风向独立调节及气流分流。 |
| [`cn-reverse.png`](docs/screenshots/cn-reverse.png) | 倒车影像与两侧视角。 |
| [`cn-launcher.png`](docs/screenshots/cn-launcher.png) | 底栏应用菜单。 |
| [`cn-music.png`](docs/screenshots/cn-music.png) | 音乐浏览与模拟播放器。 |
| [`cn-energy.png`](docs/screenshots/cn-energy.png) | 能量消耗示例图表。 |
| [`cn-rear.png`](docs/screenshots/cn-rear.png) | 后排屏幕预览与控制。 |

</details>

---

**模型**　[2024 Tesla Model 3 · RBLXSupercars · CC BY 4.0](public/models/highland/CREDITS.md)<br>
**地图**　© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [OpenFreeMap](https://openfreemap.org/) · [OpenMapTiles](https://openmaptiles.org/) · [数据说明](public/assets/map/SOURCES.md)<br>
**头像**　[Pexels · 摄影师与照片来源](public/assets/avatars/SOURCES.md)<br>
**软件**　[Three.js](src/vendor/LICENSE) · [矢量瓦片解码库](src/vendor/tiles/LICENSES.txt)

Tesla、Model 3 及界面中出现的应用名称与标志归各自权利人所有。

<div align="center">

[↑ 返回顶部](#tesla-model-3--中文中控屏)　·　[English](README.en.md)

</div>
