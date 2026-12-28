"""Regression tests for gestures, appearance, presentation and map privacy.

python tools/verify-interactions.py [--url http://127.0.0.1:4173/] [--screenshots] [--online]
The default run uses an offline browser and never reads the user's position.
--online only uses fixed synthetic coordinates for a test in Hangzhou.
"""
import argparse
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/screenshots'
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default=(ROOT/'index.html').as_uri())
parser.add_argument('--screenshots',action='store_true')
parser.add_argument('--online',action='store_true')
args=parser.parse_args()
errors=[]
remote=[]
size={'width':1600,'height':1000}

def load(browser,*,motion='no-preference',geo=False,online=False):
    p=browser.new_page(viewport=size,locale='zh-CN',has_touch=True,reduced_motion=motion)
    p.set_default_timeout(9000)
    p.on('pageerror',lambda error:errors.append(str(error)))
    def request(req):
        u=urlsplit(req.url)
        if u.scheme in ('http','https') and u.netloc!=urlsplit(args.url).netloc:
            remote.append(req.url)
            if u.hostname!='tiles.openfreemap.org':
                errors.append('Unexpected host '+u.netloc)
    p.on('request',request)
    p.on('response',lambda res:errors.append((res.status,res.url)) if res.status>=400 and 'tiles.openfreemap.org' not in res.url else None)
    p.on('requestfailed',lambda req:errors.append((req.failure,req.url)) if req.failure!='net::ERR_ABORTED' and 'tiles.openfreemap.org' not in req.url else None)
    if args.url.startswith('file:') and not online:
        p.context.set_offline(True)
    # Reject native fullscreen to exercise the embedded preview fallback.
    p.add_init_script("""Element.prototype.requestFullscreen=async()=>{throw new DOMException('Test: embedded page')};""")
    if geo:
        p.add_init_script("""window.positionCalls=[];
          Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
            getCurrentPosition(ok,bad,options){
              window.positionCalls.push(options);
              window.pendingPosition={ok,bad};
            }
          }})""")
    if online:
        p.context.grant_permissions(['geolocation'])
        p.context.set_geolocation({'longitude':120.155,'latitude':30.275,'accuracy':300})
    p.goto(args.url)
    ready(p)
    return p

def ready(p):
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.wait_for_selector('#stage:is(.is-deferred,.is-ready,.is-fallback)')
    p.evaluate('document.fonts.ready')

def state(p,key):
    return p.evaluate('k=>window.__teslaUI.state[k]',key)

def center(p,sel):
    box=p.locator(sel).bounding_box()
    return box['x']+box['width']/2,box['y']+box['height']/2

def scale(p):
    return p.locator('#screen').evaluate('s=>s.getBoundingClientRect().width/s.offsetWidth')

def settle(p,wide=None):
    p.wait_for_selector('#screen:not(.is-sliding)')
    if wide is not None:
        expect(p.locator('#splitHandle')).to_have_attribute('aria-expanded',str(wide).lower())

def snap(p,name):
    if not args.screenshots:
        return
    settle(p)
    p.evaluate("Promise.all([...document.images].filter(i=>i.src&&i.offsetWidth).map(i=>i.decode()))")
    p.mouse.move(3,913)
    p.wait_for_timeout(450)
    p.wait_for_function("()=>{const e=document.querySelector('#toast');return e.hidden||!e.clientHeight||+getComputedStyle(e).opacity<.01}")
    OUT.mkdir(parents=True,exist_ok=True)
    p.wait_for_selector('#mapStage[data-ready=true]:not([aria-busy])',state='attached')
    p.screenshot(path=OUT/f'cn-{name}.png',animations='disabled')

