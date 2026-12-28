import {frames} from './frames.js';
import {styleFrames} from './style-frames.js';

const clamp=n=>Math.max(0,Math.min(1,n));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');

// The four sprite sheets of each optional style use the same camera
// trajectory as the original silver car. Only retain the active paint.
function cameraFrames(host){
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  host.append(canvas);
  const images=[];
  let geometry=frames,packed=false,variant='',lastDrawn=-1;
  let staging,queue=[],generation=0;
  // Some browsers leave the large atlases on the CPU even after decode().
  // Prime their first draw off screen, outside the drag or animation loop.
  // Reuse one small surface. Skip jobs made obsolete by a newer paint choice.
  function prepareTexture(img,i){
    // For the silver sequence, only the two endpoints need priming.
    if(!packed&&i!==0&&i!==frames.length-1)return;
    if(images[i]!==img||typeof OffscreenCanvas==='undefined')return;
    const warm=()=>{
      if(images[i]!==img||lastDrawn!==-1||reduced.matches)return;
      try{
        staging??=new OffscreenCanvas(840,550);
        const width=Math.min(img.naturalWidth,800),height=Math.min(img.naturalHeight,520);
        staging.getContext('2d').drawImage(img,0,0,width,height,0,0,width,height);
        staging.transferToImageBitmap().close();
      }catch{/* Normal canvas drawing remains available. */}
    };
    if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:750});
    else setTimeout(warm,40+18*i);
  }
  function load(i,priority='low'){
    if(images[i])return;
    const img=new Image();
    img.decoding='async';
    img.fetchPriority=priority;
    const path=packed?'variants/'+variant:'motion';
    img.src='./public/models/highland/'+path+'/'+i+'.webp';
    img.decode().then(()=>prepareTexture(img,i)).catch(()=>{});
    images[i]=img;
  }
  // Give the main photo and road data priority. Spread the remaining
  // decodes over spare frames. A gesture immediately promotes the queue.
  function background(id){
    const batch=()=>{
      if(id!==generation||!queue.length||reduced.matches)return;
      for(const i of queue.splice(0,packed?1:5))load(i);
      if(queue.length)background(id);
    };
    if(window.requestIdleCallback)requestIdleCallback(batch,{timeout:105});
    else setTimeout(batch,25);
  }
  function promote(){
    if(reduced.matches||!queue.length)return;
    for(const i of queue)load(i,'auto');
    queue=[];
  }
  function enqueue(){
    const id=++generation;
    queue=[];
    if(!variant||reduced.matches)return;
    if(packed)queue=[0,3,1,2];
    else{
      for(let step=8;step>=1;step/=2)
        for(let i=step===8?0:step;i<frames.length;i+=step===8?step:2*step)queue.push(i);
    }
    for(const i of queue.splice(0,packed?2:5))load(i);
    if(queue.length)background(id);
  }
  reduced.addEventListener('change',enqueue);
  function prepare({skin,paint}){
    const key=skin+'-'+paint;
    if(key===variant)return;
    variant=key;images.length=0;lastDrawn=-1;
    packed=key!=='standard-silver';
    geometry=packed?styleFrames[skin]:frames;
    enqueue();
  }
  function draw(p){
    promote();
    const at=clamp(p-(packed ? .5/32 : 0))*32;
    const last=geometry.length-1;
    const index=Math.min(last,Math.round(at));
    const sheet=i=>packed?Math.floor(i/8):i;
    load(sheet(index));
    let chosen;
    for(let k=0;k<=last&&chosen===undefined;k++){
      for(const i of [index+k,index-k]){
        if(i<0||i>last)continue;
        const img=images[sheet(i)];
        if(img?.complete&&img.naturalWidth){chosen=i;break;}
      }
    }
    if(chosen===undefined)return false;
    const img=images[sheet(chosen)];
    const a=Math.min(last,Math.floor(at)), b=Math.min(last,a+1), t=at-a;
    const [x,y,w,h]=geometry[a].map((v,i)=>v+(geometry[b][i]-v)*t);
    if(lastDrawn!==chosen){
      const [, ,fw,fh]=geometry[chosen];
      if(canvas.width!==900||canvas.height!==750){canvas.width=900;canvas.height=750;}
      const sx=packed?chosen%4*img.naturalWidth/4:0;
      const sy=packed?Math.floor(chosen%8/4)*img.naturalHeight/2:0;
      ctx.clearRect(0,0,900,750);
      ctx.drawImage(img,sx,sy,fw,fh,0,0,fw,fh);
      lastDrawn=chosen;
    }
    const [, ,cw,ch]=geometry[chosen];
    host.style.transform='translate3d('+(317+514*p+x)+'px,'+(41+3*p+y)+'px,0) scale('+(w/cw)+','+(h/ch)+')';
    return true;
  }
  return {prepare,draw,promote};
}

