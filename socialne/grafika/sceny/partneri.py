"""Ukážky spoločných príspevkov pre partnerov: python3 partneri.py vinice|kupele (náhľad PCT=40). Potrebuje $GRAFIKA/D.json (node data.mjs)."""
from dedina import *
SV=[('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'),('#dfe7ee','#8e3b2a'),('#cfe0c2','#a8432f'),('#f2d5c4','#9c3d2c')]
def domy(s):
    D=[dom(s,a,c,False) for a,c in SV]
    for d in D:d.location=(0,0,-60)
    return D
def hrozno(s,k,c='#5b2a86',n=16):
    """Strapec: vrstvy bobúľ, ktoré sa smerom dole zužujú"""
    o=[];m=[s.mat(c,rough=.18,coat=.7),s.mat('#7a3aa8',rough=.18,coat=.7)]
    for i,q in enumerate((6,5,4,2,1)):
        for j in range(q):
            a=j*2*math.pi/q+i*.6;R=.105-.02*i;o.append(s.sph((R*math.cos(a),R*math.sin(a),-i*.075),.052,m[(i+j)%2],n=10))
    o.append(s.cyl((0,0,.08),.012,.12,s.mat('#5a7a2e',rough=.8),n=6));q=spoj(s,o);q.scale=(k,)*3;return q
def vinic(s,zel,plod):
    """Krík viniča na kolíku s listami a strapcami"""
    o=[s.cyl((0,0,.32),.022,.64,s.mat('#7b5534',rough=.9),n=8)];g=[s.mat(z,rough=.7) for z in zel]
    for i in range(15):
        a=rnd.uniform(0,6.28);r=rnd.uniform(.02,.17);o.append(s.sph((r*1.5*math.cos(a),r*.8*math.sin(a),rnd.uniform(.34,.66)),rnd.uniform(.07,.115),g[i%len(g)],(1,.75,.8),8))
    for x in plod:
        for i in range(7):o.append(s.sph((x+rnd.uniform(-.035,.035),-.15+rnd.uniform(-.02,.02),.34-i*.02+rnd.uniform(0,.03)),.03,s.mat('#6a2f96',rough=.2,coat=.6),n=8))
    return spoj(s,o)
def sud(s):
    d=s.mat('#8a5a34',rough=.55);k=s.mat('#4b5563',metal=.8,rough=.35);o=[s.cyl((0,0,z),r1,.2,d,n=36,r2=r2) for z,r1,r2 in((.1,.27,.32),(.3,.32,.34),(.5,.34,.32),(.7,.32,.27))]
    o+=[s.tor((0,0,z),r,.014,k) for z,r in((.08,.275),(.24,.322),(.56,.33),(.72,.282))]+[s.cyl((0,0,.8),.25,.01,s.mat('#a8713f',rough=.6),n=36)];return spoj(s,o)
def zamok(s):
    b=s.mat('#f4ecd8',rough=.8);k=s.mat('#9c3d2c',rough=.7);w=s.mat('#ffb648',e=3);o=[s.box((0,0,.75),(3,1,1.5),b),strecha(s,0,0,1.47,3.15,1.2,.7,k,.08),stit(s,0,0,1.5,3,1,.6,b)]
    for x in(-1.6,1.6):
        o+=[s.cyl((x,-.2,1.05),.52,2.1,b,n=32),s.cyl((x,-.2,2.55),.62,.95,k,n=32,r2=.02)]+[s.box((x,-.725,z),(.17,.04,.3),w) for z in(.7,1.45)]
    o+=[s.box((x,-.51,z),(.2,.04,.32),w) for x in(-.85,-.4,.4,.85) for z in(.5,1.1)]+[s.box((0,-.51,.35),(.42,.05,.7),s.mat('#4a3426',rough=.7))];return spoj(s,o)
