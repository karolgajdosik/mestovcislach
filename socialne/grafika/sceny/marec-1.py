"""Scény videí Mesta v číslach na 1. až 14. marca 2027: python3 marec-1.py <názov> (náhľad PCT=35), všetky 1080 × 1920.
1. až 7. 3.: psen tmal nokr kosi pola leso makk spis vekk podh; 8. až 14. 3.: vekn part velk zemi vlak ostr knih levo rast novs. Scény príspevkov sú v marec-2.py."""
import sys
from importlib import import_module
_argm,sys.argv=sys.argv,[sys.argv[0],'-']
globals().update({k:v for k,v in vars(import_module('februar-4')).items() if not k.startswith('__')})
for _m,_k in(('januar-4',('jelen','vagon','kolaj','bocian')),('januar-5',('senior','lavicka')),('januar-6',('hrad6','drevkost')),('januar-3',('tabulka','ovca','budovy','napis')),('januar-2',('domy','kniha')),('februar-1',('listnac','snop','krajina6','noc','zamok','lampy')),('februar-3',('spoj','mestiansky','namestie6','okna','zrub','krik'))):
    _v=import_module(_m);globals().update({k:getattr(_v,k) for k in _k})
sys.argv=_argm;W=sys.argv[1];rnd.seed(127);B8=[(math.cos(i*math.pi/4),math.sin(i*math.pi/4)) for i in range(8)]
def psenica(s,c='#e8b93c',k='#f6d26a'):
    """Trs pšenice s ťažkými klasmi"""
    r=[]
    for v in range(4):
        a=s.mat(c,rough=.75);b=s.mat(k,rough=.6,e=.12);o=[]
        for i in range(7):
            x,y=rnd.uniform(-.16,.16),rnd.uniform(-.12,.12);h=rnd.uniform(.5,.68);t=rnd.uniform(-.14,.14);o+=[s.cyl((x+t*h/2,y,h/2),.012,h,a,0,(0,t,0),6),s.sph((x+t*h*1.1,y,h+.08),.036,b,(1,1,3.1),8)]
        r.append(spoj(s,o))
    schovaj(*r);return r
def rastlina(s,c,h,n=5,kvet=None,r_=.07):
    """Zelený trs, voliteľne s kvetmi"""
    R_=[]
    for v in range(3):
        g=s.mat(c,rough=.8);o=[]
        for i in range(n):
            a=i*6.283/n+v;x,y=.1*math.cos(a),.08*math.sin(a);o+=[s.cyl((x,y,h*.4),.014,h*.8,g,0,(.18*math.sin(a),-.18*math.cos(a),0),6),s.sph((x*1.6,y*1.6,h*rnd.uniform(.45,.75)),r_,g,(1.5,1.1,.6),8)]
            if kvet:o.append(s.sph((x*1.7,y*1.7,h*rnd.uniform(.86,1.05)),r_*.75,s.mat(kvet,rough=.6,e=.25),n=8))
        R_.append(spoj(s,o))
    schovaj(*R_);return R_
def kukur(s):
    R_=[]
    for v in range(3):
        g=s.mat('#4f9a3a',rough=.75);k=s.mat('#ffcf3a',rough=.5,e=.15);o=[s.cyl((0,0,.5),.022,1.0,g,n=8)]
        for i in range(6):a=i*2.3+v;o.append(s.sph((.13*math.cos(a),.1*math.sin(a),.25+i*.13),.13,g,(1.4,.3,.3),8));o[-1].rotation_euler=(0,-.6,a)
        o+=[s.sph((.07,-.05,.5),.05,k,(1,1,2.2),10),s.cyl((0,0,1.08),.01,.2,s.mat('#d9b25a',rough=.8),n=6,r2=.05)];R_.append(spoj(s,o))
    schovaj(*R_);return R_
def kombajn(s,c='#d5202c'):
    """Kombajn so žacím valom vpredu (smer -x)"""
    m=s.mat(c,rough=.3,coat=.7);t=s.mat('#171c24',rough=.7);g=s.mat('#12283c',rough=.05,coat=1);z=s.mat('#ffc23a',rough=.4,coat=.5);b=s.mat('#f2f4f6',rough=.4);o=[s.box((.35,0,1.0),(2.1,1.0,.85),m,.1),s.box((.55,0,1.55),(1.3,.9,.35),b,.06),s.box((-.85,0,1.35),(.7,.86,.9),g,.08),s.box((-.85,0,1.84),(.84,.96,.1),m,.04),s.box((-.52,0,.72),(.5,.6,.3),t,.03)]
    for x,r in((-.55,.5),(1.05,.34)):
        for q in(-1,1):o+=[s.cyl((x,q*.58,r),r,.3,t,.05,RXX,28),s.cyl((x,q*.66,r),r*.5,.24,z,.02,RXX,20)]
    o+=[s.box((-1.35,0,.42),(.9,.7,.16),m,.02,(0,-.35,0)),s.box((-1.85,0,.3),(.36,2.5,.3),m,.04)]
    for i in range(6):a=i*math.pi/3;o.append(s.box((-2.1+.3*math.cos(a),0,.62+.3*math.sin(a)),(.05,2.3,.05),z))
    o+=[s.cyl((-2.1,q*1.1,.62),.34,.05,z,0,RXX,20) for q in(-1,1)]+[s.cyl((.9,.62,2.0),.11,1.5,z,0,(0,1.25,0),14),s.sph((-1.22,-.3,1.72),.07,s.mat('#fff4cf',e=6),n=10),s.sph((-1.22,.3,1.72),.07,s.mat('#fff4cf',e=6),n=10)]
    e=spoj(s,o);schovaj(e);return e
def veza(s,x,y,w,h,c,k,sp=1.2,n=4,hod=True):
    """Kostolná veža s ihlanom a hodinami"""
    b=s.mat(c,rough=.75);kr=s.mat(k,rough=.6);w_=s.mat('#ffc870',e=3);z=s.mat('#ffd35a',e=1);s.box((x,y,h/2),(w,w,h),b,.02);s.box((x,y,h),(w*1.12,w*1.12,.08),b,.01);q=s.cyl((x,y,h+sp/2+.03),w*(.78 if n==4 else .6),sp,kr,n=n,r2=.02);q.rotation_euler=(0,0,math.pi/4 if n==4 else 0);s.box((x,y,h+sp+.2),(.04,.04,.36),z);s.box((x,y,h+sp+.24),(.2,.04,.04),z)
    for j in range(max(1,int(h/1.1))):s.box((x,y-w/2-.01,h-.95-j*1.0),(w*.24,.04,w*.5),w_)
    if hod:s.cyl((x,y-w/2-.02,h-.34),w*.27,.05,s.mat('#fbf7ea',e=.8),0,RXX,28);s.box((x,y-w/2-.055,h-.3),(.025,.02,w*.2),s.mat('#26364a'));s.box((x+.04,y-w/2-.055,h-.34),(w*.14,.02,.025),s.mat('#26364a'))
def lod(s,x,y,a,b,h,c,k,f=.5):
    """Loď kostola so sedlovou strechou a oknami"""
    m=s.mat(c,rough=.78);s.box((x,y,h/2),(a,b,h),m,.02);strecha(s,x,y,h-.02,a*1.05,b*1.16,b*f*1.4,s.mat(k,rough=.65),.07);stit(s,x,y,h,a,b,b*f*1.3,m);[s.box((x-a/2+.35+i*.5,y-b/2-.015,h*.52),(.17,.04,h*.5),s.mat('#ffc870',e=3)) for i in range(int((a-.4)/.5))]
def pole(s,P,x0,x1,y0,y1,f,dx,dy,k=1,j=.06):
    for a in np.arange(x0,x1,dx):
        for b in np.arange(y0,y1,dy):x,y=a+rnd.uniform(-j,j),b+rnd.uniform(-j,j);s.copy(rnd.choice(P),(x,y,f(x,y)-.02),(0,0,rnd.uniform(-.4,.4)),(k*rnd.uniform(.9,1.12),)*3)
