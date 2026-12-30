# สร้าง art/boss-<ชื่อ>-0.webp (แถบ 6 เฟรม พื้นใส) แล้วพิมพ์ขนาดเฟรมไปใส่ใน art.js  ใช้: python3 tools/keeper-art/bosses.py [ชื่อ ...]
import sys,io,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np
N=6; W=420
with sync_playwright() as p:
    b,pg=open_page(p,1100,1100,'bosses.js')
    for k in sys.argv[1:] or pg.evaluate('BOSSES'):
        F=[]
        for i in range(N):
            S=[]
            for bg in (0x000000,0xffffff):   # ถ่ายบนพื้นดำและพื้นขาว แล้วคำนวณความโปร่งใส
                pg.evaluate('([k,t,c])=>shotBoss(k,t,c)',[k,i/N,bg]); S.append(np.asarray(Image.open(io.BytesIO(pg.screenshot())).convert('RGB')).astype(float))
            a=1-np.clip((S[1]-S[0]).mean(2)/255,0,1); a[a<.03]=0; c=np.where(a[...,None]>0,S[0]/np.maximum(a[...,None],.03),0); F.append(np.dstack([np.clip(c,0,255),a*255]).astype('uint8'))
        A=np.max([f[...,3] for f in F],0)>10; ys,xs=np.where(A); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        if x0==0 or y0==0 or x1==1100 or y1==1100: print('ตกขอบ',k,x0,y0,x1,y1)
        m=max(550-x0,x1-550); x0,x1=550-m,550+m; h=round(W*(y1-y0)/(x1-x0)); o=Image.new('RGBA',(W*N,h))
        for i,f in enumerate(F): o.paste(Image.fromarray(f[y0:y1,x0:x1]).resize((W,h),Image.LANCZOS),(i*W,0))
        f=f'{ART}/boss-{k}-0.webp'; o.save(f,quality=78,method=6,alpha_quality=88); print(f'"boss-{k}": [{W}, {h}, {N}]',os.path.getsize(f)//1024,'KB',flush=True)
    b.close()
