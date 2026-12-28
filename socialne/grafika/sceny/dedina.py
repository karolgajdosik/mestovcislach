"""Zasnežená dedina, volebné schránky, sto obcí a mesto s kontajnermi: python3 dedina.py volby|schranky|dedina|sto|pezinok (náhľad PCT=40)."""
from kit import *
import random
W=sys.argv[1];rnd=random.Random(7)
def spoj(s,ob,name=None):
    """Zlúči objekty do jedného, aby sa dali lacno kopírovať."""
    bpy.context.view_layer.update()
    for o in ob:
        for m in o.modifiers[:]:_uplatni(o,m)
    bpy.ops.object.select_all(action='DESELECT')
    for o in ob:o.select_set(True)
    bpy.context.view_layer.objects.active=ob[0];bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);bpy.ops.object.join();return ob[0]
def _uplatni(o,m):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=m.name)
def siet(s,P,F,m,hl=False):
    me=bpy.data.meshes.new('m');me.from_pydata(P,[],F);me.update();me.materials.append(m);o=bpy.data.objects.new('m',me);bpy.context.collection.objects.link(o)
    if hl:s.smooth(o)
    return o
def strecha(s,x,y,z,a,b,h,m,t=.05):
    """Sedlová strecha pozdĺž osi x s hrúbkou t"""
    P=[(x+i*a/2,y+j*b/2,z+k) for i in(-1,1) for j,k in((-1,0),(0,h),(1,0),(1,t),(0,h+t*1.3),(-1,t))]
    return siet(s,P,[(0,1,4,5),(1,2,3,4),(6,11,10,7),(7,10,9,8),(0,5,11,6),(5,4,10,11),(4,3,9,10),(3,2,8,9),(0,6,7,1),(1,7,8,2)],m)
def stit(s,x,y,z,a,b,h,m):
    P=[(x+i*a/2,y+j*b/2,z+k) for i in(-1,1) for j,k in((-1,0),(0,h),(1,0))];return siet(s,P,[(0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(0,2,5,3)],m)
def dom(s,stena='#e9dcc3',krov='#8e3b2a',sneh=True,svet=3.2,a=1.15,b=.85,v=.62,okna=True):
    st=s.mat(stena,rough=.8);o=[s.box((0,0,v/2),(a,b,v),st),stit(s,0,0,v,a,b,.46,st),strecha(s,0,0,v-.03,a*1.16,b*1.24,.52,s.mat(krov,rough=.7),.06)]
    if sneh:o.append(strecha(s,0,0,v+.035,a*1.13,b*1.18,.52,s.mat('#eaf3ff',rough=.6),.07))
    o+=[s.box((a*.27,.14,v+.5),(.13,.13,.42),s.mat('#7a4a3c',rough=.9)),s.box((a*.27,.14,v+.73),(.17,.17,.05),s.mat('#eaf3ff' if sneh else '#54332a',rough=.7))]
    w=s.mat('#ffb648',e=svet if okna else 0);r=s.mat('#4a3426',rough=.7)
    for x in(-.33,.33):o+=[s.box((x*a,-b/2-.005,v*.52),(.23,.03,.25),r),s.box((x*a,-b/2-.02,v*.52),(.18,.03,.2),w),s.box((x*a,-b/2-.036,v*.52),(.018,.02,.2),r)]
    o+=[s.box((0,-b/2-.01,.2),(.2,.04,.4),r),s.box((0,-b/2-.05,.02),(.32,.16,.05),s.mat('#9aa3ad',rough=.8))]
    for y in(-.18,.18):o+=[s.box((-a/2-.012,y,v*.52),(.03,.16,.2),w),s.box((a/2+.012,y,v*.52),(.03,.16,.2),w)]
    return spoj(s,o)
def kostol(s,sneh=True):
    b=s.mat('#f1eadb',rough=.8);st=s.mat('#7d3527',rough=.7);w=s.mat('#ffb648',e=3.2);sn=s.mat('#eaf3ff',rough=.6);o=[s.box((.55,0,.5),(1.7,.9,1),b),stit(s,.55,0,1,1.7,.9,.62,b),strecha(s,.55,0,.97,1.85,1.08,.7,sn if sneh else st,.08)]
    o+=[s.box((-.45,0,1.05),(.62,.62,2.1),b),s.box((-.45,0,2.12),(.74,.74,.08),st)]
    bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=.52,radius2=.02,depth=1.15,location=(-.45,0,2.72),rotation=(0,0,math.pi/4));o.append(s._o(sn if sneh else st))
    o+=[s.box((-.45,0,3.42),(.03,.03,.34),s.mat('#ffd35a',e=.8)),s.box((-.45,0,3.46),(.17,.03,.03),s.mat('#ffd35a',e=.8)),s.box((-.45,-.32,1.72),(.18,.03,.3),w),s.box((-.45,-.32,.28),(.24,.04,.52),s.mat('#4a3426',rough=.7))]
    o+=[s.box((-.45-.32,0,1.72),(.03,.18,.3),w)]+[s.box((x,-.46,.55),(.15,.03,.42),w) for x in(.2,.65,1.1)];return spoj(s,o)
