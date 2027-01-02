"""Scény príspevkov Mesta v číslach na 1. až 14. marca 2027: python3 marec-2.py <názov> (náhľad PCT=35), všetky 1080 × 1350.
plat1 plat2 (mzdy úradu), stud1 stud2 (studne), zele1 zele2 (zelenina), zen1 zen2 (starostky), deti1 deti2 (menej detí), plus1 plus2 (hospodárenie), vid1 vid2 (mesto a vidiek), pi1 pi2 (314 ľudí). Tabuľa „Pýtate sa“: tabula.py neh1 neh2 les1 les2."""
import sys
from importlib import import_module
_argn,sys.argv=sys.argv,[sys.argv[0],'-']
globals().update({k:v for k,v in vars(import_module('marec-1')).items() if not k.startswith('__')})
for _m,_k in(('januar-5',('studna','vedro')),('februar-2',('st6','stlpce','zlata','primator','obec_urad','stol'))):
    _v=import_module(_m);globals().update({k:getattr(_v,k) for k in _k})
sys.argv=_argn;W=sys.argv[1];rnd.seed(131)
def fin(s,n,cam=((0,-15.6,6.6),(0,.2,1.75),47),z=.4):s.cam(*cam);s.render('m3-'+n,z)
def okolo(s,f,y=6.2,x=5.2,n=280):les(s,f,lambda a,b:b>y or abs(a)>x and b>0,n,-12,12,0,15,(1,1.9),0,ZELE);hviezdy(s,110,14,20,7,15)
STL=((0,-14.8,5.4),(0,0,2.0),46)
if W=='plat1': # pracovníčky a pracovníci úradu za stolmi pred radnicou
    s=S('mesto',**PN);f=scena(s);obec_urad(s,0,3.1,1.25);s.poly([(-4.6,-3.2),(4.6,-3.2),(4.6,1.3),(-4.6,1.3)],-.1,.04,s.mat('#5b6880',rough=.8));d=s.mat('#a8703f',rough=.55,coat=.4)
    for i,(x,y,c) in enumerate(((-3.1,-.3,'#e0457b'),(-1.05,-.3,'#1f7ae0'),(1.05,-.3,'#23b39a'),(3.1,-.3,'#ffb52e'))):
        s.box((x,y-.5,.72),(1.6,.75,.08),d,.02);[s.box((x+q*.7,y-.5,.36),(.07,.65,.7),d) for q in(-1,1)];osoba(s,(x,y+.25,.25),c,1.45,0,False);s.box((x-.3,y-.45,1.0),(.62,.05,.42),s.mat('#1b2230',rough=.3),.02);s.box((x-.3,y-.415,1.0),(.56,.02,.36),s.mat('#7fc4ff',e=1.3));s.box((x-.3,y-.45,.79),(.1,.1,.08),s.mat('#1b2230'))
        for j in range(4+i%3):s.box((x+.45+rnd.uniform(-.03,.03),y-.5,.8+j*.07),(.46,.34,.055),s.mat(('#ffffff','#ffd27a','#8fc7ff','#ff9ec2')[j%4],rough=.7))
        s.point((x,y-1.0,1.7),12,(1,.88,.66),.2)
    mi=zlata(s,.34);schovaj(mi)
    for x,n in((-4.15,9),(4.15,9),(-3.6,5),(3.6,5)):[s.copy(mi,(x+rnd.uniform(-.03,.03),-2.3+rnd.uniform(-.03,.03),.09+j*.085)) for j in range(n)]
    s.point((0,-3.4,2.6),40,(1,.86,.6),.4);okolo(s,f);fin(s,'plat1')
if W=='plat2':
    s=st6();b=spoj(s,[s.box((0,0,0),(.92,.62,.17),s.mat('#2f6fd0',rough=.5),.012),s.box((.03,-.02,0),(.9,.6,.12),s.mat('#f6f2e6',rough=.9)),s.box((-.2,-.316,0),(.34,.012,.1),s.mat('#ffffff',rough=.7)),s.cyl((.28,-.318,0),.045,.012,s.mat('#26364a'),0,RXX,16)]);schovaj(b);stlpce(s,(275,354,277,249,246),b,.185,19);[osoba(s,(x,-1.5,0),C6[i],1.05,math.pi+rnd.uniform(-.4,.4),False) for i,x in enumerate((-4.0,-.8,.8,4.0))];fin(s,'plat2',STL)
