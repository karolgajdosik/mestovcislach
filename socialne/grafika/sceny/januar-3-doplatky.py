"""Scény Doplatkov na 11. až 17. januára 2027: python3 januar-3-doplatky.py pom1|pom2|pre1|pre2|sob1|sob2|sti1|sti2|mam1|mam2|cre1|cre2|vyd1|vyd2 (náhľad PCT=40)"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3')).items() if not k.startswith('__')})
rnd.seed(29);DD=lambda:DM('-doplatky');ZEL='#22c48a';BI='#f4f7f6'
def stupen(s,x,y,h,c,r=.78):
    """Podstavec so svietiacim okrajom, vráti výšku hornej plochy"""
    s.cyl((x,y,h/2),r,h,s.mat('#132a2c',rough=.3,coat=.6),.04,n=60);s.tor((x,y,h),r*.96,.025,s.mat(c,e=1.8));return h
def vozik(s,p,k=1,rz=0,c='#1f7ae0'):
    t=s.mat('#14181f',rough=.5);kv=s.mat('#c9d3de',metal=.8,rough=.25);m=s.mat(c,rough=.6);o=[]
    for x in(-.36,.36):
        o+=[s.tor((x,.1,.36),.33,.035,t,(0,math.pi/2,0)),s.tor((x,.1,.36),.28,.012,kv,(0,math.pi/2,0)),s.cyl((x,.1,.36),.05,.06,kv,0,(0,math.pi/2,0),16),s.tor((x*.86,-.48,.1),.085,.028,t,(0,math.pi/2,0)),s.box((x*.8,-.02,.78),(.07,.5,.06),t,.02),s.cyl((x*.8,.3,.95),.022,.75,kv,n=10),s.cyl((x*.8,.42,1.32),.028,.24,t,0,(math.pi/2,0,0),12),s.cyl((x*.8,-.3,.36),.02,.5,kv,0,(.55,0,0),10),s.box((x*.5,-.62,.12),(.24,.2,.03),t,.01)]
        for a in range(8):q=a*math.pi/4;o.append(s.cyl((x,.1+.14*math.cos(q),.36+.14*math.sin(q)),.008,.28,kv,0,(q+math.pi/2 if 0 else math.pi/2-q,0,0),6))
    o+=[s.box((0,.0,.52),(.6,.54,.09),m,.03),s.box((0,.29,.93),(.6,.07,.62),m,.03)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def okuliare(s,p,k=1,c='#ff5f7a',rz=0):
    m=s.mat(c,rough=.3,coat=.6);g=s.mat('#bfe8ff',rough=.05,alpha=.35,coat=1,e=.15);o=[];
    for x in(-.27,.27):o+=[s.tor((x,0,0),.21,.032,m,(math.pi/2,0,0)),s.cyl((x,0,0),.2,.015,g,0,(math.pi/2,0,0),40),s.cyl((x*1.82,.28,.03),.02,.58,m,0,(math.pi/2,0,0),10)]
    o.append(s.cyl((0,0,.05),.022,.14,m,0,(0,math.pi/2,0),10));e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=(-.08,0,rz);return e
def sluch(s,p,k=1,c='#e6b999'):
    """Načúvací prístroj za ucho"""
    m=s.mat(c,rough=.3,coat=.6);P=[(.0,0,-.3),(-.12,0,-.1),(-.12,0,.16),(.0,0,.36),(.17,0,.36)];o=[_mesh(s.line(P,.105,m,typ='NURBS')),s.sph((0,0,-.3),.1,m,n=16),_mesh(s.line([(.15,0,.36),(.36,0,.3),(.42,0,.02),(.34,0,-.16)],.026,s.mat('#dff3ff',rough=.1,alpha=.7,coat=1),typ='NURBS')),s.sph((.32,-.02,-.22),.1,s.mat('#bfe6ff',rough=.1,coat=1,e=.15),(1,1,.9),16),s.cyl((-.13,-.1,.1),.03,.03,s.mat('#7a5a44'),0,(math.pi/2,0,0),16)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
_mesh=import_module('januar-2')._mesh if hasattr(import_module('januar-2'),'_mesh') else None
def barle(s,p,k=1,c='#ffb52e'):
    m=s.mat('#c9d3de',metal=.8,rough=.25);t=s.mat(c,rough=.5);o=[]
    for x,r in((-.17,.12),(.17,-.12)):o+=[s.cyl((x,0,.62),.028,1.24,m,0,(0,r,0),12),s.box((x+r*.62*.6+(-.0),-.09,1.02),(.07,.26,.06),t,.02),s.cyl((x+r*1.32*.55,.0,1.42),.028,.42,m,0,(0,r,0),12),s.tor((x+r*.8,.0,1.6),.085,.028,t,(0,0,0)),s.cyl((x-r*.6,0,.03),.045,.07,s.mat('#14181f'),n=12)]
    e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
def obvaz(s,p,k=1):
    b=s.mat('#fbf8ee',rough=.95);o=[s.cyl((0,0,0),.26,.34,b,.02,(0,math.pi/2,0),40),s.cyl((0,0,0),.07,.345,s.mat('#c9c2ae',rough=.9),0,(0,math.pi/2,0),24),s.box((0,-.3,-.245),(.33,.5,.02),b)]+[s.tor((x,0,0),.262,.006,s.mat('#d8d2bf',rough=.9),(0,math.pi/2,0)) for x in(-.1,0,.1)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
def orteza(s,p,k=1):
    """Koleno v ortéze"""
    ko=s.mat('#e8b893',rough=.6);m=s.mat('#26364a',rough=.6);z=s.mat('#38a0ff',rough=.4,e=.2);o=[s.cyl((0,0,.95),.2,.9,ko,0,(.12,0,0),28,.24),s.cyl((0,-.02,.28),.13,.7,ko,0,(-.1,0,0),28,.19),s.sph((0,-.08,.58),.2,ko,n=20),s.cyl((0,-.03,.95),.235,.32,m,.02,(.12,0,0),32),s.cyl((0,-.03,.28),.185,.3,m,.02,(-.1,0,0),32),s.box((0,-.1,-.06),(.2,.42,.12),s.mat('#f4f7f6',rough=.5),.05)]+[s.box((x*.225,-.03,.62),(.035,.08,.78),z,.01) for x in(-1,1)]+[s.cyl((x*.25,-.04,.6),.075,.04,z,0,(0,math.pi/2,0),24) for x in(-1,1)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
def glukomer(s,p,k=1):
    o=[s.box((0,0,0),(.42,.1,.68),s.mat(BI,rough=.3,coat=.5),.07),s.box((0,-.052,.12),(.32,.02,.28),s.mat('#0f2a26',rough=.2),.01),s.cyl((0,-.06,-.17),.055,.03,s.mat('#38c8ff',e=.8),0,(math.pi/2,0,0),20),s.box((0,0,-.42),(.1,.02,.2),s.mat('#ffd23e',e=.3))];[o.append(s.box((-.09+i*.09,-.066,.12),(.05,.01,.16),s.mat('#2dffa6',e=2))) for i in range(3)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
if W=='pom1':
    s=S('doplatky',**{**R,**STUDIO});studio(s,.85,760)
    for i,(x,y,h_,c,r) in enumerate(((0,1.6,1.5,'#2dffa6',1.05),(-2.35,.9,.95,'#38c8ff',.8),(2.35,.9,.95,'#ffb52e',.8),(-2.5,-1.35,.45,'#ff8aa0',.78),(0,-1.2,.45,'#a98bff',.78),(2.5,-1.35,.45,'#ff8a3c',.78))):
        z=stupen(s,x,y,h_,c,r)
        [lambda:vozik(s,(x,y,z),1.35,-.35),lambda:orteza(s,(x,y,z+.14),1.05),lambda:barle(s,(x,y,z),1.05),lambda:okuliare(s,(x,y-.2,z+.45),1.25),lambda:sluch(s,(x-.12,y,z+.62),1.35),lambda:obvaz(s,(x,y,z+.36),1.35)][i]();s.an(f'p{i}',(x,y-r,.0));s.an(f'h{i}',(x,y,z+1.2))
    osoba(s,(-1.25,-2.9,0),'#ffffff',1.35,math.pi-.3,False);osoba(s,(1.25,-2.9,0),'#c8102e',1.35,math.pi+.3,False);s.cross((0,3.6,4.6),.5,s.mat('#2dffa6',e=2.2),h=.14,up=True);s.cam((0,-17.5,7.6),(0,0,1.75),35,shift=(0,.03));s.render('j3-pom-1',.45)
if W=='pom2':
    s=S('doplatky',**STUDIO);studio(s,.85,740);D={x['k']:x['p'] for x in DD()['pomocky']['skupiny']}
    for i,(k_,c) in enumerate((('A','#ff8a3c'),('J','#38c8ff'),('N','#a98bff'),('L','#2dffa6'),('D','#ffd23e'))): # výška podstavca = počet položiek skupiny
        X=(i-2)*1.72;h_=D[k_]/760*2.7;z=stupen(s,X,0,h_,c,.74);print(k_,D[k_])
        [lambda:obvaz(s,(X,0,z+.34),1.25),lambda:orteza(s,(X,0,z+.12),.78),lambda:sluch(s,(X-.1,0,z+.58),1.2),lambda:vozik(s,(X,0,z),.88,-.35),lambda:glukomer(s,(X,0,z+.6),1.1)][i]();s.an(f'd{i}',(X,-.75,0));s.an(f'v{i}',(X,-.74,max(.5,h_*.5)));s.an(f'h{i}',(X,0,z+1.3))
    s.cam((0,-14.6,5.0),(0,0,1.95),46,shift=(0,.0));s.render('j3-pom-2',.45)
def izba(s,c='#25586a',pod='#5f6f7c'):vecer(s,9,.4);s.area((0,-7,8),(0,1,1.4),5,620,(1,.94,.85),True);s.box((0,2.6,5),(16,.2,10.4),s.mat(c,rough=.8));s.poly([(-9,-10),(9,-10),(9,2.6),(-9,2.6)],-.1,0,s.mat(pod,rough=.4,coat=.3))
def tlakomer(s,p,k=1):
    o=[s.box((0,0,.3),(.8,.5,.6),s.mat(BI,rough=.3,coat=.5),.08),s.box((0,-.255,.38),(.62,.02,.3),s.mat('#0f2a26',rough=.2),.01),s.cyl((-.2,-.26,.12),.06,.03,s.mat('#ff5a4a',e=.8),0,(math.pi/2,0,0),20),s.cyl((.1,-.26,.12),.06,.03,s.mat('#38c8ff',e=.8),0,(math.pi/2,0,0),20)]+[s.box((-.2+i*.13,-.27,.38),(.07,.01,.18),s.mat('#2dffa6',e=2)) for i in(0,1,2.4)];o+=[_mesh(s.line([(.4,0,.2),(.7,-.1,.1),(.75,-.3,.3),(1.0,-.2,.45)],.03,s.mat('#26364a'),typ='NURBS')),s.cyl((1.05,-.1,.5),.24,.42,s.mat('#2a6fd0',rough=.7),.03,(0,.2,0),32)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
if W=='pre1':
    s=S('doplatky',bg=(.006,.016,.02));izba(s);b=s.mat('#f6faf8',rough=.5);osoba(s,(-.62,.35,0),'#ffffff',2.3,-.55,False);s.line([(-.42,.05,1.45),(-.38,-.08,1.15),(-.2,-.1,1.05),(-.08,.0,1.2)],.03,s.mat(ZEL,e=.6),typ='NURBS')
    s.box((1.15,.35,.5),(1.0,.8,.16),s.mat('#3fb5a3',rough=.6),.05);s.cyl((1.15,.35,.24),.08,.48,s.mat('#c9d3de',metal=.8));s.cyl((1.15,.35,.03),.42,.06,s.mat('#26364a'));osoba(s,(1.15,.35,.26),'#c8102e',2.0,-.35,False);s.cyl((.82,.12,1.18),.13,.3,s.mat('#2a6fd0',rough=.7),.02,(.25,-.4,0),24) # manžeta na ruke
    s.box((-2.7,1.0,.55),(1.5,.8,1.1),b,.04);tlakomer(s,(-2.95,.9,1.1),.9);[s.cyl((-2.35+i*.16,.75,1.28),.05,.36,s.mat(c,rough=.2,coat=1,e=.15),.01,n=16) for i,c in enumerate(('#c8102e','#8b2fc9','#ffb52e'))]
    s.box((3.1,1.6,.06),(1.0,.8,.12),b,.03);s.box((3.1,1.95,1.2),(.12,.08,2.3),s.mat('#c9d3de',metal=.8));s.box((3.1,1.9,2.4),(.7,.12,.35),s.mat('#0f2a26',rough=.2),.02);[s.box((2.95+i*.15,1.83,2.4),(.08,.02,.18),s.mat('#2dffa6',e=2)) for i in range(3)] # váha s výškomerom
    s.box((-1.5,2.45,3.35),(3.2,.08,1.5),s.mat('#0d2026',rough=.3),.03);E=[(-1.45,0),(-1.0,0),(-.85,.12),(-.7,0),(-.55,0),(-.45,-.14),(-.33,.6),(-.2,-.28),(-.08,0),(.15,0),(.32,.18),(.5,0),(.7,0),(.8,-.14),(.92,.6),(1.05,-.28),(1.17,0),(1.45,0)];s.line([(-1.5+x,2.38,3.3+z) for x,z in E],.03,s.mat('#2dffa6',e=3)) # EKG
    s.box((1.75,2.45,3.25),(1.5,.08,1.9),b,.03);[s.box((1.75-(.55-.12*r)*.5+j*(.55-.12*r)/max(1,r),2.38,3.9-r*.32),(.26-.045*r,.02,.26-.045*r),s.mat('#26364a')) for r in range(1,5) for j in range(r+1)];s.box((1.75,2.38,3.92),(.3,.02,.3),s.mat('#26364a'))
    s.cam((0,-12.4,4.9),(0,.3,1.95),46,shift=(0,.0));s.render('j3-pre-1',.45)
if W=='pre2':
    s=S('doplatky',**STUDIO);studio(s,.85,720);PO=[(-2.55,1.2,'#38c8ff'),(0,1.5,'#2dffa6'),(2.55,1.2,'#ff8aa0'),(-2.55,-1.75,'#ffb52e'),(0,-1.55,'#a98bff'),(2.55,-1.75,'#ff8a3c')];b=s.mat(BI,rough=.4)
    for i,(x,y,c) in enumerate(PO):
        z=stupen(s,x,y,.35,c,.95);s.an(f'p{i}',(x,y-.95,.0))
        if i==0:tlakomer(s,(x-.25,y,z),.95)
        elif i==1:
            s.box((x,y,z+.08),(1.0,.9,.16),b,.05);s.box((x,y-.12,z+.17),(.5,.25,.03),s.mat('#0f2a26',rough=.2));[s.box((x-.12+j*.12,y-.12,z+.19),(.06,.14,.01),s.mat('#2dffa6',e=2)) for j in range(3)];osoba(s,(x,y+.22,z+.16),'#1f7ae0',1.2,.15,False)
        elif i==2: # skúmavky
            s.box((x,y,z+.16),(1.25,.45,.1),s.mat('#8a6a4a',rough=.7),.02);s.box((x,y,z+.5),(1.25,.45,.07),s.mat('#8a6a4a',rough=.7),.02)
            for j,cc in enumerate(('#d0202e','#b01a28','#d0202e')):X=x-.38+j*.38;s.cyl((X,y,z+.6),.1,.9,s.mat('#dff3ff',rough=.05,alpha=.25,coat=1),.03,n=24);s.cyl((X,y,z+.42),.085,.5,s.mat(cc,rough=.2,e=.25),.03,n=24);s.cyl((X,y,z+1.08),.12,.14,s.mat(('#8b2fc9','#c8102e','#ffb52e')[j],rough=.4),.02,n=24)
        elif i==3: # vzorka moču
            s.cyl((x,y,z+.45),.4,.85,s.mat('#eefaff',rough=.05,alpha=.25,coat=1),.02,n=40,r2=.46);s.cyl((x,y,z+.3),.37,.5,s.mat('#ffd23e',rough=.1,e=.35,alpha=.85),.02,n=40,r2=.4);s.cyl((x,y,z+.92),.5,.14,s.mat('#ff8a3c',rough=.4),.03,n=40)
        elif i==4: # očkovanie
            q=spoj(s,[s.cyl((0,0,0),.15,.9,s.mat('#dff3ff',rough=.05,alpha=.35,coat=1),.01,n=28),s.cyl((0,0,-.12),.13,.6,s.mat('#38c8ff',rough=.1,e=.5),0,n=28),s.cyl((0,0,.62),.035,.5,b,n=14),s.cyl((0,0,.88),.16,.05,b,n=24),s.cyl((0,0,.46),.24,.05,b,n=24),s.cyl((0,0,-.52),.05,.14,b,n=14),s.cyl((0,0,-.78),.012,.45,s.mat('#d5dbe3',metal=.9),n=8)][::1]);q.location=(x-.1,y,z+.85);q.rotation_euler=(.25,.55,0)
        else: # EKG
            s.box((x,y,z+.55),(1.3,.35,.9),s.mat('#dfe9ee',rough=.35,coat=.4),.06);s.box((x,y-.18,z+.62),(1.12,.02,.62),s.mat('#0d2026',rough=.2));s.line([(x-.5+q*.37,y-.2,z+.6+w*.42) for q,w in((0,0),(.6,0),(.8,.14),(1.0,0),(1.15,-.15),(1.3,.62),(1.45,-.3),(1.6,0),(2.0,.18),(2.2,0),(2.7,0))],.018,s.mat('#2dffa6',e=3))
    s.cam((0,-14.4,8.4),(0,-.25,.6),48,shift=(0,.0));s.render('j3-pre-2',.45)
def lekarnicka(s,x,y,sv,k=1,r=0,z=0,c='#1f8f6d'):
    """Malá lekáreň; sv = svieti a má otvorené"""
    b=s.mat('#eef5f1' if sv else '#5e6d72',rough=.7);t=s.mat('#173b33' if sv else '#26333a',rough=.5);w=s.mat('#ffd9a0',e=2.0) if sv else s.mat('#1a2830',rough=.2,coat=1);m=s.mat(c if sv else '#3b4d55',rough=.5);o=[s.box((0,0,.62),(1.5,1.0,1.24),b,.02),s.box((0,0,1.3),(1.62,1.12,.12),m,.02),s.box((0,-.53,1.08),(1.46,.06,.24),m,.01),s.box((.42,-.52,.45),(.36,.05,.86),t,.01),s.box((-.28,-.52,.55),(.78,.04,.6),w),s.box((-.28,-.545,.55),(.025,.02,.6),t)]
    if sv:o+=[s.box((-.58+i*.15,-.56,.38),(.1,.03,.17),s.mat((ZEL,'#38c8ff','#ff8a3c','#8b5cf6','#f4f7f6')[i],rough=.4)) for i in range(5)]
    z_=s.mat('#2dffa6',e=2.4) if sv else s.mat('#2f4a48',rough=.5);o+=[s.box((0,-.05,1.72),(.16,.1,.52),z_),s.box((0,-.05,1.72),(.52,.1,.16),z_)]
    e=spoj(s,o);e.location=(x,y,z);e.rotation_euler=(0,0,r);e.scale=(k,)*3
    if sv:s.point((x,y-1.0*k,z+.7*k),12*k,(1,.72,.38),.15);s.point((x,y-.6*k,z+1.8*k),8*k,(.1,1,.55),.1)
    return e
if W=='sob1': # tretina z deviatich
    s=S('doplatky',**NOC);H=DD()['hodiny'];print(H,H['sobota']/H['spolu']);vecer(s,10,.75);s.area((0,-10,9),(0,0,1),5,700,(1,.92,.8),True);s.floor(-.1,(.006,.011,.016),.5);s.box((0,.4,-.05),(9.6,7.6,.1),s.mat('#3a4a50',rough=.8),.03);T=strom(s,0,'#2f7d45');schovaj(T)
    for i in range(9):
        c,r=i%3,i//3;lekarnicka(s,(c-1)*2.75,2.8-r*2.5,i in(1,3,8),1.05)
    for x in(-1.38,1.38,-4.1,4.1):
        for y in(3.0,.5,-2.0):s.copy(T,(x,y,.0),None,(1.0,)*3)
    for x,y,c in((-2.4,-1.25,'#c8102e'),(.35,1.15,'#ffb52e'),(3.15,-3.9 if 0 else -3.55,'#1f7ae0')):osoba(s,(x,y,.0),c,1.0,math.pi+rnd.uniform(-.3,.3))
    s.an('o0',(0,2.8,2.3));hviezdy(s,110,14,16,6,14);s.cam((0,-13.8,10.0),(0,.05,.5),47,shift=(0,.0));s.render('j3-sob-1',.5)
if W=='sob2': # po 15.00 svieti jedna zo šiestich, na veži tri hodiny
    s=S('doplatky',**{**R,**NOC});H=DD()['hodiny'];print(H['sobota15']/H['spolu']);f=lambda x,y:max(0,y-8)**1.3*.25+.03*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#2b5a46');vecer(s,10,.7);s.area((8,6,5),(0,0,1),4,900,(1,.45,.2),True);s.area((-4,-11,8),(0,0,1),5,520,(1,.85,.65),True);s.poly([(-4.4,-6),(4.4,-6),(4.4,3.6),(-4.4,3.6)],-.1,.04,s.mat('#46536b',rough=.7));d2=s.mat('#55637e',rough=.65)
    for i in range(-6,7):
        for j in range(-8,5):
            if(i+j)%2:s.box((i*.66,j*.66+.2,.045),(.62,.62,.02),d2)
    b=s.mat('#e9dcc3',rough=.7);s.box((0,5.2,2.1),(1.5,1.3,4.2),b,.02);s.box((0,5.2,4.28),(1.75,1.55,.16),s.mat('#fff6e2',rough=.6),.02);s.cyl((0,5.2,5.1),1.12,1.5,s.mat('#3f7a66',rough=.5),n=4,r2=.03,rot=(0,0,math.pi/4));hodiny(s,(0,4.5,3.35),.62,15,0,'#c9a040');s.point((0,3.4,3.4),22,(1,.85,.6),.2)
    for i,(x,y,r) in enumerate(((-3.15,2.4,.25),(3.15,2.4,-.25),(-3.3,-.35,.35),(3.3,-.35,-.35),(-3.2,-3.0,.45),(3.2,-3.0,-.45))):lekarnicka(s,x,y,i==3,1.12,r,.04)
    for x,y,c,q in((.7,-1.2,'#c8102e',math.pi-1.0),(-.5,-2.5,'#ffb52e',math.pi-.7),(1.5,-.75,'#1f7ae0',math.pi-1.2),(-1.2,.6,'#8b5cf6',.4)):osoba(s,(x,y,.05),c,1.3,q)
    P=domy(s);[s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.3,)*3) for i,(x,y,r) in enumerate(((-2.7,5.6,.15),(2.7,5.6,-.15),(-5,5.4,.3),(5,5.4,-.3)))];les(s,f,lambda x,y:y>7.2 or abs(x)>5.6 and y>-3,420,-16,16,-3,21,(1,2.0),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,110,17,21,8,18)
    s.an('otv',(3.3,-.35,2.6));s.cam((0,-17,8.0),(0,.3,1.6),32,shift=(0,.0));s.render('j3-sob-2',.5)
if W=='sti1': # police, lekárnik nesie škatuľku do červenej prepravky
    s=S('doplatky',**R,bg=(.004,.012,.014));kr,t,b,sv=predajna(s);vecer(s,9,.35);s.area((0,-8,8),(0,1,1.6),5,600,(1,.95,.86),True);ra=s.mat('#ff5a4a',e=2.2)
    for a,X in enumerate((-3.05,0,3.05)):
        for i in range(6):
            c=rnd.randrange(7)
            for j in range(10):
                if rnd.random()<.28:c=rnd.randrange(7)
                if (a,i,j) in((1,3,4),(0,4,7),(2,2,2)):s.tor((X-1.22+j*.271,1.75,.96+i*.64),.2,.02,ra,(math.pi/2,0,0));continue
                s.copy(kr[c],(X-1.22+j*.271,2.0,.96+i*.64),(0,0,rnd.uniform(-.04,.04)))
    s.box((-1.2,-.75,.5),(3.4,.85,1.0),s.mat('#eaf4f0',rough=.5,coat=.3),.04);s.box((-1.2,-.75,1.03),(3.6,1.02,.08),t,.02);s.line([(-2.8,-1.2,.25),(.4,-1.2,.25)],.02,sv);s.cross((-1.2,-1.2,.6),.24,sv,h=.05,up=True)
    osoba(s,(.35,.55,0),'#ffffff',2.45,-.55,False);s.cross((.48,.13,1.18),.09,s.mat(ZEL,e=1),h=.03,up=True);p=balik(s,'#ff5a4a',.7);s.copy(p,(.95,-.05,1.45),(0,.0,.35),(.62,)*3);s.point((1.0,-.7,1.7),7,(1,.35,.2),.1)
    pl=s.mat('#d0303a',rough=.45,coat=.3);X,Y=2.0,-1.2 # prepravka na vrátenie
    for q,d in(((X,Y-.55,.5),(1.7,.07,.8)),((X,Y+.55,.5),(1.7,.07,.8)),((X-.85,Y,.5),(.07,1.1,.8)),((X+.85,Y,.5),(.07,1.1,.8)),((X,Y,.12),(1.7,1.1,.07))):s.box(q,d,pl,.02)
    for i in range(9):s.copy(p,(X-.45+(i%3)*.45,Y+rnd.uniform(-.25,.25),.35+(i//3)*.22),(rnd.uniform(-.4,.4),rnd.uniform(-.4,.4),rnd.uniform(-1,1)),(.5,)*3)
    sipka(s,(X,Y,1.75),.55,'#ff7a5a',False);osoba(s,(-1.6,-2.2,0),'#c8102e',2.0,math.pi-.3);s.an('box',(X,Y-.6,.5));s.cam((0,-15.2,5.4),(0,.4,2.1),34,shift=(0,.0));bez_odleskov();s.render('j3-sti-1',.45)
if W=='sti2': # lupa nad šaržou na škatuľke
    s=S('doplatky',**STUDIO);studio(s,.8,700);bi=s.mat(BI,rough=.35);b=spoj(s,[s.box((0,0,0),(5.4,1.5,2.7),bi,.04),s.box((0,-.77,-.95),(5.36,.03,.55),s.mat(ZEL,rough=.3,e=.3)),s.box((-1.05,-.765,.75),(2.6,.02,.28),s.mat('#26364a',rough=.5)),s.box((-1.35,-.765,.32),(2.0,.02,.15),s.mat('#8a979d',rough=.5))]);b.location=(0,1.0,1.55);b.rotation_euler=(0,0,.12)
    r=lambda x,z:(x*math.cos(.12)+.79*math.sin(.12),1.0+x*math.sin(.12)-.79*math.cos(.12),1.55+z);tm=s.mat('#16202c',rough=.6)
    napis(s,'Šarža',r(1.35,.62),.3,s.mat('#5b6b75'),(math.pi/2,0,.12));napis(s,'A24817',r(1.35,.12),.52,tm,(math.pi/2,0,.12));napis(s,'EXP 05/2028',r(1.35,-.38),.24,s.mat('#5b6b75'),(math.pi/2,0,.12))
    X,Z=1.55,1.75;s.tor((X,-.55,Z),1.05,.1,s.mat('#ffc04d',metal=.7,rough=.25,e=.25),(math.pi/2,0,0));h_=s.cyl((X+1.15,-.6,Z-1.15),.13,1.5,s.mat('#7a4a2c',rough=.4,coat=.6),.04,n=28);h_.rotation_euler=(0,-math.pi/4,0)
    osoba(s,(-2.6,-1.35,0),'#c8102e',1.7,math.pi-.5,False);osoba(s,(-1.7,-1.5,0),'#ffffff',1.85,.35,False);s.point((X,-2.0,Z+.3),16,(1,.95,.85),.3);s.cam((0,-14,4.6),(0,0,1.75),47,shift=(0,.0));s.render('j3-sti-2',.4)
def stuha(s,p,k=1,c='#ff6fa5'):
    m=s.mat(c,rough=.4,coat=.4,e=.35);P=[(-.42,-1.0),(.12,.0),(.38,.62),(.0,1.0),(-.38,.62),(-.12,.0),(.42,-1.0)];o=s.line([(x*k,(.05 if i<3 else -.05)*k,z*k) for i,(x,z) in enumerate(P)],.1*k,m,typ='NURBS');o.location=p;o.scale=(1,.45,1);return o
if W=='mam1':
    s=S('doplatky',**R,bg=(.02,.008,.016));izba(s,'#6b2f4a','#8a6a78');b=s.mat('#f8f2f5',rough=.4,coat=.4);r=s.mat('#ff8ab4',rough=.4,e=.5);stuha(s,(-1.9,2.35,3.2),.8)
    s.box((1.6,1.5,.1),(1.8,1.3,.2),b,.05);s.box((1.6,1.85,1.75),(.75,.5,3.3),b,.08);s.box((1.6,1.57,1.75),(.1,.04,2.7),r);s.box((1.6,1.1,1.55),(1.25,1.0,.14),b,.04);s.box((1.6,1.1,1.95),(1.15,.9,.07),s.mat('#dff3ff',rough=.05,alpha=.5,coat=1),.02);s.box((1.6,1.15,2.95),(.85,.95,.5),b,.1);s.box((1.6,.66,2.95),(.6,.03,.25),r) # mamograf
    s.box((3.55,2.2,2.6),(1.1,.12,.8),s.mat('#1b1220',rough=.2),.03);s.box((3.55,2.12,2.6),(.98,.03,.68),s.mat('#ffb7d2',e=.7));osoba(s,(3.05,.3,0),'#ffffff',2.1,-.5,False)
    for i,(x,y,c,v) in enumerate(((-2.75,.1,'#ff6fa5',2.05),(-1.35,-.35,'#8b5cf6',2.0),(.05,-.1,'#23b39a',2.05))):osoba(s,(x,y,0),c,v,(-.15,.1,-.3)[i],False);s.an(f'z{i}',(x,y,v*1.02))
    hl=[s.mat(c,rough=.8) for c in('#6b3f22','#9a8f88','#e4e2e0')] # vlasy podľa veku
    for (x,y,v),m in zip(((-2.75,.1,2.05),(-1.35,-.35,2.0),(.05,-.1,2.05)),hl):s.sph((x,y+.05,.815*v),.135*v,m,(1.02,1.0,.9),18);[s.sph((x+d*.105*v,y+.02,.74*v),.055*v,m,(.8,1,1.7),12) for d in(-1,1)]
    s.cam((0,-15,5.2),(0,.3,2.2),33.5,shift=(0,.0));s.render('j3-mam-1',.45)
if W=='mam2': # cesta od 45 do 74 rokov, zastávka každé dva roky
    s=S('doplatky',bg=(.016,.007,.018));f=lambda x,y:max(0,y-7)**1.3*.25+.05*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#4a3a5e');vecer(s,10,.75);s.area((-5,-10,8),(0,0,1),4,760,(1,.8,.75),True);c=[(-3.1,-3.2),(-1.2,-3.5),(1.2,-3.0),(3.0,-1.9),(2.2,-.4),(0,.2),(-2.3,.8),(-3.0,2.2),(-1.2,3.3),(1.4,3.7),(3.2,4.9)]
    P=[(a[0]+(b_[0]-a[0])*i/12,a[1]+(b_[1]-a[1])*i/12) for a,b_ in zip(c,c[1:]) for i in range(12)]+[c[-1]];s.line([(x,y,f(x,y)-.24) for x,y in P],.36,s.mat('#e8b7c8',rough=.85),typ='NURBS');L=[0]
    for a,b_ in zip(P,P[1:]):L.append(L[-1]+math.dist(a,b_))
    r=s.mat('#ff6fa5',e=1.7);bi=s.mat('#fff4f8',rough=.5)
    for k in range(15): # 45, 47 … 73
        t=L[-1]*k/14;j=min(range(len(L)),key=lambda q:abs(L[q]-t));x,y=P[j];z=f(x,y)+.1;s.cyl((x,y,z+.03),.24,.1,bi,.02,n=30);s.tor((x,y,z+.09),.22,.028,r);s.an(f'k{k}',(x,y,z+.1))
        if k in(0,7,14):
            v=1.75;m=s.mat(('#6b3f22','#9a8f88','#e4e2e0')[k//7],rough=.8);osoba(s,(x,y,z+.08),('#ff6fa5','#8b5cf6','#23b39a')[k//7],v,.1,False);s.sph((x,y+.05,z+.08+.815*v),.135*v,m,(1.02,1.0,.9),18);[s.sph((x+d*.105*v,y+.02,z+.08+.74*v),.055*v,m,(.8,1,1.7),12) for d in(-1,1)];s.an(f'o{k//7}',(x,y,z+v*1.02));s.point((x,y-.9,z+1.2),10,(1,.75,.7),.2)
        else:stuha(s,(x,y,z+.42),.27)
    les(s,f,lambda x,y:y>6.8 or abs(x)>4.6 and y>-2.5,330,-15,15,-2.5,19,(1,1.9),0,('#5a4a86','#4a3f72','#6b5a9a'));hviezdy(s,120,17,20,8,17);s.cam((0,-14,8.6),(0,.35,.9),43,shift=(0,.0));s.render('j3-mam-2',.5)
if W=='cre1': # obálka so skúmavkou pred domom
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b6446');vecer(s,10,.75);s.area((-6,-10,8),(0,0,1.5),4,760,(1,.86,.64),True);d=dom(s,'#f4e6cb','#a8432f',False);d.location=(1.5,1.6,.03);d.scale=(2.5,)*3;d.rotation_euler=(0,0,-.18);s.point((.9,-.4,1.2),30,(1,.65,.28),.2)
    s.cyl((-2.6,-.5,.65),.07,1.3,s.mat('#6b4a30',rough=.8),n=16);m=s.mat('#1f8f6d',rough=.35,coat=.6);s.box((-2.6,-.5,1.5),(.75,1.0,.45),m,.04);q=s.cyl((-2.6,-.5,1.72),.375,1.0,m,.02,(math.pi/2,0,0),40);s.box((-2.6,-1.02,1.52),(.55,.04,.4),s.mat('#10231f',rough=.6));s.box((-2.18,-.35,1.95),(.04,.3,.5),s.mat('#ff5a4a',e=.5),.01);obalka(s,(-2.6,-1.15,1.6),(math.pi/2,0,0),1.0,e=.35);s.point((-2.6,-1.9,1.8),7,(1,.9,.7),.1) # poštová schránka
    osoba(s,(-1.25,-1.55,.04),'#1f7ae0',1.9,-.35,False);osoba(s,(-.35,-1.2,.04),'#c8102e',1.8,.35,False);hl=s.mat('#c9c6c2',rough=.8);[s.sph((x,y+.05,.04+.815*v),.135*v,hl,(1.02,1.0,.9),18) for x,y,v in((-1.25,-1.55,1.9),(-.35,-1.2,1.8))]
    X,Y=1.35,-2.5;s.box((X,Y,.14),(2.6,1.5,.2),s.mat('#e9f2ee',rough=.5),.04);[s.box(p,d_,s.mat('#cfe0d9',rough=.5),.01) for p,d_ in(((X,Y-.75,.24),(2.6,.05,.3)),((X,Y+.75,.24),(2.6,.05,.3)),((X-1.3,Y,.24),(.05,1.5,.3)),((X+1.3,Y,.24),(.05,1.5,.3)))]
    s.cyl((X-.45,Y,.5),.17,1.5,s.mat('#dff3ff',rough=.08,alpha=.5,coat=1),.04,(0,math.pi/2,.25),28);s.cyl((X-.35,Y+.02,.5),.12,.9,s.mat('#38c8ff',rough=.2,e=.35),.03,(0,math.pi/2,.25),24);s.cyl((X+.38,Y+.21,.5),.2,.35,s.mat(ZEL,rough=.35,e=.3),.03,(0,math.pi/2,.25),28);s.box((X+.85,Y-.25,.42),(.5,.7,.04),s.mat('#fff6d8',rough=.6,e=.2),0,rot=(.15,0,-.2));s.cross((X+.85,Y-.2,.46),.13,s.mat(ZEL,e=.8),h=.03);s.point((X,Y-1,1.5),10,(1,.95,.85),.2);s.an('sada',(X,Y-.8,.1)) # odberová súprava
    les(s,f,lambda x,y:y>6.5 or abs(x)>5 and y>-1,400,-15,15,-1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,7,16);s.cam((0,-14,5.2),(0,.1,1.5),46,shift=(0,.0));s.render('j3-cre-1',.45)
if W=='cre2': # dva stohy kalendárov: 2 roky a 10 rokov
    s=S('doplatky',**STUDIO);studio(s,.85,720)
    kal=lambda x,y,z,c:[s.box((x,y,z+.17),(1.75,1.25,.3),s.mat('#fbf7ea',rough=.7),.02),s.box((x,y-.64,z+.17),(1.77,.03,.3),s.mat('#eee6d0',rough=.8)),s.box((x,y,z+.335),(1.8,1.3,.05),s.mat(c,rough=.4,coat=.4,e=.1),.02),s.box((x,y-.66,z+.17),(.55,.02,.17),s.mat(c,e=.6))]
    for i,(X,n,c) in enumerate(((-1.95,2,'#38c8ff'),(1.95,10,'#ffb52e'))):
        z=stupen(s,X,0,.3,c,1.35)
        for j in range(n):kal(X+rnd.uniform(-.05,.05),rnd.uniform(-.04,.04),z+j*.36,c)
        T=z+n*.36;s.an(f'd{i}',(X,-1.4,0));s.an(f'h{i}',(X,0,T+1.0))
        if i==0:s.cyl((X,0,T+.42),.17,.95,s.mat('#dff3ff',rough=.08,alpha=.5,coat=1),.04,(0,.25,0),28);s.cyl((X-.03,0,T+.32),.12,.55,s.mat('#38c8ff',e=.35),.03,(0,.25,0),24);s.cyl((X+.13,0,T+.93),.2,.26,s.mat(ZEL,rough=.35,e=.3),.03,(0,.25,0),28)
        else:osoba(s,(X,0,T),'#ffffff',1.25,.1,False);s.cross((X+.08,-.2,T+.62),.06,s.mat(ZEL,e=1),h=.02,up=True)
    osoba(s,(-.2,-1.6,0),'#1f7ae0',1.6,math.pi+.35,False);s.cam((0,-14.4,5.4),(0,0,2.35),45,shift=(0,.0));s.render('j3-cre-2',.45)
if W=='vyd1': # lekáreň a výdajňa vedľa seba
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.7);s.area((-5,-10,8),(0,0,1.5),4,640,(1,.88,.7),True);s.poly([(-9,-9),(9,-9),(9,.6),(-9,.6)],-.1,.04,s.mat('#46536b',rough=.7));d2=s.mat('#55637e',rough=.65)
    for i in range(-9,10):
        for j in range(-10,1):
            if(i+j)%2:s.box((i*.62,j*.62+.2,.045),(.58,.58,.02),d2)
    t=s.mat('#173b33',rough=.5);w=s.mat('#ffe2b0',e=1.2)
    for X,c,k in((-2.25,'#1f8f6d',0),(2.25,'#2a5fc0',1)):
        s.box((X,2.0,1.7),(4.2,2.6,3.4),s.mat('#eef5f1' if not k else '#e8edf8',rough=.7),.02);s.box((X,2.0,3.5),(4.35,2.75,.2),s.mat(c,rough=.5),.03);s.box((X,.62,2.8),(4.1,.12,.55),s.mat(c,rough=.5),.02);s.box((X-.55,.66,1.4),(2.6,.06,1.9),w);[s.box((X-.55+q,.6,1.4),(.06,.06,1.95),t) for q in(-1.32,0,1.32)];s.box((X-.55,.6,2.38),(2.7,.08,.08),t);s.box((X-.55,.6,.42),(2.7,.1,.08),t);s.box((X+1.35,.64,1.15),(.85,.08,2.2),t,.01);s.box((X+1.35,.59,1.4),(.65,.04,1.4),s.mat('#9fe0d0' if not k else '#b7cdf5',e=.5));s.point((X-.4,-.6,1.6),40,(1,.8,.5),.3)
    C=(ZEL,'#38c8ff',BI,'#ff8a3c','#8b5cf6',BI,'#ff5f7a')
    for i,z in enumerate((.72,1.22,1.72)):
        s.box((-2.8,.55,z-.17),(2.55,.16,.04),t)
        for j in range(10):s.box((-3.95+j*.255,.52,z-.02),(.18,.1,.27),s.mat(C[(i*2+j)%7],rough=.4,e=.12))
    vozik(s,(1.05,.25,.46),.85,-.4);barle(s,(2.0,.3,.46),.85);okuliare(s,(2.62,.32,1.5),.62);z=s.mat('#2dffa6',e=2.2);s.cross((-2.25,.45,4.25),.5,z,h=.14,up=True);s.point((-2.25,-.4,4.2),30,(.1,1,.55),.3);napis(s,'LEKÁREŇ',(-2.25,.54,2.8),.4,s.mat('#eafff6',e=1.4));napis(s,'VÝDAJŇA POMÔCOK',(2.25,.54,2.8),.33,s.mat('#eef4ff',e=1.4))
    osoba(s,(-2.6,-1.7,.05),'#c8102e',1.7,math.pi-.1);osoba(s,(1.6,-1.8,.05),'#ffb52e',1.7,math.pi+.2);osoba(s,(3.3,-1.5,.05),'#8b5cf6',1.25,math.pi+.3)
    les(s,f,lambda x,y:y>5.5,360,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,19,7,16);s.an('lek',(-2.25,.5,3.7));s.an('vyd',(2.25,.5,3.7));s.cam((0,-14,4.2),(0,.3,2.0),43,shift=(0,.0));s.render('j3-vyd-1',.45)
if W=='vyd2':
    s=S('doplatky',**STUDIO);studio(s,.85,740);D=DD()['vydajne'];print(D)
    for i,(k_,c) in enumerate((('zp','#2dffa6'),('orto','#38c8ff'),('audio','#a98bff'))):
        X=(i-1)*2.75;z=stupen(s,X,0,(1.5,.95,.5)[i],c,1.08);[lambda:vozik(s,(X,0,z),1.35,-.35),lambda:orteza(s,(X,0,z+.16),1.25),lambda:sluch(s,(X-.15,0,z+.85),1.8)][i]();s.an(f'd{i}',(X,-1.1,0));s.an(f'h{i}',(X,0,z+(1.95,1.75,1.7)[i]))
    osoba(s,(-1.35,-1.75,0),'#ffffff',1.6,math.pi-.3,False);osoba(s,(1.4,-1.8,0),'#c8102e',1.55,math.pi+.3,False);s.cam((0,-14.4,5.2),(0,0,1.75),47,shift=(0,.0));s.render('j3-vyd-2',.45)
