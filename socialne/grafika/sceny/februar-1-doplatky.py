"""Scény Doplatkov na 1. až 14. februára 2027: python3 februar-1-doplatky.py <názov> (náhľad PCT=35).
Videá (1080 × 1920): mig por dop kol onk vel naj ucho lat zub int plu rp ct zil nah reh bio rep krv kar hom
Príspevky (1080 × 1350): zlk1 zlk2 cuk1 cuk2 nac1 nac2 stu1 stu2 voz1 voz2 dren1 dren2 hos1 hos2 hpv1 hpv2 spo1 spo2 mlk1 mlk2 oce1 oce2 teh1 teh2 sva1 sva2 hyg1 hyg2"""
import os
from importlib import import_module
os.environ.setdefault('VZORKY','36') # ako januar-6.py, s odšumením stačí
globals().update({k:v for k,v in vars(import_module('januar-6-doplatky')).items() if not k.startswith('__')})
rnd.seed(71);F=lambda:DD()['februar'];KV='#c9d3de';SK=['#e8b893','#d9a47c','#f0c8a4']
from n1 import virus
kalendar=import_module('januar-4-doplatky').kalendar
def blesk(s,p,k,r,m):o=s.poly([(.1,1),(-.42,-.08),(-.06,-.08),(-.2,-1),(.42,.2),(.06,.2),(.34,1)],-.09,.09,m,.03);o.rotation_euler=(math.pi/2,0,r) if 0 else (math.pi/2,r,0);o.location=p;o.scale=(k,)*3;return o
def tabulka(s,p,k,c,t,v=.5,ct='#ffffff'):x,y,z=p;s.box((x,y,z),(k,.12,k*.5),s.mat(c,rough=.4,coat=.5),.06);napis(s,t,(x,y-.08,z),v,s.mat(ct,e=.9))
def mravec(s,x,y,z,h,r,m):return s.cyl((x,y,z+h/2),r,h,m,.02,n=36)
def kocik(s,c,c2):
    m=s.mat(c,rough=.45,coat=.3);h=s.mat(c2,rough=.5);t=s.mat('#1a2230',rough=.5);kv=s.mat(KV,metal=.8,rough=.25);o=[s.sph((0,0,.36),.3,m,(1.15,.75,.62),24),s.sph((.14,0,.5),.27,h,(.8,.82,.95),24),s.sph((-.1,-.02,.55),.1,s.mat('#f0c8a4',rough=.6),n=14),s.sph((-.18,0,.47),.2,s.mat('#fbfdff',rough=.9),(1,.9,.5),16),_mesh(s.line([(-.3,0,.45),(-.52,0,.72),(-.6,0,.72)],.022,kv))]+[s.tor((x,y,.12),.1,.025,t,RX) for x in(-.2,.2) for y in(-.2,.2)]
    e=spoj(s,o);schovaj(e);return e
def mapa_t(s,kto,vec,vel,dz=0,**k):
    """Jedna vec v každom meste, veľkosť podľa počtu, popisy an() pre najväčšie"""
    relief(s,**k);n=0
    for i,(g,p,(la,lo)) in enumerate(sorted(kto,key=lambda q:-q[2][0])):x,y=xy(la,lo);h=vyska(la,lo);v=vel(p);s.copy(vec[i%len(vec)],(x,y,h+dz*v),(0,0,rnd.uniform(-.2,.2)),(v,)*3);s.an(g,(x,y,h+v));n+=p
    mapa_svetla(s);return n
def prapor(s,t,p,v,c):napis(s,t,p,v,s.mat(c,e=1.2))
if W=='mig': # sklenená hlava so žiariacim mozgom a bleskami
    s=S('doplatky',**RS);studio(s,.8,700);g=s.mat('#8fb8ff',rough=.08,coat=1,alpha=.34,e=.1);z=stupen(s,0,.4,.35,'#a98bff',1.75);s.sph((0,.4,z+.3),1.3,g,(1.1,.62,.5),40);s.cyl((0,.4,z+1.1),.42,1.2,g,.02,n=44);s.sph((0,.35,z+2.65),1.18,g,(.88,.95,1.08),48);s.sph((0,-.75,z+2.35),.16,g,(.8,1,1.2),16)
    m=s.mat('#ff7aa8',rough=.35,e=.75,coat=.6);r=random_=rnd
    for q in(-1,1):
        for i in range(46):t=math.acos(1-2*(i+.5)/46);a=i*2.4;s.sph((q*.34+.42*math.sin(t)*math.cos(a)*.8,.3+.62*math.sin(t)*math.sin(a),z+3.0+.5*math.cos(t)),.15,m,n=12)
    y_=s.mat('#ffd23e',rough=.3,e=2.2);[blesk(s,p,k,ro,y_) for p,k,ro in(((-1.75,.0,z+3.85),.62,-.5),((1.75,.0,z+3.85),.62,.5),((-2.0,-.1,z+2.4),.42,-1.0),((2.0,-.1,z+2.4),.42,1.0))];s.point((0,-1.2,z+3.0),45,(1,.5,.7),.3)
    doktor(s,(2.5,-.5,0),1.9,-.35);osoba(s,(-2.5,-.5,0),'#c8102e',1.85,.35,False);s.cam((0,-15,4.6),(0,.2,2.35),35);s.render('f1-mig',.5)
if W=='por': # kočík pri každej nemocnici s pôrodnicou
    s=S('doplatky',**R);relief(s,he=.6,st=TZ);K=[kocik(s,c,d) for c,d in(('#ff5f8f','#ff9fbc'),('#1f8fff','#7fc4ff'),('#ffb400','#ffd76a'),('#a05cff','#cfa8ff'))];P=F()['porodnice'];assert len(P)==42;V={}
    for i,q in enumerate(sorted(P,key=lambda q:-q['p'][0])):
        n=V[q['m']]=V.get(q['m'],0)+1;la,lo=q['p'];x,y=xy(la,lo);x+=(n-1)*.42;h=max(vyska(la,lo),vyska(la,lo+(n-1)*.2));s.copy(K[i%4],(x,y,h-.02),(0,0,rnd.uniform(-.35,.35)),(.92,)*3);s.point((x,y-.3,h+.55),1.6,(1,.85,.6),.05)
    mapa_svetla(s);s.cam((0,-12.8,11.6),(0,-.1,.1),29.6);s.render('f1-por',.4)
if W=='dop': # hora krabičiek a človek s jednou mincou
    s=S('doplatky',**RS);studio(s,.85,820);K=[balik(s,c) for c in C7];schovaj(*K);z=stupen(s,0,.7,.35,'#ffc23a',2.35);n=0
    for j,m in enumerate((5,4,3,2,1)):
        for i in range(m):s.copy(K[n%7],((i-(m-1)/2)*.86,.7+(j%2)*.05,z+.32+j*.62),(0,0,rnd.uniform(-.12,.12)),(1.02,1.0,1.02));n+=1
    mi=minca(s,R=.55);schovaj(mi)
    for x,h in((-2.75,6),(2.75,3)):[s.copy(mi,(x+rnd.uniform(-.04,.04),.3+rnd.uniform(-.04,.04),.1+i*.17),(0,0,i),(1,1,1.9)) for i in range(h)]
    s.copy(mi,(-1.35,-1.75,1.15),(math.pi/2-.1,0,.1),(.62,)*3);osoba(s,(-1.95,-1.55,0),'#c8102e',2.0,.3,False);senior(s,(1.95,-1.55,0),'#1f7ae0',1.95,-.3);s.point((-.6,-2.8,2.0),26,(1,.9,.6),.2);s.cam((0,-15,4.8),(0,.2,1.95),36);s.render('f1-dop',.45)
if W=='kol': # veľké koleno v ortéze, futbalista s barlami
    s=S('doplatky',**RS);studio(s,.85,820);z=stupen(s,0,.4,.4,'#ff8a3c',1.4);ko=s.mat('#e8b893',rough=.55);m=s.mat('#26364a',rough=.6);zl=s.mat('#38a0ff',rough=.35,e=.35,coat=.6);r=s.mat('#ff8a3c',e=2.4)
    A,B_,C_=(-1.35,.4,z+3.55),(.35,.4,z+2.75),(.0,.4,z+.35)
    def ud(a,b,r1,r2,mm):d=Vector(b)-Vector(a);o=s.cyl(tuple((Vector(a)+Vector(b))/2),r1,d.length,mm,.02,n=44,r2=r2);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
    L_=lambda a,b,t:tuple(Vector(a)+(Vector(b)-Vector(a))*t)
    s.sph(A,.62,ko,n=36);ud(A,B_,.62,.5,ko);s.sph(B_,.53,ko,n=36);ud(B_,C_,.48,.27,ko);s.sph(C_,.27,ko,n=24);s.sph((.28,.4,z+.16),.27,s.mat('#f4f7f6',rough=.5),(1.75,1,.75),28);ud(L_(A,B_,.3),L_(A,B_,.68),.63,.6,m);ud(L_(B_,C_,.28),L_(B_,C_,.62),.49,.4,m)
    ud((-.62,-.2,z+3.2),(.3,-.2,z+2.75),.075,.075,zl);ud((.3,-.2,z+2.75),(.17,-.2,z+1.5),.075,.075,zl);s.cyl((.32,-.2,z+2.75),.24,.12,zl,.03,RX,36);s.cyl((.32,-.28,z+2.75),.09,.1,s.mat('#ffffff',e=1),.01,RX,24);[s.tor((.35,.0,z+2.75),R_,.024,r,RX) for R_ in(.85,1.08)];s.point((.4,-1.6,z+2.8),30,(1,.6,.3),.3)
    b=s.mat('#fbfdff',rough=.4,coat=.5);t=s.mat('#14181f',rough=.5);X,Y,Z,Q=-1.55,-1.5,.42,.42;s.sph((X,Y,Z),Q,b,n=36)
    for i in range(12):t_=math.acos(1-2*(i+.5)/12);a=i*2.4;d=Vector((math.sin(t_)*math.cos(a),math.sin(t_)*math.sin(a),math.cos(t_)));o=s.cyl(tuple(Vector((X,Y,Z))+d*Q*.985),.115,.03,t,0,n=5);o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    osoba(s,(-2.55,-.4,0),'#c8102e',2.0,.35,False);barle(s,(-1.95,-.75,0),1.0);doktor(s,(2.35,-.35,0),2.25,-.35);s.cam((0,-15,4.6),(0,.2,2.1),36);s.render('f1-kol',.5)
if W=='onk': # stužka v každom meste, väčšia = viac ambulancií
    s=S('doplatky',**R);D=DD()['odbory']['onko'];assert D['pocet']==188;V_=[]
    for c in('#ff6fa5','#a98bff','#38c8ff','#ffd23e'):o=stuha(s,(0,0,-60),1,c);V_.append(_mesh(o));schovaj(V_[-1])
    n=mapa_t(s,D['mesta'],V_,lambda p:.27+.055*math.sqrt(p),.95,he=.55,st=TZ);assert n==188;s.cam((0,-12.8,11.6),(0,-.1,.15),29.4);s.render('f1-onk',.45)