def balik_sl(s,x,y,z,k=1,rz=0):q=s.cyl((x,y,z+.42*k),.42*k,.62*k,s.mat('#e0b04a',rough=.9),.03,(math.pi/2,0,rz),30);[s.tor((x,y-.315*k,z+.42*k),r*k,.012,s.mat('#b98a2c',rough=.9),(math.pi/2,0,rz)) for r in(.12,.24,.34)]
def okolie(s,f,y=6.5,n=240,x=99):les(s,f,lambda a,b:b>y or abs(a)>x and b>-1,n,-13,13,-2,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,9,18)
KAM=((0,-15.4,8.2),(0,.4,1.3),36)
def fin(s,n,cam=KAM,z=.45):s.cam(*cam);s.render('m3-'+n,z)
def zvah(x,y):return max(0,y-6.5)**1.2*.3
if W=='psen': # zlaté pole, kombajn a balíky slamy
    s=S('mesto',**RN);f=zvah;krajina6(s,f,'#9c7a2c',1250);P=psenica(s);C=lambda x,y:y<2.6 and not(abs(x+.1-(y+.6)*.25)<1.75 and y>-.4) and not(abs(x)<1.3 and -.5<y<2.4)
    for a in np.arange(-5.4,5.5,.27):
        for b in np.arange(-5.2,5.4,.34):
            x,y=a+rnd.uniform(-.07,.07),b+rnd.uniform(-.07,.07)
            if y<-1.0 or abs(x)>2.6 and y<5.4:s.copy(rnd.choice(P),(x,y,f(x,y)-.02),(0,0,rnd.uniform(-.4,.4)),(rnd.uniform(1.0,1.2),)*3)
    k=kombajn(s);k.location=(.1,1.15,.02);k.rotation_euler=(0,0,.72);k.scale=(1.16,)*3;[balik_sl(s,x,y,f(x,y),1.0,r) for x,y,r in((-1.9,4.3,.3),(-.5,5.0,-.2),(1.6,4.7,.5))];D=domy(s);[s.copy(D[i],(x,6.9,f(x,6.9)-.05),(0,0,-x*.06),(1.25,)*3) for i,x in enumerate((-3.6,-1.9,2.1,3.7))];[s.point((x,5.8,.9),14,RT,.15) for x in(-3.6,-1.9,2.1,3.7)]
    osoba(s,(-2.1,.2,0),'#1f7ae0',1.15,.5,False);s.point((0,-3,3.4),90,(1,.86,.6),.5);okolie(s,f,8,240);fin(s,'psen')
if W=='tmal': # hradby s vežami a mesto plné kostolov
    s=S('mesto',**RN);f=lambda x,y:max(0,y-8)**1.2*.3;krajina6(s,f,'#2f6f45',1150);t=s.mat('#a4553a',rough=.9);t2=s.mat('#8a4430',rough=.9);kr=s.mat('#6b3425',rough=.7)
    s.box((0,-.6,.75),(11,.42,1.5),t,.01);[s.box((-5.3+i*.44,-.62,1.6),(.24,.44,.24),t2,.01) for i in range(25)];[s.box((-5.2+i*.52+.26*(j%2),-.82,.16+j*.2),(.46,.03,.15),t2) for i in range(21) for j in range(7) if (i*5+j*3)%7<2]
    for x in(-3.5,3.5):s.box((x,-.7,1.15),(1.15,1.0,2.3),t,.02);s.cyl((x,-.7,2.75),.95,.95,kr,n=4,r2=.02).rotation_euler=(0,0,math.pi/4);[s.box((x+q*.25,-1.215,1.55),(.13,.03,.34),s.mat('#ffc870',e=3)) for q in(-1,1)]
    s.cyl((0,-.72,.55),.42,.6,s.mat('#1a1410',rough=.9),0,RXX,30);s.box((0,-.84,.28),(.84,.05,.56),s.mat('#1a1410',rough=.9));s.poly([(-.42,-9),(.42,-9),(.42,-.8),(-.42,-.8)],-.1,.04,s.mat('#7d7566',rough=.9))
    lod(s,0,3.9,3.0,1.5,1.9,'#f1e2c0','#a33c2a');[veza(s,x,3.0,.78,4.1,'#f4e7c8','#3f7a5c',1.5) for x in(-1.0,1.0)]
    lod(s,-3.6,4.3,1.9,1.2,1.5,'#e8c9a0','#8e3b2a');veza(s,-3.0,3.6,.62,2.9,'#ecd2ac','#7a3327',1.3);lod(s,3.5,4.4,2.0,1.2,1.5,'#dfe7ee','#8e3b2a');veza(s,2.75,3.7,.6,2.7,'#e8eef4','#3f7a5c',1.2);veza(s,4.5,5.4,.55,3.4,'#f0d9a8','#7a3327',1.3);veza(s,-4.7,5.6,.55,3.5,'#f3e7cc','#3f7a5c',1.2);veza(s,-1.9,6.4,.5,3.7,'#e9dcc3','#8e3b2a',1.3);veza(s,1.9,6.6,.5,3.9,'#e9dcc3','#8e3b2a',1.3)
    D=domy(s);[s.copy(D[i%4],(-4.6+i*1.15,1.5+.35*(i%2),0),(0,0,0),(.95,)*3) for i in range(9)];[s.point((-4.6+i*2.3,.6,1.2),16,RT,.2) for i in range(5)];[s.point((x,2.0,2.6),34,RT,.3) for x in(-3,0,3)]
    T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(1.5,)*3) for i,(x,y) in enumerate(((-4.6,-2.2),(-2.3,-1.9),(2.2,-2.0),(4.6,-2.3)))];[osoba(s,(x,y,.03),c,1.1,o,False) for x,y,c,o in((-.15,-2.0,'#1f7ae0',3.1),(.25,-2.6,'#ffb52e',3.3),(-1.3,-2.7,'#e0457b',2.7),(1.3,-3.2,'#23b39a',3.5))];s.point((0,-3.4,2.6),55,(1,.86,.66),.4);hviezdy(s,140,17,20,9,18);fin(s,'tmal',((0,-15.4,8.6),(0,.6,1.75),36))
if W=='nokr': # drevený kostolík v údolí, pár domov a ľudí
    s=S('mesto',**RN);f=lambda x,y:max(0,abs(x)-3.0)**1.3*.5+max(0,y-4.2)**1.2*.5+.05*math.sin(x*2)*math.cos(y*1.5);krajina6(s,f,'#3a7c42',1050);k=drevkost(s);s.copy(k,(.1,2.3,.05),(0,0,-.12),(1.95,)*3);s.point((0,-.2,2.0),45,RT,.3);Z=zrub(s)
    for x,y,r in((-2.9,.6,.35),(3.0,.5,-.35),(-3.1,3.4,.2),(3.3,3.5,-.2)):s.copy(Z,(x,y,f(x,y)-.03),(0,0,r),(1.0,)*3);s.point((x*.93,y-1.0,f(x,y)+.6),12,RT,.12)
    s.poly([(-.35,-9),(.35,-9),(.3,-2),(.5,.9),(-.2,.9),(-.3,-2)],-.1,.06,s.mat('#a8946a',rough=.95));o=ovca(s);[s.copy(o,(x,y,f(x,y)),(0,0,r),(1.5,)*3) for x,y,r in((-2.0,-1.5,.3),(-2.9,-2.2,-.4),(-1.5,-2.5,3.0),(2.6,-2.3,2.8))]
    [osoba(s,(x,y,.06),c,1.25,o_,False) for x,y,c,o_ in((.9,-1.0,'#c8102e',-.4),(1.5,-1.3,'#1f7ae0',.4),(-.6,.3,'#ffb52e',.2))];les(s,f,lambda x,y:(abs(x)>3.9 or y>4.9) and y>-2.5,520,-12,12,-3,17,(1.1,2.1),0,ZELE);hviezdy(s,130,17,21,10,18);fin(s,'nokr',((0,-15.0,8.0),(0,.5,1.5),36))
