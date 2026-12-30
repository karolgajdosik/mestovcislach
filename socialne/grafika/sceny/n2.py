"""Náhrady videí s opakovanou témou, druhé kolo (január 2027): python3 n2.py <názov> (náhľad PCT=35).
Doplatky: zpoi znov zcak zfaj zpor zped zlek zmed; Faktická: zzam zzak zroz zvel zpod; Mesto: zstr zchm zsad zhas. Všetky vysoké (1080 × 1920)."""
from importlib import import_module
import random
globals().update({k:v for k,v in vars(import_module('n1')).items() if not k.startswith('__')})
_5=import_module('januar-5-fakticka');_5d=import_module('januar-5-doplatky');presyp,karta_,lehatko=_5.presyp,_5d.karta_,_5d.lehatko
rnd.seed(71);RD=dict(w=1080,h=1920,bg=(.006,.014,.024));SR=lambda x,y:math.atan2(x,-y)
def lezi(s,x,y,z,c,v=1.5,hl=-1):
    """Ležiaca postava, hl = na ktorej strane je hlava"""
    o=osoba(s,(x,y,z),c,v,0,False);o.rotation_euler=(-math.pi/2,0,-hl*math.pi/2);return o
def babatko(s,x,y,z,k=1,c='#ffe08a',rz=0):
    """Zavinuté bábätko"""
    m=s.mat(c,rough=.85);ko=s.mat('#f0c09c',rough=.6);t=s.mat('#2b1a14');o=[s.sph((.12,0,.17),.2,m,(1.75,1,.85),24),s.sph((-.3,-.01,.22),.15,ko,n=20),s.tor((-.24,0,.2),.15,.045,s.mat('#ffffff',rough=.9),(0,math.pi/2-.2,0)),s.sph((-.36,-.1,.32),.02,t,n=8),s.sph((-.24,-.12,.33),.02,t,n=8),s.sph((-.31,-.14,.27),.022,s.mat('#ff9a8a'),n=8)]
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def okno(s,x,y,z,a=2.6,b=2.0,hv=12):
    r=s.mat('#f6faf8',rough=.4,coat=.4);s.box((x,y,z),(a,.1,b),s.mat('#0e1c3e',e=.8,rough=.4));[s.box((x+q*a/2,y-.07,z),(.12,.12,b+.1),r) for q in(-1,0,1)];[s.box((x,y-.07,z+q*b/2),(a+.1,.12,.12),r) for q in(-1,1)];s.sph((x+a*.3,y-.08,z+b*.22),.24,s.mat('#fff4cf',e=2.6),(1,.1,1),24);[s.sph((x+rnd.uniform(-.45,.45)*a,y-.07,z+rnd.uniform(-.4,.4)*b),.028,s.mat('#ffffff',e=2),n=6) for _ in range(hv)]
def stit_zp(s,x,y,z,c,k=1):
    """Štít s krížom, neutrálny znak poisťovne"""
    P=[(-.5,.5),(0,.62),(.5,.5),(.46,-.1),(0,-.62),(-.46,-.1)][::-1];o=s.poly([(a*k,b*k) for a,b in P],-.07,.07,s.mat(c,rough=.3,coat=.8,e=.35),.03);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y,z);w=s.mat('#ffffff',e=.9);[s.box((x,y-.1,z+.03),(a*k,.05,b*k),w,.01) for a,b in((.5,.16),(.16,.5))]
def zakaz(s,x,y,z,k=1,ciga=True):
    """Značka zákaz fajčenia"""
    r=s.mat('#e0202e',rough=.35,coat=.6,e=.35);s.cyl((x,y,z),.72*k,.08,s.mat('#fbfcff',rough=.4,e=.25),0,(math.pi/2,0,0),60);s.tor((x,y-.05,z),.7*k,.085*k,r,(math.pi/2,0,0))
    if ciga:s.box((x-.08*k,y-.07,z),(.72*k,.06,.15*k),s.mat('#c9ced6',rough=.6));s.box((x+.36*k,y-.07,z),(.17*k,.062,.152*k),s.mat('#ff8a1c',e=1.2));s.line([(x+.44*k,y-.08,z+.12*k),(x+.36*k,y-.08,z+.24*k),(x+.46*k,y-.08,z+.36*k)],.022*k,s.mat('#7d8794'),typ='NURBS')
    s.box((x,y-.12,z),(1.36*k,.04,.12*k),r,0,rot=(0,math.pi/4,0))
def ram(s,x,y,z,a,b,c):
    """Zarámovaná tabuľa na stene"""
    s.box((x,y,z),(a+.18,.1,b+.18),s.mat(c,rough=.35,coat=.6,e=.12),.04);s.box((x,y-.05,z),(a,.05,b),s.mat('#fbfcff',rough=.6,e=.14),.02);s.point((x,y-1.7,z+.9),13,(1,.93,.82),.3)
def breza(s,k=1):
    b=s.mat('#f4f3ee',rough=.7);c=s.mat('#20242a',rough=.9);o=[s.cyl((0,0,1.0),.085,2.0,b,n=14,r2=.05)]+[s.box((.0,-.082+.017*z_,z_),(.11-.015*z_,.02,.035),c) for z_ in(.25,.5,.68,.95,1.2,1.42)]
    L=[s.mat(q,rough=.85) for q in('#9bcf4a','#86bd3c','#b3dc5c')];r=random.Random(4)
    for i in range(46):
        t=r.uniform(0,6.28);h=r.uniform(1.15,2.75);w=.62*math.sin(math.pi*min(1,(h-1.0)/1.95))**.7*r.uniform(.5,1);o.append(s.sph((w*math.cos(t),w*math.sin(t),h),r.uniform(.13,.2),L[i%3],(1,1,1.25),8))
    e=spoj(s,o);schovaj(e);return e
def listnac(s,F,kmen='#5a3d28',sir=1.0,vys=1.0):
    o=[s.cyl((0,0,.6*vys),.15,1.2*vys,s.mat(kmen,rough=.9),n=12,r2=.1)]+[s.cyl((q*.22,0,1.25*vys),.05,.7,s.mat(kmen,rough=.9),0,(0,q*.6,0),8) for q in(-1,1)];r=random.Random(9);L=[s.mat(q,rough=.85) for q in F]
    for i in range(48):t=r.uniform(0,6.28);u=r.uniform(-1,1);w=math.sqrt(1-u*u)*r.uniform(.6,1);o.append(s.sph((.9*sir*w*math.cos(t),.9*sir*w*math.sin(t),(1.85+.72*u)*vys),r.uniform(.22,.32),L[i%len(L)],n=8))
    e=spoj(s,o);schovaj(e);return e
def jablon(s,plod='#e0303a'):
    o=[s.cyl((0,0,.18),.04,.36,s.mat('#6a4a30',rough=.9),n=8)];r=random.Random(3);L=[s.mat(q,rough=.85) for q in('#4f9b3f','#5fae48','#438a3a')]
    for i in range(9):a=i*2.4;o.append(s.sph((.17*math.cos(a)*(i>0),.17*math.sin(a)*(i>0),.5+.09*math.sin(i*1.7)),.17,L[i%3],n=8))
    for i in range(12):a=i*2.4;h=r.uniform(.4,.66);o.append(s.sph((.3*math.cos(a),.3*math.sin(a),h),.042,s.mat(plod,rough=.4,e=.25),n=8))
    e=spoj(s,o);schovaj(e);return e
