"""Scény na 1. až 3. januára: python3 januar-1.py okr1|okr2|trasy1|trasy2|zmien1|zmien2|mesta|zoz|zoz2|lek1|lek2|kup1|kup2|sch1|sch2|vyb|skr1|skr2 (náhľad PCT=40). Vysoké scény (1080 × 1920) slúžia videu aj príspevku."""
from starostovia import *
KOREN=os.path.abspath(f'{os.path.dirname(__file__)}/../../..');R=dict(w=1080,h=1920);nacitaj=lambda f:json.load(open(f'{KOREN}/data/obce/{f}'))
NOC=dict(bg=(.004,.009,.026));STUDIO=dict(bg=(.0012,.0025,.007));O=[o for o in G['obce'] if o.get('p')]
TMA=[(90,'#17303c'),(600,'#1c3d49'),(1500,'#486672'),(2300,'#9fb3bb')];TZ=[(90,'#1c3a34'),(600,'#1f473c'),(1500,'#4a6a66'),(2300,'#9fb3b3')]
def studio(s,k=.9,e=520,y=0):s.floor(0,(.006,.01,.022),.3);vecer(s,10,k);s.area((0,-9,8),(0,y,1.2),5,e,(1,.93,.82),True)
def schovaj(*o):
    for x in o:x.location=(0,0,-60)
def mapa_svetla(s):s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True)
def okresy():
    """Zmena obyvateľov okresov 2015 – 2025 v %, Bratislava a Košice spolu"""
    h=nacitaj('historia.json');i=h['roky'].index('2015');r={}
    for o in G['obce']:
        q=h['obce'].get(o['kod'])
        if q and q[i] and q[-1]:a=r.setdefault(re.sub(r'^(Bratislava|Košice) [IV]+$',r'\1',o['okr']),[0,0]);a[0]+=q[i];a[1]+=q[-1]
    return r