def strom(s,sneh=.5,z='#1f5a3c',h=1.0):
    o=[s.cyl((0,0,.09),.045,.2,s.mat('#4a3426',rough=.9),n=8)]
    for i,(r,q,v) in enumerate(((.33,.5,.36),(.26,.44,.62),(.17,.4,.88))):
        o.append(s.cyl((0,0,v*h),r,q*h,s.mat(z,rough=.85),n=11,r2=.015))
        if sneh and(rnd.random()<sneh or i==2):o.append(s.cyl((0,0,v*h+.075),r*.74,q*h*.74,s.mat('#dfeeff',rough=.7),n=11,r2=.012))
    return spoj(s,o)
def krajina(s,f,x0,x1,y0,y1,farba,n=170):
    X=np.linspace(x0,x1,n);Y=np.linspace(y0,y1,n);P=[(x,y,f(x,y)) for y in Y for x in X];o=siet(s,P,[(j*n+i,j*n+i+1,j*n+n+i+1,j*n+n+i) for j in range(n-1) for i in range(n-1)],s.mat(farba,rough=.8),True);return o
def les(s,f,volno,n,x0,x1,y0,y1,vel=(.8,1.5),sneh=.6,zel=('#1f5a3c','#26694a','#184a36')):
    pr=[strom(s,sneh,z) for z in zel for _ in(0,1)]
    for p in pr:p.location=(0,0,-50)
    k=0
    for _ in range(n*20):
        x,y=rnd.uniform(x0,x1),rnd.uniform(y0,y1)
        if not volno(x,y):continue
        q=rnd.uniform(*vel);s.copy(rnd.choice(pr),(x,y,f(x,y)-.05),(0,0,rnd.uniform(0,6)),(q,q,q*rnd.uniform(.95,1.25)));k+=1
        if k>=n:break
def osoba(s,p,c,v=1.,ot=0,zima=True,proto={}):
    k=(id(s),c)
    if k not in proto:
        ko=s.mat('#e8b893',rough=.6);m=s.mat(c,rough=.65);t=s.mat('#1d2536',rough=.8);o=[s.cyl((x,0,.13),.055,.28,t,n=10) for x in(-.07,.07)]
        o+=[s.cyl((0,0,.44),.16,.42,m,.05,n=18,r2=.115),s.sph((0,0,.77),.115,ko,n=16),s.sph((0,.012,.83),.122,s.mat('#f3f6fa' if c!='#f3f6fa' else '#c8102e',rough=.8),(1,1,.72),n=16),s.sph((0,0,.94),.04,s.mat(c,rough=.8),n=10),s.tor((0,0,.655),.09,.035,s.mat('#ffd23e',rough=.8))]
        o+=[s.cyl((x*.16,-.03,.46),.045,.32,m,.02,rot=(0.25,x*.32,0),n=10) for x in(-1,1)];
        if not zima: # leto: vlasy namiesto čiapky, bez šálu
            for q in(o[4],o[5],o[6]):bpy.data.objects.remove(q)
            o=[q for i,q in enumerate(o) if i not in(4,5,6)]+[s.sph((0,.03,.8),.122,s.mat({'#1f7ae0':'#3a2418','#ffb52e':'#1d1410','#8b5cf6':'#b5793f'}.get(c,'#5b3423'),rough=.8),(1,1,.85),16)]
        proto[k]=spoj(s,o);proto[k].location=(0,0,-60)
    return s.copy(proto[k],p,(0,0,ot),(v,v,v))
