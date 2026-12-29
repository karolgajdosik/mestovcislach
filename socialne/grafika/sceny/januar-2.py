"""Scény na 4. až 10. januára: python3 januar-2.py nez1|nez2|mzda|nema1|nema2|predpis|slub1|slub2|interp1|interp2|roky|kral1|kral2|ped1|ped2|nav1|nav2|zs1|zs2|letak1|letak2|hod1|hod2|roz1|roz2|lekpost|lekmapa|nem1|nem2|proti1|proti2|naj1|dazd1|dazd2|tes1|tes2|byd1|byd2|zub1|zub2 (náhľad PCT=40).
Vysoké scény (1080 × 1920) slúžia videu aj príspevku."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-1')).items() if not k.startswith('__')})
rnd.seed(11)
def nezam():
    """Miera evidovanej nezamestnanosti okresov v %, Bratislava a Košice spolu"""
    return json.load(open(f'{PRAC}/D.json'))['nezam']
def okr_nazov(k):
    n=re.sub(r'^okres ','',k['nazov']);return re.sub(r'^(Bratislava|Košice) [IV]+$',r'\1',n).replace('Košice-okolie','Košice - okolie')
def bez_odleskov(vsetky=False):
    for o in bpy.data.objects:
        if o.type=='LIGHT' and (vsetky or o.data.type=='POINT'):o.visible_glossy=False
def trava(s,x,y,a,b,c='#2f6b45',h=.2):
    s.box((x,y,h/2),(a,b,h),s.mat(c,rough=.85),.05);s.box((x,y,-.02),(a+.12,b+.12,.1),s.mat('#14233c',rough=.4,coat=.4),.03)
if W=='nez1':
    s=S('mesto',**STUDIO);mapa_svetla(s);D=nezam();ST=[(2.2,'#36e0c4'),(3.5,'#2f9fc8'),(5,'#6f74d8'),(7,'#e08a3c'),(10.6,'#ffb52e')]
    for k in nacitaj('mapa.json')['okresy']:
        n=okr_nazov(k);z=D[n];h=.12+z*.115;m=s.mat(tuple(ramp(np.array([z]),ST)[0]),e=.16,rough=.4,coat=.3)
        for r in geo(k):p=okraj(r);s.poly(p,-.1,h,m,0);s.line([(x,y,h+.006) for x,y in p],.009,s.mat('#eafcff',e=.35),True)
        A=np.array(okraj(max(geo(k),key=len)));s.an(n,(A[:,0].mean(),A[:,1].mean(),h))
    s.cam((0,-11.6,12.6),(0,-.15,0),44,shift=(0,.075));s.render('j2-nez-1',.4)
if W=='nez2':
    s=S('mesto',**NOC);D=nezam();vecer(s,10,.75);s.area((0,-10,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.5);C=['#3b6fb0','#2f8f7a','#5a6f9c','#7a5bb0','#3f8fa8','#4a5f80']
    P=[dom(s,a,b,False) for a,b in(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'),('#dfe7ee','#8e3b2a'))];T=[strom(s,0,z) for z in('#2f7d45','#3b8f4a')];schovaj(*P,*T)
    for n,X in(('Trenčín',-2.45),('Rimavská Sobota',2.45)):
        trava(s,X,0,4.5,6.9);k=round(D[n]);sv={(7,2),(7,5),(6,7),(8,4),(5,3),(8,7),(6,1),(4,6),(9,1),(5,8),(9,6)} # kto svieti
        sv=set(sorted(sv,key=lambda q:[(7,2),(7,5),(6,7),(8,4),(5,3),(8,7),(6,1),(4,6),(9,1),(5,8),(9,6)].index(q))[:k]);print(n,D[n],k)
        for i in range(10):
            for j in range(10):
                x,y=X+(j-4.5)*.42+rnd.uniform(-.03,.03),1.75-i*.5+rnd.uniform(-.03,.03);z=(i,j) in sv
                if z:s.cyl((x,y,.215),.2,.03,s.mat('#ffc04d',e=2.2),n=24)
                osoba(s,(x,y,.2),'#ffb52e' if z else C[(i*7+j*3)%6],.82 if z else .74,rnd.uniform(-.35,.35),False)
        for a in(-1.45,0,1.45):s.copy(rnd.choice(P),(X+a,2.75,.2),(0,0,rnd.uniform(-.2,.2)),(.95,)*3);s.point((X+a,2.05,.8),7,(1,.6,.22),.1)
        for a in(-2.05,-.72,.75,2.05):s.copy(rnd.choice(T),(X+a,3.0+rnd.uniform(-.2,.2),.18),None,(1.05,)*3)
        s.an(n,(X,3.3,1.3));s.an(n+'_d',(X,-3.5,.1))
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.6,11.8),(0,-.05,.2),45.5,shift=(0,.03));s.render('j2-nez-2',.45)
if W=='mzda':
    s=S('mesto',**R,**NOC);D=json.load(open(f'{PRAC}/D.json'))['mzdy'];vecer(s,10,.8);s.floor(-.06,(.006,.011,.026),.35);s.area((0,-11,10),(0,0,1),5,950,(1,.92,.78),True);mi=minca(s,R=.42);schovaj(mi)
    P=[dom(s,a,b,False) for a,b in(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'),('#dfe7ee','#8e3b2a'))];T=[strom(s,0,z) for z in('#2f7d45','#3b8f4a')];b=s.mat('#dfe6f2',rough=.6);w=s.mat('#ffca70',e=2.4);fa=s.mat('#8fa0b8',rough=.5);schovaj(*P,*T)
    for n,X,c in(('Košice',-2.75,'#1f7ae0'),('Trnava',0,'#c8102e'),('Púchov',2.75,'#23b39a')):
        trava(s,X,.2,2.5,3.7);k=round(D[n]/50);print(n,D[n],k) # jedna minca = 50 eur
        for i in range(k):s.copy(mi,(X-.55+(i%2)*.0+rnd.uniform(-.025,.025),-.7+rnd.uniform(-.025,.025),.24+i*.079),(0,0,rnd.uniform(0,6)))
        osoba(s,(X+.4,-1.05,.2),c,1.75,-.35,False);s.sph((X+.4,-1.05,1.72),.24,s.mat('#ffc23a',rough=.3,coat=.6),(1,1,.55),20)
        if n=='Trnava':
            for x in(-.5,.5):s.box((X+x,1.4,1.0),(.42,.42,1.7),b,.02);s.cyl((X+x,1.4,2.25),.34,.8,s.mat('#7a4a3c',rough=.6),n=4,r2=.02);[s.box((X+x,1.18,z),(.14,.04,.3),w) for z in(.7,1.3)]
            s.box((X,1.5,.75),(.9,.5,1.1),b,.02);s.cyl((X,1.23,.95),.16,.04,w,rot=(math.pi/2,0,0),n=30)
        elif n=='Košice':
            s.box((X+.1,1.5,.75),(1.5,.7,1.1),b,.02);strecha(s,X+.1,1.5,1.3,1.6,.85,.7,s.mat('#6b4a3c',rough=.6));s.box((X-.5,1.3,1.35),(.45,.45,2.3),b,.02);s.cyl((X-.5,1.3,2.95),.36,.95,s.mat('#3f7a66',rough=.5),n=8,r2=.02);[s.box((X-.5,1.06,z),(.13,.04,.32),w) for z in(1.0,1.8)];[s.box((X+q,1.13,.75),(.14,.04,.5),w) for q in(.05,.4,.7)]
        else:
            s.box((X+.05,1.5,.7),(1.7,.8,1.0),fa,.02);[s.poly([(-.28,0),(.28,0),(.28,.34)],-.4,.4,s.mat('#5f7190',rough=.5)) for _ in()];[s.cyl((X+q,1.75,1.5),.11,1.5,s.mat('#c96a4a',rough=.7),n=20) for q in(-.45,.05)];[s.box((X-.55+q*.3,1.08,.75),(.2,.04,.34),w) for q in range(5)]
        s.point((X,.7,1.0),16,(1,.7,.35),.2);s.copy(P[0],(X-.8,.75,.2),(0,0,.15),(.62,)*3);s.copy(P[1],(X+.85,.55,.2),(0,0,-.2),(.62,)*3)
        for x,y in((-1.05,1.6),(1.05,1.55),(1.05,-.3),(-1.08,-.2)):s.copy(rnd.choice(T),(X+x,y,.18),None,(.75,)*3)
        s.an(n,(X,-1.7,.1))
    hviezdy(s,120,14,16,5,17);s.cam((0,-17.5,6.0),(0,0,1.7),33,shift=(0,-.07));s.render('j2-mzda-1',.45)
def predajna(s):
    """Lekáreň zvnútra: police s krabičkami, pult, lekárnik"""
    st=s.mat('#dfeae6',rough=.8);t=s.mat('#1d4a41',rough=.5);b=s.mat('#f6faf8',rough=.5);sv=s.mat('#2dffa6',e=1.3);C=('#22c48a','#38c8ff','#8b5cf6','#ff8a3c','#f4f7f6','#ff5f7a','#ffd23e')
    s.box((0,2.6,5),(16,.2,10.4),s.mat('#17403a',rough=.7));s.poly([(-9,-10),(9,-10),(9,2.6),(-9,2.6)],-.1,.0,s.mat('#51606e',rough=.35,coat=.3))
    for X in(-3.05,0,3.05):
        s.box((X,2.42,2.45),(2.86,.12,3.9),s.mat('#e7f3ee',rough=.7,e=.12))
        for x in(-1.44,1.44):s.box((X+x,2.1,2.45),(.07,.75,3.95),t,.01)
        for i in range(6):
            z=.75+i*.64;s.box((X,2.1,z),(2.86,.75,.05),t,.01);s.line([(X-1.4,1.72,z),(X+1.4,1.72,z)],.012,sv)
    kr=[spoj(s,[s.box((0,0,0),(.24,.3,.36),b,.01),s.box((0,-.153,-.07),(.235,.01,.14),s.mat(c,rough=.4,e=.15)),s.box((0,-.153,.09),(.15,.01,.03),s.mat('#54646c'))]) for c in C];schovaj(*kr);return kr,t,b,sv
if W=='nema1':
    s=S('doplatky',bg=(.004,.012,.014));kr,t,b,sv=predajna(s);vecer(s,9,.35);s.area((0,-7,8),(0,1,1.6),5,560,(1,.95,.86),True);prazdne=(0,3) # polica s prázdnym miestom
    for a,X in enumerate((-3.05,0,3.05)):
        for i in range(6):
            q=(a==1 and i==3);c=rnd.randrange(7)
            for j in range(10):
                if rnd.random()<.28:c=rnd.randrange(7)
                if q and 2<=j<=7:continue
                s.copy(kr[c],(X-1.22+j*.271,2.0,.96+i*.64),(0,0,rnd.uniform(-.04,.04)))
    z=.75+3*.64;ra=s.mat('#ff7a5a',e=2.4)
    for p in(((-.83,1.7,z+.06),(.83,1.7,z+.06)),((-.83,1.7,z+.55),(.83,1.7,z+.55)),((-.83,1.7,z+.06),(-.83,1.7,z+.55)),((.83,1.7,z+.06),(.83,1.7,z+.55))):s.line(list(p),.022,ra)
    s.point((0,1.3,z+.3),14,(1,.35,.2),.1);s.an('prazdne',(0,1.7,z+.55))
    s.box((0,-.55,.55),(6.6,.8,1.1),s.mat('#eaf4f0',rough=.5,coat=.3),.04);s.box((0,-.55,1.13),(6.8,.98,.08),t,.02);s.line([(-3.3,-1.0,.25),(3.3,-1.0,.25)],.02,sv);s.cross((-2.4,-1.0,.62),.24,sv,h=.05,up=True)
    # pokladnica, váhy a zvonček na pulte
    s.box((2.3,-.5,1.3),(.7,.5,.26),s.mat('#2a3640',rough=.4),.03);s.box((2.3,-.42,1.62),(.55,.06,.4),s.mat('#0f1c22',rough=.2),.02,rot=(-.2,0,0));s.box((2.3,-.462,1.62),(.47,.02,.32),s.mat('#7fe9ff',e=1),0,rot=(-.2,0,0))
    for x,c in((-1.75,0),(-1.45,2),(-1.15,3)):s.copy(kr[c],(x,-.5,1.35),(0,0,rnd.uniform(-.2,.2)))
    osoba(s,(.45,.35,.0),'#ffffff',2.35,.12,False);s.cross((.45+.02,-.09,1.12),.09,s.mat('#22c48a',e=1),h=.03,up=True)
    osoba(s,(-.6,-2.1,0),'#c8102e',2.05,math.pi-.35);s.box((-.02,-1.62,1.17),(.36,.02,.46),s.mat('#fff6d8',rough=.6,e=.15),0,rot=(-.9,0,-.3))
    s.cam((0,-12.2,4.5),(0,.4,2.2),47,shift=(0,-.055));bez_odleskov();s.render('j2-nema-1',.45)
if W=='nema2':
    s=S('doplatky',bg=(.005,.015,.032));f=lambda x,y:max(0,y-6.5)**1.3*.25+.05*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#2b6446');vecer(s,10,.8);s.area((-7,-10,8),(0,0,1.5),4,700,(1,.85,.62),True);ce=s.mat('#c9b48a',rough=.9)
    CIEL=[(-3.0,2.9),(0,5.0),(3.0,2.9)]
    for x,y in CIEL:
        c=[(0,-7),(0,-2.4),(x*.35,-.6+y*.12),(x*.9,y-1.9),(x,y-.7)];s.line([(a,b,f(a,b)-.13) for a,b in[(p[0]+(q[0]-p[0])*i/10,p[1]+(q[1]-p[1])*i/10) for p,q in zip(c,c[1:]) for i in range(11)]],.3,ce,typ='NURBS')
    z=s.mat('#2dffa6',e=2.2);w=s.mat('#ffd9a0',e=1.5);t=s.mat('#173b33',rough=.5);bi=s.mat('#eef5f1',rough=.7)
    def obchod(x,y,znak,c,r=0):
        o=[s.box((0,0,.8),(2.1,1.3,1.6),bi,.02),s.box((0,0,1.66),(2.25,1.45,.14),s.mat(c,rough=.5),.02),s.box((0,-.68,1.36),(2.05,.08,.28),s.mat(c,rough=.5),.01),s.box((.55,-.67,.5),(.5,.06,1.0),t,.01),s.box((-.42,-.67,.72),(1.0,.05,.72),w)]
        o+=[s.box((-.42,-.7,.72),(.03,.03,.72),t),s.box((-.42,-.7,.72),(1.0,.03,.03),t)]
        if znak=='lekaren':[o.append(s.box((-.8+i*.19,-.72,.5+(i%2)*.02),(.13,.05,.2),s.mat(('#22c48a','#38c8ff','#ff8a3c','#8b5cf6','#f4f7f6')[i],rough=.4))) for i in range(5)]
        e=spoj(s,o);e.location=(x,y,f(x,y));e.rotation_euler=(0,0,r);e.scale=(1.15,)*3;s.point((x,y-1.5,f(x,y)+.9),26,(1,.7,.35),.2)
    obchod(-3.0,3.2,'lekaren','#1f8f6d',.18);obchod(3.0,3.2,'lekaren','#2a6fd0',-.18);obchod(0,5.6,'lekar','#b8433a')
    for x,y,h in((-3.0,3.0,2.55),(3.0,3.0,2.55)):s.cross((x,y,f(x,y)+h),.36,z,h=.12,up=True);s.point((x,y-.7,h),14,(.1,1,.55),.2)
    # stetoskop nad ambulanciou
    m=s.mat('#ff8f80',e=1.2,rough=.3);s.line([(-.36,5.0,3.55),(-.36,5.0,3.15),(0,5.0,2.75),(.36,5.0,3.15),(.36,5.0,3.55)],.055,m,typ='NURBS');s.line([(0,5.0,2.9),(0,5.0,2.55),(.35,5.0,2.4),(.62,5.0,2.62)],.055,m,typ='NURBS');s.cyl((.66,4.96,2.72),.14,.1,m,.02,(math.pi/2,0,0),28)
    # smerovník a človek na rázcestí
    dr=s.mat('#6b4a30',rough=.8);s.cyl((1.75,-3.0,1.2),.07,2.5,dr,n=20);s.cyl((1.75,-3.0,2.5),.1,.12,dr,n=20,r2=.02)
    for i,(c,sm) in enumerate((('#1f8f6d',-1),('#ff8f80',1),('#2a6fd0',1))):sg=s.poly([(-.5*sm,-.15),(.42*sm,-.15),(.64*sm,0),(.42*sm,.15),(-.5*sm,.15)][::sm],-.03,.03,s.mat(c,rough=.5,e=.25),.01);sg.rotation_euler=(math.pi/2,0,0);sg.location=(1.75+.16*sm,-3.1,2.2-i*.4);[s.box((1.75+.16*sm-.03*sm,-3.15,2.24-i*.4-k*.09),(.55-.15*k,.02,.03),s.mat('#fff6e2',e=.3)) for k in(0,1)]
    osoba(s,(-.15,-3.1,f(0,-3)+.05),'#c8102e',1.9,math.pi-.05);osoba(s,(-.95,-2.95,.05),'#ffb52e',1.35,math.pi+.25)
    P=[dom(s,a,b,False) for a,b in(('#f4e6cb','#8e3b2a'),('#d9a066','#5b3423'),('#dfe7ee','#8e3b2a'))];schovaj(*P)
    for x,y,r in((-5.4,4.6,.3),(5.4,4.6,-.3),(-2.5,7.0,.1),(2.6,7.0,-.1),(-4.6,7.4,.2),(4.8,7.6,-.2)):s.copy(rnd.choice(P),(x,y,f(x,y)),(0,0,r),(1.3,)*3);s.point((x*.97,y-1.2,f(x,y)+.5),10,(1,.6,.22),.12)
    les(s,f,lambda x,y:y>8.6 or(abs(x)>4.9 and y<3.0 and y>-3.2) and abs(x)>4.9+.15*(3-y),420,-15,15,-3.2,19,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,20,8,17)
    for n,p in(('ina',(-3.0,2.4,0)),('lekar',(0,4.6,3.7)),('nahrada',(3.0,2.4,0))):s.an(n,p)
    s.cam((0,-13.8,6.6),(0,.6,1.75),41,shift=(0,-.085));s.render('j2-nema-2',.5)
if W=='predpis':
    s=S('doplatky',**R,**STUDIO);studio(s,.7,520);D=json.load(open(f'{PRAC}/D-doplatky.json'))['vydaj'];n,vol=D['spolu'],D['volne'];print(n,vol)
    # stena: každá krabička je jedno balenie; 20 svieti
    b=[spoj(s,[s.box((0,0,0),(.1,.12,.074),s.mat(c,rough=.5),.0),s.box((0,-.0605,-.014),(.098,.003,.026),s.mat(d,rough=.5))]) for c,d in(('#8fa6b2','#2f8f80'),('#9db3be','#3a6fb8'),('#869daa','#6a5cc0'),('#a5bac4','#c07048'),('#93a9b5','#2f90a8'))];g=spoj(s,[s.box((0,0,0),(.1,.12,.074),s.mat('#eafff5',e=2.2)),s.box((0,-.0605,-.014),(.098,.003,.026),s.mat('#2dffa6',e=6))]);schovaj(*b,g)
    w=84;h=-(-n//w);G_=set()
    while len(G_)<vol:
        q=(rnd.randrange(4,w-4),rnd.randrange(23,h-3))
        if all(math.hypot(q[0]-a,(q[1]-c)*.8)>5.6 for a,c in G_):G_.add(q)
    po=s.mat('#14282c',rough=.4,coat=.4);j=0;W0=w*.112
    for v in range(h):
        z=.25+v*.099
        if v%6==0:s.box((0,.05,z-.046),(W0+.12,.26,.014),po)
        for a in range(w):
            if j>=n:break
            x=(a-(w-1)/2)*.112;r=0
            if(a,v) in G_:s.copy(g,(x,-.07,z),None,(1.5,1.5,1.5));s.point((x,-.4,z),4,(.15,1,.6),.05);s.an(f'v{len(s.A)}',(x,-.07,z))
            else:s.copy(rnd.choice(b),(x,rnd.uniform(-.012,.012),z),(0,0,rnd.uniform(-.05,.05)))
            j+=1
    H_=.25+h*.099
    for x in(-1,1):s.box((x*(W0/2+.09),.05,H_/2),(.08,.34,H_+.1),po,.01)
    s.box((0,.2,H_/2),(W0+.1,.05,H_),s.mat('#0b171b',rough=.7));print('krabičiek',j,len(G_))
    osoba(s,(-1.6,-1.5,0),'#ffffff',1.75,math.pi-.25,False);osoba(s,(1.1,-1.75,0),'#c8102e',1.65,math.pi+.2);osoba(s,(1.95,-1.6,0),'#1f7ae0',1.1,math.pi+.35)
    s.cam((0,-17.5,4.2),(0,0,2.9),32.5,shift=(0,.085));s.render('j2-predpis-1',.55)
def kniha(s,p,k=1,rot=(0,0,0),otvorena=False):
    """Ústava: modrá kniha so zlatým štítom, otvorená alebo zatvorená"""
    m=s.mat('#1f3f9c',rough=.35,coat=.6);l=s.mat('#fbf4e2',rough=.7);z=s.mat('#ffc23a',metal=.8,rough=.25,e=.12);o=[]
    if not otvorena:
        o=[s.box((0,0,.14),(1.0,1.36,.2),l,.01),s.box((0,0,.26),(1.08,1.44,.05),m,.015),s.box((0,0,.02),(1.08,1.44,.05),m,.015),s.box((-.52,0,.14),(.06,1.44,.28),m,.02)]
        o+=[s.poly([(-.2,.3),(.2,.3),(.2,.0),(0,-.22),(-.2,.0)],.285,.31,z,.005),s.box((0,.08,.325),(.05,.32,.02),l),s.box((0,.16,.325),(.18,.05,.02),l),s.box((0,.07,.325),(.24,.05,.02),l),s.box((0,-.45,.29),(.6,.05,.02),z),s.box((0,-.55,.29),(.4,.035,.02),z)]
        o=[_mesh(q) if q.type=='CURVE' else q for q in o]
    else:
        for d in(-1,1):
            o+=[s.box((d*.56,0,.05),(1.12,1.5,.05),m,.01)]
            n=9;P=[(d*1.06*i/(n-1),y,.09+.17*math.sin(math.pi*min(1,i/(n-1)*1.12+.05))**.7*(1-.35*i/(n-1))) for y in(-.68,.68) for i in range(n)];F=[(i,i+1,n+i+1,n+i) if d>0 else(n+i,n+i+1,i+1,i) for i in range(n-1)];o.append(siet(s,P,F,l,False))
            for q in range(9):o.append(s.box((d*.6,.5-q*.115,.272-.0),(.72-(.25 if q%4==3 else 0),.022,.006),s.mat('#5f6c86',rough=.8),0,rot=(0,d*.09,0)))
    e=spoj(s,o);e.location=p;e.rotation_euler=rot;e.scale=(k,)*3;return e
def _mesh(o):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');return bpy.context.object
def znak(s,x,y,z,k):
    """Štátny znak: červený štít s bielym okrajom, dvojkríž a modré trojvršie"""
    P=[(-1,1.1),(1,1.1),(1,-.1),(.72,-.72),(0,-1.2),(-.72,-.72),(-1,-.1)];bi=s.mat('#f8fafc',rough=.6,e=.1)
    for q,m,h in((1.12,bi,.0),(1,s.mat('#d0202e',rough=.6,e=.1),.012)):o=s.poly([(a*k*q,b*k*q) for a,b in P],-.012,.012,m);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y-h,z)
    for a,b,r in((-.42,-.62,.32),(.42,-.62,.32),(0,-.58,.44)):s.cyl((x+a*k,y-.03,z+b*k),r*k,.02,s.mat('#1f4fc0',rough=.6,e=.1),rot=(math.pi/2,0,0),n=28)
    for d in((0,.2,.17,1.4),(0,.55,.62,.17),(0,.18,.9,.17)):s.box((x+d[0]*k,y-.05,z+d[1]*k),(d[2]*k,.02,d[3]*k),bi)
if W=='slub1':
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.55,9);s.area((0,-9,8),(0,0,1.2),4,640,(1,.92,.8),True);P=['#2f5bd8','#3b4a6b','#5a6f9c','#23365e','#7a88a8','#41618f'];la=s.mat('#7a5230',rough=.4,coat=.5);la2=s.mat('#8d6238',rough=.4,coat=.5)
    # poslanci v lavici vzadu
    for rad in range(6):
        r=3.6+rad*.66
        for g,(u,v,m) in enumerate(((.0,.26,s.mat('#15233f',rough=.35,coat=.4)),)):s.poly([((r+q)*math.cos(a),(r+q)*math.sin(a)-.6) for q,rg in((.3,range(49)),(-.3,range(48,-1,-1))) for a in[math.pi*j/48 for j in rg]],0,.1+rad*.24,m)
        s.poly([((r-.24+q)*math.cos(a),(r-.24+q)*math.sin(a)-.6) for q,rg in((.045,range(49)),(-.045,range(48,-1,-1))) for a in[math.pi*j/48 for j in rg]],.1+rad*.24,.1+rad*.24+.34,la)
        n=round(math.pi*r/.62)
        for j in range(n):a=math.pi*(j+.5)/n;osoba(s,(r*math.cos(a),r*math.sin(a)-.6,.02+rad*.24),P[(j*7+rad*3)%6],.92,math.atan2(-math.cos(a),math.sin(a)),False)
    s.cyl((0,-1.2,.06),1.75,.12,s.mat('#22365f',rough=.3,coat=.5),.04,n=80);s.tor((0,-1.2,.12),1.72,.018,s.mat('#ffb52e',e=1.2))
    s.box((.55,-1.75,.62),(1.25,.8,1.0),la,.03);s.box((.55,-1.75,1.16),(1.4,.95,.08),la2,.02);s.box((.55,-2.17,.62),(.9,.03,.7),la2,.02)
    kniha(s,(.55,-1.78,1.2),.72,(0,0,math.pi/2*0+.06));osoba(s,(-.55,-1.35,.12),'#1f7ae0',2.15,.85,False);s.line([(-.16,-1.55,1.42),(.18,-1.68,1.5),(.5,-1.78,1.5)],.085,s.mat('#1f7ae0',rough=.65),typ='NURBS');s.sph((.55,-1.8,1.5),.1,s.mat('#e8b893',rough=.6),(1.25,1,.6),18)
    osoba(s,(1.65,-1.0,.12),'#f3f6fa',2.05,-.7,False)
    # slovenská trojfarba po stranách
    for x in(-2.75,1.95):
        s.cyl((x,.5,1.75),.035,3.5,s.mat('#d5dbe3',metal=.7),n=14);s.sph((x,.5,3.55),.08,s.mat('#ffc23a',metal=.8,rough=.2),n=16)
        for i,c in enumerate(('#f6f8fc','#1f4fc0','#d0202e')):s.box((x+.68,.5,3.25-i*.36),(1.3,.04,.36),s.mat(c,rough=.7,e=.08))
        znak(s,x+.5,.46,2.9,.4)
    s.an('ustava',(.6,-1.8,1.45));s.cam((0,-11.6,5.4),(0,-.2,1.55),45,shift=(0,.0));s.render('j2-slub-1',.45)
if W=='slub2':
    s=S('fakticka',bg=(.002,.004,.011));s.area((0,-7,7),(0,0,.5),4,420,(1,.88,.7),True);s.lights(.5,8);s.poly([(-20,-9),(20,-9),(20,26),(-20,26)],-.2,0,s.mat('#5a3a22',rough=.35,coat=.6),.02)
    for i in range(-20,21):s.box((i*.95,8.5,.002),(.012,35,.004),s.mat('#3d2716',rough=.6))
    kniha(s,(.0,.55,.0),2.05,(0,0,0),True);pe=s.mat('#10182c',rough=.2,coat=1);zl=s.mat('#ffc23a',metal=.85,rough=.22)
    pr=spoj(s,[s.cyl((0,0,.0),.075,1.5,pe,.01,n=28),s.cyl((0,0,.78),.08,.1,zl,n=28),s.cyl((0,0,-.8),.07,.18,zl,n=28,r2=.05),s.cyl((0,0,-.95),.05,.22,s.mat('#d5dbe3',metal=.9,rough=.2),n=20,r2=.004)][::-1]);pr.rotation_euler=(math.radians(52),math.radians(24),0);pr.location=(2.35,-1.1,.86)
    s.line([(.5+.12*i,-.62+.09*math.sin(i*1.9)+(.12 if i in(2,7) else 0),.6) for i in range(12)],.017,s.mat('#1f3f9c',e=.3),typ='NURBS')
    s.box((-2.95,-1.55,.12),(1.1,1.1,.24),s.mat('#14233f',rough=.3,coat=.6),.04);s.cyl((-2.95,-1.55,.42),.34,.4,s.mat('#c9a040',metal=.8,rough=.25),.03);s.cyl((-2.95,-1.55,.63),.25,.03,s.mat('#0a0f22',rough=.1,coat=1))
    s.point((-3.4,2.4,1.9),50,(1,.65,.3),.15);s.point((2.6,-2.6,2.2),18,(1,.8,.55),.3);s.cam((0,-7.6,7.9),(0,.1,.1),42,shift=(0,.05));bez_odleskov(True);s.render('j2-slub-2',.4)
def parlament(s):
    """Budova parlamentu (voľne podľa skutočnej, bez textu)"""
    b=s.mat('#e9edf6',rough=.6);t=s.mat('#24365c',rough=.35,coat=.4);w=s.mat('#ffca70',e=2.2);o=[s.box((0,0,.2),(4.6,2.0,.4),t,.02),s.box((0,0,1.15),(4.0,1.6,1.5),b,.02),s.box((0,0,1.98),(4.4,1.9,.18),t,.02),s.box((0,.1,2.4),(2.2,1.2,.7),b,.02),s.box((0,.1,2.8),(2.5,1.4,.12),t,.02)]
    for i in range(11):o+=[s.box((-1.75+i*.35,-.83,1.15),(.17,.06,1.1),w),s.box((-1.92+i*.35,-.92,1.15),(.06,.16,1.5),b)]
    for i in range(6):o.append(s.box((-.85+i*.34,-.52,2.42),(.18,.04,.36),w))
    e=spoj(s,o);schovaj(e);return e
if W=='interp1':
    s=S('fakticka',**NOC);f=lambda x,y:max(0,y-6)**1.3*.25+.04*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#27523f');vecer(s,10,.75);s.area((-7,-10,8),(0,0,1.5),4,650,(1,.85,.65),True)
    p=parlament(s);p.location=(-2.6,3.0,0);p.rotation_euler=(0,0,.2);p.scale=(.82,)*3;s.point((-2.7,1.2,1),45,(1,.75,.4),.3)
    u=urad(s);u.location=(3.0,2.9,0);u.rotation_euler=(0,0,-.2);u.scale=(1.25,)*3;s.point((2.8,1.3,1),45,(1,.7,.35),.3);dl=s.mat('#46536b',rough=.7);s.poly([(-5.2,-9),(5.2,-9),(5.2,1.2),(-5.2,1.2)],-.1,.04,dl);d2=s.mat('#55637e',rough=.65)
    for i in range(-8,9):
        for j in range(-13,2):
            if(i+j)%2:s.box((i*.62,j*.62+.2,.045),(.58,.58,.02),d2)
    osoba(s,(-1.9,-2.3,.05),'#1f7ae0',2.1,.9,False);osoba(s,(1.95,-2.3,.05),'#8b5cf6',2.1,-.9,False)
    e=s.mat('#ffc04d',e=1.6);e2=s.mat('#5fd0ff',e=1.6)
    for m,h,d in((e,1.7,1),(e2,.75,-1)):
        A=[(-1.35+2.7*i/24,-2.5,1.75+h*math.sin(math.pi*i/24)*(1 if d>0 else -.62)) for i in range(25)];s.line(A[2:-2],.026,m);q=A[-2] if d>0 else A[1];k=s.cyl(q,.11,.26,m,n=20,r2=.005);k.rotation_euler=(0,math.radians(128 if d>0 else -52),0)
    obalka(s,(0,-2.6,3.52),(math.pi/2-.15,0,.06),1.35,e=.25);obalka(s,(0,-2.72,1.28),(math.pi/2-.15,0,-.06),1.1,'#dff3ff',e=.25)
    for x in(-4.6,4.6):s.cyl((x,-1.6,1.7),.045,3.4,s.mat('#1a2430',metal=.6),n=14);s.sph((x,-1.6,3.45),.17,s.mat('#ffe2a8',e=4),n=18);s.point((x,-1.8,3.2),50,(1,.75,.4),.2)
    les(s,f,lambda x,y:y>6 or(abs(x)>6 and y>-1.5),380,-15,15,-1.5,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,20,7,16)
    s.an('otazka',(0,-2.6,3.9));s.an('odpoved',(0,-2.7,1.0));s.cam((0,-14.4,5.0),(0,.2,2.0),43,shift=(0,.0));s.render('j2-interp-1',.5)
if W=='interp2':
    s=S('fakticka',**STUDIO);studio(s,.8,640);bi=s.mat('#f4f7ff',rough=.5);zl=s.mat('#ffc04d',e=1.0);mo=s.mat('#2f5bd8',rough=.35,coat=.5);[s.box((x,.4,1.0),(.16,.16,2.2),mo,.02) for x in(-1.9,1.9)];s.box((0,.35,4.0),(5.5,.22,5.0),bi,.08);s.box((0,.2,6.0),(5.5,.2,1.0),mo,.06)
    for x in(-1.9,-.95,0,.95,1.9):s.tor((x,.2,6.55),.16,.035,s.mat('#d5dbe3',metal=.9,rough=.2),(0,math.pi/2,0))
    for i in range(30): # tridsať dní
        r,c=divmod(i,6);x,z=(c-2.5)*.84,4.97-r*.73;q=i==29;s.box((x,.18,z),(.7,.14,.6),zl if q else s.mat(('#a9c0ee','#bccef3','#9cb5ea')[(r+c)%3],rough=.5),.04)
        if not q:s.line([(x-.14,.08,z-.01),(x-.03,.08,z-.12),(x+.17,.08,z+.14)],.028,s.mat('#1f3f9c',e=.2))
        else:s.an('den30',(x,.1,z));obalka(s,(x,.02,z),(math.pi/2,0,0),.85,e=.3)
    osoba(s,(-2.0,-1.7,0),'#1f7ae0',2.0,math.pi-.5,False);osoba(s,(2.2,-1.6,0),'#8b5cf6',2.0,math.pi+.45,False);s.copy(spis(s),(3.0,-1.55,1.3),(-.1,0,.3),(.75,)*3)
    s.cam((0,-15,5.4),(0,0,3.0),45,shift=(0,.0));s.render('j2-interp-2',.4)
if W=='roky':
    s=S('fakticka',**R,**NOC);f=lambda x,y:max(0,y-6)**1.35*.3+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#2a5743');vecer(s,10,.75);s.area((0,-11,9),(0,0,1),5,750,(1,.86,.68),True);p=parlament(s);p.location=(0,4.3,.35);p.scale=(1.25,)*3;s.box((0,4.0,.15),(7.4,4.2,.4),s.mat('#5b6880',rough=.7),.05);
    for i in range(3):s.box((0,1.75-i*.3,.24-i*.09),(4.6,.34,.1),s.mat('#7b89a3',rough=.7),.01)
    s.point((0,1.9,1.4),120,(1,.75,.4),.3);s.poly([(-4.6,-12),(4.6,-12),(4.6,1.3),(-4.6,1.3)],-.1,.04,s.mat('#46536b',rough=.7));d2=s.mat('#55637e',rough=.65)
    for i in range(-7,8):
        for j in range(-17,2):
            if(i+j)%2:s.box((i*.62,j*.62+.2,.045),(.58,.58,.02),d2)
    schranka(s,0,-2.2,.12,1.7,1.2,1.7,'#e9f2ff',.05,.075);s.cyl((0,-2.2,.06),1.55,.14,s.mat('#1f3f7c',rough=.4,coat=.4),.04)
    for i in range(12):obalka(s,(rnd.uniform(-.42,.42),-2.2+rnd.uniform(-.25,.25),.25+i*.07),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.05,e=.12)
    obalka(s,(0,-2.2,2.1),(math.pi/2,0,0),1.3,e=.3);s.point((0,-2.2,1.5),14,(1,.65,.25),.3)
    for (x,y),c in zip([(-1.5,-2.9),(1.5,-2.8),(-2.3,-2.1),(2.35,-1.9),(-3.0,-1.1),(3.05,-.9),(-3.5,.1),(3.6,.2)],['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#f3f6fa','#e0457b']):osoba(s,(x,y,.06),c,1.35,math.atan2(x,-(y+2.2))+math.pi if abs(y+2.2)>.2 else -math.copysign(math.pi/2,-x))
    les(s,f,lambda x,y:y>7.4 or(abs(x)>5.2 and y>-2),460,-15,15,-2,20,(1,2.0),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,150,17,21,7,18)
    s.cam((0,-16.5,6.6),(0,.4,1.6),28,shift=(0,-.065));s.render('j2-roky-1',.5)
# ---- 6. až 10. januára: kral1 kral2 ped1 ped2 nav1 nav2 zs1 zs2 letak1 letak2 hod1 hod2 roz1 roz2 lek1x lek2x byd1 byd2 nem1 nem2 proti1 proti2 naj1 dazd1 dazd2 tes1 tes2 zub1
DM=lambda w='':json.load(open(f'{PRAC}/D{w}.json'))
def koruna(s,p,k=1,c='#ffc23a'):
    m=s.mat(c,metal=.85,rough=.22,e=.15);o=[s.cyl((0,0,0),.125,.08,m,.01,n=24)]+[s.cyl((.105*math.cos(a),.105*math.sin(a),.09),.034,.13,m,n=8,r2=.004) for a in[i*math.pi/3 for i in range(6)]]+[s.sph((.125*math.cos(a),.125*math.sin(a),.0),.02,s.mat('#d0202e',e=.6),n=8) for a in[i*math.pi/3+.5 for i in range(6)]];e=spoj(s,o);e.location=p;e.scale=(k,)*3;return e
def domy(s,sneh=False):
    P=[dom(s,a,b,sneh) for a,b in(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'),('#dfe7ee','#8e3b2a'),('#cfe0c2','#7a3327'))];schovaj(*P);return P
if W=='kral1':
    s=S('mesto',**NOC);f=lambda x,y:max(0,y-5)**1.3*.22+.22*math.sin(x*.55+.6)*math.cos(y*.5)+.12*max(0,abs(x)-4)**1.3;krajina(s,f,-17,17,-10,22,'#b5cbe8');vecer(s,10,.55);P=domy(s,True)
    k=kostol(s);k.location=(1.9,5.0,f(1.9,5.0));k.scale=(1.15,)*3;s.point((1.4,3.6,f(1.4,3.6)+1),45,(1,.62,.25),.2)
    for x,y,r in((-.6,4.6,.2),(3.9,4.2,-.3),(-2.6,5.6,.3),(.2,6.6,0),(4.6,6.2,-.2),(-4.3,7.2,.2),(2.9,7.6,0)):s.copy(rnd.choice(P),(x,y,f(x,y)-.03),(0,0,r),(1.1,)*3);s.point((x,y-1,f(x,y)+.45),13,(1,.6,.22),.12)
    c=[(-3.4,-8),(-1.6,-4),(-.2,-1),(.9,1.6),(1.2,3.8)];s.line([(x,y,f(x,y)-.17) for x,y in[(a[0]+(b[0]-a[0])*i/10,a[1]+(b[1]-a[1])*i/10) for a,b in zip(c,c[1:]) for i in range(11)]],.24,s.mat('#7f98bd',rough=.9))
    for x,y,b_,pl in((-2.0,-3.6,'#8b2fc9','#5d1f8f'),(-.95,-2.5,'#c8102e','#8a0b20'),(.05,-1.2,'#1f7a4d','#125233')): # traja králi s korunou, plášťom a darom
        z=f(x,y)+.03;v=2.0;osoba(s,(x,y,z),b_,v,math.pi-.45,False);s.cyl((x-.05,y-.1,z+.6),.44,1.05,s.mat(pl,rough=.6),.04,n=26,r2=.2);s.tor((x-.05,y-.1,z+1.14),.19,.06,s.mat('#f6f1e4',rough=.8));koruna(s,(x,y,z+1.86),1.75)
        s.box((x+.42,y+.1,z+.95),(.24,.2,.2),s.mat('#ffc23a',metal=.8,rough=.25,e=.2),.02);s.point((x+.5,y-.5,z+1.2),5,(1,.8,.45),.1)
    q=(1.9,9.5,9.3);st=s.mat('#fff2c4',e=6);s.sph(q,.2,st);[s.line([(q[0]-a*math.cos(t),q[1],q[2]-a*math.sin(t)),(q[0]+a*math.cos(t),q[1],q[2]+a*math.sin(t))],.028,st) for t,a in((0,.75),(math.pi/2,1.1),(.78,.42),(2.36,.42))];s.line([(q[0]+.1,q[1],q[2]+.05),(q[0]+1.3,q[1],q[2]+.55),(q[0]+2.8,q[1],q[2]+.85)],.05,s.mat('#ffdf8a',e=1.6),typ='NURBS')
    les(s,f,lambda x,y:y>8.6 or abs(x)>5.4 and y>-1.5,420,-15,15,-1.5,20,(1,1.9));hviezdy(s,150,17,21,8,18);s.cam((0,-14.4,5.8),(0,.6,2.5),41,shift=(0,.02));s.render('j2-kral-1',.6)
if W=='kral2':
    s=S('mesto');relief(s,he=.5,st=[(90,'#1c4a5c'),(400,'#235a6e'),(800,'#2d6b7d'),(1200,'#6b8a9a'),(1700,'#cfdbe6'),(2300,'#ffffff')]);D=DM()['kralovske']
    for n,(la,lo) in D:x,y=xy(la,lo);h=vyska(la,lo);s.cyl((x,y,h+.12),.012,.26,s.mat('#ffe2a0',e=.5),n=8);koruna(s,(x,y,h+.29),1.15);s.an(n,(x,y,h+.44))
    print(len(D));s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-12.4,13.2),(0,.1,0),45.5,shift=(0,.03));s.render('j2-kral-2',.45)
if W=='ped1':
    s=S('doplatky',bg=(.006,.016,.02));vecer(s,9,.4);s.area((0,-7,8),(0,1,1.4),5,620,(1,.94,.85),True);s.box((0,2.6,5),(16,.2,10.4),s.mat('#2a6b72',rough=.8));s.poly([(-9,-10),(9,-10),(9,2.6),(-9,2.6)],-.1,0,s.mat('#c79a68',rough=.6,coat=.2));b=s.mat('#f6faf8',rough=.5)
    s.cyl((0,-.6,.015),2.7,.03,s.mat('#3f9f8f',rough=.9),n=80);s.cyl((0,-.6,.02),2.2,.035,s.mat('#7fd0bd',rough=.9),n=80)
    s.box((-1.9,2.45,2.05),(.75,.06,4.0),s.mat('#fff1c9',rough=.7),.02) # meter na stene
    for i in range(18):s.box((-2.12+(.06 if i%3==0 else 0),2.41,.35+i*.2),(.3 if i%3==0 else .18,.02,.03),s.mat('#d0602e' if i%3==0 else '#5b6b74'))
    s.cyl((-1.72,2.38,3.55),.2,.04,s.mat('#ffb52e'),rot=(math.pi/2,0,0));s.box((1.6,2.44,3.1),(2.2,.06,1.5),s.mat('#bfe8ff',e=1.0));[s.box(p,d,b) for p,d in(((1.6,2.4,3.1),(.07,.06,1.5)),((1.6,2.4,3.1),(2.2,.06,.07)),((1.6,2.4,2.32),(2.45,.2,.1)),((1.6,2.4,3.88),(2.45,.1,.1)),((.45,2.4,3.1),(.1,.1,1.6)),((2.75,2.4,3.1),(.1,.1,1.6)))]
    s.box((1.6,1.5,.55),(2.6,1.1,.9),b,.05);s.box((1.6,1.5,1.05),(2.65,1.15,.14),s.mat('#3fb5a3',rough=.6),.05);osoba(s,(1.55,1.45,1.02),'#ffd23e',1.05,.2,False) # vyšetrovacie lôžko s najmenším
    m=s.mat('#b5793f',rough=.95);x=2.25;[s.sph((x+a,1.3+c,1.12+z),r,m,n=16) for a,c,z,r in((0,0,.16,.17),(0,-.03,.4,.13),(-.1,0,.52,.05),(.1,0,.52,.05),(-.16,-.05,.2,.07),(.16,-.05,.2,.07),(-.09,-.12,.06,.075),(.09,-.12,.06,.075))]
    osoba(s,(.35,.6,.03),'#ffffff',2.25,.5,False);s.line([(.18,.33,1.45),(.2,.16,1.15),(.38,.1,1.05),(.52,.18,1.2)],.03,s.mat('#22c48a',e=.6),typ='NURBS');s.cross((.2,.17,.8),.08,s.mat('#22c48a',e=1),h=.03,up=True)
    osoba(s,(-1.85,1.75,0),'#ff6a3c',1.55,.1,False);osoba(s,(-1.05,-.5,.03),'#8b5cf6',1.2,.4,False);osoba(s,(-2.6,.3,.03),'#1f7ae0',1.9,.6,False)
    for i,(x,y,c) in enumerate(((1.4,-1.5,'#c8102e'),(1.75,-1.45,'#ffb52e'),(1.57,-1.48,'#1f7ae0'))):s.box((x,y,.18 if i<2 else .48),(.3,.3,.3),s.mat(c,rough=.4),.03,rot=(0,0,.2*i))
    s.sph((-.2,-1.9,.24),.24,s.mat('#ff5f7a',rough=.35,coat=.6));s.cam((0,-12.2,5.0),(0,.3,1.9),46,shift=(0,.01));s.render('j2-ped-1',.4)
if W=='ped2':
    s=S('doplatky',**NOC);f=lambda x,y:max(0,y-5.5)**1.3*.25+.05*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#2d6b48');vecer(s,10,.8);s.area((-6,-10,8),(0,0,1),4,700,(1,.86,.64),True)
    A=[(-2.9,-3.4),(-1.0,-1.9),(1.0,-.4),(2.6,1.5)];c=[(-6,-5.6),*A,(3.4,4.5)];s.line([(x,y,f(x,y)-.36) for x,y in[(a[0]+(b[0]-a[0])*i/12,a[1]+(b[1]-a[1])*i/12) for a,b in zip(c,c[1:]) for i in range(13)]],.6,s.mat('#d8c398',rough=.9),typ='NURBS')
    C=('#ffd23e','#ff8a3c','#22c48a','#38a0ff')
    for i,((x,y),v,cc) in enumerate(zip(A,(.85,1.2,1.75,2.4),C)):
        s.cyl((x,y,.16),.72,.3,s.mat('#f4f7f6',rough=.4),.04);s.tor((x,y,.31),.66,.03,s.mat(cc,e=1.8));osoba(s,(x,y,.31),cc,v,.15,False);s.point((x,y-.9,1.0),8,(1,.85,.6),.2);s.an(f'v{i}',(x,y,.35+v));s.an(f'd{i}',(x,y-.7,.0))
    s.cross((3.75,3.6,3.0),.4,s.mat('#2dffa6',e=2.2),h=.12,up=True);P=domy(s)
    s.box((3.75,4.3,1.1),(2.4,1.3,2.2),s.mat('#eef5f1',rough=.7),.02);s.box((3.75,4.3,2.26),(2.6,1.5,.14),s.mat('#1f8f6d',rough=.5),.02);[s.box((3.75+q,3.63,1.4),(.36,.05,.45),s.mat('#ffd9a0',e=2)) for q in(-.7,0,.7)];s.box((3.75,3.63,.5),(.5,.05,.95),s.mat('#173b33'))
    for x,y,r in((-4.4,3.0,.3),(-2.2,4.3,.1),(-6,5.2,.3),(.2,5.8,0)):s.copy(rnd.choice(P),(x,y,f(x,y)),(0,0,r),(1.3,)*3);s.point((x,y-1.2,f(x,y)+.5),14,(1,.6,.22),.12)
    les(s,f,lambda x,y:y>7.2 or(x<-5 and y>-1.5 or x>5.6),380,-15,15,-2.5,19,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,20,8,17);s.cam((0,-14,6.8),(0,0,1.5),41,shift=(0,.0));s.render('j2-ped-2',.45)
if W=='nav1':
    s=S('fakticka',**STUDIO);studio(s,.8,660);la=s.mat('#7a5230',rough=.4,coat=.5);C=(('#ffc04d','#c98a1f'),('#5f8dff','#2f5bd8'),('#49d9b4','#23907a'))
    # tri cesty: poslanci, výbory, vláda; v strede podateľňa s návrhom
    for i,(x,y) in enumerate(((-2.75,.6),(0,2.6),(2.75,.6))):
        s.cyl((x,y,.08),1.35,.16,s.mat('#14233f',rough=.35,coat=.5),.03);s.tor((x,y,.16),1.32,.025,s.mat(C[i][0],e=1.4))
        if i==0:[osoba(s,(x+q,y+r,.16),c,1.35,.35+q*.2,False) for q,r,c in((-.65,.2,'#2f5bd8'),(0,.45,'#c8102e'),(.6,.15,'#8b5cf6'),(-.3,-.45,'#23b39a'),(.35,-.5,'#5a6f9c'))]
        elif i==1:
            s.cyl((x,y,.6),.62,.09,la,.02);s.cyl((x,y,.38),.09,.45,la,n=16)
            for k in range(7):a=2*math.pi*k/7+.3;osoba(s,(x+.95*math.cos(a),y+.95*math.sin(a),.16),('#2f5bd8','#5a6f9c','#e0457b')[k%3],1.1,a-math.pi/2,False)
        else:
            u=urad(s);u.location=(x,y+.25,.16);u.scale=(.78,)*3;osoba(s,(x-.55,y-.75,.16),'#3b4a6b',1.25,-.4,False);osoba(s,(x+.2,y-.85,.16),'#c8102e',1.25,-.3,False);s.point((x,y-1.2,1),18,(1,.75,.4),.2)
        d=(0-x,-2.4-y);L=math.hypot(*d);p0=(x+d[0]/L*1.45,y+d[1]/L*1.45);p1=(-d[0]/L*1.25,-2.4-d[1]/L*1.25);s.line([(p0[0],p0[1],.07),(p1[0],p1[1],.07)],.05,s.mat(C[i][0],e=1.6));q=s.cyl((p1[0],p1[1],.08),.17,.32,s.mat(C[i][0],e=1.6),n=20,r2=.01);q.rotation_euler=(0,math.pi/2,math.atan2(d[1],d[0]));s.an(f'n{i}',(x,y,2.35 if i!=2 else 2.95))
    s.box((0,-2.4,.4),(1.7,1.0,.8),la,.04);s.box((0,-2.4,.83),(1.85,1.12,.07),s.mat('#8d6238',rough=.4,coat=.5),.02);s.copy(spis(s,'#ffb52e',.7),(0,-2.35,1.55),(-.12,0,.0),(1.15,)*3);s.point((0,-3.6,2.0),16,(1,.85,.6),.3)
    s.cam((0,-14,8.0),(0,-.1,1.0),50,shift=(0,.0));s.render('j2-nav-1',.45)
if W=='nav2':
    s=S('fakticka',**{**R,**STUDIO});studio(s,.75,600);D=DM('-fakticka')['navrhy'];rnd.seed(5)
    a=[spoj(s,[s.box((0,0,0),(.62,.8,.05),s.mat('#e9effb',rough=.6),.004),s.box((0,-.401,0),(.6,.006,.02),s.mat(c,e=e))]) for c,e in(('#5f8dff',.4),('#ffc04d',.9))];pr=[spoj(s,[s.box((0,0,0),(.62,.8,.05),s.mat(c,rough=.5,e=.35),.004),s.box((0,-.401,0),(.6,.006,.02),s.mat(c,e=1.6))]) for c in('#2dd4a0','#2dd4a0')];schovaj(*a,*pr)
    # jeden list = jeden návrh, zelené vyšli v Zbierke
    for i,(n,X) in enumerate((('poslanci',-1.95),('vlada',1.95))):
        t,z=D[n];w=7;s.box((X,0,.05),(3.3,1.5,.1),s.mat('#14233f',rough=.35,coat=.5),.03)
        st=[t//4+(j<t%4) for j in range(4)];zv=z;H=0
        for j in range(4):
            zj=z//4+(j<z%4)
            for k in range(st[j]):s.copy(pr[0] if k<zj else a[i],(X+(j-1.5)*.78+rnd.uniform(-.02,.02),rnd.uniform(-.04,.04),.13+k*.0375),(0,0,rnd.uniform(-.05,.05)),(1,1,.75))
        H=.13+max(st)*.0375;s.an(n,(X,-.4,H));s.an(n+'_d',(X,-.9,0));print(n,t,z)
    osoba(s,(-.15,-1.9,0),'#1f7ae0',1.45,math.pi+.2,False);osoba(s,(.5,-1.8,0),'#c8102e',1.45,math.pi-.3,False)
    s.cam((0,-17.5,5.6),(0,0,2.3),35,shift=(0,.075));s.render('j2-nav-2',.45)
if W=='zs1':
    s=S('mesto',**R);relief(s,he=.5,st=TMA);D=DM()['skoly'];m=s.mat('#ffd27a',e=1.3);o0=s.sph((0,0,-60),.04,m,n=8)
    for la,lo in D['body']:x,y=xy(la,lo);s.copy(o0,(x,y,vyska(la,lo)+.04))
    print(len(D['body']),D['obci']);mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j2-zs-1',.6)
if W=='zs2':
    s=S('mesto',**R,**NOC);f=lambda x,y:max(0,y-6)**1.3*.25+.04*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#b9cfea');vecer(s,10,.7);s.area((-6,-11,8),(0,0,1.5),4,650,(1,.84,.62),True)
    b=s.mat('#f0c98a',rough=.75);t=s.mat('#8e3b2a',rough=.7);w=s.mat('#ffc870',e=2.6);bi=s.mat('#fff6e2',rough=.6);s.box((0,3,1.5),(7.2,1.8,3.0),b,.02);strecha(s,0,3,2.97,7.5,2.2,1.1,t,.08);strecha(s,0,3,3.06,7.4,2.1,1.1,s.mat('#eaf3ff',rough=.6),.07);stit(s,0,3,3,7.2,1.8,1.05,b)
    s.box((0,2.0,1.9),(1.9,.7,3.8),b,.02);strecha(s,0,2.0,3.77,2.1,1.0,.8,t,.08);s.cyl((0,1.62,3.2),.34,.06,s.mat('#fffbe8',e=1.4),rot=(math.pi/2,0,0),n=36);s.box((0,1.57,3.3),(.035,.02,.22),t);s.box((.08,1.57,3.2),(.18,.02,.035),t)
    for x in(-3.0,-2.25,-1.5,1.5,2.25,3.0):
        for z in(.95,2.1):s.box((x,2.07,z),(.5,.06,.75),bi);s.box((x,2.03,z),(.42,.04,.66),w);s.box((x,2.0,z),(.03,.03,.66),bi)
    s.box((0,1.62,.75),(.95,.06,1.5),s.mat('#4a2e1c',rough=.6));s.box((0,1.58,1.75),(1.2,.3,.08),bi);s.point((0,.9,1.4),45,(1,.75,.4),.2);[s.point((x,1.0,1.4),30,(1,.7,.35),.2) for x in(-2.4,2.4)]
    s.line([(x,y,f(x,y)-.14) for x,y in[(0,1.6),(0,-1),(-.4,-4),(.2,-8),(0,-12)]],.5,s.mat('#8fa9c9',rough=.9),typ='NURBS')
    for x,y,c,v,r in((-.5,-1.2,'#c8102e',1.35,'#ffb52e'),(.45,-.6,'#1f7ae0',1.3,'#23b39a'),(-.25,-3.0,'#ffb52e',1.45,'#8b5cf6'),(.75,-2.4,'#8b5cf6',1.35,'#ff6a3c'),(1.5,-1.3,'#23b39a',1.25,'#c8102e'),(-1.5,-1.9,'#ff6a3c',1.3,'#1f7ae0')): # deti s taškami idú do školy
        osoba(s,(x,y,.04),c,v,math.pi+rnd.uniform(-.25,.25));s.box((x,y-.24*v,.52*v),(.3*v,.16*v,.36*v),s.mat(r,rough=.55),.04);s.box((x,y-.33*v,.45*v),(.18*v,.03,.12*v),s.mat('#fff6e2'),.01)
    les(s,f,lambda x,y:y>6.4 or abs(x)>5 and y>-2,440,-16,16,-3,20,(1,2.0))
    for _ in range(260):s.sph((rnd.uniform(-6,6),rnd.uniform(-7,3),rnd.uniform(.3,10)),rnd.uniform(.012,.028),s.mat('#ffffff',e=.8),n=6)
    hviezdy(s,130,17,20,8,18);s.cam((0,-16.5,5.2),(0,.3,2.0),35,shift=(0,.01));s.render('j2-zs-2',.5)
def letak(s,zvyrazni=None,k=1):
    """Písomná informácia: šesť skladaných strán s obrázkom každej časti"""
    pa=s.mat('#fdf8ea',rough=.7);pb=s.mat('#efe7d2',rough=.7);tx=s.mat('#6b7680',rough=.8);C=('#22c48a','#ff8a3c','#38a0ff','#e0457b','#8b5cf6','#18a7b8');w=1.28
    for i in range(6):
        X=(i-2.5)*w*.965;an=.26*(1 if i%2 else -1);L=zvyrazni in(None,i);o=[s.box((0,0,1.35),(w,.025,2.7),(pa if i%2 else pb),0),s.box((0,-.02,2.42),(w*.8,.012,.3),s.mat(C[i],e=.35 if L else .05,rough=.5))]
        for j in range(8):o.append(s.box((-(.08 if j%4==3 else 0),-.02,1.98-j*.21),(w*.76-(.16 if j%4==3 else 0),.012,.055),tx))
        if zvyrazni==i:o.append(s.box((0,.03,1.35),(w*1.06,.02,2.84),s.mat(C[i],e=2.2)))
        e=spoj(s,o);e.location=(X,0,.12);e.rotation_euler=(-.06,0,an);s.an(f'c{i}',(X,-.1,2.55));s.an(f'd{i}',(X,-.1,.1))
if W=='letak1':
    s=S('doplatky',**R,**STUDIO);studio(s,.75,620);letak(s);b=balik(s,'#22c48a');s.copy(b,(-3.0,-1.5,.32),(0,0,.35),(1.15,)*3);osoba(s,(-1.6,-1.7,0),'#c8102e',1.75,math.pi+.25,False);osoba(s,(1.9,-1.6,0),'#1f7ae0',1.7,math.pi-.2,False)
    s.cyl((3.2,-1.5,.25),.17,.5,s.mat('#bfe6ff',rough=.05,alpha=.4,coat=1),n=28);s.cam((0,-17,5.0),(0,0,1.4),35,shift=(0,-.063));s.render('j2-letak-1',.4)
if W=='letak2':
    s=S('doplatky',**STUDIO);studio(s,.75,640);bi=s.mat('#f4f7f6',rough=.4)
    for i,(x,c) in enumerate(((-2.65,'#ff8a3c'),(0,'#38a0ff'),(2.65,'#8b5cf6'))):
        s.cyl((x,0,.3),1.15,.6,s.mat('#132a2c',rough=.3,coat=.6),.04);s.tor((x,0,.6),1.1,.03,s.mat(c,e=1.8));s.an(f'p{i}',(x,-1.1,.0));s.an(f'h{i}',(x,0,2.9))
    # krígeľ piva a auto (časť 2)
    x=-3.05;s.cyl((x,.1,1.12),.33,1.0,s.mat('#f0a21c',rough=.15,coat=1,e=.35),.04,n=48);s.cyl((x,.1,.66),.38,.1,s.mat('#e8f4ff',rough=.1,coat=1),.03,n=48);s.tor((x+.38,.05,1.12),.24,.055,s.mat('#e8f4ff',rough=.1,coat=1),(math.pi/2,0,0))
    pe=s.mat('#fff8e8',rough=.8,e=.2);[s.sph((x+.2*math.cos(t),.1+.2*math.sin(t),1.68),.17,pe,n=20) for t in np.linspace(0,6.28,8)[:7]];s.sph((x,.1,1.76),.2,pe,n=20);[s.box((x+.33*math.sin(t)*.98,.1-.33*math.cos(t)*.98,1.12),(.03,.03,.8),s.mat('#ffd27a',e=.5),.01) for t in(-.8,-.4,0,.4,.8)]
    a=s.mat('#ff8a3c',rough=.25,coat=1);X=-2.2;s.box((X,-.35,.92),(1.05,.5,.28),a,.08);s.box((X-.05,-.35,1.16),(.6,.44,.28),a,.08);s.box((X-.05,-.58,1.17),(.48,.03,.17),s.mat('#bfe8ff',e=.5));[s.cyl((X+q,-.6,.76),.14,.08,s.mat('#14181f'),.02,(math.pi/2,0,0),24) for q in(-.32,.32)];s.sph((X+.53,-.47,.95),.05,s.mat('#fff2c0',e=4),n=10)
    # dávkovač s vynechaným okienkom (časť 3)
    s.box((0,0,1.35),(1.75,.35,1.35),s.mat('#d7ecff',rough=.35),.06)
    for i in range(6):
        c,r=i%3,i//3;p=(-.52+c*.52,-.19,1.65-r*.58);s.box(p,(.42,.05,.44),s.mat('#5fb0ff' if i!=4 else '#ffffff',rough=.4,e=.15 if i!=4 else .5),.03)
        if i!=4:s.cyl((p[0],-.24,p[2]),.12,.07,s.mat('#ffffff',rough=.3),.03,(math.pi/2,0,0),24)
    s.tor((0,-.26,1.07),.29,.028,s.mat('#ff5a4a',e=2),(math.pi/2,0,0))
    # chladnička a škatuľka (časť 5)
    X=2.35;s.box((X,.1,1.55),(1.0,.8,1.9),bi,.08);s.box((X,-.31,2.12),(.92,.04,.66),s.mat('#dfe9ee',rough=.3),.03);s.box((X,-.31,1.2),(.92,.04,1.1),s.mat('#dfe9ee',rough=.3),.03);[s.box((X-.36,-.36,z),(.05,.05,.32),s.mat('#8a98a5',metal=.8)) for z in(2.05,1.45)];[s.line([(X+.18+.2*math.cos(t),-.34,2.15+.2*math.sin(t)),(X+.18-.2*math.cos(t),-.34,2.15-.2*math.sin(t))],.02,s.mat('#38c8ff',e=1.4)) for t in(math.pi/2,math.pi/6,-math.pi/6)];b=balik(s,'#8b5cf6');s.copy(b,(3.2,-.45,.82),(0,0,-.35),(.7,)*3)
    s.cam((0,-14,5.6),(0,0,1.45),47,shift=(0,.0));s.render('j2-letak-2',.45)
def hodiny(s,p,R_,h,m,ram='#ffc04d'):
    s.cyl(p,R_*1.08,.2,s.mat('#7a5230',rough=.35,coat=.6),.04,(math.pi/2,0,0),80);x,y,z=p;y-=.11;s.cyl((x,y,z),R_*.96,.05,s.mat('#fffaf0',rough=.6,e=.35),0,(math.pi/2,0,0),80);s.tor((x,y-.02,z),R_,.05,s.mat(ram,metal=.6,rough=.25,e=.3),(math.pi/2,0,0));d=s.mat('#1b2744',rough=.5)
    for i in range(60):
        a=i*math.pi/30;l=.16 if i%5==0 else .06;q=s.box((x+math.sin(a)*R_*.86,y-.04,z+math.cos(a)*R_*.86),(.055 if i%5==0 else .02,.02,l*R_*.8),d);q.rotation_euler=(0,a,0)
    for a,l,w_,c in((h/12*2*math.pi+m/60*math.pi/6,.5,.1,d),(m/30*math.pi,.76,.06,d)):q=s.box((x+math.sin(a)*R_*l/2,y-.07,z+math.cos(a)*R_*l/2),(w_*R_*.7,.03,l*R_),c,.01);q.rotation_euler=(0,a,0)
    s.cyl((x,y-.09,z),.07*R_,.05,s.mat('#d0202e',e=.4),0,(math.pi/2,0,0),24)
if W=='hod1':
    s=S('fakticka',**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.55,9);s.area((0,-9,8),(0,0,1.5),4,640,(1,.92,.8),True);s.box((0,4.6,4),(13,.3,9),s.mat('#16264a',rough=.6));la=s.mat('#7a5230',rough=.4,coat=.5);la2=s.mat('#8d6238',rough=.4,coat=.5)
    for i in range(-6,7):s.box((i*1.0,4.42,4),(.07,.06,9),s.mat('#223a70',rough=.5))
    hodiny(s,(0,4.2,4.75),1.15,14,0);s.point((0,2.8,4.9),30,(1,.8,.5),.3);s.box((0,3.3,.55),(7.4,.9,1.1),la,.03);s.box((0,3.3,1.14),(7.6,1.05,.08),la2,.02) # lavica vlády
    for i,c in enumerate(('#3b4a6b','#c8102e','#23365e','#5a6f9c','#e0457b','#2f5bd8')):osoba(s,(-2.9+i*1.16,3.85,.1),c,1.75,0,False);s.box((-2.9+i*1.16,3.1,1.2),(.4,.3,.02),s.mat('#f4f7ff'));s.line([(-2.65+i*1.16,3.0,1.18),(-2.7+i*1.16,2.9,1.5)],.012,s.mat('#d5dbe3',metal=.8))
    s.cyl((0,-.6,.06),1.7,.12,s.mat('#22365f',rough=.3,coat=.5),.04);s.tor((0,-.6,.12),1.67,.02,s.mat('#5f8dff',e=1.4));s.box((0,-.1,.65),(1.0,.6,1.1),la,.03);s.box((0,-.1,1.22),(1.15,.72,.07),la2,.02);osoba(s,(0,-.95,.12),'#1f7ae0',2.2,math.pi,False);s.line([(.25,.0,1.24),(.2,-.15,1.7)],.018,s.mat('#d5dbe3',metal=.8));s.sph((.2,-.16,1.73),.06,s.mat('#14181f'),n=14)
    o=spoj(s,[s.tor((0,0,.3),.2,.06,s.mat('#ffc04d',e=1.4),(math.pi/2,0,0)),s.box((0,0,-.02),(.11,.11,.2),s.mat('#ffc04d',e=1.4)),s.sph((0,0,-.25),.08,s.mat('#ffc04d',e=1.4))]) if 0 else None
    s.cam((0,-12.8,5.6),(0,.8,2.6),44,shift=(0,.035));s.render('j2-hod-1',.45)
if W=='hod2':
    s=S('fakticka',**STUDIO);studio(s,.8,640);dr=s.mat('#8d6238',rough=.35,coat=.6);g=s.mat('#cfe6ff',rough=.04,alpha=.2,coat=1)
    for i,(x,k,c,pl) in enumerate(((-1.6,1.35,'#5f8dff',.55),(1.95,.85,'#ffc04d',.5))): # presýpacie hodiny: 5 a 2 minúty
        pi=s.mat(c,rough=.7,e=.9)
        for z in(.08,3.0):s.cyl((x,0,z*k),1.0*k,.16*k,dr,.03)
        for a in range(3):q=a*2*math.pi/3+.5;s.cyl((x+.85*k*math.cos(q),.85*k*math.sin(q),1.54*k),.06*k,2.9*k,dr,n=16)
        s.cyl((x,0,.85*k),.68*k,1.36*k,g,0,n=48,r2=.07*k);s.cyl((x,0,2.23*k),.07*k,1.36*k,g,0,n=48,r2=.68*k);s.cyl((x,0,.17*k+.28*k),.64*k,.55*k,pi,0,n=48,r2=.2*k);s.cyl((x,0,2.05*k),.08*k,.8*k,pi,0,n=40,r2=.42*k);s.cyl((x,0,1.2*k),.02*k,1.1*k,pi,n=10);s.an(f'h{i}',(x,0,3.15*k));s.an(f'd{i}',(x,-1.0*k,0));s.point((x,-1.2,1.5*k),10,(.7,.85,1),.3)
    osoba(s,(-3.2,-1.4,0),'#3b4a6b',1.7,.6,False);osoba(s,(3.35,-1.4,0),'#1f7ae0',1.7,-.6,False);s.cam((0,-14.5,5.2),(0,0,2.0),48,shift=(0,.0));s.render('j2-hod-2',.45)
if W=='roz1':
    s=S('mesto',**STUDIO);studio(s,.85,700);D=DM()['rozloha'][:6];q=.112;tr=[strom(s,0,z) for z in('#2f7d45','#27693f','#3b8f4a')];P=domy(s);b=s.mat('#dfe6f2',rough=.5);w=s.mat('#ffca70',e=2.4);schovaj(*tr)
    vz=[]
    for h_ in(.7,1.05,.5,.85):
        o=[s.box((0,0,h_/2),(.26,.26,h_),b,.01)]+[s.box((d,-.135,.12+k*.15),(.06,.01,.07),w) for k in range(int(h_/.15)-1) for d in(-.06,.06)];vz.append(spoj(s,o))
    schovaj(*vz);PO=[(-2.35,2.3),(.75,2.3),(-2.55,-.65),(0.05,-.75),(2.5,-.6),(3.2,2.35)];PO=[(-2.35,2.4),(.05,2.4),(2.25,2.2),(-2.3,-1.45),(-.15,-1.55),(1.75,-1.65)]
    for i,((n,ha),(X,Y)) in enumerate(zip(D,PO)):
        a=math.sqrt(ha/100)*q;hory=n not in('Bratislava','Košice');s.box((X,Y,.1),(a,a,.2),s.mat('#2f6b45' if hory else '#47606f',rough=.85),.03);s.box((X,Y,-.02),(a+.08,a+.08,.08),s.mat('#ffc04d' if i==0 else '#7eeaff',e=.7),.02)
        if hory:
            for _ in range(int(a*a*13)):x,y=X+rnd.uniform(-.46,.46)*a,Y+rnd.uniform(-.46,.46)*a;s.copy(rnd.choice(tr),(x,y,.18),(0,0,rnd.uniform(0,6)),(rnd.uniform(.38,.6),)*3) if n!='Vysoké Tatry' or y<Y else None
            if n=='Vysoké Tatry':
                for dx,dy,h_ in((-.6,.45,1.5),(0,.6,2.0),(.6,.42,1.6),(-.25,.2,1.1),(.35,.12,1.2)):s.cyl((X+dx,Y+dy,.2+h_/2),.55,h_,s.mat('#6d8596',rough=.85),n=6,r2=.01);s.cyl((X+dx,Y+dy,.2+h_*.8),.225,h_*.42,s.mat('#f2f7ff',rough=.7),n=6,r2=.01)
        else:
            for _ in range(46 if i==0 else 26):x,y=X+rnd.uniform(-.42,.42)*a,Y+rnd.uniform(-.42,.42)*a;s.copy(rnd.choice(vz),(x,y,.2),(0,0,rnd.choice((0,.1,-.1))),(rnd.uniform(.6,.95),)*3)
        s.copy(P[0],(X+a*.3,Y-a*.38,.2),None,(.34,)*3) if hory else None;s.an(n,(X,Y-a/2,.05));print(n,ha)
    s.cam((0,-13.4,11.5),(0,.35,.3),58,shift=(0,.0));s.render('j2-roz-1',.4)
if W=='roz2':
    s=S('mesto',**NOC);D=dict(DM()['rozloha']);n,ha=DM()['rozlohaMin'];vecer(s,10,.8);s.floor(-.06,(.006,.011,.026),.4);s.area((-6,-10,9),(0,0,0),4,750,(1,.86,.64),True);A=6.4;a=A*math.sqrt(ha/D['Bratislava']);print(n,ha,a) # rovnaká mierka
    s.box((0,1.2,.1),(A,A,.2),s.mat('#3f5a66',rough=.8),.03);s.line([(-A/2,1.2-A/2,.22),(A/2,1.2-A/2,.22),(A/2,1.2+A/2,.22),(-A/2,1.2+A/2,.22)],.03,s.mat('#7eeaff',e=1),True);b=[s.mat(c,rough=.5) for c in('#dfe6f2','#c3d0e4','#f0dcbc')];w=s.mat('#ffca70',e=2.2);vz=[]
    for h_ in(.35,.6,.9,1.3,.45,.7):
        o=[s.box((0,0,h_/2),(.3,.3,h_),rnd.choice(b),.01)]+[s.box((d,-.155,.12+k*.15),(.07,.01,.07),w) for k in range(max(1,int(h_/.15)-1)) for d in(-.07,.07)];vz.append(spoj(s,o))
    schovaj(*vz)
    re_=lambda x:1.35+.55*math.sin(x*.9);s.poly([(x,re_(x)-.33) for x in np.linspace(-A/2,A/2,30)]+[(x,re_(x)+.33) for x in np.linspace(A/2,-A/2,30)],.12,.225,s.mat('#2f9fe0',rough=.08,coat=1,e=.2)) # rieka
    for x in(-1.6,1.3):s.box((x,re_(x),.36),(.2,1.0,.06),s.mat('#e9edf4',rough=.4),.02)
    for i in range(17):
        for j in range(17):
            x,y=-A/2+.28+i*.365,1.2-A/2+.28+j*.365
            if abs(y-re_(x))>.55 and rnd.random()<.74 and math.hypot(x+.9,y-2.7)>.8:s.copy(rnd.choice(vz),(x+rnd.uniform(-.04,.04),y+rnd.uniform(-.04,.04),.2),None,(rnd.uniform(.7,.95),)*3)
    s.cyl((-.9,2.7,.4),.75,.45,s.mat('#3a7d44',rough=.9),.15);s.box((-.9,2.7,.95),(.72,.6,.6),s.mat('#fff6e2',rough=.6),.01);[s.box((-.9+q,2.7+r,1.05),(.2,.2,.85),s.mat('#fff6e2',rough=.6)) or s.cyl((-.9+q,2.7+r,1.6),.17,.3,s.mat('#a8432f',rough=.6),n=4,r2=.01) for q in(-.36,.36) for r in(-.3,.3)]
    X,Y=0,-3.2;s.box((X,Y,.1),(a,a,.2),s.mat('#57d06f',rough=.6,e=.5),.01);s.sph((X,Y,.34),.055,s.mat('#ffb52e',e=2.5));s.tor((X,Y,.02),.5,.025,s.mat('#ffc04d',e=2.2));s.point((X,Y-.5,.8),8,(1,.8,.4),.1);s.an('mala',(X,Y,.1));s.an('velka',(0,1.2+A/2,1.0));s.cam((0,-13.4,11),(0,.3,.3),50,shift=(0,.0));s.render('j2-roz-2',.45)
if W=='lekpost':
    s=S('doplatky',bg=(.006,.016,.02));vecer(s,9,.4);s.area((0,-7,8),(0,1,1.4),5,600,(1,.94,.85),True);s.box((0,2.6,5),(16,.2,10.4),s.mat('#25586a',rough=.8));s.poly([(-9,-10),(9,-10),(9,2.6),(-9,2.6)],-.1,0,s.mat('#5f6f7c',rough=.4,coat=.3));b=s.mat('#f6faf8',rough=.5);z=s.mat('#2dffa6',e=1.6)
    s.box((2.3,2.45,1.45),(1.5,.1,2.9),b,.02);s.box((2.3,2.39,1.42),(1.3,.06,2.75),s.mat('#7fd8c0',e=.35),.01);s.sph((1.82,2.32,1.4),.07,s.mat('#d5dbe3',metal=.9),n=14);s.box((2.3,2.4,3.25),(1.5,.08,.36),z,.03);osoba(s,(1.15,1.9,0),'#ffffff',2.25,.25,False);s.line([(.98,1.62,1.45),(1.0,1.45,1.15),(1.18,1.4,1.05),(1.32,1.48,1.2)],.03,s.mat('#22c48a',e=.6),typ='NURBS')
    s.box((-1.7,2.42,3.0),(2.4,.08,1.5),b,.03);s.cross((-2.35,2.36,3.0),.32,s.mat('#22c48a',e=1),h=.05,up=True);[s.box((-1.25,2.36,3.35-i*.23),(1.1-(.3 if i==3 else 0),.03,.07),s.mat('#8a979d')) for i in range(4)]
    C=['#c8102e','#1f7ae0','#ffb52e','#8b5cf6','#23b39a'];st=s.mat('#ff8a3c',rough=.45);no=s.mat('#2a3640',metal=.6)
    for i in range(5): # čakáreň
        x=-3.2+i*.88;y=1.35;s.box((x,y,.62),(.72,.6,.1),st,.04);s.box((x,y+.3,1.05),(.72,.09,.8),st,.04);s.box((x,y,.3),(.08,.5,.6),no)
        if i!=3:osoba(s,(x,y-.05,.33),C[i],1.5,rnd.uniform(-.2,.2),i%2==0)
    osoba(s,(-1.9,-1.2,0),'#ff6a3c',1.0,.9,False);osoba(s,(2.95,-.6,0),'#8b5cf6',1.9,-.8);s.sph((-1.25,-1.6,.17),.17,s.mat('#38a0ff',rough=.3,coat=.6))
    s.cyl((3.75,1.9,.3),.32,.6,b,.03);[s.sph((3.75+rnd.uniform(-.3,.3),1.9+rnd.uniform(-.2,.2),.8+rnd.uniform(0,.8)),.26,s.mat(rnd.choice(('#2f8f4e','#3ba35c')),rough=.8),(1,.8,1.2),14) for _ in range(8)]
    s.cam((0,-12.4,4.9),(0,.3,2.0),46,shift=(0,.01));s.render('j2-lek-1',.4)
if W=='lekmapa':
    s=S('doplatky',**R);relief(s,he=.5,st=TZ);D=DM('-doplatky')['ambulancie'];m=s.mat('#2dffa6',e=1.2);o0=s.sph((0,0,-60),.043,m,n=10)
    for g_ in D['body']:x,y=xy(*g_);a,r=rnd.uniform(0,6.28),rnd.uniform(0,.02);s.copy(o0,(x+r*math.cos(a),y+r*math.sin(a),vyska(*g_)+.04+.03*rnd.random()))
    print(len(D['body']));mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j2-lekmapa-1',.6)
def dav(s,n,X,Y,w,f,v=.8,dx=.42,dy=.5,z=.2):
    r=-(-n//w)
    for i in range(n):
        a,b=i%w,i//w;q=min(w,n-b*w);osoba(s,(X+(a-(q-1)/2)*dx+rnd.uniform(-.03,.03),Y-b*dy+rnd.uniform(-.03,.03),z),f(i),v,rnd.uniform(-.35,.35),False)
def mestecko(s,X,Y,velke):
    if velke:
        b=[s.mat(c,rough=.5) for c in('#dfe6f2','#c3d0e4','#f0dcbc')];w=s.mat('#ffca70',e=2.4)
        for i,h_ in enumerate((1.3,2.1,1.6,2.5,1.2,1.8)):x=X-1.75+i*.7;s.box((x,Y+(i%2)*.3,.2+h_/2),(.55,.5,h_),b[i%3],.01);[s.box((x+d,Y+(i%2)*.3-.26,.45+k*.28),(.13,.02,.15),w) for k in range(int(h_/.28)-1) for d in(-.13,.13)]
    else:
        P=domy(s);[s.copy(P[i],(X-1.5+i*1.0+(.0 if i<2 else .1),Y+(i%2)*.25,.2),(0,0,(.15,-.1,.1,-.15)[i]),(.95,)*3) for i in range(4)];t=strom(s,0,'#2f7d45');schovaj(t);[s.copy(t,(X+q,Y+.6,.18),None,(1.1,)*3) for q in(-2.0,-1.0,.05,1.1,2.0)]
    s.point((X,Y-.8,.9),20,(1,.65,.28),.2)
if W in('byd1','byd2'):
    s=S('fakticka',**NOC);vecer(s,10,.75);s.area((0,-10,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.5);D=DM('-fakticka')['byvanie'];C=['#2f5bd8','#5a6f9c','#3b4a6b','#7a88a8','#41618f'];C2=['#c8102e','#ffb52e','#23b39a','#ff6a3c','#8b5cf6','#1f7ae0']
    a,b=(D['mesta'],D['obce']) if W=='byd1' else(D['obyvMesta'],100-D['obyvMesta']);print(a,b)
    for X,n,vel,k in((-2.45,a,True,'mesto'),(2.45,b,False,'obec')):
        trava(s,X,0,4.5,7.2,'#46586a' if vel else '#2f6b45');mestecko(s,X,2.85,vel);w=11 if W=='byd1' else 9;f=(lambda i:C[(i*7)%5]) if W=='byd1' else(lambda i:C2[(i*5+i//9)%6]);dav(s,n,X,1.75,w,f,.78 if W=='byd1' else .9,.385 if W=='byd1' else .47,.47 if W=='byd1' else .62);s.an(k,(X,-3.6,.1))
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.6,11.6),(0,-.0,.3),45.5,shift=(0,.0));s.render(f'j2-{W[:3]}-{W[3]}',.45)
def nemocnica(s,c='#22c48a',p=3,w_=1.0):
    b=s.mat('#f2f7f6',rough=.6);w=s.mat('#ffd48a',e=2.0);z=s.mat(c,e=1.6);h=.34*p;o=[s.box((0,0,h/2),(w_,.55,h),b,.01),s.box((0,0,h+.03),(w_+.06,.6,.06),s.mat(c,rough=.5),.01)]
    n=max(2,round(w_/.24))
    for k in range(p):o+=[s.box((-w_/2+(i+.5)*w_/n,-.28,.2+k*.34),(.12,.02,.16),w) for i in range(n) if not(k==0 and i==n//2)]
    o+=[s.box((0,-.02,h+.24),(.1,.09,.32),z),s.box((0,-.02,h+.24),(.32,.09,.1),z),s.box((-w_/2+(n//2+.5)*w_/n,-.28,.13),(.14,.03,.26),s.mat('#1d4a41'))];e=spoj(s,o);schovaj(e);return e
if W=='nem1':
    s=S('doplatky',**R,**NOC);vecer(s,10,.75);s.area((0,-11,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);D=DM('-doplatky')['siet'];t=strom(s,0,'#2f7d45');schovaj(t)
    for i,((n,p),(X,Y)) in enumerate(zip(D,((-1.98,2.3),(1.98,2.3),(-1.98,-2.2),(1.98,-2.2)))):
        q=nemocnica(s,('#38c8ff','#2dffa6','#c08bff','#ffb52e')[i],(1,2,2,1)[i],(.8,.95,.8,.8)[i]);trava(s,X,Y,3.7,3.2);w=6 if p>20 else 5;r=-(-p//w);v=.6 if p>20 else .66;print(n,p)
        for j in range(p):a,b=j%w,j//w;m=min(w,p-b*w);s.copy(q,(X+(a-(m-1)/2)*(3.45/w),Y+1.15-b*(2.6/max(1,r-1 or 1)) if r>1 else Y,.2),(0,0,0),(v,)*3)
        s.an(f'n{i}',(X,Y-1.65,.1));s.point((X,Y-1.9,1.2),10,(1,.8,.5),.3)
    hviezdy(s,110,14,16,6,14);s.cam((0,-15.5,13.8),(0,-.1,.2),33,shift=(0,.038));s.render('j2-nem-1',.45)
if W=='nem2':
    s=S('doplatky',**NOC);f=lambda x,y:max(0,y-9)**1.3*.25+.03*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-10,24,'#2b6446');vecer(s,10,.85);s.area((-6,-10,9),(0,0,1),4,800,(1,.86,.64),True);A=[(-2.2,-2.4),(1.9,-.2),(-1.9,2.7),(2.1,6.3)];c=[(.6,-9),(.2,-5),(-.6,-2.8),(.7,-.6),(-.1,2.2),(.6,4.8),(.7,7.5)]
    P=[(a[0]+(b[0]-a[0])*i/12,a[1]+(b[1]-a[1])*i/12) for a,b in zip(c,c[1:]) for i in range(13)];s.line([(x,y,f(x,y)-.32) for x,y in P],.42,s.mat('#3b4758',rough=.8),typ='NURBS')
    for j in range(2,len(P)-3,4):s.box((P[j][0],P[j][1],.115),(.05,.3,.01),s.mat('#ffffff',e=.5),rot=(0,0,-math.atan2(P[j+1][0]-P[j-1][0],P[j+1][1]-P[j-1][1])))
    for i,((x,y),p,w_,k,cc) in enumerate(zip(A,(2,3,4,6),(1.0,1.25,1.5,1.7),(1.15,1.2,1.25,1.35),('#38c8ff','#2dffa6','#ffb52e','#ff6a5a'))):q=nemocnica(s,cc,p,w_);s.copy(q,(x,y,f(x,y)),(0,0,.25 if x<0 else -.25),(k,)*3);s.point((x,y-1,1),16,(1,.8,.5),.2);s.an(f'n{i}',(x,y,f(x,y)+(p*.34+.45)*k))
    X,Y=.25,-4.6;b=s.mat('#fbfdfc',rough=.3,coat=.6);s.box((X,Y,.55),(.62,1.3,.62),b,.08,rot=(0,0,.15));s.box((X+.02,Y-.2,.42),(.65,1.0,.12),s.mat('#ffd23e',e=.4),.01,rot=(0,0,.15));s.box((X-.1,Y+.72,.4),(.6,.3,.38),b,.08,rot=(0,0,.15));s.box((X,Y,.92),(.5,.14,.1),s.mat('#2f7fff',e=5),.03,rot=(0,0,.15));s.point((X,Y,1.3),25,(.2,.45,1),.1);s.cross((X+.1,Y-.665,.68),.13,s.mat('#d0202e',e=.8),h=.03,rot=(0,0,.15),up=True);[s.cyl((X+q,Y+r,.2),.16,.1,s.mat('#14181f'),.02,(0,math.pi/2,.15),22) for q in(-.3,.3) for r in(-.4,.42)]
    les(s,f,lambda x,y:abs(x)>3.7 and y>-4 or y>9,460,-15,15,-4,22,(1,1.8),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,23,9,18);s.cam((0,-14.5,8.6),(0,.9,1.4),41,shift=(0,.0));s.render('j2-nem-2',.5)
if W=='proti1':
    s=S('fakticka',**R,**STUDIO);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,2,.5),5,620,(1,.93,.82),True);G1=['#23b39a','#2dc58f','#1f9f86','#38cfa0'];snemovna(s,lambda i:G1[(i*7)%4]);g=s.mat('#2dffa6',e=2.4)
    for a,x,y,rad in polkruh():s.box((x*(1-.1/max(.5,math.hypot(x,y))),y*(1-.1/math.hypot(x,y))-.02,.16+rad*.16+.62),(.1,.03,.1),g,.01)
    for x in(-3.6,3.6):s.point((x,4.6,3.4),50,(.3,1,.7),.4)
    s.cam((0,-13.5,11),(0,2.1,.6),38,shift=(0,.05));s.render('j2-proti-1',.5)
if W=='proti2':
    s=S('fakticka',**STUDIO);studio(s,.8,680);p=round(DM('-fakticka')['bezProti']['podiel']);print(p);a=spis(s,'#2dffa6',1.2);b=spoj(s,[s.box((0,0,0),(.78,.16,1.05),s.mat('#5b6b8c',rough=.6),.015),s.box((0,-.085,.34),(.5,.012,.08),s.mat('#3b4a6b')),*[s.box((0,-.085,.16-j*.13),(.56,.012,.04),s.mat('#44557a')) for j in range(4)]]);schovaj(b);g=s.mat('#2dffa6',e=1.8)
    for i in range(100):
        r,c=divmod(i,10);x,z=(c-4.5)*.62,6.0-r*.66 if 0 else 0;y=3.6-r*.86;j=i<p;s.copy(a if j else b,(x*1.12,y,.38+(.12 if j else 0)),(-.35,0,rnd.uniform(-.05,.05)),(.62,)*3)
        if j:s.cyl((x*1.12,y,.02),.27,.03,g,n=24)
    s.cam((0,-13,11.2),(0,-.35,.2),45,shift=(0,.0));s.render('j2-proti-2',.4)
if W=='naj1':
    s=S('mesto',**R,**NOC);f=lambda x,y:max(0,y-9)**1.35*.35*(1+.2*math.sin(x*.6))+.03*math.sin(x)*math.cos(y);krajina(s,f,-18,18,-16,26,'#3f7a48');vecer(s,10,.85);s.area((-7,-10,8),(0,0,1),4,750,(1,.84,.6),True)
    re_=lambda x:-1.9+.45*math.sin(x*.7);s.poly([(x,re_(x)-.75) for x in np.linspace(-14,14,60)]+[(x,re_(x)+.75) for x in np.linspace(14,-14,60)],-.1,.07,s.mat('#2f8fd0',rough=.06,coat=1,e=.12));P=domy(s);k=kostol(s,False);k.location=(1.6,4.0,.05);k.scale=(1.25,)*3;s.point((1.1,2.5,1.2),40,(1,.65,.28),.2);b=[s.mat(c,rough=.5) for c in('#dfe6f2','#c3d0e4')];w=s.mat('#ffca70',e=2.4)
    for i,(x,y,h_) in enumerate(((-3.4,4.8,2.4),(-2.5,5.4,3.0),(4.4,5.2,2.2),(-.9,5.6,1.8))):s.box((x,y,h_/2),(.8,.7,h_),b[i%2],.01);[s.box((x+d,y-.36,.35+q*.34),(.18,.02,.2),w) for q in range(int(h_/.34)-1) for d in(-.2,.2)]
    for x,y,r in((-4.4,2.4,.2),(-2.9,1.6,.05),(-1.4,2.6,-.1),(-.1,1.4,.1),(3.2,1.9,-.15),(4.6,2.9,-.3),(-5.6,4.0,.3),(.2,3.5,0)):s.copy(rnd.choice(P),(x,y,.03),(0,0,r),(1.15,)*3);s.point((x,y-1.0,.45),12,(1,.6,.22),.12)
    br=s.mat('#8d6238',rough=.6);s.poly([(-.62,0),(-.42,.22),(.52,.22),(.82,0),(.5,-.22),(-.42,-.22)],.1,.32,br,.02).location.x=-1.6;s.sc.collection.objects;q=bpy.context.object
    for x,y,c in((2.0,.0,'#c8102e'),(2.7,.1,'#1f7ae0'),(-3.2,.1,'#ffb52e')):osoba(s,(x,y,.05),c,1.25,rnd.uniform(-.4,.4),False)
    for o in bpy.data.objects: 
        if o.name.startswith('p') and o.type=='CURVE' and abs(o.location.x+1.6)<.01:o.location.y=re_(-1.6)-.1
    osoba(s,(-1.6,re_(-1.6)-.1,.3),'#23b39a',1.1,.4,False);s.line([(-1.4,re_(-1.6)-.3,.95),(-.9,re_(-1.6)-.7,1.35),(-.4,re_(-1.6)-1.0,1.2),(-.38,re_(-1.6)-1.0,.1)],.012,s.mat('#e8eef5'))
    t=strom(s,0,'#3b8f4a');schovaj(t)
    for _ in range(60):x,y=rnd.uniform(-9,9),rnd.uniform(-.7,9);(abs(x)>5.6 or y>6.8) and s.copy(t,(x,y,f(x,y)),None,(rnd.uniform(.9,1.6),)*3)
    les(s,f,lambda x,y:y>9.4,340,-17,17,9,25,(1.1,2.1),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,140,18,25,9,20);s.cam((0,-17,7.2),(0,.6,1.0),31,shift=(0,-.062));s.render('j2-naj-1',.5)
if W=='dazd1':
    s=S('mesto',bg=(.012,.022,.04));f=lambda x,y:2.4*max(0,1-abs(y-11)/6)**1.3*(1+.35*math.sin(x*.7+1)+.2*math.sin(x*1.7))+.05*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-9,20,'#2f6547');vecer(s,10,.55);s.area((-4,-10,9),(0,0,1),5,520,(.75,.88,1),True);P=domy(s);k=kostol(s,False);k.location=(1.4,3.4,f(1.4,3.4));k.scale=(1.1,)*3
    for x,y,r in((-3.6,1.6,.3),(-1.9,2.8,.1),(3.6,2.0,-.3),(-.3,4.6,0),(4.6,4.0,-.3),(-4.6,4.2,.3),(2.9,5.2,-.1)):s.copy(rnd.choice(P),(x,y,f(x,y)),(0,0,r),(1.25,)*3);s.point((x,y-1.1,f(x,y)+.5),18,(1,.6,.22),.12)
    c=[(-.4,-8),(0,-3.5),(-.7,-.5),(.4,2.2)];s.line([(x,y,f(x,y)-.15) for x,y in[(a[0]+(b[0]-a[0])*i/12,a[1]+(b[1]-a[1])*i/12) for a,b in zip(c,c[1:]) for i in range(13)]],.42,s.mat('#6c7480',rough=.18,coat=1),typ='NURBS');[s.cyl((x,y,.05),r,.03,s.mat('#6fb8e8',rough=.03,coat=1,e=.08),n=40) for x,y,r in((1.8,-2.4,.7),(-2.4,-1.5,.5),(1.4,-.2,.35))]
    for x,y,cc,d,v in((-.75,-2.6,'#c8102e','#ffb52e',1.8),(.55,-3.2,'#1f7ae0','#e0457b',1.8),(-2.1,-1.7,'#23b39a','#8b5cf6',1.4)): # ľudia s dáždnikmi
        osoba(s,(x,y,.05),cc,v,math.pi+rnd.uniform(-.4,.4),False);h=1.12*v+.05;s.cyl((x+.2*v,y-.05,h*.9),.02,.7*v,s.mat('#d5dbe3',metal=.7),n=10);m=s.mat(d,rough=.4,coat=.4);s.cyl((x+.1*v,y-.03,h+.24*v),.5*v,.26*v,m,n=10,r2=.03);s.sph((x+.1*v,y-.03,h+.39*v),.03*v,m,n=10)
    ob=s.mat('#8fa3b8',rough=1,e=.06)
    for X,Y,Z in((-3.4,6,7.2),(.4,7,7.9),(3.8,6,7.1),(-1.4,8,8.4),(6,8,8.0),(-6.2,8,8.0)):[s.sph((X+rnd.uniform(-1.3,1.3),Y+rnd.uniform(-.4,.4),Z+rnd.uniform(-.2,.35)),rnd.uniform(.5,.85),ob,(1.2,1,.8),18) for _ in range(8)]
    kv=s.cyl((0,0,-60),.011,.34,s.mat('#a9d4f0',e=.35),n=5)
    for _ in range(520):s.copy(kv,(rnd.uniform(-7,7),rnd.uniform(-6,6),rnd.uniform(.2,7.2)),(0,.12,0))
    les(s,f,lambda x,y:y>6.6 or abs(x)>6 and y>-1,420,-16,16,-1,18,(1,1.9),0,('#2b6e42','#235c39','#347f45'));s.cam((0,-14,4.8),(0,.6,2.5),41,shift=(0,.02));s.render('j2-dazd-1',.45)
if W=='dazd2':
    s=S('mesto',**R);H=[(a,b,v) for a,b,v in DM()['zrazky']];mn,mx=min(h[2] for h in H),max(h[2] for h in H);print(mn,mx);relief(s,he=.5,farba=vypln(H,[(620,'#c9a45a'),(720,'#6fa58a'),(850,'#2f8fb8'),(1000,'#2f5fd8'),(1200,'#6a3fd0')]));T=DM()['dazdMesta']
    m=s.mat('#8fe0ff',rough=.08,coat=1,e=.5)
    for n,v,(la,lo) in T:
        x,y=xy(la,lo);b=vyska(la,lo);k=.9 if v>800 else .5;s.sph((x,y,b+.13*k),.12*k,m,n=24);s.cyl((x,y,b+.27*k),.105*k,.25*k,m,n=24,r2=.005);s.an(n,(x,y,b+.35*k))
    mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j2-dazd-2',.4)
if W=='tes1':
    s=S('fakticka',**R,**STUDIO);studio(s,.8,640);zl=s.mat('#ffc23a',metal=.85,rough=.22,e=.05);dr=s.mat('#7a5230',rough=.35,coat=.6);s.cyl((0,0,.12),1.3,.24,dr,.05);s.cyl((0,0,.3),.8,.16,dr,.04);s.cyl((0,0,2.3),.09,4.0,zl,n=28);s.sph((0,0,4.4),.18,zl);t=0 # váhy v rovnováhe
    L=2.35;A=[(-L*math.cos(t),4.15+L*math.sin(t)),(L*math.cos(t),4.15-L*math.sin(t))];s.line([(A[0][0],0,A[0][1]),(0,0,4.2),(A[1][0],0,A[1][1])],.075,zl)
    for (x,z),c,n in zip(A,('#2dffa6','#ff6a5a'),('za','proti')): # na každej strane 75 hlasov
        zp=z-2.15;[s.line([(x,0,z),(x+1.15*math.cos(a),1.15*math.sin(a),zp)],.014,zl) for a in(.5,2.6,4.71)];s.cyl((x,0,zp-.05),1.2,.1,zl,.03,n=64);s.tor((x,0,zp),1.2,.04,zl);m=s.mat(c,rough=.3,coat=.6,e=.4);k=0
        for v,K in enumerate((((.98,20),(.7,14),(.42,8),(.14,3)),((.82,16),(.52,9),(.2,3)),((.3,2),))):
            for r,q in K:
                for a in range(q):s.sph((x+r*math.cos(a*2*math.pi/q+v*.3),r*math.sin(a*2*math.pi/q+v*.3),zp+.15+v*.24),.145,m,n=14);k+=1
        assert k==75,k;s.an(n,(x,-1.2,zp));s.an(n+'_h',(x,0,zp+.9))
    osoba(s,(-1.2,-1.9,0),'#3b4a6b',1.7,math.pi+.25,False);osoba(s,(1.35,-1.9,0),'#1f7ae0',1.7,math.pi-.3,False);s.cam((0,-17,5.0),(0,0,2.5),35,shift=(0,.07));s.render('j2-tes-1',.45)
if W=='tes2':
    s=S('fakticka',**STUDIO);studio(s,.8,640);D=DM('-fakticka')['tesne'];C=['#2f5bd8','#5a6f9c','#3b4a6b','#41618f'];g=s.mat('#2dffa6',e=2);r=s.mat('#ff6a5a',e=2)
    assert sum(x['r']==-1 for x in D)==6
    for i in range(6): # šesť hlasovaní, pri každom chýbal jeden hlas: prázdne kreslo
        a,b=i%2,i//2;X,Y=(a-.5)*3.1,2.75-b*2.5;s.cyl((X,Y,.05),1.05,.1,s.mat('#14233f',rough=.35,coat=.5),.02);s.tor((X,Y,.1),1.02,.022,r)
        for j in range(5):
            x=X+(j-2)*.38;y=Y-.18*(1-abs(j-2)/2);s.box((x,y+.13,.42),(.3,.07,.62),s.mat('#7a5230',rough=.4,coat=.4),.03);s.box((x,y,.22),(.3,.28,.1),s.mat('#7a5230',rough=.4,coat=.4),.03)
            if j!=2:osoba(s,(x,y,.12),C[(i+j)%4],.95,(2-j)*.12,False)
            else:s.box((x,y,.29),(.26,.24,.04),r,.01);s.point((x,y-.3,.8),3,(1,.4,.3),.1)
    s.cam((0,-13,10.8),(0,.1,.3),57,shift=(0,.0));s.render('j2-tes-2',.4)
if W=='zub1':
    s=S('doplatky',**STUDIO);studio(s,.8,660,1);D=DM('-doplatky')['zubari'];m=s.mat('#fbfdff',rough=.18,coat=1);z=s.mat('#2dffa6',e=1.4)
    def zub():
        o=[s.sph((0,0,.62),.34,m,(1.05,.85,.8),24),s.sph((-.15,-.02,.8),.19,m,n=18),s.sph((.15,-.02,.8),.19,m,n=18),s.cyl((-.16,0,.27),.045,.6,m,n=18,r2=.17),s.cyl((.16,0,.27),.045,.6,m,n=18,r2=.17)];e=spoj(s,o);schovaj(e);return e
    q=zub();mx=max(v for _,v in D)
    for i,(n,v) in enumerate(D):
        X=(i%4-1.5)*1.95;Y=2.6 if i<4 else -2.3;h=.25+2.1*v/mx;s.cyl((X,Y,h/2),.72,h,s.mat('#163036',rough=.3,coat=.6),.03);s.tor((X,Y,h),.7,.025,s.mat('#ffb52e' if i==0 else '#2dffa6',e=1.5));s.copy(q,(X,Y,h+.0),(0,0,rnd.uniform(-.2,.2)),(.95,)*3);s.an(f'h{i}',(X,Y,h+1.05));s.an(f'd{i}',(X,Y-.72,.15))
    s.cam((0,-14.5,10.2),(0,-.1,1.95),45,shift=(0,.0));s.render('j2-zub-1',.4)
if W=='zub2':
    s=S('doplatky',bg=(.006,.016,.02));vecer(s,9,.4);s.area((0,-7,8),(0,1,1.4),5,620,(1,.95,.88),True);s.box((0,2.6,5),(16,.2,10.4),s.mat('#2b5f78',rough=.8));s.poly([(-9,-10),(9,-10),(9,2.6),(-9,2.6)],-.1,0,s.mat('#7d8c98',rough=.35,coat=.3));b=s.mat('#f6faf8',rough=.45,coat=.3);t=s.mat('#22b58a',rough=.5,coat=.3);ko=s.mat('#d5dbe3',metal=.85,rough=.2)
    s.cyl((-.2,.4,.1),.8,.2,b,.04);s.cyl((-.2,.4,.45),.2,.6,ko);s.box((-.1,.4,.85),(1.5,.85,.22),t,.1);s.box((-1.05,.4,1.35),(.24,.8,1.35),t,.1,rot=(0,-.5,0));s.box((-1.48,.4,2.1),(.2,.5,.42),t,.08,rot=(0,-.5,0));s.box((1.0,.4,.62),(.9,.7,.18),t,.08,rot=(0,.5,0)) # zubárske kreslo
    osoba(s,(-.55,.38,.72),'#ffb52e',1.45,.35,False);s.cyl((2.2,1.4,1.9),.06,3.8,ko);s.line([(2.2,1.4,3.7),(1.0,1.0,4.1),(-.2,.6,3.7)],.06,b,typ='NURBS');s.cyl((-.25,.55,3.6),.42,.14,b,.03);s.cyl((-.25,.55,3.52),.34,.03,s.mat('#fff6dc',e=6));s.point((-.25,.4,3.3),45,(1,.95,.82),.2);s.box((1.7,.5,1.5),(1.0,.7,.08),b,.03);s.line([(2.2,1.4,1.3),(1.7,.5,1.45)],.05,ko);[s.cyl((1.4+i*.16,.4,1.57),.015,.4,ko,rot=(math.pi/2,0,.1*i),n=10) for i in range(5)];s.cyl((2.05,.6,1.66),.08,.2,s.mat('#bfe6ff',alpha=.5,rough=.05),n=20)
    osoba(s,(.9,-.9,0),'#ffffff',2.2,.9+math.pi*.6,False);osoba(s,(-2.6,.2,0),'#c8102e',2.0,.8,False);s.box((-1.9,2.42,3.6),(1.5,.08,1.5),b,.03);m=s.mat('#22c48a',e=.7);[s.sph((-1.9+x,2.35,3.6+z),r,m,(1,.3,1),18) for x,z,r in((-.18,.15,.25),(.18,.15,.25),(-.2,-.22,.15),(.2,-.22,.15))]
    s.cam((0,-12.4,4.9),(0,.3,2.1),46,shift=(0,.01));s.render('j2-zub-2',.4)
