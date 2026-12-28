/* ════════════════════════════════════════════════════════════════════════
   Model 3 Highland / 2026 · 中控触摸屏复刻（原生 ES Module）
   中国大陆版 Model 3 驻车分屏。boot() 绑定界面，syncAll() 将状态同步到各面板。
   simulator.js 负责全屏与参数，motion.js 协调分屏，map.js 负责地图。
   首次操作实时部件时由 loadVehicle() 加载车模。修改后运行 npm run build 更新离线版。
   本项目仅供学习演示。Tesla 相关商标归权利人所有，素材来源和许可见 NOTICE.md。
   ════════════════════════════════════════════════════════════════════════ */

import { bindOrbit, DEFAULT_VIEW } from './orbit.js';
import { CTRL_CATS, quickControlsHtml, chargingControlsHtml, sectionHtml } from './settings.js';
import { createMap } from './map.js';
import { identityDefaults, normalizeIdentity, driver, pairedDevice, contacts, portraitUrl, escapeText as esc } from './identity.js';
import { createExpansion,cardCarousel } from './motion.js';
import { demoDefaults, normalizeDemo, mountSimulator, fitScreen, rangeKm } from './simulator.js';
import { energyPage, rearPage } from './screens.js';
import { ventGestures } from './climate.js';
import { dockItems } from './cn-icons.js';
import { icon } from './icons.js';
import { musicBrowser, trackInfo, transport } from './music.js';
import {
  TRACKS, APPS,
  WEATHER, CALENDAR_EVENTS,
} from './data.js';
import { ASSETS,previewUrl } from './assets.js';

/* ───────────────────────────── helpers ───────────────────────────── */
const STORAGE_KEY = 'tesla-m3-highland-touchscreen.cn.v4';
const ico = (name, extra = '') => icon(name, ('ic ' + extra).trim());
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const dom = new Proxy({}, { get: (_, id) => document.getElementById(id) });
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const clampNum = (v, a, b, fallback) => {
  const n = Number(v);
  return Number.isFinite(n) ? clamp(n, a, b) : fallback;
};
const round1 = (v) => Math.round(v * 10) / 10;
const pad2 = (n) => String(n).padStart(2, '0');
const fmtTime = (sec) => { const s = Math.max(0, Math.floor(sec)); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };
const fmtTemp = (v) => Number(v).toFixed(1);
const fmtDur = (sec) => { const s = Math.max(0, Math.floor(sec)); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };

const GEAR_LABEL = { P: '驻车', R: '倒车', N: '空挡', D: '前进' };

const LIGHT_LABEL = { off: '关闭', parking: '驻车灯', on: '开启', auto: '自动' };
const STEER_LABEL = { comfort: '轻', standard: '标准', sport: '重' };
const REGEN_LABEL = { low: '低', standard: '标准' };
const STOP_LABEL = { creep: '缓行', hold: '保持' };

const DEFAULT_STATE = {
  gear: 'P', locked: false, driverTemp: 23, passengerTemp: 23, tempSplit: false, climateAuto: false,
  petMode: false, petTemp: 21, petPrevLocked: true, petStart: 0,
  ...demoDefaults, charging: false, chargeLimit: 100,
  lights: 'auto', frunkOpen: false, trunkOpen: false, doorsOpen: false, chargePortOpen: false,
  view: { ...DEFAULT_VIEW }, volume: 6, muted: false,
  sentry: true, seatHeat: { driver: 0, passenger: 0 }, passSeatMode: 'auto',
  acceleration: 'standard', steer: 'comfort', regen: 'standard', stopMode: 'hold',
  blendBraking: true, slipStart: false,
  ambientOn: false, domeLight: false, autoHighBeam: true,
  wheelHeat:false, wiper:'off', gloveOpen:false, recording:true, wash:false,
  brightness:100, autoBrightness:true, amps:16, scheduled:false, scheduleTime:'08:00',
  lowBattery:'auto', lowThreshold:20, assist:'主动巡航控制', blindSpot:true, collisionWarn:true,
  laneGuard:true, voiceNav:true, messageRead:false, precondition:false, walkAwayLock:true,
  childLock: false, windowLock: false, mirrorsFolded: false,
  acOn: true, fan: 6, defrostFront: false, defrostRear: false,
  ...identityDefaults(), trackIndex: 0, shuffle: false, repeat: 'off',
  time24: true, clockSync: true, weatherUpdated: 0,
};
const PERSIST_KEYS = [
  'locked', 'driverTemp', 'passengerTemp', 'tempSplit', 'climateAuto', 'petTemp',
  'battery', 'chargeLimit', 'lights', 'paint', 'volume', 'muted', 'sentry', 'seatHeat',
  'passSeatMode', 'acceleration', 'blendBraking', 'steer', 'regen', 'stopMode', 'ambientOn', 'domeLight', 'autoHighBeam', 'childLock',
  'windowLock', 'mirrorsFolded', 'acOn', 'fan', 'defrostFront', 'defrostRear', 'trackIndex',
  ...Object.keys(identityDefaults()), 'shuffle', 'repeat', 'time24', 'clockSync',
  'wheelHeat', 'wiper', 'recording', 'brightness', 'autoBrightness', 'amps', 'scheduled', 'scheduleTime',
  'lowBattery', 'lowThreshold', 'assist', 'blindSpot', 'collisionWarn', 'laneGuard', 'displayMode',
  'voiceNav', 'messageRead', 'precondition', 'walkAwayLock',
  'odometer','tripA','sinceCharge','ratedRange','showPercent','skin',
];

let state = { ...DEFAULT_STATE, seatHeat: { ...DEFAULT_STATE.seatHeat }, view: { ...DEFAULT_STATE.view } };
let media = { index: 0, playing: false, progress: 0 };
let cameraOpen = false;
let camMode = 'rear';
let cameraSource = null;
let tempPopSide = 'driver';
let openPop = null;
let controlsOpen = false;
let trayOpen = false;
let appOpen = null;
let activeCat = 'quick';
let routeState = null;
let callState = null;
let simulator;
let vehicle = null;
let vehicleReady = false;
let vehicleLoad,orbitInput;
let booted = false;
let petTick = 0;
let suppressGearClickUntil = 0;
let lastWeatherRefresh = 0;

let clockTimer = null, mediaTimer = null, chargeTimer = null, tickTimer = null, hudTimer = null;
let toastTimer = null, controlsFilterWanted = '';

const WEATHER_VIEW = {
  ...WEATHER,city:'合肥包河',temp:15,feels:14,high:18,low:8,
  aqi:65,aqiLabel:'良',condition:'晴',
  hourly:WEATHER.hourly.map(h=>({...h,temp:h.temp+4})),
};

/* ───────────────────────────── persistence ───────────────────────────── */
function normalizeState(raw) {
  const base = { ...DEFAULT_STATE, ...identityDefaults(), seatHeat: { ...DEFAULT_STATE.seatHeat }, view: { ...DEFAULT_STATE.view } };
  if (!raw || typeof raw !== 'object') return base;
  // Retain settings from previous visits, including v4. A gear, open panel,
  // charge session or camera angle is specific to that drive.
  const s = { ...base };
  for (const key of PERSIST_KEYS) if (Object.hasOwn(raw,key)) s[key] = raw[key];
  s.seatHeat = { ...base.seatHeat, ...(raw.seatHeat || {}) };
  s.driverTemp = round1(clampNum(s.driverTemp, 15, 28, 16));
  s.passengerTemp = round1(clampNum(s.passengerTemp, 15, 28, 16));
  s.petTemp = round1(clampNum(s.petTemp, 15, 28, 21));
  normalizeDemo(s);
  normalizeIdentity(s);
  s.chargeLimit = clampNum(s.chargeLimit, 50, 100, 100);
  s.brightness = clampNum(s.brightness, 10, 100, 100);
  s.amps = clampNum(s.amps, 5, 16, 16);
  s.lowThreshold = clampNum(s.lowThreshold, 5, 30, 20);
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s.scheduleTime)) s.scheduleTime=base.scheduleTime;
  if(!['日间','夜间','自动'].includes(s.displayMode)) s.displayMode=base.displayMode;
  s.volume = Math.round(clampNum(s.volume, 0, 10, 6));
  s.fan = Math.round(clampNum(s.fan, 1,7, 3));
  s.trackIndex = Math.round(clampNum(s.trackIndex, 0, TRACKS.length - 1, 0));
  s.seatHeat.driver = Math.round(clampNum(s.seatHeat.driver, 0, 3, 0));
  s.seatHeat.passenger = Math.round(clampNum(s.seatHeat.passenger, 0, 3, 0));
  if (!['off', 'parking', 'on', 'auto'].includes(s.lights)) s.lights = 'auto';
  if (!['chill', 'standard'].includes(s.acceleration)) s.acceleration = base.acceleration;
  if (!['comfort', 'standard', 'sport'].includes(s.steer)) s.steer = base.steer;
  if (!['low', 'standard'].includes(s.regen)) s.regen = 'standard';
  if (!['creep', 'hold'].includes(s.stopMode)) s.stopMode = 'hold';
  if (!['auto', 'manual'].includes(s.passSeatMode)) s.passSeatMode = 'auto';
  if (!['off', 'all', 'one'].includes(s.repeat)) s.repeat = 'off';
  return s;
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return normalizeState(raw);
  } catch (err) {
    console.warn('[Tesla UI] 无法读取本地状态，已使用默认值：', err);
    return normalizeState(null);
  }
}

function saveState() {
  try {
    const out = {};
    PERSIST_KEYS.forEach((k) => { out[k] = state[k]; });
    if (state.petMode) out.locked = state.petPrevLocked;
    out.seatHeat = { ...state.seatHeat };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(out));
    return true;
  } catch (err) {
    /* 无痕模式或存储已满时静默降级，不影响界面交互 */
    console.warn('[Tesla UI] 无法写入 localStorage：', err);
    return false;
  }
}

/* ───────────────────────────── icons ───────────────────────────── */
function hydrateIcons(root = document) {
  $$('[data-icon]', root).forEach((el) => {
    const name = el.dataset.icon;
    if (name && !el.querySelector(':scope > .ic')) el.innerHTML = ico(name);
  });
}

/* ───────────────────────────── toast ───────────────────────────── */
function toast(msg, ms = 2400) {
  const box = dom.toast;
  if (!box) return;
  box.textContent = msg;
  box.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('is-show'), ms);
}

/* ───────────────────────────── time / clock popover ───────────────────────────── */
function formatClock(d = new Date()) {
  if (state.time24) return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  let h = d.getHours();
  const ap = h >= 12 ? 'pm' : 'am';
  h = h % 12 || 12;
  return `${h}:${pad2(d.getMinutes())} ${ap}`;
}

function formatClockPop(d = new Date()) {
  const hour = d.getHours();
  const ap = state.time24 ? '' : hour >= 12 ? ' pm' : ' am';
  const h = state.time24 ? d.getHours() : hour % 12 || 12;
  return `${state.time24 ? pad2(h) : h}:${pad2(d.getMinutes())}${ap}`;
}

function updateClock() {
  const now = new Date();
  if (state.displayMode === '自动') applyMapDisplay();
  const time=formatClock(now);
  if (dom.clockText && dom.clockText.textContent!==time) dom.clockText.textContent=time;
  if (dom.clockBtn) {
    const label=`日期与时间：${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${time}`;
    if(dom.clockBtn.getAttribute('aria-label')!==label)dom.clockBtn.setAttribute('aria-label',label);
    if(dom.clockBtn.title!=='日期与时间')dom.clockBtn.title='日期与时间';
  }
}

