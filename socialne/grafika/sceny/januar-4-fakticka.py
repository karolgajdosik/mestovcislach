"""Scény Faktickej poznámky na 18. až 24. januára 2027: python3 januar-4-fakticka.py min1|min2|vol1f|vol2f|fpo1|fpo2|scm1|scm2|uza1|uza2|rzp1|rzp2|nah1|nah2|zak1|hla1 (náhľad PCT=35)"""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3-fakticka')).items() if not k.startswith('__')})
_4=import_module('januar-4');sivy,ZELE=_4.sivy,_4.ZELE;stupen=lambda s,x,y,h,c,r=1.0:(s.cyl((x,y,h/2),r,h,s.mat('#14233f',rough=.35,coat=.5),.04,n=60),s.tor((x,y,h),r*.96,.028,s.mat(c,e=1.7)),h)[2]
rnd.seed(43)
def stena(s):s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,1.2),5,680,(1,.92,.8),True);s.box((0,5.2,4),(13,.3,9),s.mat('#16264a',rough=.6));[s.box((i,5.02,4),(.07,.06,9),s.mat('#223a70',rough=.5)) for i in range(-6,7)]
def zastava(s,x,y,h=3.9):
    s.cyl((x,y,h/2),.035,h,s.mat('#d5dbe3',metal=.7),n=14);znak(s,x+.48,y-.04,h-.7,.36);[s.box((x+.72,y,h-.32-i*.38),(1.4,.04,.38),s.mat(c,rough=.7,e=.08)) for i,c in enumerate(('#f6f8fc','#1f4fc0','#d0202e'))]
def kreslo(s,c='#2f4d9a'):
    m=s.mat(c,rough=.55,coat=.2);return spoj(s,[s.box((0,0,.55),(.85,.75,.2),m,.07),s.box((0,.34,1.2),(.85,.17,1.25),m,.07),s.box((-.45,-.02,.78),(.12,.7,.1),m,.03),s.box((.45,-.02,.78),(.12,.7,.1),m,.03),s.cyl((0,0,.25),.06,.45,s.mat('#c9d3de',metal=.8),n=14),s.cyl((0,0,.04),.4,.08,s.mat('#26364a'),n=28)])
def recnisko(s,x,y,z=0,k=1,c='#5f8dff'):
    la=s.mat('#7a5230',rough=.4,coat=.5);o=[s.box((0,0,.55),(1.05,.55,1.1),la,.04),s.box((0,-.02,1.14),(1.25,.72,.08),s.mat('#8d6238',rough=.4,coat=.5),.03),s.box((0,-.285,.6),(.7,.02,.05),s.mat(c,e=1.6)),s.sph((.25,-.2,1.52),.055,s.mat('#14181f'),n=12)];e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;l=s.line([(x+.3*k,y,z+1.16*k),(x+.25*k,y-.2*k,z+1.5*k)],.018*k,s.mat('#d5dbe3',metal=.8));znak(s,x,y-.3*k,z+.86*k,.14*k)
def bublina(s,c,e=.4):
    m=s.mat(c,rough=.35,coat=.5,e=e);w=s.mat('#ffffff',e=.7);o=[s.box((0,0,0),(.62,.14,.4),m,.1),s.cyl((-.14,0,-.25),.09,.18,m,0,(math.pi,.3,0),10,.004)]+[s.box((-.03*(j==2),-.08,.1-j*.09),(.4-.1*(j==2),.015,.035),w) for j in range(3)];b=spoj(s,o);schovaj(b);return b
def list_kal(s,x,y,z,c,t,d,k=1,v=.5,rz=0):
    """Kalendárny list: farebný pás s mesiacom a veľké číslo dňa"""
    s.box((x,y,z+.6*k),(1.15*k,.12,1.15*k),s.mat('#fbfcff',rough=.6),.03);s.box((x,y-.02,z+1.02*k),(1.16*k,.14,.33*k),s.mat(c,rough=.5,e=.1),.03);napis(s,t,(x,y-.1,z+1.02*k),.23*k,s.mat('#ffffff',e=.7),(math.pi/2,0,0),.004);napis(s,d,(x,y-.075,z+.42*k),v*k,s.mat('#16223c'),(math.pi/2,0,0),.008)
