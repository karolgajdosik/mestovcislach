"""Scény na 11. až 17. januára 2027: python3 januar-3.py <názov> (náhľad PCT=40).
Mesto: hus1 hus2 euf1 euf2 naz1 naz2 kan1 kan2 kin1 kin2 vys1 vys2 byt1 ovc1; Doplatky: januar-3-doplatky.py; Faktická: januar-3-fakticka.py. Vysoké scény (1080 × 1920) slúžia videu aj príspevku."""
import random
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-2')).items() if not k.startswith('__')})
rnd.seed(23);_F={};PISMO=f'{KOREN}/socialne/pisma/SpaceGrotesk_700Bold.ttf';LUD=['#c8102e','#ffb52e','#23b39a','#ff6a3c','#8b5cf6','#1f7ae0','#e0457b','#f3f6fa'];NIZ=lambda x,y:max(0,y-6)**1.3*.25+.04*math.sin(x)*math.cos(y)
def napis(s,t,p,v,m,rot=(math.pi/2,0,0),h=.012,zar='CENTER'):
    """Priestorový nápis; bez otočenia by ležal na zemi"""
    if 'f' not in _F or _F['s'] is not s:_F.update(f=bpy.data.fonts.load(PISMO),s=s)
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=_F['f'];c.size=v;c.extrude=h;c.align_x=zar;c.align_y='CENTER';o=bpy.data.objects.new('t',c);o.location=p;o.rotation_euler=rot;c.materials.append(m);bpy.context.collection.objects.link(o);bpy.context.view_layer.update();return o
def ciapka(s,p,k=1,c='#1b2440'):
    """Absolventská čiapka so strapcom"""
    m=s.mat(c,rough=.5);z=s.mat('#ffc23a',rough=.4,e=.3);o=[s.cyl((0,0,0),.115,.09,m,n=20),s.box((0,0,.055),(.36,.36,.025),m,0,rot=(0,0,math.pi/4)),s.box((.07,-.09,.072),(.2,.012,.01),z,0,rot=(0,0,-.9)),s.cyl((.135,-.17,.0),.018,.13,z,n=8)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
def zem(s,x,y,a,b,c='#2f6b45',h=.2,okr='#14233c'):s.box((x,y,h/2),(a,b,h),s.mat(c,rough=.85),.05);s.box((x,y,-.02),(a+.12,b+.12,.1),s.mat(okr,rough=.4,coat=.4),.03)
def budovy(s,N=(.7,1.05,.5,.85,1.3)):
    b=[s.mat(c,rough=.5) for c in('#dfe6f2','#c3d0e4','#f0dcbc')];w=s.mat('#ffca70',e=2.4);r=[]
    for i,h_ in enumerate(N):r.append(spoj(s,[s.box((0,0,h_/2),(.34,.3,h_),b[i%3],.01)]+[s.box((d,-.155,.12+k*.16),(.07,.01,.08),w) for k in range(int(h_/.16)-1) for d in(-.09,.09)]))
    schovaj(*r);return r
def hory(s,X,Y,L,k=1):
    for dx,dy,h_,r in L:s.cyl((X+dx*k,Y+dy*k,h_*k/2),r*k,h_*k,s.mat('#6d8596',rough=.85),n=6,r2=.01);s.cyl((X+dx*k,Y+dy*k,h_*k*.81),r*k*.4,h_*k*.4,s.mat('#f2f7ff',rough=.7),n=6,r2=.01)
def ovca(s):
    """Ovečka s kučeravou vlnou, hlavou otočenou k divákovi"""
    v=s.mat('#e6dfcf',rough=.95);t=s.mat('#2b2622',rough=.6);b=s.mat('#ffffff',e=.6);r=random.Random(3);o=[s.sph((0,0,.24),.13,v,(1.5,1,.98),20)]
    for i in range(34):
        z=1-2*(i+.5)/34;a=i*2.4;q=math.sqrt(1-z*z);o.append(s.sph((.19*q*math.cos(a),.12*q*math.sin(a),.24+.12*z),.045+r.random()*.012,v,n=10))
    o+=[s.sph((-.225,-.075,.3),.068,t,(1,1.15,1.15),14),s.sph((-.215,-.06,.375),.05,v,(1.2,1.1,.7),10)]+[s.sph((-.225+d,-.05,.325),.028,t,(1.9,.6,.8),8) for d in(-.085,.085)]+[s.sph((-.225+d,-.148,.32),.013,b,n=8) for d in(-.026,.026)]+[s.cyl((x,y,.07),.022,.15,t,n=8) for x in(-.11,.11) for y in(-.06,.06)]
    e=spoj(s,o);schovaj(e);return e
if W=='hus1': # rovnaký štvorec, jedna postava = 10 ľudí na km²
    s=S('mesto',**{**R,**NOC});D={o['n']:o['v'] for o in DM()['hustota']};vecer(s,10,.75);s.area((0,-11,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);B=budovy(s);P=domy(s)
    for i,n in enumerate(('Bratislava','Prešov','Svit')):
        X=(i-1)*3.0;zem(s,X,-.2,2.75,5.6,('#46586a','#4d5f58','#2f6b45')[i]);k=round(D[n]/10);print(n,D[n],k);q=11;dav(s,k,X,1.0,q,lambda j:rnd.choice(LUD),.62,.232,.235,.2)
        if i==0:
            s.cyl((X,2.1,.4),.95,.5,s.mat('#3a7d44',rough=.9),.12);b=s.mat('#fff6e2',rough=.6);s.box((X,2.1,.95),(1.0,.7,.65),b,.01);[(s.box((X+a,2.1+c,1.05),(.24,.24,.9),b),s.cyl((X+a,2.1+c,1.65),.2,.34,s.mat('#a8432f',rough=.6),n=4,r2=.01)) for a in(-.5,.5) for c in(-.3,.3)];[s.box((X+a,1.74,1.0),(.09,.02,.2),s.mat('#ffca70',e=2.4)) for a in(-.22,0,.22)];[s.copy(B[j%5],(X+a,1.55,.2)) for j,a in enumerate((-1.15,1.15))]
        elif i==1:
            c=kostol(s,False);c.location=(X+.1,2.2,.2);c.scale=(.8,)*3;[s.copy(B[j],(X+a,2.3,.2)) for j,a in((0,-.95),(3,1.15))]
        else:
            hory(s,X,2.9,((-.8,0,1.9,.75),(0,.25,2.6,.85),(.8,.1,2.0,.75)));[s.copy(B[j],(X+a,1.75,.2)) for j,a in((1,-.85),(3,-.3),(0,.3),(1,.85))]
        s.point((X,1.2,1.2),16,(1,.72,.35),.2);s.an(f'm{i}',(X,-3.05,.1))
    hviezdy(s,120,14,16,6,15);s.cam((0,-16.5,13.2),(0,-.1,.3),37,shift=(0,.045));s.render('j3-hus-1',.45)
if W=='hus2':
    s=S('mesto',**NOC);D=DM();vecer(s,10,.8);s.floor(-.06,(.006,.011,.026),.4);s.area((-5,-10,9),(0,0,0),4,800,(1,.88,.68),True);T=[strom(s,0,z) for z in('#2f7d45','#27693f','#3b8f4a')];schovaj(*T);P=domy(s)
    for n,X,k in(('sr',-2.3,round(D['hustotaSR']/10)),('vt',2.3,round(D['hustota'][-1]['v']/10))):
        zem(s,X,0,4.2,4.8);print(n,k)
        if n=='sr':
            for x,y,r in((-1.4,1.7,.2),(-.2,1.9,0),(1.1,1.6,-.2)):s.copy(P[int(x*3)%4],(X+x,y,.2),(0,0,r),(.95,)*3);s.point((X+x,y-.8,.7),7,(1,.6,.22),.1)
            for j in range(k):a,b=j%4,j//4;osoba(s,(X-1.2+a*.8+(b%2)*.2,.45-b*.85,.2),LUD[(j*3)%8],1.05,rnd.uniform(-.3,.3),False)
            for x,y in((-1.85,.9),(1.75,.8),(-1.8,-.6),(1.8,-1.0),(-1.75,-1.9)):s.copy(rnd.choice(T),(X+x,y,.18),None,(1.05,)*3)
        else:
            hory(s,X,1.35,((-1.2,.2,2.3,.95),(-.1,.55,3.1,1.1),(1.1,.3,2.5,.95),(-.6,-.35,1.5,.7),(.7,-.3,1.7,.7)));osoba(s,(X,-1.15,.2),'#c8102e',1.15,.1)
            for _ in range(46):x,y=rnd.uniform(-1.9,1.9),rnd.uniform(-2.2,.4);(abs(x)>.75 or y>-.4) and s.copy(rnd.choice(T),(X+x,y,.18),None,(rnd.uniform(.8,1.25),)*3)
            s.point((X,-1.9,1.2),12,(1,.8,.5),.2)
        s.an(n,(X,-2.5,.1))
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.4,9.6),(0,.1,.5),46,shift=(0,.0));s.render('j3-hus-2',.45)
def vlajka(s,x,y,z,k=1):
    """Vlajka EÚ s dvanástimi hviezdami"""
    s.box((x+.5*k,y,z),(1.0*k,.03,.66*k),s.mat('#1f49b8',rough=.6,e=.35));h=s.mat('#ffd23e',e=2)
    for i in range(12):a=i*math.pi/6;s.sph((x+.5*k+.2*k*math.cos(a),y-.025,z+.2*k*math.sin(a)),.024*k,h,n=6)
