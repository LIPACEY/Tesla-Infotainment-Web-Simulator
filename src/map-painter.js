/* The same vector painter runs in a worker or on the page. No DOM or
   network access is needed. The geometry cache belongs to one extract. */
import {HF_ROTATION,HF_SCALE,CITIES,local,HF_LABELS} from './map-data.js';
const mod = (n,x)=>(n%x+x)%x;
const HF_ROADS = [
  [993,312,'合肥绕城高速',-89.5,22],[989,486,'合肥绕城高速',-89.5,22],
  [911,301,'南淝河路',-25.5,19],[1208,202,'南淝河路辅路',-19,19],
  [1348,136,'南淝河路',-24,20],[1469,361,'繁华大道',-86.3,20],
  [1214,325,'月潭路',-86,19],[1063,611,'哈尔滨路',-89,20],
  [654,579,'太平湖路',82.7,20],[675,750,'太平湖路',82,20],[685,864,'太平湖路',82,20],
].map(([x,y,name,angle,size])=>({xy:local(x,y),name,angle:angle*Math.PI/180-HF_ROTATION,size}));
const HF_RAMPS = [[810,371,'入口'],[1057,225,'入口'],[983,588,'出口']].map(([x,y,title])=>({xy:local(x,y),title}));

// Extra cartographic detail inferred from the parking-screen photo, for display
// only. Convert once into the same projected coordinates as the OSM extract.
const detailMatrix = new DOMMatrix().scale(1/HF_SCALE).rotate(-HF_ROTATION*180/Math.PI).translate(-1114,-533);
function detailPath(d){
  const path=new Path2D();
  path.addPath(new Path2D(d),detailMatrix);
  return path;
}
const baohe = {
  bank:detailPath(`
    M1004 255L1025 249L1026 364L1006 379Z
    M1005 445L1017 431L1017 409L1028 403L1026 382L1072 372L1077 378L1070 477L1063 475L1066 392L1058 384L1042 388L1047 410L1036 427L1037 458L1027 494L1065 494L1063 570L1052 580L1055 629L1042 630L1034 581L1018 578L1016 615L1001 616Z
    M1078 815L1215 822L1212 922L1072 923L1088 868L1092 841Z
    M1470 512L1648 521L1640 640L1565 639L1568 601L1558 601L1554 647L1515 644L1515 604L1504 601L1502 565L1467 567Z
    M1423 735L1434 730L1431 786L1416 783Z M1497 640L1509 639L1503 725L1494 731Z
    M1215 827L1272 827L1266 943L1210 943Z M1044 826L1072 823L1078 883L1033 888Z
    M1140 380L1149 382L1146 451L1139 476L1131 475L1138 447Z`),
  ponds:detailPath(`
    M757 222Q771 209 806 214L802 250L779 260Z M838 260l11 -3 1 6 -11 3Z
    M1027 700Q1032 658 1042 663Q1056 680 1038 683L1030 699Z M1030 735Q1049 729 1048 746Q1045 756 1035 752Z
    M1093 924Q1168 892 1203 906L1211 924Z M608 389L615 421L619 418Z`),
  creeks:detailPath(`M943 377L941 434L946 457L928 461L934 519L949 555L930 573L927 614L944 654L899 674L820 699L756 614L739 534L649 482 M648 481L696 507L736 532`),
  access:detailPath(`
    M609 168L636 117L659 98L692 91L706 143L723 182L744 201L756 264L765 338
    M745 200L740 102L730 53L723 3 M756 262L790 320
    M1094 304L1220 261L1318 250 M1220 261L1206 488 M1298 210L1389 219L1471 221
    M1319 253L1319 361L1468 369 M1309 366L1316 270 M1385 363L1386 490 M1413 308L1467 312 M1424 275L1465 278
    M1067 564L1305 570 M1186 487L1184 564 M1307 536L1465 544 M1387 543L1358 825
    M1368 686L1452 692 M1290 765L1363 764 M1286 823L1277 982 M1281 876L1444 882
    M1461 557L1570 560L1575 514 M1461 567L1503 569L1498 636L1512 642L1505 780 M1460 635L1645 648
    M1063 810L1097 828L1205 829 M1164 676L1173 735 M1425 828L1440 520
    M1063 683L1163 660L1299 633 M1163 660L1165 677 M1299 633L1318 631L1320 580
    M1359 813L1422 815L1429 750L1439 754 M1447 835L1576 840L1590 834
    M1454 823L1552 827L1610 821 M1476 586L1486 586L1481 625L1466 625
    M1511 521L1515 537L1564 539 M1280 849L1240 852L1242 828
    M1493 516L1500 461L1511 232L1527 140 M1301 631L1298 682L1360 685`),
  plaza:detailPath(`M883 419C886 455 865 525 865 588Q866 650 880 718L886 718Q918 624 912 561C913 512 898 496 889 424Z`),
  divider:detailPath(`M986 -45Q996 220 990 467T995 954 M625 430L740 379L850 330L964 279L1104 228L1210 184L1324 130L1490 68 M1486 62L1461 506L1445 918 M885 419Q894 521 884 613L880 687`),
};
function landDetail(ctx,p,scale){
  if(scale<.08)return;
  ctx.fillStyle=p.zones[1];ctx.fill(baohe.bank);
  ctx.fillStyle=ctx.strokeStyle=p.zones[2];ctx.fill(baohe.ponds);
  ctx.lineWidth=3.9/HF_SCALE;ctx.stroke(baohe.creeks);
  if(scale<.137)return;
  ctx.lineWidth=5.9/HF_SCALE;ctx.strokeStyle=p.edge[7];ctx.stroke(baohe.access);
  ctx.lineWidth=4.6/HF_SCALE;ctx.strokeStyle=p.roads[6];ctx.stroke(baohe.access);
  ctx.fillStyle=p.ramp;ctx.fill(baohe.plaza);
  ctx.strokeStyle=p.edge[2];ctx.lineWidth=1.1/HF_SCALE;ctx.stroke(baohe.plaza);
}
function carriageways(ctx,streets,scale,city,p){
  if (scale<.126) return;
  if(city==='hf'){
    ctx.strokeStyle=p.line;ctx.lineWidth=1/scale;ctx.stroke(baohe.divider);
  }
  ctx.strokeStyle=p.arrow;ctx.lineWidth=.98;
  // Only mark one-way carriageways. Draw very small arrows along the real paths.
  for (const {values:a} of streets) {
    if (a[0]>4 || !(a[2]&1) || (a[2]&10))continue;
    const drawLane=a[0]===0&&!(a[2]&2);
    ctx.globalAlpha=drawLane?.82:.46;
    const interval=124/scale;
    let d=interval*.43;
    for(let i=3;i<a.length-2;i+=2){
      const dx=a[i+2]-a[i],dy=a[i+3]-a[i+1],len=Math.hypot(dx,dy);
      while (d<len){
        ctx.save();
        ctx.translate(a[i]+dx*d/len,a[i+1]+dy*d/len);
        ctx.rotate(Math.atan2(dy,dx));ctx.scale(1/scale,1/scale);
        ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(3,0);
        ctx.moveTo(.3,-1.5);ctx.lineTo(3,0);ctx.lineTo(.3,1.5);
        ctx.stroke();ctx.restore();d+=interval;
      }
      d-=len;
    }
  }
  ctx.globalAlpha=1;
}