if W=='min1': # prázdne ministerské kreslo, minister odchádza dverami
    s=S('fakticka',**STUDIO);stena(s);la=s.mat('#7a5230',rough=.4,coat=.5);la2=s.mat('#8d6238',rough=.4,coat=.5);s.poly([(-3.4,-1.6),(2.0,-1.6),(2.0,3.6),(-3.4,3.6)],0,.03,s.mat('#7a1f2c',rough=.95));k=kreslo(s,'#7a1f2c');k.location=(-1.0,2.5,.03);k.scale=(1.45,)*3
    s.box((-1.0,.95,.62),(3.4,1.05,1.15),la,.04);s.box((-1.0,.93,1.24),(3.7,1.3,.1),la2,.03);s.line([(-2.6,.4,.3),(.6,.4,.3)],.02,s.mat('#ffc04d',e=1.6));znak(s,-1.0,.4,.75,.24);zastava(s,-3.5,4.3);znak(s,-1.0,4.9,3.7,.5)
    s.box((-2.0,.85,1.33),(.7,.5,.06),s.mat('#fbf7ea',rough=.7),0,rot=(0,0,.2));s.cyl((.3,.95,1.33),.2,.07,s.mat('#c9a040',metal=.8,rough=.25),n=24);s.cyl((.3,.95,1.6),.02,.5,s.mat('#c9a040',metal=.8),n=8);s.cyl((.3,.95,1.92),.32,.28,s.mat('#2f9b6a',rough=.4,e=.5),n=30,r2=.15);s.point((.3,.7,1.75),16,(1,.8,.45),.2)
    s.box((2.75,4.98,1.75),(1.7,.1,3.5),s.mat('#ffd9a0',e=1.5));[s.box((2.75+q*.95,4.9,1.8),(.2,.2,3.6),la2,.02) for q in(-1,1)];s.box((2.75,4.9,3.65),(2.1,.2,.2),la2,.02);d=s.box((3.95,4.2,1.75),(.1,1.6,3.4),la,.02);s.point((2.75,3.6,2.0),60,(1,.75,.42),.5)
    osoba(s,(2.55,2.5,0),'#23365e',2.5,math.pi-.1,False);s.box((3.1,2.45,.72),(.16,.62,.46),s.mat('#8a5a34',rough=.45,coat=.4),.04);s.line([(3.1,2.3,.96),(3.1,2.3,1.08),(3.1,2.6,1.08),(3.1,2.6,.96)],.02,s.mat('#3b2a20'));osoba(s,(-2.6,-1.0,0),'#c8102e',1.7,math.pi+.4,False);osoba(s,(1.4,-1.3,0),'#ffb52e',1.65,math.pi-.3,False)
    s.cam((0,-12.8,5.6),(0,1.0,1.95),44,shift=(0,.0));bez_odleskov();s.render('j4-min-1',.45)
if W=='min2': # 30 na podanie, 76 na odvolanie
    s=S('fakticka',**NOC);vecer(s,10,.7);s.area((0,-10,10),(0,0,0),5,860,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45)
    for n,X,a,k,q,c in(('navrh',-2.75,2.9,30,5,'#ffc04d'),('odv',1.75,5.2,76,9,'#5f8dff')):
        s.box((X,.1,.1),(a,5.6,.2),s.mat('#14233f',rough=.35,coat=.5),.04);s.line([(X-a/2+.1,-2.71,.2),(X+a/2-.1,-2.71,.2)],.03,s.mat(c,e=1.8))
        for j in range(k):r,cc=j//q,j%q;m=min(q,k-r*q);osoba(s,(X+(cc-(m-1)/2)*.53,1.75-r*.52,.2),('#ffb52e','#ffc861','#f5a623')[j%3] if q==5 else OBL[(j*5)%6],1.02,rnd.uniform(-.2,.2),False)
        s.an(n,(X,-2.9,.1));s.point((X,2.4,1.7),14,(1,.8,.5),.2)
    b=spis(s,'#ffc04d',1.2);s.copy(b,(-2.75,2.5,.75),(-.12,0,0),(1.15,)*3);k=kreslo(s,'#7a1f2c');k.location=(1.75,2.5,.2);k.scale=(.85,)*3;hviezdy(s,100,14,16,6,14);s.cam((0,-13.6,10.4),(0,.05,.4),46.5,shift=(0,.0));s.render('j4-min-2',.45)
