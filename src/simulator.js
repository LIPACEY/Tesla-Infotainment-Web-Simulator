import {PAINTS,previewUrl} from './assets.js';
import {mountPersonal} from './personal.js';

export const demoDefaults={
  odometer:117,tripA:117.1,sinceCharge:52.1,ratedRange:462,
  paint:'silver',skin:'standard',battery:65,showPercent:false,displayMode:'日间'
};
export function rangeKm(s,percent=s.battery){return Math.round(percent*s.ratedRange/100);}
export function normalizeDemo(s){
  for(const [key,lo,hi,step] of [['odometer',0,999999,1],['tripA',0,99999.9,10],
    ['sinceCharge',0,9999.9,10],['ratedRange',100,1200,1],['battery',0,100,10]]){
    const value=Number.isFinite(+s[key])?+s[key]:demoDefaults[key];
    s[key]=Math.round(Math.min(hi,Math.max(lo,value))*step)/step;
  }
  if(!PAINTS.some(p=>p.id===s.paint))s.paint='silver';
  if(!['standard','lunar','winter'].includes(s.skin))s.skin='standard';
  if(!['日间','夜间','自动'].includes(s.displayMode))s.displayMode='日间';
  s.showPercent=s.showPercent===true;
}

const byId=id=>document.getElementById(id);
const pixels=value=>value+'px';
let previousLayout='',expectedStyles=[];
// Read the inline declaration only. No layout or computed style is needed
// to detect that a restored page lost part of its fitted dimensions.
function layoutIntact(screen){
  return expectedStyles.every(([name,value])=>screen.style.getPropertyValue(name)===value);
}
export function fitScreen(){
  const screen=byId('screen'),tools=byId('simTools'),panel=byId('parametersPanel');
  if(!screen)return;
  const style=getComputedStyle(document.documentElement);
  const inset=edge=>parseFloat(style.getPropertyValue('--safe-'+edge))||0;
  const left=inset('left'),right=inset('right'),top=inset('top'),bottom=inset('bottom');
  const w=Math.max(1,window.innerWidth-left-right),h=Math.max(1,window.innerHeight-top-bottom);
  const full=document.body.classList.contains('is-immersive');
  const stacked=w<690||h>w*1.09;
  panel.classList.toggle('stacked',stacked);
  const aw=w-(full||panel.hidden||stacked?0:panel.offsetWidth-right);
  const ah=h-(full||panel.hidden||!stacked?0:panel.offsetHeight-bottom);
  // Fullscreen, resize and visualViewport can all report one physical resize.
  // Include safe-area offsets and the editor's measured space in the key.
  const layout=[full,left,top,w,h,aw,ah].join('|');
  if(layout===previousLayout&&layoutIntact(screen))return;
  const rail=!full&&(aw-h*1.6>=132||(ah<500&&aw>ah*1.24&&!stacked));
  tools.classList.toggle('rail',rail);
  const pad=full?0:rail?70:48;
  const sw=aw-(rail?pad:0),sh=ah-(rail?0:pad);
  const s=Math.max(.01,Math.min(sw/1600,sh/1000));
  // Scale once, then lay out the surplus in car-display coordinates.
  // Keep a uniform scale for the type, car, circular icons and hit targets.
  const width=full?sw/s:1600,height=full?sh/s:1000;
  const portrait=full&&height>=1920;
  const split=portrait?0:614+Math.min(260,(width-1600)*.384);
  const row=portrait?Math.min(1540,Math.max(916,(height-84)*.44)):0;
  const leftWidth=portrait?width:split;
  screen.classList.toggle('portrait',portrait);
  const mapTabIndex=!portrait&&screen.classList.contains('wide-car')?-1:0;
  for(const id of ['mapBg','chargerTag'])byId(id).tabIndex=mapTabIndex;
  const styles={
    '--display-width':width,'--display-height':height,'--extra-w':width-1600,
    '--extra-h':height-1000,'--map-left':split,'--map-top':row,
    '--split-width':leftWidth,'--left-grow':leftWidth-614,
    '--map-width':width-split,'--map-height':height-row-84,
    '--park-height':portrait?row:height-84,
    '--stage-y':portrait?0:(height-1000)*.5,
  };
  for(const [key,value] of Object.entries(styles))screen.style.setProperty(key,pixels(value));
  screen.style.setProperty('--portrait-zoom',String(portrait?(row-164)/752:1));
  // A small, separate target above the car leaves the status row untouched.
  document.body.style.setProperty('--exit-x',pixels(left+(portrait?width/2:leftWidth*.64)*s));
  const cx=rail?Math.min(aw/2,sw-800*s):aw/2;
  const cy=rail?ah/2:Math.max(ah/2,pad+500*s);
  screen.style.left=pixels(left+cx);
  screen.style.top=pixels(top+cy);
  screen.style.transform='scale('+s+')';
  if(!full){
    const tw=Math.min(aw,Math.max(320,s*1600));
    tools.style.left=pixels(left+(rail?cx+800*s+35:(aw-tw)/2));
    tools.style.width=rail?'':pixels(tw);
    tools.style.top=pixels(top+(rail?cy:Math.max(0,cy-500*s-pad)));
  }
  previousLayout=layout;
  expectedStyles=[...Object.keys(styles),'--portrait-zoom','left','top','transform']
    .map(name=>[name,screen.style.getPropertyValue(name)]);
}

