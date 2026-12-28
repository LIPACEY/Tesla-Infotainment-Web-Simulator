/**
 * data.js — 界面内容数据（媒体、应用、导航目的地、天气、联系人、日程）。
 * 媒体、联系人、天气与日程为本地演示内容。合肥和上海的离线路网由 map.js 加载。
 */

export const TRACKS = [
  {
    id: 'neon-highway',
    title: '霓虹公路',
    artist: '林夏',
    album: 'Night Drive',
    duration: 222,
    cover: './public/assets/covers/cover-neon-highway.svg',
    accent: '#ff9167',
    lyrics: ['晚风把城市调成慢速', '霓虹落在挡风玻璃上', '我们沿着光的方向', '把今天留在后视镜里'],
  },
  {
    id: 'elevated-breeze',
    title: '高架晚风',
    artist: '陈屿',
    album: 'Elevated Breeze',
    duration: 245,
    cover: './public/assets/covers/cover-elevated-breeze.svg',
    accent: '#63d7d0',
    lyrics: ['高架桥的灯一盏一盏亮起', '车窗外的云慢慢退后', '不必着急抵达', '让晚风把心事带走'],
  },
  {
    id: 'starlight',
    title: '星河漫游',
    artist: 'MINA',
    album: 'Starlight',
    duration: 198,
    cover: './public/assets/covers/cover-starlight.svg',
    accent: '#b69cff',
    lyrics: ['越过银河的边界', '把愿望交给星光', '在每一次呼吸之间', '漫游到更远的地方'],
  },
  {
    id: 'letters-south',
    title: '南方来信',
    artist: '海边计划',
    album: 'Letters South',
    duration: 176,
    cover: './public/assets/covers/cover-letters-south.svg',
    accent: '#ffbf86',
    lyrics: ['潮水写下又擦去的名字', '被风装进了信封', '当你拆开这个黄昏', '会听见南方的回声'],
  },
  {
    id: 'quiet-cabin',
    title: '静音车厢',
    artist: '白噪电台',
    album: 'Quiet Cabin',
    duration: 312,
    cover: './public/assets/covers/cover-quiet-cabin.svg',
    accent: '#a7cfdb',
    lyrics: ['把世界的音量调低一点', '只听见均匀的呼吸', '在这一平方米的安静里', '重新找回自己'],
  },
];

// 左至右排列。车机权限和在线服务不在此网页中模拟。
export const APPS = [
  ['wechat', '微信小程序', 'wechatCN'], ['rear', '后屏幕', 'rearCN'],
  ['nav', '导航', 'navCN'], ['camera', '摄像头', 'lensCN'], ['recorder', '行车记录仪', 'recorderCN'],
  ['energy', '能量', 'energyCN'], ['phone', '电话', 'phoneCN'],
  ['calendar', '日历', 'calendarCN'], ['messages', '消息', 'messagesCN'], ['theatre', '剧场', 'theatreCN'],
  ['arcade', '游戏厅', 'arcadeCN'], ['toybox', '玩具箱', 'toyboxCN'], ['browser', '浏览器', 'browserCN'],
  ['guide', '手册', 'guideCN'], ['bluetooth', '蓝牙', 'bluetoothCN'], ['qq', 'QQ音乐', 'qqCN'],
  ['podcasts', 'Apple播客', 'podcastCN'], ['cloud', '网易云音乐', 'cloudCN'], ['cheyu', '车鱼视听', 'cheyuCN'],
  ['child', '智能儿童座椅', 'childCN']
].map(([id,name,icon])=>({id,name,icon}));

export const WEATHER = {
  city: '上海 · 静安',
  temp: 11,
  condition: '晴间多云',
  high: 14,
  low: 7,
  feels: 9,
  aqi: 52,
  aqiLabel: '良',
  wind: '东北风 2 级',
  humidity: '58%',
  hourly: [
    { time: '现在', temp: 11, icon: 'sun' },
    { time: '19:00', temp: 10, icon: 'cloudSun' },
    { time: '20:00', temp: 10, icon: 'moon' },
    { time: '21:00', temp: 9, icon: 'moon' },
    { time: '22:00', temp: 8, icon: 'moon' },
  ],
  days: [
    { day: '今天', icon: 'cloudSun', low: 7, high: 14 },
    { day: '周六', icon: 'sun', low: 6, high: 15 },
    { day: '周日', icon: 'sun', low: 8, high: 16 },
    { day: '周一', icon: 'cloudSun', low: 9, high: 14 },
  ],
};

export const CONTACTS = [
  { id: 'linxia', name: '林夏', initial: '夏', note: '最近通话 · 12 分钟前', phone: '138 **** 0521' },
  { id: 'chenyu', name: '陈屿', initial: '屿', note: '常用联系人', phone: '139 **** 7716' },
  { id: 'mama', name: '妈妈', initial: '妈', note: '常用联系人', phone: '136 **** 2088' },
  { id: 'tesla', name: 'Tesla 道路救援', initial: 'T', note: '24 小时', phone: '400 *** 9100' },
];

export const CALENDAR_EVENTS = [
  {time:'17:30',end:'18:00',title:'接站',hf:'合肥南站',sh:'上海站',color:'amber',note:'行程提醒'},
  {time:'18:30',end:'20:00',title:'晚餐',hf:'包河苑',sh:'静安嘉里中心',color:'teal',note:'已预约 · 4 人'},
  {time:'21:30',end:'22:00',title:'回家充电',hf:'包河花园A区',sh:'静安寺',color:'violet',note:'已预约'},
];
