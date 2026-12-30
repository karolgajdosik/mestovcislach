"""Faktická poznámka, 1. až 14. februára 2027: python3 f3.py <názov> (náhľad PCT=35).
Videá 1080 × 1920: smi min ove cla zvi smu sta mes kom pro dem slo usu tla pri sse vla spr oby rat sud svi.
Príspevky 1080 × 1350 (dvojice s 1 a 2): prv nud dak zre ust pzk vej pra cen web mnu pla nar las."""
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('f2')).items() if not k.startswith('__')})
_6=import_module('januar-6');_6d=import_module('januar-6-doplatky');srdce3,krava=None,_6d.krava
rnd.seed(71);RX=(M2,0,0);PS=STUDIO;PN=NOC;zl_=lambda s:s.mat('#ffc23a',metal=.85,rough=.22,e=.12)
def kon(s,n,g=.45):bez_odleskov();s.render('f3-'+n,g)
def srdce3(s,p,k,c='#ff3b4a'):
    P=[(16*math.sin(t)**3/17,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17) for t in np.linspace(.42,2*math.pi-.42,70)];o=s.poly(P,-.2,.2,s.mat(c,rough=.2,coat=1,e=.3),.06);o.rotation_euler=RX;o.location=p;o.scale=(k,)*3;return o
def kp(s,p=(0,-13.6,5.6),na=(0,.4,1.75),l=43):s.cam(p,na,l,shift=(0,.0))
def P_(s,L,v=1.6,z=0):
    """Ľudia: (x, y, farba[, veľkosť[, otočenie]])"""
    for q in L:osoba(s,(q[0],q[1],z),q[2],q[3] if len(q)>3 else v,q[4] if len(q)>4 else math.pi+rnd.uniform(-.2,.2),False)
def smajlik(s,x,y,z,k,c='#ffc93c'):
    m=s.mat(c,rough=.35,coat=.7,e=.12);t=s.mat('#3a1408',rough=.5);s.sph((x,y,z),k,m,n=64)
    for q in(-1,1):s.line([(x+q*.36*k+.2*k*math.cos(a),y-.95*k+.06*k*abs(math.cos(a)),z+.22*k+.2*k*math.sin(a)) for a in np.linspace(.15,math.pi-.15,12)],.045*k,t);s.sph((x+q*.72*k,y-.62*k,z-.02*k),.13*k,s.mat('#5ec8ff',rough=.1,coat=1,e=.25),(.8,.5,1.3),16)
    P=[(.56*k*math.cos(a),.62*k*math.sin(a)) for a in np.linspace(math.pi,2*math.pi,24)];o=s.poly(P,-.16*k,.16*k,t,.02*k);o.rotation_euler=RX;o.location=(x,y-.86*k,z-.06*k);s.box((x,y-1.0*k,z-.14*k),(.86*k,.1*k,.13*k),s.mat('#ffffff',rough=.3,coat=.6),.03*k);s.sph((x,y-.96*k,z-.5*k),.2*k,s.mat('#ff5a6e',rough=.4),(1.2,.45,.6),18)
def urad(s,c='#e9edf6',t='#24365c',w=1.5):
    b=s.mat(c,rough=.6);d=s.mat(t,rough=.35,coat=.4);o=s.mat('#ffca70',e=1.1);L=[s.box((0,0,.08),(w+.3,1.0,.16),d,.02),s.box((0,0,.75),(w,.7,1.2),b,.02),s.box((0,0,1.4),(w+.16,.86,.12),d,.02),stit(s,0,0,1.46,w*.6,.8,.3,b),s.cyl((0,0,2.0),.018,.6,s.mat('#d5dbe3',metal=.8),n=8)]
    L+=[s.box((.17,0,2.2-i*.07),(.32,.02,.07),s.mat(q,rough=.6,e=.1)) for i,q in enumerate(('#f6f8fc','#1f4fc0','#d0202e'))]
    n=int(w/.3);L+=[s.box(((i-(n-1)/2)*.3,-.36,zz),(.15,.03,.3),o) for i in range(n) for zz in(.52,1.02)]+[s.cyl(((i-1.5)*w*.27,-.44,.75),.045,1.2,b,n=12) for i in range(4)]
    return spoj(s,L)
def lupa(s,x,y,z,k=1,r=-.785):
    s.tor((x,y,z),.72*k,.09*k,zl_(s),RX);s.cyl((x,y,z),.7*k,.04*k,s.mat('#bfe6ff',rough=.02,alpha=.16,coat=1),0,RX,48);q=1.15*k;s.cyl((x-q*math.sin(r),y,z-q*math.cos(r)),.09*k,.95*k,s.mat('#5a2f1a',rough=.35,coat=.8),.03,(0,r,0),20)
def fajka(s,x,y,z,k,c='#2dffa6',e=1.8):s.line([(x-.3*k,y,z+.02*k),(x-.08*k,y,z-.22*k),(x+.34*k,y,z+.28*k)],.055*k,s.mat(c,e=e))
def listd(s,x,y,z,c,m,d,rok,k):
    list_kal(s,x,y,z,c,m,'',k);napis(s,d,(x,y-.075,z+.52*k),.52*k,s.mat('#16223c'),RX,.008);napis(s,rok,(x,y-.075,z+.16*k),.17*k,s.mat('#5a6884'),RX,.006)
def otaz(s,x,y,z,v,c='#ffd76a',e=1.1):return napis(s,'?',(x,y,z),v,s.mat(c,e=e),h=.09)
def vlaj(s,x,y,z,F,k=1,h=3.4,zvisle=False):
    """Zástava na žrdi: F = farby pruhov zhora (alebo zľava)"""
    s.cyl((x,y,z+h/2),.04*k,h,s.mat('#d5dbe3',metal=.7),n=14);s.sph((x,y,z+h),.075*k,zl_(s),n=14);w,v=1.5*k,1.0*k;n=len(F);Z=z+h-.12-v/2
    for i,c in enumerate(F):
        m=s.mat(c,rough=.7,e=.1);s.box((x+w*(i+.5)/n,y,Z) if zvisle else (x+w/2,y,Z+v/2-v*(i+.5)/n),(w/n,.04,v) if zvisle else (w,.04,v/n),m)
    return Z
def zakon3(s,p,k,c,t,v=.3,rot=(-.06,0,0)):
    """Veľký stojaci dokument s farebnou hlavičkou"""
    g=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(g);g.location=p;g.rotation_euler=rot;g.scale=(k,)*3
    L=[s.box((0,0,0),(2.1,.12,2.9),s.mat('#fbfaf2',rough=.65,e=.05),.04),s.box((0,-.07,1.05),(1.8,.04,.48),s.mat(c,rough=.5,e=.15),.02),napis(s,t,(0,-.11,1.05),v,s.mat('#ffffff',e=.6))]+[s.box((-.1*(i%4==3),-.07,.55-i*.24),(1.65-.35*(i%4==3),.02,.08),s.mat('#9aabcc',rough=.8)) for i in range(6)]+[s.cyl((.6,-.09,-1.08),.22,.05,s.mat('#d23a4a',coat=1,rough=.3),.01,RX,30)]
    for o in L:o.parent=g
    return g
def stvor(s,x,y,z,k,c,b,typ):
    """Zvieratko (pes, vlk, kôň) otočené k divákovi"""
    m=s.mat(c,rough=.85);t=s.mat(b,rough=.85);cc=s.mat('#14181f');kn=typ=='kon';L=1.25 if kn else .8;H=1.0 if kn else .55
    o=[s.sph((0,.15,H+.12),.34 if kn else .27,m,(1,1.55,1),20)]+[s.cyl((q*.17,w,H/2),.07,H,m,.02,n=12) for q in(-1,1) for w in(-.18,.5)]
    if kn:o+=[s.cyl((0,-.38,H+.55),.17,.75,m,0,(.45,0,0),16,.13),s.sph((0,-.62,H+.95),.17,m,(1,1.05,1.45),18),s.sph((0,-.74,H+.78),.14,t,(1,1,.9),16),s.box((0,-.3,H+.72),(.09,.12,.85),cc,.03,rot=(.45,0,0))]+[s.cyl((q*.1,-.52,H+1.24),.05,.18,m,0,n=10,r2=.01) for q in(-1,1)]+[s.sph((q*.13,-.74,H+1.0),.035,cc,n=8) for q in(-1,1)]
    else:
        h=H+.42;o+=[s.sph((0,-.32,h),.25,m,(1,.95,.95),20),s.sph((0,-.54,h-.07),.13,t,(1,1.2,.8),16),s.sph((0,-.69,h-.03),.05,cc,n=10),s.line([(0,.55,H+.2),(.1,.8,H+.5),(.05,.85,H+.75)],.06,m)]+[s.sph((q*.1,-.53,h+.09),.035,cc,n=8) for q in(-1,1)];o[-3]=_mesh(o[-3])
        o+=[s.cyl((q*.15,-.28,h+.27),.09,.24,m,0,n=10,r2=.01) for q in(-1,1)] if typ=='vlk' else [s.sph((q*.24,-.3,h-.02),.1,t,(.5,.8,1.6),14) for q in(-1,1)]
        if typ=='pes':o.append(s.sph((0,-.6,h-.18),.05,s.mat('#ff6f8a'),(.9,.7,1.4),10))
    e=spoj(s,o);e.location=(x,y,z);e.scale=(k,)*3;return e
def mikro(s,x,y,z,k=1,c='#c9d3de'):
    s.cyl((x,y,z+.9*k),.045*k,1.8*k,s.mat('#d5dbe3',metal=.8),n=14);s.cyl((x,y,z+.04),.4*k,.08,s.mat('#26364a'),.02,n=32);s.cyl((x,y,z+2.05*k),.17*k,.5*k,s.mat('#26364a',rough=.4),.04,n=24);s.sph((x,y,z+2.45*k),.3*k,s.mat(c,metal=.7,rough=.35),n=28);s.tor((x,y,z+2.3*k),.24*k,.035*k,zl_(s))
def noc3(s,f=lambda x,y:max(0,y-7)**1.35*.3*(1+.25*math.sin(x*.55+1)+.12*math.sin(x*1.3))+.04*math.sin(x)*math.cos(y),e=820,c='#27523f',L=420):
    krajina(s,f,-17,17,-13,24,c);vecer(s,10,.75);s.area((-3,-11,9),(0,0,1.5),5,e,(1,.88,.7),True);L and les(s,f,lambda x,y:y>6.4 or abs(x)>5.9 and y>-3,L,-16,16,-3,21,(1,2.0),0,ZELE);hviezdy(s,140,18,22,8,19);return f
# ---------- videá
if W=='smi': # rečník sa smeje častejšie než sála
    s=S('fakticka',**RS);stena(s);z=stupen(s,-1.75,1.5,.5,'#ffc04d',2.05);smajlik(s,-1.75,1.4,z+2.05,2.0);s.box((-1.75,-.1,z+.35),(2.2,.7,.75),s.mat('#7a5230',rough=.4,coat=.5),.04);znak(s,-1.75,-.47,z+.38,.24);mikro(s,-3.55,-.2,z-.1,.95)
    z2=stupen(s,2.65,1.2,.35,'#5f8dff',1.25);smajlik(s,2.65,1.1,z2+1.12,1.1);s.an('a',(-1.75,.5,z+4.4));s.an('b',(2.65,.5,z2+2.55))
    for i,(x,y,z_,v,r) in enumerate(((.55,1.2,5.3,.75,.3),(1.5,1.5,4.5,.55,-.2),(.9,1.0,6.4,.5,-.3),(-3.7,1.2,5.9,.6,.35),(3.4,1.6,3.9,.42,.2),(-.2,1.4,6.9,.55,.15),(2.1,1.3,5.7,.4,.25))):q=napis(s,'HA',(x,y,z_),v,s.mat(JAS[i%6],e=.7),h=.06);q.rotation_euler=(M2,r,0)
    publikum(s,2,-1.6,8,1.45,.98,1.05);s.point((-1.7,-2.6,4.6),40,(1,.88,.66),.5);kam_(s,na=(0,.4,2.6));kon(s,'smi')