if W=='vol1f': # ľudia podpisujú petíciu pred palácom
    s=S('fakticka',**{**R,**NOC});f=lambda x,y:max(0,y-7)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,860,(1,.88,.7),True);namestie3(s,4.2,5.4);p=palac(s);p.location=(0,4.6,.05);p.scale=(1.5,1.3,1.5);s.point((0,1.9,1.5),70,(1,.78,.45),.5);zastava(s,-4.3,3.6,3.4);s.an('palac',(0,3.4,4.6))
    la=s.mat('#8d6238',rough=.45,coat=.4);bi=s.mat('#fbf7ea',rough=.7,e=.15);tx=s.mat('#7a8894')
    for X,n,c in((-2.35,7,'#5f8dff'),(0,8,'#ffc04d'),(2.35,7,'#49d9b4')):
        s.box((X,.55,.78),(1.5,.8,.08),la,.02);[s.cyl((X+a,.55+b,.4),.04,.76,s.mat('#c9d3de',metal=.7),n=10) for a in(-.62,.62) for b in(-.3,.3)];s.box((X,.16,.5),(1.4,.03,.5),s.mat(c,rough=.6,e=.25),.01)
        for a in(-.35,.3):s.box((X+a,.5,.84),(.45,.6,.02),bi,0,rot=(0,0,rnd.uniform(-.2,.2)));[s.box((X+a,.66-j*.1,.855),(.32,.025,.004),tx) for j in range(4)]
        osoba(s,(X,1.25,.05),'#f3f6fa',1.4,0,False)
        for j in range(n):osoba(s,(X+(.22 if j%2 else -.22)+rnd.uniform(-.06,.06),-.35-j*.44,.05),LUD[(j*3+n)%8],1.2,math.pi+rnd.uniform(-.25,.25),False)
    s.cyl((1.1,.5,1.15),.035,.7,s.mat('#1f3f9c',rough=.3,coat=1),0,(.5,.4,0),12);les(s,f,lambda x,y:y>7.6 or abs(x)>5.8 and y>-3,420,-15,15,-3,20,(1,2.0),0,ZELE);hviezdy(s,140,17,21,8,18);s.cam((0,-16.8,7.8),(0,.5,1.5),32.5,shift=(0,.0));s.render('j4-vol-1f',.5)
if W=='vol2f': # dve kolá
    s=S('fakticka',**STUDIO);studio(s,.85,740)
    for i,(y,h,c) in enumerate(((1.8,1.5,'#5f8dff'),(-1.35,.5,'#ffc04d'))):
        s.box((0,y,h/2),(8.2 if i==0 else 6.4,1.5,h),s.mat('#14233f',rough=.35,coat=.5),.05);w=4.05 if i==0 else 3.15;s.line([(-w,y-.77,h),(w,y-.77,h)],.03,s.mat(c,e=1.8));s.an(f'd{i}',(0,y-.78,h*.5));s.an(f'l{i}',(-w,y-.78,h*.5))
    K=['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6'];kd=s.mat('#8d6238',rough=.4,coat=.5)
    for j in range(5):osoba(s,(-3.0+j*1.05,1.9,1.5),K[j],1.5,rnd.uniform(-.15,.15),False);j in(1,3) and s.tor((-3.0+j*1.05,1.9,1.53),.33,.03,s.mat('#ffc04d',e=2.4))
    for X,j in((-1.6,1),(-.2,3)):osoba(s,(X,-1.3,.5),K[j],1.75,rnd.uniform(-.1,.1),False)
    for x,y,z in((2.9,1.75,1.5),(2.2,-1.45,.5)):
        schranka(s,x,y,z,1.0,.75,1.05,'#e9f2ff',.05,.05);[s.box((x+rnd.uniform(-.2,.2),y+rnd.uniform(-.14,.14),z+.14+i*.05),(.4,.28,.012),s.mat('#fbf7ea',rough=.7),0,rot=(rnd.uniform(-.2,.2),0,rnd.uniform(-1,1))) for i in range(8)];s.box((x,y,z+1.22),(.36,.012,.3),s.mat('#fffdf4',rough=.7,e=.25))
    s.cam((0,-14.4,6.2),(0,-.05,1.35),46,shift=(0,.0));s.render('j4-vol-2f',.45)
