"""Scény videí Mesta v číslach na 1. až 14. februára 2027: python3 februar-1.py <názov> (náhľad PCT=35), všetky 1080 × 1920.
Mapy: nabi rodi okre; kraje: nitr kosi tren bans; mestá: bsti koma holi modr rest; ostatné: stup posl farb diva bank star zivn lesk jask muzi. Scény príspevkov sú vo februar-2.py."""
import os
from importlib import import_module
os.environ.setdefault('VZORKY','36')
globals().update({k:v for k,v in vars(import_module('januar-6')).items() if not k.startswith('__')})
MESTA=set(OB('mesta-statut')['kody']);rnd.seed(71);RT=(1,.7,.35);bez_diak=lambda n:n
def podlaha(s,z=-.06):s.floor(z,(.006,.011,.026),.42)
def noc(s,e=1100,k=.75):vecer(s,10,k);s.area((-4,-11,9),(0,0,1.5),5,e,(1,.89,.7),True)
def krajina6(s,f,c='#2f6f45',e=950):krajina(s,f,-15,15,-10,20,c);noc(s,e)
def rad_domov(s,D,P,k=.95,f=lambda x,y:0,sv=9):
    for i,(x,y) in enumerate(P):s.copy(D[i%4],(x,y,f(x,y)),(0,0,-x*.07),(k,)*3);sv and s.point((x,y-.9,f(x,y)+.6),sv,(1,.66,.3),.15)
def region_mesta(s,H,B,L,k=.56):
    for la,lo,n in L:p=H(la,lo);[s.copy(B[(i*2+n)%5],(p[0]+(i-(n-1)/2)*.22,p[1]+(i%2)*.16,p[2]-.05),None,(k,)*3) for i in range(n)];s.point((p[0],p[1]-.6,p[2]+.5),8,RT,.12)
def snop(s):
    kl=s.mat('#ffcf4a',rough=.7,e=.25);q=spoj(s,[s.cyl((0,0,.13),.1,.26,kl,n=10,r2=.05),s.cyl((0,0,.3),.05,.12,kl,n=10,r2=.12)]);schovaj(q);return q
def stromy(s):T=[strom(s,0,z) for z in ZELE];schovaj(*T);return T
def listnac(s,C=('#4d9a45','#6fae3f','#3f8a4a','#8ab54a')):
    r=[]
    for c in C:r.append(spoj(s,[s.cyl((0,0,.25),.04,.5,s.mat('#6b4a30',rough=.9),n=8),s.sph((0,0,.68),.3,s.mat(c,rough=.9),(1,1,1.05),12),s.sph((.14,-.08,.55),.19,s.mat(c,rough=.9),n=10),s.sph((-.15,.05,.58),.19,s.mat(c,rough=.9),n=10)]))
    schovaj(*r);return r
def zamok(s,c='#f3e7cc',k='#8e3b2a',N=5):
    """Zámok s nárožnými vežami a špicatými strechami"""
    b=s.mat(c,rough=.75);kr=s.mat(k,rough=.6);w=s.mat('#ffc870',e=3);o=[s.box((0,0,.6),(2.3,1.0,1.2),b,.02),strecha(s,0,0,1.18,2.45,1.15,.6,kr,.07),stit(s,0,0,1.2,2.3,1.0,.52,b)]
    for x,y,r,h in((-1.2,-.35,.3,1.7),(1.2,-.35,.3,1.7),(0,-.45,.34,2.2)):o+=[s.cyl((x,y,h/2),r,h,b,n=24),s.cyl((x,y,h+.42),r*1.28,.85,kr,n=24,r2=.01)]+[s.box((x,y-r,h*q),(.1,.04,.18),w) for q in(.5,.8)]
    o+=[s.box((-.85+i*.42,-.51,z),(.13,.04,.22),w) for i in range(5) for z in(.45,.9) if i!=2]+[s.box((0,-.8,.28),(.3,.05,.5),s.mat('#4a3426',rough=.7))];e=spoj(s,o);schovaj(e);return e
def lampy(s,P,k=.8):[lampa6(s,x,y,z,k) for x,y,z in P];[s.point((x,y-.15,z+1.0*k),5,(1,.8,.45),.1) for x,y,z in P]
if W=='stup': # najväčšia základná škola a jej žiaci
    s=S('mesto',**RN);krajina6(s,lambda x,y:max(0,y-7)**1.3*.25,'#2f6f45',1000);b=s.mat('#f3e2bd',rough=.7);b2=s.mat('#e8a24a',rough=.6);w=s.mat('#ffcf7a',e=2.0);kr=s.mat('#9c3d2c',rough=.7);r_=s.mat('#fbf7ea',rough=.6)
    s.poly([(-5,-9),(5,-9),(5,2.2),(-5,2.2)],-.1,.03,s.mat('#5b6880',rough=.8))
    for x,y,a,h in((0,3.6,3.2,3.0),(-3.1,4.0,3.2,2.3),(3.1,4.0,3.2,2.3)):
        s.box((x,y,h/2),(a,1.6,h),b,.02);s.box((x,y,h+.05),(a+.14,1.75,.12),kr,.02)
        for z in np.arange(.55,h-.2,.72):
            for i in range(int(a/.62)):X=x+(i-(int(a/.62)-1)/2)*.6;s.box((X,y-.81,z),(.42,.03,.46),r_);s.box((X,y-.83,z),(.35,.03,.39),w);s.box((X,y-.85,z),(.03,.02,.39),r_)
    s.box((0,2.55,1.0),(1.7,.6,.12),b2,.02);[s.cyl((q*.72,2.35,.5),.06,1.0,r_,n=16) for q in(-1,1)];s.box((0,2.77,.5),(.95,.05,.95),w);napis(s,'ŠKOLA',(0,2.22,1.24),.42,s.mat('#ffffff',e=1.1));s.point((0,1.6,1.0),40,(1,.8,.5),.3)
    s.cyl((0,2.75,2.55),.3,.06,r_,0,(math.pi/2,0,0),40);[s.box((dx,2.7,2.55+dz),d,s.mat('#26364a')) for dx,dz,d in((0,.09,(.03,.03,.18)),(.06,0,(.13,.03,.03)))]
    n=0
    for r in range(11):
        for c in range(9):
            x=(c-4)*.72+rnd.uniform(-.16,.16);y=1.4-r*.5+rnd.uniform(-.1,.1)
            if abs(x)<(3.6 if r>1 else 2.4):osoba(s,(x,y,.03),LUD[(n*3+r)%8],rnd.uniform(.78,1.0),math.pi+rnd.uniform(-.7,.7) if rnd.random()<.72 else rnd.uniform(-.5,.5),False);n+=1
    T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(k,)*3) for i,(x,y,k) in enumerate(((-4.4,1.5,1.9),(4.4,1.3,2.0),(-4.6,-1.2,1.7),(4.7,-1.6,1.8)))];les(s,lambda x,y:max(0,y-7)**1.3*.25,lambda x,y:y>6,200,-13,13,6,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,8,17);s.cam((0,-15.6,8.4),(0,.4,1.3),35);s.render('f1-stup',.45)