if W=='min': # pätnásť ministerstiev na troch stupňoch
    s=S('fakticka',**RS);studio(s,.9,1050);C=('#e9edf6','#f6e6c8','#d8e6ff','#ffe1d6','#dff3ea');n=0
    for r in range(3):
        y=3.6-r*2.55;h=.95-r*.4;s.box((0,y,h/2),(9.3,2.35,h),s.mat(('#1a2d52','#16264a','#14233f')[r],rough=.35,coat=.5),.05);s.box((0,y-1.18,h-.03),(9.3,.03,.05),s.mat(JAS[r],e=1.8))
        for i in range(5):u=urad(s,C[(i+r*2)%5],('#24365c','#7a1f2c','#1f5a4a','#4a3470','#8a5a1c')[(i*2+r)%5]);u.location=((i-2)*1.82,y+.2,h);u.scale=(.98,.98,1.15);s.point(((i-2)*1.82,y-1.0,h+.6),7,(1,.75,.4),.1);n+=1
        P_(s,[((i-1.5)*1.82,y-.75,LUD[(i*3+r)%8]) for i in range(4)],.75,h)
    print('ministerstiev',n);P_(s,[(-2.6,-3.6,'#1f7ae0'),(-1.8,-3.8,'#ffb52e',1.15),(2.1,-3.7,'#c8102e'),(3.0,-3.6,'#23b39a')],1.6);s.cam((0,-16.4,9.2),(0,.2,1.2),35,shift=(0,.0));kon(s,'min')
if W=='ove': # zápisnica s fajkami, lupa a pero
    s=S('fakticka',**RS);stena(s);s.box((-.6,2.3,3.6),(5.0,.18,6.4),s.mat('#fbfaf2',rough=.65,e=.05),.05);s.box((-.6,2.18,6.2),(4.5,.05,.7),s.mat('#1f3f9c',rough=.6),.02);napis(s,'ZÁPISNICA',(-.6,2.12,6.2),.46,s.mat('#ffffff',e=.6));t=s.mat('#8d9dbd',rough=.8)
    for i in range(6):
        z=5.3-i*.72;s.box((-2.55,2.18,z),(.46,.05,.46),s.mat('#e2eaf8',rough=.6),.04)
        if i<4:fajka(s,-2.55,2.08,z,.75,'#12b87a',.6)
        s.box((-.35-.2*(i%3==2),2.18,z+.1),(3.4-.4*(i%3==2),.03,.1),t);s.box((-.75,2.18,z-.12),(2.6,.03,.1),t)
    lupa(s,1.75,.9,3.35,1.75);osoba(s,(3.6,.6,0),'#ffb52e',2.5,.5,False)
    q=spoj(s,[s.cyl((0,0,1.5),.17,2.3,s.mat('#c8102e',rough=.25,coat=1),.04,n=30),s.cyl((0,0,.22),.05,.34,zl_(s),0,n=24,r2=.17),s.cyl((0,0,2.7),.18,.2,zl_(s),.04,n=30)]);q.location=(-2.9,1.6,1.15);q.rotation_euler=(.2,-.45,0);s.line([(-2.75+j*.12,2.1,1.0+.12*math.sin(j*1.7)) for j in range(16)],.025,s.mat('#1f3f9c',e=.2),typ='NURBS')
    P_(s,[(-3.6,.3,'#1f7ae0',2.4,.0),(-2.0,-1.8,'#3b4a6b'),(-.9,-2.0,'#23b39a'),(.3,-1.9,'#5a6f9c'),(1.4,-2.0,'#8b5cf6')],1.6);s.point((0,-2.2,5),42,(1,.9,.72),.5);kam_(s,na=(0,.4,2.7),l=31);kon(s,'ove')
if W=='cla': # ústava a špirála čísel článkov
    s=S('fakticka',**RS);studio(s,.9,950);z=stupen(s,0,1.0,.5,'#ffc04d',2.5);kniha(s,(0,1.0,z+.05),2.5,(1.12,0,0));s.box((0,1.55,z+.6),(2.6,.5,1.2),s.mat('#14233f',rough=.4,coat=.5),.05);T=['1','12','23','34','45','56','67','78','89','100','111','122','133','144']
    for i,t in enumerate(T):
        x,zz=[(-2.6,1.75),(-3.0,2.75),(-1.7,3.25),(-2.7,3.85),(-1.45,4.35),(-2.75,4.95),(-1.5,5.5),(0,3.75),(0,5.0),(1.5,5.5),(2.75,4.95),(1.45,4.35),(2.7,3.85),(1.7,3.25)][i];y=.7+.25*math.sin(i*2.1);c=JAS[i%6];o=s.box((x,y,zz),(1.02,.09,.62),s.mat(c,rough=.4,coat=.5,e=.2),.07);n_=napis(s,t,(x,y-.06,zz),.4,s.mat('#0e1730' if i%6 in(1,2) else '#ffffff',e=.3));o.rotation_euler=(0,0,x*.05)
    P_(s,[(-3.0,-2.0,'#1f7ae0'),(-2.1,-2.3,'#ffb52e',1.2),(2.0,-2.2,'#c8102e'),(3.0,-1.9,'#23b39a')],1.7);s.point((0,-2.4,4.4),42,(1,.88,.62),.4);kam_(s,na=(0,.4,2.9),l=31);kon(s,'cla')
if W=='zvi': # stĺpce podľa počtu slov, na nich zvieratá
    s=S('fakticka',**RS);studio(s,.9,1000);N=[1151,326,205,187,176]
    for i,n in enumerate(N):
        X=(i-2)*1.83;h=n/1151*4.3;c=JAS[(1,0,4,2,3)[i]];s.box((X,.6,h/2),(1.5,1.5,h),s.mat(c,rough=.35,coat=.6,e=.12),.07);s.box((X,-.16,.06),(1.6,.05,.1),s.mat(c,e=1.8))
        if i==0:medved(s,X,.6,h,1.8)
        elif i==4:k=krava(s,X-.1,.6,.62,-M2+.55);k.location.z=h
        else:stvor(s,X,.6,h,(1.15,1.2,.92)[i-1],('#d9a05a','#8d97a8','#8a5230')[i-1],('#a8713a','#e8ecf2','#e8c9a0')[i-1],('pes','vlk','kon')[i-1])
        s.an('t%d'%i,(X,.6,h+(2.5,1.7,1.85,2.15,1.55)[i]));s.an('d%d'%i,(X,-.9,0))
    P_(s,[(-3.7,-2.0,'#1f7ae0'),(-2.7,-2.3,'#ffb52e',1.15),(2.4,-2.2,'#c8102e'),(3.4,-2.0,'#23b39a')],1.6);s.point((-3.4,-2.2,6.6),45,(1,.88,.62),.5);kam_(s,na=(0,.4,2.6),l=32);kon(s,'zvi')
if W=='smu': # vlajka na pol žrde, sviečky
    s=S('fakticka',**RN);noc3(s,e=560);namestie3(s,4.6,5.4);p=parlament(s);p.location=(0,5.6,.05);p.scale=(1.55,1.2,1.6);s.point((0,2.6,2.0),55,(1,.75,.42),.5);kv=s.mat('#d5dbe3',metal=.75,rough=.25);s.cyl((-.9,1.2,3.75),.075,7.5,kv,n=20);s.sph((-.9,1.2,7.55),.17,zl_(s),n=20);s.cyl((-.9,1.2,.2),.8,.4,s.mat('#24365c',rough=.4,coat=.5),.05,n=40)
    [s.box((-.9+1.45,1.2,4.35-i*.62),(2.8,.05,.62),s.mat(c,rough=.7,e=.14)) for i,c in enumerate(('#f6f8fc','#1f4fc0','#d0202e'))];znak(s,.1,1.13,3.75,.66);s.point((.4,-1.2,4.2),46,(1,.92,.8),.5)
    for i in range(34):x=rnd.uniform(-2.8,2.8);y=rnd.uniform(-1.4,-.1);h=rnd.uniform(.16,.34);s.cyl((x,y,h/2+.05),.085,h,s.mat(('#c8102e','#f6f1e4')[i%2],rough=.4,e=.25),n=14);s.sph((x,y,h+.14),.05,s.mat('#ffc860',e=6),(.8,.8,1.6),8)
    s.point((0,-.8,.7),26,(1,.62,.25),.5);P_(s,[(-3.6,-1.0,'#3b4a6b',1.8,math.pi-.7),(-2.8,-1.9,'#23365e',1.75,math.pi-.45),(-1.9,-2.4,'#7a88a8',1.2,math.pi-.3),(1.9,-2.4,'#23365e',1.75,math.pi+.3),(2.8,-1.9,'#5a6f9c',1.8,math.pi+.45),(3.6,-1.0,'#3b4a6b',1.75,math.pi+.7)]);s.cam((0,-17,6.4),(0,.6,2.8),33,shift=(0,.0));kon(s,'smu',.5)
if W=='sta': # prázdne ministerské kreslo a jeho zástupca
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.35,coat=.6);k=kreslo(s,'#c8102e');k.location=(-1.6,2.6,.25);k.scale=(2.3,)*3;s.cyl((-1.6,2.6,.12),1.7,.25,s.mat('#3a1420',rough=.4,coat=.5),.04,n=60);s.tor((-1.6,2.6,.25),1.65,.04,s.mat('#ffc04d',e=2));otaz(s,-1.6,1.9,4.9,1.5);s.point((-1.6,.6,5.2),45,(1,.86,.6),.4)
    z=stupen(s,1.9,2.3,.45,'#49d9b4',1.35);osoba(s,(1.9,2.3,z),'#23b39a',3.35,-.12,False);s.box((3.05,1.9,z+.62),(.95,.24,.7),s.mat('#8a5a34',rough=.45,coat=.4),.05);s.line([(2.85,1.9,z+.98),(2.85,1.9,z+1.13),(3.25,1.9,z+1.13),(3.25,1.9,z+.98)],.035,s.mat('#3b2a20'));s.point((2.0,-.2,4.6),34,(.8,1,.92),.4);q=[(1.05,1.6,3.95),(.35,1.4,4.35),(-.45,1.5,4.2),(-.95,1.7,3.7)];s.line(q,.06,s.mat('#49d9b4',e=1.8),typ='NURBS');c=s.cyl(q[-1],.2,.45,s.mat('#49d9b4',e=1.8),n=20,r2=.005);c.rotation_euler=(Vector(q[-1])-Vector(q[-2])).to_track_quat('Z','Y').to_euler()
    s.box((0,-.35,.95),(8.2,1.15,.14),la,.05);s.box((0,-.75,.48),(7.9,.1,.9),s.mat('#5f3d22',rough=.4,coat=.4),.03);[(s.box((x,-.35,1.05),(.5,.65,.02),s.mat('#fbfcff',rough=.7,e=.08),0,rot=(0,0,.1)),s.cyl((x+.42,-.2,1.12),.07,.2,s.mat('#bfe6ff',rough=.05,alpha=.35,coat=1),n=16)) for x in(-3.3,-2.1,-.9,.3,1.5,2.7)];publikum(s,1,-1.6,8,1.6,.98);publikum(s,1,-2.75,7,1.55,1.05);kam_(s,na=(0,.4,2.6),l=32);kon(s,'sta')
if W=='mes': # mestá na reliéfe, výška podľa počtu vyslovení
    s=S('fakticka',**R);relief(s,he=.6,st=[(90,'#17304a'),(500,'#1f3f60'),(900,'#2b5579'),(1400,'#6d8fae'),(2300,'#e4eef8')],hranice='#7fb2ff');M=[('ba',48.15,17.11,1848,'#ffc04d'),('ke',48.72,21.26,984,'#5f8dff'),('po',49.0,21.24,429,'#49d9b4'),('bb',48.74,19.15,267,'#ff8a6a'),('nr',48.31,18.09,162,'#a98bff'),('za',49.22,18.74,161,'#ff6fa5')]
    for n,la,lo,v,c in M:
        x,y=xy(la,lo);b=vyska(la,lo);h=v/1848*4.0;m=s.mat(c,rough=.3,coat=.7,e=.55);s.cyl((x,y,b+h/2),.27,h,m,.03,n=40);s.tor((x,y,b+.03),.4,.03,s.mat(c,e=2.2));s.sph((x,y,b+h+.1),.17,s.mat('#ffffff',e=1.2),n=16);s.an(n,(x,y,b+h+.3));s.point((x,y-.6,b+h*.6+.3),5,(1,.85,.6),.1)
    s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-14.6,14.6),(-.75,.9,.7),30);kon(s,'mes',.5)
