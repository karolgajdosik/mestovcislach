"""Scény Doplatkov na 25. až 31. januára 2027: python3 januar-5-doplatky.py blo1|blo2|uro1|uro2|uro3|gas1|gas2|pri1|pri2|zub1|zub2|tzp1|tzp2|feb1|feb2|spe1|doh1|dzu1 (náhľad PCT=40)"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3-doplatky')).items() if not k.startswith('__')})
globals().update({k:v for k,v in vars(import_module('januar-5')).items() if k in('senior','lavicka','namestie5','SED')})
rnd.seed(53)
def blocek(s,p,k=1,rz=0,riadky=9,sv=()):
    """Pokladničný bloček so zúbkami; sv = zvýraznené riadky"""
    b=s.mat('#fbf9f2',rough=.8);t=s.mat('#5b6b75',rough=.8);z=s.mat('#2dffa6',e=1.3);h=riadky*.3+1.5;n=9;w=2.0;P=[(-w/2,h),(w/2,h)]+[(w/2-w*i/(2*n),(0 if i%2 else .14)) for i in range(2*n+1)]
    q=s.poly(P,-.025,.025,b);q.rotation_euler=(math.pi/2,0,0);o=[_mesh(q),s.cross((0,-.04,h-.42),.2,s.mat(ZEL,e=.4),h=.03,up=True)]
    o[1]=_mesh(o[1])
    for i in range(riadky):
        zz=h-.95-i*.3;m=z if i in sv else t
        if i in sv:o.append(s.box((0,-.03,zz),(1.78,.02,.26),s.mat('#0f5a44',rough=.7)))
        o+=[s.box((-.35-.08*(i%3),-.045,zz),(.95-.16*(i%3),.02,.09),m),s.box((.68,-.045,zz),(.34,.02,.11),m)]
    e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=(-.05,0,rz);return e
if W=='blo1': # obrovský bloček v lekárni, dvojica si ho číta
    s=S('doplatky',**STUDIO);studio(s,.85,780);blocek(s,(-.1,.9,.02),1.2,.06,9,(3,6));blocek(s,(-2.75,1.7,.02),.72,.3,7);blocek(s,(2.85,1.7,.02),.72,-.3,6)
    osoba(s,(-1.75,-.9,0),'#c8102e',1.85,math.pi-.45,False);senior(s,(1.6,-.95,0),'#1f7ae0',1.85,math.pi+.45);p=[balik(s,c) for c in('#2dffa6','#38c8ff','#ff8a3c')];schovaj(*p)
    for i,(x,y,z,r) in enumerate(((2.55,-1.4,.22,.3),(2.95,-.85,.22,-.4),(2.72,-1.15,.62,.1),(-2.8,-1.3,.22,-.2))):s.copy(p[i%3],(x,y,z),(0,0,r),(.85,)*3)
    s.an('r3',(1.1,.8,4.2*1.2-.95*1.2-.9*1.2));s.cam((0,-14.5,5.0),(0,0,2.2),44,shift=(0,.0));s.render('j5-blo-1',.45)
if W=='blo2': # príklad: zaplatené 5 eur, do limitu sa počítajú 2
    s=S('doplatky',**STUDIO);studio(s,.85,760);mi=minca(s,R=.5);si=minca(s,'#b9c6da',R=.5);schovaj(mi,si);p=[balik(s,'#ff8a3c'),balik(s,'#2dffa6')];schovaj(*p)
    for i,(X,n,c) in enumerate(((-1.95,5,'#ff8a3c'),(1.95,2,'#2dffa6'))):
        z=stupen(s,X,0,.35,c,1.45);s.copy(p[i],(X-.62,.25,z+.42),(0,0,.15),(1.75,)*3)
        for j in range(n):g=j>=2;s.copy(si if g else mi,(X+.62,-.15,z+.09+j*.2),(0,0,j),(1,1,2.4));
        s.an(f'd{i}',(X,-1.5,0));s.an(f'h{i}',(X+.62,-.15,z+n*.2+.2))
    osoba(s,(-.32,1.75,0),'#ffffff',2.3,.1,False);s.cross((-.2,1.36,1.17),.09,s.mat(ZEL,e=1),h=.03,up=True);senior(s,(.55,1.55,0),'#1f7ae0',2.1,-.1);s.point((X-.6,-2.2,2.4),14,(1,.95,.85),.3);s.point((-2.4,-2.2,2.4),14,(1,.95,.85),.3)
    s.cam((0,-14.4,5.0),(0,0,1.7),46,shift=(0,.0));s.render('j5-blo-2',.45)
def lehatko(s,x,y,c='#3fb5a3'):b=s.mat('#f6faf8',rough=.5);s.box((x,y,.4),(2.3,.8,.6),b,.05);s.box((x,y,.78),(2.4,.9,.18),s.mat(c,rough=.6),.06);s.box((x-.95,y,.95),(.45,.7,.16),s.mat('#eef7f4',rough=.8),.06)
def ultrazvuk(s,x,y,rz=0,k=1):
    b=s.mat('#f4f7f6',rough=.35,coat=.4);t=s.mat('#1a2a30',rough=.3);o=[s.box((0,0,.75),(.6,.6,1.0),b,.06),s.box((0,-.28,1.28),(.75,.4,.1),b,.03),s.box((0,.05,1.95),(.95,.1,.72),t,.03),s.box((0,-.01,1.95),(.84,.03,.6),s.mat('#0c2530',rough=.2)),s.cyl((0,.12,1.5),.05,.5,t,n=12)]+[s.sph((a*.25,b_*.22,.12),.1,t,n=10) for a in(-1,1) for b_ in(-1,1)]
    for r in range(5):o.append(_mesh(s.line([(.05*0+(.1+r*.07)*math.sin(a),-.035,2.18-(.1+r*.07)*math.cos(a)) for a in np.linspace(-.75,.75,12)],.011,s.mat('#7fe8ff',e=2.2))))
    o+=[s.box((-.25+i*.12,-.33,1.34),(.07,.07,.02),s.mat(('#38c8ff','#2dffa6','#ffb52e','#38c8ff','#ff5f7a')[i],e=.8)) for i in range(5)];e=spoj(s,o);e.location=(x,y,0);e.rotation_euler=(0,0,rz);e.scale=(k,)*3
if W=='uro1': # ambulancia: lekár, ultrazvuk a traja muži na stoličkách
    s=S('doplatky',**R,bg=(.004,.013,.018));izba(s,'#1f5068','#5a6a78');b=s.mat('#f6faf8',rough=.5);ultrazvuk(s,2.35,1.25,-.25,1.3);lehatko(s,3.5,.2) if 0 else None
    osoba(s,(1.15,.35,0),'#ffffff',2.3,-.35,False);s.line([(1.0,.02,1.45),(1.02,-.12,1.15),(1.2,-.14,1.05),(1.34,.0,1.2)],.03,s.mat(ZEL,e=.6),typ='NURBS')
    st=s.mat('#2a7f8f',rough=.6);kv=s.mat('#c9d3de',metal=.8,rough=.25)
    for i,(c,v) in enumerate((('#c8102e',1.75),('#ffb52e',1.8),('#1f7ae0',1.75))):
        x=-3.05+i*1.2;s.box((x,1.1,.55),(.85,.75,.1),st,.04);s.box((x,1.45,1.05),(.85,.1,.8),st,.04);[s.cyl((x+a,1.1+d,.27),.03,.54,kv,n=10) for a in(-.35,.35) for d in(-.3,.3)];senior(s,(x,1.0,.32),c,v,.15,False)
    s.box((-1.9,2.46,3.6),(2.5,.06,1.4),b,.03);s.cross((-2.6,2.4,3.6),.32,s.mat(ZEL,e=.9),h=.05,up=True);[s.box((-1.45,2.42,4.0-j*.27),(1.2-(j%2)*.25,.02,.08),s.mat('#7a8b90')) for j in range(4)]
    s.cyl((3.35,-.9,.3),.32,.6,s.mat('#26364a',rough=.6),.03);[s.sph((3.35+.22*math.cos(a),-.9+.22*math.sin(a),.95+.1*(a%2)),.24,s.mat('#2f8a55',rough=.8),(1,1,1.4),12) for a in(0,1.3,2.6,3.9,5.2)]
    s.cam((0,-15,5.0),(0,.3,1.95),34,shift=(0,.0));s.render('j5-uro-1',.45)
if W in('uro2','uro3'): # schody 50, 53, 56, 59, 62, 65 (uro3 na výšku pre video)
    s=S('doplatky',**(STUDIO if W=='uro2' else {**R,**STUDIO}));studio(s,.85,740);V_=(50,53,56,59,62,65)
    for i,r in enumerate(V_):
        X=(i-2.5)*1.45;h=.45+i*.36;s.box((X,0,h/2),(1.34,1.9,h),s.mat('#12303a',rough=.35,coat=.5),.03);s.box((X,-.96,h-.04),(1.34,.03,.06),s.mat('#2dffa6' if i%2==0 else '#38c8ff',e=1.7))
        hl=s.mat(('#5b3423','#7a6a5c','#a09690','#bdb8b2','#d6d2ce','#ecebe9')[i],rough=.8);v=1.45;osoba(s,(X,.1,h),('#1f7ae0','#c8102e','#23b39a','#ffb52e','#8b5cf6','#ff6a3c')[i],v,0,False);s.sph((X,.1+.045*v,h+.815*v),.135*v,hl,(1.02,1,.9),16);s.an(f'd{i}',(X,-.98,h*.5));s.an(f'h{i}',(X,.1,h+v))
    s.cam((0,-14.4,4.8),(0,0,1.75),44 if W=='uro2' else 28.5,shift=(0,.0));s.render(f'j5-uro-{W[-1]}',.45)
if W=='gas1':
    s=S('doplatky',**R);relief(s,he=.5,st=TZ);D=DD()['gastro'];m=s.mat('#2dffa6',e=1.3);o0=s.sph((0,0,-60),.055,m,n=12)
    for g_ in D['body']:x,y=xy(*g_);a,r=rnd.uniform(0,6.28),rnd.uniform(0,.05);s.copy(o0,(x+r*math.cos(a),y+r*math.sin(a),vyska(*g_)+.05+.05*rnd.random()))
    print(D['pocet'],D['miest'],len(D['body']));mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j5-gas-1',.6)
if W=='gas2': # vyšetrenie ultrazvukom
    s=S('doplatky',bg=(.004,.016,.016));izba(s,'#22635a','#6a7a78');b=s.mat('#f6faf8',rough=.5);lehatko(s,-.6,.6);k_=s.mat('#c8102e',rough=.65);o=[s.cyl((-.62,.55,1.08),.24,1.0,k_,.1,(0,math.pi/2,0),24),s.sph((-1.38,.55,1.13),.24,s.mat('#e8b893',rough=.6),n=20),s.sph((-1.44,.6,1.18),.25,s.mat('#5b3423',rough=.8),(.9,1,1),18)]+[s.cyl((.33,.55+a,1.0),.1,1.0,s.mat('#1d2536',rough=.8),.03,(0,math.pi/2,0),16) for a in(-.13,.13)]
    osoba(s,(-.2,1.55,0),'#ffffff',2.35,-.1,False);s.line([(-.38,1.2,1.5),(-.34,1.08,1.2),(-.18,1.06,1.1),(-.04,1.18,1.25)],.03,s.mat(ZEL,e=.6),typ='NURBS');s.line([(.12,1.15,1.5),(.05,.85,1.5),(-.35,.6,1.42)],.09,s.mat('#ffffff',rough=.65),typ='NURBS');s.cyl((-.42,.55,1.4),.07,.22,s.mat('#dfe9ee',rough=.3),.02,(0,.3,0),16)
    ultrazvuk(s,1.95,1.2,-.35,1.35);s.line([(-.4,.5,1.5),(.3,.0,1.5),(1.2,.4,.9),(1.7,.9,1.0)],.022,s.mat('#1a2a30'),typ='NURBS');s.box((-2.5,2.45,3.2),(1.6,.06,2.1),b,.03) # plagát tráviacej sústavy
    c1=s.mat('#ff8a7a',e=.5);c2=s.mat('#ffb52e',e=.5);s.line([(-2.5,2.38,4.05),(-2.5,2.38,3.6),(-2.42,2.38,3.5)],.045,c1,typ='NURBS');s.line([(-2.42,2.38,3.52),(-2.15,2.38,3.42),(-2.2,2.38,3.18),(-2.5,2.38,3.16),(-2.62,2.38,3.24)],.095,c1,typ='NURBS');s.line([(-2.85,2.38,2.45),(-2.88,2.38,3.0),(-2.5,2.38,3.02),(-2.12,2.38,3.0),(-2.14,2.38,2.45),(-2.4,2.38,2.38),(-2.48,2.38,2.28)],.06,c2,typ='NURBS');s.line([(-2.72,2.38,2.85),(-2.3,2.38,2.82),(-2.7,2.38,2.72),(-2.3,2.38,2.68),(-2.7,2.38,2.58),(-2.35,2.38,2.52)],.035,c1,typ='NURBS')
    osoba(s,(3.3,.1,0),'#22c48a',1.95,-.6,False);s.cam((0,-12.6,5.2),(0,.4,1.75),45,shift=(0,.0));s.render('j5-gas-2',.45)
def karta_(s,p,k=1,rot=(0,0,0)):e=spoj(s,[s.box((0,0,0),(1.0,.64,.04),s.mat('#1f7ae0',rough=.3,coat=.6),.06),s.box((-.28,.1,.025),(.24,.2,.02),s.mat('#ffc23a',metal=.7,rough=.3),.02),s.box((.18,.14,.025),(.4,.07,.01),s.mat('#dff0ff')),s.box((-.02,-.1,.025),(.78,.05,.01),s.mat('#9fc8ff')),s.box((-.1,-.2,.025),(.6,.05,.01),s.mat('#9fc8ff'))]);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def list_(s,p,k=1,rot=(0,0,0),n=7,fajky=False,c='#fbf9f2'):
    o=[s.box((0,0,0),(1.2,1.65,.03),s.mat(c,rough=.8),.01)];m=s.mat('#5b6b75',rough=.8);z=s.mat(ZEL,e=.7)
    for i in range(n):
        y=.62-i*.2;o.append(s.box((.08 if fajky else 0,y,.02),(.78-(i%3)*.12,.055,.01),m))
        if fajky:o.append(s.box((-.46,y,.02),(.12,.12,.012),z))
    e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
if W=='pri1': # stôl s vecami na návštevu lekára
    s=S('doplatky',bg=(.004,.012,.014));izba(s,'#2a5f5a','#4a5a58');dr=s.mat('#8d5a34',rough=.45,coat=.4);s.box((0,-.1,1.0),(6.6,2.9,.14),dr,.04);[s.box((a,b_,.47),(.16,.16,.94),dr,.02) for a in(-3.05,3.05) for b_ in(-1.3,1.1)]
    s.box((1.5,2.46,3.55),(2.6,.06,1.7),s.mat('#bfe8ff',e=.9));[s.box(p,d,s.mat('#f6faf8',rough=.5)) for p,d in(((1.5,2.42,3.55),(.07,.06,1.7)),((1.5,2.42,3.55),(2.6,.06,.07)),((1.5,2.42,2.66),(2.9,.2,.1)),((1.5,2.42,4.42),(2.8,.1,.1)))]
    osoba(s,(-1.55,1.95,0),'#c8102e',2.6,.15,False);senior(s,(.2,2.0,0),'#23b39a',2.5,-.1,False)
    list_(s,(-2.3,-.55,1.1),.95,(0,0,.18),7,True);list_(s,(-.55,-.35,1.1),.85,(0,0,-.1),6);list_(s,(-.35,-.55,1.13),.85,(0,0,.12),6);karta_(s,(-1.3,-1.1,1.11),.72,(0,0,-.12))
    p=[balik(s,c) for c in('#2dffa6','#38c8ff','#ff8a3c')];schovaj(*p);[s.copy(p[i%3],(x,y,z),(0,0,r),(.72,)*3) for i,(x,y,z,r) in enumerate(((1.0,-.35,1.26,.2),(1.55,-.1,1.26,-.3),(1.25,-.2,1.6,.05)))]
    q=s.cyl((2.45,-.6,1.36),.2,.5,s.mat('#ff8a3c',rough=.1,alpha=.75,coat=1),.03,n=28);s.cyl((2.45,-.6,1.66),.22,.14,s.mat('#f4f7f6',rough=.5),.02,n=28);kniha(s,(2.2,.5,1.1),.0001) if 0 else None;s.cyl((.75,-1.1,1.12),.035,1.0,s.mat('#5f8dff',rough=.3,coat=.6),0,(0,math.pi/2,.35),14)
    s.cyl((2.75,.45,1.28),.22,.42,s.mat('#f4f7f6',rough=.4),.03,n=28);s.tor((2.98,.45,1.28),.12,.03,s.mat('#f4f7f6',rough=.4),(math.pi/2,0,0));s.point((-1,-2.2,3.2),30,(1,.88,.66),.4);s.cam((0,-10.8,6.6),(0,.2,1.45),45,shift=(0,.0));s.render('j5-pri-1',.4)
if W=='pri2':
    s=S('doplatky',**STUDIO);studio(s,.85,720);p=[balik(s,c) for c in('#2dffa6','#38c8ff')];schovaj(*p)
    for i,(x,y,c) in enumerate(((-2.35,1.15,'#38c8ff'),(0,1.5,'#2dffa6'),(2.35,1.15,'#ffb52e'),(-1.3,-1.75,'#ff8aa0'),(1.3,-1.75,'#a98bff'))):
        z=stupen(s,x,y,.35,c,1.02);s.an(f'p{i}',(x,y-1.02,.0));r=(math.pi/2-.25,0,0)
        if i==0:karta_(s,(x,y,z+.55),1.35,(math.pi/2-.2,0,.12))
        elif i==1:[s.copy(p[j%2],(x-.36+j*.38,y+.05*(j%2),z+.24),(0,0,.2-j*.2),(.78,)*3) for j in range(3)];s.copy(p[0],(x-.05,y,z+.66),(0,0,.1),(.78,)*3)
        elif i==2:list_(s,(x-.12,y+.12,z+.72),.85,r);list_(s,(x+.12,y-.05,z+.7),.85,(math.pi/2-.2,0,-.1),6)
        elif i==3:list_(s,(x-.1,y,z+.72),.85,(math.pi/2-.2,0,.08),6,True);napis(s,'?',(x+.62,y-.25,z+.55),.85,s.mat('#ffd23e',e=1.8),h=.04)
        else: # kalendár s termínmi
            s.box((x,y,z+.62),(1.25,.14,1.1),s.mat('#fbf9f2',rough=.7),.03);s.box((x,y-.08,z+1.05),(1.25,.03,.24),s.mat('#d0303a',rough=.5));[s.box((x-.45+a*.18,y-.085,z+.8-b_*.17),(.12,.02,.11),s.mat('#2dffa6' if (a,b_) in((1,1),(4,2)) else '#b9c4c9',e=1.2 if (a,b_) in((1,1),(4,2)) else 0)) for a in range(6) for b_ in range(4)]
    s.cam((0,-14.4,8.2),(0,-.25,.6),48,shift=(0,.0));s.render('j5-pri-2',.45)
def zub(s,p,k=1,e_=.25):
    m=s.mat('#fbfdff',rough=.15,coat=1,e=e_);o=[s.sph((0,0,.0),.34,m,(1,.8,.85),20)]+[s.sph((a*.17,-.0,.18),.2,m,(1,1,.8),16) for a in(-1,1)]+[s.cyl((a*.17,0,-.36),.07,.5,m,0,(0,a*-.16,0),16,.17) for a in(-1,1)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
if W=='zub1':
    s=S('doplatky',**R);relief(s,he=.5,st=TZ);D=DD()['zubyMesta'];z=zub(s,(0,0,-60),1,.9);g=s.mat('#2dffa6',e=1.8);print(len(D))
    for n,(la,lo),_ in D:x,y=xy(la,lo);h=vyska(la,lo);s.cyl((x,y,h+.12),.012,.3,g,n=8);s.tor((x,y,h+.02),.09,.014,g);s.copy(z,(x,y,h+.47),(-.35,0,0),(.36,)*3);s.an(n,(x,y,h+.6))
    mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j5-zub-1',.45)
if W=='zub2': # nočná zubná pohotovosť
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#2b5a46');vecer(s,10,.65);s.area((-5,-10,8),(0,0,1.5),4,560,(1,.88,.7),True);s.poly([(-9,-9),(9,-9),(9,1.2),(-9,1.2)],-.1,.04,s.mat('#46536b',rough=.7));b=s.mat('#eef5f4',rough=.7);t=s.mat('#1d5a6a',rough=.5);w=s.mat('#ffe2b0',e=1.6)
    s.box((0,2.4,1.75),(6.4,2.4,3.5),b,.02);s.box((0,2.4,3.6),(6.6,2.6,.2),t,.03);s.box((-1.75,1.17,1.55),(2.1,.08,1.5),w);[s.box((-1.75+q,1.12,1.55),(.06,.06,1.55),t) for q in(-1.05,0,1.05)];s.box((2.2,1.17,1.75),(1.3,.08,1.1),w);[s.box((2.2+q,1.12,1.75),(.06,.06,1.15),t) for q in(-.65,0,.65)]
    s.box((.35,1.17,1.15),(1.1,.08,2.3),t,.01);s.box((.35,1.12,1.35),(.85,.05,1.7),s.mat('#aef0e6',e=.8));s.box((.35,.6,2.55),(1.7,1.3,.1),t,.03);s.box((0,1.05,3.05),(4.4,.1,.6),s.mat('#123c48',rough=.5),.02);napis(s,'ZUBNÁ POHOTOVOSŤ',(0,.98,3.05),.4,s.mat('#eafff9',e=1.6));zub(s,(0,1.3,4.75),1.7,.9);s.point((0,.2,4.7),40,(.6,1,.95),.3);s.point((.35,-.4,1.8),45,(1,.85,.6),.3);s.point((-1.75,-.2,1.6),25,(1,.8,.5),.3)
    osoba(s,(-.75,-1.4,.05),'#c8102e',1.95,math.pi-.25,False);s.sph((-.52,-1.62,.05+.7*1.95),.12,s.mat('#e8b893',rough=.6),n=12);osoba(s,(.35,-1.0,.05),'#1f7ae0',2.0,math.pi+.1,False);osoba(s,(.45,.55,.05),'#ffffff',2.0,.0,False);lavicka(s,-2.6,.35,.05,0,1.25);s.cyl((2.9,-.4,1.7),.045,3.4,s.mat('#1a2430',metal=.6),n=14);s.sph((2.9,-.4,3.45),.17,s.mat('#ffe2a8',e=4),n=18);s.point((2.9,-.7,3.2),45,(1,.75,.4),.2)
    les(s,f,lambda x,y:y>5.5,360,-15,15,5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));s.sph((3.6,10,8.2),.55,s.mat('#fff3d0',e=1.6),n=24);hviezdy(s,130,17,19,7,16);s.cam((0,-14,4.6),(0,.3,2.2),43,shift=(0,.0));s.render('j5-zub-2',.45)
if W=='tzp1': # vozičkár pri pulte lekárne
    s=S('doplatky',**R,bg=(.004,.012,.014));kr,t,b,sv=predajna(s);vecer(s,9,.35);s.area((0,-8,8),(0,1,1.6),5,600,(1,.95,.86),True)
    for a,X in enumerate((-3.05,0,3.05)):
        for i in range(6):
            c=rnd.randrange(7)
            for j in range(10):
                if rnd.random()<.28:c=rnd.randrange(7)
                s.copy(kr[c],(X-1.22+j*.271,2.0,.96+i*.64),(0,0,rnd.uniform(-.04,.04)))
    s.box((1.4,-.35,.45),(3.4,.85,.9),s.mat('#eaf4f0',rough=.5,coat=.3),.04);s.box((1.4,-.35,.93),(3.6,1.02,.08),t,.02);s.line([(-.2,-.8,.25),(3.0,-.8,.25)],.02,sv);s.cross((1.4,-.8,.55),.24,sv,h=.05,up=True);osoba(s,(1.2,.55,0),'#ffffff',2.45,-.35,False);s.cross((1.33,.13,1.18),.09,s.mat(ZEL,e=1),h=.03,up=True);p=balik(s,'#2dffa6',.5);s.copy(p,(.2,-.4,1.22),(0,0,.3),(.8,)*3);s.copy(p,(2.4,-.35,1.22),(0,0,-.3),(.7,)*3)
    vozik(s,(-1.55,-1.25,0),1.55,-.75,'#1f7ae0');x,y,z=-1.55,-1.25,.62;v=1.75;osoba(s,(x+.02,y+.0,z),'#ffb52e',v,-.0+.6,False);m=s.mat('#1d2536',rough=.8);C_,S_=math.cos(-.75),math.sin(-.75);L_=lambda a,b_,c:(-1.55+1.55*(a*C_-b_*S_),-1.25+1.55*(a*S_+b_*C_),1.55*c)
    for a in(-.13,.13):s.line([L_(a,.0,.62),L_(a,-.3,.62),L_(a,-.42,.52),L_(a*1.1,-.56,.2)],.1,m);s.sph(L_(a*1.1,-.62,.19),.12,s.mat('#c8102e',rough=.5),(1,1.2,.8),12) # nohy na stúpadlách
    osoba(s,(-3.0,-1.0,0),'#8b5cf6',2.1,.5,False);s.an('voz',(-1.5,-1.3,2.2));s.cam((0,-15.2,5.4),(0,.4,2.1),34,shift=(0,.0));bez_odleskov();s.render('j5-tzp-1',.45)
if W=='tzp2': # 0, 12 a 30 eur
    s=S('doplatky',**STUDIO);studio(s,.85,760);mi=minca(s,R=.42);schovaj(mi)
    for i,(c,n) in enumerate((('#2dffa6',0),('#38c8ff',12),('#ffb52e',30))):
        X=(i-1)*2.85;z=stupen(s,X,0,.4,c,1.3)
        if i==0:osoba(s,(X+.12,.0,z),'#ff6fa5',1.0,.1,False);osoba(s,(X-.6,.25,z),'#23b39a',1.6,.2,False)
        elif i==1:vozik(s,(X-.45,.1,z),1.0,.35);osoba(s,(X-.44,.1,z+.42),'#c8102e',1.15,.3,False)
        else:senior(s,(X-.45,.15,z),'#8b5cf6',1.65,.2)
        for j in range(n):s.copy(mi,(X+.62+rnd.uniform(-.02,.02),-.1+rnd.uniform(-.02,.02),z+.04+j*.079),(0,0,j))
        s.an(f'd{i}',(X,-1.35,0));s.an(f'h{i}',(X+(.62 if n else 0),-.1,z+max(n*.079,1.6)))
    s.cam((0,-14.4,5.0),(0,0,1.65),47,shift=(0,.0));s.render('j5-tzp-2',.45)
if W=='feb1': # veľký trhací kalendár pred lekárňou
    s=S('doplatky',**NOC);f=NIZ;krajina(s,f,-16,16,-10,20,'#8fa8c6');vecer(s,10,.65);s.area((-5,-10,8),(0,0,1.5),4,600,(1,.9,.72),True);s.poly([(-9,-9),(9,-9),(9,.2),(-9,.2)],-.1,.04,s.mat('#5a6880',rough=.7));e_=lekarnicka(s,-1.75,2.3,True,2.1,.12,.03);s.point((-1.75,.2,3.6),30,(.1,1,.55),.3)
    bi=s.mat('#fbf9f2',rough=.7);X,Y=2.0,.35;s.box((X,Y,1.75),(2.5,.35,2.9),s.mat('#e3ddcc',rough=.8),.03);s.box((X,Y-.2,1.62),(2.44,.05,2.6),bi,.02);s.box((X,Y-.22,2.95),(2.5,.1,.5),s.mat('#1f8f6d',rough=.4),.03);[s.tor((X+a,Y-.22,3.22),.11,.03,s.mat('#c9d3de',metal=.8,rough=.25),(0,math.pi/2,0)) for a in(-.8,-.27,.27,.8)]
    napis(s,'FEBRUÁR',(X,Y-.28,2.93),.34,s.mat('#eafff6',e=.8));napis(s,'1',(X,Y-.24,1.65),2.1,s.mat('#d0303a',rough=.5,e=.25),h=.03);s.box((X+.95,Y-.55,.35),(1.0,.03,.75),bi,0,(1.1,.1,.4));s.point((X,-1.6,2.2),18,(1,.93,.8),.3)
    osoba(s,(-.35,-1.2,.05),'#c8102e',1.8,math.pi+.3);osoba(s,(-2.2,-1.5,.05),'#ffffff',1.9,.2,False);osoba(s,(.45,-1.6,.05),'#ffb52e',1.25,math.pi+.4)
    les(s,f,lambda x,y:y>5.2,360,-15,15,5,18,(1,1.9),.9);[s.sph((rnd.uniform(-6,6),rnd.uniform(-3,4),rnd.uniform(.4,7)),rnd.uniform(.02,.04),s.mat('#ffffff',e=.8),n=8) for _ in range(170)];hviezdy(s,110,17,19,7,16);s.cam((0,-14,4.4),(0,.3,1.95),44,shift=(0,.0));s.render('j5-feb-1',.45)
if W=='feb2': # telefón s vyhľadaným liekom, dve krabičky s cenovkami
    s=S('doplatky',**STUDIO);studio(s,.85,740);t=s.mat('#14181f',rough=.25,coat=.8);X=-1.5;s.box((X,.6,2.3),(2.2,.18,4.2),t,.16);s.box((X,.5,2.3),(2.0,.03,3.95),s.mat('#0c2a2a',rough=.3),.1);s.box((X,.47,3.75),(1.7,.03,.36),s.mat('#eafff6',rough=.5,e=.5),.1);s.tor((X-.62,.44,3.77),.075,.02,s.mat('#1f8f6d'),(math.pi/2,0,0));s.box((X-.55,.44,3.69),(.03,.02,.12),s.mat('#1f8f6d'),0,(0,-.75,0));s.box((X+.12,.44,3.75),(.95,.02,.07),s.mat('#6f8f88'))
    for i,c in enumerate(('#2dffa6','#38c8ff','#ffb52e')):z=2.95-i*.8;s.box((X,.47,z),(1.7,.04,.64),s.mat('#17403c',rough=.5),.06);s.box((X-.6,.44,z),(.3,.04,.36),s.mat(c,e=.8),.03);[s.box((X+.1-d*.06,.44,z+.12-d*.2),(.75-d*.2,.02,.08),s.mat('#cfeee4',e=.2)) for d in(0,1)];s.box((X+.68,.44,z),(.2,.02,.2),s.mat(c,e=.6),.03)
    p=[balik(s,c) for c in('#2dffa6','#ff8a3c')];schovaj(*p);mi=minca(s,R=.36);schovaj(mi)
    for i,(x,c,n) in enumerate(((1.15,'#2dffa6',2),(3.0,'#ff8a3c',6))):z=stupen(s,x,.2,.35,c,.88);s.copy(p[i],(x-.25,.3,z+.36),(0,0,.1),(1.5,)*3);stlp(s,mi,x+.42,-.42,z,n);s.an(f'd{i}',(x,-.7,0))
    osoba(s,(-.3,-1.6,0),'#1f7ae0',1.85,math.pi+.35,False);senior(s,(-2.95,-1.4,0),'#c8102e',1.8,math.pi-.4);s.cam((0,-14.4,5.0),(0,0,2.0),46,shift=(0,.0));s.render('j5-feb-2',.45)
if W=='spe1': # päť najčastejších odborov, výška stĺpca podľa počtu ambulancií
    s=S('doplatky',**{**R,**STUDIO});studio(s,.85,740);D=DD()['odbornici'];M=D[0][1];print(D);RX=(math.pi/2,0,0);C=('#ff7fae','#ff5a4a','#38c8ff','#c79bff','#2dffa6')
    for i,(n,v) in enumerate(D):
        x=(i-2)*1.55;h=3.3*v/M;s.cyl((x,0,.06),.72,.12,s.mat('#132a2c',rough=.3,coat=.6),.03,n=60);s.tor((x,0,.12),.7,.022,s.mat(C[i],e=1.8));k=round(v/40)
        for j in range(k):s.cyl((x,0,.14+(j+.5)*h/k),.52,h/k*.86,s.mat(C[i] if j%2 else '#eef6f4',rough=.45,e=.08),.02,n=48)
        z=.14+h
        if i==0:osoba(s,(x-.08,0,z),'#ff7fae',1.15,.1,False);osoba(s,(x+.32,-.1,z),'#ffd23e',.6,-.1,False)
        elif i==1:m=s.mat('#ff4a4a',rough=.3,coat=1,e=.25);[s.sph((x+q,0,z+.62),.25,m,n=28) for q in(-.19,.19)];c=s.cyl((x,0,z+.32),.02,.56,m,.0,n=36,r2=.4);c.scale=(1,.62,1)
        elif i==2:okuliare(s,(x,-.1,z+.36),1.05,'#38c8ff')
        elif i==3:m=s.mat('#ffb0c8',rough=.6);[s.sph((x+q*.17+rnd.uniform(-.02,.02),y_*.2,z+.36+e_*.17),.18,m,n=16) for q in(-1,0,1) for y_ in(-1,1) for e_ in(0,1)]
        else:obvaz(s,(x,0,z+.3),1.1)
        s.an(f'd{i}',(x,-.75,0));s.an(f'h{i}',(x,0,z+.8))
    osoba(s,(-1.55,-1.5,0),'#ffffff',1.5,math.pi-.3,False);osoba(s,(2.3,-1.5,0),'#1f7ae0',1.5,math.pi+.3,False);s.cam((0,-14.6,5.0),(0,0,2.05),35,shift=(0,.0));s.render('j5-spe-1',.45)
if W=='doh1': # lekár a pacient podpisujú dohodu
    s=S('doplatky',**R,bg=(.006,.016,.02));izba(s,'#1f5a4c');b=s.mat('#8a5a34',rough=.4,coat=.5);w=s.mat('#f7f7f2',rough=.7);s.box((0,.2,1.12),(3.9,1.35,.12),b,.03);[s.box((x,y,.55),(.12,.12,1.1),b,.02) for x in(-1.8,1.8) for y in(-.3,.7)];osoba(s,(-1.15,1.15,.35),'#ffffff',2.6,.2,False);osoba(s,(1.15,1.15,.35),'#1f7ae0',2.6,-.2,False);s.tor((-1.15,.86,1.75),.2,.03,s.mat('#22c48a',e=.4),(math.pi/2,0,0))
    s.box((0,-.02,1.2),(1.05,.78,.03),w,.01,(.12,0,0));[s.box((-.08+.05*(i%2),.2-i*.12,1.245-i*.014),(.7-.1*(i%2),.035,.012),s.mat('#5f6c86'),0,(.12,0,0)) for i in range(4)];s.line([(.12,-.28,1.2),(.42,-.05,1.55)],.035,s.mat('#c8102e',rough=.3,coat=1));s.cyl((-1.45,-.05,1.27),.14,.22,s.mat('#2dffa6',rough=.4),.02,n=28);s.box((1.4,-.05,1.25),(.5,.34,.14),w,.03)
    for i in range(6): # šesť listov kalendára
        x,z=(i%3-1)*1.12,3.95-(i//3)*1.05;s.box((x,2.44,z),(.96,.06,.9),w,.05);s.box((x,2.4,z+.34),(.96,.05,.22),s.mat('#22c48a',rough=.4,e=.35),.04);[s.box((x-.3+(j%4)*.2,2.4,z+.1-(j//4)*.17),(.12,.02,.09),s.mat('#b9c6cf',rough=.6)) for j in range(12)]
    s.box((3.0,1.7,.5),(1.0,.8,1.0),s.mat('#f6faf8',rough=.5),.04);s.cyl((3.0,1.7,1.1),.2,.3,s.mat('#c86a3c'),.03,n=24);[s.sph((3.0+.22*math.cos(a),1.7+.22*math.sin(a),1.5+.1*(a%2)),.2,s.mat('#2f9d57',rough=.6),n=14) for a in range(6)];s.cam((0,-13.4,4.9),(.3,.6,1.95),45,shift=(0,.0));s.render('j5-doh-1',.45)
if W=='dzu1': # tri poháre džúsu a lieky
    s=S('doplatky',**{**R,**STUDIO});studio(s,.9,760);sk_=s.mat('#dff4ff',rough=.05,alpha=.22,coat=1);O=(('#b7e04a','#8ccf3a'),('#ff9a2e','#ff8a1e'),('#ff6f7f','#ff9a5a'))
    for i,(c,ov) in enumerate(O):
        x=(i-1)*2.35;s.cyl((x,0,.08),.98,.16,s.mat('#132a2c',rough=.3,coat=.6),.03,n=70);s.tor((x,0,.16),.95,.022,s.mat(c,e=1.8));s.cyl((x,0,1.25),.5,1.85,s.mat(c,rough=.15,coat=.6,e=.35),.02,n=60,r2=.6);s.cyl((x,0,1.45),.56,2.4,sk_,.02,n=60,r2=.68);s.line([(x+.05,.1,.6),(x+.3,-.05,3.0),(x+.62,-.05,3.15)],.045,s.mat('#ffffff',rough=.4));f=s.mat(ov,rough=.45,coat=.4)
        s.sph((x-.72,-.62,.5),.36,f,(1,1,.93),28);rz=s.cyl((x+.05,-.95,.36),.34,.1,f,.03,(math.pi/2-.25,0,0),40);s.cyl((x+.05,-1.0,.36),.29,.06,s.mat(('#f4f6c8','#ffc56a','#ff5a6e')[i],rough=.5,e=.15),.01,(math.pi/2-.25,0,0),40);[s.box((x+.05,-1.04,.36),(.56,.015,.02),s.mat('#fff4e0'),0,(-.25,a,0)) for a in((0,math.pi/3,-math.pi/3) if i else ())]
        if i==0:s.cyl((x-.72,-.62,.9),.025,.2,s.mat('#6b4427'),n=8);s.sph((x-.6,-.62,.95),.09,s.mat('#2f9d57'),(1.5,.6,.5),12)
    for i,(x,y,c) in enumerate(((-1.2,-1.75,'#ff5a4a'),(-.75,-1.95,'#38c8ff'),(1.15,-1.8,'#ffd23e'),(1.6,-1.6,'#c79bff'))):s.cyl((x,y,.1),.1,.3,s.mat('#ffffff',rough=.3),.05,(0,math.pi/2,.5*i),24);s.cyl((x+.12*math.cos(.5*i),y+.12*math.sin(.5*i),.1),.102,.16,s.mat(c,rough=.3),.05,(0,math.pi/2,.5*i),24)
    osoba(s,(-1.2,1.9,0),'#1f7ae0',2.6,.1,False);osoba(s,(1.2,1.9,0),'#ffffff',2.6,-.1,False);s.cam((0,-14.2,5.2),(0,0,1.65),34.5,shift=(0,.0));s.render('j5-dzu-1',.45)
