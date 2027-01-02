"""Scény Doplatkov na 1. až 14. marca 2027: python3 marec-1-doplatky.py <názov> (náhľad PCT=35).
Videá (1080 × 1920): ane vyj neg tet hep tla pat mrt ekg ant bio fon pla lok cel tep cie ron kpr atc ura son
Príspevky (1080 × 1350): vol1 vol2 spr1 spr2 slu1 slu2 kol1 kol2 uce1 uce2 kli1 kli2 ose1 ose2 mdz1 mdz2 far1 far2 pos1 pos2 aut1 aut2 dar1 dar2 pam1 pam2 eur1 eur2"""
import sys
from importlib import import_module
W_=sys.argv[1];sys.argv[1]='-' # staršie súbory majú rovnaké názvy scén, pri importe sa nesmú spustiť
globals().update({k:v for k,v in vars(import_module('februar-2-doplatky')).items() if not k.startswith('__')})
W=W_;lyziar=import_module('n1').lyziar;budova=import_module('januar-4-doplatky').budova;rnd.seed(97);MA=lambda:DD()['marec'];C15=lambda s,z=2.15,f=40,y=4.6:s.cam((0,-15,y),(0,.2,z),f)
def srdce3(s,p,k,c='#ff3b4a'):
    P=[(16*math.sin(t)**3/17,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17) for t in np.linspace(.36,2*math.pi-.36,70)];o=s.poly(P,-.22,.22,s.mat(c,rough=.2,coat=1,e=.3),.05);o.rotation_euler=RX;o.location=p;o.scale=(k,)*3;return o
def P3(s,h=(.7,1.15,.7),c=('#38c8ff','#ffb52e','#2dffa6'),r=1.15,y=.5):
    """Tri podstavce príspevku s kotvami d0 až d2, vráti [(x, výška)]"""
    studio(s,.85,860);O=[]
    for i in range(3):X=(i-1)*2.75;z=stupen(s,X,y,h[i],c[i],r);s.an(f'd{i}',(X,-.7,0));O.append((X,z))
    return O
def striek(s,p,k,rot,c='#38c8ff'):
    """Injekčná striekačka ihlou k -z"""
    e=spoj(s,[s.cyl((0,0,0),.24,1.3,s.mat('#eaf6ff',rough=.08,alpha=.3,coat=1),.02,n=36),s.cyl((0,0,-.2),.2,.85,s.mat(c,rough=.2,e=.55),.01,n=32),s.cyl((0,0,.3),.21,.1,s.mat('#26364a',rough=.5),.02,n=28),s.cyl((0,0,.75),.05,.9,s.mat('#f4f8fb'),0,n=14),s.cyl((0,0,1.2),.24,.07,s.mat('#f4f8fb'),.02,n=28),s.box((0,0,.66),(.85,.24,.07),s.mat('#f4f8fb'),.03),s.cyl((0,0,-.74),.09,.2,s.mat('#f4f8fb'),.02,n=20),s.cyl((0,0,-1.15),.022,.7,s.mat('#e8eef5',metal=.9,rough=.1),0,n=10)]);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def mikroskop(s,x,y,z,k,c='#1f7ae0'):
    b=s.mat('#f4f8fb',rough=.3,coat=.7);m=s.mat(c,rough=.3,coat=.7);t=s.mat('#1c2634',rough=.4);kv=s.mat(KV,metal=.85,rough=.18);r=-.5
    o=[s.box((0,0,.14),(1.5,1.3,.28),m,.1),s.box((.6,0,1.15),(.3,.42,2.0),b,.1),s.box((-.05,0,1.05),(1.25,.95,.12),t,.03),s.cyl((-.2,0,.45),.2,.3,s.mat('#ffe9a8',e=1.3),.02,n=28),s.box((.35,0,2.2),(.85,.44,.34),b,.1),s.cyl((-.2,0,1.75),.13,.55,kv,.02,n=28),s.cyl((-.2,0,2.1),.3,.16,t,.03,n=32),s.cyl((-.2,0,1.4),.07,.2,t,.01,n=20)]
    u=s.cyl((-.02+.33,0,2.75),.19,1.3,b,.03,(0,.5,0),32);v=s.cyl((.66,0,3.38),.24,.28,t,.03,(0,.5,0),32);o+=[u,v]+[s.cyl((.6,q*.3,.8),.2,.14,kv,.02,RX,28) for q in(-1,1)]
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;return e
def plus_minus(s,p,k,c,plus):x,y,z=p;m=s.mat(c,rough=.2,coat=1,e=.7);s.box(p,(1.5*k,.3*k,.38*k),m,.1*k);plus and s.box(p,(.38*k,.3*k,1.5*k),m,.1*k)
def lozko(s,x,y,k,c='#3a7bff',rz=0,chrbat=.5):
    """Polohovacia posteľ so zdvihnutým chrbtom, hlava vľavo"""
    r=s.mat('#e8eef2',rough=.35,coat=.5);d=s.mat('#c08a54',rough=.5,coat=.4);ma=s.mat('#fbfdff',rough=.85);pr=s.mat(c,rough=.8);kv=s.mat(KV,metal=.8,rough=.2);t=s.mat('#1a2230',rough=.6)
    o=[s.box((0,0,.62),(3.5,1.45,.12),r,.03),s.box((.55,0,.8),(2.3,1.35,.24),ma,.09),s.box((-1.15,0,1.18),(1.35,1.35,.22),ma,.09,(0,chrbat,0)),s.box((-1.38,-.02,1.5),(.5,1.05,.2),s.mat('#dcecff',rough=.9),.09,(0,chrbat,0)),s.box((.75,0,.96),(1.95,1.42,.2),pr,.09),s.box((1.82,0,.95),(.1,1.5,1.0),d,.05),s.box((-1.82,0,1.05),(.1,1.5,1.3),d,.05)]
    o+=[s.box((.2,q*.76,1.13),(1.5,.05,.08),d,.02) for q in(-1,1)]+[s.cyl((x_,-.76,.98),.02,.3,kv,n=10) for x_ in(-.4,.2,.8)]+[s.cyl((x_,q*.6,.15),.13,.1,t,.02,RX,24) for x_ in(-1.5,1.5) for q in(-1,1)]+[s.cyl((x_,q*.6,.4),.04,.42,kv,n=12) for x_ in(-1.5,1.5) for q in(-1,1)]
    e=spoj(s,o);e.location=(x,y,0);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def papier(s,p,w,h,c='#1f7ae0',rot=(-.05,0,0),t='',v=.3):x,y,z=p;s.box(p,(w,.08,h),s.mat('#fffdf6',rough=.7,e=.08),.03,rot);s.box((x,y-.06,z+h/2-.28),(w,.05,.5),s.mat(c,rough=.4,e=.15),.03);t and napis(s,t,(x,y-.1,z+h/2-.29),v,s.mat('#ffffff',e=.8))
def fajka3(s,p,k,c='#2dffa6'):x,y,z=p;s.line([(x-.3*k,y,z),(x-.06*k,y,z-.25*k),(x+.36*k,y,z+.3*k)],.085*k,s.mat(c,e=1.5))
def kriz3(s,p,k,c='#ff4a4a'):x,y,z=p;[s.line([(x-q*.27*k,y,z-.27*k),(x+q*.27*k,y,z+.27*k)],.08*k,s.mat(c,e=1.5)) for q in(-1,1)]
def kliest(s,p,k,rot=(0,0,0)):
    t=s.mat('#5a2418',rough=.25,coat=.9,e=.06);h=s.mat('#2a1210',rough=.35,coat=.6);o=[s.sph((.12,0,0),.5,t,(1.2,.95,.62),32),s.sph((-.28,0,.08),.28,h,(1.0,1.1,.75),22),s.sph((-.6,0,.02),.12,h,(1.4,.9,.8),16),s.cyl((-.78,0,-.02),.035,.28,h,0,(0,math.pi/2,0),10)]
    for q in(-1,1):
        for i,(x,d) in enumerate(((-.42,-.55),(-.2,-.2),(.02,.2),(.22,.55))):
            a,b,c=(x,q*.35,.02),(x+d*.5,q*.75,.3),(x+d*.95,q*1.05,-.3);o+=[_mesh(s.line([a,b,c],.035,h))]
    e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def pinzeta(s,p,k,rot):
    m=s.mat('#dfe8f0',metal=.9,rough=.12);o=[_mesh(s.line([(0,0,0),(q*.16,0,.5),(q*.2,0,1.3),(0,0,2.1)],.045,m,typ='NURBS')) for q in(-1,1)]+[s.box((0,0,2.1),(.16,.12,.3),m,.03)];e=spoj(s,o);e.location=p;e.scale=(k,)*3;e.rotation_euler=rot;return e
def tlakomer(s,x,y,z,k,a='120',b='80'):
    s.box((x,y,z+.95*k),(2.1*k,.8*k,1.9*k),s.mat('#f4f8fb',rough=.3,coat=.7),.14*k);s.box((x,y-.41*k,z+1.1*k),(1.75*k,.04,1.35*k),s.mat('#0c2a2a',rough=.2,e=.1),.04);napis(s,a,(x+.1*k,y-.46*k,z+1.43*k),.62*k,s.mat('#2dffa6',e=2.4));napis(s,b,(x+.1*k,y-.46*k,z+.83*k),.62*k,s.mat('#8fe0ff',e=2.4));s.cyl((x,y-.42*k,z+.24*k),.13*k,.06,s.mat('#2dc48a',e=.6),.02,RX,28)