if W=='kom': # troje dverí pred parlamentom
    s=S('fakticka',**RN);noc3(s);namestie3(s,4.8,5.4);p=parlament(s);p.location=(0,6.6,1.9);p.scale=(1.7,1.2,1.7);s.box((0,6.4,.95),(9.5,2.6,1.9),s.mat('#1a2d52',rough=.5),.05);s.point((0,3.6,5.0),60,(1,.78,.42),.5)
    for i,c in enumerate(('#ffc04d','#5f8dff','#49d9b4')):
        x=(i-1)*2.75;w=s.mat('#f4f7fd',rough=.5);[s.box((x+q*1.0,2.2,1.6),(.24,.5,3.2),w,.03) for q in(-1,1)];s.box((x,2.2,3.35),(2.5,.6,.34),w,.04);s.box((x,2.35,1.55),(1.8,.1,3.1),s.mat('#ffd9a0',e=.9));[(lambda d:(setattr(d,'rotation_euler',(0,0,q*.75))))(s.box((x+q*.72,1.75,1.55),(.9,.1,3.05),s.mat('#7a5230',rough=.35,coat=.6),.03)) for q in(-1,1)]
        s.cyl((x,2.0,4.25),.62,.16,s.mat(c,rough=.3,coat=.6,e=.5),.04,RX,48);napis(s,str(i+1),(x,1.9,4.25),.8,s.mat('#0e1730'),h=.03);s.point((x,.9,1.7),22,(1,.78,.42),.3)
    P_(s,[(-3.6,-1.0,'#1f7ae0'),(-2.6,-1.6,'#c8102e'),(-1.3,-1.2,'#23b39a'),(-.4,-1.9,'#ffb52e',1.15),(.6,-1.3,'#8b5cf6'),(1.7,-1.7,'#3b4a6b'),(2.8,-1.1,'#ff6a3c'),(3.7,-1.6,'#5a6f9c')],1.7,.05);s.cam((0,-17,6.4),(0,.6,2.7),33,shift=(0,.0));kon(s,'kom',.5)
if W=='pro': # osoba v talári a tri inštitúcie
    s=S('fakticka',**RS);stena(s)
    for i,(x,y,c) in enumerate(((-2.95,2.9,'#5f8dff'),(0,3.9,'#ffc04d'),(2.95,2.9,'#49d9b4'))):
        z=stupen(s,x,y,.9+.5*(i==1),c,1.45);o=(parlament,palac,lambda q:urad(q,'#ffe9d2','#7a3a1c',1.9))[i](s);k=(.58,.6,1.12)[i];o.location=(x,y,z);o.scale=(k,k*.8,k*1.25);s.point((x,y-1.6,z+1.0),16,(1,.8,.5),.3);s.line([(x*.9,y-1.5,z+.1),(x*.55,y-2.4,.9),(x*.28,.2,.62)],.045,s.mat(c,e=1.6),typ='NURBS')
    z=stupen(s,0,-.5,.45,'#a98bff',1.35);osoba(s,(0,-.5,z),'#3a1d5c',3.3,math.pi*0,False);s.tor((0,-.5,z+2.12),.34,.1,s.mat('#d0202e',rough=.6));s.box((0,-.98,z+1.2),(.2,.05,1.3),s.mat('#d0202e',rough=.6),.02,rot=(.08,0,0));va=vaha(s);va.location=(1.55,-1.3,0);va.scale=(1.55,)*3;va2=kniha(s,(-1.7,-1.3,.0),1.0,(0,0,.3));otaz(s,-2.0,.2,4.3,1.0);otaz(s,2.0,.2,4.3,1.0)
    s.point((0,-3.2,4.6),42,(1,.88,.7),.5);P_(s,[(-3.6,-2.0,'#1f7ae0'),(-2.8,-2.4,'#ffb52e',1.15),(2.9,-2.3,'#23b39a'),(3.7,-1.9,'#c8102e')],1.6);kam_(s,na=(0,.4,2.6),l=32);kon(s,'pro')
if W=='dem': # obálka s demisiou ide od vlády k prezidentovi
    s=S('fakticka',**RS);stena(s);z=stupen(s,2.6,2.2,.7,'#ffc04d',1.6);osoba(s,(2.6,2.2,z),'#23365e',3.0,-.3,False);s.line([(2.35,1.75,z+2.05),(2.75,1.7,z+1.35),(2.95,1.75,z+1.1)],.07,s.mat('#d0202e',rough=.6));zastava(s,3.7,4.3,5.0);znak(s,2.1,4.85,5.6,.6)
    b=s.mat('#fff7e6',rough=.6,e=.06);g=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(g);g.location=(-1.0,.9,3.35);g.rotation_euler=(-.05,-.12,.08);L=[s.box((0,0,0),(4.3,.2,2.7),b,.06)];T=_mesh(s.line([(-2.1,-.13,1.3),(0,-.16,-.1),(2.1,-.13,1.3)],.045,s.mat('#c9b48a',rough=.7)));L+=[T,s.cyl((0,-.17,-.05),.42,.12,s.mat('#c8102e',rough=.25,coat=1),.03,RX,40),napis(s,'DEMISIA',(0,-.13,-.85),.62,s.mat('#23365e',rough=.6))]
    for o in L:o.parent=g
    kr=['#5a6f9c','#c8102e','#3b4a6b','#23b39a','#23365e','#8b5cf6','#7a88a8','#ffb52e','#41618f'];P_(s,[(-3.7+i*.72,(-.6 if i%2 else -1.15),kr[i],1.75,math.pi*.0-.5+rnd.uniform(-.1,.1)) for i in range(7)])
    [s.box((x,y,.28),(.62,.5,.5),s.mat('#c08a4f',rough=.8),.02) for x,y in((-3.3,-2.2),(-1.6,-2.4))];[s.box((x+a,y,.72),(.1,.34,.42),s.mat(c,rough=.5),.01,rot=(0,.15,0)) for x,y in((-3.3,-2.2),(-1.6,-2.4)) for a,c in((-.15,'#1f7ae0'),(.02,'#ffc04d'),(.18,'#49d9b4'))];s.point((-1,-2.4,4.8),42,(1,.9,.72),.5);s.point((2.6,-.4,4.6),26,(1,.88,.6),.4);kam_(s,na=(0,.4,2.6),l=32);kon(s,'dem')
if W=='slo': # 26 kociek s písmenami
    s=S('fakticka',**RS);studio(s,.9,1050);n=0
    for r,(t,zc) in enumerate((('NAJ',5.35),('KONKURENCIE',3.75),('SCHOPNEJŠÍCH',2.2))):
        d=(1.25,.8,.735)[r];v=d*.93;s.box((0,1.2,zc-v/2-.12),(len(t)*d+.35,1.0,.16),s.mat('#14233f',rough=.35,coat=.5),.03);s.box((0,.69,zc-v/2-.12),(len(t)*d+.35,.03,.06),s.mat('#ffc04d',e=1.8))
        for i,c in enumerate(t):x=(i-(len(t)-1)/2)*d;f=JAS[(i+r*2)%6];s.box((x,1.2,zc),(v,v*.8,v),s.mat(f,rough=.35,coat=.6,e=.14),.09,rot=(0,rnd.uniform(-.05,.05),0));napis(s,c,(x,1.2-v*.42,zc),v*.78,s.mat('#0e1730' if (i+r*2)%6 in(1,2) else '#ffffff',e=.3),h=.03);n+=1
    print('písmen',n);[s.cyl((q*4.35,1.4,.75),.09,1.5,s.mat('#8794a8',metal=.7),n=14) for q in(-1,1)];z=stupen(s,0,-.7,.35,'#5f8dff',1.2);recnisko(s,0,-1.1,z,1.0);osoba(s,(0,-.6,z),'#c8102e',2.0,0,False);P_(s,[(-3.7,-.9,'#1f7ae0',1.7),(-2.7,-1.4,'#ffb52e',1.2),(-1.9,-1.8,'#23b39a',1.6),(1.9,-1.8,'#8b5cf6',1.6),(2.8,-1.4,'#3b4a6b',1.7),(3.7,-.9,'#ff6a3c',1.6)]);s.point((0,-3.0,5.4),45,(1,.92,.78),.5);kam_(s,na=(0,.4,2.9),l=31);kon(s,'slo')
if W=='usu': # súd, váhy a smerovník
    s=S('fakticka',**RN);noc3(s);namestie3(s,4.6,5.4);b=s.mat('#f1ede2',rough=.6);t=s.mat('#5a6f9c',rough=.5);[s.box((0,4.4-i*.25,.12+i*.0+(.2*(3-i))/2),(8.0-i*.0,3.0-i*.0,.2*(3-i)+.05),b,.02) for i in range(3)];s.box((0,4.8,2.4),(7.0,2.0,3.6),s.mat('#d9d3c2',rough=.7),.02);[s.cyl((x,3.4,2.35),.25,3.5,b,.03,n=28) for x in(-3.1,-1.86,-.62,.62,1.86,3.1)];s.box((0,3.9,4.3),(7.6,2.4,.4),b,.03);stit(s,0,3.9,4.5,7.4,2.3,1.35,b);strecha(s,0,4.4,4.55,7.8,3.2,1.4,t,.08);znak(s,0,2.66,4.98,.42);[s.box((x,3.75,2.0),(.7,.05,2.4),s.mat('#ffca70',e=1.8)) for x in(-2.48,-1.24,0,1.24,2.48)];s.point((0,1.6,2.8),60,(1,.8,.45),.5)
    v=vaha(s);v.location=(-2.0,-.6,.05);v.scale=(2.5,)*3;dr=s.mat('#8d6238',rough=.45,coat=.4);s.cyl((2.1,-.5,2.0),.1,4.0,dr,n=16);s.sph((2.1,-.5,4.05),.17,zl_(s),n=16)
    for i,(c,q,rz) in enumerate((('#ffc04d',1,.12),('#5f8dff',-1,-.12),('#49d9b4',1,.1))):
        z=3.55-i*.68;o=s.poly([(-1.05*q,-.24),(.8*q,-.24),(1.15*q,0),(.8*q,.24),(-1.05*q,.24)][::q],-.06,.06,s.mat(c,rough=.4,coat=.5,e=.25),.01);o.rotation_euler=(M2,0,rz);o.location=(2.1+.25*q,-.65,z);otaz(s,2.1+.15*q,-.78,z,.42,'#0e1730',0)
    P_(s,[(-.6,-1.6,'#1f7ae0'),(.2,-1.9,'#ffb52e',1.15),(1.0,-1.8,'#c8102e',1.7,math.pi+.6),(3.5,-1.5,'#23b39a',1.7,math.pi+.5),(-3.7,-1.5,'#8b5cf6')],1.7,.05);s.point((0,-3.6,4.0),34,(1,.9,.72),.5);s.cam((0,-17,6.4),(0,.6,2.8),33,shift=(0,.0));kon(s,'usu',.5)
if W=='tla': # tlačiarenský stroj čísluje návrhy
    s=S('fakticka',**RS);stena(s);kv=s.mat('#aeb9cc',metal=.8,rough=.25);tm=s.mat('#24365c',rough=.35,coat=.6);[s.box((q*2.6,2.3,2.7),(.4,2.4,5.0),tm,.1) for q in(-1,1)];s.box((0,2.5,5.2),(5.6,2.2,.5),tm,.1);[s.cyl((0,2.2-a,z),.55,4.9,kv,.03,(0,M2,0),48) for a,z in((0,4.0),(.25,2.75))];[s.sph((q*2.62,1.05,4.6),.13,s.mat(c,e=2),n=14) for q,c in((-1,'#2dffa6'),(1,'#ffc04d'))];s.cyl((2.95,1.9,3.0),.75,.14,s.mat('#c8102e',rough=.35,coat=.6),.03,(0,M2,0),40);s.cyl((3.1,1.5,3.5),.08,.5,zl_(s),n=14,rot=(0,M2,0))
    pa=s.mat('#fbfaf2',rough=.7,e=.06);P=[(3.4,5.4),(2.7,4.75),(1.95,4.55),(1.6,4.0),(1.75,3.4),(1.45,2.9),(1.25,2.2),(.6,1.5),(-.3,1.25)];siet(s,[(q*1.7,y,z) for y,z in P for q in(-1,1)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(P)-1)],pa,True)
    s.box((0,-.9,.55),(8.6,1.7,.22),s.mat('#1b2744',rough=.4,coat=.5),.08);[s.cyl((x,-.9,.36),.16,1.6,kv,n=18,rot=RX) for x in np.linspace(-4,4,11)]
    for i,x in enumerate((-2.85,0,2.85)):zakon3(s,(x,-.95,2.0),.86,JAS[(0,1,2)[i]],'TLAČ %d'%(i+1),.36)
    P_(s,[(-3.7,-2.5,'#1f7ae0'),(-1.45,-2.7,'#ffb52e',1.5),(1.45,-2.7,'#c8102e',1.5),(3.7,-2.5,'#23b39a')],1.6);s.point((0,-3.6,4.6),40,(1,.92,.78),.5);s.point((0,.6,5.2),24,(1,.85,.55),.4);kam_(s,na=(0,.4,2.7),l=32);kon(s,'tla')