if W=='kosi': # dóm uprostred dvadsiatich dvoch mestských častí
    s=S('mesto',**RS);studio(s,.9,1150);D=domy(s);B=budovy(s,(1.0,1.5,.8,1.2,1.7));T=listnac(s);F=('#2f7d5c','#2f6fa8','#a87a2c','#8a4a7c','#3f8a4a','#4a5fa8','#a8503a');n=0
    for m,rx,ry,q in((9,2.35,2.0,.4),(13,3.95,3.75,.25)):
        for i in range(m):
            a=q+i*6.2832/m;x,y=rx*math.cos(a),ry*math.sin(a)+.2;h=.18+.12*((i*3)%3);r=.66 if m==9 else .74;s.cyl((x,y,h/2),r,h,s.mat(F[n%7],rough=.5,coat=.3),.05,n=6);n+=1
            if i%3==1:[s.copy(B[(i+j)%5],(x+j*.42-.2,y+.05,h),None,(.72,)*3) for j in(0,1)]
            else:s.copy(D[i%4],(x-.05,y+.05,h),(0,0,rnd.uniform(-.2,.2)),(.72,)*3);s.copy(T[i%4],(x+.48,y-.2,h),None,(.6,)*3)
            s.point((x,y-.75,h+.5),5,RT,.1)
    print(n);assert n==22;s.cyl((0,.2,.18),1.35,.36,s.mat('#c9c2b4',rough=.7),.03,n=48)
    g=s.mat('#e9dcc0',rough=.8);X,Y,Z=0,.3,.36;s.box((.25,Y,Z+.8),(1.7,1.0,1.6),g,.02);strecha(s,.25,Y,Z+1.58,1.8,1.16,1.15,s.mat('#b5432f',rough=.6),.07);stit(s,.25,Y,Z+1.6,1.7,1.0,1.05,g);[s.box((-.3+i*.38,Y-.51,Z+.8),(.16,.04,.9),s.mat('#ffc870',e=3)) for i in range(4)];[s.box((-.5+i*.38,Y-.55,Z+.6),(.08,.14,1.2),g,.01) for i in range(6)]
    for dy,h in((-.28,3.1),(.38,2.2)):s.box((-.78,Y+dy,Z+h/2),(.52,.52,h),g,.02);s.cyl((-.78,Y+dy,Z+h+.3),.3,.6,s.mat('#3f7a5c',rough=.5),.02,n=8,r2=.2);s.cyl((-.78,Y+dy,Z+h+.85),.17,.6,s.mat('#3f7a5c',rough=.5),n=8,r2=.01);s.box((-.78,Y+dy-.27,Z+h-.55),(.16,.04,.42),s.mat('#ffc870',e=3))
    s.point((0,-1.6,1.6),45,RT,.3);fin(s,'kosi',((0,-13.2,13.0),(0,.1,.6),36.5),.4)
if W=='pola': # šesť pásov poľa, šírka podľa podielu plodín
    s=S('mesto',**RN);f=lambda x,y:max(0,y-5)**1.2*.3;krajina6(s,f,'#5a7a34',1250);PO_=json.load(open(f'{KOREN}/data/obce/poda.json')) if 0 else None
    V=(('pse',28.9,'#c9952e'),('kuk',17.2,'#4a7a2c'),('rep',10.9,'#b8a01e'),('krm',9.3,'#3f8a4a'),('jac',8.8,'#d8b45a'),('ost',24.9,'#7a5a3a'));x=-4.35;Q=8.7/100
    G_={'pse':psenica(s),'kuk':kukur(s),'rep':rastlina(s,'#5a9a3a',.55,6,'#ffe12e',.08),'krm':rastlina(s,'#3fa04a',.34,6,'#b88af0',.07),'jac':psenica(s,'#d8c27a','#f2e6b0'),'ost':rastlina(s,'#6aa84a',.28,5,None,.09)}
    for n,v,c in V:
        w=v*Q;s.box((x+w/2,.2,.02),(w-.06,8.6,.12),s.mat(c,rough=.95),.02);st={'kuk':(.36,.42),'pse':(.27,.33),'jac':(.27,.33)}.get(n,(.3,.36));m=max(1,round((w-.2)/st[0]))
        for i in range(m):
            for y in np.arange(-3.9,4.4,st[1]):
                q=x+w*(i+.5)/m;s.copy(rnd.choice(G_[n] if n!='ost' else G_['ost']),(q+rnd.uniform(-.04,.04),y+rnd.uniform(-.05,.05),.07),(0,0,rnd.uniform(-.4,.4)),(rnd.uniform(.9,1.1),)*3)
        s.an(n+'h',(x+w/2,4.4,.6));s.an(n+'d',(x+w/2,-4.1,.1));x+=w
    kk=kombajn(s);kk.location=(-3.0,1.3,.1);kk.rotation_euler=(0,0,1.57);kk.scale=(.72,)*3;D=domy(s);[s.copy(D[i%4],(x_,5.7,f(0,5.7)),(0,0,-x_*.05),(1.05,)*3) for i,x_ in enumerate((-3.6,-2.2,2.4,3.8))];s.point((0,-3,4),70,(1,.88,.66),.5);okolie(s,f,6.8,240);fin(s,'pola',((0,-14.6,10.6),(0,.2,.5),38))
if W=='leso': # hlboký les s jeleňom a zrubom
    s=S('mesto',**RN);f=lambda x,y:max(0,y-3)**1.15*.42+.08*math.sin(x*1.4)*math.cos(y);krajina6(s,f,'#2f7440',1450);j=jelen(s);schovaj(j);s.copy(j,(-1.3,.3,f(-1.3,.3)),(0,0,-.3),(1.65,)*3);s.copy(j,(-.35,-1.3,0),(0,0,2.8),(1.05,)*3);Z=zrub(s);s.copy(Z,(2.1,1.9,f(2.1,1.9)-.03),(0,0,-.3),(1.25,)*3);s.point((1.9,.6,.9),26,RT,.2)
    for x,y,k in((1.2,-1.9,1),(1.55,-2.15,.7),(-2.9,-1.8,.9),(-2.6,-2.1,.6)):s.cyl((x,y,.16*k),.08*k,.34*k,s.mat('#f4ead6',rough=.8),n=14);s.sph((x,y,.34*k),.22*k,s.mat('#d5202c',rough=.35,coat=.6),(1,1,.62),20);[s.sph((x+.15*k*math.cos(a),y+.15*k*math.sin(a),.42*k),.03*k,s.mat('#ffffff',e=.3),n=8) for a in(3.6,4.7,5.8)]
    osoba(s,(2.9,-.9,0),'#ffb52e',1.15,.7,False);osoba(s,(2.4,-1.1,0),'#1f7ae0',.85,.5,False);les(s,f,lambda x,y:(abs(x)>3.2 or y>3.4) and not(.6<x<3.9 and y<3.3) and y>-3.4,760,-12,12,-4,17,(1.3,2.5),0,ZELE);s.point((-1.0,-2.9,2.8),110,(1,.88,.66),.4);hviezdy(s,120,17,21,11,18);fin(s,'leso',((0,-14.6,6.6),(0,.5,1.7),36))
def makovka(s):
    """Makovice a biele kvety maku s fialovým stredom"""
    g=s.mat('#6f9a5a',rough=.8);h=s.mat('#a8b87a',rough=.75);b=s.mat('#f6eefc',rough=.6,e=.12);v=s.mat('#8b4fc0',rough=.6,e=.2);R_=[]
    for t in range(4):
        o=[s.cyl((0,0,.45),.02,.9,g,n=8)]+[s.sph((.12*q,.02,.28+.14*i),.1,g,(1.5,.5,.35),8) for i,q in enumerate((-1,1,-1))]
        if t<2:o+=[s.sph((0,0,1.0),.13,h,(1,1,1.1),16),s.cyl((0,0,1.15),.11,.03,h,n=10)]+[s.box((.05*c_,.05*s_,1.17),(.05,.05,.02),h) for c_,s_ in B8]
        else:o+=[s.sph((.15*math.cos(a),-.03+.1*math.sin(a),.98+.03*math.sin(a)),.14,b,(1,1,.55),12) for a in(.3,1.9,3.4,5.0)]+[s.sph((.06*math.cos(a),-.06+.05*math.sin(a),1.04),.05,v,n=8) for a in(.3,1.9,3.4,5.0)]+[s.sph((0,-.05,1.08),.055,h,n=10)]
        R_.append(spoj(s,o))
    schovaj(*R_);return R_