import re
def geo(n):
    g=n['geom'];return [c[0] for c in(g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']])]
def balik(s,c,e=.35):
    """Škatuľka od lieku"""
    bi=s.mat('#f4f7f6',rough=.35);z=s.mat('#22c48a',e=.8);o=[s.box((0,0,0),(1,.5,.5),bi,.02),s.box((0,-.255,-.12),(.995,.012,.2),s.mat(c,rough=.3,e=e)),s.box((-.14,-.256,.12),(.52,.012,.06),s.mat('#33424a',rough=.5)),s.box((-.2,-.256,.03),(.4,.012,.035),s.mat('#8a979d',rough=.5)),s.box((.34,-.257,.1),(.17,.012,.055),z),s.box((.34,-.257,.1),(.055,.012,.17),z),s.box((.505,0,-.12),(.012,.49,.2),s.mat(c,rough=.3,e=e))]
    e_=spoj(s,o);schovaj(e_);return e_
def sipka(s,p,k,c,hore=True):
    m=s.mat(c,e=1.0,rough=.3);d=1 if hore else -1;s.box((p[0],p[1],p[2]-d*.35*k),(.34*k,.16*k,.9*k),m,.03);q=s.cyl((p[0],p[1],p[2]+d*.4*k),.52*k,.62*k,m,n=4,r2=.01);q.rotation_euler=(0 if hore else math.pi,0,math.pi/4);q.scale=(1,.4,1)
if W=='okr1':
    s=S('mesto',**STUDIO);mapa_svetla(s);D=okresy();ST=[(-14,'#b3344a'),(-5,'#e0697a'),(0,'#4a5b74'),(5,'#2f9fb8'),(14,'#2fe3c8'),(40,'#b8fff0')]
    for k in nacitaj('mapa.json')['okresy']:
        n=re.sub(r'^okres ','',k['nazov']);n=re.sub(r'^(Bratislava|Košice) [IV]+$',r'\1',n)
        n=n.replace('Košice-okolie','Košice - okolie')
        if n not in D:print('chýba',n);continue
        a,b=D[n];z=100*(b-a)/a;h=.55+(z*.035 if z>0 else z*.026);c=ramp(np.array([z]),ST)[0];m=s.mat(tuple(c),e=.18+.2*(z>0),rough=.4,coat=.3)
        for r in geo(k):
            p=okraj(r);s.poly(p,-.1,h,m,.012)
            s.line([(x,y,h+.012) for x,y in p],.009,s.mat('#e8fbff' if z>0 else '#5b3440',e=.5 if z>0 else .05),True)
        A=np.array(okraj(max(geo(k),key=len)));s.an(n,(A[:,0].mean(),A[:,1].mean(),h))
    T=sorted(D.items(),key=lambda x:-x[1][1]/x[1][0]);print(sum(b>a for a,b in D.values()),len(D),T[0],T[-1])
    s.cam((0,-11.6,12.6),(0,-.15,0),44,shift=(0,.02));s.render('j-okr-1',.45)
if W=='okr2':
    s=S('mesto',**STUDIO);studio(s,.9,620);D=okresy();print(D['Senec'],D['Medzilaborce']);PR=[dom(s,a,b,False) for a,b in(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'))];NO=[dom(s,'#ffe2a8','#ffb52e',False,4.2)];PR0=[dom(s,'#39465c','#28334a',False,0,okna=False)];schovaj(*PR,*NO,*PR0)
    ok={re.sub('^okres ','',k['nazov']):k for k in nacitaj('mapa.json')['okresy']}
    def vnutri(P,x,y):
        c=False
        for (a,b),(d,e) in zip(P,P[1:]+P[:1]):
            if(b>y)!=(e>y) and x<(d-a)*(y-b)/(e-b)+a:c=not c
        return c
    for n,X,Y,k in(('Senec',-1.15,1.1,10.4),('Medzilaborce',2.35,-2.2,6.6)):
        P=okraj(max(geo(ok[n]),key=len));A=np.array(P);cx,cy=(A.min(0)+A.max(0))/2;P=[((x-cx)*k,(y-cy)*k) for x,y in P];a,b=(round(v/1000) for v in D[n])
        pl=s.poly([(x+X,y+Y) for x,y in P],0,.22,s.mat('#2f7d45' if n=='Senec' else '#3c5f4a',rough=.8),.03);s.line([(x+X,y+Y,.24) for x,y in P],.03,s.mat('#7eeaff' if n=='Senec' else '#ff6a78',e=.8),True)
        st=max(a,b);d=1.6
        while True: # hustota mriežky tak, aby sa zmestil každý domček
            B=[(i*d+(j%2)*d/2,j*d*.9) for i in range(-30,31) for j in range(-30,31)];B=[q for q in B if vnutri(P,*q) and min(math.dist(q,e) for e in P)>d*.33]
            if len(B)>=st:break
            d*=.985
        if n=='Medzilaborce':B=sorted(B,key=lambda q:math.hypot(*q))[:st]
        else:B=sorted(sorted(B,key=lambda q:math.hypot(*q))[:st],key=lambda q:rnd.random())
        for i,(x,y) in enumerate(sorted(B,key=lambda q:-q[1]) if n!='Senec' else B):
            q=(NO if i>=a else PR) if b>=a else(PR if i<b else PR0);s.copy(rnd.choice(q),(X+x,Y+y,.22),(0,0,rnd.uniform(-.25,.25)),(min(.62,d*.62),)*3)
        print(n,a,b,round(d,2),len(B));s.an(n,(X,Y-(A[:,1].max()-A[:,1].min())*k/2,.2));s.an(n+'_h',(X,Y+(A[:,1].max()-A[:,1].min())*k/2,.2))
    s.cam((0,-13.4,13.2),(0,-.1,0),49,shift=(0,.02));s.render('j-okr-2',.4)
if W=='trasy1':
    s=S('mesto',bg=(.006,.014,.036));f=lambda x,y:max(0,y-1.5)**1.2*.18+.10*math.sin(x*1.3)*math.cos(y);krajina(s,f,-15,15,-9,12,'#356b3f');vecer(s,10,.95);s.area((-8,-9,9),(0,0,1.5),4,800,(1,.8,.55),True)
    # štíty: hrebeň z viacerých vĺn so snehom podľa výšky
    n=230;X=np.linspace(-15,15,n);Y=np.linspace(7.5,19,110);V=[]
    H=lambda x,y:max(0,1-abs(y-13)/5.4)**1.15*(5.2+1.9*math.sin(x*.55+.8)+1.25*abs(math.sin(x*1.35+y*.5))+.75*abs(math.sin(x*2.7+y*1.3+1))+.3*abs(math.sin(x*6+y*4)))
    for y in Y:
        for x in X:V.append((x,y,H(x,y)+f(x,min(y,9))*.6))
    F=[(j*n+i,j*n+i+1,j*n+n+i+1,j*n+n+i) for j in range(109) for i in range(n-1)];me=bpy.data.meshes.new('t');me.from_pydata(V,[],F);z=np.array([v[2] for v in V])+np.array([.35*math.sin(v[0]*5+v[1]*3) for v in V]);C=ramp(z,[(1.2,'#2c5a3f'),(2.6,'#4d6470'),(3.6,'#6d8596'),(4.3,'#dfeaf6'),(8,'#ffffff')])
    a=me.color_attributes.new('C','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.concatenate([C,np.ones((len(C),1))],1).astype(np.float32).ravel());m=bpy.data.materials.new('h');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];q=t.nodes.new('ShaderNodeVertexColor');q.layer_name='C';t.links.new(q.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.8;me.materials.append(m);o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o)
    c=[(.6,-8),(.3,-5),(-.6,-2.6),(.9,-.4),(2.0,1.8),(.8,4),(-.8,6),(-.2,8)];s.line([(x,y,f(x,y)-.17) for x,y in[(a[0]+(b[0]-a[0])*i/10,a[1]+(b[1]-a[1])*i/10) for a,b in zip(c,c[1:]) for i in range(10)]],.26,s.mat('#c9a878',rough=.9),typ='NURBS')
    # smerovník so značkami
    dr=s.mat('#6b4a30',rough=.8);x0,y0=-2.05,-3.3;z0=f(x0,y0);s.cyl((x0,y0,z0+1.45),.075,2.9,dr,n=20);s.cyl((x0,y0,z0+2.95),.11,.12,dr,n=20,r2=.02)
    for i,(cc,sm,zz) in enumerate((('#d8232f',1,2.6),('#1f6fe0',-1,2.2),('#1f9d4d',1,1.8),('#f2c21a',1,1.4))):
        sg=s.poly([(-.62*sm,-.15),(.5*sm,-.15),(.72*sm,0),(.5*sm,.15),(-.62*sm,.15)][::sm],-.03,.03,s.mat('#fff3d2',rough=.6),.008);sg.rotation_euler=(math.pi/2,0,0);sg.location=(x0+.28*sm,y0-.11,z0+zz)
        for d,c1 in((-.5,'#ffffff'),(0,cc),(.5,'#ffffff')):s.box((x0+.28*sm-.42*sm,y0-.155,z0+zz+d*.13),(.24,.02,.065),s.mat(c1,rough=.6,e=.15))
        for k in(0,1):s.box((x0+.28*sm+.12*sm,y0-.155,z0+zz+.045-k*.09),(.5-.14*k,.02,.028),s.mat('#5b4a38',rough=.8))
    def turista(x,y,c,v,ot,ru):
        g=f(x,y);osoba(s,(x,y,g+.03),c,v,ot,False);d=(math.sin(ot),-math.cos(ot));s.box((x-d[0]*.2*v,y-d[1]*.2*v,g+.5*v),(.24*v,.16*v,.34*v),s.mat(ru,rough=.7),.05,rot=(0,0,ot))
        for k in(-1,1):s.line([(x+k*.24*v*math.cos(ot)+d[0]*.1,y+k*.24*v*math.sin(ot)+d[1]*.1,g+.42*v),(x+k*.3*v*math.cos(ot)+d[0]*.3,y+k*.3*v*math.sin(ot)+d[1]*.3,g)],.013,s.mat('#d5dbe3',metal=.7))
    turista(.25,-4.3,'#c8102e',1.45,math.pi-.25,'#ffb52e');turista(-.75,-3.5,'#1f7ae0',1.35,math.pi+.1,'#23b39a');turista(1.05,-.6,'#ffb52e',1.15,math.pi-.3,'#8b5cf6');turista(1.9,1.3,'#8b5cf6',1.05,math.pi,'#ff6a3c')
    les(s,f,lambda x,y:abs(x-(.6 if y<0 else 1))>2.3+(y<-2)*.8 and not(x<0 and y<-2 and x>-3.6) and y<8.6,520,-13,13,-4.5,9,(.9,1.9),0,('#2f7d45','#27693f','#3b8f4a'))
    d=dom(s,'#b5793f','#5b3423',False);d.location=(3.1,3.6,f(3.1,3.6));d.rotation_euler=(0,0,-.35);d.scale=(1.35,)*3;s.point((2.9,2.6,f(3,2.6)+.6),22,(1,.6,.22),.15);hviezdy(s,130,17,20,8,16);s.point((-.3,-5.6,2.4),26,(1,.8,.5),.5)
    s.cam((0,-14.2,4.7),(0,.2,2.35),43);s.render('j-trasy-1',.5)
if W=='trasy2':
    s=S('mesto',**R);relief(s,he=.5,st=[(90,'#1c4a3c'),(400,'#23604a'),(800,'#2d6b52'),(1200,'#6b8a7d'),(1700,'#cfdbe0'),(2300,'#ffffff')]);K=nacitaj('trasy.json')['obce'];T=[]
    kod={o['kod']:o for o in O};m=s.mat('#ffd27a',e=.9);o0=None;n=0
    for k,v in K.items():
        t=v[1]
        if not t or k not in kod:continue
        n+=1;o=kod[k];T.append((t,o));x,y=xy(*o['p']);p=(x,y,vyska(*o['p'])+.035);q=.55+.9*min(1,t/60);
        if o0 is None:o0=s.sph((0,0,-60),.036,m,n=8)
        s.copy(o0,p,None,(q,q,q))
    T.sort(key=lambda a:-a[0]);print('obcí',n,[(o['n'],t) for t,o in T[:7]])
    for i,(t,o) in enumerate(T[:6]):x,y=xy(*o['p']);b=vyska(*o['p'])-.03;h=2.0*t/T[0][0];s.cyl((x,y,b+h/2),.1,h,s.mat('#ffb52e' if i==0 else '#29c7ff',e=.7,rough=.3),n=28);s.an(o['n'],(x,y,b+h))
    mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j-trasy-2',.5)
def pergamen(s,p,k=1,rz=0):
    m=s.mat('#f0d9a8',rough=.85);d=s.mat('#c79a5a',rough=.8);t=s.mat('#4a3018',rough=.8);o=[s.box((0,0,0),(1.5,.04,1.7),m,.01)]
    for z in(-.92,.92):o+=[s.cyl((0,0,z),.13,1.62,m,.02,(0,math.pi/2,0),24),s.cyl((0,0,z),.05,1.95,d,.01,(0,math.pi/2,0),16)]+[s.sph((x,0,z),.09,d,n=14) for x in(-1,1)]
    for i in range(6):w=1.1 if i%3!=2 else .75;o.append(s.box((-(1.1-w)/2+(.12 if i==0 else 0),-.035,.55-i*.17),(w-(.24 if i==0 else 0),.012,.045),t))
    o+=[s.box((-.45,-.035,.52),(.2,.014,.24),s.mat('#b3202c',rough=.6)),s.cyl((.4,-.05,-.55),.2,.06,s.mat('#c8202c',rough=.25,coat=1),.02,(math.pi/2,0,0),28),s.cyl((.4,-.085,-.55),.12,.03,s.mat('#e0404c',rough=.25,coat=1),.01,(math.pi/2,0,0),24)]
    e=spoj(s,o);e.location=p;e.rotation_euler=(-.12,0,rz);e.scale=(k,)*3;return e
if W=='zmien1':
    s=S('mesto',**NOC);f=lambda x,y:2.3*math.exp(-((x-1.2)**2/9+(y-5.6)**2/6))+max(0,y-8)**1.3*.2+.06*math.sin(x)*math.cos(y);krajina(s,f,-16,16,-9,20,'#2b5a37');vecer(s,10,.8);s.area((-7,-10,8),(0,0,1.5),4,700,(1,.82,.58),True)
    ka=s.mat('#b9ad97',rough=.9);ka2=s.mat('#9d917c',rough=.9);st=s.mat('#7a3327',rough=.7);w=s.mat('#ffb648',e=3);h0=f(1.2,5.4)-.15
    def veza(x,y,r,h,kr=True):
        z=f(x,y)-.3;s.cyl((x,y,z+h/2),r,h,ka,n=28);s.cyl((x,y,z+h),r*1.16,.22,ka2,n=28)
        for i in range(8):a=i*math.pi/4;s.box((x+r*1.05*math.cos(a),y+r*1.05*math.sin(a),z+h+.2),(.16,.16,.2),ka2,rot=(0,0,a))
        if kr:s.cyl((x,y,z+h+.75),r*1.12,1.15,st,n=28,r2=.02)
        for k in(.45,.78):s.box((x,y-r-.01,z+h*k),(.12,.05,.26),w)
    veza(-.7,4.7,.5,2.2);veza(3.1,4.7,.5,2.2);veza(1.2,6.7,.72,4.0);veza(-.2,6.6,.42,2.7)
    for a,b in(((-.7,4.7),(3.1,4.7)),((-.7,4.7),(-.2,6.6)),((3.1,4.7),(2.6,6.6))):
        L=math.dist(a,b);an=math.atan2(b[1]-a[1],b[0]-a[0]);x,y=(a[0]+b[0])/2,(a[1]+b[1])/2;s.box((x,y,h0+.45),(L,.24,1.7),ka,rot=(0,0,an))
        for i in range(int(L/.34)):q=(i+.5)/int(L/.34);s.box((a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,h0+1.4),(.17,.26,.2),ka2,rot=(0,0,an))
    s.box((1.2,4.54,h0+.25),(.56,.08,.95),s.mat('#3a2618',rough=.8));s.box((1.2,6.0,h0+1.1),(1.7,1.1,2.2),ka);strecha(s,1.2,6.0,h0+2.2,1.8,1.25,.8,st);[s.box((x,5.43,h0+1.75),(.16,.04,.3),w) for x in(.7,1.2,1.7)]
    s.point((1.2,3.6,h0+1.2),60,(1,.65,.3),.3)
    k=kostol(s,False);k.location=(-4.0,3.0,f(-4.0,3.0));k.scale=(1.0,)*3;s.point((-4.3,1.8,1),25,(1,.6,.25),.2)
    P=[dom(s,a,b,False,2.6) for a,b in(('#d8c19a','#8a6b3f'),('#c9ac80','#6e5230'),('#e2d2b2','#7d6038'))];schovaj(*P)
    for x,y,r in((-1.6,1.7,.1),(3.4,1.6,-.3),(4.6,2.8,-.2),(-5.2,1.0,.4),(1.9,2.1,-.1),(-4.6,3.8,.2),(5.4,.9,-.5)):s.copy(rnd.choice(P),(x,y,f(x,y)-.02),(0,0,r));s.point((x*.97,y-.95,f(x,y)+.4),9,(1,.6,.22),.12)
    c=[(.4,-8),(.2,-4),(-.2,-1),(.6,1.2),(1.2,3.6)];s.line([(x,y,f(x,y)-.16) for x,y in[(a[0]+(b[0]-a[0])*i/10,a[1]+(b[1]-a[1])*i/10) for a,b in zip(c,c[1:]) for i in range(11)]],.26,s.mat('#a98f66',rough=.9))
    pergamen(s,(-1.55,-3.1,1.35),1.18,.16);s.point((-1.4,-4.8,2),20,(1,.85,.6),.4)
    # pisár pri pulte
    br=s.mat('#6b4a30',rough=.8);s.box((1.65,-3.3,.5),(.1,.1,1),br);s.box((1.65,-3.3,.05),(.6,.5,.1),br,.02);s.box((1.65,-3.36,1.06),(1.0,.6,.06),br,.02,(.35,0,0));s.box((1.65,-3.39,1.12),(.7,.44,.03),s.mat('#fff1cf',rough=.8),0,(.35,0,0));osoba(s,(1.7,-2.72,.02),'#8b5cf6',1.6,0,False)
    s.line([(1.42,-3.3,1.2),(1.5,-3.2,1.45),(1.62,-3.1,1.72)],.022,s.mat('#f6f8ff',e=.5));s.cyl((2.05,-3.25,1.2),.06,.24,s.mat('#fff1cf',e=.2),n=16);s.sph((2.05,-3.25,1.37),.05,s.mat('#ffb52e',e=5),(1,1,1.7),12);s.point((2.05,-3.4,1.5),14,(1,.6,.2),.08)
    les(s,f,lambda x,y:y>8.6 or(abs(x)>5.8 and y>-1),420,-15,15,-1,18,(.9,1.7),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,120,17,20,7,15)
    s.cam((0,-14.2,5.2),(0,.3,2.0),42,shift=(0,.085));s.render('j-zmien-1',.5)
if W=='zmien2':
    s=S('mesto',**STUDIO);studio(s,.9,620);P=[(z['s'],z['p']) for z in G['zmienky'] if 11<=z['s']<=17];m=s.mat('#f0d9a8',rough=.85);d=s.mat('#e2c48a',rough=.85)
    def zvitok(c,st):q=spoj(s,[s.cyl((0,0,0),.12,1.05,c,.01,(0,math.pi/2,0),18),s.cyl((0,0,0),.124,.1,s.mat(st,rough=.5),0,(0,math.pi/2,0),18),s.cyl((0,-.13,0),.06,.03,s.mat('#c8202c',rough=.3,coat=1),.01,(math.pi/2,0,0),14)]);schovaj(q);return q
    A_=[zvitok(m,'#b3202c'),zvitok(d,'#b3202c')];B_=[zvitok(m,'#ffb52e'),zvitok(s.mat('#ffd98a',rough=.7,e=.25),'#ff8a1f')]
    # jeden zvitok = 20 obcí
    for i,(st,n) in enumerate(P):
        x=(i-(len(P)-1)/2)*1.24;k=max(1,round(n/20));pr=B_ if n==max(b for _,b in P) else A_;w=4;j=v=0
        while j<k:
            for a in range(w-(v%2)):
                if j<k:s.copy(rnd.choice(pr),(x+rnd.uniform(-.02,.02),(a-(w-1-(v%2))/2)*.25,.13+v*.212),(rnd.uniform(-.4,.4),0,rnd.uniform(-.03,.03)));j+=1
            v+=1
        s.an(f'h{i}',(x,0,.13+v*.212));s.an(f'd{i}',(x,-.5,0))
    s.cam((0,-15.5,5.6),(0,0,2.0),50,shift=(0,.035));s.render('j-zmien-2',.35)
if W=='mesta':
    s=S('mesto',**R);ms=set(nacitaj('mesta-statut.json')['kody']);C=['#2a7bd6','#23b39a','#8b5cf6','#1f9fc0','#4f86ff','#ffb52e','#d8487e','#5fae4b'];N={}
    for i,k in enumerate(G['kraje']):
        for r in k['r']:p=okraj(r);s.poly(p,-.1,.2,s.mat(C[i],rough=.45,coat=.4,e=.05),.012);s.line([(x,y,.215) for x,y in p],.011,s.mat('#ffffff',e=.25),True)
    m=s.mat('#fff0d0',rough=.6);w=s.mat('#ffc86a',e=1.8)
    pr=[]
    for q in range(3):
        o=[]
        for a,b,h in(((-.07,.02,.3),(.07,.03,.42),(0,-.07,.2)),((-.06,0,.42),(.07,-.02,.26),(.02,.08,.34)),((0,0,.36),(-.1,-.03,.2),(.1,.02,.27)))[q]:
            o.append(s.box((a,b,h/2),(.12,.12,h),m,.006));o+=[s.box((a+d,b-.062,.08+j*.1),(.03,.008,.045),w) for j in range(int(h/.1)-1) for d in(-.028,.028)]
        pr.append(spoj(s,o))
    schovaj(*pr)
    for o in O:
        if o['kod'] in ms:N[o['kraj']]=N.get(o['kraj'],0)+1;x,y=xy(*o['p']);s.copy(rnd.choice(pr),(x,y,.2),(0,0,rnd.uniform(-.4,.4)),(1.1,)*3)
    print(N);mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33.5,shift=(0,-.055));s.render('j-mesta-1',.45)
if W in('zoz','zoz2'):
    s=S('doplatky',**({**R,**STUDIO} if W=='zoz' else STUDIO));studio(s,.9,560,0);N=json.load(open(f'{PRAC}/D-doplatky.json'))['novyRok'];rnd.seed(4)
    def veza(x,n,pr,w=3,k=.62,y=0):
        j=v=0
        while j<n:
            for a in range(w):
                if j<n:s.copy(rnd.choice(pr),(x+(a-(w-1)/2)*1.04*k+rnd.uniform(-.02,.02),y+rnd.uniform(-.03,.03),(.25+v*.505)*k+.06),(0,0,rnd.uniform(-.05,.05)),(k,)*3);j+=1
            v+=1
        return(.505*v)*k+.06
    if W=='zoz':
        a=[balik(s,c) for c in('#ff5a4a','#ff7a5a','#ff9a3c')];b=[balik(s,c) for c in('#22c48a','#2fd3a0','#38c8ff')]
        for x,n,p,c in((-1.75,N['up'],a,'#ff5a4a'),(1.75,N['down'],b,'#2dffa6')):
            s.box((x,0,.03),(3.0,1.5,.06),s.mat('#14252b',rough=.3,coat=.6),.03);s.line([(x-1.5,-.76,.05),(x+1.5,-.76,.05)],.02,s.mat(c,e=1));h=veza(x,n,p,4);s.an('up' if x<0 else 'down',(x,-.3,h));sipka(s,(x+.0,0,h+(1.0 if x<0 else 1.15)),.95,c,x<0);s.an('dolu'+('U' if x<0 else 'D'),(x,-.8,0))
        osoba(s,(-.15,-1.5,0),'#f3f6fa',1.7,.3,False);osoba(s,(.55,-1.75,0),'#8b5cf6',1.5,-.4,False)
        s.cam((0,-19,6.4),(0,0,2.9),33.5,shift=(0,.055));s.render('j-zoz-1',.45)
    else:
        a=[balik(s,c,.6) for c in('#22c48a','#38c8ff','#8b5cf6')];b=[balik(s,'#4a5560',0)]
        # nové pribúdajú na polici, vyradené ležia v prepravke
        po=s.mat('#1b3038',rough=.35,coat=.5);sv=s.mat('#2dffa6',e=1.0)
        for i,z in enumerate((2.55,3.75,4.95)):
            s.box((0,.6,z),(6.2,1.0,.08),po,.02);s.line([(-3.1,.09,z+.0),(3.1,.09,z)],.018,sv)
        s.box((0,1.15,3.6),(6.3,.08,4.0),s.mat('#0f1f26',rough=.5));[s.box((x,.6,3.6),(.08,1.0,4.0),po,.02) for x in(-3.12,3.12)]
        n=N['new'];j=0
        for i,z in enumerate((4.95,3.75,2.55)):
            q=(n+i)//3;k=min(1,6.1/(q*.69)) # tri police rovnomerne, škatuľky sa zmenšia, aby sa zmestili
            for a_ in range(q):s.copy(rnd.choice(a),((a_-(q-1)/2)*.69*k,.5,z+.06+.3*max(k,.8)),(0,0,rnd.uniform(-.08,.08)*k),(.64*k,.64*k,1.2*max(k,.8)))
        pl=s.mat('#c0492f',rough=.6);X,Y=0,-2.1
        for q,d in(((X,Y-.75,.45),(3.9,.08,.9)),((X,Y+.75,.45),(3.9,.08,.9)),((X-1.95,Y,.45),(.08,1.5,.9)),((X+1.95,Y,.45),(.08,1.5,.9)),((X,Y,.05),(3.9,1.5,.08))):s.box(q,d,pl,.02)
        for i in range(N['gone']):s.copy(b[0],(X-1.55+(i%7)*.52+rnd.uniform(-.06,.06),Y+rnd.uniform(-.38,.38),.35+(i//7)*.24+rnd.uniform(0,.08)),(rnd.uniform(-.5,.5),rnd.uniform(-.5,.5),rnd.uniform(-1,1)),(.62,)*3)
        s.an('new',(0,-.0,5.4));s.an('gone',(0,Y-.8,.45));s.cam((0,-15,6.2),(0,0,2.55),44,shift=(0,.0));s.render('j-zoz-2',.4)
def lekaren(s):
    """Nočná lekáreň s okienkom a zvončekom"""
    b=s.mat('#e9f2ee',rough=.7);t=s.mat('#173b33',rough=.5);z=s.mat('#2dffa6',e=2.2);w=s.mat('#ffd9a0',e=1.5);r=s.mat('#10231f',rough=.5)
    s.box((0,.9,1.55),(5.2,2.2,3.1),b,.02);s.box((0,.9,3.2),(5.5,2.5,.22),t,.03);s.box((0,-.24,2.62),(5.1,.1,.52),t,.02)
    s.box((-1.45,-.24,1.2),(1.9,.1,1.9),r,.02);s.box((-1.45,-.28,1.2),(1.74,.06,1.74),w)
    for i,zz in enumerate((.75,1.25,1.75)): # polica s krabičkami vo výklade
        s.box((-1.45,-.34,zz-.16),(1.7,.1,.04),t)
        for j in range(7):s.box((-2.15+j*.235,-.36,zz-.02+(j%3)*.02),(.17,.08,.24+(j%3)*.04),s.mat(('#22c48a','#38c8ff','#f4f7f6','#ff8a3c','#8b5cf6','#f4f7f6','#ff5f7a')[(i*2+j)%7],rough=.4,e=.12))
    s.box((.35,-.24,1.08),(1.05,.1,2.1),r,.02);s.box((.35,-.28,1.35),(.85,.05,1.3),s.mat('#7fd8c0',e=.35));s.box((.72,-.33,.95),(.05,.06,.3),s.mat('#d5dbe3',metal=.8))
    # okienko a zvonček
    s.box((1.78,-.25,1.45),(1.05,.12,.95),r,.03);s.box((1.78,-.3,1.45),(.88,.06,.78),s.mat('#ffc870',e=2.6));s.box((1.78,-.45,.98),(1.15,.35,.07),t,.02);s.box((1.12,-.27,1.32),(.14,.06,.24),s.mat('#dfe7ee',rough=.3),.02);s.sph((1.12,-.32,1.34),.045,s.mat('#ff4a3d',e=2),n=16)
    s.cyl((1.78,-.27,1.38),.17,.44,s.mat('#ffffff',rough=.7),.05,n=20,r2=.13);s.sph((1.78,-.3,1.7),.13,s.mat('#e8b893',rough=.6),n=18);s.sph((1.78,-.28,1.75),.135,s.mat('#5b3423',rough=.8),(1,1,.8),18)
    s.cross((-2.05,-.42,2.62),.2,z,h=.05,up=True);s.cross((3.1,-.75,3.15),.5,z,h=.14,up=True);s.box((2.85,-.3,3.15),(.1,.9,.08),t)
    for i in range(7):s.box((-1.4+i*.34,-.31,2.62),(.22 if i%2 else .16,.03,.2),s.mat('#dffff2',e=1.1),.02)
    s.point((3.0,-1.7,3.0),70,(.1,1,.55),.3);s.point((1.75,-1.3,1.4),40,(1,.7,.3),.2);s.point((-1.45,-1.2,1.2),35,(1,.8,.5),.3)
    s.an('okienko',(1.78,-.5,1.45));s.an('zvoncek',(1.12,-.35,1.32))
if W in('lek1','lek1b'):
    s=S('doplatky',**({**R,**NOC} if W=='lek1' else NOC));f=lambda x,y:max(0,y-5)**1.3*.2;krajina(s,f,-16,16,-10,20,'#24433a');vecer(s,10,.55);lekaren(s)
    s.poly([(-9,-10),(9,-10),(9,-.3),(-9,-.3)],-.1,.03,s.mat('#3d4857',rough=.7));dl=s.mat('#4c596b',rough=.6)
    for i in range(-9,10):
        for j in range(4):
            if(i+j)%2:s.box((i*.62,-.75-j*.6,.035),(.58,.56,.02),dl)
    P=[dom(s,a,b,True) for a,b in(('#f4e6cb','#8e3b2a'),('#d9a066','#5b3423'),('#dfe7ee','#8e3b2a'))];schovaj(*P)
    for x,y,r in((-4.7,2.2,.3),(4.9,2.4,-.3),(-3.4,5.2,.1),(3.0,5.3,-.1),(-6.8,3.9,.4),(6.8,4.0,-.4),(0,6.4,0)):s.copy(rnd.choice(P),(x,y,f(x,y)),(0,0,r),(1.5,)*3);s.point((x*.97,y-1.4,f(x,y)+.6),16,(1,.6,.22),.12)
    osoba(s,(1.55,-1.75,.04),'#c8102e',1.75,math.pi+.08);osoba(s,(.55,-2.5,.04),'#1f7ae0',1.75,math.pi-.3);osoba(s,(.05,-2.25,.04),'#ffb52e',1.15,math.pi-.4)
    for x in(-3.3,3.9):s.cyl((x,-1.7,1.7),.045,3.4,s.mat('#1a2430',metal=.6),n=14);s.sph((x,-1.7,3.45),.17,s.mat('#ffe2a8',e=4),n=18);s.point((x,-1.9,3.2),60,(1,.75,.4),.2)
    for _ in range(300):s.sph((rnd.uniform(-6,6),rnd.uniform(-6,4),rnd.uniform(.3,9)),rnd.uniform(.012,.028),s.mat('#ffffff',e=.8),n=6)
    les(s,f,lambda x,y:y>7.4 or abs(x)>7.6,320,-14,14,1,18,(1.1,2.2));hviezdy(s,130,17,20,7,17)
    if W=='lek1':s.cam((0,-15.5,4.4),(0,0,2.35),36);s.render('j-lek-1',.5)
    else:s.cam((2.6,-8.8,2.6),(1.05,-.2,1.75),42,shift=(0,.02));s.render('j-lek-2',.5)
if W=='lek2':
    s=S('doplatky',**R);relief(s,he=.5,st=TZ);r=json.load(open(f'{DOPLATKY}/data/lekarne_reg.json'))['lekarne'].values();m=s.mat('#2dffa6',e=1.2);o0=s.sph((0,0,-60),.045,m,n=10);n=0
    for l in r:
        if re.search('lekáreň|pobočka',l['d'],re.I) and l.get('g'):x,y=xy(*l['g']);s.copy(o0,(x,y,vyska(*l['g'])+.04+.02*rnd.random()));n+=1
    print('lekární na mape',n);mapa_svetla(s);s.cam((0,-12.4,14.6),(0,-.1,0),33,shift=(0,.055));s.render('j-lekmapa-1',.6)
if W=='kup1':
    s=S('doplatky',**R,bg=(.004,.011,.024));f=lambda x,y:max(0,y-6)**1.35*.32*(1+.25*math.sin(x*.5+1))+.05*math.sin(x)*math.cos(y);krajina(s,f,-17,17,-12,22,'#2a5f42');vecer(s,10,.7);s.area((0,-11,9),(0,0,1),5,700,(1,.86,.66),True)
    b=s.mat('#fbf0d8',rough=.6);t=s.mat('#e6cf9f',rough=.6);st=s.mat('#2f7a66',rough=.45,coat=.4);w=s.mat('#ffc25a',e=2.4)
    # kolonáda s kupolou
    s.box((0,4.4,1.3),(8.6,1.6,2.6),b,.02);s.box((0,4.4,2.68),(8.9,1.9,.18),t,.02);s.box((0,3.25,.2),(8.9,1.0,.4),t,.02);s.box((0,3.2,2.5),(8.9,1.0,.2),t,.02)
    for i in range(12):s.cyl((-4.1+i*8.2/11,2.85,1.4),.12,2.1,b,n=24);s.cyl((-4.1+i*8.2/11,2.85,2.36),.17,.1,t,n=20)
    for i in range(9):s.box((-3.6+i*.9,3.57,1.35),(.42,.05,1.3),w)
    s.cyl((0,4.2,3.2),1.35,1.0,b,n=48);s.sph((0,4.2,3.65),1.42,st,(1,1,.85),48);s.cyl((0,4.2,5.0),.14,.4,t,n=20);s.sph((0,4.2,5.25),.13,s.mat('#ffd35a',e=.6),n=16)
    for i in range(7):a=-math.pi/2+(i-3)*.42;s.box((1.36*math.cos(a),4.2+1.36*math.sin(a),3.2),(.24,.05,.55),w,rot=(0,0,a+math.pi/2))
    s.point((0,2.55,1.9),110,(1,.7,.35),.03)
    # bazén: okraj, voda, para, ľudia
    ko=s.mat('#e9ddc6',rough=.5);dl=s.mat('#8a7f6e',rough=.8);s.poly([(-9,-12),(9,-12),(9,2.6),(-9,2.6)],-.1,.07,dl);R_=2.9
    s.cyl((0,-2.6,.12),R_+.35,.26,ko,.06,n=96);s.cyl((0,-2.6,.24),R_,.06,s.mat('#0c6f86',rough=.08,e=.22,coat=1),n=96)
    for q in(.8,1.5,2.2):s.tor((.15*q,-2.6,.272),q,.012,s.mat('#9fe9f5',e=.5))
    for i in range(6):a=i*math.pi/3;s.point((2.2*math.cos(a),-2.6+2.2*math.sin(a),.55),9,(.2,.9,1),.15)
    ko_=s.mat('#e8b893',rough=.6)
    for x,y,c in((-1.5,-2.2,'#5b3423'),(-.5,-1.4,'#e9e9ee'),(1.2,-1.9,'#b5793f'),(1.7,-3.2,'#1d1410'),(-.9,-3.6,'#dfe3ea'),(.3,-2.9,'#5b3423')):
        s.sph((x,y,.62),.2,ko_,n=20);s.sph((x,y+.02,.7),.21,s.mat(c,rough=.8),(1,1,.75),20);s.sph((x,y,.3),.27,ko_,(1.25,.8,.55),20)
        for k in(-1,1):s.sph((x+k*.42,y-.12,.29),.09,ko_,(1.6,1,.7),12)
    s.sc.cycles.transparent_max_bounces=48;pa=s.mat('#ffffff',rough=1,alpha=.045,e=.25)
    for _ in range(16):a=rnd.uniform(0,6.28);r=rnd.uniform(0,2.6);h=rnd.uniform(.5,2.3);s.sph((r*math.cos(a),-2.6+r*math.sin(a),h),rnd.uniform(.22,.5)*(1+h*.2),pa,(1.2,1,.75),14)
    for x,y,c,v in((-3.55,-3.4,'#ffffff',1.5),(3.6,-2.1,'#ffe2e6',1.5)):osoba(s,(x,y,.04),c,v,.3 if x<0 else -.4,False)
    for x in(-4.3,4.3):
        s.cyl((x,-.6,.04),.5,.1,ko,n=30);s.sph((x,-.6,.35),.42,s.mat('#2f8f4e',rough=.8),(1,1,.8),16)
    les(s,f,lambda x,y:y>7.6 or abs(x)>5.9 and y>.4,560,-15,15,.4,20,(1,2.0),.15,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,140,17,20,8,18)
    s.cam((0,-17.5,8.8),(0,.1,1.55),38,shift=(0,-.085));s.render('j-kup-1',.45)
def kupele():
    """Miesta s kúpeľmi; osady, ktoré nie sú obcou, majú polohu zapísanú ručne"""
    osady={'Bardejovské Kúpele':(49.3297,21.2742),'Tatranská Polianka':(49.1197,20.1847),'Nový Smokovec':(49.1383,20.2114),'Horný Smokovec':(49.1433,20.2425),'Tatranská Kotlina':(49.2292,20.3225),'Tatranské Zruby':(49.1322,20.1997),'Nová Polianka':(49.1219,20.1739)};okres={'Kováčová':'Zvolen','Lúčky':'Ružomberok'};r={}
    for n in json.load(open(f'{PRAC}/D-doplatky.json'))['kupele']['miesta']:
        c=[o['p'] for o in O if o['n']==n and o['okr']==okres.get(n,o['okr'])];r[n]=osady[n] if n in osady else c[0];assert n in osady or len(c)==1,n
    return r
if W=='kup2':
    s=S('doplatky');relief(s,he=.5,st=[(90,'#1c4a3c'),(400,'#23604a'),(800,'#2d6b52'),(1200,'#6b8a7d'),(1700,'#cfdbe0'),(2300,'#ffffff')]);P=kupele();vo=s.mat('#35d6ff',e=.7,rough=.15,coat=1);ko=s.mat('#f4ead6',rough=.5);pa=s.mat('#ffffff',alpha=.16,e=.2,rough=1)
    q=spoj(s,[s.cyl((0,0,.03),.15,.07,ko,.01,n=32),s.cyl((0,0,.065),.12,.02,vo,n=32)]);p=spoj(s,[s.sph((x,y,z),r,pa,n=12) for x,y,z,r in((0,0,.17,.055),(.03,.01,.25,.045),(-.02,0,.32,.035))]);schovaj(q,p)
    for n,(la,lo) in P.items():x,y=xy(la,lo);h=vyska(la,lo);s.copy(q,(x,y,h));s.copy(p,(x,y,h));s.an(n,(x,y,h+.1))
    print(len(P));s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-12.4,13.2),(-.0,.1,0),45.5);s.render('j-kup-2',.45)
def snemovna(s,F,svieti=lambda i:False):
    """Sála so 150 poslancami za lavicami"""
    la=s.mat('#7a5230',rough=.45,coat=.4)
    for rad in range(7):
        r=1.5+rad*.52;s.poly([((r+.26*g)*math.cos(t),(r+.26*g)*math.sin(t)) for g,rng in((1,range(49)),(-1,range(48,-1,-1))) for t in[math.pi*j/48 for j in rng]],0,.1+rad*.16,s.mat('#15233f',rough=.35,coat=.4),0)
        s.poly([((r-.17+.04*g)*math.cos(t),(r-.17+.04*g)*math.sin(t)) for g,rng in((1,range(49)),(-1,range(48,-1,-1))) for t in[math.pi*j/48 for j in rng]],.1+rad*.16,.1+rad*.16+.2,la,0)
    for i,(a,x,y,rad) in enumerate(polkruh()):osoba(s,(x,y,.02+rad*.16),F(i),.62,math.atan2(-x,y),False)
    m=s.mat('#22365f',rough=.3,coat=.5);s.cyl((0,.05,.08),.95,.16,m,.04);s.box((0,.0,.42),(.62,.3,.55),la,.03);osoba(s,(0,.28,.16),'#f3f6fa',.72,0,False);s.line([(.12,-.1,.7),(.1,-.12,.86)],.012,s.mat('#d5dbe3',metal=.8))
if W in('sch1','sch2'):
    s=S('fakticka',**({**R,**STUDIO} if W=='sch1' else STUDIO));s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,2,.5),5,620,(1,.93,.82),True);P=['#2f5bd8','#3b4a6b','#5a6f9c','#23365e','#7a88a8','#41618f']
    if W=='sch1':
        snemovna(s,lambda i:P[(i*7)%6])
        for x in(-3.6,3.6):s.point((x,4.6,3.4),60,(1,.75,.4),.3)
        s.cam((0,-13.5,11),(0,2.1,.6),38,shift=(0,.05));s.render('j-sch-1',.45)
    else:
        for d in(0,):snemovna(s,lambda i:'#ffb52e' if i<30 else '#3b4a6b')
        s.cam((0,-12.2,9.9),(0,2.0,0),46,shift=(0,.03));s.render('j-sch-2',.45)
if W=='vyb':
    s=S('fakticka',**R,**{'bg':(.0012,.0025,.007)});s.floor(0,(.006,.01,.022),.3);s.lights(.6,10);s.area((0,-10,10),(0,0,0),5,700,(1,.93,.82),True);V_=[x['c'] for x in json.load(open(f'{PRAC}/D-fakticka.json'))['vybory']];P=['#2f5bd8','#c8102e','#23b39a','#8b5cf6','#ffb52e','#5a6f9c','#e0457b','#38c8ff'];st=s.mat('#7a5230',rough=.35,coat=.6);pap=s.mat('#f4f7ff',rough=.6);kr=s.mat('#14233f',rough=.35,coat=.5)
    riad=[4,3,4,4,4];i=0;assert sum(riad)==len(V_)
    for r,q in enumerate(riad):
        for c in range(q):
            n=V_[i];x,y=(c-(q-1)/2)*2.05,4.3-r*2.1;R0=.36 if n<20 else .5;s.cyl((x,y,.03),R0+.55,.06,kr,.02,n=48);s.cyl((x,y,.25),.07,.4,st,n=14);s.cyl((x,y,.46),R0,.06,st,.02,n=48)
            for k in range(n):a=2*math.pi*k/n+.2;osoba(s,(x+(R0+.24)*math.cos(a),y+(R0+.24)*math.sin(a),.05),P[(k*3+i)%8],.55,a-math.pi/2,False)
            for k in range(0,n,2):a=2*math.pi*k/n+.2;s.box((x+R0*.68*math.cos(a),y+R0*.68*math.sin(a),.5),(.1,.13,.012),pap,rot=(0,0,a))
            s.an(f'v{i}',(x,y,.6));i+=1
    s.cam((0,-18.5,11.6),(0,-.1,0),39,shift=(0,.055));s.render('j-vyb-1',.4)
def spis(s,c='#ffb52e',e=.4):
    """Návrh zákona: zväzok papiera so stužkou"""
    q=spoj(s,[s.box((0,0,0),(.78,.16,1.05),s.mat('#eef3fd',rough=.5),.015),s.box((0,-.085,.34),(.5,.012,.08),s.mat(c,e=e)),*[s.box((-.04*(j==3),-.085,.16-j*.13),(.56-.12*(j==3),.012,.04),s.mat('#8fa2c8')) for j in range(4)],s.cyl((.24,-.1,-.38),.09,.04,s.mat('#d23a4a',coat=1,rough=.3),.01,(math.pi/2,0,0),20)]);schovaj(q);return q
if W=='vyb2':
    s=S('fakticka',**STUDIO);studio(s,.8,620);P=['#2f5bd8','#c8102e','#23b39a','#8b5cf6','#ffb52e','#5a6f9c','#e0457b','#38c8ff'];st=s.mat('#7a5230',rough=.3,coat=.7);R0=1.75
    s.cyl((0,0,.03),3.5,.06,s.mat('#14233f',rough=.35,coat=.5),.03,n=96);s.cyl((0,0,.45),.3,.8,st,n=30);s.cyl((0,0,.92),R0,.12,st,.04,n=96);s.tor((0,0,.98),R0*.55,.014,s.mat('#ffb52e',e=.6))
    for k in range(12):
        a=2*math.pi*k/12+math.pi/12;osoba(s,((R0+.52)*math.cos(a),(R0+.52)*math.sin(a),.05),P[(k*3)%8],1.35,a-math.pi/2,False)
        s.box((R0*.74*math.cos(a),R0*.74*math.sin(a),.995),(.28,.36,.02),s.mat('#f4f7ff',rough=.6),rot=(0,0,a));s.line([(R0*.8*math.cos(a+.16),R0*.8*math.sin(a+.16),1.02),(R0*.68*math.cos(a+.19),R0*.68*math.sin(a+.19),1.02)],.014,s.mat(P[(k*5)%8],e=.3))
    b=spis(s);s.copy(b,(0,0,1.62),(-.12,0,.1),(1.05,)*3);s.point((0,-.6,3.2),70,(1,.86,.6),.05)
    s.cam((0,-10.6,6.4),(0,0,.95),46,shift=(0,-.1));s.render('j-vyb-2',.45)
if W=='skr1':
    s=S('fakticka',**STUDIO);studio(s,.7,560);m1=s.mat('#4f86ff',e=.9);m2=s.mat('#ffb52e',e=1.0);dr=s.mat('#14233f',rough=.35,coat=.5)
    # dve dráhy: bežná s kalendármi, skrátená priama
    for y,m in((2.2,m1),(-1.7,m2)):s.box((0,y,.05),(8.4,1.9,.1),dr,.03);[s.line([(-4.2,y+d,.11),(4.2,y+d,.11)],.022,m) for d in(-.95,.95)]
    def brana(x,y,c):
        m=s.mat(c,e=.5,rough=.3);[s.box((x,y+d,.75),(.14,.14,1.5),m,.03) for d in(-.8,.8)];s.box((x,y,1.52),(.18,1.78,.18),m,.03)
    def kal(x,y):
        s.box((x,y,.52),(.82,.12,.82),s.mat('#f4f7ff',rough=.5),.03);s.box((x,y-.065,.84),(.82,.03,.2),s.mat('#4f86ff',e=.4))
        for i in range(12):s.box((x-.27+(i%4)*.18,y-.066,.62-(i//4)*.17),(.11,.02,.1),s.mat('#8fa2c8'))
    for x in(-1.9,.7,3.3):brana(x,2.2,'#4f86ff')
    for x in(-.6,2.0):kal(x,2.2)
    a=spis(s,'#4f86ff');s.copy(a,(-3.2,2.2,.68),(-.1,0,.1),(1.05,)*3);osoba(s,(-3.95,2.0,.1),'#3b4a6b',1.3,.6,False)
    b=spis(s);s.copy(b,(2.2,-1.7,.85),(-.1,.28,.12),(1.2,)*3)
    for i,(z,l,yy) in enumerate(((.4,2.6,-.35),(.75,3.6,0),(1.1,2.4,.3),(.6,1.8,.45),(1.3,1.5,-.1))):s.line([(1.45-l,-1.7+yy*.6,z),(1.45,-1.7+yy*.6,z)],.028,s.mat('#ffd27a',e=1.4))
    for x in(3.05,3.4,3.75):brana(x,-1.7,'#ffb52e')
    s.an('bez',(-3.6,2.2,1.6));s.an('skr',(-2.6,-1.7,1.2));s.cam((0,-13.5,9.2),(0,.1,.5),43,shift=(0,.03));s.render('j-skr-1',.5)
if W=='skr2':
    s=S('fakticka',**R,bg=(.0012,.0025,.007));studio(s,.8,560);Q=json.load(open(f'{PRAC}/D-fakticka.json'))['skratene'];C=['#3fd0ff','#ffb52e','#8f6bff','#ff6fae']
    for i,(r,n) in enumerate(Q):
        x=(i-1.5)*1.62;p=[spis(s,C[i],.7)];q=p[0];s.cyl((x,0,.04),.74,.08,s.mat('#14233f',rough=.3,coat=.6),.02);s.tor((x,0,.08),.72,.022,s.mat(C[i],e=1))
        for j in range(n):s.copy(q,(x+rnd.uniform(-.03,.03),rnd.uniform(-.03,.03),.16+j*.158),(-math.pi/2,0,rnd.uniform(-.09,.09)),(1.05,.92,.8))
        s.an(f'h{i}',(x,0,.2+n*.158));s.an(f'd{i}',(x,-.8,0))
    s.cam((0,-18,7.4),(0,0,2.35),36,shift=(0,.0));s.render('j-skr-2',.4)