def obalka(s,p,rot,k=1,c='#fff7e6',e=.0):
    o=[s.box((0,0,0),(.62,.42,.02),s.mat(c,rough=.7,e=e)),s.line([(-.3,.2,.014),(0,-.02,.014),(.3,.2,.014)],.006,s.mat('#c9b48a',rough=.7))]
    bpy.ops.object.select_all(action='DESELECT');o[1].select_set(True);bpy.context.view_layer.objects.active=o[1];bpy.ops.object.convert(target='MESH');q=spoj(s,o);q.location=p;q.rotation_euler=rot;q.scale=(k,k,k);return q
def schranka(s,x,y,z,a,b,h,ram='#e9f2ff',e=.0,hr=.05):
    """Priehľadná volebná schránka so štrbinou"""
    sk=s.mat('#bfe6ff',rough=.05,alpha=.13);r=s.mat(ram,rough=.3,e=e)
    for q,d in(((x,y-b/2,z+h/2),(a,.015,h)),((x,y+b/2,z+h/2),(a,.015,h)),((x-a/2,y,z+h/2),(.015,b,h)),((x+a/2,y,z+h/2),(.015,b,h))):s.box(q,d,sk)
    for i in(-1,1):
        for j in(-1,1):s.box((x+i*a/2,y+j*b/2,z+h/2),(hr,hr,h),r,.01)
    s.box((x,y,z+.03),(a+hr*1.6,b+hr*1.6,.08),r,.02)
    for j in(-1,1):s.box((x,y+j*(b/4+.03),z+h),(a+hr*1.6,b/2-.03,.09),r,.02)
    for i in(-1,1):s.box((x+i*(a*.42),y,z+h),(a*.17,.14,.09),r)
def hviezdy(s,n,x,y,z0,z1):
    for _ in range(n):s.sph((rnd.uniform(-x,x),y+rnd.uniform(-1,1),rnd.uniform(z0,z1)),rnd.uniform(.015,.045),s.mat('#dcebff',e=1.6),n=8)
def vecer(s,R=10,k=1):
    s.area((-R*.7,-R*.5,R*1.3),(0,0,0),R*.5,R*R*13*k,(.55,.72,1),True);s.area((R*1.2,R*.9,R*.7),(0,0,1),R*.6,R*R*11*k,(1,.28,.32),True);s.area((-R*1.2,R*1.1,R*.6),(0,0,1),R*.6,R*R*9*k,(.1,.65,1),True)