if W=='pri': # graf pod sklom so zámkom
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.3,.5,'#ff5a5a',2.9)
    for i,(h,c) in enumerate(((2.2,'#5f8dff'),(3.3,'#ffc04d'),(1.6,'#49d9b4'),(2.7,'#a98bff'))):s.box(((i-1.5)*1.05,1.4,z+h/2),(.8,.8,h),s.mat(c,rough=.35,coat=.6,e=.15),.06);napis(s,'?',((i-1.5)*1.05,.95,z+h-.45),.55,s.mat('#0e1730'),h=.02)
    g=s.mat('#bfe0ff',rough=.03,alpha=.13,coat=1);s.sph((0,1.3,z),2.75,g,(1,1,1.62),64);s.tor((0,1.3,z+.05),2.76,.07,zl_(s))
    X,Y,Z=0,-1.75,1.75;s.box((X,Y,Z),(1.9,.55,1.6),zl_(s),.16);s.line([(X-.6,Y,Z+.7),(X-.6,Y,Z+1.35),(X-.35,Y,Z+1.75),(X,Y,Z+1.88),(X+.35,Y,Z+1.75),(X+.6,Y,Z+1.35),(X+.6,Y,Z+.7)],.15,s.mat('#d5dbe3',metal=.9,rough=.18),typ='NURBS');s.cyl((X,Y-.3,Z+.12),.2,.06,s.mat('#1b2744'),0,RX,28);s.box((X,Y-.3,Z-.22),(.14,.06,.5),s.mat('#1b2744'),.02)
    for q in(-1,1):s.line([(q*(.9+j*.24),Y+.25+.02*j*j,Z-.2-.3*math.sin(j*.35)) for j in range(9)],.07,s.mat('#8794a8',metal=.8,rough=.3))
    for x,c in((-3.6,'#1f7ae0'),(3.6,'#c8102e')):osoba(s,(x,-.6,0),c,2.1,-x*.12,False);s.box((x*.88,-1.35,1.25),(.62,.05,.82),s.mat('#fbfcff',rough=.6,e=.1),.02,rot=(-.35,0,0))
    P_(s,[(-2.4,-2.6,'#ffb52e'),(2.4,-2.6,'#23b39a')],1.5);s.point((0,-4.0,4.4),40,(1,.9,.72),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'pri')
if W=='sse': # päť susedov, výška podľa počtu vyslovení
    s=S('fakticka',**RS);studio(s,.9,1050);N=[(2028,('#1f6fe0','#ffd23e'),0),(1992,('#f6f8fc','#d0202e'),1),(1000,('#f6f8fc','#d0202e'),0),(941,('#d0202e','#f6f8fc','#2f8d45'),0),(670,('#d0202e','#f6f8fc','#d0202e'),0)]
    for i,(n,F,cz) in enumerate(N):
        X=(i-2)*1.84;h=n/2028*3.7;c=JAS[i];s.box((X,.8,h/2),(1.5,1.5,h),s.mat(c,rough=.35,coat=.6,e=.12),.07);s.box((X,.02,.06),(1.6,.05,.1),s.mat(c,e=1.8));Z=vlaj(s,X-.62,.8,h,F,.86,2.1)
        if cz:o=s.poly([(0,-.43),(.62,0),(0,.43)],-.03,.03,s.mat('#1f4fc0',rough=.7,e=.1));o.rotation_euler=RX;o.location=(X-.62,.79,Z)
        s.an('t%d'%i,(X,.05,h*.5));s.an('d%d'%i,(X,-.7,0));s.an('h%d'%i,(X,.8,h+2.3))
    P_(s,[(-3.6,-2.0,'#1f7ae0'),(-2.6,-2.3,'#ffb52e',1.15),(2.4,-2.2,'#c8102e'),(3.4,-2.0,'#23b39a')],1.6);s.point((0,-3.0,5.6),45,(1,.92,.78),.5);kam_(s,na=(0,.4,2.6),l=32);kon(s,'sse')
if W in('vla','vla2'): # tri plechovky farieb a prázdna vlajka, vla2 = hotová vlajka po odpovedi
    s=S('fakticka',**RS);stena(s);s.cyl((-3.1,2.6,3.7),.09,7.4,s.mat('#d5dbe3',metal=.75,rough=.25),n=20);s.sph((-3.1,2.6,7.45),.2,zl_(s),n=20);s.box((.1,2.6,5.05),(6.2,.08,3.6),s.mat('#cfd8ea',rough=.8,e=.04),.03)
    if W=='vla':li=s.mat('#5f8dff',e=1.2);[s.line([(-2.9+i*.42,2.53,z),(-2.65+i*.42,2.53,z)],.03,li) for i in range(15) for z in(4.45,5.65)];[otaz(s,.1,2.5,z,.85,'#23365e',0) for z in(6.25,5.05,3.85)]
    else:[s.box((.1,2.54,z),(6.2,.05,1.2),s.mat(c,rough=.6,e=.12),.005) for z,c in((6.25,'#f7f9fd'),(5.05,'#0b4ea2'),(3.85,'#d8121f'))];znak(s,-1.55,2.42,5.05,.8)
    s.box((0,-.3,.75),(7.6,1.7,.16),s.mat('#8d6238',rough=.4,coat=.5),.04);[s.box((q*3.5,-.3,.35),(.2,1.5,.7),s.mat('#7a5230',rough=.4,coat=.5),.03) for q in(-1,1)]
    for x,c in((-2.4,'#d0202e'),(0,'#f6f8fc'),(2.4,'#1f4fc0')):
        m=s.mat(c,rough=.25,coat=.9,e=.1);s.cyl((x,-.3,1.55),.85,1.4,s.mat('#c9d3de',metal=.75,rough=.25),.03,n=56);s.cyl((x,-.3,1.5),.87,.8,m,0,n=56);s.cyl((x,-.3,2.26),.78,.06,m,n=56);s.tor((x,-.3,2.26),.83,.05,s.mat('#e8eef5',metal=.8,rough=.2));[s.cyl((x+a,-1.16,1.9-l/2),.09,l,m,.04,n=16) for a,l in((-.35,.5),(-.05,.85),(.3,.4))]
        q=spoj(s,[s.cyl((0,0,.9),.07,1.5,s.mat('#e0a85a',rough=.5),.03,n=16),s.box((0,0,.1),(.42,.14,.3),s.mat('#c9d3de',metal=.8,rough=.25),.02),s.box((0,0,-.2),(.42,.15,.35),m,.05)]);q.location=(x+.2,-.2,2.35);q.rotation_euler=(-.15,.35,0)
    osoba(s,(-3.9,-1.2,0),'#ff6a3c',2.0,-.6,False);osoba(s,(3.9,-1.2,0),'#23b39a',2.0,.6,False);P_(s,[(-1.6,-2.5,'#1f7ae0',1.6),(-.6,-2.7,'#ffb52e',1.15),(1.2,-2.5,'#8b5cf6',1.6)]);s.point((0,-3.4,4.8),44,(1,.92,.8),.5);kam_(s,na=(0,.4,2.9),l=31);kon(s,W)
if W=='spr': # prezident pred svietiacou mapou, poslanci v laviciach
    s=S('fakticka',**RS);stena(s);k=.86;m=s.mat('#1f4fc0',rough=.4,coat=.5,e=.35);hr=s.mat('#9cc0ff',e=2)
    for q in G['kraje']:
        for r in q['r']:
            p=[(x*k,y*k) for x,y in okraj(r,.03)];o=s.poly(p,-.05,.05,m,.006);o.rotation_euler=RX;o.location=(0,4.7,5.3);s.line([(x,4.6,5.3+y) for x,y in p],.018,hr,True)
    z=stupen(s,0,1.4,.8,'#ffc04d',2.0);recnisko(s,0,.7,z,1.7,'#ffc04d');osoba(s,(0,1.6,z),'#23365e',3.2,0,False);s.box((0,.65,z+2.03),(.95,.5,.05),s.mat('#fbfcff',rough=.6,e=.2),.01,rot=(.25,0,0));zastava(s,-4.0,2.4,3.5);zastava(s,2.6,2.4,3.5);la=s.mat('#7a5230',rough=.4,coat=.5)
    for r in range(3):y=-1.3-r*1.05;s.box((0,y+.5,.55),(8.8,.14,.65),la,.03);publikum(s,1,y,8+r%2,1.4,.98)
    s.point((0,-1.0,4.8),42,(1,.88,.64),.5);kam_(s,na=(0,.4,2.6),l=33);kon(s,'spr')
if W=='oby': # stôl komisie a tri doklady
    s=S('fakticka',**R,bg=(.006,.012,.03));izba(s,'#2f5591','#6d7c96');zas=s.mat('#e8edf6',rough=.7);mod=s.mat('#1f4fc0',rough=.6)
    for i,(x,c) in enumerate(((-2.85,'#ff8a6a'),(0,'#5f8dff'),(2.85,'#49d9b4'))):
        z=stupen(s,x,1.7,1.9,c,1.15)
        if i==0:s.box((x,1.7,z+.95),(1.35,.08,1.8),s.mat('#fff4dc',rough=.7,e=.08),.02);[s.box((x-.1*(j==4),1.65,z+1.35-j*.22),(1.0-.3*(j==4),.02,.06),s.mat('#a8926a')) for j in range(5)];s.cyl((x+.35,1.64,z+.3),.17,.04,s.mat('#c8102e',rough=.3,coat=1),.01,RX,28);s.box((x,1.65,z+1.66),(.9,.02,.12),s.mat('#c8102e'))
        elif i==1:s.box((x,1.7,z+.75),(2.1,.07,1.35),s.mat('#dbe9fb',rough=.35,coat=.6,e=.08),.08);s.box((x-.62,1.65,z+.72),(.6,.02,.78),s.mat('#9fb8dc'),.02);s.sph((x-.62,1.63,z+.85),.15,s.mat('#e8b893'),(1,.2,1.1),18);s.sph((x-.62,1.63,z+.52),.24,s.mat('#1f7ae0'),(1,.15,.7),18);[s.box((x+.35-.1*(j%2),1.65,z+1.0-j*.18),(1.0-.2*(j%2),.02,.07),s.mat('#5a78a8')) for j in range(4)];s.box((x,1.65,z+1.28),(1.9,.02,.12),mod);s.box((x+.6,1.64,z+.3),(.26,.02,.2),zl_(s),.02)
        else:obalka(s,(x,1.7,z+.8),RX,2.6,e=.08);s.box((x+.5,1.64,z+1.12),(.28,.02,.3),s.mat('#c8102e'),.01)
        s.point((x,.2,z+1.6),18,(1,.92,.8),.3);otaz(s,x,1.6,z+2.55,.9,c,1.4)
    s.box((0,-.6,.95),(7.6,1.1,.12),s.mat('#c08a4f',rough=.5,coat=.3),.03);s.box((0,-1.1,.5),(7.4,.08,.85),mod,.02);znak(s,0,-1.2,.5,.3);osoba(s,(-1.4,.1,0),'#f3f6fa',2.0,0,False);osoba(s,(1.4,.1,0),'#f3f6fa',2.0,0,False);[s.box((x,-.6,1.04),(.7,.5,.03),s.mat('#fbfcff',rough=.7),0,rot=(0,0,x*.1)) for x in(-2.6,-1.2,1.2)]
    P_(s,[(-2.2,-2.3,'#ff6a3c',1.75),(-3.2,-2.7,'#23b39a',1.7),(2.0,-2.4,'#8b5cf6',1.75),(3.0,-2.7,'#ffb52e',1.65)]);kam_(s,na=(0,.4,2.6),l=32);kon(s,'oby')
