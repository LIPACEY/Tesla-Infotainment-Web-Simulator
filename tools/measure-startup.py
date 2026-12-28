"""Measure a fresh parked home in isolated Chromium contexts, without user data.

The first three seconds are sampled from navigationStart. 'Map' is the first
animation frame after data-ready, 'gap' the longest animation callback gap
from first contentful paint. A callback is not a presented GPU frame.
"""
import argparse
from statistics import median
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url', default='http://127.0.0.1:4173/')
parser.add_argument('--runs', type=int, default=3)
parser.add_argument('--cpu', type=int, nargs='+', default=[1, 4])
parser.add_argument('--verbose', action='store_true')
args = parser.parse_args()

observe = """()=>{
  performance.setResourceTimingBufferSize(1000);
  window.samples={times:[],tasks:[],map:0,model:0};
  new PerformanceObserver(list=>{
    for(const e of list.getEntries())samples.tasks.push([e.startTime,e.duration]);
  }).observe({type:'longtask',buffered:true});
  function tick(){
    const t=performance.now();
    samples.times.push(t);
    if(!samples.map&&document.querySelector('#mapStage[data-ready=true]')) samples.map=t;
    if(!samples.model&&document.querySelector('#stage:is(.is-ready,.is-fallback)')) samples.model=t;
    if(t<3000)requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}"""

def measure(browser, rate):
    ctx = browser.new_context(viewport={'width':1600, 'height':1000}, locale='zh-CN')
    page = ctx.new_page()
    session = ctx.new_cdp_session(page)
    session.send('Emulation.setCPUThrottlingRate', {'rate':rate})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script('('+observe+')()')
    page.goto(args.url, wait_until='domcontentloaded')
    page.wait_for_function('samples.times.at(-1)>=3000 && performance.now()>3100')
    samples = page.evaluate("""()=>({
      ...samples,
      fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
      resources:performance.getEntriesByType('resource').filter(e=>e.responseEnd<=3000)
        .map(e=>[e.name.slice(location.href.length),e.encodedBodySize,Math.round(e.responseEnd)])
    })""")
    ctx.close()
    assert not errors, errors
    assert samples['map'] and samples.get('fcp'), samples
    times = [t for t in samples['times'] if t >= samples['fcp']]
    tasks = [(round(t),d) for t,d in samples['tasks'] if t<3000]
    res = samples['resources']
    if args.verbose:
        print('  Long tasks (start, duration)',tasks)
        print('  Largest responses (path, bytes, end)',sorted(res,key=lambda r:-r[1])[:10])
    return [samples['fcp'],samples['map'],max(b-a for a,b in zip(times,times[1:])),
            sum(max(0,d-50) for t,d in tasks),len(res),sum(r[1] for r in res)/1048576,
            samples['model']]

with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--enable-gpu'])
    print('Chromium',browser.version, '· 1600×1000 · 3 s · fresh context')
    print('   CPU      FCP      Map      Gap   >50 ms   Requests    MiB    3D ready (0 = deferred)')
    for rate in args.cpu:
        rows = []
        for i in range(args.runs):
            rows.append(measure(browser,rate))
            print(f'{rate:>4}× ', *(f'{v:8.2f}' for v in rows[-1]),flush=True)
        print('median', *(f'{median(col):8.2f}' for col in zip(*rows)), flush=True)
    browser.close()
