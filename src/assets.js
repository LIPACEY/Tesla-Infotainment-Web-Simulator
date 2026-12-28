/**
 * 素材路径集中管理 · Asset registry
 * 管理车辆模型、摄像头、专辑封面以及署名文件的路径。
 * 仅供学习演示。各项素材的来源和使用条件见 NOTICE.md。
 */
export const ASSETS = {
  // 3D: 2024 Tesla Model 3 Highland, RBLXSupercars (CC BY 4.0), 经 e96031413/TESLA-Model3 分件适配
  model: './public/models/highland/highland.glb',
  modelCredits: './public/models/highland/CREDITS.md',

  packedModel: './public/local/highland.bin',
  localModel: './public/local/highland.js',
  mapCredits: './public/assets/map/SOURCES.md',

  // 模拟摄像头：同一座虚拟车库的四个机位。车模署名见 CREDITS.md。
  cameras: {
    rear: './public/assets/cameras/rear.webp',
    front: './public/assets/cameras/front.webp',
    left: './public/assets/cameras/left.webp',
    right: './public/assets/cameras/right.webp',
  },

  // 媒体播放器专辑封面（本地 SVG 原创素材）
  covers: [
    './public/assets/covers/cover-neon-highway.svg',
    './public/assets/covers/cover-elevated-breeze.svg',
    './public/assets/covers/cover-starlight.svg',
    './public/assets/covers/cover-letters-south.svg',
    './public/assets/covers/cover-quiet-cabin.svg',
  ],

};

/** 把运行时由 JS 控制的素材路径写入 CSS 自定义属性，CSS 中不重复硬编码。 */
export function installAssetVariables() {
  const root = document.documentElement.style;
  // CSS 自定义属性里的相对 url() 会相对样式表（/src/）解析，因此这里统一转成绝对地址。
  const abs = (path) => new URL(path, document.baseURI).href;
  root.setProperty('--asset-cam-rear', `url("${abs(ASSETS.cameras.rear)}")`);
  root.setProperty('--asset-cam-front', `url("${abs(ASSETS.cameras.front)}")`);
  root.setProperty('--asset-cam-left', `url("${abs(ASSETS.cameras.left)}")`);
  root.setProperty('--asset-cam-right', `url("${abs(ASSETS.cameras.right)}")`);
  ASSETS.covers.forEach((path, i) => root.setProperty(`--asset-cover-${i + 1}`, `url("${abs(path)}")`));
}

/** 把素材注册表中的相对路径转成可在任意页面上下文中使用的绝对地址。 */
export function previewUrl({skin,paint},wide=false){
  const root='./public/models/highland/';
  const view=wide?'wide':'parked';
  if(paint!=='silver')return root+'variants/'+skin+'-'+paint+'/'+view+'.webp';
  return root+(skin==='standard'?view:skin+(wide?'-wide':''))+'.webp';
}

export function assetUrl(path) {
  return new URL(path, document.baseURI).href;
}

/** 车漆色板。name / value 为外观设置和 3D 材质共用的数据源。 */
export const PAINTS = [
  { id: 'silver', name: '经典银', hex: '#aaaeb3', metalness: 0.72, roughness: 0.32, clearcoatRoughness: 0.12 },
  { id: 'pearl', name: '珍珠白', hex: '#e9edf2', metalness: 0.38, roughness: 0.25, clearcoatRoughness: 0.10 },
  { id: 'stealth', name: '星空灰', hex: '#555c65', metalness: 0.68, roughness: 0.30, clearcoatRoughness: 0.12 },
  { id: 'blue', name: '深海蓝', hex: '#1e4e7e', metalness: 0.68, roughness: 0.28, clearcoatRoughness: 0.10 },
  { id: 'red', name: '烈焰红', hex: '#b61921', metalness: 0.50, roughness: 0.26, clearcoatRoughness: 0.10 },
];

/** 氛围灯色板：同时驱动界面辉光与 3D 场景补光。 */
export const AMBIENT_COLORS = [
  { id: 'ice', name: '冰川蓝', hex: '#54d8ef' },
  { id: 'violet', name: '暮光紫', hex: '#ad8bff' },
  { id: 'amber', name: '暖阳橙', hex: '#ffb568' },
  { id: 'jade', name: '翡翠绿', hex: '#62e3a4' },
];