def presentation(p):
    for width,height in [(1920,1080),(844,390),(390,844),(1024,768),(1600,1000)]:
        p.set_viewport_size({'width':width,'height':height})
        p.click('#parametersButton')
        for sel in ('#parametersPanel','#simTools','#screen'):
            expect(p.locator(sel)).to_be_in_viewport(ratio=.98)
        panel=p.locator('#parametersPanel').bounding_box()
        screen=p.locator('#screen').bounding_box()
        assert screen['x']+screen['width']<=panel['x']+.1 or screen['y']+screen['height']<=panel['y']+.1
        p.click('#fullButton')
        assert not p.evaluate('!!document.fullscreenElement')
        expect(p.locator('#simTools')).to_be_hidden()
        expect(p.locator('#parametersPanel')).to_be_hidden()
        assert abs(scale(p)-min(width/1600,height/1000))<.001
        rect=p.locator('#screen').bounding_box()
        assert max(abs(rect['x']),abs(rect['y']),abs(rect['width']-width),abs(rect['height']-height))<1,rect
        p.tap('#driverTempBtn')
        p.tap('#fullEdge')
        expect(p.locator('#fullEdge')).to_have_attribute('aria-expanded','true')
        expect(p.locator('#airPanel')).to_be_visible()
        p.tap('#exitFull')
        expect(p.locator('#simTools')).to_be_visible()
        expect(p.locator('#airPanel')).to_be_visible()
        p.tap('#driverTempBtn')
    p.keyboard.press('f')
    p.add_style_tag(content=':root{--safe-left:45px;--safe-right:20px;--safe-top:15px;--safe-bottom:19px}')
    p.evaluate('dispatchEvent(new Event("resize"))')
    rect=p.locator('#screen').bounding_box()
    assert rect['x']>=44.9 and rect['y']>=14.9 and rect['x']+rect['width']<=1580.1 and rect['y']+rect['height']<=981.1
    p.keyboard.press('Escape')
    p.reload()
    ready(p)
    print('Window, panel, touch exit, fallback fullscreen and screen insets OK',flush=True)

def appearance(p):
    p.click('#parametersButton')
    def set_value(key,v):
        field=p.locator('[data-setting='+key+']')
        field.fill(str(v))
        field.press('Enter')
    for key,value,want in [('tripA',-2,0),('ratedRange',1250,1200),('odometer',1278430,999999),
                           ('tripA',326.74,326.7),('sinceCharge',92.8,92.8),('odometer',28391,28391),
                           ('ratedRange',525,525),('battery',80,80)]:
        set_value(key,value)
        assert state(p,key)==want,(key,state(p,key))
    for sel,want in [('#simBattery','80% · 420 km'),('#batteryPct','420 km'),('#tripKm','326.7'),
                     ('#sinceKm','92.8'),('#totalKm','28391')]:
        expect(p.locator(sel)).to_have_text(want)
    def pref(key,value):
        p.click(f'[data-pref="{key}"][data-value="{value}"]')
    pref('showPercent','true')
    expect(p.locator('#batteryPct')).to_have_text('80%')
    pref('displayMode','夜间')
    expect(p.locator('#screen')).to_have_attribute('data-theme','night')
    pref('displayMode','日间')
    pref('showPercent','false')
    for paint in ('silver','pearl','stealth','red','blue'):
        pref('paint',paint)
        for skin in ('standard','lunar','winter'):
            pref('skin',skin)
            assert state(p,'skin')==skin and state(p,'paint')==paint
            p.evaluate("""async([paint,skin])=>{
              const base='./public/models/highland/';
              const src=paint==='silver'?base+(skin==='standard'?'parked':skin)+'.webp':
                base+'variants/'+skin+'-'+paint+'/parked.webp';
              const selected=document.querySelector('[data-pref=skin][aria-pressed=true] img');
              const car=document.querySelector('.parked-render:not(.wide-render)');
              if(selected.getAttribute('src')!==src||car.getAttribute('src')!==src)throw Error('Preview mismatch '+src);
              const imgs=[...document.querySelectorAll('.skin-options img, .parked-render')];
              const standard=skin==='standard'&&paint==='silver';
              for(let i=0;i<(standard?33:4);i++){
                const im=new Image();
                im.src=base+(standard?'motion/':'variants/'+skin+'-'+paint+'/')+i+'.webp';
                imgs.push(im);
              }
              await Promise.all(imgs.map(i=>i.decode()));
              if(imgs.some(i=>!i.naturalWidth))throw Error('Incomplete car images');
            }""",[paint,skin])
    p.evaluate("""()=>{for(const value of ['stealth','pearl','silver','red','blue','red','lunar']){
      document.querySelector('#parametersPanel [data-value='+value+']').click();
    }}""")
    p.wait_for_function("""()=>{const img=document.querySelector('.parked-render');return img.src.includes('lunar-red/')&&img.complete&&img.naturalWidth}""")
    p.click('#applyParameters')
    p.reload()
    ready(p)
    assert state(p,'skin')=='lunar' and state(p,'paint')=='red' and state(p,'odometer')==28391
    p.click('#batteryBtn')
    expect(p.locator('#controlsContent')).to_contain_text('420 km')
    p.click('#controlsNav [data-cat=software]')
    expect(p.locator('#controlsContent')).to_contain_text('28391 km')
    p.keyboard.press('Escape')
    p.click('#dockApps [data-app=apps]')
    p.click('#appGrid [data-app=energy]')
    p.click('[data-energy="2"]')
    expect(p.locator('#appBody')).to_contain_text('326.7 km')
    p.keyboard.press('Escape')
    p.click('#parametersButton')
    p.click('#defaultParameters')
    p.click('#closeParameters')
    assert state(p,'skin')=='standard' and state(p,'paint')=='silver' and state(p,'odometer')==117
    print('15 paint/style combinations, images, fast edits, limits, persistence and linked panels OK',flush=True)