if W=='stud1': # dvor so studňou
    s=S('mesto',**PN);f=scena(s,'#3a7c48');D=domy(s);s.copy(D[0],(-2.3,2.3,0),(0,0,.15),(2.35,)*3);s.copy(D[2],(3.2,3.3,0),(0,0,-.15),(1.9,)*3);s.point((-2.2,.5,1.2),30,RT,.3);s.point((3.0,1.8,1.1),20,RT,.25);studna(s,.9,-.3,0,1.45);s.poly([(-.9,-9),(.5,-9),(.45,-1.7),(-.4,-1.0),(-2.1,.9),(-2.7,.9),(-1.3,-1.4)],-.1,.03,s.mat('#a8946a',rough=.95))
    osoba(s,(2.45,-.7,0),'#e0457b',1.55,-.5,False);osoba(s,(-.75,-.4,0),'#1f7ae0',1.1,.6,False);vedro(s,2.0,-1.45,0,1.25);vedro(s,-.35,-1.25,0,1.0,'#ffb52e');T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(k,)*3) for i,(x,y,k) in enumerate(((-4.6,-.3,2.0),(4.7,-.2,2.0),(.9,4.3,2.3),(-4.3,4.2,2.2)))]
    br=s.mat('#8d5a34',rough=.8);[s.box((x,1.3,.4),(.09,.06,.8),br) for x in np.arange(.2,5.2,.3) if x>.6];[s.box((2.9,1.3,z),(4.4,.05,.07),br) for z in(.25,.6)];P=rastlina(s,'#4f9a42',.45,6,'#ff8ab0',.09);[s.copy(rnd.choice(P),(x,1.0,0),(0,0,rnd.uniform(0,6)),(rnd.uniform(.9,1.2),)*3) for x in np.arange(1.9,5.0,.45)];s.point((.9,-2.6,2.4),42,(1,.88,.66),.4);okolo(s,f);fin(s,'stud1',((0,-15.6,6.6),(0,.2,1.5),49))
if W=='stud2': # šesť domov, pri jednom studňa
    s=S('mesto',**PN);f=scena(s,'#3a7c48',6.5);D=domy(s);n=0
    for r,y in enumerate((2.7,-.6)):
        for i in range(3):
            x=(i-1)*3.05;on=(r,i)==(1,1);s.cyl((x,y,.05),1.42,.14,s.mat('#5aa84a' if on else '#3f7a5a',rough=.9),.03,n=60);s.tor((x,y,.11),1.4,.03 if on else .016,s.mat('#ffd23e' if on else '#6a8fa8',e=2.4 if on else .5));s.copy(D[n%4],(x-(.3 if on else 0),y+.25,.1),(0,0,.08),(1.3,)*3);n+=1;s.point((x,y-1.0,.9),14 if on else 8,RT,.12)
            if on:studna(s,x+.78,y-.55,.11,.82);s.an('s',(x,y-1.35,0))
    assert n==6;s.point((0,-3.2,2.6),35,(1,.88,.68),.4);okolo(s,f,5.2,5.6);fin(s,'stud2',((0,-14.6,9.0),(0,.5,.9),47))
def kapusta(s):
    g=[s.mat(c,rough=.75) for c in('#8fcf5a','#6fb848','#a8dc78')];o=[s.sph((0,0,.3),.27,g[2],n=18)]
    for i in range(9):a=i*.7;q=s.sph((.24*math.cos(a),.24*math.sin(a),.24+.03*(i%3)),.22,g[i%2],(1,1,.5),12);q.rotation_euler=(-math.sin(a)*.9,math.cos(a)*.9,0);o.append(q)
    e=spoj(s,o);schovaj(e);return e