def ekgciara(s,x0,x1,y,z,k,c='#2dffa6',r=.05,n=3):
    P=[];d=(x1-x0)/n
    for i in range(n):P+=[(x0+d*(i+a),y,z+b*k) for a,b in((0,0),(.2,0),(.27,.14),(.34,0),(.42,0),(.46,-.16),(.52,1.0),(.58,-.35),(.63,0),(.74,0),(.82,.22),(.9,0))]
    return s.line(P+[(x1,y,z)],r,s.mat(c,e=3.2))
# ---- videá, 1. až 7. marca
if W=='ane': # operačná sála: lôžko, lampa, anestéziológ s maskou
    s=S('doplatky',**R);stena6(s,'#1f6a72','#5f7c84',560);kv=s.mat(KV,metal=.85,rough=.18);b=s.mat('#f4f8fb',rough=.4,coat=.5)
    for X,k in((-.9,1),(1.2,.8)):
        s.cyl((X,1.2,6.6),.05,1.6,kv,n=14);s.cyl((X,1.2,5.75),.85*k,.28,b,.08,n=56);[s.cyl((X+.45*k*math.cos(a),1.2+.45*k*math.sin(a),5.6),.17*k,.05,s.mat('#fff6d8',e=2.2),.01,n=24) for a in np.linspace(0,2*math.pi,7)[:6]];s.point((X,.6,5.2),55,(1,.97,.85),.5)
    s.box((0,.2,1.25),(4.1,1.35,.2),s.mat('#2a3c4c',rough=.5),.07);s.cyl((0,.3,.6),.28,1.2,kv,.03,n=32);s.box((0,.3,.08),(1.7,1.1,.16),kv,.05);s.box((-1.75,.15,1.5),(.75,.95,.26),b,.1);s.sph((-1.55,.1,1.82),.34,s.mat('#f0c8a4',rough=.6),n=28);s.sph((-1.62,.18,1.95),.345,s.mat('#5b3423',rough=.8),(1,1,.75),24)
    s.sph((.35,.12,1.52),.62,s.mat('#35b39a',rough=.8),(2.6,.95,.55),36);s.sph((-1.3,-.16,1.88),.24,s.mat('#bff0e0',rough=.08,alpha=.55,coat=1,e=.25),(1,1,.9),24);s.line([(-1.25,-.35,1.95),(-.7,-1.0,2.3),(.6,-.5,2.5),(1.75,.9,2.4)],.07,s.mat('#8fe0ff',rough=.3,e=.35),typ='NURBS')
    s.box((2.35,1.2,1.5),(1.15,1.0,2.9),b,.1);s.box((2.35,.66,2.35),(.95,.05,.8),s.mat('#0c2a2a',rough=.2,e=.1),.04);ekgciara(s,1.92,2.78,.6,2.3,.3,'#2dffa6',.02,2);[s.cyl((2.05+i*.3,.66,1.45),.1,.06,s.mat(c,e=.5),.01,RX,24) for i,c in enumerate(('#38c8ff','#ffb52e','#ff6fa5'))];[s.cyl((3.15,1.1,.9),.2,1.8,s.mat('#2dc48a',rough=.35,coat=.6),.08,n=28)]
    doktor(s,(-2.55,-.85,0),2.35,.55,'#23b39a');doktor(s,(1.0,1.5,0),2.2,-.1,'#23b39a');s.box((-2.38,-1.16,1.7),(.34,.08,.2),s.mat('#dff3ff',rough=.7),.05,(0,0,.5));bez_odleskov();s.cam((0,-15,5.2),(0,.2,2.65),39);s.render('m1-ane',.4)
if W=='vyj': # sanitka vyráža, nad ňou stopky
    import sanitka as san;s=S('doplatky',**RN);s.poly([(-40,-30),(40,-30),(40,40),(-40,40)],-.06,-.01,s.mat('#26303c',rough=.7));[s.box((-26+i*3.2,-2.1,.0),(1.8,.16,.012),s.mat('#ffffff',e=.8)) for i in range(18)];s.area((3,-12,9),(0,0,1.5),6,900,(1,.95,.88),True);s.area((-8,8,7),(0,0,2),5,700,(.3,.5,1),True);s.area((12,-4,5),(1,0,1),4,350,(.7,.85,1),True)
    G0=s.mat('#1d3550',rough=.7);w=s.mat('#ffd98a',e=2.2)
    for i,(x,h) in enumerate(((-11,7),(-7.4,10),(-3.6,8),(.4,11.5),(4.4,8.6),(8.2,10.4),(12,7.4))):
        s.box((x,14+i%2,h/2),(3.2,3,h),G0,.05);[s.box((x-.95+a*.95,12.45+i%2,1.2+c*1.3),(.5,.05,.65),w) for a in range(3) for c in range(int(h/1.3)-1) if (a*7+c*3+i)%3]
    san.sanitka(s);[s.point((.62,q,3.05),90,lin('#2f7bff'),.15) for q in(-.6,.6)];s.point((4.6,-.9,.5),40,(1,.92,.78),.15)
    n=len(bpy.context.collection.objects);stopky(s,(0,0,0),1.5,u=math.pi/3);u=[o for o in list(bpy.context.collection.objects)[n:]];e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e)
    for o in u:o.parent=e
    e.location=(-.9,2.6,5.6);e.rotation_euler=(0,0,.62);s.point((2,-1.5,6.2),60,(1,.85,.6),.4);s.cam((9.6,-13.2,3.6),(.35,.4,2.95),38);s.render('m1-vyj',.5)
if W=='neg': # dva výsledky: zelené mínus je dobrá správa
    s=S('doplatky',**RS);studio(s,.85,820);z=stupen(s,0,.9,.4,'#2dffa6',1.9);papier(s,(0,.9,z+2.3),3.3,4.3,'#1f8f6d',(0,0,0),'VÝSLEDOK',.42);g=s.mat('#c3ccd6');[s.box((-.35,.83,z+3.55-i*.3),(2.1-.4*i,.03,.1),g) for i in range(2)];s.cyl((0,.8,z+1.9),1.02,.12,s.mat('#0f5a44',rough=.4,coat=.6),.03,RX,64);s.tor((0,.72,z+1.9),1.02,.06,s.mat('#2dffa6',e=2),RX);plus_minus(s,(0,.58,z+1.9),.85,'#2dffa6',False)
    for i,(x,c) in enumerate(((-1.1,'#ff6fa5'),(-.62,'#8fe0ff'),(-.14,'#ffd23e'))):s.cyl((x+.62+.0,-1.55,.62),.14,1.05,s.mat('#eaf6ff',rough=.06,alpha=.3,coat=1),.05,n=28);s.cyl((x+.62,-1.55,.45),.115,.62,s.mat(c,rough=.2,e=.6),.04,n=24);s.cyl((x+.62,-1.55,1.18),.16,.16,s.mat(c,rough=.4),.03,n=24)
    s.box((0,-1.55,.14),(1.9,.5,.26),s.mat('#f4f8fb',rough=.4,coat=.5),.06);osoba(s,(-2.55,-.9,0),'#ffb52e',2.05,.4,False);doktor(s,(2.55,-.9,0),2.15,-.4);s.point((0,-1.3,z+2),24,(.3,1,.7),.3);C15(s,2.25);s.render('m1-neg',.45)
if W=='tet': # hrdzavý klinec v doske, striekačka, štít
    s=S('doplatky',**RS);studio(s,.85,820);z=stupen(s,0,.7,.4,'#ffb52e',2.0);stit(s,(-.0,1.5,z+2.2),1.75,'#1f7ae0','#eaf6ff');striek(s,(.0,.55,z+2.55),1.45,(0,.62,0),'#2dffa6')
    d=s.mat('#8a5a34',rough=.75);r=s.mat('#b5532a',rough=.85,metal=.3,e=.06);s.box((-.0,-1.65,.13),(3.2,.75,.22),d,.03,(0,0,.08));[s.box((-1.2+i*.8,-1.66,.245),(.6,.02,.01),s.mat('#6a4226')) for i in range(4)]
    for x,a in((-.85,.12),(.1,-.16),(.95,.22)):s.cyl((x,-1.62,.62),.05,.85,r,0,(0,a,0),14,.045);s.cyl((x+math.sin(a)*.5,-1.62,1.12),.045,.22,r,0,(0,a,0),14,.0)
    osoba(s,(-2.6,-.9,0),'#ff8a3c',2.05,.4,False);doktor(s,(2.6,-.9,0),2.15,-.4);C15(s,2.25);s.render('m1-tet',.45)
if W=='hep': # pečeň v každom meste, kde ordinuje hepatológ (urgentné príjmy nie: program urgentnej medicíny nemá napríklad Žilina, mapa by zavádzala)
    def pecen(s,c='#b8402e'):
        m=s.mat(c,rough=.2,coat=1,e=.35);e=spoj(s,[s.sph((-.12,0,.34),.3,m,(1.15,.75,.95),30),s.sph((.24,0,.4),.22,m,(1.5,.7,.72),26),s.sph((.02,-.2,.2),.09,s.mat('#3fd07a',rough=.15,coat=1,e=.6),(.8,.8,1.3),18),s.cyl((0,0,.04),.27,.08,s.mat('#ffd9a8',rough=.3,e=.8),.02,n=32)]);schovaj(e);return e
    MAPA('m1-hep',MA()['hepato'],lambda s:[pecen(s)],lambda p:1.45+.22*min(p-1,3),0,[(90,'#1f5a80'),(600,'#2f7298'),(1500,'#74a6c4'),(2300,'#d5ecf6')],'#7fe3ff',.5,28,svetlo=(5,(1,.5,.35)))