if W=='euf1':
    s=S('mesto',**NOC);D=DM()['samosprava']['eurofondy']['pasma'];vecer(s,10,.7);s.area((0,-10,10),(0,0,0),5,800,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.5)
    z=dom(s,'#f4e6cb','#2f5fe0',False,3.2);t=dom(s,'#66707f','#3b4350',False,0,okna=False);T=strom(s,0,'#2f7d45');schovaj(z,t,T)
    for n,X,i in(('mala',-2.42,0),('velka',2.42,4)):
        zem(s,X,0,4.5,6.4);k=round(D[i]['p']);print(n,k);L=list(range(100));random.Random(7).shuffle(L);sv=set(L[:k])
        for j in range(100):a,b=j%10,j//10;s.copy(z if j in sv else t,(X+(a-4.5)*.42,2.35-b*.54,.2),None,(.29,)*3)
        s.an(n,(X,-3.3,.1));s.cyl((X-.5,3.05,1.1),.035,2.2,s.mat('#d5dbe3',metal=.7),n=12);vlajka(s,X-.47,3.05,1.85,1)
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.6,11.2),(0,-.05,.35),45.5,shift=(0,.0));s.render('j3-euf-1',.5)
if W=='euf2':
    s=S('mesto',**NOC);f=NIZ;krajina(s,f,-16,16,-9,19,'#2b6446');vecer(s,10,.75);s.area((-6,-10,8),(0,0,1.5),4,760,(1,.85,.62),True);P=domy(s);B=budovy(s,(.9,1.4,.7));D=[r['p'] for r in DM()['samosprava']['eurofondy']['pasma']];kv=s.mat('#e8eef5',metal=.6,rough=.3)
    for i,p in enumerate(D): # vlajka je vytiahnutá do výšky podielu
        X=(i-2)*1.72;H=4.0;s.cyl((X-.35,0,H/2),.045,H,kv,n=14);s.sph((X-.35,0,H+.05),.09,s.mat('#ffc23a',metal=.8,rough=.2,e=.3),n=14);z=.35+(H-.45)*p/100;vlajka(s,X-.32,-.02,z-.32,.98);s.an(f'k{i}',(X+.17,-.05,z+.05));s.an(f'd{i}',(X,-1.35,0));print(p)
        n=i+1
        for j in range(n):x,y=X+((j%3)-(min(n,3)-1)/2)*.52,1.3+(j//3)*.75;s.copy(P[(i+j)%4] if i<3 or j%2 else B[(i+j)%3],(x,y,f(x,y)+.03),(0,0,rnd.uniform(-.15,.15)),(.52,)*3 if i<3 or j%2 else (.9,)*3)
        s.cyl((X-.35,0,.05),.3,.1,s.mat('#7b89a3',rough=.6),.02,n=30);s.point((X,.6,.6),6,(1,.65,.28),.12)
    for x,c in((-2.9,'#c8102e'),(1.15,'#ffb52e'),(2.95,'#23b39a')):osoba(s,(x,-1.0,.03),c,.95,math.pi+rnd.uniform(-.3,.3),False)
    les(s,f,lambda x,y:y>4.5 or abs(x)>5.4 and y>-1,420,-15,15,-1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,19,7,16);s.cam((0,-14.4,4.6),(0,.2,1.75),47,shift=(0,.0));s.render('j3-euf-2',.45)
def tabulka(s,t,x,y,z,v=.42,rz=0,sir=None):
    """Značka začiatku obce: biela tabuľa s čiernym rámom na dvoch stĺpikoch"""
    c=s.mat('#14181f',rough=.5);w=napis(s,t,(0,-.06,0),v,c).dimensions.x;a=sir or w+.5;o=bpy.context.collection.objects[-1];bi=s.mat('#fbfcff',rough=.35,e=.28);L=[s.box((0,0,0),(a,.06,v*1.75),c,.03),s.box((0,-.022,0),(a-.09,.05,v*1.75-.09),bi,.03)]+[s.cyl((q*(a/2-.22),.06,-z/2-v*.4),.035,z+v*.8,s.mat('#a9b4c2',metal=.8,rough=.3),n=12) for q in((-1,1) if a>1.2 else (0,))]
    for q in[o]+L:q.location=Vector((q.location.x*math.cos(rz)-q.location.y*math.sin(rz)+x,q.location.x*math.sin(rz)+q.location.y*math.cos(rz)+y,q.location.z+z));q.rotation_euler.z+=rz
    return a
if W=='naz1':
    s=S('mesto',**NOC);f=NIZ;krajina(s,f,-16,16,-9,19,'#2b6446');vecer(s,10,.75);s.area((-5,-10,7),(0,0,1.5),4,700,(1,.88,.66),True);P=domy(s);D=DM();k=kostol(s,False);k.location=(-4.7,6.3,f(-4.7,6.3));k.scale=(1.2,)*3;s.point((-5.1,4.8,1),30,(1,.62,.25),.2)
    s.line([(x,y,f(x,y)-.22) for x,y in[(q[0]+(r[0]-q[0])*i/12,q[1]+(r[1]-q[1])*i/12) for q,r in zip(((.0,-9),(0,-3),(-.4,0),(.4,3)),((0,-3),(-.4,0),(.4,3),(.1,8))) for i in range(13)]],.75,s.mat('#454f5e',rough=.75),typ='NURBS')
    a=tabulka(s,D['dlhe'][0],0,.9,2.55,.56);print(D['dlhe'][0],a);b=tabulka(s,'Iňa',-2.6,-1.5,1.15,.5,.12);s.an('dlhy',(0,.8,3.1));s.an('kratky',(-2.6,-1.5,1.6))
    osoba(s,(2.3,-1.7,.04),'#1f7ae0',1.7,math.pi+.5,False);osoba(s,(3.05,-1.35,.04),'#c8102e',1.2,math.pi+.6,False);s.box((1.3,-1.2,.0),(.01,.01,.01),s.mat('#ffffff'))
    for x,y,r in((3.2,4.2,-.2),(4.8,3.4,-.3),(-3.0,3.8,.25),(1.6,6.2,0),(-1.2,6.6,.1)):s.copy(rnd.choice(P),(x,y,f(x,y)),(0,0,r),(1.25,)*3);s.point((x,y-1.2,f(x,y)+.5),13,(1,.6,.22),.12)
    s.point((0,-1.0,3.2),30,(1,.95,.85),.3);les(s,f,lambda x,y:y>8 or abs(x)>5.6 and y>-1,400,-15,15,-1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,7,16);s.cam((0,-14,4.3),(0,.2,2.0),41,shift=(0,.0));s.render('j3-naz-1',.4)
if W=='naz2':
    s=S('mesto',**NOC);f=NIZ;krajina(s,f,-16,16,-9,19,'#2b6446');vecer(s,10,.75);s.area((-5,-10,8),(0,0,2),4,760,(1,.9,.7),True);D=DM()['kratke'];print(len(D));dr=s.mat('#6b4a30',rough=.8)
    C=['#1f8f6d','#c8102e','#2a6fd0','#c77a1c','#7a4fc0'] # lesný rozcestník s tromi stĺpmi
    n=[8,8,7];i=0
    for q,X in enumerate((-2.55,0,2.55)):
        s.cyl((X,0,2.35),.09,4.9,dr,n=20);s.cyl((X,0,4.85),.15,.2,dr,n=20,r2=.02)
        for j in range(n[q]):
            sm=1 if j%2 else -1;z=4.45-j*.52;m=s.mat(C[i%5],rough=.5,e=.12);o=s.poly([(-.72*sm,-.215),(.66*sm,-.215),(.95*sm,0),(.66*sm,.215),(-.72*sm,.215)][::sm],-.04,.04,m,.01);o.rotation_euler=(math.pi/2,0,0);o.location=(X+.1*sm,-.12,z);napis(s,D[i],(X+.06*sm,-.185,z),.36,s.mat('#fffdf4',e=.55));i+=1
    osoba(s,(-1.35,-1.5,.04),'#c8102e',1.5,math.pi-.2,False);osoba(s,(1.25,-1.6,.04),'#ffb52e',1.4,math.pi+.3,False);P=domy(s)
    for x,y,r in((-4.9,3.4,.3),(4.9,3.3,-.3),(-2.2,6,.1),(2.4,6,0)):s.copy(rnd.choice(P),(x,y,f(x,y)),(0,0,r),(1.2,)*3);s.point((x,y-1.2,f(x,y)+.5),13,(1,.6,.22),.12)
    les(s,f,lambda x,y:y>7 or abs(x)>5.6 and y>-1,400,-15,15,-1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,7,16);s.cam((0,-14,4.4),(0,.2,2.3),42,shift=(0,.0));s.render('j3-naz-2',.4)
if W=='kan1': # rez ulicou: domy hore, potrubie pod zemou
    s=S('mesto',**NOC);vecer(s,10,.6);s.area((0,-10,7),(0,0,1),5,820,(1,.92,.8),True);s.box((0,2.0,2.05),(11.5,4.4,.5),s.mat('#2f6b45',rough=.85),.03);s.box((0,.55,2.32),(11.6,1.0,.08),s.mat('#454f5e',rough=.7));[s.box((-5+i*1.1,.55,2.365),(.5,.05,.01),s.mat('#ffffff',e=.5)) for i in range(10)]
    for z,h_,c in((1.35,.9,'#7a5232'),(.45,.9,'#5f3f27'),(-.6,1.2,'#46301f')):s.box((0,2.0,z),(11.5,4.4,h_),s.mat(c,rough=.95))
    for _ in range(90):x,z=rnd.uniform(-5.5,5.5),rnd.uniform(-1,1.7);s.sph((x,-.2,z),rnd.uniform(.04,.13),s.mat(rnd.choice(('#8f7a62','#a08a70','#3a281a')),rough=.9),(1.3,.4,.9),10)
    b=s.mat('#ff8a3c',rough=.3,coat=.5,e=.12);vo=s.mat('#4fc3ff',e=1.0,rough=.1);tm=s.mat('#1a120c',rough=.9);P=domy(s);s.cyl((0,-.25,.35),.42,11.4,b,0,(0,math.pi/2,0),48);[s.cyl((x,-.25,.35),.48,.18,s.mat('#d96a20',rough=.4),0,(0,math.pi/2,0),48) for x in(-4.6,-2.3,0,2.3,4.6)]
    s.box((0,-.72,.37),(11.2,.12,.36),s.mat('#1b2a3a',rough=.3));s.box((0,-.77,.3),(11.2,.08,.2),vo)
    for i,x in enumerate((-3.45,-1.15,1.15,3.45)):s.copy(P[i],(x,1.85,2.3),(0,0,0),(1.45,)*3);s.cyl((x+.3,-.25,1.45),.14,1.8,b,n=28);s.point((x,.7,2.9),16,(1,.65,.28),.15);s.cyl((x+.3,.1,2.24),.14,.8,b,0,(math.pi/2,0,0),24)
    T=strom(s,0,'#3b8f4a');schovaj(T);[s.copy(T,(x,2.6,2.28),None,(1.5,)*3) for x in(-4.8,-2.3,0,2.3,4.8)];osoba(s,(-2.3,.35,2.35),'#c8102e',1.0,.3,False);osoba(s,(2.35,.4,2.35),'#1f7ae0',1.0,-.3,False);s.cyl((0,.55,2.375),.24,.02,s.mat('#8a96a6',metal=.8,rough=.4),n=36)
    s.point((0,-2.2,.6),24,(.4,.8,1),.4);hviezdy(s,110,14,14,4,12);s.cam((0,-14.5,3.4),(0,0,1.55),45,shift=(0,.0));s.render('j3-kan-1',.45)
if W=='kan2':
    s=S('mesto',**NOC);D=DM()['samosprava']['kanal']['pasma'];vecer(s,10,.75);s.floor(-.06,(.006,.011,.026),.4);s.area((0,-10,9),(0,0,1),5,820,(1,.92,.8),True);P=domy(s);B=budovy(s,(.8,1.2,.6));g=s.mat('#cfe6ff',rough=.05,alpha=.18,coat=1);vo=s.mat('#36b4ff',e=.9,rough=.1);ok=s.mat('#ff8a3c',rough=.35,coat=.5)
    for i,r in enumerate(D): # sklené potrubie naplnené podľa podielu
        X=(i-2)*1.72;H=2.9;s.cyl((X,0,H/2+.15),.52,H,g,0,n=48);[s.tor((X,0,z),.53,.05,ok) for z in(.15,H+.15)];h_=H*r['v']/100;print(r['n'],r['v'],h_)
        if h_>.02:s.cyl((X,0,.15+h_/2),.47,h_,vo,0,n=48)
        s.cyl((X,0,.05),.72,.12,s.mat('#14233c',rough=.4,coat=.4),.02,n=48);s.cyl((X,0,H+.22),.78,.1,s.mat('#2f6b45',rough=.85),.03,n=48);n=i+1
        for j in range(min(n,4)):x,y=X+((j%2)-.5*(min(n,2)-1))*.62,-.12+(j//2)*.5;s.copy(P[(i+j)%4] if i<3 or j%2 else B[j%3],(x,y,H+.27),None,(.5 if i<3 or j%2 else .8,)*3)
        s.point((X,-.9,H+.7),5,(1,.65,.28),.12);s.an(f'k{i}',(X,-.5,1.55));s.an(f'd{i}',(X,-.7,0));s.an(f'h{i}',(X,0,H+.9))
    hviezdy(s,110,14,16,6,14);s.cam((0,-14.5,5.0),(0,0,1.75),46,shift=(0,.0));s.render('j3-kan-2',.45)
if W=='kin1':
    s=S('mesto',bg=(.006,.004,.012));s.floor(0,(.02,.006,.012),.5);s.area((0,-9,7),(0,0,.8),4,330,(1,.85,.7),True);s.box((0,5.6,3.2),(12,.3,8),s.mat('#3a0d18',rough=.9));cv=s.mat('#8c1428',rough=.85)
    for i in range(26):
        if abs(i-12.5)>8.3:s.cyl(((i-12.5)*.42,5.3,3.4),.24,6.8,cv,n=16)
    s.box((0,5.2,3.55),(6.3,.1,3.2),s.mat('#0c0c12'),.02);s.box((0,5.12,3.55),(6.0,.05,2.95),s.mat('#ffdca0',e=.55));f_=s.mat('#ff9a3c',e=1.1);k_=s.mat('#233a6b',rough=.7,e=.2)
    s.cyl((1.3,5.08,3.75),.62,.02,s.mat('#fff6d8',e=2.4),rot=(math.pi/2,0,0),n=48);[s.poly([(x-a,2.1),(x+a,2.1),(x,2.1+h_)],0,.02,k_).__setattr__('rotation_euler',(math.pi/2,0,0)) for x,a,h_ in((-2.0,1.0,1.7),(-.8,1.2,1.25),(.7,1.3,1.5),(2.1,.9,1.2))]
    for o in bpy.data.objects:
        if o.type=='CURVE' and abs(o.rotation_euler.x-math.pi/2)<.01:o.location=(0,5.06,0)
    st=s.mat('#c01c34',rough=.7);se=spoj(s,[s.box((0,0,.3),(.62,.5,.16),st,.05),s.box((0,-.25,.68),(.62,.14,.75),st,.06),s.box((-.36,0,.45),(.08,.5,.1),s.mat('#1a1216'),.02),s.box((.36,0,.45),(.08,.5,.1),s.mat('#1a1216'),.02)]);schovaj(se)
    for r in range(5):
        y=2.6-r*1.15;z=r*.34;s.box((0,y,z/2-.02),(9,1.15,max(.04,z)),s.mat('#1a0a12',rough=.8))
        for c in range(9):
            x=(c-4)*.82;s.copy(se,(x,y,z))
            if (c*7+r*5)%4 and not(r==4 and c in(3,4,5)):osoba(s,(x,y+.05,z+.05),LUD[(c*3+r)%8],1.38,math.pi,False)
    pk=s.mat('#fff2c8',rough=.9);x,y=0,-3.3;s.cyl((x,y,2.0),.34,.75,s.mat('#f4f4f4',rough=.6),n=28,r2=.48);[s.box((x+.41*math.cos(a),y+.41*math.sin(a),2.0),(.09,.04,.74),s.mat('#d0202e',rough=.6),0,rot=(0,0,a+math.pi/2)) for a in[i*math.pi/5 for i in range(10)]];[s.sph((x+rnd.uniform(-.35,.35),y+rnd.uniform(-.35,.35),2.42+rnd.uniform(0,.22)),.12,pk,n=10) for _ in range(38)]
    s.point((0,3.2,3.6),70,(1,.85,.6),.6);s.point((0,-4.6,3.4),16,(1,.9,.75),.3);s.cam((0,-10.8,7.4),(0,1.6,2.0),40,shift=(0,.0));s.render('j3-kin-1',.55)
if W=='kin2':
    s=S('mesto');relief(s,he=.5,st=TMA);D=DM()['kina'];z=s.mat('#ffd27a',e=2.2);f_=s.mat('#e23048',e=.8)
    for o in D['top']:
        if not o['p']:continue
        x,y=xy(*o['p']);h=vyska(*o['p']);r=.045+.018*min(o['v'],8);s.cyl((x,y,h+.05),r,.07,f_ if not o['mesto'] else z,0,n=20);s.sph((x,y,h+.1),r*.55,s.mat('#fff4d0',e=4),n=10);s.an(o['n'],(x,y,h+.12))
        if o['v']>=4:s.cyl((x,y,h+.55),r*.35,1.0,s.mat('#ffe2a0',e=.8,alpha=.35),n=20,r2=r*2.4)
    print(len(D['top']));mapa_svetla(s);s.cam((0,-12.4,13.2),(0,.1,0),45.5,shift=(0,.03));s.render('j3-kin-2',.6)
if W=='vys1': # stoh kníh podľa podielu vysokoškolákov, hore čiapka
    s=S('mesto',**{**R,**STUDIO});studio(s,.8,720);D=DM()['vysoke'];C=['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#e0457b','#38a0ff'];PO=[(0,2.9),(-1.55,1.55),(1.55,1.55),(-2.6,-.15),(0,.1),(2.6,-.15),(-1.4,-1.75),(1.4,-1.75)]
    st=s.mat('#f4ecd8',rough=.8)
    for i,(d,(X,Y)) in enumerate(zip(D,PO)):
        n=round(d['v']/2);z=.12;s.cyl((X,Y,.06),.92,.12,s.mat('#14233f',rough=.35,coat=.5),.03,n=60);s.tor((X,Y,.12),.9,.02,s.mat('#ffc04d' if i==0 else '#5f8dff',e=1.4))
        for j in range(n):
            a,b,h_=rnd.uniform(.95,1.12),rnd.uniform(.68,.8),.135;q=rnd.uniform(-.16,.16);m=s.mat(C[(i*3+j*5)%8],rough=.45,coat=.3);s.box((X,Y,z+h_/2),(a-.05,b-.05,h_-.04),st,0,rot=(0,0,q));s.box((X,Y,z+.012),(a,b,.024),m,.005,rot=(0,0,q));s.box((X,Y,z+h_-.012),(a,b,.024),m,.005,rot=(0,0,q));s.box((X-(-math.sin(q))*-(b/2-.01)*1,Y-(b/2-.01)*math.cos(q),z+h_/2),(a,.025,h_),m,.005,rot=(0,0,q));z+=h_+.003
        ciapka(s,(X,Y,z+.05),2.2,'#0f1a38');print(d['n'],d['v'],n);s.an(f'h{i}',(X,Y,z+.35));s.an(f'd{i}',(X,Y-.95,.05))
    osoba(s,(-.55,-3.35,0),'#1f7ae0',1.5,math.pi-.2,False);osoba(s,(.5,-3.3,0),'#c8102e',1.45,math.pi+.25,False);s.cam((0,-17.5,9.6),(0,-.1,1.35),35,shift=(0,.035));s.render('j3-vys-1',.4)
if W=='vys2':
    s=S('mesto',**NOC);D={d['n']:d['v'] for d in DM()['vysoke']};vecer(s,10,.75);s.area((0,-10,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.5);k0=ciapka(s,(0,0,-60),1);B=budovy(s)
    for n,X in(('Bratislava',-2.45),('Trnava',2.45)):
        zem(s,X,0,4.5,7.0,'#46586a');k=math.floor(D[n]+.5);print(n,D[n],k);L=list(range(100));random.Random(5).shuffle(L);v=set(L[:k])
        for j in range(100):
            a,b=j%10,j//10;x,y=X+(a-4.5)*.42+rnd.uniform(-.03,.03),1.65-b*.5+rnd.uniform(-.03,.03);t=j in v
            if t:s.cyl((x,y,.215),.19,.03,s.mat('#ffc04d',e=2),n=24)
            osoba(s,(x,y,.2),'#ffb52e' if t else ['#3b6fb0','#5a6f9c','#4a5f80','#3f8fa8'][(a*3+b)%4],.84 if t else .74,rnd.uniform(-.3,.3),False)
            if t:s.copy(k0,(x,y,.2+.84*.955),(0,0,rnd.uniform(-.4,.4)),(.95,)*3)
        if n=='Bratislava':
            [s.copy(B[i%5],(X-1.8+i*.62,2.75,.2),None,(1.25,)*3) for i in range(7)]
        else:
            w=s.mat('#ffca70',e=2.4);b=s.mat('#dfe6f2',rough=.6);[s.copy(B[i%5],(X+q,2.75,.2),None,(1.05,)*3) for i,q in enumerate((-1.8,-1.25,1.25,1.8))]
            for x in(-.45,.45):s.box((X+x,2.7,1.0),(.42,.42,1.7),b,.02);s.cyl((X+x,2.7,2.25),.34,.8,s.mat('#7a4a3c',rough=.6),n=4,r2=.02);[s.box((X+x,2.48,z),(.14,.04,.3),w) for z in(.7,1.3)]
            s.box((X,2.8,.75),(.8,.5,1.1),b,.02)
        s.point((X,2.0,1.1),16,(1,.68,.3),.2);s.an(n,(X,-3.6,.1))
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.6,11.8),(0,-.05,.25),45.5,shift=(0,.0));s.render('j3-vys-2',.45)
if W=='byt1': # 24 obytných domov, výška = počet dokončených bytov v roku
    s=S('mesto',**{**R,**NOC});D=DM()['dokonceneByty'];vecer(s,10,.75);s.area((-4,-11,9),(0,0,1.5),5,900,(1,.9,.75),True);s.floor(-.06,(.006,.011,.026),.4);b=[s.mat(c,rough=.5) for c in('#dfe6f2','#c3d0e4','#f0dcbc','#cfdcd4')];w=s.mat('#ffca70',e=2.6);tm=s.mat('#5b6b85',rough=.4);zl=s.mat('#ffb52e',rough=.4,e=.5);mx=max(d['spolu'] for d in D)
    zem(s,0,0,8.4,7.4,'#46586a')
    for i,d in enumerate(D):
        c,r=i%6,i//6;X,Y=(c-2.5)*1.36,2.55-r*1.62;H=d['spolu']/mx*2.7;q=d['spolu']==mx;s.box((X,Y,.2+H/2),(.95,.72,H),b[(i*3+r)%4] if not q else s.mat('#ffd27a',rough=.4,e=.25),.02);s.box((X,Y,.2+H+.03),(1.02,.78,.07),tm if not q else zl,.01);k=0;z=.42
        while z<H+.08:
            for x in(-.3,0,.3):s.box((X+x,Y-.365,z),(.16,.02,.15),w if rnd.random()<.72 else tm)
            z+=.27
        napis(s,str(d['r']),(X,Y-.62,.212),.25,s.mat('#ffc04d' if q else '#dfe9ff',e=1.3),(0,0,0),.003);s.an(f"r{d['r']}",(X,Y,.2+H+.1))
    # žeriav
    X,Y=4.0,3.2;z_=s.mat('#ffb52e',rough=.4);s.box((X,Y,2.6),(.16,.16,5.0),z_);s.box((X-1.2,Y,5.05),(4.2,.14,.14),z_);s.line([(X-3.0,Y,5.1),(X,Y,5.75),(X+.9,Y,5.1)],.02,z_);s.box((X,Y,5.4),(.12,.12,.7),z_);s.box((X+.7,Y,4.85),(.5,.3,.35),s.mat('#5b6b85'));s.line([(X-2.4,Y,5.0),(X-2.4,Y,4.2)],.015,s.mat('#e8eef5'));s.box((X-2.4,Y,4.05),(.7,.3,.25),s.mat('#c9724a',rough=.7),.02)
    for x,c in((-2.7,'#ffb52e'),(-2.0,'#c8102e'),(2.4,'#1f7ae0')):osoba(s,(x,-3.95,.0),c,.95,math.pi+rnd.uniform(-.3,.3),False);s.sph((x,-3.95,.79),.125,s.mat('#ffd23e',rough=.3,coat=.6),(1,1,.7),16)
    hviezdy(s,120,14,16,6,16);s.cam((0,-17,12.2),(0,-.1,.9),34.5,shift=(0,.045));s.render('j3-byt-1',.45)
if W=='ovc1': # ovečka v každej obci s názvom na -ovce
    s=S('mesto',**R);relief(s,he=.6,st=[(90,'#2f6b4a'),(400,'#3a7d52'),(800,'#2f7a4d'),(1200,'#5f8a70'),(1700,'#b9c9c6'),(2300,'#ffffff')]);D=DM()['ovce'];o=ovca(s);print(len(D['body']))
    for i,(la,lo) in enumerate(D['body']):x,y=xy(la,lo);s.copy(o,(x,y,vyska(la,lo)-.01),(0,0,rnd.uniform(-.6,.6)),(.62,)*3)
    s.cyl((-3.25,2.5,-.13),1.5,.1,s.mat('#2f6b45',rough=.9),.04,n=60);[s.copy(o,p,(0,0,q),(k,)*3) for p,q,k in(((-3.75,2.3,-.08),.35,3.2),((-2.65,2.75,-.08),-.2,2.5))]
    s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.area((0,-10,9),(0,0,0),5,500,(1,.95,.85),True);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j3-ovc-1',.35)