def mrkva(s):e=spoj(s,[s.cyl((0,0,0),.03,.62,s.mat('#ff8426',rough=.5),0,(math.pi,0,0),16,.12)]+[s.sph((.05*math.cos(a),.05*math.sin(a),.42),.05,s.mat('#4fae3f',rough=.8),(1,1,2.6),8) for a in(0,1.6,3.1,4.7)]);schovaj(e);return e
def paradajka(s):e=spoj(s,[s.sph((0,0,0),.19,s.mat('#e02a22',rough=.25,coat=.8),(1,1,.86),18),s.cyl((0,0,.17),.02,.07,s.mat('#3f8a2f'),n=6)]+[s.sph((.06*math.cos(a),.06*math.sin(a),.155),.05,s.mat('#3f8a2f',rough=.8),(1.4,.5,.2),8) for a in(0,2.1,4.2)]);schovaj(e);return e
def tekvica(s):e=spoj(s,[s.sph((.2*math.cos(i*.785),.2*math.sin(i*.785),.3),.26,s.mat('#ff9a2a' if i%2 else '#f08418',rough=.5,coat=.3),(.8,.8,1.1),14) for i in range(8)]+[s.cyl((0,0,.62),.05,.2,s.mat('#5f7a3a',rough=.9),n=8)]);schovaj(e);return e
def debna(s,x,y,z,a=1.5,b=.9,h=.5,rz=0):
    d=s.mat('#b98a52',rough=.8);o=[s.box((0,q*b/2,.1+j*.2),(a,.05,.15),d,.01) for q in(-1,1) for j in range(int(h/.2))]+[s.box((q*a/2,0,.1+j*.2),(.05,b,.15),d,.01) for q in(-1,1) for j in range(int(h/.2))]+[s.box((0,0,.03),(a,b,.05),d)];e=spoj(s,o);e.location=(x,y,z);e.rotation_euler=(0,0,rz);return e
if W=='zele1': # trh so zeleninou pri poli
    s=S('mesto',**PN);f=scena(s,'#5a4a2c',6,1150);K,M_,P_,T_=kapusta(s),mrkva(s),paradajka(s),tekvica(s)
    for i,x in enumerate(np.arange(-4.9,5,.7)):
        s.box((x,3.2,.05),(.44,5.2,.18),s.mat('#6b4a2e',rough=.97),.06);[s.copy(K if i%2 else rnd.choice(rastlina(s,'#5fae48',.4,6)) if 0 else K,(x,y,.1),(0,0,rnd.uniform(0,6)),(rnd.uniform(.85,1.05)*(1 if i%2 else .72),)*3) for y in np.arange(.9,5.9,.62)]
    for x,rz,g,k in((-3.1,.12,'k',1),(-1.05,0,'m',1),(1.05,0,'p',1),(3.1,-.12,'t',1)):
        s.cyl((x,-1.3,.2),.0001,.01,s.mat('#000000'),n=3);debna(s,x,-1.3,.35,1.75,1.2,.6,rz);debna(s,x,-1.25,.0,1.6,1.0,.4,rz)
        if g=='k':[s.copy(K,(x+a,-1.3+b,.72+c),(0,0,a*9),(1.05,)*3) for a,b,c in((-.48,-.2,0),(.05,-.25,.02),(.52,-.18,0),(-.25,.25,.05),(.3,.25,.05),(0,0,.33))]
        if g=='m':[s.copy(M_,(x-.72+i*.145,-1.3+rnd.uniform(-.25,.25),.98+.12*(i%3)),(-1.2+rnd.uniform(-.15,.15),rnd.uniform(-.2,.2),rnd.uniform(-.25,.25)),(1.35,)*3) for i in range(11)]
        if g=='p':[s.copy(P_,(x+rnd.uniform(-.62,.62),-1.3+rnd.uniform(-.4,.4),.86+rnd.uniform(0,.28)),(rnd.uniform(-.4,.4),0,0),(1.05,)*3) for _ in range(34)]
        if g=='t':[s.copy(T_,(x+a,-1.3+b,.72),(0,0,a),(k_,)*3) for a,b,k_ in((-.42,-.1,1.05),(.42,-.15,.95),(0,.3,.9))]
    osoba(s,(-2.1,-.1,0),'#1f7ae0',1.6,0,False);osoba(s,(2.1,-.1,0),'#e0457b',1.6,0,False);s.point((0,-3.6,2.8),55,(1,.9,.7),.4);okolo(s,f,7);fin(s,'zele1',((0,-15.0,7.2),(0,.1,1.3),48))
