// Photos never leave the page. Keep the original only while the crop dialog
// is visible, then persist a 256px raster without filename or EXIF metadata.
export async function cropPortrait(file,dialog,commit){
  if(!file||file.size>12*1024*1024)throw Error('请选择 12 MB 以内的照片');
  if(!['image/jpeg','image/png','image/webp','image/avif','image/gif'].includes(file.type))
    throw Error('请选择 JPG、PNG、WebP、AVIF 或 GIF 图片');
  const src=URL.createObjectURL(file);
  const img=new Image();
  try{
    img.src=src;
    try{await img.decode();}catch{throw Error('无法读取这张照片，请换一张图片');}
    const w=img.naturalWidth,h=img.naturalHeight;
    if(!w||!h||w*h>50000000)throw Error('请选择 5000 万像素以内的照片');
    if(dialog.open||document.getElementById('personalOptions').hidden||
      document.getElementById('parametersPanel').hidden)return;
    dialog.innerHTML=`<form method="dialog" class="crop-editor">
      <h2 id="personalHeading">调整头像</h2>
      <p>拖动照片调整位置，滑动下方滑块缩放。</p>
      <div class="crop-mask"><canvas id="cropCanvas" width="512" height="512" tabindex="0"
        aria-label="头像预览，拖动或使用方向键移动，按 Home 复位"></canvas></div>
      <div class="crop-zoom"><span>−</span><input type="range" id="cropZoom" aria-label="头像缩放" min="1" max="4" step="0.01" value="1"><span>＋</span>
      <button type="button" id="cropReset">复位</button></div>
      <footer><button type="button" data-dismiss>取消</button><button type="submit" id="cropApply">使用头像</button></footer></form>`;
    const canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false});
    const zoom=dialog.querySelector('input');
    let x=w/2,y=h/2,drag=null;
    const size=()=>Math.min(w,h)/Number(zoom.value);
    function draw(){
      const s=size();
      x=Math.max(s/2,Math.min(w-s/2,x));
      y=Math.max(s/2,Math.min(h-s/2,y));
      ctx.fillStyle='#dedfe3';
      ctx.fillRect(0,0,512,512);
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(img,x-s/2,y-s/2,s,s,0,0,512,512);
    }
    const reset=()=>{zoom.value=1;x=w/2;y=h/2;draw();};
    zoom.oninput=draw;
    dialog.querySelector('#cropReset').onclick=reset;
    canvas.ondblclick=reset;
    canvas.onpointerdown=e=>{
      if(drag||e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    canvas.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      const scale=size()/canvas.getBoundingClientRect().width;
      x-=(e.clientX-drag.x)*scale;y-=(e.clientY-drag.y)*scale;
      drag.x=e.clientX;drag.y=e.clientY;
      draw();
    };
    canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
      if(drag?.id===e.pointerId)drag=null;
    };
    canvas.onkeydown=e=>{
      if(e.key==='Home'){reset();return;}
      const d={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
      if(!d)return;
      e.preventDefault();x+=d[0]*size()/40;y+=d[1]*size()/40;draw();
    };
    canvas.onwheel=e=>{
      e.preventDefault();
      zoom.value=Number(zoom.value)-Math.sign(e.deltaY)*.14;
      draw();
    };
    dialog.querySelector('[data-dismiss]').onclick=()=>dialog.close();
    dialog.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      const out=document.createElement('canvas');
      out.width=out.height=256;
      const c=out.getContext('2d');
      c.imageSmoothingQuality='high';
      c.drawImage(canvas,0,0,256,256);
      let data=out.toDataURL('image/jpeg',.88);
      if(data.length>110000)data=out.toDataURL('image/jpeg',.70);
      dialog.close();
      commit(data);
    };
    dialog.addEventListener('close',()=>{if(!dialog.open)dialog.replaceChildren();},{once:true});
    draw();dialog.showModal();
  }finally{
    URL.revokeObjectURL(src);
  }
}
