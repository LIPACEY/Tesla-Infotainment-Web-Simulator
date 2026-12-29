<div align="center">

# Tesla Model 3 · 中文中控屏

**简体中文**　/　[English](#tesla-infotainment-web-simulator)

**[▶ 在线体验](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/)**　　[下载离线版 ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip)　　[查看全屏效果](docs/screenshots/cn-full-hd.png)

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

<sub>[English](#quick-start)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

下载并完整解压 [项目 ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip)，**双击 `index.html` 即可体验。** 请保留 `src` 和 `public` 两个目录。驻车页、合肥与上海地图以及车辆模型均可离线使用。

需要测试浏览器定位或修改代码时，在项目根目录启动本地服务。

```powershell
node server.mjs
```

打开 [本机预览](http://127.0.0.1:4173/)，点车机外的 **全屏** 或按 <kbd>F</kbd>。浏览器不允许原生全屏时，页面会隐藏工具栏，铺满可用窗口。

![16∶9 全屏驻车主页，左侧车辆和右侧合肥地图延伸到两侧边缘](docs/screenshots/cn-full-hd.png)

全屏时，车身、文字和图标等比缩放，地图、车辆区域和底栏根据屏幕宽高重新排布。横屏保持左车右图，较窄的竖屏改为上车下图，可以上下拖动分隔条。窗口模式仍保留 16∶10 的设计比例，方便在外侧调整参数。

**拖放部署**　已有 `dist` 时，直接把整个文件夹拖入静态托管平台的上传区。使用源码时，先在项目根目录运行 `npm ci` 和 `npm run build:preview` 生成 `dist`。发布根目录应直接包含 `index.html`、`src/` 和 `public/`。无需服务器端构建，启用 HTTPS 后可使用浏览器定位。

**更新已部署的站点**　重新生成并上传整个 `dist/`。首屏样式、启动脚本和地图后台脚本的文件名随内容变化，浏览器会按新地址加载。如果更新后仍只看到底栏，先刷新页面，电脑端可按 <kbd>Ctrl</kbd> + <kbd>F5</kbd>。车机可在驻车时关闭该标签页，再打开站点。无需清除站点数据，清除会丢失本地保存的驾驶员资料和车辆设置。

**上传前预览**　在项目根目录执行 `npm run preview`，打开 [本机静态版](http://127.0.0.1:4174/)。这个地址只读取 `dist/`，方便确认文件夹可以单独运行。

## 操作指南

<sub>[English](#controls)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](#vehicle-preferences)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](#drivers-and-devices)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](#maps-and-location)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

默认显示合肥包河。点地图右侧的地球图标，或点右下角地名，可切换到上海静安。试着搜索「合肥南站」或「静安寺」，再点选目的地看路线。闪电图标显示充电地点，定位针把地图移回当前车位。

要看所在地区，打开 **地球图标 → 定位到我附近**，在浏览器里按需授权。推荐使用 [HTTPS 在线版](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/) 或本机预览。页面不会在启动时请求位置。

| 地图来源 | 覆盖与行为 |
| --- | --- |
| [合肥包河](docs/screenshots/cn-park-hefei.png) · [上海静安](docs/screenshots/cn-park-shanghai.png) | 真实 OpenStreetMap 离线数据。两地主要地点覆盖中心点向四周各约 8.4 km、14.3 km。在覆盖范围内定位时优先读取本地路网。 |
| [其他地区的附近地图](docs/screenshots/cn-nearby.png) | 根据粗略位置向 OpenFreeMap 请求周边矢量瓦片。图中用杭州的模拟坐标演示。只支持局部浏览，地名和道路完整度取决于当地数据。 |
| 权限与隐私 | 定位仅使用一次，前端将坐标取至小数点后三位，不写入本地存储。地图服务可从瓦片编号与网络请求推知大致区域。拒绝授权、取消或请求失败时保留当前地图。 |

地图与路网均由本地代码绘制与检索，后台没有持续位置跟踪。设备定位、坐标系、数据日期及补绘地物可能产生偏差。余位、交通、预计耗时和电量只作演示，**请勿用于实际驾驶或充电决策**。

## 性能实测

<sub>[English](#performance)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](#ai-collaboration)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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

<sub>[English](#file-index)　·　[↑ 目录](#tesla-model-3--中文中控屏)</sub>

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
| [`README.md`](README.md) | 同页中英文指南、操作演示、性能实测和文件索引。 |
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

---

<div align="center">

# Tesla Infotainment Web Simulator

[简体中文](#tesla-model-3--中文中控屏)　/　**English**

**[▶ Open the simulator](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/)**　·　[Download offline ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip)　·　[View fullscreen](docs/screenshots/cn-full-hd.png)

Refreshed Model 3 · Mainland China interface · Live 3D · Offline maps

[Quick start](#quick-start) · [Controls](#controls) · [Preferences](#vehicle-preferences) · [Profiles](#drivers-and-devices) · [Maps](#maps-and-location) · [Performance](#performance) · [Credits](#ai-collaboration) · [File index](#file-index)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/screenshots/cn-park-hefei.png">
  <img src="docs/screenshots/cn-parking.webp" alt="The parked Model 3 expands from a split view into a wider 3D view, then returns via the inset map" width="100%">
</picture>

[Hefei parking view](docs/screenshots/cn-park-hefei.png) · [Shanghai](docs/screenshots/cn-park-shanghai.png) · [Expanded car](docs/screenshots/cn-park-wide.png) · [Night mode](docs/screenshots/cn-night.png)

</div>

An AI-built, unofficial browser recreation of the refreshed Model 3 parking screen for mainland China. Rotate and customize the car on the left, and pan, zoom or search real road data on the right. The simulator retains the map position and route while the car fills the display.

The simulator is intended for learning and demonstration. It is independent of Tesla and cannot connect to or control a real vehicle. The on-screen interface stays in Simplified Chinese. Use the language links to switch between matching sections on this page.

## Quick start

<sub>[简体中文](#本地启动)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

- **Online**　[Open the simulator](https://lipacey.github.io/Tesla-Infotainment-Web-Simulator/), then click **全屏** or press <kbd>F</kbd>.
- **Offline**　[Download the ZIP](https://github.com/LIPACEY/Tesla-Infotainment-Web-Simulator/archive/refs/heads/main.zip), extract the whole project, and open `index.html`. Keep `src/` and `public/` beside it. The car and both built-in maps work offline.
- **Local server**　Run `node server.mjs` and open [127.0.0.1:4173](http://127.0.0.1:4173/). This lets you test local HTTP modules and browser location.
- **Drag-and-drop hosting**　Drop the `dist` folder into your static host's upload area. If you are starting from source, run `npm ci` and `npm run build:preview` to create it first. The deployed root should contain `index.html`, `src/` and `public/`. Enable HTTPS for the optional location feature.
- **Updating a live site**　Rebuild and upload the whole `dist/` folder. The stylesheet, startup script and map worker get new filenames when their content changes. If only the dock appears, refresh the page or press <kbd>Ctrl</kbd> + <kbd>F5</kbd> on a PC. In the car, close and reopen the tab while parked. Keep site data to preserve saved driver profiles and vehicle settings.

![The 1920 × 1080 layout with the parked vehicle and Hefei map](docs/screenshots/cn-full-hd.png)

Landscape fullscreen keeps the car and map side by side. Narrow portrait screens stack them and keep the divider draggable. The windowed canvas keeps a 16∶10 aspect ratio so the preferences can remain outside the car display.

## Controls

<sub>[简体中文](#操作指南)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

| Action | How to use it |
| --- | --- |
| Expand and return | In Park, tap or drag the divider. Tap the inset map, drag from the right edge, or press <kbd>Esc</kbd> to return to the split view. |
| Inspect the car | Drag to rotate and use the scroll wheel or pinch to zoom. Tap a hotspot to operate the front trunk, rear trunk, doors or charge port. Double-click the car or press <kbd>R</kbd> to reset the camera. |
| View trip or tire data | Swipe the card below the car, or tap one of its three dots. |
| Aim the vents | Tap the temperature in the dock. Drag either stream up or down to aim it, or pull sideways to split the airflow. Two fingers can adjust the two sides at once. Double-tap one side to reset it, or focus it and use the arrow keys and <kbd>Home</kbd>. |
| Shift and view cameras | Use **P R N D** at the upper left. Reverse opens the virtual garage cameras. The simulator starts in Park after a reload. |
| Open settings and apps | Use the car icon for 14 settings categories, the battery for charging, and the ellipsis for the launcher and dock shortcuts. |
| Exit fullscreen | Tap the small line at the top of the car area or move the pointer to the top edge, then select **退出全屏**. <kbd>F</kbd> and <kbd>Esc</kbd> also work. |

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-vent.png"><img src="docs/screenshots/cn-vent.png" alt="Independent front vents"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-reverse.png"><img src="docs/screenshots/cn-reverse.png" alt="Reverse · virtual garage cameras"></a></td>
  </tr>
  <tr>
    <td align="center">Independent front vents</td>
    <td align="center">Reverse · virtual garage cameras</td>
  </tr>
</table>

## Vehicle preferences

<sub>[简体中文](#外观与里程)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

In windowed mode, open **参数 → 车辆**. The simulator makes room for the drawer and previews changes as you edit. Select **完成** to close it. **恢复默认** only resets the current vehicle settings tab.

- Choose silver, pearl white, gray, blue or red. The standard, Lunar New Year and Christmas styles give 15 combinations.
- Set the odometer, Trip A, distance since charging, estimated range at full charge and battery percentage. The display can show kilometers or percentage.
- Choose Day, Night or Auto. Auto selects the night theme from 19:00 until 06:00 local time.
- Preferences are saved in the current browser. Online, local HTTP and disk versions keep separate preferences. Vent positions reset when you close or reload the page.

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-lunar.png"><img src="docs/screenshots/cn-lunar.png" alt="Lunar New Year · Red"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-winter.png"><img src="docs/screenshots/cn-winter.png" alt="Christmas · Pearl White"></a></td>
  </tr>
  <tr>
    <td align="center">Lunar New Year · Red</td>
    <td align="center">Christmas · Pearl White</td>
  </tr>
</table>

## Drivers and devices

<sub>[简体中文](#驾驶员与设备)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

Open **参数 → 驾驶员** to choose or create a profile. In fullscreen, open the profile menu above the map and select **管理驾驶员资料**.

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/cn-profile.png"><img src="docs/screenshots/cn-profile.png" alt="Driver profiles and portraits"></a></td>
    <td width="50%"><a href="docs/screenshots/cn-devices.png"><img src="docs/screenshots/cn-devices.png" alt="Phones, Bluetooth and networks"></a></td>
  </tr>
  <tr>
    <td align="center">Driver profiles and portraits</td>
    <td align="center">Phones, Bluetooth and networks</td>
  </tr>
</table>

| Feature | What you can edit |
| --- | --- |
| Profiles | Save up to eight, with an independent name, portrait, phone, Bluetooth list and contacts for each driver. The vehicle name is shared. |
| Portraits | Pick one of ten [presets](public/assets/avatars/SOURCES.md) or upload a file. Drag and zoom to crop it, then apply. The limit is 12 MB and 50 million pixels. The browser keeps a 256 × 256 thumbnail. |
| Saved places | Find Home and Work on each offline map. Hefei and Shanghai save different places. The expanded car view offers shortcuts to preview routes. |
| Device labels | Rename the phone, add Bluetooth devices and save Wi-Fi networks. Each profile holds one phone and up to seven media devices. The vehicle shares up to eight Wi-Fi networks, the selected 4G/5G/LTE label and signal bars. |
| Contacts | Add up to 24 sample contacts per driver and simulate a call. Switching drivers or disconnecting the phone ends the call. |

Profiles stay in the current browser. The simulator does not scan real devices, read your address book, request Wi-Fi passwords or place calls. Uploaded photos stay on your device. Use fictional details on a shared browser, or clear the site's data when done.

## Maps and location

<sub>[简体中文](#地图与定位)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

The startup map is Baohe, Hefei. Use the globe icon or the place name at the lower right to switch to Jing’an, Shanghai. Try searching **合肥南站** or **静安寺** for a route preview. The lightning icon lists sample charging sites and the pin recenters the map.

| Map | Coverage and behavior |
| --- | --- |
| Offline | Both city extracts contain real OpenStreetMap roads and places. The demonstration area extends about 8.4 km outward in Hefei and 14.3 km in Shanghai. |
| Nearby | Choose **定位到我附近** in the globe menu and grant browser permission. The simulator first checks the offline areas and otherwise fetches a small set of OpenFreeMap tiles. [See the Hangzhou example](docs/screenshots/cn-nearby.png). |
| Privacy | Location is requested only when you choose the feature, rounded to three decimal places and kept in memory. Requests for external tiles can reveal the approximate area to the tile provider. The original map stays visible if location is denied, canceled or unavailable. |

[Map sources, licenses and extraction notes](public/assets/map/SOURCES.md). Preview routes, charger availability, traffic, travel times and charge estimates are demonstrations. Do not rely on them for driving.

## Performance

<sub>[简体中文](#性能实测)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

Measured on one desktop in Chromium 145 at 1600 × 1000. Startup numbers are medians from three fresh browser contexts. Interaction measurements use the same 90-step pointer path.

| Metric | Before | Current |
| --- | ---: | ---: |
| Resources loaded in the first 3 seconds | 15.73 MiB | **3.60 MiB** |
| First contentful paint | 124 ms | **72 ms** |
| Map ready | 240 ms | 254 ms |
| Map ready with 4× CPU slowdown | 1,096 ms | **780 ms** |
| Longest startup callback gap with 4× slowdown | 612 ms | **115 ms** |
| First 3 seconds of long-task blocking with 4× slowdown | 1,106 ms | **193 ms** |
| P95 callback gap while panning with 4× slowdown | 83.4 ms | **16.7–16.8 ms** |

Expansion and return each take about 0.58 seconds. These timings describe browser scheduling. Actual presentation depends on the display, browser and GPU. When supported, a worker draws the map using OffscreenCanvas. The app loads live 3D only when an interaction needs it. The 3.67 MiB model retains all 62 meshes and 179,692 triangles. It can fall back to the original 10.38 MiB GLB. Four tested car views produced identical pixels with either model.

## AI collaboration

<sub>[简体中文](#ai-分工)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

**DeepSeek 1214　×　GPT 6.3 Astra　×　Opus 5.6**

The creator chose the three roles below to illustrate the work involved. The individual model versions and assignments are unverified.

| Role | Focus | Example work |
| --- | --- | --- |
| **DeepSeek 1214** | Foundation | HTML, CSS, JavaScript, the initial Three.js integration and the vehicle state. |
| **GPT 6.3 Astra** | Interface and graphics | Mainland parking layout, materials, map, responsive fullscreen, animation and performance. |
| **Opus 5.6** | Usability and testing | Profiles and devices, airflow gestures, regression cases, screenshots and guide. |

**Actual project history**　The creator supplied a DeepSeek-generated starting point and directed the visual and interaction goals. OpenAI Codex revised the Chinese interface, 3D car, maps, personalization, fullscreen, performance, tests and documentation.

<details>
<summary><b>More screens and scope</b></summary>

| Category | Screens |
| --- | --- |
| Navigation | [Route](docs/screenshots/cn-route.png) · [Night route](docs/screenshots/cn-route-night.png) · [Charging sites](docs/screenshots/cn-chargers.png) |
| Vehicle | [Open compartments](docs/screenshots/cn-park-open.png) · [Controls](docs/screenshots/cn-controls.png) · [Dynamics](docs/screenshots/cn-dynamics.png) · [Charging](docs/screenshots/cn-charging.png) · [Preferences](docs/screenshots/cn-parameters.png) |
| Apps | [Launcher](docs/screenshots/cn-launcher.png) · [Climate](docs/screenshots/cn-climate.png) · [Music](docs/screenshots/cn-music.png) · [Energy](docs/screenshots/cn-energy.png) · [Rear display](docs/screenshots/cn-rear.png) |

The parking layout references a [mainland Model 3 photo from Autohome](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490003.html). The climate gesture was informed by the [Model 3 Owner’s Manual](https://www.tesla.cn/ownersmanual/model3/zh_cn/GUID-CED714A6-5EED-4CDC-86B9-39131F5D2FA6.html). The 1600 × 1000 design canvas uses a 614-pixel car pane, a 986-pixel map pane and an 84-pixel dock. Fonts, camera angles, map content and Tesla software releases can introduce visual differences.

Live rotation, moving parts and lighting require WebGL 2. A browser without it shows rendered car images and continues to support maps, paint and layout controls. Camera feeds are still renders from a virtual garage. Weather, vehicle settings, phone, Bluetooth, energy data and media are simulations. The music page has no audio and some apps are placeholders. The project uses device fonts.

</details>

## Build and test

Use Node.js 18 or later. The build was tested with Node.js 24.

```powershell
npm ci
npm run build:preview
npm run preview
```

Check [the standalone build](http://127.0.0.1:4174/). This server reads only `dist/`. To test the package under a path prefix, start `node server.mjs` in another terminal and open [the subdirectory](http://127.0.0.1:4173/dist/). Deploy the contents by uploading the generated folder to a static host. GitHub Pages serves the root of `main` directly, using `.nojekyll`. Keep generated `dist/` out of Git. After changing JavaScript or the model, rebuild and commit the files in `public/local/` so the offline version stays in sync. Run `npm run build:tiles` only when updating decoder dependencies.

<details>
<summary><b>Regression and performance commands</b></summary>

```powershell
python -m pip install playwright Pillow
python -m playwright install chromium

# Offline browser tests
python tools/verify.py
python tools/verify-interactions.py
python tools/verify-personalization.py
python tools/verify-rendering.py

# With node server.mjs running in another terminal
python tools/verify.py --url http://127.0.0.1:4173/dist/
python tools/verify-interactions.py --url http://127.0.0.1:4173/dist/
python tools/verify-personalization.py --url http://127.0.0.1:4173/dist/
python tools/verify-rendering.py --url http://127.0.0.1:4173/dist/
python tools/verify-vehicle.py --url http://127.0.0.1:4173/dist/

# Benchmarks. Run one at a time
python tools/measure-startup.py --verbose
python tools/measure-interactions.py --cpu 4
python tools/measure-motion.py
python tools/measure-motion.py --software
```

Automated checks cover nine fullscreen sizes, 15 car styles, interrupted transitions, two-handed airflow, nearby map failure and cancellation, local portraits, device controls and 3D fallback. The [Chinese guide](#ai-分工) also includes commands for refreshing screenshots and the cover animation.

</details>

## File index

<sub>[简体中文](#文件索引)　·　[↑ Contents](#tesla-infotainment-web-simulator)</sub>

The repository contains **260 files**. The root files are shown below. Expand a group to see each file and its purpose. For drag-and-drop hosting, publish only the generated `dist/` folder.

| File | Purpose |
| --- | --- |
| [`.gitattributes`](.gitattributes) | Keeps line endings consistent and identifies binary, generated and vendor files. |
| [`.gitignore`](.gitignore) | Excludes build folders, local caches and private reference material. |
| [`.nojekyll`](.nojekyll) | Tells GitHub Pages to serve the static files directly. |
| [`index.html`](index.html) | Starts the display, selecting ES modules over HTTP or the offline bundle on disk. |
| [`server.mjs`](server.mjs) | Serves the source tree or previews only the deployment folder with `--dist`. |
| [`package.json`](package.json) | Defines npm scripts and build dependencies. |
| [`package-lock.json`](package-lock.json) | Pins exact package versions and integrity checks for repeatable builds. |
| [`README.md`](README.md) | Bilingual guide, demos, performance measurements and file index. |
| [`README.en.md`](README.en.md) | Standalone English edition with the original Chinese button labels. |
| [`NOTICE.md`](NOTICE.md) | Lists credits and licensing for models, maps, portraits and libraries. |

<details>
<summary><b>Interface and interactions</b> · <code>src/</code> · 35</summary>

| File | Purpose |
| --- | --- |
| [`tesla.js`](src/tesla.js) | Starts the UI and coordinates gear, vehicle state, dialogs and dock actions. |
| [`tesla.css`](src/tesla.css) | Styles the main layout, typography, status bar, dock and controls. |
| [`simulator.js`](src/simulator.js) | Handles fullscreen, screen fitting, vehicle preferences and range estimates. |
| [`simulator.css`](src/simulator.css) | Styles the outer toolbar, preferences drawer and fullscreen exit control. |
| [`viewport.css`](src/viewport.css) | Adapts the layout to wide, square and portrait screens and safe areas. |
| [`motion.js`](src/motion.js) | Drives divider gestures, car expansion and swiping between cards. |
| [`motion.css`](src/motion.css) | Positions car transitions, drag handles and swipeable cards. |
| [`night.css`](src/night.css) | Applies the night palette to the display, panels and controls. |
| [`settings.js`](src/settings.js) | Builds vehicle settings, charging controls and quick actions. |
| [`climate.js`](src/climate.js) | Controls climate settings, independent vents, split airflow and two-finger gestures. |
| [`screens.js`](src/screens.js) | Renders secondary apps, including energy charts and the rear display. |
| [`screens.css`](src/screens.css) | Lays out the energy, rear display and other secondary apps. |
| [`music.js`](src/music.js) | Manages the simulated music library, playlists, search and playback progress. |
| [`music.css`](src/music.css) | Styles cover art, playlists, the mini player and playback view. |
| [`data.js`](src/data.js) | Supplies sample tracks, apps, weather, contacts and calendar events. |
| [`assets.js`](src/assets.js) | Maps model, camera and artwork paths and defines paint colors. |
| [`icons.js`](src/icons.js) | Provides reusable SVG icons for controls and apps. |
| [`cn-icons.js`](src/cn-icons.js) | Draws icons specific to the mainland China parking view. |
| [`identity.js`](src/identity.js) | Defines profiles, portraits and device defaults and validates saved preferences. |
| [`personal.js`](src/personal.js) | Edits profiles, phones, saved places, Bluetooth devices and networks. |
| [`personal.css`](src/personal.css) | Styles profile editors, device lists and the portrait crop dialog. |
| [`avatar.js`](src/avatar.js) | Decodes, zooms and crops uploaded portraits in the browser. |
| [`vehicle.js`](src/vehicle.js) | Loads the 3D car and renders bodywork, movable parts and hotspots. |
| [`orbit.js`](src/orbit.js) | Converts drags, wheel input and pinch gestures to camera movement. |
| [`studio.js`](src/studio.js) | Defines paint materials, reflections, lighting and ground shadows. |
| [`seasonal.js`](src/seasonal.js) | Builds Lunar New Year and Christmas accessories for the live car. |
| [`frames.js`](src/frames.js) | Stores placement and dimensions for the silver car’s transition frames. |
| [`style-frames.js`](src/style-frames.js) | Stores frame positions and sizes for each themed car. |
| [`map.js`](src/map.js) | Handles map gestures, search, location, charging sites and route previews. |
| [`map-data.js`](src/map-data.js) | Provides shared coordinates, calibration and map landmarks. |
| [`map-painter.js`](src/map-painter.js) | Draws roads, land use, water and Chinese map labels. |
| [`map-renderer.js`](src/map-renderer.js) | Schedules redraws, reuses cached map areas and handles worker failure. |
| [`map-worker.js`](src/map-worker.js) | Receives drawing jobs and returns map images from a worker. |
| [`nearby.js`](src/nearby.js) | Fetches nearby vector tiles on request and extracts roads and places. |
| [`routing.js`](src/routing.js) | Calculates demo routes and travel times on local road data. |

</details>

<details>
<summary><b>Rendering and map libraries</b> · <code>src/vendor/</code> · 6</summary>

| File | Purpose |
| --- | --- |
| [`LICENSE`](src/vendor/LICENSE) | MIT license for Three.js and its companion modules. |
| [`three.module.js`](src/vendor/three.module.js) | Three.js rendering, scene graph, geometry and materials. |
| [`addons/loaders/GLTFLoader.js`](src/vendor/addons/loaders/GLTFLoader.js) | Loads meshes and materials from glTF and GLB models. |
| [`addons/utils/BufferGeometryUtils.js`](src/vendor/addons/utils/BufferGeometryUtils.js) | Provides geometry buffer helpers used by the loader. |
| [`tiles/decoder.js`](src/vendor/tiles/decoder.js) | Decodes vector tiles for the nearby map. |
| [`tiles/LICENSES.txt`](src/vendor/tiles/LICENSES.txt) | Collects the licenses of the vector tile dependencies. |

</details>

<details>
<summary><b>Build, rendering and tests</b> · <code>tools/</code> · 20</summary>

| File | Purpose |
| --- | --- |
| [`build-local.mjs`](tools/build-local.mjs) | Builds the disk bundle, compressed vehicle model and offline wrapper. |
| [`build-preview.mjs`](tools/build-preview.mjs) | Builds versioned startup assets and checks deployment paths and credits. |
| [`build-tiles.mjs`](tools/build-tiles.mjs) | Rebuilds the vector tile decoder and its license notices. |
| [`pack-vehicle.mjs`](tools/pack-vehicle.mjs) | Repacks model geometry and checks every triangle’s attributes. |
| [`prepare-map.py`](tools/prepare-map.py) | Extracts, filters and compresses the two local OpenStreetMap datasets. |
| [`render-cars.py`](tools/render-cars.py) | Renders the standard car stills from the live model. |
| [`render-styles.py`](tools/render-styles.py) | Renders themed silver cars for Lunar New Year and Christmas. |
| [`render-transition.py`](tools/render-transition.py) | Bakes 33 transparent transition frames and their positions. |
| [`render-variants.py`](tools/render-variants.py) | Bakes stills and sprite sheets for paint and accessory combinations. |
| [`render-garage.py`](tools/render-garage.py) | Uses Blender to render four camera angles of the same virtual garage. |
| [`camera-finish.py`](tools/camera-finish.py) | Adds lens distortion and sensor texture, then exports WebP camera views. |
| [`render-demo.py`](tools/render-demo.py) | Records the parking transition for the animated README image. |
| [`measure-startup.py`](tools/measure-startup.py) | Measures initial resources, paint timing and long tasks over three seconds. |
| [`measure-interactions.py`](tools/measure-interactions.py) | Measures callback intervals for map, airflow and car rotation gestures. |
| [`measure-motion.py`](tools/measure-motion.py) | Measures animation cadence as the car expands and returns. |
| [`verify.py`](tools/verify.py) | Tests split-screen recovery, resizing, vehicle controls, maps, settings and apps. |
| [`verify-interactions.py`](tools/verify-interactions.py) | Tests themes, fullscreen, gesture reversal, dual vents and location errors. |
| [`verify-personalization.py`](tools/verify-personalization.py) | Checks cropping, profile switches, linked devices and storage recovery. |
| [`verify-rendering.py`](tools/verify-rendering.py) | Checks map rendering, rotation and deferred model loading. |
| [`verify-vehicle.py`](tools/verify-vehicle.py) | Compares four renders of the compressed model with the original, pixel by pixel. |

</details>

<details>
<summary><b>Offline runtime, maps and cameras</b> · <code>public/</code> · 13</summary>

| File | Purpose |
| --- | --- |
| [`local/tesla.js`](public/local/tesla.js) | Bundled app and map worker loaded when opening the HTML from disk. |
| [`local/highland.bin`](public/local/highland.bin) | Compressed 3D model fetched on demand over HTTP or HTTPS. |
| [`local/highland.js`](public/local/highland.js) | Script wrapper that loads the same model from disk without a network. |
| [`assets/cabin.svg`](public/assets/cabin.svg) | Front climate panel illustration. |
| [`assets/rear-cabin.svg`](public/assets/rear-cabin.svg) | Rear climate and rear display illustration. |
| [`assets/favicon.svg`](public/assets/favicon.svg) | Fallback icon returned by the local server for favicon requests. |
| [`assets/map/hf.js`](public/assets/map/hf.js) | Offline roads, land, water and places for Baohe, Hefei. |
| [`assets/map/sh.js`](public/assets/map/sh.js) | Offline roads, land, water and places for Jing’an, Shanghai. |
| [`assets/map/SOURCES.md`](public/assets/map/SOURCES.md) | Documents map sources, extraction, location privacy and licenses. |
| [`assets/cameras/front.webp`](public/assets/cameras/front.webp) | Forward view in the simulated garage. |
| [`assets/cameras/rear.webp`](public/assets/cameras/rear.webp) | Rear view displayed in reverse. |
| [`assets/cameras/left.webp`](public/assets/cameras/left.webp) | Left camera view in the garage. |
| [`assets/cameras/right.webp`](public/assets/cameras/right.webp) | Right camera view in the garage. |

</details>

<details>
<summary><b>Portraits and artwork</b> · <code>public/assets/</code> · 22</summary>

| File | Purpose |
| --- | --- |
| [`avatars/SOURCES.md`](public/assets/avatars/SOURCES.md) | Lists portrait photographers, original images and licensing. |
| [`avatars/dusk.webp`](public/assets/avatars/dusk.webp) | Default portrait, Coast at Dusk. |
| [`avatars/alley.webp`](public/assets/avatars/alley.webp) | Street Lights portrait. |
| [`avatars/salt.webp`](public/assets/avatars/salt.webp) | Surf portrait. |
| [`avatars/sunrise.webp`](public/assets/avatars/sunrise.webp) | Alpine Sunrise portrait. |
| [`avatars/cat.webp`](public/assets/avatars/cat.webp) | Window Cat portrait. |
| [`avatars/stars.webp`](public/assets/avatars/stars.webp) | Starry Sky portrait. |
| [`avatars/forest.webp`](public/assets/avatars/forest.webp) | Misty Pines portrait. |
| [`avatars/tide.webp`](public/assets/avatars/tide.webp) | Sunset Silhouette portrait. |
| [`avatars/rain.webp`](public/assets/avatars/rain.webp) | Rainy Street portrait. |
| [`avatars/snow.webp`](public/assets/avatars/snow.webp) | Pink Snow portrait. |
| [`covers/cover-neon-highway.svg`](public/assets/covers/cover-neon-highway.svg) | Vector cover for Neon Highway. |
| [`covers/cover-elevated-breeze.svg`](public/assets/covers/cover-elevated-breeze.svg) | Vector cover for Elevated Breeze. |
| [`covers/cover-starlight.svg`](public/assets/covers/cover-starlight.svg) | Vector cover for Starlight. |
| [`covers/cover-letters-south.svg`](public/assets/covers/cover-letters-south.svg) | Vector cover for Letters from the South. |
| [`covers/cover-quiet-cabin.svg`](public/assets/covers/cover-quiet-cabin.svg) | Vector cover for Quiet Cabin. |
| [`covers/mix-0.webp`](public/assets/covers/mix-0.webp) | Artwork for the Sunset Drive recommendation. |
| [`covers/mix-1.webp`](public/assets/covers/mix-1.webp) | Artwork for Weekend Escape and Evening Breeze. |
| [`covers/mix-2.webp`](public/assets/covers/mix-2.webp) | Artwork for Music Roaming and the night playlist. |
| [`covers/mix-3.webp`](public/assets/covers/mix-3.webp) | Artwork for Chinese Pop and Spring Drive. |
| [`covers/mix-4.webp`](public/assets/covers/mix-4.webp) | Artwork for Daily Picks and Before Dawn. |
| [`covers/mix-5.webp`](public/assets/covers/mix-5.webp) | Artwork for the Sunny Window playlist. |

</details>

<details>
<summary><b>Model, stills and attribution</b> · <code>public/models/highland/</code> · 12</summary>

| File | Purpose |
| --- | --- |
| [`highland.glb`](public/models/highland/highland.glb) | Source model with separated parts for rendering, packing and fallback. |
| [`CREDITS.md`](public/models/highland/CREDITS.md) | Credits the model author and documents adaptations. |
| [`UPSTREAM.md`](public/models/highland/UPSTREAM.md) | Preserves original credits and notes from the upstream model project. |
| [`LICENSE-CC-BY-4.0.txt`](public/models/highland/LICENSE-CC-BY-4.0.txt) | Full CC BY 4.0 terms for the model and its derivatives. |
| [`parked.webp`](public/models/highland/parked.webp) | Silver car in the split parking view. |
| [`wide.webp`](public/models/highland/wide.webp) | Silver car in the expanded view. |
| [`drive.webp`](public/models/highland/drive.webp) | Car image used in Drive. |
| [`reverse.webp`](public/models/highland/reverse.webp) | Car image used in Reverse. |
| [`lunar.webp`](public/models/highland/lunar.webp) | Silver Lunar New Year car in split view. |
| [`lunar-wide.webp`](public/models/highland/lunar-wide.webp) | Silver Lunar New Year car in expanded view. |
| [`winter.webp`](public/models/highland/winter.webp) | Silver Christmas car in split view. |
| [`winter-wide.webp`](public/models/highland/winter-wide.webp) | Silver Christmas car in expanded view. |

</details>

<details>
<summary><b>Default parking transition</b> · <code>public/models/highland/motion/</code> · 33</summary>

| File | Purpose |
| --- | --- |
| [`0.webp`](public/models/highland/motion/0.webp) | Silver car, frame 1 of 33 at 0% of the camera path. |
| [`1.webp`](public/models/highland/motion/1.webp) | Silver car, frame 2 of 33 at 3.125% of the camera path. |
| [`2.webp`](public/models/highland/motion/2.webp) | Silver car, frame 3 of 33 at 6.25% of the camera path. |
| [`3.webp`](public/models/highland/motion/3.webp) | Silver car, frame 4 of 33 at 9.375% of the camera path. |
| [`4.webp`](public/models/highland/motion/4.webp) | Silver car, frame 5 of 33 at 12.5% of the camera path. |
| [`5.webp`](public/models/highland/motion/5.webp) | Silver car, frame 6 of 33 at 15.625% of the camera path. |
| [`6.webp`](public/models/highland/motion/6.webp) | Silver car, frame 7 of 33 at 18.75% of the camera path. |
| [`7.webp`](public/models/highland/motion/7.webp) | Silver car, frame 8 of 33 at 21.875% of the camera path. |
| [`8.webp`](public/models/highland/motion/8.webp) | Silver car, frame 9 of 33 at 25% of the camera path. |
| [`9.webp`](public/models/highland/motion/9.webp) | Silver car, frame 10 of 33 at 28.125% of the camera path. |
| [`10.webp`](public/models/highland/motion/10.webp) | Silver car, frame 11 of 33 at 31.25% of the camera path. |
| [`11.webp`](public/models/highland/motion/11.webp) | Silver car, frame 12 of 33 at 34.375% of the camera path. |
| [`12.webp`](public/models/highland/motion/12.webp) | Silver car, frame 13 of 33 at 37.5% of the camera path. |
| [`13.webp`](public/models/highland/motion/13.webp) | Silver car, frame 14 of 33 at 40.625% of the camera path. |
| [`14.webp`](public/models/highland/motion/14.webp) | Silver car, frame 15 of 33 at 43.75% of the camera path. |
| [`15.webp`](public/models/highland/motion/15.webp) | Silver car, frame 16 of 33 at 46.875% of the camera path. |
| [`16.webp`](public/models/highland/motion/16.webp) | Silver car, frame 17 of 33 at 50% of the camera path. |
| [`17.webp`](public/models/highland/motion/17.webp) | Silver car, frame 18 of 33 at 53.125% of the camera path. |
| [`18.webp`](public/models/highland/motion/18.webp) | Silver car, frame 19 of 33 at 56.25% of the camera path. |
| [`19.webp`](public/models/highland/motion/19.webp) | Silver car, frame 20 of 33 at 59.375% of the camera path. |
| [`20.webp`](public/models/highland/motion/20.webp) | Silver car, frame 21 of 33 at 62.5% of the camera path. |
| [`21.webp`](public/models/highland/motion/21.webp) | Silver car, frame 22 of 33 at 65.625% of the camera path. |
| [`22.webp`](public/models/highland/motion/22.webp) | Silver car, frame 23 of 33 at 68.75% of the camera path. |
| [`23.webp`](public/models/highland/motion/23.webp) | Silver car, frame 24 of 33 at 71.875% of the camera path. |
| [`24.webp`](public/models/highland/motion/24.webp) | Silver car, frame 25 of 33 at 75% of the camera path. |
| [`25.webp`](public/models/highland/motion/25.webp) | Silver car, frame 26 of 33 at 78.125% of the camera path. |
| [`26.webp`](public/models/highland/motion/26.webp) | Silver car, frame 27 of 33 at 81.25% of the camera path. |
| [`27.webp`](public/models/highland/motion/27.webp) | Silver car, frame 28 of 33 at 84.375% of the camera path. |
| [`28.webp`](public/models/highland/motion/28.webp) | Silver car, frame 29 of 33 at 87.5% of the camera path. |
| [`29.webp`](public/models/highland/motion/29.webp) | Silver car, frame 30 of 33 at 90.625% of the camera path. |
| [`30.webp`](public/models/highland/motion/30.webp) | Silver car, frame 31 of 33 at 93.75% of the camera path. |
| [`31.webp`](public/models/highland/motion/31.webp) | Silver car, frame 32 of 33 at 96.875% of the camera path. |
| [`32.webp`](public/models/highland/motion/32.webp) | Silver car, frame 33 of 33 at 100% of the camera path. |

</details>

<details>
<summary><b>Standard paint and motion</b> · <code>public/models/highland/variants/</code> · 25</summary>

| File | Purpose |
| --- | --- |
| [`standard.json`](public/models/highland/variants/standard.json) | Frame bounds used to rebuild the Standard frame table. |
| [`standard-blue/parked.webp`](public/models/highland/variants/standard-blue/parked.webp) | Blue Standard car in split view. |
| [`standard-blue/wide.webp`](public/models/highland/variants/standard-blue/wide.webp) | Blue Standard car in expanded view. |
| [`standard-blue/0.webp`](public/models/highland/variants/standard-blue/0.webp) | Blue Standard car, transition frames 1–8. |
| [`standard-blue/1.webp`](public/models/highland/variants/standard-blue/1.webp) | Blue Standard car, transition frames 9–16. |
| [`standard-blue/2.webp`](public/models/highland/variants/standard-blue/2.webp) | Blue Standard car, transition frames 17–24. |
| [`standard-blue/3.webp`](public/models/highland/variants/standard-blue/3.webp) | Blue Standard car, transition frames 25–32. |
| [`standard-pearl/parked.webp`](public/models/highland/variants/standard-pearl/parked.webp) | Pearl white Standard car in split view. |
| [`standard-pearl/wide.webp`](public/models/highland/variants/standard-pearl/wide.webp) | Pearl white Standard car in expanded view. |
| [`standard-pearl/0.webp`](public/models/highland/variants/standard-pearl/0.webp) | Pearl white Standard car, transition frames 1–8. |
| [`standard-pearl/1.webp`](public/models/highland/variants/standard-pearl/1.webp) | Pearl white Standard car, transition frames 9–16. |
| [`standard-pearl/2.webp`](public/models/highland/variants/standard-pearl/2.webp) | Pearl white Standard car, transition frames 17–24. |
| [`standard-pearl/3.webp`](public/models/highland/variants/standard-pearl/3.webp) | Pearl white Standard car, transition frames 25–32. |
| [`standard-red/parked.webp`](public/models/highland/variants/standard-red/parked.webp) | Red Standard car in split view. |
| [`standard-red/wide.webp`](public/models/highland/variants/standard-red/wide.webp) | Red Standard car in expanded view. |
| [`standard-red/0.webp`](public/models/highland/variants/standard-red/0.webp) | Red Standard car, transition frames 1–8. |
| [`standard-red/1.webp`](public/models/highland/variants/standard-red/1.webp) | Red Standard car, transition frames 9–16. |
| [`standard-red/2.webp`](public/models/highland/variants/standard-red/2.webp) | Red Standard car, transition frames 17–24. |
| [`standard-red/3.webp`](public/models/highland/variants/standard-red/3.webp) | Red Standard car, transition frames 25–32. |
| [`standard-stealth/parked.webp`](public/models/highland/variants/standard-stealth/parked.webp) | Gray Standard car in split view. |
| [`standard-stealth/wide.webp`](public/models/highland/variants/standard-stealth/wide.webp) | Gray Standard car in expanded view. |
| [`standard-stealth/0.webp`](public/models/highland/variants/standard-stealth/0.webp) | Gray Standard car, transition frames 1–8. |
| [`standard-stealth/1.webp`](public/models/highland/variants/standard-stealth/1.webp) | Gray Standard car, transition frames 9–16. |
| [`standard-stealth/2.webp`](public/models/highland/variants/standard-stealth/2.webp) | Gray Standard car, transition frames 17–24. |
| [`standard-stealth/3.webp`](public/models/highland/variants/standard-stealth/3.webp) | Gray Standard car, transition frames 25–32. |

</details>

<details>
<summary><b>Lunar New Year paint and motion</b> · <code>public/models/highland/variants/</code> · 29</summary>

| File | Purpose |
| --- | --- |
| [`lunar.json`](public/models/highland/variants/lunar.json) | Frame bounds used to rebuild the Lunar New Year frame table. |
| [`lunar-silver/0.webp`](public/models/highland/variants/lunar-silver/0.webp) | Silver Lunar New Year car, transition frames 1–8. |
| [`lunar-silver/1.webp`](public/models/highland/variants/lunar-silver/1.webp) | Silver Lunar New Year car, transition frames 9–16. |
| [`lunar-silver/2.webp`](public/models/highland/variants/lunar-silver/2.webp) | Silver Lunar New Year car, transition frames 17–24. |
| [`lunar-silver/3.webp`](public/models/highland/variants/lunar-silver/3.webp) | Silver Lunar New Year car, transition frames 25–32. |
| [`lunar-blue/parked.webp`](public/models/highland/variants/lunar-blue/parked.webp) | Blue Lunar New Year car in split view. |
| [`lunar-blue/wide.webp`](public/models/highland/variants/lunar-blue/wide.webp) | Blue Lunar New Year car in expanded view. |
| [`lunar-blue/0.webp`](public/models/highland/variants/lunar-blue/0.webp) | Blue Lunar New Year car, transition frames 1–8. |
| [`lunar-blue/1.webp`](public/models/highland/variants/lunar-blue/1.webp) | Blue Lunar New Year car, transition frames 9–16. |
| [`lunar-blue/2.webp`](public/models/highland/variants/lunar-blue/2.webp) | Blue Lunar New Year car, transition frames 17–24. |
| [`lunar-blue/3.webp`](public/models/highland/variants/lunar-blue/3.webp) | Blue Lunar New Year car, transition frames 25–32. |
| [`lunar-pearl/parked.webp`](public/models/highland/variants/lunar-pearl/parked.webp) | Pearl white Lunar New Year car in split view. |
| [`lunar-pearl/wide.webp`](public/models/highland/variants/lunar-pearl/wide.webp) | Pearl white Lunar New Year car in expanded view. |
| [`lunar-pearl/0.webp`](public/models/highland/variants/lunar-pearl/0.webp) | Pearl white Lunar New Year car, transition frames 1–8. |
| [`lunar-pearl/1.webp`](public/models/highland/variants/lunar-pearl/1.webp) | Pearl white Lunar New Year car, transition frames 9–16. |
| [`lunar-pearl/2.webp`](public/models/highland/variants/lunar-pearl/2.webp) | Pearl white Lunar New Year car, transition frames 17–24. |
| [`lunar-pearl/3.webp`](public/models/highland/variants/lunar-pearl/3.webp) | Pearl white Lunar New Year car, transition frames 25–32. |
| [`lunar-red/parked.webp`](public/models/highland/variants/lunar-red/parked.webp) | Red Lunar New Year car in split view. |
| [`lunar-red/wide.webp`](public/models/highland/variants/lunar-red/wide.webp) | Red Lunar New Year car in expanded view. |
| [`lunar-red/0.webp`](public/models/highland/variants/lunar-red/0.webp) | Red Lunar New Year car, transition frames 1–8. |
| [`lunar-red/1.webp`](public/models/highland/variants/lunar-red/1.webp) | Red Lunar New Year car, transition frames 9–16. |
| [`lunar-red/2.webp`](public/models/highland/variants/lunar-red/2.webp) | Red Lunar New Year car, transition frames 17–24. |
| [`lunar-red/3.webp`](public/models/highland/variants/lunar-red/3.webp) | Red Lunar New Year car, transition frames 25–32. |
| [`lunar-stealth/parked.webp`](public/models/highland/variants/lunar-stealth/parked.webp) | Gray Lunar New Year car in split view. |
| [`lunar-stealth/wide.webp`](public/models/highland/variants/lunar-stealth/wide.webp) | Gray Lunar New Year car in expanded view. |
| [`lunar-stealth/0.webp`](public/models/highland/variants/lunar-stealth/0.webp) | Gray Lunar New Year car, transition frames 1–8. |
| [`lunar-stealth/1.webp`](public/models/highland/variants/lunar-stealth/1.webp) | Gray Lunar New Year car, transition frames 9–16. |
| [`lunar-stealth/2.webp`](public/models/highland/variants/lunar-stealth/2.webp) | Gray Lunar New Year car, transition frames 17–24. |
| [`lunar-stealth/3.webp`](public/models/highland/variants/lunar-stealth/3.webp) | Gray Lunar New Year car, transition frames 25–32. |

</details>

<details>
<summary><b>Christmas paint and motion</b> · <code>public/models/highland/variants/</code> · 29</summary>

| File | Purpose |
| --- | --- |
| [`winter.json`](public/models/highland/variants/winter.json) | Frame bounds used to rebuild the Christmas frame table. |
| [`winter-silver/0.webp`](public/models/highland/variants/winter-silver/0.webp) | Silver Christmas car, transition frames 1–8. |
| [`winter-silver/1.webp`](public/models/highland/variants/winter-silver/1.webp) | Silver Christmas car, transition frames 9–16. |
| [`winter-silver/2.webp`](public/models/highland/variants/winter-silver/2.webp) | Silver Christmas car, transition frames 17–24. |
| [`winter-silver/3.webp`](public/models/highland/variants/winter-silver/3.webp) | Silver Christmas car, transition frames 25–32. |
| [`winter-blue/parked.webp`](public/models/highland/variants/winter-blue/parked.webp) | Blue Christmas car in split view. |
| [`winter-blue/wide.webp`](public/models/highland/variants/winter-blue/wide.webp) | Blue Christmas car in expanded view. |
| [`winter-blue/0.webp`](public/models/highland/variants/winter-blue/0.webp) | Blue Christmas car, transition frames 1–8. |
| [`winter-blue/1.webp`](public/models/highland/variants/winter-blue/1.webp) | Blue Christmas car, transition frames 9–16. |
| [`winter-blue/2.webp`](public/models/highland/variants/winter-blue/2.webp) | Blue Christmas car, transition frames 17–24. |
| [`winter-blue/3.webp`](public/models/highland/variants/winter-blue/3.webp) | Blue Christmas car, transition frames 25–32. |
| [`winter-pearl/parked.webp`](public/models/highland/variants/winter-pearl/parked.webp) | Pearl white Christmas car in split view. |
| [`winter-pearl/wide.webp`](public/models/highland/variants/winter-pearl/wide.webp) | Pearl white Christmas car in expanded view. |
| [`winter-pearl/0.webp`](public/models/highland/variants/winter-pearl/0.webp) | Pearl white Christmas car, transition frames 1–8. |
| [`winter-pearl/1.webp`](public/models/highland/variants/winter-pearl/1.webp) | Pearl white Christmas car, transition frames 9–16. |
| [`winter-pearl/2.webp`](public/models/highland/variants/winter-pearl/2.webp) | Pearl white Christmas car, transition frames 17–24. |
| [`winter-pearl/3.webp`](public/models/highland/variants/winter-pearl/3.webp) | Pearl white Christmas car, transition frames 25–32. |
| [`winter-red/parked.webp`](public/models/highland/variants/winter-red/parked.webp) | Red Christmas car in split view. |
| [`winter-red/wide.webp`](public/models/highland/variants/winter-red/wide.webp) | Red Christmas car in expanded view. |
| [`winter-red/0.webp`](public/models/highland/variants/winter-red/0.webp) | Red Christmas car, transition frames 1–8. |
| [`winter-red/1.webp`](public/models/highland/variants/winter-red/1.webp) | Red Christmas car, transition frames 9–16. |
| [`winter-red/2.webp`](public/models/highland/variants/winter-red/2.webp) | Red Christmas car, transition frames 17–24. |
| [`winter-red/3.webp`](public/models/highland/variants/winter-red/3.webp) | Red Christmas car, transition frames 25–32. |
| [`winter-stealth/parked.webp`](public/models/highland/variants/winter-stealth/parked.webp) | Gray Christmas car in split view. |
| [`winter-stealth/wide.webp`](public/models/highland/variants/winter-stealth/wide.webp) | Gray Christmas car in expanded view. |
| [`winter-stealth/0.webp`](public/models/highland/variants/winter-stealth/0.webp) | Gray Christmas car, transition frames 1–8. |
| [`winter-stealth/1.webp`](public/models/highland/variants/winter-stealth/1.webp) | Gray Christmas car, transition frames 9–16. |
| [`winter-stealth/2.webp`](public/models/highland/variants/winter-stealth/2.webp) | Gray Christmas car, transition frames 17–24. |
| [`winter-stealth/3.webp`](public/models/highland/variants/winter-stealth/3.webp) | Gray Christmas car, transition frames 25–32. |

</details>

<details>
<summary><b>Guide images</b> · <code>docs/screenshots/</code> · 26</summary>

| File | Purpose |
| --- | --- |
| [`cn-parking.webp`](docs/screenshots/cn-parking.webp) | Animated expansion and return in the parking view. |
| [`cn-park-hefei.png`](docs/screenshots/cn-park-hefei.png) | Hefei parking view and reduced-motion cover. |
| [`cn-full-hd.png`](docs/screenshots/cn-full-hd.png) | Fullscreen layout at 1920 × 1080. |
| [`cn-park-shanghai.png`](docs/screenshots/cn-park-shanghai.png) | Shanghai parking view with the Jing’an map. |
| [`cn-park-wide.png`](docs/screenshots/cn-park-wide.png) | Expanded car with inset map. |
| [`cn-park-open.png`](docs/screenshots/cn-park-open.png) | 3D car with both storage compartments open. |
| [`cn-night.png`](docs/screenshots/cn-night.png) | Night theme while parked. |
| [`cn-route.png`](docs/screenshots/cn-route.png) | Daytime route preview. |
| [`cn-route-night.png`](docs/screenshots/cn-route-night.png) | Nighttime route preview. |
| [`cn-chargers.png`](docs/screenshots/cn-chargers.png) | Nearby charging site results. |
| [`cn-nearby.png`](docs/screenshots/cn-nearby.png) | Nearby map using simulated coordinates in Hangzhou. |
| [`cn-controls.png`](docs/screenshots/cn-controls.png) | Main vehicle controls. |
| [`cn-dynamics.png`](docs/screenshots/cn-dynamics.png) | Driving dynamics settings. |
| [`cn-charging.png`](docs/screenshots/cn-charging.png) | Charge level and limit controls. |
| [`cn-parameters.png`](docs/screenshots/cn-parameters.png) | Paint, mileage and charge preferences. |
| [`cn-lunar.png`](docs/screenshots/cn-lunar.png) | Red Lunar New Year car. |
| [`cn-winter.png`](docs/screenshots/cn-winter.png) | White Christmas car at night. |
| [`cn-profile.png`](docs/screenshots/cn-profile.png) | Driver profiles and portrait picker. |
| [`cn-devices.png`](docs/screenshots/cn-devices.png) | Phone, Bluetooth and network editor. |
| [`cn-climate.png`](docs/screenshots/cn-climate.png) | Climate controls. |
| [`cn-vent.png`](docs/screenshots/cn-vent.png) | Independent vent aiming and split airflow. |
| [`cn-reverse.png`](docs/screenshots/cn-reverse.png) | Reverse camera with side views. |
| [`cn-launcher.png`](docs/screenshots/cn-launcher.png) | App launcher. |
| [`cn-music.png`](docs/screenshots/cn-music.png) | Music browser and simulated player. |
| [`cn-energy.png`](docs/screenshots/cn-energy.png) | Sample energy usage charts. |
| [`cn-rear.png`](docs/screenshots/cn-rear.png) | Rear display preview and controls. |

</details>

---

**Model**　[2024 Tesla Model 3 · RBLXSupercars · CC BY 4.0](public/models/highland/CREDITS.md)<br>
**Maps**　© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [OpenFreeMap](https://openfreemap.org/) · [OpenMapTiles](https://openmaptiles.org/) · [Map data](public/assets/map/SOURCES.md)<br>
**Portraits**　[Pexels · photographers and sources](public/assets/avatars/SOURCES.md)<br>
**Software**　[Three.js](src/vendor/LICENSE) · [Vector tile decoder](src/vendor/tiles/LICENSES.txt) · [Full notices](NOTICE.md)

Tesla, Model 3 and the names and logos of featured apps belong to their respective owners.

<div align="center">

[↑ 简体中文](#tesla-model-3--中文中控屏)　/　[↑ English](#tesla-infotainment-web-simulator)

</div>