if W=='bsti': # kalvária na kopci a dva zámky nad banským mestom
    s=S('mesto',**RN);g=lambda x,y,a,b,h,r:h*math.exp(-((x-a)**2+(y-b)**2)/r);f=lambda x,y:g(x,y,0,5.6,3.3,3.4)+g(x,y,-3.2,2.2,1.1,2.6)+g(x,y,3.3,2.0,1.3,2.6)+max(0,y-9)*.3;krajina6(s,f,'#2f6b46',1000);b=s.mat('#f6ecd6',rough=.7);kr=s.mat('#a8432f',rough=.6);sv=s.mat('#ffc870',e=2.8);cu=s.mat('#3f8f7a',rough=.5,coat=.3)
    z=f(0,5.6)-.1;s.box((0,5.6,z+.45),(1.5,.9,.9),b,.02);strecha(s,0,5.6,z+.88,1.6,1.05,.45,kr,.06)
    for q in(-1,1):s.box((q*.62,5.2,z+.75),(.42,.42,1.5),b,.02);s.sph((q*.62,5.2,z+1.6),.27,kr,(1,1,1.1),20);s.cyl((q*.62,5.2,z+1.98),.05,.35,kr,n=10,r2=.01);s.box((q*.62,4.98,z+1.0),(.13,.03,.24),sv)
    s.box((0,5.13,z+.5),(.22,.04,.4),sv);s.point((0,4.0,z+.9),40,RT,.3)
    kap=spoj(s,[s.box((0,0,.2),(.36,.32,.4),b,.01),strecha(s,0,0,.38,.44,.42,.24,kr,.04),s.box((0,-.17,.2),(.12,.02,.24),sv)]);schovaj(kap)
    for i,t in enumerate(np.linspace(0,1,9)):x=(1.15-.55*t)*(1 if i%2 else -1)*(1-.1*t);y=2.75+t*2.2;s.copy(kap,(x,y,f(x,y)-.04),None,(.85,)*3);s.point((x,y-.4,f(x,y)+.35),3,RT,.08)
    P=[(.45*math.sin(t*9),2.4+2.7*t) for t in np.linspace(0,1,40)];s.line([(x,y,f(x,y)+.03) for x,y in P],.06,s.mat('#e8d8b4',rough=.9,e=.12))
    X,Y=-3.2,2.2;z=f(X,Y)-.12;s.box((X,Y,z+.55),(1.5,1.0,1.1),b,.02);strecha(s,X,Y,z+1.08,1.6,1.12,.5,kr,.06);s.box((X-.7,Y-.35,z+1.1),(.5,.5,2.2),b,.02);s.cyl((X-.7,Y-.35,z+2.5),.42,.6,kr,n=4,r2=.02).rotation_euler=(0,0,math.pi/4);[s.box((X-.3+i*.35,Y-.51,z+.65),(.12,.03,.2),sv) for i in range(3)];s.box((X-.7,Y-.62,z+1.6),(.13,.03,.24),sv);s.point((X,Y-1.2,z+.8),16,RT,.2)
    X,Y=3.3,2.0;z=f(X,Y)-.12;s.box((X,Y,z+.8),(1.0,1.0,1.6),s.mat('#ffffff',rough=.6),.02);s.cyl((X,Y,z+1.75),.8,.4,kr,n=4,r2=.35).rotation_euler=(0,0,math.pi/4)
    for a in(-1,1):
        for c in(-1,1):s.cyl((X+a*.5,Y+c*.5,z+.85),.24,1.7,s.mat('#ffffff',rough=.6),n=22);s.cyl((X+a*.5,Y+c*.5,z+1.95),.3,.5,kr,n=22,r2=.01)
    [s.box((X-.5+a,Y-.75,z+1.1),(.09,.03,.18),sv) for a in(0,1)];s.box((X,Y-.52,z+.9),(.14,.03,.22),sv);s.point((X,Y-1.3,z+.8),16,RT,.2)
    D=domy(s);rad_domov(s,D,((-2.9,-.6),(-1.8,-.9),(-.6,-.5),(.7,-.6),(1.9,-.9),(3.0,-.6),(-2.3,-2.3),(-.9,-2.5),(.8,-2.5),(2.3,-2.3)),.98,f);[osoba(s,(x,-3.6,.03),c,1.0,math.pi+o,False) for x,c,o in((-.5,'#c8102e',.2),(.1,'#ffb52e',-.2),(.6,'#1f7ae0',.1))]
    les(s,f,lambda x,y:(y>7.6 or abs(x)>4.6 and y>-3 or (1.7<abs(x)<2.3 and 3.6<y<6)),420,-13,13,-3,17,(.9,1.7),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.4,6.6),(0,.4,2.0),36);s.render('f1-bsti',.45)
if W=='posl': # dve sály: 45 a 51 mestských poslancov
    s=S('mesto',**RS);studio(s,.85,960)
    for X,n,c,t in((-2.0,45,'#3f8fff','BRATISLAVA'),(2.0,51,'#ffb52e','KOŠICE')):
        s.box((X,-.2,.05),(3.7,7.0,.12),s.mat('#14233f',rough=.35,coat=.5),.04);s.line([(X-1.8,-3.68,.12),(X+1.8,-3.68,.12)],.03,s.mat(c,e=1.8));la=s.mat('#8d6238',rough=.45,coat=.4);s.box((X,2.85,.5),(1.7,.4,.8),la,.03);napis(s,t,(X,2.63,.55),.21,s.mat('#ffffff',e=1));znak(s,X,3.2,1.6,.34);k=0
        for r in range(9):
            q=min(6,n-k);y=1.75-r*.6
            if q<=0:break
            s.box((X,y+.24,.3),(q*.55+.1,.1,.42),la,.01)
            for i in range(q):osoba(s,(X+(i-(q-1)/2)*.55,y,.1),LUD[(k*3+r)%8] if (k+r)%3 else ('#2f5bd8','#3b4a6b')[r%2],.86,math.pi+rnd.uniform(-.3,.3),False);k+=1
        assert k==n;s.point((X,2.0,2.0),22,(1,.85,.6),.3)
    s.cam((0,-14.8,9.8),(0,-.35,.4),40);s.render('f1-posl',.4)