if W=='fpo1': # rečník a 69 bublín: priemerný počet faktických poznámok za deň
    s=S('fakticka',**{**R,**STUDIO});stena(s);n=round(DF()['faktickePoznamky']['priemer']);print(n);s.cyl((0,1.9,.12),1.8,.24,s.mat('#22365f',rough=.3,coat=.5),.03,n=70);s.tor((0,1.9,.24),1.76,.03,s.mat('#5f8dff',e=1.6));recnisko(s,0,1.5,.24,1.3);osoba(s,(0,2.05,.24),'#23365e',2.5,0,False);znak(s,0,4.9,2.2,.0001)
    B=[bublina(s,c,e) for c,e in(('#ffc04d',.55),('#5f8dff',.5),('#49d9b4',.45),('#ff8a6a',.45))];Q=[]
    for r in range(8): # bubliny v oblúkoch nad rečníkom
        m=(5,7,8,9,10,10,10,10)[r]
        for j in range(m):a=math.pi*(j+.5)/m;Q.append(((1.35+r*.42)*math.cos(a)*1.05,4.0-r*.12,3.1+(.55+r*.36)*math.sin(a)*1.25))
    for i,p in enumerate(Q[:n]):s.copy(B[(i*3+i//7)%4],p,(0,rnd.uniform(-.08,.08),rnd.uniform(-.25,.25)),(.95,)*3)
    print(len(Q));la=s.mat('#7a5230',rough=.45,coat=.4)
    for r in range(3):
        y=-.7-r*1.15;s.box((0,y+.38,.42),(6.6,.1,.84),la,.02);s.box((0,y+.3,.86),(6.7,.32,.05),s.mat('#8d6238',rough=.4,coat=.5),.02)
        for c in range(9):osoba(s,((c-4)*.75,y-.1,.0),OBL[(c*5+r)%6] if (c+r)%4 else ('#c8102e','#ffb52e','#23b39a')[r],1.45,math.pi+rnd.uniform(-.15,.15),False)
    s.cam((0,-16.8,6.6),(0,.9,2.5),33,shift=(0,.02));s.render('j4-fpo-1',.45)
if W=='fpo2': # dva rečnícke pulty s hodinami: dve minúty a jedna minúta
    s=S('fakticka',**STUDIO);studio(s,.85,740)
    for X,m,c,o in((-2.15,2,'#5f8dff','#1f7ae0'),(2.15,1,'#ffc04d','#c8102e')):
        z=stupen(s,X,0,.4,c,1.65);recnisko(s,X-.1,-.35,z,1.05,c);osoba(s,(X-.1,.2,z),o,2.0,0,False);s.an(f'd{m}',(X,-1.7,0))
        H=(X,1.3,4.0);s.cyl((X,1.36,2.2),.05,3.4,s.mat('#c9d3de',metal=.8),n=14);s.cyl((H[0],H[1],H[2]),1.0,.2,s.mat('#24365c',rough=.35,coat=.6),.04,(math.pi/2,0,0),70);s.cyl((X,1.18,4.0),.9,.05,s.mat('#fffaf0',rough=.6,e=.35),0,(math.pi/2,0,0),70);s.tor((X,1.15,4.0),.95,.05,s.mat(c,e=1.2),(math.pi/2,0,0))
        napis(s,str(m),(X,1.12,4.12),1.0,s.mat('#16223c'));napis(s,'min',(X,1.12,3.5),.32,s.mat('#5b6b8c'));s.cyl((X,1.3,5.12),.1,.2,s.mat('#c9d3de',metal=.8),n=16)
    b=bublina(s,'#5f8dff',.6);s.copy(b,(-.75,-.2,3.0),(0,0,0),(1.35,)*3)
    for a,z_ in((0,2.55),(math.pi,3.1)):q=s.line([(3.35,.0,z_),(4.0,.0,z_)],.06,s.mat('#ffc04d',e=1.6));k=s.cyl((4.05 if not a else 3.3,0,z_),.16,.3,s.mat('#ffc04d',e=1.6),0,(0,math.pi/2 if not a else -math.pi/2,0),20,.01)
    s.cam((0,-14.4,5.0),(0,0,2.3),45,shift=(0,.0));s.render('j4-fpo-2',.45)
if W=='scm1': # 32 kalendárnych listov vedie k parlamentu
    s=S('fakticka',**NOC);D=DF()['najdlhsie'][0];n=D['dni'];print(D);f=lambda x,y:max(0,y-7)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,800,(1,.88,.7),True);p=parlament(s);p=p if p else None
    if p:p.location=(0,5.2,.05);p.scale=(1.35,)*3
    s.point((0,3.0,1.6),50,(1,.78,.45),.5);C=[(-3.0,-3.6),(0,-4.0),(3.0,-3.2),(2.9,-1.6),(0,-1.5),(-2.8,-1.0),(-2.6,.6),(0,.9),(2.5,1.4),(1.6,2.7),(0,3.0)];P=[(a[0]+(b_[0]-a[0])*i/20,a[1]+(b_[1]-a[1])*i/20) for a,b_ in zip(C,C[1:]) for i in range(20)]+[C[-1]];L=[0]
    for a,b_ in zip(P,P[1:]):L.append(L[-1]+math.dist(a,b_))
    bi=s.mat('#fbfcff',rough=.6);cv=s.mat('#c8202c',rough=.5,e=.1);mo=s.mat('#2f5bd8',rough=.5,e=.1);tx=s.mat('#16223c')
    for k in range(n):
        t=L[-1]*k/(n-1);j=min(range(len(L)),key=lambda q:abs(L[q]-t));x,y=P[j];z=f(x,y)+.06;s.box((x,y,z+.28),(.5,.07,.5),bi,.02,rot=(-.15,0,0));s.box((x,y+.03,z+.47),(.51,.09,.15),cv if k in(0,n-1) else mo,.02,rot=(-.15,0,0));napis(s,str(k+1),(x,y-.06,z+.23),.27,tx,(math.pi/2-.15,0,0),.004)
    osoba(s,(-3.7,-3.5,.03),'#ffb52e',1.2,math.pi/2+.6,False);osoba(s,(3.75,-2.3,.03),'#c8102e',1.2,-.5,False);les(s,f,lambda x,y:y>8 or abs(x)>5.2 and y>-2,380,-15,15,-2,20,(1,2.0),0,ZELE);hviezdy(s,130,17,21,8,17);s.cam((0,-14.2,8.0),(0,.2,1.0),43,shift=(0,.0));s.render('j4-sch-1',.45)
if W=='scm2': # štyri najdlhšie schôdze, jeden dielik = jeden rokovací deň
    s=S('fakticka',**STUDIO);studio(s,.85,760);D=DF()['najdlhsie'][:4];C=('#ffc04d','#5f8dff','#49d9b4','#a98bff')
    for i,o in enumerate(D):
        X=(i-1.5)*2.15;s.box((X,0,.12),(1.95,1.5,.24),s.mat('#14233f',rough=.35,coat=.5),.04);s.line([(X-.93,-.76,.24),(X+.93,-.76,.24)],.026,s.mat(C[i],e=1.7));print(o)
        for k in range(o['dni']):a,b=k%4,k//4;s.box((X+(a-1.5)*.42,.1,.5+b*.42),(.37,.3,.37),s.mat('#fbfcff',rough=.55),.03);s.box((X+(a-1.5)*.42,.08,.62+b*.42),(.375,.3,.12),s.mat(C[i],rough=.4,e=.4),.02);s.box((X+(a-1.5)*.42,-.055,.44+b*.42),(.12,.02,.12),s.mat('#16223c'))
        s.an(f'd{i}',(X,-.85,0));s.an(f'h{i}',(X,0,.55+math.ceil(o['dni']/4)*.42))
    for x,c in((-1.6,'#c8102e'),(2.2,'#ffb52e')):osoba(s,(x,-1.5,0),c,1.45,math.pi+rnd.uniform(-.3,.3),False)
    s.cam((0,-14.6,5.2),(0,0,1.9),46,shift=(0,.0));s.render('j4-sch-2',.4)
if W=='uza1': # sála: svieti 90 zo 150 kresiel, nad nimi Ústava
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,2,.5),5,660,(1,.93,.82),True);L=list(range(150));random.Random(8).shuffle(L);v=set(L[:90]);print('sedí',sala(s,lambda i:('#ffb52e','#ffc861','#f5a623','#ffd07a')[(i*7)%4],lambda i:i in v))
    for x in(-3.6,3.6):s.point((x,4.6,3.4),50,(1,.75,.4),.4)
    s.box((0,6.0,3.0),(9.6,.3,6.2),s.mat('#16264a',rough=.6));k=kniha(s,(0,4.9,3.75),1.5,(math.pi/2-.25,0,0));s.point((0,3.2,4.4),40,(1,.85,.5),.4);s.cam((0,-13.0,9.8),(0,2.1,1.1),43,shift=(0,.0));s.render('j4-uza-1',.45)