if W=='vinice':
    s=S('mesto',bg=(.006,.011,.03));f=lambda x,y:max(0,y-1)**1.25*.17+.22*math.sin(x*.42+.6)*min(1,max(0,(y+3)/6))+max(0,y-13)**1.4*.28
    krajina(s,f,-19,19,-9,27,'#4c6b2c',210);vecer(s,10,.95);s.area((-7,-8,9),(0,2,0),5,900,(1,.78,.48),True)
    Y=[-9+i*.25 for i in range(70)];siet(s,[(q*(.72-.012*(y+9)),y,f(q*.6,y)+.045) for y in Y for q in(-1,1)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(69)],s.mat('#a9835a',rough=.95),True)
    Z=(('#4f8f2f','#6aa93a','#3d7a2a'),('#5c9a34','#86b43c','#477f2c'),('#7aa03a','#c0a536','#5b8c30'));V_=[vinic(s,z,p) for z,p in zip(Z*2,((-.12,.12),(0,),(.1,),(-.1,.1),(.05,),(-.05,.14)))]
    for v in V_:v.location=(0,0,-60)
    y=-4.4;j=0
    while y<7.2:
        for i in range(24):
            for q in(-1,1):
                x=q*(1.05+i*.4)
                if abs(x)<9.3:s.copy(rnd.choice(V_),(x,y,f(x,y)-.02),(0,0,rnd.uniform(-.15,.15)),(rnd.uniform(1.08,1.28),)*3)
        for q in(-1,1):s.line([(q*(1+k*.55),y,f(q*(1+k*.55),y)+.6) for k in range(15)],.007,s.mat('#9aa3ad',metal=.7,rough=.4))
        y+=.95+.02*j;j+=1
    D=domy(s);z=zamok(s);z.location=(.1,9.6,f(0,9.6)-.1);z.scale=(1.18,)*3;s.point((0,7.9,f(0,8)+1.2),70,(1,.68,.3),.3);k=kostol(s,False);k.location=(4.6,10.4,f(4.6,10.4)-.05);k.scale=(1.05,)*3
    for x,y in((-3.2,8.7),(-4.6,9.3),(-6,8.8),(-7.4,9.6),(-3.7,10.9),(-5.4,11),(-7,11.3),(3.1,8.6),(6.4,9),(7.7,9.7),(6.2,11.3),(3,11.7),(-2.4,12.2),(8.2,11.4),(-8.6,10.7)):s.copy(rnd.choice(D),(x,y,f(x,y)-.05),(0,0,rnd.uniform(-.35,.35)),(1.05,)*3);s.point((x,y-1,f(x,y)+.5),9,(1,.6,.22),.12)
    les(s,f,lambda x,y:y>13,620,-17,17,13,26,(1,1.8),0,('#2f7d45','#27693f','#3b8f4a','#7d8f35'))
    b=sud(s);b.location=(-1.75,-5.75,.02);b.scale=(1.25,)*3;s.copy(b,(-2.55,-5.55,.02),(0,0,1),(1.25,)*3)
    # debnička s hroznom
    d=s.mat('#b98a55',rough=.8);cx,cy=1.75,-5.9
    for zz in(.08,.24):
        for q,r in(((cx,cy-.36,zz),(1.1,.04,.12)),((cx,cy+.36,zz),(1.1,.04,.12)),((cx-.55,cy,zz),(.04,.72,.12)),((cx+.55,cy,zz),(.04,.72,.12))):s.box(q,r,d,.01)
    h=hrozno(s,1.25);h2=hrozno(s,1.25,'#a9c23f');h.location=h2.location=(0,0,-60)
    for i in range(13):s.copy(h if i%4 else h2,(cx-.4+(i%5)*.2,cy-.2+(i//5)*.2,.44+rnd.uniform(0,.07)),(rnd.uniform(-.7,.7),rnd.uniform(-.7,.7),rnd.uniform(0,6)),(1.25,)*3)
    for i in range(3):s.copy(h,(-1.75+(i-1)*.17,-5.75,1.17),(rnd.uniform(-.6,.6),1.2,i*2),(1.2,)*3)
    for x,y,c,v,o in((-.5,-3.9,'#1f7ae0',1.05,2.7),(.52,-4.4,'#ffb52e',1.05,-2.8),(.1,-1.4,'#8b5cf6',1,.3)):osoba(s,(x,y,f(x,y)+.03),c,v,o,False)
    hviezdy(s,70,18,22,9,16);s.cam((0,-14.2,5.4),(0,3,1.35),32,shift=(0,-.015));s.render('u-vinice',.5)
if W=='kupele':
    s=S('mesto',bg=(.005,.010,.030));f=lambda x,y:max(0,y-3.6)**1.3*.2+.16*max(0,abs(x)-4.2)**1.45*min(1,max(0,(y+6)/5));krajina(s,f,-18,18,-10,25,'#2f5f3c',200);vecer(s,10,.7)
    s.poly([(-4.6,-10),(4.6,-10),(4.6,2.9),(-4.6,2.9)],-.1,.05,s.mat('#8d8578',rough=.8))
    b=s.mat('#f6e9cc',rough=.75);t=s.mat('#fff8ea',rough=.5);k=s.mat('#8e3b2a',rough=.7);w=s.mat('#ffb648',e=3);cu=s.mat('#2f9a8a',rough=.35,metal=.3)
    # kúpeľný dom: hlavná budova, krídla, stĺporadie a kupola
    s.box((0,2.2,1.05),(3.2,1.5,2.1),b);s.box((0,2.2,2.14),(3.4,1.7,.1),t)
    for q in(-1,1):
        s.box((q*2.85,2.35,.8),(2.6,1.2,1.6),b);strecha(s,q*2.85,2.35,1.58,2.75,1.4,.6,k,.08)
        for i in range(4):
            for z in(.5,1.12):s.box((q*(1.98+i*.55),1.73,z),(.24,.04,.36),w)
        for i in range(4):s.cyl((q*(.32+i*.38),1.18,.68),.065,1.25,t,n=20)
        s.box((q*1.95,1.35,.2),(.5,.5,.35),s.mat('#c98d5a',rough=.8));s.sph((q*1.95,1.35,.55),.3,s.mat('#2f7d45',rough=.8),n=16)
    s.box((0,1.2,1.36),(3.1,.55,.14),t,.02);s.box((0,1.2,.1),(3.1,.6,.1),t)
    for i in range(7):s.box(((i-3)*.42,1.43,1.75),(.2,.05,.36),w)
    s.cyl((0,2.2,2.4),.72,.5,b,n=40);s.sph((0,2.2,2.6),.76,cu,(1,1,.85),40);s.cyl((0,2.2,3.36),.05,.4,s.mat('#ffd35a',metal=.8,rough=.3),n=12)
    for i in range(5):a=-math.pi/2+(i-2)*.42;s.box((.73*math.cos(a),2.2+.73*math.sin(a),2.42),(.14,.05,.28),w,rot=(0,0,a+math.pi/2))
    # bazén s teplou vodou
    E=lambda R,q=1:[(R*math.cos(i*math.pi/40),-2.75+R*.62*math.sin(i*math.pi/40)) for i in range(80)]
    s.poly(E(3.35),.05,.2,t,.03);s.poly(E(3.0),.1,.262,s.mat('#0fa9c4',rough=.08,e=.38,coat=1))
    for R in(.5,.95):
        for x,y in((-1.35,-2.6),(1.2,-3.3),(.3,-1.75)):s.line([(x+R*.62*math.cos(a*.2),y+R*.4*math.sin(a*.2),.27) for a in range(32)],.009,s.mat('#c9fbff',e=.9),True)
    for i,(x,y,c) in enumerate(((-1.35,-2.6,'#5b3423'),(1.2,-3.3,'#b5793f'),(.3,-1.75,'#1d1410'),(-.35,-3.7,'#8b8f98'),(2.05,-2.3,'#3a2418'),(-2.2,-3,'#8b8f98'))):
        ko=s.mat('#e8b893',rough=.6);s.sph((x,y,.3),.2,ko,(1.15,.8,.55),16);s.sph((x,y,.56),.155,ko,n=18);s.sph((x,y+.03,.605),.162,s.mat(c,rough=.8),(1,1,.82),18)
        for q in(-1,1):s.sph((x+q*.055,y-.146,.57),.016,s.mat('#1d1410'),n=8)
    # para nad vodou
    for i in range(9):x,y=rnd.uniform(-2.3,2.3),rnd.uniform(-2.2,-1.2);s.line([(x+.12*math.sin(k*.9+i),y,.4+k*.13) for k in range(9)],.022,s.mat('#eafcff',alpha=.16,rough=1,e=.5),typ='NURBS')
    # ležadlá a slnečníky
    for q in(-1,1):
        for y,c in((-4.35,'#c8102e'),(-.55,'#1f7ae0')):
            x=q*3.75;s.cyl((x,y,.85),.03,1.6,t,n=10);s.cyl((x,y,1.65),.78,.36,s.mat(c,rough=.6),n=12,r2=.03);s.box((x+q*.05,y-.35,.22),(.5,1.05,.08),t,.02);s.box((x+q*.05,y+.12,.38),(.5,.08,.4),t,.02,rot=(-.5,0,0));s.box((x+q*.05,y-.4,.28),(.4,.85,.04),s.mat('#ffd23e' if y<-1 else '#ff8c42',rough=.9),.01)
    for x,y,c,o in((-1.2,.45,'#c8102e',.3),(-.85,.4,'#ffb52e',-.3),(1.6,.3,'#8b5cf6',.5),(3.3,-2.2,'#23b39a',-1.3)):osoba(s,(x,y,.06),c,1.02,o,False)
    for q in(-1,1):
        for y in(-5.2,-1.6,.7):x=q*(4.35 if y<0 else 3.9);s.cyl((x,y,.75),.03,1.5,s.mat('#30343a',metal=.6),n=8);s.sph((x,y,1.55),.11,s.mat('#ffd9a0',e=4),n=14);s.point((x,y,1.5),16,(1,.72,.36),.12)
    s.point((0,-2.7,1.3),26,(.2,.85,1),.5);s.point((0,.2,1.1),55,(1,.7,.35),.4)
    D=domy(s)
    for x,y in((-6.1,1.2),(6.2,1),(-6.9,3.2),(7,3.3),(-4.6,5.6),(4.7,5.5),(-2.2,6.4),(2.3,6.5),(-7.6,5.6),(7.7,5.8),(0,7.4)):s.copy(rnd.choice(D),(x,y,f(x,y)-.05),(0,0,rnd.uniform(-.3,.3)),(1.15,)*3);s.point((x*.97,y-1,f(x,y)+.5),11,(1,.6,.22),.12)
    les(s,f,lambda x,y:y>7.9 or abs(x)>8.4 or(abs(x)>5.6 and y<-.5),620,-16,16,-6,22,(1,1.8),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,90,17,20,8,15)
    [setattr(o,'visible_glossy',False) for o in bpy.data.objects if o.type=='LIGHT'];s.cam((0,-15.4,6.9),(0,.4,1.05),36,shift=(0,-.03));s.render('u-kupele',.5)
