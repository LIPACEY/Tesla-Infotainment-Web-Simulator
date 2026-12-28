import { CONTACTS } from './data.js';

// Only preset keys and a small raster produced on this device are valid sources.
// A saved preference can never make the browser fetch a remote avatar.
export const portraits=[
  ['dusk','暮色海岸'],['alley','巷口灯火'],['salt','追浪'],['sunrise','日照金山'],['cat','窗边的猫'],
  ['stars','星河'],['forest','雾松'],['tide','晚霞剪影'],['rain','雨中街头'],['snow','粉雪']
];
export const escapeText=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=(s,max,fallback='')=>typeof s==='string'?Array.from(s.replace(/[\u0000-\u001f\u007f]/g,'').trim()).slice(0,max).join('')||fallback:fallback;
const bounded=(n,max,otherwise=0)=>Number.isInteger(n)&&n>=0&&n<=max?n:otherwise;
const labels=(values,max)=>Array.isArray(values)?[...new Set(values.map(s=>clean(s,32)).filter(Boolean))].slice(0,max):[];
const localPhoto=s=>typeof s==='string'&&s.length<=110000&&/^data:image\/(?:jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
const validPortrait=s=>portraits.some(([key])=>s===key)||localPhoto(s);
export function portraitUrl(s){
  if(localPhoto(s))return s;
  return './public/assets/avatars/'+(validPortrait(s)?s:'dusk')+'.webp';
}
export const driver=s=>s.profiles.find(p=>p.name===s.profile)||s.profiles[0];
export const pairedDevice=p=>p.devices[p.device-1]||p.phone;
export const contacts=s=>driver(s).contacts;
export const defaultPlaces={hf:{home:'包河花园A区',work:'滨湖会展中心'},sh:{home:'静安寺',work:'静安嘉里中心'}};
export function driverPlaces(raw){
  const out={};
  for(const area of ['hf','sh']){
    out[area]={};
    for(const key of ['home','work'])out[area][key]=clean(raw?.[area]?.[key],120,defaultPlaces[area][key]);
  }
  return out;
}

export function makeDriver(name,avatar='dusk',phone='iPhone 15',saved=false){
  return {name,avatar,phone,number:'',saved,devices:[],device:0,places:driverPlaces(),contacts:CONTACTS.map(c=>({...c}))};
}
export function identityDefaults(){
  return {
    profile:'便利进出',profiles:[
      makeDriver('便利进出','dusk','iPhone 15',true),
      makeDriver('林夏','cat','林夏的 iPhone'),makeDriver('访客','alley','访客的手机')
    ],
    vehicleName:'Model 3',networks:['Tesla Guest'],network:0,cellular:'4G',signal:4,
    wifi:true,bluetooth:true
  };
}
function readContacts(list){
  if(!Array.isArray(list))return CONTACTS.map(c=>({...c}));
  const ids=new Set();
  return list.slice(0,24).flatMap((c,i)=>{
    const name=clean(c?.name,24),phone=clean(c?.phone,26);
    if(!name||!phone)return [];
    let id=typeof c.id==='string'&&/^[a-zA-Z0-9_-]{1,32}$/.test(c.id)?c.id:'contact'+i;
    while(ids.has(id))id+='_';
    ids.add(id);
    return [{id,name,phone,note:clean(c.note,32),initial:clean(c.initial,1,Array.from(name)[0])}];
  });
}
export function normalizeIdentity(s){
  const base=identityDefaults();
  const list=[];
  for(const record of Array.isArray(s.profiles)?s.profiles.slice(0,8):[]){
    const name=clean(record?.name,24);
    if(!name||list.some(p=>p.name===name))continue;
    const phone=clean(record.phone,32,'我的手机');
    const devices=labels(record.devices,7).filter(d=>d!==phone);
    list.push({name,phone,devices,device:bounded(record.device,devices.length),
      avatar:validPortrait(record.avatar)?record.avatar:portraits[list.length][0],
      places:driverPlaces(record.places),number:clean(record.number,26),saved:record.saved===true,contacts:readContacts(record.contacts)});
  }
  s.profiles=list.length?list:base.profiles;
  // Preserve the selected driver when reading the earlier v4 name-only format.
  s.profile=driver(s).name;
  s.vehicleName=clean(s.vehicleName,24,base.vehicleName);
  s.networks=labels(s.networks,8);
  s.network=bounded(s.network,s.networks.length-1);
  s.cellular=['4G','5G','LTE'].includes(s.cellular)?s.cellular:'4G';
  s.signal=bounded(s.signal,5,4);
  s.wifi=s.wifi!==false&&s.networks.length>0;
  s.bluetooth=s.bluetooth!==false;
}
