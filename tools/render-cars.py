"""Refresh transparent parked-car previews from the actual WebGL model.
Requires playwright, Pillow and a running local project (npm start).
"""
import io
from pathlib import Path
import argparse
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('base',nargs='?',default='http://127.0.0.1:4173/')
parser.add_argument('views',nargs='*')
parser.add_argument('--output',type=Path,default=ROOT/'public/models/highland')
args=parser.parse_args()
args.output.mkdir(parents=True,exist_ok=True)
BASE=args.base
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True,args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1600,'height':1000},device_scale_factor=3)
    source=(ROOT/'src/vehicle.js').read_text(encoding='utf8')
    page.route('**/vehicle.js',lambda r:r.fulfill(status=200,content_type='application/javascript',
        body=source.replace('Math.min(window.devicePixelRatio || 1, 2)','3').replace('  onReady?.();','  window.renderPreview=wake; onReady?.();')))
    # Use the in-page full display so the preview crop is exactly 1600×1000.
    page.add_init_script("Element.prototype.requestFullscreen=async()=>{throw Error('in-page render')}")
    page.goto(BASE,wait_until='domcontentloaded')
    page.wait_for_function("!!window.__teslaUI")
    page.evaluate("window.__teslaUI.loadVehicle()")
    page.click('#fullButton')
    page.wait_for_selector('body.is-immersive')
    assert abs(page.locator('#screen').bounding_box()['width']-1600)<.1
    page.wait_for_selector('.stage.is-ready',state='attached',timeout=18000)
    # On software graphics backends the context can be restored just after load.
    page.wait_for_timeout(1750)
    page.wait_for_selector('.stage.is-ready',state='attached',timeout=18000)
    page.evaluate("document.querySelector('#stage').classList.add('is-live');window.renderPreview()")
    page.wait_for_selector('.is-rendered',state='attached',timeout=30000)
    page.add_style_tag(content="""
        html,body,body.is-immersive,#screen,.left-panel,.studio-bg,.stage { background:transparent!important; }
        body *{visibility:hidden!important}
        #carCanvas{visibility:visible!important;opacity:1!important}
    """)
    for name,x,y,w,h in [('parked',0,226,614,575),('wide',215,175,1180,741),
                         ('reverse',0,0,614,916),('drive',0,0,614,916)]:
        if args.views and name not in args.views:
            continue
        if name in ('reverse','drive'):
            page.locator('#topGearBtn').evaluate('e=>e.click()')
            page.locator('#gearMenu [data-gear='+('R' if name=='reverse' else 'D')+']').evaluate('e=>e.click()')
            page.wait_for_function("document.querySelector('#carCanvas').width===1842")
        if name=='wide':
            page.evaluate("document.querySelector('#splitHandle').click()")
            page.wait_for_selector('#screen.wide-car:not(.is-sliding)',state='attached')
            page.wait_for_function("document.querySelector('#carCanvas').width>3200")
        page.evaluate("document.querySelector('#stage').classList.add('is-live');window.renderPreview()")
        page.wait_for_timeout(1900)
        res=page.screenshot(clip=dict(x=x,y=y,width=w,height=h),omit_background=True)
        preview=Image.open(io.BytesIO(res)).convert('RGBA')
        print(name,preview.size,preview.getbbox(),flush=True)
        bbox=preview.getbbox()
        assert bbox and bbox[2]-bbox[0]>(.23 if name in ("reverse","drive") else .6)*preview.width, 'Incomplete model render'
        assert preview.getpixel((1,1))[3]==0, 'Background must remain transparent'
        preview=preview.resize((w*2,h*2),Image.Resampling.LANCZOS)
        preview.save(args.output/f'{name}.webp',quality=98,method=6)
    browser.close()
