// Keep Chinese type shaping, halos and the full-resolution vector drawing
// off the input thread. Local file mode embeds this exact same worker.
function openWorker(){
  if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'||
      !OffscreenCanvas.prototype.transferToImageBitmap)return;
  try{
    if(typeof __MAP_WORKER_CODE__==='string'){
      const url=URL.createObjectURL(new Blob([__MAP_WORKER_CODE__],{type:'text/javascript'}));
      try{return new Worker(url);}finally{URL.revokeObjectURL(url);}
    }
    const url=typeof __MAP_WORKER_URL__==='string'?__MAP_WORKER_URL__:'./src/map-worker.js';
    return new Worker(url,{type:'module'});
  }catch{/* Sandboxed and older browsers can still use the same painter. */}
}

export function mapRenderer(canvas,corner,createPainter){
  let worker=openWorker(),current,paint,surface,mini;
  const swap=!!worker&&typeof createImageBitmap==='function'&&
    !!document.createElement('canvas').getContext('bitmaprenderer');
  const target=el=>el.getContext(swap?'bitmaprenderer':'2d',{alpha:false});
  const main=target(canvas),small=target(corner);
  function transfer(ctx,bitmap){
    if(ctx.canvas.width!==bitmap.width)ctx.canvas.width=bitmap.width;
    if(ctx.canvas.height!==bitmap.height)ctx.canvas.height=bitmap.height;
    if(swap)ctx.transferFromImageBitmap(bitmap);
    else ctx.drawImage(bitmap,0,0);
  }
  function inWorker(view,raw){
    return new Promise((resolve,reject)=>{
      worker.onerror=e=>{e.preventDefault();reject(new Error(e.message));};
      worker.onmessageerror=()=>reject(new Error('Map frame unavailable'));
      worker.onmessage=({data})=>data.error?reject(new Error(data.error)):resolve(data);
      worker.postMessage({view,raw});
    });
  }
  return async (view,raw)=>{
    let targets,images;
    if(worker){
      try{
        ({targets,images}=await inWorker(view,current===raw?null:raw));
        current=raw;
      }catch{
        worker.terminate();worker=null;current=null;
      }
    }
    if(!worker){
      if(!paint){
        surface=document.createElement('canvas');
        mini=document.createElement('canvas');
        paint=createPainter(surface,mini);
      }
      targets=await paint(view,current===raw?null:raw);
      current=raw;
      images=view.mini?[surface,mini]:[surface];
      if(swap)images=await Promise.all(images.map(el=>createImageBitmap(el)));
    }
    const discard=()=>images.forEach(image=>image.close?.());
    return {targets,discard,present(){
      try{
        transfer(main,images[0]);
        if(images[1])transfer(small,images[1]);
      }finally{discard();}
    }};
  };
}