def prilba(s,x,y,z,v,c='#4f6b3a'):s.sph((x,y,z+.86*v),.165*v,s.mat(c,rough=.55),(1,1.05,.78),18);s.cyl((x,y,z+.83*v),.19*v,.025*v,s.mat(c,rough=.55),n=24)
def hasicske(s,c='#d5202c'):
    """Hasičské auto, predok k divákovi vpravo"""
    m=s.mat(c,rough=.2,coat=1);g=s.mat('#14263a',rough=.05,coat=1,e=.05);t=s.mat('#14181f',rough=.7);b=s.mat('#f6f8fc',rough=.3,coat=.6);k=s.mat('#c9d3de',metal=.85,rough=.25);o=[s.box((-.55,0,.95),(2.5,1.15,1.15),m,.06),s.box((1.2,0,.85),(1.05,1.15,1.0),m,.12),s.box((1.28,0,1.45),(.9,1.08,.55),m,.12),s.box((1.3,-.56,1.42),(.62,.04,.42),g,.03),s.box((1.72,0,1.42),(.05,.9,.42),g,.03),s.box((.2,-.58,.62),(3.0,.03,.14),b),s.box((-.55,-.585,1.12),(2.2,.03,.62),k,.02)]
    o+=[s.box((-1.45+i*.45,-.605,1.12),(.03,.02,.62),t) for i in range(5)]+[s.cyl((x,y,.32),.32,.2,t,.04,(math.pi/2,0,0),30) for x in(-1.25,1.2) for y in(-.52,.52)]+[s.cyl((x,-.63,.32),.17,.03,k,0,(math.pi/2,0,0),20) for x in(-1.25,1.2)]
    o+=[s.box((-.5,q*.22,1.72),(3.0,.06,.07),k) for q in(-1,1)]+[s.box((-1.9+i*.28,0,1.72),(.05,.44,.05),k) for i in range(11)]+[s.box((1.25,q*.3,1.8),(.2,.26,.14),s.mat('#3a8dff',e=5),.04) for q in(-1,1)]+[s.sph((1.73,q*.4,.72),.1,s.mat('#fff4cf',e=7),(.4,1,1),12) for q in(-1,1)]
    return spoj(s,o)

def q_vagon(s,x,celo):
    """Vagón osobného vlaku bokom, za nástupišťom"""
    m=s.mat('#1f8fd0',rough=.25,coat=1);b=s.mat('#f6f8fc',rough=.3,coat=.6);w=s.mat('#ffe0a0',e=1.9);t=s.mat('#14181f',rough=.7);y=3.9;s.box((x,y,1.75),(5.0,1.5,2.7),m,.18);s.box((x,y-.02,2.15),(5.02,1.52,1.15),b,.05);s.box((x,y,3.2),(4.7,1.2,.25),s.mat('#dfe6ee',rough=.4),.1);s.box((x,y-.78,.62),(4.9,.03,.12),s.mat('#ffd23e',e=.6))
    for i in range(5):s.box((x-1.9+i*.95,y-.79,2.2),(.68,.04,.75),w,.03);osoba(s,(x-1.9+i*.95,y-.83,1.72),('#c8102e','#23b39a','#ffb52e','#8b5cf6','#ff6a3c')[i],.0001,0,False) if 0 else None
    s.box((x,y,.2),(4.6,1.2,.4),t,.05)
if W=='zpoi': # tri priehradky poisťovní, človek prechádza od jednej k druhej
    s=S('doplatky',**R,bg=(.006,.016,.02));izba(s,'#24506a','#5f6f7c');C=('#ff8a3c','#2dc48a','#5f8dff');b=s.mat('#f6faf8',rough=.4,coat=.4)
    for X,c in zip((-2.65,0,2.65),C):
        s.box((X,1.6,.65),(2.2,.8,1.3),b,.05);s.box((X,1.18,.65),(2.0,.05,.95),s.mat(c,rough=.4,coat=.5),.03);s.box((X,1.6,1.34),(2.35,.95,.08),s.mat('#24404a',rough=.3,coat=.6),.02);doktor(s,(X,2.1,.35),2.3,0,('#ffffff','#e8f2ff','#fff3e0')[C.index(c)]);s.box((X,2.5,4.5),(2.2,.12,1.9),s.mat('#0f2a30',rough=.3,coat=.6),.12);stit_zp(s,X,2.36,4.5,c,1.15);s.point((X,.6,4.6),16,(1,.92,.8),.2);s.line([(X-1.05,2.4,3.5),(X+1.05,2.4,3.5)],.025,s.mat(c,e=2))
    osoba(s,(-1.35,-.6,0),'#c8102e',2.35,.5,False);karta_(s,(-.72,-.95,1.55),.75,(1.2,0,.2));P=[(-2.6,.6,1.75),(-2.0,.0,2.7),(-1.2,-.2,2.95),(-.45,.1,2.6),(-.05,.55,1.8)];s.line(P,.045,s.mat('#ffd84d',e=2.4),typ='NURBS');q=s.cyl((-.03,.62,1.66),.17,.36,s.mat('#ffd84d',e=2.4),0,(math.pi-.35,0,0),20,.005)
    for x,y,c,o_ in((2.3,-.2,'#8b5cf6',2.9),(3.1,-.4,'#ffb52e',3.3),(-3.2,-.3,'#1f7ae0',2.8)):osoba(s,(x,y,0),c,2.1,o_,False)
    s.cam((0,-16.5,5.6),(0,.4,2.5),36);bez_odleskov();s.render('n2-poi',.45)
if W=='znov': # postieľka, rodičia a ochranný štít
    s=S('doplatky',**RD);izba(s,'#2a4f74','#6a7684');okno(s,2.3,2.5,4.5,2.4,2.0);b=s.mat('#f6faf8',rough=.4,coat=.4);dr=s.mat('#c98a52',rough=.5,coat=.4);X,Y=0,.4
    [s.cyl((X+a,Y+c,.95),.06,1.9 if c>0 else 1.6,dr,.02,n=14) for a in(-1.25,1.25) for c in(-.6,.6)];s.box((X,Y,.75),(2.5,1.2,.12),dr,.02);s.box((X,Y,.95),(2.35,1.1,.3),s.mat('#fdfdf8',rough=.9),.1);[s.box((X,Y+c,z),(2.5,.07,.08),dr,.02) for c,z in((.6,1.75),(-.6,1.42))];[s.cyl((X-1.05+i*.3,Y+.6,1.3),.028,.95,dr,n=8) for i in range(8)];[s.cyl((X-1.05+i*.3,Y-.6,1.08),.024,.66,dr,n=8) for i in range(8)]
    babatko(s,X,Y,1.08,2.0);osoba(s,(-2.15,.55,0),'#ff6fa5',2.9,.45,False);osoba(s,(2.15,.6,0),'#1f7ae0',3.05,-.45,False)
    s.line([(X,1.2,6.2),(X,1.1,5.0)],.025,b);s.tor((X,1.0,4.55),.85,.035,dr);[(s.line([(X,1.05,5.0),(X+.85*math.cos(a),1.0+.85*math.sin(a),4.55)],.012,b),s.line([(X+.85*math.cos(a),1.0+.85*math.sin(a),4.55),(X+.85*math.cos(a),1.0+.85*math.sin(a),4.05)],.01,b),hviezda(s,X+.85*math.cos(a),1.0+.85*math.sin(a),3.9,.2,s.mat(c,e=1.1),.06)) for a,c in zip(np.arange(.3,6.4,1.2566),('#ffd23e','#ff8a6a','#49d9b4','#8fd0ff','#c08bff'))]
    s.sph((X,Y,1.3),1.62,s.mat('#8fffd2',rough=.05,alpha=.06,coat=1,e=.03),(1,.75,.85),48);s.tor((X,Y,1.3),1.62,.022,s.mat(ZEL,e=1.8),(math.pi/2,0,0));stit_zp(s,-2.5,2.4,4.7,'#22c48a',1.35);s.point((0,-1.6,3.0),36,(1,.85,.62),.4);s.point((-2.5,.6,4.8),16,(.8,1,.9),.2);medved(s,1.35,-1.1,0,.9);[s.box((-1.6+i*.36,-1.25+(i%2)*.18,.17),(.32,)*3,s.mat(c,rough=.4,coat=.5),.03,rot=(0,0,.3*i)) for i,c in enumerate(('#c8102e','#ffb52e','#1f7ae0'))]
    s.cam((0,-16.5,5.8),(0,.3,2.35),35);bez_odleskov();s.render('n2-nov',.45)