// Don't allocate native paths for thousands of off-screen roads. Each path
// is constructed once, when its feature reaches the map or minimap.
class Feature{
  constructor(values,offset,area){
    this.values=values;this.offset=offset;this.area=area;this.cached=null;
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
    for(let i=offset;i<values.length;i+=2){
      const x=values[i],y=values[i+1];
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    this.left=left;this.right=right;this.top=top;this.bottom=bottom;
  }
  get path(){
    if(this.cached)return this.cached;
    const path=this.cached=new Path2D(),a=this.values;
    path.moveTo(a[this.offset],a[this.offset+1]);
    for(let i=this.offset+2;i<a.length;i+=2)path.lineTo(a[i],a[i+1]);
    if(this.area)path.closePath();
    return path;
  }
}
const yieldUI=()=>globalThis.scheduler?.yield?.()??new Promise(done=>setTimeout(done,0));
async function features(rows,offset,area=false){
  const out=[];
  let start=performance.now();
  for(let i=0;i<rows.length;i++){
    out.push(new Feature(rows[i],offset,area));
    if(i%512===511&&performance.now()-start>7){await yieldUI();start=performance.now();}
  }
  return out;
}


async function geometry(raw){
  const {roads,land,water}=raw;
  const altitude=o=>o.values[0]+((o.values[2]&2)?1.6:0)+((o.values[2]&8)?7:0);
  const streets=await features(roads,3);
  streets.sort((a,b)=>altitude(b)-altitude(a));
  const order=[0,3,4,1,1,2];
  const zones=await features(land,1,true);
  zones.sort((a,b)=>order[a.values[0]]-order[b.values[0]]);
  const streams=await features(water,1);
  const streetLabels=raw.labels?await features(raw.labels,3):null;
  return {raw,streets,streetLabels,streams,zones};
}

const STYLES = {
  day:{base:'#f7f7f6',zones:['','#e8f3df','#e0eff6','#f5f5f4','#f6f6f5','#eeefee'],
    roads:['#bdc7ca','#e9eeef','#ebeff0','#f0f2f2','#edf0f1','#f1f2f4','#f2f3f5','#f4f5f5','#f3f4f5','#f1f3f4'],
    edge:['#9faeaf','#c8d0d4','#d8dee0','#dfe3e4','#dfe4e6','#e4e8eb','#e1e6e9','#e5e9eb','#e5e8eb','#e9eaeb'],
    ramp:'#dfe6e8', rampEdge:'#c5cfd2', freeway:'#515c5d',road:'#a1a8aa',minor:'#b3b9b9',halo:'#fafbfa',
    label:'#b5babb',hamlet:'#b9c0b1',line:'#b4bec0',arrow:'#a7b0b3'},
  night:{base:'#24272b',zones:['','#24372f','#1b303f','#282b2e','#26292e','#2d3036'],
    roads:['#646e7d','#555f6d','#485261','#424955','#3e4551','#3b424c','#3b424c','#3c4046','#383c42','#34383e'],
    edge:['#768293','#677181','#586273','#525a63','#4b525e','#454c55','#464d54','#434950','#42474f','#373c42'],
    ramp:'#545d69',rampEdge:'#66717c',freeway:'#e1e6ec',road:'#bac6d3',minor:'#9ca7b5',halo:'#24272b',
    label:'#a0a9b4',hamlet:'#8c9e90',line:'#576272',arrow:'#c8d1dc'}
};
const POIS = {1:['#e88480','✚'],2:['#93a7b6','学'],3:['#9aafb7','¥'],4:['#9cadd0','P'],5:['#80b6b3','ϟ'],6:['#d2a28f','购'],7:['#aa9ec1','宿'],8:['#95b8a1','景'],9:['#9dc199','园'],10:['#869fb8','站'],13:['#84c0c9','car'],14:['#a2b5bc','hall']};


export function createPainter(surface,corner){
  const mainCtx=surface.getContext('2d',{alpha:false});
  const cornerCtx=corner.getContext('2d',{alpha:false});
  let ctx=mainCtx;
  let W,H,padX,padY,scale,angle,u,v,origin,data,route,city,theme,details,traffic;
  const anchorX=()=>W/2+7,anchorY=()=>H/2+75;
  const cornerX=()=>W-153,cornerY=174;
  const miniWidth=628,miniHeight=600;
  corner.width=miniWidth*1.5;corner.height=miniHeight*1.5;
  let cs=1,sn=0,boxes=[],hitTargets=[],palette=STYLES.day;
  const point=([x,y])=>{
    x-=origin[0];y-=origin[1];
    return [u+scale*(x*cs-y*sn),v+scale*(x*sn+y*cs)];
  };
  const inv=([x,y])=>[origin[0]+((x-u)*cs+(y-v)*sn)/scale,origin[1]+((y-v)*cs-(x-u)*sn)/scale];
  const screen=(x,y,pad=10)=>x>-padX-pad&&x<W+padX+pad&&y>-padY-pad&&y<H+padY+pad;
  function reserve(x,y,w,h,force=false){
    const a=x-w/2,b=y-h/2,c=a+w,d=b+h;
    if(!force && boxes.some(([l,t,r,s])=>l<c && r>a && t<d && s>b))return false;
    boxes.push([a,b,c,d]);
    return true;
  }
  function geo(x=-padX,y=-padY,width=W+2*padX,height=H+2*padY){
    const p=palette;
    ctx.fillStyle=p.base;
    ctx.fillRect(x,y,width,height);
    const mid=inv([x+width/2,y+height/2]),w=(Math.abs(cs)*width+Math.abs(sn)*height)*.5/scale+80;
    const h=(Math.abs(sn)*width+Math.abs(cs)*height)*.5/scale+80;
    const visible=o=>o.right>mid[0]-w&&o.left<mid[0]+w&&o.bottom>mid[1]-h&&o.top<mid[1]+h;
    ctx.save();
    ctx.translate(u,v);ctx.rotate(angle);ctx.scale(scale,scale);ctx.translate(-origin[0],-origin[1]);
    for(const o of data.zones){
      if(!visible(o))continue;
      const type=o.values[0];
      if(type===5 && scale<.145)continue;
      ctx.fillStyle=p.zones[type];ctx.fill(o.path);
    }
    ctx.lineJoin=ctx.lineCap='round';
    for(const o of data.streams){
      if(!visible(o)) continue;
      ctx.lineWidth=Math.max(1/scale,o.values[0]*2);
      ctx.strokeStyle=p.zones[2];ctx.stroke(o.path);
    }
    if(city==='hf')landDetail(ctx,p,scale);
    const limit=scale>.31?13:scale>.17?9:scale>.10?8:scale>.064?7:scale>.032?5:4;
    const streets=data.streets.filter(o=>visible(o)&&o.values[0]<=limit);
    const mult=Math.pow(scale/HF_SCALE,.65);
    const weights=[14,10,9,6.6,5.4,4.6,4,3.2,2.8,2.5];
    // Render casings first, then fill all connected carriageways within a level.
    for(let level=0;level<4;level++){
      const roads=streets.filter(({values:[k,n,f]})=>{
        if (f&8) return level===0;
        if (f&2) return level===2;
        return (k<1 ? 3 : k<3 ? 2 : 1)===level;
      });
      for (const edge of [true,false]){
        for(const {path,values:[kind,n,f]} of roads){
          const k=Math.min(9,kind),ramp=Boolean(f&2),tunnel=Boolean(f&8);
          const weight=ramp?7.5:weights[k];
          const width=Math.max(weight*mult,kind<2?3:1);
          const thickness=(edge ? (ramp || k<=2 ? 1.9 : 1.45) : 0);
          ctx.globalAlpha=tunnel?.55:1;
          ctx.strokeStyle=ramp?(edge?p.rampEdge:p.ramp):edge?p.edge[k]:p.roads[k];
          ctx.lineWidth=(width+thickness)/scale;
          ctx.stroke(path);
        }
      }
    }
    ctx.globalAlpha=1;
    carriageways(ctx,streets,scale,city,p);
    if(traffic){
      ctx.lineWidth=2.6/scale;
      for(const {values:[k,n,f],path} of streets)if(k<=3 && !(f&2)){
        ctx.strokeStyle=k===0?'#60c89a':k===1?'#f2bc5f':'#84d4a9';ctx.stroke(path);
      }
    }
    if(route?.points.length){
      const line=new Path2D();
      route.points.forEach(([x,y],i)=>i?line.lineTo(x,y):line.moveTo(x,y));
      for(const [w,color] of [[15,'#fff'],[11,'#165de0'],[7,'#457fff']]){
        ctx.lineWidth=w/scale;ctx.strokeStyle=color;ctx.stroke(line);
      }
    }
    if(route?.points.length){
      const first=route.points[0],last=route.points.at(-1);
      ctx.strokeStyle='#467fd8';ctx.lineWidth=3.5/scale;ctx.setLineDash([2/scale,6/scale]);
      for(const [a,b] of [[origin,first],[last,route.dest.xy]]){
        ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
      }
    }
    ctx.restore();
    return data.streetLabels?.filter(visible)||streets;
  }

  const mapFont = '"Noto Sans SC", "PingFang SC", "MiSans", "Microsoft YaHei", sans-serif';
  function lettering(text,x,y,size,fill,outline=3,weight=360){
    ctx.textBaseline='middle'; ctx.textAlign='center';
    ctx.font=weight+' '+size+'px '+mapFont;
    if(outline) {
      ctx.lineWidth=theme==='day'?outline*.76:outline;ctx.strokeStyle=palette.halo;
      ctx.strokeText(text,x,y);
    }
    ctx.fillStyle=fill;ctx.fillText(text,x,y);
  }
  function icon(kind,x,y){
    const [fill,symbol]=POIS[kind];
    ctx.save();ctx.translate(x,y);
    ctx.beginPath();ctx.arc(0,0,11.9,0,Math.PI*2);ctx.moveTo(-4,10);ctx.lineTo(0,16);ctx.lineTo(4,10);
    ctx.fillStyle=fill;ctx.fill();
    ctx.fillStyle=ctx.strokeStyle='#fff';ctx.lineWidth=1.3;
    if(symbol==='car'){
      ctx.beginPath();ctx.roundRect(-6,-1.5,12,5.5,1.7);ctx.fill();
      ctx.beginPath();ctx.moveTo(-5,-1);ctx.lineTo(-3.5,-5);ctx.lineTo(3.5,-5);ctx.lineTo(5,-1);ctx.stroke();
      for(const d of [-1,1]){
        ctx.fillRect(d*4.5-1,3,2,2.4);
        ctx.fillStyle=fill;ctx.beginPath();ctx.arc(d*3.6,1,.94,0,2*Math.PI);ctx.fill();ctx.fillStyle='#fff';
      }
    } else if(symbol==='hall'){
      ctx.beginPath();ctx.moveTo(-6,5);ctx.lineTo(6,5);ctx.moveTo(-4,4);ctx.lineTo(-4,-4);ctx.lineTo(1,-6);
      ctx.lineTo(1,4);ctx.moveTo(2,-3);ctx.lineTo(4,-2);ctx.lineTo(4,4);ctx.stroke();
      ctx.fillRect(-2.2,-2,1,1);ctx.fillRect(-2.2,.5,1,1);
    } else lettering(symbol,0,.8,symbol.length===1 && /[\u4e00-\u9fff]/.test(symbol)?12:15,'#fff',0,600);
    ctx.restore();
  }
  function roadLabel(text,x,y,rotation,size,forced=false){
    rotation=mod(rotation+Math.PI/2,Math.PI)-Math.PI/2;
    const width=text.length*size;
    const w=Math.abs(Math.cos(rotation))*width+Math.abs(Math.sin(rotation))*size;
    const h=Math.abs(Math.sin(rotation))*width+Math.abs(Math.cos(rotation))*size;
    if(!screen(x,y,width/2)||!reserve(x,y,w+10,h+6,forced))return false;
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
    lettering(text,0,0,size,size>21?palette.freeway:palette.road,size>21?4:3);
    ctx.restore();
    return true;
  }
  function poi({name,caption=name,kind,xy},force=false){
    const [x,y]=point(xy);
    if(!screen(x,y,96))return;
    const lines=caption.split('|'), symbol=POIS[kind],compact=kind===12;
    const size=compact?13:force?17.9:kind===11?20:16;
    const width=Math.max(...lines.map(s=>s.length))*size;
    const shift=symbol&&kind!==4?19+width/2:0;
    const boxWidth=kind===4?30:width+(symbol?35:6);
    const mid=x+(symbol&&kind!==4?width/2+3:0);
    const boxHeight=lines.length*(size+1)+6;
    if(!reserve(mid,y,boxWidth,boxHeight,force))return;
    if(symbol) icon(kind,x,y);
    if(kind!==4)lines.forEach((line,i)=>{
      lettering(line,x+shift,y+(i-(lines.length-1)/2)*(size+1),size,
        compact?palette.hamlet:symbol?(theme==='day'?'#91a09e':'#9ab2be'):palette.label,3);
    });
    hitTargets.push({x:mid,y,w:boxWidth/2+2,h:lines.length*size*.58+4,
      value:{name,xy,kind,city,address:CITIES[city].city}});
  }
  function localLabels(){
    for(const tag of HF_ROADS){
      const [x,y]=point(tag.xy);
      if(tag.size>21 && scale<.21 && tag===HF_ROADS[0]) continue;
      roadLabel(tag.name,x,y,tag.angle+angle,tag.size,scale>=.245&&angle===HF_ROTATION&&Math.abs(u-anchorX())<1&&Math.abs(v-anchorY())<1);
    }
    for(const {xy,title} of HF_RAMPS){
      const [x,y]=point(xy);
      if(!screen(x,y,32))continue;
      const entry=title==='入口';
      ctx.strokeStyle='#666e77';ctx.lineWidth=1.8;
      ctx.beginPath();ctx.moveTo(x,y+7);ctx.lineTo(x,y+17);ctx.moveTo(x-3,y+17);ctx.lineTo(x+3,y+17);ctx.stroke();
      ctx.fillStyle=entry?'#e47756':'#96a8ca';ctx.beginPath();ctx.roundRect(x-16,y-8,32,16,8);ctx.fill();
      lettering(title,x,y+.6,12,'#fff',0,500);reserve(x,y,40,30,true);
    }
  }
  function labels(streets){
    boxes=[];hitTargets=[];
    // Keep labels below the time, weather and driver status, and outside
    // the floating search and compass. The underlying map remains continuous.
    reserve(W/2,20,W,52,true);reserve(199,82,364,60,true);
    reserve(W-47,83,76,76,true);
    reserve(u,v,49,50,true);reserve(W-43,265,73,347,true);
    reserve(W-95,H-72,192,29,true);reserve(W-44,H-34,89,46,true);reserve(W-33,H-142,62,49,true);
    if(city==='hf' && !route) reserve(...point(local(1112,495)),58,40,true);
    if(route){
      const [endX,endY]=point(route.dest.xy);
      reserve(endX,endY-34,Math.min(route.dest.name.length*14+34,235),82,true);
      for(const p of route.points)reserve(...point(p),25,25,true);
    }
    const detailedHF=city==='hf'&&scale>.153;
    if(detailedHF) localLabels();
    const cleanView=detailedHF && scale<.336 && angle===HF_ROTATION;
    const used=new Set();
    for(let i=streets.length-1;i>=0;i--){
      const a=streets[i].values, n=a[1],kind=a[0];
      if(!n || used.has(n) || (a[2]&2) || kind>=9 || kind>=4&&scale<.068)continue;
      const name=data.raw.names[n];
      if(name.length>22 || (city!=='nearby'&&!/[\u4e00-\u9fa5]/.test(name)))continue;
      let length=0,best;
      for(let j=3;j<a.length-2;j+=2){
        const [x1,y1]=point([a[j],a[j+1]]),[x2,y2]=point([a[j+2],a[j+3]]);
        const x=(x1+x2)/2,y=(y1+y2)/2,gap=Math.hypot(x2-x1,y2-y1);
        if(!screen(x,y,-25)||gap<length)continue;
        if(detailedHF&&Math.abs(a[j])<2370&&Math.abs(a[j+1])<2120 && (cleanView||HF_ROADS.some(t=>t.name===name)))continue;
        length=gap;best=[x,y,Math.atan2(y2-y1,x2-x1)];
      }
      if(!best || length<(kind<=2?21:48))continue;
      if(roadLabel(name,...best,kind===0?22:kind<3?18:15))used.add(n);
    }
    if (!details)return;
    if(detailedHF)for(const p of HF_LABELS)poi(p,cleanView&&Math.abs(scale-HF_SCALE)<.0005&&Math.abs(u-anchorX())<1&&Math.abs(v-anchorY())<1);
    for(const [x,y,kind,id] of data.raw.places){
      if(detailedHF&&Math.abs(x)<2150&&Math.abs(y)<2030)continue;
      if(scale<.059 && ![10,11].includes(kind) || scale<.137 && [0,3,4,5,7,12,13,15].includes(kind))continue;
      const xy=[x,y],name=data.raw.names[id];
      if(!screen(...point(xy),16)||name.length>16||used.has(id))continue;
      const caption=name.length>8?name.slice(0,7)+'|'+name.slice(7):name;
      poi({name,caption,kind,xy});used.add(id);
    }
  }

  return async function render(view,raw){
    if(raw)data=await geometry(raw);
    ({W,H,padX,padY,scale,angle,u,v,origin,route,city,theme,details,traffic}=view);
    const {pixelRatio,width,height,mini,located}=view;
    if(surface.width!==width)surface.width=width;
    if(surface.height!==height)surface.height=height;
    palette=STYLES[theme];
    cs=Math.cos(angle);sn=Math.sin(angle);
    ctx.setTransform(pixelRatio,0,0,pixelRatio,padX*pixelRatio,padY*pixelRatio);
    ctx.lineCap='round';ctx.lineJoin='round';
    labels(geo());
    if(mini){
      ctx=cornerCtx;
      ctx.setTransform(1.5,0,0,1.5,1.5*(miniWidth-W),0);
      u=cornerX();v=cornerY;scale=city==='hf'?.265:.195;
      angle=located?0:CITIES[city].angle;cs=Math.cos(angle);sn=Math.sin(angle);
      geo(W-miniWidth,0,miniWidth,miniHeight);
      ctx=mainCtx;
    }
    return hitTargets;
  };
}
