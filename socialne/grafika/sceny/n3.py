"""Náhrady príspevkov s opakovanou témou (január a február 2027): python3 n3.py <názov> (náhľad PCT=35).
Mesto: typ1 typ2 ihr1 ihr2; Faktická: chy1 chy2; Doplatky: lek1 lek2 ink1 ink2. Všetky 1080 × 1350."""
import os,sys
from importlib import import_module
os.environ.setdefault('VZORKY','40')
globals().update({k:v for k,v in vars(import_module('f3')).items() if not k.startswith('__')})
_n=import_module('n1');_d1=import_module('februar-1-doplatky');_2=import_module('januar-2');_3=import_module('januar-3');_j4=import_module('januar-4-doplatky')
LA=import_module('januar-5-fakticka').LA;domy,kostol=_2.domy,_2.kostol;zem,hory,budovy=_3.zem,_3.hory,_3.budovy;dav=_2.dav if hasattr(_2,'dav') else _4.dav;stupen,studio,P5,KAM,senior,doktor,kalendar=_d1.stupen,_d1.studio,_d1.P5,_d1.KAM,_d1.senior,_d1.doktor,_j4.kalendar
rnd.seed(83)
def hojd(s,c='#ff8a3c',deti=('#c8102e','#1f7ae0')):
    """Hojdačka s dvoma deťmi v rovine x, stred v nule"""
    m=s.mat(c,rough=.3,coat=.8);k=s.mat('#c9d3de',metal=.8,rough=.25);t=s.mat('#26364a',rough=.5);o=[s.cyl((0,0,2.2),.07,2.9,m,0,(0,math.pi/2,0),20)]
    for x in(-1.4,1.4):
        for q in(-1,1):o.append(_mesh(s.line([(x,0,2.2),(x+(.12 if x>0 else -.12),q*.75,0)],.07,m)))
    for x,a in((-.6,-.45),(.6,.35)):
        y,z=1.6*math.sin(a),2.2-1.6*math.cos(a);o+=[_mesh(s.line([(x+q*.2,0,2.2),(x+q*.2,y,z)],.015,k)) for q in(-1,1)]+[s.box((x,y,z),(.5,.26,.06),t,.02)]
    e=spoj(s,o);return e,[(-.6,1.6*math.sin(-.45),2.2-1.6*math.cos(-.45)),(.6,1.6*math.sin(.35),2.2-1.6*math.cos(.35))]
def smyk(s,h=2.0,c='#ffc23a',b='#1f8fd0',w=.62):
    """Šmykľavka: rebrík vzadu, žľab k divákovi; výška plošiny h"""
    m=s.mat(c,rough=.18,coat=1,e=.06);r=s.mat(b,rough=.35,coat=.6);L=1.15*h;o=[s.box((0,0,h),(w+.1,.6,.09),r,.03)]+[s.cyl((q*w*.5,y,h/2),.05,h,r,n=14) for q in(-1,1) for y in(-.26,.28)]+[s.cyl((q*w*.5,.28,h+.3),.04,.6,r,n=12) for q in(-1,1)]+[s.box((0,.3,.25+i*.32),(w,.06,.05),r,.01) for i in range(int((h-.2)/.32)+1)]
    P=[(0,-.3,h+.04),(0,-.3-L*.3,h*.78),(0,-.3-L*.75,h*.24),(0,-.3-L,.14),(0,-.3-L-.35,.12)]
    for a,b_ in zip(P,P[1:]):
        d=Vector(b_)-Vector(a);g=math.atan2(d.z,-d.y)
        for x,ww,hh in((0,w,.05),(-w/2,.06,.2),(w/2,.06,.2)):q=s.box((x,(a[1]+b_[1])/2,(a[2]+b_[2])/2+(.07 if hh>.1 else 0)),(ww,d.length+.05,hh),m,.01,rot=(-g,0,0));o.append(q)
    return spoj(s,o)