// The three parking cards share one swipe surface, including the buttons
// of the media player. A drag may be cancelled or reversed at any time.
export function cardCarousel(dom){
  const host=dom.infoCard,cards=[dom.miniPlayer,dom.trips,dom.tyres];
  let current=1,swipe=null,preventClick=false;
  const mod=i=>(i+3)%3;
  const dots=[...dom.parkCards.querySelectorAll('[data-card]')];
  function select(index,offset=0,direction){
    const previous=current;
    current=mod(index);
    const dir=direction??(mod(current-previous)===1?1:-1);
    const other=current===previous?mod(current+dir):previous;
    const duration=reduced.matches?0:Math.round(230+Math.min(1,Math.abs(offset))*55);
    cards.forEach((card,i)=>{
      const visible=i===current;
      card.getAnimations().forEach(a=>a.cancel());
      card.inert=!visible;
      card.style.transform='';
      const moving=duration&&(previous!==current||offset!==0)&&(visible||other===i);
      card.hidden=!visible&&!moving;
      if(!moving)return;
      const start=(i===previous?0:dir)+offset;
      const end=visible?0:current===previous?dir:-dir;
      const transform=n=>'translate3d('+(n*100)+'%,0,0)';
      const animation=card.animate([{transform:transform(start)},{transform:transform(end)}],
        {duration,easing:'cubic-bezier(.16,.75,.26,1)',fill:'both'});
      animation.onfinish=()=>{
        if(current!==i)card.hidden=true;
        animation.cancel();
      };
    });
    dots.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===current)));
  }
  host.addEventListener('dragstart',e=>e.preventDefault());
  host.addEventListener('pointerdown',e=>{
    if(swipe||e.button!==0)return;
    const el=e.target.closest('button')||host;
    swipe={id:e.pointerId,x:e.clientX,w:host.getBoundingClientRect().width,offset:0};
    preventClick=false;
    el.setPointerCapture(e.pointerId);
  });
  function move(e){
    if(swipe?.id!==e.pointerId)return;
    const d=(e.clientX-swipe.x)/swipe.w;
    if(!preventClick&&Math.abs(d)<.012)return;
    preventClick=true;
    swipe.offset=Math.max(-1,Math.min(1,d));
    const dir=d<0?1:-1;
    cards.forEach((card,i)=>{
      card.getAnimations().forEach(a=>a.cancel());
      card.hidden=i!==current&&i!==mod(current+dir);
      if(!card.hidden)card.style.transform='translate3d('+((swipe.offset+(i===current?0:dir))*100)+'%,0,0)';
    });
  }
  function end(e){
    if(swipe?.id!==e.pointerId)return;
    if(e.type==='pointerup')move(e);
    const {offset}=swipe;swipe=null;
    if(!preventClick)return;
    const dir=offset<0?1:-1;
    select(e.type==='pointerup'&&Math.abs(offset)>.06?current+dir:current,offset,dir);
  }
  host.addEventListener('pointermove',move);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(name,end);
  host.addEventListener('click',e=>{if(preventClick&&e.detail){e.stopPropagation();preventClick=false;}},true);
  select(1);
  return select;
}