if W=='uza2': # čo ešte potrebuje 90 hlasov
    s=S('fakticka',**STUDIO);studio(s,.85,740)
    for i,(X,h_,c) in enumerate(((0,1.3,'#ffc04d'),(-2.7,.8,'#5f8dff'),(2.7,.8,'#ff8a6a'))):
        z=stupen(s,X,.2,h_,c,1.2);s.an(f'd{i}',(X,-1.0,0));s.an(f'h{i}',(X,.2,z+2.2))
        if i==0:kniha(s,(X,.2,z+.9),1.25,(math.pi/2-.12,0,0))
        elif i==1:p=palac(s);p.location=(X,.35,z);p.scale=(.5,.6,.75);osoba(s,(X,-.45,z),'#23365e',1.15,0,False)
        else: # skrátené volebné obdobie: kalendár s volebnou schránkou
            list_kal(s,X-.3,.5,z,'#c8202c','VOĽBY','?',1.05,.6);schranka(s,X+.45,-.25,z,.6,.45,.6,'#e9f2ff',.05,.035);[s.box((X+.45+rnd.uniform(-.12,.12),-.25+rnd.uniform(-.08,.08),z+.1+j*.05),(.24,.18,.012),s.mat('#fbf7ea',rough=.7),0,rot=(0,0,rnd.uniform(-1,1))) for j in range(6)]
    osoba(s,(-1.35,-1.75,0),'#c8102e',1.5,math.pi-.3,False);osoba(s,(1.35,-1.8,0),'#ffb52e',1.5,math.pi+.3,False);s.cam((0,-14.2,5.4),(0,-.1,1.6),46.5,shift=(0,.0));s.render('j4-uza-2',.45)
