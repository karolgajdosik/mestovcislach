"""Scény Faktickej poznámky na 25. až 31. januára 2027: python3 januar-5-fakticka.py roz1|roz2|tem1|tem2|slo1|slo2|slo3|slo4|naj1|naj2|klu1|klu2|imu1|imu2|hla1|pro1|pro2|zak1|zvo1 (náhľad PCT=40)"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3-fakticka')).items() if not k.startswith('__')})
_d=import_module('januar-3-doplatky');stupen=_d.stupen;_5=import_module('januar-5');senior=_5.senior
rnd.seed(57);LA=lambda s:(s.mat('#7a5230',rough=.4,coat=.5),s.mat('#8d6238',rough=.4,coat=.5));FC=['#1f7ae0','#c8102e','#23b39a','#ffb52e','#8b5cf6','#ff6a3c']
def stena(s,y=4.6):s.box((0,y,7),(14,.3,15),s.mat('#16264a',rough=.6));[s.box((i,y-.18,7),(.07,.06,15),s.mat('#223a70',rough=.5)) for i in range(-7,8)]
def pult(s,x,y,z=0,k=1,rz=0):
    a,b=LA(s);o=[s.box((0,0,.62),(1.1,.6,1.24),a,.03),s.box((0,0,1.27),(1.28,.74,.08),b,.02),s.box((0,-.32,.66),(.86,.03,.9),b,.02)]+[_mesh5(s,[(q,.05,1.3),(q*.8,-.05,1.55),(q*.55,-.02,1.72)]) for q in(-.3,.3)]+[s.sph((q*.55,-.02,1.75),.055,s.mat('#14181f'),n=12) for q in(-.3,.3)];e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
_mesh=import_module('januar-2')._mesh
def _mesh5(s,P):return _mesh(s.line(P,.014,s.mat('#d5dbe3',metal=.8),typ='NURBS'))
def bublina(s,c='#ffc04d',e=1.3):
    """Bublina reči s tromi riadkami (stred v nule)"""
    m=s.mat(c,rough=.4,e=e);t=s.mat('#1b2744',rough=.6);q=_mesh(s.poly([(-.06,-.18),(.16,-.18),(-.12,-.42)],-.035,.035,m));q.rotation_euler=(math.pi/2,0,0);r=spoj(s,[s.box((0,0,0),(.72,.08,.46),m,.08),q]+[s.box((-.04*i,-.05,.1-i*.1),(.46-.08*i,.012,.045),t) for i in range(3)]);return r
if W=='roz1': # rečník za pultom, ďalší čakajú v poradí
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,1),5,680,(1,.92,.8),True);stena(s,5.2);znak(s,2.9,4.98,4.2,.6);a,b=LA(s)
    s.cyl((-.6,1.9,.1),2.0,.2,s.mat('#22365f',rough=.3,coat=.5),.04,n=90);s.tor((-.6,1.9,.2),1.97,.02,s.mat('#ffc04d',e=1.5));pult(s,-.6,1.2,.2,1.1);osoba(s,(-.6,1.85,.55),'#1f7ae0',2.5,0,False);bu=bublina(s);bu.location=(.85,1.7,2.95);bu.scale=(1.9,)*3
    for i,(x,y) in enumerate(((2.2,1.1),(2.95,.75),(3.7,.4))):osoba(s,(x,y,0),('#c8102e','#23b39a','#ffb52e')[i],1.9,.45,False);s.cyl((x-.05,y-.05,2.15),.21,.05,s.mat('#5f8dff',e=.9),0,(math.pi/2,0,0),32);napis(s,str(i+1),(x-.05,y-.1,2.14),.3,s.mat('#ffffff',e=1.2))
    for r in range(3):
        n=9+r%2;y=-1.1-r*.95
        for c in range(n):x=(c-(n-1)/2)*.86;s.box((x,y+.34,.62),(.8,.1,.55),a,.02);osoba(s,(x,y,.0),OBL[(c*5+r*3)%6] if (c+r)%4 else ('#8b5cf6','#c8102e','#ffb52e')[r%3],1.35,math.pi+rnd.uniform(-.12,.12),False)
    s.point((-.6,.2,3.0),40,(1,.85,.6),.5);s.an('fronta',(3,.7,2.6));s.cam((0,-12.8,6.4),(0,.9,1.55),43,shift=(0,.0));s.render('j5-roz-1',.45)
if W=='roz2': # vľavo podľa poradia, vpravo kedykoľvek
    s=S('fakticka',**STUDIO);studio(s,.85,740);zl=s.mat('#ffc04d',e=1.6)
    for X,c in((-2.05,'#5f8dff'),(2.05,'#ffc04d')):s.box((X,0,.17),(3.8,3.6,.34),s.mat('#14233f',rough=.35,coat=.5),.06);s.line([(X-1.88,-1.82,.3),(X+1.88,-1.82,.3)],.02,s.mat(c,e=1.8));s.an('l' if X<0 else 'p',(X,-1.9,0))
    for i in range(6):x=-3.45+i*.56;y=-1.05+i*.42;osoba(s,(x,y,.34),FC[i],1.45,.0,False);s.cyl((x,y-.05,.34+1.68),.17,.04,s.mat('#5f8dff',e=.9),0,(math.pi/2,0,0),28);napis(s,str(i+1),(x,y-.09,.34+1.67),.24,s.mat('#ffffff',e=1.2))
    for i,(x,y,c) in enumerate(((.85,.75,'#3b4a6b'),(1.65,-.35,'#c8102e'),(2.5,.75,'#23365e'),(3.3,-.35,'#5a6f9c'))):osoba(s,(x,y,.34),c,1.75,0,False);s.cyl((x+.34,y-.35,.34+.45),.018,.95,s.mat('#d5dbe3',metal=.8),n=10);s.sph((x+.34,y-.35,.34+.98),.07,zl,n=14);s.cyl((x+.34,y-.35,.35),.14,.03,s.mat('#26364a'),n=20)
    s.cam((0,-14.4,6.6),(0,0,1.0),46,shift=(0,.0));s.render('j5-roz-2',.45)
TEM=lambda:DF()['oblasti']['temy']
def zlozka(s,c):o=[s.box((0,0,0),(1.3,1.0,.085),s.mat(c,rough=.55,e=.06),.015),s.box((0,-.01,.0),(1.24,1.0,.05),s.mat('#f4efe0',rough=.8)),s.box((.38,-.5,0),(.34,.03,.085),s.mat('#f4f7ff',rough=.6))];e=spoj(s,o);schovaj(e);return e
def symbol(s,i,x,y,z):
    zl=s.mat('#ffc04d',metal=.8,rough=.25,e=.15)
    if i==0:
        s.cyl((x,y,z+.05),.26,.1,zl,.02);s.cyl((x,y,z+.55),.035,1.0,zl,n=14);s.cyl((x,y,z+1.0),.025,1.0,zl,0,(0,math.pi/2,0),12);s.sph((x,y,z+1.07),.06,zl,n=14)
        for q in(-1,1):s.cyl((x+q*.48,y,z+.58),.2,.05,zl,.01,n=28,r2=.24);[s.line([(x+q*.48,y,z+1.0),(x+q*.48+w,y,z+.61)],.008,zl) for w in(-.2,.2)]
    elif i==1:mi=minca(s,R=.27);schovaj(mi);stlp(s,mi,x-.28,y,z,7);stlp(s,mi,x+.3,y-.1,z,4)
    elif i==2: # továreň
        b=s.mat('#c3d0e4',rough=.6);w=s.mat('#ffca70',e=2);s.box((x,y,z+.2),(1.0,.6,.4),b,.01);[strecha(s,x-.33+q*.33,y,z+.4,.3,.6,.16,s.mat('#7a88a8',rough=.6)) for q in range(3)];[s.cyl((x+.22+q*.2,y+.12,z+.72),.06,.65,s.mat('#8d6a5a',rough=.8),n=14,r2=.05) for q in(0,1)];[s.box((x-.33+q*.22,y-.31,z+.2),(.12,.02,.14),w) for q in range(4)]
    elif i==3:osoba(s,(x-.3,y,z),'#1f7ae0',1.05,.1,False);osoba(s,(x+.3,y,z),'#c8102e',1.0,-.1,False);osoba(s,(x,y-.22,z),'#ffb52e',.68,0,False)
    elif i==4:d=dom(s,'#f4e6cb','#a8432f',False);d.location=(x-.05,y,z);d.scale=(.78,)*3
    elif i==5:znak(s,x,y,z+.5,.36)
    elif i==6:s.cross((x,y,z+.45),.38,s.mat('#2dffa6',e=1),h=.16,up=True)
    elif i==7:t=strom(s,0,'#2f8d45');t.location=(x-.2,y,z-.02);t.scale=(1.0,)*3;s.sph((x+.33,y-.05,z+.25),.24,s.mat('#ffd23e',e=1.4),n=20)
    elif i==8: # čiapka absolventa a kniha
        s.box((x,y,z+.1),(.8,.6,.16),s.mat('#c8102e',rough=.5),.02);s.cyl((x,y,z+.3),.22,.2,s.mat('#1b2744',rough=.6),n=28);q=s.box((x,y,z+.43),(.72,.72,.04),s.mat('#1b2744',rough=.6),.01);q.rotation_euler=(0,0,.78);s.line([(x,y,z+.46),(x+.38,y-.1,z+.45),(x+.4,y-.12,z+.2)],.014,zl)
    elif i==10: # štít: bezpečnosť a obrana
        for k,c,e,y0 in((1,'#c9d3de',.1,0),(.8,'#2f5bd8',.35,-.05)):o=s.poly([(a*k,b*k) for a,b in((-.38,.42),(0,.52),(.38,.42),(.38,.02),(.25,-.27),(0,-.5),(-.25,-.27),(-.38,.02))],-.05,.05,s.mat(c,rough=.3,coat=.7,e=e),.01);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y+y0,z+.55)
        s.sph((x,y-.12,z+.6),.13,zl,(1,.4,1),24)
    else:s.cyl((x,y,z+.05),.22,.08,s.mat('#7a5230'),.02);s.sph((x,y,z+.48),.34,s.mat('#1f7ae0',rough=.2,coat=1),n=28);[s.sph((x+a,y-.2+b_*.1,z+.48+b_),r_,s.mat('#2f9d55',rough=.7),(1,.9,.8),12) for a,b_,r_ in((-.12,.1,.16),(.13,-.06,.15),(.02,.2,.1))];s.tor((x,y,z+.48),.39,.02,zl,(math.pi/2,0,0))
if W in('tem1','tem2'): # zložka = desať hlasovaní
    SYM={'Justí':0,'Dane ':1,'Ekono':2,'Sociá':3,'Dopra':4,'Štát ':5,'Zdrav':6,'Život':7,'Škols':8,'Zahra':9,'Bezpe':10}
    t1=W=='tem1';s=S('fakticka',**{**(R if t1 else {}),**STUDIO});studio(s,.85,780);T=TEM()[:5] if t1 else TEM()[5:10];kk=.052 if t1 else .085
    for i,(n,v) in enumerate(T):
        X=(i-2)*1.62;c=('#5f8dff','#ffc04d','#23b39a','#ff7a6a','#a98bff')[i];z=stupen(s,X,0,.22,c,.78);k=round(v/10);z_=zlozka(s,c);print(n,v,k)
        for j in range(k):s.copy(z_,(X+rnd.uniform(-.03,.03),rnd.uniform(-.03,.03),z+.03+j*kk),(0,0,rnd.uniform(-.06,.06)),(.86,.86,kk/.085*.98))
        symbol(s,SYM[n[:5]],X,0,z+k*kk+.0);s.an(f'd{i}',(X,-.85,0));s.an(f'h{i}',(X,0,z+k*kk+1.25));s.an(f'v{i}',(X,-.55,z+k*kk*.5))
    osoba(s,(-3.3 if t1 else -3.2,-1.55,0),'#3b4a6b',1.45,.4+math.pi*0,False);osoba(s,(3.3 if t1 else 3.2,-1.55,0),'#1f7ae0',1.45,-.4,False)
    if t1:s.cam((0,-17.5,6.8),(0,0,1.75),37,shift=(0,.03));s.render('j5-tem-1',.45)
    else:s.cam((0,-14.4,5.8),(0,0,1.5),47,shift=(0,.0));s.render('j5-tem-2',.45)
def presyp(s,x,y,z,k=1,c='#ffc04d'):
    dr=s.mat('#8d6238',rough=.35,coat=.6);g=s.mat('#cfe6ff',rough=.04,alpha=.2,coat=1);pi=s.mat(c,rough=.7,e=.9);[s.cyl((x,y,z+q*k),1.0*k,.16*k,dr,.03) for q in(.08,3.0)]
    for a in range(3):q=a*2*math.pi/3+.5;s.cyl((x+.85*k*math.cos(q),y+.85*k*math.sin(q),z+1.54*k),.06*k,2.9*k,dr,n=16)
    s.cyl((x,y,z+.85*k),.68*k,1.36*k,g,0,n=48,r2=.07*k);s.cyl((x,y,z+2.23*k),.07*k,1.36*k,g,0,n=48,r2=.68*k);s.cyl((x,y,z+.45*k),.64*k,.55*k,pi,0,n=48,r2=.2*k);s.cyl((x,y,z+2.05*k),.08*k,.8*k,pi,0,n=40,r2=.42*k);s.cyl((x,y,z+1.2*k),.02*k,1.1*k,pi,n=10)
if W=='slo1': # slová podľa početnosti nad rečníkom
    s=S('fakticka',**{**R,**STUDIO});s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,2),5,720,(1,.92,.8),True);stena(s,3.6);T=DF()['slova']['top'][:5];print(T);M=T[0][1]
    for i,((w,v),(x,z),c) in enumerate(zip(T,((0,6.35),(-1.75,5.05),(1.75,5.15),(-1.95,3.85),(1.85,3.85)),('#ffc04d','#5f8dff','#ff7a6a','#23d3a9','#c9a8ff'))):o=napis(s,w,(x,1.6-.2*i,z),1.75*math.sqrt(v/M)+.05,s.mat(c,rough=.4,e=1.1),h=.06);s.an(w,(x,1.5,z))
    s.cyl((0,.6,.1),1.7,.2,s.mat('#22365f',rough=.3,coat=.5),.04,n=80);s.tor((0,.6,.2),1.67,.02,s.mat('#ffc04d',e=1.5));pult(s,0,.0,.2,1.0);osoba(s,(0,.65,.5),'#1f7ae0',2.3,0,False);s.point((0,-1,3.2),20,(1,.85,.6),.4)
    for r in range(2):
        for c in range(8+r):x=(c-(7+r)/2)*.9;osoba(s,(x,-2.0-r*.85,0),OBL[(c*5+r*3)%6] if (c+r)%4 else FC[(c+r)%6],1.25,math.pi+rnd.uniform(-.15,.15),False)
    s.cam((0,-17.5,5.6),(0,0,3.0),35.5,shift=(0,-.0));s.render('j5-slo-1',.45)
if W in('slo2','slo4'): # regál kníh: všetky slová po 80-tisíc na knihu
    n=round(DF()['slova']['slov']/80000);print(n);s=S('fakticka',**(STUDIO if W=='slo2' else {**R,**STUDIO}));studio(s,.85,740);a,b=LA(s);r=6;w=-(-n//r);L=6.6;s.box((0,.9,2.45),(L+.2,.1,4.9),s.mat('#4a3220',rough=.6));[s.box((q*(L/2+.06),.55,2.45),(.12,.8,4.95),b,.02) for q in(-1,1)];[s.box((0,.55,.06+i*.8),(L+.24,.8,.09),b,.02) for i in range(r+1)];k=0
    for i in range(r):
        for j in range(min(w,n-i*w)):h=rnd.uniform(.52,.66);c=rnd.choice(['#1f7ae0','#c8102e','#23b39a','#ffb52e','#5a6f9c','#8b5cf6','#e8e2d0','#3b4a6b']);x=-L/2+.12+(j+.5)*(L-.24)/w;s.box((x,.48,.06+(r-1-i)*.8+.05+h/2),((L-.24)/w*.9,.55,h),s.mat(c,rough=.55),.012);s.box((x,.2,.06+(r-1-i)*.8+.05+h*.75),((L-.24)/w*.7,.012,.05),s.mat('#ffd98a',e=.3));k+=1
    print('kníh',k);osoba(s,(-1.6,-1.3,0),'#c8102e',1.8,math.pi-.2,False);osoba(s,(1.9,-1.4,0),'#1f7ae0',1.85,math.pi+.3,False);kniha(s,(.2,-1.5,.0),.001) if 0 else None;s.point((0,-1.5,3.4),26,(1,.85,.6),.5);s.cam((0,-13.6,4.8),(0,0,2.35),45 if W=='slo2' else 30,shift=(0,.0));s.render(f'j5-slo-{W[-1]}',.4)
if W=='naj1': # veľký telefón na námestí
    s=S('fakticka',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#27523f');vecer(s,10,.75);s.area((-5,-10,8),(0,0,1.5),4,680,(1,.88,.68),True);namestie3(s,1.6,5.2);P=domy(s);[s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.45,)*3) for i,(x,y,r) in enumerate(((-4.2,3.0,.3),(4.2,3.0,-.3),(-2.6,4.4,.15),(2.7,4.4,-.15)))];[s.point((x,1.6,.9),20,(1,.62,.26),.15) for x in(-3.8,3.8)]
    t=s.mat('#14181f',rough=.25,coat=.8);X=0;s.box((X,.6,2.45),(2.7,.2,4.7),t,.18);s.box((X,.49,2.45),(2.46,.03,4.42),s.mat('#0c1a3a',rough=.3),.12);s.box((X,.46,4.05),(2.1,.03,.42),s.mat('#f4f7ff',rough=.5,e=.5),.12);s.tor((X-.8,.43,4.07),.085,.022,s.mat('#1f5fd0'),(math.pi/2,0,0));s.box((X-.72,.43,3.97),(.03,.02,.13),s.mat('#1f5fd0'),0,(0,-.75,0));napis(s,'vaša obec',(X+.12,.43,4.03),.27,s.mat('#3b4a6b'))
    for i in range(3): # karty bez tváre a mena
        z=3.25-i*.88;s.box((X,.46,z),(2.1,.04,.72),s.mat('#1c2f5c',rough=.5),.07);c=FC[i];s.cyl((X-.72,.42,z),.24,.03,s.mat('#0c1a3a'),0,(math.pi/2,0,0),32);s.sph((X-.72,.4,z+.06),.09,s.mat('#e8b893',rough=.6),(1,.3,1),16);s.sph((X-.72,.4,z-.13),.15,s.mat(c,rough=.6),(1,.3,.7),16);[s.box((X+.2-.08*d,.43,z+.13-d*.22),(1.0-.16*d,.02,.09),s.mat('#cfe0ff',e=.25)) for d in(0,1)]
    for x,y,c,v,r in((-2.1,-1.3,'#c8102e',1.85,math.pi-.5),(2.05,-1.4,'#ffb52e',1.8,math.pi+.5),(2.9,-.9,'#8b5cf6',1.25,math.pi+.6)):osoba(s,(x,y,.05),c,v,r,False)
    senior(s,(-3.1,-.9,.05),'#23b39a',1.8,math.pi-.6);s.point((0,-1.4,2.8),24,(.75,.85,1),.4);les(s,f,lambda x,y:y>6.2 or abs(x)>5.8 and y>-1.5,380,-15,15,-1.5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,20,7,16);s.cam((0,-14.4,5.2),(0,.2,2.3),43,shift=(0,.0));s.render('j5-naj-1',.45)
if W=='naj2': # obec, okres, kraj
    s=S('fakticka',**STUDIO);studio(s,.85,740);P=domy(s);B=budovy(s);T=strom(s,0,'#2f7d45');schovaj(T)
    for i,(x,h,c) in enumerate(((-2.75,.4,'#ffc04d'),(0,.8,'#5f8dff'),(2.75,1.2,'#23d3a9'))):
        z=stupen(s,x,0,h,c,1.3);s.an(f'd{i}',(x,-1.35,0));s.an(f'h{i}',(x,0,z+1.7))
        if i==0:[s.copy(P[j],(x+a,b_,z),(0,0,r),(.75,)*3) for j,(a,b_,r) in enumerate(((-.5,.35,.2),(.45,.4,-.2),(.0,-.35,0)))];[s.copy(T,(x+a,b_,z-.02),None,(.8,)*3) for a,b_ in((-.95,-.2),(.95,-.15),(0,.85))]
        elif i==1:[s.copy(B[j%len(B)],(x-.7+j*.35,.35 if j%2 else -.05,z),(0,0,0),(.85+.15*(j%3),)*3) for j in range(5)];[s.copy(P[j],(x+(-.55,.55)[j],-.65,z),(0,0,0),(.55,)*3) for j in(0,1)]
        else: # kraj ako mapa
            k=next(k for k in G['kraje'] if k['n'].startswith('Žilin'));r=max(k['r'],key=len);Q=np.array(okraj(r));m_=(Q.max(0)+Q.min(0))/2;u=2.1/max(np.ptp(Q[:,0]),np.ptp(Q[:,1]));Q=[(float((q[0]-m_[0])*u),float((q[1]-m_[1])*u)) for q in Q];o=s.poly(Q,0,.16,s.mat('#23806a',rough=.5,e=.1),.01);o.location=(x,0,z+.08);s.line([(x+a,b_,z+.18) for a,b_ in Q],.014,s.mat('#7fffe0',e=1.2),True)
            for a,b_ in((-.45,-.1),(.1,.3),(.5,.05),(.0,-.3)):s.cyl((x+a,b_,z+.4),.02,.5,s.mat('#e8eef5'),n=10);s.sph((x+a,b_,z+.7),.1,s.mat('#ffc04d',e=.9),n=16)
    for x,c in((-1.4,'#c8102e'),(1.35,'#1f7ae0')):osoba(s,(x,-1.85,0),c,1.55,math.pi+(.3 if x>0 else -.3),False)
    s.cam((0,-14.4,6.2),(0,0,1.2),47,shift=(0,.0));s.render('j5-naj-2',.45)
def kreslo(s,c='#2f4d9a'):e=spoj(s,[s.box((0,0,.5),(.62,.55,.12),s.mat(c,rough=.6),.03),s.box((0,.26,.98),(.62,.12,.9),s.mat(c,rough=.6),.04),s.cyl((0,0,.22),.05,.44,s.mat('#c9d3de',metal=.8),n=14),s.cyl((0,0,.03),.26,.06,s.mat('#26364a'),n=24)]);schovaj(e);return e
if W=='klu1': # okrúhly stôl, pri ňom sedia len traja a zvyšné kreslá čakajú
    s=S('fakticka',**{**R,**STUDIO});s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,9),(0,0,1),5,760,(1,.92,.8),True);stena(s,4.6);znak(s,2.9,4.38,3.7,.55);a,b=LA(s);k=kreslo(s);s.cyl((0,0,.95),1.75,.12,b,.03,n=90);s.cyl((0,0,.48),.4,.9,a,.03,n=40);s.tor((0,0,1.0),1.72,.018,s.mat('#5f8dff',e=1.6))
    for i in range(12):
        t=2*math.pi*i/12+.26;x,y=2.55*math.cos(t),2.15*math.sin(t);r=math.atan2(-x,y)
        s.copy(k,(x,y,0),(0,0,r),(1.05,)*3)
        if i in(1,3,5):osoba(s,(x,y,.32),FC[i//2],1.6,r,False)
    for t in(.9,1.6,2.3):s.box((1.25*math.cos(t),1.2*math.sin(t),1.02),(.36,.28,.015),s.mat('#f4f7ff'),0,(0,0,t-1.57))
    napis(s,'?',(0,-.1,1.25),1.5,s.mat('#ffc04d',e=2.0),h=.08);s.point((0,-1,3.2),24,(1,.82,.5),.4);osoba(s,(-3.3,-1.6,0),'#5a6f9c',1.8,math.pi+.9-1.8,False);osoba(s,(3.3,-1.5,0),'#8b5cf6',1.8,.8-1.6,False);s.cam((0,-16.5,7.4),(0,.3,1.45),36,shift=(0,.0));s.render('j5-klu-1',.45)
if W=='klu2': # osem áno, sedem nie
    s=S('fakticka',**STUDIO);studio(s,.85,740);k=kreslo(s,'#2f5bd8');k2=kreslo(s,'#3a465c')
    for X,n,c,kr in((-2.0,8,'#ffc04d',k),(2.0,7,'#7a88a8',k2)):
        s.box((X,0,.15),(3.7,3.4,.3),s.mat('#14233f',rough=.35,coat=.5),.06);s.line([(X-1.83,-1.72,.28),(X+1.83,-1.72,.28)],.022,s.mat(c,e=1.8 if n==8 else .4));s.an(f'd{n}',(X,-1.8,0));s.an(f'h{n}',(X,.6,2.6))
        for i in range(8):
            x,y=X+(i%4-1.5)*.86,.75-(i//4)*1.45;s.copy(kr,(x,y,.3),(0,0,0),(1.0,)*3)
            if i<n:osoba(s,(x,y-.02,.6),FC[i%6] if n==8 else OBL[i%6],1.45,0,False)
    s.cam((0,-14.4,6.8),(0,0,1.0),46,shift=(0,.0));s.render('j5-klu-2',.45)
if W=='imu1': # poslanec hlasuje pod priehľadnou kupolou
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,1),5,680,(1,.92,.8),True);stena(s,4.8);znak(s,2.9,4.58,4.7,.55);a,b=LA(s);s.cyl((0,.2,.1),2.1,.2,s.mat('#22365f',rough=.3,coat=.5),.04,n=90);s.tor((0,.2,.2),2.05,.035,s.mat('#5fd0ff',e=2.2));osoba(s,(0,.35,.2),'#1f7ae0',2.6,0,False);s.box((0,-.55,.72),(1.5,.55,1.05),a,.03);s.box((0,-.55,1.27),(1.65,.66,.07),b,.02);s.cyl((.0,-.6,1.33),.14,.07,s.mat('#2dffa6',e=1.8),n=32)
    s.line([(.34,.22,1.75),(.62,-.05,2.0),(.7,-.15,2.55)],.11,s.mat('#1f7ae0',rough=.65),typ='NURBS');s.sph((.7,-.16,2.68),.15,s.mat('#e8b893',rough=.6),n=18)
    q=s.sph((0,.2,.2),2.05,s.mat('#9fdcff',rough=.03,alpha=.16,coat=1),(1,1,1.62),64)
    for h_ in(1.15,2.2):r_=2.05*math.sqrt(1-(h_/3.32)**2);s.tor((0,.2,.2+h_),r_,.008,s.mat('#7fd8ff',e=.8))
    for r in range(2):
        for c in range(9+r):
            x=(c-(8+r)/2)*.84;osoba(s,(x,-2.3-r*.85,0),OBL[(c*5+r*3)%6] if (c+r)%4 else FC[(c+r)%6],1.3,math.pi+rnd.uniform(-.15,.15),False)
    s.cam((0,-12.8,5.6),(0,.4,1.75),43,shift=(0,.0));s.render('j5-imu-1',.45)
if W=='imu2': # hlasovanie, výroky, väzba
    s=S('fakticka',**STUDIO);studio(s,.85,740)
    for i,c in enumerate(('#2dffa6','#5f8dff','#ffc04d')):
        x=(i-1)*2.8;z=stupen(s,x,0,.45,c,1.25);s.an(f'd{i}',(x,-1.3,0));s.an(f'h{i}',(x,0,z+2.1))
        if i==0:q=spoj(s,[s.box((0,0,.25),(1.3,.9,.5),s.mat('#1b2744',rough=.4,coat=.4),.06)]+[s.cyl((-.4+j*.4,-.1,.53),.15,.1,s.mat(cc,e=e_),.02,n=28) for j,(cc,e_) in enumerate((('#2dffa6',1.8),('#ff5a4a',.9),('#ffc04d',.9)))]);q.location=(x,-.05,z);q.rotation_euler=(.35,0,0);osoba(s,(x,.62,z),'#1f7ae0',1.6,0,False)
        elif i==1:pult(s,x,-.1,z,.85);osoba(s,(x,.45,z+.35),'#c8102e',1.75,0,False)
        else: # mreža s kľúčom
            m=s.mat('#aeb9c8',metal=.85,rough=.3);[s.cyl((x-.7+j*.28,.1,z+.95),.04,1.8,m,n=14) for j in range(6)];[s.box((x,.1,z+q),(1.62,.09,.09),m,.01) for q in(.08,1.82)];osoba(s,(x,.55,z),'#5a6f9c',1.6,0,False);s.box((x,-.35,z+.7),(.62,.2,.52),s.mat('#ffc04d',metal=.8,rough=.25,e=.1),.05);s.tor((x,-.35,z+1.02),.2,.05,m,(math.pi/2,0,0));s.cyl((x,-.46,z+.74),.07,.03,s.mat('#14181f'),0,(math.pi/2,0,0),20);s.box((x,-.46,z+.62),(.05,.03,.2),s.mat('#14181f'))
    s.cam((0,-14.4,5.8),(0,0,1.35),47,shift=(0,.0));s.render('j5-imu-2',.45)
if W=='hla1': # telefón s hľadaním a výsledkom hlasovania
    s=S('fakticka',**{**R,**STUDIO});studio(s,.8,700);m=lambda c,e=0,r=.4:s.mat(c,rough=r,e=e);RX=(math.pi/2,0,0);s.cyl((0,.4,.08),2.6,.16,m('#22365f'),.04,n=90);s.tor((0,.4,.17),2.57,.022,m('#5f8dff',1.8))
    s.box((0,.6,2.75),(3.3,.22,5.0),m('#14181f'),.2);s.box((0,.48,2.75),(3.05,.03,4.72),m('#0c1a3a'),.13);s.box((0,.45,4.62),(2.6,.03,.5),m('#f4f7ff',.5),.14);s.tor((-1.03,.42,4.64),.1,.026,m('#1f5fd0'),RX);s.box((-.94,.42,4.52),(.035,.02,.16),m('#1f5fd0'),0,(0,-.75,0));napis(s,'rozpočet',(.1,.42,4.55),.34,m('#26345a'))
    for i,(w,c) in enumerate(((.9,'#2dffa6'),(.9,'#ff5a4a'),(.62,'#ffc04d'))):s.box(((-.86,.12,.96)[i],.45,4.08),(w,.03,.26),m('#1c2f5c'),.09);s.sph(((-.86,.12,.96)[i]-w*.5+.17,.42,4.08),.06,m(c,1.2),n=14);s.box(((-.86,.12,.96)[i]+.08,.42,4.08),(w*.5,.02,.07),m('#cfe0ff',.3))
    N=150;rad=7;k=0;r_=[.42+j*.13 for j in range(rad)];w=[round(N*q/sum(r_)) for q in r_];w[-1]+=N-sum(w)
    for q,n in zip(r_,w): # sála zľava doprava, farby len ako ukážka
        for j in range(n):t=math.pi*(1-j/(n-1));f=1-t/math.pi;s.sph((q*math.cos(t),.42,2.45+q*math.sin(t)),.042,m('#2dffa6' if f<.56 else '#ff5a4a' if f<.86 else '#ffc04d',1.1),n=10);k+=1
    print(k)
    for i,(v,c) in enumerate(((2.2,'#2dffa6'),(1.3,'#ff5a4a'),(.7,'#ffc04d'))):z=1.95-i*.42;s.box((0,.45,z),(2.6,.03,.24),m('#16264a'),.08);s.box((-1.3+v/2,.43,z),(v,.03,.24),m(c,.7),.08)
    osoba(s,(-2.35,-.9,0),'#c8102e',2.1,math.pi-.55,False);osoba(s,(2.35,-.9,0),'#ffb52e',2.05,math.pi+.55,False);s.point((0,-1.6,3.4),30,(.7,.82,1),.5);s.an('d',(0,-1.0,0));s.cam((0,-12.9,4.6),(0,0,2.35),33.5,shift=(0,.0));s.render('j5-hla-1',.45)
def program(s,p,k=1,posun=True):
    """Tabuľa s programom schôdze, tretí bod sa presúva hore"""
    x,y,z=p;a,b=LA(s);t=s.mat('#101d3c',rough=.45);w=s.mat('#cfe0ff',e=.25);RX=(math.pi/2,0,0);s.box((x,y,z+1.75*k),(3.1*k,.14,3.0*k),a,.06);s.box((x,y-.08,z+1.75*k),(2.86*k,.04,2.76*k),t,.03);[s.box((x+q*1.2*k,y+.1,z+.6*k),(.12*k,.12*k,1.3*k),a,.02) for q in(-1,1)]
    for i in range(4):
        q=z+(2.75-i*.66)*k;h=posun and i==2;d=.32*k if h else 0;c=s.mat('#ffc04d',rough=.4,e=1.0) if h else s.mat('#223a70',rough=.5);s.box((x+d,y-.13-(.12 if h else 0),q),(2.5*k,.06,.5*k),c,.08);s.cyl((x+d-.95*k,y-.17-(.12 if h else 0),q),.16*k,.03,s.mat('#0c1a3a'),0,RX,28);napis(s,str(i+1),(x+d-.95*k,y-.2-(.12 if h else 0),q-.08*k),.24*k,s.mat('#ffffff',e=1));[s.box((x+d+(.22-.1*e)*k,y-.17-(.12 if h else 0),q+(.09-.18*e)*k),((1.6-.2*e)*k,.02,.07*k),s.mat('#5a3d00') if h else w) for e in(0,1)]
if W=='pro1': # poslanec navrhuje presunúť bod programu
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,1),5,700,(1,.92,.8),True);stena(s,5.0);program(s,(1.7,2.6,.2),1.15);s.cyl((-2.1,1.4,.1),1.75,.2,s.mat('#22365f',rough=.3,coat=.5),.04,n=90);s.tor((-2.1,1.4,.2),1.72,.02,s.mat('#ffc04d',e=1.5));osoba(s,(-2.1,1.5,.2),'#1f7ae0',2.6,-.35,False)
    bu=bublina(s);bu.location=(-1.0,1.3,3.1);bu.scale=(1.6,)*3;sipka(s,(4.0,2.0,2.3),.8,'#ffc04d',True)
    for r in range(3):
        n=9+r%2;y=-1.1-r*.95
        for c in range(n):x=(c-(n-1)/2)*.86;s.box((x,y+.34,.62),(.8,.1,.55),LA(s)[0],.02);osoba(s,(x,y,.0),OBL[(c*5+r*3)%6] if (c+r)%4 else ('#8b5cf6','#c8102e','#ffb52e')[r%3],1.35,math.pi+rnd.uniform(-.12,.12),False)
    s.point((-2.1,-.2,3.0),35,(1,.85,.6),.5);s.point((1.7,.6,3.0),30,(.75,.85,1),.5);s.an('minuta',(-2.1,1.4,3.9));s.cam((0,-12.8,6.4),(0,.9,1.55),43,shift=(0,.0));s.render('j5-pro-1',.45)
if W=='pro2': # návrh, hlasovanie, zmena
    s=S('fakticka',**STUDIO);studio(s,.85,740)
    for i,c in enumerate(('#ffc04d','#5f8dff','#2dffa6')):
        x=(i-1)*2.8;z=stupen(s,x,0,.45,c,1.25);s.an(f'd{i}',(x,-1.3,0));s.an(f'h{i}',(x,0,z+2.1))
        if i==0:osoba(s,(x-.3,.1,z),'#1f7ae0',1.75,-.2,False);b=bublina(s);b.location=(x+.55,.1,z+1.75);b.scale=(1.25,)*3
        elif i==1:
            for q,cc in((-.62,'#c8102e'),(0,'#23b39a'),(.62,'#8b5cf6')):osoba(s,(x+q,.45-abs(q)*.2,z),cc,1.45,0,False);s.cyl((x+q,-.45,z+.3),.2,.12,s.mat('#2dffa6' if q<.5 else '#ff5a4a',e=1.4),.03,(.5,0,0),28);s.box((x+q,-.4,z+.12),(.5,.4,.24),s.mat('#1b2744',rough=.4),.04)
        else:program(s,(x,.35,z-.05),.62)
    s.cam((0,-14.4,5.8),(0,0,1.35),47,shift=(0,.0));s.render('j5-pro-2',.45)
if W=='slo3': # bublina = tisíc vyslovení
    s=S('fakticka',**STUDIO);studio(s,.85,740);T=DF()['slova']['top'][:5];C=('#ffc04d','#5f8dff','#ff7a6a','#23d3a9','#c9a8ff')
    for i,(n,v) in enumerate(T):
        x=(i-2)*1.72;k=round(v/1000);print(n,v,k);o=bublina(s,C[i],.7);o.scale=(.36,)*3;o.location=(0,0,-60);s.cyl((x,0,.07),.8,.14,s.mat('#132244',rough=.3,coat=.6),.03,n=60);s.tor((x,0,.14),.78,.022,s.mat(C[i],e=1.8))
        for j in range(k):q=s.copy(o,(x+(j%5-2)*.285,.1,.32+(j//5)*.225));q.scale=(.36,)*3
        s.an(f'd{i}',(x,-.85,0));s.an(f'h{i}',(x,.1,.4+k/5*.225))
    for x,c in((-1.7,'#c8102e'),(2.55,'#ffb52e')):osoba(s,(x,-1.3,0),c,1.5,math.pi-.2,False)
    s.cam((0,-14.4,5.0),(0,0,1.95),45,shift=(0,.0));s.render('j5-slo-3',.45)
if W=='zak1': # kniha zákona plná záložiek
    s=S('fakticka',**{**R,**STUDIO});studio(s,.85,760);s.cyl((0,.6,.12),3.0,.24,s.mat('#22365f',rough=.3,coat=.5),.04,n=100);s.tor((0,.6,.24),2.96,.024,s.mat('#5f8dff',e=1.8));kniha(s,(0,.75,1.15),2.45,(.62,0,0),True);C=('#ffc04d','#ff5a4a','#23d3a9','#c9a8ff','#5f8dff','#ff9a5a')
    for i in range(20): # záložky po okrajoch
        d=-1 if i%2 else 1;j=i//2;y=-.62+j*.14;a=.62;Y,Z=.75+2.45*(y*math.cos(a)-.2*math.sin(a)),1.15+2.45*(y*math.sin(a)+.2*math.cos(a));s.box((d*(2.62+.1*(j%3)),Y,Z-.12),(.62,.26,.035),s.mat(C[(i*5+j)%6],rough=.5,e=.45),.01,(a,0,0))
    for i in range(9): # záložky hore
        x=-2.2+i*.55;Y,Z=.75+2.45*(.74*math.cos(.62)-.15*math.sin(.62)),1.15+2.45*(.74*math.sin(.62)+.15*math.cos(.62));s.box((x,Y,Z),(.26,.55,.035),s.mat(C[(i*2)%6],rough=.5,e=.45),.01,(.62,0,0))
    osoba(s,(-1.7,-1.75,0),'#1f7ae0',2.0,math.pi-.3,False);osoba(s,(1.7,-1.75,0),'#c8102e',2.0,math.pi+.3,False);osoba(s,(0,-2.0,0),'#23b39a',1.9,math.pi,False);s.point((0,-1.2,4.2),40,(1,.88,.65),.5);s.cam((0,-14.0,6.0),(0,.3,1.75),35,shift=(0,.0));s.render('j5-zak-1',.45)
if W=='zvo1': # poslanci žiadajú o schôdzu, predseda zvoní
    s=S('fakticka',**{**R,**STUDIO});s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,9),(0,0,1),5,760,(1,.92,.8),True);stena(s,5.0);a,b=LA(s);pult(s,0,2.6,.25,1.25);s.cyl((0,2.9,.12),1.9,.24,s.mat('#22365f',rough=.3,coat=.5),.04,n=90);s.tor((0,2.9,.24),1.87,.02,s.mat('#ffc04d',e=1.5));osoba(s,(0,3.3,.7),'#1f7ae0',2.6,0,False);zvoncek(s,(1.75,2.2,.25),1.7);znak(s,-2.7,4.78,3.9,.55)
    s.box((2.75,4.7,3.7),(1.5,.08,1.5),s.mat('#f4f7ff',rough=.6),.06);s.box((2.75,4.64,4.27),(1.5,.06,.36),s.mat('#c8102e',rough=.4,e=.3),.04);napis(s,'?',(2.75,4.62,3.42),1.0,s.mat('#26345a'))
    for i in range(30):
        c,r=i%10,i//10;x=(c-4.5)*.74+(.18 if r%2 else -.18);y=.6-r*.95;osoba(s,(x,y,0),FC[(c*2+r)%6],1.45,rnd.uniform(-.2,.2)+math.pi,False);s.box((x+.26,y-.12,1.45),(.3,.02,.38),s.mat('#ffffff',rough=.6,e=.5),.01,(0,.1,0))
    s.point((0,1.0,3.6),40,(1,.85,.6),.5);s.cam((0,-13.6,6.6),(0,1.0,1.7),33,shift=(0,.0));s.render('j5-zvo-1',.45)
