# python3 tools/check_fish.py . <kind>   ตรวจปลาใหม่ในหน้าอควาเรียม และถ่ายรูป fish_*.png
import sys, functools, threading, http.server
from playwright.sync_api import sync_playwright
repo, kind = sys.argv[1:3]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=repo)); threading.Thread(target=s.serve_forever, daemon=True).start()
RUN = "n=>{for(let i=0;i<n*30;i++){reef.step(1/30);reef.placeCamera(1/30)}}"
LIFE = """([k,T])=>{const f=reef.ANIMALS.find(a=>a.kind===k),o={rock:9,ground:9,hidden:0,longest:0,says:{}};reef.follow(f);let run=0;
for(let i=0;i<T*30;i++){reef.step(1/30);reef.placeCamera(1/30);o.says[f.doing]=(o.says[f.doing]||0)+1;
for(const z of[-.4,0,.4]){const q=f.pos.clone().addScaledVector(f.fwd,z*f.K.L*f.scale);o.rock=Math.min(o.rock,reef.sdReef(q.x,q.y,q.z));o.ground=Math.min(o.ground,reef.sdGround(q.x,q.y,q.z))}
if(i<60)continue;const c=reef.camera.position,d=f.pos.clone().sub(c),L=d.length();d.normalize();let h=false;for(let t=.3;t<L-f.rad*.7&&!h;t+=.08){const q=c.clone().addScaledVector(d,t);h=reef.sdReef(q.x,q.y,q.z)<0}
run=h?run+1:0;o.hidden+=h;o.longest=Math.max(o.longest,run/30)}o.hidden=(o.hidden/(T*30)*100).toFixed(1)+'%';reef.VIEWS.whole();return o}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); bad = []
    for w, h, touch in ((1280, 800, False), (390, 844, True)):
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch); pg = c.new_page()
        pg.on('pageerror', lambda e: bad.append(str(e))); pg.on('console', lambda m: bad.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
        pg.goto(f'http://127.0.0.1:{s.server_port}/index.html?test#lang=th'); pg.wait_for_function('window.reef && window.reef.ready', timeout=60000); pg.evaluate('k=>{if(!reef.ANIMALS.some(a=>a.kind===k))reef.addOne(k)}', kind)
        snap = lambda n: (pg.evaluate('reef.placeCamera(0),reef.draw()'), pg.screenshot(path=f'/tmp/fish_{w}_{n}.png'))
        if touch: pg.tap('#play'); pg.wait_for_timeout(400)
        n = lambda: pg.evaluate('k=>reef.ANIMALS.filter(a=>a.kind===k&&!a.leaving).length', kind)
        pg.evaluate(RUN, 3); snap('whole'); print(w, 'life', pg.evaluate(LIFE, [kind, 90]))
        pg.click(f'[data-kind={kind}]'); a = n(); pg.click('#more'); pg.evaluate(RUN, 3); up = n(); pg.click('#less'); pg.evaluate(RUN, 12); print(w, '+/-', [a, up, n()] == [a, a + 1, a], [a, up, n()])
        pg.evaluate("k=>reef.follow(reef.ANIMALS.find(a=>a.kind===k))", kind); pg.evaluate(RUN, 4)
        for i in range(pg.locator('#coats button').count()): pg.click(f'[data-coat="{i}"]'); pg.evaluate(RUN, .2); snap(f'coat{i}')
        pg.evaluate('reef.VIEWS.whole()'); pg.click('#feed'); pg.evaluate(RUN, 20); pg.click('[data-time=night]'); pg.evaluate(RUN, 45); snap('night')
        print(w, 'asleep', pg.evaluate("k=>reef.ANIMALS.filter(a=>a.kind===k).map(a=>[a.name,a.eyesShut,a.doing])", kind))
    print('ERRORS', bad); b.close()