if W=='rzp1': # obrovský návrh rozpočtu a stohy mincí
    s=S('fakticka',**STUDIO);studio(s,.85,760);b=s.mat('#eef3fd',rough=.6);r_=s.mat('#9aabcc',rough=.8);s.box((0,1.4,2.5),(3.7,.24,4.7),b,.04);s.box((.35,1.26,4.45),(2.2,.05,.24),s.mat('#1f3f9c',rough=.6));znak(s,-1.35,1.24,4.4,.24)
    G_=('#5f8dff','#ffc04d','#49d9b4','#ff8a6a','#a98bff','#5f8dff','#ffc04d')
    for i,w in enumerate((2.0,1.55,1.3,1.05,.8,.6,.45)):z=3.75-i*.47;s.box((-1.2,1.26,z),(.7,.04,.13),r_);s.box((-.65+w/2,1.25,z),(w,.07,.26),s.mat(G_[i],rough=.4,e=.4),.02)
    m=minca(s);schovaj(m)
    for x,y,n in((-2.9,.5,30),(-3.3,-.3,17),(-2.35,-.35,22),(2.6,.5,34),(3.3,.1,21),(2.45,-.45,13),(3.15,-.75,9)):stlp(s,m,x,y,0,n)
    for i in range(22):s.copy(m,(rnd.uniform(-3.8,3.8),rnd.uniform(-2.2,-1.0),.04),(0,0,rnd.uniform(0,6)))
    for x,y,c,r in((-1.2,-.5,'#23365e',.3),(0,-.75,'#c8102e',-.1),(1.2,-.5,'#5a6f9c',-.3)):osoba(s,(x,y,0),c,1.75,math.pi+r,False)
    s.cam((0,-14.4,5.0),(0,0,2.05),46,shift=(0,.0));s.render('j4-roz-1',.45)
