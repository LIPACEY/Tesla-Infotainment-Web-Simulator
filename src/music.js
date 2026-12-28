// 本地演示曲库。音源共用播放状态，浏览与播放分别更新。
import { icon } from './icons.js';
import { TRACKS } from './data.js';
import {driver,portraitUrl} from './identity.js';

const glyph = name => icon(name, 'ic');
const mix = i => `./public/assets/covers/mix-${i}.webp`;
const tabs = ['发现','我的','排行榜','歌手','播客'];
const recommendations = [
  ['黄昏公路 · 海岸线', 0, '#cb9275',3],
  ['每日推荐', 4, '#425464',2],
  ['华语流行精选', 3, '#c69a85',1],
  ['在夜色里开车', TRACKS[0].cover, '#262638',0],
  ['音乐漫游', 2, '#744641',4],
  ['周末出逃', 5, '#2c6f68',1]
];
const playlists = [
  ['落日飞车｜把旅途写成一首歌',TRACKS[3].cover,3],
  ['晚风吹过原野，一直在路上',1,1],
  ['从唱针落下的那一刻开始',2,0],
  ['晴天的窗边，听一首轻快的歌',5,3],
  ['星河漫游指南 · 城市慢拍',TRACKS[2].cover,2],
  ['在天亮之前，留一点时间给自己',TRACKS[4].cover,4],
  ['把春天带上车',3,1]
];
const artwork = cover => typeof cover==='number' ? mix(cover) : cover;
const heart = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20 3.7 11.8C-1.8 5.8 7.2 0 12 6.5 16.8 0 25.8 5.8 20.3 11.8Z"/></svg>';
const queue = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 5h20v15H2zM5 9h11M5 12.5h14M5 16h9"/></svg>';
const button = (action,label,svg,active) => `<button type="button" data-mact="${action}" aria-label="${label}" title="${label}" ${active==null?'':`aria-pressed="${active}"`}>${svg}</button>`;
const link = (key,label,svg,extra='') => `<button type="button" data-browse="${key}" aria-label="${label}" ${extra}>${svg}</button>`;
const duration = d => Math.floor(d / 60)+':'+String(Math.floor(d%60)).padStart(2,'0');
function greeting(){
  const h = new Date().getHours();
  return h<5?'夜深了':h<11?'早上好':h<14?'中午好':h<18?'下午好':'晚上好';
}
export function transport(playing){
  return button('prev','上一曲',glyph('prev'))+button('play',playing?'暂停':'播放',glyph(playing?'pause':'play'))+button('next','下一曲',glyph('next'));
}
export function trackInfo(t,source) {
  return `<img src="${t.cover}" alt=""><span class="track-name"><b>${t.title}</b>
      <small>${source?glyph(source+'CN'):glyph('user')}${t.artist}</small></span>`;
}
function trackRows(ids,current) {
  return ids.map((i,n)=>{
    const t=TRACKS[i];
    return `<button type="button" class="song-row" data-track="${i}" aria-current="${i===current}">
      <span>${String(n+1).padStart(2,'0')}</span>${trackInfo(t)}<small>${t.album}</small><span>${duration(t.duration)}</span></button>`;
  }).join('');
}
function collection(){
  return `<section class="music-home">
    <h3>${greeting()}</h3>
    <div class="music-tiles">${recommendations.map(([title,cover,bg,i])=>
      `<button type="button" class="feature-mix" data-track="${i}" style="--mix:${bg}">
        <img src="${artwork(cover)}" alt="" draggable="false"><span>${title}</span></button>`).join('')}</div>
    <h3>${link('推荐歌单','查看推荐歌单','推荐歌单'+glyph('chevronRight'))}</h3>
    <div class="music-tiles short">${playlists.map(([title,cover,i])=>
      `<button type="button" class="playlist-mix" data-track="${i}">
        <img src="${artwork(cover)}" alt="" draggable="false"><span>${title}</span></button>`).join('')}</div>
    <h3>场景音乐</h3>
    <div class="scene-mixes">${['清晨出发','城市通勤','沿海公路','星夜漫游'].map((name,i)=>
      `<button type="button" data-track="${[1,0,3,2][i]}" style="background-image:linear-gradient(#0002,#0007),url(${mix([1,2,0,4][i])})">${name}</button>`).join('')}</div>
  </section>`;
}
export function musicBrowser(){
  let history=['发现'], cursor=0, query='';
  const liked = new Set();
  const current = () => history[cursor];
  function navigate(key){
    if(key==='back'||key==='forward') cursor=Math.min(history.length-1,Math.max(0,cursor+(key==='back'?-1:1)));
    else if(key!==current()){
      history.splice(++cursor,history.length,key);
    }
  }
  function rows(media){
    let ids=TRACKS.map((_,i)=>i);
    switch(current()){
      case '我的': ids=ids.filter(i=>liked.has(i));break;
      case '排行榜': ids=[2,1,0,3,4];break;
      case '歌手': ids.sort((a,b)=>TRACKS[a].artist.localeCompare(TRACKS[b].artist,'zh-CN'));break;
      case '播客': ids=[4];break;
      case '搜索': ids=ids.filter(i=>[TRACKS[i].artist,TRACKS[i].album,TRACKS[i].title].join(' ').toLowerCase().includes(query.trim().toLowerCase()));break;
    }
    return trackRows(ids,media.index)||`<p class="music-empty">${current()==='我的'?'点按播放器里的爱心，收藏喜欢的歌曲':'未找到匹配的歌曲或歌手'}</p>`;
  }
  function content(media){
    if(current()==='发现') return collection();
    if(current()==='歌词'){
      const t=TRACKS[media.index];
      return `<section class="lyrics"><img src="${t.cover}" alt=""><div><h3>${t.title}</h3>${t.lyrics.map(line=>`<p>${line}</p>`).join('')}</div></section>`;
    }
    return `<section class="song-list"><h3>${current()==='我的'?'我喜欢的音乐':current()}</h3>
      ${current()==='搜索'?'<input type="search" autocomplete="off" id="songQuery" placeholder="搜索歌曲、歌手或专辑" aria-label="搜索音乐">':''}
      <div id="songRows">${rows(media)}</div></section>`;
  }
  function draw(panel,media,state,source,reset=false){
    const t=TRACKS[media.index], cloud=source==='cloud';
    const old=panel.querySelector('.music-content'), y=reset?0:old?.scrollTop || 0;
    const xs=Array.from(panel.querySelectorAll('.music-tiles'),el=>el.scrollLeft);
    panel.innerHTML=`<div class="music-app">
      <div class="music-player">
        <button type="button" class="track-info" data-browse="歌词" aria-label="查看歌词">${trackInfo(t)}</button>
        <div class="player-actions">
          ${button('like','收藏',heart,liked.has(media.index))}
          ${button('shuffle','随机播放',glyph('shuffle'),state.shuffle)}
          ${button('repeat',state.repeat==='one'?'单曲循环':state.repeat==='all'?'列表循环':'循环播放',glyph('repeat')+(state.repeat==='one'?'<small>1</small>':''),state.repeat!=='off')}
          ${transport(media.playing)}
          ${link('播放队列','播放队列',queue)}
        </div>
        <input type="range" id="mediaProgress" aria-label="播放进度" min="0" max="${t.duration}" step=".25" value="${media.progress}" style="--played:${100*media.progress/t.duration}%">
      </div>
      <nav class="music-nav" aria-label="音乐库">
        ${link('switch',cloud?'切换到 QQ 音乐':'切换到网易云音乐',glyph(source+'CN'))}
        ${link('搜索','搜索音乐',glyph('search'))}
        ${link('播放队列','查看列表',glyph('list'))}
        <div class="browse-history">
          ${link('back','后退',glyph('chevronLeft'),cursor?'':'disabled')}
          ${link('forward','前进',glyph('chevronRight'),cursor<history.length-1?'':'disabled')}
        </div>
        <div class="music-tabs">${tabs.map(name=>link(name,name,name,`aria-pressed="${current()===name}"`)).join('')}</div>
        ${link('我的','我的音乐',`<img class="music-avatar" src="${portraitUrl(driver(state).avatar)}" alt="">`)}
      </nav>
      <div class="music-content">${content(media)}</div></div>`;
    panel.querySelector('.music-content').scrollTop=y;
    panel.querySelectorAll('.music-tiles').forEach((row,i)=>{
      if(!reset) row.scrollLeft=xs[i] || 0;
      row.onwheel=e=>{
        if(!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
        const before=row.scrollLeft;
        row.scrollLeft+=e.deltaY;
        if(row.scrollLeft!==before)e.preventDefault();
      };
    });
    const input=panel.querySelector('#songQuery');
    if(input){
      input.value=query;
      if(reset)input.focus();
      input.oninput=()=>{query=input.value;panel.querySelector('#songRows').innerHTML=rows(media);};
    }
  }
  return {draw, navigate, like:i=>liked.has(i)?liked.delete(i):liked.add(i),
    reset(){history=['发现'];cursor=0;query='';}};
}
