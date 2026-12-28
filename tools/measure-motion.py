"""Measure the parking transition with Chromium's animation-frame clock.
This measures requestAnimationFrame cadence, not monitor or GPU presentation.
No performance thresholds are imposed on other devices.
"""
import argparse
from statistics import median
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default='http://127.0.0.1:4173/')
parser.add_argument('--software',action='store_true',help='Use the SwiftShader software renderer')
args=parser.parse_args()

def measure(page,scenario):
    # Include the first use of each style. Give decoding a chance to finish,
    # as when selecting a paint, viewing it and then dragging the handle.
    page.wait_for_timeout(1100 if scenario!='silver' else 450)
    for direction in ('expand','collapse'):
        stats=page.evaluate("""()=>new Promise(resolve=>{
          const screen=document.querySelector('#screen');
          const handle=document.querySelector('#splitHandle');
          const panel=document.querySelector('#leftPanel');
          const start=performance.now(),times=[],progress=[];
          function tick(now){
            times.push(now-start);
            progress.push(Number(panel.style.getPropertyValue('--expand')));
            if(screen.classList.contains('is-sliding'))requestAnimationFrame(tick);
            else resolve({times,progress});
          }
          handle.click();requestAnimationFrame(tick);
        })""")
        t=stats['times']
        pos=stats['progress']
        gaps=[v-u for u,v in zip(t,t[1:])]
        assert pos[-1]==int(direction=='expand') and pos==sorted(pos,reverse=direction=='collapse')
        assert gaps,'Expected timed animation, check the motion setting.'
        print(f'{scenario:10s} {direction:9s} {t[-1]:5.0f} ms   {len(t):2d} callbacks   '
              f'median {median(gaps):5.1f} ms   max {max(gaps):5.1f} ms',flush=True)

with sync_playwright() as pw:
    flags=['--use-angle=swiftshader','--enable-unsafe-swiftshader'] if args.software else ['--enable-gpu']
    browser=pw.chromium.launch(args=flags)
    p=browser.new_page(viewport={'width':1600,'height':1000},locale='zh-CN',reduced_motion='no-preference')
    p.goto(args.url)
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.wait_for_selector('#stage:is(.is-deferred,.is-ready,.is-fallback)')
    measure(p,'silver')
    for setting,value in [('paint','blue'),('skin','winter')]:
        p.click('#parametersButton')
        p.click(f'[data-pref={setting}][data-value={value}]')
        p.click('#applyParameters')
        measure(p,value)
    p.click('.label-frunk')
    p.wait_for_selector('#stage:is(.is-rendered,.is-fallback)')
    if p.locator('#stage.is-ready').count():
        p.wait_for_selector('#stage.is-rendered.is-live')
        measure(p,'frunk')
    else:
        print('No WebGL 2. Skipped live frunk rendering.')
    browser.close()
