// Mainland Model 3 climate drawer. All controls are local display states.
import { icon } from './icons.js';

const glyph=id=>icon(id,'ic');
const btn=(id,label,content,left,on=false,style='')=>
  `<button type="button" style="left:${left}px" class="${style}" data-air="${id}" aria-label="${label}" aria-pressed="${!!on}">${content}</button>`;
const positions=['向上送风','正面送风','脚部送风'];
const options=[['off','关',''],['hold','保持','fanCN'],['pet','爱犬','pet'],['camp','露营','campCN']];
const recirc=['自动','内循环','外循环'];

export function climatePanel(s,ac){
  const {rear, vents, parkMode, circ, power, rearPower}=ac;
  const active=rear?rearPower:power;
  const seat=side=>{
    const heat=rear?ac.heat[side]:s.seatHeat[side];
    const left=side==='driver';
    const title=(rear?'后排':'前排')+(left?'左侧':'右侧')+'座椅加热';
    return btn(side,title,glyph('seatCN')+(heat?`<small>${'●'.repeat(heat)}</small>`:''),left?54:1550,heat>0,left?'warm':'warm flip');
  };
  return `<div class="keep-climate">
    ${options.map(([key,name,ic],i)=>btn(key,name,(ic?glyph(ic):'')+name,82+i*151,key===parkMode)).join('')}
  </div>
  <div class="air-stage ${rear?'rear':''} ${active?'':'off'}">
    <div class="air-top">
      ${btn('power','空调电源',glyph('powerCN'),46,active)}
      ${btn('auto','自动空调','自动',150,s.climateAuto&&active)}
      ${!rear?btn('ac','制冷','A/C',253,s.acOn&&active)+positions.map((name,i)=>btn('vent'+i,name,glyph('flow'+i),360+106*i,Boolean(vents[i]&&active))).join(''):''}
      ${btn('front','前排空调','前排',747,!rear,'tab')}
      ${btn('rear','后排空调','后排',849,rear,'tab')}
      ${btn('schedule','预约空调',`<span>${s.scheduleTime}</span>${glyph('clock')}`,1498,s.scheduled,'time')}
    </div>
    ${rear?`<button type="button" class="rear-power" data-air="power" aria-label="后排空调电源" aria-pressed="${rearPower}">${glyph('powerCN')}</button>`:
      [0,1].map(n=>stream(n,!active||!vents[1],s.climateAuto?4:s.fan)).join('')}
    <div class="air-bottom">
      ${seat('driver')}
      ${rear?'':btn('wiperHeat','雨刮器加热',glyph('warmWipers'),158,ac.wiperHeat,'warm')+
        btn('wheel','方向盘加热',glyph('heatedWheel'),267,s.wheelHeat,'warm')+
        btn('defrostFront','前挡风玻璃除雾',glyph('windshield'),477,s.defrostFront,'warm')+
        btn('defrostRear','后挡风玻璃除雾',glyph('rearDefog'),586,s.defrostRear,'warm')}
      ${btn('minus','减小风量',glyph('chevronLeft'),705,false,'fan-step')}
      ${btn('fan','切换自动风量',glyph('fanCN')+`<b>${active?(s.climateAuto?'自动':rear?ac.rearFan:s.fan):'关'}</b>`,796,false,'air-fan')}
      ${btn('plus','增大风量',glyph('chevronRight'),893,false,'fan-step')}
      ${rear?'':btn('circulate','循环模式',`<small>${recirc[circ]}</small>${glyph('circulationCN')}`,1009,circ===1,'air-mode')}
      ${seat('passenger')}
    </div>
  </div>`;
}

// The outlet stays on the dashboard. Both halves share a height and fan out
// symmetrically. Coordinates below are in the unscaled 1600 × 1000 display.
function stream(side,disabled,fan) {
  const id='air-'+side;
  return `<div class="air-stream ${side?'right':'left'}" data-stream="${side}"
    tabindex="${disabled?-1:0}" role="group" aria-label="${side?'副驾':'主驾'}面部风向"
    aria-disabled="${disabled}" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
    aria-description="左右拖动调节分流，上下拖动调节高度，双击或按 Home 复位"
    style="--flow-speed:${(2.1-fan*.17).toFixed(2)}s">
    <svg viewBox="-230 -145 460 360" aria-hidden="true">
      <defs>
        <linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="130">
          <stop stop-color="var(--wind)" stop-opacity=".35"/>
          <stop offset=".28" stop-color="var(--wind)" stop-opacity=".68"/>
          <stop offset=".82" stop-color="var(--wind)" stop-opacity=".3"/>
          <stop offset="1" stop-color="var(--wind)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${[-1,1].map(()=>`<g class="jet">
        <ellipse class="jet-face" fill="var(--wind)"/>
        <path class="mist" fill="url(#${id})"/>
        <path class="rays" fill="none" stroke="url(#${id})"/>
        <path class="ripples" fill="none" stroke="url(#${id})"/>
        <circle class="aim" r="17"/><circle class="dot" r="3"/>
      </g>`).join('')}
    </svg>
  </div>`;
}

