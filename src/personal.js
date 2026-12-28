import {driver,makeDriver,portraits,portraitUrl,defaultPlaces,identityDefaults,escapeText as esc} from './identity.js';
import {cropPortrait} from './avatar.js';

const byId=id=>document.getElementById(id);
const photo=(key,cls='')=>`<img class="driver-photo ${cls}" src="${portraitUrl(key)}" alt="" draggable="false">`;
const action=(key,text,extra='')=>`<button type="button" data-person="${key}" ${extra}>${text}</button>`;
const field=(key,title,value,limit,hint='',optional=false)=>`<label class="personal-field">
    <span>${title}</span><input data-person-field="${key}" aria-label="${title}" autocomplete="off" spellcheck="false"
      type="${['number','tel'].includes(key)?'tel':'text'}" maxlength="${limit}" placeholder="${hint}" value="${esc(value)}" ${optional?'':'required'}></label>`;
const toggle=(key,text,on)=>`<button class="personal-switch" type="button" role="switch" aria-checked="${on}" data-person="${key}">${text}<i></i></button>`;
const plus=(key,label)=>action(key,'＋ '+label,'class="add-item"');
const deviceLine=(name,i,type,active,subtitle)=>`<div class="device-line">
  ${action(type,`<strong>${esc(name)}</strong><small>${subtitle}</small>`,`data-i="${i}" aria-pressed="${active}"`)}
  ${action('edit-'+type,'<span></span><span></span><span></span>',`class="paired-edit" aria-label="编辑 ${esc(name)}" data-i="${i}"`)}</div>`;

function profilesView(s,p,area){
  const places=p.places[area];
  return `<section>
    <h2>驾驶员资料 ${s.profiles.length<8?plus('new-driver','新增'):''}</h2>
    <div class="driver-strip">${s.profiles.map((d,i)=>action('switch-driver',photo(d.avatar)+'<span>'+esc(d.name)+'</span>',
      `data-i="${i}" title="${esc(d.name)}" aria-pressed="${p===d}"`)).join('')}</div>
    ${field('name','用户名',p.name,24)}
    ${toggle('show-photo','驻车显示头像和用户名',!p.saved)}
  </section>
  <section class="choose-photo">
    <h2>头像 ${action('upload','上传图片','class="add-item"')}</h2>
    <input type="file" id="avatarFile" hidden accept="image/jpeg,image/png,image/webp,image/avif,image/gif">
    <div class="portrait-choices">${portraits.map(([id,label])=>action('avatar',photo(id),
      `data-avatar="${id}" title="${label}" aria-label="${label}" aria-pressed="${p.avatar===id}"`)).join('')}</div>
    <p>照片在本机裁剪，只保存缩略图。选择其他头像会替换当前头像。</p>
  </section>
  <section class="driver-places">
    <h2>常用地点<span>${area==='hf'?'合肥':area==='sh'?'上海':'附近'}</span></h2>
    ${places?['home','work'].map(k=>action('place',`<span>${k==='home'?'住宅':'公司'}</span><b>${esc(places[k])}</b><i>›</i>`,
      `data-slot="${k}"`)).join(''):'<p>切回合肥或上海离线地图，即可管理常用地点。</p>'}
  </section>
  <section>${field('vehicleName','车辆名称',s.vehicleName,24)}
    <p>在车机「控制 → 软件」中显示，所有驾驶员共用。</p>
  </section>
  ${s.profiles.length>1?action('remove-driver','删除当前驾驶员','class="remove-item"'):''}`;
}

function deviceView(s,p){
  const saved=[p.phone,...p.devices];
  return `<section>
    <h2>手机<span class="personal-name">${esc(p.name)}</span></h2>
    ${field('phone','手机名称',p.phone,32)}
    ${field('number','本机号码',p.number,26,'选填，仅用于模拟显示',true)}
  </section>
  <section>
    ${toggle('bluetooth','蓝牙',s.bluetooth)}
    <div class="paired-list">${saved.map((name,i)=>deviceLine(name,i,'device',i===p.device&&s.bluetooth,
      (i?'媒体音频':'电话和媒体')+(i===p.device&&s.bluetooth?' · 已连接':''))).join('')}</div>
    ${p.devices.length<7?plus('new-device','添加蓝牙设备'):''}
  </section>
  <section>
    ${toggle('wifi','Wi-Fi',s.wifi)}
    <div class="paired-list">${s.networks.map((name,i)=>deviceLine(name,i,'network',i===s.network&&s.wifi,
      i===s.network&&s.wifi?'已连接':'已保存')).join('')}</div>
    ${s.networks.length<8?plus('new-network','添加网络'):''}
  </section>
  <section><h2>移动网络<span id="signalPreview">${s.cellular} · ${s.signal} 格</span></h2>
    <div class="sim-choices">${['4G','5G','LTE'].map(value=>action('cell',value,`aria-pressed="${s.cellular===value}"`)).join('')}</div>
    <label class="sim-level">信号强度<input type="range" min="0" max="5" value="${s.signal}" data-person-field="signal" aria-label="信号强度"></label>
    <p>手机和蓝牙设备跟随驾驶员。Wi-Fi 和移动网络由车辆共用。这里只改变演示画面，不扫描设备或读取密码。</p>
  </section>`;
}

