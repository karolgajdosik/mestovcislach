"""Scény príspevkov Mesta v číslach na 1. až 14. februára 2027: python3 februar-2.py <názov> (náhľad PCT=35), všetky 1080 × 1350.
t9a t9b (testovanie), dan1 dan2 (dane), sta1 sta2 (starostovia), zus1 zus2 (umelecké školy), vyr1 vyr2 (výročia), ucet1 ucet2 (peniaze na účtoch), hos1 hos2 (hostia), tend1 tend2 (zákazky), lub1 lub2 (názvy na Ľub), str1 str2 (stredné školy). Tabuľa „Pýtate sa“: tabula.py zapo1 zapo2 naj1 naj2."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('februar-1')).items() if not k.startswith('__')})
rnd.seed(83);PN={**RN,'h':1350};PS={**RS,'h':1350};RET=.09
def st6(web='mesto'):s=S(web,**PS);studio(s,.85,820);return s
def zlata(s,R):
    """Jasnejšia minca, aby v tme svietila"""
    o=minca(s,R=R)
    for m in o.data.materials:
        b=m.node_tree.nodes['Principled BSDF'];b.inputs['Metallic'].default_value=.35;b.inputs['Emission Color'].default_value=b.inputs['Base Color'].default_value[:];b.inputs['Emission Strength'].default_value=.22
    return o
def srdce(s,p,k,m,h=.16):
    P=[(.0625*16*math.sin(t)**3,.0625*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in [0]+[*np.linspace(.42,math.pi-.42,28)]+[math.pi*1.0]+[*np.linspace(math.pi+.42,2*math.pi-.42,28)]][::-1];P=[(x,max(y,-.93)) for x,y in P];o=s.poly(P,-h/2,h/2,m);o.location=p;o.rotation_euler=(math.pi/2,0,0);o.scale=(k,)*3;return o
def primator(s,p,c,v=1.2,ot=0):
    """Starosta so zlatou reťazou"""
    osoba(s,p,c,v,ot,False);x,y,z=p;q=s.tor((x-.02*math.sin(ot),y-.085*v,z+.5*v),.105*v,.016*v,s.mat('#ffc93a',metal=.6,rough=.3,e=.5),(1.15,0,0));s.sph((x,y-.165*v,z+.42*v),.032*v,s.mat('#ffd95a',e=.9),n=10);return q
def nota(s,p,k,c,dva=False):
    m=s.mat(c,e=1.3,rough=.4);x,y,z=p
    for i in range(2 if dva else 1):s.sph((x+i*.34*k,y,z),.1*k,m,(1.3,.7,.9),14);s.cyl((x+i*.34*k+.11*k,y,z+.3*k),.02*k,.6*k,m,n=8)
    if dva:s.box((x+.28*k,y,z+.6*k),(.38*k,.05*k,.09*k),m)
    else:s.line([(x+.11*k,y,z+.6*k),(x+.24*k,y,z+.5*k),(x+.27*k,y,z+.34*k)],.022*k,m)
def obec_urad(s,x,y,k=1,t='OBECNÝ ÚRAD'):
    b=s.mat('#f0dfba',rough=.75);kr=s.mat('#a33c2a',rough=.6);w=s.mat('#ffcf7a',e=2.2);r=s.mat('#fbf7ea',rough=.6)
    s.box((x,y,.95*k),(4.4*k,1.5*k,1.9*k),b,.02);strecha(s,x,y,1.88*k,4.7*k,1.8*k,.95*k,kr,.08);stit(s,x,y,1.9*k,4.4*k,1.5*k,.85*k,b)
    s.box((x,y-.2*k,2.9*k),(.85*k,.85*k,1.5*k),b,.02);s.cyl((x,y-.2*k,4.1*k),.72*k,.95*k,kr,n=4,r2=.01,rot=(0,0,math.pi/4));s.cyl((x,y-.64*k,3.15*k),.27*k,.05,r,0,(math.pi/2,0,0),36);[s.box((x+dx*k,y-.68*k,(3.15+dz)*k),d,s.mat('#26364a')) for dx,dz,d in((0,.08,(.03,.03,.16*k)),(.05,0,(.12*k,.03,.03)))]
    for X in(-1.75,-1.05,1.05,1.75):s.box((x+X*k,y-.77*k,1.0*k),(.46*k,.04,.72*k),r);s.box((x+X*k,y-.79*k,1.0*k),(.38*k,.04,.63*k),w);s.box((x+X*k,y-.815*k,1.0*k),(.03,.02,.63*k),r)
    s.box((x,y-.78*k,.5*k),(.62*k,.05,1.0*k),s.mat('#6b4a30',rough=.6));s.box((x,y-.95*k,1.45*k),(2.1*k,.1,.36*k),s.mat('#1d4f8f',rough=.4),.03);napis(s,t,(x,y-1.02*k,1.45*k),.235*k,s.mat('#ffffff',e=1.0));s.point((x,y-1.6*k,.9*k),30*k,(1,.8,.5),.25)
def stlpce(s,V,kus,h,mk,n0='k',X=1.62,y=0,hl=None):
    """Stĺpce z rovnakých predmetov, výška od nuly podľa hodnoty; kotvy n0+i nad stĺpcom a d+i pod ním"""
    M=max(V);C=('#3f8fff','#23b39a','#ffc23a','#ff8a3c','#e0457b')
    for i,v in enumerate(V):
        x=(i-(len(V)-1)/2)*X;z=stupen(s,x,y,.22,C[i],.7);n=round(mk*v/M)
        for j in range(n):s.copy(kus,(x+rnd.uniform(-.03,.03),y+rnd.uniform(-.03,.03),z+h*(j+.5)),(0,0,rnd.uniform(-.12,.12) if h>.1 else rnd.uniform(0,3)))
        s.an(f'{n0}{i}',(x,y,z+n*h+.12));s.an(f'd{i}',(x,y-.72,0))
def stol(s): # drevené dosky cez celý záber, aby hore nebolo vidno hranu stola
    for i in range(-14,15):s.box((i*1.5,8,-.142),(1.485,44,.3),s.mat(('#5a3a24','#523420','#61402a')[i%3],rough=.5,coat=.35),.01)
if W=='t9a': # obrovský test so 100 políčkami, 56 správnych
    s=st6();stol(s);pa=s.mat('#fbf8ee',rough=.85);g=s.mat('#22c48a',rough=.4,e=.35);p_=s.mat('#ccd3df',rough=.8);z=.05;s.box((.06,.35,.02),(6.6,7.4,.03),s.mat('#e4dfd0',rough=.9),0,(0,0,.03));s.box((0,.35,z),(6.6,7.4,.03),pa)
    napis(s,'Testovanie 9',(-2.95,3.6,z+.03),.42,s.mat('#26364a',rough=.6),(0,0,0),.01,'LEFT');s.box((0,3.2,z+.02),(6,.03,.01),s.mat('#7fa3d6'))
    for i in range(100):
        x=(i%10-4.5)*.58;y=2.72-(i//10)*.58;ok=i<56;s.box((x,y,z+.05),(.46,.46,.07),g if ok else p_,.03)
        if ok:s.line([(x-.12,y+.0,z+.11),(x-.03,y-.1,z+.11),(x+.14,y+.12,z+.11)],.025,s.mat('#ffffff',e=.7))
    ce=s.mat('#ffc23a',rough=.35,coat=.6);a=Vector((3.1,-3.6,.45));b=Vector((.55,-1.1,.95));d=(b-a);r=d.to_track_quat('Z','Y').to_euler();s.cyl((a+b)/2,.19,d.length,ce,0,r,6);s.cyl(a-d.normalized()*.2,.19,.42,s.mat('#ff8fb5',rough=.7),.05,r,20);e_=b+d.normalized()*.2;s.cyl(e_,.19,.42,s.mat('#ecc9a0',rough=.8),0,r,6,.03)
    for i,(x,y) in enumerate(((-2.7,-2.75),(-1.9,-3.0),(-1.15,-2.75))):osoba(s,(x,y,z+.02),C6[i],1.25,math.pi*.95+i*.12 if i<2 else math.pi,False)
    s.cam((0,-11.2,12.6),(0,.35,0),53);s.render('f2-t9a',.35)
if W=='t9b': # dva stĺpce kníh podľa priemernej úspešnosti
    s=st6();C=('#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#e0457b');li=s.mat('#f3ecdc',rough=.9)
    for q,(x,v,t) in enumerate(((-1.75,55.9,'#3f8fff'),(1.75,58.4,'#ffc23a'))):
        z=stupen(s,x,0,.25,t,1.35);H=v/60*3.9;n=15;h=H/n
        for i in range(n):a=rnd.uniform(-.09,.09);m=s.mat(C[(i*3+q*2)%7],rough=.45,coat=.4);X=x+rnd.uniform(-.05,.05);Z=z+h*(i+.5);s.box((X+.03,0,Z),(1.75,1.2,h*.72),li,0,(0,0,a));[s.box((X,0,Z+k*h*.42),(1.85,1.3,h*.15),m,.01,(0,0,a)) for k in(-1,1)];s.box((X-.9*math.cos(a),-.9*math.sin(a),Z),(.05,1.3,h*.98),m,.015,(0,0,a))
        osoba(s,(x-.3,-.1,z+H),C6[q*2],1.15,0,False);osoba(s,(x+.35,.05,z+H),C6[q*2+1],1.15,.2,False);s.an(f'h{q}',(x,-.6,z+H*.5));s.an(f'd{q}',(x,-1.35,0))
    for i,(x,y) in enumerate(((-3.75,-1.2),(3.75,-1.3),(0,-1.5))):[(s.box((x,y,.1+q*.2),(.8,.56,.13),li,0,(0,0,i*.7+q*.5)),[s.box((x,y,.1+q*.2+e*.075),(.86,.62,.03),s.mat(C[(i*2+q)%7],rough=.45,coat=.4),.01,(0,0,i*.7+q*.5)) for e in(-1,1)]) for q in(0,1)]
    s.cam((0,-14.6,5.6),(0,0,2.35),45);s.render('f2-t9b',.4)
if W=='dan1': # obecný úrad a mince od obyvateľov
    s=S('mesto',**PN);f=lambda x,y:max(0,y-5.5)**1.2*.35;krajina6(s,f,'#2f6f45',1000);s.poly([(-3.4,-9),(3.4,-9),(3.4,1.4),(-3.4,1.4)],-.1,.03,s.mat('#5b6880',rough=.8));obec_urad(s,0,2.4,1.12);mi=zlata(s,R=.42);schovaj(mi);D=domy(s);rad_domov(s,D,((-4.1,3.0),(4.1,3.0),(-4.4,.9),(4.4,.9)),1.15,f)
    for x,y,n in((-2.6,-1.1,9),(-1.75,-.9,14),(1.7,-.9,12),(2.55,-1.1,7),(-2.2,-1.75,5),(2.1,-1.8,6)):[s.copy(mi,(x+rnd.uniform(-.03,.03),y,.06+.085*(i+.5)),(0,0,rnd.uniform(0,3)),(1,)*3) for i in range(n)]
    mv=zlata(s,R=.42);mv.location=(0,-1.3,1.0);mv.rotation_euler=(math.pi/2,0,0);mv.scale=(2.1,)*3;[osoba(s,(x,y,.03),C6[i],1.2,math.pi+x*.2,False) for i,(x,y) in enumerate(((-1.15,-2.5),(1.1,-2.55),(-.45,-3.0),(.5,-3.05)))];s.point((0,-3.2,2.2),45,(1,.85,.55),.3)
    les(s,f,lambda x,y:y>5.2 or abs(x)>5.2 and y>0,300,-12,12,0,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-15.6,6.6),(0,.2,1.75),47);s.render('f2-dan1',.45)
if W=='dan2':
    s=st6();mi=zlata(s,R=.56);schovaj(mi);stlpce(s,(370,371,408,423,535),mi,.115,30);[osoba(s,(x,-1.5,0),C6[i],1.0,math.pi+rnd.uniform(-.4,.4),False) for i,x in enumerate((-4.0,-2.4,2.4,4.0))];s.cam((0,-14.8,5.4),(0,0,2.0),46);s.render('f2-dan2',.4)
if W=='ucet1': # prasiatko pred dedinou
    s=S('mesto',**PN);f=lambda x,y:max(0,y-5.5)**1.2*.35;krajina6(s,f,'#2f6f45',1000);D=domy(s);rad_domov(s,D,((-4.0,2.2),(-2.5,3.2),(-.8,3.7),(.9,3.7),(2.6,3.2),(4.0,2.2)),1.25,f,12);k=kostol(s,False);k.location=(1.7,5.2,0);k.scale=(1.3,)*3;p=s.mat('#ff86a8',rough=.22,coat=1);t=s.mat('#e8587f',rough=.3,coat=.8);o=s.mat('#1a1420',rough=.2,coat=1);X,Y,Z=0,-.6,1.55
    s.sph((X,Y,Z),1.3,p,(1.25,1,.95),48);[s.cyl((X+a,Y+b,.32),.27,.7,p,.05,n=24) for a in(-.8,.8) for b in(-.55,.5)];s.sph((X-1.35,Y-.35,Z+.25),.72,p,(1,1,.95),36);s.cyl((X-1.62,Y-1.0,Z+.15),.27,.24,t,.05,(math.pi/2,0,-.35),28);[s.sph((X-1.7+q*.12,Y-1.13,Z+.17),.05,o,n=10) for q in(-1,1)];[s.sph((X-1.36+q*.33,Y-.98+abs(q-1)*.02,Z+.47),.075,o,n=12) for q in(-1,1)]
    for q in(-1,1):s.cyl((X-1.35+q*.42,Y-.3,Z+.92),.2,.36,t,0,(0,q*.35,0),18,.02)
    s.line([(X+1.6,Y,Z+.2),(X+1.85,Y,Z+.35),(X+1.8,Y,Z+.55),(X+1.65,Y,Z+.45),(X+1.95,Y,Z+.3)],.06,t,typ='NURBS');s.box((X+.1,Y,Z+1.22),(.95,.16,.06),o,.02);mi=zlata(s,R=.42);mi.location=(X+.1,Y,Z+1.75);mi.rotation_euler=(math.pi/2,0,.15);mi.scale=(1.45,)*3
    m2=zlata(s,R=.36);schovaj(m2);[s.copy(m2,(x+rnd.uniform(-.03,.03),y,.04+.075*(i+.5)),(0,0,rnd.uniform(0,3))) for x,y,n in((2.35,-1.7,8),(1.7,-2.1,4),(-2.6,-2.1,5),(2.95,-1.2,12)) for i in range(n)];[osoba(s,(x,y,0),C6[i],1.2,math.pi+x*.2,False) for i,(x,y) in enumerate(((-1.6,-2.9),(-.7,-3.1),(.6,-3.1)))];s.point((-1.4,-3.6,3.2),70,(1,.88,.75),.4)
    les(s,f,lambda x,y:y>6 or abs(x)>5.2 and y>0,300,-12,12,0,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-15.6,6.6),(0,.2,1.7),48);s.render('f2-ucet1',.4)
if W=='ucet2': # balíčky bankoviek
    s=st6();b=spoj(s,[s.box((0,0,0),(1.02,.6,.1),s.mat('#3f9a6a',rough=.7),.008),s.box((0,0,.0),(.24,.612,.106),s.mat('#fbf3d8',rough=.7)),s.cyl((0,0,.053),.09,.004,s.mat('#ffd24a',rough=.5),n=20)]);schovaj(b);stlpce(s,(157,184,230,232,183),b,.125,28,y=0);[osoba(s,(x,-1.5,0),C6[i],1.0,math.pi+rnd.uniform(-.4,.4),False) for i,x in enumerate((-4.0,-.8,.8,4.0))];s.cam((0,-14.8,5.4),(0,0,2.0),46);s.render('f2-ucet2',.4)
if W=='sta1': # sto starostov, 72 zostáva
    s=st6();C=('#2f5bd8','#23669a','#8b2f4a','#2f6b45','#6b3fa0');hz=s.mat('#ffd23e',e=1.7);sd=s.mat('#46526a',rough=.6)
    for i in range(100):
        x=(i%10-4.5)*.78;y=3.6-(i//10)*.78;ok=i<72;s.cyl((x,y,.03),.32,.06,s.mat('#1c2c4c',rough=.4,coat=.5),n=24)
        if ok:s.tor((x,y,.065),.31,.018,hz);primator(s,(x,y,.06),C[(i*3+i//10)%5],1.0,rnd.uniform(-.2,.2))
        else:s.tor((x,y,.065),.31,.012,sd);osoba(s,(x,y,.06),'#8a97ad',1.0,rnd.uniform(-.2,.2),False)
    s.cam((0,-13.8,9.6),(0,-.1,.35),47.5);s.render('f2-sta1',.35)
if W=='sta2': # starostovia na stupňoch podľa veľkosti obce
    s=st6();C=('#3f8fff','#23b39a','#ffc23a','#ff8a3c','#e0457b')
    for i,v in enumerate((74,71,73,67,65)):x=(i-2)*1.62;H=v/74*3.0;stupen(s,x,0,.2,C[i],.72);s.cyl((x,0,.2+H/2),.58,H,s.mat('#1b2f55',rough=.3,coat=.8),.04,n=48);s.tor((x,0,.2+H),.58,.03,s.mat(C[i],e=1.8));primator(s,(x,0,.2+H),('#2f5bd8','#8b2f4a','#2f6b45','#6b3fa0','#23669a')[i],1.35);s.an(f'k{i}',(x,-.6,.2+H*.55));s.an(f'd{i}',(x,-.74,0))
    s.cam((0,-14.8,5.4),(0,0,2.25),46);s.render('f2-sta2',.4)
if W=='zus1': # javisko umeleckej školy: klavír, stojan, tanečnica
    s=S('mesto',**{**PS,'bg':(.004,.003,.008)});s.floor(0,(.012,.008,.02),.35);vecer(s,9,.5);s.area((0,-9,8),(0,0,1.4),5,900,(1,.9,.76),True);pr=s.mat('#8a5a34',rough=.4,coat=.6);s.box((0,.4,.12),(8.2,5.2,.24),pr,.04);[s.box((0,-2.0+i*.4,.245),(8.2,.012,.004),s.mat('#6b4426')) for i in range(12)];s.line([(-4.05,-2.25,.18),(4.05,-2.25,.18)],.04,s.mat('#ffd98a',e=3));za=s.mat('#7a1f3a',rough=.85)
    for i in range(34):s.cyl((-5.2+i*.315,2.9+.08*(i%2),4.9),.19,10,za,n=14)
    k=s.mat('#11141c',rough=.08,coat=1);w=s.mat('#fbfbf6',rough=.3);X,Y,z=-1.75,.7,.24;s.box((X,Y,z+.85),(2.2,1.25,.42),k,.06);[s.cyl((X+a,Y+b,z+.33),.07,.66,k,n=14) for a,b in((-.9,-.45),(.9,-.45),(0,.5))];s.box((X,Y-.78,z+.82),(2.0,.36,.1),k,.02);[s.box((X-.9+i*.13,Y-.8,z+.885),(.115,.3,.03),w,.004) for i in range(15)];[s.box((X-.835+i*.13,Y-.73,z+.915),(.06,.18,.03),k) for i in range(14) if i%7 not in(2,6)];li=s.box((X,Y+.42,z+1.62),(2.2,.06,1.35),k,.03,(-.35,0,0));s.box((X,Y-1.55,z+.28),(.7,.36,.1),k,.04);[s.cyl((X+q*.27,Y-1.55,z+.13),.03,.26,k,n=8) for q in(-1,1)];osoba(s,(X,Y-1.45,z+.24),'#1f7ae0',1.15,math.pi,False)
    X,Y=2.35,.6;dr=s.mat('#c08a4a',rough=.6);[s.line([(X+q*.65,Y-.1,z),(X+q*.12,Y+.12,z+2.2)],.04,dr) for q in(-1,1)];s.line([(X,Y+.75,z),(X,Y+.12,z+2.1)],.04,dr);s.box((X,Y-.04,z+1.35),(1.35,.06,1.05),s.mat('#fbf8ee',rough=.9),0,(-.14,0,0));s.box((X,Y-.14,z+.8),(1.45,.14,.06),dr)
    for a,b,r,c in((-.35,.2,.2,'#ffc23a'),(.0,-.05,.26,'#23b39a'),(.3,.2,.17,'#e0457b'),(.38,-.22,.13,'#3f8fff'),(-.36,-.25,.15,'#ff6a3c')):s.sph((X+a,Y-.1-b*.14,z+1.38+b),r,s.mat(c,rough=.5,e=.25),(1,.12,1),20)
    osoba(s,(X-.95,Y-.75,z),'#e0457b',1.15,math.pi+.7,False);s.line([(X-.72,Y-.8,z+.75),(X-.5,Y-.45,z+1.0)],.022,dr);X,Y=.55,-.95;osoba(s,(X,Y,z),'#ffb8d0',1.35,.2,False);s.cyl((X,Y,z+.6),.52,.12,s.mat('#ff9ec2',rough=.6,e=.2),n=40,r2=.17);osoba(s,(-3.3,-1.0,z),'#23b39a',1.15,.3,False);g=s.mat('#c8762c',rough=.3,coat=.8);s.sph((-3.22,-1.26,z+.42),.2,g,(1,.4,1),20);s.sph((-3.1,-1.27,z+.62),.15,g,(1,.4,1),18);s.box((-2.82,-1.28,z+.86),(.55,.05,.07),s.mat('#4a2d1a'),0,(0,-.75,0))
    for p,k_,c,d in(((-2.7,.2,3.3),.95,'#ffd23e',0),((-1.4,.1,3.75),.85,'#7de8ff',1),((.2,.2,3.2),.9,'#ff8fb5',0),((3.3,.2,3.5),.85,'#8dffb8',1),((1.4,.2,3.9),.75,'#ffd23e',0)):nota(s,p,k_,c,d)
    s.point((0,-2.6,3.4),60,(1,.85,.7),.4);s.cam((0,-14.6,5.2),(0,.1,1.95),48);s.render('f2-zus1',.4)
if W=='zus2': # desať dedín, približne tri majú umeleckú školu
    s=S('mesto',**PN);f=lambda x,y:max(0,y-6.5)**1.2*.35;krajina6(s,f,'#2f6f45',900);D=domy(s);tm=s.mat('#3a4660',rough=.8)
    for i in range(10):
        x=(i%5-2)*1.62;y=2.9-(i//5)*3.7;ok=i in(1,5,8);z=stupen(s,x,y,.16,'#ffd23e' if ok else '#46587c',.74)
        if ok:s.copy(D[i%4],(x,y,z),(0,0,-x*.05),(1.25,)*3);s.point((x,y-.9,z+.7),16,(1,.7,.3),.15);nota(s,(x-.15,y-.1,z+1.55),.8,('#ffd23e','#7de8ff','#ff8fb5')[i%3],i%2==0);osoba(s,(x+.5,y-.55,z),C6[i%6],.8,-.3,False)
        else:
            o=s.box((x,y,z+.38),(1.0,.75,.76),tm,.02);strecha(s,x,y,z+.75,1.15,.9,.45,s.mat('#2c3750',rough=.8),.05);stit(s,x,y,z+.76,1.0,.75,.4,tm)
    les(s,f,lambda x,y:y>4.6 or abs(x)>5.2,300,-12,12,-3,15,(1,1.8),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-14.6,8.6),(0,.4,.7),45);s.render('f2-zus2',.4)
if W=='vyr1': # torta s osemstovkou
    s=S('mesto',**PN);f=lambda x,y:max(0,y-6)**1.2*.35;krajina6(s,f,'#2f6f45',950);D=domy(s);rad_domov(s,D,((-4.1,2.0),(-3.0,3.4),(-1.2,4.1),(1.2,4.1),(3.0,3.4),(4.1,2.0)),1.25,f,12);kr=s.mat('#fff1dc',rough=.5,coat=.4);ru=s.mat('#ff8fb5',rough=.45,coat=.5);cz=s.mat('#c8102e',rough=.2,coat=1);z=0;s.cyl((0,-.4,.06),2.5,.12,s.mat('#c9d3de',metal=.7,rough=.25),.03,n=72)
    for R,h,m in((2.15,.85,kr),(1.55,.8,ru),(1.0,.7,kr)):
        z0=z+.12;s.cyl((0,-.4,z0+h/2),R,h,m,.06,n=72);n=int(R*11);z+=h
        for i in range(n):a=2*math.pi*i/n;s.sph((R*math.cos(a),-.4+R*math.sin(a),z0+h),.12,ru if m is kr else kr,(1,1,.8),12);i%2 or s.sph((R*math.cos(a),-.4+R*math.sin(a),z0+h+.13),.075,cz,n=10)
    z+=.12;napis(s,'800',(0,-.5,z+.62),1.15,s.mat('#ffd23e',e=1.1,rough=.3),h=.09);pl=s.mat('#ffb648',e=6)
    for i in range(13):a=2*math.pi*i/13;R=1.27 if i%2 else 1.84;Z=1.77 if i%2 else .97;x,y=R*math.cos(a),-.4+R*math.sin(a);s.cyl((x,y,Z+.25),.045,.5,s.mat(C6[i%6],rough=.4),n=12);s.sph((x,y,Z+.6),.06,pl,(1,1,1.7),12);i%3 or s.point((x,y-.1,Z+.7),5,(1,.65,.25),.08)
    [osoba(s,(x,y,0),C6[i],1.25,math.pi-x*.12 if i%2 else -x*.1,False) for i,(x,y) in enumerate(((-3.1,-1.9),(-2.3,-2.9),(2.3,-2.9),(3.1,-1.9),(-1.1,-3.3),(1.1,-3.3)))];[s.box((rnd.uniform(-4.5,4.5),rnd.uniform(-3,2.5),rnd.uniform(2.2,6.5)),(.1,.02,.1),s.mat(C6[i%6],e=.7),0,(rnd.uniform(0,3),rnd.uniform(0,3),0)) for i in range(90)]
    les(s,f,lambda x,y:y>6 or abs(x)>5.4 and y>0,280,-12,12,0,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-15.6,6.8),(0,.1,1.8),46);s.render('f2-vyr1',.45)
if W=='vyr2': # listina na stole s pečaťou
    s=st6();stol(s);m=s.mat('#f2dcae',rough=.9);d=s.mat('#c79a5a',rough=.7);s.box((0,0,.06),(6.3,7.0,.05),m,.01)
    for y in(-3.55,3.55):s.cyl((0,y,.26),.27,6.5,m,.03,(0,math.pi/2,0),30);s.cyl((0,y,.26),.1,7.5,d,.02,(0,math.pi/2,0),18);[s.sph((q*3.8,y,.26),.19,s.mat('#d9b25a',metal=.8,rough=.25),n=18) for q in(-1,1)]
    v=s.mat('#c8202c',rough=.22,coat=1);s.cyl((2.35,-2.65,.14),.5,.14,v,.05,n=40);s.cyl((2.35,-2.65,.22),.32,.05,s.mat('#e0404c',rough=.25,coat=1),.02,n=32);s.cyl((-3.75,-1.9,.35),.34,.7,s.mat('#16233f',rough=.1,coat=1),.05,n=30);br=s.mat('#f7f4ea',rough=.8);s.line([(-3.7,-1.9,.6),(-3.35,-1.7,1.5),(-2.75,-1.45,2.4)],.035,br,typ='NURBS');[s.box((-3.35+i*.085,-1.7+i*.035,1.5+i*.125),(.42-.035*abs(i-3),.02,.1),br,.0,(0,-.6,0)) for i in range(8)]
    s.point((-3.0,3.0,2.2),40,RT,.3);s.area((-3,-4,9),(0,0,0),4,500,(1,.85,.6),True);s.cam((0,-9.0,13.4),(0,.75,0),49);s.an('hl',(0,2.6,.1));s.an('dl',(0,-2.2,.1));s.render('f2-vyr2',.3)
if W=='hos1': # recepcia hotela
    s=S('mesto',**{**PS,'bg':(.006,.005,.009)});s.floor(0,(.03,.016,.012),.28);vecer(s,9,.4);s.area((0,-9,8),(0,0,1.5),5,850,(1,.88,.68),True);dr=s.mat('#6b4226',rough=.35,coat=.6);zl=s.mat('#e0b050',metal=.9,rough=.2);s.box((0,3.2,3.5),(14,.2,8),s.mat('#1f3f52',rough=.8));s.box((0,.7,.75),(5.2,1.0,1.5),dr,.05);s.box((0,.7,1.54),(5.5,1.25,.12),s.mat('#e9e2d2',rough=.15,coat=.8),.03);[s.box((x,.18,.75),(1.1,.04,1.05),s.mat('#7d5230',rough=.4,coat=.5),.02) for x in(-1.9,-.65,.65,1.9)];s.line([(-2.6,.13,.08),(2.6,.13,.08)],.035,s.mat('#ffcf7a',e=2.6))
    s.box((0,3.0,2.65),(4.6,.12,1.75),dr,.03)
    for i in range(24):x=(i%8-3.5)*.53;z=3.2-(i//8)*.52;s.box((x,2.92,z),(.45,.04,.44),s.mat('#4a2d1a',rough=.6));s.tor((x,2.86,z+.12),.05,.014,zl,(math.pi/2,0,0));s.box((x,2.86,z-.05),(.03,.02,.24),zl);s.box((x,2.85,z-.13),(.1,.03,.08),s.mat(C6[i%6],rough=.4,e=.2),.01)
    napis(s,'RECEPCIA',(0,2.9,4.1),.62,s.mat('#ffd98a',e=1.5),h=.04);osoba(s,(0,1.6,.95),'#7a1f3a',1.6,0,False);s.sph((1.15,.4,1.68),.15,zl,(1,1,.75),24);s.sph((1.15,.4,1.82),.035,zl,n=10)
    for i,(x,y,c,k,o) in enumerate(((-2.2,-1.3,'#1f7ae0',1.5,math.pi-.3),(-1.45,-1.7,'#ffb52e',1.0,math.pi-.2),(.9,-1.4,'#23b39a',1.5,math.pi+.1),(2.6,-1.6,'#e0457b',1.5,math.pi+.4))):
        osoba(s,(x,y,0),c,k,o,False);X=x+.55
        if k>1:cc=s.mat(('#ff6a3c','','#8b5cf6','#ffd23e')[i],rough=.35,coat=.6);s.box((X,y-.15,.42),(.5,.28,.68),cc,.06);[s.box((X+q*.15,y-.3,.42),(.03,.02,.6),s.mat('#ffffff',rough=.5)) for q in(-1,0,1)];s.line([(X-.12,y-.15,.76),(X-.12,y-.15,1.08),(X+.12,y-.15,1.08),(X+.12,y-.15,.76)],.018,zl);[s.sph((X+q*.18,y-.15,.05),.05,s.mat('#15181f'),n=10) for q in(-1,1)]
    for x in(-3.6,3.6):s.cyl((x,1.6,.35),.36,.7,s.mat('#e9e2d2',rough=.4),.04,n=28,r2=.44);[s.sph((x+.3*math.cos(a),1.6+.3*math.sin(a),1.0+.35*(j%3)),.3,s.mat(ZELE[j%3],rough=.8),(1,1,1.2),12) for j,a in enumerate(np.linspace(0,6,9))];s.sph((x,1.8,4.4),.24,s.mat('#ffe2a0',e=2.6),n=20);s.point((x,1.2,4.1),30,(1,.78,.45),.2)
    s.cam((0,-14.8,4.6),(0,.4,2.05),46);s.render('f2-hos1',.4)
if W=='hos2': # veže kufrov, výška od nuly; chýbajúci rok ostane ako svietiaci obrys
    U=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../ubytovanie-rok.json')))['roky'];s=st6();K=sorted(U);M=max(v for v in U.values() if v);bi=s.mat('#ffffff',rough=.5);zl=s.mat('#e0b050',metal=.9,rough=.2);C=('#3f8fff','#ff8a3c','#ffc23a')
    for i,k in enumerate(K):
        x=(i-(len(K)-1)/2)*2.75;z=stupen(s,x,0,.24,C[i%3],1.15);v=U[k];H=(v or M)*3.6/M;n=max(1,round(H/.5));h=H/n;w=s.mat('#ffd23e',e=2.0)
        for j in range(n):
            Z=z+h*(j+.5)
            if v:a=rnd.uniform(-.06,.06);c=s.mat(C6[(j*2+i)%6],rough=.35,coat=.6);s.box((x,0,Z),(1.6,.75,h*.94),c,.08,(0,0,a));[s.box((x+q*.5,0,Z),(.09,.77,h*.95),bi,.01,(0,0,a)) for q in(-1,1)];s.line([(x-.2,-.38,Z-.02),(x-.2,-.5,Z-.02),(x+.2,-.5,Z-.02),(x+.2,-.38,Z-.02)],.03,zl)
            else:[s.line([(x-.8,q,Z-h*.45),(x+.8,q,Z-h*.45),(x+.8,q,Z+h*.45),(x-.8,q,Z+h*.45),(x-.8,q,Z-h*.45)],.014,w) for q in(-.38,.38)]
        v or napis(s,'?',(x,-.45,z+H*.5),1.7,w,h=.05);s.an('v'+k,(x,-.4,z+H));s.an('r'+k,(x,-1.15,0))
    [osoba(s,(x,-1.5,0),C6[i+1],1.15,math.pi+x*.1,False) for i,x in enumerate((-3.95,-1.35,1.4,3.95))];s.cam((0,-14.8,5.4),(0,0,1.9),45);s.render('f2-hos2',.4)
if W=='tend1': # jediná obálka na stole komisie
    s=S('mesto',**{**PS,'bg':(.004,.004,.008)});s.floor(0,(.012,.012,.022),.35);vecer(s,9,.4);s.area((0,-9,8),(0,0,1.4),5,620,(1,.9,.74),True);dr=s.mat('#7a4d2c',rough=.35,coat=.6);s.box((0,0,1.05),(6.6,2.0,.16),dr,.04);[s.box((q*2.9,0,.5),(.2,1.6,1.0),dr,.03) for q in(-1,1)];s.box((0,-.92,.72),(5.6,.06,.5),dr,.01);s.box((0,3.6,3.4),(14,.2,7.6),s.mat('#1d2f45',rough=.85));[(s.box((x,3.45,3.5),(1.5,.08,2.1),s.mat('#f0e6d2',rough=.6)),s.box((x,3.4,3.5),(1.32,.05,1.92),s.mat('#2b4a80',rough=.4,e=.5)),s.box((x,3.36,3.5),(.05,.03,1.92),s.mat('#f0e6d2')),s.box((x,3.36,3.5),(1.32,.03,.05),s.mat('#f0e6d2'))) for x in(-3.0,0,3.0)]
    for i,x in enumerate((-2.1,-.7,.7,2.1)):osoba(s,(x,1.35,.3),('#2f5bd8','#8b2f4a','#2f6b45','#6b3fa0')[i],1.6,-x*.08,False)
    obalka(s,(0,-.15,1.62),(math.pi/2-.45,0,.05),2.2,'#fff3d6',.35);s.cyl((0,.05,1.18),.55,.1,s.mat('#ffd23e',e=.8),.02,n=40)
    for i,x in enumerate((-2.55,-1.55,1.55,2.55)):s.box((x,-.35,1.15),(.7,.5,.03),s.mat('#c9d3e6',rough=.8),0,(0,0,.1*(i-1.5)));[s.box((x,-.25-j*.09,1.17),(.5,.015,.005),s.mat('#6f7f9c')) for j in range(4)]
    s.cyl((0,-.1,5.3),.7,.55,s.mat('#23669a',rough=.35,coat=.6),.02,n=40,r2=.18);s.sph((0,-.1,5.05),.22,s.mat('#fff0c4',e=6),n=18);s.line([(0,-.1,5.5),(0,-.1,9)],.02,dr);s.point((0,-.5,4.6),170,(1,.86,.6),.25)
    k2=s.mat('#46526a',rough=.6);[(s.box((x,-2.1,.55),(.7,.65,.1),k2,.04),s.box((x,-2.42,1.05),(.7,.09,.85),k2,.04),[s.cyl((x+a,-2.1+b,.27),.035,.54,k2,n=8) for a in(-.28,.28) for b in(-.24,.24)]) for x in(-2.4,-.8,.8,2.4)];s.cam((0,-14.6,6.0),(0,.2,1.9),48);s.render('f2-tend1',.4)
if W=='tend2': # sto obálok, 22 so žltým svetlom
    s=st6();pr=obalka(s,(0,0,-60),(0,0,0),1,'#c9d3e6');pz=obalka(s,(0,3,-60),(0,0,0),1,'#ffc23a',.9);k0=pr.scale.x if hasattr(pr,'scale') else 1
    for i in range(100):x=(i%10-4.5)*.8;y=3.0-(i//10)*.72;ok=i<22;s.copy(pz if ok else pr,(x,y,.16+(.12 if ok else 0)),(.55 if ok else .42,0,rnd.uniform(-.05,.05)),(.78,)*3)
    [s.point((x,2.0,1.4),12,(1,.75,.3),.2) for x in(-2.5,0,2.5)];s.cam((0,-13.6,11.2),(0,-.35,0),54);s.render('f2-tend2',.35)
LUB=('Ľubá','Ľubeľa','Ľubica','Ľubietová','Ľubiša','Ľubochňa','Ľuboreč','Ľuboriečka','Ľubotice','Ľubotín','Ľubovec')
if W=='lub1': # srdce nad dedinou
    s=S('mesto',**PN);f=lambda x,y:max(0,y-5.5)**1.2*.4*(1+.15*math.sin(x*.8));krajina6(s,f,'#2f6f45',950);D=domy(s);k=kostol(s,False);k.location=(0,3.6,0);k.scale=(1.05,)*3;rad_domov(s,D,((-4.0,1.6),(-2.8,2.8),(-1.6,2.0),(1.7,2.0),(2.8,2.8),(4.0,1.6)),1.2,f,12);s.poly([(-.8,-9),(.8,-9),(.7,2.6),(-.7,2.6)],-.1,.03,s.mat('#6b7894',rough=.8));sr=s.mat('#ff2f55',rough=.6,e=.6);srdce(s,(0,1.2,4.35),1.25,sr,.35);[srdce(s,(x,y,z),.22+.06*(abs(x)>3),s.mat('#ff7aa0',e=1.0),.14) for x,y,z in((-2.6,1.5,4.3),(2.5,1.6,4.5),(-3.5,2.2,5.1),(3.4,2.2,5.2),(-1.9,1,3.2),(2.0,1,3.3))]
    tabulka(s,'Ľubá',-2.35,-1.7,1.0,.6,-.1);tabulka(s,'Ľubica',2.35,-1.7,1.0,.6,.1);osoba(s,(-.42,-1.9,.03),'#1f7ae0',1.5,-.25,False);osoba(s,(.42,-1.9,.03),'#e0457b',1.45,.25,False);srdce(s,(0,-2.0,2.05),.2,sr,.12);s.point((0,2.6,3.2),40,(1,.35,.45),.4);s.point((0,-3.4,2.0),30,(1,.86,.7),.3)
    les(s,f,lambda x,y:y>5.6 or abs(x)>5.2 and y>0,320,-12,12,0,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-15.6,5.8),(0,.1,2.4),46);s.render('f2-lub1',.5)
if W=='lub2': # jedenásť tabúľ
    s=S('mesto',**PN);f=lambda x,y:max(0,y-6.5)**1.2*.4;krajina6(s,f,'#2f6f45',1000);sr=s.mat('#ff2f55',rough=.2,coat=1,e=.6)
    for i,t in enumerate(LUB):r=i//2;x=(-1.95,1.95)[i%2] if i<10 else 0;y=4.2-r*1.55;tabulka(s,t,x,y,.72,.5,(.06,-.06)[i%2] if i<10 else 0,3.3)
    [srdce(s,(x,y,z),q,sr,.1) for x,y,z,q in((0,4.0,1.0,.2),(0,2.4,1.0,.17),(0,.9,1.0,.2),(0,-.7,1.0,.17),(0,-2.2,.95,.2))];[osoba(s,(x,-3.9,0),c,1.15,math.pi+x*.1,False) for x,c in((-3.0,'#1f7ae0'),(-2.35,'#e0457b'),(2.5,'#ffb52e'))]
    les(s,f,lambda x,y:y>6 or abs(x)>5.2 and y>-3,300,-12,12,-3,15,(1,1.8),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-14.2,10.6),(0,.45,.5),46);s.render('f2-lub2',.35)
if W=='str1': # študenti pred strednou školou
    s=S('mesto',**PN);f=lambda x,y:max(0,y-7)**1.2*.3;krajina6(s,f,'#2f6f45',1000);s.poly([(-5,-9),(5,-9),(5,1.8),(-5,1.8)],-.1,.03,s.mat('#5b6880',rough=.8));b=s.mat('#8fb6d8',rough=.6);sk=s.mat('#ffcf7a',e=1.8);r=s.mat('#f4f7fb',rough=.4);k=s.mat('#26364a',rough=.5);s.box((0,3.6,1.9),(7.6,2.0,3.8),b,.04);s.box((0,3.6,3.86),(7.9,2.2,.16),k,.02)
    for z in(1.0,2.05,3.1):s.box((0,2.58,z),(7.2,.05,.62),r);[s.box((x,2.55,z),(.6,.05,.5),sk) for x in np.arange(-3.25,3.4,.72) if not(z<1.5 and abs(x)<1.1)]
    s.box((0,2.3,.75),(2.0,.8,1.5),r,.04);s.box((0,1.88,.65),(1.4,.05,1.2),sk);s.box((0,1.84,1.78),(3.3,.08,.56),s.mat('#1d3a6b',rough=.4),.03);napis(s,'STREDNÁ ŠKOLA',(0,1.77,1.78),.36,s.mat('#ffffff',e=1.0),h=.02);s.point((0,.9,1.0),35,(1,.8,.5),.3)
    for i,(x,y) in enumerate(((-3.6,-.2),(-2.9,-.7),(-1.9,.3),(-1.2,-1.0),(-.3,-.2),(.6,-.9),(1.5,.2),(2.3,-.8),(3.1,-.1),(3.7,-.9),(-2.3,-2.0),(0,-2.2),(2.0,-2.1))):
        ot=math.pi+rnd.uniform(-.5,.5);osoba(s,(x,y,.03),C6[i%6],1.35,ot,False);s.box((x+.0,y-.2,.03+.72),(.32,.18,.42),s.mat(C6[(i+3)%6],rough=.6),.06,(0,0,ot))
    T=listnac(s);[s.copy(T[i],(x,y,0),None,(1.9,)*3) for i,(x,y) in enumerate(((-4.7,1.6),(4.7,1.5),(-4.9,-1.4),(4.9,-1.6)))];les(s,f,lambda x,y:y>6.4,200,-12,12,6,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-15.6,6.8),(0,.3,1.7),47);s.render('f2-str1',.45)
if W=='str2': # autobus so študentmi medzi dedinou a mestom
    s=S('mesto',**PN);f=lambda x,y:max(0,y-5.5)**1.2*.4;krajina6(s,f,'#2f6f45',1000);s.poly([(-14,-1.9),(14,-1.9),(14,.5),(-14,.5)],-.1,.03,s.mat('#39445a',rough=.85));[s.box((x,-.7,.04),(.7,.08,.01),s.mat('#f4f7fb',e=.4)) for x in np.arange(-6.5,7,1.4)];c=s.mat('#e5484d',rough=.25,coat=.8);w=s.mat('#ffdc9a',e=1.2);k=s.mat('#15181f',rough=.5);X,Y=-.1,-.6
    s.box((X,Y,1.15),(5.0,1.35,1.75),c,.14);s.box((X,Y,2.06),(4.7,1.2,.1),s.mat('#f4f7fb',rough=.4),.04);[s.box((X-1.95+i*.78,Y-.69,1.45),(.68,.05,.7),w,.03) for i in range(5)];s.box((X+2.05,Y-.69,1.1),(.62,.05,1.4),w,.03);s.box((X+2.5,Y,1.45),(.06,1.15,.8),w,.02);s.box((X,Y-.69,.62),(5.0,.03,.1),s.mat('#ffffff',e=.3));[s.cyl((X+a,Y+b,.33),.33,.2,k,.03,(math.pi/2,0,0),28) for a in(-1.6,1.45) for b in(-.62,.62)];[s.sph((X+2.52,Y+b,.7),.09,s.mat('#fff4cf',e=7),n=12) for b in(-.45,.45)];[(s.sph((X-1.95+i*.78,Y-.6,1.4),.17,s.mat('#e8b48c',rough=.8),(1,.5,1),16),s.sph((X-1.95+i*.78,Y-.58,1.5),.18,s.mat('#3a2418',rough=.9),(1,.5,.75),16)) for i in range(5)]
    D=domy(s);rad_domov(s,D,((-4.2,2.2),(-2.9,3.0),(-1.6,2.3)),1.2,f,12);B=budovy(s,(1.3,1.9,1.0,1.5,2.2));[s.copy(B[i%5],(1.3+i*.68,2.6+.5*(i%2),0),None,(1.25,)*3) for i in range(5)];z_=s.mat('#1f7ae0',rough=.4);s.cyl((-3.6,-2.35,.9),.04,1.8,s.mat('#a9b4c2',metal=.8),n=10);s.box((-3.6,-2.38,1.75),(.62,.06,.5),z_,.04);napis(s,'BUS',(-3.6,-2.43,1.75),.24,s.mat('#ffffff',e=1.0))
    for i,x in enumerate((-2.8,-2.1,-1.35)):osoba(s,(x,-2.6,0),C6[i],1.3,math.pi+rnd.uniform(-.4,.4),False);s.box((x,-2.8,.68),(.3,.17,.4),s.mat(C6[i+3],rough=.6),.06)
    les(s,f,lambda x,y:y>5 or abs(x)>5.4 and y>1.2,300,-12,12,1,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15);s.cam((0,-15.6,5.8),(0,.2,1.7),50);s.render('f2-str2',.45)