if W=='rat': # zmluva, pero a brána súhlasu
    s=S('fakticka',**RS);stena(s);z=stupen(s,0,1.4,.45,'#ffc04d',2.55);p=pergamen(s,(0,0,0),1.0);p.location=(0,1.5,z+2.55);p.scale=(2.35,)*3;p.rotation_euler=(-.06,0,0)
    q=spoj(s,[s.cyl((0,0,1.7),.2,2.7,s.mat('#1f4fc0',rough=.25,coat=1),.04,n=30),s.cyl((0,0,.28),.07,.36,s.mat('#d5dbe3',metal=.9,rough=.15),0,n=24,r2=.2),s.cyl((0,0,.42),.21,.12,zl_(s),.02,n=30),s.cyl((0,0,3.15),.21,.22,zl_(s),.04,n=30)]);q.location=(.55,1.0,z+1.2);q.rotation_euler=(.25,.62,0)
    zastava(s,-3.75,3.0,5.0);vlaj(s,3.0,3.0,0,('#1f49b8',),.98,5.0);h=s.mat('#ffd23e',e=1.6);[s.sph((3.0+.735+.3*math.sin(a),2.95,4.39+.3*math.cos(a)),.045,h,n=8) for a in np.linspace(0,2*math.pi,13)[:12]]
    s.sph((-2.9,.2,1.35),.95,s.mat('#1c56b8',rough=.25,coat=.9),n=56);li=s.mat('#8fc3ff',e=.7);[s.tor((-2.9,.2,1.35),.955,.01,li,(M2,0,a)) for a in np.linspace(0,math.pi,6)[:-1]];[s.tor((-2.9,.2,1.35+.95*math.sin(b)),.95*math.cos(b),.01,li) for b in(-.7,0,.7)];s.cyl((-2.9,.2,.2),.55,.4,s.mat('#7a5230',rough=.35,coat=.6),.05,n=40)
    s.cyl((2.95,.2,.9),.95,1.2,s.mat('#24365c',rough=.4,coat=.5),.06,n=48);s.cyl((2.95,.2,1.58),.8,.16,s.mat('#2dffa6',e=.9,rough=.3),.05,n=48);fajka(s,2.95,-.7,.95,1.5)
    P_(s,[(-1.6,-1.6,'#c8102e',1.75,math.pi-.2),(-.6,-1.9,'#3b4a6b'),(.4,-1.8,'#1f7ae0'),(1.5,-1.6,'#23b39a',1.75,math.pi+.2)],1.7);s.point((0,-2.6,5.0),44,(1,.9,.7),.5);kam_(s,na=(0,.4,2.7),l=32);kon(s,'rat')
if W=='sud': # 13 sudcov za oblúkovým stolom
    s=S('fakticka',**RS);stena(s);la=s.mat('#7a5230',rough=.35,coat=.6);
    def obl(r,z0,z1,m,d):s.poly([((r+d*g)*math.cos(t)*1.0,(r+d*g)*math.sin(t)*.72) for g,R_ in((1,range(41)),(-1,range(40,-1,-1))) for t in[math.pi*(1.06+.0)+(-math.pi*1.12)*j/40 for j in R_]],z0,z1,m,.01)
    obl(3.75,0,1.0,s.mat('#14233f',rough=.4,coat=.5),.75);n=0
    for i in range(13):a=math.pi*(1.03-1.06*i/12);x,y=3.95*math.cos(a),3.95*.72*math.sin(a)+.0;osoba(s,(x,y+.1,1.0),'#4a2470',2.05,-(math.pi/2-a)*-.35,False);s.tor((x,y+.1,1.0+1.32),.2,.06,s.mat('#ffc23a',rough=.5));n+=1
    print('sudcov',n);obl(3.05,.0,1.95,la,.1);obl(3.05,1.95,2.07,s.mat('#8d6238',rough=.35,coat=.6),.22);z=stupen(s,0,-.3,.3,'#a98bff',1.7);v=vaha(s);v.location=(0,-.2,z);v.scale=(2.4,)*3
    k=spoj(s,[s.cyl((0,0,0),.42,1.1,s.mat('#8a4a24',rough=.3,coat=.8),.08,(0,M2,0),36),s.cyl((0,0,0),.44,.16,zl_(s),.02,(0,M2,0),36),s.cyl((0,-1.1,0),.09,2.0,s.mat('#8a4a24',rough=.3,coat=.8),.03,RX,20)]);k.location=(2.5,-1.5,1.0);k.rotation_euler=(.35,0,-.9);s.cyl((2.5,-1.6,.2),.75,.35,s.mat('#5f3d22',rough=.35,coat=.6),.06,n=40)
    P_(s,[(-3.4,-2.0,'#1f7ae0'),(-2.5,-2.4,'#ffb52e',1.2),(-1.6,-2.1,'#23b39a')],1.65);s.point((0,-2.6,5.0),44,(1,.9,.72),.5);s.cam((0,-16.2,7.6),(0,.5,2.4),33,shift=(0,.0));kon(s,'sud')
if W=='svi': # šesť štátnych sviatkov, na troch sa pracuje
    s=S('fakticka',**RS);studio(s,.9,1050);D=[('JANUÁR','1'),('JÚL','5'),('AUGUST','29'),('SEPTEMBER','1'),('OKTÓBER','28'),('NOVEMBER','17')]
    for i,(m,d) in enumerate(D):
        r,c=divmod(i,3);x=(c-1)*2.95;y=3.0-r*3.7;h=2.1-r*1.8;s.box((x,y,h/2),(2.7,2.4,h),s.mat('#14233f',rough=.35,coat=.5),.06);f='#c8102e' if r==0 else '#1f7ae0';s.box((x,y-1.2,h-.04),(2.7,.03,.06),s.mat('#ff5a5a' if r==0 else '#5f8dff',e=1.8));list_kal(s,x,y+.35,h,f,m,d,1.85,.62)
        if r==0: # deň pokoja: lehátko a slnečník
            q=x+.72;s.box((q,y-.62,h+.3),(.4,.62,.05),s.mat('#ffc04d',rough=.6),.01,rot=(.35,0,0));osoba(s,(x-.75,y-.7,h),LUD[i*2],1.05,.3,False);s.cyl((q+.28,y-.5,h+.55),.022,1.1,s.mat('#f6f8fc'),n=8);s.cyl((q+.28,y-.5,h+1.15),.55,.28,s.mat(('#ff5a5a','#49d9b4','#ffc04d')[c],rough=.6),0,n=18,r2=.02)
        else: # pracovný deň: ľudia s prilbou, kufríkom, počítačom
            for a,cl in((-.75,'#ff8a1c'),(.7,'#3b4a6b')):osoba(s,(x+a,y-.7,h),cl,1.15,0,False)
            s.sph((x-.75,y-.7,h+.98),.19,s.mat('#ffd23e',rough=.3,coat=.6),(1,1,.7),18);s.cyl((x-.75,y-.72,h+.93),.23,.03,s.mat('#ffd23e',rough=.3,coat=.6),n=20);s.box((x+1.05,y-.75,h+.3),(.3,.12,.24),s.mat('#8a5a34',rough=.45),.02)
        s.an('d%d'%i,(x,y-1.25,h*.5))
    s.point((0,-4.4,5.2),44,(1,.92,.8),.5);s.cam((0,-16.4,8.8),(0,.3,1.75),35,shift=(0,.0));kon(s,'svi')
# ---------- príspevky (1080 × 1350)
if W=='prv1': # osemnástka a schránka
    s=S('fakticka',**PS);stena(s)
    for x,t,c in((-1.05,'1','#ffc04d'),(1.05,'8','#ff6fa5')):napis(s,t,(x,1.8,3.25),3.1,s.mat(c,rough=.2,coat=1,e=.35),h=.32)
    for i,(x,z,c) in enumerate(((-3.3,4.6,'#5f8dff'),(-2.7,5.3,'#ff6a3c'),(3.2,4.7,'#49d9b4'),(2.7,5.4,'#8b5cf6'),(-3.7,3.6,'#ffc04d'),(3.75,3.7,'#c8102e'))):s.sph((x,1.4,z),.42,s.mat(c,rough=.15,coat=1,e=.12),(1,1,1.18),28);s.line([(x,1.4,z-.5),(x+.08,1.35,z-1.2),(x-.03,1.3,z-1.9)],.012,s.mat('#d5dbe3'),typ='NURBS')
    konfety(s,46,1.0,3.0,7.2,4.2);z=stupen(s,0,-.4,.25,'#5f8dff',1.15);schranka(s,0,-.4,z,1.3,1.0,1.35,'#e9f2ff',.06,.07);[obalka(s,(rnd.uniform(-.3,.3),-.4+rnd.uniform(-.2,.2),z+.14+i*.07),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),.9,e=.1) for i in range(8)];obalka(s,(0,-.4,z+1.62),RX,1.1,e=.2);znak(s,0,-.93,z+.7,.2)
    for x,y,c in((-1.5,-.7,'#ff6a3c'),(-2.4,-1.0,'#1f7ae0'),(-3.3,-1.3,'#e0457b'),(1.5,-.7,'#23b39a'),(2.4,-1.0,'#ffb52e'),(3.3,-1.3,'#8b5cf6')):osoba(s,(x,y,0),c,1.85,-.5 if x<0 else .5,False);s.box((x,y+.32,.98),(.42,.22,.5),s.mat('#26364a' if c!='#1f7ae0' else '#c8102e',rough=.6),.07)
    s.point((0,-2.4,4),40,(1,.9,.72),.5);kp(s,na=(0,.4,2.2));kon(s,'prv1')
if W=='prv2': # dátum narodenia rozhoduje
    s=S('fakticka',**PS);stena(s);listd(s,-1.6,1.6,.35,'#c8102e','SEPTEMBER','30','2005',3.0);s.cyl((-1.6,1.6,.17),2.1,.34,s.mat('#14233f',rough=.35,coat=.5),.05,n=70);s.tor((-1.6,1.6,.34),2.05,.03,s.mat('#ffc04d',e=1.8));s.an('k',(-1.6,1.4,4.1))
    z=s.mat('#2dffa6',e=1.7);A=[(.45,1.0,2.3),(1.2,.6,2.75),(2.1,.3,2.6),(2.75,.1,2.05)];s.line(A,.07,z,typ='NURBS');q=s.cyl(A[-1],.22,.5,z,n=20,r2=.005);q.rotation_euler=(Vector(A[-1])-Vector(A[-2])).to_track_quat('Z','Y').to_euler();schranka(s,3.0,-.3,.05,1.15,.95,1.25,'#e9f2ff',.06,.07);obalka(s,(3.0,-.3,1.5),RX,1.0,e=.2);[obalka(s,(3.0+rnd.uniform(-.25,.25),-.3+rnd.uniform(-.2,.2),.2+i*.07),(0,0,rnd.uniform(-1,1)),.85,e=.1) for i in range(7)]
    for i,(x,y) in enumerate(((1.9,-.9),(1.05,-1.15),(.2,-1.35),(-.65,-1.5),(-1.5,-1.6),(-2.35,-1.65),(-3.2,-1.6))):osoba(s,(x,y,0),LUD[i],1.65,-1.2,False);s.box((x-.24,y+.1,.88),(.24,.36,.44),s.mat(('#26364a','#c8102e','#1f7ae0')[i%3],rough=.6),.06)
    s.point((-1,-2.4,4),38,(1,.9,.72),.5);kp(s,na=(0,.4,1.9));kon(s,'prv2')
def mesto_n(s,k=1.15,L=((-3.9,2.4,.3),(-2.6,3.3,.15),(2.6,3.3,-.15),(3.9,2.4,-.3),(-1.3,3.9,.05),(1.3,3.9,-.05))):
    P=domy(s)
    for i,(x,y,r) in enumerate(L):s.copy(P[i%4],(x,y,.05),(0,0,r),(k*1.15,)*3);s.point((x,y-1.1,.7),12,(1,.62,.25),.12)
if W=='nud1': # veľký maják nad mestom v búrke
    s=S('fakticka',**PN);noc3(s,e=520,L=300);namestie3(s,4.6,5.2);mesto_n(s);cr=s.mat('#ff3b3b',rough=.1,coat=1,e=1.3);s.cyl((0,.9,.35),1.35,.7,s.mat('#26364a',rough=.35,coat=.6),.08,n=60);s.cyl((0,.9,.78),1.12,.2,s.mat('#d5dbe3',metal=.8,rough=.25),.03,n=60);s.cyl((0,.9,1.7),.95,1.6,cr,.06,n=60);s.sph((0,.9,2.5),.95,cr,(1,1,.62),44);s.cyl((0,.9,1.7),.4,1.3,s.mat('#fff0c0',e=5),n=30)
    for a in(-.42,-.02,.42,math.pi-.42,math.pi+.02,math.pi+.42):s.line([(1.35*math.cos(a),.7,1.9+1.35*math.sin(a)),(2.35*math.cos(a),.6,1.9+2.35*math.sin(a))],.06,s.mat('#ff6a5a',e=2.4))
    s.point((0,-1.0,2.2),70,(1,.25,.2),.5);[s.sph((x,7.4+(i%3)*.4,z),r,s.mat('#5a6f94',rough=.95,e=.05),(1.5,.8,.85),20) for i,(x,z,r) in enumerate(((-3.3,6.9,.95),(-2.2,7.3,1.15),(-1.0,6.95,.9),(1.4,7.2,1.0),(2.5,7.45,1.2),(3.6,7.0,.95)))]
    for X in(-2.3,2.6):o=s.poly([(0,0),(.32,0),(.12,-.62),(.36,-.62),(-.18,-1.6),(0,-.85),(-.22,-.85)][::-1],-.03,.03,s.mat('#ffe27a',e=3));o.rotation_euler=RX;o.location=(X,6.4,6.3)
    P_(s,[(-2.6,-1.4,'#1f7ae0'),(-1.8,-1.7,'#ffb52e',1.15),(1.8,-1.6,'#c8102e'),(2.7,-1.3,'#23b39a')],1.6,.05);kp(s,na=(0,.4,2.5),l=42);kon(s,'nud1',.6)
