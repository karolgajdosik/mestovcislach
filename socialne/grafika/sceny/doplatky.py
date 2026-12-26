from kit import *
import re
import random
D=json.load(open(f'{PRAC}/D-doplatky.json'));M=json.load(open(f'{PRAC}/D.json'))['obce'];W=sys.argv[1]
def km(p,q):return 111.19*math.hypot((q[1]-p[1])*math.cos(math.radians(48.7)),q[0]-p[0])
if W=='d28':
    lek=[l['g'] for l in json.load(open(f'{DOPLATKY}/data/lekarne_reg.json'))['lekarne'].values() if re.search('lekáreň|pobočka',l['d'],re.I) and l.get('g')];t=KDTree(len(lek))
    for i,q in enumerate(lek):t.insert((q[0],q[1]*math.cos(math.radians(48.7)),0),i)
    t.balance();ST=[(0,'#1fd894'),(3,'#2fb96f'),(5,'#e8c02e'),(8,'#ff8a1f'),(13,'#ff3b2f')]
    f=lambda la,lo,E,K:np.clip(ramp(np.array([t.find((a,b*math.cos(math.radians(48.7)),0))[2]*111.19 for a,b in zip(la,lo)]),ST)*np.clip(.75+E/2600,.7,1.2)[:,None],0,1)
    O=[o for o in D['obce']];T=sorted(O,key=lambda o:-o['km'])[:5]
    s=S('doplatky');relief(s,farba=f,he=.5);mapka(s,None);s.render('d28-1',.35)
    # východ zblízka
    s=S('doplatky');relief(s,farba=f,he=.4);cx,cy=xy(sum(o['p'][0] for o in T)/5,sum(o['p'][1] for o in T)/5)
    for i,o in enumerate(T):spendlik(s,*o['p'],s.mat('#ffffff',e=.6),.45,.06,o['n'])
    mapka(s,(((cx-.35,cy-4.4,5.6),(cx-.35,cy-.15,0)),dict(lens=50)));s.render('d28-2',.35)
    s=S('doplatky');relief(s,he=.35,st=[(90,'#1c3a34'),(600,'#1f473c'),(1500,'#4a6a66'),(2300,'#9fb3b3')]);m=s.mat('#ffa82e',e=.8);p=None
    for o in O:
        if o['km']>5:
            x,y=xy(*o['p']);z=vyska(*o['p'])+.05
            if p is None:p=s.sph((x,y,z),.045,m,n=12)
            else:s.copy(p,(x,y,z))
    mapka(s,None);s.render('d28-3',.6)
if W=='d29':
    random.seed(4);A=lambda s:[s.mat(c,rough=.45) for c in('#dfe9e6','#9fd8c0','#6fae98','#c3b9ff','#8a7fd6')]
    s=S('doplatky');s.floor();s.lights(.55,12);C=A(s);n=0
    for r in range(40):
        for c in range(23):
            if n>=908:break
            clovek(s,(-5.0+c*.455+(r%2)*.22+random.uniform(-.05,.05),6.4-r*.42+random.uniform(-.05,.05)),random.choice(C),.72);n+=1
    print('ľudí',n)
    s.cam((0,-15,13.5),(0,-1.3,0),50,shift=(0,.075));s.render('d29-1',.3)
    # figurína so svietiacimi miestami
    s=S('doplatky');s.floor();s.lights(.6,6);T=s.mat('#5f8f86',rough=.3,coat=.6)
    mb=bpy.data.metaballs.new('b');mb.resolution=.05;mb.render_resolution=.035;mb.threshold=.55;ob=bpy.data.objects.new('b',mb);bpy.context.collection.objects.link(ob);mb.materials.append(T)
    def e(p,r,k=(1,1,1)):
        q=mb.elements.new(type='ELLIPSOID');q.co=p;q.radius=r*1.9;q.size_x,q.size_y,q.size_z=k
    def kap(a,b,r1,r2,n=9):
        for i in range(n+1):
            t=i/n;e(tuple(a[j]+(b[j]-a[j])*t for j in range(3)),r1+(r2-r1)*t)
    e((0,0,5.72),.34,(.86,.95,1.12));kap((0,.02,5.3),(0,.02,5.05),.16,.18,3)
    for i in range(12):t=i/11;w=.44-.17*math.sin(t*math.pi);[e((x*w*.75,0,4.75-t*1.75),.28,(1,.72,1)) for x in(-1,-.4,.4,1)]
    for q in(-1,1):
        kap((q*.56,0,4.74),(q*.76,.02,3.8),.16,.125);kap((q*.76,.02,3.8),(q*.86,-.16,2.85),.125,.09);e((q*.88,-.2,2.62),.125,(.7,.8,1.2))
        kap((q*.27,0,2.9),(q*.32,0,1.62),.25,.165);kap((q*.32,0,1.62),(q*.34,.05,.32),.165,.1);e((q*.35,-.14,.14),.16,(.85,1.7,.6))
    gl=s.mat('#ffb02e',e=1.6)
    for n_,p,r in(('oko',(.13,-.31,5.8),.075),('oko2',(-.13,-.31,5.8),.075),('koleno',(-.32,-.2,1.62),.13),('bedro',(.46,-.1,2.88),.13),('prietrz',(-.18,-.34,3.0),.11)):s.sph(p,r,gl,n=24);s.an(n_,p);s.point((p[0]*1.3,p[1]-.35,p[2]),9,lin('#ffb02e'),.1)
    s.cam((0,-13,3.7),(0,0,2.75),50,shift=(0,.045));s.render('d29-2',.6)
    s=S('doplatky');s.floor();s.lights(.6,9);a=s.mat('#7fb3a4',rough=.4);b=s.mat('#ffa21f',e=.55,rough=.4)
    for i in range(100):r,c=divmod(i,10);clovek(s,(-3.6+c*.8,3.1-r*.78),b if i>=89 else a,1.05)
    s.cam((0,-13.6,11.2),(0,-.4,0),50,shift=(0,.03));s.render('d29-3',.4)
