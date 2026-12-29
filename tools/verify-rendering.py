"""Regression tests for map presentation and delayed 3D, including file://.

The map uses the stock local data. No real location or user settings are read.
Chromium is launched with an isolated profile. Network access is disabled
for the disk version. Pass --url for the development or static preview.
"""
import argparse
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default=(root/'index.html').as_uri())
args=parser.parse_args()
local=args.url.startswith('file:')
size=dict(width=1600,height=1000)
errors=[]

def settled(p):
    p.wait_for_selector('#mapStage[data-ready=true]:not([aria-busy])',state='attached')

def load(b,mode='worker'):
    p=b.new_page(viewport=size,locale='zh-CN',has_touch=True,reduced_motion='no-preference')
    p.set_default_timeout(15000)
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.on('console',lambda msg:errors.append(msg.text) if msg.text.startswith('Map render') else None)
    if local:p.context.set_offline(True)
    if mode=='fallback':p.add_init_script('window.Worker=undefined')
    if mode=='failure':
        # Worker allowed at construction but fails to render its first frame.
        p.add_init_script("""window.Worker=class {
          postMessage(){ queueMicrotask(()=>this.onmessage({data:{error:'simulated error'}})) }
          terminate(){}
        }""")
    # Hold the first model request while CSS, map and camera gestures continue.
    p.add_init_script("""(()=>{
      window.requests=0;
      const gate=new Promise(res=>window.releaseModel=res);
      const append=HTMLHeadElement.prototype.appendChild,request=window.fetch;
      HTMLHeadElement.prototype.appendChild=function(node){
        if(node.src?.endsWith('/local/highland.js')){
          requests++;
          gate.then(()=>append.call(this,node));return node;
        }
        return append.call(this,node);
      };
      window.fetch=async function(input,...args){
        if(/\\/highland\\.(bin|glb)$/.test(String(input.url||input))){requests++;await gate;}
        return request.call(this,input,...args);
      };
      // Reflow in place so the test can rotate the emulated display.
      Element.prototype.requestFullscreen=()=>Promise.reject(new Error('embedded'));
    })()""")
    p.goto(args.url)
    p.click('#fullButton')
    settled(p)
    p.wait_for_function('document.getElementById("screen").getBoundingClientRect().width>1599')
    assert p.evaluate('requests')==0
    if mode=='worker':
        assert len(p.workers)==1
        url=p.workers[0].url
        assert url.startswith('blob:') if local else re.search(r'/src/map-worker(?:-[0-9a-f]{16})?\.js$',url),url
    else:
        assert not p.workers
    return p