if W=='zcak': # čakáreň s tromi tabuľami na stene
    s=S('doplatky',**RD);izba(s,'#25586a','#6a7684');tx=s.mat('#8a98a5',rough=.8);b=s.mat('#f6faf8',rough=.45,coat=.3)
    ram(s,-2.35,2.42,4.0,1.85,2.5,'#ffb52e');hodiny(s,(-2.35,2.31,4.55),.55,8,0);[(s.box((-2.8,2.33,3.7-i*.2),(.5,.02,.06),tx),s.box((-1.95,2.33,3.7-i*.2),(.6,.02,.06),s.mat('#e08a1c',rough=.7))) for i in range(5)]
    ram(s,0,2.42,4.0,1.85,2.5,'#2dc48a');au=s.mat('#ffc23a',rough=.35,e=.35)
    for i in range(3):s.cyl((-.5+i*.5,2.3,4.78),.22,.06,au,.01,(math.pi/2,0,0),32);s.tor((-.5+i*.5,2.26,4.78),.16,.018,s.mat('#c9861a',rough=.5),(math.pi/2,0,0))
    [(s.box((-.28-(i%2)*.06,2.33,4.2-i*.21),(.9-(i%2)*.12,.02,.06),tx),s.box((.62,2.33,4.2-i*.21),(.28,.02,.07),s.mat('#1f9b6a',rough=.6))) for i in range(7)]
    ram(s,2.35,2.42,4.0,1.85,2.5,'#5f8dff');[(stit_zp(s,1.82,2.31,4.72-i*.72,c,.42),s.box((2.55,2.33,4.76-i*.72),(1.0,.02,.09),tx),s.box((2.4,2.33,4.6-i*.72),(.7,.02,.06),tx)) for i,c in enumerate(('#ff8a3c','#2dc48a','#5f8dff'))]
    for X in(-2.4,-1.2,0,1.2,2.4):s.box((X,.9,.6),(1.05,.75,.12),s.mat('#3fb5a3',rough=.5,coat=.3),.05);s.box((X,1.24,1.1),(1.05,.1,.8),s.mat('#3fb5a3',rough=.5,coat=.3),.05)
    s.box((0,.95,.46),(6,.12,.1),s.mat('#c9d3de',metal=.8));[s.cyl((x,.95,.23),.05,.46,s.mat('#c9d3de',metal=.8),n=12) for x in(-2.6,0,2.6)]
    for x,c,v,o_ in((-2.4,'#7a5fb0',1.6,.1),(-1.2,'#ff6a3c',1.55,-.15),(1.2,'#ffb52e',1.05,.1),(2.4,'#8b5cf6',1.6,-.1)):osoba(s,(x,.8,.5),c,v,o_,False)
    osoba(s,(0,-.9,0),'#c8102e',2.1,math.pi-.1,False);f=s.mat('#2f8a4a',rough=.8);[s.cyl((q*3.55,1.9,.35),.3,.7,s.mat('#e9dcc3',rough=.7),.03,n=24,r2=.36) for q in(-1,1)];[s.sph((q*3.55+.22*math.cos(a),1.9+.22*math.sin(a),1.1+.35*(i%3)),.26,f,(.7,.7,1.3),10) for q in(-1,1) for i,a in enumerate(np.arange(0,6,.8))]
    s.an('a',(-2.35,2.5,2.62));s.an('b',(0,2.5,2.62));s.an('c',(2.35,2.5,2.62));s.cam((0,-16.8,5.6),(0,.4,2.5),35);bez_odleskov();s.render('n2-cak',.45)
if W=='zfaj': # nástupište s vlakom, svietiaca hranica zákazu
    s=S('doplatky',**RN);vecer(s,10,.7);s.area((0,-10,9),(0,1,1),5,700,(1,.9,.75),True);f=lambda x,y:-.42+max(0,y-7.5)*.34+.05*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,24,'#2c5a3f');les(s,f,lambda x,y:y>8.6 or abs(x)>6.4 and y>-3,380,-16,16,-3,21,(1.1,2.1),0,ZELE);be=s.mat('#6b7688',rough=.8);s.box((0,1.0,-.1),(12,3.6,.5),be,.03);s.box((0,2.68,.17),(12,.16,.04),s.mat('#ffd23e',e=.9));[q_vagon(s,x,cc) for x,cc in((-3.4,0),(1.9,1))]
    kv=s.mat('#c9d3de',metal=.7,rough=.3);sk_=s.mat('#bfe6ff',rough=.05,alpha=.2,coat=1);X=-1.9;s.box((X,1.35,3.0),(3.0,1.7,.12),s.mat('#1f6a5a',rough=.4,coat=.5),.03);[s.cyl((X+q*1.35,1.95,1.55),.05,2.8,kv,n=12) for q in(-1,1)];s.box((X,2.05,1.6),(2.7,.05,2.2),sk_);_L=import_module('januar-5').lavicka;_L(s,X,1.55,.15,0,1.5);s.point((X,.9,2.7),26,(1,.9,.7),.2)
    osoba(s,(X-.55,1.4,.62),'#ff6fa5',1.45,.1,False);osoba(s,(X+.45,1.4,.62),'#8b5cf6',1.4,-.1,False);osoba(s,(-.1,.9,.15),'#23b39a',1.95,.3,False);osoba(s,(.5,1.1,.15),'#ffb52e',1.3,-.2,False)
    s.cyl((2.05,1.3,1.6),.06,3.0,kv,n=12);zakaz(s,2.05,1.2,3.75,1.35);s.point((2.05,-.6,4.0),26,(1,.95,.88),.3)
    s.box((0,-2.2,-.32),(14,2.8,.14),s.mat('#3b4d42',rough=.9));z_=s.mat('#ff4a5a',e=2.2);s.box((0,-2.95,-.2),(12,.08,.04),z_);[s.box((x,-1.9,-.2),(.08,1.7,.04),s.mat('#ffd84d',e=1.6)) for x in(-3.0,)];[s.cyl((-3.0,y,-.2),.17,.34,s.mat('#ffd84d',e=1.6),0,(a,0,0),16,.004) for y,a in((-1.0,-math.pi/2),(-2.8,math.pi/2))]
    osoba(s,(1.9,-3.7,-.3),'#5b6b7d',1.95,-.4,False);s.box((1.55,-4.0,.75),(.34,.05,.05),s.mat('#ffffff',e=.3),0,rot=(0,0,.4));s.sph((1.39,-4.07,.75),.04,s.mat('#ff6a1c',e=5),n=8);[s.sph((1.3-.05*i,-4.05,.95+.2*i),.06+.025*i,s.mat('#aab4c2',rough=1,alpha=.35),n=12) for i in range(5)]
    s.an('m',(-3.0,-1.9,-.1));hviezdy(s,140,18,22,8,19);s.cam((0,-17,7.6),(0,.3,1.75),34);bez_odleskov();s.render('n2-faj',.45)
