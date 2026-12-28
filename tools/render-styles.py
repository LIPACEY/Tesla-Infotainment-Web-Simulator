"""Render the optional static car styles from the same GLB as the main view."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
from base64 import b64decode
import sys

ROOT = Path(__file__).resolve().parents[1]
BASE = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
OUT = ROOT/'public/models/highland'
source=(ROOT/'src/vehicle.js').read_text(encoding='utf8').replace(
    '  onReady?.();', """
  window.still = (skin,paint,p)=>{
    stage.classList.add('is-live');
    canvas.style.width=(p?1240:614)+'px';
    resize();
    setState({skin,paint,lightsAuto:true});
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
    page=browser.new_page(viewport={'width':1600,'height':1000}, device_scale_factor=2)
    page.on('pageerror', lambda e: print(e,flush=True))
    page.on('console',lambda msg: print(msg.text[:500],flush=True) if msg.type=='error' else None)
    page.route('**/vehicle.js',lambda r:r.fulfill(status=200,content_type='application/javascript',body=source))
    page.goto(BASE,wait_until='domcontentloaded')
    page.wait_for_function("!!window.__teslaUI")
    page.evaluate("window.__teslaUI.loadVehicle()")
    page.wait_for_function("!!window.still && document.querySelector('.stage.is-ready')",timeout=30000)
    page.wait_for_timeout(1400)
    for skin in ('lunar','winter'):
        for wide in (0,1):
            img=page.evaluate("([skin,p])=>window.still(skin,'silver',p)",[skin,wide])
            pic=Image.open(BytesIO(b64decode(img))).convert('RGBA')
            rect=(4,131,1184,872) if wide else (-10,185,604,760)
            cropped=pic.crop(tuple(n*2 for n in rect))
            print(skin,wide,pic.size,cropped.getbbox(),flush=True)
            assert cropped.getbbox() and cropped.getpixel((1,1))[3]==0
            cropped.save(OUT/(skin+('-wide' if wide else '')+'.webp'),quality=97,method=5)
    browser.close()
