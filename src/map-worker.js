import {createPainter} from './map-painter.js';

const surface=new OffscreenCanvas(1,1),corner=new OffscreenCanvas(1,1);
const paint=createPainter(surface,corner);
self.onmessage=async({data:{view,raw}})=>{
  try{
    const targets=await paint(view,raw);
    const images=[surface.transferToImageBitmap()];
    if(view.mini)images.push(corner.transferToImageBitmap());
    self.postMessage({targets,images},images);
  }catch(e){
    self.postMessage({error:e.message});
  }
};
