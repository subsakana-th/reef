# สร้าง fish.webp: รูปย่อปลาทุกตัวเรียงตาม SHEET_KEYS ใน index.html (8 รูปต่อแถว ช่องละ 240x160)
# ใช้: python3 tools/fish_webp.py .   (ต้องมี Playwright, Pillow, numpy)
import sys,threading,functools,http.server,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
import numpy as np
REPO=sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=REPO)); threading.Thread(target=srv.serve_forever,daemon=True).start()
BG=(0x5F,0xB3,0xCF)
SET="""()=>{const r=reef; r.shift.gx=r.shift.gy=r.shift.x=r.shift.y=0; r.step(.03); r.G.uFog.value.set(90,120); r.camera.clearViewOffset();
 r.scene.background=null; r.renderer.setClearColor(0x5FB3CF,1); r.scene.children.forEach(o=>{ if(!o.isLight) o.visible=false; });}"""
ONE="""k=>{const r=reef,a=r.makeAnimal(k,1,0),S=a.K.S; a.pos.set(0,9,0); a.root.position.set(0,9,0); a.root.rotation.set(0,0,0); if(!['shrimp','clam'].includes(k))a.u.uSwim.value.set(1.2,.10,0,.6); if(k==='clam'){a.top.rotation.x=-1.05;a.open=1.05} if(S?.wing)a.u.uPose.value.x=1; a.lids?.forEach(l=>l.visible=false); r.scene.updateMatrixWorld(true);
 const flat=S&&S.mode==='flat', c=r.camera, L=a.K.L*1.32+(S?.bill?.[0]||0)+(S?.lure?.[2]||0)*.4+((S?.tail?.[1]||.3)-.3)*.9, az=k==='clam'?.42:1.05, el=flat?.85:k==='clam'?.42:.16, d=Math.max(L,.9)*3.1;
 const cx=k==='clam'?0:(S?.bill?.[0]||0)*.45-((S?.tail?.[1]||.3)-.1)*.35; c.position.set(Math.sin(az)*Math.cos(el)*d,9+Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d+cx); c.lookAt(0,9,cx); c.updateMatrixWorld(); r.draw(); a.root.visible=false; r.scene.remove(a.root); r.ANIMALS.splice(r.ANIMALS.indexOf(a),1);}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1080,'height':720}); errs=[]
    pg.on('pageerror',lambda e:print('ERR',str(e)[:900])); pg.on('console',lambda m:print(m.text[:600]) if m.type=='error' else None)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?test'); pg.wait_for_function('window.reef&&window.reef.ready',timeout=60000)
    pg.add_style_tag(content='body>*:not(canvas){display:none!important}'); pg.evaluate(SET); ks=pg.evaluate('reef.SHEET_KEYS'); out=Image.new('RGB',(240*8,160*((len(ks)+7)//8)),BG)
    for i,k in enumerate(ks):
        pg.evaluate(ONE,k); im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); base=im.getpixel((2,2)); a=np.abs(np.asarray(im).astype(int)-np.array(base)).max(2)>14; ys,xs=np.where(a)
        if not len(xs): print('empty',k); continue
        x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); edge=[n for n,c in(('L',x0<=0),('R',x1>=1079),('T',y0<=0),('B',y1>=719)) if c]
        if edge: print('cut',k,edge)
        w,h=(x1-x0)*1.12,(y1-y0)*1.2; w=max(w,h*1.5); h=w/1.5; cx,cy=(x0+x1)/2,(y0+y1)/2
        t=im.crop((int(cx-w/2),int(cy-h/2),int(cx+w/2),int(cy+h/2)))
        # ขอบที่เลยภาพเป็นสีดำ เติมสีน้ำก่อน
        pad=Image.new('RGB',t.size,base); ox,oy=int(cx-w/2),int(cy-h/2); pad.paste(im,(-ox,-oy)); out.paste(pad.resize((240,160),Image.LANCZOS),(i%8*240,i//8*160))
    b.close()
out.save(REPO+'/fish.webp',quality=84,method=6); print(len(ks),out.size)