if W=='rzp2': # tri dátumy rozpočtu
    s=S('fakticka',**NOC);f=lambda x,y:max(0,y-8)**1.3*.25+.04*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#27523f');vecer(s,10,.75);s.area((-5,-10,8),(0,0,1.5),4,800,(1,.86,.66),True);A=[(-2.5,-2.3),(2.3,-.2),(-2.0,2.7)];c=[(-2.5,-2.9),(-.2,-2.4),(2.2,-1.1),(2.0,.7),(-.2,1.4),(-2.2,2.2),(-1.4,4.2),(.6,5.6),(1.0,8)]
    P=[(a[0]+(b_[0]-a[0])*i/12,a[1]+(b_[1]-a[1])*i/12) for a,b_ in zip(c,c[1:]) for i in range(12)];s.line([(x,y,f(x,y)-.22) for x,y in P],.36,s.mat('#9fb0d0',rough=.9),typ='NURBS');m=minca(s);schovaj(m)
    for i,((x,y),cc,t,d,q) in enumerate(zip(A,('#5f8dff','#ffc04d','#ff8a6a'),('OKTÓBER','DECEMBER','JANUÁR'),('15.','31.','1.'),('#2f5bd8','#c98a1c','#c8202c'))):
        z=f(x,y);s.cyl((x,y,z+.12),1.2,.24,s.mat('#14233f',rough=.35,coat=.5),.03,n=48);s.tor((x,y,z+.24),1.16,.03,s.mat(cc,e=1.6));s.an(f'd{i}',(x,y-1.2,z));z+=.24;list_kal(s,x-.35,y+.2,z,q,t,d,1.2,.6);s.an(f'h{i}',(x,y,z+1.6))
        if i==0:osoba(s,(x+.62,y-.1,z),'#23365e',1.45,-.1,False);k=spis(s,'#ffc04d',.7);s.copy(k,(x+.45,y-.55,z+.42),(-.2,0,0),(.75,)*3)
        elif i==1:[osoba(s,(x+.55+a_,y+b_,z),q_,1.05,.1,False) for a_,b_,q_ in((-.05,.3,'#5a6f9c'),(.35,.05,'#c8102e'),(0,-.35,'#1f7ae0'))]
        else:stlp(s,m,x+.6,y-.1,z,14);stlp(s,m,x+.75,y-.65,z,8);stlp(s,m,x+.2,y-.7,z,5)
        s.point((x,y-1.6,z+1.2),12,(1,.85,.6),.2)
    osoba(s,(0,-2.45,.05),'#ffb52e',1.2,math.pi/2+.2,False);les(s,f,lambda x,y:y>6.3 and abs(x-.9)>1.2 or abs(x)>4.6 and y>-3,400,-15,15,-3,19,(1,1.9),0,ZELE);hviezdy(s,120,17,20,8,17);s.cam((0,-14.2,8.2),(0,.3,1.0),43.5,shift=(0,.0));s.render('j4-roz-2',.45)
if W=='nah1': # jedno prázdne kreslo medzi poslancami, náhradník prichádza
    s=S('fakticka',**STUDIO);stena(s);znak(s,0,4.9,4.6,.5);la=s.mat('#7a5230',rough=.4,coat=.5);k=kreslo(s);schovaj(k);z_=s.mat('#ffc04d',e=2)
    for r in range(3):
        y=2.7-r*1.9;s.box((0,y-.75,.55),(8.2,.12,.9),la,.02);s.box((0,y-.9,1.02),(8.3,.42,.06),s.mat('#8d6238',rough=.4,coat=.5),.02)
        for c in range(6):
            x=(c-2.5)*1.32;s.copy(k,(x,y,0),None,(1.0,)*3)
            if (r,c)==(1,3):s.cyl((x,y,.01),.62,.02,z_,n=40);s.point((x,y-.6,3.4),60,(1,.85,.5),.3);s.cyl((x,y,2.6),.18,4.2,s.mat('#ffe2a0',e=.35,alpha=.05),n=30,r2=.8).rotation_euler=(math.pi,0,0);s.an('kreslo',(x,y,1.9))
            else:osoba(s,(x,y-.05,.42),OBL[(c*5+r*2)%6] if (c+r*2)%5 else ('#c8102e','#23b39a','#8b5cf6')[r],1.5,0,False)
    osoba(s,(2.75,-2.6,0),'#ffb52e',1.9,math.pi-.6,False);s.box((2.35,-2.75,.55),(.16,.5,.36),s.mat('#8a5a34',rough=.45,coat=.4),.04,rot=(0,0,.6));s.cam((0,-12.8,7.0),(0,.6,1.9),44,shift=(0,.0));bez_odleskov();s.render('j4-nah-1',.45)
if W=='nah2': # dav náhradníkov od októbra 2023
    s=S('fakticka',**NOC);n=DF()['nahradnici'];print(n);vecer(s,10,.75);s.area((0,-10,10),(0,0,0),5,860,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);s.box((0,-.3,.1),(8.4,5.4,.2),s.mat('#14233f',rough=.35,coat=.5),.04);s.line([(-4.1,-3.01,.2),(4.1,-3.01,.2)],.03,s.mat('#ffc04d',e=1.8));p=parlament(s)
    if p:p.location=(0,4.0,.0);p.scale=(1.25,)*3
    s.point((0,2.4,1.4),30,(1,.78,.45),.4)
    for j in range(n):r,c=j//9,j%9;x,y=(c-4)*.86+(.2 if r%2 else -.2),1.6-r*.95;s.cyl((x,y,.21),.28,.03,s.mat('#5f8dff',e=1.1),n=26);osoba(s,(x,y,.22),LUD[(j*3+r)%8] if j%3 else OBL[j%6],1.35,rnd.uniform(-.25,.25),False)
    s.an('d',(0,-3.1,.1));hviezdy(s,110,14,16,6,15);s.cam((0,-14,9.0),(0,.1,.6),46,shift=(0,.0));s.render('j4-nah-2',.45)
