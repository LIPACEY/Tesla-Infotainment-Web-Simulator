"""Bake the parked motion from the supplied GLB, using the real orbit camera.

Run after changing camera geometry or studio materials. Requires a running
development server, Pillow and Playwright with Chromium.
"""
import base64
from io import BytesIO
from pathlib import Path
import json
import sys
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
OUT = ROOT/'public/models/highland/motion'
OUT.mkdir(exist_ok=True)
N = 32
# The capture hook is confined to this offline tool, never shipped to viewers.
src = (ROOT/'src/vehicle.js').read_text(encoding='utf8')
src = src.replace('  onReady?.();', """
  window.captureStep = (p,extra={})=>{
    stage.classList.add('is-live');
    canvas.style.width='1240px'; canvas.style.height='916px';
    resize();
    setState({lightsAuto:true,...extra});
    expansion=p;
    if(raf)cancelAnimationFrame(raf);
    until=0;
    animate(performance.now());
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    return canvas.toDataURL('image/png').split(',')[1];
  };
  onReady?.();
""")

with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1600,'height':1000},device_scale_factor=1.5)
    page.on('pageerror', lambda e: print(e,flush=True))
    page.route('**/vehicle.js',lambda r:r.fulfill(status=200,content_type='application/javascript',body=src))
    page.goto(BASE,wait_until='domcontentloaded')
    page.wait_for_function("!!window.__teslaUI")
    page.evaluate("window.__teslaUI.loadVehicle()")
    page.wait_for_function("!!window.captureStep && document.querySelector('.stage.is-ready')",timeout=30000)
    page.wait_for_timeout(1100)
    frames=[]
    for i in range(N+1):
        img = page.evaluate('t=>window.captureStep(t)',i/N)
        pic = Image.open(BytesIO(base64.b64decode(img))).convert('RGBA')
        ratio = pic.width/1240
        bbox = pic.getbbox()
        assert bbox and 390*ratio < bbox[2]-bbox[0] < pic.width and pic.getpixel((1,1))[3]==0
        x,y,x2,y2=bbox
        frame=pic.crop(bbox)
        width,height=round(frame.width/ratio),round(frame.height/ratio)
        frame=frame.resize((width,height),Image.Resampling.LANCZOS)
        frame.save(OUT/f'{i}.webp',quality=92,method=5)
        frames.append([round(x/ratio-620,2),round(y/ratio,2),width,height])
        print(f'{i:02}   {frames[-1]}',flush=True)
    browser.close()
(ROOT/'src/frames.js').write_text(
    '// GLB camera frames relative to the horizontal center of the vehicle viewport.\n'
    '// Generated with tools/render-transition.py. See public/models/highland/CREDITS.md.\n'
    'export const frames = '+json.dumps(frames,separators=(',',':'))+';\n',
    encoding='utf8')