function renderClockPop() {
  const d = new Date();
  const week = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][d.getDay()];
  const dateText = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 · ${week}`;
  return `
    <div class="pop-title">${ico('clock')}<span>日期与时间</span></div>
    <div class="pop-big">${esc(formatClockPop(d))}</div>
    <div class="pop-sub">${esc(dateText)}${state.clockSync ? ' · 已自动同步' : ' · 手动时间'}</div>
    <div class="pop-list" style="margin-top:10px">
      <button class="pop-row" type="button" data-pop-act="toggle-time24" aria-pressed="${state.time24}">
        <span><b>24 小时制</b></span>
        <span class="pop-toggle${state.time24 ? ' is-on' : ''}">${state.time24 ? '已开启' : '已关闭'}</span>
      </button>
      <button class="pop-row" type="button" data-pop-act="toggle-clocksync" aria-pressed="${state.clockSync}">
        <span><b>自动同步时间</b></span>
        <span class="pop-toggle${state.clockSync ? ' is-on' : ''}">${state.clockSync ? '已开启' : '已暂停'}</span>
      </button>
    </div>
    <p class="pop-note">时间会随系统时钟实时更新；点击上方项目可切换显示格式。</p>`;
}

/* ───────────────────────────── popovers ───────────────────────────── */
function closePopovers() {
  ['clockPop', 'weatherPop', 'profilePop', 'btPop', 'wifiPop', 'airbagPop'].forEach((id) => { if (dom[id]) dom[id].hidden = true; });
  ['clockBtn', 'weatherBtn', 'profileBtn', 'wifiBtn', 'airbagBtn'].forEach((id) => { if (dom[id]) dom[id].setAttribute('aria-expanded', 'false'); });
  openPop = null;
}

function popButtonFor(name) {
  return { clockPop: 'clockBtn', weatherPop: 'weatherBtn', profilePop: 'profileBtn', wifiPop: 'wifiBtn', airbagPop: 'airbagBtn' }[name];
}

function renderPopover(name) {
  switch (name) {
    case 'clockPop': return renderClockPop();
    case 'weatherPop': return renderWeatherPop();
    case 'profilePop': return renderProfilePop();
    case 'wifiPop': return renderWifiPop();
    case 'btPop': return renderBluetoothPop();
    case 'airbagPop': return renderAirbagPop();
    default: return '';
  }
}

function updatePopover(name){
  const pop=dom[name];
  pop.innerHTML=renderPopover(name);
  // An eight-item network list can exceed the space above the dock.
  // Keep the selected item visible without scrolling the surrounding sheet.
  const list=$('.linked-items',pop);
  const selected=list&&$('[aria-pressed=true]',list);
  if(selected&&list.scrollHeight>list.clientHeight){
    list.scrollTop=selected.offsetTop-list.offsetTop-(list.clientHeight-selected.offsetHeight)/2;
  }
}

function openPopover(name) {
  if (!dom[name]) return;
  const was = openPop;
  closePopovers();
  closeTempPopover();
  closeGearMenu();
  hideSuggestions();
  if (was === name) return;
  openPop = name;
  dom[name].hidden=false;
  updatePopover(name);
  const btn = dom[popButtonFor(name)];
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function renderWeatherPop() {
  const w = WEATHER_VIEW;
  const updated = state.weatherUpdated ? new Date(state.weatherUpdated) : null;
  const upd = updated ? `更新于 ${pad2(updated.getHours())}:${pad2(updated.getMinutes())}` : '刚刚更新';
  return `
    <div class="pop-title">${ico('cloudSun')}<span>天气 · ${esc(w.city)}</span></div>
    <div class="pop-weather-head">
      <div>
        <div class="pop-big">${w.temp}°C</div>
        <div class="pop-sub">${esc(w.condition)} · 最高 ${w.high}° / 最低 ${w.low}°</div>
      </div>
      <div class="pop-weather-ic">${ico('cloudSun')}</div>
    </div>
    <div class="pop-row"><span>体感温度</span><b>${w.feels}°C</b></div>
    <div class="pop-row"><span>空气质量</span><b>${w.aqi} · ${esc(w.aqiLabel)}</b></div>
    <div class="pop-row"><span>风 · 湿度</span><b>${esc(w.wind)} · ${esc(w.humidity)}</b></div>
    <div class="pop-forecast">${w.hourly.map((h) => `<span><i style="color:#f5a623">${ico(h.icon)}</i>${esc(h.time)}<b>${h.temp}°</b></span>`).join('')}</div>
    <div class="pop-actions">
      <button class="pop-btn" type="button" data-pop-act="refresh-weather">${ico('rotate')}刷新天气</button>
    </div>
    <p class="pop-note">${esc(upd)} · 展示用本地模拟天气，并非实时气象数据。</p>`;
}

function renderProfilePop() {
  return `<div class="pop-title">${ico('user')}<span>驾驶员个人资料</span></div>
    <div class="pop-list">
      ${state.profiles.map((p,i)=>`<button class="pop-profile${p.name===state.profile?' is-active':''}" type="button" data-pop-act="set-profile" data-index="${i}" data-value="${esc(p.name)}">
        <img class="driver-photo" src="${portraitUrl(p.avatar)}" alt=""><span>${esc(p.name)}</span>${p.name===state.profile?ico('check'):''}</button>`).join('')}
    </div>
    <div class="pop-actions"><button type="button" class="pop-btn" data-manage="driver">管理驾驶员资料</button></div>`;
}

function renderBluetoothPop(){
  const p=driver(state);
  return `<div class="pop-title">${ico('bluetooth')}<span>蓝牙</span></div>
    <div class="pop-row"><b>蓝牙</b><button class="pop-toggle${state.bluetooth?' is-on':''}" type="button" aria-pressed="${state.bluetooth}" data-pop-act="toggle-bluetooth">${state.bluetooth?'已开启':'已关闭'}</button></div>
    <div class="linked-items">${[p.phone,...p.devices].map((name,i)=>{
      const active=state.bluetooth&&p.device===i;
      return `<button class="pop-row" type="button" data-pop-act="set-device" data-index="${i}" aria-pressed="${active}">
        <span><b>${esc(name)}</b><small>${active?'已连接':'未连接'} · ${i?'媒体音频':'电话和媒体'}</small></span>
        ${ico(active?'check':i?'bluetooth':'phone')}</button>`;
    }).join('')}</div>
    <div class="pop-actions"><button type="button" data-manage="devices" class="pop-btn">管理手机和蓝牙设备</button></div>`;
}

function renderWifiPop() {
  return `<div class="pop-title">${ico('wifi')}<span>网络与连接</span></div>
    <div class="pop-row"><b>Wi-Fi</b><button class="pop-toggle${state.wifi?' is-on':''}" type="button" aria-pressed="${state.wifi}" data-pop-act="toggle-wifi">${state.wifi?'已开启':'已关闭'}</button></div>
    <div class="linked-items">${state.networks.map((name,i)=>{
      const active=state.wifi&&state.network===i;
      return `<button type="button" class="pop-row" data-pop-act="set-network" data-index="${i}" aria-pressed="${active}">
        <span><b>${esc(name)}</b><small>${active?'已连接':'已保存'}</small></span>${ico(active?'check':'wifi')}</button>`;
    }).join('')}</div>
    <div class="pop-row"><span>移动网络</span><b>${state.cellular} · ${state.signal} 格</b></div>
    <div class="pop-actions"><button type="button" class="pop-btn" data-manage="devices">管理网络</button></div>`;
}

function renderAirbagPop() {
  return `
    <div class="pop-title">${ico('airbag')}<span>乘客安全气囊</span></div>
    <div class="pop-big" style="display:flex;align-items:center;gap:10px">${ico('check')} 开启</div>
    <div class="pop-sub">副驾驶座椅占用检测正常，乘客安全气囊处于启用状态。</div>
    <div class="pop-row"><span>副驾安全带</span><b>未占用</b></div>
    <div class="pop-row"><span>后排安全带</span><b>正常</b></div>
    <p class="pop-note">安全气囊状态为界面模拟，不能替代真实车辆仪表提示。</p>`;
}

function handlePopAction(el) {
  const act = el.dataset.popAct;
  const index=Number(el.dataset.index);
  if (act === 'toggle-time24') {
    state.time24 = !state.time24;
    updateClock(); saveState(); syncAll();
    toast(state.time24 ? '时间格式：24 小时制' : '时间格式：12 小时制');
  } else if (act === 'toggle-clocksync') {
    state.clockSync = !state.clockSync;
    saveState(); syncAll();
    toast(state.clockSync ? '已开启自动同步时间' : '已暂停自动同步时间');
  } else if (act === 'refresh-weather') {
    state.weatherUpdated = Date.now();
    saveState(); syncAll();
    toast(`已刷新演示天气 · ${WEATHER_VIEW.city} ${WEATHER_VIEW.temp}°C`);
  } else if (act==='set-profile'&&state.profiles[index]) {
    state.profile=state.profiles[index].name;
    closePopovers();
    if(syncPersonal())toast('已切换至 '+state.profile);
  } else if(act==='toggle-bluetooth'){
    state.bluetooth=!state.bluetooth;
    syncPersonal();
  } else if(act==='set-device'){
    driver(state).device=index;state.bluetooth=true;
    syncPersonal();
  } else if(act==='toggle-wifi'){
    if(!state.networks.length){closePopovers();simulator.edit('devices');return;}
    state.wifi=!state.wifi;
    if(syncPersonal())toast(state.wifi?'Wi-Fi 已开启':'Wi-Fi 已关闭');
  } else if(act==='set-network'&&state.networks[index]){
    state.network=index;state.wifi=true;syncPersonal();
  }
}

/* ───────────────────────────── vehicle ───────────────────────────── */
function makePinMarkup() {
  return [
    { part: 'frunkOpen', anchor: '1.62,0.93,0.05', tip: '前备箱', icon: 'frunk' },
    { part: 'doorsOpen', anchor: '0.25,0.88,-0.9', tip: '车门', icon: 'door' },
    { part: 'trunkOpen', anchor: '-2.05,0.90,0.25', tip: '后备箱', icon: 'trunk' },
    { part: 'chargePortOpen', anchor: '-2.1,0.805,-0.825', tip: '充电口', icon: 'chargeBolt' },
  ].map((p) => `<button type="button" class="part-pin" data-part="${p.part}" data-anchor="${p.anchor}" data-tip="${p.tip}" aria-label="${p.tip}" title="${p.tip}">${ico(p.icon)}</button>`).join('');
}


// A parked dashboard, including its animated split view, has no dependency
// on a live 3D context. Keep a single in-flight request for all gestures.
function loadVehicle(){
  if(!vehicleLoad)vehicleLoad=initVehicle();
  return vehicleLoad;
}
async function initVehicle(){
  dom.stage.setAttribute('aria-busy','true');
  dom.stage.classList.remove('is-deferred');
  dom.hotspots.innerHTML=makePinMarkup();
  hydrateIcons(dom.hotspots);
  try{
    const {createVehicleStage}=await import('./vehicle.js');
    if(!window.WebGL2RenderingContext||!dom.carCanvas.getContext('webgl2',{
      antialias:true,alpha:true,powerPreference:'default'
    }))throw new Error('WebGL 2 unavailable');
    vehicle=await createVehicleStage({
      canvas:dom.carCanvas,stage:dom.stage,hotspotsEl:dom.hotspots,
      savedView:state.view,theme:'light'
    });
    vehicleReady=true;
    vehicle.setExpansion(expansion?.progress||0);
    const contextLost=vehicle.isContextLost();
    dom.stage.classList.toggle('is-ready',!contextLost);
    dom.stage.classList.toggle('is-fallback',contextLost);
    dom.carCanvas.addEventListener('webglcontextlost',()=>{
      dom.stage.classList.remove('is-ready','is-rendered');
      dom.stage.classList.add('is-fallback');
      updateView();
    });
    dom.carCanvas.addEventListener('webglcontextrestored',()=>{
      dom.stage.classList.add('is-ready');
      dom.stage.classList.remove('is-fallback');
      updateView();vehicle.wake();
    });
    syncVehicle();
    vehicle.setView(state.view);
  }catch(err){
    console.warn('当前使用静态驻车渲染',err.message);
    dom.stage.classList.remove('is-live','is-rendered','is-orbit');
    dom.stage.classList.add('is-fallback');
  }finally{
    dom.stage.removeAttribute('aria-busy');
  }
}

function syncVehicle() {
  updateView();
  if (!vehicle || !vehicleReady) return;
  vehicle.setState({
    gear: state.gear,
    doorsOpen: state.doorsOpen,
    frunkOpen: state.frunkOpen,
    trunkOpen: state.trunkOpen,
    chargePortOpen: state.chargePortOpen,
    lightsAuto: state.lights === 'auto' || state.lights === 'on',
    ambientOn: state.ambientOn,
    ambientColor: '#54d8ef',
    paint: state.paint || 'silver',
    skin: state.skin,
  });
}

function resetVehicleView() {
  if (!dom.stage.classList.contains('is-fallback')) {
    orbitInput.resetView();
    saveState();
    toast('3D 车辆视角已重置');
  } else {
    toast('当前设备正在使用静态车模');
  }
}

/* ───────────────────────────── gear ───────────────────────────── */
function openGearMenu() {
  if (state.petMode) { toast('宠物模式开启中，请先关闭宠物模式'); return; }
  if (dom.gearMenu.hidden) {
    dom.gearMenu.hidden = false;
    dom.gearRail.classList.add('is-menu-open');
    closePopovers(); closeTempPopover(); hideSuggestions();
  }
}

function closeGearMenu() {
  if (!dom.gearMenu) return;
  dom.gearMenu.hidden = true;
  dom.gearRail.classList.remove('is-menu-open');
}

function toggleGearMenu() {
  if (dom.gearMenu.hidden) openGearMenu(); else closeGearMenu();
}

function closeAllOverlaysForGear() {
  if (controlsOpen) closeControls(true);
  if (trayOpen) closeTray(true);
  if (appOpen) closeApp(true);
  closePopovers(); closeTempPopover(); hideSuggestions();
}

function setGear(next, opts = {}) {
  if(next!=='P')setWide(false,true);
  if (!['P', 'R', 'N', 'D'].includes(next)) return;
  if (state.petMode) { toast('宠物模式开启中，请先关闭宠物模式再换挡'); return; }
  closeGearMenu();
  closeAllOverlaysForGear();
  if (state.gear === next) {
    if (next === 'R' && !cameraOpen) {
      cameraOpen = true; camMode = 'rear'; cameraSource = 'gear'; state.sideCam = true;
      renderCamera();
    }
    if (!opts.silent) toast(`当前已是 ${next} 挡 · ${GEAR_LABEL[next]}`);
    syncAll(); saveState();
    return;
  }
  if(next !== 'P'){
    state.charging = false;
    for(const part of ['frunkOpen','trunkOpen','doorsOpen','chargePortOpen']) state[part]=false;
  }
  dom.stage.classList.remove("is-rendered");
  state.gear = next;
  if(next==='P' && state.paint==='silver' && state.lights==='auto') dom.stage.classList.remove("is-live");
  if (next === 'R') {
    cameraOpen = true;
    camMode = 'rear';
    cameraSource = 'gear';
    state.sideCam = true;
  } else if (cameraOpen) {
    /* 离开 R 挡或切入行驶挡时自动收起摄像头层 */
    cameraOpen = false;
    cameraSource = null;
  }
  renderCamera();
  syncAll();
  saveState();
}

function handleRailAction(action) {
  if (action === 'up') setGear('D');
  else if (action === 'down') setGear('R');
  else if (action === 'park') setGear('P');
  else if (action === 'menu') toggleGearMenu();
}

function bindGearGestures() {
  const wrap = dom.gearWrap;
  const rail = dom.gearRail;
  if (!wrap || !rail) return;

  /* 1) 在驾驶模式条上拖动：上滑 D、下滑 R、向右滑展开 P/R/N/D */
  let railGesture = null;
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('.rail-car')) return; // 车形图标点按展开菜单
    const btn = e.target.closest('button[data-rail]');
    railGesture = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, btnAction: btn ? btn.dataset.rail : null };
    try { rail.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
  });
  rail.addEventListener('pointermove', (e) => {
    if (!railGesture || railGesture.id !== e.pointerId) return;
    const dx = e.clientX - railGesture.x;
    const dy = e.clientY - railGesture.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) railGesture.moved = true;
    rail.classList.toggle('is-swiping-up', railGesture.moved && dy < -18 && Math.abs(dy) > Math.abs(dx));
    rail.classList.toggle('is-swiping-down', railGesture.moved && dy > 18 && Math.abs(dy) > Math.abs(dx));
  });
  const finishRail = (e, cancelled = false) => {
    if (!railGesture || railGesture.id !== e.pointerId) return;
    const g = railGesture; railGesture = null;
    rail.classList.remove('is-swiping-up', 'is-swiping-down');
    try { rail.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
    if (cancelled) return;
    if (!g.moved) {
      /* 指针捕获会把 click 的 target 重定向到轨道本身；点按按钮在这里显式分发。 */
      if (g.btnAction) {
        suppressGearClickUntil = performance.now() + 280;
        handleRailAction(g.btnAction);
      }
      return;
    }
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    suppressGearClickUntil = performance.now() + 420;
    if (Math.abs(dy) >= 24 && Math.abs(dy) >= Math.abs(dx)) {
      if (dy < 0) {
        rail.classList.add('is-flash-up'); setTimeout(() => rail.classList.remove('is-flash-up'), 360);
        setGear('D');
      } else {
        rail.classList.add('is-flash-down'); setTimeout(() => rail.classList.remove('is-flash-down'), 360);
        setGear('R');
      }
    } else if (dx >= 34 && Math.abs(dx) > Math.abs(dy)) {
      openGearMenu();
    }
  };
  rail.addEventListener('pointerup', (e) => finishRail(e, false));
  rail.addEventListener('pointercancel', (e) => finishRail(e, true));

  /* 点击模式条空白处 = 点按进入 P 挡 */
  rail.addEventListener('click', (e) => {
    if (performance.now() < suppressGearClickUntil) return;
    if (e.target.closest('button')) return; // 按钮由全局 click 代理处理
    setGear('P');
  });

  /* 2) 从屏幕左边缘向乘客方向滑出驾驶模式条（2026 换挡交互） */
  let edgeGesture = null;
  dom.screen.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const rect = dom.screen.getBoundingClientRect();
    const localX = (e.clientX - rect.left) / rect.width * dom.screen.offsetWidth;
    if (localX > 16) return;
    if (state.petMode) return;
    edgeGesture = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
  });
  /* 画布上的 OrbitControls 会在 pointerup 时阻止冒泡，因此用捕获阶段监听 window */
  window.addEventListener('pointerup', (e) => {
    if (!edgeGesture || edgeGesture.id !== e.pointerId) return;
    const g = edgeGesture; edgeGesture = null;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (dx >= 46 && dx > Math.abs(dy) * 1.4 && performance.now() - g.t < 10000) {
      suppressGearClickUntil = performance.now() + 380;
      openGearMenu();
      dom.gearRail.classList.add('is-edge-revealed');
      setTimeout(() => dom.gearRail.classList.remove('is-edge-revealed'), 700);
    }
  }, true);
  window.addEventListener('pointercancel', () => { edgeGesture = null; }, true);
}

/* ───────────────────────────── lock / parts ───────────────────────────── */
function flashLightsAnimation(className = 'is-flashing') {
  dom.screen.classList.remove(className);
  void dom.screen.offsetWidth;
  dom.screen.classList.add(className);
  setTimeout(() => dom.screen.classList.remove(className), 1300);
}

function toggleLock(force) {
  if (state.petMode) {
    toast('宠物模式开启中 · 车辆保持锁定，请先关闭宠物模式');
    return;
  }
  const next = typeof force === 'boolean' ? force : !state.locked;
  if (next === state.locked) { toast(next ? '车辆已锁定' : '车辆已解锁'); return; }
  state.locked = next;
  syncAll(); saveState();
  toast(next ? '车辆已锁定 · 后视镜折叠' : '车辆已解锁 · 车门可开启');
}

function toggleSentry() {
  state.sentry = !state.sentry;
  syncAll(); saveState();
  toast(state.sentry ? '哨兵模式已开启 · 车辆周围监控中' : '哨兵模式已关闭');
}

function partMessage(part, open) {
  switch (part) {
    case 'frunkOpen': return open ? '前备箱已打开' : '前备箱已关闭';
    case 'trunkOpen': return open ? '后备箱已打开' : '后备箱已关闭';
    case 'doorsOpen': return open ? '车门已解锁并打开' : '车门已关闭';
    case 'chargePortOpen': return open ? '充电口已打开 · 可连接充电枪' : '充电口已关闭';
    default: return '';
  }
}

function togglePart(part) {
  if (!['frunkOpen', 'trunkOpen', 'doorsOpen', 'chargePortOpen'].includes(part)) return;
  if (state.petMode) { toast('宠物模式开启中，车辆已锁定，无法操作车身部件'); return; }
  if (state.gear !== 'P') { toast(`请先切换到 P 挡再操作${part === 'trunkOpen' ? '后备箱' : part === 'frunkOpen' ? '前备箱' : part === 'doorsOpen' ? '车门' : '充电口'}`); return; }
  let next = !state[part];
  if (part === 'chargePortOpen' && !next && state.charging) {
    state.charging = false;
    toast('充电已停止 · 充电口已关闭');
  } else if (part === 'doorsOpen' && next) {
    state.locked = false;
    if (state.childLock) { /* 儿童锁保留，仅提示 */ }
  }
  state[part] = next;
  if (part === 'doorsOpen' && state.locked) state.locked = false;
  syncAll(); saveState();
  toast(partMessage(part, next));
}

/* ───────────────────────────── camera ───────────────────────────── */
function renderCamera() {
  const layer = dom.cameraOverlay;
  if (!layer) return;
  layer.hidden = !cameraOpen;
  if (!cameraOpen) {
    if (dom.camSides) dom.camSides.hidden = true;
    return;
  }
  layer.dataset.cam = camMode;
  const cams = ASSETS.cameras;
  if (dom.camMainB) dom.camMainB.hidden = camMode !== 'side';
  if (dom.camMainA) {
    const src = camMode === 'rear' ? cams.rear : camMode === 'front' ? cams.front : cams.left;
    if (dom.camMainA.getAttribute('src') !== src) dom.camMainA.src = src;
    dom.camMainA.alt = camMode === 'rear' ? '倒车摄像头画面' : camMode === 'front' ? '前视摄像头画面' : '左侧摄像头画面';
  }
  if (dom.camMainB) {
    if (camMode === 'side' && dom.camMainB.getAttribute('src') !== cams.right) dom.camMainB.src = cams.right;
  }
  $$('#camTabs [data-cam]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.cam === camMode)));
  const showSides = camMode !== 'side' && state.sideCam;
  if(showSides)for(const img of $$('#camSides img[data-src]')){
    img.src=img.dataset.src;
    img.removeAttribute('data-src');
  }
  dom.camSides.hidden = !showSides;
  dom.camSidesToggle.hidden = camMode === 'side';
  dom.camSidesToggle.setAttribute('aria-pressed',String(showSides));
  dom.camSidesToggle.setAttribute('aria-label',showSides?'收起侧视摄像头':'展开侧视摄像头');
  dom.camTitle.textContent = {rear:'后',front:'前',side:'侧'}[camMode];
  cameraMenu(false);
}
function cameraMenu(open) {
  dom.camTitle.setAttribute('aria-expanded',String(open));
  $('.camera-controls').hidden=!open;
}

function openCamera(mode = 'front', opts = {}) {
  if (state.petMode) { toast('宠物模式开启中，无法打开摄像头'); return; }
  if (!['rear', 'front', 'side'].includes(mode)) mode = 'front';
  cameraOpen = true;
  camMode = mode;
  cameraSource = opts.source || 'manual';
  state.sideCam = true;
  closeControls(true); closeTray(true); closeApp(true);
  closePopovers(); closeTempPopover(); hideSuggestions(); closeGearMenu();
  renderCamera();
  syncAll();
}

function closeCamera(silent = false) {
  if (!cameraOpen) return;
  const wasGear = cameraSource === 'gear';
  cameraOpen = false;
  cameraSource = null;
  renderCamera();
  syncAll();
  if (!silent) {
    if (wasGear && state.gear === 'R') toast('已隐藏倒车影像 · 可点击摄像头应用重新打开', 2800);
    else toast('摄像头已关闭');
  }
}

function setCameraMode(mode) {
  if (!['rear', 'front', 'side'].includes(mode)) return;
  camMode = mode;
  renderCamera();
}

function toggleSideCams() {
  if (!cameraOpen || camMode === 'side') return;
  state.sideCam = !state.sideCam;
  renderCamera();

}

/* ───────────────────────────── pet mode ───────────────────────────── */
function updatePetElapsed() {
  if (!dom.petElapsed) return;
  if (!state.petMode) return;
  const sec = Math.max(0, Math.floor((Date.now() - (state.petStart || Date.now())) / 1000));
  dom.petElapsed.textContent = `已开启 ${fmtDur(sec)} · 请勿将宠物独自留在高温车内过久`;
}

function openPetMode() {
  if (state.petMode) return;
  if (state.gear !== 'P') { toast('请先切换到 P 挡，再开启宠物模式'); return; }
  closeControls(true); closeApp(true); closeTray(true);
  cameraOpen = false; cameraSource = null; renderCamera();
  closePopovers(); closeTempPopover(); closeGearMenu(); hideSuggestions();
  state.petPrevLocked = state.locked;
  state.petMode = true;
  state.locked = true;
  state.petStart = Date.now();
  state.petTemp = round1(clampNum(state.petTemp, 15, 28, 21));
  syncAll(); saveState();
  toast(`宠物模式已开启 · 车厢温度保持中（${fmtTemp(state.petTemp)}°C）`, 3000);
}

function closePetMode() {
  if (!state.petMode) return;
  state.petMode = false;
  state.locked = state.petPrevLocked !== false;
  state.petStart = 0;
  syncAll(); saveState();
  toast(state.locked ? '宠物模式已关闭 · 车辆保持锁定' : '宠物模式已关闭 · 车辆已解锁', 2800);
}

function togglePetMode() {
  if (state.petMode) closePetMode(); else openPetMode();
}

function stepPetTemp(delta) {
  if (!state.petMode) return;
  state.petTemp = round1(clamp(state.petTemp + delta, 15, 28));
  syncAll(); saveState();
  toast(`宠物模式温度 ${fmtTemp(state.petTemp)}°C`);
}

/* ───────────────────────────── weather / misc chrome ───────────────────────────── */
function updateSeatBtn(btn, level) {
  if (!btn) return;
  btn.classList.toggle('is-on', level > 0);
  btn.classList.remove('level-1', 'level-2', 'level-3');
  if (level > 0) btn.classList.add(`level-${level}`);
  btn.setAttribute('aria-pressed', String(level > 0));
  btn.setAttribute('aria-label', `座椅加热 ${level > 0 ? `${level} 档` : '关闭'}，点击切换档位`);
  btn.title = `座椅加热：${level > 0 ? `${level} 档` : '关闭'}（点击切换）`;
  btn.dataset.level = String(level);
}

function cycleSeat(side) {
  if (state.petMode) { toast('宠物模式开启中，座椅控制已锁定'); return; }
  if (!['driver', 'passenger'].includes(side)) return;
  state.seatHeat[side] = ((Number(state.seatHeat[side]) || 0) + 1) % 4;
  if (side === 'driver') state.passSeatMode = 'manual';
  syncAll(); saveState();
  toast(`${side === 'driver' ? '主驾' : '副驾'}座椅加热 · ${state.seatHeat[side] === 0 ? '已关闭' : `${state.seatHeat[side]} 档`}`);
}

function togglePassSeatMode() {
  state.passSeatMode = state.passSeatMode === 'auto' ? 'manual' : 'auto';
  syncAll(); saveState();
  toast(state.passSeatMode === 'auto' ? '副驾座椅加热 · 自动模式' : '副驾座椅加热 · 手动模式');
}

function changeVolume(delta) {
  state.volume = Math.round(clamp(state.volume + delta, 0, 10));
  state.muted = state.volume === 0 ? true : false;
  syncAll(); saveState();
  toast(state.muted ? '音量已静音' : `音量 ${state.volume} / 10`);
}

function toggleMute() {
  if (state.volume <= 0 && state.muted) { state.volume = 3; state.muted = false; toast('已取消静音'); }
  else if (state.volume <= 0) { state.volume = 3; state.muted = false; toast('音量 3 / 10'); }
  else { state.muted = !state.muted; toast(state.muted ? '已静音' : `已取消静音 · 音量 ${state.volume} / 10`); }
  syncAll(); saveState();
}

/* ───────────────────────────── temperature ───────────────────────────── */
let ventControl;
const air={
  rear:false, power:true, rearPower:true, rearFan:3, vents:[true,true,true],
  circ:0, wiperHeat:false, parkMode:'off',
  heat:{driver:0,passenger:0},x:[0,0],y:[0,0]
};
function climateAction(id){
  const power=air.rear?'rearPower':'power';
  if(id==='schedule'){closeTempPopover();openControls('schedule');return;}
  if(id==='pet'){closeTempPopover();openPetMode();return;}
  if(['off','hold','camp'].includes(id)){
    if(state.gear!=='P'){toast('请先挂入驻车挡');return;}
    air.parkMode=id;if(id!=='off')air.power=true;
  }
  if(id==='power')air[power]=!air[power];
  if(id==='ac'){state.acOn=!state.acOn;air.power=true;}
  if(id==='front'||id==='rear')air.rear=id==='rear';
  if(id==='auto'||id==='fan'){air[power]=true;state.climateAuto=!state.climateAuto;}
  if(id.startsWith('vent')){
    const i=Number(id.slice(-1));
    air.vents[i]=!air.vents[i];state.climateAuto=false;air.power=true;
  }
  if(id==='driver'||id==='passenger'){
    if(air.rear){air.heat[id]=(air.heat[id]+1)%4;}
    else {state.seatHeat[id]=(state.seatHeat[id]+1)%4;if(id==='passenger')state.passSeatMode='manual';}
  }
  if(id==='wheel')state.wheelHeat=!state.wheelHeat;
  if(id==='wiperHeat')air.wiperHeat=!air.wiperHeat;
  if(id==='defrostRear'||id==='defrostFront')state[id]=!state[id];
  if(id==='plus'||id==='minus'){
    state.climateAuto=false;air[power]=true;
    const delta=id==='plus'?1:-1;
    if(air.rear)air.rearFan=clamp(air.rearFan+delta,1,7);
    else state.fan=clamp(state.fan+delta,1,7);
  }
  if(id==='circulate')air.circ=(air.circ+1)%3;
  syncAll();saveState();
}
function closeTempPopover() {
  if (!dom.tempPopover || dom.tempPopover.hidden) return;
  ventControl?.cancel();
  dom.tempPopover.hidden = true;
  dom.driverTempBtn.classList.remove('is-controlling');
  dom.passengerTempBtn.classList.remove('is-controlling');
  dom.driverTempBtn.setAttribute('aria-expanded', 'false');
  dom.passengerTempBtn.setAttribute('aria-expanded', 'false');
}

function openTempPopover(side, compact=false) {
  compact=compact||state.gear==='R'||cameraOpen;
  if (state.petMode) { toast('宠物模式中请使用宠物模式温度按钮'); return; }
  const sameButton = !dom.tempPopover.hidden && tempPopSide === (state.tempSplit ? side : 'driver');
  if(sameButton&&!compact&&dom.tempPopover.classList.contains('full-ac')){closeTempPopover();return;}
  if(!compact){
    closeApp(true);closeControls(true);closeTray(true);
    air.rear=false;
  }
  if(compact)ventControl?.cancel();
  dom.airPanel.hidden=compact;
  dom.tempAdjust.hidden=!compact;
  dom.tempPopover.classList.toggle('full-ac',!compact);
  closePopovers(); closeGearMenu(); hideSuggestions();
  tempPopSide = state.tempSplit ? side : 'driver';
  dom.tempPopover.hidden = false;
  dom.driverTempBtn.setAttribute('aria-expanded', String(tempPopSide === 'driver'));
  dom.passengerTempBtn.setAttribute('aria-expanded', String(tempPopSide === 'passenger' && state.tempSplit));
  syncTempPopover();
}

function syncTempPopover() {
  if (!dom.tempPopover || dom.tempPopover.hidden) return;
  if(!dom.airPanel.hidden){
    ventControl?.render(state);
    return;
  }
  const split = state.tempSplit;
  const side = split ? tempPopSide : 'driver';
  const value = split ? state[side === 'passenger' ? 'passengerTemp' : 'driverTemp'] : state.driverTemp;
  dom.tempPopTitle.textContent = split ? (side === 'passenger' ? '副驾温度' : '主驾温度') : '座舱温度';
  dom.tempPopBig.textContent = fmtTemp(value);
  dom.splitTempLabel.textContent = split ? '合并' : '拆分';
  dom.splitTempSub.textContent = split ? '恢复主副驾同步' : '主副驾独立调温';
  dom.splitTempBtn.setAttribute('aria-pressed', String(split));
  dom.climateAutoLabel.textContent = state.climateAuto ? '自动' : '手动';
  dom.climateAutoSub.textContent = state.climateAuto ? '座舱自动恒温' : '手动风量';
  dom.climateAutoBtn.setAttribute('aria-pressed', String(state.climateAuto));
  dom.tempPopHint.textContent = split
    ? '已拆分：左右箭头分别调节主驾与副驾温度；再次点击可合并。'
    : '点击“拆分”后，主驾与副驾可独立设定温度。';
}

function adjustTemperature(side, delta) {
  if (state.petMode) { toast('宠物模式中请使用宠物模式温度按钮'); return; }
  const targetSide = side === 'passenger' ? 'passenger' : 'driver';
  let base;
  if (!state.tempSplit) base = state.driverTemp;
  else base = state[targetSide === 'passenger' ? 'passengerTemp' : 'driverTemp'];
  const next = round1(clamp(base + delta, 15, 28));
  if (next === base) { toast(`温度已${delta < 0 ? '降至最低 15.0°C' : '升至最高 28.0°C'}`); return; }
  state[targetSide === 'passenger' ? 'passengerTemp' : 'driverTemp'] = next;
  if (!state.tempSplit) {
    state.driverTemp = next;
    state.passengerTemp = next;
  }
  syncAll(); saveState();
  const sideForPop = state.tempSplit ? targetSide : 'driver';
  if (!dom.tempPopover.hidden) syncTempPopover();
  const btn = sideForPop === 'passenger' ? dom.passengerTempBtn : dom.driverTempBtn;
  if (btn) { btn.classList.remove('is-bump'); void btn.offsetWidth; btn.classList.add('is-bump'); setTimeout(() => btn.classList.remove('is-bump'), 380); }
  if(dom.tempPopover.hidden)openTempPopover(targetSide,true);
}

function toggleTempSplit() {
  state.tempSplit = !state.tempSplit;
  if (!state.tempSplit) {
    state.passengerTemp = state.driverTemp;
    tempPopSide = 'driver';
  }
  syncAll(); saveState();
  toast(state.tempSplit ? '温度已拆分 · 主副驾可独立调温' : '温度已合并 · 主副驾同步调温');
}

function toggleClimateAuto() {
  state.climateAuto = !state.climateAuto;
  syncAll(); saveState();
  toast(state.climateAuto ? '空调已切换为自动' : '空调已切换为手动');
}

/* ───────────────────────────── media ───────────────────────────── */
function currentTrack() { return TRACKS[clamp(media.index, 0, TRACKS.length - 1)] || TRACKS[0]; }

function syncMediaChrome() {
  const t = currentTrack();
  dom.mediaSourceBtn.innerHTML=trackInfo(t,mediaSource);
  dom.mediaSourceBtn.setAttribute('aria-label','展开播放器 · '+t.title);
  dom.miniTransport.innerHTML=transport(media.playing);
  updateMediaProgressDom();
}

function togglePlay(force) {
  if (media.index < 0 || media.index >= TRACKS.length) media.index = 0;
  const next = typeof force === 'boolean' ? force : !media.playing;
  if (next === media.playing) return;
  media.playing = next;
  syncAll();
  if (appOpen === 'media') renderApp();
  toast(media.playing ? `正在播放：${currentTrack().title}` : `已暂停：${currentTrack().title}`);
}

function selectTrack(idx, { autoplay = true, fromQueue = false } = {}) {
  if (!Number.isFinite(+idx)) return;
  const i = clamp(Math.round(+idx), 0, TRACKS.length - 1);
  if (i !== media.index) { media.index = i; media.progress = 0; state.trackIndex = i; }
  media.playing = autoplay;
  syncAll(); saveState();
  if (appOpen === 'media') renderApp();
  if (!fromQueue) toast(`${autoplay ? '正在播放' : '已选择'}：${currentTrack().title}`);
}

function nextTrack(auto = false) {
  const len = TRACKS.length;
  if (auto && state.repeat === 'one') { media.progress = 0; updateMediaProgressDom(); return; }
  let idx;
  if (state.shuffle) {
    idx = len > 1 ? (media.index + 1 + Math.floor(Math.random() * (len - 1))) % len : 0;
  } else idx = (media.index + 1) % len;
  media.index = idx; state.trackIndex = idx; media.progress = 0; media.playing = true;
  syncAll(); saveState();
  if (appOpen === 'media') renderApp();
  if (!auto) toast(`下一曲：${currentTrack().title}`);
}

function prevTrack() {
  if (media.progress > 3) { media.progress = 0; updateMediaProgressDom(); if (appOpen === 'media') renderApp(); return; }
  const len = TRACKS.length;
  media.index = (media.index - 1 + len) % len;
  state.trackIndex = media.index; media.progress = 0; media.playing = true;
  syncAll(); saveState();
  if (appOpen === 'media') renderApp();
  toast(`上一曲：${currentTrack().title}`);
}

function mediaTick() {
  if (!media.playing) return;
  const t = currentTrack();
  media.progress += 0.25;
  if (media.progress >= t.duration) {
    if (state.repeat === 'all' || state.repeat === 'one' || state.shuffle) nextTrack(true);
    else if (media.index < TRACKS.length - 1) nextTrack(true);
    else { media.playing = false; media.progress = t.duration; syncAll(); if (appOpen === 'media') renderApp(); }
    return;
  }
  updateMediaProgressDom();
}

function updateMediaProgressDom() {
  const t = currentTrack();
  const played=Math.min(100,100*media.progress/t.duration)+'%';
  dom.miniProgress.style.width=played;
  if (appOpen !== 'media') return;
  const range = $('#mediaProgress');
  if(range){
    range.value=String(Math.min(media.progress,t.duration));
    range.style.setProperty('--played',played);
    range.setAttribute('aria-valuetext',fmtDur(media.progress)+' / '+fmtDur(t.duration));
  }
  const cur = $('#mediaCur');
  if (cur) cur.textContent = fmtDur(media.progress);
}

function toggleShuffle() {
  state.shuffle = !state.shuffle;
  saveState(); if (appOpen === 'media') renderApp();
  toast(state.shuffle ? '随机播放已开启' : '随机播放已关闭');
}

function cycleRepeat() {
  state.repeat = state.repeat === 'off' ? 'all' : state.repeat === 'all' ? 'one' : 'off';
  saveState(); if (appOpen === 'media') renderApp();
  toast(state.repeat === 'off' ? '循环播放已关闭' : state.repeat === 'all' ? '列表循环' : '单曲循环');
}

/* ───────────────────────────── controls panel ───────────────────────────── */
function renderControlsNav() {
  if (!dom.controlsNav) return;
  dom.controlsNav.innerHTML = CTRL_CATS.map((c) => `<button type="button" class="ctrl-nav-btn${c.id === activeCat ? ' active' : ''}" data-cat="${c.id}" aria-current="${c.id === activeCat ? 'page' : 'false'}">${ico(c.icon)}<span>${c.label}</span></button>`).join('');
}

function controlsHtml() {
  switch (activeCat) {
    case 'charging': return chargingControlsHtml(state);
    case 'quick': return quickControlsHtml(state);
    default: return sectionHtml(activeCat,state);
  }
}

function setCtrlCategory(cat) {
  if (!CTRL_CATS.some((c) => c.id === cat)) return;
  activeCat = cat;
  dom.controlsSearch.value = '';
  controlsFilterWanted = '';
  renderControlsNav();
  renderControls();
  dom.controlsContent.scrollTop = 0;
}

const searchKeys={
  quick:'灯光 雨刷 雨刮器 亮度 后视镜 方向盘 手套箱 空挡 洗车 哨兵',
  dynamics:'加速模式 转向重量 驾驶 能量回收制动 停止模式 脱困起步 缓行 保持', lights:'氛围灯 远光大灯 灯光 车顶灯 近光灯',
  locks:'儿童锁 车窗锁 锁车 解锁 闪灯 前备箱 后备箱 充电口', charging:'电量 电流 上限 阈值 充电口',
  climate:'宠物 气候 空调 温度 风量 除霜 加热', schedule:'预约充电 预设温度 时间',
  seats:'主驾 副驾 方向盘加热', display:'地图 显示模式 日间 夜间 白天 亮度 车漆 颜色 时间 视角',
  safety:'行车记录仪 哨兵 宠物 离车上锁', service:'洗车 胎压 车门 前备箱 后备箱 视角',
  assist:'巡航 盲区 摄像头 自动转向 防撞 前撞 车道', software:'版本 车型 里程表 系统', voice:'导航 音量 消息'
};
function filterControls(term) {
  controlsFilterWanted=term.trim().toLowerCase();
  renderControls();
  dom.controlsContent.scrollTop=0;
}
function syncBrightness(){
  dom.screen.style.filter=state.brightness===100?'':'brightness('+(.55+state.brightness*.0045)+')';
}
function applyMapDisplay(){
  const h=new Date().getHours();
  const dark=state.displayMode==='自动'?h<6||h>=19:state.displayMode==='夜间';
  const theme=dark?'night':'day';
  if(dom.screen.dataset.theme!==theme)dom.screen.dataset.theme=theme;
  if(roadMap.theme!==theme)roadMap.setTheme(theme);
}
function renderControls() {
  if (!dom.controlsContent) return;
  dom.settingsProfile.textContent=state.profile;
  if(controlsFilterWanted){
    const matches=CTRL_CATS.filter(c=>(c.label+' '+searchKeys[c.id]).includes(controlsFilterWanted));
    dom.controlsContent.innerHTML=matches.map(c=>'<button type="button" class="ctrl-nav-btn result-cn" data-cat="'+c.id+'">'+ico(c.icon)+c.label+'</button>').join('')||
      '<div class="ctrl-empty">未找到相关的设置</div>';
    return;
  }
  dom.controlsContent.innerHTML = controlsHtml();
  const limit = $('#ctrlChargeLimit');
  if (limit) {
    const out = $('#ctrlChargeLimitOut');
    limit.addEventListener('input', () => {
      state.chargeLimit = Math.round(clamp(+limit.value, 50, 100));
      limit.value=state.chargeLimit;
      out.value=state.chargeLimit+'%';
      if(state.battery>=state.chargeLimit)state.charging=false;
    });
    limit.addEventListener('change', () => {saveState();syncAll();});
  }
  const bright=dom.brightness;
  if(bright){
    bright.addEventListener('input',()=>{
      state.brightness=+bright.value;
      state.autoBrightness=false;
      bright.style.setProperty('--light',bright.value+'%');
      $('.auto-bright button').setAttribute('aria-pressed','false');
      syncBrightness();
    });
    bright.addEventListener('change',saveState);
  }
  dom.scheduleTime?.addEventListener('change',e=>{
    if(!e.target.value){e.target.value=state.scheduleTime;return;}
    state.scheduleTime=e.target.value;
    saveState();
  });
  const neutral=$('[data-ctrl="neutral"]');
  if(neutral){
    let hold;
    const cancel=()=>clearTimeout(hold);
    neutral.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      cancel();
      hold=setTimeout(()=>{if(neutral.isConnected&&controlsOpen)setGear('N');},750);
    });
    ['pointerup','pointercancel','pointerleave'].forEach(type=>neutral.addEventListener(type,cancel));
  }
}

function openControls(cat = 'quick') {
  setWide(false);
  if (state.petMode) { toast('宠物模式开启中，请先关闭宠物模式'); return; }
  closeTray(true);
  if (appOpen) closeApp(true);
  closeCamera(false);
  closePopovers(); closeTempPopover(); closeGearMenu(); hideSuggestions();
  const allowed = CTRL_CATS.some((c) => c.id === cat) ? cat : 'quick';
  activeCat = allowed;
  controlsOpen = true;
  controlsFilterWanted = '';
  dom.controlsSearch.value = '';
  dom.controlsOverlay.hidden = false;
  dom.screen.dataset.sheet = 'controls';
  renderControlsNav();
  renderControls();
  dom.controlsContent.scrollTop = 0;
}

function closeControls(silent = false) {
  if (!controlsOpen && dom.controlsOverlay.hidden) return;
  controlsOpen = false;
  dom.controlsOverlay.hidden = true;
  if (dom.screen.dataset.sheet === 'controls') dom.screen.dataset.sheet = 'none';
  if (dom.controlsSearch) dom.controlsSearch.value = '';
  controlsFilterWanted = '';
  if (!silent) dom.dockCarBtn.focus({ preventScroll: true });
}

function toggleControls() {
  if (controlsOpen) closeControls(); else openControls(controlsOpen ? activeCat : 'quick');
}

function setSetting(key, value) {
  if(['wiper','paint','assist','displayMode','lowBattery','acceleration'].includes(key)){
    state[key]=value;
    if(key==='displayMode')applyMapDisplay();
    syncAll();saveState();
  } else if (key === 'lights') {
    state.lights = value; syncAll(); saveState();
    toast(`车灯已切换为：${LIGHT_LABEL[value] || value}`);
  } else if (key === 'steer') {
    state.steer = value; syncAll(); saveState(); toast(`转向重量：${STEER_LABEL[value] || value}`);
  } else if (key === 'regen') {
    state.regen = value; syncAll(); saveState(); toast(`能量回收：${REGEN_LABEL[value] || value}`);
  } else if (key === 'stopMode') {
    state.stopMode = value; syncAll(); saveState(); toast(`停止模式：${STOP_LABEL[value] || value}`);
  }
}

const FLAG_META = {
  sentry: { label: '哨兵模式', on: '已开启', off: '已关闭' },
  ambientOn: { label: '环舱氛围灯', on: '已开启', off: '已关闭' },
  domeLight: { label: '车顶灯', on: '已开启', off: '已关闭' },
  autoHighBeam: { label: '自动远光灯', on: '已开启', off: '已关闭' },
  childLock: { label: '儿童锁', on: '已开启', off: '已关闭' },
  windowLock: { label: '车窗锁', on: '已开启', off: '已关闭' },
  mirrorsFolded: { label: '后视镜', on: '已折叠', off: '已展开' },
  acOn: { label: 'A/C 制冷', on: '已开启', off: '已关闭' },
  defrostFront: { label: '前挡除霜', on: '已开启', off: '已关闭' },
  defrostRear: { label: '后挡除霜', on: '已开启', off: '已关闭' },
  climateAuto: { label: '空调自动', on: '已开启', off: '已切换为手动' },
  tempSplit: { label: '温度', on: '已拆分', off: '已合并' },
};

function toggleFlag(key) {
  if (key === 'sentry') { toggleSentry(); return; }
  if (key === 'climateAuto') { toggleClimateAuto(); return; }
  if (key === 'tempSplit') { toggleTempSplit(); return; }
  if(['autoBrightness','wheelHeat','gloveOpen','recording','wash','blindSpot','collisionWarn',
       'blendBraking','slipStart','laneGuard','scheduled','time24','precondition','voiceNav','messageRead','walkAwayLock'].includes(key)){
    state[key]=!state[key];
    if(key==='autoBrightness'&&state.autoBrightness){state.brightness=100;syncBrightness();}
    syncAll();saveState();return;
  }
  if (!(key in FLAG_META)) return;
  state[key] = !state[key];
  if (key === 'childLock' || key === 'windowLock') { /* purely UI state */ }
  syncAll(); saveState();
  const m = FLAG_META[key];
  toast(`${m.label}${state[key] ? m.on : m.off}`);
}

function handleCtrl(el) {
  const act = el.dataset.ctrl;
  switch (act) {
    case 'lock': toggleLock(); break;
    case 'part': togglePart(el.dataset.value); break;
    case 'pet': closeControls(true); togglePetMode(); break;
    case 'toggle': toggleFlag(el.dataset.value); break;
    case 'go-cat': setCtrlCategory(el.dataset.value); break;
    case 'set': setSetting(el.dataset.key, el.dataset.value); break;
    case 'seat': cycleSeat(el.dataset.value); break;
    case 'stepCN': {
      const bounds={amps:[5,16],lowThreshold:[5,30],volume:[0,10]};
      const key=el.dataset.key;
      if(bounds[key])state[key]=clamp(state[key]+Number(el.dataset.value),...bounds[key]);
      syncAll();saveState();break;
    }
    case 'adjust': toast((el.dataset.value==='steer'?'方向盘':'后视镜')+'调节需要车内滚轮');break;
    case 'neutral': if(state.gear!=='N')toast('长按切换至空挡');break;
    case 'tyres': closeControls();showHomeCard(2);break;
    case 'fan-step': state.fan = Math.round(clamp(state.fan + Number(el.dataset.value || 0), 1, 7)); syncAll(); saveState(); toast(`风量 ${state.fan} 档`); break;
    case 'temp-step': adjustTemperature(el.dataset.side || 'driver', Number(el.dataset.value)); break;
    case 'reset-view': resetVehicleView(); break;
    case 'find': flashLightsAnimation('is-flashing'); toast('车辆已鸣笛并闪烁双闪'); break;
    case 'charge-toggle': toggleCharging(); break;
    case 'go-charging': closeControls(true); openApp('charging'); break;
    default: break;
  }
}

function toggleCharging(force) {
  if (state.petMode) { toast('宠物模式开启中，无法开始充电'); return; }
  if (state.gear !== 'P') { toast('请先切换到 P 挡再开始充电'); return; }
  const start = typeof force === 'boolean' ? force : !state.charging;
  if (start) {
    if (state.battery >= state.chargeLimit) { toast(`电量已达到充电上限 ${state.chargeLimit}%`); return; }
    state.chargePortOpen = true;
    state.charging = true;
    syncAll(); saveState();
    toast('已开始充电 · 电量将充至设定上限');
  } else {
    state.charging = false;
    syncAll(); saveState();
    toast('已停止充电');
  }
  if (appOpen === 'charging') renderApp();
  if (controlsOpen) renderControls();
}

function chargeTick() {
  if (!state.charging) return;
  if (state.petMode || state.gear !== 'P' || state.battery>=state.chargeLimit) { state.charging = false; saveState(); syncAll(); return; }
  state.battery = Math.min(state.chargeLimit, Math.round((state.battery + 0.8) * 10) / 10);
  let done = false;
  if (state.battery >= state.chargeLimit) { state.battery = state.chargeLimit; state.charging = false; done = true; }
  saveState();
  syncAll();
  if (done) toast(`已充至充电上限 ${state.chargeLimit}%`);
  if (appOpen === 'charging') renderApp();
}

/* ───────────────────────────── tray (app launcher) ───────────────────────────── */
const dockKey=STORAGE_KEY+'.dock';
let customizing=false;
const trayTools=[
  ['defrostFront','前除霜','windshield'],['defrostRear','后除霜','rearDefog'],
  ['seat','左侧座椅','seatHeat'],['wheel','方向盘加热','heatedWheel'],
  ['temp','温度','fanCN'],['wiper','雨刮器','wiperCN']
];
let dockOrder=dockItems.map(([id])=>id);
try{
  const saved=JSON.parse(localStorage.getItem(dockKey));
  if(Array.isArray(saved)&&saved[4]==='apps'&&saved.length===7&&new Set(saved).size===7&&saved.every(id=>id==='apps'||APPS.some(app=>app.id===id)))dockOrder=saved;
}catch{}
let slot,wideAppearance=false;
function renderDock(){
  // In the full-car reference the map moves into the corner and the rear
  // screen takes its shortcut. Keep the owner's customized order intact.
  const original=dockOrder.every((id,i)=>id===dockItems[i][0]);
  dom.dockApps.classList.toggle('default-order',original);
  const wideDefault=wideAppearance&&original;
  dom.dockApps.innerHTML=dockOrder.map((item,i)=>{
    const id=wideDefault && item==='nav'?'rear':item;
    const entry=APPS.find(a=>a.id===id);
    const title=entry?.name||'应用程序';
    const glyph=entry?.icon||'appsCN';
    return `<button class="dock-app" type="button" data-slot="${i}" data-app="${id}" title="${title}" aria-label="${title}">${ico(glyph)}</button>`;
  }).join('');
  dockSync();
}
function customizeDock(id){
  if(id==='apps'){closeTray();return;}
  if(!slot){
    slot=id;
    toast('现在点按底栏中要替换的应用');
    renderTray();
    return;
  }
  const i=dockOrder.indexOf(id),j=dockOrder.indexOf(slot);
  if(i<0) {slot=id;renderTray();return;}
  if(j>=0)dockOrder[j]=id;
  dockOrder[i]=slot;slot=null;
  try{localStorage.setItem(dockKey,JSON.stringify(dockOrder));}catch{}
  renderDock();renderTray();toast('已更新底栏');
}
function renderTray() {
  dom.customApps.setAttribute('aria-pressed',String(customizing));
  dom.customApps.textContent=customizing?'完成':'自定义';
  dom.trayTools.innerHTML=trayTools.map(([id,title,glyph])=>{
    const enabled=id==='seat'?state.seatHeat.driver>0:id==='wheel'?!!state.wheelHeat:id==='wiper'?state.wiper&&state.wiper!=='off':state[id];
    return `<button type="button" data-tool="${id}" aria-pressed="${!!enabled}">${ico(glyph)}<span>${title}</span></button>`;
  }).join('');
  dom.appGrid.innerHTML=APPS.map(({id,name,icon})=>
    `<button type="button" class="app-item${slot===id?' picked':''}" data-app="${id}" aria-label="${name}">
       ${ico(icon)}<span>${name}</span>
     </button>`).join('');
}

function trayAction(id) {
  if(id==='seat')cycleSeat('driver');
  else if(id==='temp'){closeTray(true);openTempPopover('driver');}
  else if(id==='wiper'){closeTray(true);openControls('quick');}
  else if(id==='wheel'){state.wheelHeat=!state.wheelHeat;renderTray();saveState();}
  else toggleFlag(id);
}

function openTray() {
  if (state.petMode) { toast('宠物模式开启中，请先关闭宠物模式'); return; }
  if (controlsOpen) closeControls(true);
  if (appOpen) closeApp(true);
  closePopovers(); closeTempPopover(); closeGearMenu(); hideSuggestions();
  trayOpen = true;
  dom.trayScrim.hidden = false;
  dom.traySheet.hidden = false;
  dom.screen.dataset.sheet = 'tray';
  renderTray();
}

function closeTray(silent = false) {
  if (!trayOpen && dom.traySheet.hidden) return;
  trayOpen = false;customizing=false;slot=null;
  dom.trayScrim.hidden = true;
  dom.traySheet.hidden = true;
  if (dom.screen.dataset.sheet === 'tray') dom.screen.dataset.sheet = 'none';
  if (!silent) dom.dockApps.querySelector('[data-app=apps]')?.focus({ preventScroll: true });
}

function toggleTray() {
  if (trayOpen) closeTray(); else openTray();
}

/* ───────────────────────────── app sheet (media / charging / phone / calendar) ───────────────────────────── */
function closeApp(silent = false) {
  if (!appOpen && dom.appOverlay.hidden) return;
  appOpen = null;
  dom.appOverlay.hidden = true;
  if (dom.screen.dataset.sheet === 'app') dom.screen.dataset.sheet = 'none';
  setTimeout(()=>{if(!appOpen&&dom.appBody)dom.appBody.replaceChildren();},270);
  if (!silent) { /* focus handled by opener */ }
}

const library=musicBrowser();
function handleMusicAction(a){
  if(a==='play')togglePlay();
  else if(a==='prev')prevTrack();
  else if(a==='next')nextTrack(false);
  else if(a==='shuffle')toggleShuffle();
  else if(a==='repeat')cycleRepeat();
  else if(a==='like'){library.like(media.index);renderApp();}
}

function chargingAppHtml() {
  const remainingRange = rangeKm(state);
  const remainingMin = state.charging ? Math.max(1, Math.ceil((state.chargeLimit - state.battery) / 0.8 * 0.9 / 60)) : null;
  const status = state.charging ? '充电中' : state.battery >= state.chargeLimit ? '已充至上限' : '未在充电';
  return `
    <div class="charge-hero">
      <div class="charge-card${state.charging ? ' is-charging' : ''}">
        <div class="ch-top"><span>当前电量</span><span>${ico('chargeBolt')} ${state.chargePortOpen ? '充电口已打开' : '充电口已关闭'}</span></div>
        <div class="ch-big"><strong>${Math.round(state.battery)}</strong><span>%</span></div>
        <div class="ch-sub"><i class="ch-dot"></i><span>${status} · 预计续航 ${remainingRange} km</span></div>
      </div>
      <div class="charge-side">
        <div class="charge-info"><div><b>充电上限 · ${state.chargeLimit}%</b><small>约 ${rangeKm(state,state.chargeLimit)} km · ${state.charging && remainingMin !== null ? `预计 ${remainingMin} 分钟充满（演示）` : '可在控制面板中调整'}</small></div>${ico('battery')}</div>
        <div class="charge-info"><div><b>${ico('chargePort')} 充电口</b><small>${state.chargePortOpen ? '已打开，可连接充电枪' : '已关闭'}</small></div><button type="button" class="ctrl-pill" data-charge-act="port">${state.chargePortOpen ? '关闭' : '打开'}</button></div>
        <div class="charge-info"><div><b>${ico('clock')} 演示充电</b><small>每 0.9 秒约充电 0.8%，达上限自动停止</small></div></div>
        <div class="charge-actions">
          <button type="button" class="charge-btn primary${state.charging ? ' is-stop' : ''}" data-charge-act="toggle">${state.charging ? '停止充电' : '开始充电'}</button>
          <button type="button" class="charge-btn" data-charge-act="settings">上限设置</button>
        </div>
      </div>
    </div>
    <p class="charge-note">充电为本地界面模拟，不会与真实车辆或充电网络通信。${state.battery >= state.chargeLimit ? '当前电量已达到设定的充电上限。' : ''}</p>`;
}

function phoneAppHtml() {
  const p=driver(state);
  if (callState) {
    const c=contacts(state).find(x=>x.id===callState.contactId);
    const sec = Math.floor((Date.now() - callState.startedAt) / 1000);
    const status = callState.connected ? '通话中' : '正在呼叫…';
    return `
      <div class="phone-hero">
        <div class="phone-avatar">${ico('user')}</div>
        <h3>${esc(c.name)}</h3>
        <p>${callState.connected ? '蓝牙免提通话 · 车厢音响' : '正在通过车载蓝牙呼叫'} · ${esc(status)} <span id="callTimer">${callState.connected ? fmtDur(sec) : ''}</span></p>
        <button type="button" class="call-btn hang" data-call-act="hangup" aria-label="挂断电话">${ico('hangup')} 挂断</button>
      </div>
      <p class="charge-note">演示通话：接通后计时会继续；点击挂断结束通话。</p>`;
  }
  const connected=state.bluetooth&&p.device===0;
  return `
    <div class="phone-overview">
      <img class="driver-photo" src="${portraitUrl(p.avatar)}" alt="">
      <div><strong>${esc(p.name)}</strong><small>${esc(p.phone)}${p.number?' · '+esc(p.number):''}</small></div>
      <button type="button" data-manage="devices">手机设置</button>
    </div>
    <div class="phone-hero phone-history">
      <span class="app-eyebrow">${!state.bluetooth?'蓝牙已关闭':connected?'蓝牙已连接 · '+esc(p.phone):'仅媒体音频 · '+esc(pairedDevice(p))}</span>
      <div class="phone-actions"><h3>通讯录</h3><button type="button" data-manage="contacts">管理联系人</button></div>
      <p>${connected?'点击联系人发起模拟通话':'连接手机蓝牙后即可模拟通话'}</p>
    </div>
    ${connected?'':`<button type="button" class="pair-phone" data-pop-act="set-device" data-index="0">连接 ${esc(p.phone)}</button>`}
    <div class="phone-list">
      ${!p.contacts.length?'<p class="charge-note">暂无联系人，点击「管理联系人」添加。</p>':''}
      ${p.contacts.map(c=>`<button type="button" class="phone-row" ${connected?'':'disabled'} data-call="${c.id}" aria-label="呼叫 ${esc(c.name)}">
        <span class="phone-row-av">${esc(c.initial)}</span>
        <span class="phone-row-copy"><b>${esc(c.name)}</b><small>${c.note?esc(c.note)+' · ':''}${esc(c.phone)}</small></span>
        ${ico('phone')}
      </button>`).join('')}
    </div>
    <p class="charge-note">电话功能为本地演示，不会真的拨打电话或访问通讯录。</p>`;
}

function calendarAppHtml() {
  const d = new Date();
  const week = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][d.getDay()];
  return `
    <div class="cal-day">
      <div class="cal-date">${d.getDate()}</div>
      <div class="cal-copy"><b>${d.getMonth() + 1} 月 · ${week}</b><small>${d.getFullYear()} 年 · 今日 ${CALENDAR_EVENTS.length} 项日程</small></div>
    </div>
    <div class="cal-list">
      ${CALENDAR_EVENTS.map((ev, i) => `<button type="button" class="cal-event${ev.color === 'amber' ? ' is-warm' : ev.color === 'teal' ? ' is-green' : ''}" data-event="${i}" aria-label="${esc(ev.time)} ${esc(ev.title)}，点击规划路线">
        <span class="cal-time">${esc(ev.time)}<br><small style="font-size:10px;font-weight:500;color:#9a9ea5">${esc(ev.end || '')}</small></span>
        <span class="cal-bar" aria-hidden="true"></span>
        <span class="cal-copy"><b>${esc(ev.title)}</b><small>${esc(ev[roadMap.city]||'尚未设置地点')} · ${esc(ev.note || '')}</small></span>
        <span class="cal-go" aria-hidden="true">${ico('arrowRight')}</span>
      </button>`).join('')}
    </div>
    <p class="charge-note">点击任意日程可载入对应的模拟目的地并生成路线卡片；日历为本地演示数据。</p>`;
}

const appView={energy:0,rated:0,lock:false,speaker:false};
function rearAction(k){
  if(k==='lock')appView.lock=!appView.lock;
  else if(k.endsWith('Spk'))appView.speaker=k==='rearSpk';
  else if(appView.lock){toast('后显示屏已锁定');return;}
  else if(k==='power')air.rearPower=!air.rearPower;
  else if(k==='more'||k==='less'){
    air.rearFan=clamp(air.rearFan+(k==='more'?1:-1),1,7);
    air.rearPower=true;
  }else if(k==='climate'||k==='seat'){
    closeApp(true);openTempPopover('driver');air.rear=true;syncTempPopover();return;
  }else if(k==='music'){launchApp('qq');return;}
  else if(k==='video'||k==='arcade'){toast('此应用未接入在线服务');return;}
  else if(k==='control'){openControls('display');return;}
  else if(k==='volUp'||k==='volDown')changeVolume(k==='volUp'?1:-1);
  else if(k==='mute')toggleMute();
  else if(/^(top|down)[01]$/.test(k))appView[k]=!appView[k];
  if(appOpen==='rear')renderApp();
}
function renderApp() {
  if (!dom.appOverlay) return;
  if (!appOpen) { dom.appOverlay.hidden = true; return; }
  dom.appOverlay.hidden = false;
  dom.screen.dataset.sheet = 'app';
  if(['rear','energy','media'].includes(appOpen))dom.appOverlay.dataset.view=appOpen;
  else delete dom.appOverlay.dataset.view;
  if(appOpen==='energy'||appOpen==='rear'){
    dom.appEyebrow.textContent='';dom.appTitle.textContent=appOpen==='energy'?'能量':'后屏幕';
    dom.appBody.innerHTML=appOpen==='energy'?energyPage(appView,roadMap.located?'nearby':roadMap.city,state):rearPage(appView,air,formatClock(),WEATHER_VIEW.temp,state);
  }else if (appOpen === 'media') {
    dom.appEyebrow.textContent = ''; dom.appTitle.textContent = mediaSource==='qq'?'QQ 音乐':'网易云音乐';
    library.draw(dom.appBody,media,state,mediaSource);
  } else if (appOpen === 'charging') {
    dom.appEyebrow.textContent = ''; dom.appTitle.textContent = '充电';
    dom.appBody.innerHTML = chargingAppHtml();
  } else if (appOpen === 'phone') {
    dom.appEyebrow.textContent = ''; dom.appTitle.textContent = '电话';
    dom.appBody.innerHTML = phoneAppHtml();
  } else if (appOpen === 'calendar') {
    dom.appEyebrow.textContent = ''; dom.appTitle.textContent = '日历';
    dom.appBody.innerHTML = calendarAppHtml();
  } else {
    closeApp(true);
  }
}

function openApp(name) {
  setWide(false);
  if (!['media', 'charging', 'phone', 'calendar','rear','energy'].includes(name)) return;
  if (state.petMode) { toast('宠物模式开启中，请先关闭宠物模式'); return; }
  if (cameraOpen) closeCamera(true);
  if (controlsOpen) closeControls(true);
  if (trayOpen) closeTray(true);
  closePopovers(); closeTempPopover(); closeGearMenu(); hideSuggestions();
  if(name==='media')library.reset();
  appOpen = name;
  dom.appOverlay.style.removeProperty('--sheet-exit');
  dom.appBody.scrollTop=0;
  dom.appOverlay.hidden = false;
  dom.screen.dataset.sheet = 'app';
  renderApp();
}

function launchApp(id) {
  if (state.petMode && id !== 'pet') { toast('宠物模式开启中，请先关闭宠物模式'); return; }
  if(id!=='apps')setWide(false);

  switch (id) {
    case 'nav':
      if(cameraOpen)closeCamera(true);
      closeTray(true);closeApp(true);closeControls(true);hideSuggestions();closePopovers();
      if(routeState)endRoute('');
      else roadMap?.reset();
      break;
    case 'bluetooth':
      closeApp(true);closeControls(true);closeTray(true);
      openPopover('btPop');break;
    case 'qq':
    case 'cloud':
      if(appOpen==='media'&&mediaSource===id){closeApp();break;}
      mediaSource=id;openApp('media');dockSync();
      break;
    case 'media':
      openApp('media');
      toast('媒体 · 本地演示歌单');
      break;
    case 'spotify':
      openApp('media');
      toast('Spotify · 已切换至媒体播放器');
      break;
    case 'music':
      openApp('media');
      break;
    case 'radio':
      openApp('media');
      toast('电台与音频 · 媒体播放器');
      break;
    case 'camera':
      closeTray(true);
      if (cameraOpen) closeCamera(false);
      else openCamera(state.gear === 'R' ? 'rear' : 'front', { source: 'manual' });
      break;
    case 'pet':
      closeTray(true);
      if (!state.petMode) openPetMode();
      break;
    case 'settings':
      closeTray(true);
      openControls('quick');
      break;
    case 'charging':
      openApp('charging');
      break;
    case 'apps':
      if (trayOpen) closeTray(); else openTray();
      break;
    case 'phone':
      if(appOpen==='phone')closeApp();else openApp('phone');
      break;
    case 'calendar':
      openApp('calendar');
      break;
    case 'energy':
      if(appOpen===id)closeApp();else openApp(id);break;
    case 'recorder':
      closeTray(true);openCamera('front',{source:'manual'});break;
    case 'child':
      closeTray(true);openControls('locks');break;
    case 'rear':
      if(appOpen===id)closeApp();else openApp(id);break;

    case 'guide':
      closeTray(true);toast('拖动车身旋转，双击复位。点击分隔条切换视图，地球图标切换地图。',4800);break;
    default:
      toast((APPS.find(a=>a.id===id)?.name||'此应用')+'仅展示图标，未接入服务');
  }

}

/* ───────────────────────────── navigation / search / route ───────────────────────────── */
function destIconName(d) {
  if(d.kind===5)return 'chargeBolt';
  if(d.kind===10)return 'railCN';
  if(d.kind===4)return 'parking';
  if(d.kind===3)return 'briefcase';
  return 'mapPin';
}

function updateSearchClear() {
  const has = !!(dom.navSearchInput && dom.navSearchInput.value.trim());
  if (dom.navSearchClear) dom.navSearchClear.hidden = !has;
  if (dom.navSearchForm) dom.navSearchForm.classList.toggle('has-value', has || !!dom.navSearchInput?.value);
}

function hideSuggestions() {
  if (dom.searchResults) {dom.searchResults.hidden = true;delete dom.searchResults.dataset.view;}
  srActive = -1;
}

let srActive = -1;

let results = [];
let roadMap;
function renderSuggestions(query = '', chargers = false) {
  if (!roadMap || state.petMode) { hideSuggestions();return; }
  closePopovers(); closeTempPopover(); closeGearMenu();
  closeMapOptions();
  if(chargers)dom.searchResults.dataset.view='charging';
  else delete dom.searchResults.dataset.view;
  results=chargers ? roadMap.chargers() : roadMap.search(query);
  const heading=chargers?(roadMap.city==='nearby'?'附近充电地点':'附近超级充电站'):query.trim()?'搜索结果':roadMap.located?'附近地点':'常用地点';
  let html='<div class="sr-heading">'+heading+' · '+roadMap.region+'</div>';
  results.forEach((d,i)=>{
    const km=d.dist/1000;
    const name=chargers?d.name.replace(/超级充电站$/,''):d.name;
    html+=`<button type="button" class="sr-item" role="option" data-dest="${i}">
      <span class="sr-ic">${ico(destIconName(d))}</span>
      <span class="sr-copy"><b>${esc(name)}</b><small>${esc(d.address)}</small></span>
      <span class="sr-meta">${km>=1?km.toFixed(1)+' km':Math.round(d.dist)+' m'}</span></button>`;
  });
  if(!results.length) html+='<div class="sr-empty">当前地图范围内没有匹配地点。</div>';
  if(chargers)html+='<p class="pop-note">站点按所在建筑或地段标注。空位与运营状态未实时更新。</p>';
  dom.searchResults.innerHTML=html;
  dom.searchResults.hidden=false;
  srActive=-1;
  updateSearchClear();
}

function chooseDestination(dest){
  if (!dest || !roadMap) return;
  hideSuggestions();
  if(!dest.xy){
    const match = roadMap.search(dest.shortName || dest.name)[0];
    if(!match){toast('当前离线区域未收录这一地点');return;}
    dest=match;
  }
  startRoute(dest);
}


function renderRouteCard() {
  const card = dom.routeCard;
  if (!card) return;
  if (!routeState) { card.hidden = true; card.innerHTML = ''; return; }
  const d = routeState.dest;
  if(!d.available||d.nearby){
    card.innerHTML=`<div class="rc-head"><span class="rc-pin">${ico(destIconName(d))}</span>
      <div class="rc-title"><h3>${esc(d.name)}</h3><p>${d.nearby?'车辆已在附近':'地图范围内没有连通路线'}</p></div>
      <button type="button" class="rc-close" data-route="cancel" aria-label="清除目的地">${ico('close')}</button></div>`;
    card.hidden=false;
    return;
  }
  const remain = clamp(Math.round(state.battery) - (d.battery ?? 5), 0, 100);
  const arrive = new Date(Date.now() + (d.eta || 10) * 60000);
  const arriveStr = `${pad2(arrive.getHours())}:${pad2(arrive.getMinutes())}`;
  card.innerHTML = `
    <div class="rc-head">
      <span class="rc-pin">${ico(destIconName(d))}</span>
      <div class="rc-title"><h3>${esc(d.name)}</h3><p>${esc(d.address)}</p></div>
      <button type="button" class="rc-close" data-route="cancel" aria-label="清除路线">${ico('close')}</button>
    </div>
    <div class="rc-stats">
      <div class="rc-stat"><b>${d.eta}<small>分钟</small></b><span>预计用时</span></div>
      <div class="rc-stat"><b>${d.km}<small>km</small></b><span>模拟里程</span></div>
      <div class="rc-stat"><b>${arriveStr}</b><span>预计到达</span></div>
    </div>
    <div class="rc-battery" title="到达时预计剩余电量"><i style="width:${remain}%"></i></div>
    <div class="rc-steps">
      ${(d.steps || []).map((s) => `<div class="rc-step"><span class="rc-step-ic">${ico(s.icon || 'arrowRight')}</span><span class="rc-step-copy"><b>${esc(s.instruction)}</b><small>${esc(s.dist || '')}${s.road ? ` · ${esc(s.road)}` : ''}</small></span></div>`).join('')}
    </div>
    <div class="rc-foot">
      <button type="button" class="rc-btn primary${routeState.started ? ' is-driving' : ''}" data-route="go">${ico(routeState.started ? 'flag' : 'nav')} ${routeState.started ? '结束导航' : '开始导航'}</button>
      <button type="button" class="rc-btn ghost" data-route="cancel">取消</button>
    </div>
    <p class="rc-tip">按区域路网估算，到达时剩余 ${remain}% 电量。仅供界面演示，请勿用于实际驾驶。</p>`;
  card.hidden = false;
}


function drawRoute(){
  if(!routeState)roadMap?.clear();
  dom.originArrow.classList.toggle('is-navigating',!!routeState?.started);
}
function startRoute(dest) {
  if (!dest || !roadMap) return;
  if(!dest.xy || dest.city!==roadMap.city){
    dest=roadMap.search(dest.shortName || dest.name)[0];
    if(!dest){toast('当前离线区域内未找到对应地点');return;}
  }
  setWide(false);
  if (state.petMode) { toast('宠物模式开启中，请先关闭宠物模式'); return; }
  closeControls(true); closeTray(true); closeApp(true);
  closePopovers(); closeTempPopover(); closeGearMenu(); hideSuggestions();
  dom.navSearchInput?.blur();
  const plan=roadMap.plan(dest);
  const {points, ...summary}=plan||{};
  dest={...dest,...summary,available:!!plan};
  routeState = { dest, started: false };
  if (dom.navSearchInput) dom.navSearchInput.value = dest.name;
  updateSearchClear();
  drawRoute();
  renderRouteCard();
  if (dom.originArrow) { dom.originArrow.classList.remove('is-pulse'); void dom.originArrow.offsetWidth; dom.originArrow.classList.add('is-pulse'); }
  if(!plan)toast('已标记目的地，未找到区域内的连通道路');
}

function endRoute(message = '已清除路线') {
  if (!routeState) return;
  routeState = null;
  if (dom.navSearchInput) dom.navSearchInput.value = '';
  updateSearchClear();
  drawRoute();
  renderRouteCard();
  hideSuggestions();
  if (message) toast(message);
}

function handleRouteAction(el) {
  const act = el.dataset.route;
  if (!routeState) return;
  if (act === 'go') {
    routeState.started = !routeState.started;
    drawRoute(); renderRouteCard();
    if (routeState.started) {
      dom.originArrow?.classList.add('is-navigating');
      toast(`已开始导航 · 前往 ${routeState.dest.shortName || routeState.dest.name}（演示）`, 2800);
    } else {
      dom.originArrow?.classList.remove('is-navigating');
      toast('导航已结束 · 可重新开始或清除路线');
    }
  } else if (act === 'cancel') {
    dom.originArrow?.classList.remove('is-navigating');
    endRoute('已清除路线');
  }
}

/* ───────────────────────────── map controls ───────────────────────────── */
function refreshMapOptions(){
  const selected=(el,val)=>el.setAttribute('aria-pressed',String(val));
  $$('[data-area]').forEach(el=>selected(el,!roadMap.located&&el.dataset.area===roadMap.city));
  selected(dom.locateButton,roadMap.located);
  if(!locating)dom.locateText.textContent=roadMap.located?'重新定位':'定位到我附近';
  $$('[data-style]').forEach(el=>selected(el,el.dataset.style===roadMap.theme));
  selected($('.detail-toggle'),roadMap.details);
}
let locating=0,locationAttempt=0;
function closeMapOptions(){
  stopLocating();
  dom.mapOptions.hidden=true;
}
function stopLocating(){
  if(!locating)return;
  roadMap.cancelLocation();locating=0;
  dom.locateButton.removeAttribute('aria-busy');
  refreshMapOptions();
}
async function locateNearby(){
  if(locating){stopLocating();return;}
  const id=locating=++locationAttempt;
  dom.locateButton.setAttribute('aria-busy','true');
  dom.locateText.textContent='正在定位 · 取消';
  const message=await roadMap.useLocation(()=>{dom.locateText.textContent='正在加载附近地图 · 取消';});
  if(id!==locating)return;
  locating=0;
  dom.locateButton.removeAttribute('aria-busy');
  refreshMapOptions();
  if(!message)return;
  endRoute('');
  closeMapOptions();
  dom.navSearchInput.value='';updateSearchClear();
  hideSuggestions();
  toast(message,3000);
}
function handleMapTool(tool){
  if(!roadMap)return;
  if(tool==='globe'){
    closePopovers();hideSuggestions();
    if(!dom.mapOptions.hidden){closeMapOptions();return;}
    dom.mapOptions.hidden=false;
    refreshMapOptions();
  } else if(tool==='nearby'){
    locateNearby();
  } else if(tool==='details'){
    roadMap.setDetails(!roadMap.details);
    refreshMapOptions();
  } else if(tool==='layers'){
    const active=roadMap.toggleTraffic();
    $('[data-map=layers]').setAttribute('aria-pressed',String(active));
    toast(active?'模拟路况已开启，颜色仅作演示':'已关闭模拟路况',1550);
  } else if(tool==='pin'){
    roadMap.reset();
  } else if(tool==='bolt'){
    if(!dom.searchResults.hidden && dom.searchResults.dataset.view==='charging'){
      hideSuggestions();
    } else {
      renderSuggestions('',true);
    }
  }
}
function compassReset(){roadMap?.compass();}


/* ───────────────────────────── app overlay actions ───────────────────────────── */
function handleAppBodyClick(e) {
  const t = e.target;
  if (!(t instanceof Element)) return;
  const sub=t.closest('[data-energy],[data-rated],[data-rear]');
  if(sub){
    if(sub.dataset.rear)rearAction(sub.dataset.rear);
    else{
      if(sub.dataset.energy!=null)appView.energy=Number(sub.dataset.energy);
      if(sub.dataset.rated!=null)appView.rated=Number(sub.dataset.rated);
      renderApp();
    }
    return;
  }
  const browse=t.closest('[data-browse]');
  if(browse){
    const target=browse.dataset.browse;
    if(target==='switch')launchApp(mediaSource==='qq'?'cloud':'qq');
    else {
      library.navigate(target);
      library.draw(dom.appBody,media,state,mediaSource,true);
    }
    return;
  }
  const mact=t.closest('[data-mact]');
  if(mact){handleMusicAction(mact.dataset.mact);return;}
  const tr = t.closest('[data-track]');
  if (tr) { selectTrack(tr.dataset.track, { autoplay: true, fromQueue: true }); toast(`正在播放：${currentTrack().title}`); return; }
  const chargeAct = t.closest('[data-charge-act]');
  if (chargeAct) {
    const a = chargeAct.dataset.chargeAct;
    if (a === 'toggle') toggleCharging();
    else if (a === 'port') togglePart('chargePortOpen');
    else if (a === 'settings') { closeApp(true); openControls('charging'); }
    return;
  }
  const callBtn = t.closest('[data-call]');
  if (callBtn) { startCall(callBtn.dataset.call); return; }
  const callAct = t.closest('[data-call-act]');
  if (callAct && callAct.dataset.callAct === 'hangup') { endCall(); return; }
  const ev = t.closest('[data-event]');
  if (ev) {
    const item = CALENDAR_EVENTS[Number(ev.dataset.event)];
    if (item) {
      if(!item[roadMap.city]){toast('附近地图未设置日程地点');return;}
      const dest = roadMap.search(item[roadMap.city])[0];
      closeApp(true);
      if (dest) {
        startRoute(dest);
        toast(`已从日程载入目的地：${dest.name}`, 2800);
      }
    }
  }
}

function startCall(contactId) {
  const c = contacts(state).find((x) => x.id === contactId);
  if (!c || !state.bluetooth || driver(state).device!==0) return;
  const session=callState = { owner:driver(state), contactId, startedAt: Date.now(), connected: false };
  if (appOpen === 'phone') renderApp();
  toast(`正在呼叫 ${c.name}…`);
  setTimeout(() => {
    if (callState===session && !callState.connected) {
      callState.connected = true;
      if (appOpen === 'phone') renderApp();
      toast(`已接通：${c.name}`);
    }
  }, 2200);
}

function endCall() {
  if (!callState) return;
  const c = contacts(state).find((x) => x.id === callState.contactId);
  callState = null;
  if (appOpen === 'phone') renderApp();
  toast(`已挂断${c ? ` · ${c.name}` : ''}`);
}

function callTick() {
  if (!callState || !callState.connected) return;
  const timer = document.getElementById('callTimer');
  if (timer) timer.textContent = fmtDur((Date.now() - callState.startedAt) / 1000);
}

function updatePetTick() {
  if (!state.petMode) return;
  petTick++;
  updatePetElapsed();
}

/* ───────────────────────────── HUD / driving placeholder ───────────────────────────── */
let hudSpeed = 0;
function hudTick() {
  const driving = state.gear === 'D';
  const target = driving ? 24 : 0;
  if(hudSpeed===target)return;
  if (Math.abs(hudSpeed - target) < 0.1) hudSpeed = target;
  else hudSpeed += (target - hudSpeed) * 0.12;
  if (dom.driveSpeed) dom.driveSpeed.textContent = String(Math.round(hudSpeed));
}

function syncDriveHud() {
  dom.driveHud.hidden = state.gear === 'P';
  if (state.gear !== 'D') hudSpeed = 0;
  if (dom.driveSpeed) dom.driveSpeed.textContent = String(Math.round(hudSpeed));
}

/* ───────────────────────────── global sync ───────────────────────────── */
function updatePartLabels() {
  [['frunkOpen', '打开', '关闭'], ['trunkOpen', '打开', '关闭']].forEach(([key, openText, closeText]) => {
    const el = document.querySelector(`[data-part-state="${key}"]`);
    if (el) el.textContent = state[key] ? closeText : openText;
    const btn = document.querySelector(`.car-label[data-part="${key}"]`);
    if (btn) {
      btn.classList.toggle('is-open', !!state[key]);
      btn.setAttribute('aria-pressed', String(!!state[key]));
      btn.setAttribute('aria-label', `${key === 'frunkOpen' ? '前备箱' : '后备箱'}：${state[key] ? '已打开，点击关闭' : '已关闭，点击打开'}`);
    }
  });
  const chargeBtn = document.querySelector('.label-charge');
  if (chargeBtn) {
    chargeBtn.classList.toggle('is-open', !!state.chargePortOpen);
    chargeBtn.setAttribute('aria-pressed', String(!!state.chargePortOpen));
    chargeBtn.setAttribute('aria-label', `充电口：${state.chargePortOpen ? '已打开，点击关闭' : '已关闭，点击打开'}`);
    chargeBtn.title = state.chargePortOpen ? '充电口已打开 · 点击关闭' : '充电口 · 点击打开';
  }
  const doorBtn = document.querySelector('.label-door');
  if (doorBtn) {
    doorBtn.classList.toggle('is-open', !!state.doorsOpen);
    doorBtn.setAttribute('aria-pressed', String(!!state.doorsOpen));
    doorBtn.title = state.doorsOpen ? '车门已打开 · 点击关闭' : '车门 · 点击打开';
  }
  $$('#hotspots .part-pin').forEach((pin) => {
    const open = !!state[pin.dataset.part];
    pin.classList.toggle('is-active', open);
    pin.setAttribute('aria-pressed', String(open));
  });
}

function syncAll() {
  const scr = dom.screen;
  if (!scr) return;
  scr.dataset.gear = state.gear;
  scr.dataset.locked = String(state.locked);
  scr.dataset.pet = String(state.petMode);
  scr.dataset.tempSplit = String(state.tempSplit);
  scr.dataset.climateAuto = String(state.climateAuto);
  scr.dataset.camera = cameraOpen ? 'open' : 'closed';
  scr.classList.toggle('is-charging', !!state.charging);
  scr.classList.toggle('is-pet', !!state.petMode);

  /* lock icons */
  const lockIc = ico(state.locked ? 'lockSolid' : 'unlockSolid');
  if (dom.topLockBtn) {
    dom.topLockBtn.innerHTML = lockIc;
    dom.topLockBtn.setAttribute('aria-label', state.locked ? '车辆已锁定，点击解锁' : '车辆已解锁，点击锁定');
    dom.topLockBtn.setAttribute('aria-pressed', String(state.locked));
    dom.topLockBtn.title = state.locked ? '车辆已锁定 · 点击解锁' : '车辆已解锁 · 点击锁定';
    dom.topLockBtn.classList.toggle('is-unlocked', !state.locked);
  }
  if (dom.carLockBtn) {
    dom.carLockBtn.innerHTML = lockIc;
    dom.carLockBtn.setAttribute('aria-label', state.locked ? '车辆已锁定，点击解锁' : '车辆已解锁，点击锁定');
    dom.carLockBtn.setAttribute('aria-pressed', String(state.locked));
    dom.carLockBtn.title = state.locked ? '车辆已锁定 · 点击解锁' : '车辆已解锁 · 点击锁定';
    dom.carLockBtn.classList.toggle('is-unlocked', !state.locked);
  }

  /* gear strip + top gear */
  if (dom.gearRail) dom.gearRail.dataset.gear = state.gear;
  if (dom.topGearBtn) {
    $$('#topGearBtn span').forEach(el=>el.classList.toggle('selected',el.textContent===state.gear));
    dom.topGearBtn.dataset.gear = state.gear;
    dom.topGearBtn.setAttribute('aria-label', `当前 ${state.gear} 挡 ${GEAR_LABEL[state.gear]}，点击展开驾驶模式条`);
  }
  if (dom.topGearLetter) dom.topGearLetter.textContent = state.gear;
  if (dom.topGearLabel) dom.topGearLabel.textContent = GEAR_LABEL[state.gear];
  $$('#gearMenu [data-gear]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.gear === state.gear)));
  $$('#gearMenu [data-gear]').forEach((b) => b.classList.toggle('is-active', b.dataset.gear === state.gear));

  /* battery */
  dom.batteryPct.textContent=state.showPercent?Math.round(state.battery)+'%':rangeKm(state)+' km';
  dom.totalKm.textContent=state.odometer;
  dom.tripKm.textContent=state.tripA.toFixed(1);
  dom.tripKWh.textContent=(state.tripA*.1705).toFixed(1);
  dom.sinceKm.textContent=state.sinceCharge.toFixed(1);
  dom.sinceKWh.textContent=(state.sinceCharge*.1807).toFixed(1);
  simulator?.refresh();
  if (dom.batteryFill) dom.batteryFill.style.width = `${clamp(state.battery, 0, 100)}%`;
  if (dom.petBattery) dom.petBattery.textContent = `${Math.round(state.battery)}%`;

  /* temperatures */
  if (dom.driverTemp) dom.driverTemp.innerHTML = fmtTemp(state.driverTemp).replace(/(\.\d)$/,'<small>$1</small>');
  if (dom.passengerTemp) dom.passengerTemp.innerHTML = fmtTemp(state.passengerTemp).replace(/(\.\d)$/,'<small>$1</small>');
  if (dom.driverModeLabel) dom.driverModeLabel.textContent = state.climateAuto ? '自动' : '手动';
  if (dom.passengerModeLabel) dom.passengerModeLabel.textContent = state.climateAuto ? '自动' : '手动';
  $$('.temp-group').forEach((g) => { g.classList.toggle('is-split', !!state.tempSplit); g.classList.toggle('is-auto', !!state.climateAuto); });
  dom.driverTempBtn?.setAttribute('aria-label', `主驾温度 ${fmtTemp(state.driverTemp)}°C，点击打开空调`);
  dom.passengerTempBtn?.setAttribute('aria-label', `副驾温度 ${fmtTemp(state.passengerTemp)}°C，点击打开温度控制`);
  dom.driverTempBtn?.classList.toggle('is-controlling', !dom.tempPopover.hidden && (state.tempSplit ? tempPopSide === 'driver' : true));
  dom.passengerTempBtn?.classList.toggle('is-controlling', !dom.tempPopover.hidden && state.tempSplit && tempPopSide === 'passenger');
  dom.tempPopover?.classList.toggle('is-passenger', !dom.tempPopover.hidden && state.tempSplit && tempPopSide === 'passenger');

  /* seats */
  updateSeatBtn(dom.driverSeatBtn, state.seatHeat.driver);
  updateSeatBtn(dom.passengerSeatBtn, state.seatHeat.passenger);
  if (dom.passSeatMode) {
    dom.passSeatMode.textContent = state.passSeatMode === 'auto' ? '自动' : '手动';
    dom.passSeatMode.setAttribute('aria-label', `副驾座椅加热模式：${state.passSeatMode === 'auto' ? '自动' : '手动'}，点击切换`);
  }
  dom.passengerSeatBtn?.closest('.passenger-seat-wrap')?.classList.toggle('is-manual', state.passSeatMode === 'manual');

  /* status icons */
  if (dom.sentryBtn) {
    dom.sentryBtn.innerHTML = ico('sentry');
    dom.sentryBtn.classList.toggle('is-on', state.sentry);
    dom.sentryBtn.setAttribute('aria-pressed', String(state.sentry));
    dom.sentryBtn.setAttribute('aria-label', state.sentry ? '哨兵模式已开启，点击关闭' : '哨兵模式已关闭，点击开启');
    dom.sentryBtn.title = state.sentry ? '哨兵模式已开启' : '哨兵模式已关闭';
  }
  if (dom.wifiBtn) {
    dom.wifiBtn.innerHTML = ico(state.wifi ? 'wifi' : 'wifiOff');
    dom.wifiBtn.classList.toggle('is-off', !state.wifi);
    dom.wifiBtn.setAttribute('aria-label', state.wifi ? 'Wi-Fi 已连接，点击查看网络' : 'Wi-Fi 已关闭，点击查看网络');
    dom.wifiBtn.title = state.wifi ? 'Wi-Fi 已连接' : 'Wi-Fi 已关闭';
  }
  if (dom.muteBtn) {
    dom.muteBtn.innerHTML = ico(state.muted || state.volume <= 0 ? 'mute' : 'volume');
    dom.muteBtn.setAttribute('aria-label', state.muted || state.volume <= 0 ? '已静音，点击取消静音' : `音量 ${state.volume}，点击静音`);
    dom.muteBtn.title = state.muted || state.volume <= 0 ? '已静音 · 点击恢复' : '静音 / 取消静音';
  }
  syncProfile();
  if (dom.weatherText) dom.weatherText.textContent = `${WEATHER_VIEW.temp}°`;
  if (dom.clockText) dom.clockText.textContent = formatClock();

  dom.clockBtn.classList.toggle('long',!state.time24);
  $('.defog-icons i:first-child').classList.toggle('on',!!state.defrostFront);
  $('.defog-icons i:last-child').classList.toggle('on',!!state.defrostRear);

  /* car hotspots & drive HUD */
  updatePartLabels();
  if (dom.carHotspots) dom.carHotspots.hidden = state.gear !== 'P';
  if (dom.hotspots) dom.hotspots.hidden = state.gear !== 'P';
  syncDriveHud();

  /* temp popover */
  if (dom.tempPopover && !dom.tempPopover.hidden) syncTempPopover();

  /* popover */
  if (openPop && dom[openPop]) updatePopover(openPop);

  /* pet overlay */
  if (dom.petOverlay) dom.petOverlay.hidden = !state.petMode;
  if (dom.petTemp) dom.petTemp.textContent = fmtTemp(state.petTemp);
  if (dom.petLockState) dom.petLockState.textContent = state.locked ? '车辆已锁定' : '车辆已解锁';
  if (state.petMode) updatePetElapsed();

  /* controls + tray */
  if (controlsOpen) renderControls();
  if (trayOpen) renderTray();

  /* media chrome */
  syncMediaChrome();
  if (appOpen === 'charging' && !dom.appOverlay.hidden) { /* live update handled by chargeTick */ }

  /* vehicle */
  syncVehicle();
}

/* ───────────────────────────── events ───────────────────────────── */
let showHomeCard;
let mediaSource='qq';
let liveTimer;
function updateView(){
  const {yaw,pitch,zoom}=state.view;
  const orbit=!dom.stage.classList.contains('is-fallback') && (Math.abs(yaw-DEFAULT_VIEW.yaw)>.005 || Math.abs(pitch-DEFAULT_VIEW.pitch)>.005 || Math.abs(zoom-1)>.005);
  const live=(orbit && state.gear==='P') || (state.gear!=='P'&&state.paint!=='silver') ||
    state.lights!=='auto' && state.lights!=='on' ||
    state.frunkOpen || state.trunkOpen || state.doorsOpen || state.chargePortOpen;
  if(live&&!vehicleLoad)loadVehicle();
  dom.stage.classList.toggle('is-orbit',orbit&&vehicleReady);
  dom.stage.classList.toggle('requires-live',live);
  if(dom.stage.dataset.skin!==state.skin || dom.stage.dataset.paint!==state.paint){
    dom.stage.dataset.skin=state.skin;
    dom.stage.dataset.paint=state.paint;
    expansion?.prepare(state);
    const repaint=(el,url)=>{
      if(el.getAttribute('src')===url)return;
      el.src=url;
      el.decode().then(()=>{
        if(el.getAttribute('src')===url&&el.offsetWidth&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          el.animate([{filter:'brightness(1.1)'},{filter:getComputedStyle(el).filter}],{duration:260});
        }
      }).catch(()=>{});
    };
    repaint($('.parked-render:not(.wide-render)'),previewUrl(state));
    repaint($('.wide-render'),previewUrl(state,true));
  }
  clearTimeout(liveTimer);
  if(live&&!dom.stage.classList.contains('is-fallback')){
    if(!dom.stage.classList.contains('is-live'))dom.stage.classList.add('is-live');
  }
  else if(state.gear!=='P')dom.stage.classList.remove('is-live','is-rendered');
  else if(dom.stage.classList.contains('is-live')){
    liveTimer=setTimeout(()=>dom.stage.classList.remove('is-live','is-rendered'),880);
  }
}
function syncProfile(){
  const p=driver(state),image=portraitUrl(p.avatar);
  const saved=p.saved && state.gear==='P' && !wideAppearance && !controlsOpen && !appOpen && !cameraOpen;
  dom.profileName.textContent=saved?'已保存':p.name;
  dom.profileBtn.classList.toggle('saved-profile',saved);
  dom.profileBtn.setAttribute('aria-label','驾驶员个人资料 · '+p.name);
  dom.profileBtn.title=p.name;
  dom.profileBtn.classList.toggle('keep-profile',!p.saved);
  for(const b of $$('[data-quicknav=home],[data-quicknav=work]')){
    b.title=p.places[roadMap?.city]?.[b.dataset.quicknav]||'搜索地点';
  }
  dom.profileImage.hidden=saved;
  dom.settingsProfile.textContent=p.name;
  for(const el of [dom.profileImage,dom.settingsImage,$('.music-avatar')]){
    if(el&&el.getAttribute('src')!==image)el.src=image;
  }
  dom.btButton.title=state.bluetooth?'蓝牙 · '+pairedDevice(p):'蓝牙已关闭';
  dom.btButton.setAttribute('aria-pressed',String(state.bluetooth));
  dom.networkButton.title=(state.wifi?state.networks[state.network]+' · ':'')+state.cellular+' · '+state.signal+' 格';
  dom.networkButton.querySelector('small').textContent=state.cellular;
  $$('.cell-signal i').forEach((bar,i)=>bar.classList.toggle('no-signal',i>=state.signal));
}

function syncPersonal(){
  const p=driver(state);
  if(callState&&(callState.owner!==p||!state.bluetooth||p.device!==0||!p.contacts.some(c=>c.id===callState.contactId))){
    callState=null;
  }
  syncProfile();
  if(controlsOpen&&activeCat==='software')renderControls();
  if(appOpen==='phone')renderApp();
  if(openPop)updatePopover(openPop);
  simulator?.refreshPersonal();
  const ok=saveState();
  if(!ok&&dom.parametersPanel.hidden)toast('浏览器未能保存偏好，本次修改只在当前页面有效');
  return ok;
}
function dockSync(){
  const home=wideAppearance?null:'nav';
  const selected=trayOpen?'apps':cameraOpen?'camera':appOpen==='media'?mediaSource:appOpen||home;
  $$('#dockApps button').forEach(el=>{
    const active=el.dataset.app===selected&&!controlsOpen;
    el.classList.toggle('is-active',active);
    if(el.dataset.app==='apps')el.setAttribute('aria-label',trayOpen?'关闭应用菜单':'应用程序');
    el.setAttribute('aria-pressed',String(active));
  });
}
let expansion;
function setWide(wide,instant=false){
  expansion?.go(wide,instant);
}
function commitLayout(wide){
  closeMapOptions();
  dom.screen.classList.toggle('wide-car',wide);
  const label=wide?'恢复分屏':'展开车辆视图';
  dom.splitHandle.title=label;
  dom.splitHandle.setAttribute('aria-label',label);
  dom.splitHandle.setAttribute('aria-expanded',String(wide));
  const hideMap=wide&&!dom.screen.classList.contains('portrait');
  dom.mapBg.tabIndex=hideMap?-1:0;
  dom.chargerTag.tabIndex=hideMap?-1:0;
  if(wide){closeApp(true);closeControls(true);closeTray(true);closePopovers();hideSuggestions();}
}
// Swap the status and shortcut where their motion fades, including when
// a pointer reverses before the final layout is committed.
function setParkingAppearance(wide){
  wideAppearance=wide;
  syncProfile();
  if(dom.dockApps.classList.contains('default-order'))renderDock();
  else dockSync();
}
function bindChinaHome(){
  renderDock();
  showHomeCard=cardCarousel(dom);
  const watch=new MutationObserver(()=>{dockSync();syncProfile();});
  watch.observe(dom.screen,{attributes:true,attributeFilter:['data-sheet','data-camera']});
  expansion=createExpansion({dom,onTarget:commitLayout,onHalfway:setParkingAppearance,getVehicle:()=>vehicle});
  $$('[data-quicknav]').forEach(btn=>btn.addEventListener('click',()=>{
    const shortcut=btn.dataset.quicknav;
    setWide(false);
    if(!shortcut){dom.navSearchInput.focus();return;}
    if(roadMap.city==='nearby'){dom.navSearchInput.focus();toast('附近地图未设置家庭和公司地址');return;}
    const name=driver(state).places[roadMap.city]?.[shortcut];
    const dest=name&&roadMap.search(name).find(d=>d.name===name);
    if(dest)chooseDestination(dest);
    else{dom.navSearchInput.focus();toast('当前地图未收录此地点，可在驾驶员资料中更改');}
  }));
  roadMap=createMap({
    onPick:chooseDestination,
    onCity:key=>{
      simulator?.refreshPersonal();
      syncProfile();
      WEATHER_VIEW.city=key==='nearby'?'附近':key==='sh'?'上海静安':'合肥包河';
      if(roadMap) refreshMapOptions();
      if(!dom.searchResults.hidden)renderSuggestions(dom.navSearchInput.value,dom.searchResults.dataset.view==='charging');
    },
    onError:toast,
  });
}

function handleDocumentClick(e) {
  const t = e.target;
  if (!(t instanceof Element)) return;
  if (performance.now() < suppressGearClickUntil && t.closest('#gearWrap')) return;

  const prefs=t.closest('[data-manage]');
  if(prefs){closePopovers();simulator.edit(prefs.dataset.manage);return;}
  const airBtn=t.closest('[data-air]');
  if(airBtn){climateAction(airBtn.dataset.air);return;}
  const popAct = t.closest('[data-pop-act]');
  if (popAct) { handlePopAction(popAct); return; }

  const popBtn = t.closest('[data-pop]');
  if (popBtn) { e.preventDefault(); openPopover(popBtn.dataset.pop); return; }

  const railBtn = t.closest('[data-rail]');
  if (railBtn) { handleRailAction(railBtn.dataset.rail); return; }

  /* topGearBtn 在同步时也带有 data-gear（用于配色），必须先于通用 gearBtn 分支处理 */
  if (t.closest('#topGearBtn')) { toggleGearMenu(); return; }

  const gearBtn = t.closest('button[data-gear]');
  if (gearBtn) { setGear(gearBtn.dataset.gear); return; }

  const partBtn = t.closest('[data-part]');
  if (partBtn) { togglePart(partBtn.dataset.part); return; }

  if(t.closest('#customApps')){
    customizing=!customizing;slot=null;renderTray();
    if(customizing)toast('选择一个应用，再点按底栏里要替换的位置');
    return;
  }
  const trayTool=t.closest('[data-tool]');
  if(trayTool){trayAction(trayTool.dataset.tool);return;}
  const appBtn = t.closest('[data-app]');
  if(appBtn && customizing){
    customizeDock(dockOrder[appBtn.dataset.slot] ?? appBtn.dataset.app);
    return;
  }
  if (appBtn) { launchApp(appBtn.dataset.app); return; }

  const appItem = t.closest('.app-item');
  if (appItem) { launchApp(appItem.dataset.app); return; }

  const ctrlBtn = t.closest('[data-ctrl]');
  if (ctrlBtn) { handleCtrl(ctrlBtn); return; }

  const catBtn = t.closest('[data-cat]');
  if (catBtn) { setCtrlCategory(catBtn.dataset.cat); return; }

  const tempArrow = t.closest('[data-temp-side][data-temp-delta]');
  if (tempArrow) { adjustTemperature(tempArrow.dataset.tempSide, Number(tempArrow.dataset.tempDelta)); return; }

  const mapBtn = t.closest('[data-map]');
  if (mapBtn) { handleMapTool(mapBtn.dataset.map); return; }

  if(t.closest('#camTitle')) {cameraMenu($('.camera-controls').hidden);return;}
  if(t.closest('[data-switch-view]')) {setCameraMode(camMode==='rear'?'front':'rear');return;}
  if(t.closest('.camera-main') && !t.closest('.camera-controls')) {cameraMenu($('.camera-controls').hidden);return;}
  const camTab = t.closest('#camTabs [data-cam]');
  if (camTab) { setCameraMode(camTab.dataset.cam); return; }

  const chargePin = t.closest('[data-charge-site]');
  if (chargePin) {
    toast(`超级充电站 · ${chargePin.dataset.chargeSite} · 已选为模拟目的地`, 2600);
    return;
  }

  const routeBtn = t.closest('[data-route]');
  if (routeBtn) { handleRouteAction(routeBtn); return; }

  const srItem=t.closest('.sr-item');
  if(srItem){chooseDestination(results[Number(srItem.dataset.dest)]);return;}
  const area=t.closest('[data-area]');
  if(area){
    closeMapOptions();
    endRoute('');
    dom.navSearchInput.value='';updateSearchClear();
    roadMap.changeCity(area.dataset.area);return;
  }
  const style=t.closest('[data-style]');
  if(style){state.displayMode=style.dataset.style==='night'?'夜间':'日间';applyMapDisplay();saveState();refreshMapOptions();return;}
  const card=t.closest('[data-card]');
  if(card){showHomeCard(+card.dataset.card);return;}
  if(t.closest('#sosBtn')){toast('紧急呼叫演示 · 不会拨打电话');return;}

  /* explicit buttons */
  if (t.closest('#dockCarBtn')) { toggleControls(); return; }
  if (t.closest('#batteryBtn')) {
    if (state.petMode) { toast('宠物模式中请在控制面板关闭后查看充电'); return; }
    openControls('charging'); return;
  }
  const miniAction=t.closest('#miniTransport [data-mact]');
  if(miniAction){handleMusicAction(miniAction.dataset.mact);return;}
  if (t.closest('#mediaSourceBtn')) {
    if (state.petMode) return;
    if (appOpen === 'media') closeApp(); else openApp('media');
    return;
  }
  if (t.closest('#driverTempBtn')) { openTempPopover('driver'); return; }
  if (t.closest('#passengerTempBtn')) { openTempPopover('passenger'); return; }
  if (t.closest('#tempPopClose')) { closeTempPopover(); return; }
  if (t.closest('#tempPopMinus')) { adjustTemperature(state.tempSplit ? tempPopSide : 'driver', -0.5); return; }
  if (t.closest('#tempPopPlus')) { adjustTemperature(state.tempSplit ? tempPopSide : 'driver', 0.5); return; }
  if (t.closest('#splitTempBtn')) { toggleTempSplit(); return; }
  if (t.closest('#climateAutoBtn')) { toggleClimateAuto(); return; }
  if (t.closest('#topLockBtn') || t.closest('#carLockBtn')) { toggleLock(); return; }
  if (t.closest('#sentryBtn')) { toggleSentry(); return; }
  if (t.closest('#airbagBtn')) { openPopover('airbagPop'); return; }
  if (t.closest('#driverSeatBtn')) { cycleSeat('driver'); return; }
  if (t.closest('#passengerSeatBtn')) { cycleSeat('passenger'); return; }
  if (t.closest('#passSeatMode')) { togglePassSeatMode(); return; }
  if (t.closest('#volDown')) { changeVolume(-1); return; }
  if (t.closest('#volUp')) { changeVolume(1); return; }
  if (t.closest('#muteBtn')) { toggleMute(); return; }
  if (t.closest('#controlsClose')) { closeControls(); return; }
  if (t.closest('#appClose')) { closeApp(); return; }
  if (t.closest('#trayClose') || t.closest('#trayScrim')) { closeTray(); return; }
  if (t.closest('#cameraClose')) { closeCamera(false); return; }
  if (t.closest('#camSidesToggle')) { toggleSideCams(); return; }
  if (t.closest('#petClose')) { closePetMode(); return; }
  if (t.closest('#petMinus')) { stepPetTemp(-0.5); return; }
  if (t.closest('#petPlus')) { stepPetTemp(0.5); return; }
  if (t.closest('#compassBtn')) { compassReset(); return; }
  if (t.closest('#navSearchClear')) {
    if(routeState)endRoute('');
    dom.navSearchInput.value = '';
    updateSearchClear();
    dom.navSearchInput.focus({ preventScroll: true });
    renderSuggestions('');
    return;
  }
  if (t.closest('#controlsSearch') || t.closest('.controls-search')) return;
  if (t.closest('#fatalReload')) { window.location.reload(); return; }
}

function handleDocumentInput(e) {
  const t = e.target;
  if (!(t instanceof Element)) return;
  if (t.id === 'navSearchInput') {
    updateSearchClear();
    renderSuggestions(t.value);
    return;
  }
  if (t.id === 'controlsSearch') {
    filterControls(t.value);
    return;
  }
  if (t.id === 'mediaProgress') {
    const val = clamp(Number(t.value) || 0, 0, currentTrack().duration);
    media.progress = val;updateMediaProgressDom();
    const cur = document.getElementById('mediaCur');
    if (cur) cur.textContent = fmtDur(val);
    return;
  }
}

function handleKeyDown(e) {
  if(dom.personalDialog.open)return;
  const t = e.target;
  if(e.key!=='Escape'&&t.closest?.('#parametersPanel,#simTools,#exitFull'))return;
  const inField = t instanceof Element && (t.matches('input, textarea, select') || t.isContentEditable);
  if (e.key === 'Escape') {
    if(!dom.mapOptions.hidden){closeMapOptions();return;}
    if (openPop) { closePopovers(); return; }
    if (!dom.tempPopover.hidden) { closeTempPopover(); return; }
    if (!dom.gearMenu.hidden) { closeGearMenu(); return; }
    if (dom.searchResults && !dom.searchResults.hidden) { hideSuggestions(); dom.navSearchInput?.blur(); return; }
    if (cameraOpen) { closeCamera(false); return; }
    if (trayOpen) { closeTray(); return; }
    if (appOpen) { closeApp(); return; }
    if (controlsOpen) { closeControls(); return; }
    if(dom.screen.classList.contains('wide-car')){setWide(false);return;}
    if(routeState){endRoute('');return;}
    return;
  }
  if (inField) {
    if (t.id === 'navSearchInput' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      const items = $$('#searchResults .sr-item');
      if (!items.length) return;
      e.preventDefault();
      srActive = (srActive + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle('is-active', i === srActive));
      items[srActive].scrollIntoView({ block: 'nearest' });
    }
    return;
  }
  if (e.key === 'r' || e.key === 'R') {
    if (controlsOpen || appOpen || trayOpen || cameraOpen || state.petMode) return;
    resetVehicleView();
  }
}

function bindEvents() {
  ventControl=ventGestures(dom.airPanel,air);
  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('input', handleDocumentInput);

  /* outside clicks close transient layers before the click is handled */
  document.addEventListener('pointerdown', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if(t.closest('#parametersPanel,#personalDialog,#simTools,#exitFull,#fullEdge'))return;
    if (openPop && !t.closest('.popover') && !t.closest('[data-pop]')) closePopovers();
    if (!dom.tempPopover.hidden && !t.closest('#tempPopover,.temp-group'))closeTempPopover();
    if (!dom.gearMenu.hidden && !t.closest('#gearWrap,#topGearBtn')) closeGearMenu();
    if(!t.closest('#mapOptions,[data-map=globe]'))closeMapOptions();
    if (dom.searchResults && !dom.searchResults.hidden && !t.closest('#searchWrap') && !t.closest('#routeCard') && !t.closest('[data-app="nav"],[data-map=bolt]')) hideSuggestions();
  });

  /* top-level controls that are not simple click actions */
  dom.navSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = (dom.navSearchInput.value || '').trim();
    if (!query) {
      dom.navSearchInput.focus();
      renderSuggestions('');
      return;
    }

    const items = $$('#searchResults .sr-item');
    if (srActive >= 0 && items[srActive]) { items[srActive].click(); return; }
    if (dom.searchResults.hidden || !items.length) renderSuggestions(query);
    if(results[0]) chooseDestination(results[0]);
  });
  dom.navSearchInput.addEventListener('focus', () => {
    if (state.petMode) return;
    updateSearchClear();
    renderSuggestions(dom.navSearchInput.value);
  });
  dom.navSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      /* 若当前高亮了建议项，交给 submit 处理；否则也走 submit */
      if (srActive >= 0) { e.preventDefault(); const items = $$('#searchResults .sr-item'); if (items[srActive]) items[srActive].click(); }
    } else if (e.key === 'Escape') {
      e.preventDefault();e.stopPropagation();
      hideSuggestions();dom.navSearchInput.blur();
    }
  });

  dom.controlsSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault();e.stopPropagation();dom.controlsSearch.value = ''; filterControls(''); dom.controlsSearch.blur(); }
  });
  dom.controlsSearch.addEventListener('search', () => filterControls(dom.controlsSearch.value));

  dom.appBody.addEventListener('click', handleAppBodyClick);
  /* 应用 / 媒体面板：在标题栏向下拖动即可最小化（收起），点击媒体快捷入口也可展开 / 收起 */
  let sheetDrag = null;
  dom.appOverlay.addEventListener('pointerdown', (e) => {
    if (!(e.target instanceof Element) || !e.target.closest('.app-head') || e.target.closest('#appClose')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    sheetDrag = { id: e.pointerId, startY: e.clientY, dy: 0, scale:dom.screen.getBoundingClientRect().width/dom.screen.offsetWidth };
    dom.appOverlay.classList.add('is-dragging');
    try { dom.appOverlay.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
  });
  dom.appOverlay.addEventListener('pointermove', (e) => {
    if (!sheetDrag || sheetDrag.id !== e.pointerId) return;
    const dy = Math.max(0, (e.clientY - sheetDrag.startY)/sheetDrag.scale);
    sheetDrag.dy = dy;
    dom.appOverlay.style.transform = `translateY(${dy}px)`;
  });
  const finishSheetDrag = (e) => {
    if (!sheetDrag || sheetDrag.id !== e.pointerId) return;
    const g = sheetDrag;
    sheetDrag = null;
    dom.appOverlay.classList.remove('is-dragging');
    dom.appOverlay.style.transform = '';
    if(g.dy>90&&e.type==='pointerup'){
      dom.appOverlay.style.setProperty('--sheet-exit',Math.max(120,g.dy+90)+'px');
      closeApp();
    }else if(g.dy&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      dom.appOverlay.animate([{transform:'translateY('+g.dy+'px)'},{transform:'translateY(0)'}],
        {duration:235,easing:'cubic-bezier(.18,.8,.2,1)'});
    }
  };
  dom.appOverlay.addEventListener('pointerup', finishSheetDrag);
  dom.appOverlay.addEventListener('pointercancel', finishSheetDrag);

  document.addEventListener('keydown', handleKeyDown);
  window.addEventListener('resize', fitScreen);
  window.addEventListener('orientationchange', fitScreen);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { updateClock(); }
  });
  bindGearGestures();
}


/* ───────────────────────────── boot ───────────────────────────── */
function startTimers() {
  clearInterval(clockTimer); clearInterval(mediaTimer); clearInterval(chargeTimer); clearInterval(tickTimer); clearInterval(hudTimer);
  clockTimer = setInterval(updateClock, 5000);
  mediaTimer = setInterval(mediaTick, 250);
  chargeTimer = setInterval(chargeTick, 900);
  tickTimer = setInterval(() => { callTick(); updatePetTick(); }, 500);
  hudTimer = setInterval(hudTick, 120);
}

function boot() {
  if (booted) return;
  booted = true;
  fitScreen();
  /* 驾驶模式条是全局浮层：挂在屏幕根节点，倒车摄像头/应用面板打开时仍保持可见可操作。 */
  if (dom.gearWrap && dom.screen && dom.gearWrap.parentElement !== dom.screen) dom.screen.appendChild(dom.gearWrap);
  hydrateIcons();
  state = loadState();
  $('.label-charge').innerHTML=ico('unplug');
  bindChinaHome();
  simulator=mountSimulator({state,roadMap,onPersonal:syncPersonal,onChange:next=>{
    if('battery' in next&&state.battery>=state.chargeLimit)state.charging=false;
    if('displayMode' in next)applyMapDisplay();
    syncAll();saveState();
    if(appOpen==='energy'||appOpen==='charging')renderApp();
    if(routeState)renderRouteCard();
  }});
  syncBrightness();
  applyMapDisplay();
  media = { index: state.trackIndex || 0, playing: false, progress: 0 };
  dom.stage.classList.add('is-deferred');
  orbitInput=bindOrbit(dom.carCanvas,dom.stage,v=>{
    state.view=v;
    updateView();
    vehicle?.setView(v);
  });
  updateClock();
  bindEvents();
  renderCamera();
  syncAll();
  startTimers();
  fitScreen();
}

document.addEventListener('DOMContentLoaded', boot, { once: true });
if (document.readyState !== 'loading') boot();

/* 仅用于本地调试/学习：在控制台检查当前状态 */
try {
  window.__teslaUI = {
    loadVehicle,
    get state() { return JSON.parse(JSON.stringify(state)); },
    get media() { return { ...media }; },
    get route() { return routeState ? { dest: routeState.dest.name, started: routeState.started } : null; },
    get camera() { return { open: cameraOpen, mode: camMode, source: cameraSource }; },
    reset: () => { try { localStorage.removeItem(dockKey);localStorage.removeItem(STORAGE_KEY); } catch (_) {} window.location.reload(); },
  };
} catch (_) { /* noop */ }