if W=='zele2': # štyri obce, výška stĺpca debien podľa hektárov
    s=st6();K=kapusta(s);d=debna(s,0,0,0,1.02,.66,.2);o=[d]
    for a,b,c in((-.3,-.14,'#e02a22'),(0,-.16,'#ff9a2a'),(.3,-.14,'#8fcf5a'),(-.16,.12,'#8fcf5a'),(.16,.12,'#e02a22')):o.append(s.sph((a,b,.17),.15,s.mat(c,rough=.5),n=14))
    k=spoj(s,o);schovaj(k);stlpce(s,(366.3,257.7,251.4,231.6),k,.2,19,X=2.1);[osoba(s,(x,-1.7,0),C6[i],1.1,math.pi+rnd.uniform(-.4,.4),False) for i,x in enumerate((-4.2,-1.05,1.05,4.2))];fin(s,'zele2',STL)
def tulipan(s,c):e=spoj(s,[s.cyl((0,0,.3),.02,.6,s.mat('#3f9a42',rough=.8),n=8),s.sph((.08,0,.25),.1,s.mat('#4fae4a',rough=.8),(.5,.3,2.0),8),s.sph((-.08,.02,.22),.09,s.mat('#4fae4a',rough=.8),(.5,.3,1.9),8)]+[s.sph((.05*math.cos(a),.05*math.sin(a),.7),.085,s.mat(c,rough=.45,e=.12),(1,1,1.55),10) for a in(0,2.1,4.2)]);schovaj(e);return e
def starostka(s,p,c,v=1.2,ot=0,vl='#5b3423'):
    """Starostka: dlhé vlasy, sukňa, zlatá reťaz"""
    primator(s,p,c,v,ot);x,y,z=p;h=s.mat(vl,rough=.75);s.sph((x,y+.05*v,z+.8*v),.14*v,h,(1.05,.95,1.05),18);s.sph((x,y+.085*v,z+.64*v),.125*v,h,(1.1,.6,1.5),14);s.cyl((x,y,z+.24*v),.2*v,.3*v,s.mat(c,rough=.6),.02,n=22,r2=.14*v)
if W=='zen1': # starostka s kyticou pred úradom, okolo tulipány
    s=S('mesto',**PN);f=scena(s);obec_urad(s,0,3.3,1.3);s.poly([(-2.0,-9),(2.0,-9),(1.6,2.3),(-1.6,2.3)],-.1,.04,s.mat('#6b7894',rough=.8));T=[tulipan(s,c) for c in('#ff5a8a','#ffcf3a','#ff8a3c','#c86aff','#ff3a5a')]
    for q in(-1,1):
        for i in range(90):x,y=q*rnd.uniform(1.95,4.9),rnd.uniform(-2.9,1.7);s.copy(T[int((abs(x)-1.9)*1.7)%5],(x,y,0),(0,0,rnd.uniform(0,6)),(rnd.uniform(.9,1.25),)*3)
    starostka(s,(0,-.5,.04),'#c8102e',2.55);[s.copy(T[i%5],(.42+.07*math.cos(i*1.3),-.95+.05*math.sin(i*1.3),.72),(.35*math.sin(i*1.3),.35*math.cos(i*1.3),0),(1.05,)*3) for i in range(7)];starostka(s,(-1.2,.7,.04),'#2f6fd0',1.7,0,'#2a1a12');starostka(s,(1.25,.7,.04),'#2f8a5a',1.7,0,'#c98a3c');s.point((0,-3.2,2.9),60,(1,.88,.68),.4);okolo(s,f);fin(s,'zen1',((0,-15.2,6.0),(0,.1,1.7),48))