if W=='tla': # obrí tlakomer, manžeta na ruke
    s=S('doplatky',**RS);studio(s,.85,820);z=stupen(s,0,.9,.4,'#2dffa6',1.9);tlakomer(s,0,.9,z,1.6);srdce3(s,(0,.9,z+4.05),.62);s.line([(1.55,.5,z+.5),(2.3,-.2,.15),(1.9,-1.5,.1),(.9,-1.7,.55)],.06,s.mat('#26364a',rough=.5),typ='NURBS')
    s.cyl((0,-1.75,.5),.27,1.9,s.mat('#e8b893',rough=.6),.1,(0,math.pi/2,0),36);s.cyl((.15,-1.75,.5),.42,.95,s.mat('#1f7ae0',rough=.6,coat=.2),.08,(0,math.pi/2,0),44);s.box((-.95,-1.75,.13),(.9,.8,.2),s.mat('#ffffff',rough=.8),.08);s.sph((-1.1,-1.75,.5),.31,s.mat('#e8b893',rough=.6),(1.2,.9,.75),22)
    senior(s,(-2.6,-.9,0),'#8b5cf6',2.05,.4);doktor(s,(2.65,-.9,0),2.15,-.4);C15(s,2.35);s.render('m1-tla',.45)
if W=='pat': # veľký mikroskop, farebné sklíčka
    s=S('doplatky',**R);stena6(s,'#3a3f7a','#56607a',620);z=stupen(s,-.1,.6,.4,'#a98bff',1.75);mikroskop(s,-.15,.6,z,1.28,'#8b5cf6')
    for j in range(2):
        s.box((0,2.3,4.95+j*.95),(5.0,.5,.08),s.mat('#dfe6f0',rough=.4),.02)
        for i in range(9):c=('#ff6fa5','#a98bff','#ff9fc8','#7dc8ff')[(i+j)%4];s.box((-2.2+i*.55,2.3,5.28+j*.95),(.42,.06,.56),s.mat('#eaf6ff',rough=.1,e=.25),.01);s.sph((-2.2+i*.55,2.25,5.25+j*.95),.13,s.mat(c,rough=.4,e=.6),(1.1,.3,1.3),14)
    for i,(x,c) in enumerate(((-.95,'#ff6fa5'),(-.1,'#a98bff'),(.75,'#7dc8ff'))):s.box((x,-1.8,.1),(.72,.5,.05),s.mat('#eaf6ff',rough=.1,e=.3),.01,(0,0,.1*(i-1)));s.sph((x,-1.8,.14),.16,s.mat(c,rough=.4,e=.8),(1.2,1,.12),18)
    doktor(s,(2.45,-.7,0),2.25,-.5);osoba(s,(-2.5,-.8,0),'#23b39a',2.1,.45,False);bez_odleskov();s.cam((0,-15,4.9),(0,.2,2.6),39);s.render('m1-pat',.4)
if W=='mrt': # tvár s poklesnutým kútikom, telefón 155
    s=S('doplatky',**RS);studio(s,.85,800);z=stupen(s,-.0,.9,.4,'#ff5a5a',1.75);k=s.mat('#ffcf6a',rough=.35,coat=.6,e=.08);t=s.mat('#2a1a12',rough=.4);X,Y,Z=0,.9,z+1.95;s.sph((X,Y,Z),1.6,k,n=64);[s.sph((X+q*.55,Y-1.42,Z+.38-(.12 if q>0 else 0)),.17,t,(1,.5,1.25 if q<0 else .7),22) for q in(-1,1)]
    yy=lambda x,h:Y-math.sqrt(max(.1,1.63**2-x*x-h*h));P=[(-.75,-.32),(-.45,-.52),(-.1,-.6),(.25,-.66),(.55,-.86),(.72,-1.08)];s.line([(X+a,yy(a,b),Z+b) for a,b in P],.085,t,typ='NURBS');[s.line([(X+a,yy(a,b),Z+b) for a,b in Q],.06,t) for Q in(((-.8,.82),(-.35,.9)),((.35,.66),(.8,.52)))];[s.line([(X+1.02+i*.32,Y-1.5,Z-.2-.1*i),(X+1.02+i*.32,Y-1.5,Z-.85-.1*i)],.05,s.mat('#ff4a4a',e=2.4)) for i in range(2)];
    s.box((-1.2,-1.95,.8),(.9,.16,1.5),s.mat('#10161f',rough=.3,coat=.6),.1,(-.1,0,0));s.box((-1.2,-2.05,.82),(.8,.03,1.32),s.mat('#c8102e',rough=.4,e=.7),.05,(-.1,0,0));napis(s,'155',(-1.2,-2.1,.92),.38,s.mat('#ffffff',e=2.2),(math.pi/2-.1,0,0));osoba(s,(-2.45,-.9,0),'#1f7ae0',2.05,.5,False);senior(s,(2.5,-.9,0),'#8b5cf6',2.05,-.4);s.point((0,-1.6,3.2),20,(1,.8,.6),.3);C15(s,2.25);s.render('m1-mrt',.45)
if W=='ekg': # monitor s krivkou, pacient na lehátku
    s=S('doplatky',**R);stena6(s,'#225a6e','#5a7480',560);s.box((0,2.1,4.9),(5.2,.25,2.7),s.mat('#e8eef2',rough=.35,coat=.6),.12);s.box((0,1.95,4.9),(4.8,.05,2.3),s.mat('#07201f',rough=.25,e=.15),.05);[s.box((-2.3+i*.46,1.91,4.9),(.012,.01,2.3),s.mat('#1a5a52',e=.5)) for i in range(11)];[s.box((0,1.91,3.9+i*.46),(4.8,.01,.012),s.mat('#1a5a52',e=.5)) for i in range(5)];ekgciara(s,-2.25,2.25,1.85,4.6,1.15,'#2dffa6',.055,3);srdce3(s,(1.85,1.8,5.7),.27)
    b=s.mat('#f4f8fb',rough=.5);s.box((-.2,-.1,1.0),(4.2,1.3,.2),s.mat('#2f9f94',rough=.6),.08);[s.cyl((x,-.1+q*.45,.45),.05,.9,s.mat(KV,metal=.85,rough=.2),n=12) for x in(-1.9,1.5) for q in(-1,1)];s.box((-1.95,-.1,1.22),(.6,.9,.22),b,.09);s.sph((-1.75,-.15,1.55),.33,s.mat('#e8b893',rough=.6),n=26);s.sph((-1.85,-.05,1.66),.335,s.mat('#3a2418',rough=.8),(1,1,.8),22);s.sph((-.65,-.15,1.42),.42,s.mat('#e8b893',rough=.6),(1.7,.95,.62),30);s.sph((1.0,-.1,1.35),.42,s.mat('#1f4f9c',rough=.8),(2.2,.95,.55),30)
    for i,(x,y_,c) in enumerate(((-1.05,-.45,'#ff4a4a'),(-.75,-.52,'#ffd23e'),(-.45,-.52,'#2dffa6'),(-.15,-.45,'#38c8ff'))):s.cyl((x,y_,1.62),.085,.05,s.mat(c,e=.9),.01,(.5,0,0),18);s.line([(x,y_,1.66),(x+.5,-.8,2.3+.1*i),(2.0,.6,2.6),(2.35,1.6,3.4)],.022,s.mat(c,rough=.4,e=.4),typ='NURBS')
    doktor(s,(2.45,-.9,0),2.25,-.55);osoba(s,(-2.75,-1.6,0),'#ffb52e',1.9,.6,False);bez_odleskov();s.cam((0,-15,5.1),(0,.2,2.75),38);s.render('m1-ekg',.4)
if W=='ant': # antibiotikum: baktéria áno, vírus nie
    s=S('doplatky',**RS);studio(s,.85,820)
    for q,c,n in((-1,'#2dffa6','BAKTÉRIA'),(1,'#ff6a5a','VÍRUS')):
        X=q*1.7;z=stupen(s,X,.8,.4,c,1.4);s.box((X,-.72,.62),(2.1,.1,.5),s.mat('#10302e',rough=.4,coat=.5),.05);napis(s,n,(X,-.8,.61),.3,s.mat('#ffffff',e=1.2))
        if q<0:
            m=s.mat('#4fb86a',rough=.3,coat=.8,e=.15);s.sph((X,.8,z+1.35),.72,m,(1.45,.9,.9),40);[s.line([(X-1.0+i*.34,.3,z+1.9+.1*(i%2)),(X-1.1+i*.36,.2,z+2.35)],.035,m) for i in range(7)];[s.line([(X+1.0,.8,z+1.3+.2*j),(X+1.3,.7,z+1.5+.2*j),(X+1.55,.7,z+1.3+.2*j)],.04,m,typ='NURBS') for j in(-1,1)];[s.sph((X+a*.3,.12,z+1.5),.09,s.mat('#12301c'),n=12) for a in(-1,1)];s.line([(X-.3,.1,z+1.05),(X,.06,z+1.2),(X+.3,.1,z+1.05)],.045,s.mat('#12301c'),typ='NURBS')
        else:v=virus(s,'#ff5a6a');s.copy(v,(X,.8,z+1.45),(0,.3,.2),(2.5,)*3);[s.sph((X+a*.26,.12,z+1.55),.1,s.mat('#3a0a12'),n=12) for a in(-1,1)];s.line([(X-.3,.1,z+1.2),(X,.02,z+1.02),(X+.3,.1,z+1.2)],.045,s.mat('#3a0a12'),typ='NURBS')
    fajka3(s,(-1.7,.6,4.05),1.25);kriz3(s,(1.7,.6,4.05),1.25);kapsula3(s,(0,-.4,5.35),1.15,'#38c8ff','#fbfdff',(0,1.2,0));osoba(s,(-.36,-2.1,0),'#1f7ae0',1.55,math.pi-.3,False);doktor(s,(.42,-2.1,0),1.65,math.pi+.3);C15(s,2.45,38);s.render('m1-ant',.45)