def motion(p):
    p.set_viewport_size(dict(width=1140,height=720))
    p.click('#navSearchInput')
    p.fill('#navSearchInput','合肥南站')
    p.keyboard.press('Enter')
    expect(p.locator('#routeCard h3')).to_contain_text('合肥南站')
    p.wait_for_timeout(300)
    def marker():
        return p.locator('#originArrow').bounding_box()
    start=marker()
    x,y=center(p,'#splitHandle')
    unit=986*scale(p)
    p.mouse.move(x,y)
    p.mouse.down()
    def progress():
        return p.evaluate("Number(document.querySelector('#leftPanel').style.getPropertyValue('--expand'))")
    for d in (.12,.53,.81,.27,.55,.84):
        p.mouse.move(x+unit*d,y,steps=3)
        assert abs(progress()-d)<.006,(progress(),d)
        expect(p.locator('#stage.has-frames')).to_have_count(1)
    p.mouse.up()
    settle(p,True)
    p.click('.mini-return')
    settle(p,False)
    expect(p.locator('#routeCard h3')).to_contain_text('合肥南站')
    assert all(abs(v-marker()[k])<1 for k,v in start.items())
    p.click('#routeCard [data-route=cancel]')
    # Request reversal while the animation is still in flight.
    track=p.evaluate("""async()=>{
      const h=document.querySelector('#splitHandle'),s=document.querySelector('#screen');
      const read=()=>Number(document.querySelector('#leftPanel').style.getPropertyValue('--expand'));
      const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      let samples=[];
      h.click();
      while(read()<.28&&s.classList.contains('is-sliding'))await frame();
      samples.push(read());h.click();samples.push(read());
      while(s.classList.contains('is-sliding')){await frame();samples.push(read());}
      return samples;
    }""")
    assert 0<track[0]<1 and track[0]==track[1] and track[-1]==0 and track==sorted(track,reverse=True),track
    # Touch cancellation rolls back to the last settled view.
    c=p.context.new_cdp_session(p)
    def touch(kind,pts):
        c.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=pts))
    touch('touchStart',[dict(x=x,y=y,id=1)])
    touch('touchMove',[dict(x=x+unit*.4,y=y,id=1)])
    p.wait_for_timeout(80)
    assert .38<progress()<.42
    touch('touchCancel',[])
    settle(p,False)
    assert progress()==0
    p.emulate_media(reduced_motion='reduce')
    p.click('#splitHandle')
    assert progress()==1
    p.click('#parametersButton')
    p.keyboard.press('Escape')
    p.keyboard.press('Escape')
    assert progress()==0
    p.emulate_media(reduced_motion='no-preference')
    p.set_viewport_size(size)
    print('Drag, reverse mid-flight, touch cancel, route retention and reduced motion OK',flush=True)