if W=='volby':
    s=S('mesto',bg=(.0035,.008,.022));cesta=lambda y:.55*math.sin(y*.55)*max(0,min(1,(y+1)/3))
    def f(x,y):r=max(0,abs(x)-2.6);return .16*r**1.55*(1+.25*math.sin(y*.8+x))+max(0,y-5)**1.4*.26+.05*math.sin(x*2.1)*math.cos(y*1.7)*(1 if r else .3)
    krajina(s,f,-16,16,-9,19,'#a9c4e6');vecer(s,9,.62)
    D=[(-2.6,1.6,.35,'#e9dcc3','#8e3b2a'),(2.7,1.1,-.4,'#d9a066','#5b3423'),(-3.1,4.1,.5,'#b5793f','#5b3423'),(2.55,3.9,-.3,'#e6e9ee','#8e3b2a'),(.2,6.2,.05,'#e9dcc3','#7a3327')]
    for x,y,r,a,b in D:
        o=dom(s,a,b);o.location=(x,y,f(x,y)-.02);o.rotation_euler=(0,0,r);o.scale=(1.25,)*3;s.point((x,y-1.0,f(x,y)+.5),20,(1,.55,.18),.15)
    s.poly([(cesta(y)-.36,y) for y in np.linspace(-1.2,6,40)]+[(cesta(y)+.36,y) for y in np.linspace(6,-1.2,40)],-.2,.075,s.mat('#8fa9c9',rough=.9))
    les(s,f,lambda x,y:abs(x)>3.5+.4*math.sin(y) and all(math.hypot(x-d[0],y-d[1])>1.35 for d in D) or y>7.6,620,-14,14,-3.5,17,(.9,1.75))
    s.cyl((0,-2.6,.05),1.62,.16,s.mat('#e4efff',rough=.6),.05);schranka(s,0,-2.6,.12,1.7,1.25,1.75,'#e9f2ff',.03,.075)
    for i in range(11):obalka(s,(rnd.uniform(-.42,.42),-2.6+rnd.uniform(-.28,.28),.25+i*.075),(rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rnd.uniform(-1.2,1.2)),1.05,e=.12)
    obalka(s,(0,-2.6,2.12),(math.pi/2,0,0),1.35,e=.12);s.point((0,-2.6,1.55),16,(1,.62,.22),.3);s.point((0,-4.6,2.4),16,(1,.75,.45),.5)
    C=['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#f3f6fa','#e0457b','#38c8ff','#6abf4b','#c8102e'];Q=[(-1.35,-3.55),(1.4,-3.5),(-1.95,-2.75),(1.98,-2.7),(-1.42,-2.05),(1.45,-1.95),(-2.75,-3.5),(2.8,-3.45),(-2.6,-1.75),(2.65,-1.7),(-.72,-4.05)]
    for (x,y),c in zip(Q,C):osoba(s,(x,y,.08),c,.98,math.atan2(x,-(y+2.6))+math.pi)
    hviezdy(s,130,17,18.5,6,15);s.an('u',(0,-2.6,2.5));s.cam((0,-13.6,6.5),(0,.35,1.55),47,shift=(0,.045));s.render('v29-1',.55)
if W=='schranky':
    O={o['n']:o for o in G['obce']};KM=('Bratislava','Trnava','Nitra','Trenčín','Žilina','Banská Bystrica','Prešov','Košice');T=sorted((O[n] for n in KM),key=lambda o:-o['uc'])
    s=S('mesto',bg=(.0012,.0025,.007));s.floor(0,(.006,.01,.022),.25);vecer(s,10);s.area((0,-9,8),(0,0,1.5),5,520,(1,.93,.82),True)
    zak=[obalka(s,(0,0,-70),(0,0,0),1.22,c) for c in('#fff7e6','#ffe9c4','#eaf2ff')];zakV=[obalka(s,(0,0,-70),(0,0,0),1.22,c,.35) for c in('#ffc04d','#ffd27a','#ffb52e')]
    for i,o in enumerate(T):
        x=(i%4-1.5)*2.15;y=-.4 if i>3 else 2.3;z=.0 if i>3 else 2.55
        if i<4:s.box((x,y,z/2-.02),(1.98,1.75,z-.06),s.mat('#0f1c30',rough=.35,coat=.5),.05)
        schranka(s,x,y,z,1.5,1.05,2.08,'#ffb52e' if i==0 else '#dfeaff',.3 if i==0 else .06)
        # 100 obálok by siahalo po vrch, jedna obálka je jedno percento
        n=round(o['uc'])
        for j in range(n):
            v,m=divmod(j,2);s.copy(rnd.choice(zakV if i==0 else zak),(x+(m-.5)*.72+rnd.uniform(-.03,.03),y+rnd.uniform(-.2,.2),z+.1+v*.039),(rnd.uniform(-.03,.03),rnd.uniform(-.03,.03),math.pi/2+rnd.uniform(-.35,.35)))
        s.an(o['n'],(x,y-.6,z+2.12));s.an(o['n']+'_d',(x,y-.6,z))
    s.cam((0,-15.5,6.3),(0,0,2.1),50.5,shift=(0,.0));s.render('v29-3',.4)