def lekaren(s,k=1,st='#1f8f6d'):
    """Malá lekáreň: dom so svietiacim zeleným krížom, výkladom a dverami"""
    b=s.mat('#f6f1e4',rough=.6);z=s.mat('#2dffa6',e=2.6);o=[s.box((0,0,.62),(1.9,1.2,1.24),b,.03),s.box((0,-.66,1.12),(1.9,.34,.08),s.mat(st,rough=.4,coat=.5),.02),s.box((-.42,-.61,.55),(.86,.04,.62),s.mat('#ffe0a0',e=1.7)),s.box((.55,-.61,.45),(.46,.05,.88),s.mat(st,rough=.4,coat=.5),.02),s.box((.55,-.64,.6),(.3,.03,.4),s.mat('#ffe0a0',e=1.5))]
    r=s.poly([(-1.12,0),(1.12,0),(0,.82)],-.72,.72,s.mat('#a8432f',rough=.6));r.rotation_euler=RX;r.location=(0,0,1.24);o.append(_mesh(r));o+=[s.box((0,-.78,1.62),(a,.1,c),z,.01) for a,c in((.56,.18),(.18,.56))]+[s.box((-.42,-.65,.36+i*.0),(.8,.02,.04),b)]
    o+=[s.box((-.7+i*.19,-.64,.46),(.11,.04,.16),s.mat(c,rough=.4,e=.3)) for i,c in enumerate(('#ff5f7a','#38a0ff','#2dc48a','#ffb52e'))]
    e=spoj(s,o);e.scale=(k,)*3;return e
def balikP(s,c,c2='#ffffff',w=1.0,h=1.1):
    """Mäkké balenie pomôcok s uškom a kvapkou na obale"""
    m=s.mat(c,rough=.3,coat=.7,e=.08);b=s.mat(c2,rough=.4,e=.25);kv=s.mat('#8fe0ff',rough=.1,coat=1,e=.7);o=[s.box((0,0,h/2),(w,.62,h),m,.14),s.box((0,-.32,h*.48),(w*.72,.04,h*.5),b,.05),s.sph((0,-.37,h*.42),.13,kv,(1,.4,1),20),s.cyl((0,-.37,h*.56),.115,.2,kv,0,n=20,r2=.004),_mesh(s.line([(-.22,0,h-.02),(-.18,0,h+.2),(.18,0,h+.2),(.22,0,h-.02)],.04,m,typ='NURBS'))];return spoj(s,o)
def MN(s):vecer(s,10,.7);s.area((0,-11,10),(0,0,0),5,1200,(1,.91,.78),True);s.floor(-.06,(.006,.011,.026),.4)
def rend(s,n,g=.42):bez_odleskov();s.render('n3-'+n,g)
if W=='typ1': # dedina, v ktorej stojí presne 670 ľudí
    s=S('mesto',**NOC);MN(s);P=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);zem(s,0,.4,8.6,9.2);k=kostol(s,False);k.location=(0,3.7,.2);k.scale=(1.25,)*3;s.point((0,2.3,1.4),40,(1,.7,.35),.2)
    for i,(x,y) in enumerate(((-3.3,3.7),(-1.85,4.0),(1.95,4.0),(3.4,3.7))):s.copy(P[i],(x,y,.2),(0,0,-x*.08),(1.1,)*3);s.point((x,y-.9,.8),10,(1,.65,.28),.12)
    [s.copy(rnd.choice(T),(x,4.75,.18),None,(rnd.uniform(1,1.4),)*3) for x in np.arange(-4,4.1,.55) if abs(x)>1];dav(s,670,0,2.2,34,lambda j:rnd.choice(LUD),.66,.235,.285,.2);hviezdy(s,110,14,16,6,14);s.cam((0,-14.2,11.6),(0,-.15,.5),42,shift=(0,.115));rend(s,'typ1')
if W=='typ2': # 67 a 187 postáv, jedna = 10 ľudí
    s=S('mesto',**NOC);MN(s);P=domy(s);B=budovy(s)
    for X,n,c in((-2.25,67,'#2f6b45'),(2.25,187,'#46586a')):
        zem(s,X,0,4.1,7.0,c);dav(s,n,X,1.7,11,lambda j:rnd.choice(LUD),.95,.34,.29,.2);s.an('a' if X<0 else 'b',(X,-3.6,.1))
        if X<0:[s.copy(P[i],(X+a,2.65,.2),(0,0,-a*.1),(1.05,)*3) for i,a in enumerate((-1.2,0,1.2))]
        else:[s.copy(B[i%5],(X+a,2.6,.2),None,(1.25,)*3) for i,a in enumerate((-1.5,-.9,-.3,.3,.9,1.5))]
        s.point((X,1.6,1.4),18,(1,.7,.35),.2)
    hviezdy(s,110,14,16,6,14);s.cam((0,-14.5,11.6),(0,-.25,.3),44);rend(s,'typ2')
