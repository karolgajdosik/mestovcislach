from kit import *
import re
W=sys.argv[1]
L=json.load(open(f'{DOPLATKY}/data/lekari.json'))["pohotovosti"];L=[a for a in L if "do 31.10.2017" not in a[5]]
T=[('dospel','#ffffff'),('deti','#ffb02e'),('zubno','#a08cff')]
def mapa(name,typ,cam,a,**k):
    s=S('doplatky',**k);s.floor(-.12);relief(s,he=.5);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True)
    for r,c in typ:
        o=None
        for q in[x for x in L if re.search(r,x[5])]:
            x,y=xy(q[0],q[1]);b=vyska(q[0],q[1]);h=b+a*1.5
            if o is None:o=s.cross((x,y,h),a,s.mat(c,e=.75),up=True)
            else:s.copy(o,(x,y,h))
            s.cyl((x,y,b+a*.25),.012,a*.5,s.mat(c,e=.6),n=8)
    cam(s);s.render(name,.7)
if W=='map':mapa('d27-1',T,lambda s:s.cam((0,-12.1,13.8),(0,-.15,0),50.5,shift=(0,.0)),.12)
if W=='tri':
    for i,t in enumerate(T):mapa(f'd27-2{"abc"[i]}',[t],lambda s:s.cam((0,-10.6,12.4),(0,0,0),50),.16,w=1000,h=520)
# Sanitka (d27-3) má vlastnú scénu: sanitka.py