if W=='nud2': # 90 dní = 90 políčok
    s=S('fakticka',**PS);stena(s);s.box((0,1.7,2.95),(7.7,.16,4.6),s.mat('#fbfcff',rough=.6),.05);n=0
    for i in range(90):
        c,r=i%15,i//15;m=JAS[(1,0,2)[i//30]];s.box((-3.38+c*.483,1.58,4.85-r*.735),(.41,.08,.6),s.mat(m,rough=.4,coat=.5,e=.28),.05);n+=1
    print('dní',n);[s.tor((x,1.6,5.35),.14,.035,s.mat('#8a98a5',metal=.8),(0,M2,0)) for x in(-2.4,0,2.4)];P_(s,[(-3.3,-.6,'#1f7ae0'),(-2.4,-.9,'#3b4a6b'),(-1.4,-.7,'#c8102e'),(1.4,-.8,'#23b39a'),(2.4,-.9,'#ffb52e',1.2),(3.3,-.6,'#8b5cf6')],1.7);s.point((0,-2.4,4),38,(1,.92,.8),.5);kp(s,na=(0,.4,2.1));kon(s,'nud2')
def bubl(s,x,y,z,w,h,c,e=.25):
    m=s.mat(c,rough=.35,coat=.6,e=e);s.box((x,y,z),(w,.2,h),m,.2);q=s.poly([(-.28*w,0),(.06*w,0),(-.3*w,-.42*h)],-.09,.09,m);q.rotation_euler=RX;q.location=(x,y,z-h*.46)
if W=='dak1': # rečník a bublina s otáznikom
    s=S('fakticka',**PS);stena(s);bubl(s,1.0,1.9,4.35,4.6,2.0,'#ffc04d',.3);otaz(s,1.0,1.72,4.35,1.7,'#1b2744',0);z=stupen(s,-1.5,1.3,.4,'#5f8dff',1.7);recnisko(s,-1.5,.75,z,1.45);osoba(s,(-1.5,1.4,z),'#c8102e',2.75,-.1,False);zastava(s,-3.7,3.6,4.8);publikum(s,2,-1.2,8,1.4,.95,1.0);s.point((0,-1.6,4.4),38,(1,.9,.7),.5);kp(s,na=(0,.4,2.1));kon(s,'dak1')
if W=='dak2': # šesť z desiatich
    s=S('fakticka',**PS);studio(s,.9,900)
    for i in range(10):
        r,c=divmod(i,5);x=(c-2)*1.62;y=2.4-r*3.0;h=1.75-r*1.6;g=i<6;s.box((x,y,h/2),(1.45,1.7,h),s.mat('#14233f',rough=.35,coat=.5),.05);s.box((x,y-.86,h-.04),(1.45,.03,.05),s.mat('#ffc04d' if g else '#3a4a6e',e=1.8 if g else .3));osoba(s,(x,y,h),LUD[i%7] if g else OBL[(i*2)%6],1.6,0,False);bubl(s,x+.1,y+.1,h+2.05,1.2,.62,'#ffc04d' if g else '#3b4a6b',.45 if g else 0);g and [s.box((x+.1,y-.01,h+2.15-j*.2),(.8-.25*j,.03,.09),s.mat('#1b2744')) for j in(0,1)]
    s.point((0,-3.0,4.2),36,(1,.92,.8),.5);s.cam((0,-13.6,6.6),(0,.2,1.55),43,shift=(0,.0));kon(s,'dak2')
if W=='zre1': # žrebovací bubon
    s=S('fakticka',**PS);stena(s);X,Y,Z=0,1.4,3.05;s.sph((X,Y,Z),1.95,s.mat('#cfe6ff',rough=.03,alpha=.13,coat=1),n=64);[s.tor((X,Y,Z),1.97,.045,zl_(s),(M2,0,a)) for a in(0,1.05,2.1)];s.tor((X,Y,Z),1.97,.045,zl_(s))
    for i in range(20):
        a=i*2.4;r=1.35*math.sqrt((i+.5)/20);x=X+r*math.cos(a);z=Z-.35+r*.85*math.sin(a);y=Y-.75+.35*math.sin(i*1.9);s.sph((x,y,z),.33,s.mat(JAS[i%6],rough=.25,coat=.9,e=.15),n=26);s.cyl((x,y-.3,z),.19,.04,s.mat('#ffffff',rough=.5),0,RX,24);napis(s,str(i+1),(x,y-.33,z),.23,s.mat('#14181f'),h=.005)
    [s.box((q*2.15,Y,1.6),(.2,.4,3.2),s.mat('#7a5230',rough=.35,coat=.6),.04) for q in(-1,1)];s.box((0,Y,.12),(5.2,1.9,.24),s.mat('#7a5230',rough=.35,coat=.6),.05);[s.cyl((q*2.1,Y,Z),.12,.5,zl_(s),0,(0,M2,0),20) for q in(-1,1)];s.box((2.5,Y,Z-.45),(.1,.12,1.0),zl_(s),.03);s.sph((2.5,Y-.15,Z-.98),.16,s.mat('#c8102e',rough=.3,coat=1),n=18)
    s.sph((0,-.75,.95),.42,s.mat('#ffc04d',rough=.25,coat=.9,e=.3),n=30);s.cyl((0,-.75,.27),.5,.54,s.mat('#24365c',rough=.4,coat=.5),.04,n=36);otaz(s,0,-1.19,.95,.5,'#1b2744',0);osoba(s,(3.45,.4,0),'#23365e',2.3,.35,False);osoba(s,(-3.3,.3,0),'#f3f6fa',2.2,-.35,False);P_(s,[(-2.6,-1.5,'#1f7ae0'),(-1.7,-1.8,'#c8102e'),(1.7,-1.8,'#23b39a'),(2.6,-1.5,'#ffb52e')],1.55);s.point((0,-2.2,4),40,(1,.92,.78),.5);kp(s,na=(0,.4,2.1));kon(s,'zre1')
if W=='zre2': # hlasovacie lístky s vyžrebovanými číslami
    s=S('fakticka',**PS);stena(s)
    for i,(x,n) in enumerate(((-3.0,'1'),(-1.0,'2'),(1.0,'3'),(3.0,'4'))):
        c=JAS[(1,0,2,3)[i]];z=stupen(s,x,1.5,.4+.0*i,c,.98);s.box((x,1.5,z+1.65),(1.62,.09,3.1),s.mat('#fbfcff',rough=.6,e=.05),.02);s.box((x,1.43,z+2.65),(1.2,.05,.86),s.mat(c,rough=.4,coat=.5,e=.25),.06);napis(s,n,(x,1.38,z+2.65),.8,s.mat('#0e1730'),h=.02);[(s.box((x-.52,1.44,z+1.95-j*.24),(.12,.02,.12),s.mat('#c8102e')),s.box((x+.12-.06*(j%3),1.44,z+1.95-j*.24),(.95-.12*(j%3),.02,.07),s.mat('#8d9dbd'))) for j in range(8)]
    P_(s,[(-3.3,-.9,'#1f7ae0'),(-2.3,-1.2,'#ff6a3c'),(-1.2,-1.0,'#23b39a'),(.1,-1.3,'#ffb52e',1.15),(1.2,-1.0,'#8b5cf6'),(2.3,-1.2,'#3b4a6b'),(3.3,-.9,'#c8102e')],1.65);s.point((0,-2.4,4),40,(1,.92,.8),.5);kp(s,na=(0,.4,1.9));kon(s,'zre2')
if W=='ust1': # ústava na podstavci
    s=S('fakticka',**PS);stena(s);[s.cyl((0,1.2,.15+i*.25),2.4-i*.45,.3,s.mat(('#14233f','#1a2d52','#24365c')[i],rough=.35,coat=.5),.05,n=80) for i in range(3)];s.tor((0,1.2,.8),1.47,.03,s.mat('#ffc04d',e=2));kniha(s,(0,1.35,2.35),2.05,(1.25,0,0));s.box((0,1.75,1.3),(1.8,.4,1.1),s.mat('#7a5230',rough=.35,coat=.6),.04);[s.line([(1.95*math.cos(a),2.2,2.6+1.95*math.sin(a)),((2.75 if i%2 else 2.45)*math.cos(a),2.2,2.6+(2.75 if i%2 else 2.45)*math.sin(a))],.04,s.mat('#ffc04d',e=1.7)) for i,a in enumerate(np.linspace(.05,math.pi-.05,13))]
    zastava(s,-3.6,2.6,4.4);zastava(s,2.75,2.6,4.4);P_(s,[(-3.1,-.6,'#1f7ae0'),(-2.2,-1.1,'#c8102e'),(-1.3,-1.5,'#ffb52e',1.15),(1.3,-1.5,'#23b39a'),(2.2,-1.1,'#8b5cf6'),(3.1,-.6,'#3b4a6b')],1.65);s.point((0,-1.8,4.2),44,(1,.88,.62),.5);kp(s,na=(0,.4,2.0));kon(s,'ust1')
if W=='ust2': # dva dátumy
    s=S('fakticka',**PS);stena(s)
    for x,m,c,n,v in((-1.95,'SEPTEMBER','#c8102e','s',2.35),(1.95,'OKTÓBER','#1f4fc0','o',2.35)):z=stupen(s,x,1.5,.4,'#ffc04d' if x<0 else '#5f8dff',1.75);listd(s,x,1.5,z,c,m,'1','1992',v);s.an(n,(x,1.4,z-.0));s.point((x,-.4,3.4),20,(1,.92,.8),.3)
    z=s.mat('#2dffa6',e=1.6);s.line([(-.75,.7,1.9),(0,.4,2.25),(.65,.6,1.95)],.06,z,typ='NURBS');q=s.cyl((.72,.62,1.9),.18,.4,z,n=20,r2=.005);q.rotation_euler=(Vector((.72,.62,1.9))-Vector((.3,.5,2.15))).to_track_quat('Z','Y').to_euler();P_(s,[(-3.4,-.8,'#1f7ae0'),(-2.5,-1.1,'#3b4a6b'),(-1.5,-1.3,'#5a6f9c'),(0,-1.4,'#ffb52e',1.15),(1.5,-1.3,'#23b39a'),(2.5,-1.1,'#8b5cf6'),(3.4,-.8,'#c8102e')],1.6);kp(s,na=(0,.4,1.7));kon(s,'ust2')
if W=='pzk1': # poslanci s lupou nad úradom
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);u=urad(s,'#f1ede2','#24365c',2.1);u.location=(.5,2.2,.05);u.scale=(1.95,1.7,1.9);s.point((.5,-.2,2.2),45,(1,.82,.5),.5);lupa(s,-1.05,-.2,2.55,1.5,.6);osoba(s,(-2.75,-.6,.05),'#c8102e',2.3,-.7,False);osoba(s,(-3.6,.0,.05),'#1f7ae0',2.2,-.8,False);s.box((3.2,-.5,.5),(1.3,.9,.9),s.mat('#c08a4f',rough=.7),.03);[s.box((2.75+j*.18,-.5,1.05),(.13,.65,.42),s.mat(JAS[j%6],rough=.5),.01) for j in range(6)];osoba(s,(2.3,-1.4,.05),'#23b39a',1.9,.3,False);osoba(s,(1.0,-1.6,.05),'#ffb52e',1.7,.2,False);kp(s,na=(0,.4,2.1));kon(s,'pzk1',.5)
if W=='pzk2': # poverenie, podklady, zistenie
    s=S('fakticka',**PS);studio(s,.9,900);C=('#ffc04d','#5f8dff','#49d9b4')
    for i,c in enumerate(C):
        x=(i-1)*2.75;z=stupen(s,x,1.3,.45,c,1.22);s.an('d%d'%i,(x,.0,0))
        if i==0:zakon3(s,(x,1.4,z+1.35),.85,'#c97a12','POVERENIE',.25)
        elif i==1:
            zlozka=import_module('januar-5-fakticka').zlozka;f=[zlozka(s,q) for q in JAS];[s.copy(f[j%6],(x+rnd.uniform(-.06,.06),1.35,z+.07+j*.115),(0,0,rnd.uniform(-.12,.12)),(1.05,)*3) for j in range(17)]
        else:s.box((x,1.45,z+1.2),(1.75,.12,2.3),s.mat('#fbfaf2',rough=.65),.04);[fajka(s,x-.5,1.33,z+1.95-j*.5,.55,'#12b87a',.6) for j in range(4)];[s.box((x+.25,1.36,z+1.95-j*.5),(.85,.03,.09),s.mat('#9aabcc')) for j in range(4)];lupa(s,x+.55,.75,z+.75,.62)
        s.point((x,-.6,3.2),16,(1,.92,.8),.3)
    P_(s,[(-3.6,-.9,'#1f7ae0'),(-2.2,-1.2,'#c8102e'),(-.6,-1.2,'#3b4a6b'),(.7,-1.2,'#23b39a'),(2.1,-1.2,'#8b5cf6'),(3.5,-.9,'#ffb52e')],1.6);kp(s,na=(0,.4,1.6));kon(s,'pzk2')
