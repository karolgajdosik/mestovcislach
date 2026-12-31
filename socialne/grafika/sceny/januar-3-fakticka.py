"""Scény Faktickej poznámky na 11. až 17. januára 2027: python3 januar-3-fakticka.py poz1|poz2|uzn1|uzn2|vra1|vra2|taj1|taj2|rus1|rus2|dov1|dov2|vyh1|vyh2 (náhľad PCT=40)"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3')).items() if not k.startswith('__')})
rnd.seed(31);DF=lambda:DM('-fakticka');OBL=['#2f5bd8','#3b4a6b','#5a6f9c','#23365e','#7a88a8','#41618f']
def namestie3(s,y0=1.2,a=5.0):
    s.poly([(-a,-12),(a,-12),(a,y0),(-a,y0)],-.1,.04,s.mat('#46536b',rough=.7));d2=s.mat('#55637e',rough=.65)
    for i in range(-int(a/.62)+1,int(a/.62)):
        for j in range(-17,int(y0/.62)):
            if(i+j)%2:s.box((i*.62,j*.62+.2,.045),(.58,.58,.02),d2)
def rebrik(s,x,y,h,m):[s.cyl((x+q,y,h/2),.035,h,m,0,(-.16,0,0),12) for q in(-.22,.22)];[s.cyl((x,y+(z-h/2)*.16,z),.025,.44,m,0,(0,math.pi/2,0),10) for z in np.arange(.3,h,.36)]
if W=='poz1': # veľký návrh zákona, jeden riadok sa vymieňa
    s=S('fakticka',**{**R,**STUDIO});studio(s,.85,780);b=s.mat('#eef3fd',rough=.6);r_=s.mat('#9aabcc',rough=.8);zl=s.mat('#ffc04d',e=1.2);s.box((0,1.0,2.75),(4.6,.24,5.4),b,.04);s.box((0,.86,4.95),(2.6,.05,.24),s.mat('#1f3f9c',rough=.6));znak(s,-1.75,.84,4.95,.22)
    for i in range(12):
        z=4.4-i*.33
        if i==5:s.box((0,.85,z),(3.7,.06,.26),s.mat('#c9d5ee',rough=.7,e=.05));s.box((0,.87,z),(3.86,.05,.38),zl,.02);s.box((0,.83,z),(3.76,.05,.28),s.mat('#31415f',rough=.8));continue
        s.box((-.15*(i%4==3),.86,z),(3.7-.3*(i%4==3),.03,.12),r_)
    zv=4.4-5*.33;n=s.box((.95,-.35,zv+.42),(2.6,.1,.3),zl,.03,rot=(0,-.16,0));dr=s.mat('#8d6238',rough=.5);rebrik(s,2.0,-.15,2.3,dr);osoba(s,(2.0,-.55,1.15),'#1f7ae0',1.55,math.pi-.35,False);rebrik(s,-.35,-.15,2.0,dr);osoba(s,(-.35,-.55,.85),'#c8102e',1.55,math.pi+.35,False)
    s.box((-1.7,-1.0,.12),(2.2,.1,.24),s.mat('#7f8db0',rough=.7),.02,rot=(1.2,0,.25)) # vyňatý riadok na zemi
    # ceruzka opretá o stránku
    q=spoj(s,[s.cyl((0,0,0),.17,3.6,s.mat('#5f8dff',rough=.35,coat=.6),0,n=6),s.cyl((0,0,2.0),.17,.42,s.mat('#ecc9a0',rough=.8),0,n=6,r2=.05),s.cyl((0,0,2.26),.05,.14,s.mat('#14181f'),0,n=6,r2=.004),s.cyl((0,0,-1.95),.175,.3,s.mat('#ff8aa0',rough=.6),.03,n=24),s.cyl((0,0,-1.72),.18,.16,s.mat('#ffc23a',metal=.8,rough=.25),0,n=24)]);q.location=(-2.75,-.3,1.95);q.rotation_euler=(-.2,.22,0)
    osoba(s,(-1.3,-1.9,0),'#ffb52e',1.5,math.pi-.3,False);s.point((.8,-1.7,3.2),18,(1,.8,.45),.3);s.an('riadok',(0,.8,zv));s.cam((0,-17.5,5.2),(0,0,2.35),36,shift=(0,.045));s.render('j3-poz-1',.45)
if W=='poz2': # sto listov z rozpravy a sto z výborov, zelené prešli
    s=S('fakticka',**NOC);D=DF()['pozmenujuce'];vecer(s,10,.7);s.area((0,-10,10),(0,0,0),5,850,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);li=lambda c,e:spoj(s,[s.box((0,0,0),(.3,.4,.03),s.mat(c,rough=.6,e=e),.0)]+[s.box((0,.1-j*.07,.02),(.2,.02,.01),s.mat('#5b6b8c' if e<.2 else '#0d5a40')) for j in range(4)]);g=li('#2dffa6',1.0);x_=li('#8694b3',0);schovaj(g,x_)
    for n,X in(('rozprava',-2.42),('vybory',2.42)):
        a,p=D[n];k=round(100*p/a);print(n,a,p,k);s.box((X,-.25,.1),(4.5,5.6,.2),s.mat('#14233f',rough=.35,coat=.5),.04);L=list(range(100));random.Random(9).shuffle(L);v=set(L[:k])
        for j in range(100):q,r=j%10,j//10;s.copy(g if j in v else x_,(X+(q-4.5)*.42,2.2-r*.53,.23+(.05 if j in v else 0)),(.0,0,rnd.uniform(-.06,.06)))
        s.an(n,(X,-3.1,.1))
        if n=='rozprava':
            la=s.mat('#7a5230',rough=.4,coat=.5);s.box((X,3.1,.6),(.9,.5,1.0),la,.03);s.box((X,3.1,1.13),(1.05,.62,.07),s.mat('#8d6238',rough=.4,coat=.5),.02);osoba(s,(X,3.55,.15),'#1f7ae0',1.7,0,False);s.line([(X+.2,3.0,1.15),(X+.15,2.95,1.45)],.018,s.mat('#d5dbe3',metal=.8));s.sph((X+.15,2.94,1.48),.05,s.mat('#14181f'),n=12);[osoba(s,(X+d,3.7,.1),c,1.15,0,False) for d,c in((-1.5,'#5a6f9c'),(-.95,'#c8102e'),(.95,'#23b39a'),(1.5,'#8b5cf6'))]
        else:
            s.cyl((X,3.3,.6),.75,.1,s.mat('#7a5230',rough=.4,coat=.5),.02,n=48);s.cyl((X,3.3,.35),.12,.5,s.mat('#7a5230'),n=16)
            for k_ in range(9):a_=2*math.pi*k_/9+.17;osoba(s,(X+1.15*math.cos(a_),3.3+.95*math.sin(a_),.1),OBL[k_%6] if k_%3 else '#ffb52e',1.15,a_-math.pi/2,False)
        s.point((X,2.3,1.6),14,(1,.8,.5),.2)
    s.cam((0,-13.6,11.2),(0,.0,.3),45.5,shift=(0,.0));s.render('j3-poz-2',.45)
def sala(s,F,plne):
    """Sála so 150 kreslami; plne(i) = na kresle niekto sedí"""
    kr=spoj(s,[s.box((0,.0,.16),(.24,.2,.05),s.mat('#2f4470',rough=.6),.01),s.box((0,.1,.33),(.24,.05,.34),s.mat('#2f4470',rough=.6),.02)]);schovaj(kr);la=s.mat('#7a5230',rough=.45,coat=.4)
    for rad in range(7):
        r=1.5+rad*.52;s.poly([((r+.26*g)*math.cos(t),(r+.26*g)*math.sin(t)) for g,rng in((1,range(49)),(-1,range(48,-1,-1))) for t in[math.pi*j/48 for j in rng]],0,.1+rad*.16,s.mat('#15233f',rough=.35,coat=.4),0)
        s.poly([((r-.17+.04*g)*math.cos(t),(r-.17+.04*g)*math.sin(t)) for g,rng in((1,range(49)),(-1,range(48,-1,-1))) for t in[math.pi*j/48 for j in rng]],.1+rad*.16,.1+rad*.16+.2,la,0)
    n=0
    for i,(a,x,y,rad) in enumerate(polkruh()):
        ot=math.atan2(-x,y);z=.1+rad*.16;s.copy(kr,(x*1.01,y*1.01,z),(0,0,ot))
        if plne(i):osoba(s,(x,y,.02+rad*.16),F(i),.68,ot,False);n+=1
    m=s.mat('#22365f',rough=.3,coat=.5);s.cyl((0,.05,.08),.95,.16,m,.04);s.box((0,.0,.42),(.62,.3,.55),la,.03);osoba(s,(0,.28,.16),'#f3f6fa',.72,0,False);return n
if W=='uzn1':
    s=S('fakticka',**{**R,**STUDIO});s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,2,.5),5,640,(1,.93,.82),True);L=list(range(150));random.Random(12).shuffle(L);v=set(L[:76]);C=['#ffb52e','#ffc861','#f5a623','#ffd07a'];print('sedí',sala(s,lambda i:C[(i*7)%4],lambda i:i in v))
    for x in(-3.6,3.6):s.point((x,4.6,3.4),50,(1,.75,.4),.4)
    s.box((0,5.9,2.3),(8.6,.3,4.6),s.mat('#16264a',rough=.6));None;s.cam((0,-13.5,11),(0,2.1,.6),38,shift=(0,.05));s.render('j3-uzn-1',.45)
if W=='uzn2': # prázdne kreslá, na stene hodiny
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.55,9);s.area((0,-9,8),(0,1,1.5),4,640,(1,.92,.8),True);s.box((0,4.6,4),(13,.3,9),s.mat('#16264a',rough=.6));[s.box((i,4.42,4),(.07,.06,9),s.mat('#223a70',rough=.5)) for i in range(-6,7)]
    for X,m,k in((-2.1,0,'hodina'),(2.1,15,'stvrt')): # výsek ciferníka: hodina a pätnásť minút
        hodiny(s,(X,4.2,4.3),1.2,12,m,'#ffc04d' if k=='hodina' else '#5f8dff');a=2*math.pi if k=='hodina' else math.pi/2;n=60 if k=='hodina' else 15
        P=[(0,0)]+[(1.0*math.sin(a*i/n),1.0*math.cos(a*i/n)) for i in range(n+1)];o=s.poly(P[1:] if k=='hodina' else P,-.01,.01,s.mat('#ffc04d' if k=='hodina' else '#5f8dff',e=.7,alpha=.45),0);o.rotation_euler=(math.pi/2,0,0);o.location=(X,4.045,4.3);s.an(k,(X,4,2.75))
    kr=spoj(s,[s.box((0,0,.5),(.62,.55,.12),s.mat('#2f4d9a',rough=.6),.03),s.box((0,.26,.98),(.62,.12,.9),s.mat('#2f4d9a',rough=.6),.04),s.cyl((0,0,.22),.05,.44,s.mat('#c9d3de',metal=.8),n=14),s.cyl((0,0,.03),.26,.06,s.mat('#26364a'),n=24)]);schovaj(kr);la=s.mat('#7a5230',rough=.4,coat=.5)
    for r in range(3):
        y=2.3-r*1.65;s.box((0,y-.55,.55-.0),(7.6,.12,.9),la,.02);s.box((0,y-.7,1.02),(7.7,.42,.06),s.mat('#8d6238',rough=.4,coat=.5),.02)
        for c in range(8):
            x=(c-3.5)*.95;s.copy(kr,(x,y,0),(0,0,rnd.uniform(-.25,.25)))
            if (r,c) in((0,2),(1,6),(2,1)):osoba(s,(x,y-.02,.3),OBL[c%6] if c!=6 else '#c8102e',1.5,0,False)
    s.cam((0,-12.8,6.4),(0,.8,2.3),44,shift=(0,.0));s.render('j3-uzn-2',.45)
def palac(s):
    """Prezidentský palác (voľne podľa skutočného)"""
    b=s.mat('#f6f1e4',rough=.6);w=s.mat('#ffca70',e=2.2);t=s.mat('#4a6a78',rough=.5);o=[s.box((0,0,.95),(4.4,1.5,1.9),b,.02),s.box((0,-.1,1.05),(1.5,1.7,2.1),b,.02),s.box((0,0,1.95),(4.6,1.7,.12),s.mat('#fffaf0'),.02),strecha(s,0,0,2.0,4.5,1.6,.5,t,.06),s.box((0,-.1,2.2),(1.6,1.75,.14),s.mat('#fffaf0'),.02),stit(s,0,-.1,2.27,1.6,1.7,.35,b),s.box((0,-1.05,.98),(1.7,.35,.08),s.mat('#fffaf0'),.02)]
    for x in(-1.85,-1.4,-.98,.98,1.4,1.85):o+=[s.box((x,-.77,z),(.2,.04,.45),w) for z in(.55,1.35)]
    for x in(-.45,0,.45):o+=[s.box((x,-.97,1.5),(.22,.04,.5),w),s.box((x,-.97,.45),(.24,.04,.7),w if x else s.mat('#5a3a22'))]
    o+=[s.cyl((x,-1.12,.48),.05,.95,s.mat('#fffaf0'),n=14) for x in(-.7,-.25,.25,.7)]
    e=spoj(s,o);schovaj(e);return e
if W=='vra1':
    s=S('fakticka',**{**R,**NOC});f=lambda x,y:max(0,y-6.5)**1.35*.3+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,760,(1,.87,.68),True);namestie3(s,3.6,5.2);p=palac(s);p.location=(-1.75,4.1,.05);p.rotation_euler=(0,0,.12);p.scale=(1.0,)*3;s.point((-1.7,2.2,1.3),60,(1,.78,.45),.3);q=parlament(s);q.location=(2.0,-.2,.05);q.rotation_euler=(0,0,-.18);q.scale=(.86,)*3;s.point((1.8,-1.9,1.2),50,(1,.75,.4),.3)
    z=s.mat('#ff8a6a',e=1.5);P=[(-1.4,2.0,3.2),(-1.0,1.2,4.25),(.2,.4,4.7),(1.4,-.2,4.2),(1.95,-.3,3.45)];s.line(P,.05,z,typ='NURBS');k=s.cyl((1.99,-.31,3.2),.2,.45,z,n=24,r2=.01);k.rotation_euler=(math.pi,0.08,0);b=spis(s,'#ff8a6a',1.0);s.copy(b,(.1,.1,4.75),(-.1,.1,.0),(1.25,)*3);s.point((.1,-1.0,4.8),14,(1,.8,.6),.2)
    g=s.mat('#8fb4ff',e=1.0);s.line([(.0,-1.3,.09),(-1.6,-.8,.09),(-2.6,.4,.09),(-2.5,2.2,.09)],.05,g,typ='NURBS');k=s.cyl((-2.5,2.35,.1),.16,.38,g,n=20,r2=.01);k.rotation_euler=(-math.pi/2,0,0)
    for x,y,c,o_ in((-.6,-2.3,'#c8102e',math.pi+.2),(.2,-2.7,'#ffb52e',math.pi-.2),(-3.4,-.6,'#1f7ae0',math.pi-.4)):osoba(s,(x,y,.05),c,1.35,o_,False)
    les(s,f,lambda x,y:y>7.4 or abs(x)>5.6 and y>-2,440,-15,15,-2,20,(1,2.0),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,140,17,21,8,18);s.an('palac',(-1.75,3.2,3.6));s.an('parl',(2.0,-1.0,.05));s.cam((0,-16.8,7.4),(0,.6,1.75),31.5,shift=(0,.0));s.render('j3-vra-1',.5)
if W=='vra2': # štrnásť vrátených zákonov na stole, jeden nedostal dosť hlasov
    s=S('fakticka',**STUDIO);studio(s,.85,760);n,ok=DF()['vratene'];print(n,ok);a=spis(s,'#2dffa6',1.2);b=spis(s,'#ff5a4a',1.4);la=s.mat('#7a5230',rough=.4,coat=.5);ra=[5,5,4];assert sum(ra)==n and ok==n-1;i=0;k=0
    for r,q in enumerate(ra):
        y=1.9-r*1.75;z=.9-r*.35;s.box((0,y,z/2),(7.6 if q==5 else 6.6,.9,z),s.mat('#14233f',rough=.35,coat=.5),.03);s.box((0,y,z+.02),(7.7 if q==5 else 6.7,1.0,.05),la,.02)
        for c in range(q):
            x=(c-(q-1)/2)*1.5;zly=i==11;s.copy(b if zly else a,(x,y,z+.68),(-.12,0,rnd.uniform(-.06,.06)),(1.12,)*3);m=s.mat('#ff5a4a' if zly else '#2dffa6',e=1.8);s.tor((x,y,z+.06),.52,.022,m);s.an('zly',(x,y-.5,z)) if zly else 0
            if zly:[s.box((x+.4,y-.22,z+1.15),(.42,.05,.09),m,0,rot=(0,t,0)) for t in(.78,-.78)]
            else:s.line([(x+.25,y-.22,z+1.15),(x+.36,y-.22,z+1.03),(x+.58,y-.22,z+1.32)],.035,m);k+=1
            i+=1
    print(i,k);s.cam((0,-14.2,6.6),(0,.1,1.05),46.5,shift=(0,.0));s.render('j3-vra-2',.45)
if W=='taj1': # zástena a volebná schránka
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.55,9);s.area((0,-9,8),(0,1,1.4),4,660,(1,.92,.8),True);s.box((0,4.6,4),(13,.3,9),s.mat('#16264a',rough=.6));[s.box((i,4.42,4),(.07,.06,9),s.mat('#223a70',rough=.5)) for i in range(-6,7)];znak(s,.3,4.3,4.15,.5);kv=s.mat('#c9d3de',metal=.8,rough=.25);la=s.mat('#8d6238',rough=.4,coat=.5)
    for X in(-2.5,-.55): # dve kabínky
        [s.cyl((X+a,y,1.55),.04,3.1,kv,n=14) for a in(-.85,.85) for y in(.9,2.3)];[s.cyl((X,y,3.08),.035,1.75,kv,0,(0,math.pi/2,0),12) for y in(.9,2.3)];cl=s.mat('#2f5bd8',rough=.85)
        n=9 if X<-1 else 5
        for i in range(n):s.cyl((X-.76+i*(.19 if n==9 else .13),.9,1.72),.11 if n==9 else .085,2.6,cl,n=14)
        [s.cyl((X+a,1.0+i*.16,1.72),.1,2.6,cl,n=12) for a in(-.85,.85) for i in range(9)]
        s.box((X,1.9,1.15),(1.3,.6,.08),la,.02)
    osoba(s,(-2.5,1.35,0),'#8b5cf6',1.7,math.pi,False);osoba(s,(-.3,1.25,0),'#ffb52e',1.9,math.pi+.1,False);s.point((-.4,1.2,2.8),14,(1,.8,.5),.2)
    s.cyl((2.35,-.3,.06),1.15,.12,s.mat('#22365f',rough=.3,coat=.5),.03);s.tor((2.35,-.3,.12),1.12,.02,s.mat('#5f8dff',e=1.4));schranka(s,2.35,-.3,.12,1.25,.95,1.4,'#e9f2ff',.05,.06)
    for i in range(10):s.box((2.35+rnd.uniform(-.3,.3),-.3+rnd.uniform(-.2,.2),.25+i*.06),(.5,.36,.015),s.mat('#fbf7ea',rough=.7),0,rot=(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1,1)))
    s.box((2.35,-.3,1.72),(.5,.015,.42),s.mat('#fffdf4',rough=.7,e=.25));s.point((2.35,-.3,1.1),8,(1,.75,.4),.2);osoba(s,(1.25,-.75,.0),'#c8102e',2.0,math.pi/2+.4,False);osoba(s,(3.65,.35,0),'#f3f6fa',1.95,-.7,False);s.an('urna',(2.35,-1.0,.1));s.cam((0,-12.8,5.0),(0,.5,2.05),44.5,shift=(0,.0));s.render('j3-taj-1',.45)
def zvoncek(s,p,k=1):m=s.mat('#ffc23a',metal=.85,rough=.22,e=.12);e=spoj(s,[s.cyl((0,0,.28),.42,.5,m,.03,n=40,r2=.2),s.tor((0,0,.05),.42,.045,m),s.sph((0,0,.02),.09,m,n=14),s.cyl((0,0,.75),.05,.5,s.mat('#7a4a2c',rough=.4,coat=.5),.01,n=16),s.sph((0,0,1.02),.09,s.mat('#7a4a2c',rough=.4,coat=.5),n=16)]);e.location=p;e.scale=(k,)*3;return e
if W=='taj2':
    s=S('fakticka',**STUDIO);studio(s,.85,740);la=s.mat('#8d6238',rough=.4,coat=.5)
    for i,(X,h_,c) in enumerate(((0,1.35,'#ffc04d'),(-2.7,.85,'#5f8dff'),(2.7,.85,'#49d9b4'))):
        s.cyl((X,0,h_/2),1.15,h_,s.mat('#14233f',rough=.35,coat=.5),.04,n=60);s.tor((X,0,h_),1.1,.03,s.mat(c,e=1.6));s.an(f'd{i}',(X,-1.2,0));s.an(f'h{i}',(X,0,h_+2.3))
        if i==0:osoba(s,(X-.1,.25,h_),'#1f7ae0',2.0,0,False);zvoncek(s,(X+.55,-.35,h_+.04),.75)
        elif i==1:[osoba(s,(X+a,b,h_),cc,1.45,0,False) for a,b,cc in((-.55,.1,'#c8102e'),(0,.35,'#5a6f9c'),(.55,.1,'#8b5cf6'),(-.02,-.45,'#23b39a'))]
        else:
            s.cyl((X,0,h_+.55),.55,.08,la,.02,n=48);s.cyl((X,0,h_+.28),.08,.5,la,n=16)
            for k_ in range(6):a_=2*math.pi*k_/6+math.pi/6;osoba(s,(X+.82*math.cos(a_),.82*math.sin(a_),h_),'#ffb52e' if k_==1 else OBL[k_%6],1.15,a_-math.pi/2,False)
    schranka(s,0,-1.95,.0,.8,.6,.85,'#e9f2ff',.05,.045);[s.box((rnd.uniform(-.2,.2),-1.95+rnd.uniform(-.12,.12),.12+i*.05),(.34,.24,.012),s.mat('#fbf7ea',rough=.7),0,rot=(rnd.uniform(-.2,.2),0,rnd.uniform(-1,1))) for i in range(7)];s.cam((0,-14.2,5.4),(0,-.1,1.6),46.5,shift=(0,.0));s.render('j3-taj-2',.45)
if W=='rus1': # jeden list = jedno hlasovanie: rekordný deň a bežný deň
    s=S('fakticka',**{**R,**STUDIO});studio(s,.8,760);D=DF()['rekord'];n,m=D['dni'][0][1],D['median'];print(n,m);C=[spoj(s,[s.box((0,0,0),(1.0,.74,.02),s.mat(c,rough=.65),0),s.box((0,-.372,0),(.98,.006,.009),s.mat(d,e=.5))]) for c,d in(('#f3f6ff','#5f8dff'),('#e4ebfb','#5f8dff'),('#dbe5fa','#8fb4ff'))];schovaj(*C);la=s.mat('#14233f',rough=.35,coat=.5)
    s.box((-1.2,.2,.08),(4.4,1.7,.16),la,.04);s.line([(-3.4,-.67,.16),(1.0,-.67,.16)],.03,s.mat('#ffc04d',e=1.8));s.box((2.55,.2,.08),(1.6,1.7,.16),la,.04);s.line([(1.75,-.67,.16),(3.35,-.67,.16)],.03,s.mat('#5f8dff',e=1.8))
    st=4;k=[n//st+(j<n%st) for j in range(st)] # rekordný deň v štyroch stohoch
    for j in range(st):
        for i in range(k[j]):s.copy(C[(i*3+j)%3],(-2.85+j*1.1+rnd.uniform(-.03,.03),.2+rnd.uniform(-.03,.03),.18+i*.043),(0,0,rnd.uniform(-.05,.05)),(.95,1.05,1.7))
    for i in range(m):s.copy(C[i%3],(2.55+rnd.uniform(-.03,.03),.2+rnd.uniform(-.03,.03),.18+i*.043),(0,0,rnd.uniform(-.05,.05)),(.95,1.05,1.7))
    T=.18+max(k)*.043;print('vyska',T);s.an('rekord',(-1.2,.2,T));s.an('rekord_d',(-1.2,-.8,0));s.an('bezny',(2.55,.2,.18+m*.043+.15));s.an('bezny_d',(2.55,-.8,0));osoba(s,(-2.5,-1.5,0),'#1f7ae0',1.6,math.pi-.2,False);osoba(s,(-.4,-1.55,0),'#c8102e',1.6,math.pi+.2,False);osoba(s,(3.2,-1.35,0),'#ffb52e',1.55,math.pi+.4,False)
    s.cam((0,-17.5,6.2),(0,0,2.15),35.5,shift=(0,.045));s.render('j3-rus-1',.4)
if W=='rus2': # kalendárne listy piatich najrušnejších mesiacov, výška = počet hlasovaní
    s=S('fakticka',**STUDIO);studio(s,.85,740);D=DF()['rekord']['mesiace'];print(D);M=['','JAN','FEB','MAR','APR','MÁJ','JÚN','JÚL','AUG','SEP','OKT','NOV','DEC']
    for i,(m,v) in enumerate(D):
        X=(i-2)*1.72;h_=v/D[0][1]*3.0;c='#ffc04d' if i==0 else '#5f8dff'
        for j in range(int(h_/.075)):s.box((X+rnd.uniform(-.02,.02),rnd.uniform(-.02,.02),.1+j*.075+.03),(1.3,1.0,.062),s.mat(('#eef3fd','#dbe5fa')[j%2],rough=.65),0,rot=(0,0,rnd.uniform(-.03,.03)))
        s.box((X,0,.04),(1.5,1.2,.1),s.mat('#14233f',rough=.35,coat=.5),.03);s.line([(X-.72,-.58,.1),(X+.72,-.58,.1)],.02,s.mat(c,e=1.6));T=.1+int(h_/.075)*.075
        s.box((X,.1,T+.52),(1.15,.12,.98),s.mat('#fbfcff',rough=.6),.03,rot=(-.12,0,0));s.box((X,.0,T+.86),(1.16,.14,.32),s.mat('#c8202c' if i==0 else '#2f5bd8',rough=.5),.03,rot=(-.12,0,0));napis(s,m[:4],(X,-.09,T+.86),.25,s.mat('#ffffff',e=.6),(math.pi/2-.12,0,0),.004);napis(s,M[int(m[5:])],(X,-.0,T+.38),.46,s.mat('#16223c'),(math.pi/2-.12,0,0),.004);s.an(f'd{i}',(X,-.65,0));s.an(f'h{i}',(X,0,T+1.1))
    s.cam((0,-14.6,5.0),(0,0,2.0),46,shift=(0,.0));s.render('j3-rus-2',.4)
if W=='dov1': # vláda pred poslancami
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,1),5,680,(1,.92,.8),True);s.box((0,5.2,4),(13,.3,9),s.mat('#16264a',rough=.6));[s.box((i,5.02,4),(.07,.06,9),s.mat('#223a70',rough=.5)) for i in range(-6,7)];znak(s,0,4.9,3.3,.56);la=s.mat('#7a5230',rough=.4,coat=.5);la2=s.mat('#8d6238',rough=.4,coat=.5)
    for x in(-3.4,2.0):
        s.cyl((x,4.4,1.95),.035,3.9,s.mat('#d5dbe3',metal=.7),n=14);znak(s,x+.48,4.36,3.2,.36)
        for i,c in enumerate(('#f6f8fc','#1f4fc0','#d0202e')):s.box((x+.72,4.4,3.58-i*.38),(1.4,.04,.38),s.mat(c,rough=.7,e=.08))
    s.box((0,2.9,.12),(8.2,1.9,.24),s.mat('#22365f',rough=.3,coat=.5),.03);s.box((0,2.4,.8),(7.6,.7,1.1),la,.03);s.box((0,2.4,1.38),(7.8,.85,.08),la2,.02);s.line([(-3.8,1.96,.4),(3.8,1.96,.4)],.022,s.mat('#ffc04d',e=1.6))
    for i in range(9):osoba(s,(-3.2+i*.8,3.05,.62),('#3b4a6b','#23365e','#c8102e','#5a6f9c','#1f7ae0','#41618f','#e0457b','#2f5bd8','#7a88a8')[i],1.7,0,False);s.box((-3.2+i*.8,2.25,1.43),(.34,.24,.015),s.mat('#f4f7ff'))
    for r in range(4):
        for c in range(11+r%2):x=(c-(10+r%2)/2)*.74;osoba(s,(x,-.3-r*.72,.0),OBL[(c*5+r*3)%6] if (c+r)%5 else ('#ffb52e','#23b39a','#8b5cf6')[r%3],1.2,math.pi+rnd.uniform(-.15,.15),False)
    s.point((0,1.0,2.6),40,(1,.85,.6),.5);s.an('vlada',(0,3,2.3));s.cam((0,-12.8,6.6),(0,.9,1.5),44,shift=(0,.0));s.render('j3-dov-1',.45)
if W=='dov2': # dvere von: na odvolanie vlády treba 76 rúk
    s=S('fakticka',**STUDIO);studio(s,.85,740);D=[x for x in DF()['dovera'] if x['d']=='2026-02-05' and 'vyslovení nedôvery' in x['det'] or x['d']=='2026-02-05' and not x['ok']];print(D);n=D[-1]['z'];s.box((0,-.1,.08),(8.0,5.2,.16),s.mat('#14233f',rough=.35,coat=.5),.04)
    for j in range(76): # 76 miest, obsadených toľko, koľko poslancov hlasovalo za
        c,r=j%13,j//13;q=13 if r<5 else 11;x=(c-(q-1)/2)*.58;y=1.95-r*.82;s.cyl((x,y,.17),.2,.03,s.mat('#5f8dff' if j<n else '#ff8a6a',e=1.2),n=24)
        if j<n:osoba(s,(x,y,.18),('#2f5bd8','#5a7be0','#41618f','#7a9af0')[(j*7)%4],1.0,rnd.uniform(-.2,.2),False)
        else:s.tor((x,y,.19),.2,.02,s.mat('#ff8a6a',e=2))
    s.an('p',(0,-2.8,.1));s.cam((0,-13.6,9.4),(0,-.1,.3),48,shift=(0,.0));s.render('j3-dov-2',.45)
if W=='vyh1': # Zbierka zákonov: police s ročníkmi, otvorená kniha na stole
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);vecer(s,10,.6);s.area((0,-8,8),(0,1,1.4),5,700,(1,.9,.72),True);dr=s.mat('#5a3a22',rough=.5,coat=.4);C=['#1f3f9c','#23365e','#2f5bd8','#7a1f2c','#1d4a41'];zl=s.mat('#ffc23a',metal=.7,rough=.3,e=.2);s.box((0,3.2,2.75),(8.6,.12,5.5),s.mat('#3a2415',rough=.7))
    for x in(-4.3,-1.43,1.43,4.3):s.box((x,2.85,2.75),(.12,.8,5.5),dr,.01)
    for r in range(6):
        z=.12+r*.92;s.box((0,2.85,z),(8.6,.8,.08),dr,.01)
        if r==5:break
        x=-4.15
        while x<4.05:
            w_,h_=rnd.uniform(.16,.26),rnd.uniform(.6,.76)
            if min(abs(x+w_/2-q) for q in(-1.43,1.43))<.22:x+=.1;continue
            m=s.mat(C[(r+int(x*1.3))%5],rough=.5,coat=.3);s.box((x+w_/2,2.75,z+.04+h_/2),(w_-.015,.55,h_),m,.01);[s.box((x+w_/2,2.47,z+.04+h_*q),(w_-.015,.01,.03),zl) for q in(.2,.8)];x+=w_
    s.box((0,-.6,.95),(4.2,1.7,.12),dr,.03);[s.box((x,y,.45),(.14,.14,.9),dr,.01) for x in(-1.9,1.9) for y in(-1.25,.05)];kniha(s,(0,-.65,1.02),1.15,(.12,0,0),True);s.cyl((1.65,-.3,1.06),.2,.08,s.mat('#c9a040',metal=.8,rough=.25),.01);s.line([(1.65,-.3,1.1),(1.65,-.2,1.75),(1.35,-.45,2.05)],.03,s.mat('#c9a040',metal=.8,rough=.25),typ='NURBS');s.cyl((1.25,-.5,1.98),.24,.26,s.mat('#1f6a4a',rough=.3,coat=.6,e=.1),0,n=30,r2=.1);s.point((1.2,-.55,1.8),9,(1,.8,.5),.08)
    osoba(s,(-2.7,-.6,0),'#c8102e',2.1,-1.0 if 0 else math.pi/2,False);osoba(s,(2.9,-.2,0),'#1f7ae0',2.1,-.6,False);s.an('kniha',(0,-1.3,1.0));s.cam((0,-12.4,5.2),(0,.5,2.05),43.5,shift=(0,.0));bez_odleskov();s.render('j3-vyh-1',.4)
if W=='vyh2': # cesta: hlasovanie, podpis, vyhlásenie, účinnosť
    s=S('fakticka',**NOC);f=lambda x,y:max(0,y-8)**1.3*.25+.04*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#27523f');vecer(s,10,.75);s.area((-5,-10,8),(0,0,1.5),4,760,(1,.86,.66),True);A=[(-2.7,-2.5),(2.3,-1.0),(-2.2,1.6),(2.4,3.9)];c=[(-2.7,-2.9),(-.2,-2.3),(2.3,-1.6),(1.9,-.1),(-.3,.5),(-2.3,1.0),(-1.9,2.4),(.3,3.0),(2.4,3.3)]
    P=[(a[0]+(b_[0]-a[0])*i/12,a[1]+(b_[1]-a[1])*i/12) for a,b_ in zip(c,c[1:]) for i in range(12)];s.line([(x,y,f(x,y)-.22) for x,y in P],.32,s.mat('#9fb0d0',rough=.9),typ='NURBS')
    for i,((x,y),cc) in enumerate(zip(A,('#5f8dff','#ffc04d','#49d9b4','#2dffa6'))):
        z=f(x,y);s.cyl((x,y,z+.12),.95,.24,s.mat('#14233f',rough=.35,coat=.5),.03,n=48);s.tor((x,y,z+.24),.92,.028,s.mat(cc,e=1.6));s.an(f'd{i}',(x,y-.98,z));z+=.24
        if i==0:[osoba(s,(x+a,y+b_,z),q,1.15,.1,False) for a,b_,q in((-.5,.1,'#c8102e'),(0,.3,'#5a6f9c'),(.5,.1,'#1f7ae0'))];[s.line([(x+a+.2,y+b_-.05,z+.6),(x+a+.27,y+b_-.05,z+1.15)],.05,s.mat(q,rough=.65)) for a,b_,q in((-.5,.1,'#c8102e'),(0,.3,'#5a6f9c'),(.5,.1,'#1f7ae0'))];s.an('h0',(x,y,z+1.35))
        elif i==1:
            k=spis(s,'#ffc04d',.9);s.copy(k,(x-.15,y,z+.6),(-.15,0,.1),(1.0,)*3);pe=spoj(s,[s.cyl((0,0,0),.05,.85,s.mat('#1f3f9c',rough=.2,coat=1),n=16),s.cyl((0,0,-.5),.05,.18,s.mat('#ffc23a',metal=.8),n=16,r2=.004)]);pe.location=(x+.5,y-.25,z+.75);pe.rotation_euler=(.3,.6,0);s.an('h1',(x,y,z+1.35))
        elif i==2:kniha(s,(x,y,z+.02),.8,(.25,0,0),True);s.an('h2',(x,y,z+1.0))
        else:
            s.box((x,y,z+.6),(1.1,.14,1.05),s.mat('#fbfcff',rough=.6),.03);s.box((x,y-.02,z+1.0),(1.11,.16,.3),s.mat('#1f8f6d',rough=.5),.03);napis(s,'15.',(x,y-.085,z+.45),.55,s.mat('#16223c'));s.an('h3',(x,y,z+1.35))
        s.point((x,y-1.3,z+1.0),9,(1,.8,.5),.2)
    osoba(s,(-.4,-2.5,.05),'#ffb52e',1.1,math.pi/2+.2,False);les(s,f,lambda x,y:y>6.3 or abs(x)>4.6 and y>-3,400,-15,15,-3,19,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,20,8,17);s.cam((0,-14.2,8.6),(0,.35,.9),43.5,shift=(0,.0));s.render('j3-vyh-2',.45)