if W=='makk':
    s=S('mesto',**RN);f=zvah;krajina6(s,f,'#4c7a3a',1200);P=makovka(s)
    for a in np.arange(-5.4,5.5,.42):
        for b in np.arange(-4.6,5.8,.46):
            x,y=a+rnd.uniform(-.1,.1),b+rnd.uniform(-.1,.1)
            if not(abs(x-.3)<1.35 and -1.6<y<1.6):s.copy(rnd.choice(P),(x,y,f(x,y)-.03),(0,0,rnd.uniform(0,6)),(rnd.uniform(.85,1.1)*(1 if y>-2 else .85),)*3)
    d=s.mat('#8d5a34',rough=.6,coat=.3);[s.box((.3+i*.42,.1,.72),(.4,1.3,.08),d,.01) for i in(-2,-1,0,1,2)];[s.box((.3+a,.1+b,.36),(.1,.1,.72),d) for a in(-.85,.85) for b in(-.5,.5)];mi=s.mat('#2f6fd0',rough=.3,coat=.8);s.cyl((-.25,.1,1.0),.3,.42,mi,.02,n=40,r2=.46);s.cyl((-.25,.1,1.2),.41,.04,s.mat('#1b2030',rough=.95),n=40);[s.sph((-.25+rnd.uniform(-.28,.28),.1+rnd.uniform(-.28,.28),1.23),.035,s.mat('#2b3348',rough=.9),n=8) for _ in range(40)]
    ko=s.mat('#c98a3c',rough=.7);s.cyl((.72,.02,.86),.4,.2,ko,.05,n=48);s.cyl((.72,.02,.97),.33,.03,s.mat('#1b2030',rough=.9),n=48);[s.box((.72,.02,.99),(.72,.05,.03),ko,.01,(0,0,r)) for r in(0,.8,1.57,2.36)]
    osoba(s,(-1.6,1.9,0),'#e0457b',1.5,.3,False);D=domy(s);[s.copy(D[i],(x,7.0,f(x,7.0)-.05),(0,0,-x*.06),(1.25,)*3) for i,x in enumerate((-3.8,-1.6,1.8,3.9))];s.point((.2,-2.6,3.2),90,(1,.9,.74),.4);s.point((0,4.5,2.6),50,(1,.8,.5),.4);okolie(s,f,8.2,240);fin(s,'makk',((0,-14.2,7.6),(.1,.5,1.3),36))
if W=='spis': # najvyššia kostolná veža nad šošovkovým námestím
    s=S('mesto',**RN);f=lambda x,y:max(0,y-8)**1.2*.3;krajina6(s,f,'#2f6f45',1100);namestie6(s,3.4,5);C=(('#f0d9a8','#a8432f'),('#e8a27a','#7a3327'),('#cfe0c2','#8e3b2a'),('#f4e6cb','#a8432f'),('#d9b0a0','#7a3327'),('#bcd3e0','#8e3b2a'))
    for q in(-1,1):
        for i in range(4):mestiansky(s,q*(2.3+.66*i),4.2-i*1.15,1.15,1.7+.2*((i*2+(q>0))%3),*C[(i+3*(q>0))%6],-q*.55,(i+(q>0))%2)
    lod(s,.75,3.6,3.2,1.7,2.3,'#eadcc0','#7a4a32',.6);b=s.mat('#f0e4c8',rough=.78);w=s.mat('#ffc870',e=3);X,Y=-.75,2.8
    for z,a,h in((0,1.35,2.6),(2.6,1.2,1.9),(4.5,1.05,1.3)):s.box((X,Y,z+h/2),(a,a,h),b,.02);s.box((X,Y,z+h),(a*1.1,a*1.1,.1),b,.02);s.box((X,Y-a/2-.01,z+h*.55),(.26,.04,h*.42),w)
    s.cyl((X,Y-.54,5.45),.3,.05,s.mat('#fbf7ea',e=.9),0,RXX,30);s.box((X,Y-.58,5.52),(.03,.02,.2),s.mat('#26364a'));s.box((X+.06,Y-.58,5.45),(.16,.02,.03),s.mat('#26364a'));kr=s.mat('#3f7a5c',rough=.55);s.cyl((X,Y,6.9),.72,2.1,kr,n=4,r2=.03).rotation_euler=(0,0,math.pi/4);[s.cyl((X+a*.45,Y+c*.45,6.15),.13,.7,kr,n=4,r2=.01) for a in(-1,1) for c in(-1,1)];g_=s.mat('#ffd35a',e=1.2);s.sph((X,Y,8.0),.09,g_,n=12);s.box((X,Y,8.25),(.05,.05,.45),g_);s.box((X,Y,8.3),(.28,.05,.05),g_)
    s.point((X,.6,2.4),70,RT,.4);s.point((X-1.1,1.4,5.6),40,RT,.4);lampy(s,((-2.1,-1.4,.03),(2.1,-1.4,.03),(-2.1,-3.8,.03),(2.1,-3.8,.03)),1.2);[osoba(s,(x,y,.03),C6[i%6],1.1,o,False) for i,(x,y,o) in enumerate(((-1.2,-.9,3.4),(-.7,-1.1,3.0),(.9,-.8,2.7),(1.3,-2.2,2.9),(-.2,-2.5,3.2),(.3,-3.4,2.6),(-1.4,-3.2,3.6)))]
    okolie(s,f,8.5,240);fin(s,'spis',((0,-17.2,5.4),(0,.6,3.1),36))
if W=='vekk': # deti na severe, seniori na východe
    s=S('mesto',**RS);studio(s,.9,1100);D=domy(s);Z=zrub(s);T=listnac(s)
    for x,y,c,g in((-2.15,1.4,'#ffc23a','#3f8a4a'),(2.15,-1.5,'#5fb0ff','#356f4a')):s.cyl((x,y,.14),2.05,.28,s.mat('#14233f',rough=.35,coat=.5),.04,n=96);s.cyl((x,y,.3),1.95,.08,s.mat(g,rough=.85),.02,n=96);s.tor((x,y,.27),2.03,.035,s.mat(c,e=2.2));s.point((x,y-1.9,1.8),34,(1,.86,.64),.3)
    e=_n3.smyk(s,1.45);e.location=(-3.3,1.5,.34);e.rotation_euler=(0,0,.3);osoba(s,(-3.32,1.5,1.83),'#e0457b',.7,0,False);h,P=_n3.hojd(s,'#1f8fd0');h.location=(-1.35,2.3,.34);h.scale=(.8,)*3;[osoba(s,(-1.35+a*.8,2.3+b*.8,c*.8+.34),C6[i*3],.72,0,False) for i,(a,b,c) in enumerate(P)]
    for i,(x,y) in enumerate(((-2.6,.2),(-2.1,.0),(-1.6,.25),(-1.1,.5),(-2.3,.75),(-.75,1.3),(-3.0,-.1))):osoba(s,(x,y,.34),C6[i%6],.74+.1*(i%2),rnd.uniform(-.5,.5),False)
    for i,(x,y,z) in enumerate(((-2.6,.15,1.9),(-1.1,.45,2.1),(-3.0,-.1,1.75))):s.sph((x+.12,y,z),.24,s.mat(C6[(i*2)%6],rough=.15,coat=1,e=.15),(1,1,1.2),22);s.line([(x+.12,y,z-.28),(x+.1,y,z-.8)],.01,s.mat('#eef4fb'))
    s.copy(Z,(2.5,-.4,.33),(0,0,-.2),(1.0,)*3);s.point((2.3,-1.3,.9),12,RT,.1);s.copy(T[1],(3.75,-1.2,.33),None,(1.5,)*3);s.copy(T[0],(.75,-.7,.33),None,(1.35,)*3);lavicka(s,1.7,-2.25,.34,0,1.25)
    for x,y,c,q in((1.4,-2.3,'#8b5cf6',False),(1.95,-2.3,'#23b39a',False),(2.95,-2.1,'#1f7ae0',True),(3.4,-2.5,'#c8102e',True),(2.6,-2.9,'#ffb52e',True)):senior(s,(x,y,.34 if q else .62),c,1.0,0,q)
    s.an('n',(-2.15,1.4,3.0));s.an('m',(2.15,-1.5,2.6));s.an('nd',(-2.15,-.6,.3));s.an('md',(2.15,-3.5,.3));fin(s,'vekk',((0,-14.4,10.6),(0,-.1,.9),41),.4)
if W=='podh': # hrad na kopci a dedina pod ním
    s=S('mesto',**RN);kp=lambda x,y:3.6*math.exp(-((x/2.7)**2+((y-4.6)/2.1)**2));f=lambda x,y:kp(x,y)+max(0,y-8)**1.2*.3+.04*math.sin(x*2)*math.cos(y);krajina6(s,f,'#357a44',1150);H_=hrad6(s);s.copy(H_,(0,4.3,f(0,4.3)-.95),None,(1.6,)*3);[s.point((x,2.6,z),e_,RT,.4) for x,z,e_ in((-1.4,4.6,45),(1.4,4.6,45),(0,5.6,30))];s.point((0,1.2,2.6),60,(1,.9,.7),.5)
    k=kostol(s,False);k.location=(-1.5,-.3,f(-1.5,-.3));k.scale=(1.05,)*3;D=domy(s);N_=((-3.5,.6),(-3.9,-1.2),(1.0,.3),(2.5,.6),(3.9,.2),(3.3,-1.3),(1.6,-1.5),(-2.5,-2.3),(-.2,-2.2))
    for i,(x,y) in enumerate(N_):s.copy(D[i%4],(x,y,f(x,y)-.03),(0,0,rnd.uniform(-.25,.25)),(.95,)*3);s.point((x,y-.9,f(x,y)+.6),9,RT,.12)
    s.point((-1.4,-1.5,1.2),14,RT,.15);[osoba(s,(x,y,.02),c,.95,o,False) for x,y,c,o in((.5,-1.1,'#c8102e',.5),(.9,-1.3,'#1f7ae0',-.5),(-.9,-1.5,'#ffb52e',.3))]
    les(s,f,lambda x,y:y>1.9 and not(abs(x)<1.9 and y>3.0 and y<5) or abs(x)>4.9 and y>-1,430,-12,12,-1,16,(.7,1.35),0,ZELE);hviezdy(s,140,17,20,10,18);fin(s,'podh',((0,-15.6,7.6),(0,.9,2.1),36))