if W=='bio': # skúmavka so vzorkou, lupa ukáže bunky
    s=S('doplatky',**RS);studio(s,.85,820);z=stupen(s,0,.7,.4,'#ff8fc0',1.9);g=s.mat('#eaf6ff',rough=.05,alpha=.24,coat=1);X=-.75;s.cyl((X,.7,z+1.35),.55,2.5,g,.06,n=56);s.cyl((X,.7,z+.85),.5,1.45,s.mat('#bfe8ff',rough=.05,alpha=.5,e=.25),.04,n=48);s.cyl((X,.7,z+2.75),.64,.42,s.mat('#ff5f9f',rough=.35,coat=.6),.07,n=48);s.sph((X,.55,z+.8),.27,s.mat('#ff7a8a',rough=.4,e=.5),(1.1,1,.8),22);s.box((X,.12,z+1.75),(.72,.04,.5),s.mat('#ffffff',rough=.7),.02);[s.box((X,.09,z+1.85-i*.14),(.5-.12*i,.02,.05),s.mat('#5b6b75')) for i in range(3)]
    L=(1.15,-.25,z+2.55);s.cyl(L,1.08,.05,s.mat('#ffe3ee',rough=.5,e=.55),0,RX,64);lupa3(s,(L[0],L[1]-.1,L[2]),1.15,(0,-.45,0),'#8b2a5a');rr=random_=__import__('random').Random(5)
    for i in range(19):
        a=i*2.4;r=.235*math.sqrt(i);x,h=L[0]+r*math.cos(a),L[2]+r*math.sin(a);s.sph((x,L[1]-.08,h),.17,s.mat('#ff9fc0',rough=.4,e=.3),(1,.35,1),18);s.sph((x+.03,L[1]-.14,h),.07,s.mat('#7a2a9a',rough=.4,e=.3),(1,.5,1),12)
    osoba(s,(-2.6,-.95,0),'#c8102e',2.0,.4,False);doktor(s,(2.65,-1.2,0),2.05,-.45);C15(s,2.3);s.render('m1-bio',.4)
# ---- príspevky, 1. až 7. marca
if W=='vol1': # kancelária: kolega odchádza k lekárovi, na stene sedem dní
    s=P5();stena6(s,'#35507a','#6a5f5a',640);okno6(s,2.3,4.3,1.7,2.0);kalendar(s,-.6,2.45,4.15,1.5,'#1f9f78',(7,8,9,10,11,12,13),5,'#2dffa6');dr=s.mat('#c08a54',rough=.5,coat=.4);s.box((-1.5,.5,1.3),(3.0,1.3,.14),dr,.04);[s.box((x,.5,.65),(.12,1.1,1.25),dr,.02) for x in(-2.85,-.15)];s.box((-1.7,.6,1.98),(1.35,.08,.9),s.mat('#1a2230',rough=.3,coat=.5),.05);s.box((-1.7,.55,1.98),(1.22,.02,.77),s.mat('#8fd8ff',e=.9),.02);s.box((-1.7,.6,1.45),(.3,.2,.2),s.mat('#1a2230'));s.cyl((-.55,.3,1.53),.15,.32,s.mat('#ff6a3c',rough=.4,coat=.6),.03,n=28)
    dverove(s,2.3,'#1f8f6d') if 0 else None;osoba(s,(.95,-1.0,0),'#ff8a3c',2.25,.7,False);s.box((1.5,-1.15,.45),(.62,.28,.5),s.mat('#8a4a2a',rough=.5,coat=.4),.06);doktor(s,(2.75,-.6,0),2.3,-.6);osoba(s,(-2.9,-1.1,0),'#8b5cf6',2.0,.5,False);bez_odleskov();KAM(s,2.25,47);s.render('m1-vol-1',.4)
if W=='vol2': # tri dôvody voľna
    s=P5();O=P3(s,(.7,1.15,.7));X,z=O[0];doktor(s,(X+.35,.5,z),1.5,-.3);osoba(s,(X-.4,.4,z),'#ff8a3c',1.45,.3,False);X,z=O[1];osoba(s,(X+.38,.4,z),'#1f7ae0',1.6,-.25,False);osoba(s,(X-.38,.2,z),'#ffb52e',1.0,.25,False);srdce3(s,(X,.5,z+2.0),.28);X,z=O[2];osoba(s,(X,.5,z),'#ff6fa5',1.75,0,False);s.sph((X,.24,z+.78),.27,s.mat('#ff6fa5',rough=.65),n=26);srdce3(s,(X,-.06,z+.8),.13,'#ffffff');KAM(s,1.9,46);s.render('m1-vol-2',.45)
if W=='spr1': # lekárska správa so skratkami
    s=P5();studio(s,.85,880);z=stupen(s,0,.9,.35,'#38c8ff',2.3);papier(s,(0,.9,z+2.0),4.1,3.9,'#1f5fb8',(0,0,0),'LEKÁRSKA SPRÁVA',.36);g=s.mat('#c3ccd6')
    for i,(t,c) in enumerate((('OA','#c8102e'),('RA','#1f7ae0'),('LA','#17a377'),('AA','#c8650a'))):zz=z+2.85-i*.68;s.box((-1.45,.84,zz),(.95,.04,.52),s.mat('#ffe88a',rough=.6,e=.25),.04);napis(s,t,(-1.45,.8,zz),.44,s.mat(c));[s.box((.5-.12*q,.84,zz+.1-q*.2),(2.3-.24*q-.3*(i%2),.03,.08),g) for q in(0,1)]
    lupa3(s,(-1.45,-.5,z+1.25),.78,(0,.5,0),'#8a4a2a');osoba(s,(-2.65,-1.2,0),'#ff8a3c',1.8,.4,False);doktor(s,(2.75,-1.2,0),1.95,-.4);KAM(s,2.1,47);s.render('m1-spr-1',.4)
if W=='spr2': # bez nálezu, stav po, tlak krvi
    s=P5();O=P3(s);X,z=O[0];s.cyl((X,.5,z+.95),.8,.2,s.mat('#0f5a44',rough=.4,coat=.6),.04,RX,56);s.tor((X,.38,z+.95),.8,.05,s.mat('#2dffa6',e=2),RX);fajka3(s,(X,.3,z+.95),1.5);X,z=O[1];k=s.mat('#e8b893',rough=.6);s.cyl((X,.5,z+.95),.33,1.9,k,.12,n=40);s.cyl((X,.5,z+.95),.36,.95,s.mat('#ffffff',rough=.8,e=.15),.05,n=40);[s.tor((X,.5,z+.62+i*.17),.362,.012,s.mat('#c9d5e3')) for i in range(5)];s.cross((X,.12,z+.98),.17,s.mat('#ff4a5a',e=.9),h=.03,up=True);X,z=O[2];tlakomer(s,X,.5,z,.82,'120','80');KAM(s,1.9,46);s.render('m1-spr-2',.45)
if W=='slu1': # bábätko v postieľke, sonda a zvukové vlny
    s=P5();stena6(s,'#4a4f8f','#7a7486',600);okno6(s,-2.4,4.35,1.6,1.9);b=s.mat('#fbfdff',rough=.6);X=-.1;s.box((X,.3,1.15),(3.2,1.5,.2),b,.08);g=s.mat('#dff3ff',rough=.05,alpha=.25,coat=1);[s.box((X,.3+q*.78,1.55),(3.2,.05,.7),g,.02) for q in(-1,1)];[s.box((X+q*1.6,.3,1.5),(.07,1.55,.9),b,.03) for q in(-1,1)];[s.cyl((X+q*1.4,.3,.55),.06,1.1,s.mat(KV,metal=.8,rough=.2),n=14) for q in(-1,1)];s.box((X,.3,1.33),(3.0,1.35,.18),s.mat('#bfe0ff',rough=.9),.07)
    k=s.mat('#f0c8a4',rough=.6);s.sph((X-.75,.15,1.78),.46,k,n=32);s.sph((X+.35,.2,1.62),.5,s.mat('#ffb0d0',rough=.85),(1.9,1,.72),32);s.sph((X-.82,-.3,1.78),.12,k,(.8,.5,1.1),16);[s.line([(X-.62+.09*i,-.27,1.83),(X-.53+.09*i,-.28,1.83)],.014,s.mat('#5b3423')) for i in(0,)];s.sph((X-.85,.3,2.02),.36,s.mat('#a56a3a',rough=.9),(1,1,.55),22)
    s.line([(X-.84,-.42,1.78),(X-1.2,-1.1,1.6),(X-.6,-1.7,1.2),(1.45,-1.5,1.35)],.035,s.mat('#2dc48a',rough=.4,e=.3),typ='NURBS');s.sph((X-.84,-.42,1.78),.07,s.mat('#2dffa6',e=1.5),n=14);w=s.mat('#8fe0ff',e=2.6);[s.line([(X-1.15-r*math.cos(a),-.35,1.95+r*math.sin(a)) for a in np.linspace(-.65,.65,14)],.035,w) for r in(.28,.55,.82,1.09)]
    doktor(s,(2.35,-.9,0),2.35,-.5,'#ffb0d0');s.box((1.75,-1.45,1.45),(.55,.14,.75),s.mat('#14263a',rough=.3,coat=.5),.05,(-.2,0,0));s.box((1.75,-1.53,1.5),(.44,.03,.5),s.mat('#2dffa6',e=.8),.02,(-.2,0,0));osoba(s,(-2.75,-.6,0),'#23b39a',2.15,.5,False);bez_odleskov();KAM(s,2.25,47);s.render('m1-slu-1',.4)