if W=='ihr1': # ihrisko: hojdačka, šmykľavka, pieskovisko, preliezka
    s=S('mesto',**NOC);MN(s);P=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);zem(s,0,.6,10.5,10.5,'#3a8050');s.box((0,-.6,.21),(8.2,6.2,.04),s.mat('#c98f5a',rough=.9),.02)
    e,D=hojd(s);e.location=(-2.05,1.0,.23);e.scale=(1.15,)*3
    for (x,y,z),c in zip(D,('#c8102e','#ffb52e')):osoba(s,(-2.05+x*1.15,1.0+y*1.15,.23+z*1.15),c,1.0,0)
    q=smyk(s,2.0);q.location=(2.0,1.7,.23);q.scale=(1.1,)*3;osoba(s,(2.0,.4,1.62),'#8b5cf6',.95,0);osoba(s,(2.0,1.75,2.48),'#23b39a',.95,0)
    pi=s.mat('#ffe0a0',rough=.95);dr=s.mat('#1f8fd0',rough=.4,coat=.6);s.box((-1.7,-2.0,.3),(2.5,1.7,.14),pi,.02);[s.box((-1.7+a,-2.0+b,.36),(w,h,.24),dr,.03) for a,b,w,h in((-1.3,0,.14,1.9),(1.3,0,.14,1.9),(0,.9,2.7,.14),(0,-.9,2.7,.14))];s.cyl((-1.3,-1.85,.6),.3,.5,pi,n=6,r2=.16);s.cyl((-1.95,-1.7,.52),.2,.32,pi,n=6,r2=.1);osoba(s,(-2.35,-2.1,.35),'#ff6fa5',.85,.5);osoba(s,(-1.0,-2.2,.35),'#1f7ae0',.85,-.6)
    m=s.mat('#ff5f7a',rough=.35,coat=.7);hr=s.box((1.9,-2.0,.85),(2.6,.24,.1),m,.03,rot=(0,.24,0));s.cyl((1.9,-2.0,.5),.22,.65,s.mat('#26364a'),n=20,r2=.08);osoba(s,(.85,-2.0,1.15),'#ffb52e',.85,-.2);osoba(s,(2.95,-2.0,.62),'#23b39a',.85,.2)
    for i,(x,y) in enumerate(((-3.7,4.4),(-1.4,4.7),(1.3,4.7),(3.7,4.4))):s.copy(P[i],(x,y,.2),(0,0,-x*.08),(1.35,)*3);s.point((x,y-1.1,.9),14,(1,.65,.28),.12)
    [s.copy(rnd.choice(T),(x,5.55,.18),None,(rnd.uniform(1.3,1.8),)*3) for x in np.arange(-5,5.1,.7)];osoba(s,(0,-1.2,.23),'#c8102e',1.35,.2,False);hviezdy(s,90,14,18,8,14);s.point((0,-3.5,4.5),90,(1,.9,.7),.8);s.cam((0,-14.5,8.4),(0,.1,1.2),40);rend(s,'ihr1')
if W=='ihr2': # desať obcí, štyri majú ihrisko
    s=S('mesto',**NOC);MN(s);P=domy(s)
    for i in range(10):
        a,b=i%5,i//5;X,Y=(a-2)*1.9,1.6-b*3.4;ma=i in(0,2,6,9);zem(s,X,Y,1.72,2.9,'#3a8050' if ma else '#2b4152');s.copy(P[i%4],(X,Y+.8,.2),None,(1.15,)*3)
        if ma:
            q=smyk(s,1.0,('#ffc23a','#ff8a3c','#ffc23a','#ff8a3c')[(0,2,6,9).index(i)],w=.5);q.location=(X+.32,Y-.05,.2);q.scale=(.72,)*3;osoba(s,(X-.45,Y-.55,.2),LUD[i%8],.75,.2,False);osoba(s,(X-.15,Y-1.0,.2),LUD[(i+3)%8],.62,.3,False);s.point((X,Y-1.0,1.5),16,(1,.82,.45),.15);s.tor((X,Y-.0,.16),.0001,.0001,s.mat('#ffc23a'))
        else:osoba(s,(X,Y-.6,.2),'#5a6b80',.75,0,False)
    hviezdy(s,100,14,16,6,14);s.cam((0,-14.0,9.8),(0,-.25,.4),43);rend(s,'ihr2')
