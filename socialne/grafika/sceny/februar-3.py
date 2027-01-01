"""Scény videí Mesta v číslach na 15. až 28. februára 2027: python3 februar-3.py <názov> (náhľad PCT=35), všetky 1080 × 1920.
Mapy: brat jazy auta; mestá: bard skal svid ruzo pies svit m50; obce: typi okob zahr novy pism; ostatné: deti ludi mraz riek vzdu snez. Scény príspevkov sú vo februar-4.py."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('februar-1')).items() if not k.startswith('__')})
_n1=import_module('n1');_n2=import_module('n2');_n3=import_module('n3');_a=import_module('januar-4-doplatky').auto;RXX=(math.pi/2,0,0)
_spoj=spoj
def spoj(s,ob,name=None):return _spoj(s,[_mesh(q) if q.type=='CURVE' else q for q in ob],name)
rnd.seed(97);PO=lambda n:next(o['poloha'] for o in ZO.values() if o['nazov']==n)
def namestie6(s,y0=2.2,a=5,c='#5b6880'):
    s.poly([(-a,-9),(a,-9),(a,y0),(-a,y0)],-.1,.03,s.mat(c,rough=.8));d=s.mat('#6b7894',rough=.8);[s.box((i*.6+(.3 if j%2 else 0),j*.5,.032),(.54,.44,.012),d) for i in range(-int(a/.6),int(a/.6)+1) for j in range(-12,int(y0/.5)) if (i*7+j*3)%4<2 and abs(i*.6+.3)<a-.4]
def okna(s,x,y,z,m,n,k,w=(.2,.3)):[s.box((x+(i-(m-1)/2)*k,y,z+j*.62),(w[0],.04,w[1]),s.mat('#ffcf7a',e=2.4)) for i in range(m) for j in range(n)]
def mestiansky(s,x,y,w,h,c,k,rz=0,g=0):
    """Úzky meštiansky dom, štít do námestia: g=0 trojuholník, 1 stupňovitý"""
    b=s.mat(c,rough=.75);kr=s.mat(k,rough=.65);r=s.mat('#fbf7ea',rough=.6);o=[s.box((0,.7,h/2),(w,1.4,h),b,.01)];q=s.poly([(-w/2,0),(w/2,0),(w/2,.12),(0,w*.72),(-w/2,.12)],-.06,.06,b);q.rotation_euler=RXX;q.location=(0,.05,h);o.append(q)
    q=s.poly([(-w*.53,0),(w*.53,0),(0,w*.7)],-.68,.62,kr);q.rotation_euler=RXX;q.location=(0,.78,h-.02);o.append(q)
    if g:o+=[s.box((e*w*(.44-.11*i),.02,h+.12+i*w*.17),(w*.13,.16,w*.2),r,.01) for i in range(4) for e in(-1,1)]
    n=int(h/.62);o+=[s.box((e*w*.24,-.02,.95+j*.62),(.23,.05,.36),r) for j in range(max(1,n-1)) for e in(-1,1)]+[s.box((e*w*.24,-.045,.95+j*.62),(.17,.04,.3),s.mat('#ffcf7a',e=2.2 if (j+e+int(x*3))%3 else .5)) for j in range(max(1,n-1)) for e in(-1,1)]+[s.box((0,-.02,.36),(.32,.06,.7),s.mat('#5a3a24',rough=.6)),s.box((0,-.02,.76),(w*.96,.07,.05),r)]
    e=spoj(s,o);e.location=(x,y,0);e.rotation_euler=(0,0,rz);s.point((x,y-.9,.6),7,RT,.12);return e
def zrub(s,c='#8a5a32',k='#4a3020',pas='#f6f0e2'):
    """Zrubový dom s bielymi škárami"""
    d=s.mat(c,rough=.8);t=s.mat(k,rough=.85);w=s.mat('#ffc260',e=3);p=s.mat(pas,rough=.8);o=[s.box((0,0,.08),(1.9,1.1,.16),s.mat('#8a8f98',rough=.9)),s.box((0,0,.5),(1.72,.95,.7),p)]+[s.box((0,0,.2+i*.12),(1.8,1.02,.095),d,.02) for i in range(6)]+[stit(s,0,0,.85,1.75,1.0,.72,d),strecha(s,0,0,.82,2.05,1.35,.78,t,.07)]
    o+=[s.box((x,-.52,.52),(.3,.04,.32),p) for x in(-.55,.5)]+[s.box((x,-.545,.52),(.23,.03,.25),w) for x in(-.55,.5)]+[s.box((-.02,-.52,.42),(.28,.05,.56),t),s.box((.5,.15,1.65),(.18,.18,.45),s.mat('#c9bfae',rough=.9))];e=spoj(s,o);schovaj(e);return e
def lampa_snehu(s,n=170,y=(-3,4),z=(.4,9)):f=s.sph((0,0,-60),.03,s.mat('#ffffff',e=.8),n=8);[s.copy(f,(rnd.uniform(-5,5),rnd.uniform(*y),rnd.uniform(*z)),None,(rnd.uniform(.7,1.4),)*3) for _ in range(n)]
def snehuliak(s,x,y,k=1,c='#c8102e'):
    b=s.mat('#f2f8ff',rough=.7);t=s.mat('#14181f',rough=.6);[s.sph((x,y,z*k),r*k,b,n=26) for z,r in((.38,.42),(.98,.31),(1.44,.22))];s.cyl((x,y-.3*k,1.44*k),.045*k,.26*k,s.mat('#ff8a2c',rough=.5),0,RXX,12,.005);[s.sph((x+q*.08*k,y-.2*k,1.52*k),.027*k,t,n=8) for q in(-1,1)];[s.sph((x,y-.3*k,z*k),.03*k,t,n=8) for z in(.88,1.02)];s.tor((x,y,1.25*k),.2*k,.055*k,s.mat(c,rough=.8));s.cyl((x,y,1.66*k),.25*k,.04*k,t,n=24);s.cyl((x,y,1.82*k),.16*k,.3*k,t,.02,n=24);[s.line([(x+q*.28*k,y,1.02*k),(x+q*.62*k,y-.1*k,1.28*k)],.022*k,s.mat('#5a3a24',rough=.9)) for q in(-1,1)]
if W=='deti': # detské ihrisko pod mestom: šmykľavka, hojdačka, päťdesiat detí
    s=S('mesto',**RN);f=lambda x,y:max(0,y-6)**1.2*.3;krajina6(s,f,'#2f6f45',1050);s.poly([(-4.6,-9),(4.6,-9),(4.6,2.6),(-4.6,2.6)],-.1,.03,s.mat('#c98f5a',rough=.95));B=budovy(s,(1.6,2.3,1.3,2.0,2.8));[s.copy(B[i%5],(-4.6+i*.78,4.6+.7*(i%2),f(0,4.9)),None,(1.5,)*3) for i in range(13)];s.point((0,3.0,1.4),30,RT,.4)
    e=_n3.smyk(s,2.2);e.location=(-2.5,1.4,.03);e.rotation_euler=(0,0,.25);osoba(s,(-2.52,1.4,2.27),'#e0457b',1.0,0,False);h,P=_n3.hojd(s,'#1f8fd0');h.location=(1.9,.8,.03);[osoba(s,(1.9+a,.8+b,c+.03),C6[i*3],.95,0,False) for i,(a,b,c) in enumerate(P)]
    pi=s.mat('#ffd98a',rough=.95);s.cyl((-.3,-1.5,.08),1.35,.16,s.mat('#e0457b',rough=.5),.03,n=48);s.cyl((-.3,-1.5,.1),1.22,.16,pi,n=48);[s.cyl((-.3+a,-1.5+b,.3),.17,.26,s.mat('#f0bf6a',rough=.95),n=18,r2=.1) for a,b in((-.5,.3),(.45,.1),(.05,-.5))];s.cyl((.35,-1.9,.28),.12,.2,s.mat('#1f7ae0',rough=.4),n=18,r2=.15);[osoba(s,(-.3+.85*math.cos(a),-1.5+.8*math.sin(a),.18),C6[i%6],.72,math.atan2(-math.cos(a),math.sin(a))+0*i,False) for i,a in enumerate((.4,1.7,2.9,4.2,5.3))]
    n=0
    while n<32:
        x,y=rnd.uniform(-4.1,4.1),rnd.uniform(-4.2,2.2)
        if (x+.3)**2+(y+1.5)**2>2.6 and not(-3.4<x<-1.5 and -1.7<y<2.4) and not(.2<x<3.6 and -.9<y<2.4):osoba(s,(x,y,.03),rnd.choice(LUD),rnd.uniform(.72,1.05),math.pi+rnd.uniform(-1,1),False);n+=1
    for i,(x,y,z) in enumerate(((-3.7,-1.0,2.5),(3.6,-1.2,2.7),(.2,1.6,3.6))):s.sph((x,y,z),.32,s.mat(C6[(i*2)%6],rough=.15,coat=1,e=.15),(1,1,1.2),24);s.line([(x,y,z-.38),(x+.05,y,z-1.0),(x-.03,y,z-1.6)],.012,s.mat('#eef4fb'))
    s.point((0,-3.2,3),60,(1,.88,.7),.4);T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(1.9,)*3) for i,(x,y) in enumerate(((-4.9,2.6),(4.9,2.4),(-5.1,-1.2),(5.1,-1.4)))];les(s,f,lambda x,y:y>7,220,-13,13,7,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,8,17);s.cam((0,-15.4,8.2),(0,.4,1.3),35.5);s.render('f5-deti',.45)
if W=='bard': # gotický kostol, renesančná radnica uprostred námestia a meštianske domy
    s=S('mesto',**RN);f=lambda x,y:max(0,y-7)**1.2*.3;krajina6(s,f,'#2f6f45',1050);namestie6(s,3.6,5);C=(('#f0d9a8','#a8432f'),('#e8a27a','#7a3327'),('#cfe0c2','#8e3b2a'),('#f4e6cb','#a8432f'),('#d9b0a0','#7a3327'),('#bcd3e0','#8e3b2a'))
    for q in(-1,1):
        for i in range(4):mestiansky(s,q*(2.75+.62*i),3.1-i*1.02,1.12,2.0+.22*((i*2+(q>0))%3),*C[(i+3*(q>0))%6],-q*.62,(i+(q>0))%2)
    b=s.mat('#efe3c8',rough=.8);kr=s.mat('#7a4a32',rough=.7);w=s.mat('#ffc870',e=3);X,Y=.35,4.6;s.box((X+.55,Y,1.35),(3.6,1.6,2.7),b,.02);strecha(s,X+.55,Y,2.68,3.75,1.9,1.75,kr,.07);stit(s,X+.55,Y,2.7,3.6,1.6,1.6,b);s.box((X-1.75,Y,2.1),(1.05,1.05,4.2),b,.02);s.cyl((X-1.75,Y,4.95),.8,1.5,kr,n=4,r2=.02).rotation_euler=(0,0,math.pi/4);[s.cyl((X-1.75+a*.5,Y+c*.5,4.5),.12,.6,kr,n=4,r2=.01) for a in(-1,1) for c in(-1,1)]
    s.box((X-1.75,Y,5.95),(.05,.05,.5),s.mat('#ffd35a',e=1));s.box((X-1.75,Y,6.02),(.26,.05,.05),s.mat('#ffd35a',e=1));[(s.box((X-.55+i*.72,Y-.82,1.5),(.24,.05,1.35),w),s.cyl((X-.55+i*.72,Y-.82,2.18),.12,.05,w,0,RXX,18),s.box((X-.9+i*.72,Y-.9,1.0),(.13,.3,2.0),b,.01)) for i in range(4)];s.box((X-1.75,Y-.54,3.3),(.26,.05,.6),w);s.cyl((X-1.75,Y-.54,2.45),.3,.05,s.mat('#fbf7ea',e=.7),0,RXX,30);s.point((X,Y-2,1.6),60,RT,.4)
    X,Y=0,.7;s.box((X,Y,.85),(1.9,1.35,1.7),s.mat('#f6ecd2',rough=.7),.02);q=s.poly([(-.98,0),(.98,0),(.98,.15),(.62,.62),(.5,.62),(.28,1.15),(0,1.5),(-.28,1.15),(-.5,.62),(-.62,.62),(-.98,.15)],-.07,.07,s.mat('#f6ecd2',rough=.7));q.rotation_euler=RXX;q.location=(X,Y-.66,1.7);q=s.poly([(-1.05,0),(1.05,0),(0,1.3)],-.7,.6,s.mat('#a8432f',rough=.6));q.rotation_euler=RXX;q.location=(X,Y+.06,1.68);[s.box((X+a,Y-.69,z),(.27,.05,.42),w) for a in(-.6,0,.6) for z in(1.25,)];[s.box((X+a,Y-.69,.5),(.25,.05,.4),w) for a in(-.6,.6)];s.box((X,Y-.7,.42),(.42,.06,.84),s.mat('#6b4a30',rough=.6));s.cyl((X,Y-.74,2.12),.2,.04,s.mat('#e0b050',metal=.7,rough=.3,e=.3),0,RXX,24);s.box((X,Y-.95,.08),(1.1,.5,.16),s.mat('#c9c2b4',rough=.8));s.point((X,Y-1.9,1.2),35,RT,.3)
    lampy(s,((-2.3,-1.0,.03),(2.3,-1.0,.03),(-2.3,-3.4,.03),(2.3,-3.4,.03)),1.25);[osoba(s,(x,y,.03),C6[i%6],1.05,o,False) for i,(x,y,o) in enumerate(((-1.5,-1.3,2.4),(-1.0,-1.6,3.4),(1.2,-1.1,3.6),(.3,-2.2,3.1),(1.5,-2.9,2.6),(-.8,-3.3,3.3),(.7,-3.7,2.9),(-1.6,-2.6,3.6)))]
    les(s,f,lambda x,y:y>7.5,260,-13,13,7,16,(1,2),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.2,7.2),(0,.6,1.9),36);s.render('f5-bard',.45)
def krik(s,zel,plod):
    """Krík viniča na kolíku s tmavými strapcami"""
    o=[s.cyl((0,0,.32),.022,.64,s.mat('#7b5534',rough=.9),n=8)];g=[s.mat(z,rough=.7) for z in zel]
    for i in range(15):a=rnd.uniform(0,6.28);r=rnd.uniform(.02,.17);o.append(s.sph((r*1.5*math.cos(a),r*.8*math.sin(a),rnd.uniform(.34,.66)),rnd.uniform(.07,.115),g[i%len(g)],(1,.75,.8),8))
    for x in plod:o+=[s.sph((x+rnd.uniform(-.035,.035),-.15+rnd.uniform(-.02,.02),.34-i*.02+rnd.uniform(0,.03)),.032,s.mat('#5a1f6e',rough=.2,coat=.6),n=8) for i in range(7)]
    e=spoj(s,o);schovaj(e);return e
if W=='skal': # rotunda na kopci, vinohrady v radoch a pohár červeného vína
    s=S('mesto',**RN);kp=lambda x,y:1.9*math.exp(-((x/2.5)**2+((y-4.4)/1.9)**2));f=lambda x,y:kp(x,y)+max(0,y-8)**1.2*.3;krajina6(s,f,'#4c7a3a',1100);b=s.mat('#f4ecd8',rough=.75);r=s.mat('#a8432f',rough=.6);w=s.mat('#ffc260',e=3.2);X,Y=0,4.4;Z=f(X,Y)-.08
    s.cyl((X,Y,Z+.7),.95,1.5,b,.02,n=56);s.cyl((X,Y,Z+1.48),1.03,.1,b,n=56);s.cyl((X,Y,Z+2.0),1.08,1.0,r,.02,n=56,r2=.2);s.cyl((X,Y,Z+2.62),.2,.3,b,n=24);s.cyl((X,Y,Z+2.93),.27,.36,r,n=24,r2=.01);g_=s.mat('#ffd35a',e=1);s.box((X,Y,Z+3.25),(.045,.045,.36),g_);s.box((X,Y,Z+3.3),(.2,.045,.045),g_);s.cyl((X+1.05,Y+.1,Z+.5),.55,1.0,b,.02,n=40);s.cyl((X+1.05,Y+.1,Z+1.25),.63,.55,r,n=40,r2=.03)
    [s.box((X+.93*math.sin(a),Y-.93*math.cos(a),Z+.95),(.17,.09,.42),w,.03,(0,0,a)) for a in(-.75,0,.6)];s.box((X,Y-.95,Z+.32),(.34,.09,.64),s.mat('#5a3a24',rough=.6),.02);s.point((X-.4,Y-2.0,Z+1.0),55,RT,.35)
    V_=[krik(s,z,p) for z,p in zip((('#4f8f2f','#6aa93a','#3d7a2a'),('#5c9a34','#86b43c','#477f2c'),('#7aa03a','#c0a536','#5b8c30'))*2,((-.12,.12),(0,),(.1,),(-.1,.1),(.05,),(-.05,.14)))]
    for j,y in enumerate(np.arange(-1.6,3.0,.66)):
        for q in(-1,1):
            for i in range(11):
                x=q*(.62+i*.4)
                if y<2.4 or abs(x)>1.2:s.copy(V_[(i*3+j)%6],(x,y,f(x,y)-.02),(0,0,rnd.uniform(-.15,.15)),(rnd.uniform(1.15,1.35),)*3)
            s.line([(q*(.5+k*.5),y,f(q*(.5+k*.5),y)+.66) for k in range(10)],.008,s.mat('#9aa3ad',metal=.7,rough=.4))
    Y=[-9+i*.2 for i in range(62)];siet(s,[(q*(.42-.012*(y+9)),y,max(f(q*.3,y),f(0,y))+.05) for y in Y for q in(-1,1)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(61)],s.mat('#b99a6c',rough=.95),True)
    D=domy(s);rad_domov(s,D,((-4.3,5.6),(-3.0,6.6),(3.2,6.6),(4.4,5.6)),1.15,f)
    gl=s.mat('#e8f4ff',rough=.05,coat=1);vi=s.mat('#8a1030',rough=.06,coat=1,e=.28);px,py=1.55,-3.1;s.cyl((px,py,.03),.5,.05,gl,.02,n=40);s.cyl((px,py,.5),.055,.95,gl,n=16);s.sph((px,py,1.5),.62,vi,(1,1,.95),40);s.cyl((px,py,1.93),.56,.36,gl,n=40,r2=.47);s.tor((px,py,2.11),.47,.025,s.mat('#ffffff',e=.8));s.sph((px-.3,py-.45,1.72),.07,s.mat('#ffffff',e=1.6),(1,.4,1.8),10)
    hr=[s.mat(c,rough=.16,coat=.8) for c in('#4a1766','#6a2f96','#38104e')];[s.sph((-1.55+(j-(q-1)/2)*.27,-3.1+rnd.uniform(-.14,.14),1.65-i*.23),.17,hr[(i+j)%3],n=16) for i,q in enumerate((5,6,5,4,3,2,1)) for j in range(q)];s.cyl((-1.55,-3.1,1.95),.035,.35,s.mat('#7b5534',rough=.8),n=10);[s.sph((-1.55+a,-3.1,1.9+c),.3,s.mat('#5c9a34',rough=.6),(1,.18,.75),16) for a,c in((-.34,.02),(.34,.08))]
    s.point((0,-5.0,2.6),70,(1,.88,.7),.4);[osoba(s,(x,y,.03),c,1.1,o,False) for x,y,c,o in((-.35,-2.5,'#1f7ae0',math.pi+.2),(.35,-2.6,'#ffb52e',math.pi-.2),(-3.4,-2.7,'#e0457b',math.pi-.4),(3.3,-2.8,'#23b39a',math.pi+.4))]
    les(s,f,lambda x,y:y>8.4,260,-13,13,8,17,(1,1.9),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.2,7.0),(0,.4,1.75),36);bez_odleskov();s.render('f5-skal',.45)
if W=='typi': # typická dedina, 67 postáv = 670 obyvateľov
    s=S('mesto',**RN);f=lambda x,y:max(0,y-5.8)**1.2*.36*(1+.15*math.sin(x*.7));krajina6(s,f,'#2f7045',1050);D=domy(s);k=kostol(s,False);k.location=(.3,4.4,0);k.scale=(1.4,)*3;s.point((-.3,2.8,1.4),40,RT,.3);rad_domov(s,D,((-4.2,3.9),(-2.8,4.5),(2.9,4.5),(4.3,3.9),(-4.4,1.7),(-3.0,2.3),(3.1,2.3),(4.4,1.7),(-4.6,-.6),(4.6,-.6)),1.15,f);s.poly([(-2.9,-9),(2.9,-9),(2.4,3.0),(-2.4,3.0)],-.1,.03,s.mat('#5b6880',rough=.85));n=0
    for r in range(8):
        q=min(9 if r%2==0 else 8,67-n)
        for i in range(q):osoba(s,((i-(q-1)/2)*.54+rnd.uniform(-.05,.05),1.9-r*.78+rnd.uniform(-.06,.06),.03),LUD[(n*3+r)%8],rnd.choice((1.08,1.02,.95,.72)),rnd.uniform(-.3,.3),False);n+=1
    print('postav',n);assert n==67
    lampy(s,((-3.0,.4,0),(3.0,.4,0)),1.2);T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(1.5,)*3) for i,(x,y) in enumerate(((-4.3,-2.6),(4.3,-2.6),(-1.9,3.6),(2.1,3.7)))];s.point((0,-4.4,3.4),70,(1,.88,.7),.5);les(s,f,lambda x,y:y>6.4 or abs(x)>5.4,340,-13,13,-2,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,8,17);s.cam((0,-15.2,8.6),(0,.3,1.2),35.5);s.an('h',(0,1.9,1));s.render('f5-typi',.45)
if W=='okob': # 114 malých dediniek na jednom kopcovitom okrese
    s=S('mesto',**RN);f=lambda x,y:.28*math.sin(x*.9+.5)*math.cos(y*.7)+.3*math.sin(y*.55+1)+max(0,y-6)**1.2*.3+.3;krajina6(s,f,'#3a7a48',1100);D=domy(s);k=kostol(s,False);schovaj(k);P=[];n=0
    for r in range(13):
        for c in range(9):
            if n<114:P.append(((c-4)*1.06+(.3 if r%2 else -.2)+rnd.uniform(-.12,.12),5.6-r*.8+rnd.uniform(-.1,.1)));n+=1
    print(len(P));assert len(P)==114
    for i,(x,y) in enumerate(P):
        z=f(x,y)-.03
        if i%6==1:s.copy(k,(x,y,z),(0,0,rnd.uniform(-.3,.3)),(.27,)*3)
        else:s.copy(D[i%4],(x,y,z),(0,0,rnd.uniform(-.4,.4)),(.52,)*3)
        i%3==0 and s.point((x,y-.45,z+.35),2.6,RT,.06)
    T=stromy(s);n=0
    while n<230:
        x,y=rnd.uniform(-6,6),rnd.uniform(-6,6.4)
        if min((x-a)**2+(y-b)**2 for a,b in P)>.17:q=rnd.uniform(.28,.5);s.copy(rnd.choice(T),(x,y,f(x,y)-.02),None,(q,)*3);n+=1
    les(s,f,lambda x,y:y>6.6,260,-13,13,6,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,8,17);s.cam((0,-14.4,11.2),(0,.2,.4),36);s.render('f5-okob',.45)
if W=='brat': # Bratislavský kraj: hrad nad Dunajom, vinohrady, Záhorie
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Bratislavský kraj',6.9,1.6,[(90,'#8fa04c'),(150,'#6f9a4a'),(230,'#4d8f45'),(400,'#2f7a45'),(760,'#27693f')]);B=budovy(s,(.9,1.5,.7,1.15,1.8));q=H(48.142,17.10);bi=s.mat('#fbf6ea',rough=.6,e=.12);kr=s.mat('#c2412d',rough=.6);o=[s.box((0,0,.35),(1.5,1.1,.7),bi,.02),strecha(s,0,0,.69,1.6,1.25,.3,kr,.05)]+[(s.box((a*.7,b*.5,.6),(.3,.3,1.2),bi,.01)) for a in(-1,1) for b in(-1,1)]
    for a in(-1,1):
        for b in(-1,1):c=s.cyl((a*.7,b*.5,1.36),.25,.36,kr,n=4,r2=.02);c.rotation_euler=(0,0,math.pi/4);o.append(c)
    o+=[s.box((-.42+i*.28,-.565,.42),(.1,.03,.2),s.mat('#ffc870',e=2.6)) for i in range(4)];e=spoj(s,o);e.location=(q[0],q[1],q[2]-.02);e.scale=(.62,)*3;s.point((q[0],q[1]-.9,q[2]+.7),14,RT,.15);region_mesta(s,H,B,((48.165,17.17,4),(48.115,17.11,4),(48.285,17.27,3),(48.22,17.40,3),(48.437,17.02,3),(48.33,17.31,3),(48.21,17.03,2),(48.37,16.99,2)),.6)
    J=J6['rieky'].get('Dunaj') or [];kv=s.mat('#4fb8ff',e=1.1);from shapely.geometry import Point as SP,Polygon as SG
    PG=[SG([(a,b) for a,b in r]).buffer(.004) for k in G['kraje'] if k['n']=='Bratislavský kraj' for r in k['r']]
    for r in J:
        cur=[]
        for a,b in r+[(0,0)]:
            if a and any(q_.covers(SP(a,b)) for q_ in PG):x=H(b,a);cur.append((x[0],x[1],x[2]+.03))
            else:
                if len(cur)>1:s.line(cur,.06,kv)
                cur=[]
    T=stromy(s);[s.copy(rnd.choice(T),H(48.29+t*.17+rnd.uniform(-.03,.03),17.14+t*.10+rnd.uniform(-.035,.035)),None,(.4,)*3) for t in np.linspace(0,1,60)];v=spoj(s,[s.cyl((0,0,.12),.02,.24,s.mat('#6b4a30'),n=6),s.sph((0,0,.24),.11,s.mat('#7fc04a',rough=.8),(1,.7,.8),8),s.sph((.03,-.06,.2),.045,s.mat('#6a2f9a',rough=.4,e=.2),n=8)]);schovaj(v);[s.copy(v,H(48.255+.012*r+.02*c,17.205+.016*c+.004*r),None,(1,)*3) for r in range(4) for c in range(7)]
    s.an('u',(0,3.2,.6));s.an('l',(-2.4,-1.9,.2));s.an('r',(2.4,-2.2,.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,.1,.3),50);s.render('f5-brat',.45)
def zahradka(s,x,y,i,c,h=.3):
    """Podstavec so záhonom, i určuje plodinu"""
    z=stupen(s,x,y,h,c,1.28);s.cyl((x,y,z+.05),1.1,.12,s.mat('#5a3a24',rough=.95),.02,n=40);z+=.1;R=[(a,b) for a in np.arange(-.8,.81,.4) for b in np.arange(-.6,.61,.4) if a*a+b*b<.85]
    if i==0:e=_n2.jablon(s);[s.copy(e,(x+a,y+b,z),(0,0,a*5),(1.75,)*3) for a,b in((-.55,.25),(.5,.3),(0,-.4),(.1,.65))]
    if i==1:e=_n1.slnecnica(s,1.0);[s.copy(e,(x+a,y+b,z),(0,0,a*.4),(1.25,)*3) for a,b in R]
    if i==2:
        ka=s.mat('#8fd06a',rough=.7);k2=s.mat('#5fae48',rough=.7);[(s.sph((x+a,y+b,z+.12),.15,ka,(1,1,.85),14),[s.sph((x+a+.13*math.cos(t),y+b+.13*math.sin(t),z+.07),.1,k2,(1,1,.5),8) for t in(0,1.26,2.5,3.8,5.0)]) for a,b in R]
    if i==3:
        ty=s.mat('#c9a36a',rough=.9);l=s.mat('#3f8f3a',rough=.85);t=s.mat('#ff3a2c',rough=.25,coat=.8,e=.2)
        for a,b in R:s.cyl((x+a,y+b,z+.42),.016,.84,ty,n=6);[s.sph((x+a+rnd.uniform(-.06,.06),y+b,z+.18+j*.18),.1,l,n=8) for j in range(4)];[s.sph((x+a+rnd.uniform(-.1,.1),y+b-.09,z+.2+j*.19),.055,t,n=10) for j in range(3)]
    if i==4:
        d=s.mat('#ff9a2c',rough=.4,coat=.5);l=s.mat('#3f8f3a',rough=.85);st=s.mat('#4f7a2c',rough=.8)
        for a,b in R[::2]+[(.0,.05)]:r=rnd.uniform(.14,.22);[s.sph((x+a+r*.42*math.cos(t),y+b+r*.42*math.sin(t),z+r*.7),r*.72,d,(1,1,.95),12) for t in np.arange(0,6.2,1.05)];s.cyl((x+a,y+b,z+r*1.5),.025,.12,st,n=8);[s.sph((x+a+.24,y+b+q,z+.05),.11,l,(1,1,.35),8) for q in(-.1,.12)]
    s.point((x,y-1.3,z+1.2),11,(1,.88,.7),.2);return z
if W=='zahr': # päť záhonov na podstavcoch pred dedinou
    s=S('mesto',**RN);f=lambda x,y:max(0,y-6.2)**1.2*.32;krajina6(s,f,'#2f7045',1100);D=domy(s);rad_domov(s,D,((-4.1,5.2),(-2.6,5.8),(-1.1,5.4),(.6,5.9),(2.3,5.4),(4.0,5.4)),1.2,f);C=('#ffd23e','#7dffb4','#8fe0ff','#ff9ec2','#ffb52e')
    for i,(x,y) in enumerate(((0,2.4),(-2.3,.6),(2.3,.6),(-1.9,-2.5),(1.9,-2.5))):z=zahradka(s,x,y,i,C[i]);s.an(f'd{i}',(x,y-1.3,0));s.an(f'h{i}',(x,y,z+1.3));osoba(s,(x+(1.45 if x<0 else -1.45),y-.55,0),LUD[i*2%8],1.15,(.7 if x<0 else -.7)+math.pi,False)
    pl=s.mat('#f4f7fb',rough=.6);[(s.box((x,4.0,.35),(.12,.05,.7),pl,.01)) for x in np.arange(-4.8,4.9,.3)];[s.box((0,4.03,z),(9.8,.04,.07),pl) for z in(.22,.52)]
    les(s,f,lambda x,y:y>7 or abs(x)>5.4 and y>0,300,-13,13,0,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,8,17);s.cam((0,-15.0,8.8),(0,.3,1.0),36);s.render('f5-zahr',.45)
def tank(s,c='#5d6f45'):
    """Historický tank, hlaveň k divákovi vľavo"""
    m=s.mat(c,rough=.6,metal=.15);d=s.mat('#3f4a30',rough=.7);t=s.mat('#1c211a',rough=.7);k=s.mat('#8a9288',rough=.45,metal=.5);o=[s.box((0,0,.62),(2.5,1.0,.36),m,.08),s.box((0,0,.84),(2.35,1.35,.16),m,.05),s.box((-1.18,0,.72),(.3,1.0,.3),m,.05,(0,.7,0))]
    for q in(-1,1):o+=[s.box((0,q*.62,.36),(2.55,.3,.62),t,.26)]+[s.cyl((-.92+i*.46,q*.78,.33),.22,.1,k,.02,RXX,22) for i in range(5)]+[s.cyl((-.92+i*.46,q*.835,.33),.09,.04,d,0,RXX,14) for i in range(5)]+[s.box((0,q*.62,.72),(2.6,.34,.05),d)]
    o+=[s.cyl((.0,0,1.14),.62,.46,m,.08,n=36,r2=.5),s.cyl((.15,.1,1.42),.2,.1,d,.02,n=20),s.cyl((-1.25,0,1.18),.075,1.7,d,0,(0,math.pi/2,0),18),s.cyl((-2.08,0,1.18),.095,.14,d,0,(0,math.pi/2,0),18),s.box((-.58,0,1.18),(.2,.42,.34),m,.06)]+[s.cyl((1.2,q*.3,.95),.12,.6,d,0,RXX,14) for q in(-1,1)];e=spoj(s,o);schovaj(e);return e
if W=='svid': # skanzen s dreveným kostolíkom a historický tank
    s=S('mesto',**RN);f=lambda x,y:max(0,y-4.6)**1.2*.33*(1+.2*math.sin(x*.6));krajina6(s,f,'#357a48',1050);k=drevkost(s);s.copy(k,(1.2,4.3,.02),(0,0,-.12),(1.75,)*3);s.point((.6,2.4,1.4),55,RT,.35);z=zrub(s,'#9a6a3c','#5a4630');z2=zrub(s,'#7d5230','#4a3a28','#e8dcc0');[s.copy(e,(x,y,0),(0,0,r),(q,)*3) for e,x,y,r,q in((z,-2.9,3.4,.25,1.2),(z2,-3.5,.7,.5,1.1),(z,3.7,1.7,-.45,1.05))];[s.point((x,y-1.3,.7),16,RT,.15) for x,y in((-2.9,3.2),(-3.3,.5),(3.5,1.5))];pl=s.mat('#8a6a42',rough=.9)
    for x in np.arange(-4.6,-.8,.5):s.cyl((x,-.7,.3),.04,.6,pl,n=8);s.box((x+.25,-.7,.42),(.5,.03,.06),pl);s.box((x+.25,-.7,.22),(.5,.03,.06),pl)
    s.poly([(-1.0,-9),(3.9,-9),(3.4,.3),(-.4,.3)],-.1,.03,s.mat('#6d7a5a',rough=.9));t=tank(s);s.box((1.45,-1.7,.12),(3.7,2.3,.22),s.mat('#9aa3ae',rough=.8),.04);s.copy(t,(1.65,-1.65,.23),(0,0,.42),(1.18,)*3);s.point((.2,-3.6,2.2),45,(1,.9,.72),.3);s.point((-.4,-2.4,.5),14,(1,.75,.4),.15)
    [osoba(s,(x,y,.03),c,1.2,o,False) for x,y,c,o in((-1.3,-2.3,'#c8102e',math.pi-.7),(-1.85,-2.0,'#ffb52e',math.pi-.6),(-.9,-3.3,'#1f7ae0',math.pi-.8),(-1.6,1.4,'#8b5cf6',math.pi-.2))];q=snop(s);[s.copy(q,(x,y,.0),None,(1.5,)*3) for x,y in((-4.3,-1.7),(-3.6,-2.0),(-4.1,-2.6),(-3.2,-2.9))]
    les(s,f,lambda x,y:y>5.6 or abs(x)>5.2 and y>-2,420,-13,13,-2,16,(1,2.1),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.2,6.8),(0,.4,1.6),36);s.render('f5-svid',.45)
if W=='ludi': # dav na svietiacom kruhu, 176 postáv = 176-tisíc ľudí
    s=S('mesto',**RS);studio(s,.85,1000);s.cyl((0,-.1,.08),4.35,.16,s.mat('#14233f',rough=.35,coat=.5),.04,n=120);s.tor((0,-.1,.17),4.25,.03,s.mat('#ffd23e',e=2));n=0;ga=math.pi*(3-math.sqrt(5))
    for i in range(176):r=4.0*math.sqrt((i+.5)/176);a=i*ga;osoba(s,(r*math.cos(a),-.1+r*math.sin(a),.17),LUD[(i*3+i//8)%8],rnd.choice((1.05,1,.98,.72)),rnd.uniform(-.4,.4),False);n+=1
    print(n);s.cam((0,-14.4,10.4),(0,-.3,.5),36.5);s.render('f5-ludi',.4)
if W=='jazy': # najčastejší materinský jazyk v obci
    s=S('mesto',**R);J=OB('obyvatelia')['obce'];U={'Slovenský':0,'Maďarský':1,'Rusínsky':2,'Rómsky':3};H_=[(*ZO[k]['poloha'],U[v['jaz'][0][0]]) for k,v in J.items() if v.get('jaz') and k in ZO and ZO[k]['poloha']];from collections import Counter;print(len(H_),Counter(h[2] for h in H_));relief(s,he=.7,farba=vypln(H_,[(0,'#2f78c8'),(1,'#2fae5a'),(2,'#ffb52e'),(3,'#e0457b')],1),rough=.6)
    for n,la,lo,c,t in(('sk',48.86,19.1,'#5fb0ff','Dobrý deň'),('hu',47.98,18.35,'#5fe08a','Jó napot'),('ru',49.22,21.95,'#ffc84a','Dobryj deň'),('ro',48.52,20.55,'#ff7aa8','Lačho ďives')):
        x,y=xy(la,lo);z=vyska(la,lo);[osoba(s,(x+q*.2,y,z),C6[(i+len(n)*2)%6] if n!='x' else c,.62,q*.6,False) for i,q in enumerate((-1,1))];m=s.mat(c,rough=.95,e=.3);zz=z+1.25;w=.2*len(t)+.36;x_=min(x,4.35-w/2);a=.62;sa,ca=math.sin(a),math.cos(a);s.box((x_,y,zz),(w,.1,.56),m,.14,(-a,0,0));p=s.poly([(-.14,0),(.14,0),(0,-.26)],-.04,.04,m);p.rotation_euler=(math.pi/2-a,0,0);p.location=(x,y-.27*sa,zz-.27*ca);napis(s,t,(x_,y-.065*ca,zz+.065*sa),.34,s.mat('#0f1b2c',rough=1),(math.pi/2-a,0,0));s.point((x,y-.7,z+.5),5,(1,.9,.7),.1);s.an(n,(x,y,zz+.3))
    mapcam(s);s.c.data.lens=34;s.render('f5-jazy',.4)
def rolka(s,x,y,z,r,l,rot=(0,math.pi/2,0)):
    s.cyl((x,y,z),r,l,s.mat('#f6f3ea',rough=.8),.02,rot,48);s.cyl((x,y,z),r*.24,l+.02,s.mat('#a98658',rough=.8),0,rot,20)
if W=='ruzo': # farebné zrubové domy a kotúče papiera
    s=S('mesto',**RN);f=lambda x,y:max(0,y-4.8)**1.25*.5*(1+.25*math.sin(x*.55+1));krajina6(s,f,'#357a48',1050);C=(('#5f9fd8','#4a3a2c'),('#f0e6d0','#5a4230'),('#e8a0a8','#4a3a2c'),('#8a5a32','#4a3020'),('#e8c04a','#5a4230'));Z_=[zrub(s,a,b) for a,b in C]
    for i,(x,y,r) in enumerate(((-3.6,3.3,.25),(3.6,3.3,-.25),(-3.9,1.0,.4),(3.9,1.0,-.4),(-1.9,4.4,.1),(2.0,4.5,-.1))):s.copy(Z_[i%5],(x,y,.0),(0,0,r),(1.12,)*3);s.point((x*.92,y-1.35,.7),15,RT,.15)
    X,Y=.05,2.9;d=s.mat('#8a5a32',rough=.8);t=s.mat('#4a3020',rough=.85);s.box((X,Y,.3),(1.25,1.25,.6),s.mat('#c9c2b4',rough=.9),.02);s.cyl((X,Y,1.35),.72,1.5,d,n=4,r2=.42).rotation_euler=(0,0,math.pi/4);[s.box((X,Y,.75+i*.17),(1.04-.055*i,1.04-.055*i,.03),t) for i in range(8)];s.box((X,Y,2.35),(.72,.72,.55),d,.01);s.box((X,Y-.37,2.35),(.3,.03,.32),s.mat('#ffc870',e=2.6));s.cyl((X,Y,2.95),.72,.75,t,n=4,r2=.02).rotation_euler=(0,0,math.pi/4);s.box((X,Y,3.45),(.04,.04,.36),s.mat('#ffd35a',e=1));s.box((X,Y,3.5),(.2,.04,.04),s.mat('#ffd35a',e=1));s.point((X,Y-1.6,1.2),24,RT,.2)
    pt=[(.35*math.sin(t_*1.7),-8+t_*2.0,.03) for t_ in np.linspace(-2,5.3,54)];s.line(pt,.42,s.mat('#8a7a68',rough=.95)).scale=(1,1,.06);s.line([(x+.75,y,.02) for x,y,_ in pt],.11,s.mat('#4fb8ff',rough=.05,coat=1,e=.5)).scale=(1,1,.3)
    for x,y,z,r in((-2.95,-1.6,.55,.55),(-1.8,-1.75,.55,.55),(-2.38,-1.65,1.5,.55),(-3.4,-2.9,.45,.45)):rolka(s,x,y,z,r,1.0,RXX)
    u=s.mat('#fbf8ee',rough=.8);s.line([(-1.62,-2.27,.02),(-1.1,-2.8,.03),(-.4,-3.1,.03),(.1,-3.5,.03)],.0,u);[s.box((2.45+rnd.uniform(-.04,.04),-1.9,.06+i*.055),(1.35,.95,.045),u if i%5 else s.mat('#7fb8e8',rough=.8),0,(0,0,rnd.uniform(-.05,.05))) for i in range(22)];s.point((-2.4,-3.8,1.7),40,(1,.9,.72),.3);s.point((2.4,-3.6,1.7),30,(1,.9,.72),.3)
    [osoba(s,(x,y,.04),c,1.2,o,False) for x,y,c,o in((-.15,-1.1,'#c8102e',math.pi+.1),(.35,-.9,'#ffb52e',math.pi-.1),(1.2,-2.9,'#1f7ae0',math.pi+.5),(3.3,-2.9,'#23b39a',math.pi+.4))];les(s,f,lambda x,y:y>5.7 or abs(x)>5.2 and y>-1,420,-13,13,-1,16,(1,2.1),0,ZELE);hviezdy(s,140,17,20,10,18);s.cam((0,-15.2,7.0),(0,.4,1.6),36);s.render('f5-ruzo',.45)
def cencule(s,x0,x1,y,z,n=16):m=s.mat('#cfeaff',rough=.05,coat=1,e=.35);[s.cyl((x0+(x1-x0)*i/(n-1),y,z-h/2),.05,h,m,n=8,r2=.004).__setattr__('rotation_euler',(math.pi,0,0)) for i in range(n) for h in[rnd.uniform(.15,.5)]]
if W=='mraz': # zamrznuté jazero s korčuliarmi medzi dvoma mestami
    s=S('mesto',**RN);f=lambda x,y:max(0,y-6)**1.2*.42+.05*math.sin(x)*math.cos(y);krajina(s,f,-15,15,-10,20,'#c9dcf0');noc(s,620,.7);B=budovy(s,(1.4,2.2,1.1,1.8,2.7));sn=s.mat('#f4f9ff',rough=.7)
    for q in(-1,1):
        for i in range(6):x,y=q*(1.35+.68*i),4.4+.65*(i%2);s.copy(B[(i+(q>0)*2)%5],(x,y,.0),None,(1.45,)*3);s.point((x,y-.9,.9),7,RT,.1)
        tabulka(s,'Žilina' if q<0 else 'Sliač',q*2.35,2.45,1.15,.62,-q*.1);cencule(s,q*2.35-1.1,q*2.35+1.1,2.38,.66,14)
    s.cyl((0,-1.6,.03),1,.05,s.mat('#9fd4f5',rough=.05,coat=1,e=.16),n=80).scale=(4.4,3.3,1);r=s.mat('#e4f3ff',rough=.3,e=.3);[s.line([(1.9*math.cos(a)*k+x,-1.6+1.2*math.sin(a)*k+y,.058) for a in np.linspace(o,o+4.6,40)],.012,r,typ='NURBS') for k,o,x,y in((1.5,0,0,0),(1.0,2,.6,.3),(.7,4,-1.1,-.6),(1.8,1,.1,-.1))]
    kr=s.mat('#e6edf5',metal=.8,rough=.2)
    for i,(x,y,o,v) in enumerate(((-2.4,-.6,.6,1.2),(-1.1,-1.9,-.5,1.2),(.4,-.5,2.8,1.15),(1.6,-1.4,.4,1.25),(2.9,-2.2,-.6,.85),(2.4,-2.5,-.4,1.2),(-2.7,-2.6,.9,.85),(-.3,-3.4,.1,1.2),(.9,-3.0,3.4,.9),(-.6,.6,.5,1.1))):osoba(s,(x,y,.09),C6[i%6],v,o);[s.box((x+q*.07*v,y,.075),(.02,.34*v,.03),kr,0,(0,0,o)) for q in(-1,1)]
    for x in(-3.9,3.9):s.cyl((x,-3.6,1.15),.17,2.0,s.mat('#f4f8fd',rough=.2,coat=1),.08,n=28);s.cyl((x,-3.8,1.05),.05,1.5,s.mat('#c9d9ea',rough=.4),n=14);s.cyl((x,-3.83,.7),.05,.7,s.mat('#4fb8ff',e=1.6),n=14);s.sph((x,-3.65,.28),.27,s.mat('#4fb8ff',e=1.1,rough=.2),n=24);[s.box((x+.13,-3.8,.6+i*.2),(.12,.03,.02),s.mat('#26364a')) for i in range(7)]
    les(s,f,lambda x,y:y>6.6 or abs(x)>5.3 and y>-3,320,-13,13,-3,16,(1,1.9));lampa_snehu(s,60);hviezdy(s,140,17,20,9,18);s.cam((0,-15.2,7.8),(0,.3,1.3),36);s.render('f5-mraz',.4)
if W=='auta': # štyri automobilky na mape, z každej vychádza rad áut
    s=S('mesto',**R);relief(s,he=.8,st=[(90,'#1d4a4a'),(400,'#22584a'),(800,'#2a6650'),(1200,'#56786f'),(1700,'#a9c0c6'),(2300,'#ffffff')]);w=s.mat('#ffd58a',e=2);b=s.mat('#e9eef6',rough=.4,coat=.4);m=s.mat('#3f5f8f',rough=.4);C=('#c8102e','#ffb52e','#1f7ae0','#f4f8fb');A=[_a(s,c) for c in C];schovaj(*A)
    for i,(n,la,lo,dx,dy) in enumerate((('Bratislava',48.235,16.99,.16,.0),('Trnava',48.35,17.65,.08,.1),('Nitra',48.345,18.06,.42,-.35),('Žilina',49.215,18.87,.0,.0))):
        x,y=xy(la,lo);x+=dx;y+=dy;z=vyska(la,lo)-.02;s.box((x,y,z+.17),(.75,.42,.34),b,.02);[s.box((x-.28+j*.19,y,z+.38),(.15,.42,.1),m,.01,(0,.5,0)) for j in range(4)];[s.box((x-.27+j*.18,y-.215,z+.16),(.11,.02,.13),w) for j in range(4)];s.cyl((x+.3,y+.12,z+.42),.045,.55,s.mat('#c9d3de',rough=.5),n=14);s.point((x,y-.5,z+.4),6,RT,.08);s.an(n,(x,y,z+.72))
        for j in range(3):s.copy(A[(i+j)%4],(x-.33+j*.33,y-.42-.02*j,z+.02),(0,0,.15),(.22,)*3)
    for j in range(9):s.copy(A[j%4],((j-4)*1.02,-3.35+.12*(j%2),-.12),(0,0,-.25),(.72,)*3)
    mapcam(s,-.35);s.c.data.lens=32;s.render('f5-auta',.4)
if W=='riek': # plť na rieke, tri smerovníky na brehu
    s=S('mesto',**RN);r_=lambda y:1.1*math.sin(y*.32+.4)*max(0,min(1,(y+4)/5));f=lambda x,y:max(0,y-7.5)**1.2*.4+.17*max(0,abs(x-r_(y))-2.1)**1.35*(1+.2*math.sin(y*.8))-.35*max(0,1-abs(x-r_(y))/1.7)**.5;krajina6(s,f,'#357a48',1050);P=[(r_(y)-1.55,y) for y in np.linspace(-9,16,50)]+[(r_(y)+1.55,y) for y in np.linspace(16,-9,50)];s.poly(P,-.3,-.07,s.mat('#1a6fae',rough=.05,coat=1,e=.18));v=s.mat('#8fd4ff',e=.6);[s.line([(r_(y)+x+.18*math.sin(k_),y+k_*.13,-.05) for k_ in range(5)],.012,v,typ='NURBS') for x,y in((rnd.uniform(-1.2,1.2),rnd.uniform(-6,12)) for _ in range(55))]
    d=s.mat('#a8763f',rough=.8);y0=-1.7;x0=r_(y0);[s.cyl((x0+(i-3)*.27,y0,.06),.135,2.7,d,.02,RXX,14) for i in range(7)];[s.box((x0,y0+q,.2),(1.95,.1,.07),s.mat('#7a5230',rough=.8)) for q in(-1.0,1.0)];pa=s.mat('#c9a36a',rough=.8);osoba(s,(x0-.35,y0+.75,.22),'#f3f6fa',1.4,.1,False);s.line([(x0-.1,y0+.6,1.5),(x0-1.25,y0+.2,-.05)],.03,pa);osoba(s,(x0+.4,y0-.5,.22),'#c8102e',1.3,-.1,False);osoba(s,(x0-.25,y0-.6,.22),'#ffb52e',1.05,.2,False);s.point((x0,y0-2.0,1.6),35,(1,.88,.68),.3)
    for t,x,y,rz in(('nad Váhom',-3.05,1.5,.12),('nad Hronom',3.1,1.5,-.12),('nad Žitavou',2.65,-2.0,-.16)):tabulka(s,t,x,y,f(x,y)+.95,.4,rz)
    D=domy(s);[(s.copy(D[i%4],(x,y,f(x,y)-.03),(0,0,-x*.07),(1.05,)*3),s.point((x*.93,y-.95,f(x,y)+.6),9,RT,.12)) for i,(x,y) in enumerate(((-4.0,3.4),(-3.2,4.9),(4.6,3.3),(3.7,5.0),(-2.7,6.6),(4.0,6.8)))];k=kostol(s,False);k.location=(-4.7,6.3,f(-4.7,6.3)-.03);k.scale=(1.25,)*3
    kam=s.mat('#8a93a0',rough=.9);[s.sph((r_(y)+q*rnd.uniform(1.5,1.85),y,-.05),rnd.uniform(.08,.2),kam,(1,1,.6),8) for y in np.arange(-6,10,.45) for q in(-1,1)];les(s,f,lambda x,y:(y>7.6 or abs(x)>5) and abs(x-r_(y))>2.4,430,-13,13,-3,17,(1,1.9),0,ZELE);hviezdy(s,130,17,20,9,18);s.cam((0,-15.2,7.4),(0,.4,1.3),36);bez_odleskov();s.render('f5-riek',.45)
if W=='vzdu': # dve mestá pod hradmi, prachové čiastočky v svetle lámp
    s=S('mesto',**RN);g=lambda x,y,a,b,h,r:h*math.exp(-((x-a)**2+(y-b)**2)/r);f=lambda x,y:g(x,y,-2.6,4.7,1.7,2.6)+g(x,y,2.6,4.7,2.0,2.2)+max(0,y-7.5)**1.2*.3;krajina6(s,f,'#357a48',1000);h=hrad6(s,'#efe3c6','#a8432f');h2=hrad6(s,'#d9d2c0','#7a5230');s.copy(h,(-2.6,4.7,1.45),(0,0,.1),(1.35,)*3);s.copy(h2,(2.6,4.7,1.7),(0,0,-.1),(1.35,)*3);[s.point((x,3.0,2.6),40,RT,.3) for x in(-2.6,2.6)];s.poly([(-14,-2.6),(14,-2.6),(14,-.2),(-14,-.2)],-.1,.03,s.mat('#39445a',rough=.85));[s.box((x,-1.4,.035),(.7,.08,.01),s.mat('#f4f7fb',e=.4)) for x in np.arange(-6.5,7,1.4)]
    B=budovy(s,(1.2,1.8,1.0,1.5,2.1));[s.copy(B[i%5],(q*(.75+i*.74),1.5+.5*(i%2),0),None,(1.25,)*3) for q in(-1,1) for i in range(6)];[tabulka(s,t,x,.35,1.05,.6,rz) for t,x,rz in(('Nitra',-2.4,.08),('Trenčín',2.4,-.08))]
    A=[_a(s,c) for c in('#c8102e','#ffb52e','#1f7ae0','#f4f8fb')];schovaj(*A);[s.copy(A[i%4],(x,y,.04),(0,0,r),(.72,)*3) for i,(x,y,r) in enumerate(((-3.6,-.85,math.pi/2),(-1.0,-.85,math.pi/2),(2.1,-.85,math.pi/2),(-2.4,-1.95,-math.pi/2),(.6,-1.95,-math.pi/2),(3.6,-1.95,-math.pi/2)))]
    X=0;b=s.mat('#eef4fb',rough=.35,coat=.6);s.box((X,-3.9,.85),(1.15,.8,1.6),b,.06);s.box((X,-4.32,1.1),(.8,.04,.5),s.mat('#7de8ff',e=1.3));s.cyl((X-.25,-3.9,2.1),.045,1.0,s.mat('#a9b4c2',metal=.8),n=12);s.cyl((X-.25,-3.9,2.62),.2,.13,s.mat('#c9d3de',metal=.6,rough=.3),n=24,r2=.12);s.cyl((X+.28,-3.9,1.95),.03,.7,s.mat('#a9b4c2',metal=.8),n=10);[s.sph((X+.28+.17*math.cos(a),-3.9+.17*math.sin(a),2.3),.06,s.mat('#26364a'),n=10) for a in(0,2.1,4.2)];s.point((X,-5.4,1.4),20,(1,.92,.8),.3)
    [osoba(s,(x,-3.6,.0),c,1.2,math.pi+o,False) for x,c,o in((-1.9,'#23b39a',.3),(-2.4,'#e0457b',.2),(1.9,'#8b5cf6',-.3))];pr=[s.sph((0,0,-60),.035,s.mat(c,e=.9),n=6) for c in('#ffc98a','#d9b08a','#c9c2b4')];tab=lambda x,y,z:y<.4 and 1.1<abs(x*15.75/(y+15.4))<3.7 and .4<7.2+(z-7.2)*15.75/(y+15.4)<1.7 # prach nezakrýva názvy miest
    [s.copy(rnd.choice(pr),p_,None,(rnd.uniform(.5,1.5),)*3) for p_ in((rnd.uniform(-5,5),rnd.uniform(-3.4,2.5),abs(rnd.gauss(0,1.7))+.1) for _ in range(460)) if not tab(*p_)]
    les(s,f,lambda x,y:y>6.6 or abs(x)>5.3 and y>1,340,-13,13,1,16,(1,1.9),0,ZELE);hviezdy(s,120,17,20,10,18);s.cam((0,-15.4,7.2),(0,.3,1.8),36);s.render('f5-vzdu',.45)
if W=='pies': # krytý kolonádový most cez Váh a socha muža, ktorý láme barlu
    s=S('mesto',**RN);f=lambda x,y:max(0,y-7.5)**1.2*.3+(0 if abs(y-1.1)<9 else 0);s.poly([(-20,-12),(20,-12),(20,20),(-20,20)],-.7,-.35,s.mat('#12609a',rough=.05,coat=1,e=.12));noc(s,1100);tr=s.mat('#357a48',rough=.9);s.poly([(-20,5.6),(20,5.6),(20,22),(-20,22)],-.5,.02,tr,.05);s.poly([(-20,-12),(20,-12),(20,-1.6),(-20,-1.6)],-.5,.02,tr,.05);bi=s.mat('#f4f1e6',rough=.6);sk=s.mat('#8fd8ff',rough=.1,coat=1,e=.35);w=s.mat('#ffd58a',e=2.6)
    s.box((0,2.4,.28),(13,1.5,.3),bi,.03);s.box((0,2.4,2.2),(13,1.8,.22),bi,.04);s.box((0,2.4,2.42),(12.8,1.2,.2),s.mat('#5b8fa8',rough=.4),.04);[s.box((x,y,1.25),(.13,.13,1.75),bi,.02) for x in np.arange(-6.3,6.4,.7) for y in(1.75,3.05)];[s.box((x+.35,2.4,1.3),(.55,.03,1.3),sk) for x in np.arange(-6.3,6.0,.7)];[s.sph((x,1.95,1.98),.07,w,n=10) for x in np.arange(-5.95,6.2,.7)];[s.box((x,2.4,-.2),(.6,1.4,.9),bi,.08) for x in(-4.4,-1.5,1.5,4.4)];s.line([(-6.5,1.66,.95),(6.5,1.66,.95)],.03,bi);[s.point((x,1.4,1.6),12,(1,.8,.5),.2) for x in(-4.5,-1.5,1.5,4.5)];[osoba(s,(x,2.0,.43),c,.95,o,False) for x,c,o in((-3.8,'#c8102e',1.4),(-3.3,'#1f7ae0',-1.4),(-.4,'#ffb52e',.1),(2.6,'#23b39a',1.5),(5.0,'#8b5cf6',-1.5))]
    X,Y=0,-2.6;ka=s.mat('#c9c2b4',rough=.85);br=s.mat('#7fae96',metal=.5,rough=.42);s.cyl((X,Y,.14),1.35,.24,ka,.03,n=50);s.box((X,Y,.65),(1.15,.95,.95),ka,.04);z=1.12
    [s.line([(X+q*.12,Y,z+.95),(X+q*.24,Y-.04*q,z+.5),(X+q*.26,Y+.05*q,z+.03)],.115,br,typ='POLY') for q in(-1,1)];s.sph((X,Y,z+1.0),.24,br,(1,.8,.8),20);s.cyl((X,Y,z+1.35),.2,.75,br,.05,n=24,r2=.3);s.sph((X,Y,z+1.68),.3,br,(1.15,.75,.6),22);s.sph((X,Y-.03,z+2.1),.18,br,(1,1,1.15),22);s.cyl((X,Y,z+1.9),.08,.2,br,n=14)
    for q in(-1,1):s.line([(X+q*.32,Y,z+1.72),(X+q*.62,Y-.28,z+1.35),(X+q*.38,Y-.55,z+1.18)],.085,br,typ='POLY');s.sph((X+q*.38,Y-.56,z+1.18),.1,br,n=14)
    ba=s.mat('#e0b050',metal=.7,rough=.3,e=.15);s.line([(X-.95,Y-.6,z+1.0),(X-.04,Y-.62,z+1.26)],.045,ba);s.line([(X+.06,Y-.62,z+1.2),(X+.95,Y-.6,z+.92)],.045,ba);s.line([(X+.85,Y-.6,z+.76),(X+1.05,Y-.6,z+1.08)],.05,ba);s.point((X,Y-2.4,2.9),75,(1,.9,.72),.4);s.point((X-1.6,Y-.6,.5),12,RT,.15)
    la=s.mat('#fbfbf6',rough=.7);[(s.sph((x,y,-.24),.2,la,(1.5,.8,.6),16),s.line([(x-.22,y,-.2),(x-.36,y,.02),(x-.32,y,.16),(x-.42,y,.17)],.045,la,typ='NURBS'),s.cyl((x-.5,y,.16),.03,.12,s.mat('#ff7a2c'),0,(0,-math.pi/2,0),8,.005)) for x,y in((-3.3,.1),(-2.4,-.4),(3.1,.0))]
    T=listnac(s);[s.copy(T[i%4],(x,y,0),None,(q,)*3) for i,(x,y,q) in enumerate(((-3.6,-2.6,1.9),(3.6,-2.7,2.0),(-4.5,-4.2,1.8),(4.5,-4.3,1.8),(-4.6,-1.9,1.5),(4.7,-1.9,1.5)))];kv=[s.mat(c,rough=.5,e=.25) for c in('#ff5a7a','#ffd23e','#fbfbf6')];[s.sph((X+1.75*math.cos(a),Y+1.3*math.sin(a)-.1,.09),.09,kv[i%3],n=8) for i,a in enumerate(np.linspace(0,6.28,44))];B=budovy(s,(1.2,1.6,1.0,1.4,1.9));[s.copy(B[i%5],(-4.6+i*.95,6.6+.5*(i%2),0),None,(1.5,)*3) for i in range(11)];les(s,f,lambda x,y:y>8,260,-13,13,8,17,(1,1.9),0,ZELE)
    [osoba(s,(x,-4.4,.02),c,1.15,math.pi+o,False) for x,c,o in((-1.5,'#e0457b',.4),(1.4,'#1f7ae0',-.4),(1.9,'#ffb52e',-.5))];hviezdy(s,130,17,20,9,18);s.cam((0,-15.4,6.6),(0,.3,1.7),36);bez_odleskov();s.render('f5-pies',.45)
if W=='svit': # tri mestské štvorce 10 × 10, budovy na 41, 36 a 33 políčkach
    s=S('mesto',**RS);studio(s,.9,1050);B=budovy(s,(.9,1.4,.7,1.15,1.7));D=domy(s);T=stromy(s)
    for i,(n,v,x,y,c) in enumerate((('Svit',41,0,2.3,'#ffd23e'),('Leopoldov',36,-2.15,-2.0,'#7dffb4'),('Čierna',33,2.15,-2.0,'#8fe0ff'))):
        a=.375;s.box((x,y,.1),(4.0,4.0,.2),s.mat('#14233f',rough=.35,coat=.5),.04);s.line([(x-1.98,y-1.98,.2),(x+1.98,y-1.98,.2),(x+1.98,y+1.98,.2),(x-1.98,y+1.98,.2)],.025,s.mat(c,e=1.8),True);Q=sorted([(u,w_) for u in range(10) for w_ in range(10)],key=lambda q:(q[0]-4.5)**2+(q[1]-4.5)**2+rnd.uniform(-9,9));ZA=set(Q[:v])
        for u,w_ in Q:
            X,Y=x+(u-4.5)*a,y+(w_-4.5)*a
            if (u,w_) in ZA:s.box((X,Y,.215),(a*.96,a*.96,.03),s.mat('#7a869c',rough=.8));(s.copy(B[(u*3+w_)%5],(X,Y,.22),None,(.72,)*3) if (u-4.5)**2+(w_-4.5)**2<9 else s.copy(D[(u+w_)%4],(X,Y,.22),None,(.3,)*3))
            else:s.box((X,Y,.215),(a*.96,a*.96,.03),s.mat(('#3f8f4a','#4d9a4f')[(u+w_)%2],rough=.9));(u*7+w_*3)%3==0 and s.copy(T[(u+w_)%3],(X,Y,.22),None,(.3,)*3)
        [s.point((x+q,y-1.0,1.3),9,RT,.2) for q in(-1,1)];s.an(f'd{i}',(x,y-2.1,.1));s.an(f'h{i}',(x,y,1.2))
    s.cam((0,-13.6,12.2),(0,-.15,0),36.5);s.render('f5-svit',.4)
if W=='novy': # nová obec so žeriavom a stará s drevenicami
    s=S('mesto',**RN);f=lambda x,y:max(0,y-6.5)**1.2*.33;krajina6(s,f,'#357a48',1050);s.poly([(-.55,-9),(.55,-9),(.45,8),(-.45,8)],-.1,.03,s.mat('#5b6880',rough=.85));D=domy(s);L=s.mat('#ffc23a',rough=.35,coat=.5);X,Y=-3.1,3.6
    s.box((X,Y,1.0),(2.2,1.3,2.0),s.mat('#d9dee6',rough=.8),.02);[s.box((X,Y,z),(2.4,1.5,.1),s.mat('#aab3c0',rough=.8)) for z in(1.0,2.02)];[s.box((X-.75+i*.5,Y-.66,z),(.3,.04,.5),s.mat('#26364a' if (i+int(z))%2 else '#ffcf7a',e=0 if (i+int(z))%2 else 2)) for i in range(4) for z in(.5,1.5)];le=s.mat('#c9a36a',rough=.8);[s.cyl((X-1.2+i*.8,Y-.95,1.15),.035,2.3,le,n=8) for i in range(4)];[s.box((X,Y-.92,z),(2.6,.35,.05),le) for z in(.7,1.4,2.1)]
    zx,zy=-1.35,4.6;[s.line([(zx+a*.14,zy+b*.14,0),(zx+a*.14,zy+b*.14,5.0)],.03,L) for a in(-1,1) for b in(-1,1)];[s.line([(zx-.14,zy-.14,z),(zx+.14,zy-.14,z+.35)],.018,L) for z in np.arange(0,4.7,.35)];s.box((zx,zy,5.1),(.4,.4,.35),L,.03);[s.line([(zx+.9,zy+q*.1,z),(zx-3.6,zy+q*.1,z)],.025,L) for q,z in((-1,5.3),(1,5.3),(0,5.55))];[s.line([(zx+.9-i*.3,zy,5.3+.25*(i%2)),(zx+.6-i*.3,zy,5.3+.25*((i+1)%2))],.015,L) for i in range(15)];s.box((zx+.95,zy,5.2),(.35,.35,.4),s.mat('#7a8494',rough=.8));s.line([(zx-2.7,zy,5.3),(zx-2.7,zy,3.6)],.012,s.mat('#26364a'));s.box((zx-2.7,zy,3.45),(.9,.3,.25),s.mat('#c0603a',rough=.8),.02)
    [s.copy(D[i%4],(x,y,0),(0,0,.12),(1.05,)*3) for i,(x,y) in enumerate(((-3.7,.8),(-2.0,1.2)))];Z1=zrub(s,'#7d5230','#4a3a28','#d9cdb4');Z2=zrub(s,'#8a6238','#54483a');[s.copy(e,(x,y,0),(0,0,r),(q,)*3) for e,x,y,r,q in((Z1,3.3,3.9,-.2,1.25),(Z2,1.7,5.0,-.05,1.1),(Z2,3.9,1.2,-.4,1.1),(Z1,2.1,1.7,-.15,1.0))];[s.point((x,y-1.3,.7),13,RT,.15) for x,y in((3.2,3.7),(1.7,4.9),(3.7,1.0),(2.1,1.6),(-3.6,.6),(-2,1.0),(-3.1,2.4))]
    st=import_module('januar-5').studna;st(s,1.55,-.2,.0,.85,.2);tabulka(s,'Nová …',-2.55,-1.9,1.05,.62,.1);tabulka(s,'Stará …',2.55,-1.9,1.05,.62,-.1);[osoba(s,(x,y,0),c,1.2,o,False) for x,y,c,o in((-3.6,-3.2,'#ff8a3c',math.pi+.3),(-1.4,-3.0,'#ffd23e',math.pi-.2),(1.4,-3.1,'#8b5cf6',math.pi+.2),(3.6,-3.2,'#23b39a',math.pi-.2),(-.9,.2,'#1f7ae0',.2))];[s.sph((x,y,1.13+.0),.17,s.mat('#ffd23e',rough=.3,coat=.8),(1,1.05,.65),18) for x,y in((-3.6,-3.2),(-1.4,-3.0))]
    les(s,f,lambda x,y:y>7 or abs(x)>5.3 and y>-1,340,-13,13,-1,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,9,18);s.cam((0,-15.4,7.2),(0,.4,1.8),36);s.render('f5-novy',.45)
if W=='m50': # deväť veží, výška od nuly podľa počtu obyvateľov
    s=S('mesto',**RS);studio(s,.9,1050);M=sorted(((o['obyv'],o['n']) for o in O if o['obyv']>50000),reverse=True);print(M);assert len(M)==9;C=('#ffd23e','#7dffb4','#8fe0ff','#ff9ec2','#ffb52e','#c9a6ff','#8dffb8','#ffd98a','#ff7aa8');w=s.mat('#ffd58a',e=2.2)
    for i,(v,n) in enumerate(M):
        x,y=((-1.75,2.6),(1.55,2.6))[i] if i<2 else ((-3.3,-.35),(-1.1,-.35),(1.1,-.35),(3.3,-.35))[i-2] if i<6 else ((-2.7,-3.0),(0,-3.0),(2.7,-3.0))[i-6];H=v/M[0][0]*3.6;z=stupen(s,x,y,.2,C[i],.92);b=s.mat(('#5f86c8','#c8705a','#5aa88a','#b88a4a','#8a6fc0','#4a9ab8','#c05a80','#7a9a4a','#d09a3a')[i],rough=.35,coat=.6);s.box((x,y,z+H/2),(1.0,.9,H),b,.03);s.box((x,y,z+H+.02),(1.08,.98,.05),s.mat('#eef4fb',rough=.4),.01)
        nz=max(1,int((H-.12)/.27));[s.box((x-.34+c*.226,y-.455,z+(H/nz)*(r+.5)),(.13,.03,min(.15,H/nz*.6)),w if (c*5+r*3+i)%4 else s.mat('#22344f',rough=.2)) for r in range(nz) for c in range(4)];s.point((x,y-1.2,z+min(H,1.6)),10,(1,.85,.6),.2);osoba(s,(x-.3,y-.62,z),C6[i%6],.55,0,False);osoba(s,(x+.3,y-.62,z),C6[(i+2)%6],.55,.2,False);s.an(f'd{i}',(x,y-.95,0));s.an(f'h{i}',(x,y,z+H+.1))
    s.cam((0,-14.8,9.6),(0,-.1,1.0),35.5);bez_odleskov();s.render('f5-m50',.4)
if W=='pism': # veľké písmená ako domy v dedine
    s=S('mesto',**RN);f=lambda x,y:max(0,y-5.5)**1.2*.34;krajina6(s,f,'#357a48',1100);D=domy(s);C=('#ff5a4a','#ffd23e','#4fb8ff','#7de07a','#ff9ec2','#c9a6ff','#ffb052');L=(('B',-2.9,3.1),('D',0,3.3),('H',2.9,3.1),('K',-2.9,.1),('L',0,.3),('M',2.9,.1),('P',-2.9,-2.9),('S',0,-2.7),('V',2.9,-2.9))
    for i,(t,x,y) in enumerate(L):s.cyl((x,y,.07),1.15,.14,s.mat('#14233f',rough=.35,coat=.5),.03,n=48);s.tor((x,y,.15),1.12,.02,s.mat(C[i%7],e=1.6));napis(s,t,(x,y,1.12),2.25,s.mat(C[i%7],rough=.25,coat=.8,e=.12),RXX,.2);s.point((x,y-1.4,1.3),13,(1,.9,.75),.25);osoba(s,(x+.85,y-.55,.14),LUD[(i*3)%8],1.05,rnd.uniform(-.4,.4),False)
    [s.copy(D[i%4],(x,y,f(x,y)),(0,0,-x*.07),(.95,)*3) for i,(x,y) in enumerate(((-4.6,5.0),(-3.1,5.6),(-1.5,5.3),(1.5,5.3),(3.1,5.6),(4.6,5.0),(-1.45,1.9),(1.45,1.9),(-1.45,-1.1),(1.45,-1.1)))];[s.point((x,y-.9,.6),7,RT,.12) for x,y in((-1.45,1.9),(1.45,1.9),(-1.45,-1.1),(1.45,-1.1),(-3.1,5.6),(3.1,5.6),(0,5.3))];les(s,f,lambda x,y:y>6.3 or abs(x)>5.4,360,-13,13,-3,16,(1,1.9),0,ZELE);hviezdy(s,130,17,20,8,17);s.cam((0,-14.8,9.6),(0,.2,1.0),36);bez_odleskov();s.render('f5-pism',.4)
if W=='snez': # zasnežené mesto: snehuliak, sánkovanie a odhŕňanie
    s=S('mesto',**RN);f=lambda x,y:max(0,y-3.2)**1.15*.42+.04*math.sin(x*1.2)*math.cos(y);krajina(s,f,-15,15,-10,20,'#d3e3f5');noc(s,620,.7);P=domy(s,True)
    for i,(x,y,r) in enumerate(((-4.3,2.4,.2),(-3.0,3.0,.1),(3.0,3.0,-.1),(4.3,2.4,-.2),(-4.6,.4,.35),(4.6,.4,-.35))):s.copy(P[i%4],(x,y,f(x,y)-.03),(0,0,r),(1.25,)*3);s.point((x*.94,y-1.2,f(x,y)+.6),13,(1,.6,.22),.12)
    k=kostol(s);k.location=(1.2,6.4,f(1.2,6.4)-.05);k.scale=(1.2,)*3;tabulka(s,'Košice',-2.4,-.4,1.1,.58,.1);tabulka(s,'Dudince',2.4,-.4,1.1,.58,-.1);sn=s.mat('#f4f9ff',rough=.7);[s.box((q*2.4,-.4,1.65),(2.2,.12,.12),sn,.05,(0,0,-q*.1)) for q in(-1,1)];snehuliak(s,0,-1.9,1.45);s.point((0,-4.2,2.4),45,(1,.88,.7),.35)
    sa=s.mat('#c8762c',rough=.5,coat=.5)
    for x,y,c in((-.9,3.9,'#ffb52e'),(.5,4.8,'#e0457b'),(-.2,2.5,'#1f7ae0')):z=f(x,y)+.06;[s.line([(x+q*.17,y-.55,z+.2),(x+q*.17,y-.45,z),(x+q*.17,y+.45,z+.22)],.03,sa) for q in(-1,1)];s.box((x,y,z+.27),(.46,.8,.05),sa,.02,(.25,0,0));osoba(s,(x,y,z+.24),c,1.0,0)
    lo=s.mat('#1f7ae0',rough=.4,coat=.6)
    for x,y,c,o in((-2.9,-2.6,'#23b39a',-.6),(2.9,-2.7,'#8b5cf6',.6)):osoba(s,(x,y,.02),c,1.5,o);X=x-(.45 if x>0 else -.45);s.line([(x-.12*(1 if x>0 else -1),y-.2,.85),(X,y-.55,.2)],.028,sa);s.box((X,y-.62,.14),(.5,.06,.38),lo,.02,(-.4,0,0));[s.sph((X+rnd.uniform(-.5,.5),y-.95+rnd.uniform(-.2,.2),.08+j*.05),rnd.uniform(.16,.3),sn,n=10) for j in range(7)]
    [osoba(s,(x,y,.02),c,v,o) for x,y,c,v,o in((-1.25,-2.6,'#c8102e',1.05,-.5),(1.2,-2.5,'#ffb52e',1.05,.5))];les(s,f,lambda x,y:y>5.5 and abs(x)>2.2 or abs(x)>5.4,360,-13,13,-3,16,(1,1.9));lampa_snehu(s,260,(-4,5),(.3,10));hviezdy(s,80,17,20,10,18);s.cam((0,-15.2,7.2),(0,.3,1.6),36);s.render('f5-snez',.4)
