"""Animované kvízy: python3 pohyb-kvizy.py holi|krv|f4-rov [od do]  →  $GRAFIKA/film-<názov>/NNN.jpg (náhľad: PCT=30 KROK=30)
Scény sú v pôvodných súboroch, tu sa z nich rozhýbu predmety a kamera strieda zábery. Text pridá šablóna kvizFilm v reels.js."""
import math,os,re,sys,time
from importlib import import_module
W=sys.argv[1];OD,DO=(int(a) for a in sys.argv[2:4]) if len(sys.argv)>3 else (0,10**6);FPS=30;ZABERY=(0,2.4,6.8,9.8);DLZKA=13.0
SUBOR={'holi':'februar-1','krv':'februar-1-doplatky','f4-rov':'f4'}[W];N_=W.removeprefix('f4-');TU=os.path.dirname(os.path.abspath(__file__))
os.environ.setdefault('VZORKY','14');sys.argv=[SUBOR+'.py','nic'];globals().update({k:v for k,v in vars(import_module(SUBOR)).items() if not k.startswith('__')});W=N_
kod=re.search(rf"^if W=='{N_}':.*\n((?:    .*\n?)+)",open(f'{TU}/{SUBOR}.py').read(),re.M).group(1);kod=re.sub('^    ','',kod,flags=re.M)
SK={}
def skupina(n,f):
    """Všetko, čo f vytvorí, dostane spoločný prázdny predmet, ktorým sa hýbe"""
    p=set(bpy.data.objects);f();SK[n]=[o for o in bpy.data.objects if o not in p]
def zaves(n,stred):
    e=bpy.data.objects.new(n,None);bpy.context.collection.objects.link(e);e.location=stred;bpy.context.view_layer.update()
    for o in SK[n]:
        if o.parent is None:o.parent=e;o.matrix_parent_inverse=e.matrix_world.inverted()
    return e
def zacni(n):SK['_'+n]=set(bpy.data.objects)
def koniec(n):SK[n]=[o for o in bpy.data.objects if o not in SK['_'+n] and o.location.z>-50 and abs(o.location.x)<400]
def nahrad(*n):
    global kod
    for a,b in n:
        assert kod.count(a)==1,(kod.count(a),a);kod=kod.replace(a,b)
def os_(t,a,b):x=max(0,min(1,(t-a)/(b-a)));return x*x*(3-2*x)
def skok(t,T=.7,h=.3):return h*abs(math.sin(math.pi*t/T))
mix=lambda a,b,q:tuple(x+(y-x)*q for x,y in zip(a,b))
def kamera(p,na,l,posun=0):o=s.c;o.data.shift_y=posun;o.location=p;o.rotation_euler=(Vector(na)-Vector(p)).to_track_quat('-Z','Y').to_euler();o.data.lens=l
POSUN={'holi':(.085,-.085,.02,0),'krv':(.075,-.137,0,0),'rov':(.085,-.065,.03,0)} # kde je hore dlhý text, ide scéna nižšie, nad možnosťami vyššie
def zaber(t,Z):
    """Z = pre každý záber ((odkiaľ, kam, šošovka) na začiatku, to isté na konci)"""
    i=max(j for j,c in enumerate(ZABERY) if t>=c);a,b=Z[i];k=(ZABERY+(DLZKA,))[i+1];q=(t-ZABERY[i])/(k-ZABERY[i]);kamera(mix(a[0],b[0],q),mix(a[1],b[1],q),a[2]+(b[2]-a[2])*q,POSUN[W][i])
