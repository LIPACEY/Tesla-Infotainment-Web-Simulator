"""Check that the packed showroom GLB and the source fallback render alike."""
import argparse
from io import BytesIO
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default='http://127.0.0.1:4173/')
args=parser.parse_args()

def render(b,source):
    p=b.new_page(viewport={'width':1600,'height':1000},locale='zh-CN',reduced_motion='reduce')
    p.set_default_timeout(12000)
    errors=[]
    files=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:files.append(r.url.split('/')[-1]))
    if source:
        p.route('**/local/highland.bin',lambda r:r.fulfill(status=404,body=''))
    p.goto(args.url)
    p.wait_for_selector('#mapStage[data-ready=true]')
    p.click('#fullButton')
    p.click('.label-frunk')
    p.wait_for_selector('#stage.is-rendered.is-live')
    assert ('highland.glb' in files)==source and files.count('highland.bin')==1,files[-6:]
    images={}
    def snapshot(name,box=(6,120,610,735)):
        p.mouse.move(700,700)
        p.wait_for_timeout(420)
        shot=Image.open(BytesIO(p.screenshot(animations='disabled'))).convert('RGB')
        images[name]=shot.crop(box)
    snapshot('frunk')
    p.click('.label-trunk')
    p.click('#splitHandle')
    p.wait_for_selector('#screen.wide-car:not(.is-sliding)')
    snapshot('wide open',(236,127,1260,740))
    p.click('.mini-return')
    p.keyboard.press('f')
    p.click('#parametersButton')
    p.click('[data-pref=paint][data-value=red]')
    p.click('[data-pref=skin][data-value=lunar]')
    p.click('#applyParameters')
    p.click('#fullButton')
    p.wait_for_selector('#stage.is-rendered[data-skin=lunar][data-paint=red]')
    snapshot('red lunar')
    p.mouse.move(213,509)
    p.mouse.down()
    p.mouse.move(336,554,steps=10)
    p.mouse.up()
    p.wait_for_selector('#stage.is-orbit')
    snapshot('orbit')
    assert not errors,errors
    p.close()
    return images

with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    packed=render(b,False)
    fallback=render(b,True)
    for k,im in packed.items():
        diff=ImageChops.difference(im,fallback[k])
        peak=max(maximum for minimum,maximum in diff.getextrema())
        mae=sum(ImageStat.Stat(diff).mean)/3
        print(f'{k:12} mean absolute difference {mae:.5f}   peak {peak}/255')
        assert mae<.15 and peak<16,k
    b.close()