if W=='slu2': # tisíc guľôčok, jedna svieti
    s=P5();s.floor(-.05,(.006,.01,.022),.35);vecer(s,10,.7);s.area((0,-10,9),(0,0,0),5,900,(1,.92,.8),True);o=s.sph((0,0,-60),.082,s.mat('#5f8fc8',rough=.4,coat=.5,e=.05),n=14);n=0
    for j in range(25):
        for i in range(40):
            p=(-3.9+i*.2,3.4-j*.235,.06)
            if (i,j)==(24,13):s.sph((p[0],p[1],.3),.24,s.mat('#ffd23e',rough=.2,e=2.6),n=28);s.an('d0',(p[0],p[1],.55));s.point((p[0],p[1]-.2,.9),25,(1,.8,.3),.2)
            else:s.copy(o,p)
            n+=1
    assert n==1000;s.cam((0,-10.6,9.4),(0,.35,0),47);s.render('m1-slu-2',.5)
if W=='kol1': # kĺbová ortéza na podstavci, lyžiar a lekár
    s=P5();studio(s,.85,880);z=stupen(s,0,.7,.4,'#2dffa6',1.6);k=s.mat('#e8b893',rough=.55);t=s.mat('#1c2a3a',rough=.7);kv=s.mat(KV,metal=.85,rough=.18);a=s.mat('#2dc48a',rough=.35,coat=.6,e=.12);X,Y=0,.7;K=(X,Y-.25,z+1.95);ud(s,(X,Y+.15,z+3.75),K,.55,.42,k,44);ud(s,K,(X,Y+.1,z+.15),.4,.28,k,44);s.sph(K,.45,k,n=36)
    for p,q,r in(((X,Y+.08,z+3.3),(X,Y-.1,z+2.6),.6),((X,Y-.16,z+1.45),(X,Y-.02,z+.75),.47)):ud(s,p,q,r,r-.06,t,48);[ud(s,tuple(p[i]+(q[i]-p[i])*f for i in range(3)),tuple(p[i]+(q[i]-p[i])*(f+.13) for i in range(3)),r+.035-.06*f,r+.03-.06*f,a,48) for f in(.1,.72)]
    for q in(-1,1):s.cyl((X+q*.52,Y-.25,z+1.95),.24,.14,kv,.03,(0,math.pi/2,0),32);s.cyl((X+q*.6,Y-.25,z+1.95),.11,.06,a,.01,(0,math.pi/2,0),24);ud(s,(X+q*.53,Y-.24,z+1.95),(X+q*.6,Y-.02,z+3.0),.07,.07,kv,14);ud(s,(X+q*.53,Y-.24,z+1.95),(X+q*.47,Y-.08,z+1.0),.07,.07,kv,14)
    o=lyziar(s,(-2.45,-.9,0),'#ff8a3c',1.9,.35);doktor(s,(2.5,-.9,0),2.1,-.4);KAM(s,2.1,47);s.render('m1-kol-1',.45)
if W=='kol2': # koleno a členok, výška = počet druhov
    s=P5();studio(s,.85,860);D=MA();k=s.mat('#e8b893',rough=.55);t=s.mat('#1c2a3a',rough=.7);print(D['koleno'],D['clenok'])
    for i,(X,d,c) in enumerate(((-1.75,D['koleno'],'#2dffa6'),(1.75,D['clenok'],'#38c8ff'))):
        h=.35+d['p']/142*1.3;z=stupen(s,X,.6,h,c,1.45);s.an(f'd{i}',(X,-.9,0));a=s.mat(c,rough=.35,coat=.6,e=.15)
        if i==0:ud(s,(X,.7,z+1.95),(X,.45,z+1.05),.4,.32,k,40);ud(s,(X,.45,z+1.05),(X,.7,z+.05),.31,.22,k,40);ud(s,(X,.62,z+1.62),(X,.47,z+.55),.43,.35,t,44);[ud(s,(X,.62-.1*j,z+1.6-j*.42),(X,.6-.1*j,z+1.46-j*.42),.45-.03*j,.445-.03*j,a,44) for j in range(3)];s.tor((X,.1,z+1.08),.17,.045,a,RX)
        else:ud(s,(X+.25,.6,z+2.0),(X+.25,.6,z+.45),.3,.24,k,40);s.sph((X-.15,.5,z+.25),.3,k,(1.9,.95,.75),30);ud(s,(X+.25,.6,z+1.15),(X+.25,.6,z+.35),.31,.31,t,44);s.sph((X+.1,.5,z+.3),.33,t,(1.25,1,.85),30);[s.tor((X+.25,.6,z+.62+j*.3),.315,.035,a) for j in range(2)];s.line([(X+.5,.3,z+.95),(X+.1,.2,z+.55),(X-.25,.3,z+.42)],.06,a,typ='NURBS')
    osoba(s,(-.3,-1.9,0),'#c8102e',1.55,math.pi-.3,False);doktor(s,(.55,-1.9,0),1.65,math.pi+.3);KAM(s,2.05,46);s.render('m1-kol-2',.45)
if W=='uce1': # notebook s účtom poistenca
    s=P5();studio(s,.85,880);z=stupen(s,0,.9,.35,'#38c8ff',2.35);t=s.mat('#1a2230',rough=.3,coat=.6);s.box((0,1.0,z+1.95),(4.4,.14,3.2),t,.1);s.box((0,.9,z+1.95),(4.15,.03,2.95),s.mat('#f4fbff',rough=.5,e=.35),.04);s.box((0,.87,z+3.08),(4.15,.05,.55),s.mat('#1f7ae0',rough=.4,e=.35),.03);napis(s,'MÔJ ÚČET POISTENCA',(0,.82,z+3.08),.3,s.mat('#ffffff',e=1));s.box((0,-.1,z+.28),(4.6,1.9,.16),t,.07)
    for i,c in enumerate(('#ff6fa5','#2dc48a','#ffb52e','#8b5cf6')):zz=z+2.45-i*.52;y=.88-.0*i+.08*(i*.5);s.sph((-1.75,.84,zz),.15,s.mat(c,rough=.4,e=.5),(1,.4,1),18);s.box((-.55,.84,zz),(1.9-.25*(i%2),.03,.12),s.mat('#9fb2c4'));s.box((1.5,.84,zz),(.75,.03,.3),s.mat('#17a377',e=.3),.02);napis(s,'€',(1.5,.8,zz),.24,s.mat('#ffffff',e=1))
    osoba(s,(-2.7,-1.3,0),'#ff8a3c',1.9,.4,False);doktor(s,(2.8,-1.3,0),2.0,-.4);mi=minca(s,R=.34);schovaj(mi);[s.copy(mi,(x,-1.9,.08+.13*j),(0,0,j)) for x,n in((-.8,3),(0,5),(.8,2)) for j in range(n)];KAM(s,2.0,47);s.render('m1-uce-1',.4)
if W=='uce2': # lekár, lekáreň, nemocnica
    s=P5();O=P3(s);X,z=O[0];doktor(s,(X,.5,z),1.75,0);X,z=O[1];k_=[balik(s,c) for c in('#ff6fa5','#38c8ff','#ffb52e')];schovaj(*k_);[s.copy(k_[i],(X+dx,.5,z+.3+dz),(0,0,r),(1.15,)*3) for i,(dx,dz,r) in enumerate(((-.42,0,.1),(.45,0,-.1),(.02,.66,.05)))];X,z=O[2];budova(s,X,.7,z,.95);s.point((X,-.6,z+.8),12,(1,.85,.6),.2);KAM(s,1.9,46);s.render('m1-uce-2',.45)
if W=='kli1': # kliešť na koži, pinzeta
    s=P5();studio(s,.85,820);z=stupen(s,0,.5,.35,'#ffb52e',2.5);s.sph((0,.5,z-.45),2.3,s.mat('#e8b893',rough=.55,coat=.2),(1,.95,.42),64);[s.line([(x,y_,z+.38),(x+.1,y_-.05,z+.75),(x+.28,y_-.05,z+1.0)],.014,s.mat('#8a5a34')) for x,y_ in((-1.5,-.1),(-1.2,.7),(1.35,.0),(1.0,.9),(1.6,.6),(-.9,-.6),(1.2,-.7))];s.tor((-.75,-.2,z+.5),.42,.07,s.mat('#ff6a6a',rough=.5,e=.3),(.05,-.1,0))
    kliest(s,(-.1,-.25,z+1.2),1.2,(0,-.55,.15));pinzeta(s,(-.62,-.42,z+.8),1.35,(-.1,.28,0));osoba(s,(-2.75,-1.3,0),'#23b39a',1.85,.45,False);doktor(s,(2.8,-1.3,0),1.95,-.45);KAM(s,1.95,47);s.render('m1-kli-1',.45)
