"""Faktická poznámka, 15. až 28. februára 2027: python3 f4.py f4-<názov> (náhľad PCT=35).
Predpona f4- v príkaze je povinná, holé názvy by spustili aj scény zo starších súborov.
Videá 1080 × 1920: pec hok dva pre vyb vaz gre zbi nrv mst prm kos prd uzn eur uca bod osp rov vol rkt kan.
Príspevky 1080 × 1350 (dvojice s 1 a 2): obv nov rus zml okr zen jaz hla uct knz bil ple poz zoz."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('f3')).items() if not k.startswith('__')})
W=W.removeprefix('f4-');hrad6,lampa6=_6.hrad6,_6.lampa6;auto=import_module('januar-4-doplatky').auto;_3p=import_module('januar-3-doplatky');barle,okuliare,vozik=_3p.barle,_3p.okuliare,_3p.vozik;rnd.seed(83)
def kon(s,n,g=.45):bez_odleskov();s.render('f4-'+n,g)
def rad(s,y,n=8,v=1.6,z=0,dx=1.0):P_(s,[((i-(n-1)/2)*dx,y-.25*(i%2),(LUD+OBL)[(i*3+int(abs(y)*7))%13],v*(.72 if i%5==3 else 1)) for i in range(n)],v,z)
def skup(s,o,p,r=(0,0,0),k=1):
    g=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(g);g.location=p;g.rotation_euler=r;g.scale=(k,)*3
    for q in o:q.parent=g
    return g
def dosk(s,x,y,z,w,h,c='#fbfaf2',e=.05,b=.05):return s.box((x,y,z),(w,.16,h),s.mat(c,rough=.65,e=e),b)
def riad(s,x,y,z,w,n,d=.24,c='#9aabcc',h=.08):
    m=s.mat(c,rough=.8);[s.box((x-.12*w*(i%3==2),y,z-i*d),(w*(1-.24*(i%3==2)),.03,h),m) for i in range(n)]
def sipk(s,P,c='#2dffa6',r=.06,e=1.8,typ='NURBS'):
    m=s.mat(c,e=e);s.line(P,r,m,typ=typ);q=s.cyl(P[-1],r*3.2,r*7.5,m,n=20,r2=.005);q.rotation_euler=(Vector(P[-1])-Vector(P[-2])).to_track_quat('Z','Y').to_euler()
def krizik(s,x,y,z,k,c='#ff4d5e',e=1.4):m=s.mat(c,e=e);[s.line([(x-q*.28*k,y,z-.28*k),(x+q*.28*k,y,z+.28*k)],.055*k,m) for q in(-1,1)]
def pero(s,p,r,k=1,c='#1f4fc0'):
    q=spoj(s,[s.cyl((0,0,1.7),.2,2.7,s.mat(c,rough=.25,coat=1),.04,n=30),s.cyl((0,0,.28),.07,.36,s.mat('#d5dbe3',metal=.9,rough=.15),0,n=24,r2=.2),s.cyl((0,0,.42),.21,.12,zl_(s),.02,n=30),s.cyl((0,0,3.15),.21,.22,zl_(s),.04,n=30)]);q.location=p;q.rotation_euler=r;q.scale=(k,)*3;return q
def paluby(s,x,y,z,n,w=1.1,d=1.35,h=.088,c='#fbfcff',c2='#5f8dff'):
    [s.box((x+rnd.uniform(-.03,.03),y+rnd.uniform(-.03,.03),z+h/2+j*h),(w,d,h*.8),s.mat(c,rough=.7,e=.05) if j%5!=4 else s.mat(c2,rough=.5,e=.25),0,rot=(0,0,rnd.uniform(-.06,.06))) for j in range(n)];return z+n*h
def obrazovka(s,x,y,z,w,h):
    kv=s.mat('#aeb9cc',metal=.8,rough=.25);s.box((x,y,z),(w+.35,.2,h+.35),kv,.08);s.box((x,y-.12,z),(w,.04,h),s.mat('#0e1c3e',e=.8,rough=.3))
def plenta(s,x,y,k=1,c='#1f4fc0'):
    zas=s.mat('#e8edf6',rough=.7);mod=s.mat(c,rough=.6);s.box((x,y,1.35*k),(1.9*k,.07,2.2*k),zas,.02);s.box((x,y-.04,2.38*k),(1.9*k,.06,.2*k),mod,.01);[s.box((x+j*.95*k,y-.45*k,1.35*k),(.07,.95*k,2.2*k),zas,.02) for j in(-1,1)]
def urna(s,x,y,z,k=1,n=10):
    schranka(s,x,y,z,1.5*k,1.15*k,1.6*k,'#e9f2ff',.05,.08);[obalka(s,(x+rnd.uniform(-.35,.35)*k,y+rnd.uniform(-.25,.25)*k,z+.14+i*.07*k),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.0*k,e=.1) for i in range(n)];znak(s,x,y-.6*k,z+.8*k,.26*k)
def stol(s,x,y,w,d=1.1,z=.95):s.box((x,y,z),(w,d,.12),s.mat('#c08a4f',rough=.5,coat=.3),.03);s.box((x,y-d/2+.05,z/2),(w-.2,.08,z-.08),s.mat('#1f4fc0',rough=.6),.02);znak(s,x,y-d/2-.04,z*.52,.3)
def euro(s,x,y,z,k,rz=0):s.cyl((x,y,z),k,.16*k,zl_(s),.03,RX,60);s.tor((x,y-.09*k,z),.86*k,.04*k,s.mat('#fff0b8',metal=.7,rough=.3),RX);return napis(s,'€',(x,y-.11*k,z),1.25*k,s.mat('#7a4a08',rough=.4),h=.03)
def hviezd(s,x,y,z,R_,n=12,r=.09,c='#ffd23e'):m=s.mat(c,e=1.6);[s.sph((x+R_*math.sin(a),y,z+R_*math.cos(a)),r,m,n=10) for a in np.linspace(0,2*math.pi,n+1)[:n]]
def stopky(s,x,y,z,k,t='?'):
    s.cyl((x,y,z),k,.24*k,s.mat('#d5dbe3',metal=.85,rough=.2),.04,RX,80);s.cyl((x,y-.1*k,z),.88*k,.1*k,s.mat('#fffaf0',rough=.5,e=.3),0,RX,80);s.tor((x,y-.13*k,z),.92*k,.05*k,zl_(s),RX);s.cyl((x,y,z+1.17*k),.13*k,.3*k,zl_(s),.03,n=24)
    for i in range(60):a=i*math.pi/30;q=s.box((x+math.sin(a)*.78*k,y-.17*k,z+math.cos(a)*.78*k),((.05 if i%5==0 else .022)*k,.02,(.13 if i%5==0 else .07)*k),s.mat('#1b2744'));q.rotation_euler=(0,a,0)
    napis(s,t,(x,y-.19*k,z),1.0*k,s.mat('#d0202e',e=.4),h=.04)
def hlava(s,x,y,z,k):napis(s,'§',(x,y,z),k,s.mat('#ffd76a',e=1.0),h=.09)
# ---------- videá
if W=='pec': # pečať so znakom a pečatidlo
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.9,.5,'#ffc04d',2.6);X,Y,Z=0,1.6,z+2.75;r=2.25;s.cyl((X,Y,Z),r*1.05,.3,s.mat('#a3182a',rough=.3,coat=1),.08,RX,96);s.tor((X,Y-.16,Z),r*.98,.09,zl_(s),RX);s.tor((X,Y-.16,Z),r*.66,.04,zl_(s),RX);znak(s,X,Y-.17,Z+.05,.95)
    T='SLOVENSKÁ REPUBLIKA';n=len(T);m=s.mat('#ffe1a0',e=.7,metal=.3)
    for i,c in enumerate(T):
        a=(i-(n-1)/2)*.265
        if c!=' ':q=napis(s,c,(X+r*.81*math.sin(a),Y-.18,Z+r*.81*math.cos(a)),.42,m,h=.03);q.rotation_euler=(M2,a,0)
    L=[(0,.3),(.2,.2),(.27,.02),(.18,-.14),(.03,-.2),(0,-.3),(-.03,-.2),(-.18,-.14),(-.27,.02),(-.2,.2)];o=s.poly(L,-.03,.03,s.mat('#ffd76a',metal=.7,rough=.3,e=.3),.01);o.rotation_euler=RX;o.location=(X,Y-.2,Z-r*.81)
    q=spoj(s,[s.cyl((0,0,.12),.5,.24,zl_(s),.03,n=48),s.cyl((0,0,.4),.2,.4,zl_(s),0,n=30,r2=.12),s.sph((0,0,.95),.34,s.mat('#5a2f1a',rough=.3,coat=1),(1,1,1.25),30)]);q.location=(2.6,-.5,.05);q.scale=(1.5,)*3;s.cyl((2.6,-.5,.03),1.0,.08,s.mat('#14233f',rough=.4),.02,n=50)
    P_(s,[(-3.6,-1.0,'#1f7ae0'),(-2.7,-1.6,'#ffb52e',1.2),(-1.8,-1.3,'#23b39a'),(-.6,-1.8,'#c8102e'),(.6,-1.7,'#8b5cf6')],1.75);s.point((0,-2.0,5),46,(1,.88,.68),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'pec')
if W=='hok': # puk a lopta na stĺpoch podľa počtu slov
    s=S('fakticka',**RS);studio(s,.9,1050);N=(89,240)
    for i,(n,x,c) in enumerate(((89,-1.95,'#5f8dff'),(240,1.95,'#49d9b4'))):
        h=n/240*3.5;s.box((x,1.0,h/2),(2.5,2.3,h),s.mat(c,rough=.35,coat=.6,e=.12),.08);s.box((x,-.17,.06),(2.6,.05,.1),s.mat(c,e=1.8));s.an('t%d'%i,(x,-.17,h*.5));s.an('d%d'%i,(x,-1,0))
        if i==0:
            s.cyl((x,1.0,h+.32),.85,.6,s.mat('#0c0f16',rough=.4,coat=.6),.08,n=70);s.tor((x,1.0,h+.32),.855,.02,s.mat('#5f8dff',e=1.2));dr=s.mat('#d9a05a',rough=.4,coat=.5)
            for q in(-1,1):o=spoj(s,[s.box((0,0,1.6),(.13,.1,3.2),dr,.03),s.box((.45,0,.05),(1.0,.1,.28),s.mat('#1b2744',rough=.6),.05)]);o.location=(x-q*.95,1.6+.12*q,h+.2);o.rotation_euler=(0,q*.5,0);o.scale=(q,1,1)
        else:
            Z=h+1.18;R_=1.18;s.sph((x,1.0,Z),R_,s.mat('#f6f8fc',rough=.35,coat=.8),n=64);f=(1+5**.5)/2;V=[Vector(v).normalized() for a in(-1,1) for b in(-f,f) for v in((0,a,b),(a,b,0),(b,0,a))];cc=s.mat('#141a28',rough=.4,coat=.6);E_=Vector((.2,.35,.1))
            import mathutils;M_=mathutils.Euler((.3,.25,.2)).to_matrix()
            for v in V:v=M_@v;o=s.cyl(Vector((x,1.0,Z))+v*R_*.955,.40,.12,cc,0,n=5);o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
            for a_ in range(12):
                for b_ in range(a_):
                    v,w=M_@V[a_],M_@V[b_]
                    if .5>1-v.dot(w)>.3 or 1.0>(v-w).length>.9 or 1.06>(v-w).length>1.0:s.line([Vector((x,1.0,Z))+(v*(1-t)+w*t).normalized()*R_*1.002 for t in np.linspace(.3,.7,6)],.014,cc)
    P_(s,[(-3.7,-1.6,'#1f7ae0'),(-2.7,-2.0,'#ffb52e',1.2),(-.2,-2.0,'#3b4a6b'),(.7,-1.8,'#c8102e'),(3.6,-1.7,'#23b39a')],1.7);s.point((0,-2.6,6),46,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=32);kon(s,'hok')
if W=='dva': # stopky nad hlasovacími zariadeniami
    s=S('fakticka',**RS);stena(s);stopky(s,0,2.2,4.75,1.95);s.point((0,-.4,5),44,(1,.92,.8),.5);la=s.mat('#7a5230',rough=.4,coat=.5)
    for r in range(2):
        y=.7-r*1.75;h=1.25-r*.35;s.box((0,y-.1,h/2),(8.6,.12,h),la,.03);s.box((0,y-.3,h),(8.7,.8,.1),s.mat('#8d6238',rough=.4,coat=.5),.03)
        for i in range(6):
            x=(i-2.5)*1.45+.2*r;osoba(s,(x,y+.35,h-1.05),(OBL+LUD)[(i*2+r)%13],2.0,0,False);s.box((x,y-.42,h+.13),(.62,.34,.16),s.mat('#1b2744',rough=.35,coat=.6),.04,rot=(.35,0,0));[s.sph((x+q*.18,y-.52,h+.2),.065,s.mat(c,e=1.6),n=14) for q,c in((-1,'#2dffa6'),(0,'#ff5a5a'),(1,'#ffc04d'))]
    s.point((0,-3.6,4.0),34,(1,.88,.68),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'dva')
if W=='pre': # plán zákona na veľkej tabuli, žeriav skladá odseky
    s=S('fakticka',**RS);stena(s);dr=s.mat('#8d6238',rough=.4,coat=.4);[s.cyl((q*2.0,2.6,2.6),.09,5.4,dr,n=14,rot=(0,-q*.06,0)) for q in(-1,1)];s.box((-.3,2.3,4.1),(5.6,.16,4.2),s.mat('#123a8c',rough=.6,e=.25),.05);bi=s.mat('#cfe2ff',e=1.0)
    [s.line([(-3.0+i*.6,2.2,2.1),(-3.0+i*.6,2.2,6.1)],.006,s.mat('#5f8dff',e=.5)) for i in range(10)];[s.line([(-3.0,2.2,2.2+i*.55),(2.4,2.2,2.2+i*.55)],.006,s.mat('#5f8dff',e=.5)) for i in range(8)]
    s.line([(-2.3,2.17,2.45),(.5,2.17,2.45),(.5,2.17,5.75),(-2.3,2.17,5.75)],.035,bi,True);s.line([(-2.0,2.17,5.2),(.2,2.17,5.2)],.05,bi);hlava(s,-.9,2.12,5.52,.42)
    for i in range(6):[s.line([(-2.0+j*.32,2.17,4.8-i*.38),(-1.82+j*.32,2.17,4.8-i*.38)],.03,bi) for j in range(7-(i%3==2)*2)]
    for i,c in enumerate(('#ffc04d','#49d9b4','#ff8a6a')):s.box((1.5,2.15,5.2-i*1.05),(1.35,.06,.72),s.mat(c,rough=.5,e=.45),.06);riad(s,1.5,2.09,5.33-i*1.05,1.0,2,.24,'#14233f')
    zl=s.mat('#ffc04d',rough=.4,coat=.5,e=.15);[s.line([(3.35+q*.16,1.4,0),(3.35+q*.16,1.4,6.0)],.045,zl) for q in(-1,1)];[s.line([(3.19,1.4,.2+i*.48),(3.51,1.4,.68+i*.48)],.025,zl) for i in range(12)];s.line([(4.1,1.4,6.0),(-.2,1.4,6.0)],.06,zl);s.box((3.35,1.4,.12),(1.1,.9,.24),s.mat('#24365c',rough=.5),.04);s.line([(.6,1.4,6.0),(.6,1.4,3.65)],.018,s.mat('#d5dbe3'));zakon3(s,(.6,1.25,2.75),.52,'#c8102e','§',.42)
    P_(s,[(-3.5,-.6,'#ffb52e',2.1,-.3),(-2.5,-1.2,'#1f7ae0',2.0,-.2+math.pi),(-1.4,-1.5,'#23b39a',1.8),(-.3,-1.8,'#c8102e',1.3),(.7,-1.5,'#8b5cf6',1.8),(1.8,-1.3,'#3b4a6b',1.9),(2.9,-.9,'#ff6a3c',2.0,math.pi+.4)]);s.point((0,-2.2,5),44,(1,.92,.8),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'pre')
VY=[159,136,127,80,72]
if W=='vyb': # kopy návrhov podľa výborov, jeden list = štyri návrhy
    s=S('fakticka',**RS);studio(s,.9,1050)
    for i,n in enumerate(VY):
        x=(i-2)*1.78;c=JAS[(1,5,0,3,2)[i]];z=stupen(s,x,1.0,.3,c,.84);h=paluby(s,x,1.0,z,round(n/4),1.05,1.25,.098,c2=c);s.an('t%d'%i,(x,.4,h+1.55));s.an('d%d'%i,(x,-.2,0))
        if i==0:[stlp(s,minca(s,R=.3),x+q*.2,.9+abs(q)*.1,h,3+q) for q in(-1,1)]
        if i==1:srdce3(s,(x,1.0,h+.5),.42)
        if i==2:v=vaha(s);v.location=(x,1.0,h);v.scale=(.72,)*3
        if i==3:t=s.mat('#8794a8',metal=.4,rough=.5);s.box((x,1.0,h+.25),(.9,.6,.5),t,.03);[s.cyl((x-.25+j*.3,1.0,h+.65),.08,.7,s.mat('#c8503a',rough=.6),n=14) for j in range(3)];[s.box((x-.27+j*.27,.68,h+.22),(.15,.03,.2),s.mat('#ffca70',e=2)) for j in range(3)]
        if i==4:u=urad(s,'#f6e6c8','#24365c',1.0);u.location=(x,1.0,h);u.scale=(.62,)*3
    P_(s,[(-3.7,-1.4,'#1f7ae0'),(-2.6,-1.8,'#ffb52e',1.2),(-1.2,-1.6,'#c8102e'),(.6,-1.7,'#3b4a6b'),(1.8,-1.5,'#23b39a'),(3.4,-1.6,'#8b5cf6')],1.7);s.point((-1,-2.4,6.4),46,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=32);kon(s,'vyb')
if W=='vaz': # mreže a prenosná schránka
    s=S('fakticka',**R,bg=(.006,.012,.03));izba(s,'#3a4a66','#56627a');kv=s.mat('#aeb9cc',metal=.85,rough=.25);tm=s.mat('#26324a',rough=.7);s.box((0,2.9,3.2),(6.6,.3,6.4),s.mat('#44536e',rough=.85),.02);s.box((0,2.7,2.55),(4.7,.2,4.7),s.mat('#ffdca6',e=.35),.02)
    osoba(s,(-.3,2.1,.05),'#e08a3c',3.2,.1,False);s.box((1.45,2.35,.75),(1.5,.6,.2),s.mat('#7a86a0',rough=.7),.03);[s.box((q*2.4,2.0,2.55),(.24,.3,4.9),tm,.03) for q in(-1,1)];[s.box((0,2.0,zz),(5.0,.3,.22),tm,.03) for zz in(.1,2.5,5.0)];[s.cyl((-2.1+i*.525,1.95,2.55),.065,4.9,kv,n=16) for i in range(9)];s.box((2.0,1.75,2.5),(.5,.2,.7),tm,.05);s.cyl((2.0,1.62,2.55),.1,.05,zl_(s),0,RX,20)
    s.point((0,1.2,4.6),50,(1,.88,.62),.5);z=stupen(s,0,-.3,.35,'#5f8dff',1.25);urna(s,0,-.3,z,.95,7);osoba(s,(-1.75,-.4,0),'#f3f6fa',2.3,-.35,False);osoba(s,(1.75,-.4,0),'#f3f6fa',2.3,.35,False);[s.box((q*1.72,-.98,1.18),(.5,.06,.65),s.mat('#fbfcff',rough=.6,e=.1),.02,rot=(-.3,0,0)) for q in(-1,1)];otaz(s,-3.3,1.4,5.0,1.3);otaz(s,3.3,1.4,5.0,1.3)
    osoba(s,(-3.4,.2,0),'#23365e',2.4,-.5,False);osoba(s,(3.4,.2,0),'#23365e',2.4,.5,False);kam_(s,na=(0,.4,2.6),l=32);kon(s,'vaz')
if W=='gre': # predsedovia klubov okolo stola
    s=S('fakticka',**RS);stena(s);p=parlament(s);p.location=(0,4.2,2.6);p.scale=(1.25,.6,1.3);s.box((0,4.2,1.3),(7.2,1.4,2.6),s.mat('#14233f',rough=.4,coat=.5),.05);s.box((0,3.48,2.56),(7.2,.04,.06),s.mat('#ffc04d',e=1.8));s.point((0,2.2,4.4),50,(1,.8,.48),.4)
    st=s.mat('#7a5230',rough=.3,coat=.7);s.cyl((0,.2,.95),2.15,.16,st,.05,n=96);s.cyl((0,.2,.45),.4,.9,st,n=30);s.tor((0,.2,1.04),1.5,.02,s.mat('#ffc04d',e=1.2));zl2=s.mat('#fbfcff',rough=.7,e=.08);N=9
    for k in range(N):
        a=2*math.pi*k/N+M2;x,y=2.85*math.cos(a),.2+2.05*math.sin(a);osoba(s,(x,y,0),('#23365e' if k==0 else (JAS+['#3b4a6b','#c8102e'])[(k-1)%8]),2.15 if k else 2.45,a-M2,False);s.box((1.55*math.cos(a),.2+1.4*math.sin(a),1.05),(.42,.32,.02),zl2,0,rot=(0,0,a-M2))
    z=spoj(s,[s.cyl((0,0,.05),.3,.1,st,.02,n=30),s.sph((0,0,.3),.24,zl_(s),(1,1,1.1),24),s.cyl((0,0,.65),.05,.35,st,n=14)]);z.location=(0,1.1,1.03);[bubl(s,x,1.6,zz,1.3,.8,c,.3) for x,zz,c in((-3.0,4.6,'#5f8dff'),(3.1,4.9,'#49d9b4'))];[[s.box((x-.05*j,1.47,zz+.17-j*.18),(.85-.2*(j==2),.03,.08),s.mat('#0e1730')) for j in range(3)] for x,zz in((-3.0,4.6),(3.1,4.9))]
    s.point((0,-1.6,5.2),46,(1,.9,.7),.5);s.cam((0,-15.6,8.6),(0,.5,2.1),32,shift=(0,.0));kon(s,'gre')
ZB=[134,108,111]
if W=='zbi': # tri kopy zákonov, jeden zväzok = jeden zákon
    s=S('fakticka',**RS);studio(s,.9,1050)
    for i,n in enumerate(ZB):
        x=(i-1)*2.8;c=JAS[(1,0,2)[i]];z=stupen(s,x,1.0,.4,c,1.28);d=.0335
        for j in range(n):s.box((x+rnd.uniform(-.035,.035),1.0+rnd.uniform(-.035,.035),z+d/2+j*d),(1.75,1.45,d*.8),s.mat('#fbfcff',rough=.7,e=.05) if j%10!=9 else s.mat(c,rough=.5,e=.5),0,rot=(0,0,rnd.uniform(-.03,.03)))
        h=z+n*d;hlava(s,x,1.0,h+.62,1.0);s.an('t%d'%i,(x,.2,h+1.75));s.an('d%d'%i,(x,-.2,0));o=s.box((x,-.32,.2),(1.4,.08,.42),s.mat('#14233f',rough=.4),.03);napis(s,str(2024+i),(x,-.38,.2),.36,s.mat('#ffffff',e=1))
    P_(s,[(-4.0,-1.3,'#1f7ae0'),(-1.62,-1.7,'#ffb52e',1.2),(-1.15,-1.9,'#c8102e'),(1.2,-1.7,'#23b39a'),(1.72,-1.9,'#8b5cf6',1.3),(4.0,-1.4,'#3b4a6b')],1.6);s.point((0,-2.4,6.2),46,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=32);kon(s,'zbi')
if W=='nrv': # nariadenie čaká na podpis
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.9,.5,'#5f8dff',2.6);dosk(s,-.2,1.9,z+2.65,4.3,5.0);s.box((-.2,1.78,z+4.6),(3.8,.05,.75),s.mat('#1f4fc0',rough=.5,e=.15),.02);napis(s,'NARIADENIE VLÁDY',(-.2,1.73,z+4.6),.37,s.mat('#ffffff',e=.6));riad(s,-.2,1.78,z+3.85,3.4,7,.28);s.box((-.2,1.78,z+1.0),(3.0,.03,.05),s.mat('#23365e'));otaz(s,-1.0,1.7,z+1.45,.85,'#d0202e',.5);pero(s,(.75,1.2,z+1.1),(.2,.6,0),1.05,'#c8102e');znak(s,-1.75,1.76,z+.55,.3)
    for x,c in((-3.2,'#23365e'),(3.25,'#5a2f6c')):zz=stupen(s,x,.4,.6,'#ffc04d',.9);osoba(s,(x,.4,zz),c,2.7,-x*.1,False)
    P_(s,[(-2.0,-1.4,'#1f7ae0'),(-1.0,-1.8,'#ffb52e',1.2),(0,-1.6,'#23b39a'),(1.1,-1.8,'#c8102e'),(2.1,-1.4,'#8b5cf6')],1.75);s.point((0,-2.2,5),46,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'nrv')
def dom_k(s): # Dóm svätej Alžbety, voľne: dve nerovnaké veže, vysoká loď
    b=s.mat('#d9cbb0',rough=.8);st=s.mat('#8a5a34',rough=.6);w=s.mat('#ffc870',e=3);t=s.mat('#3f7a6a',rough=.45);o=[s.box((0,.3,.75),(1.5,1.7,1.5),b,.02),strecha(s,0,.3,1.5,1.6,1.85,1.0,st,.05),stit(s,0,.3,1.5,1.5,1.7,.95,b),s.box((-.72,-.45,1.15),(.5,.5,2.3),b,.02),s.box((.72,-.45,.95),(.5,.5,1.9),b,.02),s.cyl((-.72,-.45,2.75),.36,.95,t,n=8,r2=.02),s.cyl((.72,-.45,2.1),.34,.42,t,n=8,r2=.12),s.cyl((0,-.56,1.25),.22,.06,w,0,RX,30),s.box((0,-.57,.35),(.34,.06,.7),w)]+[s.box((x,-.72,z),(.12,.04,.34),w) for x in(-.72,.72) for z in(.7,1.4)]+[s.cyl((x,-.62,1.7+q),.05,.3,b,n=8,r2=.005) for x,q in((-.4,0),(.4,0))]
    e=spoj(s,o);return e
if W=='mst': # otvorená ústava, na nej hrad a dóm
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.2,.5,'#ffc04d',3.6);k=kniha(s,(0,1.0,z+.05),3.1,(.0,0,0),True);z+=1.0
    h=hrad6(s);h=s.copy(h,(-1.85,1.4,z-.25),(0,0,.1),(1.28,)*3);d=dom_k(s);d.location=(1.85,1.4,z-.15);d.rotation_euler=(0,0,-.15);d.scale=(1.2,)*3;otaz(s,-1.9,1.2,z+4.0,1.1,JAS[1]);otaz(s,1.8,1.2,z+4.0,1.1,JAS[0]);s.point((-1.8,-.6,z+1.5),24,(1,.85,.6),.3);s.point((1.8,-.6,z+1.5),24,(1,.85,.6),.3)
    P_(s,[(-3.6,-2.0,'#1f7ae0'),(-2.6,-2.4,'#ffb52e',1.2),(-1.2,-2.6,'#c8102e'),(.2,-2.6,'#3b4a6b'),(1.5,-2.5,'#23b39a'),(2.7,-2.3,'#8b5cf6',1.3),(3.6,-2.0,'#ff6a3c')],1.7);s.point((0,-3.0,5.4),46,(1,.92,.78),.5);s.cam((0,-15.8,8.0),(0,.6,2.6),32,shift=(0,.0));kon(s,'mst')
if W=='prm': # pergamen s prvými slovami ústavy
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.6,.45,'#ffc04d',2.9);m=s.mat('#f0d9a8',rough=.85);d=s.mat('#c79a5a',rough=.8);s.box((0,1.7,z+2.9),(5.2,.12,4.7),m,.02)
    for q in(-1,1):s.cyl((0,1.65,z+2.9+q*2.45),.33,5.5,m,.03,(0,M2,0),40);s.cyl((0,1.65,z+2.9+q*2.45),.13,6.3,d,.02,(0,M2,0),24);[s.sph((x,1.65,z+2.9+q*2.45),.22,zl_(s),n=20) for x in(-3.15,3.15)]
    t=s.mat('#5a2a12',rough=.6);napis(s,'My,',(-1.45,1.6,z+4.35),1.05,s.mat('#b3202c',rough=.5,e=.1),h=.03);napis(s,'národ slovenský,',(0,1.6,z+3.45),.66,t,h=.03);riad(s,0,1.62,z+2.75,4.2,3,.27,'#a8814a',.06);napis(s,'teda my, občania',(0,1.6,z+1.65),.6,t,h=.03);riad(s,0,1.62,z+1.05,4.2,1,.2,'#a8814a',.06)
    pe=s.mat('#f6f8fc',rough=.6,e=.08);o=s.poly([(0,0),(.32,.7),(.36,1.7),(.1,2.6),(-.12,1.7),(-.1,.7)],-.02,.02,pe);o.rotation_euler=(M2,.5,0);o.location=(2.35,.6,1.35);s.line([(2.35,.58,1.35),(1.98+.0,.58,.65)],.035,d);s.cyl((2.0,.5,.35),.42,.6,s.mat('#1b2744',rough=.2,coat=1),.06,n=40);s.cyl((2.0,.5,.7),.24,.14,zl_(s),.02,n=30)
    P_(s,[(-3.5,-.8,'#1f7ae0'),(-2.6,-1.4,'#ffb52e',1.2),(-1.6,-1.7,'#c8102e'),(-.4,-1.9,'#23b39a'),(.8,-1.8,'#8b5cf6'),(3.4,-1.0,'#3b4a6b')],1.75);s.point((0,-2.0,5.2),46,(1,.85,.6),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'prm')
if W=='kos': # stôl okrskovej komisie, jedna stolička je voľná
    s=S('fakticka',**R,bg=(.006,.012,.03));izba(s,'#2f5591','#6d7c96')
    for x in(-2.7,2.7):plenta(s,x,2.5,1.15)
    s.box((0,2.7,4.7),(3.4,.12,1.5),s.mat('#14233f',rough=.4,coat=.5),.06);znak(s,-1.05,2.58,4.75,.42);napis(s,'VOĽBY',(.42,2.6,4.7),.62,s.mat('#ffffff',e=.8))
    stol(s,0,-.1,7.8,1.25)
    for i,(x,c) in enumerate(((-3.1,'#23b39a'),(-1.55,'#ffb52e'),(1.55,'#8b5cf6'),(3.1,'#c8102e'))):osoba(s,(x,.75,0),c,2.4,0,False);s.box((x,-.2,1.04),(.75,.5,.03),s.mat('#fbfcff',rough=.7),0,rot=(0,0,x*.05))
    k=kreslo(s,'#ffc04d');k.location=(0,.85,.35);k.scale=(1.3,)*3;otaz(s,0,.7,2.95,1.2);s.point((0,-.6,3.6),26,(1,.86,.55),.4);urna(s,-2.3,-1.7,.05,.72,6)
    P_(s,[(.0,-2.0,'#1f7ae0',2.0,math.pi),(1.2,-2.2,'#ff6a3c',1.85),(2.2,-2.1,'#3b4a6b',1.95),(3.2,-1.9,'#23b39a',1.8)]);s.point((0,-3.2,4.6),36,(1,.92,.8),.5);kam_(s,na=(0,.4,2.5),l=32);kon(s,'kos')
if W=='prd': # predsedajúci so zvončekom a pás bublín
    s=S('fakticka',**RS);stena(s);znak(s,0,4.9,6.6,.75);z=stupen(s,0,2.4,1.5,'#ffc04d',2.3);k=kreslo(s,'#7a1f2c');k.location=(0,3.0,z-.1);k.scale=(2.1,)*3;osoba(s,(0,2.5,z+.35),'#23365e',3.1,0,False);s.box((0,1.4,z+.75),(4.2,.8,.16),s.mat('#8d6238',rough=.4,coat=.5),.04);s.box((0,1.05,z+.25),(4.0,.12,.95),s.mat('#7a5230',rough=.4,coat=.5),.03);mikro(s,-.75,1.2,z+.82,.42)
    q=spoj(s,[s.cyl((0,0,.3),.42,.55,zl_(s),0,n=40,r2=.2),s.sph((0,0,.58),.2,zl_(s),n=20),s.cyl((0,0,.95),.08,.6,s.mat('#5a2f1a',rough=.35,coat=.8),.03,n=18)]);q.location=(1.35,1.15,z+.85);q.rotation_euler=(0,.45,0);s.point((0,.0,5.0),46,(1,.88,.62),.5)
    for i,(x,y,zz,c) in enumerate(((-2.7,1.2,5.5,0),(-1.55,1.6,6.6,2),(1.6,1.6,6.7,3),(2.8,1.2,5.6,4),(-3.3,.8,4.2,5),(3.35,.8,4.3,1))):bubl(s,x,y,zz,1.05,.66,JAS[c],.35);[s.box((x-.04*j,y-.12,zz+.13-j*.15),(.7-.18*(j==2),.03,.065),s.mat('#0e1730')) for j in range(3)]
    publikum(s,3,-1.0,8,1.5,.98,.95);kam_(s,na=(0,.4,2.8),l=32);kon(s,'prd')
if W=='uzn': # zákon platí pre všetkých, uznesenie je rozhodnutie
    s=S('fakticka',**RS);stena(s)
    for x,c,t,y,k in((-2.1,'#c8102e','ZÁKON',1.9,1.25),(2.1,'#1f8f6d','UZNESENIE',1.9,1.25)):z=stupen(s,x,y,.7,('#ff6a5a' if x<0 else '#49d9b4'),1.75);zakon3(s,(x,y,z+1.85),k,c,t,.42 if x<0 else .3);s.point((x,y-2.2,4.6),24,(1,.92,.8),.4)
    kniha(s,(-2.1,.45,.05),.95,(.5,0,.1));q=spoj(s,[s.cyl((0,0,.1),.48,.2,s.mat('#26364a'),.03,n=40),s.cyl((0,0,.45),.14,.6,s.mat('#7a5230',rough=.4,coat=.6),n=24),s.sph((0,0,.9),.27,s.mat('#7a5230',rough=.35,coat=.8),n=24)]);q.location=(3.55,.2,.05);q.scale=(1.3,)*3
    [s.sph((1.65+i*.45,1.4,5.0),.14,s.mat('#2dffa6',e=2),n=14) for i in range(3)]
    for r in range(2):P_(s,[(-3.6+i*.62+.2*r,-1.3-r*.9,(LUD+OBL)[(i*3+r)%13],1.55 if i%3 else 1.2) for i in range(6)])
    P_(s,[(1.3,-1.4,'#23365e'),(2.2,-1.7,'#3b4a6b'),(3.1,-1.4,'#5a6f9c')],1.75);s.point((0,-2.8,5),42,(1,.9,.72),.5);kam_(s,na=(0,.4,2.6),l=32);kon(s,'uzn')
if W=='eur': # kruhová budova s hviezdami, prázdne kreslá pred ňou
    s=S('fakticka',**RN);noc3(s,L=420);namestie3(s,4.8,5.6);b=s.mat('#dfe8f6',rough=.4,coat=.4);w=s.mat('#ffca70',e=1.9);t=s.mat('#24365c',rough=.35,coat=.4)
    for i in range(6):
        z=.35+i*.72;s.cyl((0,6.2,z+.12),3.15-(i==5)*.25,.24,b,.02,n=90);s.cyl((0,6.2,z+.45),2.95,.44,s.mat('#7fb2e8',rough=.15,coat=1,e=.12),0,n=90);[s.box((3.0*math.sin(a),6.2-3.0*math.cos(a),z+.45),(.2,.05,.34),w,0,rot=(0,0,a)) for a in np.linspace(-1.35,1.35,15) if (int(a*50)+i)%4]
    s.cyl((0,6.2,4.75),3.0,.25,t,.03,n=90);s.sph((0,1.6,.0),.01,b);f=s.mat('#1f49b8',rough=.6,e=.2);s.box((0,2.7,5.55),(5.2,.12,3.2),f,.03);hviezd(s,0,2.6,5.55,1.15,12,.13);[s.cyl((q*2.6,2.75,3.6),.07,7.2,s.mat('#d5dbe3',metal=.8),n=14) for q in(-1,1)];otaz(s,0,2.55,5.55,1.35,'#ffffff',1.0);s.point((0,.4,5.6),45,(.8,.88,1),.5);s.point((0,1.8,1.4),50,(1,.8,.5),.5)
    for i in range(5):k=kreslo(s,'#1f49b8');k.location=((i-2)*1.45,.0-.12*abs(i-2),.05);k.scale=(1.35,)*3
    vlaj(s,-3.9,.9,0,('#f6f8fc','#1f4fc0','#d0202e'),.9,4.0);znak(s,-3.45,.85,3.38,.26);P_(s,[(-3.4,-1.6,'#1f7ae0'),(-2.2,-2.0,'#ffb52e',1.2),(-.9,-1.9,'#c8102e'),(.5,-2.1,'#23b39a'),(1.8,-1.9,'#8b5cf6'),(3.0,-1.7,'#3b4a6b')],1.75,.05);s.point((0,-3.4,4.2),36,(1,.9,.72),.5);s.cam((0,-17,6.4),(0,.6,2.8),33,shift=(0,.0));kon(s,'eur',.5)
UC=[(1994,75.65),(1998,84.24),(2002,70.06),(2006,54.67),(2010,58.83),(2012,59.11),(2016,59.82),(2020,65.80),(2023,68.51)]
if W=='uca': # stĺpce účasti od nuly, na každom obálka
    s=S('fakticka',**RS);studio(s,.9,1050)
    for i,(r,v) in enumerate(UC):
        x=(i-4)*.985;h=v/100*5.4;c='#ffc04d' if r==1998 else '#ff6a5a' if r==2006 else '#49d9b4' if r==2023 else '#5f8dff';s.box((x,1.0,h/2),(.78,.9,h),s.mat(c,rough=.35,coat=.6,e=.3 if c!='#5f8dff' else .12),.05);obalka(s,(x,.95,h+.3),(M2-.1,0,rnd.uniform(-.15,.15)),1.15,e=.15);s.an('t%d'%i,(x,.95,h+.6));s.an('d%d'%i,(x,.5,.0))
    s.box((0,.42,.05),(9.0,.05,.08),s.mat('#5f8dff',e=1.8));P_(s,[(-3.6,-2.2,'#1f7ae0'),(-2.6,-2.5,'#ffb52e',1.2),(-1.3,-2.4,'#c8102e'),(.2,-2.6,'#3b4a6b'),(1.6,-2.4,'#23b39a'),(2.7,-2.5,'#8b5cf6',1.3),(3.7,-2.2,'#ff6a3c')],1.6);s.point((0,-2.6,6.2),46,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=31);kon(s,'uca')
if W=='bod': # program schôdze, nový bod sa pridáva z rebríka
    s=S('fakticka',**RS);stena(s);dosk(s,-.5,2.4,3.55,5.4,6.3);s.box((-.5,2.28,6.2),(4.9,.05,.75),s.mat('#1f3f9c',rough=.6),.02);napis(s,'PROGRAM SCHÔDZE',(-.5,2.22,6.2),.42,s.mat('#ffffff',e=.6))
    for i in range(6):
        z=5.4-i*.8;g=i==3
        if g:s.box((.15,1.75,z),(5.0,.16,.72),s.mat('#ffc04d',rough=.4,coat=.5,e=.45),.08);napis(s,'+',(-1.95,1.64,z+.02),.85,s.mat('#0e1730'));riad(s,.65,1.65,z+.13,3.0,2,.26,'#5a3a08',.09)
        else:s.cyl((-2.6,2.27,z),.26,.06,s.mat(JAS[i%6],rough=.5,e=.15),.01,RX,30);napis(s,str(i+1 if i<3 else i),(-2.6,2.22,z),.33,s.mat('#0e1730' if i in(1,2) else '#ffffff'));riad(s,-.1,2.29,z+.12,3.8,2,.24)
    kv=s.mat('#c08a4f',rough=.5);[s.line([(3.0+q*.35,.3,0),(3.0+q*.28,1.5,3.6)],.06,kv) for q in(-1,1)];[s.line([(2.68,.3+j*.17,.25+j*.5),(3.32,.3+j*.17,.25+j*.5)],.045,kv) for j in range(7)];osoba(s,(3.0,.85,1.65),'#c8102e',2.1,math.pi-.7,False)
    P_(s,[(-3.7,-.4,'#23365e',2.3,-.4),(-2.6,-1.4,'#1f7ae0'),(-1.6,-1.8,'#ffb52e',1.25),(-.6,-1.6,'#23b39a'),(.5,-1.8,'#8b5cf6'),(1.7,-1.6,'#3b4a6b')],1.75);s.point((0,-2.0,5.2),46,(1,.9,.72),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'bod')
if W=='osp': # poslanec pri rečnisku, bublina a stopky
    s=S('fakticka',**RS);stena(s);bubl(s,-.9,2.0,5.35,4.9,1.8,'#49d9b4',.3);napis(s,'Prepáčte',(-.9,1.85,5.4),1.0,s.mat('#0e1730'),h=.03);z=stupen(s,-1.7,1.2,.5,'#49d9b4',1.75);recnisko(s,-1.7,.65,z,1.5);osoba(s,(-1.7,1.35,z),'#1f7ae0',2.9,-.1,False)
    kv=[s.cyl((-.55+q*.18,.35,z+1.95+abs(q)*-.06),.025,.8,s.mat('#3b8f4a'),0,(0,q*.35,0),8) for q in(-1,0,1)];[s.sph((-.55+q*.33,.33,z+2.42-abs(q)*.08),.2,s.mat(c,rough=.5,e=.15),n=16) for q,c in((-1,'#ff6fa5'),(0,'#ffc04d'),(1,'#ff5a5a'))]
    stopky(s,2.35,1.5,3.0,1.35);s.cyl((2.35,1.5,.8),.1,1.6,s.mat('#d5dbe3',metal=.8),n=14);s.cyl((2.35,1.5,.1),.8,.2,s.mat('#24365c',rough=.4,coat=.5),.03,n=40);publikum(s,3,-1.1,8,1.5,.98,.95);s.point((0,-2.0,5),44,(1,.9,.72),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'osp')
if W=='rov': # váhy v rovnováhe, na každej strane rovnako členov
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,2.2,1.4,'#ffc04d',1.5);osoba(s,(0,2.2,z),'#5a2f6c',3.0,0,False);otaz(s,0,2.0,z+3.75,1.2);zl=zl_(s);s.cyl((0,.6,2.0),.12,3.2,zl,n=20);s.cyl((0,.6,.25),.9,.5,s.mat('#24365c',rough=.4,coat=.5),.05,n=50);s.box((0,.6,3.4),(6.3,.16,.16),zl,.04);s.sph((0,.6,3.55),.24,zl,n=20)
    for q,c in((-1,'#5f8dff'),(1,'#ff8a3c')):
        X=q*2.75;[s.line([(X,.6,3.35),(X+a,.6+b,1.05)],.022,zl) for a,b in((-1.0,0),(1.0,0),(0,-.75),(0,.75))];s.cyl((X,.6,.98),1.2,.14,zl,.04,n=60);[osoba(s,(X+a,.6+b,1.05),c,1.35,-q*.2,False) for a,b in((-.7,.1),(0,.45),(.7,.1),(-.35,-.45),(.35,-.45))]
    P_(s,[(-3.4,-1.9,'#1f7ae0'),(-2.2,-2.2,'#ffb52e',1.2),(-.8,-2.1,'#23b39a'),(.8,-2.2,'#c8102e'),(2.2,-2.1,'#8b5cf6'),(3.4,-1.9,'#3b4a6b')],1.65);s.point((0,-2.4,5),46,(1,.88,.66),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'rov')
if W=='vol': # Slovensko plné voličov
    s=S('fakticka',**R);relief(s,he=.6,st=[(90,'#17304a'),(500,'#1f3f60'),(900,'#2b5579'),(1400,'#6d8fae'),(2300,'#e4eef8')],hranice='#7fb2ff');L=[];U=sorted(O,key=lambda o:-(o['obyv'] or 0))[:420]
    for i,o in enumerate(U):
        x,y=xy(*o['p'])
        if all((x-a)**2+(y-b)**2>.062 for a,b in L):L.append((x,y));osoba(s,(x,y,vyska(*o['p'])),(LUD+OBL)[i%13],.52,math.pi*0+rnd.uniform(-.3,.3),False)
    print('postáv',len(L));a=(0,.2,2.7);schranka(s,0,2.3,1.55,1.9,1.5,1.9,'#e9f2ff',.1,.1);[obalka(s,(rnd.uniform(-.5,.5),2.3+rnd.uniform(-.35,.35),1.75+i*.07),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.25,e=.1) for i in range(14)];obalka(s,(0,2.25,3.95),(M2-.2,0,.1),2.0,e=.2);znak(s,0,1.5,2.5,.34);otaz(s,1.65,2.0,3.6,1.1);otaz(s,-1.65,2.0,3.6,1.1);s.point((0,.6,4),30,(1,.88,.65),.4)
    s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-14.6,14.6),(0,.9,.7),30);kon(s,'vol',.5)
if W=='rkt': # rektor v talári pred univerzitou
    s=S('fakticka',**RN);noc3(s,L=420);namestie3(s,4.8,5.6);b=s.mat('#f1e6cf',rough=.6);t=s.mat('#7a3327',rough=.6);w=s.mat('#ffca70',e=2.2);[s.box((0,4.6-i*.25,.1+i*0+(.2*(3-i))/2),(8.0,3.0,.2*(3-i)+.05),b,.02) for i in range(2)];s.box((0,5.2,2.5),(7.6,2.0,3.8),b,.03);s.box((0,4.9,2.7),(2.9,2.0,4.2),b,.03);strecha(s,0,5.2,4.4,8.0,2.4,1.1,t,.08);stit(s,0,3.9,4.8,3.1,.5,1.0,b);[s.cyl((x,3.75,2.6),.15,4.2,s.mat('#fffaf0',rough=.5),.02,n=24) for x in(-1.25,-.45,.45,1.25)];[s.box((x,4.17,z),(.6,.05,1.0),w,.02) for x in(-3.2,-2.2,2.2,3.2) for z in(1.5,3.2)];s.box((0,3.86,1.5),(.75,.06,2.2),w,.02);s.point((0,1.8,3.2),60,(1,.82,.5),.5)
    c_=s.mat('#14181f',rough=.5);s.box((0,2.9,6.75),(1.9,1.9,.12),c_,.02,rot=(.45,0,.78));s.cyl((0,3.0,6.4),.55,.55,c_,n=40);s.line([(0,2.6,6.85),(.95,2.1,6.6),(1.0,2.05,6.0)],.03,zl_(s));s.sph((1.0,2.05,5.9),.1,zl_(s),n=12)
    z=stupen(s,0,.2,.5,'#ffc04d',1.35);osoba(s,(0,.2,z),'#5a1a2c',3.3,0,False);s.tor((0,-.05,z+2.0),.42,.06,zl_(s),(.9,0,0));s.cyl((0,-.45,z+1.62),.17,.05,zl_(s),0,RX,30);s.box((0,.2,z+3.05),(.75,.75,.07),s.mat('#5a1a2c',rough=.5),.02,rot=(.1,0,.78));otaz(s,-3.1,2.0,6.1,1.4);otaz(s,3.1,2.0,6.1,1.4)
    P_(s,[(-3.5,-1.4,'#1f7ae0'),(-2.5,-1.8,'#23b39a'),(-1.4,-2.0,'#ffb52e'),(1.4,-2.0,'#c8102e'),(2.5,-1.8,'#8b5cf6'),(3.5,-1.4,'#3b4a6b')],1.75,.05);s.point((0,-3.2,4.4),40,(1,.9,.72),.5);s.cam((0,-17,6.4),(0,.6,2.8),33,shift=(0,.0));kon(s,'rkt',.5)
if W=='kan': # štyri miestnosti kancelárie: podklady, technika, záznam, archív
    s=S('fakticka',**RS);studio(s,.9,820);la=s.mat('#7a5230',rough=.4,coat=.5);bi=s.mat('#fbfcff',rough=.7,e=.08);kv=s.mat('#aeb9cc',metal=.8,rough=.25);C=('#2f5591','#5a2f6c','#1f6a5a','#8a5a1c')
    for i,(x,z) in enumerate(((-2.15,3.15),(2.15,3.15),(-2.15,.15),(2.15,.15))):
        s.box((x,2.2,z+1.4),(4.15,.12,2.75),s.mat(C[i],rough=.7,e=.05),.02);s.box((x,1.2,z+.0),(4.15,2.1,.14),s.mat('#1b2744',rough=.4,coat=.4),.02);[s.box((x+q*2.08,1.2,z+1.4),(.1,2.1,2.8),s.mat('#e9edf6',rough=.6),.01) for q in(-1,1)];s.point((x,.2,z+2.3),17,(1,.88,.66),.2)
        if i==0:s.box((x+.3,1.2,z+.85),(2.4,.8,.1),la,.02);[s.box((x+.3+q,1.2,z+.45),(.1,.7,.75),la) for q in(-1.05,1.05)];paluby(s,x+1.05,1.2,z+.9,9,.55,.6,.07);paluby(s,x+.2,1.2,z+.9,5,.55,.6,.07,c2='#ffc04d');osoba(s,(x-.55,1.65,z+.1),'#ffb52e',1.9,0,False);[s.box((x+.6+j*.42,2.08,z+2.15),(.32,.05,.45),bi) for j in range(3)]
        if i==1:obrazovka(s,x+.5,2.0,z+1.75,1.7,1.0);[s.sph((x-.2+j*.2,1.84,z+2.0-k*.25),.05,s.mat(('#2dffa6','#ff5a5a','#ffc04d')[(j+k)%3],e=2),n=8) for j in range(8) for k in range(3)];s.box((x+.5,1.3,z+.75),(1.9,.6,.1),kv,.02);osoba(s,(x-1.1,1.2,z+.1),'#1f7ae0',1.9,-.3,False);mikro(s,x+1.55,.9,z+.1,.62)
        if i==2:[s.cyl((x+.8+math.cos(a)*.3,1.0+math.sin(a)*.3,z+.65),.03,1.2,kv,n=8,rot=(-.2*math.sin(a),.2*math.cos(a),0)) for a in(0,2.1,4.2)];s.box((x+.8,1.0,z+1.55),(.6,.9,.5),s.mat('#26364a',rough=.4,coat=.5),.05);s.cyl((x+.8,.45,z+1.55),.18,.3,s.mat('#14181f',rough=.2,coat=1),.02,RX,30);s.sph((x+1.05,.52,z+1.88),.05,s.mat('#ff3b4a',e=4),n=8);osoba(s,(x+.0,1.3,z+.1),'#23b39a',1.9,-.5,False);s.box((x-1.2,1.9,z+1.7),(1.2,.06,.8),s.mat('#0e1c3e',e=.8),.03)
        if i==3:
            for r in range(3):
                s.box((x+.35,1.8,z+.35+r*.75),(2.6,.6,.06),la);q=x-.85
                while q<x+1.5:w=rnd.uniform(.13,.2);h=rnd.uniform(.45,.6);s.box((q+w/2,1.75,z+.38+r*.75+h/2),(w-.02,.45,h),s.mat(rnd.choice(JAS+['#e8efff']),rough=.5),.01);q+=w
            osoba(s,(x-1.35,1.0,z+.1),'#8b5cf6',1.9,-.5,False)
    s.box((0,1.2,6.05),(8.9,2.4,.2),s.mat('#24365c',rough=.35,coat=.4),.03);s.box((0,-.02,6.05),(8.9,.04,.08),s.mat('#ffc04d',e=1.6));s.box((0,1.4,6.55),(3.4,1.4,.85),s.mat('#e9edf6',rough=.6),.02);[s.box((-1.25+j*.5,.68,6.55),(.28,.04,.5),s.mat('#ffca70',e=2.0)) for j in range(6)];s.cyl((0,1.4,7.4),.03,1.0,kv,n=8);[s.box((.36,1.4,7.75-j*.14),(.66,.03,.14),s.mat(c,rough=.7,e=.12)) for j,c in enumerate(('#f6f8fc','#1f4fc0','#d0202e'))]
    P_(s,[(-3.4,-1.3,'#1f7ae0'),(-2.3,-1.7,'#ffb52e',1.2),(-1.1,-1.6,'#c8102e'),(.3,-1.8,'#3b4a6b'),(1.7,-1.6,'#23b39a'),(3.1,-1.4,'#ff6a3c')],1.6);s.point((0,-3.4,4),40,(1,.92,.8),.5);kam_(s,na=(0,.4,2.9),l=31);kon(s,'kan')
# ---------- príspevky
def pl(s,L,v=1.6):P_(s,L,v);s.point((0,-2.4,4.2),42,(1,.92,.8),.5)
def kpo(s,n,z=2.0,g=.45,l=43):kp(s,na=(0,.4,z),l=l);kon(s,n,g)
if W=='obv1': # obec, kraj a parlament na troch stupňoch
    s=S('fakticka',**PS);stena(s)
    for i,(x,c,h) in enumerate(((-2.85,'#49d9b4',.35),(0,'#5f8dff',.9),(2.85,'#ffc04d',1.45))):
        z=stupen(s,x,1.6,h,c,1.3);o=[lambda:urad(s,'#fbeccb','#9c3d2c',1.3),lambda:urad(s,'#e3ecff','#24365c',1.7),lambda:parlament(s)][i]();o.location=(x,1.6,z);k=(1.15,1.12,.52)[i];o.scale=(k,k*.9,k*1.25);s.an('d%d'%i,(x,-.3,0));s.an('t%d'%i,(x,1.6,z+(2.9,2.95,1.95)[i]));s.point((x,-.2,z+1.2),16,(1,.82,.55),.3)
    pl(s,[(-3.7,-1.0,'#1f7ae0'),(-2.2,-1.2,'#ffb52e',1.15),(-1.1,-1.3,'#23b39a'),(.9,-1.3,'#c8102e'),(2.0,-1.1,'#8b5cf6',1.2),(3.7,-1.0,'#3b4a6b')]);kpo(s,'obv1')
if W=='obv2': # lampa a kôš, škola a kniha, zákon a mince
    s=S('fakticka',**PS);stena(s);T=[(x,stupen(s,x,1.3,.4,c,1.28)) for x,c in((-2.8,'#49d9b4'),(0,'#5f8dff'),(2.8,'#ffc04d'))];x,z=T[0];s.cyl((x-.55,1.4,z+1.35),.05,2.7,s.mat('#3b4a6b',metal=.5),n=14);s.line([(x-.55,1.4,z+2.7),(x-.1,1.4,z+2.85),(x+.1,1.4,z+2.75)],.045,s.mat('#3b4a6b',metal=.5));s.sph((x+.12,1.4,z+2.62),.2,s.mat('#ffd98a',e=5),(1.2,1,.7),20);s.point((x+.12,1.0,z+2.3),14,(1,.8,.5),.2)
    ze=s.mat('#1f8f6d',rough=.5,coat=.3);s.box((x+.45,1.2,z+.55),(.75,.7,1.0),ze,.06);s.box((x+.45,1.15,z+1.12),(.85,.82,.14),s.mat('#17705a',rough=.5),.05);[s.cyl((x+.45+q*.28,.85,z+.12),.13,.1,s.mat('#14181f'),0,(0,M2,0),20) for q in(-1,1)]
    x,z=T[1];b=s.mat('#ffd9b0',rough=.6);s.box((x,1.5,z+.75),(1.9,1.0,1.5),b,.03);strecha(s,x,1.5,z+1.5,2.1,1.2,.6,s.mat('#c8503a',rough=.6),.06);[s.box((x+q,.98,z+zz),(.32,.04,.36),s.mat('#ffca70',e=1.8)) for q in(-.65,.65) for zz in(.45,1.1)];s.box((x,.97,z+.4),(.36,.05,.78),s.mat('#5a3a22',rough=.5),.02);hodiny(s,(x,.95,z+1.22),.22,10,0);osoba(s,(x-.7,.5,z),'#ff6a3c',.9,-.2,False);osoba(s,(x+.6,.45,z),'#1f7ae0',.85,.2,False)
    x,z=T[2];zakon3(s,(x-.15,1.5,z+1.35),.85,'#c8102e','ZÁKON',.38);m=minca(s,R=.3);schovaj(m);[stlp(s,m,x+.85,1.0-q*.55+.2,z,5+q*3) for q in(0,1)]
    for i in range(3):s.an('d%d'%i,(T[i][0],-.2,0))
    pl(s,[(-3.9,-.9,'#1f7ae0'),(-1.5,-1.2,'#c8102e'),(1.4,-1.2,'#23b39a'),(3.9,-.9,'#ffb52e')],1.5);kpo(s,'obv2',1.8)
def lat(s,x,y,z,c,k=1): # záplata so stehmi
    o=[s.box((0,0,0),(1.35,.05,.62),s.mat(c,rough=.6,e=.25),.05)]+[s.box((-.6+j*.2,-.03,q*.25),(.1,.03,.03),s.mat('#ffffff',e=.5)) for j in range(7) for q in(-1,1)];return skup(s,o,(x,y,z),(0,rnd.uniform(-.05,.05),0),k)
if W=='nov1': # zákon so záplatou, ihla
    s=S('fakticka',**PS);stena(s);z=stupen(s,-.3,1.7,.4,'#ff6fa5',2.2);dosk(s,-.3,1.8,z+2.2,3.5,4.2);s.box((-.3,1.69,z+3.85),(3.1,.05,.6),s.mat('#c8102e',rough=.5),.02);napis(s,'ZÁKON',(-.3,1.64,z+3.85),.46,s.mat('#ffffff',e=.6));riad(s,-.3,1.7,z+3.2,2.8,9,.3);lat(s,-.75,1.62,z+2.35,'#ff6fa5',1.35);lat(s,.35,1.6,z+1.2,'#ffc04d',1.2)
    n=s.mat('#d5dbe3',metal=.9,rough=.15);q=spoj(s,[s.cyl((0,0,0),.05,2.4,n,0,n=16,r2=.02),s.tor((0,0,-1.25),.09,.03,n,RX)]);q.location=(2.0,.9,2.6);q.rotation_euler=(0,-1.0,0);s.line([(2.95,.9,2.05),(3.2,.8,1.3),(2.6,.6,.7),(3.3,.4,.3),(2.7,.3,.08)],.03,s.mat('#ff6fa5',e=1.0),typ='NURBS')
    pl(s,[(-3.6,-.6,'#1f7ae0',2.0),(-2.5,-1.2,'#ffb52e',1.2),(-1.4,-1.3,'#23b39a'),(.0,-1.4,'#c8102e'),(1.3,-1.3,'#8b5cf6'),(3.5,-.8,'#3b4a6b',1.8)]);kpo(s,'nov1',2.05)
if W=='nov2': # starý odsek sa škrtá, nový pribudne
    s=S('fakticka',**PS);stena(s)
    for i,(x,c) in enumerate(((-2.05,'#5f8dff'),(2.05,'#2dffa6'))):
        z=stupen(s,x,1.6,.35,c,1.65);dosk(s,x,1.7,z+1.9,2.8,3.6);riad(s,x,1.6,z+3.35,2.3,2,.28);riad(s,x,1.6,z+1.15,2.3,4,.28)
        for j in range(3):s.box((x,1.6,z+2.6-j*.33),(2.3,.04,.16),s.mat('#ff8a8a' if i==0 else '#2fd39a',rough=.5,e=.35),.03)
        if i==0:[s.line([(x-1.25,1.52,z+2.6-j*.33),(x+1.25,1.52,z+2.6-j*.33)],.025,s.mat('#c8102e',e=.6)) for j in range(3)]
        s.an('d%d'%i,(x,-.2,0))
    sipk(s,[(-.45,.9,2.5),(0,.75,2.75),(.35,.85,2.55)],'#ffc04d',.07);pl(s,[(-3.7,-.9,'#1f7ae0'),(-2.6,-1.2,'#ffb52e',1.15),(-.6,-1.3,'#c8102e'),(.7,-1.3,'#23b39a'),(2.7,-1.2,'#8b5cf6'),(3.7,-.9,'#3b4a6b')]);kpo(s,'nov2',1.85)
if W=='rus1': # hluk v lavici, predsedajúci zvoní
    s=S('fakticka',**PS);stena(s);z=stupen(s,1.9,2.2,1.0,'#ffc04d',1.6);osoba(s,(1.9,2.3,z),'#23365e',2.7,.2,False);s.box((1.9,1.4,z+.55),(2.7,.7,.12),s.mat('#8d6238',rough=.4,coat=.5),.03);s.box((1.9,1.1,z+.15),(2.6,.1,.8),s.mat('#7a5230',rough=.4,coat=.5),.02);q=spoj(s,[s.cyl((0,0,.3),.42,.55,zl_(s),0,n=40,r2=.2),s.sph((0,0,.58),.2,zl_(s),n=20),s.cyl((0,0,.95),.08,.6,s.mat('#5a2f1a',rough=.35,coat=.8),.03,n=18)]);q.location=(.95,1.2,z+.75);q.rotation_euler=(0,-.4,0);[s.line([(.55-.22*j+.0,1.1,z+1.0+.35*j),(.4-.26*j,1.1,z+.75+.1*j),(.5-.26*j,1.1,z+.45-.1*j)],.03,s.mat('#ffc04d',e=2),typ='NURBS') for j in range(3)]
    osoba(s,(-2.4,.9,.55),'#ff6a3c',2.7,.5,False);s.box((-2.4,.9,.28),(1.6,.9,.55),s.mat('#7a5230',rough=.4,coat=.5),.04);megafon(s,(-1.35,.35,2.75),(0,.95,.35),.55);[s.line([(-.6+j*.3,.2,3.6+j*.28),(-.35+j*.34,.2,3.15+j*.12),(-.4+j*.34,.2,2.75-j*.06)],.035,s.mat('#ff6a3c',e=2),typ='NURBS') for j in range(3)]
    publikum(s,2,-1.0,8,1.35,.98,.85);s.point((0,-2.0,4.4),44,(1,.92,.8),.5);kpo(s,'rus1',2.05)
if W=='rus2': # pokuta a jej dvojnásobok, jedna bankovka = sto eur
    s=S('fakticka',**PS);stena(s)
    for i,(x,n,c) in enumerate(((-2.05,20,'#ffc04d'),(2.05,40,'#ff6a5a'))):
        z=stupen(s,x,1.3,.35,c,1.6);g=s.mat('#7fc79a',rough=.6,e=.08);l=s.mat('#d5f0de',rough=.7);[s.box((x+rnd.uniform(-.05,.05),1.3+rnd.uniform(-.05,.05),z+.04+j*.078),(2.2,1.15,.06),g if j%2 else l,.01,rot=(0,0,rnd.uniform(-.05,.05))) for j in range(n)];bankovka(s,(x,1.2,z+n*.078+.45),(-.15,.06*(1-2*i),0),1.15);s.an('t%d'%i,(x,1.2,z+n*.078+1.15));s.an('d%d'%i,(x,-.35,0))
    pl(s,[(-3.8,-.9,'#1f7ae0'),(-.6,-1.2,'#c8102e'),(.6,-1.3,'#23b39a'),(3.8,-.9,'#ffb52e')],1.6);kpo(s,'rus2',2.0)
if W=='zml1': # zmluva zamknutá, kľúčom je zverejnenie na webe
    s=S('fakticka',**PS);stena(s);z=stupen(s,-1.75,1.6,.4,'#ffc04d',1.75);dosk(s,-1.75,1.7,z+2.0,2.9,3.8);s.box((-1.75,1.6,z+3.45),(2.5,.05,.55),s.mat('#24365c',rough=.5),.02);napis(s,'ZMLUVA',(-1.75,1.55,z+3.45),.42,s.mat('#ffffff',e=.6));riad(s,-1.75,1.6,z+2.85,2.3,4,.26);s.line([(-2.8+j*.09,1.58,z+.75+.13*math.sin(j*1.9)*math.cos(j*.7)) for j in range(13)],.025,s.mat('#1f4fc0',e=.3),typ='NURBS');s.line([(-1.5+j*.09,1.58,z+.75+.12*math.sin(j*1.5+1)) for j in range(11)],.025,s.mat('#c8102e',e=.3),typ='NURBS')
    X,Y,Z=-1.75,.75,z+1.75;s.box((X,Y,Z),(1.35,.4,1.1),zl_(s),.12);s.line([(X-.42,Y,Z+.5),(X-.42,Y,Z+.95),(X-.2,Y,Z+1.25),(X+.2,Y,Z+1.25),(X+.42,Y,Z+.95),(X+.42,Y,Z+.5)],.1,s.mat('#d5dbe3',metal=.9,rough=.18),typ='NURBS');s.cyl((X,Y-.22,Z+.08),.14,.05,s.mat('#1b2744'),0,RX,24);s.box((X,Y-.22,Z-.16),(.1,.05,.36),s.mat('#1b2744'),.02)
    obrazovka(s,2.0,1.7,2.65,3.0,2.1);s.cyl((2.0,1.75,.8),.12,1.3,s.mat('#aeb9cc',metal=.8),n=16);s.cyl((2.0,1.6,.08),.8,.16,s.mat('#aeb9cc',metal=.8),.03,n=40);s.box((2.0,1.55,3.45),(2.8,.03,.25),s.mat('#e9f2ff',e=.5));zakon3(s,(1.35,1.5,2.5),.52,'#24365c','ZMLUVA',.36,(0,0,0));sipk(s,[(2.75,1.5,1.85),(2.75,1.5,2.75)],'#2dffa6',.07,typ='POLY');pl(s,[(-3.8,-.8,'#1f7ae0'),(-.4,-1.0,'#c8102e',1.8),(.6,-1.3,'#ffb52e',1.2),(3.7,-.8,'#23b39a')],1.7);kpo(s,'zml1',1.95)
if W=='zml2': # podpis, zverejnenie, deň potom
    s=S('fakticka',**PS);stena(s)
    for i,(x,c) in enumerate(((-2.8,'#5f8dff'),(0,'#ffc04d'),(2.8,'#2dffa6'))):
        z=stupen(s,x,1.5,.4,c,1.25);s.an('d%d'%i,(x,-.2,0));dosk(s,x,1.6,z+1.45,2.1,2.4);s.box((x,1.5,z+2.4),(2.1,.06,.5),s.mat(('#1f4fc0','#c97a12','#12a06e')[i],rough=.5,e=.2),.02);[s.tor((x+q*.55,1.5,z+2.68),.09,.025,s.mat('#d5dbe3',metal=.8),(0,M2,0)) for q in(-1,1)]
        if i==0:s.line([(x-.7+j*.12,1.48,z+1.0+.16*math.sin(j*1.8)*math.cos(j*.6)) for j in range(13)],.035,s.mat('#1f4fc0',e=.4),typ='NURBS');pero(s,(x+.5,1.0,z+1.0),(.2,.55,0),.55,'#c8102e')
        elif i==1:g=s.mat('#1f7ae0',rough=.3,e=.3);li=s.mat('#cfe2ff',e=.8);s.sph((x,1.35,z+1.2),.68,g,(1,.5,1),40);[s.tor((x,1.35,z+1.2),.69,.014,li,(M2,0,0))];[(lambda o:setattr(o,'scale',(k,.5,1)))(s.tor((x,1.35,z+1.2),.69,.02,li,RX)) for k in(.45,.95)];[s.line([(x-.69*math.cos(a),1.0,z+1.2+.69*math.sin(a)),(x+.69*math.cos(a),1.0,z+1.2+.69*math.sin(a))],.012,li) for a in(-.6,0,.6)]
        else:napis(s,'+1',(x-.0,1.48,z+1.55),.95,s.mat('#12a06e',e=.2),h=.03);fajka(s,x,1.45,z+.75,1.0,'#12a06e',.6)
    [sipk(s,[(x-.3,.7,2.0),(x,.6,2.12),(x+.25,.7,2.02)],'#ffffff',.05,1.2) for x in(-1.4,1.4)];pl(s,[(-3.8,-.9,'#1f7ae0'),(-1.4,-1.2,'#c8102e'),(1.4,-1.2,'#23b39a'),(3.8,-.9,'#ffb52e')],1.55);kpo(s,'zml2',1.75)
if W=='okr1': # mesto rozdelené na farebné okrsky
    s=S('fakticka',**PS);s.floor(0,(.006,.01,.022),.3);s.lights(.7,9);s.area((-5,-9,9),(0,1,0),5,780,(1,.93,.82),True);D=domy(s);C=['#2f5fd0','#c98a1c','#1f8f6d','#b0432f','#6a4fc0','#b8407a'];n=0
    for r in range(2):
        for c in range(3):
            X=(c-1)*2.85+(.25 if r else 0);Y=.1+r*2.9;w,h=2.65,2.6;s.box((X,Y,.1),(w,h,.2),s.mat(C[(c+r*4)%6],rough=.6,e=.1),.08);[s.copy(D[(j*3+c+r)%4],(X+a,Y+b,.2),(0,0,rnd.choice((0,.2,-.2))),(.78,)*3) for j,(a,b) in enumerate(((-.8,.75),(0,.85),(.82,.7),(-.9,-.35),(.92,-.4)))];urna(s,X,Y-.35,.2,.52,4);n+=1
    [lampa6(s,(c-1)*2.85+1.42,-1.3,0,1.1) for c in(0,1)];P_(s,[(-3.4,-2.2,'#1f7ae0'),(-2.3,-2.5,'#ffb52e',1.1),(-.6,-2.3,'#c8102e'),(.7,-2.5,'#23b39a'),(2.2,-2.3,'#8b5cf6'),(3.3,-2.4,'#3b4a6b')],1.35);s.point((0,-3,5),46,(1,.88,.66),.5);s.cam((0,-13.6,9.6),(0,.9,.75),44);kon(s,'okr1')
if W=='okr2': # presne tisíc postáv okolo schránky
    s=S('fakticka',**PS);s.floor(0,(.006,.01,.022),.3);s.lights(.7,9);s.area((0,-9,9),(0,1,0),5,820,(1,.93,.82),True);z=stupen(s,0,1.4,.7,'#ffc04d',1.35);urna(s,0,1.4,z,1.15,12);s.point((0,-.2,3.4),40,(1,.88,.6),.4);n=0;r=1.75;K=[]
    while n<1000:
        m=min(int(2*math.pi*r/.235),1000-n)
        for i in range(m):a=2*math.pi*i/m+r*3;K.append((r*math.cos(a),1.4+r*.86*math.sin(a),a))
        n+=m;r+=.215
    for i,(x,y,a) in enumerate(K):osoba(s,(x+rnd.uniform(-.03,.03),y+rnd.uniform(-.03,.03),0),(LUD+OBL)[(i*5+int(a*9))%13],.42,a-M2,False)
    print('postáv',len(K),'polomer',r);s.an('t',(0,1.4,3.4));s.cam((0,-13.2,11.6),(0,.95,.5),42);kon(s,'okr2')
if W=='zen1': # sála, 34 žien zlatou, 115 mužov modrou, jedno kreslo prázdne
    s=S('fakticka',**PS);s.floor(0,(.006,.01,.022),.3);s.lights(.7,9);s.area((0,-9,9),(0,2,.5),5,860,(1,.93,.82),True);I=list(range(150));random.Random(9).shuffle(I);Z=set(I[:34]);pr=I[-1];C=['#ffc04d','#ffd06a'];M=['#3f6fd0','#355fb8','#4a7ae0'];k=sala(s,lambda i:C[i%2] if i in Z else M[i%3],lambda i:i!=pr);print('sedí',k,'žien',len(Z));assert k==149
    s.box((0,6.1,6),(40,.3,14),s.mat('#16264a',rough=.6));[s.box((i*.9,5.93,6),(.06,.06,14),s.mat('#2a4078',rough=.5)) for i in range(-9,10)];znak(s,0,5.8,3.9,.62);[(zastava(s,x,5.4,3.9),s.point((x,4.4,3.0),40,(1,.78,.42),.4)) for x in(-3.6,2.7)];s.cam((0,-12.4,9.8),(0,2.15,.95),42.5);kon(s,'zen1')
if W=='zen2': # 34 a 115 postáv v dvoch zástupoch
    s=S('fakticka',**PS);studio(s,.9,950);n=0
    for X,k,w,c,t in((-2.6,34,7,('#ffc04d','#ffd06a','#f0a92e'),'z'),(1.45,115,13,('#3f6fd0','#355fb8','#4a7ae0'),'m')):
        r=-(-k//w);b=w*.36+.3;s.box((X,1.35-0*.2,.1),(b,r*.42+.7 if t=='m' else 9*.42+.7,.2),s.mat('#14233f',rough=.35,coat=.5),.05);s.box((X,1.35-(9*.42+.7)/2-.02,.14),(b,.03,.05),s.mat(c[0],e=1.8))
        for i in range(k):a,q=i%w,i//w;m=min(w,k-q*w);osoba(s,(X+(a-(m-1)/2)*.36,-.35+q*.42,.2),c[i%3],.92,rnd.uniform(-.2,.2),False);n+=1
        s.an(t,(X,-.9,0));s.an(t+'t',(X,-.35+(r-1)*.42,1.35))
    print('postáv',n);s.point((0,-2.6,4.4),44,(1,.92,.8),.5);s.cam((0,-13.4,7.2),(0,.7,1.2),44);kon(s,'zen2')
def pis(s,t,x,y,z,v,c,rz=0):
    k=s.box((x,y,z),(v*1.25,v*.8,v*1.25),s.mat(c,rough=.35,coat=.6,e=.14),.1,rot=(0,0,rz));o=napis(s,t,(x,y-v*.42,z-v*.03),v*.92,s.mat('#0e1730' if c in('#ffc04d','#49d9b4') else '#ffffff',e=.3),h=.03);return k
if W=='jaz1': # ústava a kocky s písmenami, ktoré majú dĺžne a mäkčene
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.9,.4,'#ffc04d',2.0);kniha(s,(0,1.9,z+.0+1.75),2.35,(M2-.12,0,0));L='ĽŠČŤŽÝÁÔ'
    for i,(x,y,zz) in enumerate(((-3.2,1.5,.62),(-3.3,1.5,1.86),(-2.35,.4,.5),(3.2,1.5,.62),(3.3,1.5,1.86),(2.35,.4,.5),(-3.1,1.5,3.1),(3.1,1.5,3.1))):pis(s,L[i],x,y,zz,(.95,.95,.78)[i%3],JAS[i%6],0)
    pl(s,[(-1.6,-1.0,'#1f7ae0'),(-.6,-1.3,'#ffb52e',1.2),(.5,-1.2,'#c8102e'),(1.5,-1.0,'#23b39a')],1.7);kpo(s,'jaz1',1.95)
if W=='jaz2': # úrad, tabuľa a dokument v štátnom jazyku
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);u=urad(s,'#f1ede2','#24365c',2.1);u.location=(0,2.9,.05);u.scale=(1.9,1.6,1.75);s.point((0,.6,2.2),45,(1,.82,.5),.5)
    for i,(x,z,t,c) in enumerate(((-2.75,3.3,'Dobrý deň','#ffc04d'),(2.75,3.3,'Ďakujem','#49d9b4'))):bubl(s,x,.2,z,2.5,1.0,c,.3);napis(s,t,(x,.06,z),.46,s.mat('#0e1730'),h=.02)
    osoba(s,(-2.6,-.4,.05),'#1f7ae0',2.1,-.3,False);osoba(s,(2.0,-.4,.05),'#23365e',2.1,.3,False);zakon3(s,(.0,-.3,1.05),.6,'#1f4fc0','ŽIADOSŤ',.34);P_(s,[(-3.7,-1.3,'#23b39a'),(-1.3,-1.6,'#ffb52e',1.2),(1.0,-1.6,'#c8102e'),(3.5,-1.3,'#8b5cf6')],1.55,.05);s.point((0,-2.8,4.2),40,(1,.92,.8),.5);kpo(s,'jaz2',2.0,.5)
if W=='hla1': # obálka s hlasom, z nej eurá
    s=S('fakticka',**PS);stena(s);z=stupen(s,-1.7,1.5,.4,'#5f8dff',1.7);urna(s,-1.7,1.5,z,1.6,14);obalka(s,(-1.7,1.45,z+3.15),(M2-.1,0,.1),2.6,e=.15);sipk(s,[(-.7,.9,3.7),(.2,.7,4.15),(1.1,.8,3.9)],'#2dffa6',.075);z=stupen(s,1.95,1.5,.4,'#ffc04d',1.6);euro(s,1.95,1.4,z+1.75,1.6);s.point((1.95,-.4,3),26,(1,.85,.5),.4)
    pl(s,[(-3.7,-.7,'#1f7ae0',1.8),(-2.4,-1.2,'#ffb52e',1.2),(-.8,-1.2,'#23b39a'),(.6,-1.3,'#c8102e'),(3.6,-.8,'#8b5cf6',1.8)]);kpo(s,'hla1',2.05)
if W=='hla2': # hranica 3 %: pod ňou nič, nad ňou mince
    s=S('fakticka',**PS);studio(s,.9,950);m=minca(s,R=.42);schovaj(m)
    for i,(x,h,c) in enumerate(((-2.75,1.35,'#5a6f9c'),(0,2.7,'#49d9b4'),(2.75,3.5,'#5f8dff'))):
        s.box((x-.45,1.4,h/2),(1.05,1.05,h),s.mat(c,rough=.35,coat=.6,e=.12),.06);obalka(s,(x-.45,1.3,h+.32),(M2-.1,0,0),1.4,e=.12);s.an('d%d'%i,(x,-.1,0))
        if i:[stlp(s,m,x+.62,1.15-q*.0+.0,.0,(0,14,20)[i]) for q in(0,)]
        else:krizik(s,x+.65,1.1,.7,1.3)
    s.line([(-4.1,.75,1.95),(4.1,.75,1.95)],.035,s.mat('#ff5a5a',e=2.4));s.an('h',(-3.6,.75,1.95));pl(s,[(-3.9,-1.0,'#1f7ae0'),(-1.4,-1.2,'#c8102e'),(1.4,-1.2,'#23b39a'),(3.9,-1.0,'#ffb52e')],1.5);kpo(s,'hla2',1.8)
if W=='uct1': # účtovná kniha, lupa a zvedaví ľudia
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.6,.4,'#49d9b4',2.7);dosk(s,-1.05,1.75,z+1.9,2.1,3.6);dosk(s,1.05,1.75,z+1.9,2.1,3.6);s.box((0,1.85,z+1.9),(4.5,.12,3.85),s.mat('#1f6a5a',rough=.4,coat=.5),.05)
    for q,c in((-1,'#12a06e'),(1,'#c8102e')):s.box((q*1.05,1.64,z+3.35),(1.75,.04,.38),s.mat(c,rough=.5,e=.15),.02);napis(s,('PRÍJMY' if q<0 else 'VÝDAVKY'),(q*1.05,1.6,z+3.35),.26,s.mat('#ffffff',e=.6));[(s.box((q*1.05-.3,1.64,z+2.9-j*.3),(1.0-.25*(j%3==2),.03,.08),s.mat('#9aabcc')),s.box((q*1.05+.62,1.64,z+2.9-j*.3),(.4,.03,.1),s.mat(c,e=.1))) for j in range(8)]
    lupa(s,1.35,.7,z+1.75,1.25,-.6);euro(s,-3.35,1.0,.95,.75);euro(s,-3.0,.4,.55,.5);pl(s,[(-3.7,-1.0,'#1f7ae0'),(-2.4,-1.2,'#ffb52e',1.2),(-1.2,-1.3,'#23b39a',1.7),(.2,-1.4,'#8b5cf6'),(3.4,-.6,'#c8102e',2.0)]);kpo(s,'uct1',1.95)
if W=='uct2': # 30. apríl a 31. júl
    s=S('fakticka',**PS);stena(s)
    for x,mm,d,c,n,sv in((-1.95,'APRÍL','30','#1f8f6d','a','#49d9b4'),(1.95,'JÚL','31','#c97a12','b','#ffc04d')):z=stupen(s,x,1.5,.4,sv,1.75);listd(s,x,1.5,z,c,mm,d,'najneskôr',2.3);s.an(n,(x,-.2,0));s.point((x,-.4,3.4),20,(1,.92,.8),.3)
    sipk(s,[(-.7,.7,1.9),(0,.4,2.25),(.6,.6,1.98)],'#2dffa6',.06);pl(s,[(-3.7,-.8,'#1f7ae0'),(-2.6,-1.1,'#c8102e'),(0,-1.4,'#ffb52e',1.2),(2.6,-1.1,'#23b39a'),(3.7,-.8,'#8b5cf6')],1.6);kpo(s,'uct2',1.7)
if W=='knz1': # zákon a jeho novely sa skladajú do jedného textu
    s=S('fakticka',**PS);stena(s);zakon3(s,(-2.75,2.2,3.35),.72,'#c8102e','ZÁKON',.36,(0,-.12,0))
    for i,(x,zz,c,r) in enumerate(((-3.35,1.45,'#ff6fa5',.15),(-2.2,1.2,'#5f8dff',-.12),(-1.35,2.55,'#a98bff',.1))):zakon3(s,(x,1.4-.2*i,zz),.52,c,'NOVELA',.32,(0,r,0))
    sipk(s,[(-.75,.9,2.7),(-.2,.75,2.95),(.3,.9,2.75)],'#2dffa6',.085);z=stupen(s,1.95,1.6,.4,'#2dffa6',1.85);dosk(s,1.95,1.7,z+2.1,3.0,4.0);s.box((1.95,1.6,z+3.7),(2.65,.05,.55),s.mat('#12a06e',rough=.5,e=.15),.02);napis(s,'ÚPLNÉ ZNENIE',(1.95,1.55,z+3.7),.3,s.mat('#ffffff',e=.6));C=['#9aabcc','#9aabcc','#ff6fa5','#9aabcc','#5f8dff','#9aabcc','#a98bff','#9aabcc','#9aabcc'];[s.box((1.95-.15*(j%4==3),1.6,z+3.1-j*.31),(2.4-.3*(j%4==3),.03,.1),s.mat(c,rough=.7,e=.0 if c=='#9aabcc' else .5)) for j,c in enumerate(C)]
    pl(s,[(-3.7,-.8,'#1f7ae0'),(-2.6,-1.1,'#ffb52e',1.2),(-1.3,-1.2,'#c8102e'),(.2,-1.2,'#23b39a',1.7),(3.7,-.8,'#8b5cf6',1.7)]);kpo(s,'knz1',2.05)
if W=='knz2': # to isté znenie k zvolenému dňu
    s=S('fakticka',**PS);stena(s);obrazovka(s,0,2.0,3.0,5.6,3.5);s.cyl((0,2.05,.75),.16,1.2,s.mat('#aeb9cc',metal=.8),n=20);s.cyl((0,1.8,.08),1.2,.16,s.mat('#aeb9cc',metal=.8),.03,n=50);s.line([(-2.3,1.82,4.25),(2.3,1.82,4.25)],.04,s.mat('#5f8dff',e=1.4))
    for i in range(5):x=-2.0+i*1.0;g=i==3;s.sph((x,1.8,4.25),.2 if g else .13,s.mat('#2dffa6' if g else '#cfe2ff',e=2 if g else .9),n=20)
    zakon3(s,(1.0,1.75,2.6),.85,'#12a06e','ZNENIE',.36,(0,0,0));zakon3(s,(-.55,1.8,2.45),.6,'#5a6f9c','ZNENIE',.36,(0,0,0));zakon3(s,(-1.8,1.85,2.4),.5,'#3b4a6b','ZNENIE',.36,(0,0,0));sipk(s,[(1.0,1.75,4.0),(1.0,1.75,3.98)],'#2dffa6',.02,typ='POLY')
    pl(s,[(-3.6,-.6,'#1f7ae0',1.9),(-2.4,-1.0,'#c8102e',1.7),(-1.1,-1.3,'#ffb52e',1.2),(.4,-1.3,'#23b39a',1.65),(2.0,-1.1,'#3b4a6b',1.7),(3.4,-.6,'#8b5cf6',1.9)]);kpo(s,'knz2',2.0)
def billb(s,x,y,w,h,z0):
    kv=s.mat('#8794a8',metal=.7,rough=.35);[s.cyl((x+q*w*.32,y+.1,z0/2),.09,z0,kv,n=16) for q in(-1,1)];s.box((x,y,z0+h/2),(w+.25,.2,h+.25),s.mat('#24365c',rough=.4,coat=.5),.05);s.box((x,y-.12,z0+h/2),(w,.04,h),s.mat('#f8faff',rough=.6,e=.12));[s.point((x+q*w*.3,y-1.0,z0+h+.4),12,(1,.92,.75),.2) for q in(-1,1)];[s.line([(x+q*w*.3,y-.1,z0+h+.12),(x+q*w*.3,y-.8,z0+h+.5)],.03,kv) for q in(-1,1)];return z0+h/2
if W=='bil1': # bilbord pri ceste, dolu malým píše, kto platí
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);z=billb(s,0,2.2,6.4,2.9,1.5);osoba(s,(-2.0,2.0,z-1.3),'#5a6f9c',2.6,0,False);[s.box((1.0,2.05,z+.75-j*.5),(3.2-.6*j,.03,.3),s.mat(('#1f4fc0','#1f4fc0','#ffc04d')[j],rough=.5,e=.1),.03) for j in range(3)];s.box((.0,2.05,z-1.27),(6.2,.03,.26),s.mat('#e2e8f4',rough=.6));[s.box((-2.2+j*1.1,2.02,z-1.27),(.9,.02,.08),s.mat('#7a88a8')) for j in range(5)];s.tor((1.8,1.9,z-1.27),.6,.045,s.mat('#ff4d5e',e=2.4),RX)
    c=auto(s,'#ff8a3c');c.location=(-2.9,-1.4,.05);c.rotation_euler=(0,0,1.2);P_(s,[(.0,-1.2,'#c8102e'),(1.0,-1.5,'#ffb52e',1.2),(2.1,-1.1,'#23b39a'),(3.4,-1.4,'#1f7ae0')],1.7,.05);s.point((0,-2.8,4.2),40,(1,.92,.8),.5);kpo(s,'bil1',2.0,.5)
if W=='bil2': # štítok zblízka pod lupou
    s=S('fakticka',**PS);stena(s);dosk(s,-.2,2.0,2.7,7.0,2.9,'#f4f7fd',.08);[(s.box((-2.4,1.9,z),(1.9,.05,.6),s.mat(c,rough=.5,e=.2),.04),napis(s,t,(-2.4,1.85,z),.27,s.mat('#ffffff',e=.5)),riad(s,.9,1.9,z+.13,3.6,2,.27,'#6a7894',.11)) for z,t,c in((3.35,'OBJEDNÁVATEĽ','#1f4fc0'),(2.1,'DODÁVATEĽ','#c97a12'))];lupa(s,2.2,.9,2.55,1.35,-.7);[s.cyl((x,2.05,.65),.09,1.3,s.mat('#8794a8',metal=.7),n=14) for x in(-3,2.6)]
    pl(s,[(-3.6,-.8,'#1f7ae0',1.8),(-2.4,-1.1,'#ffb52e',1.2),(-1.2,-1.2,'#c8102e'),(.2,-1.3,'#23b39a'),(1.6,-1.2,'#8b5cf6')]);kpo(s,'bil2',1.75)
if W=='ple1': # dvaja za plentou
    s=S('fakticka',**{**PS,'bg':(.006,.012,.03)});izba(s,'#2f5591','#6d7c96');zas=s.mat('#e8edf6',rough=.7);mod=s.mat('#1f4fc0',rough=.6);s.box((-.4,2.6,2.1),(4.2,.1,3.4),zas,.02);s.box((-.4,2.55,3.75),(4.2,.08,.32),mod,.02);[s.box((-.4+q*2.1,1.7,2.1),(.1,1.8,3.4),zas,.02) for q in(-1,1)];s.box((-.4,1.9,1.35),(3.6,1.0,.12),s.mat('#c08a4f',rough=.5),.03);[s.box((-.4+q*.8,1.85,1.43),(.8,.55,.03),s.mat('#fbfcff',rough=.7,e=.1),0,rot=(0,0,q*.08)) for q in(-1,1)];s.point((-.4,.8,3.6),26,(1,.92,.78),.4)
    osoba(s,(-1.15,.95,0),'#a98bff',2.7,math.pi-.12,False);osoba(s,(.35,.95,0),'#23b39a',2.7,math.pi+.3,False);barle(s,(-2.05,.6,0),1.15);urna(s,3.0,.6,.05,1.0,7);osoba(s,(3.4,1.7,0),'#f3f6fa',2.3,.2,False);P_(s,[(-3.5,-.9,'#1f7ae0'),(1.9,-1.0,'#ffb52e'),(3.5,-1.2,'#c8102e')],1.7);s.point((0,-2.4,4),36,(1,.92,.8),.5);kpo(s,'ple1',1.95)
if W=='ple2': # čítanie, písanie, zdravotné postihnutie
    s=S('fakticka',**PS);stena(s);T=[(x,stupen(s,x,1.4,.45,c,1.25)) for x,c in((-2.8,'#5f8dff'),(0,'#ffc04d'),(2.8,'#49d9b4'))];x,z=T[0];k=kniha(s,(x,1.5,z+.75),1.15,(.75,0,0),True);okuliare(s,(x,.7,z+2.15),1.65,'#5f8dff');x,z=T[1];dosk(s,x,1.5,z+1.15,1.7,2.1);riad(s,x,1.4,z+1.85,1.3,3,.25);s.line([(x-.55+j*.09,1.38,z+.7+.1*math.sin(j*1.8)) for j in range(12)],.025,s.mat('#1f4fc0',e=.4),typ='NURBS');pero(s,(x+.45,.95,z+.75),(.2,.5,0),.65);x,z=T[2];v=vozik(s,(x,1.3,z),1.45,.35)
    for i in range(3):s.an('d%d'%i,(T[i][0],-.2,0))
    pl(s,[(-3.9,-.8,'#1f7ae0'),(-1.4,-1.1,'#c8102e'),(1.4,-1.1,'#23b39a'),(3.9,-.8,'#ffb52e')],1.55);kpo(s,'ple2',1.75)
if W=='poz1': # pozorovateľ s ďalekohľadom vo volebnej miestnosti
    s=S('fakticka',**{**PS,'bg':(.006,.012,.03)});izba(s,'#2f5591','#6d7c96');[plenta(s,x,2.7,1.05) for x in(-2.9,-.8)];stol(s,-1.7,.9,4.0,1.0);[osoba(s,(x,1.55,0),'#f3f6fa',2.1,0,False) for x in(-2.9,-1.7,-.5)];[s.box((x,.85,1.03),(.65,.45,.03),s.mat('#fbfcff',rough=.7)) for x in(-2.8,-1.6,-.5)];z=stupen(s,2.4,1.2,.5,'#ffc04d',1.35);osoba(s,(2.4,1.3,z),'#ff8a3c',3.0,-.45,False)
    d=s.mat('#1b2744',rough=.35,coat=.6);[(lambda o:setattr(o,'rotation_euler',(M2,0,-.75)))(s.cyl((1.92+q*.2,.72+q*.15,z+2.32),.17,.6,d,.03,n=28,r2=.12)) for q in(-1,1)];s.box((3.05,.75,z+1.05),(.75,.07,.95),s.mat('#c08a4f',rough=.6),.03,rot=(-.15,0,.1));s.box((3.05,.7,z+1.05),(.62,.05,.8),s.mat('#fbfcff',rough=.7,e=.1),0,rot=(-.15,0,.1));[fajka(s,2.88,.64,z+1.28-j*.24,.28,'#12a06e',.6) for j in range(3)]
    urna(s,.35,-.2,.05,.95,8);P_(s,[(-3.6,-.9,'#1f7ae0'),(-2.5,-1.1,'#c8102e'),(-1.2,-1.2,'#ffb52e',1.65),(1.5,-1.3,'#8b5cf6')],1.65);s.point((.5,-2.2,4.2),40,(1,.92,.8),.5);kpo(s,'poz1',1.95)
if W=='poz2': # sčítanie obálok, za šnúrou sa pozerajú ľudia
    s=S('fakticka',**{**PS,'bg':(.006,.012,.03)});izba(s,'#24457a','#5f6f8c');stol(s,0,1.4,6.6,1.5);[osoba(s,(x,2.5,0),'#f3f6fa',2.3,0,False) for x in(-2.5,-.85,.85,2.5)]
    for x,n in((-2.4,11),(-1.3,17),(-.2,8),(.9,14),(2.0,6)):[obalka(s,(x+rnd.uniform(-.05,.05),1.2+rnd.uniform(-.05,.05),1.04+j*.045),(0,0,rnd.uniform(-.2,.2)),1.25,e=.08) for j in range(n)]
    urna(s,3.0,.2,.05,.8,0);zl=zl_(s);op=s.mat('#c8102e',rough=.6)
    for i,x in enumerate((-3.6,-1.8,0,1.8)):s.cyl((x,-.35,.6),.05,1.2,zl,n=14);s.sph((x,-.35,1.22),.1,zl,n=14);s.cyl((x,-.35,.04),.25,.08,zl,.01,n=24);i<3 and s.line([(x+1.8*t/10,-.35,1.08-.3*math.sin(math.pi*t/10)) for t in range(11)],.05,op)
    P_(s,[(-3.2,-1.1,'#ff8a3c'),(-2.1,-1.3,'#1f7ae0'),(-1.0,-1.1,'#23b39a'),(.2,-1.3,'#8b5cf6'),(1.3,-1.1,'#ffb52e')],1.75);s.point((0,.2,4.2),40,(1,.92,.75),.5);s.point((0,-2.8,4),30,(1,.92,.8),.5);kpo(s,'poz2',1.8)
if W=='zoz1': # dlhý zoznam voličov a lupa
    s=S('fakticka',**PS);stena(s);z=stupen(s,-.4,1.6,.4,'#5f8dff',2.3);dosk(s,-.4,1.8,z+2.25,4.0,4.3);s.box((-.4,1.69,z+3.95),(3.6,.05,.6),s.mat('#1f4fc0',rough=.5),.02);napis(s,'ZOZNAM VOLIČOV',(-.4,1.64,z+3.95),.34,s.mat('#ffffff',e=.6))
    for j in range(8):zz=z+3.35-j*.41;s.cyl((-1.95,1.68,zz),.13,.04,s.mat(LUD[j%8],rough=.5,e=.1),0,RX,24);s.box((-.55-.12*(j%3),1.69,zz),(2.1-.24*(j%3),.03,.11),s.mat('#9aabcc' if j!=4 else '#ffc04d',rough=.7,e=0 if j!=4 else .6));s.box((1.15,1.69,zz),(.5,.03,.11),s.mat('#c9d5e8'))
    lupa(s,.75,.8,z+1.7,1.15,-.65);otaz(s,2.95,1.2,3.6,1.3);pl(s,[(-3.6,-.7,'#c8102e',1.9),(-2.5,-1.1,'#ffb52e',1.2),(-1.3,-1.3,'#23b39a'),(0,-1.3,'#8b5cf6'),(1.3,-1.3,'#3b4a6b'),(3.0,-.4,'#1f7ae0',2.2)]);kpo(s,'zoz1',2.05)
if W=='zoz2': # okienko na úrade, opravu vybavia do troch dní
    s=S('fakticka',**{**PS,'bg':(.006,.012,.03)});izba(s,'#2a5a86','#6a7a92');b=s.mat('#f4f7fc',rough=.4,coat=.4);s.box((-1.2,2.5,3.95),(4.8,.2,.5),s.mat('#1f4fc0',rough=.5,e=.15),.04);napis(s,'OBECNÝ ÚRAD',(-1.2,2.36,3.95),.36,s.mat('#ffffff',e=.8));[s.box((-1.2+q*2.4,2.5,2.0),(.2,.3,3.6),b,.02) for q in(-1,1)];s.box((-1.2,2.0,1.25),(4.8,1.1,.14),s.mat('#c08a4f',rough=.5,coat=.3),.03);s.box((-1.2,1.55,.6),(4.7,.1,1.2),s.mat('#e2e9f5',rough=.6),.02);znak(s,-1.2,1.45,.68,.33);osoba(s,(-1.7,2.35,.3),'#8b5cf6',2.6,0,False);s.box((-.4,1.75,1.55),(.9,.06,.6),s.mat('#1b2744',rough=.4),.03,rot=(-.2,0,.2));s.point((-1.2,.8,3.4),28,(1,.92,.78),.4)
    osoba(s,(-1.4,.4,0),'#ff6a3c',2.3,math.pi,False);z=stupen(s,2.6,1.4,.4,'#2dffa6',1.35);listd(s,2.6,1.4,z,'#12a06e','DO','3','DNÍ',1.85);s.an('d',(2.6,-.2,0));P_(s,[(-3.6,-.7,'#1f7ae0'),(-2.6,-1.1,'#ffb52e',1.2),(.4,-1.1,'#23b39a'),(3.6,-.8,'#c8102e')],1.65);s.point((0,-2.4,4),36,(1,.92,.8),.5);kpo(s,'zoz2',1.85)
