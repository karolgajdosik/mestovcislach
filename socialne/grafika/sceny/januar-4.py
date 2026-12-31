"""Scény na 18. až 24. januára 2027: python3 januar-4.py <názov> (náhľad PCT=35).
Mesto: pam1 pam2 nov1 nov2 kni1 kni2 fir1 fir2 vla1 vla2 ded1 oby1 det1 par1; Doplatky: januar-4-doplatky.py; Faktická: januar-4-fakticka.py. Vysoké scény (1080 × 1920) slúžia videu aj príspevku."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3')).items() if not k.startswith('__')})
rnd.seed(37)
ZELE=('#2f7d45','#27693f','#3b8f4a')
def sivy(s,x,y,z,v,m=None):
    """Sivé vlasy na postave s výškou v"""
    m=m or s.mat('#dcdad6',rough=.8);s.sph((x,y+.02*v,z+.815*v),.13*v,m,(1.02,1.0,.85),16)
def bocian(s):
    """Bocian stojaci na jednej nohe v hniezde"""
    b=s.mat('#fbfbf6',rough=.7,e=.12);c=s.mat('#15181f',rough=.6);r=s.mat('#ff5a2c',rough=.5,e=.25);o=[s.sph((0,0,.62),.2,b,(1.55,.85,.95),18),s.sph((.24,0,.6),.15,c,(1.5,.8,.62),14),s.cyl((-.3,0,.86),.055,.42,b,0,(0,-.45,0),12,.045),s.sph((-.41,0,1.08),.095,b,(1.15,1,1),14),s.cyl((-.66,0,1.03),.035,.42,r,0,(0,-math.pi/2-.12,0),10,.006),s.sph((-.46,-.085,1.11),.018,c,n=8),s.cyl((-.02,-.03,.22),.018,.46,r,n=8),s.line([(.04,.03,.45),(.14,.03,.28),(.0,.03,.26)],.018,r)]
    return spoj(s,[_mesh(q) if q.type=='CURVE' else q for q in o])
_mesh=import_module('januar-2')._mesh
def hniezdo(s,x,y,z,k=1,st=True):
    d=s.mat('#8a6a42',rough=.95);t=s.mat('#6b4c2c',rough=.95)
    if st:s.cyl((x,y,z/2),.055*k,z,s.mat('#7b6a58',rough=.9),n=12)
    s.cyl((x,y,z+.08*k),.34*k,.2*k,d,0,n=18,r2=.46*k)
    for i in range(34):a=rnd.uniform(0,6.28);q=s.cyl((x+.4*k*math.cos(a),y+.4*k*math.sin(a),z+rnd.uniform(.02,.2)*k),.014*k,.5*k,d if i%2 else t,n=5);q.rotation_euler=(math.pi/2+rnd.uniform(-.3,.3),0,a+rnd.uniform(-.5,.5))
def vagon(s,c,celo=False,k=1):
    """Vozeň osobného vlaku pozdĺž osi x, celo = predok jednotky"""
    m=s.mat(c,rough=.3,coat=.6);b=s.mat('#f2f5fa',rough=.35,coat=.5);w=s.mat('#ffd58a',e=1.7);t=s.mat('#1b2230',rough=.6);o=[s.box((0,0,.42),(1.9,.6,.62),b,.07),s.box((0,0,.2),(1.91,.62,.22),m,.03),s.box((0,0,.76),(1.8,.5,.07),t,.02)]
    o+=[s.box((-.7+i*.35,-.305,.5),(.24,.02,.2),w) for i in range(5)]+[s.cyl((x,y,.05),.09,.05,t,0,(math.pi/2,0,0),14) for x in(-.65,-.4,.4,.65) for y in(-.27,.27)]
    if celo:o+=[s.box((1.0,0,.33),(.4,.56,.42),m,.12),s.box((1.03,0,.56),(.3,.46,.2),s.mat('#0f1b2c',rough=.1,coat=1),.05)]+[s.sph((1.2,y,.26),.045,s.mat('#fff4cf',e=6),n=10) for y in(-.18,.18)]
    e=spoj(s,o);schovaj(e);return e
def kolaj(s,x0,x1,y,z=0):
    d=s.mat('#5b4a3a',rough=.9);k=s.mat('#c2ccd8',metal=.8,rough=.3);s.box(((x0+x1)/2,y,z-.05),(x1-x0,.9,.08),s.mat('#59606b',rough=.95));[s.box((x0+.15+i*.3,y,z),(.1,.74,.04),d) for i in range(int((x1-x0)/.3))];[s.box(((x0+x1)/2,y+q,z+.04),(x1-x0,.035,.05),k) for q in(-.22,.22)]
def jelen(s):
    h=s.mat('#8a5a34',rough=.85);p=s.mat('#e8dcc4',rough=.8);t=s.mat('#2b2018',rough=.7);o=[s.sph((0,0,.78),.24,h,(1.75,.85,.95),18),s.cyl((-.46,0,1.08),.1,.6,h,0,(0,-.55,0),12,.075),s.sph((-.68,0,1.38),.12,h,(1.5,.85,.95),14),s.sph((-.86,0,1.34),.045,t,n=8),s.sph((.42,0,.86),.07,p,n=8)]+[s.cyl((x,y,.32),.04,.66,h,n=8,r2=.055) for x in(-.27,.28) for y in(-.1,.1)]
    for q in(-1,1):
        for P in([(-.62,.06*q,1.46),(-.5,.2*q,1.72),(-.56,.34*q,2.0),(-.68,.36*q,2.2)],[(-.5,.2*q,1.72),(-.74,.26*q,1.86)],[(-.55,.33*q,1.97),(-.36,.42*q,2.14)]):o.append(_mesh(s.line(P,.026,p)))
        o.append(s.sph((-.58,.14*q,1.42),.05,h,(.6,1.6,.8),8))
    return spoj(s,o)
def chalupa(s,k='#4a3426'):return dom(s,'#8a5a34',k,False)
def zasnez(s,f,D,T=(1.35,)):
    P=domy(s,True)
    for i,(x,y,r) in enumerate(D):s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(T[0],)*3);s.point((x,y-1.1*T[0],f(x,y)+.5),13,(1,.6,.22),.12)
    return P
if W=='pam1': # Osturňa: drevenice pod Tatrami, viac pamiatok než ľudí
    s=S('mesto',**NOC);f=lambda x,y:max(0,y-7)**1.3*.2+.05*math.sin(x)*math.cos(y)+.16*max(0,abs(x)-2.2)**1.2;krajina(s,f,-17,17,-10,22,'#2f6b45');vecer(s,10,.75);s.area((-6,-10,8),(0,0,1.5),4,820,(1,.84,.6),True)
    P=[chalupa(s,c) for c in('#4a3426','#3b2a20','#5b3f2a')];schovaj(*P);s.line([(x,y,f(x,y)-.24) for x,y in((0,-10),(.2,-4),(-.2,0),(.3,3),(-.3,6),(.2,10))],.42,s.mat('#a08c6c',rough=.95),typ='NURBS')
    for i in range(7):
        for q in(-1,1):y=-2.6+i*1.75+(.7 if q>0 else 0);x=q*(1.85+.12*(i%2));s.copy(P[(i*2+q)%3],(x,y,f(x,y)+.02),(0,0,-q*.5),(1.25,)*3);s.point((x-q*.75,y-.9,f(x,y)+.5),9,(1,.6,.22),.1) if i<5 else 0
    for i in range(6):
        for q in(-1,1):y=.2+i*1.7;x=q*(3.9+.2*(i%2));s.copy(P[(i+q)%3],(x,y,f(x,y)+.02),(0,0,-q*.3),(1.1,)*3)
    c=kostol(s,False);c.location=(-.5,9.6,f(0,9.6));c.scale=(1.15,)*3;hory(s,0,17,((-8,0,6.0,4.8),(-5,1.5,8.0,5.0),(-2,.4,8.6,4.6),(1.2,1.4,9.6,5.2),(4.4,.3,8.0,4.8),(7.6,1.2,6.8,5.0),(-3.4,-1.6,5.4,3.2),(2.9,-1.5,5.8,3.4)))
    for x,y,c_,r in((-.35,-3.6,'#c8102e',.2),(.35,-3.4,'#1f7ae0',-.3),(.1,-.2,'#ffb52e',2.8)):osoba(s,(x,y,f(x,y)+.12),c_,1.05,r,False)
    les(s,f,lambda x,y:abs(x)>6 and y>-3 or 11.5<y<14 and abs(x)>2,330,-15,15,-3,14,(1,1.9),0,ZELE);hviezdy(s,120,18,20,9,17);s.cam((0,-14.2,6.4),(0,.6,1.9),44,shift=(0,.0));s.render('j4-pam-1',.45)
if W=='pam2': # jeden domček = dvadsať pamiatkových objektov
    s=S('mesto',**NOC);D=DM()['pamiatky']['top'][:6];vecer(s,10,.75);s.area((0,-10,10),(0,0,0),5,860,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45)
    C=(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'),('#cfe0c2','#8e3b2a'),('#f0c9c0','#7a3327'),('#c9d8ea','#8e3b2a'),('#ffe08a','#a8432f'));P=[dom(s,a,b,False,3.2,.72,.8,.95) for a,b in C];Q=[chalupa(s),chalupa(s,'#3b2a20')];schovaj(*P,*Q)
    B=[(-1.75,1.75,5.3,4.1,10),(2.75,1.75,3.3,4.1,6),(-3.3,-2.0,2.0,2.6,4),(-1.1,-2.0,2.0,2.6,4),(1.1,-2.0,2.0,2.6,4),(3.3,-2.0,2.0,2.6,4)]
    for i,(o,(X,Y,a,b,q)) in enumerate(zip(D,B)):
        n=round(o['v']/20);print(o['n'],o['v'],n);zem(s,X,Y,a,b,'#7a7f8c' if i<5 else '#2f6b45');dx=(a-.5)/q
        for j in range(n):
            c,r=j%q,j//q;s.copy((Q if i==5 else P)[(j*5+r)%(2 if i==5 else 6)],(X+(c-(q-1)/2)*dx,Y+b/2-.42-r*.46,.2),None,(.46,)*3)
        s.an(f'd{i}',(X,Y-b/2,.1));s.an(f'h{i}',(X,Y+b/2,.5))
    z=s.mat('#d9d2c2',rough=.8);kr=s.mat('#8e3b2a',rough=.7);X,Y=-1.75,4.35;s.cyl((X,Y+.1,.55),1.9,1.1,s.mat('#3a7d44',rough=.9),0,n=40,r2=1.0);s.box((X,Y,1.55),(1.35,.8,.95),z,.01);[(s.box((X+a_,Y+c_,1.7),(.28,.28,1.3),z),s.cyl((X+a_,Y+c_,2.55),.24,.42,kr,n=4,r2=.01)) for a_ in(-.68,.68) for c_ in(-.35,.35)];[s.box((X+a_,Y-.41,1.65),(.1,.02,.24),s.mat('#ffca70',e=2.4)) for a_ in(-.3,0,.3)]
    s.point((0,2.0,2.0),26,(1,.7,.35),.3);hviezdy(s,110,14,16,6,14);s.cam((0,-14.2,11.6),(0,-.05,.35),49,shift=(0,.0));s.render('j4-pam-2',.45)
if W=='nov1': # zasnežená dedina, na stĺpe prázdne bocianie hniezdo
    s=S('mesto',**NOC);f=lambda x,y:max(0,y-5)**1.3*.22+.05*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#b5cbe8');vecer(s,10,.55);s.area((-5,-10,8),(0,0,2),4,520,(1,.86,.66),True)
    zasnez(s,f,((-2.9,1.4,.3),(2.9,1.9,-.3),(-4.6,4.2,.35),(.9,4.6,-.05),(4.7,4.6,-.35),(-1.6,6.8,.1),(3.2,7.6,-.1)));c=kostol(s);c.location=(-3.2,8.6,f(-3,8.6));c.scale=(1.2,)*3
    hniezdo(s,0,-.4,3.35,1.5);s.sph((0,-.4,3.72),.5,s.mat('#eaf3ff',rough=.6),(1,1,.22),20);s.point((0,-1.8,4.4),26,(1,.92,.75),.3);s.an('hniezdo',(0,-.4,4.1))
    osoba(s,(-1.25,-2.0,0),'#7a5fb0',1.45,-.35);osoba(s,(-.55,-2.15,0),'#c8102e',1.35,.25);osoba(s,(1.7,-1.6,0),'#1f7ae0',1.4,.4)
    les(s,f,lambda x,y:y>9.5 or abs(x)>5.6 and y>-1,380,-15,15,-1,18,(1,1.9));hviezdy(s,140,17,19,7,16);s.cam((0,-14,4.6),(0,.1,2.15),42,shift=(0,.0));s.render('j4-nov-1',.45)
if W=='nov2': # zo štyroch malých obcí je jedna bez bociana
    s=S('mesto',**NOC);vecer(s,10,.75);s.area((0,-10,9),(0,0,1),5,820,(1,.9,.75),True);s.floor(-.06,(.006,.011,.026),.4);P=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);b=bocian(s);schovaj(b);print(DM()['novorodenci']['pasma'][0])
    for i,(X,Y) in enumerate(((-2.25,1.7),(2.25,1.7),(-2.25,-1.9),(2.25,-1.9))):
        zem(s,X,Y,4.0,3.0,'#2f6b45' if i<3 else '#4b5563');s.copy(P[i],(X-1.05,Y+.55,.2),(0,0,.2),(1.15,)*3);s.copy(P[(i+1)%4],(X+1.1,Y+.7,.2),(0,0,-.2),(1.1,)*3);hniezdo(s,X,Y-.25,1.75,.85)
        for x,y in((-1.6,-.6),(1.65,-.5),(1.2,1.2),(-1.7,1.2)):s.copy(rnd.choice(T),(X+x,Y+y,.18),None,(.95,)*3)
        if i<3:s.copy(b,(X+.03,Y-.25,1.98),(0,0,rnd.uniform(-.3,.3)),(1.05,)*3);s.point((X-.6,Y-.6,.8),12,(1,.65,.25),.12);osoba(s,(X+.55,Y-1.0,.2),LUD[i*2],.85,.2,False);osoba(s,(X+.95,Y-.95,.2),LUD[i+4],.5,-.1,False)
        else:sivy(s,X+.6,Y-1.0,.2,.85);osoba(s,(X+.6,Y-1.0,.2),'#7a88a8',.85,.2,False);s.an('bez',(X,Y-.25,2.5))
    s.an('dole',(0,-3.4,.1));hviezdy(s,110,14,16,6,14);s.cam((0,-13.8,8.6),(0,-.1,.75),45,shift=(0,.0));s.render('j4-nov-2',.45)
if W=='kni1': # obecná knižnica večer
    s=S('mesto',bg=(.008,.007,.012));s.floor(0,(.03,.018,.01),.4);vecer(s,9,.35);s.area((0,-8,8),(0,1,1.6),5,700,(1,.88,.66),True);dr=s.mat('#6b4226',rough=.5,coat=.4);s.box((0,3.4,3.2),(12,.15,6.6),s.mat('#2a4a52',rough=.8));C=['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#f0e6d0','#e0457b','#2f5b45']
    for X in(-3.05,0,3.05):
        if X:s.box((X,3.15,2.6),(2.9,.1,5.2),s.mat('#4a2d1a',rough=.7));[s.box((X+q*1.45,2.9,2.6),(.1,.6,5.2),dr,.01) for q in(-1,1)]
        else:s.box((0,3.25,3.1),(2.2,.08,2.4),s.mat('#16264a',e=.4,rough=.5));[s.box((q,3.18,3.1),(.08,.08,2.5),s.mat('#f4ecd8')) for q in(-1.1,0,1.1)];[s.box((0,3.18,z),(2.3,.08,.08),s.mat('#f4ecd8')) for z in(1.9,3.1,4.3)];s.sph((.55,3.17,3.75),.2,s.mat('#fff4cf',e=2.5),(1,.1,1),20);continue
        for r in range(6):
            z=.1+r*.86;s.box((X,2.9,z),(2.9,.6,.07),dr,.01);x=X-1.36
            if r==5:break
            while x<X+1.2:
                w,h=rnd.uniform(.09,.2),rnd.uniform(.5,.72);s.box((x+w/2,2.8,z+.04+h/2),(w-.012,.42,h),s.mat(C[rnd.randrange(9)],rough=.5,coat=.3),.008,rot=(0,rnd.choice((0,0,0,.08)),0));x+=w
    s.poly([(-2.6,-3.2),(2.6,-3.2),(2.6,1.3),(-2.6,1.3)],0,.03,s.mat('#7a2a35',rough=.95));s.cyl((0,-.6,.82),1.35,.1,dr,.02,n=60);s.cyl((0,-.6,.4),.14,.8,dr,n=20)
    for a,c,v in((-.9,'#c8102e',1.6),(.95,'#1f7ae0',1.5),(3.1,'#ffb52e',1.15),(2.35,'#23b39a',1.0)):x,y=1.75*math.sin(a),-.6-1.55*math.cos(a+math.pi);osoba(s,(x,y if a<1.5 else .75,.05),c,v,-a*.3 if a<1.5 else 0,False)
    for x,y,r in((-.55,-.95,.3),(.5,-.95,-.2),(.05,-.15,.1)):[s.box((x+q*.17,y,.91),(.33,.44,.03),s.mat('#fbf4e2',rough=.8,e=.12),.005,rot=(0,q*-.12,r)) for q in(-1,1)]
    s.cyl((0,-.55,.92),.16,.08,s.mat('#c9a040',metal=.8,rough=.25),n=24);s.cyl((0,-.55,1.2),.02,.5,s.mat('#c9a040',metal=.8,rough=.25),n=10);s.cyl((0,-.55,1.5),.34,.3,s.mat('#2f9b6a',rough=.4,e=.5),n=32,r2=.16);s.point((0,-.75,1.3),20,(1,.75,.4),.2)
    rebrik(s,2.4,2.3,4.2,s.mat('#a8743c',rough=.5)) if 'rebrik' in globals() else 0
    osoba(s,(-2.7,.9,0),'#8b5cf6',1.75,.6,False);s.cam((0,-12.8,5.0),(0,.4,2.15),43,shift=(0,.0));bez_odleskov();s.render('j4-kni-1',.45)
if W=='kni2': # päť regálov naplnených podľa podielu obcí s knižnicou
    s=S('mesto',**NOC);D=DM()['kniznice']['pasma'];vecer(s,10,.75);s.floor(-.06,(.006,.011,.026),.4);s.area((0,-10,9),(0,0,1),5,840,(1,.92,.8),True);dr=s.mat('#8a5a34',rough=.5,coat=.4);C=['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#f0e6d0','#e0457b'];P=domy(s);B=budovy(s,(.8,1.2,.6))
    for i,r in enumerate(D): # 50 miest na knihy, jedna kniha = 2 percentá
        X=(i-2)*1.72;n=round(r['p']/2);print(r['n'],round(r['p']),n);s.box((X,.35,1.75),(1.5,.06,3.3),s.mat('#4a2d1a',rough=.7));[s.box((X+q*.74,.1,1.75),(.07,.55,3.4),dr,.01) for q in(-1,1)];s.cyl((X,0,.02),1.0,.1,s.mat('#14233c',rough=.4,coat=.4),.02,n=48)
        for j in range(6):s.box((X,.1,.12+j*.65),(1.5,.55,.06),dr,.01)
        for k in range(n):j,q=k//10,k%10;h=(.5,.44,.53,.47)[(k*7+i)%4];s.box((X-.63+q*.14,.02,.15+j*.65+h/2),(.122,.4,h),s.mat(C[(k*5+i*3)%8],rough=.45,coat=.3,e=.12),.008)
        for j in range(min(i+1,4)):s.copy(P[(i+j)%4] if i<3 or j%2 else B[j%3],(X+((j%2)-.5*(min(i+1,2)-1))*.62,-.05+(j//2)*.35,3.43),None,(.46 if i<3 or j%2 else .75,)*3)
        s.point((X,-1.1,2.6),7,(1,.8,.5),.2);s.an(f'd{i}',(X,-.8,0));s.an(f'h{i}',(X,0,4.1))
    osoba(s,(-2.6,-1.35,0),'#ffb52e',1.05,math.pi+.2,False);osoba(s,(2.55,-1.35,0),'#c8102e',1.1,math.pi-.2,False);hviezdy(s,110,14,16,6,14);s.cam((0,-14.5,4.8),(0,0,1.75),46,shift=(0,.0));s.render('j4-kni-2',.45)
if W=='fir1': # Štúrovo: mesto s kanceláriami pri Dunaji, most a bazilika na druhom brehu
    s=S('mesto',**NOC);vecer(s,10,.7);s.area((-5,-10,8),(0,0,1.5),4,820,(1,.88,.66),True);s.poly([(-30,-14),(30,-14),(30,40),(-30,40)],-.3,-.1,s.mat('#123a5e',rough=.12,coat=1));zem(s,0,-1.6,9.4,6.2,'#5b6474',.35);s.box((0,12.5,.2),(34,8,.8),s.mat('#2b5a46',rough=.9),.2)
    B=budovy(s,(1.2,1.9,.9,1.5,2.3));P=domy(s);w=s.mat('#8fd0ff',e=.9,rough=.1);g=s.mat('#2c4a6e',rough=.15,coat=1)
    for i,(x,y,k) in enumerate(((-3.7,.5,1.5),(-2.7,.7,1.5),(2.6,.6,1.5),(3.6,.4,1.5),(-1.75,.6,1.3),(1.6,.75,1.35))):s.copy(B[(i*2+1)%5],(x,y,.35),None,(k,)*3)
    for x,y,r,i in((-3.6,-1.6,.25,0),(3.55,-1.7,-.25,1),(-2.2,-1.1,.1,2),(2.2,-1.2,-.1,3)):s.copy(P[i],(x,y,.35),(0,0,r),(1.15,)*3);s.point((x,y-.9,.9),11,(1,.62,.25),.12)
    ok=s.mat('#4f8a5b',metal=.3,rough=.45,e=.05) # most s piatimi oblúkmi
    for i in range(5):y=2.2+i*1.45;[s.line([(q*.42,y+1.45*t/12,.55+.85*math.sin(math.pi*t/12)) for t in range(13)],.05,ok) for q in(-1,1)];[s.cyl((q*.42,y+1.45*t/5,.55+.42*math.sin(math.pi*t/5)),.018,.85*math.sin(math.pi*t/5),ok,n=6) for q in(-1,1) for t in range(1,5)];s.box((0,y,.1),(1.2,.3,.9),s.mat('#c9c2b0',rough=.9),.05)
    s.box((0,5.4,.52),(.9,7.6,.1),s.mat('#6b7585',rough=.7));s.point((0,4.6,2.2),45,(1,.75,.4),.3)
    b=s.mat('#f0e6d2',rough=.7);X,Y,Z=0,11.8,2.3;s.cyl((X,Y,1.0),3.4,2.6,s.mat('#2f6b45',rough=.95),n=30,r2=2.4);s.box((X,Y,Z+.9),(3.6,1.8,1.9),b,.02);[s.cyl((X-1.4+i*.56,Y-1.05,Z+.85),.1,1.6,b,n=14) for i in range(6)];s.cyl((X,Y,Z+2.3),.95,1.1,b,n=30);s.sph((X,Y,Z+2.85),.98,s.mat('#5fa58f',rough=.4,e=.12),(1,1,1.05),32);[s.box((X+q*1.55,Y-.5,Z+1.7),(.6,.6,1.6),b,.02) for q in(-1,1)];[s.sph((X+q*1.55,Y-.5,Z+2.55),.34,s.mat('#5fa58f',rough=.4,e=.12),n=20) for q in(-1,1)];s.point((X,Y-3.4,Z+1.2),120,(1,.78,.45),.6)
    ku=s.mat('#8a5a34',rough=.5,coat=.4) # ľudia s kufríkmi
    for x,y,c,r in((-1.2,-2.9,'#1f7ae0',.3),(-.35,-3.3,'#c8102e',-.2),(.6,-2.8,'#ffb52e',.2),(1.45,-3.25,'#8b5cf6',-.4),(-.2,-1.7,'#23b39a',.1)):osoba(s,(x,y,.35),c,1.25,r,False);s.box((x+.27,y-.06,.62),(.22,.09,.17),ku,.02)
    hviezdy(s,140,20,24,9,20);s.cam((0,-14.4,6.6),(0,.4,1.85),39,shift=(0,.05));s.render('j4-fir-1',.45)
if W=='fir2': # koľko ľudí pripadá na jednu firmu
    s=S('mesto',**NOC);F=DM()['firmy'];D=[(o['n'],o['ludi']) for o in F['top'][:5]]+[('Slovensko',F['ludiSR'])];vecer(s,10,.7);s.area((0,-10,10),(0,0,0),5,860,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);ku=s.mat('#ffc04d',rough=.4,e=.6);B=budovy(s,(1.15,1.5,.95,1.3,1.05))
    for i,(n,v) in enumerate(D):
        Y=2.9-i*1.3;k=round(v);print(n,v,k);sr=i==5;zem(s,0,Y,8.7,.98,'#3b4a6b' if not sr else '#7a5a1e',.16);s.copy(B[i%5],(-3.85,Y+.12,.16),None,(.85,)*3);s.box((-3.85,Y-.32,.34),(.3,.12,.22),ku,.03);s.tor((-3.85,Y-.32,.47),.07,.018,ku,(math.pi/2,0,0))
        for j in range(k):osoba(s,(-3.12+j*.385,Y-.1,.16),LUD[(j*3+i)%8],.88,rnd.uniform(-.25,.25),False)
        s.an(f'd{i}',(-4.3,Y-.5,.16));s.an(f'k{i}',(-3.12+k*.385,Y-.1,.5))
    hviezdy(s,90,14,16,6,14);s.cam((0,-13.8,10.6),(0,-.25,.3),46,shift=(0,.0));s.render('j4-fir-2',.45)
if W=='vla1': # stanica v podvečer
    s=S('mesto',**NOC);vecer(s,10,.7);s.area((-4,-10,9),(0,0,1.5),5,840,(1,.88,.68),True);s.floor(-.15,(.012,.016,.028),.6);r_=vagon(s,'#c8102e');rc=vagon(s,'#c8102e',True);m_=vagon(s,'#1f5fc0');mc=vagon(s,'#1f5fc0',True);z_=vagon(s,'#23a06a');zc=vagon(s,'#23a06a',True);G_=math.pi/2
    # koľaje sa zbiehajú do diaľky
    for i,(X,a,c,y0,k) in enumerate(((-3.3,m_,mc,-1.2,5),(-1.35,r_,rc,.6,5),(1.35,z_,zc,-2.2,6),(3.3,r_,rc,2.0,4))):
        kv=s.mat('#c2ccd8',metal=.8,rough=.3);s.box((X,6,-.08),(1.15,30,.1),s.mat('#59606b',rough=.95));[s.box((X,-8+j*.42,0),(1.0,.14,.05),s.mat('#5b4a3a',rough=.9)) for j in range(56)];[s.box((X+q,6,.05),(.05,30,.06),kv) for q in(-.3,.3)]
        s.copy(c,(X,y0+.95*1.4,.08),(0,0,-G_),(1.4,1.55,1.75));[s.copy(a,(X,y0+(j+1)*2.72+.95*1.4,.08),(0,0,-G_),(1.4,1.55,1.75)) for j in range(k)];s.point((X,y0-1.6,.7),9,(1,.9,.65),.1)
    for X in(0,-4.75,4.75):
        s.box((X,5,.14),(1.25,26,.42),s.mat('#8a93a3',rough=.8),.03);[s.box((X+q*.55,5,.36),(.06,26,.02),s.mat('#ffd23e',e=.5)) for q in(-1,1)]
        for y in(-1.5,1.5,4.5,7.5):s.cyl((X,y,1.5),.05,2.3,s.mat('#26364a',metal=.5),n=12);s.box((X,y+.0,2.72),(1.3,2.9,.08),s.mat('#2f4470',rough=.4,coat=.5),.02);s.box((X,y,2.65),(.1,2.0,.05),s.mat('#ffe2b0',e=3));s.point((X,y-.4,2.4),9,(1,.8,.5),.2)
    for i in range(15):x=rnd.choice((0,0,-4.75,4.75))+rnd.uniform(-.35,.35);y=-3.6+i*.72;osoba(s,(x,y,.35),LUD[i%8],1.2,rnd.uniform(-1,1),False)
    hodiny(s,(0,-2.9,3.35),.5,17,24);s.cyl((0,-2.75,1.75),.05,2.8,s.mat('#26364a',metal=.5),n=12);s.box((0,14.5,2.2),(7.5,1.4,4.4),s.mat('#e9dcc3',rough=.8),.02);[s.box((-3+i*.75,13.75,z),(.34,.05,.8),s.mat('#ffca70',e=2.2)) for i in range(9) for z in(1.6,3.2)];s.point((0,12.4,3),60,(1,.75,.4),.5)
    hviezdy(s,130,17,19,7,17);s.cam((0,-15.2,6.4),(0,.6,1.7),42,shift=(0,.0));s.render('j4-vla-1',.5)
if W=='vla2': # jeden vozeň = dvadsať vlakov za deň
    s=S('mesto',**NOC);D=DM()['stanice']['top'][:5];vecer(s,10,.75);s.area((0,-10,9),(0,0,0),5,860,(1,.92,.8),True);s.floor(-.12,(.006,.012,.02),.55);C=('#c8102e','#1f5fc0','#23a06a','#ff8a3c','#8b5cf6');T=[strom(s,0,z) for z in ZELE];schovaj(*T);P=domy(s);K=.225
    for i,o in enumerate(D):
        Y=2.75-i*1.5;n=round(o['v']/20);print(o['n'],o['v'],n);s.box((0,Y,-.02),(9.4,1.35,.1),s.mat('#2b5a40',rough=.9),.03);kolaj(s,-4.55,4.6,Y-.22,.07);a=vagon(s,C[i]);c=vagon(s,C[i],True)
        for j in range(n):s.copy(c if j==n-1 else a,(-4.28+j*1.95*K,Y-.22,.13),None,(K,.62*K/.225,.62*K/.225))
        s.an(f'd{i}',(-4.5,Y-.55,.1));s.an(f'k{i}',(-4.28+n*1.95*K+.15,Y-.22,.35));s.point((-4.28+n*1.95*K+.25,Y-.6,.4),3,(1,.9,.6),.05)
        for x in np.arange(-4.3,4.5,.62):s.copy(rnd.choice(T),(x+rnd.uniform(-.1,.1),Y+.42,.02),None,(rnd.uniform(.4,.55),)*3) if (x+4.5)>i*.1 and rnd.random()<.75 else s.copy(rnd.choice(P),(x,Y+.42,.02),None,(.36,)*3)
    hviezdy(s,100,14,16,6,14);s.cam((0,-13.6,9.8),(0,-.2,.35),42.5,shift=(0,.0));s.render('j4-vla-2',.45)
if W=='ded1': # tri najväčšie dediny, jedna postava = sto ľudí
    s=S('mesto',**{**R,**NOC});D={o['n']:o['v'] for o in DM()['dediny']};vecer(s,10,.75);s.area((0,-11,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);P=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T)
    for i,n in enumerate(('Smižany','Bernolákovo','Dunajská Lužná')):
        X=(i-1)*3.0;zem(s,X,-.2,2.75,5.6);k=round(D[n]/100);print(n,D[n],k);dav(s,k,X,.75,10,lambda j:rnd.choice(LUD),.66,.25,.27,.2)
        if i==1:c=kostol(s,False);c.location=(X+.1,2.15,.2);c.scale=(.8,)*3;[s.copy(P[j],(X+a,1.75,.2),(0,0,-a*.2),(.75,)*3) for j,a in((0,-.95),(2,1.0))]
        elif i==0:hory(s,X,2.7,((-.75,0,1.7,.75),(0,.25,2.3,.85),(.8,.1,1.8,.75)));[s.copy(P[j],(X+a,1.65,.2),None,(.72,)*3) for j,a in((1,-.85),(3,0),(0,.85))]
        else:[s.copy(P[(j*3+1)%4],(X+a,b,.2),None,(.72,)*3) for j,(a,b) in enumerate(((-.85,1.6),(0,1.7),(.85,1.6),(-.4,2.4),(.45,2.4)))];[s.copy(T[j%3],(X+a,2.2,.18),None,(1.1,)*3) for j,a in enumerate((-1.1,1.1))]
        s.point((X,1.0,1.2),16,(1,.72,.35),.2);s.an(f'm{i}',(X,-3.05,.1))
    hviezdy(s,120,14,16,6,15);s.cam((0,-16.5,13.2),(0,-.1,.3),37,shift=(0,.045));s.render('j4-ded-1',.45)
if W=='oby1': # 54 postáv na skutočnom teréne, jedna = 100 000 obyvateľov
    s=S('mesto',**R);relief(s,he=.7,st=[(90,'#2f6b4a'),(400,'#3a7d52'),(800,'#2f7a4d'),(1200,'#5f8a70'),(1700,'#b9c9c6'),(2300,'#ffffff')]);KR={}
    for o in O:KR.setdefault(o['kraj'],[]).append(o)
    q={k:sum(o['obyv'] for o in v)/1e5 for k,v in KR.items()};n={k:int(v) for k,v in q.items()}
    for k in sorted(q,key=lambda k:-(q[k]%1))[:54-sum(n.values())]:n[k]+=1
    print(n,sum(n.values()));B=[]
    for k,v in KR.items():
        Z=[xy(*max(v,key=lambda o:o['obyv'])['p'])];L=[xy(*o['p']) for o in v if o['obyv']>400];Lp={xy(*o['p']):o['p'] for o in v}
        while len(Z)<n[k]:Z.append(max(L,key=lambda p:min(math.dist(p,z) for z in Z+B)))
        B+=Z
        for x,y in Z:la,lo=Lp[(x,y)];h=vyska(la,lo);osoba(s,(x,y,h-.02),LUD[len(B)%8 if 0 else rnd.randrange(8)],.62,rnd.uniform(-.4,.4),False);s.cyl((x,y,h),.11,.02,s.mat('#ffc04d',e=1.4),n=20)
    s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.area((0,-10,9),(0,0,0),5,560,(1,.95,.85),True);s.cam((0,-12.6,13.4),(0,.1,0),33,shift=(0,.035));s.render('j4-oby-1',.4)
if W=='det1': # ihrisko: na hojdačke deti prevážia seniorov
    s=S('mesto',**{**R,**NOC});f=lambda x,y:max(0,y-6.5)**1.3*.25+.03*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#2f6b45');vecer(s,10,.75);s.area((-5,-11,9),(0,0,1.5),5,880,(1,.88,.66),True);s.cyl((0,-.3,.03),3.9,.08,s.mat('#d8b27a',rough=.95),.03,n=70)
    a=.24;s.cyl((0,-.6,.5),.34,1.0,s.mat('#1f5fc0',rough=.4,coat=.5),0,n=30,r2=.1);b=s.box((0,-.6,1.02),(6.2,.42,.14),s.mat('#ff5a3c',rough=.35,coat=.6),.05,rot=(0,-a,0)) # ľavý koniec dole
    H=lambda x:1.1+x*math.tan(a)
    for x,c,v in((-2.75,'#ffb52e',1.05),(-2.2,'#23b39a',.95),(-1.65,'#e0457b',1.0),(-1.1,'#8b5cf6',.9)):osoba(s,(x,-.6,H(x)-.02),c,v,math.pi/2*0,False)
    for x,c,v in((2.65,'#5a6f9c',1.35),(1.95,'#7a5fb0',1.3)):osoba(s,(x,-.6,H(x)-.02),c,v,0,False);sivy(s,x,-.6,H(x)-.02,v)
    kv=s.mat('#ffc04d',rough=.35,coat=.5) # hojdačky a šmykľavka
    for x in(-3.3,-1.0):s.line([(x-.35,2.0,0),(x,2.3,2.4),(x+.0,2.3,2.4),(x-.35,2.7,0)],.05,kv)
    s.cyl((-2.15,2.3,2.4),.05,2.4,kv,0,(0,math.pi/2,0),12)
    for x,c in((-2.7,'#c8102e'),(-1.6,'#1f7ae0')):[s.line([(x+q,2.3,2.4),(x+q,2.0,.75)],.012,s.mat('#e8eef5')) for q in(-.16,.16)];s.box((x,2.0,.72),(.4,.22,.05),kv);osoba(s,(x,2.0,.72),c,.9,.1,False)
    TX,TY=.75,3.1;s.box((TX,TY,1.7),(1.0,1.0,.1),kv,.03);[s.cyl((TX+p,TY+q,1.2),.05,2.4,s.mat('#23b39a',rough=.4),n=12) for p in(-.45,.45) for q in(-.45,.45)];strecha(s,TX,TY,2.4,1.3,1.3,.6,s.mat('#c8102e',rough=.5),.06);o_=s.box((TX,TY-1.45,.9),(.7,2.5,.07),s.mat('#5fb0ff',rough=.2,coat=1),.02);o_.rotation_euler=(.68,0,0);osoba(s,(TX,TY-.2,1.75),'#ffb52e',.85,0,False)
    for x,y,c,v in((-.8,-3.0,'#c8102e',.9),(.2,-2.9,'#1f7ae0',.85),(3.2,-2.4,'#23b39a',.95),(-3.3,-2.6,'#ff6a3c',.9)):osoba(s,(x,y,.05),c,v,rnd.uniform(-.6,.6),False)
    s.sph((-.3,-3.25,.2),.18,s.mat('#ffffff',rough=.4),n=20);P=domy(s)
    for i,(x,y,r) in enumerate(((-4.7,5.4,.3),(-1.7,6.2,.1),(1.6,6.3,-.1),(4.8,5.3,-.3))):s.copy(P[i],(x,y,f(x,y)),(0,0,r),(1.6,)*3);s.point((x,y-1.5,f(x,y)+.7),22,(1,.62,.25),.15)
    les(s,f,lambda x,y:y>8 or abs(x)>5.6 and y>-3,430,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,17,21,8,18);s.cam((0,-17,7.6),(0,.5,1.7),32,shift=(0,.02));s.render('j4-det-1',.45)
if W=='par1': # dedina v národnom parku
    s=S('mesto',**{**R,**NOC});f=lambda x,y:max(0,abs(x)-2.6)**1.4*.32+max(0,y-7.5)**1.35*.32+.05*math.sin(x*1.3)*math.cos(y);krajina(s,f,-17,17,-12,24,'#2f6b45');vecer(s,10,.75);s.area((-5,-11,9),(0,0,1.5),5,880,(1,.86,.62),True)
    s.line([(x,y,f(x,y)-1.06) for x,y in((-3.0,-14),(-1.6,-5),(-2.0,-1.5),(-1.2,2),(-1.7,5),(-.6,9))],1.2,s.mat('#2f8fd0',rough=.08,coat=1,e=.12),typ='NURBS');P=domy(s)
    for i,(x,y,r) in enumerate(((.6,1.6,-.15),(2.2,2.6,-.3),(.2,4.2,0),(2.0,5.4,-.2),(-3.2,3.4,.4),(3.7,.9,-.45))):s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.25,)*3);s.point((x,y-1.15,f(x,y)+.5),15,(1,.6,.22),.12)
    c=kostol(s,False);c.location=(.2,6.8,f(.2,6.8));c.scale=(1.2,)*3;s.point((-.4,5.4,1.2),26,(1,.65,.28),.2);hory(s,0,15.5,((-8.5,1,7.5,5.0),(-5.2,2.5,9.8,5.4),(-1.8,1.4,11.2,5.2),(1.8,2.2,12.4,5.8),(5.2,1.2,10.2,5.2),(8.6,2.0,8,5.2)))
    j=jelen(s);j.location=(2.35,-2.9,f(2.35,-2.9));j.scale=(1.35,)*3;j.rotation_euler=(0,0,.25);dr=s.mat('#6b4a30',rough=.8);X,Y=-.35,-2.9 # smerovník
    s.cyl((X,Y,.95),.07,1.9,dr,n=14)
    for z,q,m in((1.68,1,'#ffc04d'),(1.28,-1,'#fbfcff')):o=s.poly([(-.5*q,-.15),(.45*q,-.15),(.68*q,0),(.45*q,.15),(-.5*q,.15)][::q],-.03,.03,s.mat(m,rough=.5,e=.3),.01);o.rotation_euler=(math.pi/2,0,0);o.location=(X+.05*q,Y-.1,z)
    osoba(s,(-.95,-3.3,.03),'#c8102e',1.25,math.pi+.4,False);osoba(s,(.25,-3.5,.03),'#1f7ae0',1.2,math.pi-.3,False);s.box((-.95,-3.5,.62),(.26,.16,.34),s.mat('#ffb52e',rough=.6),.05)
    les(s,f,lambda x,y:(abs(x)>4.4 or y>8.6) and y>-3.5,620,-15,15,-3.5,15,(1,2.1),0,ZELE);hviezdy(s,140,18,22,10,19);s.cam((0,-17,6.8),(0,.4,2.0),31.5,shift=(0,.02));s.render('j4-par-1',.45)