if W=='kli2': # kolmo ťahať, vydezinfikovať, zapísať dátum
    s=P5();O=P3(s,(.7,1.15,.7),('#2dffa6','#38c8ff','#ffb52e'));X,z=O[0];s.sph((X,.5,z-.1),.95,s.mat('#e8b893',rough=.55),(1,.9,.4),40);kliest(s,(X,.35,z+.52),.5,(0,-1.2,0));pinzeta(s,(X,.25,z+.55),.75,(0,0,0));s.line([(X+.6,.2,z+.7),(X+.6,.2,z+1.7)],.05,s.mat('#2dffa6',e=2.4));[s.line([(X+.6,.2,z+1.75),(X+.6+q*.2,.2,z+1.5)],.05,s.mat('#2dffa6',e=2.4)) for q in(-1,1)];X,z=O[1];flastica(s,(X-.2,.5,z),1.6,'#38c8ff');s.sph((X+.55,.1,z+.27),.27,s.mat('#ffffff',rough=1,e=.15),(1,1,.85),20);X,z=O[2];kalendar(s,X,.5,z+1.05,.95,'#ff8a3c',(10,),4,'#ff5a3c');KAM(s,1.9,46);s.render('m1-kli-2',.45)
if W=='ose1': # doma: blízky sa stará o chorého seniora
    s=P5();stena6(s,'#7a5a4a','#8a6a4a',560);okno6(s,1.9,4.3,2.0,2.0);ram(s,-1.6,4.4,1.1,1.3,'#c08a54');ram(s,-.35,4.1,.8,.8,'#c08a54');s.box((-1.6,2.54,4.4),(.9,.03,1.1),s.mat('#8fd0b0',rough=.7));s.box((-.35,2.54,4.1),(.62,.03,.62),s.mat('#ffcf8a',rough=.7));lozko(s,-.55,.5,1.18,'#4a7fc8');ko=s.mat('#f0c8a4',rough=.6);s.sph((-1.95,.35,2.0),.36,ko,n=28);s.sph((-2.05,.42,2.13),.365,SED(s),(1,1,.8),22);s.sph((-1.15,.35,1.55),.42,s.mat('#f4e6c8',rough=.85),(1.5,1,.8),26)
    osoba(s,(1.95,-.8,0),'#c8102e',2.3,-.65,False);s.box((1.1,-1.35,.6),(1.0,.8,.1),s.mat('#c08a54',rough=.5),.03);s.cyl((1.1,-1.35,.3),.06,.6,s.mat('#8a5a34'),n=14);s.cyl((1.0,-1.4,.8),.17,.26,s.mat('#ffffff',rough=.4,coat=.6),.04,n=28);s.sph((1.38,-1.3,.74),.12,s.mat('#ff5a3c',rough=.3,coat=.6),n=18);s.box((2.85,1.6,.6),(.8,.7,1.2),s.mat('#a8713f',rough=.6),.04);s.cyl((2.85,1.5,1.5),.05,.6,s.mat(KV,metal=.8),n=12);s.cyl((2.85,1.5,1.95),.32,.42,s.mat('#ffe2a8',e=1.8),.02,n=32,r2=.2);s.point((2.5,.9,2.0),22,(1,.75,.45),.2);bez_odleskov();KAM(s,2.25,47);s.render('m1-ose-1',.4)
if W=='ose2': # 90 dní, tri rady po 30, po prvých 30 sa dá vystriedať
    s=P5();s.floor(-.05,(.006,.01,.022),.35);vecer(s,10,.75);s.area((0,-10,9),(0,0,0),5,900,(1,.92,.8),True);n=0
    for m_,c in enumerate(('#2dffa6','#38c8ff','#a98bff')):
        y0=2.95-m_*2.45;s.an(f'd{m_}',(-3.6,y0-.55,.2));m=s.mat(c,rough=.3,coat=.6,e=.35)
        for j in range(3):
            for i in range(10):s.box((-2.55+i*.64,y0-j*.62,.16),(.54,.52,.32),m,.07);n+=1
    assert n==90
    for y_,a in((1.15,'#ff8a3c'),(-1.3,'#ffb52e')):osoba(s,(-3.45,y_+.95,0),a,1.35,.5,False)
    osoba(s,(-3.45,-2.75,0),'#c8102e',1.35,.5,False);s.cam((0,-11.6,10.2),(0,.05,.1),45.5);s.render('m1-ose-2',.45)

# ---- videá, 8. až 14. marca
Z12=(0,math.pi/2,0) # valec pozdĺž osi x
def vlny(s,p,c,rr,a=.7,sm=0,hr=.045):
    """Oblúky zvuku, sm = smer v radiánoch (0 doprava, pi/2 hore)"""
    m=s.mat(c,e=2.6);[s.line([(p[0]+r*math.cos(sm+t),p[1],p[2]+r*math.sin(sm+t)) for t in np.linspace(-a,a,18)],hr,m) for r in rr]
def leziaci(s,x,y,z,k,c,rz=0):
    """Človek ležiaci na chrbte, hlava vľavo"""
    ko=s.mat('#f0c8a4',rough=.6);o=[s.sph((-1.05,0,.3),.3,ko,n=28),s.sph((-1.14,0,.33),.3,s.mat('#5b3423',rough=.85),(.9,1.02,1),22),s.sph((-.2,0,.3),.34,s.mat(c,rough=.8),(1.75,1.15,.85),30)]+[s.cyl((.85,q*.2,.2),.16,1.15,s.mat('#26364a',rough=.8),.07,Z12,20) for q in(-1,1)]+[s.cyl((-.2,q*.52,.14),.1,.95,s.mat(c,rough=.8),.05,Z12,16) for q in(-1,1)]+[s.sph((.32,q*.52,.14),.1,ko,n=14) for q in(-1,1)]
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;e.rotation_euler=(0,0,rz);return e
def pod2(s,c,h=(.7,.7),X=1.55,r=1.25,y=.4):return [(q*X,stupen(s,q*X,y,h[i],c[i],r)) for i,q in enumerate((-1,1))]
if W=='fon': # obrí mikrofón, hlasové vlny a spevák s lekárom
    s=S('doplatky',**RS);studio(s,.85,830);z=stupen(s,0,.8,.4,'#ff6fa5',1.8);kv=s.mat(KV,metal=.9,rough=.2);t=s.mat('#1c2634',rough=.35,coat=.8)
    o=[s.sph((0,0,1.55),.78,s.mat('#8fa0b2',metal=.7,rough=.35),n=48)]+[s.tor((0,0,1.55),.785,.022,kv,(0,0,a)) for a in(0,)]+[s.tor((0,0,1.55),.785,.02,kv,(math.pi/2,0,a)) for a in np.linspace(0,math.pi,9)[:-1]]+[s.tor((0,0,1.55+h),math.sqrt(.785**2-h*h),.016,kv) for h in(-.5,-.25,.25,.5)]+[s.cyl((0,0,.72),.42,.3,s.mat('#ff6fa5',rough=.25,coat=1,e=.5),.05,n=48),s.cyl((0,0,-.55),.3,2.3,t,.06,n=40,r2=.4),s.box((0,-.37,.05),(.14,.08,.36),s.mat('#2dffa6',e=1.5),.03)]
    e=spoj(s,o);e.location=(.1,.75,z+2.15);e.scale=(1.2,)*3;e.rotation_euler=(.12,.38,0)
    vlny(s,(.9,.3,z+4.0),'#ff8fc0',(1.05,1.4,1.75),.6,.15);vlny(s,(.9,.3,z+4.0),'#8fe0ff',(1.05,1.4,1.75),.6,math.pi-.15)
    osoba(s,(-2.5,-.9,0),'#ffb52e',2.05,.4,False);doktor(s,(2.55,-.9,0),2.15,-.4);[s.sph((-1.3+i*.55,-1.7,.16),.14,s.mat(c,rough=.2,e=.8),n=20) for i,c in enumerate(('#ff6fa5','#38c8ff','#ffd23e','#2dffa6','#a98bff','#ff8a3c'))];C15(s,2.5);s.render('m1-fon',.45)
if W=='pla': # veľká náplasť so srdiečkom v každom meste s plastickou chirurgiou
    def naplast(s):
        b=s.mat('#f3c39a',rough=.5,coat=.4,e=.3);e=spoj(s,[s.box((0,0,.42),(.3,.08,.78),b,.13,(0,.55,0)),s.box((0,-.05,.42),(.27,.03,.28),s.mat('#ffffff',rough=.7,e=.5),.03,(0,.55,0)),s.cyl((0,0,.04),.22,.08,s.mat('#ff6fa5',rough=.3,e=1.1),.02,n=30)]);schovaj(e);return e
    MAPA('m1-pla',MA()['plasticka'],lambda s:[naplast(s)],lambda p:1.15+.13*math.sqrt(p),0,[(90,'#3a2a5c'),(600,'#4b3a72'),(1500,'#8272a8'),(2300,'#d6cdec')],'#ff9fc8',.5,133,svetlo=(4,(1,.55,.75)))