if W=='vej1': # radnica so zástavami
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);b=s.mat('#f3e3c0',rough=.7);o=s.mat('#ffca70',e=2.2);s.box((0,3.6,1.6),(5.6,1.8,3.2),b,.03);strecha(s,0,3.6,3.2,5.9,2.3,1.1,s.mat('#9c3d2c',rough=.7),.08);s.box((0,3.3,3.1),(1.5,1.5,6.0),b,.03);s.cyl((0,3.3,6.9),1.05,1.7,s.mat('#3f7a6a',rough=.45),0,(0,0,math.pi/4),4,.03);hodiny(s,(0,2.5,5.1),.5,6,0);[s.box((x,2.68,z),(.5,.05,.72),o,.02) for x in(-2.2,-1.35,1.35,2.2) for z in(.95,2.3)];s.box((0,2.52,.75),(.8,.06,1.5),s.mat('#5a3a22',rough=.5),.02)
    for x in(-3.0,-1.15,.75):zastava(s,x-.05,1.0,4.3)
    s.point((0,-.3,3),60,(1,.85,.58),.6);P_(s,[(-3.3,-1.2,'#1f7ae0'),(-2.4,-1.6,'#ffb52e',1.15),(-.6,-1.6,'#c8102e'),(.9,-1.5,'#23b39a'),(2.5,-1.5,'#8b5cf6'),(3.4,-1.2,'#3b4a6b')],1.55,.05);kp(s,na=(0,.4,2.5),l=41);kon(s,'vej1',.5)
if W=='vej2': # od 18.00 deň vopred do 8.00 deň potom
    s=S('fakticka',**PS);stena(s)
    for x,h,c,n in((-2.55,18,'#a98bff','a'),(2.55,8,'#ffc04d','b')):hodiny(s,(x,1.9,2.9),1.25,h%12,0,c);s.cyl((x,1.9,.75),.09,1.5,s.mat('#7a5230',rough=.4),n=14);s.cyl((x,1.9,.12),.95,.24,s.mat('#14233f',rough=.35,coat=.5),.04,n=50);s.an(n,(x,1.7,1.45))
    s.sph((-3.4,2.2,5.0),.42,s.mat('#fff3cf',e=1.3),n=30);s.sph((-3.2,1.85,5.12),.37,s.mat('#16264a',rough=.9),n=30);s.sph((3.35,2.2,5.0),.42,s.mat('#ffc23a',e=2.2),n=30);[s.cyl((3.35+.66*math.cos(a),2.2,5.0+.66*math.sin(a)),.04,.2,s.mat('#ffc23a',e=2.2),0,(0,M2-a,0),8) for a in np.linspace(0,2*math.pi,11)[:10]]
    vlaj(s,-.75,1.6,0,('#f6f8fc','#1f4fc0','#d0202e'),1.15,5.0);znak(s,-.1,1.5,4.32,.36);P_(s,[(-1.5,-.8,'#1f7ae0'),(-.5,-1.1,'#ffb52e',1.15),(.5,-.9,'#c8102e'),(1.4,-1.0,'#23b39a')],1.65);s.point((0,-1.6,4.0),40,(1,.9,.72),.5);kp(s,na=(0,.4,2.0));kon(s,'vej2')
if W=='pra1': # tri dokumenty rôznej veľkosti
    s=S('fakticka',**PS);stena(s)
    for x,k,c,t,v in((-2.35,1.5,'#c8102e','ZÁKON',.4),(.75,1.15,'#1f4fc0','NARIADENIE',.28),(3.05,.88,'#1f8f6d','VYHLÁŠKA',.31)):z=stupen(s,x,1.6,.3,c,.95*k+.1);zakon3(s,(x,1.6,z+1.5*k),k,c,t,v)
    P_(s,[(-3.4,-.9,'#1f7ae0'),(-2.3,-1.2,'#3b4a6b'),(-1.2,-1.0,'#ffb52e',1.2),(.2,-1.2,'#23b39a'),(1.5,-1.0,'#8b5cf6'),(2.7,-1.2,'#c8102e'),(3.6,-.9,'#5a6f9c')],1.6);otaz(s,.75,1.5,4.75,.9);otaz(s,3.05,1.5,3.85,.75);s.point((0,-2.0,4),42,(1,.92,.8),.5);kp(s,na=(0,.4,1.95));kon(s,'pra1')
if W=='pra2': # trojstupňová pyramída
    s=S('fakticka',**PS);stena(s);T=[(8.4,.0,1.35,'#1f8f6d'),(5.9,1.35,1.35,'#1f4fc0'),(3.6,2.7,1.5,'#c8102e')]
    for i,(w,z,h,c) in enumerate(T):s.box((0,1.7+i*.35,z+h/2),(w,2.6-i*.5,h),s.mat(c,rough=.4,coat=.5,e=.12),.08);s.box((0,1.7+i*.35-(2.6-i*.5)/2,z+h-.04),(w,.04,.06),s.mat('#ffffff',e=1.2));s.an('p%d'%i,(0,1.7+i*.35-(2.6-i*.5)/2,z+h/2))
    p=parlament(s);p.location=(0,2.4,4.2);p.scale=(.62,.55,.75);s.point((0,.8,5.2),16,(1,.8,.5),.3)
    for x in(-2.45,2.45):v=urad(s,'#f6e6c8','#24365c',1.0);v.location=(x,1.55,2.7);v.scale=(.72,.7,.72)
    for x in(-3.6,3.6):v=urad(s,'#dff3ea','#1f5a4a',1.0);v.location=(x,1.2,1.35);v.scale=(.72,.7,.72)
    P_(s,[(-3.0,-1.0,'#1f7ae0'),(-1.9,-1.3,'#ffb52e'),(1.9,-1.3,'#23b39a'),(3.0,-1.0,'#c8102e')],1.45);s.point((0,-2.6,4.4),42,(1,.92,.8),.5);kp(s,na=(0,.4,2.4),l=42);kon(s,'pra2')
if W=='cen1': # mikrofóny a rozpadnutá pečiatka zákazu
    s=S('fakticka',**PS);stena(s);bu=[(-2.9,3.6,'#5f8dff',1.7),(2.9,3.9,'#49d9b4',1.7),(0,4.75,'#ffc04d',2.1)]
    for x,z,c,w in bu:bubl(s,x,1.9,z,w,w*.55,c,.3);[s.box((x-.08*j*w/2,1.76,z+.2*w/2-j*.17*w/2),(w*(.7-.12*j),.03,.08),s.mat('#1b2744')) for j in range(3)]
    for x,k,c in((-1.25,1.05,'#5f8dff'),(0,1.35,'#ffc04d'),(1.25,1.05,'#49d9b4')):mikro(s,x,.5,0,k,c)
    kv=s.mat('#d5dbe3',metal=.9,rough=.2);dr=s.mat('#c8102e',rough=.3,coat=.8) # zlomené nožnice cenzora
    for q in(-1,1):o=s.poly([(0,0),(.22,.12),(.12,1.25),(0,1.45)][::1],-.04,.04,kv);o.rotation_euler=(0,0,q*.55);o.location=(2.85+q*.5,-1.25,.08);s.tor((2.85+q*.55-q*.1,-1.65,.12),.24,.07,dr)
    P_(s,[(-3.4,-.7,'#1f7ae0'),(-2.5,-1.2,'#c8102e'),(-1.5,-1.5,'#23b39a'),(-.4,-1.6,'#ffb52e',1.15),(.7,-1.5,'#8b5cf6')],1.65);s.point((0,-1.8,4),42,(1,.9,.7),.5);kp(s,na=(0,.4,2.1));kon(s,'cen1')
if W=='cen2': # stránka ústavy s tromi slovami
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.6,.4,'#ffc04d',3.0);s.box((0,1.75,z+2.35),(5.9,.3,4.5),s.mat('#1f3f9c',rough=.35,coat=.6),.06);s.box((0,1.58,z+2.35),(5.5,.14,4.2),s.mat('#fbf4e2',rough=.7,e=.05),.03);[s.box((0,1.5,z+4.05-j*.22),(4.6-.9*j,.02,.07),s.mat('#b9ab88')) for j in range(2)]
    for j,(t,c) in enumerate((('Cenzúra','#c8102e'),('sa','#1b2744'),('zakazuje.','#1b2744'))):napis(s,t,(0,1.44,z+3.2-j*.93),1.08,s.mat(c,rough=.4,e=.08),h=.05)
    [s.box((0,1.5,z+.6-j*.2),(4.4-1.3*j,.02,.07),s.mat('#b9ab88')) for j in range(2)];P_(s,[(-3.4,-.6,'#1f7ae0'),(-2.4,-1.0,'#3b4a6b'),(-1.2,-1.3,'#ffb52e',1.15),(1.2,-1.3,'#23b39a'),(2.4,-1.0,'#c8102e'),(3.4,-.6,'#8b5cf6')],1.6);s.point((0,-2.0,4.2),44,(1,.92,.78),.5);kp(s,na=(0,.4,2.2));kon(s,'cen2')
if W=='web1': # notebook s návrhom zákona
    s=S('fakticka',**PN);noc3(s,L=360);namestie3(s,4.6,5.2);kv=s.mat('#aeb9cc',metal=.8,rough=.25);s.box((0,2.2,3.0),(6.2,.2,4.1),kv,.08);s.box((0,2.08,3.0),(5.8,.04,3.7),s.mat('#0e1c3e',e=.8,rough=.3));s.box((0,.9,.75),(6.6,2.6,.22),kv,.08,rot=(.08,0,0));[s.box((-2.6+i*.4,1.35-j*.36,.89-.03*j),(.32,.28,.05),s.mat('#26364a',rough=.5),.02,rot=(.08,0,0)) for i in range(14) for j in range(4)]
    s.box((0,2.02,4.55),(5.6,.03,.32),s.mat('#e9f2ff',e=.5));[s.sph((-2.6+i*.22,1.99,4.55),.06,s.mat(c,e=1),(1,.4,1),12) for i,c in enumerate(('#ff5a5a','#ffc04d','#49d9b4'))];zakon3(s,(-1.2,1.95,2.75),1.08,'#1f4fc0','NÁVRH ZÁKONA',.22,(0,0,0));[s.box((1.55,2.02,3.75-j*.5),(1.9,.04,.34),s.mat(('#5f8dff','#3b4f8a','#3b4f8a','#ffc04d')[j],e=.7),.05) for j in range(4)];s.point((0,.0,3.4),40,(.7,.82,1),.6)
    P_(s,[(-3.4,-1.0,'#1f7ae0'),(-2.4,-1.4,'#c8102e'),(-1.4,-1.2,'#23b39a'),(.0,-1.6,'#ffb52e',1.15),(1.3,-1.3,'#8b5cf6'),(2.3,-1.5,'#3b4a6b'),(3.4,-1.0,'#ff6a3c')],1.55,.05);kp(s,na=(0,.4,2.3),l=42);kon(s,'web1',.5)
