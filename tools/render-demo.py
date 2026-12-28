"""Capture the real parking transition by stepping Chromium's animation clock.

Requires Playwright, Chromium and Pillow with animated WebP support.
Only the two clicks and the hold time at the ends are scripted.
"""
import argparse
from datetime import datetime,timezone,timedelta
from io import BytesIO
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default='http://127.0.0.1:4173/')
parser.add_argument('--output',type=Path,default=ROOT/'docs/screenshots/cn-parking.webp')
parser.add_argument('--frames',type=Path,help='Optional directory for full-resolution samples')
args=parser.parse_args()
if args.frames:
    args.frames.mkdir(parents=True,exist_ok=True)
frames=[]
times=[]
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--disable-webgl'])
    p=browser.new_page(viewport={'width':1600,'height':1000},locale='zh-CN',timezone_id='Asia/Shanghai')
    p.on('pageerror',lambda err:errors.append(str(err)))
    start=datetime(2026,12,25,6,27,tzinfo=timezone.utc)
    p.clock.install(time=start)
    p.goto(args.url)
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.click('#fullButton')
    p.mouse.move(8,920)
    p.wait_for_load_state('networkidle')
    p.evaluate('document.fonts.ready')
    p.clock.pause_at(start+timedelta(minutes=1))
    p.clock.run_for(400)
    def capture(duration):
        buf=p.screenshot()
        if args.frames:
            (args.frames/('%02d.png'%len(frames))).write_bytes(buf)
        img=Image.open(BytesIO(buf)).convert('RGB')
        frames.append(img.resize((1024,640),Image.Resampling.LANCZOS))
        times.append(duration)
    capture(2200)
    for button in ('#splitHandle','.mini-return'):
        p.locator(button).evaluate('el=>el.click()')
        for _ in range(17):
            p.clock.run_for(32)
            capture(32)
        p.clock.run_for(64)
        assert p.locator('#screen.is-sliding').count()==0
        capture(1350 if button=='#splitHandle' else 160)
    assert p.locator('#screen.wide-car').count()==0 and not errors,errors
    browser.close()
args.output.parent.mkdir(parents=True,exist_ok=True)
frames[0].save(args.output,save_all=True,append_images=frames[1:],duration=times,loop=0,
               quality=89,method=5,allow_mixed=True)
with Image.open(args.output) as result:
    assert result.is_animated and result.n_frames>20
    print('Captured',result.n_frames,'frames,',args.output.stat().st_size,'bytes',flush=True)
