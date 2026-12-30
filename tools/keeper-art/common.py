# เปิดหน้าอควาเรียมในเครื่องแล้วยืมเครื่องมือปั้นขนฟูของหน้านั้นมาใช้ (ไม่แก้ไฟล์จริง)
import os,re,threading,functools,http.server
REPO=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..')); ART=REPO+'/keeper/art'; HERE=os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=REPO)); threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html?test'
OUT='ball,tube,lathe,merge,plush,rgb,mixc,beadGeo,beadMat,EYE_M,lineMat,LINE_M,onBody,tentacles,FURRY,lerp,sstep,clamp,sandY,hex,furLOD,dome,sand,WATERS'
def patch(t):
    t=t.replace('uNight > .001) {','uNight > 9.) {').replace('+ ss(-.10,.06,e)*.10)*(1.-uNight)','+ ss(-.10,.06,e)*.10)*(1.-uNight*.55)')
    assert 'window.reef = {' in t; return t.replace('window.reef = {','window.reef = { '+OUT+',',1)
def open_page(p,w,h,js):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':w,'height':h})
    pg.on('pageerror',lambda e:print('ERR',str(e)[:900])); pg.on('console',lambda m:print('[c]',m.text[:900]) if m.type=='error' and 'Failed to load' not in m.text else None)
    html=patch(open(REPO+'/index.html',encoding='utf-8').read()); pg.route('**/index.html*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8')); pg.route(re.compile(r'^https?://(?!127\.0\.0\.1).*(google|gtag|analytics)'),lambda r:r.abort())
    pg.goto(URL); pg.wait_for_function('window.reef&&window.reef.ready',timeout=90000); pg.add_style_tag(content='body>*:not(canvas){display:none!important}'); pg.add_script_tag(path=HERE+'/'+js); return b,pg