if W=='zen2':
    s=st6();C_=('#ff5a8a','#ffcf3a','#ff8a3c','#c86aff','#ff3a5a');R_=[]
    for c in C_[:1]:
        o=[s.cyl((0,0,0),.5,.03,s.mat('#3f9a42',rough=.8),n=30)]+[s.sph((.33*math.cos(a),.33*math.sin(a),.05),.15,s.mat(C_[i%5],rough=.45,e=.1),(1,1,.75),12) for i,a in enumerate(np.linspace(0,6.283,9,endpoint=False))]+[s.sph((0,0,.05),.2,s.mat('#ffe08a',rough=.5),(1,1,.7),12)];k=spoj(s,o)
    schovaj(k);stlpce(s,(36.8,27.4,21.3,19.6,10.2),k,.17,22);[starostka(s,(x,-1.5,0),c,1.15) for x,c in((-4.0,'#c8102e'),(-.8,'#2f6fd0'),(.8,'#8b5cf6'),(4.0,'#2f8a5a'))];fin(s,'zen2',STL)
if W=='deti1': # materská škola: deti na dvore a prázdne hojdačky
    s=S('mesto',**PN);f=scena(s,'#3f8a4a',6.2,1100);s.box((0,4.0,1.0),(7.2,1.6,2.0),s.mat('#ffd98a',rough=.75),.02);strecha(s,0,4.0,1.98,7.6,2.0,1.1,s.mat('#c0432f',rough=.6),.08);stit(s,0,4.0,2.0,7.2,1.6,1.0,s.mat('#ffd98a',rough=.75));w=s.mat('#ffcf7a',e=2.4)
    for i,x in enumerate((-2.9,-1.9,1.9,2.9)):s.box((x,3.17,1.15),(.7,.05,.8),s.mat('#ffffff',rough=.6));s.box((x,3.15,1.15),(.6,.05,.7),w)
    s.box((0,3.16,.75),(.9,.06,1.5),s.mat('#2f8ac0',rough=.5));[s.sph((x,3.12,1.95),.13,s.mat(C6[i%6],rough=.5,e=.2),n=12) for i,x in enumerate(np.linspace(-3.4,3.4,16))]
    e=_n3.smyk(s,1.9);e.location=(3.3,.9,0);e.rotation_euler=(0,0,-.25);h,P=_n3.hojd(s,'#8b5cf6');h.location=(-3.1,1.0,0);h.scale=(.95,)*3;osoba(s,(-3.1+P[0][0]*.95,1.0+P[0][1]*.95,P[0][2]*.95),'#1f7ae0',.85,0,False)
    s.cyl((.1,-.6,.08),1.5,.16,s.mat('#e0457b',rough=.5),.03,n=48);s.cyl((.1,-.6,.1),1.36,.16,s.mat('#ffd98a',rough=.95),n=48);[s.cyl((.1+a,-.6+b,.3),.2,.28,s.mat('#f0bf6a',rough=.95),n=18,r2=.12) for a,b in((-.5,.3),(.45,.2))]
    for i,(x,y,v) in enumerate(((-.5,-.9,.85),(.2,-1.1,.8),(.8,-.7,.9),(-2.2,-1.5,1.0),(-1.7,-1.8,.9),(2.3,-1.4,1.0),(2.9,-1.9,.85),(-3.3,-1.0,.9),(1.9,.6,.95),(3.35,-1.1,.8))):osoba(s,(x,y,.17 if abs(x-.1)<1 else .0),C6[i%6],v,rnd.uniform(-.5,.5),False)
    for i,(x,y,z) in enumerate(((-2.2,-1.5,2.1),(2.3,-1.4,2.2))):s.sph((x+.14,y,z),.3,s.mat(C6[i*3],rough=.15,coat=1,e=.15),(1,1,1.2),22);s.line([(x+.14,y,z-.35),(x+.12,y,z-1.2)],.012,s.mat('#eef4fb'))
    s.point((0,-3.4,2.7),50,(1,.9,.7),.4);okolo(s,f,6.4,5.4);fin(s,'deti1',((0,-15.2,6.6),(0,.2,1.5),48))
