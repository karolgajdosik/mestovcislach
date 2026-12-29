"""Séria „Práve vyšlo“, hostia v ubytovacích zariadeniach: PCT=40 python3 hotel.py okna|roky. Čísla (v tisícoch) sú v socialne/ubytovanie.json."""
from dedina import *
U=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../ubytovanie.json')))
ZL,MO='#ffb53a','#35c4ff'
s=S('mesto',samples=48);snh=s.mat('#e6f0ff',rough=.7);tm=s.mat('#0c1420',rough=.25,coat=.5);ram=s.mat('#f3e9d8',rough=.6);wz,wm=s.mat(ZL,e=1.05),s.mat(MO,e=1.0)
if W=='okna':
    # jedno okno = 10 000 hostí; najprv domáci, potom cudzinci
    a,b=round(U['domaci']/10),round(U['cudzinci']/10);N=a+b;C=10;R=-(-N//C);dx,dz=.8,.84;B=C*dx+.5;z0=1.35;H=z0+R*dz+.15
    st=s.mat('#7d3b45',rough=.8);s.box((0,1,H/2),(B,2,H),st,.03);s.box((0,.95,H+.1),(B+.35,2.3,.2),ram,.04);s.box((0,.95,H+.26),(B+.25,2.2,.14),snh,.06);s.box((0,-.06,z0-.12),(B+.1,.16,.12),ram,.02)
    for i in range(N if N%C==0 else R*C):
        x=(i%C-(C-1)/2)*dx;z=H-.2-dz*(i//C)-dz/2;m=wz if i<a else wm if i<N else tm
        s.box((x,-.02,z),(.56,.1,.66),ram,.015);s.box((x,-.06,z),(.46,.06,.56),m);s.box((x,-.1,z),(.025,.02,.56),ram);s.box((x,-.1,z+.08),(.46,.02,.025),ram);s.box((x,-.13,z-.35),(.62,.2,.05),snh,.02)
    # prízemie: vchod, markíza, výklady
    s.box((0,-.05,.55),(1.5,.1,1.1),ram,.02);s.box((0,-.09,.52),(1.3,.06,.98),s.mat('#ffd9a0',e=1.7));s.box((0,-.13,.52),(.04,.04,.98),ram);s.box((0,-.5,1.18),(2.1,1,.1),s.mat('#b3202c',rough=.5),.03);s.box((0,-.5,1.26),(2.05,.96,.07),snh,.03)
    for x in(-.95,.95):s.cyl((x,-.92,.58),.035,1.16,s.mat('#d9b25a',metal=1,rough=.25),n=16)
    s.box((0,-1.3,.02),(1.2,1.8,.04),s.mat('#b3202c',rough=.9))
    for x in(-3.3,-2.05,2.05,3.3):s.box((x,-.03,.62),(1,.1,.75),ram,.02);s.box((x,-.08,.62),(.88,.05,.63),s.mat('#ffcf8a',e=.9));s.box((x,-.11,.62),(.03,.03,.63),ram)
    cu=bpy.data.curves.new('t','FONT');cu.body='HOTEL';cu.size=1.15;cu.align_x='CENTER';cu.extrude=.06;cu.offset=.02;o=bpy.data.objects.new('t',cu);o.location=(0,.1,H+.36);o.rotation_euler=(math.pi/2,0,0);bpy.context.collection.objects.link(o);cu.materials.append(s.mat('#ff4d5e',e=1.5))
    s.floor(0,(.55,.66,.85),.8)
    for x,y,h in((-5.4,-.4,2.5),(-6.3,1.4,3.4),(-4.9,2.6,3.6),(5.4,-.5,2.7),(6.4,1.2,3.5),(5,2.7,3.7),(-7.6,3,4),(7.7,3,4)):
        o=strom(s,.7,h=1.);o.location=(x,y,0);o.scale=(h*.62,)*3
    for i,(x,y,c) in enumerate(((-2.7,-1.7,'#e5484d'),(-2.15,-1.9,'#3b82f6'),(1.7,-1.6,'#38a169'),(2.5,-2.1,'#ffb02e'),(.35,-1.2,'#8f6bff'))):
        osoba(s,(x,y,0),c,1.05,rnd.uniform(-.5,.5))
        if i!=4:s.box((x+.36,y-.05,.2),(.24,.15,.34),s.mat(('#ffb02e','#e5484d','#35c4ff','#38a169')[i],rough=.4),.03);s.box((x+.36,y-.05,.43),(.12,.03,.12),tm)
    for _ in range(230):s.sph((rnd.uniform(-7,7),rnd.uniform(-7,-1.2),rnd.uniform(.2,9)),rnd.uniform(.012,.032),s.mat('#ffffff',e=.8),n=6)
    s.area((-6,-9,9),(0,0,3),5,900,(.6,.76,1),True);s.area((7,-5,5),(0,0,3),4,420,(1,.35,.4),True);s.area((0,-4,.8),(0,0,.4),2,60,(1,.8,.5),True)
    s.cam((0,-21,3.4),(0,0,3.05),40.5,shift=(0,.052));s.render('hotel-okna',.45)
else:
    K=sorted(U['roky']);M=max(U['roky'].values());dx=1.18
    for i,k in enumerate(K):
        v=U['roky'][k];h=5.2*v/M;x=(i-(len(K)-1)/2)*dx;last=i==len(K)-1;s.box((x,.5,h/2),(.92,1,h),s.mat('#8c3f3f' if last else '#2c3c5c',rough=.7),.025);s.box((x,.47,h+.035),(1,1.12,.07),snh,.03)
        n=int(h/.34)
        for r in range(n):
            for c in(-1,0,1):
                m=wz if last or rnd.random()<.42 else tm;s.box((x+c*.27,-.01,h-.22-r*.34),(.17,.04,.2),m)
        s.an('v'+k,(x,0,h));s.an('r'+k,(x,-.1,0))
    s.floor(0,(.4,.5,.7),.75)
    for _ in range(200):s.sph((rnd.uniform(-6,6),rnd.uniform(-7,-1),rnd.uniform(.2,9)),rnd.uniform(.012,.03),s.mat('#ffffff',e=.8),n=6)
    s.area((-6,-9,9),(0,0,3),5,900,(.6,.76,1),True);s.area((8,-4,5),(0,0,3),4,420,(1,.35,.4),True)
    s.cam((0,-22,3.6),(0,0,2.75),54,shift=(0,.035));s.render('hotel-roky',.4)