def map_test(p):
    c=p.context.new_cdp_session(p)
    def touch(kind,points):
        c.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
    def covers():
        assert p.evaluate("""()=>{
          const a=document.querySelector('#mapBg').getBoundingClientRect();
          const b=document.querySelector('#mapStage').getBoundingClientRect();
          return a.left<=b.left+.1 && a.top<=b.top+.1 && a.right>=b.right-.1 && a.bottom>=b.bottom-.1;
        }""")
    covers()
    # The destination remains clickable in screen coordinates after a pan.
    p.mouse.move(938,491)
    p.mouse.down()
    p.mouse.move(1008,532,steps=5)
    p.mouse.up()
    settled(p)
    p.mouse.click(1333+70,242+41)
    expect(p.locator('#routeCard h3')).to_contain_text('泰合大厦')
    p.click('#routeCard [data-route=cancel]')
    settled(p)
    p.mouse.move(880,455)
    p.mouse.down()
    for x,y in [(1425,752),(1440,250),(703,218),(736,712),(1090,428)]:
        p.mouse.move(x,y,steps=4)
        p.evaluate('new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok())))')
        covers()
    p.mouse.up()
    settled(p)
    p.click('[data-map=pin]')
    settled(p)
    def pair(d):
        return [dict(x=1110-d,y=644,id=4),dict(x=1110+d,y=644,id=7)]
    touch('touchStart',pair(72))
    for distance in [105,141,190,218]:
        touch('touchMove',pair(distance))
    touch('touchEnd',[])
    settled(p)
    assert p.locator('#scaleText').inner_text() in ('10 m','20 m')
    covers()
    touch('touchStart',pair(223))
    for distance in [199,107,48,14]:
        touch('touchMove',pair(distance))
        covers()
    touch('touchCancel',[])
    settled(p)
    covers()
    assert not p.locator('#mapBg.dragging').count()
    p.click('[data-map=pin]')
    settled(p)
    expect(p.locator('#scaleText')).to_have_text('50 m')
    # Change theme, directions and city before the previous worker can finish.
    p.click('#cityName')
    p.click('[data-area=sh]')
    p.wait_for_selector('#mapStage[data-city=sh]')
    p.click('#cityName')
    p.click('[data-style=night]')
    p.click('[data-area=hf]')
    p.wait_for_selector('#mapStage[data-city=hf]')
    settled(p)
    expect(p.locator('#mapArea')).to_have_attribute('data-theme','night')
    p.fill('#navSearchInput','合肥南站')
    p.press('#navSearchInput','Enter')
    expect(p.locator('#routeCard h3')).to_contain_text('合肥南站')
    for w,h in [(1920,1080),(390,844),(844,390),(1366,768),(1600,1000)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_function('w=>Math.abs(document.querySelector("#screen").getBoundingClientRect().width-w)<1',arg=w)
        settled(p)
        covers()
        expect(p.locator('#routeDestPin')).to_be_in_viewport()
    p.click('#routeCard [data-route=cancel]')
    settled(p)
    assert p.evaluate('requests')==0

def vehicle_test(p):
    p.mouse.move(227,505)
    p.mouse.down()
    p.mouse.move(301,552,steps=4)
    p.mouse.up()
    p.wait_for_function('requests===1')
    assert p.evaluate('__teslaUI.state.view.yaw')!=2.337
    p.mouse.dblclick(219,508)
    p.wait_for_function('__teslaUI.state.view.yaw===2.337')
    p.keyboard.press('f')
    p.click('#parametersButton')
    for pref,value in [('paint','blue'),('skin','winter'),('paint','red'),('skin','lunar')]:
        p.click(f'[data-pref="{pref}"][data-value="{value}"]')
    p.click('#applyParameters')
    p.click('#fullButton')
    for i in range(3):
        p.click('.label-frunk')
    p.wait_for_function('__teslaUI.state.frunkOpen')
    p.wait_for_selector('#stage[aria-busy=true]')
    expect(p.locator('.parked-render:not(.wide-render)')).to_be_visible()
    handle=p.locator('#splitHandle').bounding_box()
    p.mouse.move(handle['x']+handle['width']/2,handle['y']+handle['height']/2)
    p.mouse.down()
    p.mouse.move(1608,447,steps=12)
    p.wait_for_selector('#stage.has-frames')
    p.evaluate('releaseModel()')
    p.wait_for_selector('#stage.is-ready')
    assert p.locator('#stage.has-frames').count()
    assert not p.locator('#stage.is-rendered').count()
    p.mouse.up()
    p.wait_for_selector('#screen.wide-car:not(.is-sliding)')
    p.wait_for_selector('#stage.is-rendered.is-live:not(.has-frames)')
    for field,val in [('skin','lunar'),('paint','red'),('frunkOpen',True)]:
        assert p.evaluate('key=>__teslaUI.state[key]',field)==val
    assert p.evaluate('requests')==1
    p.click('.mini-return')
    p.wait_for_selector('#screen:not(.wide-car):not(.is-sliding)')
    p.click('.label-frunk')
    p.wait_for_selector('#stage:not(.is-live):not(.has-frames)')
    assert p.evaluate('requests')==1

with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    p=load(b)
    map_test(p)
    print('Map bounds, POI, pan, pinch, cancellation, route and orientation OK',flush=True)
    p.close()
    p=load(b)
    vehicle_test(p)
    p.close()
    print('One delayed model request, reset, latest paint and exact split boundary OK',flush=True)
    for mode in ('fallback','failure'):
        p=load(b,mode)
        p.click('#compassBtn')
        settled(p)
        expect(p.locator('#compassBtn')).to_have_attribute('aria-label','切换车头朝上')
        p.click('#cityName')
        p.click('[data-area=sh]')
        p.wait_for_selector('#mapStage[data-city=sh]')
        p.close()
    print('Worker disabled and mid-render fallback OK',flush=True)
    b.close()
assert not errors,errors