if W=='holi':
    nahrad(("s.render('f1-holi',.45)","None"),("for a in(.35,.35+math.pi/2","zacni('vrtula')\nfor a in(.35,.35+math.pi/2"),("s.point((X-.4,Y-2.6,z+1.6)","koniec('vrtula');MLYN=A\ns.point((X-.4,Y-2.6,z+1.6)"),("osoba(s,(1.0,-2.4,.06),'#c8102e',1.3,math.pi+.4,False);osoba(s,(1.45,-2.2,.06),'#1f7ae0',.95,math.pi-.3,False)","OS=[osoba(s,(1.0,-2.4,.06),'#c8102e',1.3,math.pi+.4,False),osoba(s,(1.45,-2.2,.06),'#1f7ae0',.95,math.pi-.3,False)]"))
    exec(kod);v=zaves('vrtula',MLYN);ob=s.mat('#8fa6c8',rough=1,e=.05);OBL=[]
    for i in range(4):q=spoj(s,[s.sph((a,0,b),r,ob,(1.25,.6,.75),16) for a,b,r in((-.6,0,.5),(0,.15,.7),(.65,0,.52))]);q.location=(0,13,8);OBL.append(q)
    Z=[(((-3.6,-6.4,.7),(-1.3,1,3.0),28),((-2.3,-5.8,.9),(-1.4,1,3.1),30)),(((1.2,-15.6,6.0),(.3,.4,2.0),40),((-1.0,-14.0,5.4),(.3,.4,2.1),41)),(((3.4,-4.2,1.2),(.6,1.6,2.1),27),((1.9,-5.4,1.5),(-.4,1.6,2.4),27)),(((-2.2,-13.2,4.2),(.1,.6,2.2),34),((1.6,-15.4,6.6),(.1,.6,1.9),34))]
    def stav(t):
        v.rotation_euler=(0,t*1.15,0);zaber(t,Z)
        for i,o in enumerate(OBL):o.location=(-9+(i*5.1+t*.75)%20,11.5+i%2,6.4+(i*1.7)%2.6)
        for i,o in enumerate(OS):o.location.x=(1.0,1.45)[i]-.13*t+.5;o.location.z=.06+skok(t+i*.2,.42,.09);o.rotation_euler.y=.1*math.sin(t*7.5+i)
if W=='krv':
    nahrad(("s.render('f1-krv',.45)","None"),("napis(s,'? kg',(-.75,-1.15,.17),.24,s.mat('#2dffa6',e=2.2))","T1=napis(s,'? kg',(-.75,-1.15,.17),.24,s.mat('#2dffa6',e=2.2));T2=napis(s,'50 kg',(-.75,-1.15,.17),.24,s.mat('#2dffa6',e=2.2))"),("osoba(s,(-.75,.1,.32),'#1f7ae0',3.6,.12,False)","CL=osoba(s,(-.75,.1,.32),'#1f7ae0',3.6,.12,False)"),("s.sph((X,.3,z+.95),.85,r,n=44)","zacni('kvapka');s.sph((X,.3,z+.95),.85,r,n=44)"),("s.point((X,-1.6,z+1.4)","koniec('kvapka');KV=(X,.3,z+.1);s.point((X,-1.6,z+1.4)"))
    exec(kod);v=zaves('kvapka',KV);sr=s.mat('#ff4a5a',rough=.2,coat=1,e=.9);KR=[]
    for i in range(12):a=s.sph((0,0,.0),.09,sr,(1,1,1.25),14);b=s.cyl((0,0,.13),.07,.17,sr,n=14,r2=.005);q=spoj(s,[a,b]);KR.append(q)
    Z=[(((-2.2,-5.6,1.0),(-.6,0,1.35),25),((-1.7,-5.0,1.2),(-.5,0,1.5),25)),(((1.3,-15.0,4.8),(.3,.2,2.0),47),((-.8,-13.4,4.2),(.3,.2,2.0),45)),(((-1.9,-4.6,1.1),(-.7,-.9,.55),30),((-.3,-4.2,1.0),(-.7,-.9,.55),34)),(((2.6,-10.6,3.2),(.5,.2,2.1),31),((.1,-13.4,4.3),(.3,.2,2.1),42))]
    def stav(t):
        zaber(t,Z);o=CL;p=.32+(3.2*(1-min(1,t/.45)**2) if t<.45 else .5*math.exp(-(t-.45)*3)*abs(math.sin((t-.45)*8)))
        if t>=6.9:p=.32+skok(t-6.9,.62,.45)
        o.location.z=p;o.rotation_euler=(0,.07*math.sin(t*3.1),.12+.22*math.sin(t*1.7));T1.hide_render=t>=7.15;T2.hide_render=t<7.15
        h=skok(t,.58,.42);q=1+.1*math.cos(2*math.pi*t/.58);v.location=(KV[0],KV[1],KV[2]+h);v.scale=(q**-.5,q**-.5,q);v.rotation_euler=(0,.12*math.sin(t*5.4),.3*math.sin(t*1.5))
        for i,o in enumerate(KR):f=(t*.33+i/12*2.999)%1;o.location=(-3.6+7.4*((i*.618)%1),1.6+(i%3)*.6,5.9-6.2*f);o.scale=(min(1,f*8),)*3