if W=='chy1': # rad poslancov, jedno prázdne kreslo pod svetlom
    s=S('fakticka',**PS);s.floor(0,(.006,.01,.022),.3);s.lights(.5,9);s.area((0,-9,8),(0,1,1.2),5,560,(1,.92,.8),True);import_module('januar-5-fakticka').stena(s,5.0);A,B=LA(s);k=kreslo(s) 
    schovaj(k)
    for j,(Y,Z) in enumerate(((2.7,.9),(.6,.45),(-1.5,0))):
        s.box((0,Y,Z/2-.02),(11,2.05,Z+.04),s.mat('#1c2c50',rough=.6),.02)
        for i in range(5):
            X=(i-2)*1.5;pr=j==2 and i==2;s.copy(k,(X,Y+.3,Z),None,(1.05,)*3);s.box((X,Y-.55,Z+.5),(1.3,.4,1.0),A,.03);s.box((X,Y-.55,Z+1.02),(1.42,.52,.06),B,.02)
            if not pr:osoba(s,(X,Y+.15,Z+.55),('#24365c','#5b2a3c','#2f4d4a','#3d3d52','#6a4a2a')[(i*2+j)%5],1.75,0,False)
    s.box((0,-2.28,.62),(.8,.03,.3),s.mat('#ffc04d',e=1.6),.02);l=bpy.data.lights.new('sp','SPOT');l.energy=1500;l.color=(1,.86,.5);l.spot_size=.36;l.spot_blend=.35;o=bpy.data.objects.new('sp',l);o.location=(0,-4.2,8);o.rotation_euler=(Vector((0,-1.2,.7))-Vector(o.location)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o)
    s.cam((0,-13.4,6.2),(0,.3,2.0),45);rend(s,'chy1')
if W=='chy2': # kalendár s 2 a 4 dňami, pod ním polovica platu a nič
    s=S('fakticka',**PS);studio(s,.8,760);mi=_d1.minca(s,R=.62);schovaj(mi)
    for X,n,c,k in((-2.0,2,'#ffb52e',5),(2.0,4,'#ff5a4a',0)):
        kalendar(s,X,1.6,3.2,1.3,c,plne={2:(9,17),4:(8,9,17,23)}[n],svet=c);z=stupen(s,X,-.7,.3,c,1.25);s.cyl((X,-.7,z+.85),.64,1.7,s.mat('#cfe0ff',rough=.05,alpha=.04,coat=1),.02,n=60);s.tor((X,-.7,z+1.7),.64,.018,s.mat('#dfeaff',e=1.0))
        [s.copy(mi,(X+rnd.uniform(-.02,.02),-.7,z+.09+i*.17),(0,0,i),(1,1,2)) for i in range(k)];s.an('a' if n==2 else 'b',(X,-2.0,0))
    osoba(s,(0,-1.2,0),'#24365c',2.1,.0,False);s.cam((0,-14.2,5.6),(0,.2,2.2),45);rend(s,'chy2')
if W=='lek1': # maličká dedina so svietiacou lekárňou
    s=S('doplatky',**NOC);f=lambda x,y:max(0,y-4)**1.25*.24+.12*max(0,abs(x)-4)**1.25;krajina(s,f,-17,17,-10,22,'#2f6b45');vecer(s,10,.6);s.area((0,-11,10),(0,0,0),5,900,(1,.92,.8),True);P=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);e=lekaren(s,1.75);e.location=(0,.9,0);s.point((0,-1.6,2.6),45,(.3,1,.65),.3);s.point((-.8,-1.0,.9),18,(1,.8,.45),.2)
    for i,(x,y,r) in enumerate(((-3.9,1.6,.35),(3.9,1.6,-.35),(-2.9,4.3,.2),(3.0,4.3,-.2),(-5.6,4.2,.4),(5.6,4.4,-.4),(0,5.6,0))):s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.5,)*3);s.point((x,y-1.3,f(x,y)+.8),14,(1,.65,.28),.12)
    for i in range(170):
        x,y=rnd.uniform(-14,14),rnd.uniform(6.6,17);s.copy(rnd.choice(T),(x,y,f(x,y)-.03),None,(rnd.uniform(1.3,2.1),)*3)
    c=[(0,-9),(.1,-5),(0,-1.2)];s.line([(x,y,-.17) for x,y in c],.45,s.mat('#a98d68',rough=.9),typ='NURBS')
    senior(s,(-1.5,-1.7,0),'#8b5cf6',1.5,.4);osoba(s,(1.35,-1.5,0),'#c8102e',1.6,-.4,False);osoba(s,(2.05,-1.6,0),'#ffb52e',1.05,-.4,False);doktor(s,(.0,-.55,0),1.55);hviezdy(s,130,17,19,9,17);s.cam((0,-14,5.6),(0,.3,1.75),43);rend(s,'lek1',.4)