if W=='vel': # dvadsať ľudí, traja svietia: viac ako jeden z desiatich
    s=S('doplatky',**R);stena6(s,'#1d4a5c','#55656f',640);b=s.mat('#fbf9f2',rough=.7);t=s.mat('#8a979d',rough=.8);s.box((0,2.5,4.75),(5.6,.08,3.4),b,.04);s.box((-1.1,2.44,6.0),(3.0,.02,.24),t);napis(s,'VEĽMI ČASTÉ',(0,2.43,4.95),.66,s.mat('#c2410c',rough=.6));s.box((0,2.45,4.95),(5.0,.02,.95),s.mat('#ffe14d',e=.35));[s.box((-.3-.25*(i%2),2.44,4.05-i*.3),(4.4-.5*(i%2),.02,.12),t) for i in range(3)]
    n=0
    for j in range(4):
        for i in range(5):
            x=(i-2)*1.42+(j%2)*.36-.18;y=1.2-j*1.15;sv=(i,j) in((3,0),(1,1),(3,3));osoba(s,(x,y,0),'#ff8a1c' if sv else('#4b6b86','#5a7d8c','#6a7a90')[(i+j)%3],1.72,rnd.uniform(-.2,.2),False);n+=1
            if sv:s.tor((x,y,.03),.52,.03,s.mat('#ffb52e',e=3));s.point((x,y-.5,1.0),12,(1,.6,.2),.1)
    assert n==20;bez_odleskov();s.cam((0,-15,5.2),(0,.2,2.5),35);s.render('f1-vel',.4)
if W=='naj': # jedna biela krabička na vrchu hory mincí
    s=S('doplatky',**RS);studio(s,.8,900);mi=minca(s,R=.27);schovaj(mi);H=3.1
    for i in range(900):
        t=rnd.random()**.6;z=H*(1-t);r=.35+2.45*t;a=rnd.uniform(math.pi*.92,math.pi*2.08);s.copy(mi,(r*math.cos(a),.6+r*.8*math.sin(a),max(.06,z+rnd.uniform(-.05,.05))),(rnd.uniform(-.7,.7),rnd.uniform(-.7,.7),rnd.uniform(0,6)),(1,1,1.4))
    s.cyl((0,.6,H/2),2.6,H,s.mat('#8a5a10',rough=.5,metal=.5),0,n=60,r2=.3);k=balik(s,'#2dffa6');s.copy(k,(0,.45,H+.52),(0,0,.12),(1.75,)*3);s.point((0,-.8,H+1.3),40,(1,.95,.8),.2);[s.box((q*math.cos(a)*1.55,.5,H+.75+math.sin(a)*1.2),(.4,.04,.05),s.mat('#ffe9a8',e=2.5),0,(0,-a if q>0 else a,0)) for q in(-1,1) for a in(0,.55,1.1)]
    osoba(s,(-2.3,-1.75,0),'#c8102e',1.45,math.pi-.45,False);osoba(s,(2.3,-1.75,0),'#1f7ae0',1.4,math.pi+.45,False);s.point((-2.4,-3.6,3.6),130,(1,.88,.6),.5);s.point((2.4,-3.6,3.2),110,(1,.85,.55),.5);s.cam((0,-15,4.8),(0,.2,2.15),35);s.render('f1-naj',.5)
if W=='ucho': # obrie ucho a zvukové vlny
    s=S('doplatky',**RS);studio(s,.85,840);m=s.mat('#f0b996',rough=.4,coat=.4,e=.05);t=s.mat('#c98a68',rough=.6);z=stupen(s,-.3,.5,.35,'#38c8ff',1.6);o=s.sph((-.35,.75,z+2.0),1.25,s.mat('#e3a884',rough=.5),(.86,.25,1.36),40)
    s.line([(-.95,.4,z+1.35),(-1.3,.35,z+2.2),(-1.0,.3,z+3.2),(-.2,.25,z+3.55),(.6,.3,z+3.1),(.75,.35,z+2.3),(.45,.35,z+1.5),(.2,.35,z+.85),(-.2,.35,z+.5),(-.55,.35,z+.75)],.26,m,typ='NURBS');s.sph((-.28,.32,z+.68),.42,m,(1,.7,1.05),24);s.line([(-.75,.35,z+2.9),(-.1,.25,z+2.95),(.25,.28,z+2.4),(.0,.3,z+1.7),(-.4,.3,z+1.35)],.18,m,typ='NURBS');s.sph((-.55,.35,z+1.95),.33,s.mat('#5a2f22',rough=.7),(.8,.5,1.1),24);s.sph((-.95,.25,z+1.85),.24,m,(.8,.8,1.2),18)
    w=s.mat('#38e0ff',e=2.6);[s.line([(1.15+.0+R_*math.cos(a),.2,z+2.0+R_*1.05*math.sin(a)) for a in np.linspace(-.75,.75,20)],.045,w) for R_ in(.25,.75,1.25)];s.point((1.6,-.8,z+2),24,(.3,.85,1),.2)
    osoba(s,(-2.75,-.7,0),'#ffb52e',1.8,.35,False);s.sph((-2.75-.2*1.8*.8,-.75,.8*1.8),.09,s.mat('#ff4a3a',e=1.6),n=12);doktor(s,(2.7,-.6,0),2.0,-.35);s.tor((2.7,-.86,1.86),.13,.025,s.mat(KV,metal=.8,rough=.2),RX);s.cam((0,-15,4.6),(0,.2,2.15),36);s.render('f1-ucho',.45)
if W=='lat': # kapsula zložená z guľôčok, jedna = jedna účinná látka
    s=S('doplatky',**RS);studio(s,.85,860);N=F()['latok'];a=.148;L=1.25;Q=[]
    for j in range(-30,31):
        for i in range(-30,31):x=(i+(j%2)*.5)*a;z=j*a*.866;Q.append((math.hypot(x,max(0,abs(z)-L)),x,z))
    Q=sorted(Q)[:N];print('guľôčok',len(Q),'polomer',Q[-1][0]);A_=[s.mat(c,rough=.25,coat=.8,e=.45) for c in('#2dffa6','#1fd48a','#6fffc8','#17b877')];B_=[s.mat(c,rough=.25,coat=.8,e=.45) for c in('#ffb52e','#ff8a3c','#ffd23e','#ff9a5c')];P=[s.sph((0,0,0),a*.47,m,n=14) for m in A_+B_];schovaj(*P);R_=Q[-1][0];w=.42;Z=3.2
    for d,x,z in Q:y=-.75*math.sqrt(max(0,1-(d/R_)**2))*1.2;s.copy(P[(4 if z<0 else 0)+rnd.randrange(4)],(x*math.cos(w)+z*math.sin(w),.4+y,Z-x*math.sin(w)+z*math.cos(w)))
    assert len(Q)==N;s.tor((0,.4,.03),1.9,.03,s.mat('#2dffa6',e=2));osoba(s,(-2.75,-.6,0),'#c8102e',1.5,math.pi-.6,False);doktor(s,(2.75,-.6,0),1.6,math.pi+.6);s.cam((0,-15,4.8),(0,.2,2.7),35);s.render('f1-lat',.4)
if W=='zub': # zub v každom meste s detským zubárom
    s=S('doplatky',**R);D=DD()['odbory']['detskyZubar'];assert D['pocet']==22 and D['miest']==10;v=[]
    for c in('#fbfdff',):q=zub(s,(0,0,-60),1,.5);v.append(q);schovaj(q)
    n=mapa_t(s,D['mesta'],v,lambda p:.8+.2*math.sqrt(p),.56,he=.7,st=[(90,'#4a3a7a'),(600,'#5a4a90'),(1500,'#8a7cc0'),(2300,'#d5cdf5')],hranice='#ffd1f0');assert n==22
    for g,p,(la,lo) in D['mesta']:x,y=xy(la,lo);s.point((x,y-.5,vyska(la,lo)+.7),3,(1,.8,.95),.05)
    s.cam((0,-12.8,11.6),(0,-.1,.15),29.6);s.render('f1-zub',.4)
def kapsula3(s,p,k,c1,c2,rot):
    a,b=(s.mat(c,rough=.12,coat=1,e=.25) for c in(c1,c2));e=spoj(s,[s.cyl((0,0,.36),.42,.74,a,0,n=48),s.sph((0,0,.73),.42,a,n=36),s.cyl((0,0,-.36),.4,.74,b,0,n=48),s.sph((0,0,-.73),.4,b,n=36)]);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
if W=='int': # dve kapsuly a výboj medzi nimi
    s=S('doplatky',**RS);studio(s,.8,760);za=stupen(s,-1.9,.5,.55,'#38c8ff',1.15);zb=stupen(s,1.9,.5,.55,'#ff8a3c',1.15);kapsula3(s,(-1.9,.5,za+1.75),1.35,'#38a0ff','#f4fbff',(0,.35,0));kapsula3(s,(1.9,.5,zb+1.75),1.35,'#ff8a3c','#fff4e4',(0,-.35,0));y_=s.mat('#ffe14d',e=4);v=s.mat('#c9a8ff',e=2.5)
    for m,r,dz in((y_,.06,0),(v,.028,.5),(v,.028,-.5)):s.line([(-1.2+i*.3,.35,2.35+dz+(0 if i in(0,8) else rnd.choice((-1,1))*rnd.uniform(.12,.34))) for i in range(9)],r,m)
    s.sph((0,.35,2.35),.2,s.mat('#fff6c0',e=6),n=20);s.point((0,-.8,2.4),60,(1,.85,.4),.3);osoba(s,(-.75,-1.5,0),'#c8102e',1.6,math.pi-.2,False);doktor(s,(.75,-1.5,0),1.7,math.pi+.25);s.cam((0,-15,4.6),(0,.2,2.2),36);s.render('f1-int',.55)
if W=='plu': # pľúca ako koruny stromov
    s=S('doplatky',**RS);studio(s,.8,860);h=s.mat('#8a5a34',rough=.7);z=stupen(s,0,.4,.35,'#ff9fc0',2.0);T_=z+4.35;s.cyl((0,.4,z+3.55),.17,1.6,h,.02,n=24);[s.tor((0,.4,z+2.95+i*.24),.18,.03,s.mat('#a9744a',rough=.7)) for i in range(6)];L=[s.mat(c,rough=.6,coat=.2,e=.12) for c in('#ff8fb0','#ff6f98','#ffb3c8','#f2557f')];P=[s.sph((0,0,0),.13,m,(1,.7,1),10) for m in L];schovaj(*P)
    for q in(-1,1):
        s.line([(0,.4,z+2.85),(q*.35,.35,z+2.55),(q*.8,.3,z+2.2)],.1,h,typ='NURBS')
        for a,b in((.55,3.0),(1.3,2.55),(1.35,1.75),(.95,1.15),(.5,1.5)):s.line([(q*.6,.32,z+2.36),(q*(.6+a)/2+q*.1,.3,z+(2.3+b)/2),(q*(a+.05),.25,z+b)],.045,h,typ='NURBS')
        n=0
        while n<330:
            x,y,w=rnd.uniform(.12,1.75),rnd.uniform(-.5,.5),rnd.uniform(.35,3.35);t=(w-.35)/3.0;W_=1.62*math.sqrt(max(0,1-(t*1.0)**2.4))*(.92 if t<.12 else 1);
            if x>W_ or (x<.35 and w<1.5 and q<0):continue
            e_=abs(y)/.5;d=1-min(1,(W_-x)/.35);
            if e_<.35 and d<.4 and rnd.random()<.55:continue
            s.copy(P[rnd.randrange(4)],(q*x,.3+y*.8,z+w),(rnd.uniform(-.6,.6),rnd.uniform(-.6,.6),0),(rnd.uniform(.7,1.25),)*3);n+=1
    s.point((0,-1.5,z+2),30,(1,.6,.7),.3);doktor(s,(2.6,-.5,0),2.05,-.35);s.line([(2.46,-.86,1.38),(2.48,-1.0,1.08),(2.66,-1.02,1.0),(2.8,-.9,1.12)],.03,s.mat(ZEL,e=.6),typ='NURBS');osoba(s,(-2.6,-.5,0),'#1f7ae0',1.9,.35,False);s.cam((0,-15,4.6),(0,.2,2.3),35);s.render('f1-plu',.45)