// All elements follow one continuous position. An interrupted animation
// can be caught by the handle and reversed without resetting the camera.
export function createExpansion({dom,onTarget,onHalfway,getVehicle}){
  const {screen,stage,splitHandle:handle}=dom;
  const paintFrame=cameraFrames(dom.orbitFrames);
  let p=0,target=0,raf=0,drag=null,skipClick=false,wideSide=false;
  const render=(value,moving)=>{
    p=clamp(value);
    screen.classList.toggle('is-sliding',moving);
    const amount=p.toFixed(5);
    dom.leftPanel.style.setProperty('--expand',amount);
    dom.dockApps.style.setProperty('--expand',amount);
    if(wideSide!==(p>.5)){
      wideSide=p>.5;
      dom.leftPanel.classList.toggle('near-wide',wideSide);
      onHalfway(wideSide);
    }
    dom.mapArea.style.setProperty('--expand',amount);
    const pendingFrames=stage.classList.contains('has-frames')||stage.classList.contains('still-moving');
    const live=stage.classList.contains('is-ready')&&stage.classList.contains('requires-live');
    // A partly downloaded car may become ready while the handle is held.
    // Finish the camera sequence without flashing the parked photo, then
    // wake WebGL even when the drag already reached its exact end position.
    const useLive=live&&!(moving&&pendingFrames);
    if(moving&&!stage.classList.contains('requires-live')&&stage.classList.contains('is-live'))
      stage.classList.remove('is-live','is-rendered');
    const showFrames=moving&&!useLive&&paintFrame.draw(p);
    stage.classList.toggle('still-moving',moving&&!showFrames&&!useLive);
    stage.classList.toggle('has-frames',showFrames);
    const car=getVehicle();
    car?.setExpansion(p,moving);
    if(!moving&&pendingFrames&&live)car?.wake();
  };
  const stop=()=>{cancelAnimationFrame(raf);raf=0;};
  function go(wide,instant=false){
    if(wide&&screen.dataset.gear!=='P')return;
    if(drag){
      const id=drag.id;drag=null;
      if(handle.hasPointerCapture(id))handle.releasePointerCapture(id);
    }
    if(target===Number(wide)&&raf&&!instant)return;
    stop();
    target=Number(wide);
    if(!!target!==screen.classList.contains('wide-car'))onTarget(!!target);
    if(instant||reduced.matches||Math.abs(target-p)<.001){
      render(target,false);return;
    }
    const start=p, distance=target-start;
    const duration=235+335*Math.sqrt(Math.abs(distance));
    const began=performance.now();
    const tick=now=>{
      const t=clamp((now-began)/duration);
      if(t===1){raf=0;render(target,false);return;}
      // Polynomial ease-out with a short acceleration phase and a soft stop.
      const f=1-(1-t)**4*(1+3.35*t);
      render(start+f*distance,true);
      raf=requestAnimationFrame(tick);
    };
    render(p,true);
    raf=requestAnimationFrame(tick);
  }
  handle.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag||screen.dataset.gear!=='P')return;
    paintFrame.promote();
    stop();skipClick=false;
    const axis=screen.classList.contains('portrait')?'clientY':'clientX';
    const span=axis==='clientY'?dom.leftPanel.clientHeight*.54:dom.mapArea.clientWidth;
    drag={id:e.pointerId,start:e[axis],p,axis,span,scale:screen.getBoundingClientRect().width/screen.offsetWidth,
      last:e[axis],time:e.timeStamp,speed:0,active:false};
    handle.setPointerCapture(e.pointerId);
  });
  function move(e){
    if(!drag||e.pointerId!==drag.id)return;
    const coord=e[drag.axis];
    const dx=(coord-drag.start)/drag.scale;
    if(!drag.active&&Math.abs(dx)<5)return;
    drag.active=true;
    if(e.timeStamp>drag.time && (coord!==drag.last||e.timeStamp-drag.time>100)){
      drag.speed=(coord-drag.last)/(e.timeStamp-drag.time)/drag.scale;
      drag.time=e.timeStamp;drag.last=coord;
    }
    render(drag.p+dx/drag.span,true);
  }
  handle.addEventListener('pointermove',move);
  handle.addEventListener('pointerup',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    move(e);
    const g=drag;drag=null;
    if(!g.active){skipClick=true;go(!target);return;}
    skipClick=true;
    const fast=Math.abs(g.speed)>.44&&Math.abs(e[g.axis]-g.start)>12*g.scale;
    go(fast?g.speed>0:Math.abs(p-g.p)>.13?p>g.p:p>=.5);
  });
  function cancel(e){
    if(!drag||(e.pointerId!=null&&e.pointerId!==drag.id))return;
    skipClick=true;drag=null;go(!!target);
  }
  handle.addEventListener('pointercancel',cancel);
  handle.addEventListener('lostpointercapture',cancel);
  window.addEventListener('blur',cancel);
  handle.addEventListener('click',e=>{
    if(!skipClick||!e.detail)go(!target);
    skipClick=false;
  });
  screen.querySelector('.mini-return').addEventListener('click',()=>go(false));
  reduced.addEventListener('change',()=>go(!!target,true));
  handle.setAttribute('aria-expanded','false');
  return {go,prepare:paintFrame.prepare,get progress(){return p;}};
}
