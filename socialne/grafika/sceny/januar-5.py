"""Scény Mesta v číslach na 25. až 31. januára 2027: python3 januar-5.py star1|star2|luc1|luc2|luckviz|vodo1|vodo2|pol1|pol2|mzdy|izb1|izb2|skl1 (náhľad PCT=40).
Doplatky a Faktická sú v januar-5-doplatky.py a januar-5-fakticka.py, tabuľa s chodcami v tabula.py (chodci1|chodci2)."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('januar-3')).items() if not k.startswith('__')})
rnd.seed(51);C6=['#c8102e','#1f7ae0','#23b39a','#ffb52e','#8b5cf6','#ff6a3c']
SED=lambda s:s.mat('#e4e2e0',rough=.8)
def senior(s,p,c,v=1.,rz=0,palica=True):
    """Postavička so šedinami a palicou"""
    osoba(s,p,c,v,rz,False);x,y,z=p;s.sph((x-.05*v*math.sin(rz)*-1,y+.045*v,z+.815*v),.135*v,SED(s),(1.02,1.0,.9),16)
    if palica:s.cyl((x+.24*v*math.cos(rz),y-.1*v,z+.24*v),.02*v,.48*v,s.mat('#8a5a34',rough=.6),n=8)
def namestie5(s,a,y0,y1):
    s.poly([(-a,y0),(a,y0),(a,y1),(-a,y1)],-.1,.04,s.mat('#46536b',rough=.7));d=s.mat('#55637e',rough=.65)
    for i in range(-int(a/.62)+1,int(a/.62)):
        for j in range(int(y0/.62)+1,int(y1/.62)):
            if(i+j)%2:s.box((i*.62,j*.62,.045),(.58,.58,.02),d)
def lavicka(s,x,y,z,rz=0,k=1):
    m=s.mat('#8d5a34',rough=.6);t=s.mat('#26364a',rough=.5);e=spoj(s,[s.box((0,-.12+i*.13,.32),(1.3,.1,.05),m,.01) for i in range(3)]+[s.box((0,.22,.52+i*.14),(1.3,.05,.1),m,.01) for i in range(2)]+[s.box((q,.03,.16),(.07,.4,.32),t,.01) for q in(-.5,.5)]+[s.box((q,.25,.45),(.06,.05,.6),t,.01) for q in(-.5,.5)]);e.location=(x,y,z);e.rotation_euler=(0,0,rz);e.scale=(k,)*3;return e
if W=='star1': # sto obyvateľov, štyria majú osemdesiat a viac
    s=S('mesto',**NOC);A=DM()['samosprava']['stari'];k=round(100*A['ludi']/A['obyv']);print(A['ludi'],A['obyv'],k);f=lambda x,y:max(0,y-5.5)**1.3*.25+.03*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-10,20,'#2b6446');vecer(s,10,.7);s.area((-3,-10,9),(0,0,.5),5,850,(1,.9,.74),True);namestie5(s,5.3,-7,3.4);P=domy(s)
    for i,(x,y,r) in enumerate(((-4.2,4.3,.2),(-2.3,4.8,.1),(2.4,4.8,-.1),(4.3,4.3,-.2))):s.copy(P[i],(x,y,f(x,y)),(0,0,r),(1.5,)*3);s.point((x,y-1.2,.8),18,(1,.65,.28),.15)
    q=kostol(s,False);q.location=(.1,5.4,f(0,5.4));q.scale=(1.3,)*3;s.point((-.4,3.9,1.2),30,(1,.65,.28),.2);z=[(2,2),(5,6),(3,11),(1,15)][:k];g=s.mat('#ffc04d',e=2.2)
    for i in range(6):
        w=17 if i<4 else 16
        for j in range(w):
            x,y=(j-(w-1)/2)*.54+rnd.uniform(-.05,.05),2.3-i*.86+rnd.uniform(-.06,.06)
            if (i,j) in z:s.cyl((x,y,.06),.33,.04,g,n=36);senior(s,(x,y,.07),'#ffb52e',1.2,rnd.uniform(-.2,.2));s.point((x,y-.5,1.3),7,(1,.8,.45),.1)
            else:osoba(s,(x,y,.05),['#3b6fb0','#2f8f7a','#5a6f9c','#7a5bb0','#3f8fa8','#a8556a'][(i*5+j*3)%6],1.0,rnd.uniform(-.35,.35),False)
    les(s,f,lambda x,y:y>6.8 or abs(x)>5.8 and y>-3,340,-15,15,-3,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,16,19,7,16);s.cam((0,-14.4,8.4),(0,.6,.9),43,shift=(0,.0));s.render('j5-star-1',.45)
if W=='star2': # päť veľkostí obcí, na ploche toľko seniorov, koľko ich je na tisíc obyvateľov
    s=S('mesto',**NOC);P5=DM()['samosprava']['stari']['pasma'];vecer(s,10,.75);s.area((0,-11,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);P=domy(s);B=budovy(s)
    for i,p in enumerate(P5):
        X=(i-2)*2.02;n=round(p['v']);print(p['n'],p['pocet'],p['v'],n);zem(s,X,-.2,1.86,6.0,'#2f6b45' if i<3 else '#46586a')
        if i<3:
            for j in range(i+1):s.copy(P[(i+j)%4],(X+(j-i/2)*.62,2.3+(j%2)*.25,.2),(0,0,(-.1,.1,.0)[j]),(.62+.08*(i==0)*3,)*3)
        else:
            for j in range(3):s.copy(B[(i+j)%len(B)],(X+(j-1)*.55,2.4,.2),(0,0,0),(1.0+.35*(i-3)+.2*(j==1),)*3)
        s.point((X,1.5,.9),9,(1,.65,.28),.15)
        for j in range(n):a,b=j%6,j//6;m=min(6,n-b*6);x,y=X+(a-(m-1)/2)*.29+rnd.uniform(-.02,.02),1.35-b*.58;senior(s,(x,y,.2),C6[(a*2+b)%6],.62,rnd.uniform(-.3,.3),False)
        s.an(f'd{i}',(X,-3.3,.1));s.an(f'h{i}',(X,2.4,1.9))
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.6,11.2),(0,-.1,.3),45.5,shift=(0,.0));s.render('j5-star-2',.4)
if W=='luc1': # štyri Lúčky, dom za každých 60 obyvateľov
    s=S('mesto',**NOC);D=next(x for x in DM()['menovci']['top'] if x['n']=='Lúčka')['obce'];vecer(s,10,.8);s.area((0,-11,10),(0,0,0),5,950,(1,.9,.76),True);s.floor(-.06,(.006,.011,.026),.45);P=domy(s);T=[strom(s,0,z) for z in('#2f7d45','#3b8f4a')];schovaj(*T);kv=[s.sph((0,0,-60),.05,s.mat(c,e=.5),n=8) for c in('#ff8aa0','#ffd23e','#f4f7f6')]
    for i,(o,(X,Y)) in enumerate(zip(D,((-2.3,2.0),(2.3,2.0),(-2.3,-2.1),(2.3,-2.1)))):
        n=max(2,round(o['obyv']/60));print(o['okr'],o['obyv'],n);zem(s,X,Y,4.3,3.5,('#2f7248','#3a7a44','#2b6a55','#4a7a3c')[i])
        for j in range(n):a,b=j%5,j//5;m=min(5,n-b*5);s.copy(P[(j*3+i)%4],(X+(a-(m-1)/2)*.8+rnd.uniform(-.05,.05),Y+1.05-b*.72,.2),(0,0,rnd.uniform(-.25,.25)),(.66,)*3)
        for _ in range(26):s.copy(kv[_%3],(X+rnd.uniform(-2,2),Y+rnd.uniform(-1.6,-.4),.23))
        for x in(-1.95,1.95):s.copy(T[i%2],(X+x,Y+1.3,.18),None,(1.0,)*3)
        tabulka(s,'LÚČKA',X-.55,Y-1.0,.85,.4);osoba(s,(X+1.35,Y-.95,.2),C6[i],1.15,.2,False);s.point((X,Y-.6,1.4),10,(1,.8,.5),.2);s.an(f'd{i}',(X,Y-1.75,.1));s.an(f'h{i}',(X,Y+1.6,1.4))
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.8,12.0),(0,-.1,.3),45,shift=(0,.0));s.render('j5-luc-1',.4)
if W=='luc2': # Lúčka oranžová, Porúbka modrá
    s=S('mesto');relief(s,he=.5);T={x['n']:x['obce'] for x in DM()['menovci']['top']};print({k:[(o['okr'],o['obyv']) for o in v] for k,v in T.items()})
    for n,c in(('Lúčka','#ffb52e'),('Porúbka','#38c8ff')):
        for o in T[n]:x,y=xy(*o['p']);h=vyska(*o['p']);s.cyl((x,y,h+.28),.02,.56,s.mat('#e8eef5',rough=.3),n=10);s.box((x+.0,y,h+.62),(.62,.05,.2),s.mat(c,rough=.4,e=1.2),.03);s.point((x,y-.3,h+.7),2.5,lin(c),.1);s.an(f"{n[0]}-{o['okr']}",(x,y,h+.62))
    s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-12.4,13.2),(0,.1,0),45.5,shift=(0,.03));s.render('j5-luc-2',.45)
if W=='luckviz': # jedna Lúčka a vodič s mapou
    s=S('mesto',**R,**NOC);f=NIZ;krajina(s,f,-17,17,-12,22,'#2b6446');vecer(s,10,.75);s.area((-5,-10,8),(0,0,1.5),4,720,(1,.88,.66),True);P=domy(s);s.poly([(-.9,-14),(.9,-14),(.55,5),(-.55,5)],-.1,.05,s.mat('#3b4454',rough=.8))
    for j in range(-9,7):s.box((0,j*.95,.055),(.06,.5,.01),s.mat('#ffffff',e=.5))
    for i,(x,y,r) in enumerate(((-2.0,3.6,.3),(2.1,3.4,-.3),(-3.8,4.6,.3),(3.9,4.8,-.3),(-1.7,6.0,.1),(1.8,6.0,-.1))):s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.45,)*3);s.point((x*.8,y-1.3,.9),22,(1,.62,.26),.15)
    k=kostol(s,False);k.location=(-.1,8.0,f(0,8));k.scale=(1.4,)*3;s.point((-.6,6.4,1.4),30,(1,.65,.28),.2);tabulka(s,'LÚČKA',-1.9,-.8,1.75,.78);s.point((-1.9,-2.6,2.2),16,(1,.95,.85),.3)
    ca=s.mat('#c8102e',rough=.25,coat=1);sk_=s.mat('#1a2830',rough=.1,coat=1);a=spoj(s,[s.box((0,0,.42),(1.0,2.0,.42),ca,.1),s.box((0,.1,.78),(.86,1.1,.42),sk_,.1),s.box((0,.1,.99),(.8,.95,.06),ca,.03)]+[s.cyl((x,y,.22),.22,.14,s.mat('#14181f'),.02,(0,math.pi/2,0),24) for x in(-.48,.48) for y in(-.62,.62)]+[s.box((x,-1.01,.48),(.22,.03,.1),s.mat('#ff5a4a',e=2.5),.01) for x in(-.33,.33)]);a.location=(.95,-1.6,.05);a.rotation_euler=(0,0,-.06);a.scale=(1.15,)*3
    osoba(s,(2.45,-1.5,.03),'#1f7ae0',1.9,math.pi+.5,False);s.box((2.28,-1.15,1.25),(.75,.03,.5),s.mat('#f4ecd4',rough=.7),0,(.5,0,.3));z_=napis(s,'?',(1.6,-.2,2.55),1.9,s.mat('#ffc04d',e=2.2),h=.07);s.point((1.6,-1.2,3.0),12,(1,.8,.4),.2)
    les(s,f,lambda x,y:y>8.5 or abs(x)>4.9 and y>-2,440,-16,16,-2,21,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,21,8,18);s.cam((0,-15.8,5.4),(0,.3,1.6),33,shift=(0,.0));s.render('j5-luckviz-1',.5)
def studna(s,x,y,z,k=1,rz=0):
    ka=s.mat('#8d99a8',rough=.85);ka2=s.mat('#7a8696',rough=.85);d=s.mat('#7a5230',rough=.7);o=[]
    for r in range(4):
        for i in range(14):a=(i+r%2*.5)*2*math.pi/14;o.append(s.box((.62*math.cos(a),.62*math.sin(a),.12+r*.2),(.2,.26,.18),(ka,ka2)[(i+r)%2],.03,(0,0,a)))
    o+=[s.cyl((0,0,.5),.5,.04,s.mat('#0c1a2c',rough=.05,coat=1),n=36),s.box((-.72,0,1.05),(.1,.1,2.1),d,.01),s.box((.72,0,1.05),(.1,.1,2.1),d,.01),s.cyl((0,0,1.6),.09,1.44,d,0,(0,math.pi/2,0),16),s.box((.92,0,1.6),(.3,.04,.04),d),s.box((1.05,0,1.42),(.05,.05,.4),d),s.cyl((0,0,1.25),.012,.7,s.mat('#c9b48a'),n=8),s.cyl((0,0,.85),.17,.28,s.mat('#a9b4c2',metal=.7,rough=.35),.01,n=24,r2=.2),strecha(s,0,0,2.05,1.9,1.5,.62,s.mat('#a8432f',rough=.7),.07)]
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def vedro(s,x,y,z,k=1,c='#38a0ff'):s.cyl((x,y,z+.17*k),.15*k,.34*k,s.mat(c,rough=.4,coat=.4),.01,n=24,r2=.2*k);s.cyl((x,y,z+.33*k),.18*k,.02,s.mat('#7fd4ff',rough=.05,coat=1,e=.4),n=24);s.tor((x,y,z+.36*k),.19*k,.012*k,s.mat('#c9d3de',metal=.8),(1.2,0,0))
if W=='vodo1': # dedina so studňou, ľudia s vedrami
    s=S('mesto',**NOC);V_=DM()['samosprava']['vodovod'];print(V_['nula'],V_['pocet']);f=NIZ;krajina(s,f,-16,16,-9,19,'#2b6446');vecer(s,10,.75);s.area((-5,-10,7),(0,0,1.5),4,760,(1,.88,.66),True);P=domy(s);k=kostol(s,False);k.location=(3.9,6.0,f(3.9,6.0));k.scale=(1.2,)*3;s.point((3.4,4.6,1),30,(1,.62,.25),.2)
    for i,(x,y,r) in enumerate(((-4.1,2.6,.35),(-2.0,4.2,.15),(.4,4.9,0),(4.4,2.7,-.4),(-4.6,5.6,.2),(2.0,6.6,-.1))):s.copy(P[i%4],(x,y,f(x,y)),(0,0,r),(1.45,)*3);s.point((x*.9,y-1.25,.9),20,(1,.62,.26),.15)
    studna(s,.2,.1,.02,1.45,-.12);s.point((-.6,-1.9,1.7),16,(1,.85,.6),.2);s.poly([(1.9*math.cos(a)+.2,1.6*math.sin(a)+.0) for a in np.linspace(0,6.283,40)[:-1]],-.05,.045,s.mat('#7d8492',rough=.9))
    for x,y,c,v,r,o in((-1.75,-.6,'#c8102e',1.75,.7,1),(-2.75,-1.25,'#1f7ae0',1.75,.5,1),(2.35,-.5,'#ffb52e',1.7,-.6,1),(3.2,-1.3,'#8b5cf6',1.2,-.5,0)):osoba(s,(x,y,.03),c,v,r,False);vedro(s,x+(.42 if x<0 else -.42)*(1 if o else .8),y-.25,.04,1.0 if o else .75,('#38a0ff','#23b39a','#ff6a3c','#ffd23e')[int(x*7)%4])
    les(s,f,lambda x,y:y>7.6 or abs(x)>5.6 and y>-1,400,-15,15,-1,18,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,16,18,7,15);s.cam((0,-14,5.4),(0,.2,1.45),44,shift=(0,.0));s.render('j5-vodo-1',.45)
if W=='vodo2': # päť nádrží, hladina = podiel domov s vodovodom
    s=S('mesto',**STUDIO);studio(s,.85,760);D=DM()['samosprava']['vodovod'];P=domy(s);B=budovy(s);ko=s.mat('#c9d3de',metal=.8,rough=.25);H=3.0
    for i,p in enumerate(D['pasma']):
        X=(i-2)*1.78;h=H*p['v']/100;print(p['n'],p['pocet'],p['v'],p['nula']);s.cyl((X,0,.12),.8,.24,s.mat('#16264a',rough=.3,coat=.6),.04);s.tor((X,0,.24),.77,.02,s.mat('#5fb8ff',e=1.6));s.cyl((X,0,.27+h/2),.6,h,s.mat('#2a9bff',rough=.08,e=.75),.0,n=60);s.cyl((X,0,.28+h),.6,.02,s.mat('#a8e0ff',rough=.05,e=1.0),n=60)
        s.cyl((X,0,.27+H/2),.66,H,s.mat('#cfeaff',rough=.04,alpha=.13,coat=1),n=60);s.tor((X,0,.27+H),.66,.025,ko)
        s.cyl((X,.75,2.05),.055,4.0,ko,n=16);s.cyl((X,.4,4.02),.055,.75,ko,0,(math.pi/2,0,0),16);s.cyl((X,.03,3.9),.07,.24,ko,n=16);s.cyl((X,.35,4.22),.02,.26,ko,n=8);s.box((X,.35,4.36),(.42,.07,.05),s.mat('#d0303a',rough=.4),.02);s.cyl((X,.03,(3.78+.27+h)/2),.022,3.78-.27-h,s.mat('#a8e0ff',rough=.05,e=.8),n=10)
        if i<4:s.copy(P[i%4],(X,-1.75,0),(0,0,.0),(.72+.05*i,)*3)
        else:[s.copy(B[j],(X+(j-1)*.42,-1.7,0),None,(.8,)*3) for j in range(3)]
        s.point((X,-2.5,.8),6,(1,.75,.4),.1);s.an(f'd{i}',(X,-2.3,0));s.an(f'v{i}',(X,-.67,.27+h*.5))
    s.cam((0,-14.4,6.0),(0,0,1.9),45.5,shift=(0,.0));s.render('j5-vodo-2',.4)
KAT=['les','orna','ttp','zast','ost','voda','z']
def sto(p):
    """Rozdelí 100 políčok podľa podielov (metóda najväčších zvyškov); záhrady, vinice, sady a chmeľnice spolu"""
    q={k:p.get(k,0) for k in KAT[:-1]};q['z']=sum(p.get(k,0) for k in('zahr','vin','sad','chmel'));t=sum(q.values());q={k:100*v/t for k,v in q.items()};n={k:int(v) for k,v in q.items()}
    for k in sorted(q,key=lambda k:n[k]-q[k])[:100-sum(n.values())]:n[k]+=1
    return n
def policka(s,X,Y,a,n,pr):
    """Štvorec 10 × 10 políčok so skutočným pomerom využitia pôdy"""
    T,P,ov=pr;L=[k for k in KAT for _ in range(n[k])];F=dict(les='#1f5a3a',orna='#a8782c',ttp='#5fa04a',zast='#5d6b80',ost='#6f7580',voda='#1f7ae0',z='#3f8f4a');W_=a*10;s.box((X,Y,-.02),(W_+.22,W_+.22,.16),s.mat('#10203a',rough=.4,coat=.5),.03)
    for i,k in enumerate(L):
        r=i//10;c=i%10 if r%2==0 else 9-i%10;x,y=X+(c-4.5)*a,Y+(4.5-r)*a;m=s.mat(F[k],rough=.85) if k!='voda' else s.mat(F[k],rough=.05,coat=1,e=.35);s.box((x,y,.12),(a*.94,a*.94,.16),m,.02)
        if k=='les':[s.copy(T[rnd.randrange(3)],(x+dx*a,y+dy*a,.18),(0,0,rnd.uniform(0,6)),(a*rnd.uniform(.85,1.15),)*3) for dx,dy in((-.24,.2),(.22,.24),(-.02,-.02),(-.25,-.27),(.25,-.22))]
        elif k=='orna':
            for j in range(5):s.box((x,y+(j-2)*a*.18,.21),(a*.86,a*.09,.05),s.mat('#e0b04a' if (r+c)%3 else '#6b4a2c',rough=.9),.01)
        elif k=='ttp':
            for _ in range(2 if rnd.random()<.45 else 0):s.copy(ov,(x+rnd.uniform(-.25,.25)*a,y+rnd.uniform(-.25,.25)*a,.2),(0,0,rnd.uniform(0,6)),(a*.42,)*3)
        elif k=='zast':[s.copy(P[(i+j)%4],(x+dx*a,y+dy*a,.2),(0,0,rnd.uniform(-.2,.2)),(a*.42,)*3) for j,(dx,dy) in enumerate(((-.2,.2),(.23,.16),(0,-.24)))];s.point((x,y-.3*a,.5),1.6,(1,.7,.35),.05)
        elif k=='ost':[s.sph((x+rnd.uniform(-.28,.28)*a,y+rnd.uniform(-.28,.28)*a,.2),a*rnd.uniform(.08,.17),s.mat('#9aa3ad',rough=.9),(1,1,.7),8) for _ in range(6)]
        elif k=='z':
            for dx in(-.25,.05,.32):
                for dy in(-.25,.05,.32):s.sph((x+dx*a-.02,y+dy*a-.02,.27),a*.12,s.mat('#2f7d45',rough=.8),n=10);s.sph((x+dx*a,y+dy*a-.1*a,.33),a*.035,s.mat(('#ff5a4a','#8b2fc9','#ffd23e')[i%3],e=.6),n=6)
    s.an('stred',(X,Y,.2));return L
if W in('pol1','pol2'):
    tall=W=='pol1';s=S('mesto',**{**(R if tall else {}),**NOC});D=DM()['poda'];vecer(s,10,.8);s.area((0,-11,10),(0,0,0),5,1000,(1,.92,.78),True);s.floor(-.12,(.006,.011,.026),.45);T=[strom(s,0,z) for z in('#2f7d45','#27693f','#3b8f4a')];P=domy(s);ov=ovca(s);schovaj(*T,ov)
    if tall:
        n=sto(D['p']);print(n);a=.72;L=policka(s,0,0,a,n,(T,P,ov))
        for k in KAT:I=[i for i,x in enumerate(L) if x==k];i=I[len(I)//2];r=i//10;c=i%10 if r%2==0 else 9-i%10;s.an(k,((c-4.5)*a,(4.5-r)*a,.5))
        s.an('h',(0,3.7,1.2));s.an('d',(0,-3.7,0));hviezdy(s,120,15,17,9,18);s.cam((0,-13.0,12.6),(0,-.15,.2),38.5,shift=(0,.045));s.render('j5-pol-1',.35)
    else:
        for X,q in((-2.35,D['les']),(2.35,D['orna'])):n=sto(q['p']);print(q['n'],q['v'],n);policka(s,X,0,.43,n,(T,P,ov));s.an(q['n'],(X,-2.5,0));s.an(q['n']+'_h',(X,2.3,.9))
        hviezdy(s,110,14,16,6,14);s.cam((0,-12.4,11.8),(0,-.1,.2),46,shift=(0,.0));s.render('j5-pol-2',.35)
if W=='mzdy': # minca = 50 eur
    s=S('mesto',**R,**NOC);D=dict(DM()['mzdaRad']);vecer(s,10,.8);s.floor(-.06,(.006,.011,.026),.35);s.area((0,-11,10),(0,0,1),5,950,(1,.92,.78),True);mi=minca(s,R=.5);schovaj(mi);P=domy(s);T=strom(s,0,'#2f7d45');schovaj(T)
    for i,(r,c) in enumerate(((2009,'#5a6f9c'),(2015,'#23b39a'),(2020,'#1f7ae0'),(2025,'#c8102e'))):
        X=(i-1.5)*2.15;n=round(D[r]/50);print(r,D[r],n);zem(s,X,0,2.0,2.7,('#31415f','#2f5a58','#2f6b45','#3a7a44')[i]);s.copy(P[i],(X+.42,.85,.2),(0,0,-.1),(.8,)*3);s.copy(T,(X-.75,1.0,.18),None,(1.1,)*3);stlp(s,mi,X-.2,.0,.2,n);osoba(s,(X+.62,-.55,.2),c,1.5,-.15,False);s.point((X,-1.5,1.6),12,(1,.8,.45),.2);s.an(f'd{i}',(X,-1.45,0));s.an(f'h{i}',(X-.2,0,.2+n*.079+.1))
    hviezdy(s,130,15,16,5,15);s.cam((0,-14.5,5.6),(0,0,1.9),33.5,shift=(0,.0));s.render('j5-mzdy-1',.45)
if W=='izb1': # byt s tromi izbami bez strechy
    s=S('mesto',**R,**NOC);vecer(s,10,.7);s.floor(-.12,(.006,.011,.026),.35);s.area((-3,-10,9),(0,0,.3),4,820,(1,.9,.74),True);m=lambda c,r=.7,e=0:s.mat(c,rough=r,e=e);st=m('#e9dfcf');s.box((0,0,-.02),(7.5,4.9,.2),m('#31415f',.5),.06)
    for x,a,c in((-2.05,3.0,'#a9764a'),(.85,2.7,'#8f9fc4'),(2.95,1.4,'#7fb59a')):s.box((x,0,.1),(a,4.4,.06),m(c,.6))
    [s.box((-3.45+i*.42,0,.135),(.02,4.4,.01),m('#8a5d38')) for i in range(1,7)]
    s.box((0,2.28,.85),(7.4,.16,1.5),st,.02);[s.box((x,0,.85),(.16,4.7,1.5),st,.02) for x in(-3.63,3.63)];[(s.box((x,1.2,.85),(.12,2.1,1.5),st,.02),s.box((x,-1.75,.85),(.12,1.0,1.5),st,.02)) for x in(-.52,)]
    s.box((2.2,1.2,.85),(.12,2.1,1.5),st,.02);s.box((2.2,-1.75,.85),(.12,1.0,1.5),st,.02);ok=m('#ffd98a',.4,1.6)
    for x,w in((-2.1,1.3),(.8,1.1),(2.92,.8)):s.box((x,2.19,1.05),(w+.12,.05,.74),m('#ffffff',.5));s.box((x,2.16,1.05),(w,.05,.62),ok);s.box((x,2.13,1.05),(.05,.05,.62),m('#ffffff',.5))
    # obývačka: gauč, stolík, televízor, lampa
    g=m('#c8102e');s.box((-2.1,1.25,.32),(2.0,.8,.34),g,.1);s.box((-2.1,1.62,.6),(2.0,.24,.6),g,.1);[s.box((-2.1+q,1.25,.45),(.24,.8,.5),g,.09) for q in(-1,1)];[s.box((-2.1+q,1.45,.62),(.42,.18,.36),m(c),.08) for q,c in((-.5,'#ffb52e'),(.45,'#23b39a'))]
    s.box((-2.05,-.1,.13),(2.1,1.3,.03),m('#27456f',.9),.02);s.box((-2.05,-.1,.42),(1.0,.55,.06),m('#6b4427',.4),.03);[s.cyl((-2.05+a,-.1+b,.28),.03,.28,m('#6b4427'),n=10) for a in(-.4,.4) for b in(-.2,.2)];s.cyl((-1.85,-.05,.5),.07,.12,m('#1f7ae0'),n=20)
    s.cyl((-3.2,1.7,.6),.03,1.1,m('#d5dbe3',.3),n=10);s.cyl((-3.2,1.7,1.2),.22,.26,m('#ffe0a0',.5,2.2),.02,n=24,r2=.14);s.point((-3.0,1.2,1.4),12,(1,.75,.4),.2)
    # spálňa: posteľ a skriňa
    b=m('#7a5230',.5);s.box((.6,1.15,.24),(1.5,1.9,.24),b,.04);s.box((.6,1.1,.42),(1.4,1.8,.2),m('#f3f1ea',.8),.08);s.box((.6,.75,.5),(1.46,1.15,.14),m('#1f7ae0',.8),.07);[s.box((.6+q,1.75,.57),(.55,.32,.14),m('#ffffff',.8),.07) for q in(-.34,.34)];s.box((.6,2.1,.6),(1.55,.1,.9),b,.04);s.box((1.88,-1.2,.75),(.5,1.3,1.25),b,.03);s.box((1.62,-1.2,.75),(.02,.03,1.15),m('#4a2f1a'))
    # detská izba: postieľka, kocky, lopta
    s.box((3.05,1.3,.24),(.8,1.6,.22),m('#ffffff',.6),.04);s.box((3.05,1.15,.4),(.74,1.3,.14),m('#ffb52e',.8),.06);s.box((3.05,1.85,.44),(.5,.28,.14),m('#ffffff',.8),.06);[s.box(p,(.2,.2,.2),m(c),.02) for p,c in(((2.6,-.3,.24),'#c8102e'),((2.82,-.42,.24),'#1f7ae0'),((2.71,-.36,.44),'#23b39a'))];s.sph((3.2,-1.4,.28),.16,m('#ff6a3c',.4),n=20)
    osoba(s,(-1.2,-1.1,.13),'#23b39a',1.25,.3,False);osoba(s,(.55,-1.0,.13),'#8b5cf6',1.2,-.2,False);osoba(s,(3.15,-.6,.13),'#1f7ae0',.85,.1,False);senior(s,(-2.5,-1.4,.13),'#ff6a3c',1.2,.2,False)
    for x in(-2,.8,2.95):s.point((x,-.3,2.2),12,(1,.85,.6),.4);s.an(f'i{(-2,.8,2.95).index(x)}',(x,-2.3,.1))
    hviezdy(s,130,15,16,5,15);s.cam((0,-12.6,10.2),(0,-.1,.35),34,shift=(0,.0));s.render('j5-izb-1',.45)
if W=='izb2': # jeden štvorec je meter štvorcový
    s=S('mesto',**NOC);B=DM()['byty'];vecer(s,10,.75);s.area((0,-11,10),(0,0,0),5,900,(1,.92,.8),True);s.floor(-.06,(.006,.011,.026),.45);P=domy(s);D=budovy(s)
    for X,q,k,w in((-1.75,B['naj'],'naj',12),(2.75,B['min'],'min',8)):
        n=q['m2'];a=.41;h=-(-n//w);print(q['n'],n);s.box((X,-.35-0,-.0),(w*a+.2,h*a+.2,.12),s.mat('#14233c',rough=.4),.04);y0=-.35-h*a/2
        for i in range(n):c,r=i%w,i//w;s.box((X+(c-(w-1)/2)*a,y0+(r+.5)*a,.1),(a*.92,a*.92,.1),s.mat(('#c08a55','#b07a48','#cb9764')[(c*2+r)%3] if k=='naj' else ('#6f8fd6','#6283cc','#7d9ce0')[(c*2+r)%3],rough=.55),.015)
        y1=y0+h*a+.75
        if k=='naj':s.copy(P[1],(X-1.1,y1,.05),(0,0,.12),(1.5,)*3);s.copy(P[2],(X+1.0,y1+.1,.05),(0,0,-.12),(1.5,)*3)
        else:s.copy(D[1],(X-.55,y1,.0),(0,0,0),(1.7,)*3);s.copy(D[4],(X+.6,y1+.15,.0),(0,0,0),(1.7,)*3)
        s.point((X,y1-1.4,1.0),18,(1,.7,.35),.2);s.an(k,(X,y0-.35,.1))
    for x,y,c,r in((-3.0,-.9,'#23b39a',.2),(-1.4,.2,'#c8102e',-.2),(-.3,-1.2,'#8b5cf6',.1),(2.3,-.3,'#ffb52e',.2),(3.4,-1.0,'#1f7ae0',-.2)):osoba(s,(x,y,.15),c,1.35,r,False)
    hviezdy(s,110,14,16,6,14);s.cam((0,-13.6,11.6),(.25,-.1,.3),45,shift=(0,.0));s.render('j5-izb-2',.4)
if W=='skl1': # škôlka s ihriskom
    s=S('mesto',**R,**NOC);f=NIZ;krajina(s,f,-17,17,-12,22,'#2b6446');vecer(s,10,.8);s.area((-5,-10,8),(0,0,1.5),4,760,(1,.88,.66),True);m=lambda c,e=0,r=.6:s.mat(c,rough=r,e=e);ok=m('#ffd98a',1.8,.4);b=m('#7a4a2a')
    for x,w,h,c in((-1.75,2.3,2.0,'#ffb52e'),(1.75,2.3,2.0,'#38b8e8'),(0,1.6,2.7,'#e8505b')):s.box((x,3.0,h/2+.05),(w,1.9,h),m(c),.04);s.box((x,3.0,h+.12),(w+.24,2.1,.16),m('#ffffff'),.04)
    for x in(-2.3,-1.2,1.2,2.3):s.box((x,2.02,1.15),(.74,.06,.78),m('#ffffff'));s.box((x,1.98,1.15),(.62,.06,.66),ok);s.box((x,1.95,1.15),(.05,.04,.66),m('#ffffff'))
    s.box((0,2.02,.75),(.74,.08,1.35),m('#ffffff'),.02);s.box((0,1.97,.72),(.6,.06,1.2),b,.02);s.cyl((0,2.02,2.1),.34,.08,ok,.01,(math.pi/2,0,0),40);napis(s,'ŠKÔLKA',(0,2.15,3.2),.56,m('#ffffff',1.2));s.poly([(-.5,-11.8),(.5,-11.8),(.42,2.1),(-.42,2.1)],-.05,.06,m('#8b95a8'))
    for i in range(17): # plot z pasteliek
        x=-4.0+i*.5
        if abs(x)>.6:c=C6[i%6];s.cyl((x,-2.55,.42),.1,.75,m(c),.01,n=6);s.cyl((x,-2.55,.9),.1,.22,m('#f1d3a4'),0,n=6,r2=.01)
    r=m('#e8505b');[s.box((-2.95+q,.55,.75),(.07,.07,1.4),m('#ffd23e'),.01) for q in(-.3,.3)];s.box((-2.95,.55,1.4),(.75,.5,.07),m('#ffd23e'),.02);s.box((-2.95,-.35,.75),(.55,1.75,.06),r,.03,(.75,0,0));[s.box((-2.95,.85,.25+k*.28),(.6,.05,.05),m('#ffd23e')) for k in range(4)]
    s.box((2.6,-.2,.12),(1.9,1.4,.2),m('#e2c38a'),.03);[s.box((2.6+dx,-.2+dy,.2),(w,d,.16),b,.02) for dx,dy,w,d in((0,.72,2.0,.1),(0,-.72,2.0,.1),(.98,0,.1,1.5),(-.98,0,.1,1.5))];s.cyl((2.25,.1,.36),.18,.3,m('#c9a05e'),.02,n=20,r2=.12);s.cyl((2.9,-.4,.33),.13,.24,m('#1f7ae0'),.01,n=20,r2=.17)
    for x,y,c,v,q in((-2.95,.5,'#23b39a',.8,0),(-1.9,-.6,'#8b5cf6',.85,.3),(-1.2,-1.5,'#ffb52e',.85,-.2),(1.15,-1.3,'#c8102e',.85,.2),(2.3,-.55,'#1f7ae0',.75,.4),(3.0,.1,'#ff6a3c',.75,-.5),(-.35,-.3,'#38c8ff',.85,.1)):osoba(s,(x,y,1.45 if (x,y)==(-2.95,.5) else .06),c,v,q,False)
    osoba(s,(.55,.7,.06),'#c8102e',1.45,-.1,False);s.sph((-.75,-1.9,.24),.18,m('#ffd23e'),n=20)
    for x in(-2.5,0,2.5):s.point((x,.9,1.7),18,(1,.7,.35),.2)
    les(s,f,lambda x,y:y>5.4 or abs(x)>5.2 and y>-2,340,-15,15,-2,19,(1,1.9),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,130,17,20,7,17);s.cam((0,-14.6,6.4),(0,.3,1.2),35,shift=(0,.0));s.render('j5-skl-1',.45)
