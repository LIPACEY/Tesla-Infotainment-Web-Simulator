/**
 * vehicle.js — 真实 Model 3 Highland 3D 舞台
 * 模型：RBLXSupercars 的 2024 Tesla Model 3 Highland（CC BY 4.0），分件适配来自 e96031413/TESLA-Model3。
 * 灯光、环境、地面阴影、材质与交互（轨道旋转 / 缩放 / 重置 / 热点投影 / 开合动画）均在本文件实现。
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { makeStudio } from './studio.js';
import { createAccessories } from './seasonal.js';
import { ASSETS, PAINTS } from './assets.js';

// 国行驻车分屏，左前方三分之四视角。
import {DEFAULT_VIEW,VIEW_LIMITS} from './orbit.js';
const BASE_RADIUS = 11.6;
const LOOK_AT = new THREE.Vector3(0, 0.54, 0);

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const yieldUI=()=>globalThis.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0));

// Each hinged section uses just part of a shared material buffer. Copy
// referenced vertices, keeping the original triangle order and every
// attribute bit. Never transform the other doors' vertices with this pivot.
function partGeometry(source){
  const attrs=Object.entries(source.attributes);
  if(!source.index||source.groups.length||Object.keys(source.morphAttributes).length||
     attrs.some(([,a])=>a.isInterleavedBufferAttribute))return source.clone();
  const count=source.attributes.position.count;
  const old=source.index.array,remap=new Int32Array(count).fill(-1);
  const used=new Uint32Array(count),index=new old.constructor(old.length);
  let n=0;
  for(let i=0;i<old.length;i++){
    const key=old[i];
    if(remap[key]===-1){used[n]=key;remap[key]=n++;}
    index[i]=remap[key];
  }
  const out=new THREE.BufferGeometry();
  out.setIndex(new THREE.BufferAttribute(index,1));
  for(const [name,attr] of attrs){
    const {array,itemSize,normalized}=attr;
    const packed=new array.constructor(n*itemSize);
    for(let i=0,j=0;i<n;i++){
      const start=used[i]*itemSize;
      for(let k=0;k<itemSize;k++)packed[j++]=array[start+k];
    }
    out.setAttribute(name,new THREE.BufferAttribute(packed,itemSize,normalized));
  }
  return out;
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/**
 * 创建并挂载 3D 舞台。返回控制句柄；加载失败会 reject（由 app 显示降级提示）。
 * @param {object} opts
 * @param {HTMLCanvasElement} opts.canvas
 * @param {HTMLElement} opts.stage
 * @param {HTMLElement} opts.hotspotsEl 热点按钮容器，按钮需含 data-anchor="x,y,z"
 * @param {{yaw?:number,pitch?:number,zoom?:number}} [opts.savedView]
 * @param {(p:{loaded:number,total:number,ratio:number})=>void} [opts.onProgress]
 * @param {()=>void} [opts.onReady]
 */