if W=='dedina':
    s=S('mesto',1080,1920,bg=(.0035,.008,.022));f=lambda x,y:.12*max(0,abs(x)-4)**1.5+max(0,y-6)**1.35*.2+.12*math.sin(x*.7)*math.cos(y*.6)
    krajina(s,f,-18,18,-14,24,'#a9c4e6');vecer(s,11,.5);k=kostol(s);k.location=(.35,2.4,f(0,2));k.scale=(1.25,)*3;s.point((-.4,.9,1.3),60,(1,.62,.25),.2)
    PR=[dom(s,a,b) for a,b in(('#e9dcc3','#8e3b2a'),('#d9a066','#5b3423'),('#e6e9ee','#8e3b2a'),('#cfd9b8','#7a3327'),('#f0c9a0','#5b3423'))]
    for p in PR:p.location=(0,0,-60)
    M=[(.35,2.4,2.1)];cesty=[[(-.2,-13),(-.1,-6),(-.7,-2),(-1.3,.6),(-2.5,3),(-3.2,7)],[(-.7,-2),(1.6,-1.2),(3.6,.2),(5.2,2.2)],[(-.1,-6),(-2.4,-5),(-4.6,-4.4)]];U=[]
    for c in cesty:
        P=[(a[0]+(b[0]-a[0])*t/8,a[1]+(b[1]-a[1])*t/8) for a,b in zip(c,c[1:]) for t in range(8)]+[c[-1]];U+=P;s.line([(x,y,f(x,y)-.13) for x,y in P],.2,s.mat('#7f9abf',rough=.9))
    for _ in range(9000):
        x,y=rnd.uniform(-5.4,5.4),rnd.uniform(-8,7.5);d=min(math.hypot(x-a,y-b) for a,b in U)
        if .85<d<1.6 and all(math.hypot(x-a,y-b)>r+.75 for a,b,r in M):
            M.append((x,y,.72));s.copy(rnd.choice(PR),(x,y,f(x,y)-.03),(0,0,rnd.choice((-.35,.1,.4,-.1,.7,-.7))));s.point((x,y-.85,f(x,y)+.4),11,(1,.6,.22),.12)
    print('domy',len(M)-1)
    les(s,f,lambda x,y:min(math.hypot(x-a,y-b) for a,b in U)>.55 and all(math.hypot(x-a,y-b)>r+.35 for a,b,r in M) and (abs(x)>4.6+math.sin(y*.7) or y>7.5 or rnd.random()<.03),900,-15,15,-11,21,(.85,1.6))
    for x,y,c in((-.35,-4.6,'#c8102e'),(.0,-4.4,'#ffb52e'),(-1.1,-.5,'#38c8ff'),(1.5,-1.4,'#ff6a3c'),(-1.5,-5.2,'#8b5cf6')):osoba(s,(x,y,f(x,y)+.05),c,.75,rnd.uniform(-1,1))
    hviezdy(s,170,17,22,7,20);s.cam((0,-17.5,11.5),(0,.3,1.1),40,shift=(0,.0));s.render('p-obce-1',.6)