if W=='lok': # vľavo bdie a znecitlivená je len ruka, vpravo spí celý
    s=S('doplatky',**RS);studio(s,.85,850);(xa,za),(xb,zb)=pod2(s,('#38c8ff','#a98bff'),r=1.42);ko=s.mat('#f0c8a4',rough=.6)
    osoba(s,(xa-.25,.5,za),'#ff8a3c',2.2,.15,False);s.cyl((xa+.72,.05,za+1.15),.17,1.1,ko,.08,Z12,26);s.sph((xa+1.28,.05,za+1.15),.2,ko,(1.2,1,.8),20);s.tor((xa+.75,.05,za+1.15),.27,.05,s.mat('#38e0ff',e=3),Z12);striek(s,(xa+.75,.0,za+2.15),.85,(0,0,0),'#38c8ff')
    lozko(s,xb,.35,.72,'#8b5cf6',0,.25);s.sph((xb-.9,.28,zb+1.2-.25),.25,ko,n=24);s.sph((xb-.96,.33,zb+1.28-.25),.255,s.mat('#5b3423',rough=.85),(1,1,.8),20)
    for o in []:pass
    [napis(s,'Z',(xb-.35+i*.42,-.1,zb+2.1+i*.5),.42+.16*i,s.mat('#c9b8ff',e=2.0)) for i in range(3)];doktor(s,(0,-1.75,0),1.95,0);C15(s,2.3,40);s.render('m1-lok',.45)
if W=='cel': # obrovská dolná čeľusť so zubami a dlahou cez zlomeninu
    s=S('doplatky',**RS);studio(s,.85,850);z=stupen(s,0,.5,.4,'#ff8a3c',2.15);g=s.mat('#e8708a',rough=.3,coat=.8);b=s.mat('#fffdf4',rough=.15,coat=1,e=.15);kst=s.mat('#f0e6d2',rough=.5,coat=.3);P=[(1.55*math.sin(a),.9-1.75*math.cos(a)) for a in np.linspace(-1.75,1.75,40)]
    s.line([(x,y,z+.55) for x,y in P],.42,kst,typ='NURBS');s.line([(x,y,z+.98) for x,y in P],.3,g,typ='NURBS')
    for i,a in enumerate(np.linspace(-1.62,1.62,14)):
        x,y=1.55*math.sin(a),.9-1.75*math.cos(a);w=.36 if abs(a)<.9 else .44;s.box((x,y,z+1.42),(w*.92,.3 if abs(a)<.9 else .42,.62),b,.11,(0,0,a))
    [s.cyl((q*1.6,1.35,z+1.35),.3,1.7,kst,.12,(-.15,0,0),28) for q in(-1,1)];[s.sph((q*1.6,1.45,z+2.25),.36,kst,(1.1,.9,.8),24) for q in(-1,1)]
    s.line([(.62,-.98,z+1.1),(.5,-1.08,z+.85),(.68,-1.12,z+.62),(.52,-1.1,z+.38),(.64,-1.05,z+.18)],.035,s.mat('#c8102e',e=.9));kv=s.mat('#dfe8f0',metal=.95,rough=.12);s.box((.58,-1.2,z+.55),(1.25,.07,.2),kv,.06,(0,0,.33));[s.cyl((.58+d,-1.27+d*.33,z+.55),.075,.06,s.mat('#38c8ff',metal=.6,rough=.2,e=.4),.01,RX,20) for d in(-.45,-.2,.2,.45)]
    osoba(s,(-2.65,-1.5,0),'#ffb52e',1.95,.4,False);doktor(s,(2.65,-1.5,0),2.05,-.4);C15(s,2.05);s.render('m1-cel',.45)
if W=='tep': # ortuťový teplomer v zákaze, kvapky ortuti na zemi
    s=S('doplatky',**RS);studio(s,.85,850);z=stupen(s,0,.9,.4,'#ff4a4a',1.9);hg=s.mat('#e6ebf2',metal=1,rough=.05);sk=s.mat('#eaf6ff',rough=.04,alpha=.28,coat=1)
    o=[s.cyl((0,0,.35),.34,3.6,sk,.16,n=44),s.box((0,.12,.45),(.4,.04,2.9),s.mat('#fffdf4',rough=.6),.02),s.cyl((0,-.05,-.1),.055,2.3,s.mat('#aab4c2',metal=.9,rough=.15),0,n=18),s.sph((0,0,-1.62),.27,hg,(1,1,1.5),28)]+[s.box((.11,.09,-.6+i*.17),(.2 if i%5==0 else .12,.02,.025),s.mat('#1b2744')) for i in range(13)]
    e=spoj(s,o);e.location=(0,.9,z+2.25);e.scale=(1.08,)*3;e.rotation_euler=(0,.42,0);s.tor((0,.35,z+2.2),1.75,.12,s.mat('#ff3b3b',rough=.25,coat=1,e=1.1),RX);s.line([(-1.24,.35,z+3.44),(1.24,.35,z+.96)],.11,s.mat('#ff3b3b',rough=.25,coat=1,e=1.1))
    for x,y,r in((-.9,-1.7,.2),(-.45,-2.0,.12),(-.1,-1.6,.26),(.45,-1.95,.16),(.85,-1.65,.11),(1.15,-2.05,.19),(-1.3,-2.1,.1),(.15,-2.2,.08)):s.sph((x,y,r*.75),r,hg,(1,1,.8),24)
    osoba(s,(-2.6,-.9,0),'#23b39a',2.05,.4,False);doktor(s,(2.6,-.9,0),2.15,-.4);C15(s,2.35);s.render('m1-tep',.45)
if W=='cie': # cieva s krvinkami a výstužou (stent)
    s=S('doplatky',**RS);studio(s,.85,850);z=stupen(s,0,.7,.4,'#ff4a5a',2.0);r_=s.mat('#e23a4c',rough=.25,coat=1,alpha=.42,e=.12);kv=s.mat('#dfe8f0',metal=.95,rough=.12);H=z+2.3
    s.cyl((0,.7,H),.95,4.9,r_,.02,Z12,64);[s.tor((q*2.45,.7,H),.95,.11,s.mat('#c8203a',rough=.3,coat=1,e=.3),Z12) for q in(-1,1)];k=s.mat('#ff3b4a',rough=.35,coat=.6,e=.45)
    for i in range(20):
        o=s.sph((rnd.uniform(-2.3,2.3),.7+rnd.uniform(-.45,.35),H+rnd.uniform(-.52,.52)),.21,k,(1,1,.42),20);o.rotation_euler=(rnd.uniform(0,3),rnd.uniform(0,3),0)
    for j in range(7):X=-1.05+j*.35;s.line([(X+.1*(-1)**i,.7+1.0*math.cos(a),H+1.0*math.sin(a)) for i,a in enumerate(np.linspace(0,2*math.pi,25))],.032,kv)
    [s.line([(-1.05,.7+1.0*math.cos(a),H+1.0*math.sin(a)),(1.05,.7+1.0*math.cos(a),H+1.0*math.sin(a))],.02,kv) for a in np.linspace(0,2*math.pi,9)[:-1]];s.point((0,-.8,H+.3),40,(1,.5,.5),.3)
    osoba(s,(-2.4,-1.5,0),'#1f7ae0',2.0,.4,False);doktor(s,(2.4,-1.5,0),2.1,-.4,'#8ee0cf');C15(s,2.3);s.render('m1-cie',.45)