if W=='nitr': # Nitriansky kraj: hrad, polia, vinohradnícky juh pri Dunaji
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Nitriansky kraj',7.4,.8,[(90,'#7d9f4c'),(150,'#93a94e'),(220,'#5f9450'),(400,'#2f7a45'),(800,'#27693f')]);h=hrad6(s,'#efe3c6','#a8432f');B=budovy(s);zosadit(s,h,H(48.318,18.087),.62,.1,18);region_mesta(s,H,B,((48.29,18.12,4),(48.56,18.17,3),(47.99,18.16,3),(47.77,18.13,4),(48.215,18.6,4)));k=kostol(s,False);k.location=H(48.386,18.40);k.scale=(.32,)*3;q=snop(s)
    for la,lo in((48.13,17.95),(48.08,18.35),(47.88,18.45),(48.42,18.0),(48.02,18.62),(48.2,18.3)):p=H(la,lo);[s.copy(q,(p[0]+(i%4-1.5)*.17,p[1]+(i//4-.5)*.2,p[2]),None,(.72,)*3) for i in range(8)]
    s.an('u',(0,3.2,.6));s.an('l',(-2.4,-1.9,.2));s.an('r',(2.4,-2.2,.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,-.05,.3),42);s.render('f1-nitr',.45)
if W=='kosi': # Košický kraj: dóm, jaskyňa, Zemplín
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Košický kraj',7.7,.6);B=budovy(s);D=domy(s);p=H(48.72,21.258);b=s.mat('#e6dcc4',rough=.8);kr=s.mat('#7a5230',rough=.6);o=[s.box((0,0,.45),(1.0,.6,.9),b,.01),strecha(s,0,0,.88,1.1,.72,.5,s.mat('#b5522f',rough=.6),.05)]
    for q,hh in((-.4,1.5),(.0,1.1)):o+=[s.box((-.55,q*.6,hh/2),(.3,.3,hh),b,.01),s.cyl((-.55,q*.6,hh+.25),.2,.5,kr,n=8,r2=.01)]
    o+=[s.box((-.2+i*.25,-.31,.45),(.09,.03,.45),s.mat('#ffc870',e=2.6)) for i in range(3)];d=spoj(s,o);d.location=p;d.scale=(1.0,)*3;s.point((p[0],p[1]-1,p[2]+.8),22,RT,.2);region_mesta(s,H,B,((48.66,21.2,3),(48.944,20.567,4),(48.755,21.918,4),(48.66,20.53,3),(48.62,21.72,3),(48.42,22.0,3)));zosadit(s,hrad6(s,'#d9cfb8','#8a8f96'),H(48.98,20.75),.42,.1,10)
    T=stromy(s);[s.copy(rnd.choice(T),H(48.85+rnd.uniform(-.07,.07),20.7+rnd.uniform(-.35,.35)),None,(.42,)*3) for _ in range(46)];s.an('u',(0,1.75,.8));s.an('l',(-2.5,-1.7,.2));s.an('r',(2.3,-1.9,.2));s.an('deti',(0,-3.0,-.2))
    for i in range(16):x=-3.1+i*.413;osoba(s,(x,-2.55-.12*(i%2),-.3),C6[i%6],.85,rnd.uniform(-.25,.25),False)
    hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,-.6,.2),41);s.render('f1-kosi',.45)
if W=='tren': # Trenčiansky kraj: hrad na skale, Váh, hory
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Trenčiansky kraj',6.6,.62);B=budovy(s);zosadit(s,hrad6(s),H(48.894,18.045),.72,.1,20);region_mesta(s,H,B,((48.86,18.03,4),(49.11,18.44,4),(48.77,18.62,4),(48.72,18.26,3),(48.75,17.83,3),(49.03,18.33,2)));zosadit(s,zamok(s,'#f3e7cc','#5b6f8a'),H(48.78,18.577),.3,.0,8)
    J=J6['rieky'].get('Váh') or [];kv=s.mat('#4fb8ff',e=1.0);from shapely.geometry import Point as SP,Polygon as SG
    PG=[SG([(a,b) for a,b in r]) for k in G['kraje'] if k['n']=='Trenčiansky kraj' for r in k['r']]
    for r in J:
        cur=[]
        for a,b in r+[(0,0)]:
            if a and any(q.covers(SP(a,b)) for q in PG):x=H(b,a);cur.append((x[0],x[1],x[2]+.02))
            else:
                if len(cur)>1:s.line(cur,.035,kv)
                cur=[]
    T=stromy(s);[s.copy(rnd.choice(T),H(la,lo),None,(.45,)*3) for la,lo in((48.85+rnd.uniform(-.06,.06),18.35+rnd.uniform(-.1,.1)) for _ in range(30))];s.an('u',(0,3.0,.8));s.an('l',(-2.4,-2.4,.2));s.an('r',(2.4,-2.4,.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,-.05,.3),42);s.render('f1-tren',.45)
if W=='bans': # Banskobystrický kraj: hory, lesy, salaše
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Banskobystrický kraj',7.5,.6);B=budovy(s);D=domy(s);zosadit(s,hrad6(s,'#efe3c6','#8e3b2a'),H(48.58,19.13),.52,.1,14);region_mesta(s,H,B,((48.735,19.146,4),(48.575,19.09,3),(48.33,19.67,3),(48.805,19.64,3),(48.383,20.02,3),(48.59,18.86,3),(48.21,19.35,2)));T=stromy(s)
    [s.copy(rnd.choice(T),H(48.83+rnd.uniform(-.06,.05),19.5+rnd.uniform(-.4,.5)),None,(.42,)*3) for _ in range(46)];[s.copy(rnd.choice(T),H(48.6+rnd.uniform(-.07,.07),19.75+rnd.uniform(-.2,.3)),None,(.4,)*3) for _ in range(34)];ov=_4.import_module('januar-3').ovca(s);[s.copy(ov,H(la,lo),(0,0,i),(.72,)*3) for i,(la,lo) in enumerate(((48.5,19.45),(48.47,19.35),(48.52,19.32),(48.45,19.5),(48.3,19.3)))]
    s.an('u',(0,2.6,.8));s.an('l',(-2.4,-2.5,.2));s.an('r',(2.4,-2.5,.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,-.05,.3),42);s.render('f1-bans',.45)
if W=='nabi': # nabíjacie stojany na mape
    s=S('mesto',**R);o_=OB('osm');i_=o_['kategorie'].index('nabijacky');V_={k:(v[i_] if len(v)>i_ else 0) for k,v in o_['obce'].items()};print(sum(V_.values()),sum(v>0 for v in V_.values()));relief(s,he=.9,st=[(90,'#153a45'),(400,'#1a4a4c'),(800,'#1f5a50'),(1200,'#4a6f70'),(1700,'#9fb8c0'),(2300,'#e8f2ff')])
    ze=s.mat('#4dffb0',e=2.4);te=s.mat('#101c30',rough=.3,coat=.8);bi=s.mat('#eef4fb',rough=.3,coat=.6)
    for k,v in V_.items():
        if v and k in ZO and ZO[k]['poloha']:
            x,y=xy(*ZO[k]['poloha']);z=vyska(*ZO[k]['poloha']);h=.05+.05*math.sqrt(v);s.cyl((x,y,z+h/2),.028,h,ze,n=8)
    def stojan(x,y,z,k):
        o=[s.box((0,0,.5),(.42,.3,1.0),bi,.06),s.box((0,-.16,.72),(.28,.02,.3),te,.02),s.box((0,-.17,.36),(.28,.02,.06),ze),siet(s,[(.03,-.18,.84),(-.08,-.18,.7),(0,-.18,.71),(-.03,-.18,.6),(.08,-.18,.74),(0,-.18,.73)],[(0,1,2),(3,4,5),(1,4,5),(0,2,5)],ze)];e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;s.point((x,y-.4*k,z+.6*k),6*k,(.3,1,.7),.1)
    for n,k in(('Bratislava',1.25),('Košice',1.0),('Prešov',.72),('Žilina',.7),('Ružomberok',.66)):
        la,lo=next(o['poloha'] for o in ZO.values() if o['nazov']==n);x,y=xy(la,lo);z=vyska(la,lo);v=V_[next(kk for kk,o in ZO.items() if o['nazov']==n)];print(n,v);stojan(x,y+.05,z,k);s.an(n,(x,y,z+1.0*k))
    c=spoj(s,[s.box((0,0,.16),(1.0,.46,.2),s.mat('#ff5a3c',rough=.25,coat=1),.08),s.box((-.04,0,.32),(.56,.4,.2),s.mat('#14233c',rough=.08,coat=1),.08)]+[s.cyl((a,b,.09),.1,.06,te,.01,(math.pi/2,0,0),20) for a in(-.3,.3) for b in(-.22,.22)]);c.location=(.35,-2.75,-.1);c.scale=(1.25,)*3;s.line([(-.25,-2.75,.12),(-.7,-3.1,-.05),(-1.3,-2.5,-.05),(-1.75,-2.75,.35)],.035,ze,typ='NURBS');stojan(-1.85,-2.75,-.12,.95);mapcam(s,-.35);s.c.data.lens=32.4;s.render('f1-nabi',.55)
if W=='farb': # vedrá s farbami, počet škvŕn a značiek podľa názvov
    s=S('mesto',**RS);studio(s,.9,1050);C=(('čierna',15,'#10141c'),('zlatá',5,'#ffc23a'),('červená',4,'#e0203a'),('modrá',3,'#2f6fe0'),('biela',2,'#f4f7fb'));ko=s.mat('#c9d3de',metal=.75,rough=.25)
    for i,(t,n,c) in enumerate(C):
        X=(i-2)*1.62;Y=1.2 if i%2==0 else .2;m=s.mat(c,rough=.12,coat=1,metal=.6 if t=='zlatá' else 0,e=.05);s.cyl((X,Y,.55),.5,1.0,ko,.03,n=50,r2=.6);s.cyl((X,Y,1.03),.555,.05,m,n=50);s.tor((X,Y,1.06),.59,.035,ko);s.line([(X-.6,Y,.95),(X-.5,Y-.25,1.55),(X,Y-.3,1.75),(X+.5,Y-.25,1.55),(X+.6,Y,.95)],.02,ko,typ='NURBS');s.box((X,Y-.56,.58),(.62,.06,.42),s.mat('#ffffff',rough=.5),.02,(-.1,0,0))
        for dx,l in((-.3,.55),(-.12,.82),(.1,.45),(.28,.7)):s.line([(X+dx,Y-.6+.0,1.04),(X+dx,Y-.64,1.0-l)],.075,m)
        s.sph((X,Y-.62,1.02),.1,m,(3.6,1,.6),18);s.cyl((X,Y-.95,.02),.62,.03,m,n=40).scale=(1,.6,1)
    st=rnd.Random if 0 else random.Random(5)
    for i,t in enumerate(('Čierny Balog','Zlaté Moravce','Červený Kláštor','Biely Kostol')):x=(-1,1)[i%2]*1.85;y=-1.45-(i//2)*1.75;tabulka(s,t,x,y,.95,.34,(-.08,.08)[i%2])
    for x,y,c,o in((-.05,-1.9,'#ffb52e',.3),(.35,-3.6,'#1f7ae0',-.3)):osoba(s,(x,y,0),c,1.2,math.pi+o,False)
    s.cam((0,-14.6,8.2),(0,-.6,.9),40.5);s.render('f1-farb',.4)
if W=='rest': # zámok a terasy plných kaviarní
    s=S('mesto',**RN);f=lambda x,y:1.6*math.exp(-((x)**2/5+(y-4.6)**2/2.6))+max(0,y-7)*.3;krajina6(s,f,'#2f6f45',1000);z_=zamok(s,'#f6ead0','#4f6f8f');zosadit(s,z_,(0,4.6,f(0,4.6)-.15),1.55,0,60);s.poly([(-5,-9),(5,-9),(5,1.6),(-5,1.6)],-.1,.04,s.mat('#6b6470',rough=.8));D=domy(s);T=listnac(s);rad_domov(s,D,((-3.7,1.9),(-2.5,2.3),(2.5,2.3),(3.7,1.9)),1.05,f);st_=s.mat('#fbf7ea',rough=.5);dr=s.mat('#8d6238',rough=.5,coat=.3)
    def slnecnik(x,y,c):
        a=s.mat(c,rough=.7,e=.06);s.cyl((x,y,.75),.025,1.4,st_,n=8);q=s.cyl((x,y,1.42),.72,.36,a,n=8,r2=.03);[s.poly([(0,0),(.7*math.cos(b),.7*math.sin(b)),(.7*math.cos(b+.785),.7*math.sin(b+.785))],0,.001,st_) for b in()];s.cyl((x,y,.42),.3,.04,st_,n=24);s.cyl((x,y,.2),.03,.4,dr,n=8)
        for a_ in(0,2.1,4.2):X,Y=x+.52*math.cos(a_+x),y+.52*math.sin(a_+x);osoba(s,(X,Y,.04),rnd.choice(LUD),.86,math.atan2(x-X,-(y-Y)),False);s.cyl((x+.17*math.cos(a_+x),y+.17*math.sin(a_+x),.48),.04,.09,rnd.choice([s.mat('#ffc23a',e=.5),s.mat('#c8102e',rough=.3),st_]),n=12)
        s.sph((x,y,.62),.05,s.mat('#ffd98a',e=4),n=10);s.point((x,y-.1,1.05),7,(1,.75,.4),.1)
    for i,(x,y) in enumerate(((-2.9,.2),(-1.0,.5),(1.0,.5),(2.9,.2),(-2.0,-1.5),(0,-1.3),(2.0,-1.5),(-1.1,-3.1),(1.1,-3.1))):slnecnik(x,y,('#c8102e','#fbf7ea','#1f7a5a','#ffb52e')[i%4])
    [s.copy(T[i%4],(x,y,0),None,(1.7,)*3) for i,(x,y) in enumerate(((-4.6,-.6),(4.6,-.6),(-4.5,-3),(4.5,-3)))];s.line([(-4.4+i*.4,-.4+.0*i,2.55-.35*math.sin(math.pi*(i%6)/6)) for i in range(23)],.012,s.mat('#2a3444'));[s.sph((-4.4+i*.4,-.4,2.5-.35*math.sin(math.pi*(i%6)/6)),.05,s.mat('#ffd98a',e=4),n=8) for i in range(23)]
    les(s,f,lambda x,y:y>6.6 or abs(x)>5 and y>-2,300,-13,13,-2,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,9,18);s.cam((0,-15.2,8.2),(0,.4,1.5),35.5);s.render('f1-rest',.45)
if W=='koma': # hviezdicová pevnosť na sútoku dvoch riek
    s=S('mesto',**RN);vecer(s,10,.75);s.area((-4,-11,9),(0,0,0),5,1150,(1,.89,.7),True);s.poly([(-20,-20),(20,-20),(20,20),(-20,20)],-.5,-.12,s.mat('#12508a',rough=.07,coat=1,e=.1));tr=s.mat('#2f6f45',rough=.9);s.poly([(-20,20),(-20,2.2),(-4.5,1.6),(-2.6,.4),(-1.2,-.9),(.4,-1.9),(2.2,-2.3),(2.75,-1.6),(2.5,.2),(2.9,2.0),(3.8,4.4),(4.4,20)],-.4,.06,tr,.05);s.poly([(-20,-20),(20,-20),(20,-6.0),(4,-5.4),(-4,-3.6),(-20,-1.4)],-.4,.06,tr,.05);s.poly([(20,-4.6),(4.4,-3.6),(3.9,-1.4),(4.3,1.6),(5.6,5),(6.4,20),(20,20)],-.4,.06,tr,.05)
    CX,CY=.55,.35;te=s.mat('#a8553a',rough=.85);ti=s.mat('#c9744f',rough=.85);hv=lambda R1,R2,n=5,o=0:[(CX+r*math.cos(a)*1.0,CY+r*math.sin(a)*.95) for i in range(n) for r,a in((R1,o+math.pi/2+2*math.pi*i/n-.17),(R1,o+math.pi/2+2*math.pi*i/n+.17),(R2,o+math.pi/2+2*math.pi*(i+.5)/n-.12),(R2,o+math.pi/2+2*math.pi*(i+.5)/n+.12))]
    s.poly(hv(2.35,1.55),.0,.16,s.mat('#14507a',rough=.1,coat=1,e=.1));s.poly(hv(2.15,1.42),.0,.62,te,.02);s.poly(hv(1.95,1.28),.0,.72,s.mat('#3f8a4f',rough=.9),.02);s.poly(hv(1.5,1.0),.0,.76,s.mat('#c9b48a',rough=.9));s.line([(x,y,.66) for x,y in hv(2.15,1.42)],.025,s.mat('#ffd98a',e=1.4),True)
    bu=s.mat('#f0dcbc',rough=.7);kr=s.mat('#9c3d2c',rough=.7);w=s.mat('#ffc870',e=2.8)
    for a in range(5):q=math.pi/2+2*math.pi*(a+.5)/5;x,y=CX+.72*math.cos(q),CY+.72*math.sin(q);e=spoj(s,[s.box((0,0,.2),(.62,.24,.4),bu,.01),strecha(s,0,0,.38,.68,.32,.18,kr,.04)]+[s.box((-.2+i*.13,-.125,.22),(.06,.02,.12),w) for i in range(4)]);e.location=(x,y,.76);e.rotation_euler=(0,0,q-math.pi/2 if abs(math.sin(q))>.5 else q)
    osoba(s,(CX,CY,.76),'#c8102e',.6,0,False);s.point((CX,CY-.4,1.6),26,(1,.8,.5),.25);s.point((CX,CY-2.7,.9),14,RT,.2);D=domy(s);B=budovy(s);k=kostol(s,False);k.location=(-3.0,2.6,.06);k.scale=(.6,)*3
    [s.copy(B[i%5],(-4.6+i*.55,3.4+(i%3)*.5,.06),None,(1.0,)*3) for i in range(10)];rad_domov(s,D,((-4.1,2.1),(-2.0,1.9),(-3.2,1.2)),.62,lambda x,y:.06,5);lb=s.mat('#f4f6fa',rough=.4,coat=.5);sv=s.mat('#ffd98a',e=3)
    for x,y,r in((-1.6,-2.9,-.42),(3.4,.6,1.5)):o=spoj(s,[s.box((0,0,.03),(1.3,.32,.16),lb,.05),s.box((-.08,0,.17),(.86,.24,.14),lb,.03)]+[s.box((-.42+i*.15,-.125,.17),(.08,.02,.07),sv) for i in range(6)]);o.location=(x,y,-.06);o.rotation_euler=(0,0,r)
    T=stromy(s);[s.copy(rnd.choice(T),(x,y,.05),None,(rnd.uniform(.5,.9),)*3) for x,y in([(rnd.uniform(-6,6),rnd.uniform(-9,-6.2)) for _ in range(50)]+[(rnd.uniform(5.2,9),rnd.uniform(-3,8)) for _ in range(50)]+[(rnd.uniform(-9,3),rnd.uniform(5,10)) for _ in range(90)])];hviezdy(s,120,17,20,9,18);s.cam((0,-13.6,10.6),(0,-.1,.3),38);bez_odleskov();s.render('f1-koma',.45)
def podla_okresov(s,F,st,he=.7):
    """Mapa vyfarbená podľa hodnoty okresu, F: okres -> hodnota"""
    return relief(s,he=he,farba=vypln([(*o['p'],F[okr1(o['okr'])]) for o in G['obce'] if o.get('p') and okr1(o['okr']) in F],st,1),rough=.6)
okr1=lambda n:re.sub(r'^(Bratislava|Košice) [IV]+$',r'\1',n)
if W=='rodi': # veľkosť domácnosti podľa okresov, rodiny na mape
    s=S('mesto',**R);D_=OB('sodb2')['obce'];A={}
    for o in G['obce']:
        q=D_.get(o['kod'],{}).get('dom')
        if q and q.get('priem'):a=A.setdefault(okr1(o['okr']),[0,0]);a[0]+=q['n'];a[1]+=q['n']*q['priem']
    F={k:b/a for k,(a,b) in A.items()};r=sorted(F.items(),key=lambda x:-x[1]);print(len(F),r[:5],r[-3:],sum(b for _,b in A.values())/sum(a for a,_ in A.values()));podla_okresov(s,F,[(1.8,'#1f4fa8'),(2.1,'#2f8f9a'),(2.35,'#3fae6a'),(2.6,'#ffb52e'),(3.0,'#ff5a3c')])
    for n,la,lo,k,L in(('Námestovo',49.41,19.44,1.35,(1.25,1.2,.8,.62)),('Sabinov',49.1,21.1,1.0,(1.2,1.15,.72)),('Bratislava',48.16,17.13,1.05,(1.2,1.15))):
        x,y=xy(la,lo);z=vyska(la,lo);s.cyl((x,y,z+.03),.42*k,.06,s.mat('#14233f',rough=.35,coat=.5),n=40);s.tor((x,y,z+.06),.42*k,.02,s.mat('#ffe08a',e=2));[osoba(s,(x+(i-(len(L)-1)/2)*.2*k,y,z+.06),C6[(i*2+len(n))%6],v*.62*k,0,False) for i,v in enumerate(L)];s.point((x,y-.6,z+.9),10,(1,.85,.6),.15);s.an(n,(x,y,z+.95*k))
    mapcam(s);s.c.data.lens=33;s.render('f1-rodi',.4)
if W=='okre': # okresy s jediným mestom
    s=S('mesto',**R);ME=[o for o in G['obce'] if o.get('mesto') or o['kod'] in MESTA];A={}
    for o in ME:A.setdefault(okr1(o['okr']),[]).append(o)
    J=[v[0] for v in A.values() if len(v)==1];V=sorted({okr1(o['okr']) for o in G['obce']});print(len(ME),len(V),len(J),[o['n'] for o in J]);podla_okresov(s,{k:float(len(A.get(k,[]))==1) for k in V},[(0,'#1f3f52'),(1,'#ff9a2e')],.8);B=budovy(s);k_=kostol(s,False);schovaj(k_)
    for o in J:
        if o['n'] in('Bratislava','Košice'):pass
        x,y=xy(*o['p']);z=vyska(*o['p']);s.copy(k_,(x+.05,y+.05,z-.02),None,(.13,)*3);[s.copy(B[(i*2)%5],(x+(i-1)*.12,y-.08,z-.02),None,(.26,)*3) for i in range(3)];s.point((x,y-.2,z+.25),1.6,RT,.05)
    mapcam(s);s.c.data.lens=34;s.render('f1-okre',.45)
if W=='diva': # päť javísk, počet scén na sedadlách
    s=S('mesto',**RS);studio(s,.8,900);cv=s.mat('#a8142c',rough=.7);cv2=s.mat('#c81e3a',rough=.7);zl=s.mat('#ffc23a',metal=.8,rough=.28,e=.12);la=s.mat('#8d6238',rough=.45,coat=.4);s.box((0,2.6,.35),(8.6,3.0,.7),la,.03);s.line([(-4.3,1.09,.7),(4.3,1.09,.7)],.04,s.mat('#ffd98a',e=2.4));s.box((0,4.1,3.4),(8.6,.1,6.0),s.mat('#1a2b52',rough=.8))
    for q in(-1,1):
        for i in range(8):x=q*(4.15-i*.2);s.cyl((x,2.4-.05*(i%2),3.3),.14,5.4-.0*i,cv if i%2 else cv2,n=14)
        s.tor((q*3.35,2.25,2.6),.4,.06,zl,(math.pi/2,0,0))
    for i in range(23):s.cyl(((i-11)*.38,2.15,5.75+.16*math.cos(i*math.pi*2/5.5)),.21,.95,cv2 if i%2 else cv,n=12)
    s.box((0,2.1,6.3),(9.0,.3,.3),zl,.03)
    def maska(x,y,z,c,sm,k):
        m=s.mat(c,rough=.3,coat=.8,e=.08);d=s.mat('#14181f',rough=.6);s.sph((x,y,z),.95*k,m,(.86,.38,1.08),40);[s.sph((x+q*.33*k,y-.33*k,z+.22*k),.17*k,d,(1.25,.35,.7),18) for q in(-1,1)];P=[(x+.42*k*t,y-.36*k+.05*abs(t),z-.36*k+(.2 if sm else -.2)*k*(t*t-.5)) for t in np.linspace(-1,1,13)];s.line(P,.085*k,d,typ='NURBS')
    maska(-.85,2.2,3.25,'#ffd23e',True,1.15);maska(.95,2.5,2.75,'#8fd0ff',False,1.05);s.area((-2.5,-3,7),(-.4,2.5,2.4),1.0,420,(1,.9,.7),True)
    for x,c in((-2.6,'#c8102e'),(2.75,'#23b39a')):osoba(s,(x,1.75,.7),c,1.6,-.4 if x<0 else .4,False)
    kr=spoj(s,[s.box((0,0,.3),(.5,.42,.14),cv2,.04),s.box((0,-.2,.55),(.5,.1,.6),cv,.05)]);schovaj(kr)
    for r in range(5):
        for i in range(12):x=(i-5.5)*.66;y=.1-r*.78;s.copy(kr,(x,y,-.0+.0*r));rnd.random()<.8 and osoba(s,(x,y+.02,.12),LUD[(i*3+r)%8],.88,math.pi+rnd.uniform(-.25,.25),False)
    s.cam((0,-15.0,7.4),(0,.3,2.0),36);s.render('f1-diva',.45)
if W=='bank': # bankomat na námestí, peniaze a mapa v okne
    s=S('mesto',**RN);krajina6(s,lambda x,y:max(0,y-6)**1.2*.3,'#2f6f45',900);s.poly([(-5,-9),(5,-9),(5,3.2),(-5,3.2)],-.1,.04,s.mat('#4f5b74',rough=.75));bi=s.mat('#eaf1fa',rough=.3,coat=.6);mo=s.mat('#1f62d8',rough=.3,coat=.7);ob=s.mat('#8fe0ff',e=1.9);te=s.mat('#141c2c',rough=.4);X,Y=0,1.2
    s.box((X,Y,1.75),(2.3,1.2,3.4),bi,.12);s.box((X,Y-.02,3.6),(2.5,1.35,.62),mo,.08);napis(s,'BANKOMAT',(X,Y-.72,3.6),.32,s.mat('#ffffff',e=1.6));s.box((X-.18,Y-.62,2.55),(1.35,.06,.95),te,.03);s.box((X-.18,Y-.66,2.55),(1.2,.04,.8),ob,.02);napis(s,'€',(X-.18,Y-.7,2.55),.62,s.mat('#0f2c66'))
    s.box((X,Y-.72,1.72),(1.9,.42,.12),bi,.03,(.35,0,0));[s.box((X-.45+c*.24,Y-.86+r*.12,1.77+r*.045),(.17,.09,.05),s.mat('#c9d5e6',rough=.4),.01,(.35,0,0)) for r in range(3) for c in range(4)];s.box((X+.75,Y-.63,2.5),(.34,.05,.1),te,.01);s.box((X+.75,Y-.66,2.5),(.24,.05,.03),s.mat('#4dffb0',e=2.5));s.box((X,Y-.63,1.12),(1.3,.06,.16),te,.01)
    BN=[s.mat(c,rough=.6) for c in('#e8a04a','#5f9fd8','#d8707a','#7fc08a')]
    for i in range(16):t=i/15;s.box((X-.4+rnd.uniform(-.25,.25)+1.1*t*math.sin(i*1.7),Y-.8-t*2.6,1.1-t*.95+.5*math.sin(math.pi*t)),(.62,.32,.015),BN[i%4],0,(rnd.uniform(-.6,.6),rnd.uniform(-.4,.4),rnd.uniform(-1,1)))
    s.point((X,Y-1.8,2.6),60,(.6,.85,1),.4);D=domy(s);rad_domov(s,D,((-3.6,3.6),(-2.4,4.3),(2.4,4.3),(3.6,3.6)),1.25);k=kostol(s,False);k.location=(.8,6.2,0);k.scale=(1.2,)*3
    for i,(x,y,c,v,o) in enumerate(((1.9,-.4,'#c8102e',1.45,math.pi+.55),(2.35,-1.15,'#ffb52e',1.4,math.pi+.4),(2.75,-1.95,'#8b5cf6',1.45,math.pi+.3),(-2.1,-.7,'#23b39a',1.45,math.pi-.6),(-2.55,-1.0,'#1f7ae0',1.05,math.pi-.5))):osoba(s,(x,y,.04),c,v,o,False)
    lampy(s,((-3.4,.6,.04),(3.5,.6,.04)),1.3);les(s,lambda x,y:max(0,y-6)**1.2*.3,lambda x,y:y>7 or abs(x)>5.2 and y>0,280,-13,13,0,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,9,18);s.cam((0,-15.0,6.4),(0,.3,2.0),36);s.render('f1-bank',.45)
if W=='star': # starostovia a starostky pred obecným úradom
    s=S('mesto',**RN);krajina6(s,lambda x,y:max(0,y-6.5)**1.2*.3,'#2f6f45',1000);s.poly([(-5,-9),(5,-9),(5,2.2),(-5,2.2)],-.1,.04,s.mat('#5b6880',rough=.8));u=urad(s);u.location=(0,3.9,.04);u.scale=(1.75,)*3;s.point((0,1.9,1.8),60,RT,.4);zl=s.mat('#ffc23a',metal=.85,rough=.22,e=.18);K=['#23365e','#8b2f4a','#2f5a4a','#3b4a6b','#5a3a7a','#7a4a2a','#1f4f8a'];r3=random.Random(4)
    def ret(x,y,z,v):[s.sph((x+.155*v*math.sin(a),y-.125*v-.03*math.cos(a),z+.6*v-.13*v*math.cos(a)*1.0),.026*v,zl,n=8) for a in np.linspace(-1.9,1.9,13)];s.cyl((x,y-.165*v,z+.45*v),.065*v,.025,zl,0,(math.pi/2,0,0),20)
    for r,(n,v,y,z) in enumerate(((7,1.55,1.1,.62),(8,1.6,.1,.3),(7,1.7,-1.0,.04))):
        z>.1 and s.box((0,y,z/2+.02),(7.0,.8,z),s.mat('#8a93a5',rough=.8),.03)
        for i in range(n):x=(i-(n-1)/2)*.92;osoba(s,(x,y,z),K[(i*3+r)%7],v,0,False);ret(x,y,z,v)
    s.box((0,-2.5,.7),(2.9,.12,1.0),s.mat('#ffffff',rough=.4,e=.2),.05);napis(s,'Volám sa…',(0,-2.58,.72),.5,s.mat('#1f2f55'));[s.cyl((q*1.2,-2.45,.12),.04,.4,s.mat('#a9b4c2',metal=.8),n=10) for q in(-1,1)]
    les(s,lambda x,y:max(0,y-6.5)**1.2*.3,lambda x,y:y>7 or abs(x)>5 and y>0,260,-13,13,0,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,9,18);s.cam((0,-15.2,6.6),(0,.4,2.0),36);s.render('f1-star',.45)
if W=='zivn': # remeselníci s náradím pod horou
    s=S('mesto',**RN);f=lambda x,y:min(2.3+.35*math.sin(x*.7),max(0,y-4.5)**1.25*.42*(1+.2*math.sin(x*.8)));krajina6(s,f,'#2f6f45',1050);D=domy(s);T=stromy(s);dr=s.mat('#c08a4a',rough=.6);ko=s.mat('#c9d3de',metal=.8,rough=.25);ce=s.mat('#c8102e',rough=.4,coat=.6)
    P=((-2.75,1.3,'#ff6a3c'),(0,1.6,'#ffc23a'),(2.75,1.3,'#3f8fff'),(-2.75,-1.75,'#8b5cf6'),(0,-1.75,'#23b39a'),(2.75,-1.75,'#e0457b'))
    for i,(x,y,c) in enumerate(P):h=stupen(s,x,y,.3,c,1.18);osoba(s,(x-.42,y+.1,h),C6[(i*2+1)%6],1.75,0,False);s.point((x,y-1.2,1.8),12,(1,.88,.7),.2)
    x,y=P[0][:2];x+=.4;[s.box((x,y,.42+i*.13),(1.0,.22,.11),dr,.01,(0,0,.1*(i%2))) for i in range(4)];s.box((x+.05,y-.1,1.02),(.75,.02,.24),ko,0,(0,-.15,0));s.box((x+.45,y-.1,1.1),(.2,.05,.24),ce,.03,(0,-.15,0)) # stolár, píla
    x,y=P[1][:2];x+=.45;[s.box((x+(c-1)*.3+(r%2)*.12-.06,y,.4+r*.17),(.28,.24,.15),s.mat('#b5522f',rough=.85),.01) for r in range(4) for c in range(3)];s.box((x-.05,y-.12,1.15),(.3,.18,.03),ko,.0,(.2,0,.4));s.cyl((x+.16,y-.12,1.2),.03,.24,dr,0,(0,1.3,.4),10) # murár
    x,y=P[2][:2];x+=.45;s.cyl((x,y,.52),.3,.42,ko,.02,n=30);s.cyl((x,y,.95),.05,.6,ko,n=12);s.tor((x,y,1.25),.2,.045,ko,(math.pi/2,0,0));s.line([(x+.2,y,1.2),(x+.38,y,1.1),(x+.38,y,.85)],.05,ko);s.sph((x+.38,y-.02,.72),.055,s.mat('#5fc0ff',e=1),(1,1,1.4),12) # vodár
    x,y=P[3][:2];x+=.45;s.box((x,y,.62),(.8,.5,.62),s.mat('#e9eef5',rough=.4),.04);s.box((x,y-.26,.62),(.62,.03,.42),s.mat('#ffb648',e=2.0));[s.sph((x-.22+i*.22,y,1.0),.13,s.mat('#c98a3c',rough=.7),(1.2,1,.75),16) for i in range(3)];[s.sph((x-.11+i*.22,y,1.15),.12,s.mat('#d89a4c',rough=.7),(1.2,1,.75),16) for i in range(2)] # pekár
    x,y=P[4][:2];x+=.45;s.box((x,y,.62),(.75,.45,.6),s.mat('#2a3550',rough=.5),.03);s.line([(x-.1,y-.1,.95),(x+.0,y-.12,1.35),(x+.2,y-.14,1.0)],.035,s.mat('#ffd23e',rough=.4),typ='NURBS');s.sph((x+.05,y,1.32),.19,s.mat('#ffe6a0',e=3.2),n=20);s.cyl((x+.05,y,1.12),.08,.14,ko,n=14) # elektrikár
    x,y=P[5][:2];x+=.45;s.cyl((x,y,.5),.04,.5,ko,n=10);s.box((x,y,.72),(.62,.5,.12),ce,.05);s.box((x,y+.24,1.05),(.62,.1,.62),ce,.05);[s.tor((x-.12+q*.12,y-.32,1.12+.0*q),.075,.02,ko,(math.pi/2,0,0)) for q in(0,1.4)];s.line([(x-.06,y-.32,1.18),(x+.18,y-.32,1.62)],.022,ko);s.line([(x-.0,y-.32,1.18),(x-.2,y-.32,1.62)],.022,ko) # kaderník
    rad_domov(s,D,((-3.9,3.4),(-2.3,3.9),(-.7,4.2),(.9,4.2),(2.5,3.9),(4.0,3.4)),1.05,f);les(s,f,lambda x,y:y>5 and y<11 or abs(x)>5 and y>0,300,-13,13,0,11,(1,1.9),0,ZELE);hviezdy(s,130,17,20,10,18);s.cam((0,-15.6,8.6),(0,.2,1.3),36.5);s.render('f1-zivn',.4)
if W=='lesk': # krajské mesto v lesoch
    s=S('mesto',**RN);f=lambda x,y:min(2.5+.4*math.sin(x*.6+1),max(0,(x*.5)**2+(y-.4)**2*.32-3.0)**.9*.42*(1+.18*math.sin(x*.9+y*.7))) if y>-3.5 or abs(x)>4 else 0;krajina6(s,f,'#2f6b46',1000);B=budovy(s,(.9,1.4,.7,1.15,1.7));D=domy(s);b=s.mat('#efe0c0',rough=.8);k=kostol(s,False);k.location=(-.6,1.6,0);k.scale=(1.05,)*3;X,Y=1.0,1.5;s.box((X,Y,1.1),(.55,.55,2.2),b,.02);s.cyl((X,Y,2.6),.45,.85,s.mat('#4f8f7a',rough=.5),n=8,r2=.02);s.cyl((X,Y-.29,1.8),.17,.03,s.mat('#fbf7ea',e=.8),0,(math.pi/2,0,0),24)
    for i in range(15):x=-2.6+(i%8)*.74;y=2.5+(i//8)*.7;s.copy(B[i%5],(x,y,f(x,y)-.05),None,(1.15,)*3)
    rad_domov(s,D,((-2.5,.4),(-1.5,-.2),(-.3,-.5),(1.0,-.4),(2.2,-.1),(3.0,.7),(-1.9,-1.6),(-.6,-1.9),(.8,-1.9),(2.0,-1.5)),.82,f,7);s.poly([(-1.4,.2),(1.4,.2),(1.4,1.1),(-1.4,1.1)],0,.04,s.mat('#8a93a5',rough=.8));T=listnac(s);n=0
    while n<330:
        x,y=rnd.uniform(-11,11),rnd.uniform(-4,14)
        if f(x,y)>.12:q=rnd.uniform(.9,1.6);s.copy(rnd.choice(T),(x,y,f(x,y)-.08),(0,0,rnd.uniform(0,6)),(q,)*3);n+=1
    les(s,f,lambda x,y:f(x,y)>.35,420,-13,13,-4,16,(1,2.0),0,ZELE);j=_4.jelen(s);j.location=(-.6,-4.3,0);j.scale=(1.0,)*3;s.point((-.6,-5.4,1.4),18,(1,.88,.7),.2);hviezdy(s,130,17,20,10,18);s.cam((0,-15.0,8.8),(0,.3,1.1),36);s.render('f1-lesk',.45)
if W=='jask': # jaskyňa s kvapľami, jazierkom a návštevníkmi
    s=S('mesto',**{**R,'bg':(.001,.002,.004)});r3=random.Random(12);sk_=[s.mat(c,rough=.55,coat=.25) for c in('#c9a57a','#b88f66','#dcc09a','#a77d5a')];hl=s.mat('#8a7390',rough=.9);s.poly([(-9,-10),(9,-10),(9,9),(-9,9)],-.4,0,s.mat('#7d6a78',rough=.8));VV=[]
    for i in range(46):a=math.pi*i/45;[s.sph((6.2*math.cos(a),y+r3.uniform(-.5,.5),5.6*math.sin(a)-.2),r3.uniform(1.1,1.9),hl,(1,1.2,1),9) for y in(-1.5,1.6,4.6)]
    s.sph((0,10,2),6,s.mat('#3a3a52',rough=.9),(1.3,.5,1.1),24)
    def kvapel(x,y,z0,h,r,hore):
        m=sk_[r3.randrange(4)];n=7
        for i in range(n):t=i/n;R0,R1=r*(1-t)**.75,r*(1-(i+1)/n)**.75+.012;d=-1 if hore else 1;q=s.cyl((x+r3.uniform(-.012,.012),y,z0+d*h*(t+.5/n)),R0,h/n*1.08,m,n=14,r2=R1);hore and setattr(q,'rotation_euler',(math.pi,0,0))
    for _ in range(64):x=r3.uniform(-4.6,4.6);y=r3.uniform(-.6,6.5);z=math.sqrt(max(.1,1-(x/5.6)**2))*5.0;kvapel(x,y,z+.3,r3.uniform(.7,2.4),r3.uniform(.12,.28),True)
    for _ in range(40):
        x=r3.choice((-1,1))*r3.uniform(1.9,4.7);y=r3.uniform(-2.2,6.5);kvapel(x,y,-.05,r3.uniform(.5,2.3),r3.uniform(.18,.4),False)
    for x,y in((-3.1,2.6),(3.0,3.4),(2.1,5.6)):kvapel(x,y,-.05,2.9,.42,False);kvapel(x,y,5.0,2.9,.4,True)
    s.cyl((-1.9,-1.0,.03),1.5,.04,s.mat('#1f8fc8',rough=.03,coat=1,e=.25),n=60).scale=(1.0,.75,1);ch=[(1.4*math.sin(t*2.4)*.8+.6,-5.5+t*3.4,.06) for t in np.linspace(0,3.2,44)];s.line(ch,.3,s.mat('#8a7a68',rough=.9)).scale=(1,1,.18)
    for q in(-.42,.42):s.line([(x+q,y,.62) for x,y,_ in ch],.022,s.mat('#d5dbe3',metal=.8,rough=.3));[s.cyl((x+q,y,.32),.018,.62,s.mat('#d5dbe3',metal=.8),n=6) for x,y,_ in ch[::4]]
    for i,j in enumerate((8,14,19,25,32)):x,y,_=ch[j];osoba(s,(x,y,.1),C6[i],1.15 if i!=2 else .8,math.pi+r3.uniform(-.5,.5),False)
    for x,y,z,e,c in((-3.2,.6,.5,70,(1,.62,.28)),(3.3,1.6,.5,70,(1,.55,.3)),(-1.8,4.2,.5,80,(.45,.75,1)),(1.4,5.4,1.2,70,(.8,.5,1)),(-1.9,-1.2,.6,26,(.4,.85,1)),(.7,-3.4,2.6,60,(1,.85,.6))):s.point((x,y,z),e,c,.25)
    s.area((0,-9,5),(0,1,1.5),4,330,(.86,.8,1),True);s.cam((0,-12.6,3.3),(0,.4,2.25),34);s.render('f1-jask',.5)
if W=='muzi': # sto žien a 96 mužov
    s=S('mesto',**RS);studio(s,.85,1000);W_=s.mat('#c0406a',rough=.7)
    for X,n,c,F in((-2.0,100,'#ff7aa8',('#e0457b','#c8326a','#ff7aa8','#b04a9a')),(2.0,96,'#5fb0ff',('#1f7ae0','#2f5bd8','#23669a','#3fa8c8'))):
        s.box((X,-.2,.05),(3.65,7.0,.12),s.mat('#14233f',rough=.35,coat=.5),.04);s.line([(X-1.78,-3.68,.12),(X+1.78,-3.68,.12)],.03,s.mat(c,e=1.8));k=0
        for r in range(10):
            for i in range(10):
                x,y=X+(i-4.5)*.34,2.75-r*.62
                if k<n:osoba(s,(x,y,.11),F[(k*3+r)%4],.82,rnd.uniform(-.25,.25),False)
                else:s.tor((x,y,.13),.12,.018,s.mat('#ffd23e',e=2.4))
                k+=1
        s.an('z' if X<0 else 'm',(X,-3.72,0));s.an('zh' if X<0 else 'mh',(X,3.0,.8))
    s.cam((0,-14.6,9.8),(0,-.35,.4),36.5);s.render('f1-muzi',.4)
if W=='holi': # veterný mlyn holandského typu a zámok
    s=S('mesto',**RN);f=lambda x,y:max(0,y-6)**1.2*.12+.9*math.exp(-((x+1.6)**2/3+(y-1.6)**2/2.4))+.04*math.sin(x*1.3)*math.cos(y);krajina6(s,f,'#3a7a48',1000);X,Y=-1.6,1.6;z=f(X,Y)-.1;m=s.mat('#efe0c0',rough=.85);dr=s.mat('#6b4a30',rough=.8);sv=s.mat('#ffc870',e=2.8);s.cyl((X,Y,z+1.3),.95,2.6,m,.02,n=40,r2=.66);s.cyl((X,Y,z+3.0),.82,.95,dr,n=40,r2=.06);s.cyl((X,Y,z+2.6),.8,.12,dr,n=40)
    [s.box((X+dx,Y-r-.0,z+h),(.2,.05,.3),sv) for dx,r,h in((0,.82,1.2),(0,.73,1.95))];s.box((X,Y-.93,z+.38),(.42,.06,.75),dr);A=(X,Y-1.05,z+2.75);s.cyl(A,.1,.6,dr,0,(math.pi/2,0,0),16);pl=s.mat('#fbf3e0',rough=.8)
    for a in(.35,.35+math.pi/2,.35+math.pi,.35+1.5*math.pi):
        c,q=math.cos(a),math.sin(a);U=lambda t,v:(A[0]+c*t-q*v,A[1]-.22,A[2]+q*t+c*v);s.line([U(0,0),U(2.3,0)],.045,dr);s.line([U(.5,.38),U(2.25,.38)],.02,dr);[s.line([U(t,0),U(t,.38)],.016,dr) for t in np.arange(.5,2.3,.25)];siet(s,[U(.5,.02),U(2.25,.02),U(2.25,.36),U(.5,.36)],[(0,1,2,3)],pl)
    s.point((X-.4,Y-2.6,z+1.6),40,(1,.85,.55),.3);zz=zamok(s,'#f3e2bd','#9c3d2c');s.copy(zz,(2.7,4.4,f(2.7,4.4)-.05),(0,0,-.08),(1.25,)*3);s.point((2.7,2.6,1.2),40,RT,.4);q=snop(s);po=s.mat('#d9a83c',rough=.95);s.poly([(-5.5,-6),(5.5,-6),(5.0,-.6),(-5.0,-.9)],0,.06,po)
    [s.line([(x,-6,.07),(x*.86,-.8,.09)],.03,s.mat('#b98528',rough=.95)) for x in np.arange(-5.2,5.4,.42)];[s.copy(q,(x+rnd.uniform(-.1,.1),y,.06),None,(1.5,)*3) for x in np.arange(-3.6,3.9,.8) for y in(-1.5,-2.7,-3.9) if not abs(x-1.0)<.5];osoba(s,(1.0,-2.4,.06),'#c8102e',1.3,math.pi+.4,False);osoba(s,(1.45,-2.2,.06),'#1f7ae0',.95,math.pi-.3,False);D=domy(s);rad_domov(s,D,((.6,2.2),(4.2,1.4),(-4.2,2.8)),1.0,f)
    les(s,f,lambda x,y:y>7.4 or abs(x)>5.2 and y>.5,300,-13,13,0,16,(1,1.8),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.4,6.0),(0,.4,1.9),36);s.render('f1-holi',.45)
if W=='modr': # malokarpatské mestečko s pomníkom, kniha a brko
    s=S('mesto',**RN);f=lambda x,y:max(0,y-5.2)**1.2*.42*(1+.2*math.sin(x*.7));krajina6(s,f,'#2f6f45',980);s.poly([(-4.6,-9),(4.6,-9),(4.6,2.0),(-4.6,2.0)],-.1,.04,s.mat('#5b6880',rough=.8));br=s.mat('#6fb59c',metal=.45,rough=.42);ka=s.mat('#c9c2b4',rough=.8);X,Y=0,.3
    s.cyl((X,Y,.1),1.5,.2,ka,.03,n=60);s.cyl((X,Y,.28),1.15,.2,ka,.03,n=60);s.box((X,Y,.95),(1.0,.9,1.3),ka,.04);s.box((X,Y,1.64),(1.15,1.05,.12),ka,.03);z=1.7
    s.cyl((X,Y,z+.62),.33,1.25,br,.05,n=24,r2=.2);s.sph((X,Y,z+1.55),.2,br,(1,1,1.15),24);s.sph((X,Y+.05,z+1.64),.21,br,(1.05,1,.9),20);s.sph((X,Y-.09,z+1.38),.13,br,(1.1,.8,1),16);s.sph((X,Y,z+1.2),.32,br,(1.15,.8,.6),20);s.line([(X+.3,Y,z+1.15),(X+.45,Y-.25,z+.85),(X+.15,Y-.42,z+.8)],.08,br,typ='NURBS');s.line([(X-.3,Y,z+1.15),(X-.52,Y-.1,z+1.25),(X-.62,Y-.3,z+1.6)],.08,br,typ='NURBS');s.box((X+.12,Y-.46,z+.82),(.34,.07,.44),br,.02,(-.2,0,.2))
    s.point((X,Y-2.6,3.6),130,(1,.9,.72),.5);s.point((X-1.6,Y-1.2,1.0),14,RT,.2);kn=kniha(s,(0,-2.55,.05),1.5,(0,0,0),True);k=kostol(s,False);k.location=(1.0,4.3,0);k.scale=(1.25,)*3;D=domy(s);rad_domov(s,D,((-3.9,1.6),(-2.9,2.8),(-1.5,3.5),(3.3,2.8),(4.0,1.6)),1.12,f,12);lampy(s,((-2.2,-.6,.04),(2.2,-.6,.04)),1.2)
    T=listnac(s,('#d98a2c','#c8602c','#e0b040','#7a9a45'));[s.copy(T[i%4],(x,y,0),None,(1.5,)*3) for i,(x,y) in enumerate(((-3.6,-.9),(3.6,-.9),(-3.9,-2.8),(3.9,-2.8)))];[osoba(s,(x,y,.04),c,1.2,o,False) for x,y,c,o in((-1.55,-1.6,'#c8102e',math.pi-.5),(-2.05,-1.75,'#ffb52e',math.pi-.7),(1.6,-1.7,'#1f7ae0',math.pi+.5))]
    les(s,f,lambda x,y:y>5.8 or abs(x)>5.2 and y>0,360,-13,13,0,16,(1,1.9),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.0,6.0),(0,.3,1.9),36);s.render('f1-modr',.45)
