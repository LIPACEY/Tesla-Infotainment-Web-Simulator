// All position processing is local. Only integer z/x/y tile indices are
// requested, and only after the viewer presses the nearby-location button.
import {VectorTile,Pbf} from './vendor/tiles/decoder.js';

export function getPosition(){
  if(!window.isSecureContext||!navigator.geolocation){
    return Promise.reject(new Error('此浏览器无法定位，请通过本机预览或 HTTPS 打开'));
  }
  return new Promise((resolve,reject)=>{
    navigator.geolocation.getCurrentPosition(({coords:c})=>{
      const round=n=>Math.round(n*1000)/1000;
      if(!Number.isFinite(c.latitude)||!Number.isFinite(c.longitude)||Math.abs(c.latitude)>80||Math.abs(c.longitude)>180){
        reject(new Error('当前区域超出地图范围'));return;
      }
      resolve({lon:round(c.longitude),lat:round(c.latitude),coarse:c.accuracy>1500});
    },err=>reject(new Error(err.code===1?'未获定位权限，已保留当前地图':err.code===3?'定位超时，已保留当前地图':'暂时无法定位，已保留当前地图')),
    {enableHighAccuracy:false,timeout:10000,maximumAge:180000});
  });
}
export function project([lon,lat],point){
  return [Math.round((point.lon-lon)*222639*Math.cos(lat*Math.PI/180)),Math.round((lat-point.lat)*221800)];
}

const roadClass={motorway:0,trunk:1,primary:2,secondary:3,tertiary:4,minor:5,
  residential:5,unclassified:6,living_street:7,service:8,track:9,path:10,pedestrian:10};
const categories={hospital:1,pharmacy:1,clinic:1,school:2,university:2,college:2,bank:3,atm:3,
  parking:4,charging_station:5,supermarket:6,shop:6,mall:6,hotel:7,lodging:7,tourism:8,
  park:9,garden:9,railway:10,station:10,bus:10,subway:10,car:13,townhall:14};
function decode(tile,x,y,raw,projectTile,index){
  // OpenMapTiles supplies road labels in their own line layer. Store them
  // separately so a label does not create a second drivable carriageway.
  for(const name of ['water','landcover','landuse','park','building','waterway','transportation','transportation_name','poi','place','water_name']){
    const layer=tile.layers[name];if(!layer)continue;
    for(let i=0;i<layer.length;i++){
      const f=layer.feature(i),p=f.properties,kind=p.class;
      const label=String(p['name:zh-Hans']||p['name:zh']||p.name_zh||p.name||p.ref||'').trim().slice(0,70);
      const via=roadClass[kind];
      const road=name==='transportation'||name==='transportation_name';
      if(road&&(f.type!==2||via===undefined))continue;
      if(f.type===1&&!label)continue;
      const lines=f.loadGeometry();
      for(const line of lines){
        if(line.length<1)continue;
        const coords=line.map(pt=>projectTile(x+pt.x/f.extent,y+pt.y/f.extent));
        if(f.type===1){
          const [a,b]=coords[0];
          if(Math.max(Math.abs(a),Math.abs(b))>raw.radius*2)continue;
          const cat=name==='place'?11:name==='water_name'?12:categories[p.subclass]??categories[kind]??0;
          raw.places.push([a,b,cat,index(label)]);
        }else if(road&&coords.length>1){
          const flags=(+p.oneway?1:0)|(p.ramp?2:0)|(p.brunnel==='tunnel'?8:0)|(p.access==='no'?16:0);
          if(+p.oneway===-1)coords.reverse();
          const record=[via,index(label),flags,...coords.flat()];
          if(name==='transportation_name'){if(label)raw.labels.push(record);}
          else raw.roads.push(record);
        }else if(name==='waterway')raw.water.push([kind==='river'?8:2,...coords.flat()]);
        else if(f.type===3&&coords.length>2){
          const k=name==='water'?2:name==='building'?5:name==='park'||name==='landcover'||
            ['forest','grass','recreation_ground','cemetery','village_green','park'].includes(kind)?1:
            kind==='residential'?3:4;
          raw.land.push([k,...coords.flat()]);
        }
      }
    }
  }
}
export async function nearbyMap({lon,lat},controller){
  const timeout=setTimeout(()=>controller.abort(),20000);
  const request=async url=>{
    const response=await fetch(url,{signal:controller.signal,referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store'});
    if(!response.ok)throw new Error('地图服务暂不可用');
    return response;
  };
  try{
    const metadata=await (await request('https://tiles.openfreemap.org/planet')).json();
    const pattern=metadata.tiles?.[0];
    if(!pattern?.startsWith('https://tiles.openfreemap.org/planet/'))throw new Error('地图来源不可用');
    // Pick a coarser zoom near the poles. One full tile spans at least
    // 1.25 km in local coordinates, keeping each request within a 3×3 grid.
    const scale=40075016.686*Math.cos(lat*Math.PI/180);
    const Z=Math.min(14,Math.floor(Math.log2(scale/1250))),N=2**Z;
    const a=(lon+180)/360*N,b=(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*N/2;
    const meters=scale/N;
    const center=[Math.floor(a),Math.floor(b)];
    const tilePoint=(x,y)=>[Math.round((x-a)*2*meters),Math.round((y-b)*2*meters)];
    const radius=Math.floor(meters);
    const raw={names:[''],roads:[],labels:[],water:[],land:[],places:[],radius,extent:radius};
    const names=new Map([['',0]]);
    const index=n=>{
      if(!names.has(n)){names.set(n,raw.names.length);raw.names.push(n);}
      return names.get(n);
    };
    const entries=[];
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const x=center[0]+i,y=center[1]+j;
      const url=pattern.replace('{z}',Z).replace('{x}',(x+N)%N).replace('{y}',y);
      entries.push({url,x,y,d:Math.max(Math.abs(i),Math.abs(j))});
    }
    entries.sort((u,v)=>u.d-v.d);
    const tiles=await Promise.all(entries.map(async({url,x,y})=>{
      const buffer=await (await request(url)).arrayBuffer();
      return {x,y,buffer};
    }));
    for(const {x,y,buffer} of tiles){
      if(controller.signal.aborted)throw new Error('定位已取消');
      decode(new VectorTile(new Pbf(new Uint8Array(buffer))),x,y,raw,tilePoint,index);
      await new Promise(done=>setTimeout(done,0));
    }
    if(!raw.roads.length&&!raw.places.length)throw new Error('附近地图数据不足');
    raw.places.sort((a,b)=>Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1]));
    return raw;
  }finally{clearTimeout(timeout);}
}
