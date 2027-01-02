"""Faktická poznámka, 1. až 14. marca 2027: python3 fm1.py fm-<názov> (náhľad PCT=35).
Predpona fm- je povinná. Videá 1080 × 1920 sa hýbu od prvej snímky: ziv() vykreslí celý obraz v prvej polohe a výrez s ostatnými polohami
(socialne/grafika/fm-<n>.jpg, fm-<n>-p.jpg, súradnice v fm-pohyb.json), prehráva ich POHYB.polohy v reels.js.
Videá: jed jdl des mil jas str slb guv lim rob lis krz vla ins ste dop ozn ref vyz zad pok zap.
Malým vlajkám na budovách dokreslí znak znak.py. Príspevky 1080 × 1350 (dvojice s 1 a 2): zak okv kon cna sta pam sus zen tel par dem spr obc dni."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('f4')).items() if not k.startswith('__')})
from PIL import Image
import shutil
from kit import G as _G,xy
W=W.removeprefix('fm-');rnd.seed(127);PI=math.pi;KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));HOT=int(os.environ.get('PCT','100'))==100
dom=import_module('dedina').dom;palac=import_module('januar-3-fakticka').palac
def kon(s,n,g=.45):bez_odleskov();s.render('fm-'+n,g)
def kpo(s,n,z=2.0,g=.45,l=43):kp(s,na=(0,.4,z),l=l);kon(s,n,g)
def G(f,p=(0,0,0),r=(0,0,0),k=1):
    """Všetko, čo f postaví okolo nuly, ako jeden celok, ktorým sa dá hýbať"""
    P=set(bpy.data.objects);f();return skup(s,[o for o in bpy.data.objects if o not in P and o.parent is None and o.location.z>-50],p,r,k)
def deti(o):return [o]+[x for c in o.children for x in deti(c)]
def ziv(s,n,na,N,V,m=.02,g=.45,sv=()):
    """N polôh pohyblivých vecí V; sv = svetlá, ktoré vo videu dýchajú: (x,y,z,polomer,'r,g,b')"""
    bez_odleskov();vl=bpy.context.view_layer;X=[];Y=[];M=[x for o in V for x in deti(o) if x.type!='EMPTY']
    for f in range(N):
        na(f);vl.update()
        for o in M:
            for c in o.bound_box:v=world_to_camera_view(s.sc,s.c,o.matrix_world@Vector(c));X.append(v.x);Y.append(1-v.y)
    x0,x1,y0,y1=max(0,min(X)-m),min(1,max(X)+m),max(0,min(Y)-m),min(1,max(Y)+1.6*m);rn=s.sc.render;im=[]
    for f in range(N):
        na(f);rn.use_border=f>0;rn.border_min_x,rn.border_max_x,rn.border_min_y,rn.border_max_y=x0,x1,1-y1,1-y0
        s.render('fm-'+n if f==0 else 'fm-'+n+'-x',g);im.append(Image.open(f"{PRAC}/o/fm-{n}{'' if f==0 else '-x'}.jpg").convert('RGB'))
    w,h=im[0].size;b=(round(w*x0)+1,round(h*y0)+1,round(w*x1)-1,round(h*y1)-1);c=[i.crop(b) for i in im];st=-(-N//4) if (b[3]-b[1])*N>16000 else N
    sl=-(-N//st);P=Image.new('RGB',((b[2]-b[0])*sl,(b[3]-b[1])*st));[P.paste(q,((i//st)*(b[2]-b[0]),(i%st)*(b[3]-b[1]))) for i,q in enumerate(c)];P.save(f'{PRAC}/o/fm-{n}-p.jpg',quality=88)
    SV=[[round(v.x*1080),round((1-v.y)*1920),r,f] for x,y,z,r,f in sv for v in[world_to_camera_view(s.sc,s.c,Vector((x,y,z)))]];print('výrez',b,'podiel',round((x1-x0)*(y1-y0),2))
    if HOT:
        import fcntl
        for e in('','-p'):shutil.copy(f'{PRAC}/o/fm-{n}{e}.jpg',KAM)
        with open(f'{KAM}/.fm.lock','w') as z:fcntl.flock(z,2);q=f'{KAM}/fm-pohyb.json';J=json.load(open(q)) if os.path.exists(q) else {};J[n]=dict(n=N,v=[b[0],b[1],b[2]-b[0],b[3]-b[1]],r=st,sv=SV,an=json.load(open(f'{PRAC}/o/fm-{n}.json')));json.dump(dict(sorted(J.items())),open(q,'w'),ensure_ascii=False,indent=0)
CIS=dict(mil=(8576,5030),ai=(72,65,228),kon=(364,382)) # počty z prepisov, overuje socialne/cisla.mjs
def kmit(f,N):return .5-.5*math.cos(2*PI*f/N)
def hod(s,x,y,z,k,hh=10,mm=0):
    """Veľké hodiny, vráti sekundovú ručičku"""
    s.cyl((x,y,z),k,.24*k,s.mat('#23365e',rough=.3,coat=.8),.04,RX,80);s.cyl((x,y-.1*k,z),.88*k,.1*k,s.mat('#fffaf0',rough=.5,e=.35),0,RX,80);s.tor((x,y-.13*k,z),.92*k,.05*k,zl_(s),RX);t=s.mat('#1b2744')
    for i in range(12):a=i*PI/6;q=s.box((x+math.sin(a)*.74*k,y-.17*k,z+math.cos(a)*.74*k),((.09 if i%3==0 else .045)*k,.02,(.18 if i%3==0 else .11)*k),t);q.rotation_euler=(0,a,0)
    for a,l,w in((hh*PI/6+mm*PI/360,.46,.09),(mm*PI/30,.66,.06)):s.line([(x,y-.2*k,z),(x+math.sin(a)*l*k,y-.2*k,z+math.cos(a)*l*k)],w*k*.5,t)
    return G(lambda:(s.box((0,0,.3*k),(.035*k,.02,.95*k),s.mat('#e0243a',e=.6)),s.cyl((0,0,0),.06*k,.05*k,s.mat('#e0243a',e=.4),0,RX,24)),(x,y-.25*k,z))
# ---------- videá
if W=='jed': # zlatá jednotka a prvé zákony
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.7,.5,'#ffc04d',2.3);j=G(lambda:napis(s,'1',(0,0,0),7.6,s.mat('#ffc23a',metal=.85,rough=.2,e=.15),h=.5),(0,1.7,z+2.75));L=[G(lambda:zakon3(s,(0,0,0),.78,c,t,.34,(0,0,0)),p) for c,t,p in(('#1f4fc0','ZÁKON',(-2.55,1.0,2.9)),('#c8102e','ZÁKON',(2.55,1.0,2.9)))];konfety(s,60,1.4,3.5,8.3)
    P_(s,[(-3.5,-1.2,'#1f7ae0'),(-2.4,-1.6,'#ffb52e',1.2),(-1.2,-1.5,'#c8102e'),(.2,-1.8,'#23b39a'),(1.5,-1.5,'#8b5cf6'),(2.7,-1.6,'#3b4a6b',1.3),(3.6,-1.1,'#ff6a3c')],1.75);s.point((0,-2.0,5),46,(1,.88,.68),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        q=2*PI*f/12;j.rotation_euler=(0,0,.5*math.sin(q));[(setattr(o,'location',(o.location.x,1.0,2.9+.22*math.sin(q+i*PI))),setattr(o,'rotation_euler',(0,.1*math.sin(q+i*2),(.25,-.25)[i]))) for i,o in enumerate(L)]
    ziv(s,'jed',na,12,[j]+L,sv=[(0,1,3,330,'255,205,110')])
if W=='jdl': # jedlo na dvoch poschodiach stola
    s=S('fakticka',**RS);stena(s);la=s.mat('#c08a4f',rough=.45,coat=.4);ob=s.mat('#f6f8fc',rough=.7);HO=[];Z_=(3.35,1.25)
    for y,zz in((1.9,Z_[0]),(.5,Z_[1])):s.box((0,y,zz-.08),(8.2,1.5,.14),la,.04);s.box((0,y-.78,zz-.32),(8.2,.05,.5),s.mat('#1f4fc0',rough=.6),.02);[s.box((i*1.02-3.6,y-.81,zz-.5),(.5,.03,.22),s.mat('#ffc04d',e=.3),.02) for i in range(8)]
    s.box((0,2.1,Z_[0]/2-.1),(8.0,1.2,Z_[0]-.2),s.mat('#14233f',rough=.6),.02);ta=lambda:s.cyl((0,0,.03),.95,.07,s.mat('#eef3fb',rough=.25,coat=.8),.03,n=50)
    def chl():
        ta();k=s.mat('#b8742e',rough=.65);s.sph((0,0,.5),.85,k,(1,.62,.58),40);[s.line([(x-.12,-.42,.62),(x,-.12,.97),(x+.12,.2,.92)],.04,s.mat('#f0cf98',rough=.8),typ='NURBS') for x in(-.4,0,.4)]
    def mas():
        ta();m=s.mat('#ffd94f',rough=.4,coat=.3,e=.06);s.box((.12,0,.38),(1.05,.62,.6),m,.05);s.box((-.62,0,.34),(.1,.62,.6),m,.03,rot=(0,-.5,0))
    def roz():
        ta();m=s.mat('#d3903c',rough=.55,coat=.2);[s.sph((.68*math.sin(a),-.05-.25*math.cos(a)*.4,.34+.0*a),.34*(1-.5*abs(a)/1.3),m,(1,.95,.95),24) for a in np.linspace(-1.3,1.3,15)];[s.sph((.64*math.sin(a),-.3-.1*math.cos(a),.55),.025,s.mat('#fff3d6'),n=8) for a in np.linspace(-1,1,12)]
    def kav():
        ta();b=s.mat('#ffffff',rough=.2,coat=1);s.cyl((0,0,.52),.42,.85,b,.03,n=50,r2=.58);s.cyl((0,0,.945),.52,.02,s.mat('#3a1f10',rough=.15,coat=1),0,n=50);s.tor((.68,0,.55),.24,.07,b,RX);srdce3(s,(0,-.5,.5),.2,'#c8102e')
    def cuk():
        ta();m=s.mat('#ffffff',rough=.5,e=.12);[s.box((x,y,zz),(.36,.36,.36),m,.04,rot=(0,0,r)) for x,y,zz,r in((-.42,0,.25,.1),(0,.05,.25,-.1),(.42,0,.25,.15),(-.2,0,.62,.3),(.22,.02,.62,-.2),(0,0,.99,.4))]
    def mli():
        ta();b=s.mat('#f8faff',rough=.35,coat=.5);m=s.mat('#1f7ae0',rough=.35,coat=.5);s.box((0,0,.62),(.72,.62,1.1),b,.02);s.box((0,0,.32),(.74,.64,.4),m,.02);stit(s,0,0,1.17,.72,.62,.35,b);s.box((0,0,1.6),(.72,.06,.2),m,.01);napis(s,'MLIEKO',(0,-.33,.85),.17,s.mat('#1f4fc0'),h=.01)
    N_J=('chl','mas','roz','kav','cuk','mli')
    for i,(f_,n_) in enumerate(zip((chl,mas,roz,kav,cuk,mli),N_J)):
        x=(i%3-1)*2.65;y=(1.8,.35)[i//3];zz=Z_[i//3];HO.append((G(f_,(x,y,zz),k=1.12),zz));s.an(n_,(x,y-.85,zz-.32))
    P_(s,[(-3.6,-1.5,'#1f7ae0'),(-2.5,-1.9,'#ffb52e',1.2),(-.9,-1.9,'#c8102e',1.3),(.9,-1.9,'#23b39a',1.3),(2.4,-1.9,'#8b5cf6',1.3),(3.6,-1.5,'#3b4a6b')],1.5);s.point((0,-2.4,5.4),50,(1,.88,.66),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        for i,(o,zz) in enumerate(HO):v=max(0,math.sin(2*PI*(f/12-i/6)));o.location.z=zz+.5*v;o.rotation_euler=(0,.14*math.sin(2*PI*(f/12-i/6))*(v>0),0)
    ziv(s,'jdl',na,12,[o for o,_ in HO],sv=[(0,0,4,420,'255,210,140')])
if W=='des': # desať hodín večer, rad pred volebnou miestnosťou
    s=S('fakticka',**RN);noc3(s,L=300);namestie3(s,4.6,5.2);b=s.mat('#e9dfc8',rough=.7);s.box((0,3.4,2.6),(7.6,1.6,5.2),b,.03);s.box((0,3.3,5.3),(8.0,1.9,.25),s.mat('#24365c',rough=.4),.03);w=s.mat('#ffca70',e=2.2);[s.box((x,2.56,zz),(.8,.06,1.15),w,.02) for x in(-2.9,2.9) for zz in(1.5,3.9)];s.box((0,2.52,1.25),(1.9,.1,2.5),s.mat('#ffdf9a',e=1.5),.02);[s.box((q*1.02,2.45,1.28),(.14,.2,2.6),s.mat('#5a3a22',rough=.5),.02) for q in(-1,1)];s.box((0,2.45,2.68),(2.4,.2,.5),s.mat('#1f4fc0',rough=.5,e=.25),.04);napis(s,'VOĽBY',(0,2.32,2.68),.42,s.mat('#ffffff',e=1));r=hod(s,0,2.5,4.15,1.05);s.point((0,1.2,2),40,(1,.8,.45),.4)
    V=[osoba(s,(x,y,.05),c,v,PI+.2*math.sin(i*3),False) for i,(x,y,c,v) in enumerate(((.1,1.5,'#1f7ae0',1.75),(.55,.7,'#c8102e',1.8),(.1,0,'#23b39a',1.7),(-.5,-.6,'#ffb52e',1.8),(-.1,-1.4,'#8b5cf6',1.75),(.8,-1.9,'#ff6a3c',1.8),(1.9,-1.7,'#3b4a6b',1.85),(2.9,-1.3,'#23b39a',1.7)))];lampa6(s,-3.2,.4,0,2.1);lampa6(s,3.6,.6,0,2.1)
    s.point((0,-2.8,4.2),40,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=32)
    def na(f):
        r.rotation_euler=(0,f*PI/6,0)
        for i,o in enumerate(V):o.location.z=.05+.12*abs(math.sin(PI*f/6+i*.8))
    ziv(s,'des',na,12,[r]+V,sv=[(0,2,1.4,300,'255,205,120')])
if W=='mil': # veže mincí podľa počtu slov, jedna minca = 300 vyslovení
    s=S('fakticka',**RS);studio(s,.9,1050);m=minca(s,R=.95);schovaj(m);V=[]
    for x,n,t,c in((-1.95,CIS['mil'][0],'MILIÓN','#ffc04d'),(1.95,CIS['mil'][1],'MILIARDA','#5f8dff')):
        z=stupen(s,x,1.2,.55,c,1.55);k=round(n/300);[s.copy(m,(x+rnd.uniform(-.05,.05),1.2+rnd.uniform(-.05,.05),z+.09+i*.165),(0,0,rnd.uniform(0,6)),(1,1,2.0)) for i in range(k)];h=z+k*.165;V.append((G(lambda:euro(s,0,0,0,.8),(x,1.2,h+1.0)),h+1.0));o=s.box((x,-.42,.28),(2.3,.08,.5),s.mat('#14233f',rough=.4),.03);napis(s,t,(x,-.48,.28),.4,s.mat('#ffffff',e=1));s.an(t,(x,.2,h+2.3));print(t,k)
    P_(s,[(-4.0,-1.3,'#1f7ae0'),(-3.45,-1.8,'#ffb52e',1.2),(-.45,-1.8,'#c8102e'),(.4,-1.6,'#23b39a',1.3),(3.5,-1.7,'#ff6a3c',1.3),(4.1,-1.3,'#3b4a6b')],1.6);s.point((0,-2.4,6.2),46,(1,.92,.8),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        for i,(o,h) in enumerate(V):o.location.z=h+.35*abs(math.sin(PI*f/6+i*PI/2));o.rotation_euler=(0,0,.75*math.sin(2*PI*f/12+i))
    ziv(s,'mil',na,12,[o for o,_ in V],sv=[(-1.9,.5,4,300,'255,205,110')])
if W=='jas': # jaskyňa s kvapľami, jazierko a netopiere
    s=S('fakticka',**RS);s.lights(.55,9);s.area((0,-9,8),(0,1,2),5,620,(1,.9,.75),True);sk_=s.mat('#4a5a7c',rough=.9);sv_=s.mat('#8a9ac0',rough=.6,coat=.4);s.floor(0,(.02,.03,.05),.5)
    [s.sph((x,y,zz),r,sk_,(1,.7,1),20) for x,y,zz,r in [(rnd.uniform(-7,7),rnd.uniform(5,7),rnd.uniform(0,10),rnd.uniform(1.2,2.4)) for _ in range(60)]+[(q*rnd.uniform(4.3,5.6),rnd.uniform(0,4),rnd.uniform(0,9),rnd.uniform(.9,1.6)) for q in(-1,1) for _ in range(26)]]
    for i in range(46):
        x=rnd.uniform(-4.6,4.6);y=rnd.uniform(1.6,4.6);h=rnd.uniform(.9,3.2);r=rnd.uniform(.14,.36);s.cyl((x,y,8.4-h/2),r,h,sv_ if i%3 else s.mat('#e8c89a',rough=.5,coat=.5),0,(PI,0,0),14,.01)
        if i%2:h*=.55;s.cyl((x+rnd.uniform(-.4,.4),y,h/2),r*1.3,h,sv_ if i%4==1 else s.mat('#e8c89a',rough=.5,coat=.5),0,(0,0,0),14,.02)
    s.cyl((.6,1.6,.03),2.2,.05,s.mat('#1fa8c8',rough=.05,coat=1,e=.35),0,n=70);s.point((.6,1.4,.9),60,(.3,.85,1),.5);s.point((-2.5,2.5,3),40,(1,.7,.35),.5);s.point((2.8,2.8,4.2),40,(.5,.6,1),.5)
    osoba(s,(-2.3,-.2,0),'#ff8a3c',2.5,-.5,False);s.sph((-2.3,-.2,2.42),.3,s.mat('#ffc23a',rough=.3,coat=.8),(1,1,.75));s.sph((-2.13,-.5,2.42),.1,s.mat('#fff6d8',e=6),n=14);osoba(s,(-3.2,-.9,0),'#1f7ae0',1.7,-.5,False);s.sph((-3.2,-.9,1.66),.21,s.mat('#c8102e',rough=.3,coat=.8),(1,1,.75));osoba(s,(3.1,-.8,0),'#23b39a',2.2,.6,False);s.sph((3.1,-.8,2.13),.27,s.mat('#f6f8fc',rough=.3,coat=.8),(1,1,.75))
    V=[];tm=s.mat('#0c1020',rough=.7)
    for i,(x,y,zz,k) in enumerate(((-1.2,1,5.1,1.15),(1.5,.6,5.6,1.3),(.2,1.4,4.2,.95),(2.7,1.2,4.3,.85))):
        te=s.sph((0,0,0),.2,tm,(.8,.8,1.2),16);us=[s.cyl((q*.09,0,.24),.05,.18,tm,0,n=8,r2=.005) for q in(-1,1)];oc=[s.sph((q*.07,-.15,.07),.035,s.mat('#ffd23e',e=3),n=8) for q in(-1,1)];kr=[]
        for q in(-1,1):o=s.poly([(0,.1),(q*.5,.34),(q*1.05,.2),(q*.95,-.02),(q*.72,-.12),(q*.55,-.02),(q*.36,-.16),(q*.18,-.06),(0,-.14)],-.012,.012,tm);kr.append(o);o.rotation_euler=(M2,0,0)
        g=skup(s,[te]+us+oc+kr,(x,y,zz),(0,0,0),k);V.append((g,kr,(x,y,zz),i))
    s.point((0,-2.6,5.0),60,(1,.9,.7),.5);kam_(s,na=(0,.4,2.9),l=32)
    def na(f):
        for g,kr,(x,y,zz),i in V:
            q=2*PI*f/12;a=.75*math.sin(3*q+i);kr[0].rotation_euler=(M2,a,0);kr[1].rotation_euler=(M2,-a,0);g.location=(x+.35*math.sin(q+i*1.7),y,zz+.25*math.cos(q+i)-.1*math.sin(3*q+i))
    ziv(s,'jas',na,12,[v[0] for v in V],sv=[(.6,1.4,.3,360,'90,210,255')])
def strazn(s,c='#1b2b55'):osoba(s,(0,0,0),c,2.3,0,False);s.cyl((0,0,2.3),.3,.14,s.mat('#14203f',rough=.5),.03,n=30);s.cyl((0,-.12,2.24),.31,.04,s.mat('#0c1020',rough=.2,coat=1),0,n=30);s.sph((0,-.28,2.33),.06,zl_(s),n=12);s.cyl((.12,-.31,1.4),.1,.03,zl_(s),0,RX,6);s.box((0,0,.98),(.72,.5,.1),s.mat('#0c1020',rough=.3),.02)
if W=='str': # stráž pred parlamentom
    s=S('fakticka',**RN);noc3(s,L=300);namestie3(s,4.6,5.2);p=parlament(s);p.location=(0,3.6,.05);p.scale=(1.75,1.2,1.9);s.point((0,1.2,3),60,(1,.8,.45),.5);[zastava(s,x,1.9,4.3) for x in(-3.9,2.6)];[s.cyl((x,.9,.5),.06,1.0,zl_(s),n=14) for x in(-2.6,-1.3,1.3,2.6)];[s.line([(x+1.3*t/10,.9,.95-.25*math.sin(PI*t/10)) for t in range(11)],.045,s.mat('#c8102e',rough=.6)) for x in(-2.6,1.3)]
    A=[G(lambda:strazn(s),p_) for p_ in((-1.0,.7,.05),(1.0,.7,.05))];B=[G(lambda:strazn(s,'#24488f'),(-2,-.9,.05)),G(lambda:strazn(s,'#24488f'),(2,-1.3,.05))]
    s.point((0,-2.8,4.4),50,(1,.92,.8),.5);kam_(s,na=(0,.4,2.6),l=32)
    def na(f):
        q=2*PI*f/16
        for i,o in enumerate(B):a=q+i*PI;o.location=(2.3*math.cos(a),(-.9,-1.5)[i],.05+.1*abs(math.sin(4*q)));o.rotation_euler=(0,.05*math.sin(4*q),-1.0*math.sin(a)*(1 if 1 else 0))
        for i,o in enumerate(A):o.rotation_euler=(0,0,.35*math.sin(q*2+i*PI))
    ziv(s,'str',na,16,A+B,sv=[(0,2,2,380,'255,205,120')])
if W=='slb': # dlaň klesá na ústavu
    s=S('fakticka',**RS);stena(s);znak(s,0,4.9,6.3,.85);z=stupen(s,0,1.4,.55,'#ffc04d',2.9);s.box((0,1.3,z+.5),(4.4,2.2,1.0),s.mat('#7a5230',rough=.35,coat=.6),.06);s.box((0,1.3,z+1.04),(4.7,2.4,.1),s.mat('#1f4fc0',rough=.7),.03);k=kniha(s,(0,1.3,z+1.1),1.55,(.28,0,0),True);[zastava(s,x,3.4,5.2) for x in(-3.9,2.5)]
    r=ruka(s,0,0,1,'#16213d');g=skup(s,[r],(0,0,0),(0,M2,0),.95)
    P_(s,[(-3.5,-1.1,'#1f7ae0'),(-2.5,-1.6,'#ffb52e',1.2),(-1.2,-1.7,'#c8102e'),(.2,-1.8,'#3b4a6b'),(1.4,-1.7,'#23b39a'),(2.6,-1.5,'#8b5cf6'),(3.6,-1.1,'#ff6a3c',1.3)],1.7);s.point((0,-1.6,5.2),50,(1,.88,.66),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):q=kmit(f,12);g.location=(-.9,1.0,z+2.25+1.5*q);g.rotation_euler=(.12,M2-.25*q,0)
    ziv(s,'slb',na,12,[g],sv=[(0,1,2.6,330,'255,215,130')])
if W=='guv': # kandidát preskakuje z vlády do parlamentu a k prezidentovi
    s=S('fakticka',**RS);stena(s);T=[]
    for i,(x,h,c,f_,k) in enumerate(((-2.75,.5,'#49d9b4',lambda:urad(s,'#f1ede2','#24365c',1.5),1.2),(0,1.1,'#5f8dff',lambda:parlament(s),.58),(2.75,1.7,'#ffc04d',lambda:palac(s),.58))):
        z=stupen(s,x,1.6,h,c,1.3);o=f_();o.location=(x,1.9,z);o.scale=(k,)*3;T.append((x,.55,z+(2.2,1.75,1.55)[i]));s.an('t%d'%i,(x,0,h*.5));s.point((x,.2,z+1.6),16,(1,.88,.6),.3)
    o=G(lambda:(osoba(s,(0,0,0),'#c8102e',2.0,0,False),s.cyl((0,-.3,1.05),.18,.04,zl_(s),0,RX,30)),T[0]);T=[(x,.35,zz) for x,_,zz in T]
    P_(s,[(-3.7,-1.5,'#1f7ae0'),(-2.6,-1.9,'#ffb52e',1.2),(-1.3,-1.7,'#c8102e'),(0,-1.9,'#3b4a6b'),(1.3,-1.7,'#23b39a'),(2.6,-1.8,'#8b5cf6',1.3),(3.7,-1.5,'#ff6a3c')],1.5);s.point((0,-2.4,6.0),46,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        D=[0,0,.25,.5,.75,1,1,1.25,1.5,1.75,2,2][f];i=min(1,int(D));u=D-i;a,b=T[i],T[i+1];o.location=(a[0]+(b[0]-a[0])*u,a[1],a[2]+(b[2]-a[2])*u+4*.9*u*(1-u));o.rotation_euler=(0,.3*math.sin(2*PI*u),0)
    ziv(s,'guv',na,12,[o],sv=[(2.75,.6,3,260,'255,205,110')])
if W=='lim': # rečník a stopky, ručička beží
    s=S('fakticka',**RS);stena(s);stopky(s,1.45,2.2,4.6,1.85,'');zl=s.mat('#e0243a',e=.6);r=G(lambda:(s.box((0,0,.55),(.09,.03,1.75),zl,.01),s.cyl((0,0,0),.15,.1,zl,0,RX,30)),(1.45,1.75,4.6));z=stupen(s,-1.7,1.2,.7,'#ffc04d',1.6);o=osoba(s,(-1.7,1.5,z),'#23365e',3.1,-.1,False);recnisko(s,-1.7,.7,z,1.45,'#ffc04d');B=[G(lambda:bubl(s,0,0,0,1.25,.8,c,.35),p) for c,p in(('#5f8dff',(-3.1,1.0,5.3)),('#49d9b4',(-1.9,1.3,6.1)))]
    P_(s,[(-3.5,-1.3,'#1f7ae0'),(-2.4,-1.7,'#ffb52e',1.3),(-1.1,-1.8,'#c8102e'),(.2,-1.6,'#3b4a6b'),(1.5,-1.8,'#23b39a'),(2.6,-1.6,'#8b5cf6'),(3.6,-1.2,'#ff6a3c')],1.7);s.point((0,-2.2,5),48,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        q=2*PI*f/12;r.rotation_euler=(0,q,0);o.location.z=z+.1*abs(math.sin(2*q));o.rotation_euler=(0,0,.25*math.sin(q));[setattr(b,'scale',(1+.12*math.sin(q*2+i*PI),)*3) for i,b in enumerate(B)]
    ziv(s,'lim',na,12,[r,o]+B,sv=[(1.45,1.6,4.6,330,'255,240,200')])
def robot(s):
    """Robot, vráti (hlava, pravá ruka)"""
    b=s.mat('#e9f2ff',rough=.25,coat=1);m=s.mat('#3f7af0',rough=.25,coat=1);t=s.mat('#0c1428',rough=.15,coat=1);o=s.mat('#35f0ff',e=3.2)
    s.box((0,0,.95),(1.05,.8,1.05),b,.2);s.box((0,-.41,1.0),(.6,.04,.5),t,.05);[s.box((-.18+j*.18,-.44,.9+.07*j),(.09,.02,.18+.14*j),o,.01) for j in range(3)];[s.cyl((q*.26,0,.25),.15,.42,m,.04,n=24) for q in(-1,1)];L=G(lambda:(s.cyl((0,0,-.35),.12,.7,m,.04,n=20),s.sph((0,0,-.75),.18,b,n=20)),(-.66,0,1.3),(0,.2,0))
    def hl():
        s.box((0,0,.45),(1.25,.95,.9),b,.22);s.box((0,-.47,.47),(1.0,.06,.56),t,.12);[s.sph((q*.24,-.52,.52),.11,o,(1,.4,1.25),16) for q in(-1,1)];s.line([(-.16,-.52,.3),(0,-.53,.25),(.16,-.52,.3)],.025,o,typ='NURBS');s.cyl((0,0,1.02),.03,.3,m,n=10);s.sph((0,0,1.22),.11,s.mat('#ffc04d',e=2.5),n=16);[s.cyl((q*.67,0,.45),.2,.14,m,.03,(0,M2,0),24) for q in(-1,1)]
    return G(hl,(0,0,1.55)),G(lambda:(s.cyl((0,0,.35),.12,.7,m,.04,n=20),s.sph((0,0,.78),.19,b,n=20)),(.64,0,1.35))
if W=='rob': # stĺpce podľa počtu vyslovení, hore robot
    s=S('fakticka',**RS);studio(s,.9,1050)
    for i,(n,c) in enumerate(zip(CIS['ai'],('#5f8dff','#49d9b4','#ffc04d'))):
        x=(i-1)*2.7;h=n/228*3.3;s.box((x,1.2,h/2),(2.1,1.9,h),s.mat(c,rough=.35,coat=.6,e=.14),.08);o=s.box((x,.0,.27),(1.5,.08,.46),s.mat('#14233f',rough=.4),.03);napis(s,str(2024+i),(x,-.06,.27),.4,s.mat('#ffffff',e=1));s.an('t%d'%i,(x,.2,h+.5))
    X={};e=G(lambda:X.update(r=robot(s)),(2.7,1.2,3.3),k=.98);H,A=X['r'];s.an('t2',(2.7,-.1,2.2))
    P_(s,[(-4.0,-1.4,'#1f7ae0'),(-1.6,-1.6,'#ffb52e',1.1),(-1.15,-1.8,'#c8102e'),(1.2,-1.7,'#23b39a'),(1.65,-1.8,'#8b5cf6',1.1),(4.0,-1.4,'#ff6a3c')],1.5);s.point((0,-2.4,6.4),46,(1,.92,.8),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):q=2*PI*f/12;H.rotation_euler=(0,.14*math.sin(q),.5*math.sin(q+.6));A.rotation_euler=(0,.45+.5*math.sin(2*q),0);e.location.z=3.3+.1*abs(math.sin(2*q))
    ziv(s,'rob',na,12,[e],sv=[(2.7,.6,4.8,260,'120,230,255')])
if W=='lis': # lístky padajú do modrej schránky
    s=S('fakticka',**{**RS,'bg':(.006,.012,.03)});izba(s,'#2f5591','#6d7c96');[plenta(s,x,2.5,1.1) for x in(-3.1,3.1)];z=stupen(s,0,1.2,.4,'#ffc04d',1.9);m=s.mat('#2a5fd0',rough=.35,coat=.6);[s.box(p,d,m,.05) for p,d in(((0,.35,z+1.0),(2.5,.14,2.0)),((0,2.05,z+1.0),(2.5,.14,2.0)),((-1.2,1.2,z+1.0),(.14,1.7,2.0)),((1.2,1.2,z+1.0),(.14,1.7,2.0)))];otaz(s,0,.22,z+1.0,1.5)
    def lst():s.box((0,0,0),(1.05,.03,1.45),s.mat('#fbfcff',rough=.7,e=.12),.0);[s.box((.1,-.025,.42-j*.2),(.62,.01,.06),s.mat('#6a7894')) for j in range(5)];[s.tor((-.36,-.025,.42-j*.2),.06,.012,s.mat('#1f4fc0'),RX) for j in range(5)];s.box((-.1,-.025,.6),(.8,.01,.1),s.mat('#1f4fc0'))
    V=[G(lst) for _ in range(4)];[G(lst,(-.5+i*.33,1.3,z+1.75),(.1,(.2,-.15,.1,-.25)[i],0)) for i in range(4)]
    osoba(s,(-2.6,.2,0),'#1f7ae0',2.4,-.5,False);osoba(s,(2.6,.2,0),'#c8102e',2.4,.5,False);P_(s,[(-3.5,-1.3,'#23b39a'),(-2.2,-1.7,'#ffb52e',1.2),(0,-1.7,'#3b4a6b'),(1.2,-1.6,'#8b5cf6'),(3.4,-1.4,'#ff6a3c')],1.6);s.point((0,-2.0,5),46,(1,.9,.7),.5);kam_(s,na=(0,.4,2.6),l=32)
    def na(f):
        for i,o in enumerate(V):u=(f/12+i/4)%1;o.location=((.9 if i%2 else -.9)*(1-u)*1.2,1.25,z+6.6-5.3*u);o.rotation_euler=(.4*math.sin(u*6),(.7 if i%2 else -.7)*math.cos(u*5)*(1-u),.5*(1-u)*(1 if i%2 else -1))
    ziv(s,'lis',na,12,V,sv=[(0,.3,3,300,'255,225,150')])
# ---------- videá, druhý týždeň
def latka(s,F,w,h,nx=36):
    """Vejúca látka: pruhy F zhora, vráti funkciu vej(fáza)"""
    O=[]
    for j,c in enumerate(F):
        me=bpy.data.meshes.new('l');P=[(w*i/nx,0,h/2-h*(j+k/3)/len(F)) for k in range(4) for i in range(nx+1)];me.from_pydata(P,[],[(k*(nx+1)+i,k*(nx+1)+i+1,(k+1)*(nx+1)+i+1,(k+1)*(nx+1)+i) for k in range(3) for i in range(nx)]);o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o);me.materials.append(s.mat(c,rough=.6,e=.1));[setattr(p,'use_smooth',True) for p in me.polygons];O.append((o,P))
    def vej(q,A=.3):
        for o,P in O:
            for v,(x,_,z) in zip(o.data.vertices,P):u=x/w;v.co=(x-.04*w*u,A*u**.7*math.sin(7*u-q+.5*z),z+.07*h*u*math.sin(5*u-q))
            o.data.update()
    return [o for o,_ in O],vej
if W=='krz': # dve perá podpisujú jeden dokument
    s=S('fakticka',**RS);stena(s);znak(s,0,4.9,7.0,.7);z=stupen(s,0,1.9,.5,'#ffc04d',2.8);dosk(s,0,1.9,z+2.6,4.6,4.9);s.box((0,1.78,z+4.5),(4.1,.05,.7),s.mat('#1f4fc0',rough=.5,e=.15),.02);napis(s,'ROZHODNUTIE',(0,1.73,z+4.5),.42,s.mat('#ffffff',e=.6));riad(s,0,1.78,z+3.75,3.7,5,.3);[s.box((q*1.1,1.78,z+1.0),(1.75,.03,.05),s.mat('#23365e')) for q in(-1,1)]
    for q,c in((-1,'#1f4fc0'),(1,'#c8102e')):s.line([(q*1.1-.7+j*.075,1.76,z+1.2+.16*math.sin(j*1.5+q)*(1-.03*j)) for j in range(20)],.03,s.mat(c,e=.4),typ='NURBS')
    V=[pero(s,(0,0,0),(0,0,0),1.0,c) for c in('#1f4fc0','#c8102e')];P_(s,[(-3.6,-1.2,'#1f7ae0'),(-2.6,-1.6,'#ffb52e',1.2),(-1.3,-1.7,'#c8102e'),(0,-1.8,'#3b4a6b'),(1.3,-1.7,'#23b39a'),(2.6,-1.6,'#8b5cf6',1.3),(3.6,-1.2,'#ff6a3c')],1.7);s.point((0,-2.0,5),46,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        for i,o in enumerate(V):q=2*PI*f/12+i*PI;o.location=((-1.1,1.1)[i]+.62*math.sin(q),1.45,z+1.25+.14*math.sin(3*q));o.rotation_euler=(.25,.45+.12*math.sin(3*q),0)
    ziv(s,'krz',na,12,V,sv=[(0,1,2.5,320,'255,225,150')])
if W=='vla': # štátna vlajka veje medzi dvoma prázdnymi žrďami
    s=S('fakticka',**RN);noc3(s,L=300);namestie3(s,4.6,5.2);kv=s.mat('#d5dbe3',metal=.7);[(s.cyl((x,2.6,3.1),.08,6.2,kv,n=20),s.sph((x,2.6,6.25),.16,zl_(s),n=18),s.cyl((x,2.6,.12),.5,.24,s.mat('#2b3a58'),.04,n=40)) for x in(-3.0,3.0)];[otaz(s,x,2.3,4.6,2.0,c) for x,c in((-1.9,'#ffc04d'),(1.9,'#49d9b4'))]
    L,vej=latka(s,['#f6f8fc','#1f4fc0','#d0202e'],3.9,2.5);K=G(lambda:znak(s,0,0,0,.72));g=skup(s,L+[K],(-1.95,-.2,2.35));K.location=(1.2,-.35,0)
    for q,c in((-1,'#1f7ae0'),(1,'#c8102e')):osoba(s,(q*2.25,-.3,.05),c,2.2,0,False)
    P_(s,[(-3.6,-1.1,'#23b39a'),(-1.2,-1.5,'#ffb52e',1.1),(1.2,-1.5,'#8b5cf6',1.1),(3.6,-1.1,'#ff6a3c')],1.6,.05);s.point((0,-2.8,4.8),56,(1,.92,.8),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):q=2*PI*f/12;vej(q);K.location=(1.2,-.35+.2*math.sin(2.0-q),.07*math.sin(1.6-q));K.rotation_euler=(0,0,.28*math.cos(2.0-q))
    ziv(s,'vla',na,12,[g],sv=[(0,0,2.5,300,'255,255,255')])
if W=='ins': # knižnica, lupa behá po knihe, knihy poletujú
    s=S('fakticka',**RS);s.floor(0,(.006,.01,.022),.3);s.lights(.6,9);s.area((0,-9,8),(0,1,2),5,640,(1,.9,.75),True);dr=s.mat('#6b4428',rough=.5,coat=.4);s.box((0,4.2,4),(14,.3,9),s.mat('#1b2c52',rough=.7))
    for j in range(5):
        s.box((0,3.6,.35+j*1.35),(9.4,1.0,.12),dr,.02);x=-4.5
        while x<4.4:
            w=rnd.uniform(.14,.3);h=rnd.uniform(.75,1.12);s.box((x+w/2,3.45,.41+j*1.35+h/2),(w*.92,.7,h),s.mat(rnd.choice(JAS+['#c8102e','#3b4a6b','#f0d9a8','#1f4fc0']),rough=.6,e=.05),.02,rot=(0,rnd.choice((0,0,0,.08)),0));x+=w
    [s.box((x,3.6,3.3),(.16,1.05,6.6),dr,.02) for x in(-4.7,-1.55,1.55,4.7)];z=stupen(s,0,1.0,.55,'#ffc04d',2.3);kniha(s,(0,1.0,z+.1),2.1,(.5,0,0),True);l=G(lambda:lupa(s,0,0,0,1.05,-.7));B=[G(lambda:kniha(s,(0,0,0),.8,(M2-.1,0,0)),p) for p in((-2.9,.8,3.7),(2.9,.8,4.3))]
    osoba(s,(-2.5,-.3,0),'#f3f6fa',2.3,-.5,False);osoba(s,(2.5,-.3,0),'#1f7ae0',2.3,.5,False);P_(s,[(-3.8,-1.2,'#23b39a'),(-1.2,-1.7,'#ffb52e',1.2),(0,-1.7,'#c8102e'),(1.2,-1.6,'#8b5cf6'),(3.8,-1.2,'#ff6a3c')],1.6);s.point((0,-1.6,4.6),50,(1,.86,.62),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        q=2*PI*f/12;l.location=(1.15*math.sin(q),-.1,z+1.75+.3*math.sin(2*q));[(setattr(b,'location',((-2.9,2.9)[i]+.15*math.cos(q),.8,(3.7,4.3)[i]+.3*math.sin(q+i*2))),setattr(b,'rotation_euler',(0,.18*math.sin(q+i),.4*math.sin(q+i*2)))) for i,b in enumerate(B)]
    ziv(s,'ins',na,12,[l]+B,sv=[(0,.5,2,330,'255,215,130')])
if W=='ste': # dva prázdne rámy na stene volebnej miestnosti
    s=S('fakticka',**{**RS,'bg':(.006,.012,.03)});izba(s,'#2f5591','#6d7c96');[plenta(s,x,2.1,.95) for x in(-3.2,3.2)];stol(s,0,1.0,3.2,1.0);[osoba(s,(x,1.7,0),'#f3f6fa',2.0,0,False) for x in(-.9,.9)];urna(s,0,-.7,.05,.85,7)
    def ram_():
        r=s.mat('#ffc23a',metal=.8,rough=.25,e=.15);[s.box(p,d,r,.05) for p,d in(((0,0,-.2),(1.9,.14,.16)),((0,0,-2.3),(1.9,.14,.16)),((-.88,0,-1.25),(.16,.14,2.2)),((.88,0,-1.25),(.16,.14,2.2)))];s.box((0,.05,-1.25),(1.7,.04,2.0),s.mat('#14233f',rough=.6));otaz(s,0,-.1,-1.25,1.6);[s.line([(0,0,.55),(q*.7,0,-.15)],.02,s.mat('#d5dbe3')) for q in(-1,1)];s.sph((0,0,.55),.07,r,n=14)
    V=[G(ram_,(x,2.35,5.9)) for x in(-1.25,1.25)];P_(s,[(-3.5,-1.2,'#1f7ae0'),(-2.2,-1.5,'#ffb52e',1.2),(1.6,-1.5,'#c8102e'),(2.7,-1.4,'#23b39a',1.3),(3.6,-1.1,'#8b5cf6')],1.7);s.point((0,-1.4,5.2),48,(1,.9,.72),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):q=2*PI*f/12;[setattr(o,'rotation_euler',(0,.17*math.sin(q+i*.9),0)) for i,o in enumerate(V)]
    ziv(s,'ste',na,12,V,sv=[(0,1.5,4.6,330,'255,215,130')])
if W=='dop': # šesť dopravných prostriedkov na dvoch cestách
    s=S('fakticka',**RS);stena(s);t=s.mat('#14181f',rough=.7);sv=s.mat('#ffe9a8',e=2);ok=s.mat('#14263a',rough=.06,coat=1);Z_=(3.45,1.15);HO=[]
    for y,zz in((1.9,Z_[0]),(.5,Z_[1])):s.box((0,y,zz-.1),(8.3,1.5,.18),s.mat('#3b4a6b',rough=.8),.03);[s.box((i*.75-3.75,y-.35,zz),(.4,.07,.012),s.mat('#ffc04d',e=.6)) for i in range(11)]
    s.box((0,2.1,Z_[0]/2-.1),(8.0,1.2,Z_[0]-.25),s.mat('#14233f',rough=.6),.02);ko=lambda x,r=.2:s.cyl((x,-.34,r),r,.14,t,.03,RX,24)
    def aut():
        m=s.mat('#ff8a3c',rough=.22,coat=1);s.box((0,0,.42),(1.9,.75,.38),m,.14);s.box((-.05,0,.75),(1.05,.68,.42),m,.14);s.box((-.05,-.33,.77),(.85,.04,.26),ok,.03);[ko(x,.22) for x in(-.58,.58)];s.sph((.94,-.2,.45),.07,sv,n=12)
    def vla():
        m=s.mat('#c8102e',rough=.25,coat=1);s.box((0,0,.62),(2.1,.75,.8),m,.1);s.box((0,-.38,.45),(2.0,.02,.12),s.mat('#f6f8fc',e=.3));[s.box((-.75+i*.42,-.385,.8),(.28,.02,.28),ok if i==3 else sv,.03) for i in range(4)];[ko(x,.15) for x in(-.75,-.35,.35,.75)];s.box((0,0,1.08),(1.6,.5,.1),s.mat('#8794a8'),.03)
    def let():lietadlo(s,(0,0,.75),(.25,0,0),.72)
    def bus():
        m=s.mat('#49d9b4',rough=.25,coat=1);s.box((0,0,.72),(2.1,.8,1.0),m,.12);[s.box((-.72+i*.48,-.41,.9),(.36,.02,.4),ok,.03) for i in range(4)];s.box((0,-.41,.45),(2.0,.02,.07),s.mat('#ffffff',e=.3));[ko(x,.2) for x in(-.62,.62)];s.sph((1.03,-.2,.45),.07,sv,n=12)
    def lod():
        s.poly([(-1.0,.55),(1.05,.55),(.72,0),(-.75,0)],-.35,.35,s.mat('#f6f8fc',rough=.3,coat=.6),.04).rotation_euler=RX;s.box((-.15,0,.75),(1.0,.45,.4),s.mat('#1f7ae0',rough=.3,coat=.6),.05);[s.cyl((-.45+i*.3,-.24,.76),.07,.02,sv,0,RX,16) for i in range(3)];s.cyl((.1,0,1.15),.12,.5,s.mat('#c8102e'),n=20)
    def bic():
        for x in(-.52,.52):s.tor((x,0,.42),.4,.045,t,RX);s.cyl((x,0,.42),.05,.1,s.mat('#d5dbe3',metal=.8),0,RX,12);[s.line([(x,0,.42),(x+.38*math.cos(a),0,.42+.38*math.sin(a))],.009,s.mat('#d5dbe3',metal=.8)) for a in np.linspace(0,2*PI,9)[:8]]
        m=s.mat('#a98bff',rough=.25,coat=1,e=.15);[s.line(p,.04,m) for p in([(-.52,0,.42),(-.2,0,.95),(.35,0,.95),(-.02,0,.42),(-.2,0,.95)],[(-.52,0,.42),(-.02,0,.42)],[(.52,0,.42),(.33,0,1.08)])];s.box((-.22,0,1.05),(.34,.14,.07),t,.03);s.line([(.33,0,1.08),(.5,0,1.14)],.04,t)
    for i,(f_,n_) in enumerate(((aut,'aut'),(vla,'vla'),(let,'let'),(bus,'bus'),(lod,'lod'),(bic,'bic'))):x=(i%3-1)*2.7;zz=Z_[i//3];HO.append((G(f_,(x,(1.8,.35)[i//3],zz),k=1.1),x,zz));s.an(n_,(x,(1.1,-.3)[i//3],zz-.1))
    s.cyl((0,.45,Z_[1]+.02),1.25,.05,s.mat('#1fa8c8',rough=.05,coat=1,e=.35),0,n=50)
    P_(s,[(-3.6,-1.5,'#1f7ae0'),(-2.4,-1.9,'#ffb52e',1.2),(-.9,-1.9,'#c8102e',1.3),(.9,-1.9,'#23b39a',1.3),(2.4,-1.9,'#8b5cf6',1.3),(3.6,-1.5,'#3b4a6b')],1.5);s.point((0,-2.4,5.4),50,(1,.88,.66),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        for i,(o,x,zz) in enumerate(HO):q=2*PI*f/12+i*1.05;e=i in(2,4);o.location.x=x+.2*math.sin(q);o.location.z=zz+(.16*math.sin(q)+.1 if e else .07*abs(math.sin(2*q)));o.rotation_euler=(0,.1*math.sin(q+.8) if e else .03*math.sin(2*q),0)
    ziv(s,'dop',na,12,[o for o,_,_ in HO],sv=[(0,0,4,420,'255,210,140')])
if W=='ozn': # obálka preskakuje od domu k domu
    s=S('fakticka',**RN);noc3(s,L=300);namestie3(s,4.6,5.2);T=[]
    for i,(x,c,k) in enumerate(((-2.75,'#f0b27a','#8e3b2a'),(0,'#9fd3c7','#24488f'),(2.75,'#f6e27a','#8e3b2a'))):
        o=dom(s,c,k,False);o.location=(x,2.3,.05);o.scale=(1.95,1.7,2.1);s.point((x,.8,1.5),22,(1,.8,.45),.3);m=s.mat('#1f7ae0',rough=.35,coat=.6);s.cyl((x+.75,.35,.5),.05,1.0,s.mat('#26364a'),n=12);s.box((x+.75,.35,1.15),(.62,.5,.42),m,.08);s.box((x+.75,.09,1.22),(.42,.02,.06),s.mat('#0c1428'));T.append((x+.75,.0,1.75))
    V=[G(lambda:obalka(s,(0,0,0),(M2-.15,0,0),1.75,e=.25)) for _ in range(2)];otaz(s,-1.4,1.2,5.2,1.3);otaz(s,1.4,1.2,5.2,1.3,'#49d9b4')
    P_(s,[(-3.6,-1.0,'#1f7ae0',1.7,PI-.3),(-2.5,-1.3,'#ffb52e',1.2),(-1.0,-1.5,'#c8102e'),(.3,-1.3,'#23b39a',1.3),(1.3,-1.5,'#8b5cf6'),(2.7,-1.3,'#3b4a6b',1.2),(3.8,-1.0,'#ff6a3c')],1.7,.05);s.point((0,-2.8,4.4),50,(1,.92,.8),.5);kam_(s,na=(0,.4,2.7),l=32)
    R_=[(-4.6,0,2.6)]+T+[(5.2,0,2.6)]
    def na(f):
        for j,o in enumerate(V):D=((f/20+j/2)%1)*4;i=min(3,int(D));u=D-i;a,b=R_[i],R_[i+1];o.location=(a[0]+(b[0]-a[0])*u,-.1,a[2]+(b[2]-a[2])*u+4*1.25*u*(1-u));o.rotation_euler=(0,.5*math.sin(2*PI*u),.25*math.sin(PI*D))
    ziv(s,'ozn',na,20,V,sv=[(0,1,2,380,'255,205,120')])
if W=='ref': # šípka krúži okolo schránky
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.6,.5,'#49d9b4',2.2);urna(s,0,1.5,z,1.35,11);m=s.mat('#2dffa6',e=1.4);R_=2.45
    def kruh():
        for a0 in(0,PI):
            P=[(R_*math.cos(a0+a),0,R_*math.sin(a0+a)) for a in np.linspace(2.45,0,40)];s.line(P,.13,m);q=s.cyl(P[-1],.42,.75,m,n=30,r2=.01);q.rotation_euler=(Vector(P[-1])-Vector(P[-3])).to_track_quat('Z','Y').to_euler()
    o=G(kruh,(0,1.3,z+1.55));otaz(s,-3.2,1.2,5.8,1.2);otaz(s,3.2,1.2,5.8,1.2)
    P_(s,[(-3.6,-1.1,'#1f7ae0'),(-2.5,-1.5,'#ffb52e',1.2),(-1.2,-1.6,'#c8102e'),(.1,-1.8,'#3b4a6b'),(1.3,-1.6,'#23b39a'),(2.5,-1.5,'#8b5cf6',1.3),(3.6,-1.1,'#ff6a3c')],1.7);s.point((0,-2.0,5),46,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):o.rotation_euler=(0,PI*f/12,0)
    ziv(s,'ref',na,12,[o],sv=[(0,1,2.5,320,'90,255,190')])
if W=='vyz': # rad s dvojkrížom sa hojdá na stuhe
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.6,.5,'#ffc04d',2.5);zl=zl_(s);bi=s.mat('#fbfcff',rough=.25,coat=1,e=.25);ce=s.mat('#c8102e',rough=.25,coat=1,e=.15)
    def med():
        [s.box((i*.28,0,-.75),(.28,.05,1.9),s.mat(c,rough=.5,e=.12),.0) for i,c in zip((-1,0,1),('#f6f8fc','#1f4fc0','#d0202e'))];s.tor((0,0,-1.8),.22,.06,zl,RX)
        P=[];[P.extend([(1.55*math.cos(a),1.55*math.sin(a)),(1.02*math.cos(a+PI/8),1.02*math.sin(a+PI/8))]) for a in np.linspace(0,2*PI,9)[:8]];o=s.poly(P,-.08,.08,zl,.04);o.rotation_euler=RX;o.location=(0,0,-3.45);s.cyl((0,-.12,-3.45),1.02,.1,ce,.02,RX,60);s.tor((0,-.17,-3.45),1.02,.05,zl,RX)
        s.box((0,-.22,-3.45),(.2,.08,1.45),bi,.03);s.box((0,-.22,-3.05),(.7,.08,.2),bi,.03);s.box((0,-.22,-3.5),(1.0,.08,.2),bi,.03)
    o=G(med,(0,1.5,6.9));P_(s,[(-3.6,-1.0,'#1f7ae0'),(-2.5,-1.4,'#ffb52e',1.2),(-1.2,-1.6,'#c8102e'),(.1,-1.8,'#3b4a6b'),(1.3,-1.6,'#23b39a'),(2.5,-1.4,'#8b5cf6',1.3),(3.6,-1.0,'#ff6a3c')],1.7);konfety(s,40,2.2,3,8.3);s.point((0,-1.4,5),60,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):q=2*PI*f/12;o.rotation_euler=(0,.17*math.sin(q),.5*math.sin(q+1))
    ziv(s,'vyz',na,12,[o],sv=[(0,1,3.3,360,'255,215,130')])
if W=='zad': # hodiny a hojdajúce sa putá
    s=S('fakticka',**RS);stena(s);z=stupen(s,-1.5,2.0,.5,'#5f8dff',2.0);r=hod(s,-1.5,2.0,3.75,2.1,12,0);kv=s.mat('#cdd6e2',metal=.95,rough=.18)
    def put():
        for q in(-1,1):s.tor((q*.72,0,-1.55),.55,.11,kv,RX);s.box((q*.45,0,-.98),(.42,.22,.34),kv,.06)
        for i in range(5):s.tor(((i-2)*.13,0,-.82+.05*abs(i-2)),.09,.028,kv,(M2,0 if i%2 else M2,0))
        s.line([(0,0,-.75),(0,0,0)],.03,kv)
    o=G(put,(2.35,1.0,5.6),k=1.25);P_(s,[(-3.7,-1.0,'#1f7ae0'),(-2.6,-1.4,'#ffb52e',1.2),(-1.3,-1.6,'#c8102e'),(0,-1.7,'#3b4a6b'),(2.5,-1.4,'#8b5cf6',1.3),(3.6,-1.0,'#ff6a3c')],1.7);osoba(s,(1.5,.3,0),'#5a6f9c',2.3,0,False);G(lambda:strazn(s,'#24488f'),(3.1,.3,0));s.point((.5,-2.0,5),52,(1,.9,.75),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):q=2*PI*f/12;r.rotation_euler=(0,q,0);o.rotation_euler=(0,.2*math.sin(q),.5*math.sin(q+1))
    ziv(s,'zad',na,12,[r,o],sv=[(-1.5,1.5,3.7,330,'255,240,200')])
if W=='pok': # zariadenie iskrí, poslanci dvíhajú ruky
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,2.6,1.5,'#ff6a5a',2.3);s.box((0,2.6,z+1.5),(3.6,1.1,2.5),s.mat('#4a6fc0',rough=.35,coat=.6),.15);s.box((0,2.02,z+1.95),(3.0,.06,1.2),s.mat('#0c1428',rough=.2,e=.1),.05);krizik(s,0,1.95,z+1.95,1.5);[s.sph(((i-1)*.85,2.02,z+.75),.27,s.mat(c,e=.7),n=24) for i,c in enumerate(('#2dffa6','#ff5a5a','#ffc04d'))]
    V=[];ko_=s.mat('#e8b893',rough=.6)
    for r in range(2):
        for i in range(6):
            x=(i-2.5)*1.4+.3*r;y=.2-r*1.4;c=(OBL+LUD)[(i*2+r*3)%13];osoba(s,(x,y,0),c,1.85-.15*r,PI,False);V.append((G(lambda:(s.cyl((0,0,.33),.085,.66,s.mat(c,rough=.65),.02,n=16),s.sph((0,0,.72),.12,ko_,n=16)),(x+.3,y-.02,1.18-.1*r)),i+r*2))
    def isk(c,k):
        for a in np.linspace(0,2*PI,10)[:9]:s.line([(0,0,0),(k*(1 if int(a*3)%2 else .6)*math.cos(a),0,k*math.sin(a))],.03,s.mat(c,e=4))
    I=[G(lambda:isk(c,k),p) for c,k,p in(('#ffd23e',.55,(-1.7,1.8,z+2.8)),('#ff8a3c',.45,(1.75,1.8,z+2.6)),('#fff2b0',.4,(1.3,1.8,z+.35)))];s.point((0,-2.8,5.2),48,(1,.9,.75),.5);kam_(s,na=(0,.4,2.5),l=32)
    def na(f):
        q=2*PI*f/12
        for o,i in V:o.rotation_euler=(-.15,.2+.45*math.sin(q+i*.7),0);o.scale=(1,1,1+.12*math.sin(q+i*.7))
        for j,o in enumerate(I):o.scale=(.25+.9*abs(math.sin(q*1.0+j*1.1)),)*3;o.rotation_euler=(0,q*(1 if j%2 else -1)*.0+.6*math.sin(q+j),0)
    ziv(s,'pok',na,12,[o for o,_ in V]+I,sv=[(-1.7,1.5,3.6,200,'255,205,80'),(1.7,1.5,3.4,180,'255,150,70')])
if W=='zap': # z písacieho stroja vychádza zápisnica
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.6,.5,'#49d9b4',2.9);m=s.mat('#1f6a5a',rough=.3,coat=.8);s.box((0,1.3,z+.55),(3.7,2.0,1.1),m,.25);s.box((0,2.0,z+1.25),(3.3,.8,.6),m,.2);s.cyl((0,2.0,z+1.7),.24,4.1,s.mat('#14181f',rough=.5),.03,(0,M2,0),40);[s.cyl((q*2.1,2.0,z+1.7),.34,.16,zl_(s),.03,(0,M2,0),30) for q in(-1,1)];pa=s.mat('#fbfaf2',rough=.7,e=.12);s.box((0,2.05,z+3.85),(2.7,.05,4.3),pa,.0);s.box((0,1.99,z+5.6),(2.3,.03,.45),s.mat('#12a06e',rough=.5,e=.15),.02);napis(s,'ZÁPISNICA',(0,1.95,z+5.6),.34,s.mat('#ffffff',e=.6))
    KL=[];[KL.append((s.cyl(((i-4)*.36+.1*(r%2),.55-r*.3+.1,z+1.02-.13*r),.13,.1,s.mat('#f6f1e4',rough=.3,coat=.6),.03,n=20),r*9+i)) for r in range(3) for i in range(9)];ZK=[o.location.z for o,_ in KL];t=s.mat('#5a6884',rough=.8);LI=[(s.box((-1.1+w/2+x0,2.0,0),(w,.03,.09),t),j) for j in range(10) for x0,w in(((0,1.0),(1.15,.55+.1*(j%3))) if j%2 else ((0,.5),(.65,1.45-.15*(j%3))))];D_=.34
    P_(s,[(-3.6,-1.1,'#1f7ae0'),(-2.6,-1.5,'#ffb52e',1.2),(-1.3,-1.7,'#c8102e'),(0,-1.8,'#3b4a6b',1.3),(1.3,-1.7,'#23b39a'),(2.6,-1.5,'#8b5cf6',1.3),(3.6,-1.1,'#ff6a3c')],1.6);[bubl(s,x,1.0,zz,1.3,.85,c,.3) for x,zz,c in((-2.8,4.6,'#5f8dff'),(2.8,5.2,'#ffc04d'))];s.point((0,-2.0,5),50,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32)
    def na(f):
        for o,j in LI:o.location.z=z+1.95+((j*D_+2*D_*f/12)%(10*D_))
        for (o,i),zz in zip(KL,ZK):o.location.z=zz-.09*((i*5+f*7)%12<2)
    ziv(s,'zap',na,12,[o for o,_ in LI]+[o for o,_ in KL],sv=[(0,1,3.5,330,'255,235,190')])
# ---------- príspevky
def lud(s,v=1.6,y=-1.0):pl(s,[(-3.7,y,'#1f7ae0'),(-2.6,y-.35,'#ffb52e',v*.72),(-1.4,y-.3,'#c8102e'),(0,y-.45,'#3b4a6b'),(1.3,y-.3,'#23b39a'),(2.5,y-.35,'#8b5cf6',v*.75),(3.7,y,'#ff6a3c')],v)
def svie(s,x,y,z,h,r=.14,c='#fff4dc',e=7):
    s.cyl((x,y,z+h/2),r,h,s.mat(c,rough=.6,e=.35),.02,n=24);s.cyl((x,y,z+h+.04),.012,.1,s.mat('#1b1206'),n=6);o=s.sph((x,y,z+h+.2),.075,s.mat('#ffb648',e=e),(1,1,2.0),14);return o
def kal30(s,x,y,z,w,plne,c):
    dosk(s,x,y,z,w,w*.95);s.box((x,y-.1,z+w*.38),(w*.94,.05,w*.16),s.mat(c,rough=.5,e=.2),.02);n=0
    for r in range(5):
        for k in range(6):q=n<plne;s.box((x+(k-2.5)*w*.15,y-.1,z+w*.2-r*w*.145),(w*.115,.05,w*.105),s.mat(c if q else '#d5deec',rough=.5,e=.5 if q else 0),.02);n+=1
if W=='zak1': # veľké číslo zákona na tabuli
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.7,.4,'#5f8dff',3.1);s.box((0,1.8,z+1.95),(6.9,.3,3.6),s.mat('#14233f',rough=.35,coat=.6),.1);s.box((0,1.62,z+1.95),(6.5,.06,3.2),s.mat('#1f4fc0',rough=.5,e=.25),.06);napis(s,'ZÁKON ČÍSLO',(0,1.55,z+2.85),.55,s.mat('#cfe0ff',e=.8),h=.02);napis(s,'180/2014 Z. z.',(0,1.55,z+1.7),1.02,s.mat('#ffd76a',e=1.0),h=.05);otaz(s,-3.0,.9,z+4.3,1.2);otaz(s,3.0,.9,z+4.3,1.2,'#49d9b4');lud(s);kpo(s,'zak1',2.0)
if W=='zak2': # tri kocky: poradie, rok, zbierka
    s=S('fakticka',**PS);stena(s)
    for x,t,c,w,k in((-2.55,'180','#ffc04d',2.3,'a'),(.05,'2014','#49d9b4',2.5,'b'),(2.65,'Z. z.','#5f8dff',2.3,'c')):z=stupen(s,x,1.5,.45,c,1.25);s.box((x,1.5,z+.95),(w,1.2,1.7),s.mat(c,rough=.35,coat=.6,e=.14),.12);napis(s,t,(x,.87,z+.95),.92 if len(t)<5 else .85,s.mat('#0e1730' if c!='#5f8dff' else '#ffffff',e=.2),h=.04);s.an(k,(x,-.1,0));s.point((x,.0,z+1),12,(1,.92,.8),.3)
    lud(s,1.45,-1.3);kpo(s,'zak2',1.6)
if W=='okv1': # úradná tabuľa pred obecným úradom
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);u=urad(s,'#f1ede2','#24365c',2.1);u.location=(-1.6,3.3,.05);u.scale=(1.5,1.4,1.6);s.point((-1.6,1.0,2.2),40,(1,.82,.5),.5);dr=s.mat('#7a5230',rough=.5,coat=.4);[s.cyl((1.9+q*1.55,.9,1.5),.09,3.0,dr,n=14) for q in(-1,1)];s.box((1.9,.9,2.25),(3.4,.16,2.3),dr,.04);s.box((1.9,.8,2.25),(3.1,.05,2.0),s.mat('#2f6b55',rough=.8),.02);strecha(s,1.9,.9,3.4,3.9,.9,.5,s.mat('#9c3d2c',rough=.6),.06)
    s.box((1.25,.74,2.25),(1.15,.03,1.55),s.mat('#fbfcff',rough=.7,e=.2));s.box((1.25,.71,2.82),(.95,.03,.24),s.mat('#1f4fc0',e=.3));riad(s,1.25,.71,2.5,.9,6,.18,'#6a7894',.07);[s.box((2.5,.74,2.65-i*.85),(.85,.03,.65),s.mat(c,rough=.7,e=.1)) for i,c in enumerate(('#ffe9a8','#cfe2ff'))];lupa(s,1.55,.2,1.95,.72,-.7)
    P_(s,[(.2,-.5,'#1f7ae0',1.9,PI-.5),(3.5,-.5,'#c8102e',1.9,PI+.5),(-1.2,-.9,'#ffb52e',1.3),(-2.6,-.8,'#23b39a',1.7),(2.3,-1.4,'#8b5cf6',1.3)]);lampa6(s,-3.6,.6,0,1.9);s.point((.5,-2.6,4.2),44,(1,.92,.8),.5);kpo(s,'okv1',1.95,.5)
if W=='okv2': # 30 dní a obrazovka s výsledkom
    s=S('fakticka',**PS);stena(s);z=stupen(s,-1.9,1.5,.4,'#49d9b4',1.75);kal30(s,-1.9,1.5,z+1.55,2.9,30,'#12a06e');z=stupen(s,2.0,1.5,.4,'#5f8dff',1.8);obrazovka(s,2.0,1.5,z+1.9,3.0,2.0);s.cyl((2.0,1.55,z+.45),.1,.9,s.mat('#aeb9cc',metal=.8),n=16);[s.box((1.0+i*.5,1.34,z+1.25+h/2),(.34,.05,h),s.mat(JAS[i%6],e=.9),.02) for i,h in enumerate((.5,1.1,.75,1.35,.6))];lud(s);kpo(s,'okv2',1.85)
if W=='kon1': # návrhy v labyrinte, tri cesty
    s=S('fakticka',**PS);stena(s);p=parlament(s);p.location=(0,2.6,.5);p.scale=(1.15,.9,1.15);stupen(s,0,2.5,.5,'#5f8dff',3.0);s.point((0,.9,2.6),36,(1,.8,.48),.4)
    for i in range(9):x=(i-4)*.86;zakon3(s,(x,.1-.5*(i%2),1.25+.95*(i%2)+.22*math.sin(i*2)),.34,('#c8102e','#1f4fc0','#12a06e')[i%3],'NÁVRH',.42,(0,.18*math.sin(i*1.7),0))
    otaz(s,-3.1,.9,4.3,1.3);otaz(s,3.1,.9,4.3,1.3,'#49d9b4');lud(s,1.5,-1.4);kpo(s,'kon1',2.0)
if W=='kon2': # 364 schválených a 382 zastavených, jeden list = dva návrhy
    s=S('fakticka',**PS);studio(s,.9,950)
    for x,n,c,k in((-1.95,CIS['kon'][0],'#49d9b4','a'),(1.95,CIS['kon'][1],'#ff6a5a','b')):
        z=stupen(s,x,1.2,.35,c,1.75);q=round(n/2)
        for e in(-1,1):paluby(s,x+e*.72,1.2,z,q//2+(q%2)*(e>0),1.25,1.5,.0285,c2=c)
        s.an(k,(x,-.3,0));h=z+q/2*.0285;(fajka if c=='#49d9b4' else krizik)(s,x,.9,h+.75,1.5,*(() if c=='#49d9b4' else ('#ff4d5e',)))
    lud(s,1.4,-1.1);kpo(s,'kon2',1.75)
if W=='cna1': # človek pred otvorenou krajinou, dvere dokorán
    s=S('fakticka',**PN);f=noc3(s,L=420);s.box((0,-2,.02),(2.0,17,.05),s.mat('#c9b48a',rough=.8),.02);b=s.mat('#f6f8fc',rough=.5);ze=s.mat('#12a06e',rough=.4,coat=.5,e=.1);[s.box((q*1.25,1.2,1.75),(.3,.4,3.5),b,.05) for q in(-1,1)];s.box((0,1.2,3.6),(2.95,.5,.4),b,.05);[s.box((q*1.95,.75,1.65),(1.3,.1,3.1),ze,.04,rot=(0,0,-q*.55)) for q in(-1,1)];fajka(s,0,.85,4.45,1.9)
    osoba(s,(0,-.3,.05),'#ff8a3c',2.4,PI,False);P_(s,[(-2.9,-1.0,'#1f7ae0'),(-1.6,-1.3,'#ffb52e',1.2),(1.6,-1.2,'#c8102e'),(2.9,-1.0,'#8b5cf6')],1.65);s.point((0,.4,2.6),40,(.6,1,.75),.5);s.point((0,-2.6,4.2),44,(1,.92,.8),.5);kpo(s,'cna1',2.0,.5)
if W=='cna2': # úrad a úzka lávka z paragrafov
    s=S('fakticka',**PS);stena(s);u=urad(s,'#f1ede2','#24365c',2.1);z=stupen(s,0,2.6,1.1,'#5f8dff',2.0);u.location=(0,2.7,z);u.scale=(1.35,1.1,1.35);s.point((0,1.0,z+1.5),30,(1,.85,.55),.4)
    for i in range(6):s.box((0,1.4-i*.55,.95-i*.17),(1.5,.5,.16),s.mat('#1f4fc0' if i%2 else '#2f64dc',rough=.4,coat=.5,e=.12),.03);hlava(s,0,1.13-i*.55,.97-i*.17,.13)
    osoba(s,(0,.15,.62),'#23365e',2.0,0,False);[(s.cyl((q*.95,1.5-j*.75,.95-j*.2),.05,1.0,zl_(s),n=12)) for q in(-1,1) for j in range(4)];[s.line([(q*.95,1.5-j*.75,1.42-j*.2) for j in range(4)],.04,s.mat('#c8102e',rough=.5)) for q in(-1,1)];[krizik(s,q*2.9,.6,1.9,2.0) for q in(-1,1)]
    P_(s,[(-3.5,-1.0,'#1f7ae0'),(-2.2,-1.3,'#ffb52e',1.2),(2.2,-1.3,'#23b39a'),(3.5,-1.0,'#8b5cf6')],1.65);kpo(s,'cna2',1.95)
if W=='sta1': # list so sťažnosťou letí do schránky úradu
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);u=urad(s,'#f1ede2','#24365c',2.1);u.location=(-.9,3.2,.05);u.scale=(1.7,1.4,1.75);s.point((-.9,.9,2.3),45,(1,.82,.5),.5);m=s.mat('#ffc04d',rough=.35,coat=.7,e=.08);s.cyl((2.3,.6,.55),.1,1.1,s.mat('#26364a'),n=16);s.box((2.3,.6,1.75),(1.5,.85,1.35),m,.12);s.cyl((2.3,.6,2.42),.43,1.5,m,.05,(0,M2,0),40);s.box((2.3,.14,2.05),(1.0,.05,.14),s.mat('#1b2744'),.02);obalka(s,(1.05,-.2,2.75),(M2-.2,.35,.25),1.9,e=.2);sipk(s,[(.35,-.3,3.5),(1.1,-.3,3.95),(2.0,-.2,3.3)],'#2dffa6',.05)
    osoba(s,(-.1,-.7,.05),'#1f7ae0',2.1,PI+.9,False);P_(s,[(-3.4,-1.0,'#c8102e'),(-2.3,-1.3,'#ffb52e',1.2),(1.2,-1.5,'#23b39a',1.4),(3.5,-1.2,'#8b5cf6')],1.7);lampa6(s,-3.9,.4,0,1.9);s.point((0,-2.6,4.2),44,(1,.92,.8),.5);kpo(s,'sta1',1.95,.5)
if W=='sta2': # 60 dní: dva listy kalendára, úradník s pečiatkou
    s=S('fakticka',**PS);stena(s);[(stupen(s,x,1.5,.4,c,1.65),kal30(s,x,1.5,1.95,2.75,30,c2)) for x,c,c2 in((-1.75,'#5f8dff','#1f4fc0'),(1.75,'#ffc04d','#d98a12'))];lud(s);kpo(s,'sta2',1.85)
if W=='pam1': # list kalendára 6. marec medzi sviečkami
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.6,.4,'#ffc98a',2.3);listd(s,0,1.6,z,'#3b4a6b','MAREC','6','pamätný deň',2.55)
    for i in range(34):
        a=PI*(1+.02+i/33*.96);r=2.9+.55*(i%2);svie(s,r*math.cos(a)*1.15,1.2+r*math.sin(a)*.72,0,.35+.3*((i*7)%4)/3,.13)
    [s.point((x,-.6,1.2),16,(1,.66,.3),.3) for x in(-2.8,-1,1,2.8)];kpo(s,'pam1',1.75)
if W=='pam2': # more sviečok v tme a biele kvety
    s=S('fakticka',**PN);s.floor(0,(.006,.01,.022),.18);s.lights(.25,9);s.area((0,-9,9),(0,1,0),5,260,(1,.85,.7),True)
    for j in range(13):
        for i in range(15):
            if (i*3+j*5)%7==6:continue
            svie(s,(i-7)*.66+.33*(j%2)+rnd.uniform(-.1,.1),-1.9+j*.72+rnd.uniform(-.1,.1),0,rnd.uniform(.22,.62),.12)
    [s.point((x,y,1.3),22,(1,.62,.28),.4) for x in(-3,0,3) for y in(-1,2,5)];s.cam((0,-11.5,6.4),(0,1.1,.6),44);kon(s,'pam2')
def polk(s,x,y,z,n,c,k,R0=.55):
    """n postáv v polkruhu ako v parlamente"""
    i=0;r=R0;m=[]
    while i<n:
        q=min(n-i,max(3,int(PI*r/(.235*k/.34))))
        for a in np.linspace(.06,PI-.06,q) if q>1 else [M2]:osoba(s,(x+r*math.cos(a),y+r*math.sin(a)*.95,z),c[i%len(c)],k,a-M2,False);i+=1
        r+=.235*k/.34*1.12
    return r
if W=='sus1': # vlajky susedov okolo parlamentu
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,2.4,.6,'#5f8dff',2.9);p=parlament(s);p.location=(0,2.4,z);p.scale=(1.1,.9,1.15);s.point((0,.7,2.6),36,(1,.8,.48),.4)
    CZ=['#f6f8fc','#d0202e'];[vlaj(s,x,.3,0,F,1.0,3.1) for x,F in((-3.75,['#d0202e','#f6f8fc','#2f8f4f']),(1.35,['#f6f8fc','#d0202e']),(2.75,['#d0202e','#f6f8fc','#d0202e']))];vlaj(s,-2.2,.3,0,CZ,1.0,3.1);o=s.poly([(-.0,-.5),(.72,0),(0,.5)],-.05,.05,s.mat('#1f4fa0',rough=.6,e=.1));o.rotation_euler=RX;o.location=(-2.17,.28,2.48)
    lud(s,1.5,-1.2);kpo(s,'sus1',2.0)
if W=='sus2': # päť parlamentov, každá postava je jeden poslanec
    s=S('fakticka',**PS);studio(s,.9,950);D=((150,'#5f8dff','sk'),(183,'#ff6a5a','at'),(199,'#49d9b4','hu'),(200,'#a98bff','cz'),(460,'#ffc04d','pl'))
    for (n,c,k),(x,y) in zip(D,((-2.3,-2.2),(2.3,-2.2),(-2.3,.55),(2.3,.55),(0,3.3))):r=polk(s,x,y,0,n,[c],.235,.3);s.tor((x,y,.02),.24,.03,s.mat(c,e=2));s.an(k,(x,y-.25,0));print(k,round(r,2))
    s.cam((0,-10.0,13.5),(0,1.15,0),47);kon(s,'sus2')
# príspevky, druhý týždeň
def dama(s,x,y,z,c,k=1.9,r=0,klob='#3b2a4a'):
    """Žena v dlhej sukni a klobúku, rok 1920"""
    osoba(s,(x,y,z),c,k,r,False);s.cyl((x,y,z+.25*k),.24*k,.5*k,s.mat(c,rough=.7),.02,n=36,r2=.12*k);s.cyl((x,y,z+.98*k),.21*k,.025*k,s.mat(klob,rough=.6),.01,n=36);s.cyl((x,y,z+1.03*k),.12*k,.1*k,s.mat(klob,rough=.6),.02,n=30);s.tor((x,y,z+1.0*k),.122*k,.014*k,s.mat('#ffc04d',e=.4))
if W=='zen1': # rad žien pred volebnou schránkou
    s=S('fakticka',**{**PS,'bg':(.006,.012,.03)});izba(s,'#5a3f6e','#7a6a78');s.box((0,2.4,4.55),(4.6,.12,1.0),s.mat('#2a1c3a',rough=.5,coat=.4),.06);napis(s,'18. APRÍL 1920',(0,2.3,4.55),.5,s.mat('#ffe1a0',e=.9),h=.02);z=stupen(s,2.1,.9,.4,'#ffc04d',1.35);dr=s.mat('#7a4a2c',rough=.4,coat=.6);s.box((2.1,.9,z+.8),(1.5,1.1,1.6),dr,.05);s.box((2.1,.9,z+1.64),(1.65,1.25,.12),dr,.03);s.box((2.1,.9,z+1.71),(.7,.12,.03),s.mat('#14100c'));obalka(s,(2.1,.85,z+2.1),(M2-.1,0,.1),1.4,e=.2)
    for i,(x,y,c) in enumerate(((.45,.5,'#c8102e'),(-.75,.8,'#1f7a6a'),(-1.95,.5,'#3b5aa8'),(-3.15,.8,'#a8642a'))):dama(s,x,y,0,c,2.25-.05*(i%2),.35,('#3b2a4a','#24365c','#5a2f1a','#1b2744')[i])
    P_(s,[(3.6,-.4,'#3b4a6b',2.0),(-2.5,-1.3,'#ffb52e',1.3)]);s.point((0,-2.0,4.2),42,(1,.86,.62),.5);kpo(s,'zen1',1.95)
if W=='zen2': # 12 poslankýň a 3 senátorky
    s=S('fakticka',**PS);stena(s);C=['#c8102e','#1f7a6a','#3b5aa8','#a8642a','#7a3f8c','#2f6f9c']
    for X,n,w,c,k in((-1.35,12,4,'#ffc04d','a'),(2.75,3,2,'#49d9b4','b')):
        q=-(-n//w);b=w*.95+.45;[s.box((X,2.6-j*1.0,.16+.38*(q-1-j)),(b,1.0,.32+.76*(q-1-j)),s.mat('#14233f',rough=.35,coat=.5),.04) for j in range(q)];s.box((X,2.6-(q-1)*1.0-.52,.3),(b,.03,.05),s.mat(c,e=1.8))
        for i in range(n):j=i//w;m=min(w,n-j*w);dama(s,X+(i%w-(m-1)/2)*.95,2.6-j*1.0,.32+.76*(q-1-j),C[(i*5+j)%6],1.45,rnd.uniform(-.1,.1),('#3b2a4a','#24365c','#5a2f1a')[i%3])
        s.an(k,(X,-.3,0))
    s.point((0,-2.4,5),46,(1,.9,.72),.5);kpo(s,'zen2',1.75)
if W=='tel1': # telegraf na stĺpiku a stĺpy s drôtmi
    s=S('fakticka',**PN);noc3(s,L=300);namestie3(s,4.6,5.2);dr=s.mat('#6b4428',rough=.7);X=[-4.6,-1.55,1.55,4.6]
    for x in X:s.cyl((x,3.0,2.7),.1,5.4,dr,n=16);[s.box((x,3.0,zz),(1.5,.14,.14),dr,.02) for zz in(4.5,5.0)];[s.cyl((x+q*.55,3.0,zz+.16),.07,.2,s.mat('#e9f2ff',rough=.2,coat=1),n=14) for q in(-1,1) for zz in(4.5,5.0)]
    for a,b in zip(X,X[1:]):[s.line([(a+(b-a)*t/12,3.0+.05*q,zz+.27-.4*math.sin(PI*t/12)) for t in range(13)],.018,s.mat('#cfe2ff',e=.7)) for zz in(4.5,5.0) for q in(-1,1)]
    z=stupen(s,0,1.0,.7,'#ffc04d',2.0);zl=zl_(s);s.box((0,1.0,z+.14),(3.0,1.5,.28),s.mat('#7a4a2c',rough=.35,coat=.8),.06);[s.cyl((1.0,1.0+q*.3,z+.65),.24,.75,s.mat('#c8502a',metal=.5,rough=.3),.03,n=30) for q in(-1,1)];s.box((-.15,1.0,z+.62),(2.1,.16,.12),zl,.03,rot=(0,.07,0));[s.cyl((x,1.0,z+.42),.09,.36,zl,.01,n=18) for x in(.1,-.95)];s.cyl((-1.2,1.0,z+.85),.34,.12,s.mat('#14181f',rough=.25,coat=1),.04,n=40);[s.sph((1.9+.33*i,.7,z+1.5+.12*i),.1,s.mat('#ffd23e',e=3),(2.6 if i%2 else 1,1,1),14) for i in range(0,0)]
    [(s.sph((-1.5+i*.5,.9,z+1.9),.09,s.mat('#ffd23e',e=3),n=14) if c=='.' else s.box((-1.5+i*.5,.9,z+1.9),(.34,.12,.12),s.mat('#ffd23e',e=3),.05)) for i,c in enumerate('.-..-.-')];P_(s,[(-3.6,-1.0,'#1f7ae0'),(-2.5,-1.3,'#ffb52e',1.2),(-1.2,-1.5,'#c8102e'),(.2,-1.6,'#3b4a6b',1.3),(1.4,-1.5,'#23b39a'),(2.6,-1.3,'#8b5cf6',1.3),(3.7,-1.0,'#ff6a3c')],1.6,.05);s.point((0,-2.6,4.4),46,(1,.92,.8),.5);kpo(s,'tel1',2.0,.5)
if W=='tel2': # list, telefón a počítač pod zámkom
    s=S('fakticka',**PS);stena(s);t=s.mat('#14181f',rough=.25,coat=1);sv=s.mat('#3f7af0',e=.9);za=import_module('januar-5-doplatky')if 0 else None
    def zamok_(x,y,zz,k):
        m=s.mat('#ffc23a',metal=.8,rough=.22,e=.15);s.box((x,y,zz),(.8*k,.3*k,.64*k),m,.07);s.line([(x-.24*k,y,zz+.3*k),(x-.24*k,y,zz+.6*k),(x,y,zz+.82*k),(x+.24*k,y,zz+.6*k),(x+.24*k,y,zz+.3*k)],.07*k,s.mat('#d5dbe3',metal=.9,rough=.15),typ='NURBS');s.cyl((x,y-.16*k,zz+.05*k),.09*k,.03,t,0,RX,20);s.box((x,y-.16*k,zz-.1*k),(.06*k,.03,.2*k),t)
    for i,(x,c) in enumerate(((-2.75,'#ffc04d'),(0,'#49d9b4'),(2.75,'#5f8dff'))):
        z=stupen(s,x,1.5,.45,c,1.3)
        if i==0:obalka(s,(x,1.5,z+1.0),(M2-.05,0,0),3.1,e=.12)
        if i==1:s.box((x,1.5,z+1.15),(1.2,.16,2.2),t,.12);s.box((x,1.41,z+1.18),(1.05,.03,1.85),sv,.05);[bubl(s,x+q*.12,1.3,z+1.65-.5*j,.75,.36,('#ffffff','#7fe9cf')[j%2],.3) for j,q in enumerate((-1,1,-1))]
        if i==2:s.box((x,1.2,z+.08),(2.1,1.2,.12),s.mat('#aeb9cc',metal=.8,rough=.3),.04);s.box((x,1.85,z+1.0),(2.1,.1,1.5),t,.06,rot=(-.12,0,0));s.box((x,1.77,z+1.0),(1.9,.03,1.3),sv,.02,rot=(-.12,0,0));obalka(s,(x,1.6,z+1.05),(M2-.12,0,0),1.5,e=.3)
        zamok_(x,.55,z+.25,.95);s.an('d%d'%i,(x,-.1,0))
    pl(s,[(-3.9,-1.0,'#1f7ae0'),(-1.4,-1.2,'#c8102e'),(1.4,-1.2,'#23b39a'),(3.9,-1.0,'#ffb52e')],1.45);kpo(s,'tel2',1.75)
if W=='par1': # obrovský paragraf
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.6,.45,'#ffc04d',2.2);napis(s,'§',(0,1.6,z+2.1),4.6,s.mat('#ffc23a',metal=.85,rough=.2,e=.15),h=.35);[zakon3(s,(q*2.9,1.5,2.5),.72,c,'ZÁKON',.36,(0,-q*.12,0)) for q,c in((-1,'#1f4fc0'),(1,'#c8102e'))];lud(s);kpo(s,'par1',2.1)
if W=='par2': # schody: paragraf, odsek, písmeno
    s=S('fakticka',**PS);stena(s)
    for i,(x,h,t,c,v) in enumerate(((-2.65,2.0,'§ 24','#ffc04d',.88),(0,1.25,'(4)','#49d9b4',.95),(2.65,.5,'a)','#5f8dff',1.05))):s.box((x,1.7,h/2),(2.5,2.0,h),s.mat('#14233f',rough=.35,coat=.6),.06);s.box((x,.68,h-.05),(2.5,.03,.06),s.mat(c,e=1.8));s.box((x,1.5,h+.8),(2.1,1.0,1.45),s.mat(c,rough=.35,coat=.6,e=.14),.12);napis(s,t,(x,.97,h+.8),v,s.mat('#0e1730' if i<2 else '#ffffff',e=.2),h=.04);s.an('d%d'%i,(x,-.1,0))
    sipk(s,[(-2.0,.4,4.3),(-1.0,.3,4.2),(-.3,.4,3.35)],'#2dffa6',.06);sipk(s,[(.5,.4,3.35),(1.6,.3,3.3),(2.4,.4,2.55)],'#2dffa6',.06);lud(s,1.4,-1.3);kpo(s,'par2',1.85)
if W=='dem1': # vláda balí kufre, no ostáva pri stole
    s=S('fakticka',**PS);stena(s);znak(s,0,4.9,4.9,.6);la=s.mat('#7a5230',rough=.35,coat=.6);s.box((0,1.2,1.05),(7.4,1.5,.16),la,.05);s.box((0,.5,.55),(7.2,.1,1.0),s.mat('#1f4fc0',rough=.6),.03);znak(s,0,.42,.58,.3)
    for i in range(7):x=(i-3)*1.03;k=kreslo(s,'#7a1f2c');k.location=(x,2.5,.35);k.scale=(1.1,)*3;osoba(s,(x,2.15,.25),('#23365e','#3b4a6b','#5a2f6c')[i%3],2.0,0,False);s.box((x,1.1,1.15),(.5,.38,.03),s.mat('#fbfcff',rough=.7,e=.1))
    for i,(x,c) in enumerate(((-2.9,'#b8642a'),(-1.5,'#3f7a6a'),(1.5,'#c8503a'),(2.9,'#a8782a'))):s.box((x,-.7,.45),(1.05,.45,.8),s.mat(c,rough=.5,coat=.4),.09);s.line([(x-.22,-.7,.85),(x-.18,-.7,1.05),(x+.18,-.7,1.05),(x+.22,-.7,.85)],.04,s.mat('#2a1a10'));[s.box((x+q*.3,-.94,.45),(.08,.02,.8),s.mat('#2a1a10')) for q in(-1,1)]
    s.point((0,-2.2,4.4),48,(1,.9,.72),.5);kpo(s,'dem1',1.95)
if W=='dem2': # štyri kroky: voľby, schôdza, demisia, nová vláda
    s=S('fakticka',**PS);stena(s)
    for i,(x,c,h) in enumerate(((-2.85,'#5f8dff',.4),(-.95,'#49d9b4',.8),(.95,'#ffc04d',1.2),(2.85,'#a98bff',1.6))):
        z=stupen(s,x,1.5,h,c,.92);s.an('d%d'%i,(x,.2,h*.4))
        if i==0:urna(s,x,1.4,z,.72,8)
        if i==1:o=parlament(s);o.location=(x,1.6,z);o.scale=(.4,)*3
        if i==2:zakon3(s,(x,1.5,z+.85),.55,'#c8102e','DEMISIA',.36,(0,0,0))
        if i==3:[osoba(s,(x+(j-1)*.42,1.3+.25*(j==1),z),('#23365e','#c8102e','#1f7a6a')[j],1.35,0,False) for j in range(3)]
    sipk(s,[(-3.0,.6,2.6),(-.5,.5,4.0),(1.9,.6,4.35)],'#2dffa6',.06);pl(s,[(-3.9,-1.2,'#1f7ae0'),(-1.9,-1.3,'#ffb52e',1.1),(0,-1.4,'#23b39a',1.3),(1.9,-1.3,'#3b4a6b'),(3.9,-1.2,'#8b5cf6')],1.4);kpo(s,'dem2',1.85)
if W=='spr1': # človek a úrad na váhach
    s=S('fakticka',**PS);stena(s);zl=zl_(s);z=stupen(s,0,1.6,.45,'#ffc04d',1.5);s.cyl((0,1.6,z+1.75),.12,3.5,zl,.02,n=24);s.sph((0,1.6,z+3.6),.22,zl,n=24);s.box((0,1.6,z+3.3),(5.6,.16,.16),zl,.04)
    for q in(-1,1):x=q*2.65;[s.line([(x,1.6,z+3.25),(x+a*1.05,1.6,z+1.3)],.018,zl) for a in(-1,1)];s.cyl((x,1.6,z+1.2),1.25,.14,zl,.04,n=60,r2=1.1)
    osoba(s,(-2.65,1.5,z+1.28),'#ff8a3c',1.75,0,False);u=urad(s,'#f1ede2','#24365c',1.5);u.location=(2.65,1.6,z+1.28);u.scale=(.95,.9,.8);lud(s,1.5,-1.1);kpo(s,'spr1',2.0)
if W=='spr2': # mapa krajov podľa troch správnych súdov
    s=S('fakticka',**PS);s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);SU={'Bratislavský':0,'Trnavský':0,'Nitriansky':0,'Trenčiansky':1,'Žilinský':1,'Banskobystrický':1,'Prešovský':2,'Košický':2};C=('#ffc04d','#49d9b4','#5f8dff');n=0
    for k in _G['kraje']:
        i=SU[k['n'].split()[0]];n+=1
        for r in k['r']:P=[xy(la,lo) for lo,la in r];s.poly(P,0,.32,s.mat(C[i],rough=.4,coat=.5,e=.1),.01);s.line([(x,y,.335) for x,y in P],.014,s.mat('#ffffff',e=.9),True)
    print('krajov',n);assert n==8
    for la,lo,i in((48.149,17.107,0),(48.736,19.146,1),(48.72,21.258,2)):x,y=xy(la,lo);s.cyl((x,y,.75),.04,.85,s.mat('#ffffff',e=.5),n=12);s.sph((x,y,1.25),.2,s.mat('#ff4d5e',e=1.6,coat=1),n=24);s.an('m%d'%i,(x,y,1.25))
    s.cam((0,-12.4,13.2),(0,-.1,0),36.5);kon(s,'spr2')
if W=='obc1': # preukaz, vlajka a slávnostný sľub
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.6,.45,'#5f8dff',2.4);m=s.mat('#7a1426',rough=.45,coat=.5);s.box((-.0,1.6,z+1.75),(2.5,.24,3.4),m,.1);znak(s,0,1.45,z+2.1,.7);s.box((0,1.46,z+.72),(1.5,.02,.1),s.mat('#ffd76a',e=.6));s.box((0,1.46,z+.5),(1.0,.02,.08),s.mat('#ffd76a',e=.6));[zastava(s,x,1.9,4.7) for x in(-3.6,2.2)];lud(s);kpo(s,'obc1',2.05)
if W=='obc2': # osem rokov ako schody k cieľu
    s=S('fakticka',**PS);stena(s)
    for i in range(8):x=-3.5+i*.86;h=.35+i*.33;c=JAS[i%6];s.box((x,1.5,h/2),(.82,1.5,h),s.mat(c,rough=.35,coat=.6,e=.12),.04);napis(s,str(i+1),(x,.72,h-.19),.3,s.mat('#0e1730',e=.2),h=.02)
    osoba(s,(-3.5+5*.86,1.3,.35+5*.33),'#ff8a3c',1.7,.9,False);z=.35+8*.33;s.box((3.55,1.5,z/2),(.95,1.5,z),s.mat('#14233f',rough=.35,coat=.6),.04);vlaj(s,3.35,1.5,z,['#f6f8fc','#1f4fc0','#d0202e'],.75,1.9);pl(s,[(-3.6,-.9,'#1f7ae0'),(-2.4,-1.2,'#ffb52e',1.1),(-1.1,-1.3,'#c8102e'),(.3,-1.3,'#3b4a6b',1.2),(1.5,-1.2,'#23b39a'),(2.9,-1.0,'#8b5cf6')],1.45);kpo(s,'obc2',1.85)
DN=(('PO',357),('UT',435),('ST',248),('ŠT',292),('PI',771),('SO',414),('NE',359))
if W=='dni1': # sedem listov kalendára s otáznikmi
    s=S('fakticka',**PS);stena(s)
    for i,(t,_) in enumerate(DN):
        a=(i-3)*.33;x=4.1*math.sin(a)*.98;y=1.9-.55*abs(i-3)*.35;zz=.9+1.15*math.cos(a*1.2)+.0;c=(JAS+['#c8102e'])[i];s.box((x,y,zz+.55),(1.05,.14,1.5),s.mat('#fbfaf2',rough=.65,e=.08),.05);s.box((x,y-.08,zz+1.1),(1.0,.05,.36),s.mat(c,rough=.5,e=.2),.02);napis(s,t,(x,y-.12,zz+1.1),.3,s.mat('#0e1730' if i<6 else '#ffffff',e=.3),h=.01);otaz(s,x,y-.12,zz+.42,.8,c)
    lud(s,1.6,-.9);kpo(s,'dni1',1.95)
if W=='dni2': # stĺpce podľa počtu slov
    s=S('fakticka',**PS);studio(s,.9,950)
    for i,(t,n) in enumerate(DN):x=(i-3)*1.13;h=n/771*3.3;c='#ffc04d' if t=='PI' else '#5f8dff';s.box((x,1.2,h/2),(.92,1.1,h),s.mat(c,rough=.35,coat=.6,e=.16 if t=='PI' else .1),.06);s.box((x,.58,.05),(.92,.03,.06),s.mat(c,e=1.8));s.an('t%d'%i,(x,.6,h));s.an('d%d'%i,(x,-.1,0))
    pl(s,[(-3.9,-1.2,'#1f7ae0'),(-1.7,-1.4,'#ffb52e',1.0),(0,-1.4,'#23b39a',1.3),(1.7,-1.4,'#c8102e'),(3.9,-1.2,'#8b5cf6')],1.35);kpo(s,'dni2',1.75)
