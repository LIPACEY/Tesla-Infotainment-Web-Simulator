/* Controls for the mainland Model 3. These operate on local demo state only. */
import { icon } from './icons.js';
import { PAINTS, previewUrl } from './assets.js';
import { rangeKm } from './simulator.js';
import {escapeText as esc} from './identity.js';

const glyph = id=>icon(id,'ic');
export const CTRL_CATS = [
  ['quick','控制','controlCN'],['dynamics','动态','carFront'],['charging','充电','chargeBolt'],
  ['assist','辅助驾驶','steering'],['locks','车锁','lockSolid'],['lights','车灯','sun'],
  ['seats','座椅','seat'],['display','显示','displayCN'],['voice','语音','micCN'],
  ['schedule','预约','scheduleCN'],['safety','安全','info'],['service','服务','wrench'],
  ['software','软件','arrowDown'],['climate','空调','fanCN']
].map(([id,label,icon])=>({id,label,icon}));

const btn=(content,action,key,on=false,attrs='')=>
  `<button type="button" data-ctrl="${action}" data-value="${key}" ${attrs} aria-pressed="${!!on}">${content}</button>`;
const tile=(title,ic,action,key,on,sub='')=>
  btn(`<span class="control-glyph">${glyph(ic)}${action==='adjust'?glyph('adjustmentCN'):''}</span>${title}${sub?'<small>'+sub+'</small>':''}`,action,key,on);
const option=(name,key,state)=>btn(name,'toggle',key,state[key]);
const lightOptions = [
  ['off', glyph('sun')+' 关','关闭车灯'], ['parking',glyph('parkLights'),'驻车灯'],
  ['on',glyph('beamCN'),'近光灯'], ['auto','自动','自动车灯']
];
function options(s,key,list) {
  return list.map(entry=>{
    const [value,label,title]=Array.isArray(entry)?entry:[entry,entry];
    return btn(label,'set',value,s[key]===value,`data-key="${key}" ${title?'aria-label="'+title+'"':''}`);
  }).join('');
}

export function quickControlsHtml(s){
  const wipers=[['off',glyph('wiperCN')+' 关'],['auto','自动'],'I','II','III','IIII'];
  const select=(key,list)=>options(s,key,list);
  return `<section class="quick-cn" aria-label="车辆控制">
    <div class="paired-row">
      <div class="cn-row light-row">${select('lights',lightOptions)}</div>
      <div class="cn-row auto-lamp">${btn(glyph('autoBeam'),'toggle','autoHighBeam',s.autoHighBeam,'aria-label="自动远光灯"')}</div>
    </div>
    <div class="cn-row lock-row">
      ${tile(s.mirrorsFolded?'展开后视镜':'折叠后视镜','foldCN','toggle','mirrorsFolded',s.mirrorsFolded)}
      ${tile('儿童锁','childLockCN','toggle','childLock',s.childLock,s.childLock?'开':'关')}
      ${tile('车窗锁','windowLockCN','toggle','windowLock',s.windowLock)}
      ${tile(s.gloveOpen?'关闭手套箱':'手套箱','gloveCN','toggle','gloveOpen',s.gloveOpen)}
    </div>
    <div class="cn-row wiper-row">${select('wiper',wipers)}</div>
    <div class="six-controls">
      <div class="cn-row">${tile('后视镜','foldCN','adjust','mirror')}${tile('转向','steering','adjust','steer')}</div>
      <div class="cn-row">${tile(s.recording?'正在录制':'开始录制','recordCN','toggle','recording',s.recording)}${tile('哨兵','sentry','toggle','sentry',s.sentry)}</div>
      <div class="cn-row">${tile('洗车','carFront','toggle','wash',s.wash)}${tile('空挡','neutralCN','neutral','N',s.gear==='N','长按')}</div>
    </div>
    <div class="paired-row">
      <label class="cn-row brightness"><input type="range" aria-label="屏幕亮度" min="10" max="100" id="brightness" value="${s.brightness}" style="--light:${s.brightness}%">${glyph('sun')}</label>
      <div class="cn-row auto-bright">${option('自动','autoBrightness',s)}</div>
    </div>
  </section>`;
}

