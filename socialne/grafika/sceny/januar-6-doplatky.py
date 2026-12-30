"""Scény Doplatkov na 16. až 31. januára 2027, všetky na výšku (1080 × 1920): python3 januar-6-doplatky.py <názov> (náhľad PCT=35).
lak psy kby srd pob sti kra koz pn bol mri ras log odb zmp ado pel kon oci nez tab ger jed str pre"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-5-doplatky')).items() if not k.startswith('__')})
_4d=import_module('januar-4-doplatky');doktor,auto=_4d.doktor,_4d.auto
_n=import_module('n1');medved,slnecnica,RN,RS=_n.medved,_n.slnecnica,_n.RN,_n.RS
rnd.seed(61);RX=(math.pi/2,0,0);C7=('#2dffa6','#38c8ff','#ffb52e','#ff6fa5','#a98bff','#ff8a3c','#ffe14d')
def stena6(s,c,pod,k=640,h=30):vecer(s,9,.4);s.area((0,-8,8),(0,1,1.6),5,k,(1,.94,.85),True);s.box((0,2.75,10),(h,.2,24),s.mat(c,rough=.8));s.poly([(-15,-12),(15,-12),(15,2.7),(-15,2.7)],-.1,0,s.mat(pod,rough=.45,coat=.25))
def ram(s,x,z,w,h,c='#f6faf8',y=2.6):s.box((x,y,z),(w,.08,h),s.mat(c,rough=.6),.03)
def dverove(s,x,c='#1f8f6d'):s.box((x,2.6,1.35),(1.4,.1,2.75),s.mat('#e9f2ee',rough=.5),.02);s.box((x,2.54,1.3),(1.15,.08,2.55),s.mat(c,rough=.5),.02);s.sph((x+.42,2.45,1.25),.06,s.mat('#ffc23a',metal=.8,rough=.2),n=14)
def kvet(s,p,k=1,c='#ffb400',n=18,stred='#e07a00',v=.42):
    """Kvet s okvetnými lístkami, hlavou k divákovi"""
    m=s.mat(c,rough=.5,e=.12);o=[s.cyl((0,0,0),v*.42,.12,s.mat(stred,rough=.8,e=.1),.04,RX,28)]
    for i in range(n):a=2*math.pi*i/n;q=s.sph((v*.78*math.cos(a),.02*(i%2),v*.78*math.sin(a)),v*.42,m,(1,.16,.36),12);q.rotation_euler=(0,-a,0);o.append(q)
    e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=(-.35,0,0);return e
def crepnik(s,x,y,z,k,c='#c96a3c'):s.cyl((x,y,z+.42*k),.42*k,.84*k,s.mat(c,rough=.8),.02,n=40,r2=.58*k);s.cyl((x,y,z+.86*k),.64*k,.16*k,s.mat(c,rough=.8),.03,n=40);s.cyl((x,y,z+.93*k),.52*k,.05,s.mat('#3a2618',rough=.95),n=32)
def dom6(s,c='#f1e2c4',st='#9c3d2c',v=.26):
    """Malý dom so svietiacimi oknami na mapu"""
    o=[s.box((0,0,v*.4),(v,v*.8,v*.8),s.mat(c,rough=.7))];b=s.poly([(-v*.58,0),(v*.58,0),(0,v*.5)],-v*.48,v*.48,s.mat(st,rough=.6));b.rotation_euler=RX;b.location=(0,0,v*.8);o.append(_mesh(b));o+=[s.box((q*v*.24,-v*.41,v*.42),(v*.2,.012,v*.28),s.mat('#ffd98a',e=3)) for q in(-1,1)];e=spoj(s,o);schovaj(e);return e
def bublina(s,x,y,z,w,h,c,strana=1):m=s.mat(c,rough=.4,coat=.5,e=.12);s.box((x,y,z),(w,.16,h),m,.18);q=s.poly([(0,0),(.5*strana,0),(-.25*strana,-.55)][::strana],-.08,.08,m);q.rotation_euler=RX;q.location=(x-.1*strana,y,z-h/2+.04)
def krava(s,x,y,k=1,rz=0):
    b=s.mat('#fbfbf7',rough=.7);c=s.mat('#20242b',rough=.7);r=s.mat('#ffb0b8',rough=.6);o=[s.box((0,0,1.02),(1.75,.82,.86),b,.28),s.box((1.1,0,1.5),(.62,.58,.62),b,.2),s.box((1.42,0,1.34),(.3,.5,.34),r,.12),s.sph((-.2,-.38,1.15),.33,c,(1.1,.25,.8),20),s.sph((.45,-.38,.92),.2,c,(1,.25,1.2),16),s.sph((-.7,-.36,.88),.18,c,(1,.25,1),16),s.sph((.98,-.27,1.68),.14,c,(1,.35,1),14),s.sph((.1,0,.58),.24,r,(1.1,1,.7),18)]
    o+=[s.cyl((q,w*.26,.32),.11,.64,b,.02,n=14) for q in(-.62,.62) for w in(-1,1)]+[s.cyl((q,w*.26,.06),.125,.12,c,.02,n=14) for q in(-.62,.62) for w in(-1,1)]+[s.sph((1.02,w*.4,1.62),.13,c if w<0 else b,(.6,1.3,.6),12) for w in(-1,1)]+[s.cyl((1.04,w*.2,1.88),.05,.18,s.mat('#d9c9a0',rough=.5),0,n=10,r2=.01) for w in(-1,1)]+[s.sph((1.26,w*.2-.0,1.6),.05,c,n=10) for w in(-1,1)]+[s.sph((1.57,w*.12,1.36),.035,c,n=8) for w in(-1,1)]
    e=spoj(s,o);e.location=(x,y,0);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def flasa(s,x,y,z,k=1):
    g=s.mat('#dff3ff',rough=.05,alpha=.28,coat=1);m=s.mat('#fbfdff',rough=.4,e=.25);s.cyl((x,y,z+.95*k),.52*k,1.7*k,m,.08,n=48);s.cyl((x,y,z+2.0*k),.52*k,.45*k,m,0,n=48,r2=.25*k);s.cyl((x,y,z+1.05*k),.56*k,2.0*k,g,.08,n=48);s.cyl((x,y,z+2.45*k),.27*k,.6*k,g,0,n=40);s.cyl((x,y,z+2.4*k),.23*k,.35*k,m,0,n=40);s.cyl((x,y,z+2.8*k),.32*k,.16*k,s.mat('#38a0ff',rough=.3,coat=.6),.03,n=40)
def pohar6(s,x,y,z,k=1):s.cyl((x,y,z+.42*k),.27*k,.74*k,s.mat('#fbfdff',rough=.4,e=.25),0,n=40,r2=.33*k);s.cyl((x,y,z+.52*k),.3*k,1.04*k,s.mat('#dff3ff',rough=.05,alpha=.25,coat=1),0,n=40,r2=.39*k)
def letak6(s,x,y,z,k,c,sv=False,rz=0):
    """Stojaci príbalový leták, zložený na harmoniku"""
    b=s.mat('#fbf9f2',rough=.75,e=.25 if sv else 0);t=s.mat('#5b6b75',rough=.8);o=[]
    for j in(-1,0,1):
        r=j*.32;q=[s.box((0,0,1.5),(.98,.03,3.0),b),s.box((0,-.025,2.72),(.8,.02,.22),s.mat(c,rough=.4,e=.4))]+[s.box((-.06*(i%3),-.025,2.4-i*.2),(.74-.1*(i%3),.02,.07),t) for i in range(11)]
        if sv and j==0:q+=[s.box((0,-.035,1.4),(.84,.03,.34),s.mat('#ffe14d',e=1.0))]
        e=spoj(s,q);e.location=(j*.94,abs(j)*.16,0);e.rotation_euler=(0,0,r);o.append(e)
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;e.rotation_euler=(-.06,0,rz);return e
def okno6(s,x,z,w,h,y=2.6,noc=True):
    s.box((x,y,z),(w,.05,h),s.mat('#0f2a5a' if noc else '#bfe8ff',e=.7 if noc else 1.0));b=s.mat('#f6faf8',rough=.5);[s.box(p,d,b) for p,d in(((x,y-.05,z),(.07,.06,h)),((x-w/2,y-.05,z),(.09,.08,h+.09)),((x+w/2,y-.05,z),(.09,.08,h+.09)),((x,y-.05,z+h/2),(w,.08,.09)),((x,y-.09,z-h/2),(w+.3,.2,.1)))]
def sneh6(s,n=170,y=(-3,4),z=(.4,9)):f=s.sph((0,0,-60),.03,s.mat('#ffffff',e=.8),n=8);[s.copy(f,(rnd.uniform(-5,5),rnd.uniform(*y),rnd.uniform(*z)),None,(rnd.uniform(.7,1.4),)*3) for _ in range(n)]
if W=='lak': # tri letáky, v strednom je zvýraznený riadok; fľaša mlieka a krava
    s=S('doplatky',**RN);krajina(s,lambda x,y:max(0,y-6)**1.3*.25,-16,16,-10,20,'#2c6b47');vecer(s,10,.7);s.area((-3,-11,9),(0,0,1.8),5,1050,(1,.92,.78),True)
    for i,(x,c) in enumerate(((-2.7,'#38c8ff'),(0,'#2dffa6'),(2.7,'#ffb52e'))):letak6(s,x,1.5+(.35 if i!=1 else 0),0,1.05 if i!=1 else 1.3,c,i==1,(i-1)*-.12)
    flasa(s,-.95,-1.0,0,.82);pohar6(s,.15,-1.45,0,.9);krava(s,2.05,-.75,.95,math.pi+.45);p=s.mat('#fbfdff',rough=.3,e=.15)
    [s.cyl((x,y,.07),.2,.12,p,.03,n=32) for x,y in((-2.2,-1.5),(-2.75,-1.15),(-1.8,-1.95))];[s.box((x,y,.135),(.3,.03,.02),s.mat('#b9c6cc')) for x,y in((-2.2,-1.5),(-2.75,-1.15),(-1.8,-1.95))]
    osoba(s,(-2.75,-.2,0),'#c8102e',1.75,math.pi-.6,False);tr=s.mat('#4fa05e',rough=.9);[s.cyl((rnd.uniform(-5,5),rnd.uniform(-4,3),.06),.015,.18,tr,n=5,r2=.002) for _ in range(260)]
    les(s,lambda x,y:max(0,y-6)**1.3*.25,lambda x,y:y>6,420,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,8,18);s.cam((0,-15,4.6),(0,.2,1.9),31);s.render('j6-lak',.4)
if W=='psy': # nočná mapa, jeden balónik = jedna ambulancia
    s=S('doplatky',**R);relief(s,he=.55,st=TZ);D=DD()['odbory']['psychiater'];assert sum(p for _,p,_ in D['mesta'])==60;B=[]
    for c in C7[:6]:m=s.mat(c,rough=.18,coat=1,e=.55);q=spoj(s,[s.sph((0,0,0),.17,m,(1,1,1.18),24),s.cyl((0,0,-.215),.035,.05,m,0,n=10,r2=.012)]);schovaj(q);B.append(q)
    n=0;ni=s.mat('#dfe9ee',e=.35)
    for g,p,(la,lo) in D['mesta']:
        x,y=xy(la,lo);h=vyska(la,lo);s.cyl((x,y,h+.02),.06,.05,s.mat('#ffd98a',e=2),n=16)
        for i in range(p):
            a=i*2.4+n;r=.0 if p==1 else .15*math.sqrt(i+.4);z=h+.72+.1*(i%3)+.05*(n%4);q=(x+r*math.cos(a),y+r*math.sin(a)*.8,z);s.copy(B[n%6],q);s.line([(x,y,h+.03),(q[0],q[1],z-.22)],.0055,ni);n+=1
    assert n==60;mapa_svetla(s);s.cam((0,-12.8,12.6),(0,-.1,.3),29.4);s.render('j6-psy',.5)
if W=='kby': # model kĺbu na podstavci, pacientka a lekár
    s=S('doplatky',**RS);studio(s,.85,820);b=s.mat('#f3ead6',rough=.45,coat=.4);z=stupen(s,0,.3,.4,'#ff5f5f',1.5)
    s.cyl((0,.3,z+.62),.3,1.2,b,.03,n=40,r2=.24);[s.sph((q*.24,.3,z+1.36),.46,b,(1,.9,.66),36) for q in(-1,1)];s.sph((0,.3,z+1.1),.42,b,(1,.9,.9),36);[s.sph((q*.25,.3,z+2.1),.48,b,(1,.95,.8),36) for q in(-1,1)];s.sph((0,.3,z+2.45),.42,b,(1,.9,1),36);s.cyl((0,.3,z+3.0),.24,1.6,b,.03,n=40,r2=.3);s.sph((0,-.22,z+2.0),.25,b,(1,.6,1.15),24)
    r=s.mat('#ff3b3b',rough=.3,e=2.2);s.tor((0,.3,z+1.74),.66,.05,r);s.tor((0,.3,z+1.74),.88,.028,r);s.tor((0,.3,z+1.74),1.1,.016,r);[s.cyl((q*.3,.3,z+1.72),.33,.1,s.mat('#7fd4ff',rough=.2,e=.5),.04,n=30) for q in(-1,1)];s.point((0,-.9,z+1.7),50,(1,.25,.2),.3)
    doktor(s,(2.15,-.2,0),2.35,-.35);s.line([(2.0,-.55,1.52),(2.02,-.7,1.2),(2.2,-.72,1.1),(2.34,-.58,1.25)],.03,s.mat(ZEL,e=.6),typ='NURBS');senior(s,(-2.15,-.3,0),'#8b5cf6',2.25,.35);s.cam((0,-15,4.6),(0,.2,2.1),36);s.render('j6-kby',.5)
def srdce3(s,p,k,c='#ff3b4a'):
    P=[(16*math.sin(t)**3/17,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17) for t in np.linspace(0,2*math.pi,80)[:-1]];o=s.poly(P,-.22,.22,s.mat(c,rough=.2,coat=1,e=.3),.05);o.rotation_euler=RX;o.location=p;o.scale=(k,)*3;return o
if W=='srd': # srdce, baktéria a pľúca na rovnakých podstavcoch s krabičkami
    s=S('doplatky',**RS);studio(s,.85,800);K=[balik(s,c) for c in C7[:6]];schovaj(*K)
    for i,c in enumerate(('#ff5f6f','#8fe04a','#ff9fc0')):
        X=(i-1)*2.75;z=stupen(s,X,.4,.45,c,1.18);[s.copy(K[(i*2+j)%6],(X+(j%3-1)*.62,-.62-.32*(j//3)*0,.45+.15 if 0 else z+.2),(0,0,rnd.uniform(-.1,.1)),(.52,)*3) for j in range(3)]
        if i==0:srdce3(s,(X,.55,z+1.5),.82);s.line([(X-1.0,.1,z+1.45),(X-.45,.1,z+1.45),(X-.3,.1,z+1.75),(X-.1,.1,z+1.05),(X+.12,.1,z+1.95),(X+.28,.1,z+1.45),(X+1.0,.1,z+1.45)],.03,s.mat('#ffffff',e=2.5))
        elif i==1:
            m=s.mat('#7ed63f',rough=.3,coat=.7,e=.25);s.cyl((X,.55,z+1.45),.5,.95,m,.0,(0,math.pi/2+.5,0),40);[s.sph((X+q*.475*math.cos(.5),.55,z+1.45+q*-.475*math.sin(.5)),.5,m,n=30) for q in(-1,1)];d=s.mat('#c9ff9a',e=.8);[s.sph((X+rnd.uniform(-.55,.55),.08,z+1.45+rnd.uniform(-.25,.25)),.06,d,n=10) for _ in range(9)]
            for j in range(12):a=j*math.pi/6;x_,z_=X+.98*math.cos(a),z+1.45+.72*math.sin(a);s.line([(X+.72*math.cos(a),.55,z+1.45+.5*math.sin(a)),(x_,.5,z_),(X+1.15*math.cos(a+.12),.5,z+1.45+.88*math.sin(a+.12))],.022,m,typ='NURBS')
        else:
            m=s.mat('#ff8fb0',rough=.45,coat=.5,e=.15);[s.sph((X+q*.45,.55,z+1.25),.5,m,(.78,.6,1.45),32) for q in(-1,1)];[s.sph((X+q*.52,.5,z+.85),.42,m,(.85,.62,.95),28) for q in(-1,1)];t=s.mat('#eaf4ff',rough=.4);s.cyl((X,.4,z+2.05),.11,.8,t,.02,n=24);[s.line([(X,.4,z+1.7),(X+q*.18,.25,z+1.5),(X+q*.42,.2,z+1.25)],.07,t,typ='NURBS') for q in(-1,1)];[s.tor((X,.4,z+1.8+j*.13),.115,.02,s.mat('#9fc8d8')) for j in range(5)]
    s.cam((0,-15,4.6),(0,.3,1.6),32);s.render('j6-srd',.45)
if W=='pob': # domček v každom meste s pobočkou
    s=S('doplatky',**R);relief(s,he=.6);D=DD()['pobocky'];T={};[T.setdefault(m,[]).append((la,lo)) for la,lo,m,_ in D['body']];assert len(T)==D['miest']==77;P=[dom6(s,c,st) for c,st in(('#f1e2c4','#c0432f'),('#dff0ea','#1f8f6d'),('#f7d9a8','#2f6fb0'))]
    for i,(m,b) in enumerate(sorted(T.items())):la=sum(q[0] for q in b)/len(b);lo=sum(q[1] for q in b)/len(b);x,y=xy(la,lo);h=vyska(la,lo);k=.85+.09*min(len(b),12);s.copy(P[i%3],(x,y,h-.01),(-.12,0,rnd.uniform(-.25,.25)),(k,)*3)
    mapa_svetla(s);s.cam((0,-12.8,12.0),(0,-.1,0),31);s.render('j6-pob',.5)
if W=='sti': # busta so svietiacou štítnou žľazou v tvare motýľa
    s=S('doplatky',**RS);studio(s,.85,760);b=s.mat('#9fd6e6',rough=.18,coat=1,e=.05);z=stupen(s,0,.5,.35,'#38c8ff',1.75);s.sph((0,.5,z+.35),1.35,b,(1.05,.62,.55),40);s.cyl((0,.5,z+1.35),.44,1.3,b,.02,n=44,r2=.4);s.sph((0,.45,z+2.75),.92,b,(.84,.92,1.08),44);s.sph((0,-.42,z+2.6),.14,b,(.8,1,1.3),16)
    g=s.mat('#ff9a2e',rough=.2,e=2.4)
    for q in(-1,1):o=s.sph((q*.25,.0,z+1.38),.25,g,(.78,.4,1.35),24);o.rotation_euler=(0,q*.35,0);o=s.sph((q*.2,.02,z+1.12),.18,g,(.8,.4,1.0),20)
    s.box((0,-.02,z+1.26),(.26,.12,.14),g,.05);s.tor((0,-.1,z+1.28),.78,.018,s.mat('#ffd98a',e=2.2),RX);s.point((0,-1.0,z+1.3),42,(1,.6,.2),.2)
    for x,y,h,k,c in((-1.9,.1,2.9,1,'#ffb52e'),(1.95,.2,3.4,.85,'#ff6fa5'),(-1.35,-.6,1.35,.7,'#38c8ff'),(1.55,-.7,1.7,.75,'#ffe14d')): # motýle
        m=s.mat(c,rough=.4,e=.7);[setattr(s.sph((x+q*.2*k,y,h+w*.14*k),.2*k,m,(1,.12,.8 if w>0 else .62),14),'rotation_euler',(0,q*w*-.6,q*.5)) for q in(-1,1) for w in(-1,1)];s.cyl((x,y,h),.03*k,.42*k,s.mat('#1a2230'),.01,n=8)
    doktor(s,(2.55,-.35,0),1.75,-.3);osoba(s,(-2.55,-.35,0),'#c8102e',1.75,.3,False);s.cam((0,-15,4.4),(0,.3,1.95),36);s.render('j6-sti',.45)
if W=='kra': # mapa Európy, zasvieti 25 krajín
    s=S('doplatky',**R);s.floor(-.05,(.003,.02,.045),.18);s.lights(.9,10);s.area((-7,-6,10),(0,0,0),4,1150,(1,.95,.86),True);E_=json.load(open(os.environ.get('NE','/tmp/ne/c.json')));A2={'DE','CZ','SI','IE','NL','SK','AT','HU','PL','BE','FR','ES','DK','CY','SE','IT','LV','FI','LU','IS','PT','NO','HR','MT','GR'};assert len(A2)==25==DD()['zoznam']['krajin']
    from shapely.geometry import shape,box as sbox;la0=math.radians(52);q0=10.
    def pr(lo,la): # Lambertova plochojevná projekcia
        l,f=math.radians(lo-q0),math.radians(la);k=math.sqrt(2/(1+math.sin(la0)*math.sin(f)+math.cos(la0)*math.cos(f)*math.cos(l)));return(k*math.cos(f)*math.sin(l)*13.2,k*(math.cos(la0)*math.sin(f)-math.sin(la0)*math.cos(f)*math.cos(l))*13.2-.6)
    m0=s.mat('#1a2c3a',rough=.7);zi=s.mat('#22c48a',rough=.4,e=.28,coat=.4);sk_=s.mat('#ffd23e',rough=.35,e=.7);hr=s.mat('#aef5dc',e=1.2);K=[balik(s,c) for c in C7[:6]];schovaj(*K);n=0
    for f in E_['features']:
        a=f['properties']['ISO_A2_EH'];g=shape(f['geometry']).buffer(0).intersection(sbox(-26,33.5,45,72))
        if g.is_empty:continue
        L=sorted([q for q in(g.geoms if hasattr(g,'geoms') else[g]) if q.geom_type=='Polygon'],key=lambda q:-q.area);v=a in A2;h=(.34 if v else .1)
        for q in L:
            if q.area<(.02 if v else .15) and q is not L[0]:continue
            P=[pr(*c) for c in q.simplify(.05).exterior.coords][:-1]
            if len(P)<3:continue
            if sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))<0:P=P[::-1]
            s.poly(P,0,h,sk_ if a=='SK' else zi if v else m0,.012)
            if v:s.line([(x,y,h+.01) for x,y in P],.012,hr,True)
        if v:c=L[0].representative_point();x,y=pr(c.x,c.y);k=.3 if L[0].area<3 else .42;s.copy(K[n%6],(x,y,h+.28*k+.06),(0,0,rnd.uniform(-.4,.4)),(k,)*3);n+=1
    print('krajín',n);assert n==25;s.cam((.25,-10.4,12.6),(.25,-.2,0),32);s.render('j6-kra',.35)
if W=='koz': # kraje vysunuté podľa počtu kožných ambulancií
    s=S('doplatky',**R);D=dict(DD()['odbory']['koza']['kraje']);assert sum(D.values())==472;L=[(28,'#1d5a6a'),(45,'#1f8f8a'),(62,'#2dc49a'),(154,'#ffb52e')];TT={}
    for k in G['kraje']:
        n=k['n'].replace(' kraj','');v=D[n];h=.25+2.1*v/154;c='#'+''.join('%02x'%int(255*(q if q<=.0031308*12.92 else q)) for q in[np.interp(v,[a for a,_ in L],[int(b[1+2*i:3+2*i],16)/255 for _,b in L]) for i in range(3)]);m=s.mat(c,rough=.35,coat=.4,e=.12);P=[]
        for r in k['r']:p=okraj(r);s.poly(p,0,h,m,.01);s.line([(x,y,h+.012) for x,y in p],.013,s.mat('#eafff6',e=1.1),True);P=max(P,p,key=len)
        a=sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))/2;cx=sum((P[i-1][0]+P[i][0])*(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1]) for i in range(len(P)))/6/a;cy=sum((P[i-1][1]+P[i][1])*(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1]) for i in range(len(P)))/6/a;s.an(n,(cx,cy,h));TT[n]=(cx,cy,h)
    x,y,h=TT['Bratislavský'];osoba(s,(x-.05,y+.32,h),'#ffffff',.95,-.2,False);mapa_svetla(s);s.cam((0,-15.2,13.2),(-.1,-.1,.35),32);s.render('j6-koz',.35)
if W=='pn': # posteľ a tri týždne: 14 dní zamestnávateľ, potom Sociálna poisťovňa
    s=S('doplatky',**R);stena6(s,'#2a4a6e','#5a6675');b=s.mat('#fbf9f2',rough=.7);s.box((0,2.6,4.35),(6.6,.1,3.7),b,.05);s.box((0,2.52,5.95),(6.6,.08,.52),s.mat('#d0453a',rough=.45),.03)
    for d in range(21):
        x,z=(d%7-3)*.88,5.0-(d//7)*1.02;v=d<14;s.box((x,2.5,z),(.78,.1,.88),s.mat('#ff9a3c' if v else '#3aa0ff',rough=.4,e=.35),.06);napis(s,str(d+1),(x,2.42,z),.46,s.mat('#fff8ea' if v else '#eaf6ff',e=.9))
    dr=s.mat('#8d5a34',rough=.5,coat=.3);bi=s.mat('#f6faff',rough=.8);s.box((-.2,.55,.45),(4.6,1.9,.35),dr,.05);s.box((-.2,.55,.75),(4.4,1.75,.35),bi,.12);s.box((-2.55,.55,1.0),(.16,2.0,1.6),dr,.06);s.box((2.15,.55,.75),(.16,2.0,1.0),dr,.05);s.box((-1.85,.55,1.05),(.8,1.35,.32),bi,.14);s.box((.65,.52,.98),(2.9,1.86,.4),s.mat('#1f7ae0',rough=.85),.16);[s.box((.65+q*.72,-.42,.98),(.1,.02,.34),s.mat('#7fc0ff',rough=.8)) for q in(-1,0,1)]
    s.sph((-1.75,.45,1.42),.34,s.mat('#e8b893',rough=.6),n=26);s.sph((-1.85,.52,1.54),.35,s.mat('#5b3423',rough=.85),(1,1,.9),20);s.cyl((-1.42,.1,1.4),.028,.55,s.mat('#f4f7f6',rough=.3,e=.3),.01,(0,math.pi/2-.2,.5),12);s.sph((-1.14,-.02,1.46),.045,s.mat('#ff4a4a',e=2),n=12) # teplomer
    s.box((3.05,.6,.5),(.95,.9,1.0),dr,.04);s.cyl((2.9,.45,1.16),.16,.32,s.mat('#ff6f5f',rough=.4,coat=.6),.02,n=28);s.tor((3.08,.45,1.16),.09,.025,s.mat('#ff6f5f',rough=.4),RX);k=balik(s,'#2dffa6');s.copy(k,(3.2,.75,1.18),(0,0,-.3),(.55,)*3);medved(s,-3.05,-.6,0,.75);s.point((2.8,-.6,2.6),26,(1,.8,.5),.3);bez_odleskov();s.cam((0,-15,4.8),(0,.4,2.75),36);s.render('j6-pn',.4)
if W=='bol': # sklenená postava s miestami bolesti
    s=S('doplatky',**RS);studio(s,.85,780);g=s.mat('#8fc8ff',rough=.12,coat=1,alpha=.6,e=.18);r=s.mat('#ff3b3b',e=3);z=stupen(s,0,.5,.35,'#ff5f5f',1.3);j=lambda a,b,w:(s.line([a,b],w,g),s.sph(a,w,g,n=20),s.sph(b,w,g,n=20));Y=.5
    s.sph((0,Y,z+3.65),.4,g,(.9,.95,1.1),32);j((0,Y,z+3.2),(0,Y,z+2.9),.15);s.line([(0,Y,z+2.75),(0,Y,z+1.65)],.42,g);s.sph((0,Y,z+2.75),.44,g,(1.15,.8,.6),28);s.sph((0,Y,z+1.65),.42,g,(1,.8,.8),28)
    for q in(-1,1):j((q*.55,Y,z+2.72),(q*.82,Y,z+2.0),.14);j((q*.82,Y,z+2.0),(q*(.95 if q>0 else .42),Y-.25,z+1.4 if q>0 else z+1.62),.12);j((q*.22,Y,z+1.5),(q*.3,Y,z+.85),.18);j((q*.3,Y,z+.85),(q*.32,Y,z+.15),.14);s.sph((q*.34,Y-.14,z+.1),.17,g,(.8,1.5,.6),16)
    for x,h,k in((0,3.08,.75),(-.05,1.72,1.15),(.3,.88,.85),(-.56,2.72,.7)):s.sph((x,Y-.4,z+h),.1*k,r,n=18);[s.tor((x,Y-.42,z+h),(.2+.13*i)*k,.02*k,r,RX) for i in range(3)];s.point((x,Y-1.0,z+h),14,(1,.2,.15),.15)
    doktor(s,(2.35,-.4,0),2.1,-.3);s.line([(2.22,-.72,1.36),(2.24,-.86,1.08),(2.4,-.88,1.0),(2.52,-.75,1.12)],.028,s.mat(ZEL,e=.6),typ='NURBS');senior(s,(-2.35,-.4,0),'#23b39a',2.05,.3);s.cam((0,-15,4.6),(0,.3,2.2),34);s.render('j6-bol',.5)
def mri(s):
    b=s.mat('#f4f8fb',rough=.25,coat=.6);o=[s.tor((0,0,.42),.29,.135,b,RX),s.tor((0,-.08,.42),.225,.022,s.mat('#38e0ff',e=3),RX),s.tor((0,-.1,.42),.36,.012,s.mat('#2dffa6',e=2),RX),s.box((0,-.28,.3),(.2,.95,.05),s.mat('#dfe9ee',rough=.4),.02),s.box((0,-.5,.14),(.12,.3,.28),b,.02),s.box((0,.02,.06),(.62,.34,.12),b,.03),s.sph((0,-.02,.37),.055,s.mat('#e8b893',rough=.6),n=12),s.box((0,-.32,.36),(.13,.5,.07),s.mat('#1f7ae0',rough=.7),.03)];e=spoj(s,o);schovaj(e);return e
if W=='mri': # prístroj v každom meste, väčší = viac pracovísk
    s=S('doplatky',**R);D=DD()['odbory']['rezonancia'];assert D['pocet']==53 and D['miest']==24;relief(s,he=.8,st=[(90,'#16304a'),(600,'#1d3d5a'),(1500,'#44627c'),(2300,'#9fb3c3')],hranice='#38c8ff');M=mri(s)
    for g,p,(la,lo) in D['mesta']:x,y=xy(la,lo);h=vyska(la,lo);k=.62+.115*math.sqrt(p)*1.3;s.copy(M,(x,y,h-.02),(0,0,.12),(k,)*3);s.point((x,y-.35,h+.45),1.6,(.2,.85,1),.05);s.an(g,(x,y,h+.9*k))
    mapa_svetla(s);s.cam((-.12,-12.9,11.6),(-.12,-.1,.1),29.3);s.render('j6-mri',.4)
if W=='ras': # arnika, lipa a harmanček pred lekárňou
    s=S('doplatky',**RN);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.7);s.area((-4,-11,9),(0,0,1.5),5,900,(1,.9,.74),True);s.poly([(-9,-9),(9,-9),(9,.8),(-9,.8)],-.1,.04,s.mat('#5a6070',rough=.7));lekarnicka(s,0,3.6,True,2.3,0,.03);z6=s.mat('#2f8a4a',rough=.7);t6=s.mat('#5a3a22',rough=.9)
    for i in range(3):
        X=(i-1)*2.75;crepnik(s,X,-1.0,.04,1.05,('#c96a3c','#3a7fb0','#c96a3c')[i]);Z=1.0
        if i!=1:
            for j,(dx,h,k) in enumerate(((-.42,1.15,1.0),(.4,1.3,1.05),(0,1.85,1.25),(-.62,1.95,.7),(.62,2.05,.72))):s.line([(X+dx*.3,-1,Z),(X+dx*.7,-1,Z+h*.5),(X+dx,-1.0,Z+h)],.03,z6,typ='NURBS');kvet(s,(X+dx,-1.12,Z+h),k,'#ffb400' if i==0 else '#ffffff',14 if i==0 else 16,'#d97a00' if i==0 else '#ffc400')
            for a in range(7):q=s.sph((X+.42*math.cos(a*.9),-1+.35*math.sin(a*.9),Z+.18+.06*(a%3)),.26,z6,(1.2,.4,.22),10);q.rotation_euler=(0,-.5,a*.9)
        else:
            s.cyl((X,-1,Z+.55),.09,1.2,t6,.01,n=14,r2=.06);[s.sph((X+.62*math.cos(a)*r,-1+.5*math.sin(a)*r,Z+1.55+h),.42,s.mat('#5fb04a' if (int(a*3))%2 else '#74c455',rough=.85),n=16) for r,h,m_ in((1,0,7),(.65,.55,5),(0,.85,1)) for a in[2*math.pi*w/m_ for w in range(m_)]]
            for _ in range(34):a,u=rnd.uniform(math.pi,2*math.pi),rnd.uniform(-.35,1.1);w=.95-.45*max(0,u);s.sph((X+w*math.cos(a),-1+.92*w*math.sin(a),Z+1.5+u),.055,s.mat('#fff3a8',e=.8),n=8)
    osoba(s,(-1.4,-2.3,.04),'#c8102e',1.45,math.pi-.2,False);osoba(s,(1.4,-2.3,.04),'#1f7ae0',1.5,math.pi+.2,False);les(s,f,lambda x,y:y>6.5,360,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,19,8,17);s.cam((0,-15,4.8),(0,0,2.0),31);s.render('j6-ras',.4)
if W=='log': # logopéd a dieťa pri zrkadle, písmená v bublinách
    s=S('doplatky',**R);stena6(s,'#6a4a8a','#6a6480',700);bi=s.mat('#ffffff',e=.9)
    for x,z,w,h,c,t in((-2.35,5.0,1.55,1.3,'#ff6fa5','R'),(-.2,5.75,1.5,1.25,'#ffb52e','Š'),(2.15,5.05,1.5,1.25,'#23c4a0','L')):bublina(s,x,1.6,z,w,h,c,1 if x<0 else -1);napis(s,t,(x,1.48,z),.95,bi,h=.05)
    dr=s.mat('#d9a867',rough=.5,coat=.3);s.cyl((0,-.2,1.02),1.5,.14,dr,.04,n=60);s.cyl((0,-.2,.5),.16,1.0,dr,.02,n=24);s.cyl((0,-.2,.06),.75,.12,dr,.03,n=40);s.tor((0,.25,1.95),.62,.07,s.mat('#ffd23e',rough=.35,coat=.6),RX);s.cyl((0,.26,1.95),.6,.04,s.mat('#bfe0ff',metal=.6,rough=.08,e=.12),0,RX,48);s.cyl((0,.25,1.2),.05,.3,s.mat('#ffd23e'),n=12)
    osoba(s,(-1.95,.0,.45),'#ffb52e',1.75,-.55+1.1,False);s.box((-1.95,.1,.4),(.8,.7,.14),s.mat('#38a0ff',rough=.5),.05);[s.cyl((-1.95+a,.1+c,.18),.04,.36,dr,n=10) for a in(-.3,.3) for c in(-.25,.25)];doktor(s,(2.0,.1,0),2.5,-.45)
    for i,(x,y,t,c) in enumerate(((-.75,-.75,'A','#ff5f5f'),(-.15,-.95,'O','#38a0ff'),(.5,-.8,'E','#2dc48a'))):s.box((x,y,1.28),(.38,.38,.38),s.mat(c,rough=.45),.04,rot=(0,0,(i-1)*.2));napis(s,t,(x+.0,y-.2,1.28),.26,bi)
    medved(s,-3.1,-.9,0,.8);s.cam((0,-15,4.8),(-.3,.3,2.9),35);s.render('j6-log',.4)
if W=='odb': # tri skrine liekov, dve majú zámok
    s=S('doplatky',**R);stena6(s,'#1f5560','#5a6a70',700);K=[balik(s,c) for c in C7];schovaj(*K);dr=s.mat('#e9f2ee',rough=.45,coat=.4);g=s.mat('#bfe6ff',rough=.04,alpha=.16,coat=1);zl=s.mat('#ffc23a',metal=.8,rough=.22,e=.1)
    for i in range(3):
        X=(i-1)*2.6;zam=i<2;s.box((X,1.75,2.6),(2.4,.1,4.8),s.mat('#17434a',rough=.7));[s.box((X+q*1.18,1.35,2.6),(.1,.9,4.8),dr,.02) for q in(-1,1)];[s.box((X,1.35,.25+j*.94),(2.36,.9,.09),dr,.01) for j in range(6)]
        for j in range(5):
            for a in range(4):s.copy(K[rnd.randrange(7)],(X-.82+a*.55,1.25,.25+j*.94+.05+.29),(0,0,rnd.uniform(-.05,.05)+0),(.52,.7,1.05))
        if zam:
            s.box((X,.86,2.6),(2.3,.04,4.7),g,.0);[s.box((X+q,.84,2.6),(.05,.05,4.7),dr) for q in(-1.13,0,1.13)];s.box((X,.7,2.55),(.62,.2,.52),zl,.08);s.tor((X,.72,2.85),.21,.055,s.mat('#dfe6ea',metal=.9,rough=.2),RX);s.cyl((X,.58,2.58),.06,.03,s.mat('#3a2a10'),0,RX,16);s.box((X,.58,2.47),(.05,.03,.14),s.mat('#3a2a10'))
        else:s.point((X,.2,3.0),32,(.5,1,.8),.3);[s.box((X+q*1.13,.5,2.6),(.05,.75,4.7),g) for q in(-1,1)]
    doktor(s,(-1.25,-.7,0),2.35,.1);k_=[s.tor((0,0,.35),.17,.05,zl,RX),s.cyl((0,0,-.05),.04,.6,zl,n=14),s.box((.09,0,-.28),(.16,.06,.07),zl),s.box((.08,0,-.14),(.13,.06,.06),zl)];k_=spoj(s,k_);k_.location=(-.55,-1.0,1.75);k_.scale=(1.35,)*3;k_.rotation_euler=(0,.35,0);osoba(s,(1.95,-.6,0),'#c8102e',2.2,-.1,False);bez_odleskov();s.cam((0,-15,4.8),(0,.4,2.5),33);s.render('j6-odb',.4)
if W=='zmp': # personálne oddelenie: kartička poisťovne sa mení
    s=S('doplatky',**R);stena6(s,'#7a5230','#6a625c',680);dr=s.mat('#8d5a34',rough=.45,coat=.35);bi=s.mat('#f6faf8',rough=.5);s.box((.9,.5,1.15),(4.2,1.4,.14),dr,.04);[s.box((.9+q*1.9,.5,.55),(.14,1.2,1.1),dr,.02) for q in(-1,1)];s.box((.9,-.1,.65),(3.7,.06,.9),s.mat('#a56c3f',rough=.5))
    s.box((2.25,.55,2.0),(1.35,.1,.95),s.mat('#1a2230',rough=.3),.05);s.box((2.25,.6,1.4),(.12,.1,.5),s.mat('#1a2230'));s.box((2.25,.48,2.0),(1.2,.02,.8),s.mat('#1c5a8a',e=.6));s.box((2.25,.5,1.24),(.6,.4,.04),s.mat('#1a2230'),.02);doktor(s,(1.0,1.45,.1),2.55,-.1,'#23b39a');osoba(s,(-2.0,-.6,0),'#c8102e',2.35,.45,False)
    for i,(x,c) in enumerate(((-1.75,'#ff8a3c'),(1.75,'#2dc48a'))): # dve veľké kartičky, medzi nimi šípky
        o=[s.box((0,0,0),(2.35,.1,1.5),s.mat(c,rough=.3,coat=.7,e=.12),.12),s.box((-.72,-.07,.22),(.5,.03,.38),s.mat('#ffe08a',metal=.7,rough=.25),.05),s.box((.35,-.07,.38),(1.0,.03,.13),bi),s.box((0,-.07,-.18),(1.9,.03,.1),s.mat('#ffffff',alpha=.7)),s.box((-.25,-.07,-.42),(1.4,.03,.1),s.mat('#ffffff',alpha=.7))];e=spoj(s,o);e.location=(x,1.9,4.55+(.12 if i else -.12));e.rotation_euler=(0,(-.1,.1)[i],(.16,-.16)[i])
    z=s.mat('#ffffff',e=1.6)
    for q in(-1,1):s.line([(-.75*q,1.6,4.6+q*1.05),(0,1.6,4.6+q*1.35),(.72*q,1.6,4.6+q*1.05)],.05,z,typ='NURBS');a=s.cyl((.76*q,1.6,4.6+q*1.0),.17,.3,z,0,(0,math.radians(135) if q>0 else math.radians(-45),0),24,.0)
    list_(s,(.2,.3,1.24),.6,(0,0,.1),6);s.cyl((-.55,.35,1.36),.13,.28,s.mat('#38a0ff',rough=.4,coat=.6),.02,n=24);s.cyl((-3.1,1.6,.4),.38,.8,s.mat('#e8efec',rough=.6),.04);[s.sph((-3.1+.26*math.cos(a),1.6+.26*math.sin(a),1.15+.14*(a%2)),.28,s.mat('#2f8a55',rough=.8),(1,1,1.5),12) for a in(0,1.3,2.6,3.9,5.2)]
    bez_odleskov();s.cam((0,-15,4.8),(0,.4,2.75),35);s.render('j6-zmp',.4)
if W=='ado': # zimná dedina, sestra prichádza k babke
    s=S('doplatky',**RN);f=NIZ;krajina(s,f,-16,16,-10,20,'#9db4d2');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.6),5,700,(1,.88,.7),True);s.poly([(-.9,-9),(1.3,-9),(1.75,1.2),(.65,1.2)],-.1,.05,s.mat('#6a7488',rough=.8));b=s.mat('#f0dcb8',rough=.8);st=s.mat('#a83e2e',rough=.7);sn=s.mat('#f4f8ff',rough=.9);w=s.mat('#ffcf80',e=2.4);dr=s.mat('#6b4226',rough=.7)
    X,Y=.6,2.5;s.box((X,Y,1.35),(4.6,2.6,2.7),b,.03);o=s.poly([(-2.65,0),(2.65,0),(0,1.9)],-1.5,1.5,st);o.rotation_euler=RX;o.location=(X,Y,2.65)
    for q in(-1,1):s.box((X+q*1.36,Y,3.72),(3.35,3.1,.16),sn,.06,(0,q*math.atan2(1.9,2.65),0))
    s.box((X+1.35,Y+.3,4.35),(.42,.42,1.2),s.mat('#8a4a38',rough=.8),.02);s.box((X+1.35,Y+.3,5.0),(.54,.54,.12),sn,.04);[s.sph((X+1.45+i*.16,Y+.3,5.4+i*.38),.15+.06*i,s.mat('#dfe8f5',rough=1,alpha=.5),n=16) for i in range(4)]
    s.box((X+.6,Y-1.32,1.05),(1.15,.08,2.1),s.mat('#ffe2a8',e=1.4));s.box((X+.02,Y-1.72,1.05),(.08,.95,2.05),s.mat('#1f7a5f',rough=.5),.02);s.box((X-1.3,Y-1.32,1.5),(1.3,.08,1.05),w);[s.box((X-1.3+a,Y-1.38,1.5+c),(d,.05,h),s.mat('#f6faf8'),.01) for a,c,d,h in((0,0,.06,1.05),(0,0,1.3,.06),(-.67,0,.09,1.15),(.67,0,.09,1.15),(0,.56,1.4,.09),(0,-.56,1.5,.12))]
    s.point((X+.6,Y-2.0,1.5),40,(1,.8,.45),.3);s.point((X-1.3,Y-2.0,1.6),26,(1,.75,.4),.3);senior(s,(X+.62,Y-1.35,.05),'#8b5cf6',1.75,.0)
    osoba(s,(-.55,-1.55,.05),'#ffffff',2.1,math.pi-.45,True);k=s.mat('#c8102e',rough=.4,coat=.5);s.box((-1.12,-1.75,.62),(.62,.26,.46),k,.06);s.tor((-1.12,-1.75,.88),.12,.025,s.mat('#7a0a1c'),RX);s.cross((-1.12,-1.9,.62),.13,s.mat('#ffffff',e=.8),h=.03,up=True);s.cross((-.62,-1.18,1.05),.1,s.mat(ZEL,e=1),h=.03,up=True)
    P=domy(s,True);[(s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.3,)*3),s.point((x,y-1.2,f(x,y)+.5),16,(1,.6,.22),.12)) for i,(x,y,r) in enumerate(((-4.2,5.0,.35),(5.0,5.6,-.35),(-2.3,8.2,.15),(2.9,8.8,-.15)))];T=[strom(s,.9,z) for z in('#1f5a3c','#26694a')];schovaj(*T);[s.copy(T[i%2],(x,y,f(x,y)),None,(k,)*3) for i,(x,y,k) in enumerate(((-2.9,1.2,1.7),(-3.6,-.2,1.3),(3.5,.4,1.5),(4.1,2.0,1.9),(3.3,-2.0,1.0)))]
    m=s.mat('#f4f8ff',rough=.9);[s.sph((2.55,-1.4,z),r,m,n=24) for z,r in((.32,.4),(.86,.29),(1.27,.2))];s.cyl((2.55,-1.6,1.27),.045,.3,s.mat('#ff8a3c'),0,RX,12,0);[s.sph((2.55+q*.07,-1.58,1.34),.026,s.mat('#14181f'),n=8) for q in(-1,1)]
    les(s,f,lambda x,y:y>7.5 or abs(x)>5.5,300,-15,15,3,18,(1,1.9));sneh6(s);hviezdy(s,120,17,19,8,17);s.cam((0,-15,4.8),(.1,.2,2.2),33);s.render('j6-ado',.45)
if W=='pel': # obrie kvety, zrnká peľu a kýchajúca postavička
    s=S('doplatky',**RN);f=NIZ;krajina(s,f,-16,16,-10,20,'#3a7a45');vecer(s,10,.75);s.area((-4,-11,9),(0,0,1.8),5,1000,(1,.92,.72),True);z6=s.mat('#3b9a50',rough=.7)
    for x,y,h,k,c,st in((-2.3,1.2,3.5,1.75,'#ffffff','#ffc400'),(2.35,1.0,3.9,1.9,'#ff8fc0','#ffd23e'),(.15,2.2,4.7,1.8,'#a98bff','#ffe14d'),(-3.2,-.6,1.9,1.05,'#ffb400','#d97a00'),(3.15,-.7,2.0,1.05,'#ffffff','#ffc400')):
        s.line([(x*.8,y,0),(x*.95,y,h*.5),(x,y,h)],.055*k**.5,z6,typ='NURBS');kvet(s,(x,y-.12,h),k,c,16,st)
        for q in(-1,1):o=s.sph((x*.9+q*.35,y,h*.33),.42,z6,(1.3,.35,.25),14);o.rotation_euler=(0,-q*.6,0)
    zl=s.mat('#ffd23e',rough=.5,e=.75);o=[s.sph((0,0,0),.13,zl,n=18)]
    for i in range(18):t=math.acos(1-2*(i+.5)/18);a=i*2.4;d=(math.sin(t)*math.cos(a),math.sin(t)*math.sin(a),math.cos(t));q=s.cyl(tuple(.145*w for w in d),.022,.05,zl,n=6,r2=.004);q.rotation_euler=Vector(d).to_track_quat('Z','Y').to_euler();o.append(q)
    G6=spoj(s,o);schovaj(G6);n=0
    while n<46:
        x,y,z=rnd.uniform(-3.7,3.7),rnd.uniform(-2.4,.6),rnd.uniform(.5,5.2)
        if abs(x)<1.0 and z<2.9:continue
        s.copy(G6,(x,y,z),(rnd.uniform(0,6),rnd.uniform(0,6),0),(rnd.uniform(.55,1.35),)*3);n+=1
    osoba(s,(0,-1.0,0),'#1f7ae0',2.6,.0,False);s.sph((0,-1.0-.115*2.6,.765*2.6),.075,s.mat('#ff4a3a',rough=.4,e=.8),n=16);bi=s.mat('#ffffff',rough=.9);q=s.box((.34,-1.42,1.62),(.46,.03,.42),bi,.0,(.15,.35,.1));s.line([(.42,-1.02,1.32),(.5,-1.25,1.45),(.4,-1.38,1.6)],.105,s.mat('#1f7ae0',rough=.65),typ='NURBS');s.sph((.38,-1.42,1.64),.1,s.mat('#e8b893',rough=.6),n=14)
    s.box((-1.45,-1.6,.3),(.8,.5,.55),s.mat('#38a0ff',rough=.6),.05);[s.box((-1.45+rnd.uniform(-.2,.2),-1.65,.62+i*.05),(.34,.03,.3),bi,0,(rnd.uniform(-.4,.4),rnd.uniform(-.4,.4),i)) for i in range(3)]
    tr=s.mat('#4fb060',rough=.9);[s.cyl((rnd.uniform(-5,5),rnd.uniform(-4,3),.1),.018,.28,tr,n=5,r2=.002) for _ in range(420)];les(s,f,lambda x,y:y>7,340,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,8,17);s.cam((0,-15,4.6),(0,.1,2.45),33);s.render('j6-pel',.45)
if W=='kon': # cesta z letáku, závora a stopka pred krabičkou
    s=S('doplatky',**RN);f=NIZ;krajina(s,f,-16,16,-10,20,'#27504a');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.6),5,820,(1,.9,.74),True);b=s.mat('#f6f2e6',rough=.8);t=s.mat('#5b6b75',rough=.8);s.poly([(-2.1,-9),(2.1,-9),(1.75,5.5),(-1.75,5.5)],-.1,.05,b)
    for i in range(16):y=-7.2+i*.75;[s.box((-.2-.12*(i%3),y,.06),(2.7-.25*(i%3),.13,.02),t)] if i%6!=3 else s.box((-.75,y,.06),(1.7,.26,.03),s.mat('#2dc48a',e=.4))
    kv=s.mat('#c9d3de',metal=.8,rough=.25);R1=s.mat('#e0262e',rough=.35,e=.35);bi=s.mat('#fbfdff',rough=.4,e=.2);s.box((-2.35,-.2,.6),(.5,.5,1.2),s.mat('#ffc23a',rough=.4),.05);[s.box((-2.3+.32+i*.64,-.25,1.12),(.64,.13,.24),R1 if i%2==0 else bi,.01) for i in range(7)];s.box((2.4,-.2,.52),(.22,.3,1.04),s.mat('#ffc23a',rough=.4),.04);s.sph((-2.35,-.2,1.32),.13,s.mat('#ff5a3a',e=5),n=16);s.point((-2.35,-.7,1.5),16,(1,.3,.15),.15)
    X,Z=-1.45,3.35;s.cyl((X,.35,1.4),.075,2.9,kv,n=18);P=[(1.12*math.cos(math.pi/8+i*math.pi/4),1.12*math.sin(math.pi/8+i*math.pi/4)) for i in range(8)];o=s.poly([(a*1.09,c*1.09) for a,c in P],-.05,.05,bi,.01);o.rotation_euler=RX;o.location=(X,.3,Z);o=s.poly(P,-.05,.05,R1,.01);o.rotation_euler=RX;o.location=(X,.22,Z);napis(s,'STOP',(X,.14,Z),.72,s.mat('#ffffff',e=1.5))
    k=balik(s,'#38c8ff');s.copy(k,(1.0,2.2,1.25),(0,0,-.2),(2.5,)*3);s.box((1.0,2.3,.32),(3.0,1.7,.6),s.mat('#17343c',rough=.4,coat=.5),.05);s.box((1.0,1.43,.58),(3.0,.03,.05),s.mat('#38c8ff',e=2));s.point((1.2,.6,2.6),45,(.8,.95,1),.3);osoba(s,(-.75,-1.9,.05),'#ffb52e',1.95,math.pi-.25,False);doktor(s,(2.0,-1.35,.05),2.05,.5+math.pi*0-.8,'#ffffff')
    for x,y,q in((-3.2,2.2,1),(3.3,2.6,1.1)):s.cyl((x,y,1.5*q),.05,3*q,s.mat('#1a2430',metal=.6),n=12);s.sph((x,y,3.05*q),.18,s.mat('#ffe2a8',e=4),n=16);s.point((x,y-.4,2.8*q),36,(1,.8,.45),.2)
    les(s,f,lambda x,y:y>6.5 or abs(x)>4 and y>1,400,-15,15,1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,19,8,17);s.cam((0,-15,4.8),(0,.2,2.1),36);s.render('j6-kon',.45)
if W=='oci': # tabuľa u očného: čísla podľa krajov, od najväčšieho
    s=S('doplatky',**R);stena6(s,'#1d4f6a','#55646f',560);D=DD()['odbory']['oci'];assert D['pocet']==587==sum(v for _,v in D['kraje']);K=D['kraje'];print(K);b=s.mat('#fbfdff',rough=.5,e=.55);t=s.mat('#14202a',rough=.6);s.box((0,2.55,3.95),(4.75,.14,5.5),s.mat('#26364a',rough=.4),.08);s.box((0,2.47,3.95),(4.5,.06,5.25),b,.04);
    for (n,v),x,z,k in zip(K,(0,-1.08,1.08,-1.15,1.15,-1.5,0,1.5),(5.75,4.5,4.5,3.45,3.45,2.5,2.5,2.5),(1.3,.86,.8,.64,.6,.5,.46,.43)):napis(s,str(v),(x,2.42,z),k,t);napis(s,dict(Bratislavský='BA',Košický='KE',Žilinský='ZA',Nitriansky='NR',Prešovský='PO',Banskobystrický='BB',Trnavský='TT',Trenčiansky='TN')[n],(x,2.42,z-.42*k-.15),.5 if k>1 else .42 if k>.6 else .38,s.mat('#0f7a8f',rough=.6))
    s.box((-.6,2.42,1.52),(2.6,.03,.07),s.mat('#2dc48a',e=.6));s.box((1.25,2.42,1.52),(.9,.03,.07),s.mat('#ff5a5a',e=.6))
    doktor(s,(2.75,.2,0),2.4,-.3);s.cyl((2.05,.6,2.35),.03,1.5,s.mat('#d9a867',rough=.5),0,(0,-.85,0),12);osoba(s,(-1.7,-1.6,0),'#c8102e',2.2,math.pi+.25,False);s.sph((-2.0,-1.35,1.72),.17,s.mat('#26364a',rough=.4),(1,.4,1.3),18)
    okuliare(s,(.75,-.6,1.25),1.15,'#ffb52e',.15);s.cyl((.75,-.45,.5),.42,1.0,s.mat('#e9f2ee',rough=.4,coat=.4),.04,n=40);bez_odleskov();s.cam((0,-15,4.8),(0,.4,3.15),34.5);s.render('j6-oci',.3)
if W=='nez': # stena 28 × 28 priehradok, každá obálka je jedno hlásenie, zelené poslali pacienti a rodičia
    s=S('doplatky',**R);stena6(s,'#123848','#46565f',620);assert 28*28==784;a=.205;b=s.mat('#0d2a36',rough=.6);s.box((0,2.5,4.0),(28*a+.3,.2,28*a+.3),b,.04);E1=[];P=s.mat('#c3a878',rough=.7)
    for c,e in(('#fff4dc',.12),('#2dffa6',.75)):m=s.mat(c,rough=.6,e=e);o=spoj(s,[s.box((0,0,0),(a*.84,.05,a*.6),m,.006),s.box((-a*.17,-.03,a*.08),(a*.5,.012,.012),P,0,(0,.62,0)),s.box((a*.17,-.03,a*.08),(a*.5,.012,.012),P,0,(0,-.62,0))]);schovaj(o);E1.append(o)
    n=0
    for j in range(28):
        for i in range(28):s.copy(E1[1 if n<266 else 0],((i-13.5)*a,2.36,4.0+(j-13.5)*a),(rnd.uniform(-.05,.05),rnd.uniform(-.05,.05),0));n+=1
    assert n==784;m=s.mat('#2f7fd0',rough=.35,coat=.5);X=2.35;s.box((X,-.6,.85),(1.05,.85,1.3),m,.12);s.box((X,-1.05,1.12),(.7,.04,.09),s.mat('#0d1f33'),.02);s.cross((X,-1.05,.68),.17,s.mat('#ffffff',e=.8),h=.04,up=True);[s.box((X+q*.35,-.6,.12),(.1,.6,.24),s.mat('#1a2430')) for q in(-1,1)];q=s.copy(E1[1],(X-.12,-1.2,1.22),(.5,.2,0),(2.6,)*3)
    osoba(s,(-1.9,-.6,0),'#ff6fa5',2.0,-.2,False);osoba(s,(-1.2,-.85,0),'#ffd23e',1.15,.1,False);senior(s,(1.05,-.9,0),'#8b5cf6',1.9,-.5);[s.copy(E1[1],p,r,(2.4,)*3) for p,r in(((-2.45,-1.15,1.2),(0,.2,.2)),((.55,-1.3,1.1),(0,-.25,-.1)))];bez_odleskov();s.cam((0,-15,4.8),(0,.4,3.1),31);s.render('j6-nez',.4)
if W=='tab': # podoby liekov: tableta vpredu, okolo kapsula, sirup, masť, ampulka, kvapky
    s=S('doplatky',**RS);studio(s,.85,820);bi=s.mat('#fbfdff',rough=.28,coat=.7,e=.06);rh=s.mat('#c9d6de',rough=.5);z=stupen(s,0,-.3,.3,'#2dffa6',1.75);o=[s.cyl((0,0,0),1.12,.34,bi,.13,n=80),s.box((0,0,.17),(1.9,.07,.03),rh,.0)];e=spoj(s,o);e.location=(0,-.3,z+1.18);e.rotation_euler=(math.radians(68),.25,.0);[s.cyl((x,y,z+.1),.24,.16,bi,.05,n=40) for x,y in((-.85,-1.35),(-.3,-1.55),(.35,-1.5),(.9,-1.3))]
    z2=stupen(s,-2.75,.7,.55,'#38c8ff',.95);g=s.mat('#ff8a2e',rough=.1,alpha=.8,coat=1,e=.15);s.cyl((-2.75,.7,z2+.75),.5,1.45,g,.08,n=48);s.cyl((-2.75,.7,z2+1.6),.24,.35,g,.02,n=32);s.cyl((-2.75,.7,z2+1.85),.3,.3,bi,.03,n=36);s.cyl((-2.75,.7,z2+.7),.515,.75,s.mat('#fff6e4',rough=.6),0,n=48);s.cross((-2.75,.17,z2+.7),.17,s.mat(ZEL,e=.7),h=.03,up=True)
    z3=stupen(s,2.75,.7,.55,'#ff6fa5',.95);k=spoj(s,[s.cyl((0,0,.3),.34,.62,s.mat('#ff5f7f',rough=.12,coat=1,e=.2),0,n=40),s.sph((0,0,.61),.34,s.mat('#ff5f7f',rough=.12,coat=1,e=.2),n=32),s.cyl((0,0,-.3),.32,.62,s.mat('#ffd23e',rough=.12,coat=1,e=.2),0,n=40),s.sph((0,0,-.61),.32,s.mat('#ffd23e',rough=.12,coat=1,e=.2),n=32)]);k.location=(2.75,.7,z3+1.0);k.rotation_euler=(.1,.45,0)
    z4=stupen(s,-1.35,2.3,1.5,'#a98bff',.8);m=s.mat('#e9eef4',metal=.5,rough=.3);s.cyl((-1.35,2.3,z4+.14),.2,.28,s.mat('#a98bff',rough=.4),.02,n=32);s.cyl((-1.35,2.3,z4+.85),.32,1.15,m,.04,n=40).scale=(1,.62,1);s.box((-1.35,2.3,z4+1.45),(.72,.06,.16),m,.01);s.box((-1.35,2.08,z4+.85),(.42,.02,.5),s.mat('#a98bff',rough=.4,e=.3),.01)
    z5=stupen(s,1.35,2.3,1.5,'#ffb52e',.8);g2=s.mat('#8fd8ff',rough=.05,alpha=.55,coat=1,e=.2);s.cyl((1.35,2.3,z5+.55),.27,1.1,g2,.05,n=36);s.cyl((1.35,2.3,z5+1.25),.1,.4,g2,0,n=28,r2=.07);s.sph((1.35,2.3,z5+1.5),.14,g2,n=24);s.cyl((1.35,2.3,z5+.4),.24,.7,s.mat('#38c8ff',rough=.1,e=.7),0,n=36)
    s.cam((0,-15,5.4),(0,.4,1.75),33);s.render('j6-tab',.45)
if W=='ger': # 100 postavičiek, jedna = jedna ambulancia
    s=S('doplatky',**R);relief(s,he=.6,st=[(90,'#2c5a4a'),(600,'#34705a'),(1500,'#6a8f80'),(2300,'#c3d3cb')]);D=DD()['odbory']['geriater'];assert D['pocet']==100==sum(p for _,p,_ in D['mesta']);n=0;OB_=[]
    for g,p,(la,lo) in sorted(D['mesta'],key=lambda q:-q[2][0]):
        x,y=xy(la,lo);v=.62
        for i in range(p):
            for t_ in range(60):
                r=.0 if t_==0 and i==0 else .13*math.sqrt(i+t_*.35);a=i*2.4+t_*.7;q=(x+r*math.cos(a),y+r*math.sin(a))
                if all((q[0]-w[0])**2+(q[1]-w[1])**2>.031 for w in OB_):break
            OB_.append(q);la2,lo2=q[1]/1.74/KK+48.68,q[0]/1.74+19.7;h=max(vyska(la,lo),vyska(la2,lo2) if i<2 else 0);senior(s,(q[0],q[1],h-.02),LUD[n%7],v,rnd.uniform(-.4,.4));n+=1
    print('postavičiek',n);assert n==100;mapa_svetla(s);s.cam((-.15,-13.2,10.6),(-.15,-.1,.1),29.2);s.render('j6-ger',.35)
if W=='jed': # ráno do nemocnice, večer domov
    s=S('doplatky',**RN);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.65);s.area((-5,-11,9),(0,0,1.8),5,900,(1,.88,.68),True);s.poly([(-9,-9),(9,-9),(9,1.2),(-9,1.2)],-.1,.04,s.mat('#5a6272',rough=.7));N_=nemocnica(s,'#22c48a',3,1.3);N_.location=(0,3.0,0);N_.scale=(2.0,)*3
    C_=(0,3.4,2.6);R_=3.55 # oblúk dňa: slnko vľavo, mesiac vpravo
    s.line([(C_[0]+R_*math.cos(a),C_[1],C_[2]+R_*.92*math.sin(a)) for a in np.linspace(math.pi*.93,math.pi*.07,50)],.035,s.mat('#ffe2a8',e=1.6));zl=s.mat('#ffc23a',e=2.4);x,z=C_[0]+R_*math.cos(2.45),C_[2]+R_*.92*math.sin(2.45);s.sph((x,3.2,z),.46,zl,n=30);[s.box((x+.72*math.cos(a),3.2,z+.72*math.sin(a)),(.26,.06,.07),zl,.02,(0,-a,0)) for a in[i*math.pi/5 for i in range(10)]]
    x,z=C_[0]+R_*math.cos(.69),C_[2]+R_*.92*math.sin(.69);m=s.mat('#e8f0ff',e=1.5);P=[(.46*math.cos(a),.46*math.sin(a)) for a in np.linspace(math.pi*.5,math.pi*1.5,24)]+[(.2*math.cos(a),.46*math.sin(a)) for a in np.linspace(math.pi*1.5,math.pi*.5,24)][1:-1];o=s.poly([(q[0]*-1,q[1]) for q in P][::-1],-.05,.05,m,.01);o.rotation_euler=RX;o.location=(x,3.2,z)
    osoba(s,(-2.55,-.5,.04),'#c8102e',1.95,math.pi-.6,False);s.box((-2.1,-.75,.36),(.55,.24,.42),s.mat('#38a0ff',rough=.5),.06);s.tor((-2.1,-.75,.6),.1,.022,s.mat('#1a2430'),RX) # ráno prichádza s taškou
    osoba(s,(1.75,-.6,.04),'#c8102e',1.95,.35,False);bn=s.mat('#fbfdff',rough=.9,e=.15);s.tor((1.61,-.62,.36),.115,.05,bn);s.tor((1.61,-.62,.44),.115,.05,bn);barle(s,(1.3,-.85,.04),.75,'#ffb52e');osoba(s,(2.75,-.35,.04),'#ffb52e',2.0,-.4,False);srdce3(s,(2.3,-.5,2.35),.26)
    s.point((0,.6,1.6),55,(1,.85,.6),.3);les(s,f,lambda x,y:y>7,360,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,19,8,17);s.cam((0,-15,4.8),(0,.3,2.7),34);s.render('j6-jed',.45)
if W=='str': # veľký úsmev so strojčekom
    s=S('doplatky',**RS);studio(s,.85,860);d=s.mat('#fbfdff',rough=.14,coat=1,e=.12);g=s.mat('#ff7f93',rough=.35,coat=.6,e=.08);kv=s.mat('#e3e9f0',metal=.9,rough=.18,e=.08);A=lambda t,r=2.65:(r*math.sin(t),.9-r*.62*math.cos(t)+.9)
    for hz,zn in((2.55,1),(1.42,-1)):
        s.line([(*A(t,2.6),hz+zn*.52) for t in np.linspace(-1.12,1.12,30)],.36,g,typ='NURBS');Q=[]
        for i in range(10):
            t=(i-4.5)*.238;x,y=A(t);w=(.36,.32,.33,.36,.4)[abs(int(i-4.5+(.5 if i>4 else -.5)))-0 if 0 else min(4,int(abs(i-4.5)))]*1.55;o=s.sph((x,y,hz),.5,d,(w*.95,.42,1.05),28);o.rotation_euler=(0,0,t*.8);n_=(math.sin(t)*.8,-math.cos(t));q=(x+n_[0]*.24,y+n_[1]*.24);o=s.box((*q,hz-zn*.03),(.2,.12,.24),kv,.035,(0,0,t*.8));c=C7[i%5];o=s.tor((q[0]+n_[0]*.07,q[1]+n_[1]*.07,hz-zn*.03),.085,.028,s.mat(c,rough=.4,e=.8),(math.pi/2,0,t*.8));Q.append((q[0]+n_[0]*.05,q[1]+n_[1]*.05,hz-zn*.03))
        s.line(Q,.022,kv,typ='NURBS')
    osoba(s,(-2.75,-1.3,0),'#ffb52e',1.55,.35,False);doktor(s,(2.75,-1.3,0),1.9,-.35);k=spoj(s,[s.cyl((0,0,0),.03,.8,kv,n=12),s.cyl((0,-.03,.48),.15,.03,s.mat('#dff3ff',metal=.9,rough=.04),0,RX,28),s.tor((0,-.03,.48),.15,.02,kv,RX)]);k.location=(2.2,-1.65,1.3);k.rotation_euler=(0,-.5,0);s.cam((0,-15,4.4),(0,.2,1.7),35);s.render('j6-str',.4)
if W=='pre': # biela dodávka dopravnej služby, pri každom kilometri jedna minca
    s=S('doplatky',**RN);f=NIZ;krajina(s,f,-16,16,-10,20,'#a3b8d4');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.6),5,760,(1,.9,.74),True);c=[(-6.0,-1.7),(-2.5,-1.35),(1.0,-.7),(3.1,.9),(2.4,3.1),(-.6,4.3),(-2.6,6.2),(-1.2,9)];P=[(a[0]+(b_[0]-a[0])*i/14,a[1]+(b_[1]-a[1])*i/14) for a,b_ in zip(c,c[1:]) for i in range(14)];P=[tuple(np.mean(P[max(0,i-5):i+6],0)) for i in range(len(P))]
    F6=lambda x,y:max(f(x+a,y+c) for a in(-.7,0,.7) for c in(-.7,0,.7));s.line([(x,y,F6(x,y)-.72) for x,y in P],.82,s.mat('#3b4452',rough=.8),typ='NURBS');[s.box((P[i][0],P[i][1],F6(*P[i])+.105),(.42,.07,.02),s.mat('#e9eef5',e=.3),0,(0,0,math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0]))) for i in range(6,len(P)-3,3)]
    mi=minca(s,R=.36);schovaj(mi);bi=s.mat('#f4f8ff',rough=.5,e=.1)
    for n,i in enumerate(range(20,len(P)-8,9)):
        x,y=P[i];a=math.atan2(P[i+1][1]-P[i-1][1],P[i+1][0]-P[i-1][0]);x-=math.sin(a)*1.25;y+=math.cos(a)*1.25;z=f(x,y);s.box((x,y,z+.35),(.34,.14,.75),bi,.03);s.box((x,y-.075,z+.5),(.24,.02,.2),s.mat('#1f7ae0',e=.4));s.copy(mi,(x,y,z+1.25),(math.pi/2-.1,0,.2),(1.15,)*3);s.point((x,y-.6,z+1.2),7,(1,.8,.35),.1);print(n)
    b=s.mat('#f6f9fb',rough=.25,coat=.8);g=s.mat('#14263a',rough=.06,coat=1);t=s.mat('#14181f',rough=.7);z6=s.mat('#1f9f78',rough=.35,e=.2) # dodávka smerom doprava
    o=[s.box((-.3,0,.98),(2.6,1.2,1.25),b,.14),s.box((1.15,0,.72),(1.15,1.14,.75),b,.16),s.box((.95,0,1.2),(.75,1.08,.62),b,.14),s.box((1.24,0,1.24),(.36,.98,.42),g,.06,(0,.5,0)),s.box((-.3,-.61,.78),(2.5,.02,.16),z6),s.box((1.15,-.58,.78),(1.0,.02,.16),z6),s.box((.85,-.56,1.24),(.45,.03,.36),g,.03),s.box((-.25,-.61,1.22),(.55,.02,.36),g,.03),s.box((1.72,0,.5),(.1,1.0,.16),t,.03)]
    o+=[s.cyl((x,q*.5,.32),.3,.2,t,.04,RX,30) for x in(-1.0,1.05) for q in(-1,1)]+[s.cyl((x,-.61,.32),.16,.02,s.mat('#c9d3de',metal=.8,rough=.3),0,RX,24) for x in(-1.0,1.05)]+[s.sph((1.72,q*.4,.72),.1,s.mat('#fff4cf',e=8),(.5,1,.9),14) for q in(-1,1)]+[_mesh(s.cross((-1.05,-.63,1.24),.2,z6,h=.03,up=True))]
    v=spoj(s,o);v.location=(-1.75,-1.2,.08);v.rotation_euler=(0,0,.16);v.scale=(1.02,)*3;s.point((.3,-1.4,.9),26,(1,.9,.65),.15)
    e_=domy(s,True);[(s.copy(e_[i%4],(x,y,f(x,y)),(0,0,r),(1.35,)*3),s.point((x,y-1.2,f(x,y)+.5),16,(1,.6,.22),.12)) for i,(x,y,r) in enumerate(((-3.9,1.9,.35),(4.7,4.6,-.35),(-4.6,4.6,.3)))];N_=nemocnica(s,'#22c48a',3,1.0);N_.location=(-.2,10.6,f(0,10.6));N_.scale=(1.0,)*3;s.point((-.2,8.6,f(0,9)+1),40,(.7,1,.9),.3)
    senior(s,(-3.2,-2.9,.05),'#8b5cf6',1.75,math.pi+.3);osoba(s,(-2.4,-3.0,.05),'#1f9f78',1.85,math.pi+.1,True);les(s,f,lambda x,y:(y>7.5 and abs(x)>2.6) or abs(x)>5.6 and y>2,320,-15,15,2,18,(1,1.9));sneh6(s,130);hviezdy(s,120,17,21,9,18);s.cam((0,-14.5,8.2),(0,.9,1.35),35);s.render('j6-pre',.45)
