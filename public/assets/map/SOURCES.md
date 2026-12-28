# 离线路网与附近地图

## 数据来源与范围

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。底图数据及提取后的离线数据库依照 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。源文件取自 Geofabrik 的 [安徽](https://download.geofabrik.de/asia/china/anhui.html) 和 [上海](https://download.geofabrik.de/asia/china/shanghai.html) 分区。两份原始 PBF 的复制时间戳均为 2026-12-24 21:21:14 UTC。

| 数据文件 | 示范中心经纬度 | 主要地点筛选范围 | 道路线段记录 | 地点记录 |
| --- | --- | --- | ---: | ---: |
| `hf.js` | 117.34254 E，31.80278 N | 合肥包河中心点东西南北各 8.4 km | 9,387 | 1,235 |
| `sh.js` | 121.44600 E，31.22410 N | 上海静安中心点东西南北各 14.3 km | 62,557 | 7,314 |

路网包含不同级别的道路与部分步行道路，记录数不等于独立街道数。远处的小路、地物和建筑物依距离分级抽稀。为配合缩放与路线总览，外围另保留部分主干路和水系。地图仅覆盖局部区域。

## 提取与复现

1. 用 Python 3.10 或更高版本安装 `osmium` 和 `shapely>=2`。
2. 将两个源文件分别命名为 `anhui.osm.pbf` 和 `shanghai.osm.pbf`，放在同一目录中。
3. 在工程根目录运行下方命令。只重做一座城市时，在命令末尾增加 `hf` 或 `sh`。换用 Geofabrik 最近的数据时，道路与数量可能改变。

```powershell
python tools/prepare-map.py "D:\OSM"
```

[提取脚本](../../../tools/prepare-map.py) 将道路、水系、地块和中文地点转换为局部平面坐标。横轴向东、纵轴向南，坐标单位为 0.5 米。脚本对名称去重，记录单行、匝道、桥梁、隧道和通行限制，最后将 JSON 用 gzip 压缩、Base64 编码并封装成可在本地加载的脚本。地图绘制与检索见 [map.js](../../../src/map.js)，路线计算见 [routing.js](../../../src/routing.js)。

## 实拍补充与充电站

- 合肥包河初始视图的朝向、中文标注排布、出入口、附近支路与部分地物，按[汽车之家实车中控照片](https://www.autohome.com.cn/cars/imgs-5346-75116-10-x/12490003.html)作视觉补充。补绘的线条不参加路径计算。车位、箭头和附近商户位置有估算成分。
- 超充示例取自 [Tesla 中国查找我们](https://www.tesla.cn/findus) 的公开站点资料，包括[合肥包河特斯拉中心](https://www.tesla.cn/findus/location/supercharger/105760)。合肥 4 处、上海 6 处，名称与地址作了缩写。点位按附近道路和地标估算，不能用于查找具体车位或车库入口。余位数字、充电进度与路况均为演示值。
- 路线预览使用本地路网、单行方向和预设车速。没有实时交通、施工信息、完整转向限制或连续跟踪。路线、预计时间、距离和电量仅用于演示，请勿用于实际行车。

## 按需定位

用户在地图菜单里点「定位到我附近」后，页面才调用一次浏览器定位。浏览器或操作系统可能使用自身的位置服务。前端不请求高精度，收到的坐标在内存中保留到小数点后三位，地图切换与重新加载均不恢复上次定位。精度由设备与系统决定，底图与定位坐标系的差异也可能引起偏移。

- 在以上两块路网的覆盖范围内，优先读取本地数据，以获得的位置为地图原点。不会因此请求第三方地图服务。
- 其他地区按需获取 [OpenFreeMap](https://openfreemap.org/) 的矢量瓦片，使用 [OpenMapTiles](https://openmaptiles.org/) 数据结构和 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 数据。应用仅请求瓦片目录及附近最多 9 个瓦片的层级和编号。服务方可据此获知大致区域及网络 IP。页面不把原始坐标、输入的目的地或路线交给该服务。
- [nearby.js](../../../src/nearby.js) 解码并提取道路、水面、绿地、建筑和部分地点，以当前地图中心为坐标原点绘制。搜索和路线计算在浏览器内完成。服务不可用、定位失败或用户主动取消时保留原图。附近模式仅供局部浏览，无法保证每个地区的地名、道路或充电信息都完整。
- 瓦片解析使用 `@mapbox/vector-tile`、`@mapbox/point-geometry` 和 `pbf`，详见[第三方许可](../../../src/vendor/tiles/LICENSES.txt)。