if W=='zpor': # pôrodná izba, žena, sprevádzajúca osoba a pôrodná asistentka
    s=S('doplatky',**RD);izba(s,'#5a4a78','#6a7080');okno(s,-1.9,2.5,4.4,2.6,2.1);b=s.mat('#f6faf8',rough=.4,coat=.4);kv=s.mat('#c9d3de',metal=.8,rough=.3);X,Y=.2,.6
    s.box((X,Y,.62),(4.2,1.8,.16),b,.04);s.box((X,Y,.9),(4.0,1.65,.4),s.mat('#eef6ff',rough=.8),.1);[s.cyl((X+a,Y+c,.3),.06,.6,kv,n=12) for a in(-1.85,1.85) for c in(-.7,.7)];s.box((X-2.05,Y,1.5),(.12,1.8,1.7),b,.05);s.box((X-1.45,Y,1.5),(.35,1.4,1.0),s.mat('#ffffff',rough=.9),.12,rot=(0,-.35,0))
    osoba(s,(X-1.0,Y,.75),'#ff9ac0',1.95,.12,False);s.box((X+.55,Y,1.28),(2.7,1.7,.5),s.mat('#8f7bd8',rough=.9),.2);s.sph((X-.15,Y-.1,1.5),.62,s.mat('#8f7bd8',rough=.9),(1.1,1,.75),24);[s.sph((X-.2+i*.55,Y-.86,1.28+(i%2)*.14),.09,s.mat('#ffe08a',rough=.8,e=.1),(1,.3,1),12) for i in range(4)]
    osoba(s,(-1.55,-.75,0),'#1f7ae0',2.75,-.75+1.6,False);doktor(s,(2.75,.4,0),2.8,-.75,'#49d9b4');P=[(16*math.sin(t)**3/30,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/30) for t in np.linspace(0,2*math.pi,60)[:-1]];o=s.poly([(a*1.7,c*1.7) for a,c in P],-.1,.1,s.mat('#ff5a7a',rough=.3,coat=.7,e=.7),.04);o.rotation_euler=(math.pi/2,0,0);o.location=(1.75,2.3,4.6);s.point((1.75,.8,4.6),20,(1,.7,.75),.3)
    s.box((3.3,2.1,.6),(.8,.7,1.2),b,.04);s.cyl((3.3,2.0,1.35),.05,.35,kv,n=10);s.cyl((3.3,2.0,1.75),.36,.4,s.mat('#ffcf7a',e=1.8,rough=.5),n=30,r2=.2);s.point((3.1,1.2,2.0),45,(1,.72,.38),.3);s.point((-.6,-1.6,3.0),30,(1,.85,.65),.4)
    s.cam((0,-16.5,5.8),(0,.3,2.35),35);bez_odleskov();s.render('n2-por',.45)
if W=='zped': # lekárka prichádza k domu, vo dverách mama s bábätkom
    s=S('doplatky',**RN);f=lambda x,y:max(0,y-7)*.3+.05*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#2f6b45');vecer(s,10,.7);s.area((-3,-11,9),(0,0,1.5),5,820,(1,.88,.7),True);s.poly([(-.9,-13),(.9,-13),(.75,2.2),(-.75,2.2)],.05,.1,s.mat('#b9a27c',rough=.9))
    st=s.mat('#f2e3c4',rough=.8);dv=s.mat('#ffd49a',e=1.7);r=s.mat('#7a4a2c',rough=.5,coat=.3);s.box((0,3.6,1.55),(6.2,2.6,3.1),st,.03);o=strecha(s,0,3.6,3.05,7.0,3.4,1.9,s.mat('#a8432e',rough=.7),.14);[q for q in[stit(s,0,3.6,3.05,6.2,2.6,1.6,st)]];s.box((1.9,3.9,5.0),(.5,.5,1.2),s.mat('#8a5a4a',rough=.9),.02)
    s.box((0,2.28,1.15),(1.5,.08,2.3),dv);[s.box((q*.82,2.24,1.18),(.16,.16,2.4),r,.02) for q in(-1,1)];s.box((0,2.24,2.42),(1.8,.16,.16),r,.02);d=s.box((-1.15,1.75,1.15),(.1,1.15,2.25),r,.02);s.box((0,1.85,.08),(2.2,.9,.16),s.mat('#8a94a5',rough=.8),.02);s.point((0,1.4,2.1),34,(1,.78,.45),.3)
    for x in(-2.1,2.1):s.box((x,2.27,1.75),(1.2,.06,1.15),dv);s.box((x,2.22,1.75),(.07,.08,1.15),r);s.box((x,2.22,1.75),(1.2,.08,.07),r);[s.box((x+q*.63,2.23,1.75),(.1,.1,1.3),r) for q in(-1,1)];s.box((x,2.1,1.08),(1.4,.3,.16),r,.02);[s.sph((x-.55+i*.22,2.02,1.27),.12,s.mat(('#ff5a6a','#ffd23e','#ff9ac0')[i%3],rough=.7),n=8) for i in range(6)];s.point((x,1.2,1.7),12,(1,.7,.35),.15)
    osoba(s,(.12,1.85,.16),'#ff6fa5',2.05,.0,False);babatko(s,.16,1.42,1.05,.95);doktor(s,(-1.05,-.9,.08),2.5,2.45);tk=s.mat('#c8202c',rough=.35,coat=.6);s.box((-.3,-1.2,.75),(.75,.34,.55),tk,.08);s.tor((-.3,-1.2,1.08),.17,.035,tk,(math.pi/2,0,0));s.cross((-.3,-1.39,.76),.15,s.mat('#ffffff',e=.8),h=.03,rot=(math.pi/2,0,0))
    T=[strom(s,0,z) for z in ZELE];schovaj(*T);[s.copy(T[i%3],(x,y,0),None,(k,)*3) for i,(x,y,k) in enumerate(((-3.9,2.6,2.6),(4.0,2.8,2.8),(-3.6,.4,1.7),(3.6,.2,1.6)))];a=_d.auto(s,'#2dc48a');a.location=(-3.0,-1.5,.05);a.rotation_euler=(0,0,.35);[s.box((q*1.2,-2.6+j*.42,.35),(.07,.07,.6),s.mat('#f6f1e4',rough=.6),.01) for q in(1,) for j in range(0)]
    les(s,f,lambda x,y:y>8 or abs(x)>5.6 and y>-2,380,-16,16,-2,20,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,6.4),(0,.4,2.15),33);bez_odleskov();s.render('n2-ped',.45)
