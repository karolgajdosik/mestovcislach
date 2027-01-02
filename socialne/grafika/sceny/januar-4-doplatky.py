"""Scény Doplatkov na 18. až 24. januára 2027: python3 januar-4-doplatky.py leh1|leh2|sof1|sof2|det1d|det2d|vrt1|vrt2|chl1|chl2|vol1|vol2|cak1|lat1|lat2|lat3 (náhľad PCT=35)"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3-doplatky')).items() if not k.startswith('__')})
_4=import_module('januar-4');sivy,ZELE=_4.sivy,_4.ZELE
rnd.seed(41)
def doktor(s,p,v=1.8,ot=0,c='#ffffff'):osoba(s,p,c,v,ot,False)
def kalendar(s,x,y,z,k,c,plne=(),rad=5,svet='#ffffff',rz=0):
    """Nástenný kalendár, plne = zvýraznené dni"""
    o=[s.box((0,0,0),(1.9,.08,1.9),s.mat('#fbfcff',rough=.6),.03),s.box((0,-.02,.78),(1.91,.1,.36),s.mat(c,rough=.45,e=.12),.03)]
    for i in range(7*rad):a,b=i%7,i//7;o.append(s.box((-.75+a*.25,-.05,.42-b*.26),(.19,.02,.19),s.mat(svet,e=1.6) if i in plne else s.mat('#c9d5e3',rough=.7)))
    for q in(-.5,.5):o.append(s.tor((q,-.02,.98),.07,.018,s.mat('#8a98a5',metal=.8),(0,math.pi/2,0)))
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def auto(s,c='#ff8a3c'):
    """Auto pozdĺž osi y, predok k divákovi"""
    m=s.mat(c,rough=.22,coat=1);g=s.mat('#14263a',rough=.06,coat=1);t=s.mat('#14181f',rough=.7);o=[s.box((0,0,.42),(1.12,2.3,.42),m,.14),s.box((0,.18,.78),(.98,1.2,.44),m,.16),s.box((0,-.44,.8),(.86,.08,.32),g,.03,rot=(.42,0,0)),s.box((0,.8,.8),(.84,.05,.28),g,.03,rot=(-.35,0,0)),s.box((0,-1.16,.3),(.96,.06,.16),t,.03),s.box((0,-1.17,.45),(.44,.04,.1),t,.02)]
    o+=[s.box((q*.495,.16,.82),(.03,.92,.24),g,.02) for q in(-1,1)]+[s.cyl((x,y,.22),.22,.16,t,.03,(0,math.pi/2,0),28) for x in(-.52,.52) for y in(-.72,.74)]+[s.cyl((x*1.17,y,.22),.12,.02,s.mat('#c9d3de',metal=.8,rough=.3),0,(0,math.pi/2,0),20) for x in(-.52,.52) for y in(-.72,.74)]
    o+=[s.sph((x,-1.15,.47),.11,s.mat('#fff4cf',e=9),(1.2,.4,.8),14) for x in(-.4,.4)]+[s.box((x*.63,-.3,.72),(.14,.08,.1),m,.03) for x in(-1,1)];return spoj(s,o)
def vrtulnik(s,c='#ffc21a',tieň=True):
    """Záchranársky vrtuľník, predok smerom k -x"""
    m=s.mat(c,rough=.25,coat=1);r=s.mat('#d0202e',rough=.35,coat=.8);g=s.mat('#14304a',rough=.05,coat=1);t=s.mat('#1a2230',rough=.5);b=s.mat('#f4f7f6',rough=.4);o=[s.sph((0,0,.0),.62,m,(1.45,.82,.92),36),s.sph((-.42,0,.08),.5,g,(1.02,.84,.82),30),s.box((.05,0,.6),(.95,.45,.24),m,.1),s.cyl((1.55,0,.22),.17,2.1,m,0,(0,math.pi/2-.05,0),24,.07),s.box((2.55,0,.55),(.38,.06,.75),r,.03,rot=(0,.35,0)),s.box((2.3,0,.25),(.3,.9,.05),r,.02),s.cyl((0,0,.82),.06,.3,t,n=14)]
    o+=[s.box((.0,0,.98),(5.0,.13,.03),t,.0,rot=(0,0,.5)),s.box((.0,0,.98),(5.0,.13,.03),t,.0,rot=(0,0,.5+math.pi/2)),s.cyl((2.62,-.08,.72),.36,.015,s.mat('#c9d3de',alpha=.35,rough=.3),0,(math.pi/2,0,0),32)]
    for q in(-1,1):o+=[s.cyl((0,q*.45,-.82),.035,1.9,t,0,(0,math.pi/2,0),12)]+[s.cyl((x,q*.4,-.62),.025,.42,t,n=8) for x in(-.45,.45)]+[s.box((.32,q*.5,.05),(.62,.05,.5),b,.03),s.box((.32,q*.53,.05),(.12,.03,.34),r),s.box((.32,q*.53,.05),(.34,.03,.12),r)]
    e=spoj(s,o);return e
def oko(s,p,k=1,lek=False):
    x,y,z=p;s.sph((x,y,z),.5*k,s.mat('#fbfcff',rough=.2,coat=1),n=40);s.sph((x,y-.27*k,z),.3*k,s.mat('#2f9bd8',rough=.2,e=.35),(1,.86,1),32);s.sph((x,y-.42*k,z),.15*k,s.mat('#0a1420',rough=.05,coat=1),(1,.8,1),24);s.sph((x-.1*k,y-.54*k,z+.12*k),.045*k,s.mat('#ffffff',e=3),n=10)
    if lek:
        q=spoj(s,[s.cyl((0,0,0),.1,.7,s.mat('#dff3ff',rough=.05,alpha=.4,coat=1),.01,n=24),s.cyl((0,0,-.08),.085,.45,s.mat('#2dffa6',rough=.1,e=.7),0,n=24),s.cyl((0,0,-.5),.012,.36,s.mat('#e8eef5',metal=.8),n=8),s.cyl((0,0,.48),.025,.36,s.mat('#f4f7f6'),n=10),s.cyl((0,0,.67),.12,.04,s.mat('#f4f7f6'),n=20)]);q.location=(x+.62*k,y-.35*k,z+.6*k);q.rotation_euler=(.25,.75,0);q.scale=(k,)*3
def budova(s,X,Y,Z,k=1,c='#22c48a'):n=nemocnica(s,c,3,1.3);n.location=(X,Y,Z);n.scale=(k,)*3;return n
if W=='leh1': # ambulancia: lekár, pacientka, na stene veľký kalendár
    s=S('doplatky',bg=(.006,.016,.02));izba(s);b=s.mat('#f6faf8',rough=.5);kalendar(s,-1.55,2.4,3.05,1.35,ZEL,(24,),5,'#ff8a3c');s.an('den',(-1.55+(-.75+3*.25)*1.35,2.3,3.05+(.42-3*.26)*1.35))
    s.box((1.0,-.1,.95),(2.5,1.1,.1),s.mat('#8a6a4a',rough=.5,coat=.4),.03);[s.box((x,y,.45),(.1,.1,.9),s.mat('#c9d3de',metal=.7)) for x in(-.1,2.1) for y in(-.5,.3)];s.box((1.75,.05,1.32),(.75,.05,.5),s.mat('#16202c',rough=.3),.02);s.box((1.75,.09,1.32),(.68,.02,.42),s.mat('#7fe3ff',e=.8))
    doktor(s,(1.0,.75,0),2.2,-.25);s.line([(1.2,.5,1.4),(1.15,.38,1.1),(.95,.38,1.05),(.85,.5,1.35)],.03,s.mat(ZEL,e=.6),typ='NURBS');s.box((.65,-.25,1.02),(.5,.65,.02),s.mat('#fffdf4',rough=.7,e=.15),0,rot=(0,0,.15));[s.box((.65,-.05-j*.1,1.035),(.34,.03,.004),s.mat('#7a8894')) for j in range(4)]
    for x,c in((-.9,'#3fb5a3'),):s.box((x,-.55,.52),(.75,.7,.12),s.mat(c,rough=.6),.04);s.box((x-.35,-.55,.98),(.1,.7,.85),s.mat(c,rough=.6),.04);[s.cyl((x+a,-.55+q,.24),.035,.48,s.mat('#c9d3de',metal=.8),n=10) for a in(-.3,.3) for q in(-.28,.28)]
    osoba(s,(-.9,-.55,.3),'#c8102e',1.85,-1.0,False);osoba(s,(-2.4,-.9,0),'#1f7ae0',2.05,-.7,False);budova(s,2.9,2.0,2.55,.0001);s.box((2.75,2.42,3.3),(1.5,.08,1.7),s.mat('#0d2026',rough=.3),.03);s.line([(2.75+.5*math.sin(t)*.5,2.36,3.3+.75*math.cos(t)) for t in np.linspace(0,6.28,30)],.0001,b)
    orteza(s,(2.75,2.28,2.75),.62);s.point((2.75,1.4,3.4),10,(.6,.9,1),.2);s.cam((0,-12.4,4.9),(0,.3,1.95),46,shift=(0,.0));bez_odleskov();s.render('j4-leh-1',.45)
if W=='leh2': # tri zastávky
    s=S('doplatky',**NOC);f=lambda x,y:max(0,y-8)**1.3*.25+.04*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#27523f');vecer(s,10,.75);s.area((-5,-10,8),(0,0,1.5),4,780,(1,.86,.66),True);A=[(-2.5,-2.3),(2.3,-.2),(-2.0,2.7)];c=[(-2.5,-2.9),(-.2,-2.4),(2.2,-1.1),(2.0,.7),(-.2,1.4),(-2.2,2.2),(-1.4,4.2),(.6,5.6),(1.0,8)]
    P=[(a[0]+(b_[0]-a[0])*i/12,a[1]+(b_[1]-a[1])*i/12) for a,b_ in zip(c,c[1:]) for i in range(12)];s.line([(x,y,f(x,y)-.22) for x,y in P],.36,s.mat('#9fd0c0',rough=.9),typ='NURBS')
    for i,((x,y),cc) in enumerate(zip(A,('#38c8ff','#2dffa6','#ffb52e'))):
        z=f(x,y);s.cyl((x,y,z+.12),1.2,.24,s.mat('#132a2c',rough=.35,coat=.5),.03,n=48);s.tor((x,y,z+.24),1.16,.03,s.mat(cc,e=1.6));s.an(f'd{i}',(x,y-1.2,z));z+=.24
        if i==0:doktor(s,(x-.45,y+.1,z),1.75,.2);s.box((x+.4,y,z+.78),(.85,.05,1.1),s.mat('#fffdf4',rough=.7,e=.1),.02,rot=(-.1,0,0));[s.box((x+.4,y-.05+j*.001,z+1.1-j*.15),(.6-.15*(j%3==2),.02,.05),s.mat('#7a8894')) for j in range(4)];s.box((x+.4,y-.09,z+.42),(.6,.02,.16),s.mat('#ff8a3c',e=1.1));s.an('h0',(x,y,z+2.0))
        elif i==1:
            s.box((x,y,z+.62),(1.5,.09,1.0),s.mat('#1a2230',rough=.3),.04);s.box((x,y-.05,z+.62),(1.38,.02,.88),s.mat('#0f2f38',e=.6));s.box((x,y-.45,z+.05),(1.5,.8,.07),s.mat('#c9d3de',metal=.6,rough=.35),.03);[s.box((x-.55+j*.16,y-.62+q*.14,z+.095),(.12,.1,.02),s.mat('#26364a')) for j in range(8) for q in range(3)]
            for j in range(4):s.box((x-.1,y-.07,z+.93-j*.19),(1.05,.01,.11),s.mat('#2dffa6' if j==1 else '#3a6a78',e=1.7 if j==1 else .5))
            s.an('h1',(x,y,z+1.3))
        else:budova(s,x+.2,y+.35,z,1.05,'#ffb52e');osoba(s,(x-.55,y-.45,z),'#c8102e',1.2,.2,False);s.box((x+.35,y-.5,z+.3),(.75,.4,.6),s.mat('#e9f2ee',rough=.5),.04);osoba(s,(x+.35,y-.2,z),'#ffffff',1.2,0,False);s.an('h2',(x,y,z+1.4))
        s.point((x,y-1.6,z+1.2),12,(1,.85,.6),.2)
    osoba(s,(0,-2.45,.05),'#c8102e',1.2,math.pi/2+.2,False);les(s,f,lambda x,y:y>6.3 and abs(x-.9)>1.2 or abs(x)>4.6 and y>-3,400,-15,15,-3,19,(1,1.9),0,ZELE);hviezdy(s,120,17,20,8,17);s.cam((0,-14.2,8.2),(0,.3,1.0),43.5,shift=(0,.0));s.render('j4-leh-2',.45)
if W=='sof1': # večerná cesta a výstražná značka s kapsulou
    s=S('doplatky',**{**R,**NOC});f=lambda x,y:max(0,y-8)**1.3*.25+max(0,abs(x)-3.6)**1.3*.12+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#24523f');vecer(s,10,.65);s.area((-4,-11,9),(0,0,1.5),5,640,(1,.84,.6),True);C=[(-1.3,-12),(-1.2,-6),(-1.0,-2),(-.2,2),(1.2,5.5),(.9,9),(-1.2,12.5)]
    P=[(a[0]+(b_[0]-a[0])*i/12,a[1]+(b_[1]-a[1])*i/12) for a,b_ in zip(C,C[1:]) for i in range(12)];s.line([(x,y,f(x,y)-2.0) for x,y in P],2.2,s.mat('#3b4452',rough=.8),typ='NURBS')
    for i in range(2,len(P)-1,3):(x,y),(x2,y2)=P[i],P[i+1];s.box((x,y,f(x,y)+.205),(.08,.7,.02),s.mat('#ffffff',e=.8),0,rot=(0,0,-math.atan2(x2-x,y2-y)))
    a=auto(s);a.location=(-1.62,-2.9,.12);a.scale=(1.12,)*3;s.point((-1.75,-5.0,.7),55,(1,.92,.7),.3);b=auto(s,'#5f8dff');b.location=(1.45,4.6,f(1.5,4.6)+.14);b.rotation_euler=(0,0,-.32)
    # značka
    X,Y,Z=1.75,-1.6,3.45;kv=s.mat('#c9d3de',metal=.8,rough=.3);s.cyl((X,Y+.08,Z/2-.4),.07,Z,kv,n=18);T=lambda r:[(r*math.sin(t),r*math.cos(t)) for t in(0,-2*math.pi/3,2*math.pi/3)]
    for r,d,m in((1.5,.0,s.mat('#e02a35',rough=.35,e=.35)),(1.12,-.05,s.mat('#fdfdf6',rough=.4,e=.3))):o=s.poly(T(r),-.03,.03,m,.1);o.rotation_euler=(math.pi/2,0,0);o.location=(X,Y+d,Z)
    for q,m in((-1,s.mat(ZEL,rough=.25,coat=1,e=.35)),(1,s.mat('#ff8a3c',rough=.25,coat=1,e=.35))):
        ax=Vector((math.sin(.8)*q,0,math.cos(.8)*q));p=Vector((X,Y-.2,Z-.08));e=s.cyl(p+ax*.17,.19,.34,m,0,(0,.8,0),28);s.sph(p+ax*.34,.19,m,n=24)
    s.an('znacka',(X,Y,Z+1.5));s.point((X-.2,Y-2.2,Z+.4),26,(1,.95,.85),.3);P_=domy(s)
    for x,y,r in((-3.6,3.0,.4),(4.0,3.4,-.4),(-4.2,6.2,.3),(3.9,7.4,-.2)):s.copy(P_[int(abs(x*3))%4],(x,y,f(x,y)),(0,0,r),(1.35,)*3);s.point((x,y-1.2,f(x,y)+.5),15,(1,.6,.22),.12)
    les(s,f,lambda x,y:(abs(x)>4.6 and y>-5 or y>9 and abs(x+.5)>2.6),420,-16,16,-5,22,(1,2.1),0,ZELE);hviezdy(s,140,18,22,9,19);s.cam((0,-17,6.2),(0,.3,1.95),32,shift=(0,.02));s.render('j4-sof-1',.5)
if W=='sof2': # leták so zvýraznenou druhou časťou
    s=S('doplatky',**STUDIO);studio(s,.8,700);letak(s,1);b=balik(s,'#ff8a3c');s.copy(b,(2.6,-1.6,.38),(0,0,-.35),(1.35,)*3);a=auto(s);a.location=(-2.35,-2.0,0);a.scale=(.95,)*3;a.rotation_euler=(0,0,.75);osoba(s,(.6,-1.75,0),'#1f7ae0',1.55,math.pi-.2,False);s.cam((0,-14.4,5.2),(0,0,1.45),45,shift=(0,.0));s.render('j4-sof-2',.4)
if W=='det1d': # detská ambulancia, meranie výšky pri žirafe
    s=S('doplatky',bg=(.008,.016,.022));izba(s,'#2f6f7c','#7a6a58');zi=s.mat('#ffc84a',rough=.6,e=.08);fl=s.mat('#b8691f',rough=.7);X=-1.9;Y=2.3
    s.box((X,Y,2.0),(.42,.14,3.4),zi,.06);s.sph((X-.28,Y-.05,3.95),.32,zi,(1.45,.7,.85),24);[s.cyl((X+q,Y,4.32),.03,.26,fl,n=8) for q in(-.12,.06)];[s.sph((X+q,Y,4.47),.06,fl,n=10) for q in(-.12,.06)];s.sph((X-.32,Y-.27,4.05),.05,s.mat('#14181f'),n=10);s.sph((X+.75,Y,.95),.75,zi,(1.25,.3,.85),28);[s.box((X+a,Y,.35),(.16,.14,.8),zi,.04) for a in(.1,.45,1.1,1.45)]
    for a,z,r in((-.05,1.2,.09),(.1,1.7,.07),(-.08,2.2,.09),(.08,2.7,.08),(-.05,3.2,.07),(.5,1.1,.13),(1.0,.9,.15),(1.2,1.3,.1),(.7,.65,.1)):s.sph((X+a,Y-.12-(.12 if a>.3 else 0),z),r,fl,(1,.35,1),14)
    [s.box((X-.27,Y-.09,.4+i*.2),(.16 if i%5 else .3,.03,.025),s.mat('#ffffff',e=.8)) for i in range(16)]
    osoba(s,(X+.0,1.3,0),'#c8102e',1.65,0,False);s.box((X,1.3,1.62),(.5,.35,.05),s.mat('#ff5a4a',rough=.4,e=.3),.02);doktor(s,(X-1.1,.9,0),2.35,.6);s.line([(X-.95,.62,1.5),(X-.92,.5,1.2),(X-.75,.5,1.15),(X-.66,.65,1.4)],.03,s.mat(ZEL,e=.7),typ='NURBS')
    s.box((1.75,1.3,.55),(2.5,1.1,.2),s.mat('#3fb5a3',rough=.6),.06);s.box((1.75,1.3,.25),(2.2,.9,.45),s.mat('#f6faf8',rough=.5),.03);osoba(s,(1.3,1.2,.6),'#ffb52e',1.3,-.1,False);osoba(s,(2.3,1.2,.6),'#8b5cf6',1.05,.2,False);osoba(s,(3.25,.3,0),'#1f7ae0',2.2,-.6,False)
    me=s.mat('#c98a4a',rough=.95);x,y=.55,-.9;[s.sph(p,r,me,n=20) for p,r in(((x,y,.32),.32),((x,y-.03,.78),.24),((x-.18,y,.98),.09),((x+.18,y,.98),.09),((x-.28,y-.12,.42),.12),((x+.28,y-.12,.42),.12),((x-.17,y-.27,.12),.13),((x+.17,y-.27,.12),.13))];s.sph((x,y-.23,.74),.1,s.mat('#f0d9b0',rough=.9),n=14);[s.sph((x+q,y-.24,.85),.025,s.mat('#14181f'),n=8) for q in(-.08,.08)];s.sph((x,y-.32,.77),.03,s.mat('#14181f'),n=8)
    for i,(x,y,c) in enumerate(((-1.0,-1.3,'#c8102e'),(-.62,-1.5,'#1f7ae0'),(-.8,-1.35,'#ffb52e'))):s.box((x,y,.17+(.34 if i==2 else 0)),(.34,.34,.34),s.mat(c,rough=.4,coat=.5),.03,rot=(0,0,.2*i))
    s.box((1.7,2.42,3.35),(2.6,.08,1.5),s.mat('#f6faf8',rough=.5),.03);s.sph((2.3,2.38,3.6),.24,s.mat('#ffd23e',e=1.2),(1,.12,1),20);[s.cyl((1.0+i*.55,2.37,3.05),.3-.04*i,.03,s.mat(c,rough=.6),0,(math.pi/2,0,0),24) for i,c in enumerate(('#2f9b6a','#3bb07a','#2f9b6a'))]
    s.cam((0,-12.4,4.9),(0,.3,1.95),46,shift=(0,.0));bez_odleskov();s.render('j4-ped-1',.45)
if W=='det2d': # lekár a toľko detí, koľko pripadá na jednu ambulanciu (postava = sto detí)
    s=S('doplatky',**NOC);D=DD()['pediatri']['kraje'];vecer(s,10,.75);s.area((0,-10,10),(0,0,0),5,880,(1,.92,.8),True);s.floor(-.06,(.006,.011,.018),.45);G_=s.mat('#2f6b52',rough=.85)
    for i,o in enumerate(D):
        X,Y=(i%4-1.5)*2.22,1.7-(i//4)*3.75;k=round(o['na1']/100);print(o['n'],round(o['na1']),k);z=stupen(s,X,Y,.22,'#2dffa6' if i<4 else '#ffb52e',1.06);doktor(s,(X,Y+.62,z),1.35,0);s.cross((X+.0,Y+.4,z+.62),.07,s.mat(ZEL,e=1.2),h=.03,up=True);n=0
        for r,q in enumerate((5,6,6,5)):
            for j in range(q):
                if n<k:osoba(s,(X+(j-(q-1)/2)*.31,Y+.12-r*.27,z),LUD[(n*3+i)%8],.62,rnd.uniform(-.3,.3),False);n+=1
        s.an(f'd{i}',(X,Y-1.1,0))
    hviezdy(s,90,14,16,6,14);s.cam((0,-14,11.0),(0,-.25,.4),50,shift=(0,.0));s.render('j4-ped-2',.45)
if W=='vrt1': # vrtuľník nad horami, dole mávajú
    s=S('doplatky',**{**R,**NOC});f=lambda x,y:max(0,y-6)**1.35*.3+max(0,abs(x)-3)**1.3*.2+.08*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,24,'#c3d6ee');vecer(s,10,.6);s.area((-5,-11,9),(0,0,3),5,700,(1,.86,.62),True);hory(s,0,13,((-8,1,7,5),(-4.6,2.5,9.4,5.3),(-1.2,1.2,10.4,5.1),(2.4,2.2,11.6,5.6),(5.8,1,9.4,5.2),(9,2,7.4,5),(-3,-.8,6,3.5),(4,-.7,6.4,3.7)))
    v=vrtulnik(s);v.location=(.1,-1.2,4.15);v.scale=(1.28,)*3;v.rotation_euler=(.0,-.1,.42);s.point((-1.2,-4,4.4),45,(1,.95,.85),.4);s.point((.6,-1.4,2.6),12,(1,.3,.2),.1)
    s.cyl((.2,-1.4,.06),1.9,.1,s.mat('#31505a',rough=.7),.02,n=60);s.tor((.2,-1.4,.12),1.6,.05,s.mat('#ffffff',e=1.0));[s.box((.2+a,-1.4,.13),(.16,1.4,.03),s.mat('#ffffff',e=1.0)) for a in(-.45,.45)];s.box((.2,-1.4,.13),(.9,.16,.03),s.mat('#ffffff',e=1.0));[s.sph((.2+1.9*math.cos(t),-1.4+1.9*math.sin(t),.16),.07,s.mat('#2dffa6',e=5),n=10) for t in np.linspace(0,6.28,13)[:12]]
    osoba(s,(-2.6,-2.0,.02),'#ff5a2c',1.35,-.6);osoba(s,(-3.1,-1.4,.03),'#ff5a2c',1.35,-.5);osoba(s,(2.9,-1.7,.03),'#1f7ae0',1.3,.6);P=domy(s,True)
    for x,y,r in((-3.6,3.4,.35),(3.5,3.2,-.35),(-1.6,5.2,.1),(1.9,5.5,-.1)):s.copy(P[int(abs(x*3))%4],(x,y,f(x,y)),(0,0,r),(1.35,)*3);s.point((x,y-1.2,f(x,y)+.5),16,(1,.6,.22),.12)
    les(s,f,lambda x,y:(abs(x)>4.6 and y>-2 or y>6.6 and y<12),460,-15,15,-2,13,(1,2.0));hviezdy(s,140,18,22,9,19);s.an('vrt',(.1,-1.2,5.6));s.cam((0,-17,6.0),(0,.3,2.6),32,shift=(0,.02));s.render('j4-vrt-1',.5)
if W=='vrt2': # sedem staníc na skutočnom teréne
    s=S('doplatky',**R);relief(s,he=.6,st=[(90,'#28604a'),(400,'#2f7350'),(800,'#2a6b48'),(1200,'#5a8070'),(1700,'#b9c9c6'),(2300,'#ffffff')]);v=vrtulnik(s);schovaj(v)
    for i,o in enumerate(DD()['vrtulniky']):x,y=xy(*o['p']);h=vyska(*o['p']);s.cyl((x,y,h+.02),.24,.05,s.mat('#f4f7f6',rough=.4),0,n=32);s.tor((x,y,h+.05),.24,.02,s.mat('#2dffa6',e=2.5));s.cyl((x,y,h+.38),.012,.7,s.mat('#2dffa6',e=1),n=6);s.copy(v,(x-.05,y,h+.92),(0,-.08,.45),(.4,)*3);s.an(o['n'],(x,y,h+.05));print(o['n'])
    s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.area((0,-10,9),(0,0,0),5,600,(1,.95,.85),True);s.cam((0,-12.6,13.4),(0,.1,0),33,shift=(0,.035));s.render('j4-vrt-2',.4)
if W=='chl1': # otvorená chladnička, liek na strednej polici
    s=S('doplatky',**R,bg=(.008,.014,.02));izba(s,'#2a5a62','#6a5a4a');b=s.mat('#eef3f5',rough=.3,coat=.5);i_=s.mat('#f7fbff',rough=.5,e=.25);g=s.mat('#cfeeff',rough=.05,alpha=.35,coat=1);X=-.55;Y=1.1
    s.box((X,Y+.75,2.75),(2.6,.1,5.3),i_);[s.box((X+q*1.3,Y,2.75),(.16,1.6,5.4),b,.05) for q in(-1,1)];[s.box((X,Y,z),(2.7,1.6,.16),b,.05) for z in(.12,5.4)];s.box((X,Y-.02,4.15),(2.5,1.5,.12),b,.02);s.box((X,Y-.3,4.75),(2.3,.9,.95),s.mat('#dff3ff',rough=.1,alpha=.35,coat=1),.03)
    [s.box((X-.7+j*.7,Y-.45,4.55),(.55,.4,.35),s.mat(c,rough=.5),.05) for j,c in enumerate(('#7fc8ff','#e8f4ff','#9fd8ff'))];[s.line([(X+.5*math.cos(t)*.6+.0,Y-.8,4.8+.3*math.sin(t)),(X-.5*math.cos(t)*.6,Y-.8,4.8-.3*math.sin(t))],.022,s.mat('#38c8ff',e=1.8)) for t in(math.pi/2,math.pi/6,-math.pi/6)]
    for z in(1.25,2.2,3.15):s.box((X,Y,z),(2.44,1.4,.05),g,.01)
    s.box((X,Y-.1,.62),(2.3,1.2,.75),s.mat('#dff3ff',rough=.1,alpha=.3,coat=1),.04);[s.sph((X-.8+j*.4,Y-.3,.58),.2,s.mat(c,rough=.5),n=18) for j,c in enumerate(('#e0422c','#3bb04a','#ffb52e','#e0422c','#3bb04a'))]
    s.cyl((X-.8,Y-.1,1.62),.2,.68,s.mat('#f4f7f6',rough=.4),.04,n=28);s.cyl((X-.3,Y-.1,1.55),.24,.52,s.mat('#c8402c',rough=.2,coat=1),.04,n=28);s.box((X+.55,Y-.1,1.48),(.8,.6,.4),s.mat('#ffd23e',rough=.5),.04);s.cyl((X-.75,Y,3.48),.32,.56,s.mat('#4a9bff',rough=.3,coat=.6),.04,n=32);s.box((X+.5,Y-.1,3.35),(.85,.6,.32),s.mat('#c98a4a',rough=.7),.05)
    k=balik(s,ZEL,.5);s.copy(k,(X-.0,Y-.35,2.48),(0,0,.08),(1.05,)*3);s.tor((X,Y-.72,2.48),.72,.035,s.mat('#2dffa6',e=3),(math.pi/2,0,0));s.point((X,Y-.9,2.9),14,(.7,1,.9),.2);s.point((X,Y-.4,3.9),22,(.9,.97,1),.2);s.point((X,Y-.5,1.9),14,(.9,.97,1),.2);s.an('polica',(X,Y-.7,2.48))
    dv=[s.box((0,0,2.75),(.16,2.3,5.3),b,.06),s.box((-.1,0,2.75),(.05,2.1,5.0),i_)] # otvorené dvere vpravo
    for z in(1.0,2.2,3.4):dv+=[s.box((-.28,0,z),(.34,2.0,.06),b,.02),s.box((-.44,0,z+.16),(.03,2.0,.3),g)]
    for z,y,c,h in((1.0,-.6,'#3bb04a',.85),(1.0,-.1,'#c8402c',.8),(1.0,.5,'#f4f7f6',.85),(2.2,-.5,'#ffb52e',.55),(2.2,.1,'#e0422c',.6),(2.2,.6,'#8b5cf6',.5),(3.4,-.4,'#f4ecd8',.35),(3.4,.2,'#ffd23e',.4)):dv.append(s.cyl((-.28,y,z+h/2+.03),.14,h,s.mat(c,rough=.25,coat=.8),.03,n=22))
    D=spoj(s,dv);D.location=(X+1.4+.75,Y-1.75,0);D.rotation_euler=(0,0,.72);osoba(s,(-2.85,-.6,0),'#c8102e',2.6,-.75,False);osoba(s,(-1.55,-1.6,0),'#ffb52e',1.55,-.2,False)
    s.cam((0,-16,5.4),(0,.3,2.75),33.5,shift=(0,.02));bez_odleskov();s.render('j4-chl-1',.45)
if W=='chl2': # teplomer medzi snehom a slnkom
    s=S('doplatky',**STUDIO);studio(s,.85,740);X=0;g=s.mat('#dff3ff',rough=.05,alpha=.3,coat=1);z0,z1=.95,4.25;Z=lambda t:z0+.35+(t+4)/20*(z1-z0-.5);s.cyl((X,.3,z0/2+.05),.95,.35,s.mat('#132a2c',rough=.3,coat=.6),.04,n=60).location.z=.17;s.tor((X,.3,.35),.92,.03,s.mat('#2dffa6',e=1.8))
    s.box((X,.55,2.6),(1.9,.12,4.2),s.mat('#f4f7f6',rough=.4,coat=.5),.12);s.box((X,.47,(Z(2)+Z(8))/2),(1.7,.05,Z(8)-Z(2)),s.mat('#2dffa6',e=.75),.02);s.cyl((X,.2,(z0+z1)/2+.2),.17,z1-z0,g,.05,n=36);s.sph((X,.2,z0),.36,s.mat('#ff4a3d',rough=.2,coat=1,e=.5),n=32);s.cyl((X,.2,(z0+Z(5))/2),.1,Z(5)-z0,s.mat('#ff4a3d',rough=.2,e=.8),0,n=24)
    for t in range(-4,17,2):s.box((X+.42,.42,Z(t)),(.22 if t%4 else .34,.03,.03),s.mat('#26364a'))
    for t in(2,8):napis(s,f'{t} °C',(X-.55,.4,Z(t)+(.16 if t==8 else -.17)),.36,s.mat('#0f3a2c'))
    s.an('z',(X,.3,Z(5)));k=balik(s,ZEL,.5) # vľavo kocka ľadu, vpravo parapet so slnkom
    le=s.mat('#bfe8ff',rough=.05,alpha=.45,coat=1,e=.12);s.box((-2.75,0,.75),(1.7,1.3,1.5),le,.12);s.copy(k,(-2.75,-.1,.8),(0,.2,.15),(1.05,)*3)
    for i in range(16):a=rnd.uniform(0,6.28);s.sph((-2.75+rnd.uniform(-1.1,1.1),rnd.uniform(-.9,.3),1.9+rnd.uniform(0,1.5)),.045,s.mat('#eaf6ff',e=2),n=8)
    s.box((2.75,.1,.35),(1.9,1.3,.7),s.mat('#c98a4a',rough=.6),.04);s.copy(k,(2.75,-.1,.98),(0,0,-.15),(1.05,)*3);so=s.mat('#ffc23a',e=2.4);s.sph((2.85,.9,3.1),.55,so,n=32);[s.cyl((2.85+.88*math.cos(a),.9,3.1+.88*math.sin(a)),.05,.32,so,0,(0,math.pi/2-a,0),8) for a in np.linspace(0,6.28,11)[:10]]
    ra=s.mat('#ff5a4a',e=2)
    for x in(-2.75,2.75):[s.box((x+.62,-.85,1.55),(.55,.06,.1),ra,0,rot=(0,t,0)) for t in(.78,-.78)]
    s.an('l',(-2.75,-.9,0));s.an('p',(2.75,-.9,0));s.cam((0,-14.4,5.0),(0,0,2.0),46,shift=(0,.0));s.render('j4-chl-2',.45)
if W=='vol1': # sanitka na nočnej ceste
    import sanitka as san;s=S('doplatky',**NOC);f=lambda x,y:max(0,y-9)**1.3*.2+.03*math.sin(x)*math.cos(y)-.02;krajina(s,f,-24,24,-14,30,'#24523f');s.poly([(-24,-3.0),(24,-3.0),(24,2.6),(-24,2.6)],-.05,.0,s.mat('#343d4a',rough=.7));[s.box((-14+i*1.6,1.9,.005),(.8,.09,.01),s.mat('#ffffff',e=.7)) for i in range(18)];s.area((-3,-9,8),(0,0,1),5,520,(1,.95,.88),True);s.area((9,-5,5),(1,0,1),4,260,(.7,.85,1),True);s.area((-7,6,6),(0,0,1.5),5,700,(.3,.45,1),True);san.sanitka(s)
    for q in(-.6,.6):s.point((.62,q,3.05),90,lin('#2f7bff'),.15)
    s.point((4.6,-.9,.5),34,(1,.92,.78),.15);P=domy(s)
    for x,y,r in((-7,7.5,.5),(-3.4,9.5,.4),(.6,11,.3),(-11,9,.5),(-6.5,12,.4)):s.copy(P[int(abs(x))%4],(x,y,f(x,y)),(0,0,r),(2.5,)*3);s.point((x+.8,y-2.4,1.0),70,(1,.6,.22),.2)
    osoba(s,(3.1,2.0,0),'#ff5a2c',1.9,.7,False);osoba(s,(-2.0,-2.1,0),'#ff5a2c',1.8,.6,False);les(s,f,lambda x,y:y>13,260,-24,14,13,28,(2,3.6),0,ZELE);hviezdy(s,130,26,27,9,24);s.cam((7.4,-10.2,3.4),(.0,.2,1.7),41,shift=(0,.0));s.render('j4-vol-1',.6)
if W=='vol2': # päť vecí, ktoré treba povedať
    s=S('doplatky',**STUDIO);studio(s,.85,720)
    for i,(x,y,h_,c) in enumerate(((-2.65,1.5,1.0,'#ff5a4a'),(0,1.9,1.35,'#ffb52e'),(2.65,1.5,1.0,'#2dffa6'),(-1.4,-1.45,.45,'#38c8ff'),(1.4,-1.45,.45,'#a98bff'))):
        z=stupen(s,x,y,h_,c,1.0);m=s.mat(c,rough=.3,coat=.7,e=.3);s.an(f'd{i}',(x,y-1.0,h_*.45))
        if i==0:s.cyl((x,y,z+.42),.38,.85,m,0,(math.pi,0,0),36,.01);s.sph((x,y,z+1.02),.46,m,n=32);s.sph((x,y-.36,z+1.05),.2,s.mat('#ffffff',e=.8),(1,.6,1),20)
        elif i==1:s.cyl((x,y,z+.95),.12,.85,m,0,(0,0,0),28,.24);s.sph((x,y,z+.25),.19,m,n=24)
        elif i==2:
            P=[(16*math.sin(t)**3/26,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/26) for t in np.linspace(0,2*math.pi,60)[:-1]];o=s.poly(P,-.14,.14,s.mat('#ff4a5a',rough=.25,coat=1,e=.35),.05);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y,z+.78);s.line([(x+a,y-.24,z+.8+b_) for a,b_ in((-.42,0),(-.15,0),(-.06,.22),(.06,-.2),(.14,0),(.42,0))],.03,s.mat('#ffffff',e=2))
        elif i==3:osoba(s,(x-.42,y,z),'#c8102e',1.6,.1,False);osoba(s,(x+.12,y-.1,z),'#ffb52e',1.05,0,False);osoba(s,(x+.55,y,z),'#7a88a8',1.5,-.1,False);sivy(s,x+.55,y,z,1.5)
        else:s.box((x,y,z+.72),(.72,.12,1.35),s.mat('#16202c',rough=.25,coat=1),.08);s.box((x,y-.07,z+.76),(.62,.02,1.1),s.mat('#123a40',e=.7),.02);napis(s,'155',(x,y-.1,z+.98),.3,s.mat('#ffffff',e=2));s.cyl((x,y-.09,z+.45),.13,.03,s.mat('#2dffa6',e=2),0,(math.pi/2,0,0),28)
    s.cam((0,-14.4,6.4),(0,-.05,1.15),50,shift=(0,.0));s.render('j4-vol-2',.45)
if W=='cak1': # tri rady, jedna postava = 250 čakajúcich
    s=S('doplatky',**{**R,**NOC});D=DD()['cakanie']['sluzby'][:3];vecer(s,10,.7);s.area((0,-11,10),(0,0,0),5,880,(1,.92,.8),True);s.floor(-.06,(.006,.011,.018),.45);print(D)
    for i,(n,v) in enumerate(D):
        X=(i-1)*2.95;c=('#38c8ff','#ffb52e','#2dffa6')[i];k=round(v/250);print(n,v,k);s.box((X,-.6,.08),(2.7,6.3,.16),s.mat('#16323a',rough=.5,coat=.4),.04);z=stupen(s,X,3.35,1.0,c,1.05)
        [lambda:oko(s,(X,3.35,z+.62),1.15),lambda:orteza(s,(X,3.35,z+.12),1.15),lambda:oko(s,(X-.2,3.35,z+.62),1.05,True)][i]()
        for j in range(k):q=j%5;osoba(s,(X+(q-2)*.48+rnd.uniform(-.04,.04),1.75-(j//5)*.6+rnd.uniform(-.04,.04),.16),LUD[(j*3+i)%8],.98,math.pi+rnd.uniform(-.25,.25),False)
        s.an(f'd{i}',(X,-3.8,.1));s.an(f'h{i}',(X,3.35,z+1.5));s.point((X,1.9,2.0),14,(1,.9,.7),.2)
    hviezdy(s,110,14,16,6,15);s.cam((0,-16.8,11.8),(0,-.1,.6),36,shift=(0,.03));s.render('j4-cak-1',.45)
if W=='lat1': # dve rovnaké balenia na pulte, jedna a šesť mincí
    s=S('doplatky',bg=(.006,.016,.02));izba(s,'#1f5a5c','#6a5f54');b=s.mat('#f2f6f5',rough=.45,coat=.4);K=[balik(s,c) for c in('#38c8ff','#ffb52e','#ff6fa5','#a98bff','#2dd0c0','#ff8a3c')];schovaj(*K);P=balik(s,ZEL,.5);schovaj(P);mi=minca(s,R=.3);schovaj(mi)
    s.box((0,2.35,2.45),(7.6,.3,3.7),s.mat('#12363a',rough=.6),.03)
    for r in range(3):
        z=2.15+r*1.0;s.box((0,2.05,z-.05),(7.4,.7,.08),b,.02);s.box((0,1.72,z-.1),(7.4,.03,.03),s.mat('#2dffa6',e=2))
        for i in range(9):s.copy(K[(i*5+r*2+i//3)%6],((i-4)*.8+rnd.uniform(-.03,.03),2.0,z+.215),(0,0,rnd.uniform(-.08,.08)),(.82,.8,.86))
    s.box((0,-.2,.6),(6.4,1.5,1.2),s.mat('#e9f2ee',rough=.5),.05);s.box((0,-.2,1.24),(6.7,1.7,.1),s.mat('#8a6a4a',rough=.4,coat=.6),.03);s.cross((0,-.97,.62),.3,s.mat(ZEL,e=1.6),h=.05,up=True)
    for i,(x,n,c) in enumerate(((-1.75,1,'#2dffa6'),(1.75,6,'#ffb52e'))):
        s.tor((x,-.3,1.3),.98,.03,s.mat(c,e=2));s.copy(P,(x-.28,.0,1.3+.37),(0,0,.08),(1.45,)*3)
        for j in range(n):s.copy(mi,(x+.55,-.7,1.34+j*.16),(0,0,j),(1,1,2))
        s.point((x,-1.6,2.6),16,(1,.95,.85),.25);s.an(f'd{i}',(x,-1.0,1.2))
    doktor(s,(0,.95,0),2.75,0);osoba(s,(-2.75,-2.0,0),'#c8102e',2.0,math.pi-.5,False);osoba(s,(2.75,-2.0,0),'#1f7ae0',2.1,math.pi+.5,False)
    s.cam((0,-13.6,5.0),(0,.2,2.0),43.5,shift=(0,.0));bez_odleskov();s.render('j4-lat-1',.45)
if W=='lat2': # 42 balení, pod nimi mince: 1 minca = 1 euro
    s=S('doplatky',**STUDIO);studio(s,.85,800);K=[balik(s,c,.25) for c in('#38c8ff','#ffb52e','#ff6fa5','#a98bff','#2dffa6','#ff8a3c')];schovaj(*K);mi=minca(s,R=.24);schovaj(mi);A,B=DD()['kosik'][1:3];V=[round(float(q.replace(',','.'))) for q in(A,B)];print(V)
    s.box((0,2.75,2.95),(7.2,.2,3.5),s.mat('#12363a',rough=.5),.05)
    for r in range(3):
        z=1.75+r*1.0;s.box((0,2.35,z-.05),(7.1,.7,.08),s.mat('#e9f2ee',rough=.5),.02);s.box((0,2.0,z-.1),(7.1,.03,.03),s.mat('#2dffa6',e=1.6))
        for i in range(14):s.copy(K[(i*5+r)%6],((i-6.5)*.495,2.25,z+.215),(0,0,0),(.52,.8,.86))
    for i,(x,n,c) in enumerate(((-1.85,V[0],'#2dffa6'),(1.85,V[1],'#ffb52e'))):
        z=stupen(s,x,-.5,.3,c,1.6);k=0
        for j in range(12):
            if k>=n:break
            q,r=j%4,j//4
            for h in range(min(10,n-k)):s.copy(mi,(x+(q-1.5)*.58+rnd.uniform(-.015,.015),-.02-r*.55,z+.03+h*.125),(0,0,h),(1,1,1.55));k+=1
        s.an(f'd{i}',(x,-2.1,0));s.point((x,-1.9,2.9),42,(1,.93,.75),.05)
    s.cam((0,-14.4,6.6),(0,.2,1.6),48,shift=(0,.0));s.render('j4-lat-2',.45)
if W=='lat3': # veže z krabičiek, 1 krabička = 10 skupín
    s=S('doplatky',**STUDIO);studio(s,.85,800);C=('#38c8ff','#2dffa6','#ffb52e','#ff6a5a')
    for i,n in enumerate((810,483,241,167)):
        x=(i-1.5)*1.98;z=stupen(s,x,0,.25,C[i],.96);p=balik(s,C[i],.3);schovaj(p)
        for j in range(round(n/10)):q=j%9;s.copy(p,(x+(q%3-1)*.46,.32-(q//3)*.36,z+.165+(j//9)*.33),(0,0,0),(.5,.5,.62))
        s.an(f'd{i}',(x,-.96,0));s.an(f'h{i}',(x,0,z+math.ceil(round(n/10)/9)*.33))
    osoba(s,(.99,.0,.25+.99),'#c8102e',1.5,.15,False);doktor(s,(2.97,.1,.25+.66),1.6,-.2);s.cam((0,-14.4,5.0),(0,0,1.85),46,shift=(0,.0));s.render('j4-lat-3',.45)
