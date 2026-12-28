"""Measure Chromium animation callbacks during repeatable pointer gestures.

Use the same local server, browser, viewport and CPU factor for comparisons.
Includes actual input dispatch. Frame gaps are not a hardware FPS counter.
"""
import argparse
from math import sin, pi
from statistics import median
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default='http://127.0.0.1:4173/')
parser.add_argument('--cpu',type=int,default=1)
parser.add_argument('--software',action='store_true')
args=parser.parse_args()

def sample(p,name,x,y,dx,dy):
    p.mouse.move(x,y)
    p.mouse.down()
    p.evaluate("""()=>{
      window.cadence=[];
      window.moved=false;
      const el=document.querySelector('#originArrow'),jet=document.querySelector('[data-stream="0"]');
      const start=el.style.left;
      function tick(t){
        cadence.push(t);
        if(el.style.left!==start||Number(jet?.dataset.spread)>30||
             document.querySelector('#stage.is-orbit.is-dragging'))window.moved=true;
        window.callback=requestAnimationFrame(tick)
      }
      window.callback=requestAnimationFrame(tick);
    }""")
    for i in range(1,91):
        theta=2*pi*i/90
        p.mouse.move(x+dx*sin(theta),y+dy*(1-sin(theta+pi/2))*.5)
    p.mouse.up()
    times,changed=p.evaluate('()=>{cancelAnimationFrame(callback);return [cadence,moved]}')
    assert changed, f'{name} did not respond to the gesture'
    gaps=sorted(b-a for a,b in zip(times,times[1:]))
    assert gaps
    print(f'{name:12} {times[-1]-times[0]:5.0f} ms   median {median(gaps):5.1f} ms  '
          f'p95 {gaps[int(.95*(len(gaps)-1))]:5.1f} ms   max {max(gaps):5.1f} ms',flush=True)
    p.wait_for_timeout(350)

with sync_playwright() as pw:
    flags=['--use-angle=swiftshader','--enable-unsafe-swiftshader'] if args.software else ['--enable-gpu']
    b=pw.chromium.launch(args=flags)
    p=b.new_page(viewport={'width':1600,'height':1000},locale='zh-CN',reduced_motion='no-preference')
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    session=p.context.new_cdp_session(p)
    session.send('Emulation.setCPUThrottlingRate',{'rate':args.cpu})
    p.goto(args.url)
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.click('#fullButton')
    p.wait_for_timeout(1600)
    print('Chromium',b.version,'CPU ×',args.cpu,'· 90 moves per gesture',flush=True)
    for i in range(2):
        sample(p,'map',1160,452,270,200)
    p.click('#driverTempBtn')
    p.wait_for_timeout(500)
    sample(p,'vent',409,672,145,-120)
    p.click('#driverTempBtn')
    p.wait_for_timeout(500)
    # Include the first interaction that actually needs the model.
    stats=p.evaluate("""async()=>{
      const start=performance.now(),stamps=[start];
      const tick=()=>new Promise(resolve=>requestAnimationFrame(()=>{
        stamps.push(performance.now()); resolve();
      }));
      document.querySelector('.label-frunk').click();
      while(!document.querySelector('#stage:is(.is-rendered,.is-fallback)')){
        if(performance.now()-start>20000)throw Error('No vehicle render');
        await tick();
      }
      return [Math.round(performance.now()-start),
              Math.round(Math.max(...stamps.slice(1).map((v,i)=>v-stamps[i])))];
    }""")
    assert p.evaluate('window.__teslaUI.state.frunkOpen')
    p.wait_for_selector('#stage:is(.is-rendered,.is-fallback)')
    if p.locator('#stage.is-rendered').count():
        print(f'First 3D frame {stats[0]} ms   max callback delay {stats[1]} ms',flush=True)
        p.wait_for_timeout(1100)
        p.click('.label-frunk')
        p.wait_for_timeout(1100)
        p.mouse.move(230,530)
        p.mouse.down()
        p.mouse.move(248,530)
        p.mouse.up()
        p.wait_for_selector('#stage.is-rendered.is-orbit')
        p.wait_for_timeout(1300)
        sample(p,'orbit',276,528,114,50)
    else:
        print('WebGL unavailable. Skipped orbit and first-frame timing.')
    b.close()
    assert not errors,errors
