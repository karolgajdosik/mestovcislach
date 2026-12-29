"""Náhrady opakovaných kusov v januári 2027: python3 n1.py <názov> (náhľad PCT=35).
Mesto: ntrop nmale njar1 njar2; Doplatky: nodp nrod nkar nlyz nock; Faktická: nust nprik nved nnez nmil nprs nnku. Okrem njar* sú všetky vysoké (1080 × 1920)."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-4-fakticka')).items() if not k.startswith('__')})
_d=import_module('januar-4-doplatky');ZEL='#2dffa6';izba,kalendar,doktor=_d.izba,_d.kalendar,_d.doktor;hory,zem=_4.hory,_4.zem
rnd.seed(53)
RN={**R,**NOC};RS={**R,**STUDIO}
def slnecnica(s,k=1):
    """Slnko na stonke, jedna = jeden tropický deň"""
    z=s.mat('#ffc23a',e=1.5,rough=.5);o=[s.cyl((0,0,.28),.022,.56,s.mat('#3b8f4a',rough=.8),n=8),s.cyl((0,-.02,.68),.13,.05,s.mat('#ff8a1c',e=1.1),.01,(math.pi/2-.35,0,0),20)]
    for i in range(12):a=i*math.pi/6;q=s.sph((.2*math.cos(a),-.02-.07*math.sin(a),.68+.19*math.sin(a)),.065,z,(1,.5,1),8);o.append(q)
    o+=[s.sph((q*.09,0,.25),.07,s.mat('#3b8f4a',rough=.8),(1.3,.5,.4),8) for q in(-1,1)];e=spoj(s,o);schovaj(e);return e
def medved(s,x,y,z,k=1):
    me=s.mat('#c98a4a',rough=.95);sv=s.mat('#f0d9b0',rough=.9);c=s.mat('#14181f');[s.sph((x+a*k,y+b*k,z+h*k),r*k,me,n=18) for a,b,h,r in((0,0,.32,.32),(0,-.03,.78,.24),(-.18,0,.98,.09),(.18,0,.98,.09),(-.28,-.12,.42,.12),(.28,-.12,.42,.12),(-.17,-.27,.12,.13),(.17,-.27,.12,.13))];s.sph((x,y-.23*k,z+.74*k),.1*k,sv,n=14);[s.sph((x+q*k,y-.24*k,z+.85*k),.028*k,c,n=8) for q in(-.08,.08)];s.sph((x,y-.32*k,z+.77*k),.032*k,c,n=8)
def lyziar(s,p,c,v=1,ot=0,sklon=0):
    """Postava na lyžiach s palicami"""
    o=osoba(s,p,c,v,ot);ly=s.mat('#ffc04d',rough=.3,coat=.8);pa=s.mat('#c9d3de',metal=.8,rough=.3);R_=lambda x,y:(p[0]+x*math.cos(ot)-y*math.sin(ot),p[1]+x*math.sin(ot)+y*math.cos(ot))
    for q in(-.09,.09):x,y=R_(q*v,-.1*v);s.box((x,y,p[2]+.02*v),(.075*v,1.05*v,.03*v),ly,.01,rot=(sklon,0,ot))
    for q in(-.26,.26):x,y=R_(q*v,-.12*v);s.cyl((x,y,p[2]+.3*v),.014*v,.62*v,pa,0,(.35,0,ot),8)
    return o
def hviezda(s,x,y,z,r,m,h=.03):o=s.poly([((r if i%2==0 else r*.42)*math.sin(i*math.pi/5),(r if i%2==0 else r*.42)*math.cos(i*math.pi/5)) for i in range(10)][::-1],-h/2,h/2,m,.004);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y,z);return o
def virus(s,c):
    m=s.mat(c,rough=.35,coat=.6,e=.35);o=[s.sph((0,0,0),.26,m,n=20)]
    for i in range(22):
        t=math.acos(1-2*(i+.5)/22);f=i*2.4;d=(math.sin(t)*math.cos(f),math.sin(t)*math.sin(f),math.cos(t));q=s.cyl(tuple(.3*a for a in d),.022,.16,m,n=8);q.rotation_euler=Vector(d).to_track_quat('Z','Y').to_euler();o+=[q,s.sph(tuple(.39*a for a in d),.05,m,n=8)]
    e=spoj(s,o);schovaj(e);return e
def vaha(s,k=1):
    m=s.mat('#ffc23a',metal=.8,rough=.25,e=.15);o=[s.cyl((0,0,.05),.3,.1,m,.02,n=30),s.cyl((0,0,.65),.035,1.2,m,n=14),s.box((0,0,1.2),(1.1,.05,.06),m,.01),s.sph((0,0,1.28),.07,m,n=14)]
    for q in(-1,1):o+=[s.cyl((q*.5,0,.72),.25,.09,m,0,(math.pi,0,0),24,.12)]+[s.cyl((q*.5+a,0,.98),.009,.44,m,0,(0,-a*2.2,0),6) for a in(-.12,.12)]
    e=spoj(s,o);return e
def stena(s):
    s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,1.2),5,680,(1,.92,.8),True);s.box((0,5.2,10),(30,.3,22),s.mat('#16264a',rough=.6));[s.box((i,5.02,10),(.07,.06,22),s.mat('#223a70',rough=.5)) for i in range(-14,15)]
def izba(s,c='#25586a',pod='#5f6f7c'):_d.izba(s,c,pod);s.box((0,2.75,10),(30,.2,24),s.mat(c,rough=.8))
if W=='ntrop': # Nové Zámky 40 slnečníc, Poprad 3
    s=S('mesto',**RN);vecer(s,10,.7);s.area((0,-11,10),(0,0,0),5,1250,(1,.92,.78),True);s.floor(-.06,(.006,.011,.026),.4);P=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);k_=slnecnica(s);pa=s.mat('#f6f1e4',rough=.6)
    zem(s,0,3.3,7.6,5.0,'#7d8f3a');zem(s,0,-3.1,7.6,4.4,'#2f6b45')
    for i in range(40):a,b=i%10,i//10;s.copy(k_,(-3.2+a*.7+(b%2)*.12,4.2-b*.86,.2),(0,0,rnd.uniform(-.25,.25)),(1.12,)*3)
    for i,x in enumerate((-2.9,-1.75,1.75,2.9)):s.copy(P[i],(x,5.25,.2),(0,0,-x*.05),(1.05,)*3)
    so=s.mat('#ffc23a',e=2.6);s.sph((0,6.4,2.2),.75,so,n=36);[s.cyl((1.08*math.cos(a),6.4,2.2+1.08*math.sin(a)),.06,.34,so,0,(0,math.pi/2-a,0),8) for a in np.linspace(0,2*math.pi,13)[:12]];s.point((0,5.0,2.2),50,(1,.75,.35),.4)
    for x,c in((-2.6,'#ff5a4a'),(2.7,'#1f7ae0')):osoba(s,(x,.98,.2),c,.85,0,False);osoba(s,(x*.8,1.05,.2),'#23b39a',.6,0,False)
    hory(s,0,-1.6,((-2.7,0,1.2,.75),(-1.5,.1,1.75,.95),(0,.1,2.0,1.05),(1.5,.15,1.7,.95),(2.8,0,1.2,.75)));[s.copy(k_,(-.9+i*.9,-4.3,.2),None,(1.45,)*3) for i in range(3)]
    for i,x in enumerate((-2.9,-1.8,1.9,3.0)):s.copy(P[(i+1)%4],(x,-3.5,.2),(0,0,-x*.06),(.95,)*3);s.point((x,-4.3,.7),7,(1,.65,.28),.1)
    [s.copy(rnd.choice(T),(x,-2.75+rnd.uniform(-.1,.1),.18),None,(.9,)*3) for x in(-3.4,-2.35,-1.3,-.7,.1,.8,1.35,2.45,3.4)];osoba(s,(-2.1,-4.85,.2),'#c8102e',.85,.3,False);osoba(s,(2.1,-4.85,.2),'#1f7ae0',.85,-.3,False)
    s.an('nz',(0,5.0,0));s.an('nzp',(0,.35,.2));s.an('pp',(0,-5.0,.1));hviezdy(s,120,14,16,6,15);s.cam((0,-16.2,15.0),(0,.05,.3),36,shift=(0,.0));s.render('n1-trop',.4)
if W=='nmale': # Veľké Borové 40 ľudí, Malé Borové 112, jedna postava = jeden obyvateľ
    s=S('mesto',**RN);vecer(s,10,.7);s.area((0,-11,10),(0,0,0),5,1350,(1,.9,.76),True);s.floor(-.06,(.006,.011,.026),.4);T=[strom(s,0,z) for z in ZELE];schovaj(*T);P=[_4.chalupa(s,c) for c in('#4a3426','#5b3f2a','#3b2a20')];schovaj(*P);h=json.load(open(f'{KOREN}/data/obce/historia.json'));n={o['n']:h['obce'][o['kod']][-1] for o in O if o['n'] in('Veľké Borové','Malé Borové')};print(n)
    for nz,Y,w,dx,dy,v,c in(('Veľké Borové',3.1,14,.47,.5,.78,2),('Malé Borové',-2.35,16,.43,.46,.74,3)):
        zem(s,0,Y,7.5,4.9,'#2f6b45');k=n[nz];hory(s,0,Y+2.0,((-2.9,.1,1.0,.7),(-1.7,.2,1.35,.85),(-.3,.1,1.1,.8),(1.3,.2,1.4,.85),(2.8,.1,1.05,.7)))
        for i,x in enumerate((-3.0,-1.85,-.65,.65,1.85,3.0)):s.copy(P[i%3],(x,Y+1.25,.2),(0,0,-x*.05),(.85,)*3);s.point((x,Y+.55,.65),6,(1,.65,.28),.1)
        [s.copy(rnd.choice(T),(x,Y+1.95,.18),None,(rnd.uniform(.9,1.25),)*3) for x in np.arange(-3.4,3.5,.42)];dav(s,k,0,Y+.35,w,lambda j:LUD[(j*5+j//7)%8],v,dx,dy*.72 if nz[0]=='M' else dy,.2);s.an(nz[0],(0,Y-2.5,.1));s.an(nz[0]+'h',(0,Y+1.4,1.4))
    hviezdy(s,120,14,16,6,15);s.cam((0,-16.2,15.0),(0,.2,.3),37,shift=(0,.0));s.render('n1-male',.45)
def svah(s):
    f=lambda x,y:max(0,y+3.2)*.36+max(0,y-6)*.5+.06*math.sin(x*1.1)*math.cos(y*.9)+.1*max(0,abs(x)-4)**1.2;krajina(s,f,-17,17,-10,22,'#d3e2f6');return f
if W=='njar1': # deti na svahu
    s=S('mesto',**NOC);f=svah(s);vecer(s,10,.5);s.area((-5,-10,9),(0,0,2),5,600,(1,.88,.7),True);dr=s.mat('#8a5a34',rough=.5,coat=.4);ce=s.mat('#e0304a',rough=.3,coat=.8)
    for x,y,c,v,o_ in((-2.2,1.4,'#c8102e',1.35,.35),(.2,2.7,'#1f7ae0',1.3,-.3),(2.5,1.0,'#ffb52e',1.35,-.4),(-.3,-.2,'#23b39a',1.4,.2)):lyziar(s,(x,y,f(x,y)+.03),c,v,o_,.32)
    for x,y,c,d,r in((-2.5,-1.7,'#8b5cf6','#ffb52e',.35),(1.7,-1.5,'#ff6a3c','#1f7ae0',-.3)): # sánky
        z=f(x,y);q=spoj(s,[s.box((0,0,.3),(.62,1.3,.07),dr,.02)]+[s.box((a,0,.12),(.06,1.45,.06),ce,.02) for a in(-.25,.25)]+[s.box((a,b,.2),(.05,.05,.2),ce) for a in(-.25,.25) for b in(-.4,.4)]);q.location=(x,y,z+.05);q.rotation_euler=(.25,0,r);osoba(s,(x,y+.15,z+.32),c,1.05,r);osoba(s,(x+math.sin(r)*.35,y-.3,z+.22),d,.85,r)
    sn=s.mat('#f4f9ff',rough=.7);X,Y=3.3,-1.2;Z=f(X,Y);[s.sph((X,Y,Z+h),r,sn,n=24) for h,r in((.4,.5),(1.05,.36),(1.55,.26))];s.cyl((X,Y-.33,1.55+Z),.05,.3,s.mat('#ff8a1c',rough=.6),0,(math.pi/2,0,0),12,.004);[s.sph((X+q,Y-.23,Z+1.65),.035,s.mat('#14181f'),n=8) for q in(-.09,.09)];s.cyl((X,Y,Z+1.85),.22,.28,s.mat('#c8102e',rough=.6),n=20)
    P=domy(s,True);[(s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.3,)*3),s.point((x,y-1.2,f(x,y)+.5),16,(1,.6,.22),.12)) for i,(x,y,r) in enumerate(((-4.6,3.9,.4),(4.7,4.0,-.4),(-2.4,5.6,.15),(2.4,5.7,-.15)))];les(s,f,lambda x,y:y>6.6 or abs(x)>4.6 and y>-1,420,-15,15,-1,18,(1,1.9));hviezdy(s,140,17,19,9,17);s.cam((0,-14,5.6),(0,.3,1.75),43,shift=(0,.0));s.render('n1-jar-1',.45)
if W=='njar2': # tri farby krajov
    s=S('mesto');F={k:c for ks,c in((('Banskobystrický kraj','Žilinský kraj','Trenčiansky kraj'),'#1f8fd0'),(('Košický kraj','Prešovský kraj'),'#e08a1c'),(('Bratislavský kraj','Nitriansky kraj','Trnavský kraj'),'#8b4fd6')) for k in ks};print([k['n'] for k in G['kraje']]);sk(s,.34,hr='#ffffff',e=.5,farby=F)
    for n,la,lo in(('a',48.83,19.05),('b',48.95,21.35),('c',48.22,17.85)):x,y=xy(la,lo);s.an(n,(x,y,.4))
    for la,lo,c,o_ in((49.12,19.5,'#ffb52e',.3),(48.62,18.55,'#c8102e',-.3),(48.55,19.9,'#23b39a',.2),(49.12,20.75,'#1f7ae0',.3),(48.72,21.95,'#8b5cf6',-.3),(48.45,17.35,'#ffb52e',.3),(48.02,18.45,'#23b39a',-.2)):x,y=xy(la,lo);lyziar(s,(x,y,.36),c,.62,o_)
    s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1300,(1,.95,.85),True);s.area((0,-10,9),(0,0,0),5,700,(1,.95,.85),True);s.cam((0,-12.1,13.8),(0,-.15,0),50.5);s.render('n1-jar-2',.4)
if W=='nodp': # tri dvere: srdce, koža, kosť
    s=S('doplatky',**R,bg=(.006,.016,.02));izba(s,'#25586a','#5f6f7c');b=s.mat('#f6faf8',rough=.45,coat=.3)
    for i,(X,c) in enumerate(((-2.75,'#ff5a6a'),(0,'#ffc78f'),(2.75,'#8fd0ff'))):
        s.box((X,2.42,1.75),(1.9,.16,3.6),b,.04);s.box((X,2.3,1.65),(1.55,.12,3.2),s.mat(('#3fb5a3','#2f9b8a','#3fb5a3')[i],rough=.5,coat=.4),.03);s.sph((X+.58,2.16,1.6),.08,s.mat('#ffc23a',metal=.8,rough=.25),n=16);s.box((X,2.22,2.55),(.8,.04,.7),s.mat('#ffe2a8',e=1.2),.02)
        s.box((X,2.3,4.55),(1.75,.14,1.55),s.mat('#0f2a30',rough=.3,coat=.6),.12);s.line([(X-.8,2.2,3.85),(X+.8,2.2,3.85)],.025,s.mat(c,e=2));m=s.mat(c,rough=.3,coat=.6,e=.4)
        if i==0:P=[(16*math.sin(t)**3/30,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/30) for t in np.linspace(0,2*math.pi,60)[:-1]];o=s.poly(P,-.08,.08,m,.03);o.rotation_euler=(math.pi/2,0,0);o.location=(X,2.1,4.65)
        elif i==1:[s.box((X-.24+q*.16,2.1,4.72+h/2),(.13,.12,h),m,.05) for q,h in enumerate((.42,.52,.5,.36))];s.box((X,2.1,4.52),(.64,.14,.5),m,.08);s.box((X+.38,2.1,4.55),(.14,.12,.42),m,.05,rot=(0,.6,0));[s.sph((X+a,2.0,z),.045,s.mat('#ff5a4a',e=.6),n=10) for a,z in((-.15,4.6),(.08,4.45),(.12,4.66))]
        else:o=s.box((X,2.1,4.6),(.95,.13,.2),m,.05,rot=(0,-.6,0));[s.sph((X+math.cos(.6)*q*.5+a*math.sin(.6),2.1,4.6+math.sin(.6)*q*.5+(-a*math.cos(.6))),.17,m,n=18) for q in(-1,1) for a in(-.13,.13)]
        s.point((X,.9,4.4),14,(1,.9,.75),.2)
    for X in(-2.75,0,2.75):s.box((X,.55,.52),(1.7,.6,.12),s.mat('#e08a3c',rough=.6),.04);s.box((X,.82,.98),(1.7,.1,.7),s.mat('#e08a3c',rough=.6),.04);[s.cyl((X+a,.55,.24),.04,.48,s.mat('#c9d3de',metal=.8),n=10) for a in(-.7,.7)]
    for x,y,z,c,v,o_ in((-3.1,.4,.42,'#7a5fb0',1.55,.1),(-2.35,.4,.42,'#ff6a3c',1.5,-.1),(3.1,.4,.42,'#8b5cf6',1.55,-.1),(.35,.4,.42,'#23b39a',1.5,0)):osoba(s,(x,y,z),c,v,o_,False)
    osoba(s,(-.35,-1.5,0),'#c8102e',2.3,math.pi-.1,False);s.cam((0,-16.5,5.6),(0,.4,2.5),36,shift=(0,.0));bez_odleskov();s.render('n1-odp',.45)
if W=='nrod': # detská izba v nemocnici v noci
    s=S('doplatky',**R,bg=(.006,.014,.024));izba(s,'#2a4f74','#6a7684');b=s.mat('#f6faf8',rough=.4,coat=.4);kv=s.mat('#c9d3de',metal=.8,rough=.3)
    s.box((1.5,2.45,3.9),(3.0,.1,2.4),s.mat('#0e1c3e',e=.8,rough=.4));[s.box((1.5+q*1.5,2.38,3.9),(.12,.12,2.5),b) for q in(-1,0,1)];[s.box((1.5,2.38,z),(3.1,.12,.12),b) for z in(2.7,5.1)];s.sph((2.3,2.36,4.5),.32,s.mat('#fff4cf',e=2.6),(1,.1,1),24);[s.sph((.2+rnd.uniform(0,2.6),2.37,rnd.uniform(3,4.9)),.03,s.mat('#ffffff',e=2),n=6) for _ in range(16)]
    X,Y=.75,.5;s.box((X,Y,.62),(3.9,1.75,.16),b,.04);s.box((X,Y,.86),(3.7,1.6,.34),s.mat('#eef6ff',rough=.8),.1);[s.cyl((X+a,Y+c,.3),.06,.6,kv,n=12) for a in(-1.75,1.75) for c in(-.7,.7)];[s.box((X+q*1.95,Y,1.25),(.1,1.75,1.3),b,.05) for q in(-1,1)]
    s.box((X-1.3,Y,1.13),(.85,1.2,.26),s.mat('#ffffff',rough=.9),.1);s.box((X+.65,Y,1.13),(2.5,1.66,.36),s.mat('#38a0d8',rough=.9),.14);[s.sph((X-.2+i*.55,Y-.84,1.1+(i%2)*.12),.09,s.mat('#ffe08a',rough=.8,e=.1),(1,.3,1),12) for i in range(4)]
    osoba(s,(X-.95,Y+.1,.78),'#ffd23e',1.7,-.1,False);medved(s,X-.2,Y-.2,1.28,.72)
    osoba(s,(-2.35,.1,.42),'#c8102e',2.15,.75,False);s.box((-2.45,.2,.5),(1.15,1.05,.24),s.mat('#ff9a3c',rough=.7),.08);s.box((-2.95,.2,1.15),(.24,1.05,1.3),s.mat('#ff9a3c',rough=.7),.08);[s.box((-2.4,.2+q*.55,.85),(1.1,.16,.5),s.mat('#e07f22',rough=.7),.06) for q in(-1,1)]
    s.cyl((3.15,1.3,1.7),.035,3.3,kv,n=12);s.box((3.0,1.3,3.1),(.36,.12,.5),s.mat('#cfeeff',rough=.1,alpha=.5,coat=1),.05);s.line([(3.0,1.25,2.85),(3.0,1.0,2.1),(2.4,.6,1.5)],.014,s.mat('#e8f4ff'),typ='NURBS');s.box((-1.4,2.0,.55),(.9,.7,1.1),b,.04);s.cyl((-1.4,1.95,1.25),.05,.35,kv,n=10);s.cyl((-1.4,1.95,1.6),.36,.4,s.mat('#ffcf7a',e=1.8,rough=.5),n=30,r2=.2);s.point((-1.4,1.3,1.8),50,(1,.72,.38),.3);s.point((-.8,-1.3,2.6),24,(1,.85,.65),.4)
    [s.box((-3.6+i*.36,-1.15+(i%2)*.2,.17+(.34 if i==1 else 0)),(.32,)*3,s.mat(c,rough=.4,coat=.5),.03,rot=(0,0,.2*i)) for i,c in enumerate(('#c8102e','#ffb52e','#1f7ae0'))];s.cam((0,-16.5,5.8),(0,.3,1.95),36,shift=(0,.0));bez_odleskov();s.render('n1-rod',.45)
if W=='nkar': # kartotéka a veľká otvorená karta
    s=S('doplatky',**R,bg=(.006,.014,.018));s.floor(0,(.03,.03,.03),.4);vecer(s,9,.4);s.area((0,-8,9),(0,1,2),5,720,(1,.92,.8),True);s.box((0,3.6,10),(30,.2,24),s.mat('#1f4a50',rough=.8));C=['#2f9b8a','#3fb5a3','#ffb52e','#ff8a3c','#5f8dff','#e8efe9','#c8d8d2','#e0457b'];dr=s.mat('#c9d3de',metal=.5,rough=.4)
    for X in(-2.75,0,2.75):
        [s.box((X+q*1.32,3.0,3.1),(.09,.85,6.2),dr,.01) for q in(-1,1)]
        for r in range(7):
            z=.06+r*1.0;s.box((X,3.0,z),(2.65,.85,.08),dr,.01);x=X-1.24
            if r==6:break
            while x<X+1.16:w=rnd.uniform(.07,.15);h=rnd.uniform(.66,.78);s.box((x+w/2,2.85,z+.05+h/2),(w-.012,.6,h),s.mat(rnd.choice(C),rough=.6),.005,rot=(0,rnd.choice((0,0,0,0,.07)),0));x+=w
        s.point((X,1.3,4.2),16,(1,.85,.6),.3)
    st=s.mat('#8a6a4a',rough=.5,coat=.4);s.box((0,-.6,.95),(5.2,1.9,.14),st,.04);[s.box((q*2.35,-.6,.45),(.16,1.6,.9),st,.02) for q in(-1,1)];ze=s.mat('#1f9b7a',rough=.5,coat=.3);pp=s.mat('#fffdf4',rough=.8,e=.12);tx=s.mat('#8a98a5',rough=.8)
    for q in(-1,1):s.box((q*.82,-.65,1.15),(1.6,1.5,.04),ze,.01,rot=(.38,0,0));s.box((q*.8,-.68,1.2),(1.42,1.34,.04),pp,.0,rot=(.38,0,0))
    for q in(-1,1):
        for j in range(7):y=-.18-j*.16;s.box((q*.8-(.12 if j%3==2 else 0),y-.02,1.235+(y+.68)*.4),(1.05-(.24 if j%3==2 else 0),.035,.012),tx if (q,j)!=(-1,0) else s.mat(ZEL),0,rot=(.38,0,0))
    s.cross((.8,-1.18,1.06),.13,s.mat('#ff5a5a',e=.7),h=.03,rot=(.38,0,0));doktor(s,(2.15,.75,0),3.0,-.35);s.line([(1.95,.36,2.0),(1.88,.22,1.65),(2.12,.22,1.55),(2.35,.36,1.95)],.035,s.mat(ZEL,e=.7),typ='NURBS');osoba(s,(-2.15,.75,0),'#c8102e',2.9,.35,False)
    s.cam((0,-16,6.8),(0,.4,2.35),35,shift=(0,.0));bez_odleskov();s.render('n1-kar',.45)
if W=='nlyz': # svah, lyžiari a modrý preukaz s dvanástimi hviezdami
    s=S('doplatky',**RN);f=svah(s);vecer(s,10,.5);s.area((-5,-11,9),(0,0,2),5,640,(1,.88,.7),True);kv=s.mat('#c9d3de',metal=.7,rough=.3);X,Y=-.7,1.9;Z=f(X,Y);m=s.mat('#1c49b8',rough=.25,coat=1,e=.1)
    [s.cyl((X+q*1.35,Y+.1,Z+.9),.07,2.4,kv,n=14) for q in(-1,1)];s.box((X,Y,Z+2.75),(4.3,.14,2.7),m,.14);zl=s.mat('#ffd23e',e=1.1,rough=.4);[hviezda(s,X+1.35+.52*math.sin(i*math.pi/6),Y-.1,Z+3.25+.52*math.cos(i*math.pi/6),.12,zl) for i in range(12)]
    for i,(w,z) in enumerate(((1.9,3.55),(1.5,3.15),(2.5,2.3),(1.8,1.95))):s.box((X-1.8+w/2,Y-.09,Z+z),(w,.03,.16 if i else .24),s.mat('#dfe9ff',e=.45))
    s.box((X-1.45,Y-.09,Z+2.72),(.55,.03,.4),s.mat('#ffc23a',metal=.7,rough=.25,e=.2),.03);s.point((X,Y-2.6,Z+2.9),50,(1,.95,.88),.5);s.an('karta',(X,Y,Z+4.2))
    for x,y,c,v,o_ in((-2.9,-1.2,'#c8102e',1.7,.35),(2.5,.2,'#ffb52e',1.6,-.45),(.6,-1.3,'#8b5cf6',1.55,-.2),(3.2,3.4,'#23b39a',1.35,-.4),(-3.3,3.0,'#ff6a3c',1.35,.4)):lyziar(s,(x,y,f(x,y)+.03),c,v,o_,.33)
    x0=3.9 # lanovka
    lan=[(x0-.5-i*.25,-3+i*2.6,f(x0,-3+i*2.6)+4.2) for i in range(8)];s.line(lan,.025,s.mat('#26364a',metal=.4),typ='NURBS')
    for i in(1,3,5):x,y,z=lan[i];s.cyl((x+.5,y,z/2+.1),.08,z+.4,kv,n=12);s.box((x+.2,y,z+.1),(.9,.12,.1),kv);xx,yy,zz=[(a+b_)/2 for a,b_ in zip(lan[i],lan[i+1])];s.cyl((xx,yy,zz-.45),.02,.9,kv,n=6);s.box((xx,yy,zz-1.2),(.8,.6,.7),s.mat('#e0304a',rough=.3,coat=.8),.12);s.box((xx,yy-.29,zz-1.1),(.6,.04,.34),s.mat('#ffe2a8',e=1.2),.03)
    c=_4.chalupa(s);c.location=(-3.7,5.6,f(-3.7,5.6));c.scale=(1.6,)*3;c.rotation_euler=(0,0,.4);s.point((-3.3,4.0,f(-3.5,4)+.8),22,(1,.6,.22),.15);hory(s,0,17,((-8,0,8.4,5),(-4.6,1.5,10.4,5.2),(-1.2,.4,11.6,5),(2.2,1.4,12.4,5.6),(5.6,.3,10.6,5.2),(8.8,1.2,9,5)),1)
    les(s,f,lambda x,y:y>7.5 and abs(x)>1.5 or abs(x)>4.8 and y>-2,380,-15,15,-2,15,(1,2.0));hviezdy(s,140,18,22,12,21);s.cam((0,-16.8,6.4),(0,.4,2.6),32,shift=(0,.0));bez_odleskov();s.render('n1-lyz',.45)
if W=='nock': # dieťa pod štítom, okolo desať vírusov
    s=S('doplatky',**RS);studio(s,.85,760);z=stupen(s,0,.4,.3,'#2dffa6',2.7);osoba(s,(0,.3,z),'#ffb52e',2.3,0,False);medved(s,.75,-.1,z,.85);doktor(s,(-1.05,.8,z),2.95,.3);s.line([(-1.0,.42,z+2.0),(-1.0,.3,z+1.65),(-.8,.3,z+1.55),(-.68,.42,z+1.9)],.04,s.mat(ZEL,e=.8),typ='NURBS');osoba(s,(1.35,.95,z),'#c8102e',2.85,-.3,False)
    sk_=s.mat('#8fffd2',rough=.05,alpha=.05,coat=1,e=.02);s.sph((0,.5,z+.1),2.75,sk_,(1,1,1.18),64);s.tor((0,.5,z+.04),2.72,.03,s.mat('#2dffa6',e=2));[s.tor((0,.5,z+.1),2.76,.012,s.mat('#2dffa6',e=1.0),(math.pi/2,0,a)) for a in(0,)]
    C=['#ff5a4a','#ff8a3c','#c08bff','#ff6fa5','#ffd23e'];V_=[virus(s,c) for c in C]
    for i in range(10):a=math.pi*(-.02+1.04*i/9);s.copy(V_[i%5],(3.55*math.cos(a)*(.98),.1,1.15+3.85*math.sin(a)),(rnd.uniform(0,3),rnd.uniform(0,3),0),(1.2,)*3);s.an(f'v{i}',(3.55*math.cos(a),.1,1.15+3.85*math.sin(a)))
    s.cam((0,-17,5.2),(0,.2,2.4),34,shift=(0,.0));s.render('n1-ock',.45)
if W=='nust': # noví poslanci prichádzajú do parlamentu
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-8.5)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,860,(1,.88,.7),True);namestie3(s,6.5,5.4);p=parlament(s);p.location=(0,5.4,.05);p.scale=(1.8,1.5,1.9);s.point((0,2.2,2.6),22,(1,.78,.45),.5);s.poly([(-1.05,-12),(1.05,-12),(1.05,3.5),(-1.05,3.5)],.05,.075,s.mat('#b01c2c',rough=.9));zl=s.mat('#ffc23a',metal=.8,rough=.25)
    for x in(-4.2,4.2):zastava(s,x,3.0,4.4)
    for y in np.arange(-5,3.1,1.35):[(s.cyl((x,y,.5),.045,.9,zl,n=12),s.sph((x,y,.98),.08,zl,n=12)) for x in(-1.3,1.3)]
    for x in(-1.3,1.3):s.line([(x,-5+i*1.35/6,.82-.14*math.sin(math.pi*(i%6)/6)) for i in range(37)],.025,s.mat('#8a1c2c',rough=.7))
    ku=s.mat('#8a5a34',rough=.5,coat=.4);n=0
    for r in range(9):
        for q in(-.55,.0,.55):x,y=q+rnd.uniform(-.08,.08),2.4-r*.72+rnd.uniform(-.1,.1);osoba(s,(x,y,.07),OBL[(n*5)%6] if n%3 else LUD[(n*3)%8],1.3,math.pi+rnd.uniform(-.25,.25),False);n+=1;(s.box((x+.27,y-.05,.36),(.1,.3,.22),ku,.02) if n%2 else 0)
    for x,y,c,o_ in((-2.4,-1.2,'#ffb52e',-.9),(-2.9,.2,'#c8102e',-.8),(2.5,-1.0,'#23b39a',.9),(3.0,.5,'#8b5cf6',.8),(-2.2,-2.7,'#1f7ae0',-1),(2.3,-2.6,'#ff6a3c',1)):osoba(s,(x,y,.05),c,1.25,-o_*1.6+math.pi*0,False)
    les(s,f,lambda x,y:y>8.6 or abs(x)>5.9 and y>-3,420,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,7.4),(0,.6,1.9),32,shift=(0,.0));s.render('n1-ust',.5)
if W=='nprik': # poslanec pri pulte, nitky bábky sú prestrihnuté
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.0,.35,'#5f8dff',2.1);recnisko(s,0,.45,z,1.35);osoba(s,(0,1.05,z),'#23365e',2.7,0,False);dr=s.mat('#b5793f',rough=.45,coat=.5);ni=s.mat('#ffc04d',e=1.3);H=7.0
    [s.box((0,1.1,H),(3.6,.24,.16),dr,.04,rot=(0,.1,r)) for r in(.35,-.5)];s.cyl((0,1.1,H+.35),.07,.7,dr,n=16);T=[(-1.45,1.2),(-.62,1.05),(.62,1.05),(1.45,1.2)];E=[(-.55,z+1.25),(-.2,z+2.3),(.2,z+2.3),(.55,z+1.25)]
    for i,((x,y),(x2,z2)) in enumerate(zip(T,E)): # horná a dolná časť nitky, medzi nimi medzera
        g=5.0+.12*(i%2);s.line([(x,y,H-.08),(x*.98,y,(H+g)/2),(x*.92+.06*(-1)**i,y,g)],.022,ni,typ='NURBS');i in(0,3) and s.line([(x2*.9,.6,z2+.05),(x2*1.35,.3,z2+.1),(x2*1.7,.1,z2-.35),(x2*1.75,.05,z2-.95),(x2*2.0,-.05,z2-1.2)],.022,ni,typ='NURBS')
    kv=s.mat('#d5dbe3',metal=.85,rough=.2);cv=s.mat('#e0304a',rough=.35,coat=.8);X,Z=1.95,4.82 # nožnice
    for q in(-1,1):o=s.poly([(0,.07),(-1.55,.0),(0,-.09)][::1],-.02,.02,kv,.01);o.rotation_euler=(math.pi/2,-q*.24,0);o.location=(X,.8,Z);s.line([(X,.8,Z),(X+.55,.8,Z-q*.18)],.05,cv);s.tor((X+.85,.8,Z-q*.3),.27,.06,cv,(math.pi/2,0,0))
    s.cyl((X,.74,Z),.06,.08,s.mat('#26364a'),0,(math.pi/2,0,0),16);s.point((1.2,-.6,4.8),20,(1,.9,.7),.3)
    for i,x in enumerate((-2.7,-1.6,-.5,.6,1.7,2.8)):osoba(s,(x,-2.0+.12*(i%2),0),OBL[(i*5)%6] if i%2 else LUD[i],1.5,math.pi+rnd.uniform(-.2,.2),False)
    s.cam((0,-17,5.4),(0,.6,3.15),33.5,shift=(0,.0));bez_odleskov();s.render('n1-prik',.45)
if W=='nved': # prázdne predsednícke kreslo a zvonec
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.4,coat=.5);l2=s.mat('#8d6238',rough=.4,coat=.5);znak(s,0,4.85,5.0,.95);s.point((0,3.4,5.2),30,(1,.92,.8),.4)
    s.box((0,2.6,.4),(7.4,2.6,.8),s.mat('#1a2f5c',rough=.4,coat=.5),.04);s.line([(-3.6,1.28,.8),(3.6,1.28,.8)],.03,s.mat('#5f8dff',e=1.8));s.box((0,1.75,1.35),(5.2,.5,1.1),la,.03);s.box((0,1.7,1.93),(5.5,.8,.09),l2,.02);k=kreslo(s,'#7a1f2c');k.location=(0,3.0,.8);k.scale=(1.75,)*3;s.cyl((0,3.0,.83),1.05,.05,s.mat('#ffc04d',e=2.2),n=50);s.point((0,1.9,3.6),40,(1,.85,.5),.4)
    zvoncek(s,(.0,1.45,1.98),1.05);[osoba(s,(x,2.6,.8),c,2.25,-x*.1,False) for x,c in((-1.9,'#23365e'),(1.9,'#5a6f9c'))];[s.box((x,1.6,1.99),(.6,.42,.03),s.mat('#fbf7ea',rough=.7,e=.1),0,rot=(0,0,x*.1)) for x in(-1.8,1.8)]
    recnisko(s,0,-.1,0,1.0);zastava(s,-3.9,3.9,4.4)
    for r in range(2):
        y=-1.7-r*1.1;s.box((0,y+.4,.42),(7.6,.1,.84),la,.02);s.box((0,y+.32,.86),(7.7,.32,.05),l2,.02);[osoba(s,((c-3.5)*.95,y-.1,0),OBL[(c*5+r)%6] if (c+r)%3 else ('#c8102e','#23b39a')[r],1.5,math.pi+rnd.uniform(-.15,.15),False) for c in range(8)]
    s.cam((0,-16.8,6.6),(0,.8,2.4),32.5,shift=(0,.0));bez_odleskov();s.render('n1-ved',.45)
if W=='nnez': # poslanec a šesť funkcií, ktoré popri mandáte vykonávať nemôže
    s=S('fakticka',**RS);studio(s,.9,1150);z=stupen(s,0,.2,.55,'#ffffff',1.15);osoba(s,(0,.25,z),'#23365e',3.3,0,False);kv=s.mat('#c9d3de',metal=.8,rough=.3)
    A=[(-2.5,4.0),(2.5,4.0),(-2.65,.6),(2.65,.6),(-2.75,-2.8),(2.75,-2.8)];C=['#ffc04d','#ff8a6a','#49d9b4','#8fc46a','#5f8dff','#a98bff']
    for i,((x,y),c) in enumerate(zip(A,C)):
        h=stupen(s,x,y,.4,c,1.1);s.an(f'd{i}',(x,y-1.0,h*.3));s.an(f'h{i}',(x,y,h+1.9));q=1.1
        if i==0:o=vaha(s);o.location=(x,y,h);o.scale=(1.35,)*3
        elif i==1:o=_4.kniha if 0 else None;kniha(s,(x,y,h+.85),1.15,(math.pi/2-.15,0,0));s.box((x+.0,y,h+.05),(1.3,.6,.1),s.mat('#7a5230',rough=.4,coat=.5),.02)
        elif i==2:s.sph((x,y,h+.8),.62,s.mat('#49d9b4',rough=.3,coat=.7,e=.25),(1.15,.5,.85),32);s.cyl((x-.35,y,h+.28),.16,.45,s.mat('#49d9b4',rough=.3,coat=.7,e=.25),0,(math.pi,.5,0),16,.005);[osoba(s,(x+a,y-.36,h+.42),c2,.75,0,False) for a,c2 in((-.24,'#c8102e'),(.24,'#ffb52e'))]
        elif i==3:m=s.mat('#4f6b3a',rough=.6);s.sph((x,y,h+.55),.62,m,(1,1.12,.82),32);s.cyl((x,y,h+.42),.74,.07,m,.02,n=40);s.box((x,y-.7,h+.62),(.34,.05,.26),s.mat('#ffc23a',metal=.7,rough=.3,e=.2),.02);[s.box((x+q_*.66,y,h+.2),(.05,.2,.42),s.mat('#2b3a20'),.01) for q_ in(-1,1)]
        elif i==4:m=s.mat('#1f3f8c',rough=.45,coat=.3);s.cyl((x,y,h+.45),.6,.34,m,.03,n=40);s.cyl((x,y,h+.72),.78,.24,m,.06,n=40);s.box((x,y-.62,h+.26),(.9,.55,.05),s.mat('#10141c',rough=.15,coat=1),.02,rot=(.3,0,0));s.cyl((x,y-.72,h+.72),.17,.04,s.mat('#ffc23a',metal=.8,rough=.25,e=.2),0,(math.pi/2,0,0),24);s.box((x,y-.6,h+.42),(1.0,.05,.1),s.mat('#dfe9ff'))
        else:s.cyl((x-.75,y,h+1.05),.035,2.1,kv,n=12);s.box((x+.1,y,h+1.45),(1.6,.05,1.1),s.mat('#1c49b8',rough=.6,e=.15),.01);[hviezda(s,x+.1+.36*math.sin(k*math.pi/6),y-.05,h+1.45+.36*math.cos(k*math.pi/6),.085,s.mat('#ffd23e',e=1.0)) for k in range(12)]
    s.cam((0,-16.5,12.2),(0,.3,.9),36,shift=(0,.0));s.render('n1-nez',.45)
if W=='nmil': # otvorená brána, cesta na slobodu k palácu
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-9)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.7);s.area((-3,-11,9),(0,0,1.5),5,640,(1,.86,.66),True);mu=s.mat('#5b6272',rough=.9);mk=s.mat('#6d7587',rough=.85);ko=s.mat('#1a2030',metal=.7,rough=.35)
    p=palac(s);p.location=(0,7.2,.05);p.scale=(1.35,)*3;s.point((0,4.6,2.4),30,(1,.78,.42),.5);s.poly([(-.8,-13),(.8,-13),(.8,6.2),(-.8,6.2)],0,.05,s.mat('#b9a27c',rough=.9))
    for q in(-1,1):
        s.box((q*3.35,1.2,1.55),(3.5,.7,3.1),mu,.02);[s.box((q*(1.85+i*.72+(j%2)*.3),.84,.3+j*.5),(.62,.05,.4),mk,.03) for i in range(5) for j in range(6)];s.box((q*1.75,1.15,2.0),(.75,1.0,4.0),mk,.04);s.box((q*1.75,1.15,4.05),(.95,1.2,.22),mu,.03);s.line([(q*(2.1+i*.16),1.2+.1*math.sin(i*1.9),3.25+.12*math.cos(i*1.9)) for i in range(19)],.02,s.mat('#c9d3de',metal=.8))
        g=[s.cyl((i*.22+.1,0,1.55),.035,2.9,ko,n=10) for i in range(6)]+[s.box((.65,0,z_),(1.35,.08,.1),ko) for z_ in(.25,1.6,2.95)];G2=spoj(s,g);G2.location=(q*1.36,.65,.05);G2.rotation_euler=(0,0,(-1.95 if q<0 else -1.2+0))
    osoba(s,(0,-.9,.05),'#ff8a3c',2.1,.0,False);s.box((.62,-.95,.5),(.42,.24,.4),s.mat('#8a5a34',rough=.6),.06);osoba(s,(-1.75,-2.3,.03),'#c8102e',1.85,2.3,False);osoba(s,(-2.35,-1.9,.03),'#ffb52e',1.2,2.2,False);s.point((0,2.6,2.2),45,(1,.82,.5),.5);s.point((0,-2.6,2.4),18,(1,.9,.75),.4)
    les(s,f,lambda x,y:y>9.6 or abs(x)>5.4 and y>2,420,-16,16,2,21,(1,2.1),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-16.8,6.2),(0,.6,2.0),34.5,shift=(0,.0));bez_odleskov();s.render('n1-mil',.5)
if W=='nprs': # dvanásť mesiacov, štyri svietia, za nimi parlament
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-8.5)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,800,(1,.88,.7),True);namestie3(s,6.5,5.4);p=parlament(s);p.location=(0,6.4,1.2);p.scale=(1.8,1.4,1.9);s.box((0,6.2,.6),(9,3.6,1.2),s.mat('#1c2c50',rough=.5),.03);s.point((0,3.6,3.4),18,(1,.78,.45),.5);bi=s.mat('#fbfcff',rough=.6);tx=s.mat('#16223c')
    for i in range(12): # tri stupne, na nich dvanásť kalendárov
        a,b=i%4,i//4;x,y,h=(a-1.5)*1.98,1.9-b*1.6,(2-b)*1.15;on=i<4
        if a==0 and h:s.box((0,y,h/2),(8.2,1.5,h),s.mat('#24365c',rough=.4,coat=.4),.03)
        k=kalendar(s,x,y,h+.98,.9,'#ff8a1c' if on else '#2f5bd8',range(35) if on else (),5,'#ffb84a',0)
        if on:s.point((x,y-1.0,h+1.2),7,(1,.75,.35),.2)
    s.an('m',(0,-1.7,.1));osoba(s,(-3.6,-2.9,.05),'#ffb52e',1.35,math.pi-.5,False);osoba(s,(3.55,-2.9,.05),'#c8102e',1.35,math.pi+.5,False);les(s,f,lambda x,y:y>8.6 or abs(x)>5.9 and y>-3,420,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,7.4),(0,.6,1.9),33,shift=(0,.0));s.render('n1-prs',.45)
if W=='nnku': # lupa nad mincami a spismi
    s=S('fakticka',**RS);studio(s,.85,780);m=minca(s);schovaj(m);la=s.mat('#7a5230',rough=.4,coat=.5);s.box((0,.6,.55),(7.0,3.0,.2),la,.05);[s.box((q*3.1,.6,.25),(.3,2.4,.5),la,.03) for q in(-1,1)]
    for x,y,n in((-2.7,1.5,34),(-1.95,1.7,24),(-2.9,.7,18),(-2.1,.8,29),(-1.3,1.1,14),(-2.5,.0,9),(-1.5,.2,12)):stlp(s,m,x,y,.65,n)
    for i in range(16):s.copy(m,(rnd.uniform(-3.2,.4),rnd.uniform(-.75,-.2),.69),(0,0,rnd.uniform(0,6)))
    C=['#5f8dff','#ffc04d','#49d9b4','#ff8a6a','#a98bff','#5f8dff','#49d9b4'];[s.box((2.35+rnd.uniform(-.1,.1),1.1,.74+i*.2),(1.7,1.25,.17),s.mat(c,rough=.6),.02,rot=(0,0,rnd.uniform(-.12,.12))) for i,c in enumerate(C)]
    X,Y,Z=.55,-.1,3.35;s.tor((X,Y,Z),1.45,.13,s.mat('#ffc23a',metal=.85,rough=.2,e=.12),(math.pi/2,0,0));s.cyl((X,Y,Z),1.42,.05,s.mat('#bfe6ff',rough=.02,alpha=.16,coat=1),0,(math.pi/2,0,0),64);h=s.cyl((X+1.62,Y,Z-1.62),.17,1.7,s.mat('#5a2f1a',rough=.35,coat=.8),.04,(0,-math.pi/4,0),24)
    o=s.box((X-.05,Y+.25,Z),(1.75,.06,2.1),s.mat('#fbfcff',rough=.6,e=.12),.02);tm=s.mat('#8d9bb8');G_=('#5f8dff','#ffc04d','#49d9b4','#ff8a6a');[s.box((X-.55+i*.34,Y+.18,Z-.55+h_/2),(.22,.05,h_),s.mat(G_[i],e=.5),.01) for i,h_ in enumerate((.45,.8,1.15,.7))];[s.box((X-.05,Y+.19,Z+.85-j*.14),(1.2-.4*j,.02,.05),tm) for j in range(2)];s.point((X,Y-1.6,Z),22,(1,.95,.85),.4)
    osoba(s,(2.75,-1.25,0),'#23365e',2.2,.75,False);osoba(s,(-2.6,-1.75,0),'#c8102e',1.6,math.pi-.4,False);osoba(s,(-1.7,-1.95,0),'#ffb52e',1.55,math.pi-.2,False);s.cam((0,-16.8,5.8),(0,.2,2.15),36,shift=(0,.0));bez_odleskov();s.render('n1-nku',.45)