export async function createVehicleStage({ canvas, stage, hotspotsEl, savedView, theme = 'dark', onProgress, onReady }) {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  // Light studio palette follows the owner's-manual illustration (white/light-grey showroom);
  // dark palette is kept for the optional night showroom of the legacy UI.
  const LIGHT = theme === 'light';
  const baseRadius = LIGHT ? 12.3 : BASE_RADIUS;
  // The screen expansion drives both camera pitch and focal length.
  // It is independent of canvas width so a resize never snaps the view.
  let expansion = stage.closest('.wide-car') ? 1 : 0;
  const lookAt = LIGHT ? new THREE.Vector3(0, 0.5, 0) : LOOK_AT;

  // ---------- renderer / scene ----------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    // Let the browser select its active adapter. Requesting a second GPU can
    // discard the context during the first frame on some Windows machines.
    powerPreference: 'default',
  });
  // Software WebGL can take hundreds of milliseconds per full reflection
  // pass. Never queue a second such pass while a user is sliding the map.
  const gl=renderer.getContext();
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const software=/swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render|warp/i.test(
    info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER));
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, software?1:2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHT ? 0.9 : 1.02;
  renderer.shadowMap.enabled = false;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36.355, 1, 0.9, 90);
  // In reverse the car points up the screen. An orthographic camera keeps
  // both axles at the same scale, independent of the parked orbit.
  const overhead = new THREE.OrthographicCamera(-307/84,307/84,289/84,-627/84,.1,40);
  overhead.up.set(1,0,0);
  overhead.position.set(0,10,0);
  overhead.lookAt(0,0,0);
  const follow = new THREE.PerspectiveCamera(34,614/916,.2,80);
  follow.position.set(-11,6.7,0);
  follow.lookAt(1.7,0,0);

  const studio = makeStudio();
  scene.add(studio.plane);
  const reflection = new THREE.Group();
  reflection.scale.y = -1;
  scene.add(reflection);
  const fill = new THREE.HemisphereLight(0xffffff, 0x646667, 2.2);
  scene.add(fill);

  // ---------- camera view state ----------
  const sanitizeView = (v = {}) => ({
    yaw: Number.isFinite(v.yaw) ? clamp(v.yaw, -6.5, 6.5) : DEFAULT_VIEW.yaw,
    pitch: Number.isFinite(v.pitch) ? clamp(v.pitch, VIEW_LIMITS.pitchMin, VIEW_LIMITS.pitchMax) : DEFAULT_VIEW.pitch,
    zoom: Number.isFinite(v.zoom) ? clamp(v.zoom, VIEW_LIMITS.zoomMin, VIEW_LIMITS.zoomMax) : DEFAULT_VIEW.zoom,
  });
  let viewT = sanitizeView(savedView);
  let viewC = { ...viewT };
  function applyCamera() {
    const r = lerp(baseRadius,9.94,expansion) / viewC.zoom;
    const pitch = lerp(viewC.pitch,Math.max(.045,viewC.pitch-.332),expansion);
    const yaw = viewC.yaw - .072*expansion;
    camera.fov=lerp(36.355,24.124,expansion);
    camera.updateProjectionMatrix();
    const cp = Math.cos(pitch);
    camera.position.set(
      lookAt.x + r * cp * Math.sin(yaw),
      lookAt.y + r * Math.sin(pitch),
      lookAt.z + r * cp * Math.cos(yaw),
    );
    camera.lookAt(lookAt);
  }

  // ---------- model & animation refs ----------
  let root = null;
  let accessories;
  let modelInfo = { meshes: 0, triangles: 0 };
  const hinges = [];
  const wheels = [];
  const paintFlapMaterials = [];
  const hotspotItems = [];
  const reflectionPairs=[];
  let trunkPivot = null;
  let frontBin = null;
  let trunkT = 0;
  let chargePivot = null;
  let chargeRing = null;
  let chargeGlow = null;
  let chargeBase = null;
  let chargeLight = null;
  let chargeT = 0;
  let headlightT = 0;
  let tailT = 0.65;
  const currentPaint = new THREE.Color(PAINTS[0].hex);
  const targetPaint = new THREE.Color(PAINTS[0].hex);
  let paintMetalT = PAINTS[0].metalness;
  let paintRoughT = PAINTS[0].roughness;
  let paintMetalC = paintMetalT;
  let paintRoughC = paintRoughT;
  let state = {
    gear: 'P',
    doorsOpen: false,
    frunkOpen: false,
    trunkOpen: false,
    chargePortOpen: false,
    lightsAuto: false,
    ambientOn: false,
    ambientColor: '#54d8ef',
    paint: 'silver',
  };

  function targetFor(id) {
    let group = root.getObjectByName(`part:${id}`);
    if (group) return group;
    group = new THREE.Group();
    group.name = `part:${id}`;
    root.add(group);
    return group;
  }

  // Local file URLs cannot be fetched by GLTFLoader in Chromium. A classic
  // script carries the same compressed showroom geometry on disk.
  function loadEmbeddedModel(loader){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const cleanup=()=>{delete window.Model3Highland;script.remove();};
      window.Model3Highland=async encoded=>{
        cleanup();
        try{
          let bytes;
          if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(encoded);
          else{
            const binary=atob(encoded);
            bytes=new Uint8Array(binary.length);
            for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i);
          }
          const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
          resolve(await loader.parseAsync(await new Response(stream).arrayBuffer(), ''));
        }catch(err){reject(err);}
      };
      script.onerror=()=>{cleanup();reject(new Error('未找到本地车型数据'));};
      script.src=ASSETS.localModel;
      document.head.appendChild(script);
    });
  }
  async function loadModel(loader){
    if(location.protocol==='file:')return loadEmbeddedModel(loader);
    if(ASSETS.packedModel&&typeof DecompressionStream!=='undefined'){
      try{
        const response=await fetch(ASSETS.packedModel);
        if(!response.ok)throw new Error(String(response.status));
        const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
        const bytes=await new Response(stream).arrayBuffer();
        return await loader.parseAsync(bytes,'');
      }catch{
        // A partial deployment or a browser without gzip streaming can
        // always use the unmodified source model and compact at runtime.
      }
    }
    return new Promise((resolve, reject) => {
      loader.load(
        ASSETS.model,
        resolve,
        (ev) => {
          const ratio = ev.total ? ev.loaded / ev.total : Math.min(0.95, ev.loaded / 10_880_000);
          onProgress?.({ loaded: ev.loaded, total: ev.total || 0, ratio });
        },
        reject,
      );
    });

  }

  async function buildModel() {
    const gltf=await loadModel(new GLTFLoader());
    const pack=gltf.parser.json.asset.extras?.displayPack;
    const loaded = gltf.scene;
    await yieldUI();
    loaded.updateMatrixWorld(true);
    root = new THREE.Group();
    root.name = 'model3-showroom-root';
    scene.add(root);

    const sourceObjects = [];
    loaded.traverse((o) => {
      if (o.isMesh) sourceObjects.push(o);
    });

    // Create the articulation targets in normalized coordinates first.
    const targetGroups = {};
    for (const src of sourceObjects) {
      const id = src.userData?.partId;
      if (!id) continue;
      if (!targetGroups[id]) {
        const group = targetFor(id);
        targetGroups[id] = group;
        if (id.startsWith('door-')) {
          const rear = id[5] === 'r';
          const side = id.endsWith('l') ? -1 : 1;
          const pivot = new THREE.Group();
          pivot.position.set(rear ? -0.27 : 0.91, 0.7, side * 0.89);
          group.add(pivot);
          targetGroups[id] = pivot;
          hinges.push({ object: pivot, axis: 'y', angle: side * 1.04, stateKey: 'doorsOpen' });
        } else if (id === 'hood') {
          const pivot = new THREE.Group();
          pivot.position.set(1.055, 0.897, 0);
          group.add(pivot);
          targetGroups[id] = pivot;
          hinges.push({ object: pivot, axis: 'z', angle: 0.86, stateKey: 'frunkOpen' });
        } else if (id === 'steering-wheel') {
          const pivot = new THREE.Group();
          pivot.position.set(0.3633, 0.8624, -0.375);
          group.add(pivot);
          targetGroups[id] = pivot;
        } else if (id.startsWith('wheel-')) {
          const front = id === 'wheel-fl' || id === 'wheel-fr';
          const side = id === 'wheel-fl' || id === 'wheel-rl' ? -1 : 1;
          const pivot = new THREE.Group();
          pivot.position.set(front ? 1.437 : -1.437, 0.345, side * 0.807);
          group.add(pivot);
          targetGroups[id] = pivot;
          wheels.push(pivot);
        }
      }
    }

    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4();
    let meshCount = 0;
    let triangleCount = 0;

    // Keep the original body surface and lamps on both sides of the trunk seam.
    trunkPivot = new THREE.Group();
    trunkPivot.position.set(-1.914,1.046,0);
    trunkPivot.visible=false;
    root.add(trunkPivot);
    const lidBody=new THREE.Group();
    lidBody.position.copy(trunkPivot.position).negate();
    trunkPivot.add(lidBody);
    const mirrorDepth = studio.material(11,'depth',true).clone();
    mirrorDepth.colorWrite=false;
    mirrorDepth.transparent=false;
    mirrorDepth.depthWrite=true;
    let slice=performance.now(),originalVertices=0,vertices=0;
    for (const src of sourceObjects) {
      const id = src.userData?.partId;
      if (!id || !targetGroups[id]) continue;
      const originalMaterial = Array.isArray(src.material) ? src.material[0] : src.material;
      const sourceMaterial = src.userData?.sourceMaterial ?? originalMaterial?.userData?.sourceMaterial;
      const target = targetGroups[id];

      if(performance.now()-slice>=7){await yieldUI();slice=performance.now();}
      const geometry=pack?src.geometry:partGeometry(src.geometry);
      originalVertices+=src.geometry.attributes.position.count;
      vertices+=geometry.attributes.position.count;
      geometry.applyMatrix4(src.matrixWorld);
      inv.copy(target.matrixWorld).invert();
      geometry.applyMatrix4(inv);
      if (sourceMaterial===11 && id==='hood') geometry.translate(0,-.004,0);
      geometry.computeBoundingSphere();
      const material = studio.material(sourceMaterial, id);
      const mesh = new THREE.Mesh(geometry, material);
      if(id==='body-shell'||id==='taillights'){
        geometry.computeBoundingBox();
        const bounds=geometry.boundingBox;
        if(bounds.min.x<-1.86 && bounds.max.y>.609 && bounds.max.z>-.60 && bounds.min.z<.60)
          lidBody.add(new THREE.Mesh(geometry,studio.material(sourceMaterial,'lid')));
      }
      // The mirrored car follows the shape of the original vehicle.
      const mirror = new THREE.Mesh(geometry, studio.material(sourceMaterial, id, true));
      mirror.matrixAutoUpdate = false;
      mirror.matrix.copy(target.matrixWorld);
      mirror.renderOrder = -2;
      const depth = new THREE.Mesh(geometry, mirrorDepth);
      depth.matrixAutoUpdate = false;
      depth.matrix.copy(mirror.matrix);
      depth.renderOrder = -3;
      reflectionPairs.push({mirror,depth,target});
      reflection.add(depth, mirror);
      mesh.name = `mesh:${id}:${src.name}`;
      mesh.userData.partId = id;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      // Tiny bit of bias to avoid z-fighting between interior panels.
      mesh.renderOrder = sourceMaterial === 8 ? 5 : [5, 7].includes(sourceMaterial) ? 3 : 0;
      target.add(mesh);
      meshCount += 1;
      triangleCount += geometry.index ? geometry.index.count / 3 : geometry.attributes.position.count / 3;
    }

    // Aerodynamic 18-inch covers. The original split model has open spokes.
    // Seven curved fins, each with a bevel and a narrow ventilation channel.
    const flat=(color)=>new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide,toneMapped:false});
    const aeroBase=flat(0x1e1f21), hub=flat(0x555558), edge=flat(0x353638);
    const polished=flat(0x6a6a6c), relief=flat(0x17181a);
    const aeroMat=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false});
    for(const wheel of wheels){
      const side = Math.sign(wheel.position.z);
      const z = side*(wheel.position.x>0 ? .143 : .151);
      const disk = (radius,offset,mat) => {
        const obj=new THREE.Mesh(new THREE.CircleGeometry(radius,64),mat);
        obj.position.z=z+side*offset;
        wheel.add(obj);
      };
      disk(.263,0,relief);
      disk(.259,.0005,polished);
      disk(.256,.001,edge);
      disk(.251,.002,aeroBase);
      disk(.041,.016,relief);
      disk(.039,.017,hub);
      disk(.033,.018,edge);
      const g = new THREE.BufferGeometry(), vertices=[], colors=[], faces=[];
      function vertex(angle,radius,depth,tone) {
        vertices.push(Math.cos(angle)*radius,Math.sin(angle)*radius,z+side*depth);
        const k=tone*(1.092+.14*Math.sin(angle-.5)+.065*Math.cos(angle*3));
        colors.push(k**2.2,k**2.2,(k*1.021)**2.2);
      }
      for(let i=0;i<7;i++){
        const a=side*(i*Math.PI*2/7+.13);
        for(let j=0;j<=6;j++){
          const u=j/6;
          const r=.034+.214*u;
          const lead=a+side*(.122-.245*u);
          const width=.805-.134*u;
          const base=vertices.length/3;
          const sh=.55*Math.pow(Math.max(0,Math.cos(a-2.55)),10);
          const glint=.67*Math.pow(Math.max(0,Math.cos(a+2.94)),12);
          vertex(lead,r,.003,.132);
          vertex(lead+side*.065,r,.011,.296);
          vertex(lead+side*.098,r,.014,.58+sh+glint*.75);
          vertex(lead+side*.121,r,.014,.366+.23*glint);
          vertex(lead+side*width*.59,r,.014,.298+.25*sh);
          vertex(lead+side*width*.688,r,.013,.207);
          vertex(lead+side*width*.789,r,.007,.072);
          vertex(lead+side*width*.934,r,.004,.197+sh*u);
          vertex(lead+side*width*.965,r,.004,.246+glint*u);
          if(j<6)for(let p=base;p<base+8;p++)faces.push(p,p+1,p+9,p+9,p+1,p+10);
        }
      }
      g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
      g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
      g.setIndex(faces);
      wheel.add(new THREE.Mesh(g,aeroMat));
    }
    modelInfo = { meshes: meshCount, triangles: Math.round(triangleCount),originalVertices:pack?.originalVertices??originalVertices,vertices };
    await yieldUI();
    root.updateMatrixWorld(true);

    // Add upholstery to the underside of the clipped deck and inside the
    // luggage compartment. These surfaces are hidden when it is closed.
    const felt=flat(0x17181a), gasket=flat(0x292b2f);
    // The donor mesh stops at the lip of the hood. A tapered, rounded
    // loading tub hides the suspension and follows the fenders' slope.
    frontBin = new THREE.Group();
    frontBin.visible=false;
    root.add(frontBin);
    {
      const positions=[], tones=[], faces=[];
      const count=80;
      const corner=x=>Math.sign(x)*Math.pow(Math.abs(x),.41);
      const ring=(cx,length,width,drop,level,floor=false)=>{
        const base=positions.length/3;
        for(let i=0;i<count;i++){
          const a=i*Math.PI*2/count;
          const u=corner(Math.cos(a)), v=corner(Math.sin(a));
          const x=cx+length*u;
          const z=width*(1-.226*u)*v;
          const d=x-1.24;
          const y=floor?drop:.862-.174*d-.128*d*d-.023*v*v-drop;
          const shade=level*(1+.084*v-.09*u);
          positions.push(x,y,z);
          tones.push(shade,shade*1.04,shade*1.13);
          if(base){
            const j=base+i, k=base+(i+1)%count;
            faces.push(j-count,k-count,k,j-count,k,j);
          }
        }
      };
      ring(1.683,.521,.555,.021,.011);
      ring(1.694,.422,.456,.014,.025);
      ring(1.694,.397,.431,.006,.042);
      ring(1.694,.389,.423,.009,.027);
      ring(1.695,.379,.413,.024,.016);
      ring(1.695,.362,.393,.065,.011);
      ring(1.706,.317,.34,.441,.005,true);
      ring(1.706,.283,.322,.404,.009,true);
      ring(1.706,.26,.31,.398,.012,true);
      ring(1.706,0,0,.398,.009,true);
      const geometry=new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      geometry.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
      geometry.setIndex(faces);
      frontBin.add(new THREE.Mesh(geometry,aeroMat));
    }
    const contour=(parent,rows,mat)=>{
      const g=new THREE.BufferGeometry(),verts=[],idx=[];
      for(const [x,y,r,camber=0] of rows){
        for(let j=0;j<=24;j++){
          const u=j/12-1;
          const i=verts.length/3;
          verts.push(x+camber*u*u,y-.044*u*u,r*u);
          if(j<24 && i>=25)idx.push(i-25,i,i+1,i+1,i-24,i-25);
        }
      }
      g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
      g.setIndex(idx);
      parent.add(new THREE.Mesh(g,mat));
    };
    contour(lidBody,[[-2.04,1.064,.6,.144],[-2.23,1.013,.59,.153],
      [-2.33,.992,.59,.152],[-2.29,.922,.58,.143],[-2.23,.826,.555,.136],
      [-2.281,.65,.545,.101]],gasket);
    contour(lidBody,[[-2.102,1.023,.53,.12],[-2.267,.961,.51,.123],
      [-2.212,.824,.505,.126],[-2.262,.68,.504,.104]],felt);
    for(const side of [-1,1]){
      // Return folds terminate the cut surface next to the taillights.
      const profile = [[-1.927,1.015],[-2.105,.964],[-2.168,.93],[-2.15,.81],[-2.175,.677],[-2.145,.695],[-2.084,.857]];
      const shape = new THREE.Shape(profile.map(([x,y])=>new THREE.Vector2(x,y)));
      const trim=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.044,bevelEnabled:false}),gasket);
      trim.position.z=side*.546-.022;
      lidBody.add(trim);
    }
    const well=new THREE.Group();
    well.visible=false;
    root.add(well);
    trunkPivot.userData.well=well;
    contour(well,[[-1.86,1.088,.61],[-2.049,1.081,.61,.158],[-1.885,.50,.61],[-2.26,.505,.585,.10],
      [-2.333,.644,.551,.106]],felt);
    trunkPivot.userData.struts=[];
    for(const side of [-1,1]){
      // The aperture tapers below the tail lamps at each rear corner.
      const wallOutline=new THREE.Shape([
        [-1.795,.505],[-1.795,.98],[-1.90,.96],[-2.045,.925],
        [-2.136,.875],[-2.183,.74],[-2.192,.546]
      ].map(([x,y])=>new THREE.Vector2(x,y)));
      const wall=new THREE.Mesh(new THREE.ExtrudeGeometry(wallOutline,
        {depth:.054,bevelEnabled:false}),gasket);
      wall.position.z=side*.577-.027;
      well.add(wall);
      const start=new THREE.Vector3(-2.015,.854,side*.495);
      const end=new THREE.Vector3(-2.21,.967,side*.49);
      const strut=new THREE.Mesh(new THREE.CylinderGeometry(.016,.021,1,12),gasket);
      well.add(strut);
      trunkPivot.userData.struts.push({start,end,strut});
    }

    // ----- charge port (rear-left fender) with hinged flap + glowing ring -----
    const portGroup = new THREE.Group();
    portGroup.position.set(-2.10, 0.805, -0.825);
    const outward = new THREE.Vector3(-0.3, 0.22, -0.93).normalize();
    portGroup.lookAt(portGroup.position.clone().add(outward));
    root.add(portGroup);

    const portBase = new THREE.Mesh(
      new THREE.CircleGeometry(0.092, 40),
      new THREE.MeshStandardMaterial({ color: 0x080b0e, metalness: 0.65, roughness: 0.32 }),
    );
    portBase.position.z = 0.004;
    portGroup.add(portBase);
    chargeBase = portBase;

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x9df5ff,
      emissive: 0x4bdcff,
      emissiveIntensity: 2.6,
      metalness: 0.45,
      roughness: 0.25,
    });
    chargeRing = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.0065, 14, 56), ringMat);
    chargeRing.position.z = 0.012;
    chargeRing.scale.setScalar(0.01);
    portGroup.add(chargeRing);

    chargeGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.068, 40),
      new THREE.MeshBasicMaterial({ color: 0x70efff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
    );
    chargeGlow.position.z = 0.006;
    portGroup.add(chargeGlow);

    chargePivot = new THREE.Group();
    chargePivot.position.set(-0.088, 0, 0.028);
    const flapGeo = new THREE.ShapeGeometry(roundedRectShape(0.176, 0.124, 0.03), 8);
    const flapMat = new THREE.MeshPhysicalMaterial({
      color: currentPaint.clone(),
      metalness: paintMetalC,
      roughness: paintRoughC,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      side: THREE.DoubleSide,
      envMapIntensity: 1.2,
    });
    paintFlapMaterials.push(flapMat);
    const flap = new THREE.Mesh(flapGeo, flapMat);
    flap.position.x = 0.088;
    flap.castShadow = false;
    chargePivot.add(flap);
    const flapLine = new THREE.LineSegments(
      new THREE.EdgesGeometry(flapGeo),
      new THREE.LineBasicMaterial({ color: 0xa4efff, transparent: true, opacity: 0.45, depthWrite: false, toneMapped: false }),
    );
    flapLine.position.x = 0.088;
    chargePivot.add(flapLine);
    portGroup.add(chargePivot);

    chargeLight = new THREE.PointLight(0x5be4ff, 0, 2.2, 2);
    chargeLight.position.copy(portGroup.position).add(outward.clone().multiplyScalar(0.28));
    root.add(chargeLight);

    accessories=createAccessories(root,targetGroups);

    // Read hotspot anchors from the DOM (x,y,z in normalized car coordinates).
    hotspotItems.length = 0;
    hotspotsEl?.querySelectorAll('[data-anchor]').forEach((el) => {
      const [x, y, z] = el.dataset.anchor.split(',').map(Number);
      if ([x, y, z].every(Number.isFinite)) hotspotItems.push({ el, anchor: new THREE.Vector3(x, y, z) });
    });

    root.updateMatrixWorld(true);
  }

  // ---------- public state setter ----------
  function setState(next) {
    if (Object.entries(next).every(([k,v])=>state[k]===v)) return;
    state = { ...state, ...next };
    accessories?.(state.skin,state.gear==='P');
    if(holdPose&&state.gear!=='P')releasePose();
    wake();
    const paint = PAINTS.find((p) => p.id === state.paint) || PAINTS[0];
    targetPaint.set(paint.hex);
    paintMetalT = paint.metalness;
    paintRoughT = paint.roughness;
    if(!stage.classList.contains('is-live')||!stage.classList.contains('is-rendered')){
      // Match the parked preview on the first orbit frame.
      currentPaint.copy(targetPaint);
      paintMetalC=paintMetalT;paintRoughC=paintRoughT;
    }
    // lights
    headlightT = state.lightsAuto ? 1 : 0;
  }

  // initial state should reflect app state passed in via setState right after creation.

  // ---------- resize ----------
  function resize() {
    if(holdPose)return;
    const w = Math.max(1, canvas.clientWidth || stage.clientWidth || 1);
    const h = Math.max(1, canvas.clientHeight || stage.clientHeight || 1);
    if (w===lastWidth && h===lastHeight) return;
    lastWidth=w;lastHeight=h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Resizing clears the WebGL drawing buffer. Repaint in the very same
    // frame so an open door or rotated car never blinks at a split boundary.
    if(initialized&&stage.classList.contains('is-live')&&!holdPose&&!stage.classList.contains('has-frames')&&!stage.classList.contains('still-moving')){
      cancelAnimationFrame(raf);
      until=performance.now()+1100;
      animate(performance.now());
    }
  }
  let initialized=false,lastWidth=0,lastHeight=0,holdPose=false,releaseTimer=0,poseAt=0,dirtyPose=false;
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // ---------- animation loop ----------
  let raf = 0;
  let lastT = performance.now();
  let elapsed = 0;
  let disposed = false;
  // When the current adapter cannot sustain an interactive camera, keep
  // the last rendered pose in the compositor while sliding the display.
  let lastFrame=0,slowFrames=0;
  const tmpVec = new THREE.Vector3();
  let until = performance.now() + 1250;
  function wake(){
    if(holdPose){dirtyPose=true;return;}
    if (!initialized||disposed||!stage.classList.contains('is-live')||stage.classList.contains('has-frames')||stage.classList.contains('still-moving')) return;
    until = performance.now()+1100;
    if (!raf) raf = requestAnimationFrame(animate);
  }

  function animate(now) {
    if (disposed) return;
    raf = 0;
    if (holdPose || !stage.classList.contains('is-live') || stage.classList.contains('has-frames') || renderer.getContext().isContextLost())return;
    const interval=now-lastFrame;
    if(lastFrame&&interval<1600 && !document.hidden){
      if(interval>72)slowFrames=Math.min(5,slowFrames+1);
      else if(interval<35)slowFrames=Math.max(0,slowFrames-1);
    }
    lastFrame=now;
    if (!software && !reduceMotion && (now < until || (state.gear === 'P' && state.chargePortOpen))) {
      raf = requestAnimationFrame(animate);
    }else lastFrame=0;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    elapsed += dt;
    const k = software||now>=until||reduceMotion ? 1 : 1 - Math.exp(-dt * 9.5);

    // camera smoothing
    viewC.yaw = lerp(viewC.yaw, viewT.yaw, k);
    viewC.pitch = lerp(viewC.pitch, viewT.pitch, k);
    viewC.zoom = lerp(viewC.zoom, viewT.zoom, k);
    applyCamera();

    if (root) {
      // hinges
      for (const hinge of hinges) {
        const target = state[hinge.stateKey] ? hinge.angle : 0;
        hinge.object.rotation[hinge.axis] = lerp(hinge.object.rotation[hinge.axis], target, k);
        if(hinge.stateKey==='frunkOpen'){
          studio.bonnet.value=hinge.object.rotation.z;
          frontBin.visible=studio.bonnet.value>.005;
        }
      }

      // paint blend
      currentPaint.lerp(targetPaint, k);
      paintMetalC = lerp(paintMetalC, paintMetalT, k);
      paintRoughC = lerp(paintRoughC, paintRoughT, k);
      for (const m of paintFlapMaterials) {
        m.color.copy(currentPaint);
        m.metalness = paintMetalC;
        m.roughness = paintRoughC;
      }

      // wheels: gentle creep rotation in D, reverse in R
      const wheelDelta = state.gear === 'D' ? -0.62 * dt : 0;
      for (const w of wheels) w.rotation.z += wheelDelta;

      trunkT = lerp(trunkT, state.trunkOpen ? 1 : 0, k);
      if (trunkPivot) {
        studio.lift.value=trunkT;
        trunkPivot.visible = trunkPivot.userData.well.visible = trunkT > .005;
        trunkPivot.position.y = 1.046+.217*trunkT;
        trunkPivot.position.x = -1.914-.041*trunkT;
        trunkPivot.rotation.z = -1.635 * trunkT;
        if(trunkPivot.visible){
          trunkPivot.updateMatrixWorld(true);
          for(const {start,end,strut} of trunkPivot.userData.struts){
            tmpVec.copy(end).applyMatrix4(trunkPivot.children[0].matrixWorld);
            strut.position.lerpVectors(start,tmpVec,.5);
            strut.scale.y=start.distanceTo(tmpVec);
            strut.quaternion.setFromUnitVectors(strut.up,tmpVec.sub(start).normalize());
          }
        }
      }

      // charge port
      chargeT = lerp(chargeT, state.chargePortOpen ? 1 : 0, k);
      if (chargePivot) {
        chargePivot.parent.visible = chargeT > .01;
        chargePivot.rotation.y = -1.95 * chargeT;
        const pulse = 0.82 + 0.18 * Math.sin(elapsed * 4.2);
        if (chargeRing) {
          chargeRing.scale.setScalar(0.01 + 0.99 * chargeT);
          chargeRing.visible = chargeT > 0.01;
          chargeRing.material.emissiveIntensity = 2.6 * pulse;
        }
        if (chargeGlow) chargeGlow.material.opacity = 0.68 * Math.pow(chargeT, 1.5) * pulse;
        if (chargeBase) chargeBase.scale.setScalar(0.7 + 0.3 * chargeT);
        if (chargeLight) chargeLight.intensity = 2.8 * chargeT * pulse;
      }

      // lights
      headlightT = lerp(headlightT, state.lightsAuto ? 1 : 0, k);
      const tailTarget = state.gear === 'R' ? 2.4 : state.lightsAuto ? 0.8 : 0.35;
      tailT = lerp(tailT, tailTarget, k);

      studio.illuminate(currentPaint, headlightT, tailT);
      reflection.visible = state.gear === 'P';
      if(reflection.visible){
        root.updateMatrixWorld(true);
        for(const {mirror,depth,target} of reflectionPairs){
          mirror.matrix.copy(target.matrixWorld);
          depth.matrix.copy(target.matrixWorld);
        }
      }
    }

    renderer.render(scene, state.gear === 'P' ? camera : state.gear === 'R' ? overhead : follow);
    if(!stage.classList.contains('is-rendered'))stage.classList.add('is-rendered');

    // project hotspot anchors using the latest camera pose
    if (hotspotItems.length && root && stage.classList.contains('is-orbit')) {
      const rect = {width:lastWidth,height:lastHeight};
      const left=canvas.offsetLeft,top=canvas.offsetTop;
      for (const { el, anchor } of hotspotItems) {
        tmpVec.copy(anchor).project(camera);
        const x = (tmpVec.x * 0.5 + 0.5) * rect.width;
        const y = (-tmpVec.y * 0.5 + 0.5) * rect.height;
        const visible = tmpVec.z > -1 && tmpVec.z < 1 && x > -60 && x < rect.width + 60 && y > -40 && y < rect.height + 40;
        el.style.setProperty('--x', `${(x+left).toFixed(1)}px`);
        el.style.setProperty('--y', `${(y+top).toFixed(1)}px`);
        el.classList.toggle('is-offscreen', !visible);
      }
    }
  }

  function releasePose(){
    clearTimeout(releaseTimer);
    if(disposed||!holdPose)return;
    holdPose=false;
    stage.classList.remove('held-pose');
    const width=lastWidth,height=lastHeight;
    resize();
    // resize already renders into the new buffer if its dimensions changed.
    if(lastWidth===width&&lastHeight===height&&(dirtyPose||expansion!==poseAt))wake();
  }

  // ---------- boot ----------
  camera.position.set(0, 4, 10);
  camera.lookAt(lookAt);
  applyCamera();
  resize();
  await buildModel();
  if(renderer.compileAsync&&gl.getExtension('KHR_parallel_shader_compile')&&!gl.isContextLost()){
    await renderer.compileAsync(scene,camera);
  }
  initialized=true;
  canvas.addEventListener('webglcontextrestored',wake);
  lastT = performance.now();
  wake();
  onReady?.();

  return {
    setState,
    setExpansion(value,moving=false){
      clearTimeout(releaseTimer);
      const hold=moving && (software||slowFrames>=2||holdPose) && stage.classList.contains('is-rendered') &&
        stage.classList.contains('requires-live');
      if(hold&&!holdPose){
        poseAt=expansion;
        dirtyPose=!!raf;
        stage.style.setProperty('--pose-from',String(poseAt));
        stage.style.setProperty('--pose-width',lastWidth+'px');
        stage.classList.add('held-pose');
        holdPose=true;
        cancelAnimationFrame(raf);raf=0;lastFrame=0;
      }
      const changed=expansion!==value;
      expansion=value;
      if(hold)return;
      if(holdPose){
        // A quick reversal keeps the same buffer, including its original
        // camera position. A settled view needs at most one fresh frame.
        if(software&&!moving&&value!==poseAt&&stage.classList.contains('requires-live')){
          releaseTimer=setTimeout(releasePose,185);
        }else releasePose();
      }else if(changed)wake();
    },
    wake,
    isContextLost:()=>renderer.getContext().isContextLost(),
    setView(view){viewT={...view};wake();},
    getView: () => ({ ...viewT }),
    getInfo: () => ({ ...modelInfo, anchorCount: hotspotItems.length }),
    dispose() {
      disposed = true;
      clearTimeout(releaseTimer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('webglcontextrestored',wake);
      renderer.dispose();
    },
  };
}
