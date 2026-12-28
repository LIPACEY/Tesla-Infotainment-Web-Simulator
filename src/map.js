/* Offline map. Geometry is from OpenStreetMap (ODbL, see public/assets/map/SOURCES.md).
   Coordinates throughout this module are east/south in half-metres.
   All overlays share the same transform, including search results and the compass. */
import { routeTo } from './routing.js';
import {getPosition,nearbyMap,project} from './nearby.js';

import {HF_SCALE,CITIES,local,HF_LABELS} from './map-data.js';
import {createPainter} from './map-painter.js';
import {mapRenderer} from './map-renderer.js';

const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const byId = id=>document.getElementById(id);
const decoded = new Map();

function getMap(key) {
  if (!decoded.has(key)) decoded.set(key, new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.async=true;
    script.src='./public/assets/map/'+key+'.js';
    script.onerror=()=>{
      script.remove();delete receivers[key];decoded.delete(key);
      reject(new Error('未找到本地地图 '+key));
    };
    receivers[key] = async str=>{
      try {
        let bytes;
        if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(str);
        else{
          const binary=atob(str);
          bytes=new Uint8Array(binary.length);
          for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
        }
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
        const data=await new Response(stream).json();
        resolve(prepare(data, key));
      } catch(err) { decoded.delete(key);reject(err); }
      finally { script.remove(); delete receivers[key]; }
    };
    document.head.appendChild(script);
  }));
  return decoded.get(key);
}
const receivers = {};
window.Model3MapData = (key,str)=>receivers[key]?.(str);

// Public Tesla China location names and addresses, matched to the local OSM
// site / landmark. Points indicate the site, not a garage entrance or a stall.
const superchargers = {
  hf:[
    ['合肥包河特斯拉中心',local(1112,495),'包河区天津路 2 号 · 地面'],
    ['合肥包河福朋喜来登酒店',[-4014,3391],'包河区北京路 23 号 · B1'],
    ['合肥金隅同安汇',[-6877,-7661],'包河区万罗山路 · B1 层 B 区'],
    ['合肥百大心悦城',[-5490,13172],'包河大道与紫云路交口西北角 · B2'],
  ],
  sh:[
    ['上海越洋国际广场',[-600,-195],'静安区南京西路 1601 号 · B3 层 D 区'],
    ['上海雅居乐万豪侯爵酒店',[4308,-3186],'黄浦区西藏中路 555 号 · B1'],
    ['上海中海环宇荟',[5027,2327],'黄浦区黄陂南路 · 地下车库'],
    ['上海苏河湾万象天地',[5294,-4449],'静安区福建北路 100 号 · B3'],
    ['上海恒基名人购物中心',[6414,-3501],'黄浦区南京东路 300 号 · B3 层 A 区'],
    ['上海外滩中心',[7049,-2324],'黄浦区延安东路 222 号 · 地面'],
  ],
};
function prepare(raw,key,origin=[0,0],located=false){
  const {names,roads,places} = raw;
  const address = CITIES[key].city;
  const matches = new Map();
  const add = (name,xy,kind,detail=address)=>{
    if (!name || (key!=='nearby'&&!/[\u3400-\u9fff]/.test(name))) return;
    const dist=Math.hypot(xy[0]-origin[0],xy[1]-origin[1])/2;
    // Search keeps one destination per name. Prefer a named venue or station
    // over its car park, and only break ties by the distance to the car.
    const priority = k => (k===-1 ? 0 : k===4 ? 1 : k===0 ? 2 : 3);
    const prev=matches.get(name);
    if (!prev || priority(kind)>priority(prev.kind) ||
        (priority(kind)===priority(prev.kind) && dist<prev.dist && prev.kind!==5))
      matches.set(name,{name,xy,kind,dist,address:detail,city:key});
  };
  const stations=(superchargers[key]||[]).map(([name,xy,street])=>{
    const title=name+'超级充电站';
    add(title,xy,5,street);
    return matches.get(title);
  });
  if(key==='hf'){
    for(const p of HF_LABELS) add(p.name,p.xy,p.kind,'合肥市包河区');
  }
  for(const [x,y,k,n] of places) add(names[n],[x,y],k);
  for(const a of raw.labels||roads) if(a[1] && a[0]<9) {
    const i=3+2*Math.floor((a.length-3)/4);
    if(Math.max(Math.abs(a[i]),Math.abs(a[i+1]))<=raw.radius*2)
      add(names[a[1]],[a[i],a[i+1]],-1,address+' · 道路');
  }
  const search=[...matches.values()].sort((a,b)=>a.dist-b.dist);
  if(key==='nearby')stations.push(...search.filter(p=>p.kind===5||/充电站|超充站/.test(p.name)).slice(0,20));
  stations.sort((a,b)=>a.dist-b.dist);
  const defaults=located?search.filter(p=>p.kind!==-1).slice(0,8):CITIES[key].favorites.map(n=>matches.get(n)||search.find(p=>p.name.includes(n))).filter(Boolean);
  return {raw,origin,located,search,defaults,stations,key};
}

