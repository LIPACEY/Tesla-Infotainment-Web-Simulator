/* Secondary screens. Charts use fixed example data and remain local. */
import { icon } from './icons.js';
const g = id=>icon(id,'ic');
const select=(list,key,active)=>list.map((t,i)=>
  `<button type="button" data-${key}="${i}" aria-pressed="${i===active}">${t}</button>`).join('');
const trips=[
  [337.8,337,336.7,336.1,335.2,334.5,333.9,333.1,332.3,332.4,332,331.6,331.2,330.7,330.5,330.3,329.8,329.4,328.9,328.2,327.8,327.4,327.1,326.8,326.6,326.1,325.4,325.2,324.9,324.7,324.4,324,323.7,323.6,323.5,322.1,321.4,320.9,320.7,320.8,320.5,320.1,319.6,319.4,318.7,318.8,318.6,317.9,318.1,316.5,316.6,316.6,315.7,315.4,314.9],
  [337.8,337.1,336.7,336.3,335.9,335.6,335,334.4,334.1,333.6,333,332.6,332,331.9,331.5,330.6,330.1,329.6,329.4,328.9,328.3,327.9,327.6,327,326.5,326.1,325.7,325.1,324,323.8,323.3,323.1,322.6,322.1,321.7,321.3,321.1,320.5,320.2,319.6,318.9,318.6,318.3,317.9]
];
const names=['驾驶','驻车','消耗'];
const commute=[
  ['carFront','驾驶','15.5','+0.0',0],['fanCN','温度控制','4.7','+2.0',34],
  ['battery','电池温度调节','0.0','+0.0',0],['chargeBolt','其他','1.9','+1.0',17]
];
const parked=[
  ['sentry','哨兵模式','1.2','+0.9',17],['fanCN','温度控制','0.6','+0.5',9],
  ['battery','电池温度调节','0.0','+0.0',0],['chargeBolt','其他','0.3','+0.2',5]
];
const consumption=s=>[
  ['carFront','行程 A',s.tripA.toFixed(1),'170.5',27],['fanCN','自充电以来',s.sinceCharge.toFixed(1),'180.7',36],
  ['battery','最近 10 公里','10.0','161.3',19],['chargeBolt','最近 25 公里','25.0','168.8',21]
];
export function energyPage(ui,city,s){
  const {energy:tab,rated}=ui;
  const idle=tab===1,usage=tab===2;
  const ref=rated?'额定值':'行程预测值';
  const rows=[commute,parked,consumption(s)][tab];
  const point=(x,y)=>x.toFixed(2)+' '+y.toFixed(2);
  const width=615, height=208;
  const ev=(v,i)=>idle?Math.floor(v*10/12)/10+294.1:usage?159+Math.sin(i*.59)*24+Math.cos(i*.25)*10+Math.sin(.64*i)*11+i%3*4:v;
  const path=(values,base)=>values.map((v,i)=>{
    const x=i*width/(values.length-1);
    const y=usage?(base?110:height-(ev(v,i)-60)*.87):idle?(321-ev(v,i))*50:(340-v)*6.94;
    return point(x,y);
  }).join(' L');
  const actual=path(trips[0],false);
  const refLine=rated?`0 15 L${width} ${idle?70:usage?108:148}`:path(trips[1],true);
  const unit=usage?'Wh/km':'km',end=actual.split(' ').at(-1);
  const labels=idle?[321,320,319,318,317]:usage?[300,240,180,120,60]:[340,335,330,325,320,315,310];
  const chartX=idle?['驻车时长','30 分钟','60 分钟','90 分钟','120 分钟']:usage?['行驶公里数','5 km','10 km','15 km','25 km']:['行驶公里数','5 km','10 km','15 km','18.7 km'];
  const title=usage?'170.5 Wh/km 平均能耗':(idle?'2.1':'22.2')+' 公里已消耗';
  const endKm=idle?'319.1':usage?'170.5':'314.9';
  const label=idle?'最近一次驻车':usage?'过去 25 公里':'上一个行程';
  const tips=idle?['驻车期间，哨兵模式和温度控制会消耗电量。','在充电时提前调节车内温度，可以减少出发后的耗电量。']:
    ['寒冷天气会增加温度控制活动、空气阻力、轮胎阻力和电池温度调节，从而比行程耗电多 0.6 km。','使用制动踏板已耗费 0.4 km。适时使用能量回收制动可提高效率。'];
  return `<div class="energy-page">
    <div class="energy-tabs">${g('energyCN')}<b>能量</b>${select(names,'energy',tab)}</div>
    <div class="energy-summary"><div><div>${title} ${g('info')}</div>
    <p>${usage?'行程 A · '+s.tripA.toFixed(1)+' km':'高于<em>'+ref+(idle?' 1.6':rated?' 3.5':' 3.0')+' km</em>'}</p></div>
    <div class="energy-switch">${select(['行程','额定值'],'rated',rated)}</div></div>
    <section class="energy-chart" aria-label="模拟能耗曲线">
      <small>${usage?'能耗':'电池续航里程'}</small>
      ${labels.map((n,i)=>`<div style="top:${32+height*i/(labels.length-1)}px" class="energy-grid"><span>${n} ${unit}</span></div>`).join('')}
      <svg viewBox="0 0 615 208" preserveAspectRatio="none" fill="none">
        <defs><linearGradient id="engFill" x2="0" y2="1"><stop stop-color="#eabc63" stop-opacity=".47"/><stop offset="1" stop-color="#f8d681" stop-opacity=".1"/></linearGradient></defs>
        <path d="M${actual}V208H0Z" fill="url(#engFill)"/>
        <path d="M${refLine}" stroke="#8d9194" stroke-width="1.6"/>
        <path d="M${actual}" stroke="#dda43e" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M364 107V208M401 115V208" stroke="#91e5b9" stroke-opacity=".2" stroke-width="12"/>
        <path d="M352 105L384 107L402 114" stroke="#87c68e" stroke-width="2"/>
        <circle cx="615" cy="${end}" r="5.5" fill="#e1a138"/>
      </svg>
      <aside><b>${label}</b><p>${city==='nearby'?'当前位置附近':city==='sh'?'上海静安':idle?'合肥市包河区':'特斯拉 (合肥包河特斯拉中心)'}</p>
        <em>${usage?'平均能耗':'最终预测'}</em><span>${usage?'':g('battery')}${endKm} ${unit}</span></aside>
      <div class="energy-axis">${chartX.map((x,i)=>`<span style="left:${[0,263,449,644,746][i]}px">${x}</span>`).join('')}</div>
    </section>
    <div class="energy-bottom"><section><div class="energy-label">能耗<span>${usage?'平均能耗':'能耗相较于'+ref}</span></div>
      ${rows.map(([ic,name,dist,diff,len])=>`<div class="energy-row"><i>${g(ic)}</i>
        <div>${name}<p>${dist} km</p></div><span>${diff}${usage?' Wh/km':' km'}</span><b style="--extra:${len}px"></b></div>`).join('')}
    </section>
    <aside><div class="energy-label">里程提示</div><ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul></aside></div>
  </div>`;
}