if W=='sto':
    G1=json.load(open(f'{PRAC}/D.json'))['obce'];n=round(100*sum(o['obyv']<1000 for o in G1)/len(G1));print('malé',n)
    s=S('mesto',1080,1920,bg=(.0012,.0025,.007));s.floor(0,(.006,.01,.022),.7);vecer(s,11);s.area((0,-10,11),(0,0,0),5,900,(1,.92,.8),True)
    PR=[dom(s,a,b,svet=3.6) for a,b in(('#f4e6cb','#8e3b2a'),('#e8b27a','#5b3423'),('#f0d8b0','#7a3327'))]
    def mesto(q):
        o=[];m=s.mat('#2b4a76',rough=.5);w=s.mat('#6fa8e8',e=.35)
        for x,y,a,h in((-.28,.1,.4,1.0+q*.2),(.2,.15,.42,1.45-q*.3),(.02,-.26,.36,.7)):
            o.append(s.box((x,y,h/2),(a,.4,h),m,.015))
            for i in range(int(h/.2)-1):
                for d in(-.1,.1):o.append(s.box((x+d,y-.205,.2+i*.2),(.09,.02,.09),w))
        return spoj(s,o)
    PM=[mesto(0),mesto(1)];zem=s.mat('#1d5b46',rough=.8);z2=s.mat('#14233c',rough=.6);tr=strom(s,1)
    for p in PR+PM+[tr]:p.location=(0,0,-60)
    for i in range(100):
        r,c=divmod(i,10);x,y=(c-4.5)*1.12,5.5-r*1.22;m=i<n
        s.cyl((x,y,.03),.52,.08,s.mat('#d5e6fb',rough=.7) if m else z2,.02,n=28)
        if m:s.copy(rnd.choice(PR),(x,y+.03,.07),(0,0,rnd.uniform(-.35,.35)),(.66,)*3);s.copy(tr,(x+.37,y-.12,.05),None,(.42,)*3)
        else:s.copy(PM[(r+c)%2],(x,y,.07),None,(.72,)*3)
    s.cam((0,-21,19.5),(0,-.1,0),37,shift=(0,.012));s.render('p-obce-2',.45)