export function createMap({onPick,onCity,onError}){
  const canvas=byId('mapBg'),corner=byId('cornerMap');
  const renderMap=mapRenderer(canvas,corner,createPainter);
  const stage=byId('mapStage');
  const marker=byId('originArrow'), bubble=byId('chargerTag'), destination=byId('routeDestPin');
  let W=986,H=916,pixelRatio=2,padX=0,padY=0;
  const anchorX=()=>W/2+7,anchorY=()=>H/2+75;
  const cornerX=()=>W-153,cornerY=174;
  let origin=[0,0],pending;
  let data, city='hf', angle=0, scale=HF_SCALE, u=500,v=533;
  let miniKey='',lastRoute,cornerBubble;
  let theme='day',details=true,traffic=false,frame=0,request=0,route=null;
  let baked,projected,previewFrame=0,settleTimer=0;
  let cs=1,sn=0,hitTargets=[],autoFit=false;
  const point=([x,y])=>{
    x-=origin[0];y-=origin[1];
    return [u+scale*(x*cs-y*sn),v+scale*(x*sn+y*cs)];
  };
  const inv=([x,y])=>[origin[0]+((x-u)*cs+(y-v)*sn)/scale,origin[1]+((y-v)*cs-(x-u)*sn)/scale];
  function position(el,x,y){ el.style.left=x+'px';el.style.top=y+'px'; }
  function reset(){
    autoFit=false;
    angle=data?.located?0:CITIES[city].angle;scale=CITIES[city].scale;
    u=anchorX();v=anchorY();
    schedule();
  }
  function schedule(){
    clearTimeout(settleTimer);settleTimer=0;
    cancelAnimationFrame(previewFrame);previewFrame=0;
    if (!frame) {
      stage.setAttribute('aria-busy','true');
      frame=requestAnimationFrame(draw);
    }
  }
  function fitMap(){
    const width=stage.clientWidth,height=stage.clientHeight;
    if(!width||!height||(width===W&&height===H&&padX))return;
    u+=(width-W)/2;v+=(height-H)/2;
    W=width;H=height;
    // Extra geography lets short moves run on the compositor alone.
    // Bound the pixel allocation on very large or tall displays.
    padX=Math.min(320,Math.ceil(W*.33));padY=Math.min(240,Math.ceil(H*.27));
    const w=W+2*padX,h=H+2*padY;
    pixelRatio=Math.min(2,Math.sqrt(14e6/(w*h)),8192/w,8192/h);
    if(autoFit&&route?.bounds)fitRoute(route.bounds);
    if(data){
      if(scale<minScale())scale=minScale();
      schedule();
    }
  }
  function constrain(){
    // Keep the viewport within the downloaded extract.
    const [mx,my]=inv([W/2,H/2]);
    const limit=(w,h)=>Math.max(0,data.raw.extent*2-(Math.abs(cs)*w+Math.abs(sn)*h)*.5/scale);
    const lx=limit(W,H),ly=limit(H,W);
    const [cx,cy]=point([clamp(mx,-lx,lx),clamp(my,-ly,ly)]);
    u+=W/2-cx;v+=H/2-cy;
  }
  // Bound the queue to one paint and the latest viewport. A newer city,
  // size, style or route invalidates any in-flight result. During a drag an
  // intermediate image remains usable with the current pan/zoom transform.
  let painting=false,repaint=false;
  function draw(){
    cancelAnimationFrame(frame);frame=0;
    if(!data)return;
    cs=Math.cos(angle);sn=Math.sin(angle);
    constrain();
    // Keep the last complete view intact when a new route changes the
    // framing. Its road lines and labels must move together with its pins.
    if(baked?.data===data&&baked.angle===angle&&baked.route===route){projectImage(false);overlays();}
    if(painting){repaint=true;return;}
    painting=true;
    const width=Math.ceil((W+2*padX)*pixelRatio),height=Math.ceil((H+2*padY)*pixelRatio);
    const key=[city,theme,traffic,W].join('|');
    const view={W,H,padX,padY,width,height,pixelRatio,scale,angle,u,v,origin,
      route,city,theme,details,traffic,located:data.located,mini:miniKey!==key||lastRoute!==route};
    const source=data;
    renderMap(view,data.raw).then(result=>{
      if(data!==source||W!==view.W||H!==view.H||theme!==view.theme||traffic!==view.traffic||
         details!==view.details||angle!==view.angle||route!==view.route){
        result.discard();repaint=true;return;
      }
      result.present();
      if(!baked||baked.W!==W||baked.H!==H){
        Object.assign(canvas.style,{left:-padX+'px',top:-padY+'px',
          width:(W+2*padX)+'px',height:(H+2*padY)+'px',transformOrigin:padX+'px '+padY+'px'});
      }
      hitTargets=result.targets;
      if(view.mini){
        const [x,y]=local(1112,495),a=data.located?0:CITIES[city].angle;
        const dx=x-origin[0],dy=y-origin[1];
        cornerBubble=[cornerX()+.265*(dx*Math.cos(a)-dy*Math.sin(a)),cornerY+.265*(dx*Math.sin(a)+dy*Math.cos(a))];
        miniKey=key;lastRoute=route;
      }
      baked={u:view.u,v:view.v,scale:view.scale,angle,data,route,W,H,padX,padY};
      projectImage();
      overlays(true);
    }).catch(err=>{
      console.warn('Map render',err);
      onError('地图绘制失败，请检查浏览器版本');
    }).finally(()=>{
      painting=false;
      if(repaint){repaint=false;if(!frame)frame=requestAnimationFrame(draw);}
      if(!frame&&!settleTimer)stage.removeAttribute('aria-busy');
    });
  }
  function projectImage(moving=true){
    // Clamp only the temporary image, never the requested viewport. A fast
    // pinch can otherwise expose the canvas edge before the next bitmap.
    const {W:w,H:h,padX:px,padY:py}=baked;
    const k=Math.max(scale/baked.scale,W/(w+2*px),H/(h+2*py));
    const dx=clamp(u-k*baked.u,W-(w+px)*k,px*k);
    const dy=clamp(v-k*baked.v,H-(h+py)*k,py*k);
    const last=projected;
    projected={dx,dy,k,u:dx+k*baked.u,v:dy+k*baked.v,scale:k*baked.scale};
    canvas.style.translate=dx||dy?dx+'px '+dy+'px':'';
    canvas.style.scale=k===1?'':String(k);
    // Leave four frames of travel for a fast swipe. Near a reversal, use
    // the available buffer instead of redrawing the same streets twice.
    const reserve=(pad,travel)=>pad-clamp(Math.abs(travel)*4,pad/8,pad/2);
    const sx=reserve(px,projected.u-(last?.u??u)),sy=reserve(py,projected.v-(last?.v??v));
    if(moving&&!frame&&!painting&&(dx>sx*k||dy>sy*k||dx+(w+sx)*k<W||
        dy+(h+sy)*k<H||Math.abs(k-1)>.32)){
      stage.setAttribute('aria-busy','true');
      frame=requestAnimationFrame(draw);
    }
  }
  function preview(){
    if(!data||frame||previewFrame)return;
    previewFrame=requestAnimationFrame(()=>{
      previewFrame=0;
      if(baked?.data!==data||baked.angle!==angle||baked.route!==route)return schedule();
      constrain();
      projectImage();
      overlays();
    });
  }
  function overlays(commit=false){
    const {u,v,scale}=projected;
    const screenPoint=([x,y])=>{
      x-=origin[0];y-=origin[1];
      return [u+scale*(x*cs-y*sn),v+scale*(x*sn+y*cs)];
    };
    position(marker,u,v);
    stage.style.setProperty('--map-x',(cornerX()-u)+'px');
    stage.style.setProperty('--map-y',(cornerY-v)+'px');
    marker.style.setProperty('--direction',(angle-(data.located?0:CITIES[city].angle))+'rad');
    bubble.hidden=city!=='hf'||!!route||scale<.092;
    if(!bubble.hidden){
      const [bx,by]=screenPoint(local(1112,495));
      position(bubble,bx,by);
      bubble.style.setProperty('--map-x',(cornerBubble[0]-bx)+'px');
      bubble.style.setProperty('--map-y',(cornerBubble[1]-by)+'px');
    }
    destination.hidden=!route;
    if(route){
      const [dx,dy]=screenPoint(route.dest.xy);
      position(destination,dx,dy);
      const width=Math.min(route.dest.name.length*14+34,234);
      const left=dx>380?395:10,right=dy<520?W-93:W-10;
      destination.style.setProperty('--label-offset',(clamp(dx,left+width/2,right-width/2)-dx)+'px');
      const caption=byId('routeDestName');
      if(caption.textContent!==route.dest.name)caption.textContent=route.dest.name;
    }
    const dist=[10,20,50,100,200,500,1000,2000,5000].find(n=>n*scale*2>=24)||5000;
    byId('ruler').style.width=(dist*scale*2)+'px';
    const scaleText=byId('scaleText'),units=dist<1000?dist+' m':(dist/1000)+' km';
    if(scaleText.textContent!==units)scaleText.textContent=units;
    if(!commit)return;
    byId('cityName').textContent=data.located?'当前位置附近':CITIES[city].label;
    byId('onlineCredits').hidden=city!=='nearby';
    stage.dataset.located=String(data.located);
    stage.dataset.city=city;
    byId('mapArea').dataset.theme=theme;
    byId('compassBtn').classList.toggle('is-north',angle===0);
    byId('directionText').textContent=angle===0?'西 北 东':city==='hf'?'北 东 南':'北 东北 东';
    byId('compassBtn').title=angle===0?'切换车头朝上':'切换正北朝上';
    byId('compassBtn').setAttribute('aria-label',byId('compassBtn').title);
    stage.dataset.ready='true';
  }

  function activate(next){
    data=next;city=next.key;route=null;origin=next.origin;
    miniKey='';
    onCity?.(city);
    reset();
  }
  function cancelLocation(){
    ++request;
    pending?.abort();
    pending=null;
  }
  async function useLocation(onProgress){
    cancelLocation();
    const token=request;
    const controller=pending=new AbortController();
    try{
      let location;
      try{location=await getPosition();}
      catch(e){if(token===request)onError(e.message);return false;}
      if(token!==request)return false;
      let next;
      for(const key of ['hf','sh']){
        const base=key==='hf'?[117.34254,31.80278]:[121.446,31.2241];
        const xy=project(base,location);
        if(Math.max(Math.abs(xy[0]),Math.abs(xy[1]))>2*(key==='hf'?8400:14300))continue;
        const area=await getMap(key);
        if(token!==request)return false;
        next=prepare(area.raw,key,xy,true);break;
      }
      if(!next){
        onProgress();
        const raw=await nearbyMap(location,controller);
        if(token!==request)return false;
        next=prepare(raw,'nearby',[0,0],true);
      }
      if(token!==request)return false;
      activate(next);
      return location.coarse?'设备只提供了粗略位置，地图已移至附近':'已定位至附近，位置仅作演示';
    }catch{
      if(token===request)onError('未能读取附近路网，已保留当前地图');
      return false;
    }finally{
      controller.abort();
      if(pending===controller)pending=null;
    }
  }
  async function changeCity(key){
    if (!['hf','sh'].includes(key))return;
    cancelLocation();
    const token=++request;
    try{
      const next=await getMap(key);
      if(token!==request)return;
      activate(next);
      await document.fonts.ready;
      schedule();
    }catch(err){
      console.warn('Map load',err);onError('离线地图读取失败，请检查地图文件或浏览器版本');
    }
  }

  const minScale=()=>Math.hypot(W,H)/(4*data.raw.extent);
  function zoom(factor,focal=[W/2,H/2],continuous=false){
    if(!data)return;
    autoFit=false;
    const k=clamp(scale*factor,minScale(),1.2)/scale;
    scale*=k;u=focal[0]+(u-focal[0])*k;v=focal[1]+(v-focal[1])*k;
    if(continuous){
      preview();
      clearTimeout(settleTimer);
      if(!stage.hasAttribute('aria-busy'))stage.setAttribute('aria-busy','true');
      settleTimer=setTimeout(schedule,110);
    }else schedule();
  }
  function compass(){
    autoFit=false;
    const [x,y]=inv([W/2,H/2]);
    angle=angle!==0?0:CITIES[city].angle||-Math.PI/4;
    cs=Math.cos(angle);sn=Math.sin(angle);
    const [px,py]=point([x,y]);u+=W/2-px;v+=H/2-py;
    schedule();
  }
  function locate(e){
    const b=stage.getBoundingClientRect();
    return [(e.clientX-b.x)*W/b.width,(e.clientY-b.y)*H/b.height];
  }
  const touch = new Map();
  let moved=false;
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    if(touch.size===0) moved=false;
    touch.set(e.pointerId,locate(e));
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',e=>{
    if(!touch.has(e.pointerId))return;
    const before=touch.get(e.pointerId),after=locate(e);
    const [dx,dy]=[after[0]-before[0],after[1]-before[1]];
    if(!moved && Math.hypot(dx,dy)<3)return;
    autoFit=false;moved=true;touch.set(e.pointerId,after);
    if(touch.size===1){u+=dx;v+=dy;preview();}
    else if(touch.size===2){
      const [x,y]=[...touch].find(([id])=>id!==e.pointerId)[1];
      const d=pos=>Math.max(1,Math.hypot(x-pos[0],y-pos[1]));
      zoom(d(after)/d(before),[x,y],true);
    }
  });
  const lift=e=>{
    if(!touch.has(e.pointerId))return;
    touch.delete(e.pointerId);
    if(!touch.size)canvas.classList.remove('dragging');
    if(moved&&!touch.size)schedule();
    if(!moved && e.type==='pointerup'){
      let [x,y]=locate(e);
      if(!projected||baked?.data!==data)return;
      x=(x-projected.dx)/projected.k;
      y=(y-projected.dy)/projected.k;
      const pick=hitTargets.find(p=>Math.abs(x-p.x)<p.w && Math.abs(y-p.y)<p.h);
      if(pick)onPick(pick.value);
    }
  };
  canvas.addEventListener('pointerup',lift);
  canvas.addEventListener('pointercancel',lift);
  canvas.addEventListener('lostpointercapture',lift);
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    zoom(Math.exp(clamp(-e.deltaY*.002,-.5,.5)),locate(e),true);
  },{passive:false});
  canvas.addEventListener('dblclick',e=>zoom(1.65,locate(e)));
  canvas.addEventListener('keydown',e=>{
    if(['+','=','-'].includes(e.key)){e.preventDefault();zoom(e.key==='-'?.67:1.5);return;}
    if(e.key.startsWith('Arrow')){
      autoFit=false;
      u+=e.key==='ArrowLeft'?80:e.key==='ArrowRight'?-80:0;
      v+=e.key==='ArrowUp'?80:e.key==='ArrowDown'?-80:0;
      e.preventDefault();schedule();
    }
  });
  function search(q=''){
    if(!data)return [];
    const norm=q.trim().toLowerCase();
    if(!norm)return data.defaults;
    const short=norm.replace(city==='hf'?/^(?:安徽省)?合肥市?/:/^上海市?/,'');
    const simple=short.length>=2?short:norm;
    const compact=s=>s.toLowerCase().replace(/\s/g,'');
    const q1=compact(norm),q2=compact(simple);
    const matches=[];
    for(const p of data.search){
      const name=compact(p.name);
      const rank=name===q1?0:name===q2?1:name.startsWith(q1)?2:name.includes(q1)?3:
        name.startsWith(q2)?4:name.includes(q2)?5:data.stations.includes(p)&&/^(?:特斯拉|超充|充电桩|充电)$/.test(q2)?6:
        p.kind===5&&compact(p.address).includes(q2)?7:-1;
      if(rank>=0)matches.push({p,rank});
    }
    matches.sort((a,b)=>a.rank-b.rank || a.p.dist-b.p.dist);
    return matches.slice(0,15).map(m=>m.p);
  }
  function plan(dest){
    if(!data || dest.city!==city)return;
    const output=routeTo(data.raw,dest,origin);
    route={dest,points:output?.points||[]};
    angle=0;cs=1;sn=0;
    const pts=[origin,dest.xy,...route.points];
    let [minX,minY]=origin,[maxX,maxY]=origin;
    for (const [x,y] of pts) {minX=Math.min(x,minX);minY=Math.min(y,minY);maxX=Math.max(x,maxX);maxY=Math.max(y,maxY);}
    autoFit=true;
    fitRoute(route.bounds=[minX,minY,maxX,maxY]);
    schedule();return output;
  }
  function fitRoute([minX,minY,maxX,maxY]){
    // Preserve room for directions on the left and map buttons on the right.
    if(angle!==0)return;
    scale=clamp(Math.min((W-578)/(maxX-minX),(H-286)/(maxY-minY)),minScale(),.55);
    u=W/2+150-((minX+maxX)/2-origin[0])*scale;
    v=H/2+32-((minY+maxY)/2-origin[1])*scale;
  }
  fitMap();
  new ResizeObserver(fitMap).observe(stage);
  changeCity('hf');
  return {
    search,changeCity,compass,plan,reset,useLocation,cancelLocation,
    get located(){return !!data?.located;},
    get city(){return city;},
    get region(){return data?.located?'当前位置附近':CITIES[city].label;},
    get theme(){return theme;},
    get details(){return details;},
    get traffic(){return traffic;},
    setTheme(value){theme=value==='night'?'night':'day';schedule();},
    setDetails(value){details=!!value;schedule();},
    toggleTraffic(){traffic=!traffic;schedule();return traffic;},
    clear(){route=null;reset();},
    chargers(){return data?.stations||[];}
  };
}