function stepper(label,key,value,unit){
  const [min,max]={amps:[5,16],lowThreshold:[5,30],volume:[0,10]}[key];
  return `<div class="cn-step">${btn(glyph('minus'),'stepCN',-1,false,`data-key="${key}" ${value<=min?"disabled":""} aria-label="降低${label}"`)}<span>${value} ${unit}</span>${btn(glyph('plus'),'stepCN',1,false,`data-key="${key}" ${value>=max?"disabled":""} aria-label="增加${label}"`)}</div>`;
}
export function chargingControlsHtml(s){
  return `<div class="charging-cn">
    <strong>${rangeKm(s)} km</strong>
    <div class="charge-cn-card">
      <label for="ctrlChargeLimit">充电限值<span>:</span> <output id="ctrlChargeLimitOut">${s.chargeLimit}%</output></label>
      <div class="charge-cn-ticks">${[10,20,30,40,50,60,70,80,90].map(n=>'<span style="left:'+n+'%">'+(n%20===0?n:'')+'</span>').join('')}</div>
      <input id="ctrlChargeLimit" aria-label="充电上限" type="range" min="0" max="100" value="${s.chargeLimit}" step="1" style="--fill:${s.battery}%">
      <div class="charge-cn-current">${glyph('plug')}此地点的充电电流${stepper('电流','amps',s.amps,'A')}</div>
      <div class="charge-cn-actions">
        ${btn(glyph('unplug')+(s.chargePortOpen?'关闭充电接口':'打开充电接口'),'part','chargePortOpen')}
        ${s.chargePortOpen?btn(s.charging?'停止充电':'模拟充电','charge-toggle','',s.charging):''}
      </div>
    </div>
    <h3>${glyph('scheduleCN')}预约在此地点充电</h3>
    <div class="cn-row book-charge">${btn(s.scheduled?'已预约 '+s.scheduleTime:'预约','go-cat','schedule')}</div>
    <button type="button" class="charge-hints" data-ctrl="go-charging">超级充电提示</button>
    <div class="low-battery">
      <h3>${glyph('battery')}低电量模式 ${glyph('info')}</h3><h3>自动阈值</h3>
      <div class="cn-row">${btn('开','set','on',s.lowBattery==='on','data-key="lowBattery"')}${btn('自动','set','auto',s.lowBattery==='auto','data-key="lowBattery"')}</div>
      ${stepper('阈值','lowThreshold',s.lowThreshold,'%')}
    </div>
  </div>`;
}

function seats(s){
  const seat=(label,key)=>tile(label,'seatHeat','seat',key,s.seatHeat[key],'加热 '+(s.seatHeat[key]||'关'));
  return `<div class="cn-row seat-cn">${seat('主驾','driver')}${seat('副驾','passenger')}</div>`;
}

function climateStep(s,side,label){
  const fan=side==='fan', action=fan?'fan-step':'temp-step';
  const value=fan?s.fan:s[side+'Temp'];
  const [min,max,step]=fan?[1,7,1]:[15,28,.5];
  const arrow=dir=>btn(glyph(dir<0?'minus':'plus'),action,dir*step,false,
    `data-side="${side}" aria-label="${dir<0?'降低':'升高'}${label}" ${(dir<0?value<=min:value>=max)?'disabled':''}`);
  return `<div class="climate-step">${label}<div class="cn-step">${arrow(-1)}<span>${fan?value+' 档':value.toFixed(1)+'°'}</span>${arrow(1)}</div></div>`;
}