if W=='deti2': # 1 postavička = 10 000 detí: 30 a 25
    s=st6();n=[0,0]
    for g,(y,m,c) in enumerate(((1.9,30,'#ffd23e'),(-1.15,25,'#7dffb4'))):
        s.box((0,y,.1),(8.9,2.45,.2),s.mat('#14304a',rough=.4,coat=.4),.06);s.line([(-4.45,y-1.225,.2),(4.45,y-1.225,.2),(4.45,y+1.225,.2),(-4.45,y+1.225,.2)],.025,s.mat(c,e=2),True)
        for i in range(30):
            x,y_=-4.0+(i%10)*.89,y+.72-(i//10)*.72
            if i<m:osoba(s,(x,y_,.2),C6[(i*5+g)%6],1.02 if g==0 else .8,rnd.uniform(-.25,.25),False);n[g]+=1
            else:s.tor((x,y_,.22),.2,.02,s.mat('#8fa9c9',e=1.0))
    assert n==[30,25],n;s.an('a',(-4.3,3.3,.5));s.an('b',(-4.3,.25,.2));fin(s,'deti2',((0,-11.6,12.6),(0,.35,.5),47))
def prasiatko(s):
    m=s.mat('#ff9eb8',rough=.25,coat=.9);t=s.mat('#e07a98',rough=.4);c=s.mat('#1b2030',rough=.2,coat=1);o=[s.sph((0,0,1.15),1.0,m,(1.35,1,.95),48),s.sph((-1.15,0,1.3),.58,m,n=32),s.cyl((-1.72,0,1.22),.27,.26,t,.06,(0,math.pi/2,0),32)]+[s.sph((-1.87,q*.1,1.24),.055,c,(.5,1,1),12) for q in(-1,1)]+[s.sph((-1.5,q*.3,1.52),.07,c,n=14) for q in(-1,1)]+[s.cyl((a,q*.5,.28),.2,.56,m,.05,n=20) for a in(-.7,.7) for q in(-1,1)]+[s.box((.1,0,2.1),(.75,.14,.05),c,.02)]
    for q in(-1,1):e=s.cyl((-1.05,q*.38,1.9),.24,.42,m,0,(q*-.35,-.2,0),20,.03);o.append(e)
    o.append(_mesh(s.line([(1.3+.08*i,.12*math.sin(i*1.5),1.4+.12*math.cos(i*1.5)+.03*i) for i in range(8)],.045,m,False,'NURBS')));e=spoj(s,o);schovaj(e);return e
if W=='plus1': # obrovské prasiatko na podstavci pred dedinou
    s=S('mesto',**PN);f=scena(s);D=domy(s);obec_urad(s,0,4.6,.95);[s.copy(D[i%4],(x,y,0),(0,0,-x*.06),(1.4,)*3) for i,(x,y) in enumerate(((-3.8,3.6),(3.8,3.6),(-4.6,1.0),(4.6,1.0)))];[s.point((x,y-1.2,.8),14,RT,.15) for x,y in((-3.8,3.6),(3.8,3.6),(-4.5,1.0),(4.5,1.0))]
    s.cyl((0,-.4,.15),2.5,.3,s.mat('#14233f',rough=.35,coat=.5),.04,n=96);s.tor((0,-.4,.3),2.44,.035,s.mat('#7dffb4',e=2.2));p=prasiatko(s);s.copy(p,(.15,-.4,.3),(0,0,.5),(1.3,)*3);mi=zlata(s,.42);schovaj(mi);s.copy(mi,(.28,-.35,3.55),(math.pi/2,0,.5),(1.35,)*3)
    for x,y,n in((-2.9,-1.9,6),(-3.6,-1.4,9),(2.9,-1.9,7),(3.6,-1.3,4)):[s.copy(mi,(x+rnd.uniform(-.04,.04),y+rnd.uniform(-.04,.04),.06+j*.1)) for j in range(n)]
    [osoba(s,(x,y,0),c,1.2,o,False) for x,y,c,o in((-2.2,-2.3,'#1f7ae0',2.7),(2.1,-2.4,'#ffb52e',3.5))];s.point((-1,-3.8,3.0),60,(1,.9,.72),.4);okolo(s,f);fin(s,'plus1',((0,-15.6,6.4),(0,.2,1.6),48))
if W=='plus2':
    s=st6();g=s.mat('#1fa86a',rough=.35,coat=.5);w=s.mat('#ffffff',e=.5);k=spoj(s,[s.box((0,0,0),(.86,.62,.36),g,.05),s.box((0,-.318,0),(.22,.02,.06),w),s.box((0,-.318,0),(.06,.02,.22),w)]);schovaj(k);stlpce(s,(51.8,57.9,68.8,76.1,64.9),k,.38,10);[osoba(s,(x,-1.5,0),C6[i],1.05,math.pi+rnd.uniform(-.4,.4),False) for i,x in enumerate((-4.0,-.8,.8,4.0))];fin(s,'plus2',STL)
if W=='vid1': # vľavo dedina, vpravo mesto
    s=S('mesto',**PN);f=scena(s);D=domy(s);B=budovy(s,(1.6,2.4,1.2,2.0,2.9));T=listnac(s);k=kostol(s,False);k.location=(-2.6,3.5,0);k.scale=(1.25,)*3;s.point((-2.6,1.9,1.4),18,RT,.2)
    for i,(x,y,r) in enumerate(((-4.3,1.6,.3),(-2.3,1.2,.1),(-4.4,-.6,.3),(-2.2,-.9,.15))):s.copy(D[i%4],(x,y,0),(0,0,r),(1.3,)*3);s.point((x*.96,y-1.2,.7),13,RT,.12)
    for i,(x,y) in enumerate(((1.6,3.6),(2.6,3.9),(3.6,3.5),(4.6,3.8),(1.9,1.9),(3.1,2.1),(4.3,1.8),(2.3,.2),(3.6,.3),(4.8,.1))):s.copy(B[(i*3+1)%5],(x,y,0),None,(1.55 if y>1 else 1.3,)*3)
    s.poly([(1.0,-3.2),(5.6,-3.2),(5.6,5),(1.0,5)],-.1,.02,s.mat('#56627a',rough=.8));[s.point((x,y-.9,1.3),16,RT,.2) for x,y in((2.2,1.9),(4.1,1.9),(3.0,.1))];o=ovca(s);[s.copy(o,(x,y,0),(0,0,r),(1.25,)*3) for x,y,r in((-3.4,-2.1,.3),(-4.3,-2.3,2.9),(-1.4,.3,.5))]
    s.poly([(-.55,-9),(.55,-9),(.45,6),(-.45,6)],-.1,.035,s.mat('#3a4254',rough=.9));[s.box((0,y,.045),(.06,.5,.012),s.mat('#eef4fb')) for y in np.arange(-6,6,1)];[s.copy(T[i%4],(x,y,0),None,(1.5,)*3) for i,(x,y) in enumerate(((-.95,2.6),(-1.0,-1.9),(-3.3,-.2)))];lampy(s,((.85,2.2,.02),(.85,-.8,.02)),1.2)
    for i,(x,y) in enumerate(((1.5,-1.6),(2.1,-1.9),(2.8,-1.5),(3.5,-1.9),(4.2,-1.6),(-2.5,-2.0),(-1.5,-1.3))):osoba(s,(x,y,.02),C6[i%6],1.15,rnd.uniform(-.5,.5),False)
    s.point((0,-3.6,2.8),40,(1,.9,.7),.4);okolo(s,f,6.4,5.6);fin(s,'vid1')
if W=='vid2': # sto postáv: 42 vidiek, 37 mestečká, 21 veľké mestá
    s=st6();D=domy(s);B=budovy(s,(1.2,1.7,.9,1.4,2.1));L=((-3.05,42,'#7dffb4'),(0,37,'#ffd23e'),(3.05,21,'#8fd0ff'));tot=0
    for x,m,c in L:
        s.cyl((x,-.1,.1),1.48,.2,s.mat('#14304a',rough=.4,coat=.4),.03,n=80);s.tor((x,-.1,.2),1.44,.03,s.mat(c,e=2.2));ga=2.39996
        for i in range(m):r=1.27*math.sqrt((i+.5)/42);a=i*ga;osoba(s,(x+r*math.cos(a),-.1+r*math.sin(a),.2),C6[(i*5)%6],.78,rnd.uniform(-.4,.4),False);tot+=1
        s.an(f'd{int(x)}',(x,-1.7,0));s.an(f'h{int(x)}',(x,2.2,3.4))
    assert tot==100
    s.copy(D[0],(-3.5,2.3,0),(0,0,.1),(1.3,)*3);s.copy(D[1],(-2.1,2.6,0),(0,0,0),(1.05,)*3);s.copy(D[2],(-.6,2.3,0),(0,0,0),(1.1,)*3);s.copy(B[0],(.35,2.5,0),None,(1.35,)*3);s.copy(D[3],(1.1,2.6,0),None,(.9,)*3);[s.copy(B[i],(2.1+i*.5,2.4+.2*(i%2),0),None,(1.45,)*3) for i in range(5)];[s.point((x,1.4,.9),14,RT,.15) for x in(-3.0,0,3.0)];fin(s,'vid2',((0,-14.6,7.0),(0,.2,1.15),46))
if W=='pi1': # 314 postáv tvorí znak pí
    s=st6();P=[];
    def v(x,y):
        t=(x+3.6)/7.2;hor=-3.6<x<3.6 and 1.75<y-.25*math.sin(t*6.283)<2.75;la=-1.95-.18*max(0,1-(y+2.4)/2)**2<x<-1.0+.0*y and -2.6<y<2.2;ra=1.0<x<1.95 and -2.6<y<2.2 or 1.3<x<2.75 and -2.6<y<-1.75;return hor or la or ra
    k=0
    while len(P)<314 and k<400000:
        k+=1;x,y=rnd.uniform(-3.7,3.7),rnd.uniform(-2.7,3.1)
        if v(x,y) and all((x-a)**2+(y-b)**2>.19**2 for a,b in P):P.append((x,y))
    print(len(P),k);assert len(P)==314
    for i,(x,y) in enumerate(P):osoba(s,(x,y,.02),C6[i%6],.72,rnd.uniform(-.5,.5),False)
    s.cyl((0,.1,-.03),4.9,.06,s.mat('#14304a',rough=.35,coat=.5),n=120);s.tor((0,.1,.02),4.7,.03,s.mat('#ffd23e',e=2));s.point((0,-3,4),50,(1,.9,.7),.5);fin(s,'pi1',((0,-9.8,14.0),(0,.1,.1),49))
if W=='pi2': # dve obce so značkami
    s=S('mesto',**PN);f=scena(s,'#3a7c48');D=domy(s);k=kostol(s,False);schovaj(k);dk=drevkost(s)
    for q,t,sz in((-1,'Nižné Ladičkovce',.4),(1,'Šandal',.5)):
        for i,(x,y) in enumerate(((1.5,1.7),(3.9,1.6),(4.2,3.6),(1.3,3.7))):s.copy(D[(i+(q>0))%4],(q*x,y,0),(0,0,-q*.12),(1.15,)*3);s.point((q*x,y-1.1,.7),12,RT,.12)
        s.copy(k if q<0 else dk,(q*2.75,3.1,0),(0,0,-q*.05),((1.15 if q<0 else 1.25),)*3);s.point((q*2.7,1.6,1.3),18,RT,.2);tabulka(s,t,q*2.5,-.5,1.35,sz)
        for i,(x,y) in enumerate(((1.0,-1.6),(1.7,-2.0),(2.5,-1.7),(3.3,-2.0),(4.1,-1.6))):osoba(s,(q*x,y,0),C6[(i+(q>0)*2)%6],1.1,rnd.uniform(-.4,.4),False)
    s.poly([(-.4,-9),(.4,-9),(.3,6),(-.3,6)],-.1,.03,s.mat('#3a4254',rough=.9));[s.box((0,y,.04),(.05,.45,.012),s.mat('#eef4fb')) for y in np.arange(-6,6,.9)];s.point((0,-3.4,2.8),45,(1,.9,.7),.4);okolo(s,f,6,5.5);fin(s,'pi2')