if W=='ron': # röntgenová snímka ruky na svetelnej tabuli
    s=S('doplatky',**RS);studio(s,.85,760);z=stupen(s,0,1.0,.4,'#8fe0ff',1.9);s.box((0,1.0,z+2.3),(3.3,.22,4.3),s.mat('#f4f8fb',rough=.35,coat=.6),.1);s.box((0,.87,z+2.3),(2.95,.04,3.9),s.mat('#06121f',rough=.3,e=.1),.04);b=s.mat('#e8f6ff',e=1.5,rough=.4);m=s.mat('#2b5876',rough=.6,e=.35);Y=.8;Z=z+1.05
    K=lambda x,zz,l,a,w:(s.cyl((x,Y-.05,zz),w,l,b,.02,(0,a,0),16),[s.sph((x+q*math.sin(a)*l/2,Y-.05,zz+q*math.cos(a)*l/2),w*1.45,b,(1,.5,.8),14) for q in(-1,1)])
    s.sph((0,Y+.03,Z+1.05),.85,m,(1,.05,1.0),32);[K(q*.2,Z-.12,.85,0,.1) for q in(-1,1)];s.cyl((0,Y+.03,Z-.1),.43,1.0,m,.03,(0,0,0),30).scale=(1,.1,1);[s.sph((-.3+.2*(i%4),Y-.05,Z+.42+.17*(i//4)),.105,b,(1,.5,.9),14) for i in range(8)]
    for a,l in((-.32,1.0),(-.1,1.15),(.1,1.1),(.3,.95)):
        x0=a*1.55;zz=Z+.72;L=[.62,.5*l,.36*l,.24*l];kx,kz=x0,zz;t=Z+.72+sum(L)+.3;s.cyl(((x0+x0+math.sin(a)*2.0)/2+.0,Y+.04,zz+1.25),.2,1.7*l,m,.1,(0,a,0),20).scale=(1,.1,1)
        for i,d in enumerate(L):K(kx+math.sin(a)*d/2,kz+math.cos(a)*d/2,d*.72,a,.07-.008*i);kx+=math.sin(a)*(d+.03);kz+=math.cos(a)*(d+.03)
    kx,kz=-.48,Z+.5;s.cyl((-.95,Y+.04,Z+.95),.2,1.15,m,.1,(0,-.8,0),20).scale=(1,.1,1)
    for i,d in enumerate((.5,.4,.3)):a=-.8;K(kx+math.sin(a)*d/2,kz+math.cos(a)*d/2,d*.74,a,.08-.008*i);kx+=math.sin(a)*(d+.02);kz+=math.cos(a)*(d+.02)
    s.point((0,-.6,z+2.4),30,(.6,.85,1),.4);osoba(s,(-2.6,-.9,0),'#ff8a3c',2.05,.4,False);doktor(s,(2.6,-.9,0),2.15,-.4);C15(s,2.45);s.render('m1-ron',.5)
if W=='kpr': # stláčanie hrudníka, nad ním srdce a pulzná čiara
    s=S('doplatky',**RS);studio(s,.85,850);s.box((0,-.5,.06),(4.9,2.2,.1),s.mat('#1f6a72',rough=.8),.05);leziaci(s,.35,-.55,.1,1.55,'#38a0ff');k=s.mat('#e8b893',rough=.6)
    o=[s.sph((0,0,2.1),.34,k,n=28),s.sph((0,.07,2.2),.345,s.mat('#3b2418',rough=.85),(1,1,.82),22),s.sph((0,0,1.3),.44,s.mat('#ff8a3c',rough=.8),(.95,.8,1.25),30)]+[s.cyl((q*.24,.12,.3),.17,.95,s.mat('#26364a',rough=.8),.07,(1.35,0,0),20) for q in(-1,1)]
    e=spoj(s,o);e.location=(.0,.55,0);e.rotation_euler=(.42,0,0);e.scale=(1.2,)*3;ar=s.mat('#ff8a3c',rough=.8);[s.line([(q*.5,.0,1.95),(q*.34,-.35,1.45),(0,-.55,1.08)],.13,ar,typ='NURBS') for q in(-1,1)];[s.sph((q*.07,-.58,.98),.16,k,(1.1,1,.7),18) for q in(-1,1)]
    s.line([(1.45,-.9,2.15),(1.45,-.9,1.25)],.07,s.mat('#2dffa6',e=2.6));[s.line([(1.45,-.9,1.2),(1.45+q*.28,-.9,1.5)],.07,s.mat('#2dffa6',e=2.6)) for q in(-1,1)]
    srdce3(s,(0,1.3,4.65),1.05);ekgciara(s,-3.1,3.1,1.0,3.3,.85,'#2dffa6',.045,4);C15(s,2.5);s.render('m1-kpr',.5)
if W=='atc': # štrnásť písmen anatomických skupín, C svieti so srdcom
    s=S('doplatky',**RS);studio(s,.85,850);F_=('#38c8ff','#2dc48a','#ff8a3c','#a98bff','#ffb52e','#ff6fa5');i=0
    for r,(rad,n) in enumerate((('ABCDG',5),('HJLMN',5),('PRSV',4))):
        for j,ch in enumerate(rad):
            X=(j-(n-1)/2)*1.16;Zr=4.35-r*1.32;c='#ff3b4a' if ch=='C' else F_[(i*5)%6];s.box((X,.6,Zr),(1.0,.9,1.0),s.mat(c,rough=.3,coat=.8,e=.7 if ch=='C' else .12),.14);napis(s,ch,(X,.1,Zr),.66,s.mat('#ffffff',e=1.1));i+=1
    s.box((0,.7,1.1),(6.0,1.3,.12),s.mat('#c08a54',rough=.5,coat=.4),.04);[s.box((q*2.6,.7,.52),(.16,1.1,1.05),s.mat('#8a5a34',rough=.6),.04) for q in(-1,1)];srdce3(s,(0,.3,5.45),.55)
    osoba(s,(-1.35,-1.5,0),'#1f7ae0',1.9,.3,False);doktor(s,(1.35,-1.5,0),2.0,-.3);k=balik(s,'#ff6fa5');k.location=(0,-1.7,.32);k.scale=(1.1,)*3;C15(s,2.75);s.render('m1-atc',.45)
if W=='ura': # ruka v sadre a padnutý bicykel
    s=S('doplatky',**RS);studio(s,.85,850);z=stupen(s,0,.8,.4,'#38c8ff',1.95);sa=s.mat('#fdfdf8',rough=.85,e=.14);k=s.mat('#f0c8a4',rough=.6)
    o=[s.cyl((0,0,.15),.52,2.3,sa,.14,n=44),s.cyl((.0,0,1.55),.36,.5,k,.08,n=32),s.sph((0,0,1.95),.5,k,(1,.55,1),30)]+[s.cyl((-.33+i*.22,0,2.55+.05*(1-abs(i-1.4))),.115,.85-.07*abs(i-1.3),k,.09,(0,(i-1.5)*.09,0),20) for i in range(4)]+[s.cyl((.62,0,2.02),.12,.7,k,.09,(0,.75,0),20)]+[s.tor((0,0,-.7+i*.33),.525,.018,s.mat('#d5dde6')) for i in range(6)]
    e=spoj(s,o);e.location=(0,.75,z+1.1);e.scale=(1.15,)*3;e.rotation_euler=(0,-.12,0);srdce3(s,(.0,.05,z+1.3),.26,'#ff4a5a');[s.line([(x,.1,zz),(x+.3,.1,zz+.02)],.02,s.mat('#1f7ae0')) for x,zz in((-.35,z+.75),(-.2,z+.62))]
    g=s.mat('#14181f',rough=.6);kv=s.mat(KV,metal=.85,rough=.2);ra=s.mat('#2dc48a',rough=.25,coat=1,e=.2)
    for X in(-.75,.75):s.tor((X,-1.95,.48),.45,.05,g,RX);s.sph((X,-1.95,.48),.07,kv,n=14);[s.line([(X,-1.95,.48),(X+.44*math.cos(a),-1.95,.48+.44*math.sin(a))],.008,kv) for a in np.linspace(0,2*math.pi,11)[:-1]]
    for a,b in(((-.75,.48),(-.45,1.05)),((-.45,1.05),(.55,1.08)),((.75,.48),(.5,1.3)),((-.45,1.0),(.0,.42)),((.0,.42),(.57,1.02)),((-.75,.48),(.0,.42)),((-.45,1.05),(-.52,1.25))):s.line([(a[0],-1.95,a[1]),(b[0],-1.95,b[1])],.045,ra)
    s.box((-.54,-1.95,1.3),(.34,.16,.07),g,.03);s.line([(.5,-2.15,1.34),(.5,-1.95,1.3),(.5,-1.75,1.34)],.035,g)
    osoba(s,(-2.6,-.9,0),'#ffb52e',2.05,.4,False);doktor(s,(2.6,-.9,0),2.15,-.4);C15(s,2.45);s.render('m1-ura',.45)
if W=='son': # sonda vysiela vlny, obraz sa skladá na monitore
    s=S('doplatky',**RS);studio(s,.85,830);z=stupen(s,0,1.0,.4,'#38c8ff',1.95);s.box((0,1.0,z+3.0),(3.7,.3,2.9),s.mat('#e8eef2',rough=.3,coat=.7),.12);s.box((0,.83,z+3.0),(3.35,.04,2.5),s.mat('#04080f',rough=.25,e=.05),.04);s.cyl((0,1.0,z+.85),.2,1.5,s.mat(KV,metal=.8,rough=.2),.02,n=28)
    V=lambda r,a:(r*math.sin(a),z+4.1-r*math.cos(a));P=[V(.35,a) for a in np.linspace(-.72,.72,16)]+[V(2.15,a) for a in np.linspace(.72,-.72,24)];o=s.poly(P,-.015,.015,s.mat('#1d3a56',rough=.6,e=.5));o.rotation_euler=RX;o.location=(0,.79,0)
    for i in range(150):r,a=rnd.uniform(.45,2.08),rnd.uniform(-.68,.68);x,zz=V(r,a);s.sph((x,.765,zz),rnd.uniform(.014,.034),s.mat('#9cc8e8',e=.6),(1,.4,1),8)
    b=s.mat('#dff3ff',e=1.5);s.sph((-.28,.74,z+2.62),.33,b,(1,.16,1),28);s.sph((.28,.74,z+2.5),.38,b,(1.25,.16,.78),28);s.sph((-.28,.7,z+2.62),.24,s.mat('#5f92b8',e=.5),(1,.1,1),24);[s.line([(x,.72,zz),(x2,.72,z2)],.055,b) for x,zz,x2,z2 in((.1,z+2.72,-.05,z+2.95),(.6,z+2.42,.78,z+2.72),(.78,z+2.72,.62,z+2.9))];s.tor((0,.75,z+2.55),.01,.005,b)
    w=s.mat('#f4f8fb',rough=.3,coat=.8);p_=spoj(s,[s.cyl((0,0,.75),.2,1.2,w,.08,n=32),s.sph((0,0,.1),.4,w,(1.25,.7,.75),32),s.box((0,0,-.14),(.92,.4,.14),s.mat('#1c2634',rough=.4),.06),s.cyl((0,0,1.6),.06,.6,s.mat('#26364a'),.02,n=14)]);p_.location=(0,-1.5,1.35);p_.scale=(.95,)*3;vlny(s,(0,-1.5,1.35),'#38e0ff',(.5,.75,1.0),.62,-math.pi/2,.04)
    osoba(s,(-2.5,-1.0,0),'#ff6fa5',2.0,.4,False);doktor(s,(2.5,-1.0,0),2.1,-.4);C15(s,2.6);s.render('m1-son',.5)
