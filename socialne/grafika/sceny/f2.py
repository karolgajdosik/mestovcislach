"""Faktická poznámka, videá na 17. až 31. januára 2027: python3 f2.py <názov> (náhľad PCT=35).
sal sym hod noc spr asi pot kau pia hym ges min kan pok ota dov kon vla sta men pod cas tro dni. Všetky sú vysoké (1080 × 1920)."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('n1')).items() if not k.startswith('__')})
rnd.seed(61);M2=math.pi/2;JAS=['#5f8dff','#ffc04d','#49d9b4','#ff8a6a','#a98bff','#ff6fa5']
def kam_(s,p=(0,-16.8,6.0),na=(0,.4,2.3),l=34):s.cam(p,na,l,shift=(0,.0))
def kon(s,n,g=.45):bez_odleskov();s.render('f2-'+n,g)
def publikum(s,rady,y0,n=8,v=1.5,dx=.95,dy=1.0):
    for r in range(rady):[osoba(s,((c-(n-1)/2)*dx+(r%2)*.18,y0-r*dy,0),LUD[(c*3+r*5)%8] if (c+r)%3==0 else OBL[(c*5+r)%6],v,math.pi+rnd.uniform(-.18,.18),False) for c in range(n)]
def pasik(s,x,y,z,m,k=1):s.box((x,y,z),(.05*k,.05*k,.3*k),m,.02,rot=(rnd.uniform(0,3),rnd.uniform(0,3),0))
def konfety(s,n,y=1,z0=3,z1=8.5,sir=4.6):[pasik(s,rnd.uniform(-sir,sir),y+rnd.uniform(-1.5,1.5),rnd.uniform(z0,z1),s.mat(rnd.choice(JAS),e=.5),rnd.uniform(.35,.6)) for _ in range(n)]
def znak(s,x,y,z,k):
    """Štátny znak ako v januar-2, vŕšky sú za sebou, aby sa neprekrývali v jednej rovine"""
    P=[(-1,1.1),(1,1.1),(1,-.1),(.72,-.72),(0,-1.2),(-.72,-.72),(-1,-.1)];bi=s.mat('#f8fafc',rough=.6,e=.1)
    for q,m,h in((1.12,bi,.0),(1,s.mat('#d0202e',rough=.6,e=.1),.012)):o=s.poly([(a*k*q,b*k*q) for a,b in P],-.012,.012,m);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y-h,z)
    for i,(a,b,r) in enumerate(((-.42,-.62,.32),(.42,-.62,.32),(0,-.58,.44))):s.cyl((x+a*k,y-.03-.004*i,z+b*k),r*k,.02,s.mat('#1f4fc0',rough=.6,e=.1),rot=(math.pi/2,0,0),n=48)
    s.box((x,y-.052,z+.2*k),(.17*k,.02,1.4*k),bi);[s.box((x,y-.056,z+b*k),(w*k,.02,.17*k),bi) for b,w in((.55,.62),(.18,.9))]
if W=='sal': # všetkých 150 kresiel obsadených
    s=S('fakticka',**RS);s.floor(0,(.006,.01,.022),.3);s.lights(.7,9);s.area((0,-9,9),(0,2,.5),5,820,(1,.93,.82),True);print(sala(s,lambda i:(LUD+OBL[:3])[(i*7)%11],lambda i:True))
    zl=s.mat('#ffc04d',e=2.0);s.box((0,6.1,10),(40,.3,24),s.mat('#16264a',rough=.6));[s.box((i*.9,5.93,10),(.06,.06,24),s.mat('#2a4078',rough=.5)) for i in range(-12,13)];s.box((0,5.86,4.35),(4.7,.14,2.0),s.mat('#0a1226',rough=.2,coat=1),.08);s.line([(-2.35,5.76,3.35),(2.35,5.76,3.35),(2.35,5.76,5.35),(-2.35,5.76,5.35)],.035,s.mat('#5f8dff',e=1.6),True)
    ze=s.mat('#2dffa6',e=2.2);[s.sph((-1.96+(j%25)*.1633,5.76,5.02-(j//25)*.265),.05,ze,n=10) for j in range(150)]
    for x in(-3.7,3.7):zastava(s,x,5.5,4.6);s.point((x,4.4,3.6),45,(1,.78,.42),.4)
    s.an('t',(0,5.7,3.2));s.cam((0,-14.2,10.6),(0,2.25,1.45),36.5,shift=(0,.0));kon(s,'sal')
if W=='sym': # múzeum: znak a vlajku vidno, zvyšok je za oponou
    s=S('fakticka',**RS);stena(s);zl=s.mat('#ffc23a',metal=.85,rough=.22,e=.12);bi=s.mat('#eef2fa',rough=.5);z=stupen(s,-2.75,2.6,.7,'#ffc04d',1.25);s.box((-2.75,2.75,z+1.55),(2.0,.16,2.5),zl,.05);s.box((-2.75,2.65,z+1.55),(1.72,.1,2.2),s.mat('#1a2f5c',rough=.7),.02);znak(s,-2.75,2.55,z+1.55,.72);s.point((-2.75,.9,4.2),30,(1,.92,.8),.3)
    zastava(s,-1.1,2.9,5.4);op=[s.mat(c,rough=.75) for c in('#a81c2e','#8e1726','#b9253a')]
    for i in range(24):s.cyl((.75+i*.165,2.2+.13*math.sin(i*1.35),2.95),.13,5.9,op[i%3],n=14)
    s.cyl((2.6,2.15,6.0),.09,4.4,zl,0,(0,M2,0),16);[s.sph((q,2.15,6.0),.17,zl,n=18) for q in(.4,4.8)];napis(s,'?',(2.65,1.85,3.5),2.6,s.mat('#ffd76a',e=1.0),h=.09);s.point((2.6,-.6,4.0),34,(1,.85,.6),.4)
    for i,x in enumerate((-3.9,-2.3,-.7,.9,2.5,4.1)):s.cyl((x,-.1,.55),.05,1.1,zl,n=14);s.cyl((x,-.1,.04),.22,.08,zl,.01,n=24);s.sph((x,-.1,1.13),.09,zl,n=14);i<5 and s.line([(x+1.6*t/10,-.1,.98-.28*math.sin(math.pi*t/10)) for t in range(11)],.045,op[0])
    for x,y,c,v,o in((-3.3,-1.5,'#1f7ae0',1.75,-.2),(-2.35,-1.7,'#ffb52e',1.25,-.1),(.2,-1.6,'#23b39a',1.7,.1),(1.5,-1.5,'#8b5cf6',1.75,-.25),(2.45,-1.8,'#ff6a3c',1.2,-.1),(3.4,-1.5,'#c8102e',1.7,.15)):osoba(s,(x,y,0),c,v,math.pi+o,False)
    kam_(s);kon(s,'sym')
if W=='hod': # volebná miestnosť, hodiny bez ručičiek
    s=S('fakticka',**R,bg=(.006,.012,.03));izba(s,'#2f5591','#6d7c96');bi=s.mat('#f4f7fc',rough=.5);X,Z=0,5.0
    s.cyl((X,2.6,Z),1.42,.2,s.mat('#7a5230',rough=.35,coat=.6),.04,(M2,0,0),80);s.cyl((X,2.5,Z),1.28,.08,s.mat('#fffaf0',rough=.6,e=.35),0,(M2,0,0),80);s.tor((X,2.45,Z),1.32,.06,s.mat('#ffc04d',metal=.6,rough=.25,e=.3),(M2,0,0))
    for i in range(12):a=i*math.pi/6;q=s.box((X+math.sin(a)*1.12,2.42,Z+math.cos(a)*1.12),(.07,.03,.2),s.mat('#1b2744'));q.rotation_euler=(0,a,0)
    napis(s,'?',(X,2.4,Z),1.35,s.mat('#d0202e',e=.4),h=.04);zas=s.mat('#e8edf6',rough=.7);mod=s.mat('#1f4fc0',rough=.6)
    for q in(-1,1): # zásteny
        for k in range(2):x=q*(2.35+k*1.35);s.box((x,1.7,1.35),(1.2,.07,2.1),zas,.02);s.box((x,1.65,2.32),(1.2,.06,.16),mod,.01);[s.box((x+j*.6,1.35,1.35),(.06,.8,2.1),zas,.02) for j in(-1,1)];[s.cyl((x+j*.55,1.3,.15),.03,.3,s.mat('#c9d3de',metal=.8),n=8) for j in(-1,1)]
    [osoba(s,(x,1.2,0),c,1.7,math.pi,False) for x,c in((-2.35,'#23b39a'),(3.7,'#ff6a3c'))]
    s.cyl((0,-.3,.1),1.5,.2,s.mat('#24365c',rough=.4,coat=.5),.04);schranka(s,0,-.3,.2,1.5,1.15,1.6,'#e9f2ff',.05,.08);[obalka(s,(rnd.uniform(-.35,.35),-.3+rnd.uniform(-.25,.25),.34+i*.07),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.0,e=.1) for i in range(12)];obalka(s,(0,-.3,2.08),(M2,0,0),1.3,e=.15);znak(s,0,-.9,1.0,.26);s.point((0,-2.2,2.6),25,(1,.88,.68),.4)
    for i,(x,y) in enumerate(((-1.35,-1.1),(-2.15,-1.4),(-2.95,-1.75),(-3.75,-2.1),(1.4,-1.1),(2.2,-1.4),(3.0,-1.75),(3.8,-2.1))):osoba(s,(x,y,0),LUD[i],1.6 if i%3 else 1.75,math.pi+(-.75 if x<0 else .75),False)
    kam_(s,na=(0,.4,2.45),l=30);kon(s,'hod')
def sova(s,x,y,z,k):
    h=s.mat('#8a6242',rough=.9);b=s.mat('#e8d3ae',rough=.9);w=s.mat('#ffd23e',e=1.6);c=s.mat('#101420');s.sph((x,y,z),.6*k,h,(.85,.8,1.12),28);s.sph((x,y-.12*k,z-.08*k),.47*k,b,(.85,.86,1.05),24);s.sph((x,y-.04*k,z+.68*k),.44*k,h,(1.12,.92,.88),28)
    for q in(-1,1):s.sph((x+q*.19*k,y-.32*k,z+.72*k),.17*k,b,(1,.5,1),18);s.sph((x+q*.19*k,y-.4*k,z+.72*k),.115*k,w,(1,.5,1),18);s.sph((x+q*.19*k,y-.455*k,z+.72*k),.055*k,c,(1,.5,1),12);s.cyl((x+q*.33*k,y,z+1.07*k),.11*k,.3*k,h,0,(0,q*.35,0),12,.005);o=s.sph((x+q*.5*k,y+.02*k,z-.02*k),.42*k,s.mat('#6f4c32',rough=.9),(.35,.7,1.1),18);o.rotation_euler=(0,-q*.16,0);[s.sph((x+q*.16*k+a*k,y-.32*k,z-.62*k),.06*k,s.mat('#ff9a3c'),n=8) for a in(-.06,.06)]
    s.cyl((x,y-.45*k,z+.62*k),.06*k,.17*k,s.mat('#ff9a3c',rough=.5),0,(math.pi-.35,0,0),12,.004)
if W=='noc': # mesto spí, parlament svieti
    s=S('fakticka',**RN);f=lambda x,y:2.35*math.exp(-((x)**2/16+(y-7)**2/9))+max(0,y-10)**1.3*.3*(1+.28*math.sin(x*.55+1)+.12*math.sin(x*1.3))+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#1d4038');vecer(s,10,.55);s.area((-3,-11,9),(0,0,1.5),5,420,(.75,.85,1),True)
    p=parlament(s);p.location=(0,6.2,f(0,6.2)-.1);p.scale=(1.75,1.35,1.8);s.point((0,3.0,f(0,4)+2.2),32,(1,.78,.42),.5);s.point((0,8,7),40,(1,.8,.5),.5);s.sph((3.0,17,14.2),1.35,s.mat('#fff3cf',e=1.7),n=48);[s.sph((3.0+a,15.75,14.2+b),r,s.mat('#e8d9ac',e=1.1),(1,.2,1),16) for a,b,r in((-.4,.3,.22),(.35,-.2,.3),(.1,.6,.14))]
    P=domy(s);tm=s.mat('#ffffff',e=.5)
    for i,(x,y,r) in enumerate(((-4.1,1.2,.35),(-2.3,.2,.15),(-3.6,-1.7,.3),(-1.2,-1.6,.1),(4.1,1.3,-.35),(2.3,.3,-.15),(1.1,-1.4,-.1),(3.5,-2.6,-.3))):
        s.copy(P[i%4],(x,y,f(x,y)-.02),(0,0,r),(1.25,)*3)
        if i in(1,2,5,6):[napis(s,'z',(x+.25+j*.28,y,f(x,y)+1.75+j*.42),.3+j*.13,tm,(M2,0.2,0),.02) for j in range(3)]
    s.line([(-5.5,-4.6,3.2),(-3.8,-4.7,2.95),(-1.9,-4.6,3.05),(-.7,-4.6,2.75)],.13,s.mat('#4a3426',rough=.9),typ='NURBS');sova(s,-2.1,-4.7,3.85,.98);s.point((-1.2,-7,5),30,(1,.88,.7),.4);[s.sph((x,-4.6+rnd.uniform(-.1,.1),z),.17,s.mat('#2f7a4a',rough=.8),(1.6,.5,.7),10) for x,z in((-3.4,3.2),(-3.0,2.75),(-.95,3.0),(-.6,2.65),(-4.1,3.2))]
    siet(s,[(.35*math.sin(y*.8)+q*(.3+.03*abs(y)),y,f(.35*math.sin(y*.8)+q*.4,y)+.06) for y in np.linspace(-13,4.8,60) for q in(-1,1)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(59)],s.mat('#c9a56a',rough=.9,e=.12),True);les(s,f,lambda x,y:abs(x)>5.3 or y>9.5 or 2.6<y<6 and 3.4<abs(x),420,-16,16,-6,21,(1,2.0),0,ZELE);hviezdy(s,170,18,22,9,21);s.an('p',(0,5,f(0,6)+4.6));s.cam((0,-17,7.0),(0,.6,2.6),33,shift=(0,.0));kon(s,'noc',.6)
if W=='spr': # výbor pošle spravodajcu, v rozprave hovorí druhý
    s=S('fakticka',**RS);stena(s)
    for i,(x,c,b) in enumerate(((-2.35,'#8b9dc8','#7a88a8'),(2.35,'#ffc04d','#23365e'))):
        z=stupen(s,x,2.3,.6+.35*i,c,1.55);recnisko(s,x,1.75,z,1.25,c);osoba(s,(x,2.35,z),b,2.6,0,False);s.box((x,2.6,z+4.2),(1.15,.2,1.15),s.mat(c,rough=.35,coat=.6,e=.35),.28);napis(s,str(i+1),(x,2.46,z+4.2),.85,s.mat('#0e1730'),h=.04);s.an('m%d'%i,(x,.6,.15))
    s.point((2.35,-.4,4.6),45,(1,.88,.6),.4);st=s.mat('#7a5230',rough=.35,coat=.6);s.cyl((0,-2.1,.72),1.75,.12,st,.04,n=80);s.cyl((0,-2.1,.35),.25,.7,st,n=24);s.tor((0,-2.1,.78),1.0,.015,s.mat('#ffc04d',e=.8));sp=spis(s,'#ffc04d',.6);s.copy(sp,(0,-2.1,.95),(-M2+.25,0,0),(1.05,)*3)
    for k in range(9):
        a=2*math.pi*(k+.5)/9;osoba(s,(2.2*math.cos(a),-2.1+1.55*math.sin(a),0),OBL[k%6] if k%4 else '#23b39a',1.4,a-M2,False)
    z=s.mat('#ffc04d',e=1.7);A=[((1-t)**2*0+2*t*(1-t)*-.1+t*t*1.35,(1-t)**2*-2.1+2*t*(1-t)*1.0+t*t*1.4,(1-t)**2*1.75+2*t*(1-t)*4.9+t*t*3.3) for t in np.linspace(0,1,22)];s.line(A[:-1],.06,z);q=s.cyl(A[-1],.22,.5,z,n=20,r2=.005);q.rotation_euler=Vector(np.array(A[-1])-np.array(A[-3])).to_track_quat('Z','Y').to_euler();kam_(s);kon(s,'spr')
if W=='asi': # poslanec zavalený prácou
    s=S('fakticka',**R,bg=(.006,.012,.026));izba(s,'#2a4a86','#6a5a4c');b=s.mat('#f4f7fc',rough=.4,coat=.4);dr=s.mat('#8d6238',rough=.4,coat=.5);d2=s.mat('#7a5230',rough=.4,coat=.5)
    s.box((0,2.55,4.4),(3.6,.1,2.7),s.mat('#0e1c3e',e=.6,rough=.4));p=parlament(s);p.location=(0,2.42,3.15);p.scale=(.72,.06,.72);[s.box((q*1.85,2.35,4.4),(.14,.2,2.9),b) for q in(-1,0,1)];[s.box((0,2.35,z),(3.8,.2,.14),b) for z in(3.0,5.8)];[s.sph((rnd.uniform(-1.7,1.7),2.45,rnd.uniform(4.9,5.65)),.028,s.mat('#ffffff',e=2),n=6) for _ in range(14)]
    for X in(-3.35,3.35): # regály so šanónmi
        [s.box((X,2.3,.3+r*1.25),(2.3,.75,.09),d2,.01) for r in range(5)];[s.box((X+q*1.15,2.3,2.8),(.09,.75,5.2),d2,.01) for q in(-1,1)]
        for r in range(4):
            x=X-1.02
            while x<X+.95:w=rnd.uniform(.17,.24);h=rnd.uniform(.78,.95);s.box((x+w/2,2.15,.35+r*1.25+h/2),(w-.02,.55,h),s.mat(rnd.choice(JAS+['#e8efff','#3b4a6b']),rough=.5),.015,rot=(0,rnd.choice((0,0,0,.08)),0));x+=w
    s.box((0,-.4,1.12),(6.2,1.9,.16),dr,.04);s.box((0,-1.15,.55),(5.8,.12,1.05),d2,.03);[s.box((q*2.8,-.4,.55),(.2,1.7,1.05),d2,.03) for q in(-1,1)];k=kreslo(s,'#7a1f2c');k.location=(0,1.0,0);k.scale=(1.75,)*3;osoba(s,(0,.8,.72),'#1f7ae0',2.35,0,False);pa=s.mat('#fbfcff',rough=.7,e=.06)
    for X,n in((-2.35,30),(-1.45,20),(1.55,26),(2.45,36)):[s.box((X+rnd.uniform(-.06,.06),-.35+rnd.uniform(-.05,.05),1.23+i*.06),(.78,1.0,.045),pa if i%7 else s.mat(rnd.choice(JAS),rough=.6),0,rot=(0,0,rnd.uniform(-.16,.16))) for i in range(n)]
    s.box((0,-.75,1.25),(1.15,.7,.05),s.mat('#aeb9cc',metal=.7,rough=.3),.02);s.box((0,-1.05,1.58),(1.15,.05,.68),s.mat('#aeb9cc',metal=.7,rough=.3),.03,rot=(.2,0,0));znak(s,0,-1.12,1.6,.12)
    for x,y,z,r in((-1.0,-1.9,3.9,.3),(1.2,-1.6,4.35,-.5),(-2.9,-1.8,4.4,.7),(2.9,-1.9,4.5,-.2),(.2,-2.0,4.9,.9)):s.box((x,y,z),(.62,.02,.82),pa,0,rot=(.5*r+.3,r,r*.6));[s.box((x-.02,y-.02,z+.2-j*.12),(.4,.02,.03),s.mat('#8d9bb8'),0,rot=(.5*r+.3,r,r*.6)) for j in range(0)]
    s.box((-.95,-.95,1.27),(.42,.3,.14),s.mat('#c8102e',rough=.3,coat=.8),.04);s.cyl((-.95,-.95,1.42),.07,.62,s.mat('#c8102e',rough=.3,coat=.8),.03,(0,M2,0),16);s.point((0,-3.2,3.6),40,(1,.86,.62),.5);s.point((0,.2,5.6),30,(1,.8,.5),.5);kam_(s,na=(0,.3,2.6));kon(s,'asi')
def ruka(s,x,z,q,c):
    """Veľká dlaň v bielej rukavici, q = -1 ľavá, 1 pravá"""
    m=s.mat('#fbfcff',rough=.45,coat=.3);r=s.mat(c,rough=.5,coat=.3);o=[s.box((0,0,0),(.55,1.35,1.35),m,.26)]
    for i,(y,h) in enumerate(((-.5,.85),(-.17,1.05),(.17,1.0),(.5,.75))):o+=[s.cyl((0,y,.55+h/2),.19,h,m,n=20),s.sph((0,y,.55+h),.19,m,n=18)]
    o+=[s.cyl((-q*.12,-.78,.12),.19,.75,m,0,(.75,0,0),20),s.sph((-q*.12,-1.03,.4),.19,m,n=18),s.cyl((0,0,-.85),.62,.4,m,.12,n=36),s.cyl((0,0,-2.0),.56,2.0,r,.05,n=36),s.tor((0,0,-1.05),.58,.06,s.mat('#ffc23a',metal=.8,rough=.25,e=.15))]
    e=spoj(s,o);e.location=(x,1.2,z);e.rotation_euler=(0,-q*.3,-q*.28);return e
if W=='pot': # potlesk
    s=S('fakticka',**RS);stena(s);s.area((-4,-9,8),(0,1,4),4,420,(1,.9,.75),True);ruka(s,-1.15,4.15,-1,'#23365e');ruka(s,1.15,4.15,1,'#c8102e');zl=s.mat('#ffc04d',e=1.8)
    for i in range(15):a=math.pi*(-.06+1.12*i/14);r0,r1=(2.75,3.5) if i%2 else (2.85,3.95);X=lambda r:(r*1.02*math.cos(a),1.6,4.75+r*.88*math.sin(a));s.line([X(r0),X(r1)],.06,zl if i%2 else s.mat('#5f8dff',e=1.6))
    konfety(s,70,.4,1.6,8.3);s.point((0,-1.5,5.0),40,(1,.85,.6),.5)
    for r in range(3):
        y=-1.0-r*1.1
        for c in range(9):osoba(s,((c-4)*.98+(r%2)*.2,y,0),LUD[(c*3+r*5)%8] if (c+r)%2 else OBL[(c*5+r)%6],1.45,math.pi+rnd.uniform(-.2,.2),False)
    s.an('r',(0,1,2.0));kam_(s,na=(0,.4,2.6),l=30);kon(s,'pot',.5)
def prasiatko(s,k=1):
    m=s.mat('#ff9db8',rough=.3,coat=.8);t=s.mat('#f27a9c',rough=.4,coat=.5);c=s.mat('#1a1420');o=[s.sph((0,0,0),1.35,m,(1.15,.95,.95),48),s.cyl((-.55,-1.18,-.02),.42,.4,t,.06,(M2,0,-.32),36)]
    o+=[s.cyl((a,b,-1.15),.27,.65,t,.05,n=24) for a in(-.7,.7) for b in(-.5,.5)]+[s.cyl((-.98+q*.42,-.72,1.02-.06*abs(q)),.26,.5,t,0,(.25,q*.35,0),18,.02) for q in(0,2)]
    o+=[s.sph((-.86+q*.75,-1.02+.13*q,.38),.105,c,n=16) for q in(0,1)]+[s.sph((-.65+q*.22,-1.4+.06*q,.0),.06,s.mat('#c45578'),n=10) for q in(0,1)]+[s.box((.15,0,1.27),(.7,.13,.06),s.mat('#7a2f48'),.02)];o.append(s.tor((1.55,.3,.15),.17,.06,t,(M2,0,0)));e=spoj(s,o);e.scale=(k,)*3;return e
if W=='kau': # prasiatko s kauciou, vedľa volebná schránka
    s=S('fakticka',**RS);studio(s,.9,820);m=minca(s);schovaj(m);z=stupen(s,-1.35,.6,.5,'#ffc04d',2.35);p=prasiatko(s,1.35);p.location=(-1.35,.6,z+1.95);s.copy(m,(-1.15,.6,z+4.15),(M2,0,.0),(3.1,)*3);[s.copy(m,(-1.15+a,.5,z+4.95+b),(M2+.4,c,.5),(2.4,)*3) for a,b,c in((.75,.35,.5),(-.55,.95,-.4))]
    z2=stupen(s,2.75,.9,.5,'#5f8dff',1.45);schranka(s,2.75,.9,z2,1.5,1.15,1.7,'#e9f2ff',.06,.08);[obalka(s,(2.75+rnd.uniform(-.35,.35),.9+rnd.uniform(-.25,.25),z2+.14+i*.07),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.0,e=.1) for i in range(14)];obalka(s,(2.75,.9,z2+2.0),(M2,0,0),1.3,e=.15);znak(s,2.75,.28,z2+.85,.28)
    for x,y,n in((-3.75,-1.0,9),(-3.05,-1.5,14),(-2.3,-1.9,6),(.55,-1.7,11),(1.2,-1.25,17),(1.9,-1.7,7),(4.0,-.9,12)):stlp(s,m,x,y,0,n)
    osoba(s,(-1.0,-2.3,0),'#ffb52e',1.6,math.pi+.2,False);osoba(s,(-.15,-2.1,0),'#1f7ae0',1.7,math.pi-.2,False);osoba(s,(3.2,-1.7,0),'#23b39a',1.6,math.pi+.4,False);s.point((-1.2,-2.6,4.8),36,(1,.88,.7),.4);kam_(s,na=(0,.4,2.7),l=29);kon(s,'kau')
def lietadlo(s,p,rot,k=1):
    b=s.mat('#f6f8fc',rough=.3,coat=.8);r=s.mat('#1f7ae0',rough=.35,coat=.6);o=[s.sph((0,0,0),.3,b,(3.6,1,1),28),s.poly([(-.2,.1),(.35,.1),(-.35,1.55),(-.65,1.55)],-.03,.03,r,.01),s.poly([(-.65,-1.55),(-.35,-1.55),(.35,-.1),(-.2,-.1)],-.03,.03,r,.01),s.poly([(-1.05,-.5),(-.85,-.5),(-.65,0),(-.85,.5),(-1.05,.5)],.02,.06,r,.01),s.box((-.9,0,.32),(.34,.05,.55),r,.02,rot=(0,-.45,0))]+[s.sph((-.4+i*.22,-.285,.06),.045,s.mat('#0e1c3e'),n=8) for i in range(6)]
    e=spoj(s,[_mesh(q) if q.type=='CURVE' else q for q in o]);e.location=p;e.rotation_euler=rot;e.scale=(k,)*3;return e
if W=='pia': # piatok, kufor, schránka a glóbus s lietadlom
    s=S('fakticka',**RN);s.floor(0,(.006,.011,.026),.35);vecer(s,10,.7);s.area((0,-10,9),(0,0,1.5),5,800,(1,.9,.76),True);hviezdy(s,150,14,12,1,13);X,Y,Z=1.75,1.6,3.55;R0=2.1
    s.sph((X,Y,Z),R0,s.mat('#1c56b8',rough=.25,coat=.9),n=72);li=s.mat('#8fc3ff',e=.7);[s.tor((X,Y,Z),R0+.005,.013,li,(M2,0,a)) for a in np.linspace(0,math.pi,7)[:-1]];[s.tor((X,Y,Z+R0*math.sin(b)),R0*math.cos(b)+.005,.013,li) for b in(-.9,-.45,0,.45,.9)]
    s.cyl((X,Y,.12),1.15,.24,s.mat('#7a5230',rough=.35,coat=.6),.05,n=60);s.cyl((X,Y,.8),.12,1.3,s.mat('#ffc23a',metal=.8,rough=.25),n=20);s.line([(X+(R0+.3)*math.sin(a),Y,Z-(R0+.3)*math.cos(a)) for a in np.linspace(0,math.pi*.98,40)],.07,s.mat('#ffc23a',metal=.8,rough=.25,e=.1))
    [s.sph((X+R0*1.0*math.cos(b)*math.sin(a),Y-R0*math.cos(b)*math.cos(a),Z+R0*math.sin(b)),.09,s.mat('#ff5a4a',e=1.4),n=12) for a,b in((-.7,.4),(-.2,.7),(.35,.15),(.75,.55),(-.5,-.25),(.2,-.5))]
    P=[(X+2.95*math.cos(a),Y-2.2*abs(math.sin(a))-.5,Z+.6+2.55*math.sin(a)) for a in np.linspace(math.pi*1.03,math.pi*.36,30)];[s.sph(q,.045,s.mat('#ffffff',e=1.5),n=8) for q in P[:-3]];lietadlo(s,P[-1],(0,-.12,.05),1.1)
    k=s.mat('#e07a2c',rough=.5,coat=.4);kz=s.mat('#5b3423',rough=.5);s.box((-2.35,.1,.95),(2.7,1.0,1.7),k,.16);[s.box((-2.35+q*.8,.1,.95),(.2,1.04,1.74),kz,.03) for q in(-1,1)];s.line([(-2.75,.1,1.8),(-2.7,.1,2.05),(-2.0,.1,2.05),(-1.95,.1,1.8)],.07,kz,typ='NURBS');[s.cyl((-2.35+a,-.44,b),.23,.04,s.mat(c,rough=.5,e=.1),0,(M2,0,0),24) for a,b,c in((-.35,1.25,'#5f8dff'),(.3,.75,'#49d9b4'),(-.2,.6,'#ffd23e'))]
    list_kal(s,-2.35,.35,2.25,'#c8102e','PIATOK','?',1.95,.8);[osoba(s,(x,y,0),c,v,math.pi+o,False) for x,y,c,v,o in((-.75,-1.5,'#1f7ae0',1.75,-.25),(.0,-1.8,'#ffb52e',1.2,-.2),(3.6,-1.3,'#23b39a',1.7,.3))];kam_(s,na=(0,.4,2.6),l=29);kon(s,'pia',.5)
def nota(s,x,y,z,c,k=1,dv=False):
    m=s.mat(c,e=1.0,rough=.3);o=s.sph((x,y,z),.19*k,m,(1.25,.7,.9),18);o.rotation_euler=(0,-.35,0);s.cyl((x+.2*k,y,z+.45*k),.03*k,.9*k,m,n=10)
    if dv:o=s.sph((x+.75*k,y,z+.1*k),.19*k,m,(1.25,.7,.9),18);o.rotation_euler=(0,-.35,0);s.cyl((x+.95*k,y,z+.52*k),.03*k,.86*k,m,n=10);s.box((x+.575*k,y,z+.92*k),(.8*k,.05*k,.13*k),m,0,rot=(0,-.1,0))
    else:s.box((x+.31*k,y,z+.78*k),(.28*k,.05*k,.1*k),m,.01,rot=(0,.7,0))
if W=='hym': # zbor, dirigent a notová osnova
    s=S('fakticka',**RS);stena(s);vl=lambda x:5.15+.42*math.sin(x*.95+.4);b=s.mat('#8fb2ff',e=.9)
    for i in range(5):s.line([(x,2.4,vl(x)+(i-2)*.3) for x in np.linspace(-5.4,5.4,60)],.018,b)
    for i,(x,d) in enumerate(((-3.9,0),(-3.0,1),(-1.5,0),(-.7,1),(.85,0),(1.7,1),(3.2,0),(4.0,0))):nota(s,x,2.3,vl(x)-.35+.22*(i%3),JAS[(i*2+1)%6],.95,bool(d))
    dr=s.mat('#7a5230',rough=.4,coat=.5)
    for r in range(3):
        s.box((0,2.1-r*.95,.55*(2-r)/1+.15),(8.3,.95,.55*(2-r)*1+.3),dr,.03) if r<3 else 0
        for c in range(9):x=(c-4)*.88;osoba(s,(x,2.05-r*.95,1.4-r*.55),('#f3f6fa','#c8102e','#1f7ae0')[(c+r)%3],1.6,-x*.05,False)
    for x in(-4.15,4.15):zastava(s,x-.35,2.9,4.1)
    z=stupen(s,0,-2.3,.4,'#ffc04d',.95);osoba(s,(0,-2.3,z),'#23365e',2.1,math.pi,False);s.line([(.5,-2.5,z+1.5),(1.15,-2.75,z+2.35)],.028,s.mat('#ffffff',e=1));s.box((0,-1.35,1.0),(1.1,.05,.75),dr,.02,rot=(-.5,0,0));s.cyl((0,-1.3,.5),.035,1.0,s.mat('#c9d3de',metal=.8),n=10);[s.box((q*.27,-1.4,1.05),(.5,.02,.68),s.mat('#fbfcff',rough=.7,e=.1),0,rot=(-.5,0,0)) for q in(-1,1)]
    s.point((0,-1.2,4.0),45,(1,.88,.68),.5);kam_(s,na=(0,.4,2.6),l=29);kon(s,'hym',.55)
if W=='ges': # päť výborov, jeden dostane návrh ako hlavný
    s=S('fakticka',**RS);studio(s,.9,980);T=[(-2.55,3.3),(2.55,3.3),(0,.45),(-2.6,-2.3),(2.6,-2.3)];st=s.mat('#7a5230',rough=.35,coat=.6);sp=spis(s,'#ffc04d',.7)
    for i,(x,y) in enumerate(T):
        h=i==2;c='#ffc04d' if h else '#5f8dff';r=1.15 if h else .85;s.cyl((x,y,.05),r+.95,.1,s.mat('#14233f' if not h else '#3a2c10',rough=.35,coat=.5),.03,n=80);s.tor((x,y,.1),r+.9,.035,s.mat(c,e=2.2 if h else .9));s.cyl((x,y,.72),r,.1,st,.03,n=64);s.cyl((x,y,.38),.16,.65,st,n=18)
        n=9 if h else 7
        for k in range(n):a=2*math.pi*(k+.5)/n;osoba(s,(x+(r+.4)*math.cos(a),y+(r+.4)*math.sin(a),.1),(('#ffb52e','#ff8a3c','#ffd07a')[k%3] if h else OBL[(k*5+i)%6]),1.3 if h else 1.12,a-M2,False)
        if h:s.copy(sp,(x,y,1.75),(-.55,0,0),(1.55,)*3);s.point((x,y-1.2,3.2),30,(1,.82,.5),.3)
        else:[s.box((x+rnd.uniform(-.4,.4),y+rnd.uniform(-.4,.4),.785+_*.022),(.28,.38,.016),s.mat('#e8eefb',rough=.7),0,rot=(0,0,rnd.uniform(-1,1))) for _ in range(4)]
        s.an('t%d'%i,(x,y-r-.95,.1))
    s.cam((0,-14.6,12.6),(0,.35,.5),36,shift=(0,.0));kon(s,'ges')
if W=='min': # presýpacie hodiny a rečník
    s=S('fakticka',**RS);stena(s);X,Y=-1.95,1.0;dr=s.mat('#8d6238',rough=.35,coat=.7);zl=s.mat('#ffc23a',metal=.85,rough=.22,e=.12);sk_=s.mat('#cfe6ff',rough=.03,alpha=.14,coat=1);pi_=s.mat('#ffb84a',rough=.7,e=.45);H=5.6
    for z in(.18,H+.18):s.cyl((X,Y,z),1.55,.3,dr,.08,n=64);s.tor((X,Y,z),1.55,.05,zl)
    for a in(.5,2.6,4.7):s.cyl((X+1.32*math.cos(a),Y+1.32*math.sin(a),H/2+.18),.09,H-.2,dr,n=18);s.sph((X+1.32*math.cos(a),Y+1.32*math.sin(a),H/2+.18),.16,zl,n=18)
    pr=[(1.12,0),(1.18,.35),(1.08,.95),(.78,1.65),(.35,2.3),(.12,2.62)]
    def rot_(P,m):
        n=48;V_=[(X+r*math.cos(2*math.pi*j/n),Y+r*math.sin(2*math.pi*j/n),z) for r,z in P for j in range(n)];F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(P)-1) for j in range(n)];return siet(s,V_,F,m,True)
    rot_([(r,.34+z) for r,z in pr]+[(r,H-z+.02) for r,z in pr[::-1]],sk_);rot_([(.001,.36),(1.06,.36),(1.1,.7),(1.0,1.05),(.5,1.5),(.001,1.75)],pi_);rot_([(.05,3.15),(.3,3.42),(.68,4.0),(.8,4.25),(.45,4.18),(.001,4.05)],pi_);s.cyl((X,Y,2.4),.028,1.6,pi_,n=8);s.point((X,Y-1.6,2.6),22,(1,.78,.42),.3)
    z=stupen(s,2.0,1.3,.45,'#5f8dff',1.75);recnisko(s,2.0,.75,z,1.5);osoba(s,(2.0,1.4,z),'#23365e',3.0,0,False);s.line([(2.75,1.05,z+2.0),(3.3,.75,z+2.75)],.13,s.mat('#23365e',rough=.65));s.sph((3.35,.73,z+2.85),.15,s.mat('#e8b893',rough=.6),n=14);spp=spis(s,'#5f8dff');s.copy(spp,(1.3,.45,z+2.05),(-.7,0,0),(.62,)*3)
    s.point((2.0,-1.2,4.2),30,(1,.9,.75),.4);publikum(s,2,-1.7,8,1.45,.98,1.1);kam_(s,na=(0,.4,2.6));kon(s,'min')
if W=='kan': # kandidátka so 150 riadkami sa rozvinula až na zem
    s=S('fakticka',**RS);stena(s);pa=s.mat('#fbfaf2',rough=.7,e=.05);w=3.3;C=[(3.0,7.6)]
    P=[(3.0,z) for z in np.linspace(7.4,2.1,24)]+[(3.0-2.0*(1-math.cos(t)),2.1-2.0*math.sin(t)) for t in np.linspace(0,M2,16)[1:]]+[(y,.1+.05*math.sin(y*2.2)) for y in np.linspace(.8,-4.1,26)];siet(s,[(q*w/2,y,z) for y,z in P for q in(-1,1)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(P)-1)],pa,False)
    L=np.cumsum([0]+[math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]) for i in range(len(P)-1)]);tx=s.mat('#33415f',rough=.8);cv=s.mat('#c8102e',rough=.6,e=.15);at=lambda d:(float(np.interp(d,L,[p[0] for p in P])),float(np.interp(d,L,[p[1] for p in P])))
    s.box((0,2.94,7.0),(2.7,.04,.38),s.mat('#1f3f9c',rough=.6));n=0;d0=.85;st=(L[-1]-d0-.25)/75
    for i in range(150): # dva stĺpce po 75
        q,r=i%2,i//2;d=d0+st*(r+.5);y,z=at(d);y2,z2=at(d+.05);a=math.atan2(-(y2-y),-(z2-z));nx,nz=-math.cos(a),0;t=Vector((0,y2-y,z2-z)).normalized();N=Vector((0,-1,0)) if abs(t.z)>.999 else Vector((0,t.z,-t.y));N=N if (N.y<0 or N.z>0) else -N;po=Vector((0,y,z))+N*.03
        for x,b,m in((-1.42+q*1.5,.1,cv),(-.8+q*1.5-.05*(r%3),.82-.1*(r%3),tx)):o=s.box((x,po.y,po.z),(b,.06,.02),m);o.rotation_euler=(math.atan2(t.z,t.y),0,0)
        n+=1
    print('riadkov',n);s.cyl((0,2.95,7.55),.3,3.5,s.mat('#7a5230',rough=.4,coat=.5),.03,(0,M2,0),40);[s.sph((q*1.85,2.95,7.55),.24,s.mat('#ffc23a',metal=.8,rough=.25,e=.1),n=20) for q in(-1,1)];s.cyl((0,-4.2,.28),.24,w,pa,0,(0,M2,0),36)
    for x,y,c,v,o in((-2.7,.4,'#1f7ae0',2.0,.5),(-3.3,-1.2,'#ffb52e',1.8,.9),(-2.6,-2.9,'#c8102e',1.75,1.4),(2.7,.3,'#23b39a',2.0,-.5),(3.3,-1.3,'#8b5cf6',1.8,-.9),(2.6,-3.0,'#ff6a3c',1.75,-1.4)):osoba(s,(x,y,0),c,v,o,False)
    q=spoj(s,[s.cyl((0,0,0),.14,2.6,s.mat('#5f8dff',rough=.35,coat=.6),0,n=6),s.cyl((0,0,1.47),.14,.35,s.mat('#ecc9a0',rough=.8),0,n=6,r2=.04),s.cyl((0,0,1.68),.04,.12,s.mat('#14181f'),0,n=6,r2=.004),s.cyl((0,0,-1.4),.145,.24,s.mat('#ff8aa0',rough=.6),.03,n=24)]);q.location=(3.75,2.4,2.0);q.rotation_euler=(0,.2,0);s.point((0,-2.0,5.0),40,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=27);kon(s,'kan')
def bankovka(s,p,rot,k=1):
    o=[s.box((0,0,0),(1.7,.03,.88),s.mat('#7fc79a',rough=.6,e=.08),.02),s.box((0,-.02,0),(1.54,.02,.72),s.mat('#d5f0de',rough=.7),.01),s.cyl((.45,-.035,0),.24,.012,s.mat('#7fc79a',rough=.6),0,(M2,0,0),30)];e=spoj(s,o);e.location=p;e.rotation_euler=rot;e.scale=(k,)*3
    t=napis(s,'100 €',(0,0,0),.34,s.mat('#1f6a42'),h=.008);t.location=Vector(p)+(Vector((-.22,-.04,0))*k);t.scale=(k,)*3;t.parent=None;import mathutils;E=mathutils.Euler(rot).to_matrix();t.location=Vector(p)+E@(Vector((-.22,-.045,0))*k);t.rotation_euler=(E@mathutils.Euler((M2,0,0)).to_matrix()).to_euler();return e
if W=='pok': # ruka na cudzom hlasovacom zariadení, desať stoviek
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.4,coat=.5);l2=s.mat('#8d6238',rough=.4,coat=.5);s.box((0,.9,1.0),(8.2,.14,2.0),la,.03);s.box((0,.75,2.05),(8.4,1.15,.12),l2,.03);s.box((0,.8,1.95),(8.2,.1,.05),s.mat('#5f8dff',e=1.2))
    for x,c in((-2.0,'#2f4d9a'),(2.0,'#7a1f2c')):k=kreslo(s,c);k.location=(x,2.3,.55);k.scale=(1.95,)*3
    osoba(s,(-1.55,1.75,.9),'#23365e',2.7,-.12,False);ruk=s.mat('#23365e',rough=.65);s.line([(-1.1,1.5,2.35),(-.1,1.15,2.65),(1.1,.75,2.42)],.13,ruk,typ='NURBS');s.sph((1.2,.7,2.38),.17,s.mat('#e8b893',rough=.6),n=16)
    for x in(-2.35,1.55):
        s.box((x,.5,2.2),(1.35,.6,.2),s.mat('#1a2438',rough=.3,coat=.8),.05,rot=(.25,0,0));[s.cyl((x+(i-1)*.36,.42,2.33),.13,.08,s.mat(c,e=1.0,rough=.3),.02,(.25,0,0),24) for i,c in enumerate(('#2dffa6','#ff4a4a','#ffc04d'))]
    cr=s.mat('#ff4a4a',e=2);s.tor((2.0,2.2,2.6),1.35,.05,cr,(M2,0,0));s.line([(2.0-.95,2.15,2.6-.95),(2.0+.95,2.15,2.6+.95)],.05,cr);s.point((2.0,.0,3.6),26,(1,.35,.3),.3);znak(s,0,4.85,5.7,.75);s.point((0,3.2,6),20,(1,.92,.8),.4)
    for i in range(10):a=(i-4.5)*.17;bankovka(s,(math.sin(a)*4.2,-2.0-i*.035,-1.95+math.cos(a)*3.35),(0,a,0),.95) # vejár desiatich stoviek
    s.an('p',(0,-2.3,.35));s.point((0,-4.2,3),20,(1,.95,.85),.4);kam_(s,na=(0,.4,2.6));kon(s,'pok')
if W=='ota': # otázniky vyletujú z prepisov
    s=S('fakticka',**RS);studio(s,.9,900);z=stupen(s,0,.6,.5,'#5f8dff',2.6);kniha(s,(0,.5,z+.1),2.0,(.42,0,0),True);Q=[napis(s,'?',(0,0,-60),1.0,s.mat(c,rough=.3,coat=.7,e=.35),h=.09) for c in JAS]
    for i in range(110):
        t=i/110;a=i*2.4;r=.3+3.7*t**.8;y=.9+1.1*math.sin(a);k=rnd.uniform(.55,1.35);s.copy(Q[i%6],(r*math.cos(a)*.98,y,z+1.6+5.0*t+.4*math.sin(a)),(M2+rnd.uniform(-.3,.3),rnd.uniform(-.7,.7),rnd.uniform(-.5,.5)),(k,)*3)
    for i in range(26):x=rnd.uniform(-4.3,4.3);s.copy(Q[(i*5)%6],(x,-1.6+rnd.uniform(-1.2,.9),.12),(rnd.uniform(-.1,.25),0,rnd.uniform(-2,2)),(rnd.uniform(.7,1.1),)*3)
    for x,y,c,v,o in((-3.2,-.3,'#1f7ae0',2.0,.5),(3.2,-.3,'#23b39a',2.0,-.5),(-1.6,-2.4,'#ffb52e',1.5,math.pi-.3),(1.7,-2.5,'#c8102e',1.5,math.pi+.3)):osoba(s,(x,y,0),c,v,o,False)
    s.point((0,-.8,3.2),45,(1,.88,.62),.4);kam_(s,na=(0,.4,2.7),l=28);kon(s,'ota')
if W=='dov': # návrh a k nemu pripnutá dôvodová správa s dvoma časťami
    s=S('fakticka',**RS);studio(s,.9,900);b=s.mat('#f4f7fd',rough=.6);r_=s.mat('#9aabcc',rough=.8);kv=s.mat('#d5dbe3',metal=.9,rough=.15)
    s.box((-1.75,1.3,2.9),(3.3,.14,5.0),b,.04,rot=(-.04,0,.12));s.box((1.55,.7,2.75),(3.6,.14,5.1),s.mat('#fff8e4',rough=.6,e=.05),.04,rot=(-.04,0,-.08))
    G1=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(G1);G1.location=(-1.75,1.3,2.9);G1.rotation_euler=(-.04,0,.12);G2=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(G2);G2.location=(1.55,.7,2.75);G2.rotation_euler=(-.04,0,-.08)
    def na(g,o):o.parent=g;return o
    na(G1,s.box((0,-.08,2.0),(2.7,.04,.55),s.mat('#1f3f9c',rough=.6)));na(G1,napis(s,'NÁVRH ZÁKONA',(-.28,-.12,2.0),.26,s.mat('#ffffff',e=.5)));[na(G1,s.box((-.1*(i%4==3)-.2,-.08,1.35-i*.33),(2.3-.4*(i%4==3),.03,.11),r_)) for i in range(10)]
    na(G2,s.box((0,-.08,2.05),(3.2,.04,.55),s.mat('#c97a12',rough=.6)));na(G2,napis(s,'DÔVODOVÁ SPRÁVA',(.22,-.12,2.05),.27,s.mat('#ffffff',e=.5)))
    for k,(z0,c,t) in enumerate(((.55,'#5f8dff','Všeobecná časť'),(-1.5,'#49d9b4','Osobitná časť'))):na(G2,s.box((0,-.08,z0),(3.0,.05,1.8),s.mat(c,rough=.5,e=.12),.05));na(G2,napis(s,t,(0,-.14,z0+.55),.3,s.mat('#0e1730')));[na(G2,s.box((-.1*(i==3),-.12,z0+.12-i*.25),(2.3-.5*(i==3),.03,.09),s.mat('#ffffff',rough=.7,e=.2))) for i in range(4)]
    P=[(-.35,.1,5.75),(-.35,.1,3.9),(.15,.1,3.7),(.35,.1,4.0),(.35,.1,6.2),(-.05,.1,6.6),(-.7,.1,6.4),(-.75,.1,6.0),(-.75,.1,3.6),(-.2,.1,3.05),(.55,.1,3.3),(.65,.1,3.7),(.65,.1,5.7)];P=[(-.2+a*.55,b_,c_+.25) for a,b_,c_ in P];s.line(P,.06,kv,typ='NURBS') # sponka
    X,Z=2.6,1.55;s.tor((X,-1.0,Z),.72,.09,s.mat('#ffc23a',metal=.85,rough=.2,e=.12),(M2,0,0));s.cyl((X,-1.0,Z),.7,.04,s.mat('#bfe6ff',rough=.02,alpha=.14,coat=1),0,(M2,0,0),48);s.cyl((X+.82,-1.0,Z-.82),.09,.95,s.mat('#5a2f1a',rough=.35,coat=.8),.03,(0,-math.pi/4,0),20);osoba(s,(3.75,-1.2,0),'#c8102e',1.75,.9,False)
    for x,y,c,v,o in((-3.2,-1.4,'#1f7ae0',1.75,math.pi-.5),(-2.3,-1.7,'#ffb52e',1.6,math.pi-.3),(-.3,-1.7,'#23b39a',1.65,math.pi-.2)):osoba(s,(x,y,0),c,v,o,False)
    s.point((0,-2.5,4.6),30,(1,.92,.8),.5);kam_(s,na=(0,.4,2.7));kon(s,'dov')
def megafon(s,p,rot,k=1):
    m=s.mat('#f6f8fc',rough=.3,coat=.8);r=s.mat('#e0304a',rough=.3,coat=.8);o=[s.cyl((0,0,0),.28,1.5,m,0,(0,0,0),40,1.0),s.tor((0,0,.76),1.0,.09,r),s.cyl((0,0,-.95),.3,.5,r,.05,n=36),s.cyl((0,0,-1.25),.2,.2,s.mat('#26364a'),.04,n=28),s.box((0,-.5,-.75),(.16,.65,.22),s.mat('#26364a'),.05)];e=spoj(s,o);e.location=p;e.rotation_euler=rot;e.scale=(k,)*3;return e
if W=='kon': # plagáty sa prelepujú, megafón mlčí
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-7)**1.35*.3*(1+.25*math.sin(x*.55+1)+.12*math.sin(x*1.3))+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,820,(1,.88,.7),True);namestie3(s,4.6,5.4);kv=s.mat('#8794a8',metal=.7,rough=.35);bi=s.mat('#f8faff',rough=.6);dr=s.mat('#8d6238',rough=.5)
    for i,(x,y,rz) in enumerate(((-2.55,2.6,.12),(2.2,2.9,-.1))):
        g=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(g);g.location=(x,y,0);g.rotation_euler=(0,0,rz);L=[s.cyl((q*1.5,.15,1.4),.08,2.8,kv,n=14) for q in(-1,1)]+[s.box((0,0,3.7),(4.1,.16,2.7),s.mat('#26364a',rough=.5),.04)]
        if i==0: # polovica plagátu prelepená bielou
            L+=[s.box((-.95,-.1,3.7),(1.95,.03,2.45),bi)]+[s.box((.97,-.1,3.7),(1.9,.03,2.45),s.mat('#5f8dff',rough=.5,e=.15)),s.sph((.95,-.12,4.1),.42,s.mat('#ffd23e',rough=.5,e=.2),(1,.06,1),30),s.box((.95,-.13,3.25),(1.3,.02,.2),bi),s.box((.95,-.13,2.95),(.9,.02,.14),bi),s.cyl((.0,-.2,3.7),.13,2.5,bi,n=20)]
        else:L+=[s.box((0,-.1,3.7),(3.9,.03,2.45),bi)]
        for o in L:o.parent=g
        s.point((x,y-1.6,5.6),22,(1,.9,.72),.3)
    rebrik(s,-2.2,1.55,2.5,dr);osoba(s,(-2.2,1.15,1.35),'#ff6a3c',1.75,math.pi-.1,False);s.line([(-2.0,1.0,2.3),(-1.95,1.7,3.6)],.035,dr);s.cyl((-1.95,1.75,3.75),.09,.5,s.mat('#ffd23e',rough=.6),.02,(0,M2,0),18);s.cyl((-3.4,.6,.25),.28,.45,s.mat('#c9d3de',metal=.7,rough=.3),0,n=28,r2=.32)
    megafon(s,(1.35,-1.35,1.12),(math.radians(68),0,math.radians(38)),1.15)
    for a in(.7,-.7):s.box((2.02,-2.17,1.4),(1.75,.05,.26),s.mat('#8d95a5',rough=.5,coat=.4),.01,rot=(-.35,a,.66))
    for x,y,c,v,o in((-3.4,-1.5,'#1f7ae0',1.7,math.pi-.3),(-2.5,-1.8,'#ffb52e',1.15,math.pi-.2),(-1.3,-1.6,'#23b39a',1.7,math.pi-.3),(3.9,-.6,'#8b5cf6',1.7,math.pi+.4)):osoba(s,(x,y,.05),c,v,o,False)
    s.point((1.0,-3.8,3.4),26,(1,.9,.72),.4);les(s,f,lambda x,y:y>6 or abs(x)>5.9 and y>-3,420,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,6.6),(0,.6,2.6),33,shift=(0,.0));kon(s,'kon',.5)
if W=='vla': # 20 stĺpcov = 20 schôdzí vlády, jeden list = jeden bod programu
    V_=[27,54,4,2,7,18,7,17,16,11,37,5,26,42,1,20,7,32,2,47];assert len(V_)==20 and sum(V_)==382
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.35,coat=.6);s.box((0,.2,.92),(8.6,3.9,.16),la,.06);s.box((0,-1.65,.45),(8.3,.12,.85),s.mat('#5f3d22',rough=.4,coat=.4),.03)
    for i,n in enumerate(V_):
        r,c=i//10,i%10;x=(c-4.5)*.82;y=1.35-r*1.75;C=JAS[(i*2)%5]
        for j in range(n):s.box((x+rnd.uniform(-.015,.015),y+rnd.uniform(-.015,.015),1.03+j*.047),(.6,.8,.038),s.mat('#fbfcff',rough=.7,e=.05) if j<n-1 else s.mat(C,rough=.4,e=.5),0,rot=(0,0,rnd.uniform(-.05,.05)))
        if n==54:s.an('max',(x,y,1.05+n*.047));s.point((x,y-1.2,4.4),12,(1,.85,.55),.2)
    [osoba(s,((k-4)*.93,2.85,.35),OBL[(k*5)%6] if k%3 else ('#c8102e','#23b39a','#8b5cf6')[k//3],1.85,0,False) for k in range(9)];[osoba(s,((k-3.5)*1.0,-2.5,0),OBL[(k*3+1)%6] if k%3 else ('#ffb52e','#1f7ae0','#ff6a3c')[k//3],1.5,math.pi,False) for k in range(8)]
    s.cam((0,-16.4,8.2),(0,.4,2.2),34,shift=(0,.0));kon(s,'vla')
if W=='sta': # oválny stôl, 14 členov, uprostred schránka
    s=S('fakticka',**RS);studio(s,.9,1050);st=s.mat('#7a5230',rough=.35,coat=.6);A,B=2.35,2.9;P=[(A*math.cos(a),B*math.sin(a)) for a in np.linspace(0,2*math.pi,80)[:-1]];s.poly([(x*1.72,y*1.55) for x,y in P],0,.08,s.mat('#14233f',rough=.35,coat=.5),.02);s.line([(x*1.7,y*1.53,.1) for x,y in P],.03,s.mat('#5f8dff',e=1.8),True);s.poly(P,.85,1.0,st,.04);s.poly([(x*.7,y*.7) for x,y in P],.1,.85,s.mat('#5f3d22',rough=.4));s.line([(x*.86,y*.86,1.05) for x,y in P],.018,s.mat('#ffc04d',e=.9),True)
    n=0
    for k in range(14):a=2*math.pi*(k+.5)/14;osoba(s,(A*1.32*math.cos(a),B*1.25*math.sin(a),.08),(LUD[:7]+OBL)[(k*5)%13],1.75,math.atan2(B*math.sin(a),A*math.cos(a))-M2,False);s.box((A*.78*math.cos(a),B*.78*math.sin(a),1.06),(.42,.55,.02),s.mat('#fbfcff',rough=.7,e=.08),0,rot=(0,0,a-M2));n+=1
    print('členov',n);schranka(s,0,0,1.05,1.5,1.2,1.55,'#e9f2ff',.06,.08);[obalka(s,(rnd.uniform(-.35,.35),rnd.uniform(-.25,.25),1.2+i*.07),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.0,e=.12) for i in range(11)];znak(s,0,-.68,1.75,.26);s.point((0,-1.6,4.0),35,(1,.9,.72),.4);s.cam((0,-14.0,11.6),(0,.25,.7),35,shift=(0,.0));kon(s,'sta')
if W=='men': # jedna postava = jeden poslanec
    s=S('fakticka',**RS);studio(s,.9,1100);N=[('Peter',11),('Michal',10),('Ján',10),('Jozef',8),('Igor',7),('Richard',7)]
    for r,(m,n) in enumerate(N):
        y=4.4-r*1.85;h=(5-r)*.22+.12;s.box((0,y,h/2),(9.0,1.7,h),s.mat('#14233f' if r%2 else '#1a2d52',rough=.35,coat=.5),.03);s.box((0,y-.86,h-.03),(9.0,.03,.05),s.mat(JAS[r],e=1.6))
        for i in range(n):osoba(s,(-1.55+i*.545,y+.05*(-1)**i,h),JAS[r] if i%2 else OBL[(i+r)%6],1.5,rnd.uniform(-.15,.15),False)
        s.an('r%d'%r,(-3.1,y,h+.55))
    s.cam((0,-16.5,12.2),(0,.2,.9),36,shift=(0,.0));kon(s,'men')
if W=='pod': # podpisový hárok a obrie pero
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-7)**1.35*.3*(1+.25*math.sin(x*.55+1)+.12*math.sin(x*1.3))+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,820,(1,.88,.7),True);namestie3(s,4.6,5.4);s.box((-.3,2.6,3.3),(6.4,.2,6.2),s.mat('#fbfaf2',rough=.7,e=.04),.04);s.box((-.3,2.48,5.95),(5.8,.04,.5),s.mat('#1f3f9c',rough=.6));li=s.mat('#b9c6e0',rough=.8);at=s.mat('#1f3f9c',rough=.5,e=.1)
    for r in range(11):
        z=5.35-r*.45;s.box((-.3,2.48,z-.17),(5.8,.03,.025),li)
        for c in range(3):
            if r*3+c>25:continue
            x0=-3.0+c*1.98;pr=random.Random(r*7+c);n_=pr.randint(9,14);s.line([(x0+j*1.35/n_,2.45,z+pr.uniform(-.09,.16)) for j in range(n_)],.017,at,typ='NURBS')
    [s.cyl((q,2.9,1.2),.09,2.4,s.mat('#7a5230',rough=.5),n=12) for q in(-3.2,2.6)];X,Z=1.95,1.72
    q=spoj(s,[s.cyl((0,0,1.7),.2,2.7,s.mat('#c8102e',rough=.25,coat=1),.04,n=30),s.cyl((0,0,.28),.07,.36,s.mat('#d5dbe3',metal=.9,rough=.15),0,n=24,r2=.2),s.cyl((0,0,.05),.015,.12,s.mat('#d5dbe3',metal=.9,rough=.15),0,n=12,r2=.06),s.cyl((0,0,.42),.21,.12,s.mat('#ffc23a',metal=.85,rough=.2),.02,n=30),s.cyl((0,0,3.15),.21,.22,s.mat('#ffc23a',metal=.85,rough=.2),.04,n=30)]);q.location=(X-1.0,2.35,Z-.2);q.rotation_euler=(.35,.5,0)
    dr=s.mat('#8d6238',rough=.4,coat=.5);s.box((-2.4,-.6,.95),(2.6,1.1,.1),dr,.03);[s.box((-2.4+a*1.15,-.6+b*.4,.47),(.1,.1,.95),dr) for a in(-1,1) for b in(-1,1)];[s.box((-2.95+(i//16)*1.0+rnd.uniform(-.03,.03),-.6,1.03+(i%16)*.045),(.7,.9,.035),s.mat('#fbfcff',rough=.7,e=.08),0,rot=(0,0,rnd.uniform(-.1,.1))) for i in range(28)]
    for i,(x,y) in enumerate(((.0,-.5),(.85,-.75),(1.7,-1.05),(2.55,-1.35),(3.4,-1.7),(4.2,-2.1))):osoba(s,(x,y,.05),LUD[i],1.75 if i!=3 else 1.6,1.35 if i else 1.6,False)
    osoba(s,(-2.4,.35,.05),'#23365e',1.9,0,False);osoba(s,(-3.7,-1.9,.05),'#ffb52e',1.65,math.pi-.6,False);s.point((-.5,-1.6,4.6),40,(1,.9,.72),.5);les(s,f,lambda x,y:y>6 or abs(x)>5.9 and y>-3,420,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,6.6),(0,.6,2.6),33,shift=(0,.0));kon(s,'pod',.5)
if W=='cas': # veľký časomer na nule
    s=S('fakticka',**RS);stena(s);X,Y,Z=0,2.9,5.1;kv=s.mat('#d5dbe3',metal=.9,rough=.18);cr=s.mat('#ff4a4a',e=2.0);tm=s.mat('#1b2744',rough=.5);s.cyl((X,Y,Z),2.05,.45,kv,.1,(M2,0,0),90);s.cyl((X,Y-.24,Z),1.82,.06,s.mat('#fffaf0',rough=.6,e=.3),0,(M2,0,0),90);s.tor((X,Y-.26,Z),1.86,.07,cr,(M2,0,0));s.cyl((X,Y,Z+2.3),.22,.5,kv,.04,n=30);s.cyl((X,Y,Z+2.65),.42,.28,s.mat('#c8102e',rough=.3,coat=.8),.08,n=40);[s.cyl((X+q*1.55,Y,Z+1.62),.15,.45,kv,.03,(0,q*.75,0),24) for q in(-1,1)]
    for i in range(60):a=i*math.pi/30;l=.24 if i%5==0 else .1;q=s.box((X+math.sin(a)*1.58,Y-.29,Z+math.cos(a)*1.58),(.06 if i%5==0 else .025,.02,l),cr if i in(0,) else tm);q.rotation_euler=(0,a,0)
    s.box((X,Y-.32,Z+.62),(.09,.04,1.45),s.mat('#d0202e',e=.5),.02);s.cyl((X,Y-.34,Z),.13,.06,s.mat('#d0202e',e=.4),0,(M2,0,0),24);s.box((X,Y-.31,Z-.72),(1.5,.04,.58),s.mat('#14181f',rough=.2,coat=1),.05);napis(s,'0:00',(X,Y-.36,Z-.72),.48,cr,h=.01)
    for q in(-1,1):[s.line([(q*(2.45+k*.35)*math.cos(a),Y,Z+(2.45+k*.35)*math.sin(a)) for a in np.linspace(-.42,.42,14)],.05,s.mat('#ff8a6a',e=1.5-.4*k)) for k in range(3)]
    z=stupen(s,0,.7,.35,'#ff4a4a',1.7);recnisko(s,0,.2,z,1.35,'#ff4a4a');osoba(s,(0,.8,z),'#23365e',2.55,0,False);s.point((0,-1.4,3.6),24,(1,.8,.65),.4);[s.box((q*2.9,1.2,.5),(1.9,.9,1.0),s.mat('#7a5230',rough=.4,coat=.5),.03) for q in(-1,1)];[osoba(s,(q*2.9+a,1.75,.35),c,2.0,-q*.35,False) for q,a,c in((-1,-.45,'#5a6f9c'),(-1,.45,'#c8102e'),(1,-.45,'#23b39a'),(1,.45,'#5a6f9c'))]
    publikum(s,2,-1.7,8,1.45,.98,1.1);kam_(s,na=(0,.4,2.6));kon(s,'cas')
if W=='tro': # tri zasnežené kopce s dvojkrížom, farbu neprezrádzajú
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-8)**1.3*.26*(1+.3*math.sin(x*.55+1)+.12*math.sin(x*1.3))+.04*math.sin(x*2)*math.cos(y);krajina(s,f,-17,17,-13,24,'#3d5a78',240);sn=s.mat('#eef4fd',rough=.55,coat=.2);[s.sph((a,b,-.15),c,sn,(1,.8,h),64) for a,b,c,h in((-2.35,3.0,1.75,1.35),(2.35,3.0,1.75,1.35),(0,3.7,2.0,1.75))];vecer(s,10,.6);s.area((-4,-11,9),(0,0,2),5,560,(1,.9,.76),True)
    kv=s.mat('#e8eef8',metal=.75,rough=.2,e=.25);z=3.2;s.box((0,3.6,z+1.75),(.26,.24,3.6),kv,.05);s.box((0,3.58,z+2.85),(1.25,.24,.26),kv,.05);s.box((0,3.58,z+2.05),(1.8,.24,.28),kv,.05);s.point((0,1.8,z+2.6),55,(1,.92,.78),.4);s.point((0,5.2,z+2.6),60,(.6,.8,1),.4);s.an('k',(0,3.6,z+3.8))
    P=domy(s,True)
    for i,(x,y,r) in enumerate(((-4.0,-.6,.3),(-2.5,-1.5,.15),(2.5,-1.4,-.15),(4.0,-.5,-.3))):s.copy(P[i%4],(x,y,f(x,y)-.02),(0,0,r),(1.25,)*3);s.point((x,y-1.1,f(x,y)+.55),16,(1,.62,.25),.12)
    for x,y,c,v,o in((-1.0,-2.3,'#c8102e',1.6,-.2),(-.2,-2.6,'#ffb52e',1.15,0),(.7,-2.3,'#1f7ae0',1.6,.25)):osoba(s,(x,y,f(x,y)),c,v,math.pi+o);s.sph((x+.35,y-.05,f(x,y)+.65),.1,s.mat('#ffc04d',e=2.5),n=12);s.point((x+.35,y-.3,f(x,y)+.7),4,(1,.7,.3),.05)
    les(s,f,lambda x,y:y>7 or abs(x)>4.5 and y>.6,360,-16,16,-3,21,(1,1.9));hviezdy(s,160,18,22,9,20);s.cam((0,-17,6.8),(0,.6,2.6),28,shift=(0,.0));kon(s,'tro',.55)
if W=='dni': # 110 kameňov = 110 dní od vyhlásenia po voľby
    s=S('fakticka',**RN);f=lambda x,y:max(0,y-10)**1.3*.3+.05*math.sin(x*1.3)*math.cos(y*1.1);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.7);s.area((-2,-11,11),(0,0,0),5,900,(1,.9,.72),True)
    T=np.linspace(0,1,1500);cx=lambda t:3.35*(1-.28*t)*math.sin(t*math.pi*4.0+.0);cy=lambda t:-5.4+11.4*t;Q=[(cx(t),cy(t)) for t in T];L=np.cumsum([0]+[math.hypot(Q[i+1][0]-Q[i][0],Q[i+1][1]-Q[i][1]) for i in range(len(Q)-1)]);k=0
    for i in range(110):
        d=L[-1]*(i+.5)/110;j=int(np.searchsorted(L,d));x,y=Q[j];x2,y2=Q[min(j+3,1499)];m=i%30==29;c=s.mat('#ffc04d' if i==109 else JAS[(i//30)%3*2 if 0 else 0] if i<30 else ('#49d9b4' if i<60 else '#a98bff' if i<90 else '#ff8a6a'),rough=.4,coat=.5,e=.55);s.box((x,y,f(x,y)+.08),(.165,.52,.12),c,.03,rot=(0,0,math.atan2(y2-y,x2-x)));k+=1
    print('kameňov',k);x,y=Q[-1];y+=1.1;s.cyl((x,y,.15),1.45,.3,s.mat('#24365c',rough=.4,coat=.5),.05,n=60);s.tor((x,y,.3),1.4,.03,s.mat('#ffc04d',e=2));schranka(s,x,y,.3,1.7,1.3,1.9,'#e9f2ff',.08,.09);[obalka(s,(x+rnd.uniform(-.4,.4),y+rnd.uniform(-.3,.3),.45+i*.08),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.1,e=.12) for i in range(12)];obalka(s,(x,y,2.5),(M2,0,0),1.5,e=.2);s.point((x,y-1.6,3.2),40,(1,.85,.55),.4);s.an('c',(x,y,3.1))
    x,y=Q[0];recnisko(s,x-1.6,y+.35,.02,.95);osoba(s,(x-1.6,y+.8,.02),'#23365e',1.9,0,False);s.an('z',(x,y,.1))
    for i,(t,c) in enumerate(((.16,'#c8102e'),(.34,'#ffb52e'),(.47,'#23b39a'),(.62,'#1f7ae0'),(.8,'#8b5cf6'),(.9,'#ff6a3c'))):osoba(s,(cx(t)+.0,cy(t)+.42,.05),c,1.2,math.pi+rnd.uniform(-.5,.5),False)
    les(s,f,lambda x,y:y>8.4 or abs(x)>5.0 and y>-6,420,-16,16,-6,21,(1,1.9),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-16.6,11.0),(0,.4,.9),34,shift=(0,.0));kon(s,'dni',.5)
