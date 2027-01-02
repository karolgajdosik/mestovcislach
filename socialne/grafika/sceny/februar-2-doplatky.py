"""Scény Doplatkov na 15. až 28. februára 2027: python3 februar-2-doplatky.py <názov> (náhľad PCT=35).
Videá (1080 × 1920): spt zav fir gyn kod dor cuk ped ret ind pra sle gen ana j06 hem obl nch srd pla dne akc
Príspevky (1080 × 1350): otr1 otr2 skr1 skr2 bar1 bar2 pan1 pan2 die1 die2 nef1 nef2 psy1 psy2 pre1 pre2 dks1 dks2 reg1 reg2 inh1 inh2 lup1 lup2 inf1 inf2 zri1 zri2"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('februar-1-doplatky')).items() if not k.startswith('__')})
rnd.seed(83);UN=lambda:DD()['february2'];OD=lambda k:DD()['odbory'][k];C15=lambda s,z=2.15,f=36,y=4.6:s.cam((0,-15,y),(0,.2,z),f)
def ud(s,a,b,r1,r2,m,n=32):d=Vector(b)-Vector(a);o=s.cyl(tuple((Vector(a)+Vector(b))/2),r1,d.length,m,.015,n=n,r2=r2);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
def otaznik(s,p,v,c='#ffd23e'):napis(s,'?',p,v,s.mat(c,e=2))
def stopky(s,p,R,c='#ff8a3c',u=2.2):
    x,y,z=p;k=s.mat(KV,metal=.85,rough=.18);s.cyl(p,R,.4,s.mat(c,rough=.25,coat=1),.08,RX,72);s.tor((x,y-.2,z),R*.93,.075,k,RX);s.cyl((x,y-.2,z),R*.86,.06,s.mat('#fbfdff',rough=.4,e=.12),0,RX,72)
    for i in range(12):a=i*math.pi/6;s.box((x+R*.72*math.sin(a),y-.25,z+R*.72*math.cos(a)),(.06 if i%3 else .1,.03,.16 if i%3 else .26),s.mat('#26364a'),0,(0,a,0))
    s.poly([(R*.8*0,0)]+[(R*.62*math.sin(a),R*.62*math.cos(a)) for a in np.linspace(0,u,24)],-.01,.01,s.mat('#ffb52e',e=.6)).__setattr__('rotation_euler',RX);bpy.context.collection.objects[-1].location=(x,y-.245,z)
    s.line([(x,y-.29,z),(x+R*.62*math.sin(u),y-.29,z+R*.62*math.cos(u))],.045,s.mat('#e02a3a',e=.6));s.sph((x,y-.29,z),.1,s.mat('#e02a3a'),n=16);s.cyl((x,y,z+R+.2),.13,.4,k,.02,n=24);s.cyl((x,y,z+R+.5),.26,.24,s.mat(c,rough=.3,coat=1),.05,n=28)
    for q in(-1,1):o=s.cyl((x+q*R*.72,y,z+R*.82),.11,.34,k,.03,(0,q*.72,0),20)
def zavazie(s,p,k,c):x,y,z=p;[s.cyl((x+q*.36*k,y,z),.24*k,.16*k,s.mat(c,rough=.35,coat=.4),.03,(0,math.pi/2,0),28) for q in(-1,1)];s.cyl(p,.06*k,.8*k,s.mat(KV,metal=.8,rough=.2),0,(0,math.pi/2,0),14)
def koleso(s,c):
    """Záchranné koleso, ležiace"""
    R,r=.26,.095;b=s.mat('#fbfdff',rough=.35,coat=.4,e=.1);a=s.mat(c,rough=.3,coat=.5,e=.45);o=[s.tor((0,0,.12),R,r,b)]+[s.line([(R*math.cos(t),R*math.sin(t),.12) for t in np.linspace(q*math.pi/2-.32,q*math.pi/2+.32,9)],r*1.06,a) for q in range(4)]
    for x in o[1:]:_deselect();x.select_set(True);bpy.context.view_layer.objects.active=x;bpy.ops.object.convert(target='MESH')
    e=spoj(s,o);schovaj(e);return e
hviezda=import_module('n1').hviezda
def _deselect():bpy.ops.object.select_all(action='DESELECT')
def ruksak(s,c,d):
    m=s.mat(c,rough=.55,coat=.2,e=.12);h=s.mat(d,rough=.5,e=.15);e=spoj(s,[s.box((0,0,.3),(.42,.26,.56),m,.11),s.box((0,-.16,.18),(.3,.13,.24),h,.05),s.box((0,-.02,.52),(.4,.3,.1),h,.05),s.tor((0,0,.61),.07,.02,h,RX),s.box((0,-.23,.25),(.16,.015,.025),s.mat('#ffe9a8',e=1),0)]+[s.box((q*.24,-.02,.22),(.09,.2,.24),h,.04) for q in(-1,1)]);schovaj(e);return e
def macko(s,c='#c98a4f'):
    h=s.mat(c,rough=.85,e=.12);b=s.mat('#f2dcb8',rough=.8,e=.1);t=s.mat('#2a1a12');e=spoj(s,[s.sph((0,0,.2),.2,h,(1,.85,1),18),s.sph((0,-.13,.19),.12,b,(1,.5,1.05),14),s.sph((0,-.02,.48),.17,h,n=20),s.sph((0,-.17,.44),.075,b,(1.1,.8,.85),12),s.sph((0,-.235,.46),.025,t,n=8)]+[s.sph((q*.13,0,.62),.065,h,n=12) for q in(-1,1)]+[s.sph((q*.065,-.16,.52),.02,t,n=8) for q in(-1,1)]+[s.sph((q*.2,-.07,.25),.075,h,(1,1,1.5),12) for q in(-1,1)]+[s.sph((q*.12,-.17,.07),.085,h,(1,1.3,1),12) for q in(-1,1)]);schovaj(e);return e
def oblicka(s,c='#c8344a',k=1):
    """Oblička s cievami, vydutá strana vpravo"""
    P=[(.55*math.cos(t)*(1-.42*math.exp(-((t if t<math.pi else t-2*math.pi)/.55)**2))-.05,.86*math.sin(t)) for t in np.linspace(0,2*math.pi,60,endpoint=False)];m=s.mat(c,rough=.22,coat=1,e=.25)
    a=s.poly(P,-.1,.1,m,.2);_deselect();a.select_set(True);bpy.context.view_layer.objects.active=a;bpy.ops.object.convert(target='MESH');a.rotation_euler=RX
    L=[]
    for z,cc,dz in((.1,'#ff4a4a',.16),(-.04,'#3a6bff',.02),(-.18,'#ffd27a',-.75)):l=s.line([(.2,0,z),(.5,0,z),(.78,0,z+dz*.45),(.88,0,z+dz)],.07,s.mat(cc,rough=.3,e=.5),typ='NURBS');_deselect();l.select_set(True);bpy.context.view_layer.objects.active=l;bpy.ops.object.convert(target='MESH');L.append(l)
    _deselect();a.select_set(True);bpy.context.view_layer.objects.active=a;bpy.ops.object.transform_apply(location=False,rotation=True,scale=False);e=spoj(s,[a]+L);e.scale=(k,)*3;return e
def lupa3(s,p,R,rot=(0,0,0),c='#1c2a3a'):
    k=s.mat(KV,metal=.85,rough=.15);e=spoj(s,[s.tor((0,0,0),R,R*.09,k,RX),s.cyl((0,0,0),R*.96,.03,s.mat('#bfeaff',rough=.3,alpha=.03),0,RX,56),s.cyl((0,0,-R*1.2),R*.1,R*.35,k,0,n=24),s.cyl((0,0,-R*1.95),R*.14,R*1.2,s.mat(c,rough=.35,coat=.6),.04,n=28)]);e.location=p;e.rotation_euler=rot;return e
def tableta(s,p,k,c,rot=(0,0,0)):e=spoj(s,[s.cyl((0,0,0),.5,.2,s.mat(c,rough=.35,coat=.5,e=.12),.07,n=48),s.box((0,0,.1),(.86,.045,.02),s.mat('#8a97a5',rough=.6))]);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def krajmapa(s,D,L,top=1.75,z0=.2):
    """Výška kraja = počet, vráti {kraj: (x, y, výška)}"""
    M=max(D.values());O={}
    for k in G['kraje']:
        n=k['n'].replace(' kraj','');v=D[n];h=z0+top*v/M;c='#'+''.join('%02x'%int(q) for q in[np.interp(v/M,np.linspace(min(D.values())/M,1,len(L)),[int(b[1+2*i:3+2*i],16) for b in L]) for i in range(3)]);m=s.mat(c,rough=.35,coat=.4,e=.12);P=[]
        for r in k['r']:p=okraj(r);s.poly(p,0,h,m,.01);s.line([(x,y,h+.012) for x,y in p],.013,s.mat('#eaffff',e=1.0),True);P=max(P,p,key=len)
        a=sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))/2;cx=sum((P[i-1][0]+P[i][0])*(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1]) for i in range(len(P)))/6/a;cy=sum((P[i-1][1]+P[i][1])*(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1]) for i in range(len(P)))/6/a;s.an(n,(cx,cy,h));O[n]=(cx,cy,h)
    return O
def MAPA(k,D,veci,vel,dz,st,hr,glow,pocet,cam=((0,-12.8,11.6),(0,-.1,.15),29.4),f=None,svetlo=None):
    s=S('doplatky',**R);n=mapa_t(s,D['mesta'],veci(s),vel,dz,he=.6,st=st,hranice=hr);assert n==pocet==D['pocet'],n
    if svetlo:
        for g,p,(la,lo) in D['mesta'][:22]:x,y=xy(la,lo);s.point((x,y-.5,vyska(la,lo)+.8),svetlo[0],svetlo[1],.05)
    if f:f(s)
    s.cam(*cam);s.render(k,glow)
# ---- videá
if W=='spt': # obrie stopky, bežkyňa s ovinutým členkom a lekár
    s=S('doplatky',**RS);studio(s,.85,840);z=stupen(s,0,.8,.4,'#ff8a3c',1.55);stopky(s,(0,.8,z+1.85),1.45);[s.line([(-6,y,.02),(6,y,.02)],.022,s.mat('#ff8a3c',e=1.6)) for y in(-.4,-1.2,-2.0)]
    osoba(s,(-2.45,-.8,0),'#1f7ae0',2.05,.35,False);s.cyl((-2.6,-.86,.3),.17,.3,s.mat('#ffffff',rough=.8,e=.25),.05,n=24);doktor(s,(2.45,-.8,0),2.15,-.35,'#ffffff');bezec(s,-.75,-1.7,.02,1.25,'#c8102e');zavazie(s,(1.1,-2.2,.26),1.05,'#8b5cf6')
    b=s.mat('#ff7a1c',rough=.6);s.sph((2.2,-2.3,.38),.38,b,n=36);[s.tor((2.2,-2.3,.38),.383,.013,s.mat('#1a1410'),r) for r in((0,0,0),RX,(0,math.pi/2,.5))];C15(s,2.2);s.render('d15-spt',.45)
if W=='zav': # záchranné koleso v každom meste, väčšie = viac ambulancií
    MAPA('d15-zav',OD('zavislosti'),lambda s:[koleso(s,c) for c in('#ff5a3c','#ff8a3c','#ff3b5f')],lambda p:.95+.32*math.sqrt(p-1),.3,[(90,'#0f3a52'),(600,'#155067'),(1500,'#3f7f95'),(2300,'#a9d5e2')],'#7fe3ff',.45,23,svetlo=(4,(1,.7,.5)))
if W=='fir': # továreň s vlajkou, z nej ide pás krabičiek
    s=S('doplatky',**RN);vecer(s,9,.5);s.area((0,-8,8),(0,1,1.8),5,620,(1,.92,.8),True);s.poly([(-15,-12),(15,-12),(15,12),(-15,12)],-.1,0,s.mat('#23483c',rough=.7));T_=s.mat('#e9ddc6',rough=.8);st=s.mat('#2f7f78',rough=.5);w=s.mat('#ffd98a',e=2.4)
    s.box((0,2.4,1.5),(5.4,2.2,3.0),T_,.04)
    for i in range(3):o=s.poly([(-.9,0),(.9,0),(.9,1.0)],-1.1,1.1,st,.02);o.rotation_euler=RX;o.location=(-1.8+i*1.8,2.4,3.0)
    for i in range(5):
        for j in range(2):s.box((-2.1+i*1.05,1.28,1.25+j*.95),(.7,.05,.6),w,.02);s.box((-2.1+i*1.05,1.25,1.25+j*.95),(.05,.05,.6),T_)
    for x,h in((-2.0,5.4),(-1.2,4.8)):s.cyl((x,3.0,h/2),.26,h,s.mat('#c65a3c',rough=.7),.02,n=32,r2=.2);[s.cyl((x,3.0,h-.3-q*.55),.235,.16,s.mat('#fbfdff',rough=.6),0,n=32) for q in range(2)];[s.sph((x+.15+q*.3,3.0,h+.35+q*.42),.24+.1*q,s.mat('#e8f1f5',rough=1,alpha=.5),n=18) for q in range(3)]
    kv=s.mat(KV,metal=.8,rough=.25);s.cyl((2.15,1.0,2.5),.05,5.0,kv,n=16)
    for i,c in enumerate(('#fbfdff','#1f56c8','#e01f34')):s.box((2.95,1.0,4.65-i*.33),(1.5,.03,.33),s.mat(c,rough=.6,e=.3))
    o=s.poly([(-.2,.24),(.2,.24),(.2,-.05),(0,-.28),(-.2,-.05)],-.02,.02,s.mat('#e01f34',e=.3),.02);o.rotation_euler=RX;o.location=(2.62,.96,4.33);v=s.mat('#ffffff',e=.8);s.box((2.62,.92,4.34),(.04,.02,.36),v);s.box((2.62,.92,4.42),(.18,.02,.04),v);s.box((2.62,.92,4.32),(.26,.02,.04),v)
    s.box((0,-.6,.55),(7.6,1.1,.16),s.mat('#26364a',rough=.4),.05);[s.cyl((-3.6+i*.6,-1.12,.55),.1,.1,kv,0,RX,18) for i in range(13)];[s.cyl((x,-.6,.25),.08,.5,kv,n=14) for x in(-3.2,-1,1.2,3.2)];K=[balik(s,c) for c in C7];schovaj(*K);[s.copy(K[i%7],(-2.95+i*1.16,-.6,.95),(0,0,rnd.uniform(-.08,.08)),(1.1,)*3) for i in range(6)]
    osoba(s,(-2.0,-2.1,0),'#ff8a3c',1.85,math.pi-.5,False);doktor(s,(2.0,-2.1,0),1.95,math.pi+.5);s.cam((0,-15,4.9),(0,.3,2.35),35);s.render('d15-fir',.45)
if W=='gyn': # žiariaci znak ženy v kvetoch, dievča a lekárka
    s=S('doplatky',**RS);studio(s,.8,800);z=stupen(s,0,.7,.4,'#ff8fc0',1.7);m=s.mat('#ff5fa5',rough=.2,coat=1,e=1.1);X=0;s.tor((X,.7,z+2.75),1.0,.2,m,RX);s.cyl((X,.7,z+.95),.2,1.8,m,.05,n=36);s.cyl((X,.7,z+1.0),.2,1.4,m,.05,(0,math.pi/2,0),36);srdce3(s,(X,.6,z+2.7),.5,'#ffd1e6')
    for i in range(26):
        a=rnd.uniform(math.pi*.95,math.pi*2.05);r=rnd.uniform(1.25,1.75);kvet(s,(r*math.cos(a),.7+r*math.sin(a)*.75,z+rnd.uniform(.02,.12)),rnd.uniform(.3,.5),('#ff8fc0','#ffd23e','#c79bff','#ffffff')[i%4])
    osoba(s,(-2.5,-.7,0),'#ffb52e',1.95,.35,False);doktor(s,(2.5,-.7,0),2.05,-.35,'#ffb0d0');s.point((0,-1.6,z+2.6),30,(1,.55,.75),.3);C15(s,2.2);s.render('d15-gyn',.45)
if W=='kod': # veľká krabička, lupa nad kódom
    s=S('doplatky',**RS);studio(s,.85,860);z=stupen(s,0,.7,.4,'#2dffa6',2.1);b=s.mat('#fbfaf5',rough=.5,coat=.3);X,Y,Z=0,.7,z+1.75;s.box((X,Y,Z),(3.5,1.1,3.3),b,.08);s.box((X,Y,Z+1.22),(3.52,1.12,.55),s.mat('#17a377',rough=.35,coat=.6),.06);s.cross((X-1.25,Y-.58,Z+1.22),.17,s.mat('#ffffff',e=1),h=.03,up=True);napis(s,'KARTA LIEKU',(X+.3,Y-.58,Z+1.22),.33,s.mat('#ffffff',e=.8))
    [s.box((X-.35,Y-.56,Z+.6-i*.26),(2.3-.5*i,.02,.1),s.mat('#c3ccd2')) for i in range(2)];s.box((X,Y-.565,Z-.75),(2.9,.02,1.2),s.mat('#e4f7ee',rough=.6));napis(s,'ŠÚKL',(X+.1,Y-.585,Z-.45),.4,s.mat('#0f7a56'));napis(s,'0000X',(X,Y-.585,Z-1.03),.62,s.mat('#0b2a22'))
    lupa3(s,(.15,-.55,Z-.72),1.12,(0,-.62,0),'#8a4a2a');s.point((.1,-1.9,Z-.4),26,(.7,1,.85),.3);osoba(s,(-2.65,-1.0,0),'#c8102e',1.85,.5,False);doktor(s,(2.75,-1.0,0),1.95,-.5);C15(s,2.25);s.render('d15-kod',.4)
if W=='dor': # školský ruksak v každom meste
    MAPA('d15-dor',OD('dorast'),lambda s:[ruksak(s,c,d) for c,d in(('#ff5f8f','#ffd23e'),('#1f8fff','#8fe3ff'),('#ffb400','#ff6a3c'),('#8b5cf6','#ffb0e0'),('#22c48a','#eaffd0'))],lambda p:.48+.17*math.sqrt(p),0,[(90,'#2a3f6a'),(600,'#3a5284'),(1500,'#6f86b4'),(2300,'#c8d5ee')],'#ffd27a',.35,156)
if W=='cuk': # veža z kociek cukru a kvapka krvi
    s=S('doplatky',**RS);studio(s,.85,820);z=stupen(s,-.35,.6,.4,'#38c8ff',1.75);m=s.mat('#fbfdff',rough=.65,e=.12);n=0
    for j,(a,b) in enumerate(((4,3),(3,3),(3,2),(2,2),(2,1),(1,1))):
        for i in range(a):
            for q in range(b):s.box((-.35+(i-(a-1)/2)*.62+rnd.uniform(-.03,.03),.6+(q-(b-1)/2)*.62,z+.3+j*.6),(.56,.56,.56),m,.06,(0,0,rnd.uniform(-.12,.12)));n+=1
    g=s.mat('#ffffff',rough=.4,e=.5);[s.box((rnd.uniform(-3,3),rnd.uniform(-2.6,-.8),.03),(.05,.05,.05),g,0,(rnd.random(),rnd.random(),0)) for _ in range(90)];r=s.mat('#e01f34',rough=.08,coat=1,e=.35);s.sph((1.75,-.1,1.05),.62,r,n=40);s.cyl((1.75,-.1,1.85),.51,1.15,r,0,n=44,r2=.02);lupa3(s,(1.75,-1.0,1.25),.82,(0,-.5,0),'#1f7ae0')
    senior(s,(-2.6,-1.0,0),'#8b5cf6',1.95,.4);doktor(s,(2.9,-1.3,0),1.9,-.45);C15(s,2.2);s.render('d15-cuk',.4)
if W=='ped': # macko v každom meste, kde nemocnica lieči deti
    MAPA('d15-ped',UN()['pediatria'],lambda s:[macko(s,c) for c in('#c98a4f','#e0a868','#a86a3c','#f0c890')],lambda p:.92+.22*(p-1),0,[(90,'#1f5a4a'),(600,'#2a6f5a'),(1500,'#5f9a86'),(2300,'#c2e2d6')],'#ffe08a',.35,52)
if W=='ret': # sklenená kapsula, guľôčky z nej vypadávajú po jednej na schody
    s=S('doplatky',**RS);studio(s,.8,800);Z=3.9;g=s.mat('#dff3ff',rough=.04,alpha=.2,coat=1);X=-1.15;s.cyl((X,.5,Z),.85,1.5,g,0,n=56);s.sph((X,.5,Z+.75),.85,s.mat('#8b5cf6',rough=.15,coat=1,e=.35,alpha=.9),n=44);s.sph((X,.5,Z-.75),.85,g,n=44);C_=('#ffd23e','#ff6fa5','#2dffa6','#38c8ff');P=[s.sph((0,0,-60),.15,s.mat(c,rough=.2,coat=1,e=.55),n=18) for c in C_];n=0
    while n<95:
        x,y,h=rnd.uniform(-.7,.7),rnd.uniform(-.6,.6),rnd.uniform(-1.35,.7)
        if x*x+y*y+max(0,-h-.75)**2*1.5>.5:continue
        s.copy(P[n%4],(X+x,.5+y,Z+h));n+=1
    sc=s.mat('#2a3f6a',rough=.35,coat=.5);v=s.mat('#8fb8ff',e=1.5)
    for i in range(6):x=-1.6+i*.82;h=1.75-i*.29;s.box((x,.1,h/2),(.8,1.5,h),sc,.04);s.box((x,-.66,h-.03),(.76,.03,.04),v);s.copy(P[i%4],(x,-.15,h+.16),None,(1.1,)*3)
    s.line([(X-.05,.45,Z-1.55),(X-.05,.2,2.4),(-1.6,-.15,2.05)],.012,v);x,y,z_=1.9,.6,3.75;s.cyl((x,y,z_),.95,.22,s.mat('#ff8a3c',rough=.3,coat=.8),.05,RX,64);s.cyl((x,y-.12,z_),.8,.05,s.mat('#fbfdff',rough=.4,e=.15),0,RX,64);[s.box((x+.65*math.sin(i*math.pi/6),y-.16,z_+.65*math.cos(i*math.pi/6)),(.05,.02,.13),s.mat('#26364a'),0,(0,i*math.pi/6,0)) for i in range(12)]
    s.line([(x,y-.18,z_),(x,y-.18,z_+.55)],.035,s.mat('#26364a'));s.line([(x,y-.18,z_),(x+.38,y-.18,z_-.1)],.045,s.mat('#26364a'));osoba(s,(-2.75,-1.3,0),'#c8102e',1.75,.6,False);doktor(s,(3.05,-1.3,0),1.8,-.5);C15(s,2.45,35);s.render('d15-ret',.45)
def zamok(s,p,k,c='#ffb52e'):m=s.mat(c,metal=.6,rough=.22,e=.25);x,y,z=p;s.box((x,y,z),(.42*k,.16*k,.34*k),m,.04);s.line([(x-.13*k,y,z+.15*k),(x-.13*k,y,z+.33*k),(x,y,z+.44*k),(x+.13*k,y,z+.33*k),(x+.13*k,y,z+.15*k)],.04*k,s.mat(KV,metal=.9,rough=.15),typ='NURBS');s.cyl((x,y-.09*k,z+.02*k),.05*k,.03,s.mat('#1a1410'),0,RX,16)
if W=='ind': # regál: polovica balení má zámok
    s=S('doplatky',**R);stena6(s,'#274a63','#3d4d58',680);dr=s.mat('#9a6a3f',rough=.5,coat=.4);K=[balik(s,c) for c in C7];schovaj(*K);s.box((0,1.4,2.75),(6.3,.1,5.2),s.mat('#17303c',rough=.7),.03);[s.box((0,1.0,.3+j*1.24),(6.3,.9,.1),dr,.02) for j in range(5)];[s.box((q*3.15,1.0,2.75),(.12,.9,5.2),dr,.02) for q in(-1,1)];n=0
    for j in range(4):
        for i in range(4):
            x=(i-1.5)*1.45;z=.35+j*1.24+.37;s.copy(K[(i+j*3)%7],(x,.9,z),(0,0,rnd.uniform(-.06,.06)),(1.22,1,1.12))
            if (i+j)%2:zamok(s,(x+.12,.38,z-.1),.95);n+=1
    assert n==8;osoba(s,(-1.5,-3.0,0),'#c8102e',1.75,math.pi-.35,False);doktor(s,(1.5,-3.0,0),1.85,math.pi+.35);bez_odleskov();s.cam((0,-15,4.9),(0,.3,2.5),28.8);s.render('d15-ind',.45)
def prilba(s,p,k,c='#ffc21a'):m=s.mat(c,rough=.25,coat=1,e=.12);x,y,z=p;s.sph((x,y,z),1*k,m,(1,1.15,.82),48);s.cyl((x,y,z-.05*k),1.22*k,.1*k,m,.04,n=64);s.box((x,y-.1*k,z+.62*k),(.26*k,1.5*k,.5*k),m,.1);s.box((x,y-1.12*k,z+.28*k),(.34*k,.05,.26*k),s.mat('#ffffff',e=.5),.03,(-.35,0,0))
if W=='pra': # ochranná prilba, ozubené kolesá, robotník a lekár
    s=S('doplatky',**RS);studio(s,.85,840);z=stupen(s,0,.7,.4,'#ffc21a',1.75);s.cyl((0,.7,z+.35),1.35,.7,s.mat('#26364a',rough=.4,coat=.4),.05,n=64);prilba(s,(0,.7,z+.95),1.25);kv=s.mat(KV,metal=.8,rough=.25)
    def ozub(x,y,zz,R,n,c,f=0):
        P=[]
        for i in range(n):
            for d,r in((-.3,.84),(-.18,1),(.18,1),(.3,.84)):a=(i+d)*2*math.pi/n+f;P.append((R*r*math.cos(a),R*r*math.sin(a)))
        o=s.poly(P,-.12,.12,s.mat(c,metal=.65,rough=.28,e=.05),.02);o.rotation_euler=RX;o.location=(x,y,zz);s.cyl((x,y-.16,zz),R*.36,.1,s.mat('#132a2c',rough=.4),.02,RX,36)
    ozub(-1.75,1.9,4.1,.95,12,'#38c8ff');ozub(-.42,1.9,4.95,.72,9,'#ff8a3c',.2);ozub(1.75,1.9,4.2,1.05,13,'#2dc48a')
    osoba(s,(-2.5,-.8,0),'#ff8a3c',2.05,.35,False);o=s.mat('#ffc21a',rough=.3,coat=.8,e=.2);s.sph((-2.5,-.8,2.02),.31,o,(1,1.1,.8),24);s.cyl((-2.5,-.84,1.98),.38,.04,o,n=32);[s.box((-2.5,-.8,h),(.62,.5,.07),s.mat('#eaff6a',e=1),.02) for h in(1.05,)];doktor(s,(2.5,-.8,0),2.15,-.35)
    k=s.mat('#e02a3a',rough=.4,coat=.5);s.box((-.95,-1.9,.3),(1.1,.55,.45),k,.05);s.box((-.95,-1.9,.56),(1.14,.59,.1),s.mat('#1c2230'),.03);s.tor((-.95,-1.9,.68),.2,.04,kv,RX);C15(s,2.25,31);s.render('d15-pra',.45)
if W=='sle': # hrubé črevo a malý červený prívesok
    s=S('doplatky',**RS);studio(s,.8,820);z=stupen(s,0,.6,.4,'#ff8f8f',2.0)-.3;m=s.mat('#f2a08a',rough=.25,coat=.9,e=.12);Y=.5;P=[];pts=[(-1.35,.9),(-1.45,1.7),(-1.35,2.7),(-1.0,3.35),(0,3.15),(1.0,3.4),(1.4,2.7),(1.45,1.7),(1.1,.95),(.45,.95),(.15,.45)];cu=[]
    for (a,b),(c,d) in zip(pts,pts[1:]):n=max(2,int(math.hypot(c-a,d-b)/.27));cu+=[(a+(c-a)*i/n,b+(d-b)*i/n) for i in range(n)]
    [s.sph((x,Y,z+h+.15),.31 if i<len(cu)-6 else .25,m,n=26) for i,(x,h) in enumerate(cu)];t=s.mat('#ffc6b0',rough=.3,coat=.8,e=.12)
    s.line([(-.85+.35*math.sin(i*1.05)*(1 if i%2 else -1)*1.6+.9,Y-.1,z+1.15+i*.17) for i in range(11)],.17,t,typ='NURBS');r=s.mat('#ff2a3a',rough=.2,coat=1,e=1.5);s.line([(-1.25,Y-.25,z+.75),(-1.0,Y-.45,z+.45),(-.8,Y-.5,z+.62),(-.6,Y-.5,z+.4)],.12,r,typ='NURBS');s.sph((-.6,Y-.5,z+.4),.12,r,n=16);s.tor((-.93,Y-.75,z+.55),.55,.035,s.mat('#ffe14d',e=3),RX);s.point((-.9,-1.4,z+.7),22,(1,.3,.25),.2)
    osoba(s,(-2.75,-1.0,0),'#1f7ae0',1.85,.4,False);doktor(s,(2.7,-1.0,0),2.0,-.4,'#23b39a');C15(s,2.25);s.render('d15-sle',.45)
if W=='gen': # dve rôzne krabičky, v oboch rovnaká tableta s rovnakou molekulou
    s=S('doplatky',**RS);studio(s,.85,860)
    for q,c,t in((-1,'#1f7ae0','ORIGINÁL'),(1,'#ff8a3c','GENERIKUM')):
        X=q*1.75;z=stupen(s,X,.7,.45,c,1.3);s.box((X,.9,z+1.05),(2.1,.7,1.8),s.mat('#fbfaf5',rough=.5,coat=.3),.06);s.box((X,.9,z+.55),(2.12,.72,.62),s.mat(c,rough=.35,coat=.6),.05);napis(s,t,(X,.52,z+1.38),.36,s.mat('#14303a'));s.cross((X,.52,z+.55),.18,s.mat('#ffffff',e=1),h=.03,up=True);tableta(s,(X,-.45,z+.5),.95,'#7dffc0',(1.15,0,0))
    a=s.mat('#2dffa6',rough=.2,coat=1,e=.9);b=s.mat('#ffffff',rough=.2,e=.6)
    for q in(-1,1):
        P=[(q*1.75+.42*math.cos(i*math.pi/3+.5),.6,3.75+.42*math.sin(i*math.pi/3+.5)) for i in range(6)];[s.sph(p,.14,a,n=20) for p in P];[s.line([P[i-1],P[i]],.045,b) for i in range(6)];s.line([P[0],(P[0][0]+.38,.6,P[0][2]+.25)],.045,b);s.sph((P[0][0]+.38,.6,P[0][2]+.25),.12,s.mat('#ff6fa5',rough=.2,e=.9),n=18)
    [s.box((0,.5,3.67+q*.12),(.5,.06,.08),s.mat('#ffe14d',e=2.4),.02) for q in(0,1.6)];osoba(s,(-.42,-1.9,0),'#c8102e',1.55,math.pi-.2,False);doktor(s,(.42,-1.9,0),1.65,math.pi+.2);C15(s,2.2,37.5);s.render('d15-gen',.45)
if W=='ana': # lekár sa pýta: veľký dotazník a bubliny s otázkami
    s=S('doplatky',**R);stena6(s,'#3a4a7a','#6a5a52',680);okno6(s,-2.7,4.2,1.7,2.1);b=s.mat('#fffdf4',rough=.7,e=.1);s.box((.5,2.2,3.9),(3.5,.12,4.4),s.mat('#8a5a34',rough=.5),.08);s.box((.5,2.1,3.8),(3.2,.05,3.95),b,.03);s.box((.5,2.02,6.0),(1.1,.16,.32),s.mat(KV,metal=.8,rough=.2),.06);napis(s,'ANAMNÉZA',(.5,2.05,5.35),.46,s.mat('#24408f'));g=s.mat('#b9c2cc')
    for i,c in enumerate(('#ff5f7a','#2dc48a','#ffb52e','#8b5cf6')):
        zz=4.6-i*.72;s.sph((-.65,2.0,zz),.2,s.mat(c,rough=.3,e=.4),(1,.4,1),20);[s.box((.75,2.05,zz+.1-q*.2),(2.0-.6*q,.03,.09),g) for q in(0,1)]
    s.box((.2,-.35,.95),(2.5,1.1,.14),s.mat('#b07a45',rough=.45,coat=.4),.04);[s.cyl((x,-.35,.45),.06,.9,s.mat('#5a3a22'),n=14) for x in(-.85,1.25)];doktor(s,(2.3,-.5,0),2.25,-.75);osoba(s,(-2.15,-.8,0),'#1f7ae0',2.15,.75,False);s.box((.35,-.6,1.06),(.6,.45,.04),b,.01,(0,0,.1));pero(s,(.95,-.75,1.35),.42,(0,.5,0))
    bublina(s,2.2,-.7,3.2,1.25,.95,'#ffffff',1);otaznik(s,(2.2,-1.0,3.2),.7,'#1f7ae0');bublina(s,-2.0,-.9,3.1,1.35,.95,'#d8fff0',-1);[s.sph((-2.35+i*.35,-1.2,3.1),.1,s.mat('#17a377',e=.5),n=14) for i in range(3)];bez_odleskov();s.cam((0,-15,4.9),(0,.3,2.75),35);s.render('d15-ana',.4)
if W=='j06': # papier od lekára s kódom, vreckovky, teplomer
    s=S('doplatky',**RS);studio(s,.85,860);z=stupen(s,0,.8,.4,'#38c8ff',1.9);b=s.mat('#fffdf6',rough=.7,e=.08);s.box((0,.8,z+2.15),(3.1,.1,4.0),b,.04,(-.06,0,0));s.box((0,.68,z+3.75),(3.1,.06,.5),s.mat('#1f7ae0',rough=.4,e=.15),.03);g=s.mat('#c3ccd6');[s.box((-.3 if i else 0,.68-.0,z+3.2-i*.3),(2.2-.6*i,.03,.1),g) for i in range(2)];s.box((0,.72,z+1.95),(2.5,.04,1.15),s.mat('#ffe88a',rough=.6,e=.25),.05);napis(s,'J06',(0,.67,z+1.92),1.05,s.mat('#14303a'));[s.box((-.2-.1*i,.78,z+1.0-i*.3),(2.0-.4*i,.03,.1),g) for i in range(2)]
    v=s.mat('#8fd8ff',rough=.5,coat=.4);s.box((-1.05,-1.35,.35),(1.3,.8,.7),v,.06);p=s.mat('#ffffff',rough=.9,e=.25);[s.sph((-1.05+dx,-1.35,.85+dz),r,p,(1,.6,1.2),18) for dx,dz,r in((0,.1,.26),(-.18,.0,.2),(.2,.02,.2),(.05,.32,.16))];[s.sph((x,y,.13),.16,p,(1.1,1,.75),14) for x,y in((.1,-2.2),(.55,-1.9),(-.2,-1.75))]
    t=s.mat('#f4f9fc',rough=.1,coat=1,alpha=.7);ud(s,(1.55,-1.6,.25),(.75,-1.4,1.75),.12,.12,t);ud(s,(1.55,-1.62,.25),(1.05,-1.5,1.2),.05,.05,s.mat('#e01f34',e=1));s.sph((1.58,-1.6,.2),.18,s.mat('#e01f34',rough=.2,e=.8),n=20);osoba(s,(-2.6,-.8,0),'#8b5cf6',1.95,.4,False);s.sph((-2.45,-1.1,1.55),.07,s.mat('#ff4a5a',e=1),n=12);doktor(s,(2.6,-.8,0),2.1,-.4);C15(s,2.3);s.render('d15-j06',.4)
if W=='hem': # skúmavka s červenými krvinkami
    s=S('doplatky',**RS);studio(s,.75,740);z=stupen(s,0,.5,.45,'#ff4a5a',1.4);g=s.mat('#e8f6ff',rough=.03,alpha=.14,coat=1);s.cyl((0,.5,z+2.4),.95,3.6,g,0,n=64);s.sph((0,.5,z+.65),.95,g,(1,1,.6),44);s.tor((0,.5,z+4.2),.97,.06,s.mat('#eaf6ff',rough=.1,alpha=.6),n if 0 else (0,0,0));s.cyl((0,.5,z+4.45),1.03,.55,s.mat('#8b5cf6',rough=.35,coat=.7),.08,n=56)
    r=s.mat('#e01f34',rough=.2,coat=1,e=.45);d=s.mat('#a80f22',rough=.3,e=.25);k=spoj(s,[s.tor((0,0,0),.17,.085,r),s.cyl((0,0,0),.17,.07,d,0,n=28)]);w=s.sph((0,0,-60),.25,s.mat('#eaf2ff',rough=.6,e=.6),n=22);schovaj(k,w);n=0
    for i in range(150):
        a,q,h=rnd.uniform(0,6.28),.7*math.sqrt(rnd.random()),rnd.uniform(.35,3.6);s.copy(w if i%30==7 else k,(q*math.cos(a),.5+q*math.sin(a),z+h),(rnd.uniform(0,3),rnd.uniform(0,3),0))
    for i in range(16):a=i*.39+rnd.uniform(-.1,.1);R_=rnd.uniform(1.5,2.6);s.copy(k,(R_*math.cos(a),1.2,z+2.6+1.8*math.sin(a)),(rnd.uniform(0,3),rnd.uniform(0,3),0),(rnd.uniform(.9,1.5),)*3)
    s.point((0,-1.2,z+2.5),36,(1,.4,.4),.3);osoba(s,(-2.4,-.8,0),'#1f7ae0',2.0,.35,False);doktor(s,(2.4,-.8,0),2.15,-.35);C15(s,2.35,30.5);s.render('d15-hem',.45)
MESTA4=[('Bratislava',48.1486,17.1077),('Banská Bystrica',48.7389,19.131),('Martin',49.0617,18.9196),('Košice',48.7164,21.2611)]
if W=='obl': # veľká oblička v každom zo štyroch miest
    s=S('doplatky',**R);relief(s,he=.65,st=[(90,'#16324a'),(600,'#1f4560'),(1500,'#4f7a90'),(2300,'#b2d3df')],hranice='#ff9fae');o=oblicka(s);schovaj(o)
    for n,la,lo in MESTA4:
        x,y=xy(la,lo);h=vyska(la,lo);k=.66;X=x+(-.42 if n=='Martin' else .42 if n=='Banská Bystrica' else 0);s.copy(o,(X-.1,y,h+.95),(-.35,0,0),(k,)*3);s.cyl((x,y,h+.02),.2,.04,s.mat('#ffd27a',e=2.2),0,n=32);s.tor((x,y,h+.03),.34,.022,s.mat('#ffd27a',e=2.6));s.line([(x,y,h),(X-.1,y,h+.5)],.03,s.mat('#ffd27a',e=1.6));s.point((X,y-1.0,h+1.3),14,(1,.75,.6),.1);s.an(n,(x,y-.1,h))
    mapa_svetla(s);s.cam((0,-12.8,10.6),(0,-.1,.45),25.4);s.render('d15-obl',.45)
if W=='nch': # chrbtica s jednou červenou platničkou, nad ňou mozog
    s=S('doplatky',**RS);studio(s,.8,800);z=stupen(s,0,.6,.4,'#a98bff',1.5);k=s.mat('#f4ecd8',rough=.4,coat=.5,e=.12);d=s.mat('#7fd0ff',rough=.25,coat=.8,e=.4);r=s.mat('#ff2a3a',rough=.2,e=2.2);n=8
    for i in range(n):
        x=.16*math.sin(i*.75);h=z+.32+i*.5;q=1.25-.06*i;s.cyl((x,.6,h),.46*q,.25,k,.06,n=40);[s.line([(x+w*.3*q,.65,h),(x+w*.95*q,.7,h+.06)],.075*q,k) for w in(-1,1)];s.line([(x,.3,h),(x,.05,h-.06)],.08*q,k)
        if i<n-1:s.cyl((x+.05,.6,h+.25),(.42 if i!=2 else .53)*q,.13,r if i==2 else d,.03,n=36)
    m=s.mat('#ff9fc0',rough=.35,e=.35,coat=.7);T_=z+.3+n*.5+.12
    for q in(-1,1):
        for i in range(40):t=math.acos(1-2*(i+.5)/40);a=i*2.4;s.sph((q*.33+.4*math.sin(t)*math.cos(a)*.8,.6+.6*math.sin(t)*math.sin(a),T_+.42*math.cos(t)),.15,m,n=12)
    s.tor((.16*math.sin(1.5)+.05,.0,z+.32+2*.5+.25),.82,.035,s.mat('#ffe14d',e=2.8),RX);s.point((0,-1.3,z+1.3),24,(1,.4,.35),.2)
    osoba(s,(-2.45,-.8,0),'#ffb52e',2.0,.35,False);doktor(s,(2.65,-.6,0),2.15,-.35,'#23b39a');C15(s,2.35,30.5);s.render('d15-nch',.45)
if W=='srd': # srdce na podstavci v troch mestách, spája ich krivka tepu
    s=S('doplatky',**R);D=UN()['srdce'];assert D['pocet']==6 and D['miest']==3;relief(s,he=.65,st=[(90,'#2a1f3f'),(600,'#3a2c55'),(1500,'#6a5a88'),(2300,'#cbbfe0')],hranice='#ff7f95');P=[]
    for n,p,(la,lo) in sorted(D['mesta'],key=lambda q:q[2][1]):x,y=xy(la,lo);h=vyska(la,lo);s.cyl((x,y,h+.12),.42,.24,s.mat('#1a2030',rough=.3,coat=.6),.04,n=44);s.tor((x,y,h+.26),.42,.03,s.mat('#ff5f7a',e=2.6));srdce3(s,(x,y,h+1.05),.72,'#ff2f45');s.point((x,y-1.1,h+1.3),16,(1,.5,.5),.1);s.an(n,(x,y-.1,h));P.append((x,y,h+.45))
    w=s.mat('#7dffc0',e=3)
    for a,b in zip(P,P[1:]):
        L=[];V_=[0]*7+[.12,0,-.12,.62,-.38,.0,.16]+[0]*7
        for i,v in enumerate(V_):t=.09+.82*i/(len(V_)-1);L.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-.05,1.0+v))
        s.line(L,.032,w)
    mapa_svetla(s);s.cam((0,-12.8,10.6),(0,-.1,.45),25.4);s.render('d15-srd',.5)
if W=='pla': # rovnaké kapsuly na miskách váh, jedna je prázdna
    s=S('doplatky',**RS);studio(s,.85,820);k=s.mat('#ffc23a',metal=.8,rough=.2,e=.08);z=stupen(s,0,.6,.35,'#ffc23a',1.2);s.cyl((0,.6,z+.12),.7,.24,k,.05,n=48);s.cyl((0,.6,z+2.0),.09,3.7,k,.02,n=24);s.sph((0,.6,z+3.95),.2,k,n=24);s.line([(-2.05,.6,z+3.6),(-1,.6,z+3.75),(0,.6,z+3.7),(1,.6,z+3.75),(2.05,.6,z+3.6)],.08,k,typ='NURBS')
    for q,a,b,al in((-1,'#8b5cf6','#f4fbff',1),(1,'#8b5cf6','#f4fbff',.2)):
        X=q*2.05;[s.line([(X,.6,z+3.6),(X+.75*math.cos(t),.6+.75*math.sin(t)*.8,z+1.35)],.018,k) for t in(.5,2.6,4.7)];s.cyl((X,.6,z+1.27),.85,.12,k,.04,n=48,r2=.95)
        m1,m2=(s.mat(c,rough=.1,coat=1,e=.25*al+.05,alpha=al) for c in(a,b));g=[s.cyl((0,0,.3),.36,.6,m1,0,n=44),s.sph((0,0,.6),.36,m1,n=32),s.cyl((0,0,-.3),.34,.6,m2,0,n=44),s.sph((0,0,-.6),.34,m2,n=32)];e=spoj(s,g);e.location=(X,.5,z+1.78);e.rotation_euler=(0,math.pi/2-.12,.0)
        if q<0:[s.sph((X+rnd.uniform(-.8,.8),.2,z+2.3+rnd.uniform(0,.7)),.06,s.mat('#d9c8ff',e=2),n=10) for _ in range(12)]
    otaznik(s,(2.05,.4,z+2.75),.8);osoba(s,(-1.35,-1.5,0),'#c8102e',1.75,math.pi-.4,False);doktor(s,(1.35,-1.5,0),1.85,math.pi+.4);C15(s,2.35);s.render('d15-pla',.45)
if W=='dne': # dieťa na stoličke, obrie kladivko na reflexy, macko
    s=S('doplatky',**R);stena6(s,'#4a5fa8','#8a7460',700);okno6(s,2.45,4.3,1.9,2.2);v=s.mat('#ffffff',rough=.6,e=.35);[hviezda(s,x,2.6,h,r,s.mat('#ffe14d',e=1.2)) for x,h,r in((-2.9,5.9,.22),(-1.5,6.3,.16),(-2.3,4.9,.14),(.3,6.0,.2))];[s.sph((x+dx,2.55,h+dz),r,v,(1.2,.3,.8),18) for x,h in((-1.9,3.9),(.4,4.7)) for dx,dz,r in((0,0,.36),(-.38,-.06,.25),(.38,-.05,.27))]
    m=s.mat('#ff6f3c',rough=.35,coat=.8,e=.12);kv=s.mat(KV,metal=.85,rough=.18);ud(s,(1.9,-.2,.6),(.55,-.2,3.6),.1,.1,kv);o=s.poly([(-.85,-.3),(.75,-.55),(.75,.55),(-.85,.3)],-.22,.22,m,.1);o.rotation_euler=(math.pi/2,.42,0);o.location=(.5,-.2,3.7);ud(s,(1.98,-.2,.42),(1.55,-.2,1.4),.17,.15,s.mat('#26364a',rough=.5))
    s.cyl((-1.15,-.5,.45),.42,.9,s.mat('#22c48a',rough=.4,coat=.5),.06,n=44);s.cyl((-1.15,-.5,.95),.55,.14,s.mat('#ffd23e',rough=.5),.05,n=44);osoba(s,(-1.15,-.5,.75),'#e0457b',1.55,.15,False);medved(s,-2.7,-1.2,0,1.0);doktor(s,(2.75,-1.0,0),2.2,-.55);B=('#ff5f7a','#38c8ff','#ffd23e');[s.box((x,y,h),(.42,.42,.42),s.mat(c,rough=.5),.05,(0,0,a)) for x,y,h,c,a in((.35,-1.9,.21,B[0],.2),(.8,-1.8,.21,B[1],-.2),(.58,-1.85,.63,B[2],.05))]
    s.cyl((0,-.8,.02),3.2,.03,s.mat('#5fb8c8',rough=.9),0,n=80);bez_odleskov();s.cam((0,-15,4.9),(0,.3,2.6),31);s.render('d15-dne',.4)
if W=='akc': # vľavo pár dní, vpravo stĺp rokov
    s=S('doplatky',**RS);studio(s,.85,850);X=-1.75;z=stupen(s,X,.6,.4,'#ff6a3c',1.25);b=s.mat('#fbfcff',rough=.6);s.box((X,.7,z+1.15),(1.9,.14,1.9),b,.05);s.box((X,.62,z+1.95),(1.92,.16,.42),s.mat('#ff6a3c',rough=.4,e=.2),.05);napis(s,'DNI',(X,.52,z+1.95),.3,s.mat('#ffffff',e=.9));g=s.mat('#d5dde4');r=s.mat('#ff6a3c',e=.6)
    for i in range(12):s.box((X-.66+(i%4)*.44,.6,z+1.42-(i//4)*.45),(.34,.05,.34),r if i<5 else g,.03)
    c_=[s.mat(c,rough=.4,e=.15) for c in('#8b5cf6','#a98bff','#6f4ae0')];X2=1.75;z2=stupen(s,X2,.6,.4,'#8b5cf6',1.25)
    for i in range(10):w=rnd.uniform(-.09,.09);s.box((X2+w*.6,.6,z2+.2+i*.4),(1.75,1.2,.3),b,.03,(0,0,w));s.box((X2+w*.6,.6,z2+.36+i*.4),(1.77,1.22,.07),c_[i%3],.02,(0,0,w));s.box((X2+w*.6-.55,-.01,z2+.19+i*.4),(.35,.03,.12),c_[i%3])
    napis(s,'ROKY',(X2,-.2,z2+4.55),.5,s.mat('#d9c8ff',e=1.8));osoba(s,(-1.9,-1.4,0),'#ff8a3c',1.7,.2,False);senior(s,(1.9,-1.4,0),'#8b5cf6',1.75,-.2);doktor(s,(0,-1.7,0),1.8,0);C15(s,2.45,35.5);s.render('d15-akc',.45)
# ---- príspevky 9:23 (1080 × 1350)
def flastica(s,p,k,c,v='#ffffff',st='#fbfdff'):x,y,z=p;m=s.mat(c,rough=.2,coat=.9,e=.12);s.cyl((x,y,z+.42*k),.27*k,.84*k,m,.06*k,n=36);s.cyl((x,y,z+.95*k),.11*k,.24*k,m,.02,n=24);s.cyl((x,y,z+1.12*k),.15*k,.18*k,s.mat(v,rough=.4,e=.1),.03*k,n=28);s.cyl((x,y,z+.42*k),.275*k,.42*k,s.mat(st,rough=.6),0,n=36)
def barla2(s,p,k,c,pod=False,rot=(0,0,0)):
    kv=s.mat(KV,metal=.8,rough=.2);m=s.mat(c,rough=.35,coat=.6,e=.12);g=s.mat('#1c2230',rough=.6)
    if pod:o=[s.cyl((q*.13,0,1.25),.03,1.1,m,n=16) for q in(-1,1)]+[s.cyl((0,0,.42),.035,.75,kv,n=16),s.box((0,0,1.84),(.42,.14,.12),g,.05),s.cyl((0,0,1.2),.04,.28,g,0,(0,math.pi/2,0),16),s.box((0,0,.74),(.32,.06,.08),m,.02),s.cyl((0,0,.05),.065,.1,g,.02,n=20)]
    else:o=[s.cyl((0,0,.65),.04,1.2,kv,n=18),s.cyl((0,0,.95),.05,.5,m,.01,n=20),s.box((0,-.16,1.2),(.09,.4,.09),g,.04),s.cyl((0,.03,1.5),.045,.6,m,n=18),s.tor((0,-.02,1.78),.13,.045,m),s.cyl((0,0,.05),.065,.1,g,.02,n=20)]
    e=spoj(s,o);e.location=p;e.rotation_euler=rot;e.scale=(k,)*3;return e
def noha3(s,p,k,m1,m2,do,c='#ffd1b0'):
    """Noha figuríny; pančucha siaha po výšku do (0 až 1)"""
    x,y,z=p;R_=[(.0,.17),(.12,.13),(.28,.15),(.45,.235),(.6,.21),(.72,.2),(.8,.235),(1,.27),(1.3,.33),(1.55,.38)]
    P=[(h*1.75*k,r*1.15*k) for h,r in R_]
    for (h1,r1),(h2,r2) in zip(P,P[1:]):s.cyl((x,y,z+(h1+h2)/2+.1*k),r1+(.012*k if h2<=do*1.75*1.55*k+.01 else 0),h2-h1+.004,m1 if h2<=do*1.75*1.55*k+.01 else m2,0,n=40,r2=r2+(.012*k if h2<=do*1.75*1.55*k+.01 else 0))
    s.sph((x,y-.12*k,z+.13*k),.2*k,m1,(.95,2.0,.72),26)
if W=='otr1': # kuchyňa: rodič telefonuje, dieťa pri otvorenej skrinke s čističmi
    s=P5();stena6(s,'#2f6a6f','#8a7a62',680);dr=s.mat('#e6d3b0',rough=.6);okno6(s,2.0,4.3,2.0,1.9);s.box((-1.6,1.9,.95),(3.6,1.3,1.8),dr,.03);s.box((-1.6,1.85,1.92),(3.8,1.5,.14),s.mat('#5a4636',rough=.4,coat=.5),.03);s.box((-2.35,1.2,.95),(1.7,.05,1.5),s.mat('#f3e6cc',rough=.6),.02);s.box((-.75,1.21,.95),(1.55,.04,1.5),s.mat('#1a2226',rough=.9));s.box((.12,.62,.95),(.06,1.2,1.5),s.mat('#f3e6cc',rough=.6),.02)
    for x,c in((-1.25,'#ff5f7a'),(-.75,'#38c8ff'),(-.3,'#ffd23e')):flastica(s,(x,1.05,.2),.95,c)
    flastica(s,(1.0,-1.35,0),1.0,'#2dc48a');s.poly([(1.35+.55*math.cos(t)*(1+.15*math.sin(3*t)),-1.75+.32*math.sin(t)) for t in np.linspace(0,6.28,30)],0,.03,s.mat('#7dffc0',rough=.1,coat=1,e=.4),.01);osoba(s,(.2,-1.5,0),'#ffb52e',1.25,.6,False);osoba(s,(2.35,-.6,0),'#c8102e',2.3,-.5,False)
    s.box((2.02,-.95,1.98),(.1,.16,.42),s.mat('#10202c',rough=.2,e=.1),.04,(0,.1,0));w=s.mat('#ffe14d',e=2.4);[s.line([(1.75-r*math.cos(a),-1.0,2.15+r*math.sin(a)) for a in np.linspace(-.6,.7,14)],.03,w) for r in(.2,.42,.64)];s.point((-.7,.6,1.2),18,(1,.8,.6),.2);bez_odleskov();KAM(s,2.1,50);s.render('d15-otr-1',.4)
if W=='otr2': # obal, hodiny a váha na podstavcoch
    s=P5();studio(s,.85,860)
    for i,(c,h) in enumerate((('#ff5f7a',.7),('#ffb52e',1.2),('#38c8ff',.7))):
        X=(i-1)*2.75;z=stupen(s,X,.5,h,c,1.15);s.an(f'd{i}',(X,-.7,0))
        if i==0:flastica(s,(X-.3,.5,z),1.6,'#ff5f7a');b=balik(s,'#8b5cf6');s.copy(b,(X+.5,.2,z+.3),(0,0,-.3),(.95,)*3);schovaj(b)
        elif i==1:
            m=s.mat('#ffb52e',rough=.25,coat=1);s.cyl((X,.5,z+1.15),.95,.35,m,.08,RX,64);s.cyl((X,.31,z+1.15),.8,.05,s.mat('#fbfdff',e=.15),0,RX,64);[s.box((X+.66*math.sin(q*math.pi/6),.27,z+1.15+.66*math.cos(q*math.pi/6)),(.05,.02,.14),s.mat('#26364a'),0,(0,q*math.pi/6,0)) for q in range(12)];s.line([(X,.24,z+1.15),(X,.24,z+1.7)],.035,s.mat('#26364a'));s.line([(X,.24,z+1.15),(X+.36,.24,z+1.3)],.045,s.mat('#26364a'));s.sph((X,.22,z+1.15),.08,s.mat('#e02a3a'),n=14);[s.sph((X+q*.62,.5,z+2.02),.24,m,n=20) for q in(-1,1)];[s.cyl((X+q*.55,.5,z+.2),.07,.45,m,.02,(0,-q*.4,0),14) for q in(-1,1)]
        else:s.box((X,.4,z+.16),(1.7,1.4,.3),s.mat('#f4f8fb',rough=.3,coat=.6),.1);s.box((X,-.32,z+.17),(.75,.03,.2),s.mat('#0f2a26',rough=.2),.01);napis(s,'? kg',(X,-.35,z+.17),.2,s.mat('#2dffa6',e=2.2));osoba(s,(X,.45,z+.3),'#ffb52e',1.55,0,False)
    KAM(s,1.9,46);s.render('d15-otr-2',.45)
if W=='skr1': # krabička so skratkami, lupa
    s=P5();studio(s,.85,880);z=stupen(s,0,.7,.35,'#ffb52e',2.4);X,Y,Z=0,.7,z+1.45;s.box((X,Y,Z),(4.6,1.3,2.7),s.mat('#fbfaf5',rough=.5,coat=.3),.08);s.box((X,Y,Z-.95),(4.62,1.32,.8),s.mat('#ff8a3c',rough=.35,coat=.6),.06);s.cross((X+1.75,Y-.68,Z+.85),.24,s.mat('#17a377',e=.8),h=.03,up=True);napis(s,'LIEK',(X-1.35,Y-.68,Z+.85),.52,s.mat('#14303a'));s.box((X,Y-.66,Z-.02),(4.0,.02,.72),s.mat('#ffe88a',rough=.6,e=.25),.03);napis(s,'tbl flm 30x10 mg',(X,Y-.69,Z-.04),.42,s.mat('#14303a'))
    osoba(s,(-2.6,-1.3,0),'#1f7ae0',1.75,.4,False);doktor(s,(2.7,-1.3,0),1.85,-.4);[tableta(s,(x,-1.75,.12),.5,'#ffffff',(0,0,x)) for x in(-.75,.1,.85)];KAM(s,1.95,47);s.render('d15-skr-1',.4)
if W=='skr2': # tablety, kapsuly, roztok
    s=P5();studio(s,.85,860)
    for i,(c,h) in enumerate((('#38c8ff',.7),('#a98bff',1.25),('#2dffa6',.7))):
        X=(i-1)*2.75;z=stupen(s,X,.5,h,c,1.15);s.an(f'd{i}',(X,-.7,0))
        if i==0:[tableta(s,(X+dx,.5+dy,z+dz),1.0,q,r) for dx,dy,dz,q,r in((0,.2,.12,'#ffffff',(0,0,.2)),(-.45,-.35,.12,'#d9f2ff',(0,0,1)),(.5,-.3,.12,'#ffffff',(0,0,2)),(0,.05,.95,'#ffffff',(1.25,0,0)))]
        elif i==1:kapsula3(s,(X-.35,.5,z+1.15),.95,'#8b5cf6','#f4fbff',(0,.35,0));kapsula3(s,(X+.55,.2,z+.42),.8,'#ff6fa5','#fff4e4',(0,1.45,0))
        else:flastica(s,(X-.2,.6,z),1.75,'#8a4a1f');m=s.mat('#eaf2f8',metal=.7,rough=.15);s.sph((X+.62,-.1,z+.34),.26,m,(1,.8,.4),22);s.line([(X+.62,-.1,z+.36),(X+.75,-.1,z+1.2)],.045,m);s.sph((X+.62,-.1,z+.4),.21,s.mat('#ff9f4a',e=.8),(1,.8,.25),18)
    KAM(s,1.85,46);s.render('d15-skr-2',.45)
if W=='bar1': # obrie skrížené barly, človek so sadrou
    s=P5();studio(s,.85,880);z=stupen(s,0,.9,.4,'#38c8ff',1.9);barla2(s,(-1.0,.9,z),2.1,'#1f9fe0',False,(0,.32,0));barla2(s,(1.0,.8,z),2.1,'#ff8a3c',False,(0,-.32,0));osoba(s,(-.0,-1.4,0),'#c8102e',2.05,.0,False);s.cyl((-.16,-1.45,.38),.19,.62,s.mat('#ffffff',rough=.8,e=.2),.05,n=26);[barla2(s,(q*.62,-1.5,0),.72,'#1f9fe0',False,(0,-q*.08,0)) for q in(-1,1)];doktor(s,(2.6,-.9,0),2.1,-.4);osoba(s,(-2.6,-.9,0),'#8b5cf6',1.95,.4,False);KAM(s,2.0,47);s.render('d15-bar-1',.4)
if W=='bar2': # tri druhy barlí, výška podstavca = počet druhov
    s=P5();studio(s,.85,860);D=UN()['barly'];assert [q['p'] for q in D[:3]]==[24,4,25]
    for i,(c,k,pod) in enumerate((('#38c8ff',1.75,False),('#ffb52e',1.2,False),('#2dffa6',1.75,True))):X=(i-1)*2.75;h=.35+D[i]['p']/25*1.35;z=stupen(s,X,.5,h,c,1.1);[barla2(s,(X+q*.42,.5,z),k,c,pod,(0,q*.1,0)) for q in(-1,1)];s.an(f'd{i}',(X,-.65,0));s.an(f'v{i}',(X,-.65,h*.5))
    osoba(s,(-1.4,-1.6,0),'#c8102e',1.5,math.pi-.3,False);senior(s,(1.4,-1.6,0),'#8b5cf6',1.5,math.pi+.3);KAM(s,2.1,46);s.render('d15-bar-2',.45)
if W=='pan1': # nohy v kompresívnych pančuchách, šípky stláčajú
    s=P5();studio(s,.8,860);z=stupen(s,0,.5,.35,'#a98bff',1.8);m=s.mat('#7b5cf0',rough=.45,coat=.35,e=.12);k=s.mat('#f0c0a0',rough=.5);[noha3(s,(q*.72,.5,z),1.55,m,k,.62) for q in(-1,1)];w=s.mat('#ffe14d',e=2.2)
    for j,(h,n) in enumerate(((.55,.5),(1.15,.42),(1.75,.34),(2.3,.26))):
        for q in(-1,1):x=q*(1.75-.0*j);s.line([(x+q*n,.2,z+h),(x-q*.05,.2,z+h)],.05+.02*n,w);s.cyl((x-q*.12,.2,z+h),.14,.24,w,0,(0,-q*math.pi/2,0),20,.0)
    osoba(s,(-2.75,-1.3,0),'#ff6fa5',1.75,.4,False);doktor(s,(2.75,-1.3,0),1.85,-.4);KAM(s,2.1,47);s.render('d15-pan-1',.45)
if W=='pan2': # lýtkové, stehenné a pančuchové nohavice
    s=P5();studio(s,.85,860);k=s.mat('#f0c0a0',rough=.5)
    for i,(c,d) in enumerate((('#38c8ff',.5),('#ff6fa5',.86),('#8b5cf6',1.1))):
        X=(i-1)*2.75;z=stupen(s,X,.6,.45,c,1.15);m=s.mat(c,rough=.45,coat=.35,e=.12);[noha3(s,(X+q*.42,.6,z),1.0,m,k,d) for q in(-1,1)];s.an(f'd{i}',(X,-.6,0))
        s.sph((X,.62,z+2.95),.78,m if i==2 else k,(1.05,.6,.5),36)
        if i==2:s.tor((X,.62,z+3.22),.68,.07,s.mat('#6a45d8',rough=.5))
    KAM(s,2.0,46);s.render('d15-pan-2',.4)
def konzerva(s,p,k,c,t=''):x,y,z=p;kv=s.mat(KV,metal=.8,rough=.2);s.cyl((x,y,z+.45*k),.36*k,.9*k,s.mat(c,rough=.4,coat=.5,e=.08),.03,n=40);s.cyl((x,y,z+.9*k),.37*k,.07*k,s.mat('#fbfdff',rough=.4),.02,n=40);s.cyl((x,y,z+.45*k),.365*k,.36*k,s.mat('#fffdf4',rough=.6),0,n=40)
def vrecko(s,p,k,c):x,y,z=p;s.box((x,y,z+.45*k),(.7*k,.34*k,.9*k),s.mat(c,rough=.5,e=.08),.08);s.box((x,y-.175*k,z+.45*k),(.48*k,.02,.4*k),s.mat('#fffdf4',rough=.6),.02);s.box((x,y,z+.92*k),(.66*k,.1*k,.08*k),s.mat(c,rough=.5,e=.2),.02)
def chlieb3(s,p,k):x,y,z=p;m=s.mat('#c8843a',rough=.8,e=.05);s.sph((x,y,z+.28*k),.42*k,m,(1.35,.8,.72),28);[s.line([(x+q*.24*k-.06,y-.3*k,z+.44*k),(x+q*.24*k+.06,y-.12*k,z+.57*k)],.03*k,s.mat('#f6d59a')) for q in(-1,0,1)]
if W=='die1': # regál so špeciálnymi potravinami
    s=P5();stena6(s,'#2a6656','#7a6a55',680);dr=s.mat('#c79358',rough=.5,coat=.4);s.box((0,1.5,2.2),(6.4,.1,4.2),s.mat('#1a3d36',rough=.7),.03);[s.box((0,1.05,.25+j*1.32),(6.4,1.0,.1),dr,.02) for j in range(4)];[s.box((q*3.2,1.05,2.2),(.12,1.0,4.2),dr,.02) for q in(-1,1)];C_=('#ff6fa5','#38c8ff','#ffb52e','#8b5cf6','#2dc48a');n=0
    for j in range(3):
        for i in range(7):
            p=((i-3)*.88,.9,.31+j*1.32);q=(i+j*2)%4
            if q==0:konzerva(s,p,.95,C_[n%5])
            elif q==1:vrecko(s,p,.95,C_[(n+1)%5])
            elif q==2:flastica(s,p,.78,C_[(n+2)%5])
            else:chlieb3(s,p,.72)
            n+=1
    osoba(s,(-1.3,-1.7,0),'#e0457b',1.85,math.pi-.3,False);osoba(s,(-.35,-1.9,0),'#ffb52e',1.15,math.pi+.1,False);doktor(s,(1.4,-1.7,0),1.95,math.pi+.35);bez_odleskov();KAM(s,2.05,46);s.render('d15-die-1',.4)
if W=='die2': # tri skupiny: metabolické choroby, dojčatá, výživa sondou
    s=P5();studio(s,.85,860)
    for i,(c,h) in enumerate((('#ffb52e',.7),('#ff6fa5',1.15),('#38c8ff',.7))):
        X=(i-1)*2.75;z=stupen(s,X,.5,h,c,1.15);s.an(f'd{i}',(X,-.7,0))
        if i==0:vrecko(s,(X-.35,.6,z),1.3,'#ffb52e');chlieb3(s,(X+.4,.0,z),.8)
        elif i==1:
            g=s.mat('#eaf6ff',rough=.08,alpha=.45,coat=1);s.cyl((X-.3,.4,z+.65),.36,1.3,g,.06,n=40);s.cyl((X-.3,.4,z+.5),.33,.9,s.mat('#fffaf0',rough=.4,e=.15),0,n=40);s.cyl((X-.3,.4,z+1.38),.38,.22,s.mat('#ff6fa5',rough=.4,coat=.5),.04,n=40);s.sph((X-.3,.4,z+1.6),.17,s.mat('#f0c98a',rough=.4),(1,1,1.5),22);konzerva(s,(X+.55,.5,z),1.05,'#ff6fa5')
        else:s.cyl((X-.45,.7,z+1.35),.035,2.7,s.mat(KV,metal=.85,rough=.2),n=16);s.line([(X-.45,.7,z+2.65),(X+.15,.7,z+2.65)],.03,s.mat(KV,metal=.85,rough=.2));s.box((X+.12,.7,z+1.95),(.75,.22,1.1),s.mat('#ffe9c0',rough=.3,coat=.6,e=.2),.1);s.box((X+.12,.58,z+1.95),(.5,.02,.42),s.mat('#38c8ff',rough=.5,e=.2),.02);s.line([(X+.12,.7,z+1.4),(X+.12,.5,z+.8),(X+.5,.2,z+.35),(X+.1,-.3,z+.1)],.03,s.mat('#fff2d8',e=.5),typ='NURBS')
    KAM(s,1.9,46);s.render('d15-die-2',.45)
if W=='nef1': # dve obličky, kvapky vody, lekár
    s=P5();studio(s,.8,860);z=stupen(s,0,.6,.4,'#ff8a6a',2.0);o=oblicka(s,'#c8344a',1.35);o.location=(-1.02,.6,z+1.75);p=oblicka(s,'#c8344a',1.35);p.location=(1.02,.6,z+1.75);p.scale=(-1.35,1.35,1.35);w=s.mat('#5fd0ff',rough=.05,coat=1,e=.5)
    for x,h,r in((0,.55,.2),(-.2,1.0,.13),(.22,1.25,.11),(-2.35,3.3,.2),(2.35,3.5,.24),(-1.7,4.0,.15),(1.6,4.1,.16)):s.sph((x,.1,z+h),r,w,n=22);s.cyl((x,.1,z+h+r*1.15),r*.86,r*1.7,w,0,n=28,r2=.005)
    osoba(s,(-2.6,-1.2,0),'#1f7ae0',1.9,.4,False);doktor(s,(2.6,-1.2,0),2.0,-.4);s.cyl((-1.1,-1.9,.35),.24,.7,s.mat('#dff3ff',rough=.03,alpha=.25,coat=1),0,n=32);s.cyl((-1.1,-1.9,.26),.22,.5,w,0,n=32);KAM(s,2.05,47);s.render('d15-nef-1',.45)
def kraje2(k,D,L,vec,mimo=(),sc=.8,glow=.35,dz=.35):
    s=S('doplatky');D=dict(D);O=krajmapa(s,D,L);v=vec(s) if vec else None
    for n,(x,y,h) in O.items():
        if v and n not in mimo:s.copy(v,(x,y+.28,h+dz),None,(sc,)*3)
    mapa_svetla(s);s.cam((0,-14.6,13.2),(0,-.75,.2),48);s.render(k,glow)
if W=='nef2':
    def _v(s):o=oblicka(s);schovaj(o);return o
    kraje2('d15-nef-2',OD('nefro')['kraje'],['#3a2140','#7a2f52','#c8475a','#ff9f7a'],_v,('Bratislavský',),.3,dz=.42)
if W=='psy1': # dve kreslá, zamotané klbko sa rozmotáva
    s=P5();stena6(s,'#3f3a6a','#6a5548',660);okno6(s,2.45,5.2,1.7,1.5)
    def kreslo(X,c,q):m=s.mat(c,rough=.8,coat=.1);s.box((X,-.1,.45),(1.5,1.2,.5),m,.14);s.box((X+q*.55,-.0,1.05),(.4,1.25,1.3),m,.15,(0,q*.12,0));[s.box((X,-.1+w*.62,.72),(1.4,.26,.5),m,.12) for w in(-1,1)]
    kreslo(-2.15,'#c8554a',-1);kreslo(2.15,'#2f8f8a',1);osoba(s,(-1.95,-.25,.42),'#ffb52e',1.75,.9,False);osoba(s,(1.95,-.25,.42),'#8b5cf6',1.8,-.9,False);P=[]
    for i in range(170):t=i*.41;R_=.62*(.75+.25*math.sin(i*.37));P.append((-1.7+R_*math.sin(t)*math.cos(i*.173),.5+R_*.7*math.sin(t)*math.sin(i*.173),4.05+R_*math.cos(t)))
    Q=[(-1.15,.4,3.75),(-.6,.35,3.55)]+[(-.4+i*.22,.35,3.55+.22*math.cos(i*.9)*math.exp(-i*.18)) for i in range(16)];y_=s.mat('#ffd23e',rough=.4,e=1.1);s.line(P+Q,.045,y_,typ='NURBS');s.sph((3.05,.35,3.56),.14,y_,n=18);s.point((-1.6,-.6,4.0),16,(1,.8,.4),.2)
    s.cyl((0,-.6,.42),.55,.1,s.mat('#b07a45',rough=.4,coat=.4),.03,n=44);s.cyl((0,-.6,.2),.07,.4,s.mat('#5a3a22'),n=16);[s.cyl((x,-.7,.57),.1,.2,s.mat('#fbfdff',rough=.3),.02,n=24) for x in(-.2,.2)];s.cyl((0,-.3,.02),3.3,.03,s.mat('#8a7ac8',rough=.9),0,n=80);bez_odleskov();KAM(s,2.35,46);s.render('d15-psy-1',.45)
if W=='psy2': # bublina v každom z najväčších miest, výška kraja = počet
    def _v(s):m=s.mat('#fffdf4',rough=.4,e=.35);t=s.mat('#8b5cf6',e=.6);e=spoj(s,[s.sph((0,0,.5),.34,m,(1.25,.45,.85),28),s.cyl((-.12,0,.16),.1,.34,m,0,(0,.25,math.pi) if 0 else (0,math.pi+.3,0),20,.01)]+[s.sph((q*.17,-.15,.5),.055,t,n=12) for q in(-1,0,1)]);schovaj(e);return e
    kraje2('d15-psy-2',OD('psycholog')['kraje'],['#2a2456','#4a3a9a','#7a5ce0','#c4a8ff'],_v,('Bratislavský',),.95,dz=.02)
if W=='pre1': # prázdne miesto v regáli, vonku dodávka
    s=P5();studio(s,.85,860);dr=s.mat('#8d5a34',rough=.5,coat=.4);K=[balik(s,c) for c in C7];schovaj(*K);X=-1.45;s.box((X,1.3,2.15),(3.6,.1,4.1),s.mat('#17343c',rough=.6),.03);[s.box((X,.95,.2+j*1.3),(3.6,.8,.1),dr,.02) for j in range(4)];[s.box((X+q*1.8,.95,2.15),(.1,.8,4.1),dr,.02) for q in(-1,1)]
    for j in range(3):
        for i in range(3):
            p=(X+(i-1)*1.12,.85,.6+j*1.3)
            if (i,j)==(1,1):s.box(p,(.95,.45,.62),s.mat('#ff5a4a',alpha=.18,rough=.3,e=.6),.03);otaznik(s,(p[0],.55,p[2]),.62,'#ff6a5a');continue
            s.copy(K[(i*2+j*3)%7],p,(0,0,rnd.uniform(-.08,.08)),(1.05,1,1.08))
    b=s.mat('#f4f8fb',rough=.35,coat=.6);m=s.mat('#2dc48a',rough=.35,coat=.6,e=.1);t=s.mat('#14181f',rough=.6);s.box((2.0,-.6,1.05),(2.0,1.3,1.5),b,.1);s.box((3.25,-.6,.85),(.75,1.25,1.05),m,.14);s.box((3.36,-.62,1.12),(.6,1.28,.36),s.mat('#8fd8ff',rough=.1,e=.3),.05);s.cross((2.0,-1.27,1.15),.34,m,h=.04,up=True);[s.cyl((x,-1.2,.3),.3,.2,t,.05,RX,36) for x in(1.45,3.1)];[s.cyl((x,-1.32,.3),.14,.06,s.mat(KV,metal=.8),.01,RX,24) for x in(1.45,3.1)];s.point((3.6,-1.3,.8),6,(1,.9,.5),.1)
    osoba(s,(-2.3,-1.7,0),'#c8102e',1.75,math.pi-.3,False);doktor(s,(-.5,-1.7,0),1.85,math.pi+.35);KAM(s,2.0,46);s.render('d15-pre-1',.4)
if W=='pre2': # tri kroky na ceste: telefón, iná lekáreň, náhrada
    s=P5();studio(s,.85,860)
    for i,(c,h) in enumerate((('#38c8ff',.45),('#2dffa6',.95),('#ffb52e',1.45))):
        X=(i-1)*2.75;z=stupen(s,X,.5,h,c,1.15);s.an(f'd{i}',(X,-.7,0))
        if i==0:s.box((X,.5,z+1.05),(.95,.16,1.85),s.mat('#10202c',rough=.2,coat=.6),.12);s.box((X,.41,z+1.05),(.82,.02,1.6),s.mat('#dff6ff',e=.7),.03);[s.box((X-.05,.39,z+1.6-q*.32),(.55-.1*(q%2),.02,.14),s.mat(('#38c8ff','#9fb4c0')[q%2],e=.4),.02) for q in range(5)]
        elif i==1:dom=s.mat('#f1e8d6',rough=.8);s.box((X,.6,z+.7),(1.5,1.0,1.4),dom,.03);s.box((X,.6,z+1.5),(1.65,1.15,.2),s.mat('#17a377',rough=.4,e=.2),.04);s.box((X-.35,.08,z+.55),(.45,.05,.95),s.mat('#ffd98a',e=2.2));s.box((X+.35,.08,z+.72),(.5,.05,.55),s.mat('#ffd98a',e=1.8));s.cross((X,.0,z+2.0),.3,s.mat('#2dffa6',e=2.2),h=.08,up=True)
        else:a,b_=(balik(s,q) for q in('#8a97a5','#ffb52e'));s.copy(a,(X-.45,.7,z+.35),(0,0,.2),(1.0,)*3);s.copy(b_,(X+.3,.2,z+.35),(0,0,-.1),(1.15,)*3);schovaj(a,b_);s.line([(X-.5,.3,z+1.1),(X,.2,z+1.55),(X+.5,.15,z+1.15)],.06,s.mat('#ffe14d',e=2.2),typ='NURBS');s.cyl((X+.55,.14,z+1.02),.15,.28,s.mat('#ffe14d',e=2.2),0,(0,math.pi-.5,0),20,0)
    KAM(s,1.95,46);s.render('d15-pre-2',.45)
if W=='dks1': # dieťa s balónom v tvare srdca, lekárka, macko
    s=P5();stena6(s,'#a8506a','#7a5f55',660);v=s.mat('#ffd1dc',rough=.7,e=.2);[srdce3(s,(x,2.6,h),k,'#ff9fb5') for x,h,k in((-2.9,5.0,.22),(2.7,5.3,.28),(-1.9,3.6,.15),(1.9,3.9,.17))];srdce3(s,(-.1,.6,4.35),1.15,'#ff2f45');s.line([(-.1,.6,3.35),(.1,.5,2.6),(-.35,.2,1.9),(-.55,-.15,1.35)],.018,s.mat('#ffffff',e=.8),typ='NURBS');osoba(s,(-.3,-.3,0),'#ffb52e',1.75,.1,False);doktor(s,(1.85,-.5,0),2.5,-.45)
    s.line([(1.7,-1.0,1.75),(1.2,-1.1,1.35),(.5,-1.0,1.2),(.1,-.75,1.05)],.03,s.mat('#26364a',rough=.4),typ='NURBS');s.cyl((.05,-.72,1.05),.11,.06,s.mat(KV,metal=.85,rough=.15),.01,RX,24);osoba(s,(-2.3,-.6,0),'#1f7ae0',2.35,.4,False);medved(s,-1.35,-1.7,0,.9);B=('#38c8ff','#ffd23e','#2dc48a');[s.box((x,-1.9,h),(.4,.4,.4),s.mat(c,rough=.5),.05,(0,0,a)) for x,h,c,a in((.6,.2,B[0],.2),(1.05,.2,B[1],-.15),(.8,.6,B[2],.1))]
    s.cyl((0,-.6,.02),3.1,.03,s.mat('#ffb0c4',rough=.9),0,n=80);s.point((-.1,-1,4.3),26,(1,.5,.55),.3);bez_odleskov();KAM(s,2.3,46);s.render('d15-dks-1',.45)
if W=='dks2':
    def _v(s):o=_mesh(srdce3(s,(0,0,-60),1,'#ff3b4a'));schovaj(o);return o
    kraje2('d15-dks-2',OD('detskeSrdce')['kraje'],['#3a1f34','#7a2f55','#d0476f','#ffa0b4'],_v,('Bratislavský',),.32,dz=.42)
if W=='reg1': # archív: vysoké regály so zložkami a knihovník na rebríku
    s=P5();stena6(s,'#2a3f52','#6a5a48',660);dr=s.mat('#7a5232',rough=.55,coat=.3);C_=[s.mat(c,rough=.6,e=.06) for c in('#2dc48a','#38a0e0','#ffb52e','#e0607a','#8b6cf0','#e8dcc0')];w=s.mat('#fffdf4',rough=.7,e=.1)
    for X in(-2.2,2.2):
        s.box((X,1.75,2.75),(3.3,.1,5.5),s.mat('#2a1d14',rough=.8),.02);[s.box((X+q*1.68,1.35,2.75),(.1,.9,5.5),dr,.02) for q in(-1,1)]
        for j in range(6):
            s.box((X,1.35,.12+j*1.06),(3.3,.9,.09),dr,.02)
            if j<5:
                for i in range(9):x=X-1.42+i*.355;h=rnd.uniform(.72,.86);m=rnd.choice(C_);s.box((x,1.25,.18+j*1.06+h/2),(.29,.6,h),m,.02);s.box((x,.94,.18+j*1.06+h*.55),(.17,.02,.24),w)
    kv=s.mat('#e0b070',rough=.5);[s.line([(x,.55,0),(x,.95,4.6)],.05,kv) for x in(.95,1.6)];[s.line([(.95,.55+.4*j/9,.35+j*.46),(1.6,.55+.4*j/9,.35+j*.46)],.035,kv) for j in range(9)];osoba(s,(1.28,.4,2.1),'#c8102e',1.75,math.pi,False);b=s.mat('#c9a06a',rough=.8);[s.box((x,-1.4,h),(.9,.7,.55),b,.03,(0,0,a)) for x,h,a in((-1.6,.28,.1),(-1.5,.84,-.12),(-.6,.28,-.2))];doktor(s,(.45,-1.3,0),1.95,.3);s.point((0,-.6,4.9),60,(1,.85,.6),.3);bez_odleskov();KAM(s,2.45,46);s.render('d15-reg-1',.45)
if W=='reg2': # 48 krabičiek ku 4: všetky balenia v databáze ŠÚKL a hradené v zozname (asi 12 ku 1)
    s=P5();studio(s,.85,860);K=[balik(s,c) for c in C7];schovaj(*K);q_=.56
    for q,(X,n,c) in enumerate(((-1.6,48,'#38c8ff'),(1.75,4,'#2dffa6'))):
        z=stupen(s,X,.6,.35,c,1.45)
        for i in range(n):s.copy(K[(i*3+i//4+q)%7],(X+(i%4-1.5)*.92*q_,.6,z+.3*q_+.02+(i//4)*.62*q_),(0,0,rnd.uniform(-.07,.07)),(.98*q_,.95*q_,1.02*q_))
        s.an(f'd{q}',(X,-.95,0));s.an(f'h{q}',(X,.6,z+.1+((n-1)//4+1)*.62*q_))
    osoba(s,(-.1,-1.7,0),'#c8102e',1.5,math.pi-.3,False);doktor(s,(.65,-1.7,0),1.6,math.pi+.3);KAM(s,1.95,46);s.render('d15-reg-2',.4)
def spacer(s,p,k,c='#38c8ff'):
    """Inhalátor s nadstavcom a maskou"""
    x,y,z=p;m=s.mat(c,rough=.3,coat=.8,e=.12);g=s.mat('#dff3ff',rough=.04,alpha=.32,coat=1);e=spoj(s,[s.cyl((0,0,0),.36,1.2,g,.08,(0,math.pi/2,0),44),s.box((.78,0,-.08),(.36,.34,.34),m,.06),s.cyl((.86,0,.32),.15,.75,s.mat('#dfe6ee',metal=.7,rough=.2),.04,n=32),s.box((.86,0,.05),(.34,.34,.5),m,.07),s.cyl((-.72,0,0),.3,.3,m,.05,(0,math.pi/2,0),40,.42),s.tor((-.92,0,0),.42,.07,s.mat('#eaf6ff',rough=.3,alpha=.8),(0,math.pi/2,0))]);e.location=p;e.scale=(k,)*3;return e
def nebul(s,p,k,c='#2dc48a'):x,y,z=p;s.box((x,y,z+.42*k),(1.35*k,.9*k,.8*k),s.mat('#f4f8fb',rough=.3,coat=.6),.12*k);s.box((x,y-.46*k,z+.5*k),(.75*k,.03,.32*k),s.mat(c,rough=.35,e=.4),.03);s.cyl((x+.42*k,y-.47*k,z+.22*k),.07*k,.05,s.mat('#ff5f7a',e=.8),0,RX,18);s.line([(x-.5*k,y-.3*k,z+.8*k),(x-.75*k,y-.6*k,z+1.35*k),(x-.2*k,y-.7*k,z+1.55*k),(x+.15*k,y-.6*k,z+1.35*k)],.035*k,s.mat('#dff3ff',rough=.2,e=.4),typ='NURBS');s.sph((x+.25*k,y-.6*k,z+1.35*k),.26*k,s.mat('#bfeaff',rough=.05,alpha=.5,coat=1),(1,.8,1.15),26)
if W=='inh1': # veľký inhalátor s nadstavcom, z masky ide hmla
    s=P5();studio(s,.8,860);z=stupen(s,.35,.7,.4,'#38c8ff',1.95);spacer(s,(.35,.7,z+1.35),1.75);[s.cyl((.35+q*.55,.7,z+.35),.09,.8,s.mat(KV,metal=.8,rough=.2),.02,n=20) for q in(-1,1)];p=s.mat('#eaf8ff',rough=1,alpha=.42,e=.25);[s.sph((-1.75-rnd.random()*1.5,.6+rnd.uniform(-.3,.3),z+1.55+rnd.uniform(-.6,.75)*(.5+i/30)),rnd.uniform(.1,.3),p,n=16) for i in range(30)]
    osoba(s,(-2.4,-1.2,0),'#ffb52e',1.55,.5,False);doktor(s,(2.65,-1.2,0),2.0,-.4);osoba(s,(-1.4,-1.5,0),'#e0457b',1.95,.2,False);KAM(s,2.0,47);s.render('d15-inh-1',.45)
if W=='inh2': # nadstavec a prístroj
    s=P5();studio(s,.85,860);D=UN()['inhalacia'];assert [q['p'] for q in D]==[23,8]
    for i,(X,c) in enumerate(((-1.75,'#38c8ff'),(1.75,'#2dffa6'))):z=stupen(s,X,.6,.6,c,1.55);(spacer(s,(X-.02,.4,z+.75),1.2) if i==0 else nebul(s,(X,.7,z),1.35));s.an(f'd{i}',(X,-.95,0));s.an(f'h{i}',(X,.6,z+2.2))
    osoba(s,(-.35,-1.8,0),'#ffb52e',1.35,math.pi-.4,False);doktor(s,(.45,-1.8,0),1.75,math.pi+.4);KAM(s,1.85,46);s.render('d15-inh-2',.45)
if W=='lup1': # babka číta noviny obrou lupou
    s=P5();stena6(s,'#2f6a66','#8a6a4c',680);okno6(s,-2.5,4.2,1.7,2.0);b=s.mat('#f6f1e2',rough=.8,e=.06);t=s.mat('#4a5058',rough=.8);dr=s.mat('#8d5a34',rough=.45,coat=.4);s.box((.25,.2,.95),(4.4,1.7,.14),dr,.05);[s.cyl((x,y,.45),.08,.9,dr,n=16) for x in(-1.7,2.2) for y in(-.4,.8)]
    s.box((.25,.75,2.35),(3.3,.06,2.7),b,.02,(-.2,0,0));napis(s,'NOVINY',(.25,.42,3.3),.55,s.mat('#1a222c'),(math.pi/2-.2,0,0));[[s.box((.25+q*.82,.68-.0+(.2*(2.75-j*.17-2.35)),2.8-j*.17),(1.35-(.35 if j==8 else 0),.03,.055),t,0,(-.2,0,0)) for j in range(9)] for q in(-1,1)]
    lupa3(s,(-.35,-.75,2.35),1.0,(0,.5,0),'#1c2a3a');napis(s,'Aa',(-.35,-.7,2.3),.85,s.mat('#1a222c'));s.cyl((-.35,-.62,2.35),.93,.02,s.mat('#fffdf2',rough=.7,e=.15),0,RX,56);senior(s,(-2.3,-.7,0),'#8b5cf6',2.25,.5,False);osoba(s,(2.75,-.6,0),'#2dc48a',2.0,-.4,False);s.cyl((1.75,-.05,1.2),.17,.36,s.mat('#e0607a',rough=.4,coat=.5),.03,n=30);s.point((-.3,-1.8,3.2),24,(1,.9,.7),.3);bez_odleskov();KAM(s,2.2,49);s.render('d15-lup-1',.4)
if W=='lup2': # lupa a ďalekohľad na podstavcoch
    s=P5();studio(s,.85,860);u=UN();assert u['lupy']['p']==22 and u['dalekohlady']['p']==8;kv=s.mat(KV,metal=.85,rough=.15)
    for i,(X,h,c) in enumerate(((-1.75,1.3,'#38c8ff'),(1.75,.55,'#ffb52e'))):
        z=stupen(s,X,.6,h,c,1.5);s.an(f'd{i}',(X,-.95,0));s.an(f'v{i}',(X,-.95,h*.5))
        if i==0:lupa3(s,(X+.25,.5,z+1.75),.8,(0,.45,0),'#1c2a3a');s.cyl((X+.25,.56,z+1.75),.74,.02,s.mat('#fffdf2',rough=.7,e=.2),0,RX,56);napis(s,'Aa',(X+.25,.5,z+1.7),.7,s.mat('#1a222c'))
        else:
            m=s.mat('#26364a',rough=.35,coat=.6)
            for q in(-1,1):s.cyl((X+q*.42,.5,z+1.0),.36,1.0,m,.05,RX,44,.36);s.cyl((X+q*.42,-.05,z+1.0),.44,.24,s.mat(c,rough=.3,coat=.8,e=.15),.04,RX,44);s.cyl((X+q*.42,-.18,z+1.0),.36,.03,s.mat('#7fd8ff',rough=.05,coat=1,e=.5),0,RX,44)
            s.box((X,.5,z+1.1),(.4,.5,.2),m,.05);s.cyl((X,.5,z+.35),.1,.6,kv,n=20);s.cyl((X,.5,z+.06),.55,.1,kv,.03,n=36)
    senior(s,(-.35,-1.9,0),'#8b5cf6',1.6,math.pi-.3);doktor(s,(.5,-1.9,0),1.7,math.pi+.3);KAM(s,2.05,46);s.render('d15-lup-2',.45)
def komar(s,p,k,rot=(0,0,0)):
    t=s.mat('#2a2f3a',rough=.4,coat=.4);w=s.mat('#dff3ff',rough=.1,alpha=.4,e=.2);L=[s.sph((0,0,0),.16,t,(1.1,.9,.9),18),s.sph((.24,0,.04),.1,t,n=16),s.sph((-.36,0,-.04),.12,s.mat('#c23a4a',rough=.3,e=.3),(2.4,.8,.8),18),s.cyl((.46,0,-.08),.012,.36,t,0,(0,math.pi/2+.5,0),8),s.sph((-.08,-.28,.2),.3,w,(.5,1,.05),18),s.sph((-.08,.28,.2),.3,w,(.5,1,.05),18)]+[s.cyl((x,q*.16,-.24),.012,.5,t,0,(q*.45,0,0),8) for x in(-.12,.02,.14) for q in(-1,1)];e=spoj(s,L);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def palma(s,x,y,h,k=1):
    m=s.mat('#8a5f38',rough=.8);z_=[s.mat(c,rough=.6,e=.08) for c in('#2f9f5a','#3fb86a','#258a4c')];s.line([(x,y,0),(x+.12*k,y,h*.4),(x+.4*k,y,h*.8),(x+.5*k,y,h)],.12*k,m,typ='NURBS')
    for i in range(9):a=i*.7;s.line([(x+.5*k,y,h),(x+.5*k+.6*k*math.cos(a),y+.5*k*math.sin(a),h+.35*k),(x+.5*k+1.15*k*math.cos(a),y+.9*k*math.sin(a),h+.05*k),(x+.5*k+1.45*k*math.cos(a),y+1.1*k*math.sin(a),h-.5*k)],.09*k,z_[i%3],typ='NURBS')
    [s.sph((x+.5*k+.14*k*math.cos(b),y-.15,h-.1*k+.1*k*math.sin(b)),.12*k,s.mat('#6a4524',rough=.7),n=14) for b in(0,2,4)]
if W=='inf1': # cestovateľ s kufrom, palma, glóbus a komáre
    s=P5();studio(s,.85,860);z=stupen(s,-.1,.9,.4,'#2dffa6',1.75);b=s.sph((-.1,.9,z+1.7),1.35,s.mat('#1f7fd0',rough=.25,coat=.8,e=.12),n=56);ze=s.mat('#3fc070',rough=.6,e=.15)
    for a,b_,r in((.3,.5,.5),(.1,.05,.42),(-.2,.65,.36),(-.75,.35,.45),(-.65,-.15,.4),(.75,.2,.4),(.5,-.45,.32),(-.3,-.6,.28),(1.05,.6,.35)):
        n=Vector((math.sin(a)*math.cos(b_),-math.cos(a)*math.cos(b_),math.sin(b_)));o=s.sph(tuple(Vector((-.1,.9,z+1.7))+n*1.27),r,ze,(1,1,.32),24);o.rotation_euler=n.to_track_quat('Z','Y').to_euler()
    s.tor((-.1,.9,z+1.7),1.55,.05,s.mat('#ffc23a',metal=.8,rough=.2),(math.pi/2,.4,0));palma(s,2.35,.9,3.6);k=s.mat('#ff6a3c',rough=.4,coat=.6);s.box((-1.55,-1.4,.6),(1.05,.5,1.1),k,.12);[s.box((-1.55+q*.25,-1.4,.6),(.08,.53,1.12),s.mat('#ffd23e',rough=.5),.02) for q in(-1,1)];s.tor((-1.55,-1.4,1.22),.17,.04,s.mat('#26364a'),RX)
    osoba(s,(-2.55,-1.1,0),'#1f7ae0',2.0,.4,False);s.cyl((-2.55,-1.12,1.86),.42,.05,s.mat('#f0d9a0',rough=.8),.01,n=36);s.cyl((-2.55,-1.12,1.95),.24,.2,s.mat('#f0d9a0',rough=.8),.04,n=32);doktor(s,(2.3,-1.4,0),1.95,-.4);[komar(s,p,q,(0,0,a)) for p,q,a in(((-1.95,.2,3.7),.95,-.2),((1.45,-.2,2.65),.75,2.8),((.95,.1,4.35),.6,.4))];ihla(s,(1.35,-1.9,.75),.85,(0,.5,0),'#2dffa6');KAM(s,2.15,46.5);s.render('d15-inf-1',.4)
if W=='inf2': # lietadielko nad každým mestom s infektológom
    s=S('doplatky');D=OD('infekt');assert D['pocet']==57 and D['miest']==28;w=s.mat('#fbfdff',rough=.3,coat=.6,e=.25);c=s.mat('#2dffa6',rough=.3,e=.9);e=spoj(s,[s.sph((0,0,.3),.13,w,(3.3,.85,.85),20),s.box((.02,0,.3),(.17,.95,.035),w,.01),s.box((-.36,0,.32),(.1,.36,.03),c,.01),s.box((-.37,0,.43),(.12,.03,.2),c,.01),s.cyl((0,0,.12),.018,.26,c,n=8)]);schovaj(e);n=0;relief(s,he=.6,st=[(90,'#1c4a5a'),(600,'#235f6c'),(1500,'#5a94a0'),(2300,'#bfe0e6')],hranice='#8fffd8')
    for g,p,(la,lo) in sorted(D['mesta'],key=lambda q:-q[2][0]):x,y=xy(la,lo);h=vyska(la,lo);k=.85+.24*math.sqrt(p-1);s.copy(e,(x,y,h),(-.15,-.12,rnd.uniform(-.5,.7)),(k,)*3);s.an(g,(x,y,h+.45*k));n+=p
    assert n==57;mapa_svetla(s);s.cam((0,-14.2,12.4),(0,-.6,.2),43.5);s.render('d15-inf-2',.35)
def dna3(s,p,H,R_,k=1,c=('#ff6fa5','#38c8ff'),n=None):
    x,y,z=p;n=n or int(H/.16);a=[s.mat(q,rough=.25,coat=1,e=.35) for q in c];w=[s.mat(q,rough=.4,e=.35) for q in('#ffd23e','#2dffa6','#a98bff','#ff8a3c')]
    for i in range(n):
        t=i*.42;h=z+H*i/(n-1);A=(x+R_*math.cos(t),y+R_*.7*math.sin(t),h);B=(x-R_*math.cos(t),y-R_*.7*math.sin(t),h);s.sph(A,.11*k,a[0],n=14);s.sph(B,.11*k,a[1],n=14)
        if i%2==0:ud(s,A,(x,y,h),.035*k,.035*k,w[(i//2)%4],10);ud(s,(x,y,h),B,.035*k,.035*k,w[(i//2+1)%4],10)
if W=='zri1': # dvojzávitnica a ľudia s farebnými dlaňami
    s=P5();studio(s,.8,820);z=stupen(s,0,.9,.4,'#ff6fa5',1.45);dna3(s,(0,.9,z+.2),4.3,.95,1.15);C_=('#ff6fa5','#38c8ff','#7be05a','#8b5cf6','#ffb52e')
    for i,(x,y,v) in enumerate(((-2.75,-.6,1.9),(-1.55,-1.4,1.55),(0,-1.9,1.35),(1.55,-1.4,1.6),(2.75,-.6,1.95))):(senior(s,(x,y,0),C_[i],v,.25) if i==3 else osoba(s,(x,y,0),C_[i],v,-.12*x,False));srdce3(s,(x,y-.02,v+.42),.24,C_[i])
    s.point((0,-1,z+2.4),30,(1,.6,.8),.3);KAM(s,2.2,46.5);s.render('d15-zri-1',.5)
if W=='zri2': # závitnica v každom z trinástich miest
    s=S('doplatky');D=OD('genetik');assert D['pocet']==43 and D['miest']==13;relief(s,he=.6,st=[(90,'#2f2452'),(600,'#40306a'),(1500,'#75659c'),(2300,'#cfc3ea')],hranice='#ff9fc8')
    for g,p,(la,lo) in sorted(D['mesta'],key=lambda q:-q[2][0]):x,y=xy(la,lo);h=vyska(la,lo);H=.55+.2*math.sqrt(p);s.cyl((x,y,h+.03),.2,.06,s.mat('#ff6fa5',e=1.6),0,n=28);dna3(s,(x,y,h+.12),H,.14,.42,n=int(H/.075));s.point((x,y-.5,h+.6),2.5,(1,.6,.9),.05);s.an(g,(x,y,h+H+.15));s.an('o_'+g,(x,y-.1,h))
    mapa_svetla(s);s.cam((0,-14.2,12.4),(0,-.6,.25),48);s.render('d15-zri-2',.45)