if W=='d31':
    Z=json.load(open(f'{DOPLATKY}/data/nove_ambulancie.json'))['zaznamy'];print(len(Z),sum(1 for z in Z if z[5]))
    s=S('doplatky');relief(s,he=.5);m=s.mat('#ffffff',e=.75);o=None;poc={}
    for z in Z:
        k=(round(z[5],2),round(z[6],2));poc[k]=poc.get(k,0)+1;x,y=xy(z[5],z[6]);b=vyska(z[5],z[6]);h=b+.22+.13*(poc[k]-1)
        o=s.cross((x,y,h),.075,m,up=True) if o is None else s.copy(o,(x,y,h))
    mapka(s,None);s.render('d31-1',.5)
    s=S('doplatky');s.floor();s.lights(.6,7);v=[n for _,n in D['nove']['odbory'][:5]];F=['#2dffa6','#ffb02e','#a08cff','#38c8ff','#ff7a8a']
    for i,n in enumerate(v):
        x=3-i*1.5
        for j in range(n):s.cyl((x,0,.2+j*.3),.42,.24,s.mat(F[i],e=.35,rough=.3),.05,n=40)
        s.cyl((x,0,.03),.5,.06,s.mat('#1a2c2a',rough=.3,coat=.5),.02);s.an(f't{i}',(x,0,.24+n*.3));s.an(f'd{i}',(x,-.7,0))
    s.cam((0,-15.5,5.2),(0,0,2.45),50);s.render('d31-2',.6)
    # telefón
    s=S('doplatky');s.floor();s.lights(.7,6);sk_=s.mat('#0d1413',rough=.18,coat=1);r=(math.radians(-68),0,math.radians(-16))
    import mathutils
    R=mathutils.Euler((math.radians(72),0,math.radians(-20))).to_matrix()
    def d(p,dim,m,b=.0):v=R@Vector(p);return s.box((v.x,v.y,v.z+2.35),dim,m,b,(math.radians(72),0,math.radians(-20)))
    d((0,0,0),(2.3,4.7,.26),s.mat('#c9d3d0',metal=1,rough=.2),.12);d((0,0,.135),(2.12,4.5,.03),sk_,.08);d((0,0,.153),(2.0,4.3,.01),s.mat('#07372a',e=.7),.0)
    v=R@Vector((0,-1.45,.2));g=s.cyl((v.x,v.y,v.z+2.35),.42,.1,s.mat('#22e08a',e=1),.04,rot=(math.radians(72),0,math.radians(-20)))
    s.an('displej',tuple(R@Vector((0,.7,.17))+Vector((0,0,2.35))));s.an('tl',tuple(R@Vector((0,-1.45,.3))+Vector((0,0,2.35))))
    for k in range(3):s.tor((v.x,v.y-.02,v.z+2.35),.62+k*.24,.018,s.mat('#22e08a',e=.9-.25*k),(math.radians(72),0,math.radians(-20)))
    s.cam((.4,-13.4,3.6),(0,0,2.3),50,shift=(0,.0));s.render('d31-3',.7)