if W=='zlek': # pult lekárne, v popredí veľký občiansky s čipom a preukaz poistenca
    s=S('doplatky',**R,bg=(.006,.016,.02));izba(s,'#1f5a50','#5f6f7c');b=s.mat('#f6faf8',rough=.4,coat=.4);C=('#22c48a','#38c8ff','#f4f7f6','#ff8a3c','#8b5cf6','#f4f7f6','#ff5f7a')
    for X in(-2.5,2.5):
        s.box((X,2.5,2.9),(2.3,.5,5.6),b,.03);s.box((X,2.28,2.9),(2.1,.12,5.4),s.mat('#123a34',rough=.6))
        for r_ in range(6):s.box((X,2.15,.75+r_*.85),(2.1,.42,.06),b);[s.box((X-.9+j*.26,2.12,.95+r_*.85+(j%3)*.03),(.2,.24,.34+(j%3)*.06),s.mat(C[(r_*3+j)%7],rough=.4,e=.06),.01) for j in range(8)]
        s.point((X,1.0,4.6),16,(1,.92,.8),.2)
    s.cross((0,2.45,5.1),.62,s.mat(ZEL,e=2.4),h=.16,rot=(math.pi/2,0,0));s.box((0,1.0,.75),(6.9,.95,1.5),b,.05);s.box((0,.5,.75),(6.6,.05,1.1),s.mat('#2f9b8a',rough=.4,coat=.5),.03);s.box((0,.95,1.55),(7.1,1.15,.1),s.mat('#173b33',rough=.3,coat=.7),.02);doktor(s,(0,1.75,.3),2.95,0);s.line([(-.18,1.35,2.35),(0,1.28,2.05),(.18,1.35,2.35)],.03,s.mat(ZEL,e=.8),typ='NURBS')
    def velka(x,y,z,c1,c2,typ,rz):
        w=s.mat('#ffffff',rough=.4,e=.5);g=s.mat('#ffc23a',metal=.8,rough=.25,e=.15);t=s.mat('#26406a',rough=.7);o=[s.box((0,0,0),(2.9,.1,1.84),s.mat(c1,rough=.3,coat=.8,e=.1),.12),s.box((0,-.05,.72),(2.88,.03,.28),s.mat(c2,rough=.4,e=.2),.02)]
        if typ:o+=[s.box((-.92,-.06,-.08),(.75,.03,1.0),s.mat('#dfe9f5',rough=.6),.03),s.sph((-.92,-.08,.12),.2,s.mat('#e8b893',rough=.6),(1,.25,1.15),18),s.sph((-.92,-.08,-.36),.32,s.mat('#c8102e',rough=.6),(1,.15,.75),18),s.sph((-.92,-.085,.27),.21,s.mat('#5b3423',rough=.8),(1,.25,.6),18),s.box((.95,-.07,-.05),(.5,.04,.42),g,.05)]+[s.box((.95,-.095,-.05+q*.12),(.5,.01,.02),t) for q in(-1,0,1)]+[s.box((.95,-.095,-.05),(.02,.01,.42),t)]+[s.box((.12,-.06,.32-i*.2),(.9-(i%2)*.25,.02,.07),t) for i in range(5)]
        else:o+=[s.box((-.25+(-.15 if i%2 else 0),-.06,.3-i*.24),(1.9-(i%2)*.3,.02,.09),w) for i in range(4)]
        e=spoj(s,o);e.location=(x,y,z);e.rotation_euler=(-.22,0,rz);e.scale=(1.08,)*3
        return e
    velka(-1.78,-1.5,1.35,'#bfe3f2','#2f6fb8',1,.12);velka(1.78,-1.5,1.35,'#1f6fe0','#0f3f9c',0,-.12);stit_zp(s,2.75,-1.75,1.05,'#ffffff',.42);[s.box((2.75,-1.88,1.07),(a,.03,c),s.mat('#1f6fe0',e=.5)) for a,c in((.22,.07),(.07,.22))]
    s.an('a',(-1.78,-1.6,.25));s.an('b',(1.78,-1.6,.25));s.point((0,-4.2,3.4),40,(1,.95,.88),.6);s.cam((0,-16.5,5.6),(0,.3,2.35),35);bez_odleskov();s.render('n2-lek',.45)
if W=='zmed': # vyšetrenie, okolo medici s knihami
    s=S('doplatky',**RD);izba(s,'#24606a','#6a7684');b=s.mat('#f6faf8',rough=.4,coat=.4);s.box((0,2.55,4.6),(3.4,.1,2.0),s.mat('#0f2a30',rough=.3,coat=.6),.1);[s.box((-1.1+i*.44,2.46,4.4+.55*math.sin(i*1.3)),(.06,.03,.06),s.mat(ZEL,e=1)) for i in range(0)];s.line([(-1.5,2.45,4.6),(-.8,2.45,4.6),(-.6,2.45,4.95),(-.35,2.45,3.95),(-.1,2.45,5.3),(.12,2.45,4.4),(.3,2.45,4.6),(1.5,2.45,4.6)],.03,s.mat(ZEL,e=2.6))
    X,Y=0,.2;s.box((X,Y,.75),(2.6,1.2,1.0),b,.06);s.box((X,Y,1.32),(2.75,1.3,.22),s.mat('#3fb5a3',rough=.6),.08);osoba(s,(X,Y,1.15),'#ffb52e',2.1,0,False);doktor(s,(-1.75,.3,0),2.9,.7);s.line([(-1.68,-.05,1.95),(-1.55,-.15,1.62),(-1.3,-.1,1.75)],.035,s.mat(ZEL,e=.8),typ='NURBS')
    for i,(x,y,c,v,o_) in enumerate(((1.55,1.5,'#ffffff',2.65,-.45),(2.3,1.0,'#e8f2ff',2.6,-.6),(3.05,.4,'#ffffff',2.55,-.75),(-2.8,1.3,'#e8f2ff',2.6,.5),(-3.4,.5,'#ffffff',2.5,.6))):
        doktor(s,(x,y,0),v,o_,c);kniha(s,(x+math.sin(o_)*.55,y-.55,1.12),.5,(1.0,0,o_));ciapka(s,(x,y,.92*v+.06),1.9,('#1f3f9c','#7a1f3c','#1f6a5a')[i%3])
    s.point((0,-1.9,3.4),34,(1,.9,.74),.4);s.cam((0,-16.5,5.6),(0,.4,2.4),35.5);bez_odleskov();s.render('n2-med',.45)
if W=='zzam': # zamietnutý návrh čaká pri presýpacích hodinách
    s=S('fakticka',**RS);studio(s,.85,800);stena(s);z=stupen(s,-1.35,.7,.4,'#ffc04d',1.55);presyp(s,-1.35,.7,z,1.28);z2=stupen(s,1.75,.9,.4,'#ff5a5a',1.45);bi=s.mat('#fbfcff',rough=.6,e=.1);tx=s.mat('#8d9bb8',rough=.8)
    X,Y,Z=1.75,.9,z2+2.0;s.box((X,Y,Z),(2.5,.14,3.5),bi,.04,rot=(-.06,0,-.12));[s.box((X-(.2 if i%3==2 else 0),Y-.1-.012*(6-i)*0,Z+1.15-i*.3),(1.8-(.4 if i%3==2 else 0),.03,.09),tx if i else s.mat('#5f8dff',e=.4),0,rot=(-.06,0,-.12)) for i in range(8)];r=s.mat('#e0202e',rough=.35,coat=.6,e=.6);[s.box((X,Y-.28,Z-.1),(2.6,.12,.3),r,.04,rot=(0,a,-.12)) for a in(.8,-.8)]
    for i,(x,c) in enumerate(((-3.0,'#23365e'),(-1.9,'#5a6f9c'),(-.6,'#c8102e'),(.6,'#23365e'),(3.2,'#ffb52e'))):osoba(s,(x,-1.7+.15*(i%2),0),c,1.7,math.pi+rnd.uniform(-.3,.3),False)
    s.point((1.5,-1.6,4.4),24,(1,.92,.82),.4);s.cam((0,-16.8,5.6),(0,.4,2.4),34.5);bez_odleskov();s.render('n2-zam',.45)