// WebKit on phones and embedded previews can reject native fullscreen.
// The same fitted viewport is available as an in-page presentation there.
export function mountSimulator({state,onChange,onPersonal,roadMap}){
  const personal=mountPersonal({state,onPersonal,roadMap});
  const shade=byId('editorShade'),dialog=byId('personalDialog');
  let returnTo;
  const panel=byId('parametersPanel'),gear=byId('parametersButton');
  const tools=byId('simTools'),fullButton=byId('fullButton'),exit=byId('exitFull');
  const edge=byId('fullEdge');
  let nativePending=false,immersive=false,timer;
  const currentFull=()=>document.fullscreenElement||document.webkitFullscreenElement;
  const paint=byId('simPaint');
  paint.innerHTML=PAINTS.map(p=>`<button type="button" data-pref="paint" data-value="${p.id}" title="${p.name}" aria-label="${p.name}" style="--paint:${p.hex}"></button>`).join('');
  const buttons=panel.querySelectorAll('[data-pref]');
  const fields=panel.querySelectorAll('[data-setting]');
  const previews=panel.querySelectorAll('[data-pref="skin"] img');
  let previewPaint;
  function refresh(){
    if(panel.hidden)return;
    personal.refresh();
    for(const b of buttons)b.setAttribute('aria-pressed',String(state[b.dataset.pref])===b.dataset.value?'true':'false');
    for(const el of fields)if(document.activeElement!==el||el.type==='range')el.value=state[el.dataset.setting];
    if(previewPaint!==state.paint){
      previewPaint=state.paint;
      for(const img of previews){
        const path=previewUrl({skin:img.parentElement.dataset.value,paint:previewPaint});
        if(img.getAttribute('src')!==path)img.src=path;
      }
    }
    byId('paintName').textContent=PAINTS.find(p=>p.id===state.paint).name;
    byId('simBattery').textContent=Math.round(state.battery)+'%  ·  '+rangeKm(state)+' km';
    byId('paintNotice').hidden=!byId('stage').classList.contains('is-fallback');
  }
  new MutationObserver(refresh).observe(byId('stage'),{attributes:true,attributeFilter:['class']});
  function setOpen(open,returnFocus=false,page='car'){
    if(open){
      returnTo=document.activeElement;
      personal.select(page);
    }
    if(!open&&dialog.open)dialog.close();
    panel.hidden=!open;
    shade.hidden=!open||!immersive;
    byId('screen').inert=open&&immersive;
    gear.setAttribute('aria-expanded',String(open));
    refresh();fitScreen();
    if(open)byId('closeParameters').focus({preventScroll:true});
    else if(returnFocus)(returnTo?.isConnected&&!returnTo.closest('[hidden]')?returnTo:immersive?byId('profileBtn'):gear).focus({preventScroll:true});
  }
  shade.addEventListener('click',()=>setOpen(false,true));
  function change(next){
    Object.assign(state,next);
    normalizeDemo(state);
    onChange(next);
    refresh();
  }
  gear.addEventListener('click',()=>setOpen(panel.hidden));
  for(const name of ['closeParameters','applyParameters'])byId(name).addEventListener('click',()=>setOpen(false,true));
  byId('defaultParameters').addEventListener('click',()=>{if(!personal.reset())change(demoDefaults);});
  for(const b of buttons)b.addEventListener('click',()=>{
    const {pref,value}=b.dataset;
    change({[pref]:pref==='showPercent'?value==='true':value});
  });
  for(const el of fields){
    const key=el.dataset.setting;
    el.addEventListener('input',()=>{
      if(!Number.isFinite(el.valueAsNumber))return;
      change({[key]:el.valueAsNumber});
    });
    el.addEventListener('blur',()=>{el.value=state[key];});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();}});
  }
  function showFull(on){
    immersive=on;
    document.body.classList.toggle('is-immersive',on);
    tools.hidden=on;exit.hidden=edge.hidden=!on;
    dismiss();
    if(!panel.hidden&&on)setOpen(false);
    shade.hidden=true;
    byId('screen').inert=false;
    fitScreen();
    requestAnimationFrame(fitScreen);
    if(!on)fullButton.focus({preventScroll:true});
  }
  async function fullscreen(){
    if(nativePending)return;
    if(immersive){
      const leave=document.exitFullscreen||document.webkitExitFullscreen;
      if(currentFull()&&leave){
        try{await leave.call(document);}catch{/* Fall through to viewport mode. */}
      }
      if(!currentFull())showFull(false);
      return;
    }
    if(!panel.hidden)setOpen(false);
    const root=document.documentElement;
    const request=root.requestFullscreen||root.webkitRequestFullscreen;
    showFull(true);
    if(!request)return;
    nativePending=true;
    try{await request.call(root);}
    catch{/* The in-page full display remains usable. */}
    finally{nativePending=false;fitScreen();}
  }
  function dismiss(){
    clearTimeout(timer);
    exit.classList.remove('revealed');
    edge.setAttribute('aria-expanded','false');
    exit.tabIndex=-1;
  }
  function reveal(){
    if(!immersive||!panel.hidden)return;
    exit.classList.add('revealed');
    edge.setAttribute('aria-expanded','true');
    exit.tabIndex=0;
    clearTimeout(timer);
    timer=setTimeout(dismiss,2600);
  }
  fullButton.addEventListener('click',fullscreen);
  exit.addEventListener('click',fullscreen);
  edge.addEventListener('click',e=>{
    reveal();
    if(!e.detail)exit.focus({preventScroll:true});
  });
  exit.addEventListener('pointerenter',()=>clearTimeout(timer));
  exit.addEventListener('pointerleave',()=>{if(exit.classList.contains('revealed'))reveal();});
  exit.addEventListener('focus',()=>clearTimeout(timer));
  exit.addEventListener('blur',dismiss);
  for(const name of ['fullscreenchange','webkitfullscreenchange']){
    document.addEventListener(name,()=>showFull(!!currentFull()));
  }
  document.addEventListener('pointermove',e=>{
    if(immersive&&!e.buttons&&e.pointerType==='mouse'&&e.clientY<=5)reveal();
  },{passive:true});
  document.addEventListener('pointerdown',e=>{
    if(!immersive||exit.contains(e.target)||edge.contains(e.target))return;
    if(e.clientY<=5)reveal();
    else if(exit.classList.contains('revealed'))dismiss();
  },{passive:true});
  document.addEventListener('keydown',e=>{
    if(dialog.open)return;
    const editing=e.target.closest?.('input,textarea,select,[contenteditable=true]');
    if(e.key==='Escape'&&(immersive||!panel.hidden)){
      e.stopImmediatePropagation();
      if(!panel.hidden)setOpen(false,true);
      else if(immersive){if(!currentFull())showFull(false);else fullscreen();}
      return;
    }
    if(!editing&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.toLowerCase()==='f'&&!e.repeat){
      e.preventDefault();e.stopImmediatePropagation();fullscreen();
    }
  },true);
  window.visualViewport?.addEventListener('resize',fitScreen);
  window.addEventListener('pageshow',fitScreen);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)fitScreen();});
  // Only watch the root. Dragging, map updates and 3D frames change its
  // children and never trigger this observer.
  const screen=byId('screen');
  let repairing=false;
  new MutationObserver(()=>{
    if(repairing||layoutIntact(screen))return;
    // A second observer rewriting the same declarations must not lock
    // the browser in a loop of microtasks. CSS covers that case too.
    repairing=true;
    fitScreen();
    requestAnimationFrame(()=>{repairing=false;});
  }).observe(screen,{attributes:true,attributeFilter:['style']});
  fitScreen();
  return {refresh,edit:page=>setOpen(true,false,page),refreshPersonal:()=>{
    if(!panel.hidden&&!panel.contains(document.activeElement))personal.redraw();
  }};
}