if W=='rp': # veľký recept so skratkou, mažiar a lekárnik
    s=S('doplatky',**R);stena6(s,'#1f5a4c','#5a6a66',660);b=s.mat('#fffdf4',rough=.8,e=.08);t=s.mat('#8a979d',rough=.8);tm=s.mat('#1a3f8f',rough=.5);s.box((0,2.1,3.75),(3.9,.08,5.0),b,.03,(-.04,0,0));s.box((-.7,2.0,5.9),(2.1,.03,.14),t);s.box((-.9,2.0,5.6),(1.7,.03,.12),t);s.cross((1.45,1.98,5.75),.26,s.mat(ZEL,e=.5),h=.03,up=True);napis(s,'Rp.',(-.55,1.96,4.35),1.75,tm);[s.box((-.1-.25*(i%2),1.98,3.35-i*.34),(3.0-.5*(i%2),.03,.12),t) for i in range(4)]
    s.line([(.5,1.9,1.75),(.8,1.9,2.0),(.9,1.9,1.65),(1.1,1.9,1.9),(1.25,1.9,1.7),(1.55,1.9,1.8)],.025,tm,typ='NURBS');dr=s.mat('#8d5a34',rough=.45,coat=.4);s.box((0,-.1,.85),(6.4,1.5,.14),dr,.04);s.box((0,.0,.42),(6.0,1.2,.8),s.mat('#174a40',rough=.5,coat=.4),.03)
    k=s.mat('#ffc23a',metal=.75,rough=.22,e=.1);s.cyl((-.2,-.35,1.38),.36,.86,k,.03,n=48,r2=.6);s.tor((-.2,-.35,1.81),.58,.055,k);s.cyl((-.2,-.35,.98),.42,.12,k,.03,n=44);o=s.cyl((.1,-.4,2.1),.075,1.3,s.mat('#fbfdff',rough=.3,coat=.6),.03,(0,.4,0),24);s.sph((.36,-.4,2.7),.13,s.mat('#fbfdff',rough=.3,coat=.6),n=18)
    doktor(s,(2.15,.75,.1),2.65,-.2);s.cross((2.3,.28,1.5),.1,s.mat(ZEL,e=1),h=.03,up=True);osoba(s,(-2.3,-1.35,0),'#c8102e',2.15,math.pi-.45,False);p=[balik(s,c) for c in('#38c8ff','#ffb52e')];schovaj(*p);s.copy(p[0],(1.35,-.45,1.2),(0,0,.2),(.85,)*3);s.copy(p[1],(-1.55,-.3,1.2),(0,0,-.2),(.85,)*3);bez_odleskov();s.cam((0,-15,4.8),(0,.4,2.9),36);s.render('f1-rp',.4)
if W=='ct': # prstence prístroja na seba: jeden = jedno pracovisko
    s=S('doplatky',**R);D=DD()['odbory']['ct'];assert D['pocet']==68 and D['miest']==33;relief(s,he=.7,st=[(90,'#1d2f52'),(600,'#26406a'),(1500,'#4f6c96'),(2300,'#b4c4e0')],hranice='#7f9dff');b=s.mat('#f4f8fb',rough=.25,coat=.6);o=spoj(s,[s.tor((0,0,.05),.15,.05,b),s.tor((0,0,.05),.105,.014,s.mat('#ff8a1c',e=5)),s.tor((0,0,.05),.2,.008,s.mat('#38c8ff',e=2))]);schovaj(o);n=0
    for g,p,(la,lo) in D['mesta']:
        x,y=xy(la,lo);h=vyska(la,lo);[s.copy(o,(x,y,h+i*.115),None,(1.12,)*3) for i in range(p)];n+=p;s.an(g,(x,y,h+p*.115+.1));s.point((x,y-.35,h+.3),1.0,(1,.75,.3),.05)
    assert n==68;mapa_svetla(s);s.cam((0,-13.0,10.4),(0,-.1,.35),29.4);s.render('f1-ct',.45)
if W=='zil': # sklenené nohy so žilami
    s=S('doplatky',**RS);studio(s,.8,780);g=s.mat('#ffd2b8',rough=.1,coat=1,alpha=.42,e=.12);z=stupen(s,0,.4,.35,'#5f7bff',1.55);b=s.mat('#3a5bff',rough=.3,e=1.3);v=s.mat('#8b5cf6',rough=.3,e=1.5);r=s.mat('#ff4a5a',rough=.3,e=1.1)
    for q in(-1,1):
        X=q*.72;s.cyl((X,.4,z+2.95),.36,2.0,g,.02,n=44,r2=.52);s.sph((X,.36,z+2.0),.38,g,(1,1,1.1),30);s.cyl((X,.4,z+1.1),.23,1.75,g,.02,n=44,r2=.37);s.sph((X,.12,z+.2),.27,g,(.85,1.7,.72),26)
        s.line([(X-.05,.05,z+.3),(X+.1,.08,z+1.0),(X-.12,.02,z+1.7),(X+.08,-.02,z+2.3),(X-.1,-.05,z+3.1),(X,-.08,z+3.9)],.042,r,typ='NURBS')
        if q<0:s.line([(X+.05,.0,z+.35)]+[(X+.05+.17*math.sin(i*1.9),.05-.05*(i>5),z+.5+i*.27) for i in range(1,13)],.062,v,typ='NURBS');[s.line([(X+.05+.17*math.sin(i*1.9),.03,z+.5+i*.27),(X-.22+.44*(i%2),.08,z+.62+i*.27)],.025,v) for i in range(2,9)]
        else:s.line([(X+.12,.02,z+.35),(X+.05,.02,z+1.4),(X+.12,-.04,z+2.4),(X+.08,-.08,z+3.9)],.045,b,typ='NURBS');s.cyl((X,.4,z+.95),.265,1.5,s.mat('#2a3a6a',rough=.7,alpha=.35),0,n=44,r2=.4)
    s.point((-.7,-1.2,z+1.6),18,(.6,.45,1),.2);doktor(s,(2.45,-.5,0),2.1,-.35);osoba(s,(-2.45,-.5,0),'#e0457b',2.0,.35,False);s.box((1.85,-1.0,1.25),(.2,.2,.34),s.mat('#f4f7f6',rough=.3),.05);s.line([(1.85,-1.0,1.1),(2.0,-1.1,.6),(2.6,-1.0,.3)],.025,s.mat('#1a2430'),typ='NURBS');s.cam((0,-15,4.6),(0,.2,2.25),35);s.render('f1-zil',.45)
if W=='nah': # deväť balení: tri stoja samy, šesť má dvojníka
    s=S('doplatky',**RS);studio(s,.85,860);K=[balik(s,c) for c in('#38c8ff','#2dffa6','#a98bff','#ff8a3c')];schovaj(*K)
    for i in range(3):X=(i-1)*2.35;z=stupen(s,X,2.4,1.9,'#ff8a3c',.95);s.copy(K[3],(X,2.4,z+.45),(0,0,.12*(i-1)),(1.4,)*3);s.point((X,1.0,z+1.2),16,(1,.65,.35),.2)
    for i in range(3):X=(i-1)*2.5;z=stupen(s,X,-.2,.35,('#38c8ff','#2dffa6','#a98bff')[i],1.12);[s.copy(K[i],(X+q*.5,-.2-q*.08,z+.33),(0,0,.1*q),(1.0,)*3) for q in(-1,1)];[s.box((X,-1.02,z+.18+w*.13),(.34,.05,.06),s.mat('#ffffff',e=1.4),.01) for w in(-.5,.5)]
    osoba(s,(-1.25,-3.0,0),'#c8102e',1.5,math.pi-.1,False);doktor(s,(1.25,-3.0,0),1.6,math.pi+.1);s.cam((0,-15,5.4),(0,.4,1.95),35);s.render('f1-nah',.45)
if W=='reh': # telocvičňa: bradlá, rebriny, fitlopta
    s=S('doplatky',**R);stena6(s,'#2a5f7a','#8a7a5a',700);dr=s.mat('#d9a867',rough=.5,coat=.3);kv=s.mat(KV,metal=.8,rough=.25)
    for X in(-2.15,2.15):[s.box((X+q*.95,2.5,2.9),(.12,.2,5.6),dr,.02) for q in(-1,1)];[s.cyl((X,2.35,.55+j*.5),.05,1.85,dr,.01,(0,math.pi/2,0),14) for j in range(11)]
    for q in(-1,1):s.cyl((0,.35+q*.55,1.3),.055,4.6,s.mat('#ff8a3c',rough=.35,coat=.6),.01,(0,math.pi/2,0),16);[s.cyl((x,.35+q*.55,.65),.045,1.3,kv,n=14) for x in(-1.9,1.9)]
    s.box((0,.35,.04),(5.0,1.6,.08),s.mat('#1f9f78',rough=.8),.03);osoba(s,(-.35,.35,.08),'#c8102e',2.3,.6,False);doktor(s,(1.25,-.75,0),2.3,-.5,'#23b39a');s.sph((-2.2,-1.1,.72),.72,s.mat('#8b5cf6',rough=.25,coat=.7),n=44);[s.tor((-2.2,-1.1,.72+d),math.sqrt(.5184-d*d)+.004,.012,s.mat('#c3aaff',rough=.3)) for d in(-.35,-.12,.12,.35)]
    for x,k,c in((2.55,1,'#ff5f7a'),(3.05,.75,'#38c8ff')):s.cyl((x,-1.1,.16*k),.05*k,.5*k,kv,0,(0,math.pi/2,0),12);[s.sph((x+q*.25*k,-1.1,.16*k),.16*k,s.mat(c,rough=.4),n=18) for q in(-1,1)]
    osoba(s,(-2.2,-1.05,1.38),'#ffb52e',1.35,.3,False);bez_odleskov();s.cam((0,-15,4.8),(0,.4,2.55),35);s.render('f1-reh',.4)
if W=='bio': # sklenená nádoba so živými bunkami, z ktorej tečie do ampuliek
    s=S('doplatky',**RS);studio(s,.8,740);kv=s.mat(KV,metal=.85,rough=.2);z=stupen(s,0,.5,.45,'#2dffa6',1.75);s.cyl((0,.5,z+.12),1.45,.24,kv,.04,n=64);s.cyl((0,.5,z+1.95),1.32,3.4,s.mat('#bff5e4',rough=.03,alpha=.14,coat=1),0,n=72);s.cyl((0,.5,z+3.75),1.45,.26,kv,.05,n=64);s.cyl((0,.5,z+4.05),.3,.4,kv,.03,n=30);[s.cyl((q*.8,.5,z+4.0),.07,.5,kv,n=14) for q in(-1,1)];s.cyl((0,.5,z+2.2),.04,3.0,kv,n=14);[s.box((0,.5,z+h),(1.3,.05,.2),kv,.02,(.4,0,.5*i)) for i,h in enumerate((1.0,2.0))]
    P=[]
    for c,d in(('#ff8fd0','#c81f7a'),('#7fe3ff','#1f6fd0'),('#ffe08a','#e07a00'),('#b6ff9a','#2a9f3a')):q=spoj(s,[s.sph((0,0,0),.24,s.mat(c,rough=.15,coat=1,alpha=.55,e=.45),(1,1,.9),24),s.sph((.03,-.06,.0),.1,s.mat(d,rough=.3,e=.9),n=14)]);schovaj(q);P.append(q)
    n=0;B=[]
    while n<58:
        a,r,h=rnd.uniform(0,6.28),1.08*math.sqrt(rnd.random()),rnd.uniform(.5,3.35);p=(r*math.cos(a),.5+r*math.sin(a),z+h)
        if any((Vector(p)-Vector(w)).length<.36 for w in B):
            if rnd.random()<.985:continue
        B.append(p);s.copy(P[n%4],p,(rnd.uniform(0,6),0,rnd.uniform(0,6)),(rnd.uniform(.75,1.15),)*3);n+=1
    s.point((0,-1.0,z+2.4),30,(.7,1,.9),.3);s.point((0,.5,z+3.4),40,(.6,1,.85),.4);s.line([(1.4,.3,z+.35),(1.9,-.1,z+.3),(2.05,-.6,.95)],.05,s.mat('#dff3ff',rough=.1,alpha=.6),typ='NURBS')
    for i,x in enumerate((1.75,2.1,2.45)):s.cyl((x,-.95,.2),.14,.4,s.mat('#dff3ff',rough=.05,alpha=.4,coat=1),.02,n=28);s.cyl((x,-.95,.14),.125,.24,s.mat('#2dffa6',rough=.2,e=.8),0,n=28);s.cyl((x,-.95,.44),.1,.1,s.mat('#8b5cf6',rough=.4),.01,n=24)
    doktor(s,(-2.5,-.6,0),2.15,.4);s.cam((0,-15,4.6),(0,.2,2.45),35);s.render('f1-bio',.45)