export function sectionHtml(id,s){
  const action=(label,op,key,val)=>`<div class="cn-row">${btn(label,op,key,val)}</div>`;
  const row=(label,key,desc='')=>`<div class="setting-switch">${btn('<span class="setting-text">'+label+(desc?'<small>'+desc+'</small>':'')+'</span><i></i>','toggle',key,s[key])}</div>`;
  const choices=(key,items)=>`<div class="cn-row choices-cn">${options(s,key,items)}</div>`;
  const mode=(label,key,items,hint='')=>`<div class="drive-mode">
    <h3>${label}</h3>
    <div class="cn-row choices-cn" role="group" aria-label="${label}" style="--count:${items.length}">${options(s,key,items)}</div>
    ${hint?'<p>'+hint+'</p>':''}
  </div>`;
  const sections={
    dynamics:()=>`<div class="dynamics-cn">
      ${mode('加速模式','acceleration',[['chill','舒适'],['standard','标准']])}
      ${mode('转向重量','steer',[['comfort','轻'],['standard','标准'],['sport','重']])}
      ${mode('停止模式','stopMode',[['creep','缓行'],['hold','保持']],s.stopMode==='hold'
        ?'降低能量回收制动的适用车速，自动结合制动以使停稳车辆，进而最大程度提升续航里程'
        :'在低速时，松开制动踏板，车辆会缓慢前行或后退')}
      ${mode('能量回收制动','regen',[['low','低'],['standard','标准']])}
      ${row('能量回收制动受限时启用制动 '+glyph('info'),'blendBraking')}
      ${row('脱困起步','slipStart','用于帮助车辆脱困于雪地、沙地或泥地')}
    </div>`,
    lights:()=>`<h3>外部灯光</h3>
      <div class="cn-row light-row">${options(s,'lights',lightOptions)}</div>
      ${row('自动远光灯','autoHighBeam')}
      <h3>车内灯光</h3>
      ${row('车顶灯','domeLight')}
      ${row('环舱氛围灯','ambientOn')}`,
    locks:()=>`<h3>车锁</h3>
      <div class="cn-row lock-row">
        ${tile(s.locked?'解锁':'锁车',s.locked?'lockSolid':'unlockSolid','lock','',s.locked)}
        ${tile(s.mirrorsFolded?'展开后视镜':'折叠后视镜','foldCN','toggle','mirrorsFolded',s.mirrorsFolded)}
        ${tile('鸣笛和闪灯','light','find','')}
      </div>
      ${row('离车后自动上锁','walkAwayLock')}
      ${row('儿童锁','childLock')}
      ${row('车窗锁','windowLock')}
      <h3>车身控制</h3>
      <div class="cn-row lock-row">
        ${tile('前备箱','frunk','part','frunkOpen',s.frunkOpen,s.frunkOpen?'关闭':'打开')}
        ${tile('后备箱','trunk','part','trunkOpen',s.trunkOpen,s.trunkOpen?'关闭':'打开')}
        ${tile('充电接口','unplug','part','chargePortOpen',s.chargePortOpen,s.chargePortOpen?'关闭':'打开')}
      </div>`,
    climate:()=>`<h3>座舱温度</h3>
      ${row('自动恒温','climateAuto')}
      ${row('拆分温度','tempSplit')}
      ${climateStep(s,'driver','主驾温度')}
      ${climateStep(s,'passenger','副驾温度')}
      ${climateStep(s,'fan','风量')}
      <h3>空调与除霜</h3>
      <div class="cn-row lock-row">
        ${tile('A/C 制冷','snow','toggle','acOn',s.acOn)}
        ${tile('前挡除霜','windshield','toggle','defrostFront',s.defrostFront)}
        ${tile('后挡除霜','rearDefog','toggle','defrostRear',s.defrostRear)}
        ${tile('宠物模式','pet','pet','',s.petMode)}
      </div>
      <h3>座椅加热</h3>${seats(s)}`,
    assist:()=>`<h3>辅助驾驶功能</h3>
      ${choices('assist',['主动巡航控制','自动辅助转向'])}
      <h3>安全功能</h3>
      ${row('盲区摄像头','blindSpot')}
      ${row('前撞预警','collisionWarn')}
      ${row('车道偏离防避','laneGuard')}
      `,
    seats:()=>`<h3>座椅调节</h3>${seats(s)}${row('方向盘加热','wheelHeat')}${action('温度调节','go-cat','climate')}`,
    display:()=>`<h3>显示模式</h3>${choices('displayMode',['日间','夜间','自动'])}
      ${row('自动调节亮度','autoBrightness')}${row('24 小时制','time24')}
      <h3>车辆颜色</h3><div class="colors-cn">${PAINTS.map(p=>btn(`<i style="background:${p.hex}"></i>${p.name}`,'set',p.id,p.id===s.paint,'data-key="paint"')).join('')}</div>
      ${action('重置车辆视角','reset-view','')}`,
    voice:()=>`<h3>语音控制</h3>${row('语音导航','voiceNav')}${row('播报消息','messageRead')}
      <h3>导航音量</h3>${stepper('音量','volume',s.volume,'')}<p>语音与消息服务未连接。</p>`,
    schedule:()=>`<h3>预约</h3>${row('预约充电','scheduled')}
      <label class="time-cn">开始时间<input id="scheduleTime" type="time" value="${s.scheduleTime}"></label>
      ${row('出发前预设温度','precondition')}${action('充电设置','go-cat','charging')}`,
    safety:()=>`<h3>安全</h3>${row('哨兵模式','sentry')}${row('行车记录仪','recording')}${row('离车后自动上锁','walkAwayLock')}
      ${action('儿童安全锁','go-cat','locks')}${action('宠物模式','pet','')}`,
    service:()=>`<h3>服务</h3>${action('洗车模式','toggle','wash',s.wash)}${action('胎压','tyres','')}
      ${action('鸣笛和闪灯','find','')}${action('重置车辆视角','reset-view','')}
      <h3>车身控制</h3><div class="cn-row">${btn(s.doorsOpen?'关闭车门':'打开车门','part','doorsOpen')}
      ${btn('前备箱','part','frunkOpen')}${btn('后备箱','part','trunkOpen')}</div>`,
    software:()=>`<h3 class="model-name"><button type="button" data-manage="driver" title="编辑车辆名称">${esc(s.vehicleName)}</button></h3><img class="version-photo" src="${previewUrl(s)}" alt="Model 3 车辆外观">
      <h3>${s.vehicleName==='Model 3'?'':'Model 3 · '}后轮驱动版</h3><p>里程表　${s.odometer} km</p><p>简体中文　中国大陆</p>
      <p>本地界面演示　数据未与真实车辆同步</p>`,
  };
  return `<section class="section-cn" data-section="${id}">${sections[id]?.()||''}</section>`;
}