if W=='zak1': # cesta zákona: 91 dlaždíc = 91 dní od podania po vyhlásenie
    s=S('fakticka',**{**R,**NOC});n=round(DF()['trvanie']['median']);print(n);f=lambda x,y:max(0,y-8.5)**1.35*.28+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-13,24,'#27523f');vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,840,(1,.88,.7),True)
    C=[(-3.2,-4.4),(0,-4.7),(3.1,-4.0),(3.2,-2.4),(0,-2.1),(-2.9,-1.6),(-3.0,.1),(0,.5),(2.9,1.0),(2.8,2.6),(0,3.0),(-1.2,3.3)];P=[(a[0]+(b_[0]-a[0])*i/20,a[1]+(b_[1]-a[1])*i/20) for a,b_ in zip(C,C[1:]) for i in range(20)]+[C[-1]];L=[0]
    for a,b_ in zip(P,P[1:]):L.append(L[-1]+math.dist(a,b_))
    for k in range(n):t=L[-1]*k/(n-1);j=min(range(len(L)-1),key=lambda q:abs(L[q]-t));x,y=P[j];a=math.atan2(P[j+1][1]-y,P[j+1][0]-x);s.box((x,y,f(x,y)+.05),(.24,.62,.09),s.mat('#ffc04d',e=.9,rough=.4) if (k+1)%30==0 else s.mat(('#8fb0ff','#dfe8fb')[k%2],rough=.5,e=.12),.03,rot=(0,0,a))
    p=spis(s,'#ffc04d',.7);s.copy(p,(-3.35,-4.2,.95),(-.1,0,.1),(1.25,)*3);osoba(s,(-2.6,-4.05,.08),'#c8102e',1.5,math.pi/2+.4,False);q=parlament(s)
    if q:q.location=(2.55,-.75,.05);q.scale=(.62,)*3;q.rotation_euler=(0,0,-.12)
    w=palac(s);w.location=(-2.75,1.75,.05);w.scale=(.62,)*3;w.rotation_euler=(0,0,.12);s.point((2.4,-2.0,1),16,(1,.75,.4),.2);s.point((-2.6,.7,1),14,(1,.75,.4),.2);z=stupen(s,-1.9,4.6,.6,'#ffc04d',1.45);kniha(s,(-1.9,4.6,z+.25),1.35,(.45,0,0),True);s.point((-1.9,3.2,2.2),24,(1,.85,.55),.3)
    osoba(s,(1.2,-2.1,.1),'#ffb52e',1.25,math.pi/2,False);osoba(s,(.8,.65,.1),'#1f7ae0',1.25,-math.pi/2,False);s.an('start',(-3.3,-4.4,1.8));s.an('ciel',(-1.9,4.6,2.3));les(s,f,lambda x,y:y>7.6 or abs(x)>5.0 and y>-3,430,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,9,18);s.cam((0,-17,9.6),(0,.2,1.1),33,shift=(0,.02));s.render('j4-zak-1',.45)
if W=='hla1': # 150 kresiel zafarbených podľa priemerného hlasovania
    s=S('fakticka',**{**R,**STUDIO});s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,2,.5),5,700,(1,.93,.82),True);D=DF()['priemerne'];K=['Z','?','P','N','0'];fl={k:int(D[k]) for k in K}
    for k in sorted(K,key=lambda k:-(D[k]%1))[:150-sum(fl.values())]:fl[k]+=1
    print(D,fl);r=[k for k in K for _ in range(fl[k])];C={'Z':'#2dcf8a','?':'#ffb52e','P':'#f0453a','N':'#8b97ad','0':None};print('sedí',sala(s,lambda i:C[r[i]],lambda i:C[r[i]] is not None));P=list(polkruh());st=0
    for k in K:
        a=P[st+fl[k]//2][0];st+=fl[k];R_=4.75;s.an(k,(R_*math.cos(a)*(.9 if k in 'Z0' else 1),R_*math.sin(a),2.0));s.an(k+'s',(3.2*math.cos(a),3.2*math.sin(a),1.2))
    for x in(-3.6,3.6):s.point((x,4.6,3.4),50,(1,.8,.5),.4)
    s.box((0,5.9,2.3),(9.6,.3,4.6),s.mat('#16264a',rough=.6));s.cam((0,-13.5,11),(0,2.1,.6),34.5,shift=(0,.05));s.render('j4-hla-1',.45)