function drawStream(el,ac) {
  const side=Number(el.dataset.stream);
  const radius=Math.abs(ac.x[side]);
  const height=ac.y[side];
  const split=Math.min(1,radius/95);
  const tip=83+height;
  // Perspective leaves some visible depth when the stream points straight out.
  const end=tip+35*Math.tanh(tip/23);
  const grad=el.querySelector('linearGradient');
  // When looking directly into the jets, their length tends to zero.
  // A soft cross-section keeps the airflow visible through that angle.
  const depth=Math.exp(-((end/41)**2));
  grad.setAttribute('y2',end<0?Math.min(-28,end):Math.max(28,end));
  el.dataset.spread=String(radius);
  el.dataset.height=String(height);
  el.setAttribute('aria-label',`${side?'副驾':'主驾'}面部风向，${radius?'分流 '+Math.round(radius/1.6)+'%':'居中'}，${height<0?'向上':height>0?'向下':'水平'}`);
  el.querySelectorAll('.jet').forEach((g,i)=>{
    const sign=i?1:-1;
    const x=sign*radius;
    const w=36+11*split;
    const face=g.querySelector('.jet-face');
    face.setAttribute('cx',sign*Math.max(w,radius));
    face.setAttribute('cy',tip);
    face.setAttribute('rx',w+7);
    face.setAttribute('ry',16+12*depth);
    face.style.opacity=String(.37*depth);
    // A bundle of curves diverging from the corresponding half of the vent.
    const line=(t,back=false)=>{
      const a=sign*48+t*46, b=sign*Math.max(w,radius)+t*w;
      const c=a*.76+b*.24, d=a*.18+b*.82;
      const y0=end*.43-12, y1=end*.72-10+depth*(10+32*t);
      return back?`L${b} ${end}C${d} ${y1} ${c} ${y0} ${a} 0Z`:
        `M${a} 0C${c} ${y0} ${d} ${y1} ${b} ${end}`;
    };
    g.querySelector('.mist').setAttribute('d',line(-1)+line(1,true));
    const rays=Array.from({length:11},(_,j)=>line((j-5)/5)).join('');
    g.querySelector('.rays').setAttribute('d',rays);
    g.querySelector('.ripples').setAttribute('d',rays);
    for(const marker of g.querySelectorAll('circle')){
      marker.setAttribute('cx',x);
      marker.setAttribute('cy',tip);
      marker.style.opacity=i&&radius<20?'0':'1';
    }
  });
}

export function ventGestures(container,ac) {
  const pointers=new Map(),taps=new Map();
  const target=i=>container.querySelector(`[data-stream="${i}"]`);
  const enabled=()=>!ac.rear&&ac.power&&ac.vents[1]&&!container.closest('[hidden]');
  function set(i,x,y){
    const nextX=Math.round(Math.max(-160,Math.min(160,x)));
    const nextY=Math.round(Math.max(-175,Math.min(85,y)));
    if(nextX===ac.x[i]&&nextY===ac.y[i])return;
    ac.x[i]=nextX;ac.y[i]=nextY;
    const el=target(i);
    if(el)drawStream(el,ac);
  }
  function end(e) {
    const g=pointers.get(e.pointerId);
    if(!g)return;
    pointers.delete(e.pointerId);
    if(!g.dragged&&e.type==='pointerup'){
      const last=taps.get(g.side);
      if(last&&e.timeStamp-last.t<360&&Math.hypot(last.x-g.x,last.y-g.y)<18){
        set(g.side,0,0);
        taps.delete(g.side);
      }else taps.set(g.side,{t:e.timeStamp,x:g.x,y:g.y});
    }else taps.delete(g.side);
    target(g.side)?.classList.remove('adjusting');
    if(container.hasPointerCapture(e.pointerId))container.releasePointerCapture(e.pointerId);
  }
  const cancel=()=>{
    for(const pointerId of pointers.keys())end({pointerId});
    taps.clear();
  };
  container.addEventListener('pointerdown',e=>{
    const el=e.target.closest('[data-stream]');
    if(!el||e.button!==0||!enabled())return;
    const side=+el.dataset.stream;
    if([...pointers.values()].some(g=>g.side===side))return;
    e.preventDefault();
    const box=el.getBoundingClientRect();
    const sign=e.clientX<box.left+box.width/2?-1:1;
    pointers.set(e.pointerId,{side,x:e.clientX,y:e.clientY,
      horizontal:Math.abs(ac.x[side])*sign,vertical:ac.y[side],dragged:false});
    // The panel survives button updates, unlike its rendered child elements.
    container.setPointerCapture(e.pointerId);
    el.classList.add('adjusting');
  });
  const move=e=>{
    const g=pointers.get(e.pointerId);
    if(!g||!enabled())return;
    const box=target(g.side).getBoundingClientRect();
    if(!box.width||!box.height)return end(e);
    const dx=(e.clientX-g.x)*460/box.width;
    const dy=(e.clientY-g.y)*360/box.height;
    if(!dx&&!dy)return;
    if(!g.dragged&&Math.hypot(dx,dy)<3)return;
    g.dragged=true;
    g.horizontal=Math.max(-160,Math.min(160,g.horizontal+dx));
    g.vertical=Math.max(-175,Math.min(85,g.vertical+dy));
    set(g.side,g.horizontal,g.vertical);
    g.x=e.clientX;g.y=e.clientY;
  };
  container.addEventListener('pointermove',move);
  container.addEventListener('pointerup',e=>{move(e);end(e);});
  container.addEventListener('pointercancel',end);
  container.addEventListener('lostpointercapture',end);
  window.addEventListener('blur',cancel);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();});
  container.addEventListener('keydown',e=>{
    const el=e.target.closest('[data-stream]');
    if(!el||!enabled())return;
    const i=+el.dataset.stream;
    const offsets={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10],Home:[-ac.x[i],-ac.y[i]]};
    if(!Object.hasOwn(offsets,e.key))return;
    e.preventDefault();
    const [dx,dy]=offsets[e.key];
    set(i,ac.x[i]+dx,ac.y[i]+dy);
  });
  return {
    cancel,
    render(s){
      if(!enabled())cancel();
      container.innerHTML=climatePanel(s,ac);
      container.querySelectorAll('[data-stream]').forEach(el=>{
        drawStream(el,ac);
        el.classList.toggle('adjusting',[...pointers.values()].some(p=>p.side===+el.dataset.stream));
      });
    }
  };
}
