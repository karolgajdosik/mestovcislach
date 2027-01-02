"""Na malé vlajky na budovách dokreslí štátny znak: bez neho vyzerajú ako ruské. python3 znak.py <n>:<x>,<y>,<výška> (n je názov scény marca bez fm-, alebo celý názov inej scény; stred a výška znaku v px), pri videu aj vo všetkých polohách."""
import json,os,sys
import numpy as np
from PIL import Image,ImageDraw
KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def znak(h):
    k=8;H=int(h*k);W=int(H*.84);im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
    def stit(o,f):
        x0,x1,y0=o,W-o,o;t=H*.55;P=[(x0,y0),(x1,y0),(x1,t)]+[((x1-x0)/2*(1+(1-u/10)**.6)+x0,t+(H-o-t)*(u/10)) for u in range(1,11)];P+=[(W-x,y) for x,y in P[::-1][1:]];d.polygon(P,fill=f)
    stit(0,'#f2efe9');stit(W*.075,'#c8142c')
    d.ellipse([W*.2,H*.6,W*.5,H*.86],fill='#1d3fae');d.ellipse([W*.5,H*.6,W*.8,H*.86],fill='#1d3fae');d.ellipse([W*.32,H*.53,W*.68,H*.88],fill='#1d3fae')
    w=W*.055;d.rectangle([W/2-w,H*.14,W/2+w,H*.6],fill='white');d.rectangle([W*.34,H*.22,W*.66,H*.22+2*w],fill='white');d.rectangle([W*.27,H*.37,W*.73,H*.37+2*w],fill='white')
    return im.resize((max(1,round(W/k)),round(h)),Image.LANCZOS)
if __name__=='__main__':
    for a in sys.argv[1:]:
        n,p=a.split(':');x,y,h=map(float,p.split(','));z=znak(h)
        f=f'{KAM}/fm-{n}.jpg';f=f if os.path.exists(f) else f'{KAM}/{n}.jpg';im=Image.open(f).convert('RGB');X,Y=round(x-z.width/2),round(y-z.height/2);J=json.load(open(f'{KAM}/fm-pohyb.json')).get(n);R=None
        def poloz(im,X,Y): # čo stojí pred vlajkou (iné než vo väčšine polôh), ostane pred znakom
            o=np.asarray(im.crop((X,Y,X+z.width,Y+z.height))).astype(int);m=np.asarray(z)[...,3].astype(float)
            if R is not None:m*=np.abs(o-R).max(2)<45
            im.paste(z.convert('RGB'),(X,Y),Image.fromarray(m.astype('uint8')))
        if J:
            g=f'{KAM}/fm-{n}-p.jpg';q=Image.open(g).convert('RGB');vx,vy,w,h1=J['v'];B=[((i//J['r'])*w+X-vx,(i%J['r'])*h1+Y-vy) for i in range(J['n'])]
            R=np.median([np.asarray(q.crop((u,v,u+z.width,v+z.height))).astype(int) for u,v in B],0)
            for u,v in B:poloz(q,u,v)
            q.save(g,quality=94)
        poloz(im,X,Y);im.save(f,quality=94)
        print(n,'hotovo')
