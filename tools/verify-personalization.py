"""Exercise driver, device and contact preferences in a fresh storage area.
By default this checks the bundled file entry with networking disabled.
Use --url http://127.0.0.1:4173/dist/ to check a static subdirectory.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright,expect

ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default=(ROOT/'index.html').as_uri())
parser.add_argument('--screenshots',action='store_true')
args=parser.parse_args()
errors=[]
outside=[]
KEY='tesla-m3-highland-touchscreen.cn.v4'

def snap(p,name):
    if not args.screenshots:return
    p.evaluate('Promise.all([...document.images].filter(i=>i.src&&i.offsetWidth).map(i=>i.decode()))')
    p.locator('#personalOptions').evaluate('e=>e.scrollTop=0')
    p.mouse.move(3,887)
    p.wait_for_timeout(420)
    p.wait_for_function("()=>+getComputedStyle(document.querySelector('#toast')).opacity<.01")
    p.wait_for_selector('#mapStage[data-ready=true]:not([aria-busy])',state='attached')
    p.screenshot(path=ROOT/'docs/screenshots'/f'cn-{name}.png',animations='disabled')

def ready(p):
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.evaluate('document.fonts.ready')

def start(browser,setup=None):
    p=browser.new_page(viewport=dict(width=1600,height=1000),has_touch=True,locale='zh-CN')
    p.set_default_timeout(6000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('requestfailed',lambda r:errors.append((r.url[:145],r.failure)))
    p.on('response',lambda r:errors.append((r.url[:145],r.status)) if r.status>=400 else None)
    p.on('request',lambda r:outside.append(r.url[:90]) if r.url.startswith(('https:','http:')) and not r.url.startswith(args.url) else None)
    if args.url.startswith('file:'):p.context.set_offline(True)
    if setup:p.add_init_script(setup)
    p.goto(args.url)
    ready(p)
    return p

def state(p):
    return p.evaluate('window.__teslaUI.state')

def current(p):
    s=state(p)
    return next(x for x in s['profiles'] if x['name']==s['profile'])

def fill(p,key,value,dialog=False):
    selector=('#personalDialog ' if dialog else '#personalOptions ')+f'[data-person-field="{key}"]'
    p.fill(selector,value)

def tab(p,key):
    p.click(f'[data-page="{key}"]')
    expect(p.locator(f'[data-page="{key}"]')).to_have_attribute('aria-pressed','true')

def act(p,key,index=None):
    p.click(f'#personalOptions [data-person="{key}"]'+(f'[data-i="{index}"]' if index!=None else ''))

def submit(p):
    p.click('dialog [type=submit]')
    expect(p.locator('#personalDialog')).to_be_hidden()

def check_layout(p):
    assert p.evaluate("""()=>{
        let a=document.querySelector('#profileBtn').getBoundingClientRect(),b=document.querySelector('#sentryBtn').getBoundingClientRect();
        return a.right<=b.left&&[...document.querySelectorAll('.sim-options, .sim-panel, .personal-field')].every(e=>!e.offsetWidth||e.scrollWidth<=e.clientWidth+1);
    }""")

def exercise(p):
    loc=p.locator
    click=p.click
    expect(loc('#profileName')).to_have_text('已保存')
    click('#profileBtn')
    click('#profilePop [data-manage=driver]')
    expect(loc('[data-avatar]')).to_have_count(10)
    p.wait_for_function("()=>[...document.querySelectorAll('[data-avatar] img')].every(i=>i.complete&&i.naturalWidth===256)")
    fill(p,'name','十八月')
    click('[data-avatar=tide]')
    expect(loc('#profileName')).to_have_text('十八月')
    expect(loc('#profileImage')).to_have_attribute('src','./public/assets/avatars/tide.webp')
    fill(p,'vehicleName','晚风号')
    p.locator('[data-person-field=vehicleName]').press('Enter')
    snap(p,'profile')
    click('[data-person=place][data-slot=home]')
    p.fill('#placeQuery','合肥南站')
    click('[data-hit="0"]')
    assert current(p)['places']['hf']['home']=='合肥南站'
    click('#applyParameters')
    click('#splitHandle')
    p.wait_for_selector('#screen.wide-car:not(.is-sliding)')
    click('[data-quicknav=home]')
    expect(loc('.rc-title h3')).to_contain_text('合肥南站')
    p.wait_for_selector('#screen:not(.is-sliding)')
    click('[data-route=cancel]')
    click('#parametersButton')
    tab(p,'driver')
    check_layout(p)
    fill(p,'name','访客')
    expect(loc('#prefStatus')).to_contain_text('已存在')
    assert state(p)['profile']=='十八月'
    fill(p,'name','一二三四五六七八九十·🎈<img onerror>')
    check_layout(p)
    assert loc('#profileName img').count()==0
    fill(p,'name','十八月')
    act(p,'new-driver')
    fill(p,'name','路过的云',True)
    submit(p)
    assert state(p)['profile']=='路过的云'
    assert len(state(p)['profiles'])==4
    assert current(p)['places']['hf']['home']!='合肥南站'
    tab(p,'devices')
    fill(p,'phone','云的手机')
    fill(p,'number','138 **** 0507')
    act(p,'new-device')
    fill(p,'label','随身听',True)
    submit(p)
    assert current(p)['device']==1
    act(p,'edit-device',1)
    fill(p,'label','夏夜 iPad',True)
    submit(p)
    act(p,'new-network')
    fill(p,'label','车库 Wi-Fi',True)
    submit(p)
    act(p,'edit-network',1)
    fill(p,'label','星空车库 5G',True)
    submit(p)
    click('[data-person=cell]:has-text("5G")')
    p.locator('[data-person-field=signal]').press('Home')
    p.locator('[data-person-field=signal]').press('ArrowRight')
    assert state(p)['signal']==1
    assert loc('.cell-signal i.no-signal').count()==4
    p.locator('[data-person-field=signal]').blur()
    snap(p,'devices')
    tab(p,'contacts')
    act(p,'new-contact')
    for k,v in [('name','小北'),('tel','131 **** 2026'),('note','周末徒步')]:
        fill(p,k,v,True)
    submit(p)
    act(p,'edit-contact',4)
    fill(p,'name','小北 <b>云</b>',True)
    submit(p)
    click('#applyParameters')
    p.reload();ready(p)
    assert current(p)['phone']=='云的手机' and current(p)['device']==1
    assert state(p)['networks'][1]=='星空车库 5G' and state(p)['network']==1
    click('#dockApps [data-app=phone]')
    expect(loc('.phone-overview')).to_contain_text('138 **** 0507')
    expect(loc('.phone-history')).to_contain_text('夏夜 iPad')
    expect(loc('.phone-row').last).to_be_disabled()
    click('.pair-phone')
    expect(loc('.phone-row').last).to_be_enabled()
    expect(loc('.phone-row').last).to_contain_text('小北 <b>云</b>')
    assert loc('.phone-row-copy b b').count()==0
    loc('.phone-row').last.click()
    expect(loc('.phone-hero')).to_contain_text('小北 <b>云</b>')
    click('#profileBtn')
    click('[data-pop-act=set-profile][data-index="0"]')
    expect(loc('.phone-overview')).to_contain_text('十八月')
    expect(loc('.phone-row')).to_have_count(4)
    assert current(p)['number']==''
    p.keyboard.press('Escape')
    click('#dockCarBtn')
    assert loc('.quick-cn .paired-row').first.evaluate("el=>getComputedStyle(el).display==='grid'")
    click('#networkButton')
    expect(loc('#wifiPop')).to_contain_text('星空车库 5G')
    expect(loc('#wifiPop')).to_contain_text('5G · 1 格')
    click('[data-pop-act=toggle-wifi]')
    assert state(p)['wifi']==False
    click('[data-pop-act=set-network][data-index="0"]')
    assert state(p)['network']==0 and state(p)['wifi']
    p.keyboard.press('Escape')
    click('#btButton')
    expect(loc('#btPop')).to_contain_text('iPhone 15')
    p.keyboard.press('Escape')
    click('[data-cat=software]')
    expect(loc('.model-name')).to_have_text('晚风号')
    click('.model-name button')
    expect(loc('[data-person-field=vehicleName]')).to_have_value('晚风号')
    click('#applyParameters')
    click('#controlsClose')
    click('#dockApps [data-app=qq]')
    expect(loc('.music-avatar')).to_have_attribute('src','./public/assets/avatars/tide.webp')
    p.keyboard.press('Escape')
    print('Drivers, linked settings, renamed devices, contacts, calls, storage and escaping OK',flush=True)

def uploads(p):
    import base64
    p.click('#fullButton')
    expect(p.locator('#simTools')).to_be_hidden()
    p.click('#profileBtn')
    p.click('#profilePop [data-manage=driver]')
    expect(p.locator('#editorShade')).to_be_visible()
    assert p.locator('#screen').evaluate('el=>el.inert')
    before=p.locator('#profileImage').get_attribute('src')
    file=p.locator('#avatarFile')
    file.set_input_files(dict(name='bad.txt',mimeType='text/plain',buffer=b'not an image'))
    expect(p.locator('#prefStatus')).to_contain_text('请选择')
    file.set_input_files(dict(name='bad.jpg',mimeType='image/jpeg',buffer=b'bad JPEG'))
    expect(p.locator('#prefStatus')).to_contain_text('无法读取')
    data=p.evaluate("""()=>{
        const canvas=document.createElement('canvas');canvas.width=1350;canvas.height=450;
        const ctx=canvas.getContext('2d');
        ['#f00','#0f0','#00f'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(i*450,0,450,450);});
        return canvas.toDataURL().split(',')[1]
    }""")
    image=dict(name='local-test.png',mimeType='image/png',buffer=base64.b64decode(data))
    file.set_input_files(image)
    expect(p.locator('#cropCanvas')).to_be_visible()
    p.click('[data-dismiss]')
    assert p.locator('#profileImage').get_attribute('src')==before
    file.set_input_files(image)
    crop=p.locator('#cropCanvas')
    expect(crop).to_be_visible()
    def color():
        return crop.evaluate("c=>[...c.getContext('2d').getImageData(256,256,1,1).data].slice(0,3)")
    assert color()==[0,255,0]
    crop.press('ArrowRight')
    p.locator('#cropZoom').press('End')
    expect(p.locator('#cropZoom')).to_have_value('4')
    p.click('#cropReset')
    box=crop.bounding_box()
    y=box['y']+box['height']/2
    p.mouse.move(box['x']+20,y);p.mouse.down()
    p.mouse.move(box['x']+box['width']+65,y,steps=10);p.mouse.up()
    assert color()==[255,0,0]
    p.click('#cropApply')
    expect(p.locator('#personalDialog')).to_be_hidden()
    saved=current(p)['avatar']
    assert saved.startswith('data:image/jpeg;base64,') and len(saved)<110000
    assert 'local-test.png' not in str(state(p))
    p.click('#applyParameters')
    assert not p.locator('#screen').evaluate('el=>el.inert')
    assert p.locator('#simTools').is_hidden()
    p.keyboard.press('f')
    p.reload();ready(p)
    assert current(p)['avatar']==saved
    p.wait_for_function('document.querySelector("#profileImage").naturalWidth===256')
    p.click('#parametersButton')
    tab(p,'driver')
    p.click('[data-avatar=forest]')
    assert 'data:image/' not in str(state(p))
    print('Offline selection, invalid files, crop cancellation, zoom, drag, full screen and persistence OK',flush=True)

def mobile(p):
    for size in [(390,844),(844,390),(320,640),(1280,720)]:
        p.set_viewport_size(dict(width=size[0],height=size[1]))
        for category in ('driver','devices','contacts'):
            tab(p,category)
            expect(p.locator('#parametersPanel')).to_be_in_viewport(ratio=.98)
            check_layout(p)
        act(p,'new-contact')
        expect(p.locator('#personalDialog')).to_be_in_viewport(ratio=.98)
        p.keyboard.press('Escape')
        expect(p.locator('#personalDialog')).to_be_hidden()
        expect(p.locator('#parametersPanel')).to_be_visible()
    tab(p,'driver')
    act(p,'switch-driver',3)
    tab(p,'devices')
    act(p,'edit-device',1)
    p.click('dialog .remove-item');submit(p)
    assert not current(p)['devices'] and current(p)['device']==0
    act(p,'edit-network',0)
    p.click('dialog .remove-item');submit(p)
    assert not state(p)['wifi'] and state(p)['networks']==['星空车库 5G']
    tab(p,'contacts')
    act(p,'edit-contact',4)
    p.click('dialog .remove-item');submit(p)
    assert len(current(p)['contacts'])==4
    tab(p,'driver')
    act(p,'remove-driver')
    p.click('[data-dismiss]')
    assert len(state(p)['profiles'])==4
    act(p,'remove-driver');submit(p)
    assert len(state(p)['profiles'])==3
    p.click('#defaultParameters');submit(p)
    p.click('#applyParameters')
    expect(p.locator('#profileName')).to_have_text('已保存')
    assert state(p)['vehicleName']=='Model 3'
    print('Phone and desktop sizes, deletion, confirmation and scoped resets OK',flush=True)

def long_lists(b):
    import json
    prefs={'displayMode':'夜间','networks':[str(i)+' · '+'长名字'*10 for i in range(8)],'network':7,
           'profiles':[{'name':str(i)+' · '+'一二三四五六七八九十'*2,'devices':[str(j)+'长名字'*10 for j in range(7)],
                       'device':7} for i in range(8)]}
    p=start(b,f"localStorage.setItem('{KEY}',JSON.stringify({json.dumps(prefs)}))")
    p.click('#dockCarBtn')
    for button,pop in [('#networkButton','#wifiPop'),('#btButton','#btPop'),('#profileBtn','#profilePop')]:
        p.click(button)
        p.wait_for_timeout(300)
        dock=p.locator('#dock').bounding_box()
        panel=p.locator(pop).bounding_box()
        assert panel['y']+panel['height']<dock['y'],(button,panel,dock)
        p.locator(pop+' .pop-btn').click(trial=True)
        if pop!='#profilePop':
            expect(p.locator(pop+' .linked-items [aria-pressed=true]')).to_be_in_viewport(ratio=.98)
        p.keyboard.press('Escape')
    p.close()
    print('Long names and full device lists clear the dock in night mode',flush=True)

def recovery(b):
    import json
    # Restore v4 and reject remote image paths, unsupported network modes
    # and out-of-range indexes, even when the storage entry is edited.
    for raw in [{'profile':'林夏','wifi':False},
                {'profiles':[{'name':'测试','avatar':'https://example.invalid/photo.jpg','device':12}],
                 'networks':[None,'测试网络'],'network':999,'cellular':'<x>','signal':17}]:
        p=start(b,f"localStorage.setItem('{KEY}',JSON.stringify({json.dumps(raw)}))")
        if 'profiles' in raw:
            assert current(p)['avatar']=='dusk' and current(p)['device']==0
            assert state(p)['network']==0 and state(p)['signal']==4 and state(p)['cellular']=='4G'
        else:
            assert state(p)['profile']=='林夏' and not state(p)['wifi']
        p.close()
    p=start(b,"Storage.prototype.setItem=function(){throw new DOMException('Quota exceeded','QuotaExceededError')}")
    p.click('#parametersButton');tab(p,'driver');p.click('[data-avatar=salt]')
    expect(p.locator('#prefStatus')).to_contain_text('本次打开')
    assert current(p)['avatar']=='salt'
    p.close()
    print('Legacy settings, malformed preferences and denied storage OK',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--disable-webgl'])
    p=start(browser)
    exercise(p)
    uploads(p)
    mobile(p)
    p.close()
    recovery(browser)
    long_lists(browser)
    browser.close()
    assert not errors,errors
    assert not outside,outside
    print('Personalization passed. No off-site requests.',flush=True)
