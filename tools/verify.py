"""Check the local Model 3 demo with a clean Chromium profile.
python tools/verify.py [--url http://127.0.0.1:4173/] [--screenshots]
Without --url the packaged file:// entry point is tested, with the network off.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url', default=(ROOT / 'index.html').as_uri())
parser.add_argument('--screenshots', action='store_true')
args = parser.parse_args()
errors = []
default_size = {'width': 1600, 'height': 1000}

def load(browser):
    page = browser.new_page(viewport=default_size, locale='zh-CN', device_scale_factor=1)
    page.set_default_timeout(8500)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('requestfailed', lambda r: errors.append(f'{r.url} {r.failure}'))
    page.on('response', lambda r: errors.append(f'{r.url} {r.status}') if r.status >= 400 else None)
    if args.url.startswith('file:'):
        page.context.set_offline(True)
    page.goto(args.url)
    page.wait_for_selector('#mapStage[data-ready=true]')
    page.evaluate('document.fonts.ready')
    return page

def snap(name):
    if not args.screenshots:
        return
    # Let the transition settle, clear any short-lived toast, and keep the
    # cursor away from hover targets. Capture the ordinary, unmodified page.
    p.wait_for_selector('#screen:not(.is-sliding)')
    p.click('#fullButton')
    p.wait_for_selector('body.is-immersive')
    p.mouse.move(3, 913)
    p.wait_for_timeout(350)
    if p.locator('#toast').count():
        p.wait_for_function("""() => {
            const t=document.querySelector('#toast');
            return t.hidden || !t.clientHeight || +getComputedStyle(t).opacity < .01
        }""")
    p.wait_for_selector('#mapStage[data-ready=true]:not([aria-busy])',state='attached')
    p.screenshot(path=ROOT/'docs/screenshots'/f'cn-{name}.png', animations='disabled')
    p.keyboard.press('f')
    p.wait_for_selector('body:not(.is-immersive)')

def screen_point(x,y):
    box=loc('#screen').bounding_box()
    return box['x']+x*box['width']/1600,box['y']+y*box['height']/1000

def drag(x, y, dx, dy):
    p.mouse.move(*screen_point(x,y))
    p.mouse.down()
    p.mouse.move(*screen_point(x+dx,y+dy),steps=6)
    p.mouse.up()

def gear(g):
    click('#topGearBtn')
    click(f'#gearMenu [data-gear="{g}"]')
    expect(loc('#screen')).to_have_attribute('data-gear', g)

def state(key, value):
    p.wait_for_function('([k,v]) => window.__teslaUI.state[k] === v',arg=[key,value])

def reset():
    p.reload()
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.wait_for_selector('.stage.is-deferred')
    expect(loc('#screen')).to_have_attribute('data-gear','P')

def check_layout_recovery():
    expect(loc('#fatalError')).to_be_hidden()
    # Read geometry in the same task as the removal, before any observer can
    # repair the inline values. Both panels must survive on CSS alone.
    split=loc('#screen').evaluate("""screen=>{
        for(const name of [...screen.style])if(name.startsWith('--'))screen.style.removeProperty(name);
        return ['leftPanel','mapStage'].map(id=>{
            const el=document.getElementById(id);
            return [el.offsetWidth,el.offsetHeight];
        });
    }""")
    assert split==[[614,916],[986,916]],split
    p.wait_for_function("document.getElementById('screen').style.getPropertyValue('--map-width')==='986px'")
    # Restore a damaged declaration at the same viewport size. A stale
    # resize cache must not skip the repair.
    for event in ('resize','pageshow','visibilitychange'):
        result=loc('#screen').evaluate("""(screen,event)=>{
            screen.style.setProperty('--split-width','0px');
            screen.style.removeProperty('--map-height');
            (event==='visibilitychange'?document:window).dispatchEvent(new Event(event));
            return [screen.style.getPropertyValue('--split-width'),screen.style.getPropertyValue('--map-height')];
        }""",event)
        assert result==['614px','916px'],(event,result)
    print('Parked CSS fallback, live repair and same-size page restoration OK',flush=True)

def check_layout():
    sizes=[(1280,800),(1920,1080),(2560,1080),(1024,768),(3840,2160),(844,390),(390,844),(1024,1024),(1600,1000)]
    for w,h in sizes:
        p.set_viewport_size({'width':w, 'height':h})
        p.click('#fullButton')
        p.wait_for_function('!!document.fullscreenElement')
        s = min(w/1600,h/1000)
        p.wait_for_function('w => Math.abs(document.querySelector("#screen").getBoundingClientRect().width-w)<1',arg=w)
        bounds = loc('#screen').bounding_box()
        assert abs(bounds['height']-h)<1 and abs(bounds['x'])<1 and abs(bounds['y'])<1,bounds
        car,road,bar=(loc(sel).bounding_box() for sel in ['#leftPanel','#mapStage','#dock'])
        assert abs(road['x']+road['width']-w)<1 and abs(road['y']+road['height']-bar['y'])<1,road
        assert abs(bar['width']-w)<1 and abs(bar['y']+bar['height']-h)<1 and abs(bar['height']-84*s)<1,bar
        if w>=h:
            assert abs(car['width']-road['x'])<1 and abs(car['height']-bar['y'])<1,car
        else:
            assert abs(car['height']-road['y'])<1 and abs(car['width']-w)<1,car
        assert abs(loc('#stage').evaluate('e=>e.getBoundingClientRect().width/e.getBoundingClientRect().height')-614/916)<.001
        for sel in ('#navSearchInput','#batteryBtn','.label-frunk','#chargerTag','#infoCard','#driverTempBtn'):
            expect(loc(sel)).to_be_in_viewport(ratio=.98)
            assert loc(sel).evaluate("""e=>{const r=e.getBoundingClientRect();
                return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"""),(sel,w,h)
        if w==1920 and args.screenshots:
            p.mouse.move(3,911)
            p.wait_for_selector('#mapStage[data-ready=true]:not([aria-busy])')
            p.wait_for_timeout(260)
            p.screenshot(path=ROOT/'docs/screenshots/cn-full-hd.png', animations='disabled')
        p.mouse.move(w/2,2)
        p.click('#exitFull')
        p.wait_for_function('!document.fullscreenElement && !document.body.classList.contains("is-immersive")')
    print('Native fullscreen and controls at',len(sizes),'sizes OK',flush=True)

with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    p=load(b)
    loc=p.locator
    click=p.click
    def esc():
        p.keyboard.press('Escape')
        p.wait_for_selector('#screen:not(.is-sliding)')
    p.wait_for_selector('.stage.is-deferred')
    check_layout_recovery()
    check_layout()
    snap('park-hefei')
    click('#splitHandle')
    expect(loc('#splitHandle')).to_have_attribute('aria-expanded','true')
    expect(loc('#dockApps [data-app=rear]')).to_be_visible()
    expect(loc('#dockApps .is-active')).to_have_count(0)
    p.wait_for_selector('#screen:not(.is-sliding)')
    snap('park-wide')
    for lid in ('frunk','trunk'):
        click('.label-'+lid)
        state(lid+'Open',True)
        box=loc('.label-'+lid+' .cl-name').bounding_box()
        assert box['y']+box['height']<screen_point(0,245)[1]
    p.wait_for_selector('.stage.is-rendered.is-live')
    p.wait_for_timeout(1200)
    snap('park-open')
    for lid in ('trunk','frunk'):
        click('.label-'+lid)
        state(lid+'Open',False)
    esc()
    expect(loc('#dockApps [data-app=nav]')).to_have_attribute('aria-pressed','true')
    click('#splitHandle')
    p.wait_for_selector('#screen:not(.is-sliding)')
    click('#dockApps [data-app=rear]')
    expect(loc('#appOverlay')).to_have_attribute('data-view','rear')
    expect(loc('#splitHandle')).to_have_attribute('aria-expanded','false')
    esc()
    drag(230,820,160,0)
    expect(loc('[data-card="0"]')).to_have_attribute('aria-pressed','true')
    drag(100,819,-70,0)
    expect(loc('#trips')).to_be_visible()
    drag(425,820,-150,0)
    expect(loc('#tyres')).to_be_visible()
    click('[data-card="1"]')
    click('#carLockBtn')
    state('locked',True)
    click('#topLockBtn')
    state('locked',False)
    drag(225,520,75,47)
    p.wait_for_selector('.stage.is-orbit.is-rendered')
    p.mouse.wheel(0,-140)
    p.wait_for_function('window.__teslaUI.state.view.zoom > 1.05')
    for opened in (True,False):
        click('#hotspots [data-part="doorsOpen"]')
        state('doorsOpen',opened)
    p.mouse.dblclick(*screen_point(278,510))
    p.wait_for_selector('.stage:not(.is-orbit):not(.is-live)')
    for part in ('frunkOpen','trunkOpen','chargePortOpen'):
        sel=f'#carHotspots [data-part="{part}"]'
        click(sel)
        state(part, True)
        p.wait_for_selector('.stage.is-rendered.is-live')
        click(sel)
        state(part, False)
    print('Home cards, lock, 3D, part controls OK',flush=True)
    click('.label-trunk')
    gear('R')
    state('trunkOpen',False)
    expect(loc('#cameraOverlay')).to_be_visible()
    p.wait_for_function("Array.from(document.querySelectorAll('#cameraOverlay img:not([hidden])')).every(i=>i.complete&&i.naturalWidth)")
    snap('reverse')
    gear('D')
    expect(loc('#cameraOverlay')).to_be_hidden()
    gear('N')
    gear('P')
    gear('R')
    reset()
    print('Gear, camera and restart OK',flush=True)
    def left():
        return loc('#originArrow').bounding_box()['x']
    origin=left()
    drag(1290,460,90,65)
    assert abs(left()-origin-90*loc('#screen').bounding_box()['width']/1600)<3
    p.mouse.wheel(0,-400)
    p.wait_for_function('document.querySelector("#ruler").clientWidth>38')
    p.mouse.wheel(0,-400)
    expect(loc('#scaleText')).to_have_text('20 m')
    click('#compassBtn')
    expect(loc('#compassBtn')).to_have_attribute('aria-label','切换车头朝上')
    click('[data-map=pin]')
    expect(loc('#scaleText')).to_have_text('50 m')
    assert abs(left()-origin)<1
    def route_to(name):
        click('#navSearchInput')
        loc('#navSearchInput').fill(name)
        expect(loc('#searchResults .sr-item').first).to_contain_text(name)
        p.keyboard.press('Enter')
        expect(loc('#routeCard h3')).to_contain_text(name)
        expect(loc('#routeCard [data-route=go]')).to_be_visible()
        expect(loc('#routeDestPin')).to_be_visible()
    route_to('合肥南站')
    snap('route')
    click('#routeCard [data-route=go]')
    p.wait_for_function('window.__teslaUI.route.started')
    click('#routeCard [data-route=cancel]')
    expect(loc('#routeCard')).to_be_hidden()
    click('#chargerTag')
    expect(loc('#searchResults .sr-item')).to_have_count(4)
    snap('chargers')
    esc()
    click('#cityName')
    click('[data-area=sh]')
    p.wait_for_selector('#mapStage[data-city=sh]')
    expect(loc('#cityName')).to_have_text('上海静安')
    snap('park-shanghai')
    click('#mapTools [data-map=bolt]')
    expect(loc('#searchResults .sr-item')).to_have_count(6)
    esc()
    route_to('静安寺')
    esc()
    click('#cityName')
    click('[data-area=hf]')
    p.wait_for_selector('#mapStage[data-city=hf]')
    click('#cityName')
    click('[data-style=night]')
    esc()
    expect(loc('#screen')).to_have_attribute('data-theme','night')
    snap('night')
    route_to('合肥南站')
    snap('route-night')
    esc()
    click('#cityName')
    click('[data-style=day]')
    esc()
    print('Map, routes, charging points, city and night mode OK',flush=True)
    click('#dockCarBtn')
    snap('controls')
    expect(loc('#controlsNav [data-cat]')).to_have_count(14)
    for cat in ('dynamics','charging','assist','locks','lights','seats','voice','schedule','safety','service','software','climate','display'):
        click(f'#controlsNav [data-cat={cat}]')
        expect(loc('#controlsContent')).not_to_be_empty()
        if cat=='dynamics':
            snap('dynamics')
            click('[data-key=acceleration][data-value=chill]')
            state('acceleration','chill')
        elif cat=='charging':
            snap('charging')
            loc('#ctrlChargeLimit').press('ArrowLeft')
            state('chargeLimit',99)
    click('[data-key=paint][data-value=red]')
    state('paint','red')
    p.wait_for_function("""()=>{const img=document.querySelector('.parked-render');return img.src.includes('standard-red/parked.webp') && img.naturalWidth}""")
    click('[data-key=paint][data-value=silver]')
    esc()
    click('#batteryBtn')
    expect(loc('#ctrlChargeLimit')).to_have_value('99')
    esc()
    reset()
    state('chargeLimit',99)
    state('acceleration','chill')
    print('All 14 settings panels, paint and persistence OK',flush=True)
    click('#driverTempBtn')
    expect(loc('[data-air]').first).to_be_visible()
    snap('climate')
    esc()
    for app in ('energy','rear'):
        click('#dockApps [data-app=apps]')
        if app=='energy':
            snap('launcher')
        click(f'#appGrid [data-app={app}]')
        expect(loc('#appOverlay')).to_have_attribute('data-view',app)
        snap(app)
        if app=='energy':
            click('[data-energy="1"]')
            expect(loc('[data-energy="1"]')).to_have_attribute('aria-pressed','true')
        else:
            click('[data-rear=lock]')
            expect(loc('[data-rear=lock]')).to_contain_text('解锁')
        esc()
    click('#dockApps [data-app=qq]')
    snap('music')
    click('[data-browse="搜索"]')
    loc('#songQuery').fill('晚风')
    expect(loc('#songRows .song-row')).to_have_count(1)
    click('#songRows [data-track="1"]')
    p.wait_for_function('window.__teslaUI.media.index===1 && window.__teslaUI.media.playing')
    esc()
    click('#dockApps [data-app=bluetooth]')
    click('[data-pop-act=toggle-bluetooth]')
    state('bluetooth',False)
    esc()
    click('#dockApps [data-app=phone]')
    expect(loc('#appBody')).to_contain_text('蓝牙已关闭')
    esc()
    print('Climate, launcher, energy, rear, music and phone OK',flush=True)
    b.close()
    b=pw.chromium.launch(args=['--disable-webgl'])
    p=load(b)
    p.click('.label-frunk')
    p.wait_for_selector('.stage.is-fallback')
    expect(p.locator('#mapBg')).to_be_visible()
    expect(p.locator('.label-frunk')).to_be_visible()
    expect(p.locator('img.parked-render:not(.wide-render)')).to_be_visible()
    p.wait_for_function('document.querySelector("img.parked-render").naturalWidth>0')
    b.close()
    assert not errors,errors
    print('WebGL fallback OK. No script or request failures.',flush=True)