if W=='rep': # klíčiaca rastlinka so srdcom v každom z deviatich miest
    s=S('doplatky',**R);D=DD()['odbory']['repro'];assert D['pocet']==27 and D['miest']==9;m=s.mat('#ff6fa5',rough=.25,coat=1,e=.8);ze=s.mat('#4fd07a',rough=.5,e=.25);P=[(16*math.sin(t)**3/17,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17) for t in np.linspace(0,2*math.pi,60)[:-1]];h=s.poly(P,-.25,.25,m,.06);h.rotation_euler=RX;h.scale=(.24,)*3;h.location=(0,0,1.02);o=[_mesh(h),_mesh(s.line([(0,0,.3),(.05,0,.5),(0,0,.82)],.03,ze,typ='NURBS')),s.cyl((0,0,.15),.15,.3,s.mat('#f1e2c4',rough=.7),.02,n=30,r2=.22),s.cyl((0,0,.3),.2,.03,s.mat('#4a2f1c',rough=.9),0,n=24)]
    for q in(-1,1):l=s.sph((q*.17,0,.56),.16,ze,(1.2,.5,.3),14);l.rotation_euler=(0,-q*.6,0);o.append(l)
    e=spoj(s,o);schovaj(e);n=mapa_t(s,D['mesta'],[e],lambda p:.8+.1*math.sqrt(p)*1.4,0,he=.7,st=[(90,'#3a2f5a'),(600,'#4a3a6e'),(1500,'#7a6aa0'),(2300,'#cfc3ea')],hranice='#ff9fc8');assert n==27
    for g,p,(la,lo) in D['mesta']:x,y=xy(la,lo);s.point((x,y-.5,vyska(la,lo)+.9),4,(1,.6,.8),.05)
    s.cam((0,-12.8,11.0),(0,-.1,.25),29.6);s.render('f1-rep',.45)
if W=='krv': # osobná váha a kvapka krvi
    s=S('doplatky',**RS);studio(s,.8,820);b=s.mat('#f4f8fb',rough=.3,coat=.6);s.box((-.75,.0,.16),(2.6,2.2,.32),b,.12);s.box((-.75,-1.12,.17),(1.1,.03,.2),s.mat('#0f2a26',rough=.2),.01);napis(s,'? kg',(-.75,-1.15,.17),.24,s.mat('#2dffa6',e=2.2));s.tor((-.75,0,.33),.9,.03,s.mat('#2dffa6',e=1.5));osoba(s,(-.75,.1,.32),'#1f7ae0',3.6,.12,False)
    r=s.mat('#e01f34',rough=.1,coat=1,e=.35);X,Z=1.75,1.55;z=stupen(s,X,.3,.35,'#ff4a5a',1.05);s.sph((X,.3,z+.95),.85,r,n=44);s.cyl((X,.3,z+2.05),.7,1.5,r,0,n=48,r2=.02);[s.sph((X+q*.27,-.45,z+1.12),.14,s.mat('#fbfdff',rough=.2,e=.3),n=18) for q in(-1,1)];[s.sph((X+q*.25,-.57,z+1.12),.065,s.mat('#14181f'),n=12) for q in(-1,1)];s.line([(X-.22,-.5,z+.78),(X,-.56,z+.68),(X+.22,-.5,z+.78)],.03,s.mat('#5a0a14'),typ='NURBS');s.point((X,-1.6,z+1.4),22,(1,.6,.6),.3)
    s.cam((0,-15,4.6),(.2,.2,2.05),36);s.render('f1-krv',.45)
if W=='kar': # srdce v každom meste s kardiológom
    s=S('doplatky',**R);D=DD()['odbory']['kardio'];assert D['pocet']==385 and D['miest']==98;V_=[]
    for c in('#ff3b4a','#ff5f7f','#e0263a'):o=_mesh(srdce3(s,(0,0,-60),1,c));V_.append(o);schovaj(o)
    n=mapa_t(s,D['mesta'],V_,lambda p:.115+.05*math.sqrt(p),1.0,he=.6,st=[(90,'#2a2438'),(600,'#3a2f4a'),(1500,'#6a5a7a'),(2300,'#c9bcd6')],hranice='#ff8fa0');assert n==385;s.cam((0,-12.8,11.6),(0,-.1,.1),29.4);s.render('f1-kar',.5)
if W=='hom': # postupné riedenie: farba v kadičkách slabne
    s=S('doplatky',**RS);studio(s,.85,860);g=s.mat('#dff3ff',rough=.03,alpha=.2,coat=1);C_=('#8b2ff0','#a864f2','#c9a2f7','#e6d6fb','#f3f6fb');B=[(-2.55,1.3),(-1.35,.35),(0,-.1),(1.35,.35),(2.55,1.3)]
    for i,(x,y) in enumerate(B):z=stupen(s,x,y,.3+.0*i,'#a98bff',.62);s.cyl((x,y,z+.7),.45,1.4,g,0,n=48);s.tor((x,y,z+1.4),.45,.03,g);s.cyl((x,y,z+.48),.42,.92,s.mat(C_[i],rough=.1,alpha=.95-.14*i,coat=1,e=.35-.05*i),0,n=48)
    s.cyl((0,.6,4.35),.13,1.1,s.mat('#dff3ff',rough=.05,alpha=.4,coat=1),.02,n=28,r2=.13);s.cyl((0,.6,3.65),.035,.36,s.mat('#dff3ff',rough=.05,alpha=.5),0,n=16,r2=.09);s.sph((0,.6,5.15),.27,s.mat('#ff6fa5',rough=.4),(1,1,1.3),24);s.cyl((0,.6,4.1),.1,.5,s.mat('#8b2ff0',e=.8),0,n=20);s.sph((0,.6,3.2),.1,s.mat('#8b2ff0',rough=.1,e=1),(1,1,1.3),16)
    k=balik(s,'#a98bff');s.copy(k,(0,2.6,1.4),(0,0,.1),(1.9,)*3);s.box((0,2.6,.4),(2.4,1.0,.8),s.mat('#132a2c',rough=.3,coat=.6),.05);osoba(s,(-2.0,-2.6,0),'#c8102e',1.6,math.pi-.35,False);doktor(s,(2.0,-2.6,0),1.7,math.pi+.35);s.cam((0,-15,4.8),(0,.3,2.25),35);s.render('f1-hom',.45)
# ---- príspevky 9:23 (1080 × 1350)
P5=lambda:S('doplatky',**STUDIO)
KAM=lambda s,z=1.9,f=47,y=4.8:s.cam((0,-15,y),(0,.2,z),f)
def babatko(s,x,y,z,k,c):s.sph((x,y,z+.2*k),.22*k,s.mat(c,rough=.8),(1.7,1,.9),20);s.sph((x-.4*k,y,z+.27*k),.17*k,s.mat('#f0c8a4',rough=.6),n=20)
def ihla(s,p,k,rot,c='#38c8ff'):
    q=spoj(s,[s.cyl((0,0,0),.13,.9,s.mat('#dff3ff',rough=.05,alpha=.4,coat=1),.01,n=28),s.cyl((0,0,-.12),.11,.6,s.mat(c,rough=.1,e=.7),0,n=28),s.cyl((0,0,-.65),.016,.45,s.mat('#e8eef5',metal=.8),n=8),s.cyl((0,0,.62),.03,.45,s.mat('#f4f7f6'),n=10),s.cyl((0,0,.85),.15,.05,s.mat('#f4f7f6'),n=20)]);q.location=p;q.rotation_euler=rot;q.scale=(k,)*3;return q
def stit(s,p,k,c,c2='#eafff6'):
    P=[(0,-1.2),(.62,-.75),(.92,0),(.92,.85),(0,1.12),(-.92,.85),(-.92,0),(-.62,-.75)];o=s.poly([(x*1.1,y*1.1) for x,y in P],-.1,.1,s.mat(c2,metal=.5,rough=.25),.05);o.rotation_euler=RX;o.location=p;o.scale=(k,)*3;o=s.poly(P,-.1,.1,s.mat(c,rough=.25,coat=1,e=.3),.05);o.rotation_euler=RX;o.location=(p[0],p[1]-.12*k,p[2]);o.scale=(k,)*3
def bezec(s,x,y,z,v,c,sm=1):
    """Bežiace dieťa, smer do strany"""
    ko=s.mat('#e8b893',rough=.6);m=s.mat(c,rough=.6);t=s.mat('#1a2430',rough=.6);b=s.mat('#ffffff',rough=.4);R_=lambda a,h:(x+a*v*sm,y,z+h*v);s.line([R_(.0,.46),R_(.08,.78)],.13*v,m);s.sph(R_(.08,.78),.13*v,m,n=16);s.sph(R_(.13,1.03),.14*v,ko,n=22);s.sph(R_(.1,1.09),.145*v,s.mat('#5b3423',rough=.85),(1,1,.8),18)
    s.line([R_(.02,.44),R_(.24,.34),R_(.16,.1)],.055*v,t);s.line([R_(-.02,.44),R_(-.14,.26),R_(-.38,.24)],.055*v,t);s.sph(R_(.2,.06),.07*v,b,(1.5,1,.7),14);s.sph(R_(-.42,.2),.07*v,b,(.8,1,1.4),14);s.line([(x+.08*v*sm,y-.14*v,z+.76*v),(x-.12*v*sm,y-.2*v,z+.62*v),(x+.06*v*sm,y-.24*v,z+.54*v)],.042*v,m);s.line([(x+.08*v*sm,y+.14*v,z+.76*v),(x+.28*v*sm,y+.18*v,z+.66*v),(x+.4*v*sm,y+.18*v,z+.84*v)],.042*v,m)