if W=='web2': # pätnásť kociek k parlamentu
    s=S('fakticka',**PN);noc3(s,L=360,f=lambda x,y:max(0,y-9)**1.3*.3+.03*math.sin(x)*math.cos(y));p=parlament(s);p.location=(0,6.6,.0);p.scale=(1.35,1.1,1.35);s.point((0,4.6,1.8),50,(1,.78,.42),.5);s.an('p',(0,5.4,4.2));n=0
    for i in range(15):r=i//5;c=i%5 if r%2==0 else 4-i%5;x=(c-2)*1.62;y=-1.9+r*2.25;s.box((x,y,.3),(1.28,1.28,.56),s.mat(JAS[(1,0,2)[r]],rough=.75,coat=.05,e=.2),.12);napis(s,str(15-i),(x,y-.02,.64),.82,s.mat('#0e1730' if r!=1 else '#ffffff',rough=.9,e=.35 if r==1 else .02),(-.0,0,0),.03);n+=1
    print('dní',n);osoba(s,(-3.3,-3.3,0),'#c8102e',1.5,-.3,False);sp=spis(s,'#5f8dff');s.copy(sp,(-2.75,-3.5,.8),(-.2,0,.2),(.75,)*3);s.point((0,-3.4,4.2),40,(1,.92,.8),.5);s.cam((0,-13.2,7.8),(0,1.4,1.2),41,shift=(0,.0));kon(s,'web2',.5)
if W=='mnu1': # úrad, z ktorého vychádzajú návrhy po páse
    s=S('fakticka',**PS);stena(s);u=urad(s,'#e9edf6','#24365c',2.0);u.location=(-1.6,2.8,.0);u.scale=(1.75,1.5,1.95);s.point((-1.6,.6,2.2),36,(1,.8,.48),.4);kv=s.mat('#8794a8',metal=.75,rough=.3);P=[(-1.6,1.6),(-1.0,.5),(.4,-.1),(2.2,-.35),(4.2,-.4)];s.line([(x,y,.55) for x,y in P],.0,kv)
    for i in range(16):t=i/15;x=-2.6+6.6*t;y=.55-.75*t;s.box((x,y,.62),(.42,1.35,.09),s.mat('#1b2744',rough=.5),.02,rot=(0,0,-.11));s.cyl((x,y,.5),.09,1.3,kv,0,(M2,0,-.11),12)
    for i,(t,c,n) in enumerate(((.1,'#5f8dff','VYHLÁŠKA'),(.42,'#c8102e','ZÁKON'),(.74,'#ffa63c','NARIADENIE'))):zakon3(s,(-2.6+6.6*t,.5-.75*t,1.88),.82,c,n,.27)
    [osoba(s,(x,y,0),c,1.6,math.pi+rnd.uniform(-.2,.2),False) for x,y,c in((-3.3,-1.2,'#1f7ae0'),(-2.2,-1.5,'#ffb52e'),(-.9,-1.6,'#23b39a'),(.6,-1.7,'#8b5cf6'),(2.1,-1.7,'#3b4a6b'),(3.3,-1.6,'#c8102e'))];zastava(s,2.6,3.6,4.6);s.point((1.5,-2.4,4),40,(1,.92,.8),.5);kp(s,na=(0,.4,2.0));kon(s,'mnu1')
MN=[('Vyhlášky',42),('Zákony',20),('Nariadenia vlády',9),('Opatrenia',8)]
if W=='mnu2': # jeden list = jeden návrh
    s=S('fakticka',**PS);studio(s,.9,900);assert sum(v for _,v in MN)==79
    for i,(t,n) in enumerate(MN):
        x=(i-1.5)*2.1;c=JAS[(0,3,1,2)[i]];z=stupen(s,x,1.0,.25,c,.98);[s.box((x+rnd.uniform(-.03,.03),1.0+rnd.uniform(-.03,.03),z+.045+j*.088),(1.1,1.35,.07),s.mat('#fbfcff',rough=.7,e=.05) if j%5!=4 else s.mat(c,rough=.5,e=.25),0,rot=(0,0,rnd.uniform(-.06,.06))) for j in range(n)];s.an('d%d'%i,(x,-.2,0));s.an('t%d'%i,(x,1.0,z+n*.088+.35))
    P_(s,[(-3.7,-1.0,'#1f7ae0'),(-.0,-1.3,'#c8102e'),(1.9,-1.2,'#23b39a'),(3.5,-1.0,'#ffb52e')],1.5);s.point((0,-2.6,4.4),40,(1,.92,.8),.5);kp(s,na=(0,.4,1.95));kon(s,'mnu2')
def kopka(s,m,x,y,z,n,r=.5):
    for k in range(3):a=k*2.094+.5;stlp(s,m,x+r*math.cos(a),y+r*math.sin(a),z,n)
if W=='pla1': # tri rovnaké kopy mincí
    s=S('fakticka',**PS);stena(s);m=minca(s,R=.42);schovaj(m)
    for i in range(3):x=(i-1)*2.5+.35;z=stupen(s,x,1.5,.35,'#ffc04d',1.12);kopka(s,m,x,1.5,z,26,.5);s.an('m%d'%i,(x,1.4,z+2.75));s.an('d%d'%i,(x,.4,0));s.point((x,.0,3.2),12,(1,.85,.55),.2)
    osoba(s,(-3.55,.2,0),'#23365e',2.4,-.5,False);P_(s,[(-2.0,-1.1,'#1f7ae0'),(-.9,-1.4,'#ffb52e'),(.3,-1.2,'#23b39a'),(1.5,-1.4,'#8b5cf6'),(2.8,-1.1,'#c8102e')],1.55);s.point((0,-2.2,4.2),40,(1,.9,.72),.5);kp(s,na=(0,.4,1.8));kon(s,'pla1')
if W=='pla2': # tri pásma zníženia
    s=S('fakticka',**PS);studio(s,.9,900);m=minca(s,R=.4);schovaj(m);g=s.mat('#3a4560',metal=.4,rough=.5);mg=s.copy(m,(0,0,-60));sd=minca(s,'#b9c4da',R=.4);schovaj(sd)
    for i,p_ in enumerate((5,10,15)):
        x=(i-1)*2.75;c=('#49d9b4','#ffc04d','#ff6a5a')[i];z=stupen(s,x,1.2,.35,c,1.2);n=40;q=round(n*(1-p_/100));[s.copy(m if j<q else sd,(x+rnd.uniform(-.03,.03),1.2,z+.045+j*.088),(0,0,rnd.uniform(0,6)),(1.75,1.75,1.05)) for j in range(n)];s.line([(x-.95,.35,z+q*.088+.02),(x+.95,.35,z+q*.088+.02)],.03,s.mat(c,e=2));s.an('t%d'%i,(x,1.2,z+n*.088+.5));s.an('d%d'%i,(x,-.1,0))
    P_(s,[(-3.8,-.9,'#1f7ae0'),(-1.4,-1.2,'#23b39a'),(1.4,-1.2,'#c8102e'),(3.8,-.9,'#ffb52e')],1.55);s.point((0,-2.4,4.2),42,(1,.92,.8),.5);kp(s,na=(0,.4,1.9));kon(s,'pla2')
if W=='nar1': # torta a kalendár
    s=S('fakticka',**PS);stena(s);z=stupen(s,0,1.1,.3,'#ff6fa5',2.7);kr=s.mat('#fff1e2',rough=.6);ru=s.mat('#ff8fb4',rough=.4,coat=.6)
    for r,h,zz in((2.15,1.1,0),(1.5,.95,1.1),(.9,.8,2.05)):
        s.cyl((0,1.1,z+zz+h/2),r,h,kr if r!=1.5 else s.mat('#ffd9e6',rough=.6),.08,n=80);s.tor((0,1.1,z+zz+h),r-.05,.11,ru);n=int(r*9)
        for k in range(n):a=2*math.pi*k/n;s.sph((r*math.cos(a),1.1+r*math.sin(a),z+zz+.12),.1,ru,n=12);l=rnd.uniform(.15,.42);s.cyl(((r+.01)*math.cos(a),1.1+(r+.01)*math.sin(a),z+zz+h-l/2),.075,l,ru,.03,n=10)
    for k in range(9):a=2*math.pi*k/9+.2;x,y=.55*math.cos(a),1.1+.55*math.sin(a);s.cyl((x,y,z+3.15),.05,.62,s.mat(JAS[k%6],rough=.4,e=.2),n=12);s.sph((x,y,z+3.58),.075,s.mat('#ffc860',e=6),(.8,.8,1.7),10)
    s.point((0,-.2,z+4.2),40,(1,.75,.4),.4);otaz(s,0,-1.1,z+.62,.95,'#c8102e',.3);konfety(s,40,1.2,3.0,6.8,4.2);osoba(s,(-3.0,-.4,0),'#1f7ae0',2.1,-.6,False);osoba(s,(3.0,-.4,0),'#23b39a',2.1,.6,False);P_(s,[(-2.0,-1.6,'#ffb52e',1.3),(2.0,-1.6,'#8b5cf6',1.3)]);kp(s,na=(0,.4,2.2));kon(s,'nar1')
NM=[13,12,15,18,16,18,20,18,17,17,10,16]
if W=='nar2': # stĺpec mesiaca, jedna sviečka = jeden poslanec
    s=S('fakticka',**PS);studio(s,.9,950);assert sum(NM)==190
    for i,n in enumerate(NM):
        x=(i-5.5)*.69;g=i==6;c='#ffc04d' if g else ('#5f8dff' if i%2 else '#4a6fd0');[s.box((x,1.4,.3+j*.2),(.54,.54,.17),s.mat(c,rough=.35,coat=.6,e=.45 if g else .12),.04) for j in range(n)];s.cyl((x,1.4,.3+n*.2+.05),.045,.32,s.mat('#fff4dc',rough=.5),n=10);s.sph((x,1.4,.3+n*.2+.3),.06,s.mat('#ffc860',e=5),(.8,.8,1.7),10);s.an('d%d'%i,(x,1.0,.1));s.an('t%d'%i,(x,1.4,.3+n*.2+.45))
    s.box((0,1.4,.1),(8.6,1.0,.2),s.mat('#14233f',rough=.35,coat=.5),.04);P_(s,[(-3.2,-1.0,'#1f7ae0'),(-2.2,-1.3,'#c8102e'),(-1.1,-1.1,'#23b39a'),(.3,-1.3,'#ffb52e',1.2),(1.6,-1.1,'#8b5cf6'),(2.8,-1.2,'#3b4a6b')],1.5);s.point((.5,-1.6,5),40,(1,.88,.62),.5);kp(s,na=(0,.4,2.1));kon(s,'nar2')
if W=='las1': # srdce nad rečniskom
    s=S('fakticka',**PS);stena(s);srdce3(s,(0,2.0,4.15),1.75);s.point((0,.2,4.2),50,(1,.4,.45),.5);z=stupen(s,0,.9,.35,'#ff6fa5',1.6);recnisko(s,0,.4,z,1.25,'#ff6fa5');osoba(s,(0,1.0,z),'#23365e',2.3,0,False);[srdce3(s,(x,yy,zz),k,c) for x,yy,zz,k,c in((-2.6,1.6,4.9,.42,'#ff6fa5'),(2.7,1.7,5.3,.5,'#ff3b4a'),(-3.4,1.4,3.6,.34,'#ff3b4a'),(3.4,1.4,3.8,.36,'#ff6fa5'),(-2.0,1.4,3.1,.26,'#ffb0c4'),(2.1,1.4,2.95,.28,'#ffb0c4'))];publikum(s,2,-1.2,8,1.4,.95,1.0);kp(s,na=(0,.4,2.3));kon(s,'las1',.5)
if W=='las2': # jedna kocka = desať vyslovení
    s=S('fakticka',**PS);studio(s,.9,900);n1_,n2_=21,75
    for X,n,c,t in((-2.0,n1_,'#ff3b4a','l'),(2.0,n2_,'#4a5a80','n')):
        s.box((X,1.2,.15),(3.5,1.9,.3),s.mat('#14233f',rough=.35,coat=.5),.05);s.box((X,.24,.26),(3.5,.03,.05),s.mat(c,e=1.8))
        for j in range(n):
            a,b=j%7,j//7;x=X+(a-3)*.46;zz=.52+b*.4
            if t=='l':srdce3(s,(x,1.2,zz),.19,c)
            else:s.box((x,1.2,zz),(.37,.37,.33),s.mat(('#4a5a80','#5a6f9c','#3b4a6b')[(a+b)%3],rough=.45,coat=.4),.05,rot=(0,rnd.uniform(-.06,.06),0))
        s.an(t,(X,1.1,.52+((n-1)//7+1)*.4+.35));s.an(t+'d',(X,.2,0))
    P_(s,[(-3.4,-.9,'#1f7ae0'),(-2.4,-1.1,'#ff6fa5'),(-.6,-1.3,'#23b39a'),(.6,-1.3,'#ffb52e',1.2),(2.4,-1.1,'#8b5cf6'),(3.4,-.9,'#3b4a6b')],1.55);s.point((-1,-2.0,4),40,(1,.8,.75),.5);kp(s,na=(0,.4,1.9));kon(s,'las2')