# ---- 8. až 14. marca
def tancek(s,i,x,y,z,v=1.0,ot=0):return osoba(s,(x,y,z),C6[i%6],v,ot,False)
if W=='vekn': # veľká torta a hostia v rôznom veku
    s=S('mesto',**RS);studio(s,.9,1100);s.cyl((0,0,.3),2.1,.14,s.mat('#eef2f8',rough=.3,coat=.6),.03,n=96);s.cyl((0,0,.12),.5,.24,s.mat('#eef2f8',rough=.3),n=40);cz=.37
    for r,h,c in((1.75,.85,'#ffe3ee'),(1.25,.75,'#ffd0e0'),(.78,.65,'#fff4de')):
        s.cyl((0,0,cz+h/2),r,h,s.mat(c,rough=.5),.05,n=96);m=s.mat('#e0457b',rough=.3,coat=.7);[s.sph((r*math.cos(a),r*math.sin(a),cz+h-.02),.1,m,(1,1,1.3),12) for a in np.linspace(0,6.283,int(r*18),endpoint=False)];[s.sph((r*.99*math.cos(a),r*.99*math.sin(a),cz+h*.35),.06,s.mat(C6[j%6],rough=.3,e=.2),n=10) for j,a in enumerate(np.linspace(0,6.283,int(r*14),endpoint=False))];cz+=h
    for i in range(9):a=i*6.283/9;x,y=.52*math.cos(a),.52*math.sin(a);s.cyl((x,y,cz+.22),.045,.44,s.mat(C6[i%6],rough=.4),n=12);s.sph((x,y,cz+.54),.06,s.mat('#ffd98a',e=7),(1,1,1.7),10)
    s.point((0,-.9,cz+.9),40,RT,.3);P=[(a,r) for r,m in((3.0,13),(3.9,17)) for a in np.linspace(0,6.283,m,endpoint=False)]
    for i,(a,r) in enumerate(P):
        x,y=r*math.cos(a),r*1.05*math.sin(a)
        if y<-3.2 and abs(x)<1.1:continue
        (senior(s,(x,y,0),C6[i%6],1.15,0,True) if i%4==3 else osoba(s,(x,y,0),C6[(i*5)%6],.7 if i%4==1 else 1.2,math.atan2(-math.cos(a),math.sin(a))*(0 if y<0 else 1),False))
    for i in range(70):s.box((rnd.uniform(-4.6,4.6),rnd.uniform(-3,4),rnd.uniform(.02,7.0)),(.09,.02,.06),s.mat(C6[i%6],rough=.5,e=.4),0,(rnd.uniform(0,3),rnd.uniform(0,3),0))
    fin(s,'vekn',((0,-15.0,8.6),(0,.2,1.45),36.5),.4)
def topanka(s,c='#8a4a24'):
    """Kožená topánka so šnúrkami, špička smerom -x"""
    m=s.mat(c,rough=.35,coat=.6);p=s.mat('#1e1712',rough=.7);sv=s.mat('#f4e6c8',rough=.8);o=[]
    N_=40;S_=[]
    for i in range(N_+1):
        t=i/N_;x=-1.5+3.0*t;w=.56*(1-.35*t)*(math.sin(min(1,t*3.2+.12)*math.pi/2))**.6*(1 if t<.94 else math.cos((t-.94)/.06*1.1));h=.55+.1*math.sin(t*3) if t<.38 else .55+.1*math.sin(t*3)+(t-.38)/.27*.75 if t<.65 else 1.38+.12*(t-.65)
        h*=min(1,(t*5+.45));S_.append((x,max(.05,w),h))
    V_,F_=[],[];K_=24
    for x,w,h in S_:
        for k in range(K_):a=2*math.pi*k/K_;V_.append((x,w*math.cos(a)*(1 if math.sin(a)<0 else (1-.25*math.sin(a))),.16+h*.5+h*.5*math.sin(a)))
    F_=[(i*K_+k,i*K_+(k+1)%K_,(i+1)*K_+(k+1)%K_,(i+1)*K_+k) for i in range(N_) for k in range(K_)]+[tuple(range(K_))[::-1],tuple(N_*K_+k for k in range(K_))];o.append(siet(s,V_,F_,m,True))
    q=[(x,w*1.1) for x,w,h in S_]+[(x,-w*1.1) for x,w,h in S_[::-1]];o+=[_mesh(s.poly(q,.0,.2,p,.02)),s.box((1.05,0,.1),(.85,.9,.3),p,.05)]
    for i in range(5):z=.95+i*.17;x=-.32+i*.1;o.append(_mesh(s.line([(x-.02,-.33,z-.06),(x-.08,0,z+.1),(x-.02,.33,z-.06)],.035,sv)))
    o+=[_mesh(s.line([(-.28,0,1.02),(-.7,-.3,1.15),(-.85,-.1,.85),(-.35,0,1.0)],.035,sv)),_mesh(s.line([(-.28,0,1.02),(-.5,.4,1.2),(-.8,.35,.9),(-.35,0,1.0)],.035,sv)),s.sph((1.0,0,1.5),.4,p,(1.05,.75,.12),20)]
    e=spoj(s,o);schovaj(e);return e
if W=='part': # obrovská topánka medzi tehlovými domčekmi a továrňou
    s=S('mesto',**RN);f=lambda x,y:max(0,y-8)**1.2*.3;krajina6(s,f,'#357a48',1200);te=s.mat('#b0553a',rough=.85);bi=s.mat('#eef2f4',rough=.7);w=s.mat('#ffcf7a',e=2.6)
    for x,n in((-3.2,4),(0.1,5),(3.4,4)):
        h=.62*n;s.box((x,5.2,h/2),(2.9,1.1,h),te,.01);[s.box((x,4.64,.1+j*.62),(2.94,.05,.1),bi) for j in range(n+1)];[s.box((x-1.2+i*.48,4.64,.42+j*.62),(.38,.05,.4),w if (i*3+j*5+int(x*3))%7 else s.mat('#26415a',rough=.2)) for i in range(6) for j in range(n)];[s.box((x-1.44+i*.48,4.63,h/2),(.07,.07,h),bi) for i in range(7)]
    for x in(-1.9,1.95):s.cyl((x,6.0,2.9),.27,5.8,te,n=24,r2=.19);s.cyl((x,6.0,5.5),.23,.3,bi,n=24)
    def batdom(x,y,rz):e=[s.box((0,0,.45),(1.0,.9,.9),te,.01),s.box((0,0,.94),(1.12,1.02,.08),bi,.01)]+[s.box((a,-.46,z),(.22,.03,.24),w) for a in(-.27,.27) for z in(.27,.66)]+[s.box((0,-.46,.2),(.17,.04,.4),s.mat('#3a2a1e'))];e=spoj(s,e);e.location=(x,y,0);e.rotation_euler=(0,0,rz);e.scale=(1.05,)*3;s.point((x*.94,y-1.0,.6),9,RT,.12)
    for x,y,r in((-3.7,2.3,.2),(-3.9,.4,.3),(3.7,2.3,-.2),(3.9,.4,-.3),(-3.9,-1.7,.35),(3.9,-1.7,-.35)):batdom(x,y,r)
    s.cyl((0,.2,.12),2.35,.24,s.mat('#14233f',rough=.35,coat=.5),.03,n=90);s.tor((0,.2,.24),2.28,.03,s.mat('#ffc23a',e=2));t=topanka(s);s.copy(t,(0,.2,.24),(0,0,.42),(1.5,)*3);s.point((-1,-2.6,2.8),75,(1,.88,.68),.4);s.point((0,2.6,1.6),35,RT,.4)
    [osoba(s,(x,y,.02),c,1.1,o,False) for x,y,c,o in((-1.7,-2.3,'#1f7ae0',2.8),(-1.2,-2.6,'#e0457b',3.0),(1.6,-2.4,'#ffb52e',3.5))];T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(1.4,)*3) for i,(x,y) in enumerate(((-2.7,3.5),(2.7,3.5),(-2.7,-3.0),(2.8,-3.1)))];okolie(s,f,8.2,240);fin(s,'part',((0,-15.4,7.6),(0,.4,1.55),36))