if W=='zlk1': # kalendár s 1. februárom a šípky pri krabičkách
    s=P5();studio(s,.85,820);K=[balik(s,c) for c in C7];schovaj(*K);s.box((0,1.7,2.95),(2.6,.14,2.7),s.mat('#fbfcff',rough=.6),.05);s.box((0,1.62,4.0),(2.62,.16,.62),s.mat('#d0453a',rough=.4,e=.12),.05);napis(s,'FEBRUÁR',(0,1.52,4.0),.38,s.mat('#ffffff',e=.9));napis(s,'1',(0,1.6,2.75),1.9,s.mat('#16202c',rough=.6))
    for q,c in((-1,'#ff6a5a'),(1,'#2dffa6')):
        z=stupen(s,q*2.75,.4,.4,c,1.2);[s.copy(K[(j*2+(q>0))%7],(q*2.75+(j%2-.5)*.95,.4,z+.33+.62*(j//2)),(0,0,rnd.uniform(-.12,.12)),(1.0,)*3) for j in range(6)];m=s.mat(c,e=1.8);s.cyl((q*2.75,.2,z+2.75),.09,.6,m,0,n=20);s.cyl((q*2.75,.2,z+2.75+(-.42 if q>0 else .42)),.27,.42,m,0,(math.pi if q>0 else 0,0,0),28,0);s.an('hore' if q<0 else 'dole',(q*2.75,.4-1.2,0))
    osoba(s,(-.7,-.9,0),'#c8102e',1.75,math.pi-.2,False);doktor(s,(.7,-.9,0),1.85,math.pi+.2);KAM(s,2.0,46);s.render('f1-zlk-1',.45)
if W=='zlk2': # dve police: nové a vyradené balenia
    s=P5();studio(s,.85,820);K=[balik(s,c) for c in C7];schovaj(*K);dr=s.mat('#8d5a34',rough=.5,coat=.4)
    for q,c,n_ in((-1,'#2dffa6','nove'),(1,'#ffb09c','prec')):
        X=q*2.1;s.box((X,1.3,1.9),(3.3,.1,3.6),s.mat('#17343c',rough=.6),.03);[s.box((X,.95,.25+j*1.1),(3.3,.75,.09),dr,.02) for j in range(4)];[s.box((X+w*1.65,.95,1.9),(.09,.75,3.6),dr,.02) for w in(-1,1)];s.line([(X-1.65,.55,3.72),(X+1.65,.55,3.72)],.03,s.mat(c,e=2.5))
        for j in range(3):
            for i in range(3):
                if q>0 and (i+j)%2==0:s.box((X+(i-1)*1.02,.85,.62+j*1.1),(.86,.4,.56),s.mat('#ffb09c',alpha=.16,rough=.3,e=.3),.03);continue
                s.copy(K[(i+j*3+(q>0)*2)%7],(X+(i-1)*1.02,.85,.62+j*1.1),(0,0,rnd.uniform(-.08,.08)),(.92,.9,.95))
        s.an(n_,(X,.5,3.75))
    osoba(s,(-.55,-1.4,0),'#1f7ae0',1.7,math.pi-.2,False);senior(s,(.6,-1.4,0),'#8b5cf6',1.7,math.pi+.2);KAM(s,1.9,46);s.render('f1-zlk-2',.4)
def jablko(s,x,y,z,k,c='#e02a3a'):s.sph((x,y,z+.42*k),.44*k,s.mat(c,rough=.25,coat=.8),(1.05,1.05,.95),28);s.cyl((x,y,z+.88*k),.025*k,.22*k,s.mat('#5a3a22'),0,(0,.25,0),8);o=s.sph((x+.17*k,y,z+.93*k),.14*k,s.mat('#4fb060',rough=.6),(1.3,.6,.3),12);o.rotation_euler=(0,-.4,0)
def plod(s,x,y,z,k):
    """Bábätko na obrazovke ultrazvuku: leží na chrbte, hlava vľavo"""
    g=s.mat('#d6eaff',e=1.35);L=lambda P,r:s.line([(x+a*k,y,z+c*k) for a,c in P],r*k,g,typ='NURBS');v=s.poly([(math.sin(a)*r,math.cos(a)*r) for r,q in((2.0,1),(.25,-1)) for a in [q*w for w in np.linspace(-.72,.72,18)]],-.006,.006,s.mat('#3f6b96',e=.5));v.rotation_euler=(-math.pi/2,0,0);v.location=(x,y+.03,z+1.05*k);v.scale=(k,k,1)
    s.sph((x-.62*k,y,z+.02*k),.34*k,g,(1.05,.1,1),26);s.sph((x-.6*k,y,z+.36*k),.06*k,g,(1,.2,1),12);o=s.sph((x+.12*k,y,z-.12*k),.36*k,g,(1.35,.1,.82),26);o.rotation_euler=(0,.12,0);L([(-.38,-.02),(-.2,-.05),(0,-.1)],.2);L([(.42,-.16),(.6,.2),(.66,.36),(.8,.2),(.92,-.06)],.12);L([(.95,-.08),(1.06,-.02)],.09);L([(-.08,.08),(.02,.42),(-.12,.5),(-.3,.44)],.075)
def pero(s,p,k,rot):e=spoj(s,[s.cyl((0,0,0),.11,1.3,s.mat('#1f7ae0',rough=.25,coat=.8),.03,n=28),s.cyl((0,0,-.8),.1,.34,s.mat('#dff3ff',rough=.1,alpha=.6),.01,n=24),s.cyl((0,0,-1.02),.02,.16,s.mat(KV,metal=.8),n=8),s.cyl((0,0,.74),.09,.2,s.mat('#ff8a3c',rough=.35,e=.2),.02,n=24),s.box((0,-.1,.15),(.1,.05,.3),s.mat('#fbfdff',e=.5))]);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def tuba(s,x,y,z,k):s.cyl((x,y,z+.42*k),.27*k,.84*k,s.mat('#fbfdff',rough=.35,coat=.5),.03,n=36);s.cyl((x,y,z+.45*k),.28*k,.4*k,s.mat('#2dc48a',rough=.4,e=.15),0,n=36);[s.box((x+a*k,y+b*k,z+(.98+h)*k),(.07*k,.02*k,.5*k),s.mat('#ffd23e',e=.35),0,(0,r,0)) for a,b,h,r in((-.12,0,.02,-.15),(0,.06,.08,.02),(.12,-.02,.0,.18))]
if W=='cuk1': # veľký glukomer s prúžkom, jablko a človek
    s=P5();studio(s,.85,860);z=stupen(s,0,.5,.35,'#2dffa6',1.5);glukomer(s,(0,.5,z+2.2),3.5);tuba(s,-2.25,-.1,0,1.7);pero(s,(2.35,-.1,1.35),1.35,(0,.35,0));jablko(s,1.35,-1.5,0,.95);jablko(s,2.2,-1.75,0,.7,'#5fbf4a');senior(s,(-1.35,-1.5,0),'#1f7ae0',1.85,.35);s.point((0,-1.5,3.0),14,(.6,1,.85),.3);KAM(s,2.0,47);s.render('f1-cuk-1',.45)
if W=='cuk2': # štyri pomôcky na podstavcoch
    s=P5();studio(s,.85,840)
    for i,(x,y,h,c) in enumerate(((-2.05,2.4,2.0,'#2dffa6'),(2.05,2.4,2.0,'#38c8ff'),(-2.05,-1.5,.35,'#ffb52e'),(2.05,-1.5,.35,'#ff6fa5'))):
        z=stupen(s,x,y,h,c,1.15)
        if i==0:glukomer(s,(x,y,z+1.0),1.85)
        elif i==1:tuba(s,x,y,z,1.25)
        elif i==2:pero(s,(x,y,z+.9),1.05,(0,.45,0))
        else:
            b=s.mat('#26364a',rough=.35,coat=.6);s.box((x,y,z+.62),(1.25,.32,.85),b,.12);s.box((x-.12,y-.17,z+.7),(.75,.03,.42),s.mat('#0f2a26',rough=.2),.02);[s.box((x-.34+j*.15,y-.19,z+.62+.05*j),(.08,.02,.14+.1*j),s.mat('#2dffa6',e=1.8)) for j in range(4)];[s.cyl((x+.42,y-.18,z+.78-j*.24),.07,.04,s.mat('#ff6fa5',e=.8),0,RX,18) for j in range(2)];s.line([(x+.55,y,z+1.0),(x+.95,y-.1,z+1.3),(x+1.05,y-.4,z+.7),(x+.75,y-.75,z+.1)],.03,s.mat('#dff3ff',rough=.1,alpha=.75),typ='NURBS');s.cyl((x+.72,y-.78,z+.05),.15,.07,s.mat('#fbfdff',rough=.4),.02,n=28)
        s.an(f'd{i}',(x,y,z+2.0) if i<2 else (x,y-1.15,0))
    KAM(s,1.95,46,5.6);s.render('f1-cuk-2',.45)
if W=='nac1': # veľký načúvací prístroj a babka s vnučkou
    s=P5();studio(s,.85,860);z=stupen(s,0,.7,.35,'#ffb52e',1.45);sluch(s,(-.25,.7,z+1.85),3.6);w=s.mat('#ffd27a',e=2.2);[s.line([(1.25+R_*math.cos(a),.5,z+1.7+R_*1.05*math.sin(a)) for a in np.linspace(-.7,.7,20)],.04,w) for R_ in(.45,.85,1.25)];[s.line([(-1.75-R_*math.cos(a),.5,z+1.7+R_*1.05*math.sin(a)) for a in np.linspace(-.7,.7,20)],.04,w) for R_ in(.0001,.35,.75)]
    senior(s,(-2.3,-1.0,0),'#8b5cf6',2.05,.4);osoba(s,(2.35,-1.0,0),'#ff6fa5',1.45,-.45,False)
    for x,h,k in((1.7,3.9,.8),(-2.4,3.5,.65),(2.6,3.1,.6)):m=s.mat('#ffb52e',e=1.2);s.sph((x,.6,h),.17*k,m,(1.25,.8,.9),16);s.cyl((x+.17*k,.6,h+.4*k),.03*k,.8*k,m,n=10);s.line([(x+.17*k,.6,h+.8*k),(x+.5*k,.6,h+.6*k)],.045*k,m)
    KAM(s,2.05,47);s.render('f1-nac-1',.45)
if W=='nac2': # výška podstavca = počet druhov
    s=P5();studio(s,.85,840)
    for i,(n,c,k_) in enumerate(((119,'#38c8ff',1),(177,'#2dffa6',1),(83,'#ff6fa5',.75))):
        X=(i-1)*2.75;h=n/177*2.3;z=stupen(s,X,.5,h,c,1.1)
        if i==1:
            o=[s.sph((0,0,0),.4,s.mat('#e6b999',rough=.3,coat=.6),(.9,.8,1.1),28),s.cyl((.0,-.05,-.42),.17,.4,s.mat('#bfe6ff',rough=.1,coat=1,e=.15),.05,n=24),s.cyl((-.1,-.3,.12),.07,.05,s.mat('#7a5a44'),0,RX,16),s.line([(.1,-.1,.4),(.2,-.15,.75)],.02,s.mat('#dff3ff',e=.5))];o[3]=_mesh(o[3]);e=spoj(s,o);e.location=(X,.5,z+.92);e.scale=(1.35,)*3;e.rotation_euler=(0,.35,0)
        else:sluch(s,(X-.1,.5,z+.95),2.05*k_,'#e6b999' if i==0 else '#ff8fc0')
        s.an(f'd{i}',(X,-.6,0));s.an(f'v{i}',(X,-.6,h*.5))
    KAM(s,1.85,46);s.render('f1-nac-2',.45)
if W=='stu1': # päť stužiek na podstavcoch, jedna za každý program
    s=P5();studio(s,.85,860);pp=[]
    for i,(x,y,h,c) in enumerate(((-3.0,1.2,1.0,'#3a7bff'),(-1.55,.2,.5,'#2dc4a0'),(0,1.0,1.5,'#ff6fa5'),(1.55,.2,.5,'#e9eef5'),(3.0,1.2,1.0,'#6fc3ff'))):z=stupen(s,x,y,h,c,.72);stuha(s,(x,y,z+1.02),.98,c);s.point((x,y-1.2,z+1.0),7,tuple(lin(c)),.2);s.an(f'd{i}',(x,y-.72,h*.45))
    for x,c,v in((-2.1,'#c8102e',1.6),(-.75,'#1f7ae0',1.7),(.75,'#ffb52e',1.55),(2.1,'#8b5cf6',1.65)):senior(s,(x,-1.9,0),c,v,math.pi) if c in('#1f7ae0','#8b5cf6') else osoba(s,(x,-1.9,0),c,v,math.pi,False)
    KAM(s,1.95,46);s.render('f1-stu-1',.45)
if W=='stu2': # cesta k ambulancii, pri nej päť smeroviek
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.6),5,880,(1,.9,.72),True);s.poly([(-1.5,-9),(1.5,-9),(.75,3.2),(-.75,3.2)],-.1,.05,s.mat('#8a93a5',rough=.8));N_=nemocnica(s,'#22c48a',3,1.3);N_.location=(0,4.6,0);N_.scale=(1.75,)*3;s.point((0,2.4,1.6),50,(1,.85,.6),.3)
    for i,(q,y,c) in enumerate(((-1,2.3,'#3a7bff'),(1,1.5,'#2dc4a0'),(-1,.5,'#ff6fa5'),(1,-.5,'#e9eef5'),(-1,-1.7,'#6fc3ff'))):x=q*(1.55+.12*(3-y)*.5);s.cyl((x,y,.75),.05,1.5,s.mat('#5a3a22',rough=.8),n=12);stuha(s,(x,y-.1,1.75),.52,c)
    osoba(s,(-.45,-2.4,.05),'#c8102e',1.75,math.pi-.1,False);osoba(s,(.4,-2.3,.05),'#1f7ae0',1.8,math.pi+.1,False);les(s,f,lambda x,y:y>6.5 or abs(x)>3.4 and y>-1,420,-15,15,-1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,8,17);KAM(s,1.4,42);s.render('f1-stu-2',.45)
def elvozik(s,p,k,rz):
    t=s.mat('#14181f',rough=.5);m=s.mat('#8b5cf6',rough=.35,coat=.5);kv=s.mat(KV,metal=.8,rough=.25);o=[s.box((0,.05,.36),(.6,.85,.26),s.mat('#26364a',rough=.35,coat=.6),.08),s.box((0,-.02,.66),(.62,.58,.13),m,.05),s.box((0,.3,1.08),(.6,.12,.75),m,.05),s.box((0,.33,1.55),(.32,.1,.2),m,.05),s.box((0,-.62,.16),(.42,.3,.04),t,.02),s.cyl((0,-.45,.3),.03,.4,kv,0,(.7,0,0),10)]
    for q in(-1,1):o+=[s.box((q*.36,.0,.9),(.09,.55,.06),t,.02),s.cyl((q*.36,.22,.78),.03,.28,kv,n=10),s.cyl((q*.36,.22,.21),.21,.13,t,.03,(0,math.pi/2,0),28),s.cyl((q*.44,.22,.21),.11,.02,kv,0,(0,math.pi/2,0),20),s.cyl((q*.33,-.36,.13),.13,.1,t,.02,(0,math.pi/2,0),24)]
    o+=[s.cyl((.36,-.27,1.0),.028,.16,t,n=10),s.sph((.36,-.27,1.1),.05,s.mat('#2dffa6',e=1.6),n=12)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
if W=='voz1': # dvaja kamaráti v parku, jeden na vozíku
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2f6a4a');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.4),5,1000,(1,.9,.72),True);s.poly([(-9,-3.0),(9,-3.0),(9,.6),(-9,.6)],-.1,.05,s.mat('#a3a9b5',rough=.85));vozik(s,(-.9,-.7,.05),1.95,.45,'#ff8a3c');osoba(s,(-.88,-.76,.5),'#1f7ae0',2.35,.45,False);osoba(s,(1.35,-.55,.05),'#c8102e',2.6,-.45,False)
    t=s.mat('#14181f',rough=.7);P_=(-.86,-.72,.88)
    for x in(-3.4,3.3):s.cyl((x,.9,1.6),.05,3.2,s.mat('#1a2430',metal=.6),n=12);s.sph((x,.9,3.25),.2,s.mat('#ffe2a8',e=4),n=16);s.point((x*.9,.2,2.9),45,(1,.8,.45),.2)
    T=[strom(s,0,z) for z in('#3f9a52','#2f7d45')];schovaj(*T);[s.copy(T[i%2],(x,y,f(x,y)),None,(k,)*3) for i,(x,y,k) in enumerate(((-2.9,2.4,2.3),(2.6,2.8,2.5),(-4.4,1.6,1.9),(4.5,1.9,2.0),(.2,4.2,2.6)))];s.box((-2.95,-1.3,.5),(1.3,.45,.08),s.mat('#8d5a34'),.02);s.box((-2.95,-1.08,.85),(1.3,.06,.45),s.mat('#8d5a34'),.02);[s.box((-2.95+q*.5,-1.3,.27),(.07,.4,.45),t) for q in(-1,1)];medved(s,2.9,-1.5,.05,.0001)
    les(s,f,lambda x,y:y>6,360,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,8,17);KAM(s,1.9,46);s.render('f1-voz-1',.45)
if W=='voz2': # mechanický a elektrický vozík
    s=P5();studio(s,.85,880);z=stupen(s,-1.95,.4,.4,'#ff8a3c',1.55);vozik(s,(-1.95,.4,z),1.95,.5,'#ff8a3c');z=stupen(s,1.95,.4,.4,'#a98bff',1.55);elvozik(s,(1.95,.4,z),1.85,-.5);s.an('d0',(-1.95,-1.15,0));s.an('d1',(1.95,-1.15,0));s.point((-1.95,-1.8,2.6),14,(1,.8,.6),.3);s.point((1.95,-1.8,2.6),14,(.8,.7,1),.3);KAM(s,1.75,47);s.render('f1-voz-2',.45)
if W=='dren1': # darca a pacient, medzi nimi žiariaca špirála
    s=P5();studio(s,.8,820);za=stupen(s,-2.5,.2,.4,'#ff6fa5',1.0);zb=stupen(s,2.5,.2,.4,'#38c8ff',1.0);osoba(s,(-2.5,.2,za),'#ff6fa5',2.5,.4,False);osoba(s,(2.5,.2,zb),'#38a0ff',2.3,-.4,False);A_,B_=[],[];a_=s.mat('#ff7ab0',rough=.3,e=1.6);b_=s.mat('#4fc8ff',rough=.3,e=1.6);n=60
    for i in range(n+1):
        t=i/n;x=-1.85+3.7*t;h=2.0+1.25*math.sin(math.pi*t);w=t*4.2*math.pi;r=.42*math.sin(math.pi*min(1,max(0,t*1.0)))**.4 if 0<t<1 else 0;A_.append((x,.1+r*math.cos(w),h+r*math.sin(w)));B_.append((x,.1-r*math.cos(w),h-r*math.sin(w)))
    s.line(A_,.055,a_,typ='NURBS');s.line(B_,.055,b_,typ='NURBS');[(s.line([A_[i],B_[i]],.022,s.mat('#ffffff',e=1.2)),s.sph(A_[i],.085,a_,n=12),s.sph(B_[i],.085,b_,n=12)) for i in range(4,n-2,4)];s.point((0,-1.2,3.0),40,(1,.8,1),.4);srdce3(s,(0,.1,4.35),.42);[srdce3(s,(q*2.05,-.35,2.0),.16,'#ff6fa5' if q<0 else '#38a0ff') for q in(-1,1)];KAM(s,2.1,47);s.render('f1-dren-1',.5)
if W=='dren2': # štyri podmienky registra
    s=P5();studio(s,.85,840)
    for i,(x,y,h,c) in enumerate(((-2.05,2.4,2.0,'#ffb52e'),(2.05,2.4,2.0,'#38c8ff'),(-2.05,-1.5,.35,'#ff5f6f'),(2.05,-1.5,.35,'#2dffa6'))):
        z=stupen(s,x,y,h,c,1.15)
        if i==0:q=kalendar(s,x,y,z+.85,.85,'#ffb52e',(17,),5,'#ff8a3c')
        elif i==1:s.box((x,y,z+.12),(1.5,1.1,.2),s.mat('#f4f8fb',rough=.3,coat=.6),.08);s.box((x,y-.56,z+.12),(.55,.03,.12),s.mat('#2dffa6',e=1.2));osoba(s,(x,y+.05,z+.22),'#1f7ae0',1.35,.0,False)
        elif i==2:srdce3(s,(x,y,z+.95),.78)
        else:s.cyl((x-.2,y,z+.75),.17,1.45,s.mat('#dff3ff',rough=.05,alpha=.4,coat=1),.02,n=30);s.cyl((x-.2,y,z+.35),.15,.62,s.mat('#8fe0ff',rough=.1,e=.5),0,n=30);s.cyl((x-.2,y,z+1.52),.2,.16,s.mat('#2dffa6',rough=.3,e=.3),.02,n=30);o=s.cyl((x+.4,y,z+.7),.04,1.5,s.mat('#fbfdff',rough=.5),0,(0,.35,0),12);s.sph((x+.67,y,z+1.42),.13,s.mat('#ffffff',rough=1),(.8,.8,1.4),16)
        s.an(f'd{i}',(x,y,z+2.0) if i<2 else (x,y-1.15,0))
    KAM(s,1.95,46,5.6);s.render('f1-dren-2',.45)
if W=='hos1': # večer pri dome: auto hospicu, sestra ide dnu
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#5f7a9a');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.6),5,620,(1,.86,.66),True);X,Y=-1.3,2.6;b=s.mat('#f0dcb8',rough=.8);st=s.mat('#7a3a5e',rough=.7);w=s.mat('#ffcf80',e=2.6);s.box((X,Y,1.45),(4.6,2.6,2.9),b,.03);o=s.poly([(-2.65,0),(2.65,0),(0,1.7)],-1.5,1.5,st);o.rotation_euler=RX;o.location=(X,Y,2.85)
    s.box((X+1.35,Y-1.32,1.05),(1.0,.08,2.1),s.mat('#ffe2a8',e=1.6));s.box((X-.75,Y-1.32,1.55),(1.9,.08,1.25),w);[s.box((X-.75+a,Y-1.38,1.55+c),(d,.05,h),s.mat('#f6faf8'),.01) for a,c,d,h in((0,0,.06,1.25),(-.97,0,.09,1.35),(.97,0,.09,1.35),(0,.66,2.0,.09),(0,-.66,2.1,.12))];s.point((X+1.35,Y-2.0,1.4),45,(1,.78,.42),.3);s.point((X-.75,Y-2.0,1.6),40,(1,.75,.4),.3);srdce3(s,(X,Y-1.6,3.55),.32,'#ff6fa5')
    osoba(s,(X-.55,Y-1.15,.65),'#8b5cf6',1.05,.0,False);a=auto(s,'#f4f8fb');a.location=(2.6,-.6,.05);a.scale=(1.5,)*3;a.rotation_euler=(0,0,-.55);s.cross((2.05,-1.0,1.35),.16,s.mat(ZEL,e=1.2),h=.03,up=True) if 0 else None;s.point((1.8,-2.8,.8),28,(1,.9,.65),.2);osoba(s,(.35,-.65,.05),'#23b39a',2.05,math.pi+.35,False);s.box((.82,-.9,.75),(.55,.24,.4),s.mat('#1f6d53',rough=.4),.05);s.cross((.82,-1.04,.75),.12,s.mat('#ffffff',e=.8),h=.03,up=True)
    s.poly([(-.6,-9),(1.6,-9),(.7,1.2),(-.4,1.2)],-.1,.05,s.mat('#7a8498',rough=.85));T=[strom(s,.4,z) for z in('#1f5a3c','#26694a')];schovaj(*T);[s.copy(T[i%2],(x,y,f(x,y)),None,(k,)*3) for i,(x,y,k) in enumerate(((-4.3,1.6,2.0),(-3.7,-1.0,1.3),(4.3,2.6,2.2),(2.6,3.8,1.9)))];les(s,f,lambda x,y:y>6.5,320,-15,15,5,18,(1,1.9));hviezdy(s,140,17,19,8,17);KAM(s,1.95,45);s.render('f1-hos-1',.45)
if W=='hos2': # svietiaci domček v každej obci s mobilným hospicom
    s=S('doplatky');relief(s,he=.6,st=TMA);D=DD()['odbory']['hospic'];assert D['pocet']==49 and D['miest']==37;P=[dom6(s,c,st,.26) for c,st in(('#f1e2c4','#8b3f6a'),('#f7d9a8','#5a4a9a'))];n=0
    for i,(g,p,(la,lo)) in enumerate(D['mesta']):x,y=xy(la,lo);h=vyska(la,lo);s.copy(P[i%2],(x,y,h-.01),(-.1,0,rnd.uniform(-.25,.25)),(1.05+.16*p,)*3);s.point((x,y-.35,h+.3),2.2,(1,.7,.3),.05);n+=p
    assert n==49;mapa_svetla(s);s.cam((0,-12.8,11.6),(0,-.75,0),42.5);s.render('f1-hos-2',.5)
if W=='hpv1': # deti za štítom, proti nemu vírusy
    s=P5();studio(s,.85,860);stit(s,(0,.3,2.15),1.75,'#1fae7c');s.cross((0,-.2,2.45),.62,s.mat('#ffffff',e=1.0),h=.1,up=True);V_=[virus(s,c) for c in('#ff5f7a','#ff8a3c','#c85fff')]
    for i,(x,z,k) in enumerate(((-3.1,3.9,1.5),(3.0,4.1,1.35),(-2.4,2.6,.95),(2.6,2.75,1.05),(-3.5,1.9,.8),(3.6,1.6,.75),(-1.5,4.45,.75),(1.8,4.95,.8))):s.copy(V_[i%3],(x,.9,z),(i,i,0),(k,)*3)
    osoba(s,(-.75,-1.35,0),'#ff6fa5',1.75,.2,False);osoba(s,(.75,-1.35,0),'#1f7ae0',1.85,-.2,False);doktor(s,(2.35,-1.0,0),2.3,-.35);ihla(s,(1.72,-1.5,1.75),.85,(0,2.75,0),'#2dffa6');KAM(s,2.1,47);s.render('f1-hpv-1',.45)
if W=='hpv2': # sedem schodov, deviaty až pätnásty rok života
    s=P5();studio(s,.85,860)
    for i in range(7):
        X=(i-3)*1.16;h=.4+i*.27;s.box((X,.3,h/2),(1.1,1.6,h),s.mat('#14443a',rough=.35,coat=.5),.04);s.line([(X-.5,-.5,h),(X+.5,-.5,h)],.025,s.mat('#2dffa6',e=2));napis(s,f'{9+i}.',(X,-.52,h/2-.02),.36,s.mat('#d8fff0',e=1.0));osoba(s,(X,.3,h),LUD[i%7],.95+.13*i,(3-i)*.06,False)
    s.an('l',(0,-.6,0));KAM(s,2.0,47);s.render('f1-hpv-2',.4)
if W=='spo1': # štadión, dieťa beží, lekár so stopkami
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2f7a45');vecer(s,10,.7);s.area((-5,-11,9),(0,0,1.4),5,1050,(1,.95,.82),True);s.poly([(-9,-4.2),(9,-4.2),(9,1.6),(-9,1.6)],-.1,.04,s.mat('#b8452e',rough=.8));[s.box((0,y,.05),(18,.06,.02),s.mat('#ffffff',e=.35)) for y in(-3.0,-1.7,-.4,.9)]
    for j in range(5):s.box((0,4.4+j*.75,.35+j*.42),(11,.8,.5),s.mat('#5b6b86',rough=.7),.03);[osoba(s,(-5+i*1.05+rnd.uniform(-.2,.2),4.4+j*.75,.6+j*.42),LUD[rnd.randrange(8)],1.0,rnd.uniform(-.2,.2),False) for i in range(11) if rnd.random()<.75]
    for x in(-4.2,4.2):s.cyl((x,3.4,2.2),.07,4.4,s.mat('#c9d3de',metal=.7),n=12);s.box((x,3.3,4.4),(1.5,.14,.7),s.mat('#1a2430'),.04);[s.sph((x-.5+i*.34,3.18,4.25+w*.3),.12,s.mat('#fff6dc',e=9),n=12) for i in range(4) for w in(0,1)];s.point((x*.8,1.6,3.9),130,(1,.96,.85),.4)
    bezec(s,-1.2,-1.1,.05,2.35,'#1f7ae0');bezec(s,-3.3,.2,.05,2.0,'#ffb52e');doktor(s,(2.2,-1.5,.05),2.6,-.5);kv=s.mat('#ffc23a',metal=.7,rough=.25);s.cyl((1.4,-1.95,1.75),.24,.08,kv,.02,RX,32);s.cyl((1.4,-2.0,1.75),.2,.03,s.mat('#ffffff',e=.6),0,RX,30);s.cyl((1.4,-1.95,2.03),.05,.1,kv,n=12);s.box((1.45,-2.03,1.79),(.12,.02,.025),s.mat('#c8102e'),0,(0,-.7,0));KAM(s,2.05,45);s.render('f1-spo-1',.45)
if W=='spo2': # minca na dve polovice: rodič a poisťovňa
    s=P5();studio(s,.85,860);R_=1.75
    for q,c in((-1,'#ffc23a'),(1,'#2dc48a')):
        P=[(q*.16+q*R_*math.sin(a),R_*math.cos(a)) for a in np.linspace(0,math.pi,40)];P=P if q<0 else P[::-1];o=s.poly(P,-.16,.16,s.mat(c,metal=.65,rough=.25,e=.12),.04);o.rotation_euler=RX;o.location=(0,.6,2.35);P=[(q*.3+q*(R_-.35)*math.sin(a),(R_-.35)*math.cos(a)) for a in np.linspace(.12,math.pi-.12,40)];s.line([(x,.38,2.35+z) for x,z in P],.035,s.mat('#fff2c4' if q<0 else '#d8fff0',e=1.0),True)
    napis(s,'50 %',(-1.0,.38,2.2),.62,s.mat('#3a2604',rough=.5));napis(s,'50 %',(1.02,.38,2.2),.62,s.mat('#04301f',rough=.5));osoba(s,(-2.75,-.9,0),'#c8102e',2.1,.35,False);osoba(s,(-2.0,-1.35,0),'#1f7ae0',1.35,.25,False);doktor(s,(2.5,-.9,0),2.2,-.35);s.an('l',(-1.2,-.2,.3));s.an('r',(1.2,-.2,.3));KAM(s,2.0,47);s.render('f1-spo-2',.45)
def zlozka(s,p,k,rot=(0,0,0)):
    m=s.mat('#ffb52e',rough=.5,coat=.3);e=spoj(s,[s.box((0,.05,0),(1.5,.06,1.1),m,.05),s.box((-.45,.05,.6),(.55,.06,.16),m,.03),s.box((0,0,.06),(1.38,.05,1.08),s.mat('#fffdf4',rough=.7,e=.1),.01),s.box((0,-.05,-.06),(1.5,.05,.98),s.mat('#ffc75a',rough=.5,coat=.3),.05)]);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;s.cross((p[0],p[1]-.12*k,p[2]-.05*k),.24*k,s.mat(ZEL,e=.7),h=.03,up=True);return e
def ordinacia(s,X,Y,c,t):
    s.box((X,Y,1.35),(2.5,1.7,2.7),s.mat('#f1e8d6',rough=.8),.04);s.box((X,Y-.1,2.85),(2.8,2.1,.25),s.mat(c,rough=.5,coat=.4),.05);s.box((X+.6,Y-.88,.85),(.75,.06,1.7),s.mat(c,rough=.5),.02);s.box((X-.5,Y-.88,1.3),(.95,.06,.8),s.mat('#ffd98a',e=2.2));s.box((X,Y-.95,2.28),(2.1,.08,.36),s.mat('#fbfdff',rough=.4,e=.25),.03);napis(s,t,(X,Y-1.0,2.28),.27,s.mat('#14303a',rough=.6));s.point((X,Y-1.8,1.4),26,(1,.8,.5),.3)
if W=='mlk1': # karta letí od starého lekára k novému
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.7);s.area((-4,-11,9),(0,0,1.6),5,960,(1,.9,.72),True);s.poly([(-9,-3.4),(9,-3.4),(9,.4),(-9,.4)],-.1,.04,s.mat('#6a7286',rough=.8));ordinacia(s,-2.55,1.7,'#3a7bff','PÔVODNÝ LEKÁR');ordinacia(s,2.55,1.7,'#1f9f78','NOVÝ LEKÁR');P=[(-2.1+4.2*t,-.4,2.0+2.0*math.sin(math.pi*t)) for t in np.linspace(0,1,24)];[s.sph(q,.055,s.mat('#ffd27a',e=3),n=10) for q in P[1:-1]];zlozka(s,(0,-.45,4.05),1.1,(0,.12,0));s.point((0,-1.8,4.0),18,(1,.85,.5),.3)
    doktor(s,(-2.6,-.7,.04),2.1,.35,'#dfe9ff');doktor(s,(2.6,-.7,.04),2.1,-.35,'#dffff0');osoba(s,(0,-1.4,.04),'#c8102e',2.05,.0,False);les(s,f,lambda x,y:y>5,420,-15,15,4,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,8,17);KAM(s,2.05,44);s.render('f1-mlk-1',.45)
if W=='mlk2': # sedem dní
    s=P5();studio(s,.85,860);dr=s.mat('#14443a',rough=.4,coat=.5)
    for i in range(7):
        X=(i-3)*1.18;z=2.0+.55*math.sin(math.pi*i/6);v=s.mat('#2dc48a' if i<6 else '#ffb52e',rough=.4,e=.3,coat=.4);s.box((X,.6,z),(1.04,.14,1.3),s.mat('#fbfcff',rough=.6),.05);s.box((X,.52,z+.46),(1.05,.12,.4),v,.04);napis(s,str(i+1),(X,.5,z-.14),.72,s.mat('#16302a',rough=.6))
    zlozka(s,(2.95,-.8,.85),1.15,(0,-.08,-.1));doktor(s,(-2.7,-.9,0),2.0,.35,'#dfe9ff');osoba(s,(1.35,-1.1,0),'#c8102e',1.85,-.2,False);doktor(s,(.2,-.8,0),2.05,.2,'#dffff0');KAM(s,1.9,47);s.render('f1-mlk-2',.4)
if W=='oce1': # detská izba: choré dieťa v posteli, rodič pri ňom
    s=S('doplatky',bg=(.02,.014,.03));izba(s,'#5a4a86','#8a6a54');s.box((0,2.75,10),(30,.2,24),s.mat('#5a4a86',rough=.8));okno6(s,-1.7,3.55,1.9,1.7,2.45);s.point((-1.7,1.6,3.6),14,(.5,.65,1),.3);dr=s.mat('#d9a867',rough=.5,coat=.3);bi=s.mat('#f6faff',rough=.8);X=.35;s.box((X,.6,.45),(3.6,1.7,.4),dr,.05);s.box((X,.6,.75),(3.4,1.55,.3),bi,.1);s.box((X-1.75,.6,1.05),(.14,1.8,1.6),dr,.06);s.box((X+1.75,.6,.8),(.14,1.8,1.05),dr,.05);s.box((X-1.2,.6,1.05),(.8,1.2,.3),bi,.13);s.box((X+.5,.57,.98),(2.3,1.66,.36),s.mat('#ff8a3c',rough=.85),.15);[s.sph((X-.2+i*.55,-.26,1.0+.05*(i%2)),.09,s.mat('#ffe08a',rough=.8),(1,.3,1),12) for i in range(4)]
    s.sph((X-1.1,.45,1.4),.3,s.mat('#f0b090',rough=.6),n=26);s.sph((X-1.18,.52,1.5),.31,s.mat('#5b3423',rough=.85),(1,1,.9),20);[s.sph((X-1.1+q*.13,.17,1.36),.06,s.mat('#ff7a6a',rough=.6,e=.2),n=12) for q in(-1,1)];medved(s,X-.35,.15,1.12,.62);osoba(s,(-2.6,-.55,0),'#23b39a',2.3,.75,False);s.cyl((-1.85,-.7,1.45),.03,.6,s.mat('#f4f7f6',rough=.3,e=.4),.01,(0,.9,0),12);s.sph((-1.6,-.7,1.62),.05,s.mat('#ff4a4a',e=2),n=12)
    s.box((2.95,.7,.5),(.95,.85,1.0),dr,.04);s.cyl((2.75,.5,1.17),.15,.32,s.mat('#ff6f5f',rough=.4,coat=.6),.02,n=28);s.cyl((3.15,.8,1.35),.05,.7,s.mat('#ffc23a',metal=.6),n=12);s.cyl((3.15,.8,1.85),.4,.42,s.mat('#ffe2a8',e=2.4),0,n=30,r2=.24);s.point((3.0,-.1,1.9),30,(1,.78,.45),.3);bez_odleskov();KAM(s,1.95,51);s.render('f1-oce-1',.4)
if W=='oce2': # štrnásť dní ošetrovného na nástenke
    s=S('doplatky');izba(s,'#2a5a6e','#5f6f7c');s.box((0,2.75,10),(30,.2,24),s.mat('#2a5a6e',rough=.8));s.box((0,2.5,3.0),(7.6,.12,2.9),s.mat('#fbf9f2',rough=.7),.05)
    for d in range(14):x,z=(d%7-3)*1.02,3.68-(d//7)*1.25;s.box((x,2.38,z),(.9,.12,1.08),s.mat('#ff8a3c' if d<14 else '#c9d5e3',rough=.4,e=.35),.06);napis(s,str(d+1),(x,2.3,z),.5,s.mat('#fff8ea',e=.9))
    osoba(s,(-2.4,-.4,0),'#23b39a',2.1,.35,False);osoba(s,(-1.55,-.75,0),'#ff6fa5',1.25,.2,False);medved(s,-.75,-1.0,0,.6);mi=minca(s,R=.36);schovaj(mi);[s.copy(mi,(x,-.6,.06+i*.12),(0,0,i),(1,1,1.4)) for x,n in((1.4,6),(2.2,9),(3.0,4)) for i in range(n)];bez_odleskov();KAM(s,2.0,46);s.render('f1-oce-2',.35)
if W=='teh1': # tehotná žena na ultrazvuku
    s=S('doplatky',bg=(.02,.012,.02));izba(s,'#7a4a68','#8a7280');s.box((0,2.75,10),(30,.2,24),s.mat('#7a4a68',rough=.8));b=s.mat('#f8f2f5',rough=.4,coat=.4);s.box((.9,2.45,3.35),(2.9,.14,2.0),s.mat('#1b1220',rough=.2),.05);s.box((.9,2.36,3.35),(2.7,.03,1.8),s.mat('#2a4a6a',e=.55));plod(s,.85,2.3,3.4,.95);s.line([(-.3,2.28,2.65),(2.1,2.28,2.65)],.012,s.mat('#7fffd0',e=1.5))
    osoba(s,(-1.75,-.3,0),'#ff8fb5',2.6,.65,False);s.sph((-1.42,-.72,1.08),.46,s.mat('#ff8fb5',rough=.65),n=32);srdce3(s,(-1.22,-1.16,1.2),.15,'#ffffff');doktor(s,(2.4,-.2,0),2.4,-.45);s.line([(2.25,-.6,1.6),(2.27,-.76,1.22),(2.46,-.78,1.14),(2.62,-.64,1.3)],.03,s.mat(ZEL,e=.6),typ='NURBS');s.box((.75,.5,.6),(1.0,.8,1.2),b,.08);s.box((.75,.05,1.05),(.8,.04,.35),s.mat('#26364a',rough=.4),.02);s.box((.75,.35,1.3),(1.0,.6,.08),b,.03);kocik_=kocik(s,'#ffb52e','#ffe08a');s.copy(kocik_,(-3.2,.9,0),(0,0,.4),(1.7,)*3);bez_odleskov();KAM(s,2.05,47);s.render('f1-teh-1',.4)
if W=='teh2': # čo všetko hradí poisťovňa v tehotenstve
    s=P5();studio(s,.85,840)
    for i,(x,y,h,c) in enumerate(((-2.05,2.4,2.0,'#ff6fa5'),(2.05,2.4,2.0,'#38c8ff'),(-2.05,-1.5,.35,'#ffffff'),(2.05,-1.5,.35,'#ffb52e'))):
        z=stupen(s,x,y,h,c,1.15)
        if i==0:kalendar(s,x,y,z+.85,.85,'#ff6fa5',(10,),5,'#ff6fa5')
        elif i==1:s.box((x,y,z+.95),(1.6,.12,1.2),s.mat('#1b1220',rough=.2),.05);s.box((x,y-.07,z+.95),(1.45,.03,1.05),s.mat('#2a4a6a',e=.5));plod(s,x-.03,y-.1,z+.95,.5);s.box((x,y,z+.2),(.2,.1,.35),s.mat('#26364a'))
        elif i==2:zub(s,(x,y,z+.95),1.45)
        else:q=kocik(s,'#ffb52e','#ffe08a');s.copy(q,(x+.05,y,z),(0,0,.25),(1.65,)*3)
        s.an(f'd{i}',(x,y,z+2.0) if i<2 else (x,y-1.15,0))
    KAM(s,1.95,46,5.6);s.render('f1-teh-2',.45)
def anjel(s,p,k):
    b=s.mat('#fbf4e2',rough=.45,coat=.4,e=.12);zl=s.mat('#ffc23a',metal=.7,rough=.25,e=.6);o=[s.cyl((0,0,.6),.42,1.2,b,.03,n=36,r2=.18),s.sph((0,0,1.4),.22,b,n=26),s.tor((0,0,1.75),.2,.028,zl)]
    for q in(-1,1):
        for j in range(5):w=s.sph((q*(.42+.1*j),.12,1.08+.12*j-.06*j*j*.3),.3-.03*j,b,(1,.18,.42),14);w.rotation_euler=(0,-q*(.35+.18*j),0);o.append(w)
        o.append(_mesh(s.line([(q*.2,-.05,1.05),(q*.2,-.25,.85),(0,-.32,.98)],.07,b,typ='NURBS')))
    e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
if W=='sva1': # lekáreň na námestí so sochou anjela
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.7);s.area((-4,-11,9),(0,0,1.6),5,980,(1,.9,.72),True);s.poly([(-9,-9),(9,-9),(9,1.5),(-9,1.5)],-.1,.04,s.mat('#7a7f92',rough=.8));lekarnicka(s,1.35,3.2,True,2.0,0,.03);s.box((-2.2,-.1,.5),(1.3,1.0,1.0),s.mat('#5b6478',rough=.7),.05);s.box((-2.2,-.1,1.05),(1.5,1.2,.14),s.mat('#7c869c',rough=.6),.03);anjel(s,(-2.2,-.1,1.1),1.65);s.point((-2.2,-1.8,2.6),30,(1,.9,.65),.3);osoba(s,(1.0,-1.1,.04),'#c8102e',2.1,math.pi-.3,False);senior(s,(2.1,-1.0,.04),'#8b5cf6',2.0,math.pi+.2)
    for x in(-3.9,3.9):s.cyl((x,.8,1.6),.05,3.2,s.mat('#1a2430',metal=.6),n=12);s.sph((x,.8,3.25),.2,s.mat('#ffe2a8',e=4),n=16);s.point((x*.9,.1,2.9),45,(1,.8,.45),.2)
    les(s,f,lambda x,y:y>6.5,360,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,8,17);KAM(s,2.05,45);s.render('f1-sva-1',.45)
if W=='sva2': # jeden domček = jedna lekáreň s týmto menom
    s=P5();studio(s,.85,860);D=F()['svati'];K=[('Michal','#2dffa6'),('Jakub','#38c8ff'),('Martin','#ffb52e'),('Anna','#ff6fa5')]
    for i,(n,c) in enumerate(K):
        X=(i-1.5)*2.05;z=stupen(s,X,.4,.3,c,.95);d=spoj(s,[s.box((0,0,.13),(.62,.5,.26),s.mat('#f1e8d6',rough=.7),.02),s.box((0,-.26,.13),(.5,.02,.13),s.mat('#ffd98a',e=2)),s.box((0,0,.285),(.72,.6,.06),s.mat(c,rough=.4,e=.25),.01)]);schovaj(d)
        for j in range(D[n]):s.copy(d,(X,.4,z+j*.325),(0,0,rnd.uniform(-.06,.06)),(1.35,1.2,1))
        s.an(f'd{i}',(X,-.55,0));s.an(f'h{i}',(X,.4,z+D[n]*.325+.1))
    anjel(s,(3.05-.0,1.6,0),.0001);KAM(s,2.1,47);s.render('f1-sva-2',.4)
if W=='hyg1': # veľký zub, kefka a hygienička
    s=P5();studio(s,.85,880);z=stupen(s,0,.5,.35,'#7fe3ff',1.7);zub(s,(0,.5,z+1.85),3.3,.12);b=s.mat('#1f9fe0',rough=.3,coat=.7);e=spoj(s,[s.cyl((0,0,-1.1),.13,2.6,b,.05,n=28,r2=.1),s.box((0,0,.55),(.34,.22,1.0),b,.08)]+[s.cyl((x*.1,-.24,.17+j*.19),.045,.34,s.mat(('#ffffff','#7fe3ff')[j%2],rough=.8),0,RX,10) for x in(-1,0,1) for j in range(5)]);e.location=(1.35,-.95,3.0);e.rotation_euler=(-.12,-.75,.35)
    pe=s.mat('#ffffff',rough=.2,coat=1,e=.2);[s.sph((rnd.uniform(-1.2,1.2),-.55+rnd.uniform(-.2,.2),z+rnd.uniform(2.1,3.2)),rnd.uniform(.08,.22),pe,n=16) for _ in range(26)];[s.sph((x,.0,h),r,s.mat('#bfeaff',rough=.02,alpha=.3,coat=1,e=.15),n=20) for x,h,r in((-1.9,3.9,.3),(-2.4,3.1,.2),(2.6,4.2,.24),(-1.5,4.6,.18),(2.1,1.9,.15))]
    doktor(s,(-2.55,-.8,0),2.2,.35,'#23b39a');osoba(s,(2.6,-.9,0),'#ffb52e',1.9,-.35,False);t=s.mat('#ff5f7a',rough=.35,coat=.6);s.cyl((-1.3,-1.6,.22),.2,1.0,t,.05,(0,math.pi/2,.25),28,.12);s.cyl((-.72,-1.45,.22),.11,.16,pe,.02,(0,math.pi/2,.25),20);KAM(s,2.0,47);s.render('f1-hyg-1',.45)
if W=='hyg2': # výška kraja = počet ambulancií dentálnej hygieny
    s=S('doplatky');D=dict(DD()['odbory']['hygiena']['kraje']);assert sum(D.values())==394;L=[(18,'#1c3f6a'),(30,'#1f6fa8'),(80,'#2fb4d8'),(110,'#7fffd0')]
    for k in G['kraje']:
        n=k['n'].replace(' kraj','');v=D[n];h=.2+1.75*v/110;c='#'+''.join('%02x'%int(q) for q in[np.interp(v,[a for a,_ in L],[int(b[1+2*i:3+2*i],16) for _,b in L]) for i in range(3)]);m=s.mat(c,rough=.35,coat=.4,e=.12);P=[]
        for r in k['r']:p=okraj(r);s.poly(p,0,h,m,.01);s.line([(x,y,h+.012) for x,y in p],.013,s.mat('#eaffff',e=1.0),True);P=max(P,p,key=len)
        a=sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))/2;cx=sum((P[i-1][0]+P[i][0])*(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1]) for i in range(len(P)))/6/a;cy=sum((P[i-1][1]+P[i][1])*(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1]) for i in range(len(P)))/6/a;s.an(n,(cx,cy,h))
        if v>70 and n!='Bratislavský':zub(s,(cx,cy+.25,h+.42),.8,.5)
    mapa_svetla(s);s.cam((0,-14.6,13.2),(0,-.75,.2),48);s.render('f1-hyg-2',.35)
