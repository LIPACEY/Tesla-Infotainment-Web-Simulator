"""Apply mild wide-angle lens distortion and sensor texture to the renders.
Requires opencv-python, numpy and Pillow. Pass render-garage.py's output directory.
"""
import sys
from pathlib import Path
import numpy as np
import cv2
from PIL import Image
folder=Path(sys.argv[1])
out=Path(__file__).resolve().parents[1]/'public/assets/cameras'
rng=np.random.default_rng(85)
for name in ['rear','front','left','right']:
    src=np.asarray(Image.open(folder/(name+'.png')).convert('RGB'),dtype=np.float32)
    h,w=src.shape[:2]
    y,x=np.indices((h,w),dtype=np.float32)
    dx,dy=(x-w/2)/(w/2),(y-h/2)/(w/2)
    d=dx*dx+dy*dy
    k=.826+.116*d
    img=cv2.remap(src,w/2+dx*k*w/2,h/2+dy*k*w/2,cv2.INTER_CUBIC)
    # Glare from long parking-garage light strips.
    glow=np.maximum(img-206,0)
    for spread,f in [(7,.34),(18,.33),(44,.31)]:
        img+=cv2.GaussianBlur(glow,(0,0),spread)*f
    img=(img-108)*1.054+108
    img*=np.array([.962,1.006,1.013])
    img*=1-.195*d[:,:,None]
    img+=rng.normal(0,2.85,(h,w,1))+rng.normal(0,1.25,(h,w,3))
    Image.fromarray(np.uint8(np.clip(img,0,255))).save(out/(name+'.webp'),quality=90,method=6)
    print(name,w,h)