if W=='zzak': # stôl pred dverami sály, na ňom veci, ktoré dnu nesmú
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.4,coat=.5);l2=s.mat('#8d6238',rough=.4,coat=.5);zl=s.mat('#ffc23a',metal=.8,rough=.25)
    s.box((0,4.4,3.0),(4.2,.3,6.0),l2,.05)
    for q in(-1,1):s.box((q*.95,4.2,2.85),(1.75,.2,5.5),la,.04);[s.box((q*.95,4.08,z_),(1.25,.06,1.9),l2,.05) for z_ in(1.4,4.1)];s.cyl((q*.22,3.98,2.7),.06,.7,zl,n=14)
    [s.box((q*2.35,4.3,3.05),(.35,.5,6.2),s.mat('#f1ead8',rough=.6),.03) for q in(-1,1)];s.box((0,4.2,6.2),(5.4,.6,.35),s.mat('#f1ead8',rough=.6),.03);[osoba(s,(q*2.55,2.9,0),'#1f3f8c',2.6,-q*.2,False) for q in(-1,1)];[(s.cyl((q*2.55,2.9,2.42),.34,.12,s.mat('#1b2a55'),n=24),s.cyl((q*2.55,2.9,2.52),.42,.1,s.mat('#1b2a55'),n=24)) for q in(-1,1)]
    P=[(-2.75,.9),(-.95,.9),(.95,.9),(2.75,.9),(-1.85,-2.0),(0,-2.0),(1.85,-2.0)][:4];H=[]
    for i,(x,y) in enumerate(P):h=stupen(s,x,y,.75,('#ff5a5a','#ffc04d','#5f8dff','#49d9b4')[i],.86);s.an(f'd{i}',(x,y-.85,.3));H.append(h)
    x,y=P[0];h=H[0];s.box((x,y,h+.85),(.85,.12,1.6),s.mat('#14181f',rough=.2,coat=1),.12,rot=(-.12,0,.12));s.box((x+.01,y-.075,h+.85),(.72,.03,1.38),s.mat('#5fb4ff',e=1.0),.05,rot=(-.12,0,.12));s.cyl((x+.02,y-.12,h+.95),.2,.04,s.mat('#2dffa6',e=1.4),0,(math.pi/2,0,0),24)
    x,y=P[1];s.box((x,y,h+.55),(1.25,.45,.85),s.mat('#232a36',rough=.4,coat=.4),.08);s.cyl((x,y-.32,h+.52),.34,.35,s.mat('#10141c',rough=.3,coat=.8),.02,(math.pi/2,0,0),36);s.cyl((x,y-.51,h+.52),.24,.03,s.mat('#5f8dff',rough=.05,coat=1,e=.5),0,(math.pi/2,0,0),36);s.box((x-.1,y,h+1.05),(.45,.35,.2),s.mat('#232a36',rough=.4),.04);s.box((x+.42,y-.02,h+1.02),(.2,.2,.1),s.mat('#e0304a',e=.4),.02);s.sph((x-.42,y-.24,h+.85),.07,s.mat('#fff4cf',e=5),n=10)
    x,y=P[2];s.box((x,y,h+1.05),(1.35,.06,1.0),s.mat('#ffd23e',rough=.6,e=.2),.02,rot=(-.06,.08,0));s.cyl((x,y+.06,h+.65),.04,1.3,s.mat('#b5793f',rough=.6),n=10);[s.box((x-.02,y-.05,h+1.28-i*.24),(1.0-.25*(i%2),.03,.11),s.mat('#5a2a10',rough=.6),0,rot=(0,.08,0)) for i in range(3)]
    x,y=P[3];br=s.mat('#c98a45',rough=.8);s.sph((x,y,h+.3),.58,br,(1.1,.8,.42),24);s.sph((x,y,h+.62),.6,s.mat('#d89a50',rough=.7),(1.1,.8,.5),24);s.box((x,y,h+.43),(1.2,.92,.09),s.mat('#4fae3f',rough=.7),.03,rot=(0,0,.2));s.box((x,y,h+.51),(1.12,.88,.07),s.mat('#ffd23e',rough=.5),.01,rot=(0,0,.5));[s.sph((x+.4*math.cos(a),y-.34+.0*a,h+.85+.06*math.sin(a*2)),.025,s.mat('#fff4cf'),n=6) for a in np.arange(0,6,.9)]
    [osoba(s,(q*3.45,2.2,0),c,2.0,-q*.35,False) for q,c in((-1,'#c8102e'),(1,'#8b5cf6'))]
    s.point((0,-1.9,4.4),40,(1,.93,.82),.5);s.cam((0,-16.8,6.0),(0,.6,2.55),37);bez_odleskov();s.render('n2-zak',.45)
if W=='zroz': # veľké hodiny nad rečníkom, unavení poslanci s kávou
    s=S('fakticka',**RS);stena(s);hodiny(s,(0,4.6,5.0),1.55,3,40);s.point((0,2.4,5.2),32,(1,.9,.7),.4);z=stupen(s,0,1.7,.5,'#5f8dff',1.7);recnisko(s,0,1.2,z,1.45);osoba(s,(0,1.85,z),'#23365e',2.7,0,False);P=s.mat('#fbfcff',rough=.7,e=.1);[s.box((2.35+rnd.uniform(-.05,.05),1.9,.06+i*.07),(.95,1.25,.06),P,0,rot=(0,0,rnd.uniform(-.12,.12))) for i in range(36)];[s.box((-2.4+rnd.uniform(-.05,.05),1.9,.06+i*.07),(.95,1.25,.06),P,0,rot=(0,0,rnd.uniform(-.12,.12))) for i in range(24)]
    la=s.mat('#7a5230',rough=.4,coat=.5);l2=s.mat('#8d6238',rough=.4,coat=.5);sa=s.mat('#ffffff',rough=.3,coat=.8)
    for r in range(2):
        y=-1.0-r*1.35;s.box((0,y+.45,.5),(7.8,.12,1.0),la,.02);s.box((0,y+.32,1.02),(7.9,.42,.06),l2,.02)
        for c in range(7):
            x=(c-3)*1.12;osoba(s,(x,y-.2,0),OBL[(c*5+r)%6] if (c+r)%3 else ('#c8102e','#23b39a')[r],1.72,math.pi+rnd.uniform(-.2,.2),False)
            if (c+r)%2:s.cyl((x+.42,y+.3,1.15),.09,.2,sa,.01,n=18,r2=.11);[s.sph((x+.42+.03*(-1)**k,y+.3,1.36+k*.11),.035+.008*k,s.mat('#dfe9ff',rough=1,alpha=.35),n=8) for k in range(3)]
    s.cam((0,-16.8,6.2),(0,.6,2.6),33.5);bez_odleskov();s.render('n2-roz',.45)
if W=='zvel': # vojaci nastúpení pred palácom, pred nimi prezident
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-9)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,820,(1,.88,.7),True);namestie3(s,7.0,5.6);p=palac(s);p.location=(0,7.0,.05);p.scale=(1.6,)*3;s.point((0,4.0,2.8),30,(1,.8,.48),.5);s.poly([(-.75,-12),(.75,-12),(.75,5.2),(-.75,5.2)],.05,.075,s.mat('#b01c2c',rough=.9));[zastava(s,x,4.2,4.6) for x in(-4.0,2.95)]
    for q in(-1,1):
        for r in range(5):
            for c in range(3):x,y=q*(1.35+c*.82),2.7-r*1.0;osoba(s,(x,y,.06),'#4f6b3a',1.55,-q*.35,False);prilba(s,x,y,.06,1.55)
    osoba(s,(0,.9,.08),'#16223c',2.3,0,False);s.box((0,.62,1.1),(.16,.03,.55),s.mat('#ffffff',e=.2),0,rot=(.2,0,0));s.box((0,.6,1.12),(.07,.03,.42),s.mat('#d0202e',e=.3),0,rot=(.2,0,0));s.point((0,-1.6,2.8),26,(1,.92,.8),.4)
    [osoba(s,(x,-3.4,.05),c,1.35,math.pi-x*.12,False) for x,c in((-2.6,'#ffb52e'),(-1.7,'#c8102e'),(1.8,'#23b39a'),(2.7,'#8b5cf6'))]
    les(s,f,lambda x,y:y>9.6 or abs(x)>6 and y>-3,420,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,7.4),(0,.6,1.9),32);s.render('n2-vel',.5)