if W=='rov':
    nahrad((";kon(s,'rov')",";bez_odleskov()"),("s.box((0,.6,3.4),(6.3,.16,.16),zl,.04)","RAM=s.box((0,.6,3.4),(6.3,.16,.16),zl,.04)"),("X=q*2.75;","X=q*2.75;zacni('m%d'%q);"),("for a,b in((-.7,.1),(0,.45),(.7,.1),(-.35,-.45),(.35,-.45))]","for a,b in((-.7,.1),(0,.45),(.7,.1),(-.35,-.45),(.35,-.45))];koniec('m%d'%q)"),("osoba(s,(0,2.2,z),'#5a2f6c',3.0,0,False)","ZS_=z;PR=osoba(s,(0,2.2,z),'#5a2f6c',3.0,0,False)"),("otaz(s,0,2.0,z+3.75,1.2)","zacni('ot');otaz(s,0,2.0,z+3.75,1.2);koniec('ot')"))
    exec(kod);m=[zaves('m-1',(-2.75,.6,3.35)),zaves('m1',(2.75,.6,3.35))];ot=zaves('ot',(0,2.0,ZS_+3.75));LU=[(o,o.location.z) for n in('m-1','m1') for o in SK[n] if o.type=='MESH' and len(o.data.vertices)>400 and 1.0<o.location.z<1.2]
    Z=[(((-5.4,-4.4,2.2),(-1.7,.6,1.9),26),((-4.2,-5.4,2.0),(-1.2,.6,2.0),26)),(((1.6,-16.4,6.2),(0,.4,2.4),44),((-1.0,-15.0,5.4),(0,.4,2.4),43)),(((3.3,-4.6,3.7),(.2,1.9,3.4),29),((1.9,-5.6,4.2),(.2,1.9,3.3),30)),(((-2.4,-13.4,4.6),(0,.4,2.5),38),((1.4,-15.4,5.8),(0,.4,2.5),41))]
    def stav(t):
        zaber(t,Z);k=os_(t,7.3,8.3);a=(1-k)*.15*math.sin(t*2.6)+k*(.2+.03*math.sin(t*4)*math.exp(-(t-8.3)*.5 if t>8.3 else 0))
        RAM.rotation_euler=(0,a,0)
        for q,e in zip((-1,1),m):e.location=(q*2.75*math.cos(a),.6,3.4-.05-q*2.75*math.sin(a));e.rotation_euler=(0,.09*math.sin(t*2.9+q),.05*math.sin(t*2))
        ot.location.z=ZS_+3.75+.12*math.sin(t*4);ot.rotation_euler=(0,0,.5*math.sin(t*2.4));ot.scale=(max(.001,1-os_(t,7.0,7.3)) if t>=6.8 else .001,)*3
        PR.location.z=ZS_+(skok(t-7.0,.6,.32) if t>7 else .04*math.sin(t*4));PR.rotation_euler=(0,.05*math.sin(t*3),.35*math.sin(t*1.6)*(1-k))
KAM=f'{PRAC}/film-{W}';os.makedirs(KAM,exist_ok=True);r=s.sc.render;s.sc.cycles.max_bounces=3;s.sc.cycles.use_adaptive_sampling=True;s.sc.cycles.adaptive_threshold=.05;s.sc.cycles.seed=3;r.use_persistent_data=True
r.resolution_percentage=int(os.environ.get('PCT','60'));r.image_settings.file_format='JPEG';r.image_settings.quality=93
for i in range(OD,min(DO,int(DLZKA*FPS)),int(os.environ.get('KROK','1'))):
    f=f'{KAM}/{i:03d}.jpg'
    if os.path.exists(f) and not os.environ.get('ZNOVA'):continue
    c=time.time();stav(i/FPS);r.filepath=f;bpy.ops.render.render(write_still=True);print(i,round(time.time()-c,1),'s',flush=True)