if W=='velk': # obrovský dom, dom na kopci a dom v doline
    s=S('mesto',**RN);kp=lambda x,y:2.9*math.exp(-(((x-3.1)/1.7)**2+((y-3.6)/1.9)**2));dl=lambda x,y:-.0*x;f=lambda x,y:kp(x,y)+max(0,y-7)**1.2*.3;krajina6(s,f,'#3a7c48',1200);D=domy(s);s.copy(D[0],(-2.35,2.4,0),(0,0,.15),(3.1,)*3);s.point((-2.3,-.2,1.6),40,RT,.4);s.copy(D[2],(3.1,3.3,f(3.1,3.3)-.12),(0,0,-.12),(1.15,)*3);s.point((3.0,2.1,f(3.1,3.3)+.6),14,RT,.15);s.copy(D[1],(1.7,-.7,0),(0,0,-.15),(1.15,)*3);s.point((1.6,-1.8,.7),12,RT,.15)
    s.poly([(.2,-9),(.95,-9),(.8,-3),(.35,0),(.5,2.5),(.2,5),(-.2,5),(.0,2.5),(-.1,0),(.1,-3)],-.1,.03,s.mat('#2f86c8',rough=.1,coat=1));o=ovca(s);[s.copy(o,(x,y,f(x,y)),(0,0,r),(1.15,)*3) for x,y,r in((3.9,1.7,.2),(2.4,1.8,2.9))];[osoba(s,(x,y,f(x,y)),c,1.1,o_,False) for x,y,c,o_ in((-2.9,-1.5,'#c8102e',2.7),(-2.3,-1.7,'#1f7ae0',3.2),(2.7,-1.5,'#ffb52e',.4),(4.0,2.7,'#23b39a',-.3))]
    T=listnac(s);[s.copy(T[i%4],(x,y,f(x,y)),None,(1.5,)*3) for i,(x,y) in enumerate(((-4.7,.6),(3.1,-1.9),(-4.4,-2.2),(-.2,4.6)))];okolie(s,f,7.4,260,5.2);fin(s,'velk',((0,-15.4,7.8),(0,.5,1.5),36))
if W=='zemi': # zberač zemiakov: hriadky, vrecia, kôš a traktor
    s=S('mesto',**RN);f=zvah;krajina6(s,f,'#5a4028',1250);h_=s.mat('#6b4a2e',rough=.97);P=rastlina(s,'#4f9a42',.5,7,'#f6f0ff',.1)
    for i in range(-9,10):
        x=i*.62
        if abs(x)>2.2:s.box((x,.6,.04),(.34,10.4,.2),h_,.08);[s.copy(rnd.choice(P),(x,y+rnd.uniform(-.06,.06),.1),(0,0,rnd.uniform(0,6)),(rnd.uniform(.9,1.15),)*3) for y in np.arange(-4.4,5.6,.5)]
        else:s.box((x,3.9,.04),(.34,3.6,.2),h_,.08);[s.copy(rnd.choice(P),(x,y,.1),(0,0,rnd.uniform(0,6)),(1,)*3) for y in np.arange(2.5,5.6,.5)]
    z=[s.mat(c,rough=.8) for c in('#d8a95c','#c9964a','#e2b970')];zp=[]
    for c in z:zp.append(spoj(s,[s.sph((0,0,0),.15,c,(1.35,1,.9),14)]))
    schovaj(*zp);zem_=lambda x,y,z_,k=1:s.copy(rnd.choice(zp),(x,y,z_),(rnd.uniform(0,3),rnd.uniform(0,3),rnd.uniform(0,3)),(k*rnd.uniform(.85,1.2),)*3)
    for i in range(190):
        r=1.3*math.sqrt(rnd.random());a=rnd.uniform(0,6.28);zem_(-.75+r*math.cos(a),.3+r*.8*math.sin(a),max(.1,(1.3-r)*.95*rnd.random()**.25))
    ju=s.mat('#c9a878',rough=.95)
    for x,y in((1.25,1.3),(1.95,.9)):s.cyl((x,y,.55),.42,1.0,ju,.12,n=24,r2=.36);s.tor((x,y,1.05),.36,.07,ju);[zem_(x+rnd.uniform(-.2,.2),y+rnd.uniform(-.2,.2),1.1+rnd.uniform(0,.1),.9) for _ in range(9)]
    d=s.mat('#8d5a34',rough=.7);s.cyl((1.1,-1.3,.3),.42,.55,d,.02,n=28,r2=.55);s.cyl((1.1,-1.3,.55),.5,.05,s.mat('#3a2818'),n=28);[zem_(1.1+rnd.uniform(-.35,.35),-1.3+rnd.uniform(-.35,.35),.62+rnd.uniform(0,.15),.95) for _ in range(20)];s.tor((1.1,-1.3,.62),.52,.035,d,(0,0,0));s.line([(.58,-1.3,.6),(.75,-1.3,1.15),(1.1,-1.3,1.35),(1.45,-1.3,1.15),(1.62,-1.3,.6)],.035,d)
    osoba(s,(2.3,-1.0,0),'#1f7ae0',1.5,.4,False);osoba(s,(-2.05,1.6,0),'#c8102e',1.5,-.3,False);s.line([(-1.75,1.25,.05),(-1.6,1.45,1.35)],.035,d);[s.line([(-1.75+q*.1,1.25,.35),(-1.78+q*.1,1.18,.0)],.02,s.mat('#aab4c0',metal=.8)) for q in(-1,0,1)]
    D=domy(s);[s.copy(D[i],(x,7.0,f(x,7.0)-.05),(0,0,-x*.06),(1.25,)*3) for i,x in enumerate((-3.8,-1.8,1.9,3.9))];s.point((0,-3,3.3),80,(1,.88,.66),.5);s.point((0,5.4,1.6),30,RT,.4);okolie(s,f,8.2,240);fin(s,'zemi',((0,-14.6,8.2),(0,.5,1.1),36))
if W=='vlak': # mapa krajov podľa podielu obcí s vlakom
    s=S('mesto',**R);VL={'BA':25.0,'ZA':23.5,'NR':23.4,'TN':19.9,'TT':18.7,'KE':17.0,'BB':16.7,'PO':12.0};KR={'Bratislavský':'BA','Trnavský':'TT','Trenčiansky':'TN','Nitriansky':'NR','Žilinský':'ZA','Banskobystrický':'BB','Prešovský':'PO','Košický':'KE'};kod=lambda n:KR[n.replace(' kraj','')]
    relief(s,he=.9,farba=vypln([(*o['p'],VL[kod(o['kraj'])]) for o in O if o.get('kraj')],[(11,'#8a3a5a'),(17,'#a8703a'),(20,'#4f8a4a'),(25.2,'#2fb56a')],1),rough=.6);print(G['kraje'][0]['n'])
    for k,la,lo in(('BA',48.32,17.18),('TT',48.43,17.75),('TN',48.88,18.25),('NR',48.15,18.45),('ZA',49.2,19.05),('BB',48.5,19.45),('PO',49.1,21.2),('KE',48.68,21.35)):x,y=xy(la,lo);s.an(k,(x,y,vyska(la,lo)+.1))
    kolaj(s,-4.6,4.6,-3.5,.05);v1=vagon(s,'#d5202c',True);v2=vagon(s,'#d5202c');s.copy(v1,(2.1,-3.5,.1),None,(.9,)*3);[s.copy(v2,(2.1-1.75*(i+1),-3.5,.1),None,(.9,)*3) for i in range(3)];s.point((1,-5,1.6),30,RT,.3);mapka(s,None);s.c.data.lens=35;s.render('m3-vlak',.5)
