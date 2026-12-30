# สร้าง art/bg-<l|p>-<ชื่อฉาก>.webp  ใช้: python3 tools/keeper-art/scenes.py [ชื่อฉาก ...]
import sys,io,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
from playwright.sync_api import sync_playwright
from PIL import Image
only=sys.argv[1:]
with sync_playwright() as p:
    for o,w,h in(('l',1600,900),('p',900,1300)):
        b,pg=open_page(p,w,h,'scenes.js')
        for n in only or pg.evaluate('SCENES'):
            pg.evaluate('([n,o])=>shotScene(n,o)',[n,o]); im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); f=f'{ART}/bg-{o}-{n}.webp'; im.save(f,quality=80,method=6); print(f[-20:],os.path.getsize(f)//1024,'KB')
        b.close()