if W=='pezinok':
    s=S('mesto',bg=(.006,.014,.034));f=lambda x,y:max(0,y-4.5)**1.25*.3*(1+.18*math.sin(x*.45+1))+.05*math.sin(x)*math.cos(y)
    krajina(s,f,-17,17,-9,22,'#2f6b3a');vecer(s,10,.8);s.area((-8,-10,9),(0,0,1),4,900,(1,.86,.66),True)
    # vinohrady v radoch, za nimi les
    zl=[s.mat(c,rough=.8) for c in('#7fae3a','#99bf45','#5f9433')];ker=[spoj(s,[s.sph((0,0,.2),.17,m,(1,.7,1),10),s.sph((.14,.02,.27),.12,m,n=8),s.sph((-.12,0,.3),.12,m,n=8),s.cyl((0,0,.05),.02,.14,s.mat('#4a3426'),n=6)]) for m in zl];hro=spoj(s,[s.sph((a,-.15,b),.035,s.mat('#7a3fb8',rough=.3),n=8) for a,b in((0,.2),(.04,.24),(-.04,.24),(0,.28),(.02,.16))])
    for k in ker+[hro]:k.location=(0,0,-60)
    for a in np.arange(-12,12,.62):
        for b in np.arange(6.4,12.6,.31):
            x=a+(b-6)*.12*(1 if a>0 else -1)*abs(a)/6;y=b
            if abs(x)<13:
                q=rnd.uniform(.85,1.2);s.copy(rnd.choice(ker),(x,y,f(x,y)-.02),(0,0,rnd.uniform(0,6)),(q,)*3)
                if rnd.random()<.3:s.copy(hro,(x,y-.05,f(x,y)),None,(1.3,)*3)
    les(s,f,lambda x,y:y>12.9 or(abs(x)>5.6 and y<5.4 and y>.4 and rnd.random()<.6),520,-16,16,.4,20,(.9,1.6),0,('#2f7d45','#27693f','#3b8f4a'))
    # zámok s vežami, na nízkom kopčeku
    pred=set(bpy.data.objects)
    b=s.mat('#f0e3c6',rough=.8);st=s.mat('#a8432f',rough=.7);w=s.mat('#ffc25a',e=2.6);Z=[]
    for x,y,a,q,h in((0,3.6,3.6,1.1,1.35),(-1.75,2.9,1.0,2.3,1.35),(1.75,2.9,1.0,2.3,1.35)):
        Z+=[s.box((x,y,h/2),(a,q,h),b)]
        if a>q:Z+=[stit(s,x,y,h,a,q,.62,b),strecha(s,x,y,h-.03,a*1.04,q*1.16,.7,st)]
        else:
            o=[stit(s,0,0,0,q,a,.6,b),strecha(s,0,0,-.03,q*1.05,a*1.16,.68,st)]
            for e in o:e.rotation_euler=(0,0,math.pi/2);e.location=(x,y,h)
    for x,y in((-2.25,1.75),(2.25,1.75),(-2.3,4.1),(2.3,4.1)):s.cyl((x,y,1),.42,2,b,n=28);s.cyl((x,y,2.35),.54,.85,st,n=28,r2=.02);[s.box((x+i*.0,y-.42,z),(.14,.04,.24),w) for i in(0,) for z in(.7,1.4)]
    s.box((0,3.0,1.35),(.9,.9,2.7),b);bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=.72,radius2=.02,depth=1.0,location=(0,3.0,3.2),rotation=(0,0,math.pi/4));s._o(st)
    s.cyl((0,2.53,2.2),.24,.05,s.mat('#fff7e6',e=.9),rot=(math.pi/2,0,0),n=32);s.box((0,2.5,2.26),(.03,.03,.17),s.mat('#222222'));s.box((.05,2.5,2.2),(.13,.03,.03),s.mat('#222222'))
    s.box((0,2.53,.45),(.44,.05,.8),s.mat('#5b3423',rough=.7))
    for x in(-1.75,-1.1,1.1,1.75,-.75,.75):[s.box((x,1.74 if abs(x)>1.7 else 3.03,z),(.2,.04,.3),w) for z in(.45,1.0)]
    s.point((0,1.3,1.4),70,(1,.72,.4),.4)
    bpy.context.view_layer.update();s.cyl((0,3,.3),4.1,.62,s.mat('#3a7d44',rough=.9),.25,n=64)
    for o in set(bpy.data.objects)-pred:
        if o.name!=bpy.context.object.name:o.location.z+=.6
    DD=[dom(s,a,c,False) for a,c in(('#f4e6cb','#a8432f'),('#e8c79a','#8e3b2a'),('#dfe7ee','#a8432f'))]
    for d in DD:d.location=(0,0,-60)
    for x,y,r in((-4.4,1.6,.3),(4.4,1.5,-.3),(-4.7,3.7,.2),(4.8,3.6,-.2),(-6.3,2.6,.4),(6.3,2.5,-.4)):s.copy(rnd.choice(DD),(x,y,f(x,y)),(0,0,r),(1.15,)*3)
    s.poly([(-14,-10),(14,-10),(14,.4),(-14,.4)],-.1,.07,s.mat('#5d6b7d',rough=.8))
    # kontajnery: plasty, papier, sklo, kovy, bioodpad
    def znak(x,y,z,R=.2):
        w=s.mat('#ffffff',e=.35);o=[]
        for i in range(3):
            a=math.pi/2+i*2*math.pi/3;b=a-2*math.pi/3;p=(R*math.cos(a),R*math.sin(a));q=(R*math.cos(b),R*math.sin(b));g=lambda u:(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u);m=g(.4);k=g(.76);an=math.atan2(q[1]-p[1],q[0]-p[0])
            o+=[s.box((x+m[0],y,z+m[1]),(math.dist(p,q)*.5,.02,.075),w,0,(0,-an,0)),s.cyl((x+k[0],y,z+k[1]),.09,.13,w,rot=(0,math.pi/2-an,0),n=4,r2=.005)]
        return o
    def kont(x,y,c,v=1):
        m=s.mat(c,rough=.35,coat=.3);t=s.mat('#10151f',rough=.6);o=[s.poly([(-.5,-.42),(.5,-.42),(.5,.42),(-.5,.42)],.16,.98,m,.03),s.box((0,-.02,1.02),(1.12,.96,.07),m,.03),s.box((0,-.47,.94),(1.06,.05,.1),m,.02)]
        o[0].scale=(1,1,1);bpy.ops.object.select_all(action='DESELECT');o[0].select_set(True);bpy.context.view_layer.objects.active=o[0];bpy.ops.object.convert(target='MESH')
        l=s.box((0,.42,1.3),(1.1,.08,.55),m,.04,rot=(-.35,0,0));o.append(l)
        o+=[s.cyl((i*.4,j*.32,.1),.1,.08,t,.01,(0,math.pi/2,0),20) for i in(-1,1) for j in(-1,1)]+znak(0,-.47,.54)
        e=spoj(s,o);e.location=(x,y,.07);e.scale=(v,)*3;return e
    X=(-2.72,-1.36,0,1.36,2.72);CC=('#f2c21a','#1f6fe0','#1f9d4d','#d8342c','#8a5a34')
    for i,(x,c) in enumerate(zip(X,CC)):kont(x,-2.75,c,1.08);s.an(f'k{i}',(x,-3.08,.72))
    zb=1.2
    def flasa(p,c,r,v=1,al=.75):m=s.mat(c,rough=.12,alpha=al,coat=.6);o=[s.cyl((0,0,.24),.11,.48,m,.03,n=20),s.cyl((0,0,.56),.1,.2,m,n=20,r2=.04),s.cyl((0,0,.7),.045,.08,s.mat('#2f7fff' if al<.9 and c!='#1f9d4d' else '#caa45a'),n=14)];e=spoj(s,o);e.location=p;e.rotation_euler=r;e.scale=(v,)*3
    for q in range(6):flasa((X[0]+rnd.uniform(-.38,.38),-2.8+rnd.uniform(-.2,.15),zb-.12+rnd.uniform(0,.12)),rnd.choice(('#8fd8ff','#e9f6ff','#7fe0b0')),(rnd.uniform(-.7,.5),rnd.uniform(-.8,.8),0),.95)
    for q in range(5):s.box((X[1]+rnd.uniform(-.32,.32),-2.8+rnd.uniform(-.2,.15),zb+rnd.uniform(-.05,.2)),(rnd.uniform(.3,.5),rnd.uniform(.05,.3),rnd.uniform(.3,.45)),s.mat(rnd.choice(('#c89a63','#b98850','#e9eef5')),rough=.9),.01,(rnd.uniform(-.4,.4),rnd.uniform(-.5,.5),rnd.uniform(-.5,.5)))
    for q in range(6):flasa((X[2]+rnd.uniform(-.38,.38),-2.8+rnd.uniform(-.2,.15),zb-.1+rnd.uniform(0,.12)),rnd.choice(('#1f9d4d','#6b3f1d','#d9f2e4')),(rnd.uniform(-.7,.5),rnd.uniform(-.7,.7),0),.95,.85)
    for q in range(8):s.cyl((X[3]+rnd.uniform(-.4,.4),-2.8+rnd.uniform(-.2,.15),zb+rnd.uniform(-.02,.22)),.11,.3,s.mat(rnd.choice(('#d5dbe3','#c8102e','#aab4c2','#ffb52e')),metal=.7,rough=.25),.015,(rnd.uniform(0,3),rnd.uniform(0,3),0),24)
    for q in range(22):s.sph((X[4]+rnd.uniform(-.42,.42),-2.8+rnd.uniform(-.25,.15),zb+rnd.uniform(-.05,.16)),rnd.uniform(.08,.14),s.mat(rnd.choice(('#c8102e','#ff8a1f','#6abf4b','#e6c22e','#7a4a2a')),rough=.45),n=14)
    for x,y,c in((-2.1,-4.0,'#1f7ae0'),(-.7,-4.35,'#ffb52e'),(2.1,-4.05,'#8b5cf6'),(.75,-4.3,'#c8102e')):osoba(s,(x,y,.08),c,1.15,math.pi+rnd.uniform(-.4,.4),False)
    s.cam((0,-14.5,8.2),(0,.6,1.7),46,shift=(0,.0));s.render('p30-1',.5)