if W=='ostr': # rieka sa delí a obteká ostrov so siedmimi dedinkami
    s=S('mesto',**RN);el=lambda x,y:math.hypot(x/3.9,(y-.9)/3.0);f=lambda x,y:max(0,y-8)**1.2*.3-.35*(1 if 1.0<el(x,y)<1.42 or abs(x)>3 and abs(y-.9)<.9 and el(x,y)>1 else 0);krajina(s,lambda x,y:-.02 if el(x,y)<1.5 else 0,-15,15,-10,20,'#2f6f45');noc(s,1150)
    wa=s.mat('#1f7fc4',rough=.35,e=.06);s.poly([(5.6*math.cos(a),.9+4.35*math.sin(a)) for a in np.linspace(0,6.283,80,endpoint=False)],-.05,.03,wa);[s.poly([(q*4.5,.2),(q*15,-.6),(q*15,2.2),(q*4.5,1.6)][::q],-.05,.032,wa) for q in(-1,1)];s.poly([(3.95*math.cos(a)*(1+.04*math.sin(5*a)),.9+2.95*math.sin(a)*(1+.05*math.cos(4*a))) for a in np.linspace(0,6.283,90,endpoint=False)],-.05,.16,s.mat('#d8c48a',rough=.95),.03);s.poly([(3.75*math.cos(a)*(1+.04*math.sin(5*a)),.9+2.76*math.sin(a)*(1+.05*math.cos(4*a))) for a in np.linspace(0,6.283,90,endpoint=False)],.1,.25,s.mat('#4f9a4a',rough=.85),.03)
    k=kostol(s,False);schovaj(k);D=domy(s);T=listnac(s);M_=((-2.5,1.4),(-1.0,2.7),(1.0,2.75),(2.5,1.5),(1.45,-.55),(-1.35,-.55),(0,1.0));assert len(M_)==7
    for i,(x,y) in enumerate(M_):s.copy(k,(x+.1,y+.12,.24),None,(.52,)*3);s.copy(D[i%4],(x-.5,y-.35,.24),(0,0,.1),(.55,)*3);s.copy(D[(i+2)%4],(x+.45,y-.42,.24),(0,0,-.1),(.55,)*3);s.point((x,y-.9,.8),10,RT,.1)
    [s.copy(T[i%4],(x,y,.22),None,(.9,)*3) for i,(x,y) in enumerate(((-3.2,.6),(-1.9,.5),(3.1,.5),(2.0,.55),(0,-1.4),(-.05,2.1),(-2.0,2.3),(2.1,2.4),(.75,.05),(-.8,.1)))]
    mo=s.mat('#c9d3de',rough=.5);s.box((0,-2.75,.34),(.62,1.9,.08),mo,.01);[s.box((q*.3,-2.75,.5),(.04,1.9,.05),mo) for q in(-1,1)];[s.box((q*.24,-2.75+d,.1),(.08,.08,.5),mo) for q in(-1,1) for d in(-.6,0,.6)]
    bi=s.mat('#f4f7fb',rough=.3,coat=.6)
    for x,y,r in((-3.1,-2.45,.45),(3.2,-2.4,-.4)):e=[s.poly([(-.7,-.2),(.45,-.2),(.75,0),(.45,.2),(-.7,.2)],0,.2,bi),s.box((-.15,0,.32),(.6,.26,.2),s.mat('#c8102e',rough=.4),.02),s.box((-.15,-.14,.33),(.5,.01,.1),s.mat('#ffcf7a',e=2.5))];e=spoj(s,e);e.location=(x,y,.06);e.rotation_euler=(0,0,r)
    les(s,lambda x,y:max(0,y-8)**1.2*.3,lambda x,y:math.hypot(x/5.9,(y-.9)/4.6)>1.06 and not(abs(x)>4 and -1.2<y<2.8) and y>-5 and not(y<-2 and abs(x)<2.4),330,-13,13,-5,16,(.8,1.5),0,ZELE);s.point((0,-3.4,3.4),60,(1,.88,.68),.5);hviezdy(s,120,17,21,11,18);fin(s,'ostr',((0,-14.4,11.0),(0,.5,.5),37))
if W=='knih': # regály, čitatelia a vežičky kníh
    s=S('mesto',**RS);studio(s,.95,1150);d=s.mat('#7a4a28',rough=.6,coat=.3);FK=['#c8102e','#1f7ae0','#23b39a','#ffb52e','#8b5cf6','#ff6a3c','#e9dcc3','#2f5f8a','#a8432f'];s.box((0,0,-.05),(40,40,.1),s.mat('#3a2a22',rough=.7));s.box((0,3.6,4),(14,.1,9),s.mat('#1d2c44',rough=.9))
    for X in(-3.15,0,3.15):
        s.box((X,3.35,3.0),(3.0,.08,6.0),s.mat('#4a2e1a',rough=.8));[s.box((X+q*1.5,3.0,3.0),(.1,.75,6.0),d) for q in(-1,1)]
        for j in range(7):
            z=.06+j*.98;s.box((X,3.0,z),(3.0,.75,.08),d)
            if j==6:continue
            x=X-1.4
            while x<X+1.35:
                w=rnd.uniform(.09,.19);h=rnd.uniform(.58,.84);c=rnd.choice(FK)
                if rnd.random()<.93:s.box((x+w/2,2.92,z+.04+h/2),(w*.94,.52,h),s.mat(c,rough=.55),0);rnd.random()<.4 and s.box((x+w/2,2.655,z+.04+h*.75),(w*.94,.012,.05),s.mat('#ffe08a',rough=.5,e=.3))
                x+=w
    lb=s.mat('#c9964a',rough=.5,coat=.4);[s.line([(1.5+q*.3,1.7,0),(1.5+q*.3,2.55,5.0)],.05,lb) for q in(-1,1)];[s.line([(1.2,1.7+.85*t,5.0*t),(1.8,1.7+.85*t,5.0*t)],.035,lb) for t in np.linspace(.08,.95,10)];osoba(s,(1.5,1.9,2.35),'#23b39a',1.35,3.14,False)
    s.cyl((0,-.6,.01),3.9,.04,s.mat('#8a2c3a',rough=.95),n=90);s.cyl((0,-.6,.02),3.6,.045,s.mat('#a83a4a',rough=.95),n=90)
    def kopa_k(x,y,n):
        z=.05
        for i in range(n):h=rnd.uniform(.12,.19);s.box((x+rnd.uniform(-.05,.05),y,z+h/2),(.85,.6,h),s.mat(FK[(i*4+n)%9],rough=.5),.015,(0,0,rnd.uniform(-.2,.2)));z+=h
        return z
    z=kopa_k(-2.4,-.4,6);osoba(s,(-2.4,-.4,z-.02),'#e0457b',1.15,.2,False);kniha(s,(-2.35,-.85,z+.6),.55);z=kopa_k(.1,-1.3,4);osoba(s,(.1,-1.3,z-.02),'#1f7ae0',1.3,0,False);kniha(s,(.1,-1.75,z+.66),.6);kopa_k(2.5,-.6,9);kopa_k(-.95,-.1,5);osoba(s,(3.3,-1.3,.05),'#ffb52e',1.1,-.5,False);kopa_k(1.45,-2.3,2);kopa_k(-1.6,-2.3,3)
    for x in(-2.2,2.2):s.line([(x,0,9),(x,0,6.1)],.02,s.mat('#26364a'));s.cyl((x,0,5.95),.5,.35,s.mat('#ffc23a',rough=.4),n=30,r2=.14);s.sph((x,0,5.75),.17,s.mat('#fff0c8',e=7),n=14);s.point((x,-.3,5.4),110,RT,.3)
    s.point((0,-3.4,3.2),50,(1,.9,.75),.5);fin(s,'knih',((0,-14.4,5.6),(0,.4,2.4),36),.4)