def vents(p):
    left='[data-stream="0"]'
    right='[data-stream="1"]'
    def reading(sel=left):
        return p.locator(sel).evaluate('e=>[Number(e.dataset.spread),Number(e.dataset.height),e.classList.contains("adjusting")]')
    def verify(a,b,active=False,sel=left):
        got=reading(sel)
        assert abs(got[0]-a)<=2 and abs(got[1]-b)<=2 and got[2]==active,(sel,got,a,b,active)
    def reset():
        p.locator(left).press('Home')
        p.locator(right).press('Home')
    def air(key):
        p.locator(f'[data-air="{key}"]').first.click()
    def open_panel():
        p.click('#driverTempBtn')
        p.wait_for_selector(left)
        p.wait_for_timeout(385)
    open_panel()
    for width,height in [(1600,1000),(1270,700),(844,390)]:
        p.set_viewport_size(dict(width=width,height=height))
        reset()
        x,y=center(p,left)
        s=scale(p)
        p.mouse.move(x,y)
        p.mouse.down()
        verify(0,0,True)
        p.mouse.move(x-112*s,y-132*s,steps=8)
        verify(112,-132,True)
        p.mouse.up()
        verify(112,-132)
        verify(0,0,False,right)
        p.mouse.click(x-40*s,y+10*s)
        verify(112,-132)
        # At a limit, reversing a small distance must move the jet immediately.
        p.mouse.move(x-90*s,y)
        p.mouse.down()
        p.mouse.move(x-305*s,y-198*s,steps=5)
        verify(160,-175,True)
        p.mouse.move(x-277*s,y-158*s)
        verify(132,-135,True)
        p.mouse.up()
        p.mouse.dblclick(x,y)
        verify(0,0)
        p.mouse.move(x,y)
        p.mouse.down()
        p.mouse.move(x,y-83*s,steps=5)
        assert p.locator(left+' .jet-face').first.evaluate("e=>Number(getComputedStyle(e).opacity)>.3")
        p.mouse.move(x+170*s,y+160*s,steps=4)
        p.mouse.up()
        verify(160,85)
    p.set_viewport_size(size)
    reset()
    p.locator(left).press('ArrowUp')
    p.locator(left).press('ArrowLeft')
    verify(10,-10)
    p.keyboard.press('Escape')
    p.wait_for_selector('#tempPopover',state='hidden')
    open_panel()
    verify(10,-10)
    reset()
    p.click('#fullButton')
    c=p.context.new_cdp_session(p)
    def touch(kind,points):
        c.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
        p.wait_for_timeout(65)
    x,y=center(p,left)
    u,v=center(p,right)
    points=[dict(x=x,y=y,id=1),dict(x=u,y=v,id=2)]
    touch('touchStart',points)
    points[0].update(x=x-117,y=y-154)
    points[1].update(x=u+100,y=v+51)
    touch('touchMove',points)
    verify(117,-154,True)
    verify(100,51,True,right)
    snap(p,'vent')
    touch('touchEnd',[])
    verify(117,-154)
    verify(100,51,False,right)
    touch('touchStart',points)
    touch('touchCancel',[])
    verify(117,-154)
    verify(100,51,False,right)
    p.keyboard.press('f')
    # Simulate a second tap turning the fan off during a drag.
    for key in ('vent1','power','rear'):
        x,y=center(p,left)
        p.mouse.move(x,y)
        p.mouse.down()
        verify(117,-154,True)
        p.locator('[data-air="'+key+'"]').first.evaluate('e=>e.click()')
        expect(p.locator(left)).to_be_hidden()
        p.mouse.move(x+100,y)
        p.mouse.up()
        air('front' if key=='rear' else key)
        verify(117,-154)
    p.keyboard.press('Escape')
    p.wait_for_selector('#tempPopover',state='hidden')
    print('Independent vents, scaled drags, bounds, flat angle, taps, keys and multi-touch cancel OK',flush=True)

def locations(p):
    stage=p.locator('#mapStage')
    def begin():
        if p.locator('#mapOptions').evaluate('e=>e.hidden'):
            p.click('#mapTools [data-map=globe]')
        p.click('#locateButton')
        expect(p.locator('#locateButton')).to_have_attribute('aria-busy','true')
        assert not p.evaluate('positionCalls.at(-1).enableHighAccuracy')
    def give(lon,lat):
        p.evaluate('([longitude,latitude])=>pendingPosition.ok({coords:{longitude,latitude,accuracy:200}})',[lon,lat])
    def finished():
        p.wait_for_function("!document.querySelector('#locateButton').hasAttribute('aria-busy')")
    assert p.evaluate('positionCalls.length')==0 and not remote
    p.click('#navSearchInput')
    p.fill('#navSearchInput','合肥南站')
    p.keyboard.press('Enter')
    expect(p.locator('#routeCard h3')).to_contain_text('合肥南站')
    for code,phrase in [(1,'未获定位权限'),(2,'暂时无法定位'),(3,'定位超时')]:
        begin()
        p.evaluate('code=>pendingPosition.bad({code})',code)
        finished()
        expect(p.locator('#toast')).to_contain_text(phrase)
        expect(p.locator('#routeCard h3')).to_contain_text('合肥南站')
    for exit_action in ['button','escape','city']:
        begin()
        if exit_action=='button':
            p.click('#locateButton')
        elif exit_action=='escape':
            p.keyboard.press('Escape')
        else:
            p.click('[data-area="hf"]')
        finished()
        give(120.155,30.275)
        p.wait_for_timeout(180)
        expect(stage).to_have_attribute('data-located','false')
    for city,lon,lat in [('sh',121.45622,31.22781),('hf',117.34111,31.80194)]:
        begin()
        give(lon,lat)
        finished()
        expect(stage).to_have_attribute('data-city',city)
        expect(stage).to_have_attribute('data-located','true')
        expect(p.locator('#cityName')).to_have_text('当前位置附近')
        p.click('#navSearchInput')
        expect(p.locator('#searchResults .sr-item').first).to_be_visible()
        p.keyboard.press('Escape')
        p.click('#mapTools [data-map=pin]')
        saved=p.evaluate('JSON.stringify(localStorage)+JSON.stringify(sessionStorage)')
        assert str(round(lon,3)) not in saved and str(round(lat,3)) not in saved
    assert not remote,remote
    # Intercept every third-party call for the failure case. No online provider
    # is contacted during normal tests, including when the project runs on HTTP.
    p.route('https://tiles.openfreemap.org/**',lambda r:r.abort())
    begin()
    give(120.155,30.275)
    finished()
    expect(p.locator('#toast')).to_contain_text('未能读取附近路网')
    expect(stage).to_have_attribute('data-city','hf')
    expect(stage).to_have_attribute('data-located','true')
    assert all(u=='https://tiles.openfreemap.org/planet' for u in remote),remote
    p.reload()
    ready(p)
    expect(stage).to_have_attribute('data-located','false')
    assert p.evaluate('positionCalls.length')==0
    print('Permission errors, cancellation, stale replies, offline areas and network failure OK',flush=True)