function contactView(p){
  return `<section>
    <h2>通讯录 ${p.contacts.length<24?plus('new-contact','新增联系人'):''}</h2>
    <div class="contact-owner">${photo(p.avatar)}<div><strong>${esc(p.name)}</strong><small>${esc(p.phone)}</small></div></div>
    <div class="paired-list">${p.contacts.map((c,i)=>action('edit-contact',
      `<i>${esc(c.initial)}</i><span><strong>${esc(c.name)}</strong><small>${esc(c.phone)}</small></span><b>›</b>`,
      `class="contact-edit" data-i="${i}"`)).join('')}</div>
    <p>点击联系人可编辑姓名、号码和备注。通讯录只用于本机模拟通话，不会读取手机联系人。</p>
  </section>`;
}

// The same editor opens from the outer controls and from inside the car.
export function mountPersonal({state:s,onPersonal,roadMap}){
  const root=byId('personalOptions'),tabs=byId('paramTabs'),dialog=byId('personalDialog');
  const status=byId('prefStatus');
  let page='car',shown=null,storageOk=true;
  function notice(msg=''){
    status.textContent=msg||(!storageOk?'浏览器存储空间不足或已禁用，修改仅在本次打开时有效。':'');
    status.hidden=!status.textContent;
  }
  function draw(scroll=false){
    shown=driver(s);
    if(page==='car'){root.replaceChildren();return;}
    const top=scroll?0:root.scrollTop;
    root.innerHTML=page==='driver'?profilesView(s,shown,roadMap.city):page==='devices'?deviceView(s,shown):contactView(shown);
    root.scrollTop=top;
    const current=root.querySelector('.driver-strip [aria-pressed=true]');
    if(current){
      current.parentNode.scrollLeft=current.offsetLeft-current.parentNode.clientWidth/2+current.clientWidth/2;
    }
  }
  function select(key='car'){
    if(!['car','driver','devices','contacts'].includes(key))return;
    page=key;
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.page===page));
    byId('carParameters').hidden=page!=='car';
    root.hidden=page==='car';
    byId('defaultParameters').textContent=page==='car'?'恢复默认':page==='driver'?'还原资料':page==='devices'?'还原设备':'还原通讯录';
    notice();draw(true);
  }
  function update(redraw=true){
    storageOk=onPersonal();
    notice();
    if(redraw)draw();
  }
  function refresh(){
    if(page!=='car'&&!root.hidden&&shown!==driver(s))draw(true);
  }
  function edit(title,markup,submit,remove,label='保存'){
    dialog.innerHTML=`<form method="dialog" autocomplete="off">
      <h2 id="personalHeading">${esc(title)}</h2>${markup}
      <p class="dialog-error" role="alert" hidden></p>
      ${remove?action('remove','删除','class="remove-item"'):''}
      <footer><button type="button" data-dismiss>取消</button><button type="submit">${label}</button></footer>
    </form>`;
    const form=dialog.querySelector('form');
    dialog.querySelector('[data-dismiss]').onclick=()=>dialog.close();
    if(remove)dialog.querySelector('.remove-item').onclick=()=>{
      dialog.close();remove();
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const values=Object.fromEntries([...form.querySelectorAll('input')].map(el=>[el.dataset.personField,el.value.trim()]));
      const blank=[...form.querySelectorAll('[required]')].find(el=>!el.value.trim());
      const msg=blank?'请填写'+blank.getAttribute('aria-label'):submit(values);
      if(msg){
        const error=dialog.querySelector('.dialog-error');
        error.textContent=msg;error.hidden=false;
        blank?.focus();return;
      }
      dialog.close();update();
    };
    dialog.showModal();
    const first=dialog.querySelector('input');
    first?.focus();first?.select();
  }
  function confirmChange(heading,details,apply,verb='删除'){
    edit(heading,`<p>${esc(details)}</p>`,apply,null,verb);
    dialog.querySelector('[type=submit]').classList.add('destructive');
  }
  function reset(){
    const p=driver(s),defaults=identityDefaults();
    if(page==='driver'){
      confirmChange('还原驾驶员资料？','自定义驾驶员、头像、常用地点、手机、蓝牙设备和通讯录将被示例资料替换，车辆名称也会还原。',()=>{
        s.profiles=defaults.profiles;s.profile=defaults.profile;s.vehicleName=defaults.vehicleName;
      },'还原');
    }else if(page==='devices'){
      confirmChange('还原设备？','将还原当前驾驶员的手机及蓝牙设备，以及共享的 Wi-Fi 列表和移动网络。',()=>{
        const ref=defaults.profiles.find(x=>x.name===p.name)||defaults.profiles[0];
        Object.assign(p,{phone:ref.phone,number:'',devices:[],device:0});
        Object.assign(s,{networks:defaults.networks,network:0,cellular:'4G',signal:4,wifi:true,bluetooth:true});
      },'还原');
    }else if(page==='contacts'){
      confirmChange('还原通讯录？','当前驾驶员的联系人将被示例通讯录替换。',()=>{
        p.contacts=defaults.profiles[0].contacts;
      },'还原');
    }else return false;
    return true;
  }
  function changePlace(slot){
    const p=driver(s),area=roadMap.city,places=p.places[area];
    if(!places||!(slot in places))return;
    const title=slot==='home'?'住宅':'公司';
    dialog.innerHTML=`<form class="place-search" method="dialog" autocomplete="off">
      <h2 id="personalHeading">设置${title}</h2>
      <p>${area==='hf'?'合肥':'上海'} · 当前为${esc(places[slot])}</p>
      <input id="placeQuery" type="search" aria-label="搜索常用地点" placeholder="输入地名、车站或道路" maxlength="60">
      <div class="place-hits"></div>
      <footer><button type="button" data-dismiss>取消</button><button type="button" data-restore>恢复默认</button></footer>
    </form>`;
    const input=byId('placeQuery'),hits=dialog.querySelector('.place-hits');
    let items;
    function apply(name){
      if(!name||area!==roadMap.city)return;
      places[slot]=name;
      dialog.close();update();
    }
    function search(){
      items=roadMap.search(input.value).filter(item=>item.name.length<=120);
      hits.innerHTML=items.map((d,i)=>`<button type="button" data-hit="${i}"><strong>${esc(d.name)}</strong><small>${esc(d.address)}</small></button>`).join('')||
        '<p>当前地图范围内没有匹配地点</p>';
      hits.scrollTop=0;
    }
    hits.onclick=e=>{
      const b=e.target.closest('[data-hit]');
      if(b)apply(items[Number(b.dataset.hit)].name);
    };
    dialog.querySelector('[data-dismiss]').onclick=()=>dialog.close();
    dialog.querySelector('[data-restore]').onclick=()=>apply(defaultPlaces[area][slot]);
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();apply(items[0]?.name);};
    input.oninput=e=>{if(!e.isComposing)search();};
    input.oncompositionend=search;
    search();dialog.showModal();input.focus();
  }
  function editLink(network,i){
    const p=driver(s),list=network?s.networks:p.devices;
    const pos=network?i:i-1,add=i===undefined,phone=!network&&i===0;
    const kind=network?'Wi-Fi 网络':phone?'手机':'蓝牙设备';
    const value=add?'':phone?p.phone:list[pos];
    const remove=add||phone?null:()=>confirmChange('删除'+kind+'？','将移除“'+value+'”。',()=>{
      list.splice(pos,1);
      if(network){
        if(i===s.network)s.wifi=false;
        if(i<=s.network)s.network=Math.max(0,s.network-1);
      }else if(i===p.device)p.device=0;
      else if(i<p.device)p.device--;
    });
    edit((add?'添加':'编辑')+kind,field('label',network?'网络名称':phone?'手机名称':'设备名称',value,32),
      ({label})=>{
        if(label!==value&&(list.includes(label)||!network&&label===p.phone))return '该名称已存在，请换一个名称';
        if(phone){p.phone=label;return;}
        if(add){
          list.push(label);
          if(network){s.network=list.length-1;s.wifi=true;}
          else{p.device=list.length;s.bluetooth=true;}
        }else list[pos]=label;
      },remove,add?'添加并连接':'保存');
  }
  function editContact(i){
    const p=driver(s);
    const c=p.contacts[i];
    const remove=c?()=>confirmChange('删除联系人？','将从当前驾驶员的通讯录移除“'+c.name+'”。',()=>{p.contacts.splice(i,1);}):null;
    edit(c?'编辑联系人':'新增联系人',
      field('name','姓名',c?.name,24)+field('tel','电话号码',c?.phone,26)+field('note','备注',c?.note,32,'选填',true),
      ({name,tel,note})=>{
        const contact={name,phone:tel,note,initial:Array.from(name)[0]};
        if(c)Object.assign(c,contact);
        else p.contacts.push({...contact,id:'c'+Date.now().toString(36)});
      },remove);
  }
  tabs.onclick=e=>{
    const b=e.target.closest('[data-page]');
    if(b)select(b.dataset.page);
  };
  root.onclick=e=>{
    const b=e.target.closest('[data-person]');
    if(!b)return;
    const i=b.dataset.i===undefined?undefined:Number(b.dataset.i);
    const p=driver(s);
    switch(b.dataset.person){
      case 'switch-driver':s.profile=s.profiles[i].name;break;
      case 'new-driver':
        return edit('新增驾驶员',field('name','用户名','',24,'输入驾驶员名称'),({name})=>{
          if(s.profiles.some(d=>d.name===name))return '该驾驶员已存在';
          const avatar=portraits.find(([id])=>!s.profiles.some(d=>d.avatar===id))[0];
          s.profiles.push(makeDriver(name,avatar,name+'的手机'));s.profile=name;
        },null,'新增并切换');
      case 'remove-driver':
        return confirmChange('删除驾驶员？','“'+p.name+'”的头像、手机、蓝牙设备和通讯录将一并删除。',()=>{
          s.profiles.splice(s.profiles.indexOf(p),1);s.profile=s.profiles[0].name;
        });
      case 'place':return changePlace(b.dataset.slot);
      case 'show-photo':p.saved=!p.saved;break;
      case 'avatar':p.avatar=b.dataset.avatar;p.saved=false;break;
      case 'upload':byId('avatarFile').click();return;
      case 'bluetooth':s.bluetooth=!s.bluetooth;break;
      case 'wifi':
        if(!s.networks.length)return editLink(true);
        s.wifi=!s.wifi;break;
      case 'cell':s.cellular=b.textContent;break;
      case 'network':s.network=i;s.wifi=true;break;
      case 'device':p.device=i;s.bluetooth=true;break;
      case 'edit-network':case 'new-network':return editLink(true,i);
      case 'edit-device':case 'new-device':return editLink(false,i);
      case 'edit-contact':case 'new-contact':return editContact(i);
      default:return;
    }
    update();
    const target=[...root.querySelectorAll('[data-person]')].find(t=>t.dataset.person===b.dataset.person&&
      t.dataset.i===b.dataset.i&&t.dataset.avatar===b.dataset.avatar&&
      (b.dataset.person!=='cell'||t.textContent===b.textContent));
    target?.focus({preventScroll:true});
  };
  root.addEventListener('change',async e=>{
    const el=e.target;
    if(el.id!=='avatarFile')return;
    const file=el.files?.[0];
    if(!file)return;
    el.value='';
    const p=driver(s);
    try{
      await cropPortrait(file,dialog,data=>{
        if(!s.profiles.includes(p))return;
        p.avatar=data;p.saved=false;update();
      });
    }catch(err){notice(err.message||'无法读取图片，请重新选择');}
  });
  function input(el){
    const key=el.dataset.personField;
    if(!key)return;
    const p=driver(s),value=el.value.trim();
    let error='';
    if(el.required&&!value)error='请填写'+el.getAttribute('aria-label');
    else if(key==='name'&&s.profiles.some(d=>d!==p&&d.name===value))error='该驾驶员已存在';
    else if(key==='phone'&&p.devices.includes(value))error='设备名称已存在';
    el.setAttribute('aria-invalid',String(!!error));
    if(error){notice(error);return;}
    if(key==='name'){
      if(value===p.name){notice();return;}
      s.profile=p.name=value;p.saved=false;
      const target=root.querySelector('.driver-strip [aria-pressed=true]');
      target.title=value;target.querySelector('span').textContent=value;
      root.querySelector('[data-person="show-photo"]').setAttribute('aria-checked','true');
    }else if(key==='vehicleName')s.vehicleName=value;
    else if(key==='signal'){
      s.signal=Number(value);
      byId('signalPreview').textContent=s.cellular+' · '+s.signal+' 格';
    }else if(key==='phone'){
      p.phone=value;
      root.querySelector('.paired-list strong').textContent=value;
      root.querySelector('.paired-edit').setAttribute('aria-label','编辑 '+value);
    }else if(key==='number')p.number=value;
    update(false);
  }
  root.addEventListener('input',e=>{if(!e.isComposing)input(e.target);});
  root.addEventListener('compositionend',e=>input(e.target));
  root.addEventListener('focusout',e=>{
    const el=e.target,key=el.dataset.personField;
    if(!key)return;
    el.value=(key==='vehicleName'||key==='signal'?s:driver(s))[key];
    if(el.getAttribute('aria-invalid')==='true')notice('已保留原来的'+el.getAttribute('aria-label'));
    el.removeAttribute('aria-invalid');
  });
  root.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing&&e.target.dataset.personField)e.target.blur();
  });
  return {select,reset,refresh,redraw:draw};
}