if W=='lek2': # štyri obce s lekárňou, na štítkoch počty ľudí
    s=S('doplatky',**NOC);MN(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T)
    for i,(n,st) in enumerate(((413,'#1f8f6d'),(422,'#1f6fb0'),(464,'#8b4fd6'),(496,'#c2562c'))):
        X,Y=(-2.2,2.2)[i%2],(3.0,-2.6)[i//2];zem(s,X,Y,3.9,3.7,'#2f6b45');e=lekaren(s,1.12,st);e.location=(X,Y+.45,.2);[s.copy(rnd.choice(T),(X+a,Y+1.35,.18),None,(1.35,)*3) for a in(-1.6,-1.15,1.2,1.65)];osoba(s,(X-1.35,Y-.75,.2),LUD[i],1.05,.4,False);osoba(s,(X+1.35,Y-.75,.2),LUD[i+4],1.05,-.4,False);s.point((X,Y-1.1,1.7),20,(.3,1,.65),.2);s.an(f'd{i}',(X,Y-1.3,.2))
    s.cam((0,-12.6,14.2),(0,-.15,.3),42);rend(s,'lek2',.4)
if W=='ink1': # diskrétne podané balenie v lekárni
    s=S('doplatky',**NOC);_n.izba(s,'#25586a','#5f6f7c');dr=s.mat('#f6faf8',rough=.45,coat=.4);po=s.mat('#c98a52',rough=.5,coat=.4)
    for j,z in enumerate((2.6,3.75)):
        s.box((0,2.35,z),(7.6,.62,.09),po,.02)
        for i in range(7):b=balikP(s,('#2dc48a','#38a0ff','#ff8fb8','#ffb52e','#8b7cf6')[(i+j*2)%5],w=.86,h=.82);b.location=(-3.0+i*1.0,2.25,z+.05);b.scale=(.92,)*3
    s.box((0,-.1,.62),(6.4,1.0,1.24),dr,.05);s.box((0,-.62,.62),(6.0,.05,.9),s.mat('#1f8f6d',rough=.4,coat=.5),.03);s.box((0,-.1,1.28),(6.6,1.15,.09),po,.03);s.box((0,-.67,.65),(.62,.04,.2),s.mat('#2dffa6',e=2));s.box((0,-.67,.65),(.2,.04,.62),s.mat('#2dffa6',e=2))
    doktor(s,(.2,.95,.45),2.5);b=balikP(s,'#38a0ff',w=1.15,h=1.1);b.location=(-.75,-.25,1.32);senior(s,(-2.0,-1.75,0),'#8b5cf6',2.15,math.pi-.5);osoba(s,(1.9,-1.75,0),'#c8102e',2.2,math.pi+.5,False);s.point((0,-2.6,4.2),60,(1,.92,.8),.5);s.cam((0,-14.4,5.0),(0,.3,2.35),42);rend(s,'ink1')
if W=='ink2': # tri druhy, výška podstavca = počet druhov
    s=P5();studio(s,.85,840)
    for i,(n,c) in enumerate(((74,'#38a0ff'),(54,'#ff8fb8'),(324,'#2dc48a'))):
        X=(i-1)*2.75;h=n/324*3.0;z=stupen(s,X,.5,h,c,1.1);b=balikP(s,c,w=(.8,.95,1.15)[i],h=(.75,.95,1.25)[i]);b.location=(X,.45,z);s.an(f'd{i}',(X,-.6,0))
    s.cam((0,-14.5,5.0),(0,.3,2.0),45);rend(s,'ink2')