if W=='zpod': # poslankyňa pri stole so stohmi podkladov, oblúk dňa a noci
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.4,coat=.5);P=[s.mat(c,rough=.7,e=.08) for c in('#fbfcff','#eef2fb','#f6f1e4')];C=['#5f8dff','#ffc04d','#49d9b4','#ff8a6a','#a98bff']
    s.tor((0,4.4,2.6),2.75,.05,s.mat('#5f8dff',e=1.6),(math.pi/2,0,0))
    for i in range(24):a=i*math.pi/12;den=math.sin(a)>=0;s.sph((2.75*math.cos(a),4.3,2.6+2.75*math.sin(a)),.12 if i%6 else .2,s.mat('#ffc23a' if den else '#8fb0ff',e=2.2),n=12)
    so=s.mat('#ffc23a',e=2.4);s.sph((-1.1,4.3,4.0),.42,so,(1,.3,1),28);[s.box((-1.1+.66*math.cos(a),4.3,4.0+.66*math.sin(a)),(.22,.05,.06),so,0,rot=(0,-a,0)) for a in np.arange(0,6.2,math.pi/4)];s.sph((1.1,4.3,4.0),.42,s.mat('#e8f0ff',e=1.8),(1,.3,1),28);s.sph((1.28,4.1,4.12),.36,s.mat('#16264a',rough=.9),(1,.3,1),28)
    s.box((0,.7,1.15),(6.6,1.7,.16),la,.05);[s.box((q*2.9,.7,.55),(.3,1.4,1.1),la,.03) for q in(-1,1)];osoba(s,(0,1.75,.35),'#c8102e',2.6,0,False)
    for x,y,n_ in((-2.5,.9,30),(-1.45,.75,17),(1.5,.8,22),(2.55,.9,36)):
        for i in range(n_):s.box((x+rnd.uniform(-.04,.04),y,1.26+i*.055),(.85,1.05,.045),P[i%3] if i%7 else s.mat(C[(i//7+n_)%5],rough=.5,e=.15),0,rot=(0,0,rnd.uniform(-.1,.1)))
    s.box((0,.35,1.26),(1.0,.75,.04),P[0],0,rot=(.12,0,0));[s.box((0,.5-j*.12,1.3),(.7,.03,.01),s.mat('#8d9bb8'),0,rot=(.12,0,0)) for j in range(4)];s.cyl((.85,.2,1.34),.1,.22,s.mat('#ffffff',rough=.3,coat=.8),.01,n=18,r2=.12)
    [osoba(s,(x,-1.7,0),c,1.8,math.pi+o_,False) for x,c,o_ in((-2.2,'#23365e',.2),(2.2,'#5a6f9c',-.2))];s.point((0,-1.8,4.0),34,(1,.92,.8),.4);s.cam((0,-16.8,5.8),(0,.5,2.5),34);bez_odleskov();s.render('n2-pod',.45)
if W=='zstr': # breza, dub a lipa, pri každom dedinka
    s=S('mesto',**RN);vecer(s,10,.75);s.area((0,-11,10),(0,0,1),5,1200,(1,.92,.78),True);f=lambda x,y:max(0,y-5.5)*.32+.06*math.sin(x*1.1)*math.cos(y*.9);krajina(s,f,-17,17,-12,22,'#3a7a3f');P=domy(s);D=[breza(s),listnac(s,('#2f6b2a','#3b7a30','#28602a'),'#4a3222',1.12,1.02),listnac(s,('#6fae3a','#85c04a','#d8d060'),'#6a4a30',.88,1.18)]
    for i,(x,k) in enumerate(((-2.45,1.75),(0,1.6),(2.45,1.6))):
        s.copy(D[i],(x,1.2,.02),None,(k,)*3);s.tor((x,1.2,.07),.95,.03,s.mat(('#ffe08a','#8fd0ff','#c8ff8a')[i],e=1.4));osoba(s,(x-.75,.0,.02),('#c8102e','#1f7ae0','#ff6a3c')[i],1.25,.3,False);osoba(s,(x+.7,.1,.02),('#ffb52e','#23b39a','#8b5cf6')[i],1.0,-.3,False);s.an(f'd{i}',(x,-.4,.1))
    for i,(x,y,r) in enumerate(((-3.3,4.2,.2),(-1.6,4.6,.05),(1.4,4.6,-.05),(3.2,4.2,-.2),(-3.2,-2.6,.3),(3.2,-2.6,-.3))):s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.25,)*3);s.point((x,y-1,f(x,y)+.6),12,(1,.65,.28),.12)
    k=_k(s) if 0 else None;les(s,f,lambda x,y:y>6.4 or abs(x)>4.9 and y>-3,420,-15,15,-3,20,(1,1.9),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,6.6),(0,.4,2.0),33.5);s.render('n2-str',.45)
if W=='zchm': # chmeľnica: rady stĺpov s vysokými rastlinami
    s=S('mesto',**RN);vecer(s,10,.8);s.area((-3,-11,10),(0,0,1.5),5,1050,(1,.9,.72),True);f=lambda x,y:max(0,y-13)*.3;krajina(s,f,-17,17,-12,30,'#6b5a34');dr=s.mat('#8a6a48',rough=.8);kv=s.mat('#c9d3de',metal=.6);r=random.Random(5);L=[s.mat(q,rough=.85) for q in('#4f9b3f','#62b04a','#3f8a38')];si=s.mat('#c8e86a',rough=.7,e=.1);KR=[]
    for v in range(4):
        o=[s.cyl((0,0,2.0),.018,4.0,s.mat('#b59a6a'),n=6)]
        for i in range(64):h=.25+3.75*i/63;w=.14+.2*math.sin(math.pi*min(1,h/4.4));a=i*2.4+v;o.append(s.sph((w*math.cos(a),w*math.sin(a),h),r.uniform(.1,.16),L[(i+v)%3],(1,1,.8),7))
        for i in range(26):h=r.uniform(1.4,3.9);a=i*2.1+v;o.append(s.sph((.36*math.cos(a),.36*math.sin(a),h),.062,si,(1,1,1.45),8))
        e=spoj(s,o);schovaj(e);KR.append(e)
    for X in(-3.3,-1.95,1.95,3.3):
        for j in range(12):s.copy(KR[(j*3+int(X*2))%4],(X+r.uniform(-.05,.05),-2.2+j*1.05,0),(0,0,r.uniform(0,6)),(1.12,1.12,1.18))
        for j in range(4):s.cyl((X,-2.7+j*3.8,2.5),.07,5.0,dr,n=10)
        s.line([(X,-2.7,4.85),(X,9,4.85)],.018,kv)
    for j in range(4):y=-2.7+j*3.8;s.line([(-3.4,y,4.9),(3.4,y,4.9)],.022,kv)
    s.poly([(-1.2,-12),(1.2,-12),(1.2,14),(-1.2,14)],.01,.03,s.mat('#7a653a',rough=.95));ko=s.mat('#b5793f',rough=.8)
    for x,y,c,v,o_ in((-.75,-1.6,'#c8102e',1.9,.4),(.75,.2,'#1f7ae0',1.85,-.4),(-.5,3.4,'#ffb52e',1.8,.2)):osoba(s,(x,y,.03),c,v,o_,False)
    s.cyl((.45,-2.4,.3),.42,.55,ko,.03,n=24,r2=.5);[s.sph((.45+.33*math.cos(a)*q,-2.4+.33*math.sin(a)*q,.62+.08*(1-q)),.09,si,(1,1,1.4),8) for q in(1,.5) for a in np.arange(0,6.2,.7)]
    so=s.mat('#ffb84a',e=1.8);s.sph((0,19,5.2),1.5,so,n=40);s.point((0,12,4.6),160,(1,.7,.35),1);les(s,f,lambda x,y:y>15,260,-15,15,15,28,(1.2,2.2),0,ZELE);s.cam((0,-16.6,4.6),(0,1,2.6),33);s.render('n2-chm',.5)
if W=='zsad': # Libichava: 100 dielov chotára podľa skutočného využitia pôdy
    s=S('mesto',**RN);vecer(s,10,.75);s.area((0,-11,11),(0,0,0),5,1500,(1,.92,.78),True);s.floor(-.06,(.006,.011,.026),.4);u=nacitaj('uzemie.json')['obce'];kod=[o['kod'] for o in O if o['n']=='Libichava'][0];p=u[kod]['p'];print(p)
    N=dict(sad=34,orna=53,zast=6,zahr=3,les=1,ost=1,voda=1,ttp=0);N['orna']+=100-sum(N.values());print(N,sum(N.values()));J=jablon(s);J2=jablon(s,'#ffd23e');T=[strom(s,0,z) for z in ZELE];schovaj(*T);P=domy(s);a=.72;s.box((0,.2,-.02),(a*10+.25,a*10+.25,.2),s.mat('#10203a',rough=.4,coat=.5),.03);G_=[None]*100;c4=[(r_,c) for r_ in(4,5) for c in range(3,6)]
    for r_,c in c4:G_[r_*10+c]='zast'
    for r_,c in((3,3),(3,4),(3,5)):G_[r_*10+c]='zahr'
    G_[9]='les';G_[19]='ost';G_[60]='voda';n=0
    for r_ in range(10): # sady tvoria súvislý celok vpredu
        for c in range(10):
            i=(9-r_)*10+c
            if G_[i] is None and n<N['sad']:G_[i]='sad';n+=1
    F=dict(sad='#4a8f3f',orna='#b98a3a',zast='#5d6b80',zahr='#3f8f4a',les='#1f5a3a',ost='#6f7580',voda='#1f7ae0');print({k:G_.count(k) for k in F if k!='orna'},G_.count(None)+G_.count('orna'))
    for i,k in enumerate(G_):
        k=k or 'orna';r_,c=divmod(i,10);x,y=(c-4.5)*a,.2+(4.5-r_)*a;s.box((x,y,.12),(a*.95,a*.95,.16),s.mat(F[k],rough=.85) if k!='voda' else s.mat(F[k],rough=.05,coat=1,e=.35),.02)
        if k=='sad':[s.copy(J if (i+j)%4 else J2,(x+dx*a,y+dy*a,.18),(0,0,rnd.uniform(0,6)),(.62,)*3) for j,(dx,dy) in enumerate(((-.24,-.22),(.24,-.22),(-.24,.24),(.24,.24)))]
        elif k=='orna':[s.box((x,y+(j-2)*a*.18,.21),(a*.88,a*.09,.05),s.mat('#e8bc58' if (r_*3+c)%4 else '#8fae4a',rough=.9)) for j in range(5)]
        elif k=='zast':s.copy(P[i%4],(x,y,.2),(0,0,rnd.choice((-.1,.1))),(.5,)*3);s.point((x,y-.35,.5),3,(1,.65,.28),.08)
        elif k=='zahr':[s.sph((x+dx*a,y+dy*a,.25),.07,s.mat(c_,rough=.7),n=8) for dx in(-.3,0,.3) for dy,c_ in((-.25,'#ff5a4a'),(0,'#ffd23e'),(.25,'#62b04a'))]
        elif k=='les':[s.copy(T[j],(x+(j-1)*.2,y+.1*(j%2),.18),None,(.75,)*3) for j in range(3)]
    for x,y,c in((-2.3,-3.0,'#c8102e'),(1.1,-2.3,'#1f7ae0'),(2.6,-3.0,'#ffb52e')):osoba(s,(x,y,.2),c,.95,rnd.uniform(-.4,.4),False)
    hviezdy(s,100,14,16,7,15);s.an('m',(0,-3.7,.1));s.cam((0,-14.6,14.4),(0,.05,.2),42);s.render('n2-sad',.45)
if W=='zhas': # hasičská zbrojnica s autom a sušiacou vežou
    s=S('mesto',**RN);vecer(s,10,.7);s.area((-3,-11,9),(0,0,1.5),5,900,(1,.88,.7),True);f=lambda x,y:max(0,y-6.5)*.32+.05*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#2f6b45');s.poly([(-4.2,-13),(4.2,-13),(4.2,2.2),(-4.2,2.2)],.0,.06,s.mat('#4a566a',rough=.75));st=s.mat('#f2ead8',rough=.75);c_=s.mat('#c8202c',rough=.4,coat=.5);w=s.mat('#ffd49a',e=1.6)
    s.box((-.6,3.5,1.55),(5.6,2.6,3.1),st,.03);strecha(s,-.6,3.5,3.05,6.2,3.2,1.3,s.mat('#8e3b2a',rough=.7),.12);stit(s,-.6,3.5,3.05,5.6,2.6,1.1,st)
    for x in(-2.0,.75):s.box((x,2.17,1.3),(2.2,.08,2.5),w);[s.box((x+q*1.15,2.13,1.3),(.14,.16,2.6),c_,.02) for q in(-1,1)];s.box((x,2.13,2.6),(2.45,.16,.16),c_,.02);s.box((x,2.1,2.35),(2.15,.1,.36),c_,.02);s.point((x,1.3,1.6),22,(1,.75,.4),.3)
    s.box((3.05,3.4,2.9),(1.4,1.4,5.8),st,.03);s.cyl((3.05,3.4,6.3),1.15,1.1,s.mat('#8e3b2a',rough=.7),0,(0,0,math.pi/4),4,.01);[s.box((3.05,2.68,z_),(.45,.05,.7),w) for z_ in(1.6,3.2,4.8)];s.cyl((3.05,3.4,7.0),.035,.6,s.mat('#c9d3de',metal=.8),n=8);zn=s.mat('#ffc23a',metal=.8,rough=.25,e=.3);s.cyl((-.62,2.12,3.45),.38,.08,c_,.02,(math.pi/2,0,0),32);s.sph((-.62,2.05,3.42),.2,s.mat('#ffb52e',e=1.8),(1,.3,1.3),16)
    a=hasicske(s);a.location=(-.9,-.1,.06);a.scale=(1.28,)*3;a.rotation_euler=(0,0,-.25)
    for x,y,v,o_ in((2.0,-.9,2.0,-.3),(2.75,-.3,1.95,-.4),(-3.3,-.6,1.95,.4)):osoba(s,(x,y,.06),'#16223c',v,o_,False);prilba(s,x,y,.06,v,'#ffd23e');s.tor((x,y,.06+.42*v),.155*v,.018*v,s.mat('#e8ff5a',e=1.2));s.tor((x,y,.06+.3*v),.17*v,.018*v,s.mat('#e8ff5a',e=1.2))
    osoba(s,(-2.3,-2.4,.06),'#c8102e',1.5,2.8,False);osoba(s,(-1.7,-2.6,.06),'#ffb52e',1.05,2.9,False);P=domy(s);[(s.copy(P[i%4],(x,y,f(x,y)),(0,0,r_),(1.4,)*3),s.point((x,y-1.1,f(x,y)+.6),14,(1,.65,.28),.12)) for i,(x,y,r_) in enumerate(((-5.2,4.6,.3),(5.4,5.0,-.3),(-3.4,7.4,.1),(1.2,7.8,0)))]
    les(s,f,lambda x,y:y>8.8 or abs(x)>5.9 and y>-3,400,-16,16,-3,20,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,6.4),(0,.4,2.35),33);bez_odleskov();s.render('n2-has',.45)