if W=='levo': # gotický drevený oltár siahajúci po klenbu
    s=S('mesto',**RS);studio(s,.55,520);zl=s.mat('#e8b23c',metal=.75,rough=.28);zs=s.mat('#ffd76a',rough=.4,e=.35);d=s.mat('#6b3f20',rough=.55,coat=.4);mo=s.mat('#1f4f9a',rough=.5);ka=s.mat('#8a8378',rough=.9);s.box((0,2.6,6),(14,.2,13),s.mat('#5f5a52',rough=.95))
    s.box((0,0,-.05),(30,30,.1),s.mat('#6b655c',rough=.6));[s.box((0,1.0-.1*i,.1+.18*i),(6.4-.7*i,3.0-.5*i,.2),ka,.02) for i in range(3)];[s.cyl((q*4.3,1.9,4.5),.36,9,ka,n=14) for q in(-1,1)]
    for q in(-1,1):s.box((q*3.15,2.45,4.0),(.95,.06,5.0),s.mat('#3a78d0',e=.9));s.cyl((q*3.15,2.45,6.5),.475,.06,s.mat('#3a78d0',e=.9),0,RXX,28);[s.box((q*3.15,2.4,1.9+j*.75),(.95,.05,.05),s.mat('#1b2030')) for j in range(7)];[s.box((q*3.15+e*.16,2.41,1.9+j*.75+.37),(.28,.04,.6),s.mat(('#e0457b','#ffb52e','#23b39a')[(j+(e>0))%3],e=1.1)) for j in range(6) for e in(-1,1)]
    Y=1.15;s.box((0,Y,.95),(3.0,1.0,.9),s.mat('#efe6d2',rough=.8),.02);s.box((0,Y-.05,1.44),(3.2,1.1,.1),ka,.02);s.box((0,Y+.1,1.85),(3.0,.5,.72),d,.03);[s.sph((-1.0+i*.34,Y-.2,1.82),.1,zs,n=12) for i in range(7)];[s.cyl((-1.0+i*.34,Y-.18,1.64),.11,.26,s.mat(C6[i%6],rough=.5),n=12,r2=.07) for i in range(7)]
    s.box((0,Y+.15,3.75),(2.5,.4,3.1),zl,.03);s.box((0,Y-.05,3.75),(2.25,.08,2.85),mo);[s.box((q*1.2,Y-.1,3.75),(.1,.14,3.1),zl,.02) for q in(-1,1)]
    for x,v,c in((0,1.9,'#c8102e'),(-.74,1.55,'#2f8a5a'),(.74,1.55,'#8b5cf6')):
        k=v/1.9;s.cyl((x,Y-.22,2.5),.3*k,.14,zl,.02,n=20);s.cyl((x,Y-.22,2.55+.62*v*.9/1.0*.55),.27*k,1.05*k,s.mat(c,rough=.45,coat=.3),.03,n=20,r2=.15*k);s.box((x,Y-.4,2.55+.55*k),(.14*k,.1,.9*k),zs,.02);s.sph((x,Y-.24,2.6+1.42*k),.15*k,s.mat('#eec39a',rough=.6),n=16);s.tor((x,Y-.16,2.6+1.45*k),(.2*k),.022,zs,RXX);s.line([(x+.3*k*u,Y-.3,4.3*(.9+.1*k)+.5*(1-abs(u))**.7) for u in np.linspace(-1,1,17)],.03,zl)
    for q in(-1,1):
        s.box((q*1.95,Y-.02,3.75),(1.3,.1,3.1),zl,.02,(0,0,-q*.22))
        for j in(0,1):s.box((q*1.95,Y-.1,3.02+j*1.48),(1.08,.06,1.3),s.mat(('#a83a2a','#2f6fa8')[(j+(q>0))%2],rough=.6),.01,(0,0,-q*.22));[s.cyl((q*1.95+e*.25,Y-.17-.05*e*q*-1,2.85+j*1.48),.13,.62,s.mat(C6[(i+j*2+(q>0))%6],rough=.5),n=12,r2=.07) for i,e in enumerate((-1,0,1))];[s.sph((q*1.95+e*.25,Y-.19,3.24+j*1.48),.085,zs,n=10) for e in(-1,0,1)]
    for x,h in((0,3.6),(-.55,2.5),(.55,2.5),(-1.1,1.8),(1.1,1.8)):s.box((x,Y+.05,5.3+h*.3),(.15,.15,h*.6),zl,.01);s.cyl((x,Y+.05,5.3+h*.8),.12,h*.45,zl,n=6,r2=.01);[s.sph((x+e*.13,Y+.05,5.5+i*.34),.05,zs,n=8) for i in range(int(h*.6/.34)) for e in(-1,1)];s.sph((x,Y+.05,5.3+h*1.04),.07,zs,n=10)
    for a,b in((0,.55),(-.55,0),(.55,1.1),(-1.1,-.55)):s.line([(a+(b-a)*t,Y,5.35+.5*math.sin(t*math.pi)) for t in np.linspace(0,1,10)],.045,zl)
    for x in(-1.35,-1.1,1.1,1.35):s.cyl((x,Y-.35,1.72),.045,.45,s.mat('#f4ead6'),n=10);s.sph((x,Y-.35,2.02),.05,s.mat('#ffd98a',e=8),(1,1,1.8),8)
    [osoba(s,(x,-2.0+abs(x)*.25,0),c,1.05,o,False) for x,c,o in((-1.5,'#1f7ae0',2.7),(-.95,'#ffb52e',2.9),(1.2,'#e0457b',3.4))];s.area((0,-7,7),(0,1,3.6),3.5,620,(1,.84,.56),True);s.point((0,-1.2,2.2),45,RT,.3);s.point((0,-.6,6.6),40,RT,.3);fin(s,'levo',((0,-15.4,4.6),(0,.6,3.7),36),.4)
if W=='rast': # tri stavby, výška podstavca podľa rastu
    s=S('mesto',**RS);studio(s,.9,1150);D=domy(s);B=budovy(s,(.9,1.3,.7,1.1,1.6));T=listnac(s);V=((-3.0,22.5,'#ffd23e','a'),(0,19.0,'#7dffb4','b'),(3.0,13.7,'#8fd0ff','c'))
    for x,v,c,n in V:
        h=v*.145;s.cyl((x,.6,h/2),1.36,h,s.mat('#14304a',rough=.4,coat=.4),.04,n=72);s.tor((x,.6,h),1.33,.035,s.mat(c,e=2.2));s.cyl((x,.6,h+.03),1.28,.06,s.mat('#3f8a4a',rough=.85),n=72);[s.tor((x,.6,z),1.365,.012,s.mat(c,e=.9)) for z in np.arange(.5,h-.1,.5)]
        for i,(a,b) in enumerate(((-.62,.35),(.05,.6),(.7,.3),(-.3,-.4),(.45,-.45))):
            if n=='c':s.copy(B[i%5],(x+a,.6+b,h+.05),None,(1.0,)*3)
            else:s.copy(D[(i+(n=='b'))%4],(x+a,.6+b,h+.05),(0,0,rnd.uniform(-.2,.2)),(.58,)*3)
        zeriav(s,x+.95,1.25,0,1.9) if 0 else None;s.point((x,-1.1,h+.9),16,RT,.2);s.point((x,-1.6,.8),9,(.5,.7,1),.2);s.an(n,(x,.6,h+1.5));s.an(n+'d',(x,-.8,0));[osoba(s,(x+q*.35,-.55,h+.05) if 0 else (x+q*.4,-1.5,0),C6[(j*2+int(x))%6],.9,rnd.uniform(-.3,.3),False) for j,q in enumerate((-1.3,0,1.3))]
    fin(s,'rast',((0,-14.6,7.8),(0,.3,1.7),36.5),.4)
if W=='novs': # sedemnásť nových dedín na sedemnástich ostrovčekoch
    s=S('mesto',**RN);f=lambda x,y:max(0,y-6.5)**1.2*.3;krajina6(s,f,'#3a7a48',1200);D=domy(s);k=kostol(s,False);schovaj(k);T=listnac(s);P=[];n=0
    for r,(m,y) in enumerate(((5,5.0),(4,3.2),(4,-.7),(4,-2.5))):
        for i in range(m):P.append(((i-(m-1)/2)*(2.0 if m==5 else 2.25),y))
    assert len(P)==17
    for i,(x,y) in enumerate(P):s.cyl((x,y,.05),.86,.14,s.mat('#5aa84a',rough=.9),.03,n=40);s.tor((x,y,.1),.86,.022,s.mat('#ffd23e',e=1.6));s.copy(D[i%4],(x-.2,y+.1,.1),(0,0,.12),(.78,)*3);s.copy(T[i%4],(x+.55,y-.1,.1),None,(.85,)*3);s.point((x,y-.85,.6),7,RT,.1)
    s.poly([(-9,.75),(9,.75),(9,1.55),(-9,1.55)],-.1,.035,s.mat('#4a5468',rough=.9));[s.box((i*1.1,1.15,.04),(.5,.05,.012),s.mat('#eef4fb')) for i in range(-6,7)];tabulka(s,'Nová Ves',0,.5,.95,.5);s.point((0,-1.2,2.6),30,(1,.92,.8),.3)
    a=_a(s,'#c8102e') if 0 else None;okolie(s,f,6.8,240);fin(s,'novs',((0,-14.4,11.6),(0,.6,.6),37))