export function rearPage(rear,air,clock,temp,s){
  const keys=[['climate','fanCN','空调'],['seat','seatCN','座椅'],['music','music','音乐'],['video','theatreCN','剧场'],['arcade','arcadeCN','游戏厅'],['control','controlCN','控制']];
  const button=(id,label,html,css='')=>`<button type="button" data-rear="${id}" title="${label}" aria-label="${label}" class="${css}">${html}</button>`;
  return `<section class="rear-page">
    <div class="rear-display ${rear.lock?'locked':''}"><div class="rear-preview">
      <span class="rear-clock">${clock}</span><span class="rear-deg">${temp} °C</span>
      ${button('power','后排空调电源',g('powerCN'),air.rearPower?'on':'')}
      ${['left','right'].map((key,i)=>`<div class="rear-flows ${key}">
        ${button('top'+i,'上出风口',g('flow1'),rear['top'+i]?'on':'')}
        ${button('down'+i,'下出风口',g('flow2'),rear['down'+i]?'on':'')}
      </div>`).join('')}
      ${rear.lock?`<div class="rear-locked">${g('lockSolid')}后显示屏已锁定</div>`:''}
    </div>
    <div class="rear-bar"><div>${button('less','减小风量',g('chevronLeft'))}${g('fanCN')} ${air.rearPower?air.rearFan:'关'}${button('more','增大风量',g('chevronRight'))}</div>
      ${keys.map(([k,glyph,l])=>button(k,l,g(glyph),k==='climate'?'selected':'')).join('')}
      <div>${button('volDown','减小音量',g('chevronLeft'))}${button('mute','静音',g(s.muted?'mute':'volume'))}${button('volUp','增大音量',g('chevronRight'))}</div>
    </div></div>
    <div class="rear-pref"><span>扬声器来源</span>
      <div>${button('frontSpk','前排',g('displayCN')+'前',!rear.speaker?'selected':'')}${button('rearSpk','后排',g('rearCN')+'后',rear.speaker?'selected':'')}</div>
    </div>
    <div class="rear-pref"><span>显示屏镜像</span>
      ${button('lock',rear.lock?'解锁后显示屏':'锁定后显示屏',g('displayCN')+(rear.lock?'解锁':'锁定')+'后显示屏',rear.lock?'selected':'')}
    </div></section>`;
}