def online(p):
    remote.clear()
    p.click('#fullButton')
    p.click('#mapTools [data-map=globe]')
    p.click('#locateButton')
    p.wait_for_function("!document.querySelector('#locateButton').hasAttribute('aria-busy')",timeout=32000)
    expect(p.locator('#mapStage')).to_have_attribute('data-city','nearby')
    expect(p.locator('#onlineCredits')).to_be_visible()
    assert 1<len(remote)<=10 and all(url.startswith('https://tiles.openfreemap.org/planet') for url in remote),remote
    assert not any('120.155' in url or '30.275' in url for url in remote)
    snap(p,'nearby')
    p.click('#navSearchInput')
    p.fill('#navSearchInput','武林广场')
    expect(p.locator('#searchResults .sr-item').first).to_contain_text('武林广场')
    p.keyboard.press('Enter')
    expect(p.locator('#routeCard h3')).to_contain_text('武林广场')
    p.click('#splitHandle')
    settle(p,True)
    p.click('.mini-return')
    settle(p,False)
    expect(p.locator('#routeCard h3')).to_contain_text('武林广场')
    p.keyboard.press('Escape')
    p.click('#mapTools [data-map=globe]')
    p.click('[data-area=sh]')
    expect(p.locator('#cityName')).to_have_text('上海静安')
    expect(p.locator('#onlineCredits')).to_be_hidden()
    print('Hangzhou sample using real tiles, search and city switching OK',flush=True)

def showcase(p):
    p.click('#parametersButton')
    p.click('[data-pref=paint][data-value=red]')
    p.click('[data-pref=skin][data-value=lunar]')
    p.fill('[data-setting=odometer]','26380')
    p.fill('[data-setting=tripA]','612.3')
    p.locator('[data-setting=tripA]').press('Enter')
    snap(p,'parameters')
    p.click('#applyParameters')
    p.click('#fullButton')
    p.click('#splitHandle')
    settle(p,True)
    snap(p,'lunar')
    p.keyboard.press('f')
    p.click('#parametersButton')
    p.click('[data-pref=paint][data-value=pearl]')
    p.click('[data-pref=skin][data-value=winter]')
    p.click('[data-pref=displayMode][data-value="夜间"]')
    p.click('#fullButton')
    snap(p,'winter')
    p.click('.label-frunk')
    p.wait_for_selector('#stage.is-rendered.is-live')
    p.wait_for_timeout(1200)
    assert state(p,'frunkOpen')
    p.click('#splitHandle')
    settle(p,False)
    p.wait_for_selector('#stage.is-rendered.is-live:not(.held-pose)')
    assert state(p,'frunkOpen')
    p.click('.label-frunk')
    p.wait_for_selector('#stage:not(.is-live)')
    print('3D festive style, open frunk, split and wide views OK',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--disable-webgl'])
    p=load(browser)
    presentation(p)
    appearance(p)
    motion(p)
    vents(p)
    p.close()
    p=load(browser,geo=True)
    locations(p)
    p.close()
    if args.online:
        p=load(browser,online=True)
        online(p)
        p.close()
    browser.close()
    browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    p=load(browser)
    showcase(p)
    browser.close()
    assert not errors,errors
    print('Interaction checks passed.',flush=True)
