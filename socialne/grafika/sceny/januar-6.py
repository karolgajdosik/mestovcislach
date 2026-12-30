"""Scény videí Mesta v číslach na 16. až 31. januára 2027: python3 januar-6.py <názov> (náhľad PCT=35), všetky 1080 × 1920.
Mapy: hran zosu kost rado popr; kraje: zilk pres trna; ostatné: dudi voda krem migr kand sus vyro hlas snin most sev skol stur stro zast. Hranice obcí a rieky z OpenStreetMap sú v januar-6.json."""
import os
from importlib import import_module
os.environ.setdefault('VZORKY','36') # s odšumením stačí a vykreslí sa takmer dvakrát rýchlejšie
globals().update({k:v for k,v in vars(import_module('januar-4-fakticka')).items() if not k.startswith('__')})
_n4=import_module('januar-4');hory,zem,budovy,_mesh=_4.hory,_4.zem,_4.budovy,_n4._mesh
rnd.seed(61);RN={**R,**NOC};RS={**R,**STUDIO};J6=json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/januar-6.json'));C6=['#c8102e','#1f7ae0','#23b39a','#ffb52e','#8b5cf6','#ff6a3c']
OB=lambda f:json.load(open(f'{KOREN}/data/obce/{f}.json'));ZO={o['kod']:o for o in OB('zoznam')['obce']}
def ram(s,e=1250,k=.7,z=-.06):vecer(s,10,k);s.area((0,-11,10),(0,0,0),5,e,(1,.91,.77),True);s.floor(z,(.006,.011,.026),.4)
def mapcam(s,dy=0):s.floor(-.12);s.lights(.95);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-12.4,13.2),(0,dy,0),34.6)
def lampa6(s,x,y,z=0,k=1):s.cyl((x,y,z+.55*k),.03*k,1.1*k,s.mat('#26364a',rough=.5),n=8);s.sph((x,y,z+1.15*k),.1*k,s.mat('#ffd98a',e=4),n=12)
def hrad6(s,c='#e9dfc8',k='#9c3d2c'):
    """Hrad na skale: veže s kužeľovými strechami, múr, svietiace okná"""
    b=s.mat(c,rough=.8);kr=s.mat(k,rough=.6);w=s.mat('#ffc870',e=3);sk_=s.mat('#6b747d',rough=.95);o=[s.cyl((0,0,.3),1.25,.6,sk_,n=9,r2=.95),s.box((0,.1,.95),(1.5,.9,.7),b,.02),strecha(s,0,.1,1.28,1.65,1.05,.5,kr,.06),stit(s,0,.1,1.3,1.5,.9,.46,b)]
    for x,y,r,h in((-.85,.0,.24,1.25),(.88,.05,.22,1.0),(.25,.45,.28,1.75)):o+=[s.cyl((x,y,.55+h/2),r,h,b,n=20),s.cyl((x,y,.55+h+.26),r*1.3,.55,kr,n=20,r2=.01),s.box((x,y-r,.55+h*.72),(.09,.04,.16),w)]
    o+=[s.box((-.4+i*.4,-.36,1.0),(.13,.03,.22),w) for i in range(3)]+[s.box((0,-.62,.75),(1.9,.1,.34),b,.01)]+[s.box((-.85+i*.243,-.62,.97),(.12,.1,.12),b) for i in range(8)];e=spoj(s,o);schovaj(e);return e
def drevkost(s):
    """Drevený kostolík: zrub, šindľové strechy, tri vežičky"""
    d=s.mat('#8a5a32',rough=.85);t=s.mat('#4a3020',rough=.85);w=s.mat('#ffc260',e=3.4);z=s.mat('#ffd35a',e=1);o=[s.box((0,0,.06),(2.1,.95,.12),s.mat('#7b828a',rough=.9))]
    for x,a,h,v in((.62,.62,.55,.55),(.0,.78,.72,.95),(-.68,.56,.6,1.45)):
        o+=[s.box((x,0,.12+h/2),(a,.8 if a>.6 else .62,h),d,.01)]+[s.box((x,-(.4 if a>.6 else .31)-.005,.2+i*.12),(a+.02,.03,.018),t) for i in range(int(h/.12))];q=s.cyl((x,0,.12+h+.22),a*.86,.5,t,n=4,r2=.12);q.rotation_euler=(0,0,math.pi/4);o+=[q,s.box((x,0,.12+h+.42+v*.18),(.26,.26,v*.36),d),s.cyl((x,0,.12+h+.42+v*.36+.17),.25,.36,t,n=8,r2=.01),s.box((x,0,.12+h+.42+v*.36+.46),(.02,.02,.24),z),s.box((x,0,.12+h+.42+v*.36+.5),(.12,.02,.02),z),s.box((x,-(.4 if a>.6 else .31)-.02,.12+h*.55),(.13,.03,.2),w)]
    e=spoj(s,o);schovaj(e);return e
def region(s,n,sir=7.3,zs=1.0,st=PRIR,Y=0,he=1.2):
    """Vyrezaný kraj zo skutočného terénu, vráti funkciu poloha -> bod na povrchu"""
    from PIL import Image as Im,ImageDraw as Dr
    t=teren_data();E,lo,la=t['E'],t['lo'],t['la'];r=max(next(k for k in G['kraje'] if k['n']==n)['r'],key=len);P=[xy(b,a) for a,b in r];x0,x1=min(p[0] for p in P),max(p[0] for p in P);y0,y1=min(p[1] for p in P),max(p[1] for p in P);k=min(sir/(x1-x0),6.6/(y1-y0));cx,cy=(x0+x1)/2,(y0+y1)/2;ZZ=zs/1000
    F=lambda a,b:((xy(a,b)[0]-cx)*k,(xy(a,b)[1]-cy)*k+Y);H=lambda a,b,z=0:(*F(a,b),vyska(a,b,ZZ,.25)+z)
    im=Im.new('L',(len(lo),len(la)));ii=lambda a,b:(np.interp(a,lo,range(len(lo))),np.interp(b,la,range(len(la))));Dr.Draw(im).polygon([ii(a,b) for a,b in r],fill=1);M=np.asarray(im)>0
    X=((lo-19.7)*1.74-cx)*k;Yy=((la-48.68)*1.74*KK-cy)*k+Y;f=M[:-1,:-1]&M[1:,:-1]&M[:-1,1:]&M[1:,1:];idx=np.arange(E.size).reshape(E.shape);Q=np.stack([idx[:-1,:-1][f],idx[:-1,1:][f],idx[1:,1:][f],idx[1:,:-1][f]],1);u,inv=np.unique(Q,return_inverse=True);XX,YY=np.meshgrid(X,Yy)
    o=siet(s,np.stack([XX.ravel()[u],YY.ravel()[u],.25+E.ravel()[u]*ZZ],1).tolist(),inv.reshape(-1,4).tolist(),s.mat('#ffffff'),True);C=ramp(E.ravel()[u],st);me=o.data;a=me.color_attributes.new('C','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.concatenate([C,np.ones((len(C),1))],1).astype(np.float32).ravel())
    m=bpy.data.materials.new('kr');m.use_nodes=True;nt=m.node_tree;at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='C';nt.links.new(at.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']);nt.nodes['Principled BSDF'].inputs['Roughness'].default_value=.8;me.materials.clear();me.materials.append(m)
    O_=[(*F(b,a),vyska(b,a,ZZ,.25)) for a,b in r];n_=len(O_);siet(s,[p for p in O_]+[(x,y,-.25) for x,y,_ in O_],[(i,(i+1)%n_,(i+1)%n_+n_,i+n_) for i in range(n_)],s.mat('#23465a',rough=.6));s.line([(x,y,z+.02) for x,y,z in O_],.022,s.mat('#7fe3ff',e=he),True);return H
def zosadit(s,o,p,k=1,rz=0,sv=10):s.copy(o,p,(0,0,rz),(k,)*3);sv and s.point((p[0],p[1]-.9*k,p[2]+.7*k),sv*k,(1,.68,.3),.15)
if W=='hran': # oranžová: bližšie za hranice, modrá: bližšie do krajského mesta
    s=S('mesto',**R);B=set(J6['blizsie_za_hranice']);print(len(B),len(ZO));relief(s,he=.9,farba=vypln([(*o['poloha'],k in B) for k,o in ZO.items() if o['poloha']],[(0,'#2f6fe0'),(1,'#ff9a2e')],1),rough=.6)
    for n in('Bratislava','Trnava','Trenčín','Nitra','Žilina','Banská Bystrica','Prešov','Košice'):spendlik(s,*next(o['poloha'] for o in ZO.values() if o['nazov']==n),s.mat('#ffffff',e=1.6),.42,.075,n)
    x,y=xy(48.72,18.95);s.an('stred',(x,y,.5));x,y=xy(49.2,21.9);s.an('vych',(x,y,.5));mapcam(s);s.render('j6-hran',.4)
if W=='zosu': # počet zosuvov v obci
    s=S('mesto',**R);g=OB('geologia')['obce'];print(sum(o.get('n',0) for o in g.values()));relief(s,he=.6,farba=vypln([(*o['poloha'],math.sqrt(g.get(k,{}).get('n',0))) for k,o in ZO.items() if o['poloha']],[(0,'#1f4a55'),(1,'#3f6f5a'),(3,'#d9a23c'),(7,'#ff6a2c'),(12,'#ff2f3f')],1),rough=.65)
    for n in('Nová Bystrica','Handlová','Zázrivá','Stakčín','Oščadnica'):
        k,o=next((k,o) for k,o in ZO.items() if o['nazov']==n);v=g[k]['n'];x,y=xy(*o['poloha']);z=vyska(*o['poloha']);h=.25+v/230*1.0;s.cyl((x,y,z+h/2),.085,h,s.mat('#ff4a3c',e=.9,rough=.4),n=20,r2=.05);s.tor((x,y,z+.03),.15,.018,s.mat('#ffd23e',e=2.2));s.an(n,(x,y,z+h));print(n,v)
    mapcam(s);s.render('j6-zosu',.4)
if W=='kost': # osem drevených kostolov UNESCO na ich miestach
    s=S('mesto',**R);relief(s,he=.6,st=[(90,'#2b5a52'),(400,'#2f6b4a'),(800,'#27593f'),(1200,'#5b7a78'),(1700,'#bccbd6'),(2300,'#ffffff')]);p=drevkost(s);PO={'Hervartov':(.0,.0),'Tvrdošín':(0,0),'Kežmarok':(0,0),'Leštiny':(0,0),'Hronsek':(0,0),'Bodružal':(.16,.12),'Ladomirová':(-.18,-.1),'Ruská Bystrá':(0,0)}
    for n,(dx,dy) in PO.items():la,lo=next(o['poloha'] for o in ZO.values() if o['nazov']==n);x,y=xy(la,lo);z=vyska(la,lo);s.copy(p,(x+dx,y+dy,z-.03),(0,0,.25),(.36,)*3);s.point((x+dx,y+dy-.4,z+.4),5,(1,.68,.3),.08);s.an(n,(x+dx,y+dy,z+.75));s.an(n+'_d',(x+dx,y+dy-.2,z))
    mapcam(s);s.render('j6-kost',.45)
if W=='rado': # radón z geologického podložia
    s=S('mesto',**R);g=OB('geologia')['obce'];U={'nízke':0,'stredné':1,'vysoké':2};relief(s,he=.7,farba=vypln([(*o['poloha'],U[g[k]['radon']]) for k,o in ZO.items() if o['poloha'] and g.get(k,{}).get('radon') in U],[(0,'#2f8f7a'),(1,'#e0a63a'),(2,'#ff3a4a')],1),rough=.65)
    for k,o in ZO.items():
        if g.get(k,{}).get('radon')=='vysoké':x,y=xy(*o['poloha']);z=vyska(*o['poloha']);s.sph((x,y,z+.5),.13,s.mat('#ff3a4a',e=1.8),n=20);s.cyl((x,y,z+.22),.02,.45,s.mat('#ffffff',rough=.4),n=8);[s.tor((x,y,z+.03+i*.0),.16+i*.13,.014,s.mat('#ff6a6a',e=1.8-i*.4)) for i in range(3)];s.an(o['nazov'],(x,y,z+.66));print(o['nazov'])
    mapcam(s);s.render('j6-rado',.4)
if W=='popr': # rieky, Poprad oranžový
    s=S('mesto',**R);relief(s,he=.6,st=[(90,'#234a4a'),(400,'#2a5a48'),(800,'#2b5f45'),(1200,'#56706f'),(1700,'#aebfca'),(2300,'#ffffff')]);po=lambda n:n.split(' / ')[0]
    from shapely.geometry import Point as SP,Polygon as SG
    sr=[SG([(a,b) for a,b in r]) for k in G['kraje'] for r in k['r']];vnutri=lambda a,b:any(q.covers(SP(a,b)) for q in sr)
    for n,L in J6['rieky'].items():
        P_=n=='Poprad';m=s.mat('#ff9a2e',e=2.6) if P_ else s.mat('#4fb8ff',e=.9)
        for r in L:
            cur=[]
            for a,b in [*r,None] if 0 else r+[(0,0)]:
                if a and vnutri(a,b):cur.append((*xy(b,a),vyska(b,a)+.02))
                else:
                    if len(cur)>1:s.line(cur,.045 if P_ else(.03 if po(n) in('Dunaj','Váh') else .02),m)
                    cur=[]
    x,y=xy(49.31,20.72);s.an('P',(x,y,.7));mapcam(s);s.render('j6-popr',.5)
if W=='zilk': # Žilinský kraj
    s=S('mesto',**RN);ram(s,1100,.75,-.3);H=region(s,'Žilinský kraj',7.4,.62);h=hrad6(s);B=budovy(s);D=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);zosadit(s,h,H(49.262,19.358),.62,.2)
    for la,lo,n in((49.223,18.74,5),(49.066,18.92,3),(49.08,19.61,3),(49.08,19.31,3),(49.436,18.79,3)):
        p=H(la,lo);[s.copy(B[(i*2+n)%5],(p[0]+(i-(n-1)/2)*.24,p[1]+(i%2)*.18,p[2]-.05),None,(.62,)*3) for i in range(n)];s.point((p[0],p[1]-.6,p[2]+.5),9,(1,.7,.35),.12)
    k=kostol(s,False);k.location=H(49.21,18.78);k.scale=(.34,)*3;o_=_4.import_module('januar-3').ovca(s)
    for i,(la,lo) in enumerate(((49.4,19.45),(49.36,19.3),(48.98,19.2),(49.3,19.02),(48.96,18.8),(49.2,19.55))):p=H(la,lo);s.copy(o_,p,(0,0,i),(.75,)*3)
    s.an('u',(0,2.9,.8));s.an('l',(-2.6,-2.6,.2));s.an('r',(2.5,-2.4,.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,-.1,.3),42);s.render('j6-zilk',.45)
if W=='pres': # Prešovský kraj a deti
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Prešovský kraj',7.7,.5);h=hrad6(s,'#d9cfb8','#8a8f96');B=budovy(s);zosadit(s,h,H(49.0,20.768),.5,.1);k=kostol(s,False);k.location=H(49.292,21.276);k.scale=(.36,)*3
    for la,lo,n in((48.998,21.24,5),(49.057,20.298,4),(48.935,21.906,3),(48.988,22.15,2)):p=H(la,lo);[s.copy(B[(i*2+n)%5],(p[0]+(i-(n-1)/2)*.22,p[1]+(i%2)*.16,p[2]-.05),None,(.56,)*3) for i in range(n)];s.point((p[0],p[1]-.6,p[2]+.5),8,(1,.7,.35),.12)
    for i in range(18):x=-3.3+i*.39;y=-2.75+.12*(i%2);osoba(s,(x,y,-.3),C6[i%6],.85,rnd.uniform(-.25,.25),False)
    s.cyl((0,-2.7,-.29),4.0,.02,s.mat('#14233f',rough=.4,coat=.5),n=80).scale=(1,.16,1);s.an('u',(0,2.0,.8));s.an('l',(-2.2,-1.6,.2));s.an('r',(2.2,-1.6,.2));s.an('deti',(0,-3.2,-.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,-.6,.2),41);s.render('j6-pres',.45)
if W=='trna': # Trnavský kraj: roviny, polia, Trnava s vežami, Dunaj
    s=S('mesto',**RN);ram(s,1150,.75,-.3);H=region(s,'Trnavský kraj',6.4,.7,[(90,'#5f8f4a'),(140,'#7d9f4c'),(200,'#5f9450'),(350,'#2f7a45'),(700,'#27693f')]);B=budovy(s);D=domy(s);k=kostol(s,False);schovaj(k);p=H(48.372,17.588)
    for dx,dy,q in((-.42,.12,.4),(.02,.3,.46),(.44,.08,.4)):s.copy(k,(p[0]+dx,p[1]+dy,p[2]),(0,0,0),(q,)*3)
    [s.copy(D[i%4],(p[0]-.6+i*.3,p[1]-.3,p[2]),None,(.26,)*3) for i in range(5)];s.point((p[0],p[1]-.9,p[2]+.6),13,(1,.7,.35),.15)
    for la,lo,n in((48.59,17.83,3),(48.43,17.8,3),(47.99,17.62,4),(48.68,17.36,3),(48.28,17.73,2)):q=H(la,lo);[s.copy(B[(i*2+n)%5],(q[0]+(i-(n-1)/2)*.2,q[1]+(i%2)*.14,q[2]-.03),None,(.5,)*3) for i in range(n)];s.point((q[0],q[1]-.5,q[2]+.4),6,(1,.7,.35),.12)
    kl=s.mat('#ffcf4a',rough=.7,e=.25);st_=spoj(s,[s.cyl((0,0,.13),.1,.26,kl,n=10,r2=.05),s.cyl((0,0,.3),.05,.12,kl,n=10,r2=.12)]);schovaj(st_)
    for la,lo in((48.17,17.62),(48.07,17.76),(48.52,17.62),(48.04,17.45)):q=H(la,lo);[s.copy(st_,(q[0]+(i%4-1.5)*.17,q[1]+(i//4-.5)*.2,q[2]),None,(.72,)*3) for i in range(8)]
    s.an('u',(0,3.4,.6));s.an('l',(-2.4,-.3,.2));s.an('r',(2.3,.6,.2));hviezdy(s,120,14,16,6,15);s.cam((0,-14.2,12.6),(0,.0,.3),43);s.render('j6-trna',.45)
if W=='dudi': # malé mestečko pod lupou
    s=S('mesto',**RS);studio(s,.85,820);s.cyl((0,0,.12),2.7,.24,s.mat('#2f6b45',rough=.85),.06,n=80);s.tor((0,0,.05),2.78,.035,s.mat('#7eeaff',e=1.8));D=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T);k=kostol(s,False);k.location=(.15,1.05,.24);k.scale=(.95,)*3;s.cyl((0,-.45,.25),.95,.03,s.mat('#8a93a5',rough=.8),n=50)
    for a in np.linspace(.15,2*math.pi-.35,9):s.copy(D[int(a*3)%4],(1.75*math.cos(a+1.1),1.55*math.sin(a+1.1)-.1,.24),(0,0,.25*math.cos(a+1.1)*-1),(.78,)*3)
    for a in np.linspace(0,2*math.pi,17)[:-1]:s.copy(rnd.choice(T),(2.38*math.cos(a),2.38*math.sin(a),.22),None,(.62,)*3)
    s.cyl((0,-.45,.36),.3,.2,s.mat('#dfe6f2',rough=.5),.03,n=24);s.sph((0,-.45,.5),.16,s.mat('#7ecbff',e=.7),n=16);s.point((0,-1.6,1.6),40,(1,.72,.4),.3);[osoba(s,(x,y,.26),c,.5,o_,False) for x,y,c,o_ in((-.55,-.75,'#c8102e',.4),(.6,-.8,'#1f7ae0',-.4),(-.2,-1.05,'#ffb52e',.1),(.25,-1.1,'#8b5cf6',0))];lampa6(s,-1,-1.0,.24,.7);lampa6(s,1,-1.0,.24,.7)
    ko=s.mat('#ffc23a',metal=.85,rough=.2,e=.1);l_=[s.tor((0,0,0),1.75,.13,ko),s.cyl((0,0,0),1.7,.02,s.mat('#d8f3ff',rough=.02,alpha=.035),n=80),s.cyl((0,-2.95,0),.17,2.3,s.mat('#7a2030',rough=.35,coat=.8),.06),s.cyl((0,-1.95,0),.14,.35,ko)];l_[2].rotation_euler=l_[3].rotation_euler=(math.pi/2,0,0);e=spoj(s,l_);e.location=(1.15,-1.5,2.35);e.rotation_euler=(.72,0,.72);e.scale=(.72,)*3
    s.cam((0,-14.5,9.2),(.1,-.1,1.1),42);s.render('j6-dudi',.45)
if W=='voda': # sto dielikov územia, modré sú voda
    s=S('mesto',**RN);ram(s,1300);u=OB('uzemie')['obce'];tr=[s.box((0,0,0),(.27,.27,.1),s.mat(c,rough=.85),.02) for c in('#3b8f4a','#4d9a55','#2f7d45')];vo=[s.box((0,0,0),(.27,.27,.07),s.mat(c,rough=.06,coat=1,e=.22),.02) for c in('#1f8fe0','#2f9fe8')];schovaj(*tr,*vo);D=domy(s);T=[strom(s,0,z) for z in ZELE];schovaj(*T)
    lo_=spoj(s,[s.box((0,0,.07),(.5,.2,.1),s.mat('#f4f1ea',rough=.4),.04),s.box((-.05,0,.17),(.2,.14,.12),s.mat('#e0304a',rough=.4),.02),s.cyl((.1,0,.34),.012,.5,s.mat('#e8eef5'),n=6),siet(s,[(.12,0,.16),(.36,0,.2),(.12,0,.58)],[(0,1,2)],s.mat('#ffd23e',rough=.6,e=.3))]);schovaj(lo_)
    for i,(n,(X,Y)) in enumerate(zip(('Hamuliakovo','Kalinkovo','Šamorín','Zalužice'),((-1.95,1.95),(1.95,1.95),(-1.95,-2.15),(1.95,-2.15)))):
        k=next(k for k,o in ZO.items() if o['nazov']==n);p=u[k]['p']['voda'];m=round(p);print(n,p,m);s.box((X,Y,-.02),(3.35,3.35,.1),s.mat('#14233c',rough=.4,coat=.4),.03)
        bun=sorted([(a,b) for a in range(10) for b in range(10)],key=lambda q:q[1]+1.3*math.sin(q[0]*.7+i)+(.0 if i<3 else .6*abs(q[0]-4.5)));V_=set(bun[:m])
        for a in range(10):
            for b in range(10):x,y=X+(a-4.5)*.325,Y+(b-4.5)*.325;s.copy((vo if (a,b) in V_ else tr)[(a*3+b)%(2 if (a,b) in V_ else 3)],(x,y,.07 if (a,b) in V_ else .1))
        for j,(a,b) in enumerate(((1,9),(4,9),(7,9),(2,7),(6,7),(8,8))):(a,b) not in V_ and s.copy(D[(j+i)%4],(X+(a-4.5)*.325,Y+(b-4.5)*.325,.15),(0,0,rnd.uniform(-.2,.2)),(.4,)*3)
        for a,b in((0,8),(3,8),(5,8),(9,9),(9,7),(0,6)):(a,b) not in V_ and s.copy(rnd.choice(T),(X+(a-4.5)*.325,Y+(b-4.5)*.325,.14),None,(.55,)*3)
        s.copy(lo_,(X-.5,Y-1.2,.11),(0,0,.3),(1.15,)*3);s.copy(lo_,(X+.8,Y-.85,.11),(0,0,-.4),(.85,)*3);s.point((X,Y+.6,1.0),8,(1,.75,.4),.2);s.an(f'd{i}',(X,Y-1.75,.05))
    hviezdy(s,110,14,16,6,14);s.cam((0,-14.6,13.4),(0,-.1,.1),42);s.render('j6-voda',.4)
if W=='krem': # mestský hrad v horách, banícke mesto
    s=S('mesto',**RN);f=lambda x,y:1.5*math.exp(-((x-.1)**2/3.2+(y-1.5)**2/2.4))+max(0,y-4)*.35+.18*max(0,abs(x)-3.0)**1.5;krajina(s,f,-15,15,-9,20,'#2b6446');vecer(s,10,.75);s.area((-5,-11,9),(0,0,1.5),5,900,(1,.88,.68),True);h=hrad6(s,'#f1e4c4','#a8432f');zosadit(s,h,(.1,1.5,f(.1,1.5)-.62),1.3,.0,30);D=domy(s)
    mu=s.mat('#d8c8a4',rough=.9);[s.box((.1+2.25*math.cos(a),1.35+1.75*math.sin(a),f(.1+2.25*math.cos(a),1.35+1.75*math.sin(a))+.2),(.46,.14,.5),mu,.02,(0,0,a+math.pi/2)) for a in np.linspace(math.pi*1.02,math.pi*1.98,15)]
    for i,(x,y) in enumerate(((-3.2,.6),(-3.0,-.9),(-1.9,-1.5),(-.7,-1.75),(.6,-1.75),(1.8,-1.5),(3.0,-.9),(3.3,.6),(-2.6,-2.6),(2.7,-2.6))):s.copy(D[i%4],(x,y,f(x,y)),(0,0,-x*.1),(.95,)*3);i%2 or s.point((x,y-1,f(x,y)+.6),14,(1,.66,.3),.15)
    mi=minca(s,R=.3);schovaj(mi);[s.copy(mi,(-.55+j*.55+rnd.uniform(-.03,.03),-3.0+.1*j,.1+i*.075),(0,0,rnd.uniform(0,3)),(1.0,)*3) for j,n in enumerate((5,9,6)) for i in range(n)];s.point((0,-4.2,1.2),18,(1,.85,.5),.2)
    les(s,f,lambda x,y:(y>3.4 or abs(x)>3.9 and y>-3) ,420,-13,13,-3,17,(.9,1.7),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.4,7.2),(0,.3,1.5),36);s.render('j6-krem',.45)
if W=='migr': # kufor = 100 ľudí, o ktorých viac prišlo než odišlo
    s=S('mesto',**RS);studio(s,.85,900);po=OB('pohyb');V_=[(2016,3950),(2017,3724),(2018,3953),(2019,3646),(2020,4359),(2021,2334),(2022,998),(2023,1393),(2024,2412),(2025,1455)];C=['#ff8a3c','#23b39a','#3f8fff','#ffc23a','#c8102e','#8b5cf6'];ku=[]
    for c in C:m=s.mat(c,rough=.4,coat=.6);t=s.mat('#2a2f3a',rough=.5);ku.append(spoj(s,[s.box((0,0,.0),(.3,.26,.19),m,.03),s.box((-.09,-.0,.0),(.03,.27,.2),t),s.box((.09,0,0),(.03,.27,.2),t),s.box((0,-.15,.0),(.1,.03,.035),s.mat('#ffd98a',metal=.7,rough=.3),.01)]))
    schovaj(*ku)
    for i,(r,v) in enumerate(V_):
        X=(i-4.5)*.77;n=round(v/100);s.box((X,0,.05),(.7,.62,.1),s.mat('#14233f',rough=.35,coat=.5),.02);print(r,v,n)
        for j in range(n):s.copy(ku[(j*5+i)%6],(X+(-.165 if j%2 else .165),rnd.uniform(-.03,.03),.2+(j//2)*.2),(0,0,rnd.uniform(-.06,.06)))
        s.an(f'r{r}',(X,-.35,-.12));s.an(f'h{r}',(X,0,.2+-(-n//2)*.2))
    for x,c in((-3.4,'#c8102e'),(-2.9,'#1f7ae0'),(2.6,'#ffb52e'),(3.1,'#23b39a')):osoba(s,(x,-1.5,0),c,1.15,math.pi+rnd.uniform(-.4,.4),False);s.copy(ku[int(abs(x)*3)%6],(x+.33,-1.55,.12),None,(1.2,)*3)
    s.cam((0,-15.5,5.4),(0,-.1,2.0),35.5);s.render('j6-migr',.45)
if W=='kand': # preteky s jediným bežcom
    s=S('mesto',**RN);ram(s,1200,.7,-.02);dr=s.mat('#b5452f',rough=.8);s.poly([(-4.087,-13),(4.087,-13),(2.9,5.4),(-2.9,5.4)],-.05,.04,dr);bi=s.mat('#ffffff',e=.35,rough=.6);s.poly([(-20,-20),(20,-20),(20,20),(-20,20)],-.1,-.03,s.mat('#2b6446',rough=.9))
    for i in range(7):x=(i-3);s.line([(x*1.357,-13,.05),(x*.967,5.4,.05)],.028,bi)
    for i in range(6):x=(i-2.5);i!=2 and [s.box((x*1.14+q*.16,-1.6,.17),(.13,.5,.16),s.mat('#ffc23a',rough=.4,coat=.5),.03,(-.45,0,0)) for q in(-1,1)]
    for x in(-3.1,3.1):s.cyl((x,2.2,1.5),.09,3.0,s.mat('#e8eef5',metal=.5,rough=.3),n=16)
    s.box((0,2.2,3.0),(6.4,.18,.95),s.mat('#1f4fc0',rough=.4,coat=.6),.08);[s.box((-3.0+i*.24,2.09,3.0+(.12 if (i+j)%2 else -.12)-.0+j*.0),(.24,.03,.24),s.mat('#ffffff' if j else '#10141c',rough=.6,e=.2 if j else 0)) for i in range(26) for j in(0,1)]
    s.line([(-3.0,2.0,1.0),(0,1.7,.92),(3.0,2.0,1.0)],.05,s.mat('#ff3a4a',e=1.2),typ='NURBS');osoba(s,(-.55,.75,.05),'#ffb52e',2.3,0,False);s.point((-.55,-1.0,2.6),36,(1,.9,.7),.2);s.tor((-.55,.75,.07),.62,.03,s.mat('#ffc04d',e=2.4))
    for q in(-1,1):
        for r in range(3):
            s.box((q*(4.5+r*.7),1.6,.2+r*.35),(.7,9,.4+r*.0),s.mat('#33415c',rough=.7),.02);[osoba(s,(q*(4.5+r*.7),-2.4+j*.62+r*.2,.4+r*.35),LUD[(j*3+r)%8],1.0,q*1.3,False) for j in range(13)]
    les(s,lambda x,y:0,lambda x,y:y>6.2,120,-12,12,6,13,(1,1.8),0,ZELE);hviezdy(s,130,17,18,8,17);s.an('bezec',(-.55,.75,2.4));s.an('l',(-2.0,-2.8,.1));s.an('r',(2.0,-2.8,.1));s.cam((0,-15.6,7.6),(0,.1,1.4),35);s.render('j6-kand',.45)
if W=='sus': # Vysoké Tatry a susedné obce, skutočné tvary
    s=S('mesto',**RS);studio(s,.9,1000);Q=J6['susedia'];P_={n:[((a-20.15)*1.74,(b-49.17)*1.74*KK) for a,b in r] for n,r in Q.items()};A=[p for r in P_.values() for p in r];x0,x1=min(p[0] for p in A),max(p[0] for p in A);y0,y1=min(p[1] for p in A),max(p[1] for p in A);k=7.4/(x1-x0);print(len(Q)-1,k,(y1-y0)*k);C=['#1f7ae0','#23b39a','#ffb52e','#8b5cf6','#ff6a3c','#e0457b','#3fa8c8','#6fae3f']
    for i,(n,r) in enumerate(P_.items()):
        p=[((x-(x0+x1)/2)*k,(y-(y0+y1)/2)*k) for x,y in r];V=n=='Vysoké Tatry';h=.62 if V else .2+.05*(i%3);s.poly(p,0,h,s.mat('#eef5ff' if V else C[(i*3)%8],rough=.5,coat=.4,e=.05),.012);s.line([(x,y,h+.012) for x,y in p],.016 if V else .01,s.mat('#7eeaff' if V else '#ffffff',e=1.8 if V else .5),True)
        if V:
            from shapely.geometry import Polygon as SG,Point as SP
            g=SG(p);bx=g.bounds;c=0
            while c<34:
                x,y=rnd.uniform(bx[0],bx[2]),rnd.uniform(bx[1],bx[3])
                if g.contains(SP(x,y).buffer(.16)):q=rnd.uniform(.35,.95);hory(s,x,y,((0,0,1,.42),),q) if 0 else (s.cyl((x,y,.62+q*.5),.26*q+.08,q,s.mat('#6d8596',rough=.85),n=6,r2=.01),s.cyl((x,y,.62+q*.79),(.26*q+.08)*.43,q*.43,s.mat('#ffffff',rough=.6),n=6,r2=.01));c+=1
    s.cam((0,-13.6,11.8),(0,-.1,.2),43);s.render('j6-sus',.4)
if W=='vyro': # osem výrobkov na podstavcoch
    s=S('mesto',**RS);studio(s,.9,1050);ZL=s.mat('#ffc23a',metal=.8,rough=.25,e=.1);bi=s.mat('#fbf8f0',rough=.25,coat=1);mo=s.mat('#2457c8',rough=.3,coat=1);zl=s.mat('#ffcf3a',rough=.3,coat=1);ze=s.mat('#2f9b5a',rough=.3,coat=1);ce=s.mat('#c8102e',rough=.7);dr=s.mat('#b97a42',rough=.6,coat=.3);P_=[((i%4-1.5)*1.95,1.7 if i<4 else -1.65) for i in range(8)]
    for i,(X,Y) in enumerate(P_):h=stupen(s,X,Y,.5 if i<4 else .3,C6[i%6],.82);s.an(f'd{i}',(X,Y-.86,.02));s.point((X,Y-1.3,2.0),9,(1,.88,.7),.2)
    X,Y=P_[0];z=.5 # modranská majolika
    s.cyl((X,Y,z+.12),.2,.24,bi,.03,r2=.3);s.sph((X,Y,z+.45),.38,bi,(1,1,.95));s.cyl((X,Y,z+.86),.2,.3,bi,.02,r2=.26);s.tor((X+.38,Y,z+.6),.2,.045,bi,(math.pi/2,0,0));s.tor((X,Y,z+.98),.25,.03,mo);s.tor((X,Y,z+.72),.24,.03,mo);[s.sph((X+.37*math.sin(a),Y-.37*math.cos(a),z+.46),.075,m,n=12) for a,m in((-.75,ze),(-.25,mo),(.25,zl),(.75,ze))];[s.sph((X+.36*math.sin(a),Y-.36*math.cos(a),z+.3),.045,m,n=10) for a,m in((-.5,zl),(0,ze),(.5,mo))]
    X,Y=P_[1];sk_=s.mat('#cfeaff',rough=.04,alpha=.25,coat=1);s.cyl((X,Y,z+.33),.42,.62,s.mat('#4a4038',rough=.35,coat=.8),.06);s.cyl((X,Y,z+.4),.46,.8,sk_,.05);s.cyl((X,Y,z+.86),.47,.13,ZL,.03);s.sph((X,Y,z+.98),.1,ZL,n=14);[s.sph((X+.5*math.cos(a),Y-.3*abs(math.sin(a))-.35,z+.06),.1,s.mat('#5a4c40',rough=.3,coat=.8),(1.3,1,.6),12) for a in(.6,1.6,2.5)] # piešťanské bahno
    X,Y=P_[2];ko=s.mat('#f3dfae',rough=.55,coat=.3) # zázrivský korbáčik
    for q in range(3):s.line([(X-.42+q*.42+.13*math.sin(t*1.1+j*2.09),Y-.05+.13*math.cos(t*1.1+j*2.09),z+.12+t*.1) for t in range(12) for j in(0,)],.1,ko,typ='NURBS');s.line([(X-.42+q*.42+.13*math.sin(t*1.1+3.14),Y-.05+.13*math.cos(t*1.1+3.14),z+.12+t*.1) for t in range(12)],.1,s.mat('#e2bd72',rough=.55,coat=.3),typ='NURBS')
    X,Y=P_[3];d=s.cyl((X,Y,z+.62),.56,.09,s.mat('#a5542f',rough=.35,coat=.9),.04,(math.pi/2-.2,0,0));s.tor((X,Y-.06,z+.62),.5,.03,bi,(math.pi/2-.2,0,0));s.tor((X,Y-.08,z+.62),.3,.025,zl,(math.pi/2-.2,0,0));[s.sph((X+.4*math.cos(a),Y-.1-.08*math.sin(a),z+.62+.39*math.sin(a)),.045,(bi,ze)[i%2],n=8) for i,a in enumerate(np.linspace(0,2*math.pi,13)[:-1])];s.sph((X,Y-.1,z+.62),.12,bi,(1,.4,1),14) # trstenská keramika
    z=.3;X,Y=P_[4];s.box((X,Y,z+.62),(1.0,.05,1.1),s.mat('#fdf8ea',rough=.9),.01,(-.12,0,0)) # detvianska výšivka
    for r in range(5):[s.box((X-.4+c*.133,Y-.05+(r-2)*.024*-1,z+.24+r*.19),(.085,.03,.085),s.mat(('#c8102e','#ffb52e','#1f7ae0','#2f9b5a')[(r+c)%4 if r%2 else (r*2)%4],rough=.7),.0,(0,math.pi/4,0)) for c in range(7)]
    [s.box((X-.46+i*.0767,Y+.07,z+.05),(.02,.02,.12),ce) for i in range(13)]
    X,Y=P_[5];cv=s.mat('#e0304a',rough=.4,coat=.6);s.box((X,Y,z+.42),(.75,.24,.28),s.mat('#ffb52e',rough=.4,coat=.6),.08);[s.cyl((X+a,Y,z+.2),.05,.3,cv,n=12) for a in(-.26,.26)];s.cyl((X-.36,Y,z+.66),.1,.36,s.mat('#ffb52e',rough=.4,coat=.6),.03,(0,-.35,0),16);s.box((X-.5,Y,z+.86),(.34,.18,.18),s.mat('#ffb52e',rough=.4,coat=.6),.06);[s.cyl((X+a,Y-.18,z+.12),.15,.07,s.mat('#1f7ae0',rough=.4,coat=.6),.02,(math.pi/2,0,0),22) for a in(-.32,.32)];s.box((X,Y,z+.13),(.95,.3,.06),s.mat('#2f9b5a',rough=.4),.02);s.box((X+.08,Y,z+.6),(.3,.26,.07),cv,.03);[s.sph((X-.52,Y+q*.09,z+.9),.022,s.mat('#14181f'),n=8) for q in(-1,1)] # kyjatické hračky
    X,Y=P_[6];s.cyl((X,Y,z+.38),.36,.7,s.mat('#ffa61c',rough=.08,coat=1,e=.4),.07);s.cyl((X,Y,z+.8),.38,.16,ce,.03);s.box((X,Y-.36,z+.36),(.42,.04,.3),s.mat('#fff8e0',rough=.6),.01);[s.cyl((X+a,Y-.39,z+.36+b),.055,.02,s.mat('#ffb52e',e=.6),0,(math.pi/2,0,0),6) for a,b in((-.1,-.05),(0,.01),(.1,-.05),(0,-.11+.2))];s.cyl((X+.5,Y-.1,z+.4),.025,.8,dr,n=8);[s.tor((X+.5,Y-.1,z+.12+i*.055),.09,.028,dr) for i in range(4)] # bardejovský med
    X,Y=P_[7] # tkanina z Kostolian
    for q,(c,d) in enumerate((('#8a2f3f','#f3e6cc'),('#2f5a8a','#f3e6cc'))):s.cyl((X,Y-.16+q*.4,z+.24+q*.02),.22,1.1,s.mat(c,rough=.9),.02,(0,math.pi/2,0));[s.cyl((X-.42+j*.21,Y-.16+q*.4,z+.24+q*.02),.225,.045,s.mat(d,rough=.9),0,(0,math.pi/2,0)) for j in range(5)]
    s.cyl((X,Y+.04,z+.6),.22,1.1,s.mat('#e8dcc0',rough=.9),.02,(0,math.pi/2,0));[s.cyl((X-.42+j*.21,Y+.04,z+.6),.225,.045,s.mat('#c8102e' if j%2 else '#2f5a8a',rough=.9),0,(0,math.pi/2,0)) for j in range(5)]
    s.cam((0,-15.2,9.8),(0,-.2,.7),43);s.render('j6-vyro',.4)
if W=='hlas': # 144 lístkov a 144 lístkov, vľavo o jeden viac
    s=S('mesto',**RS);studio(s,.85,1000);bi=[s.mat(c,rough=.7,e=.05) for c in(('#cfd6e6','#bcc6da','#c6cee0'))]
    for q,c,n in((-1,'#ffb52e','a'),(1,'#3f8fff','b')):
        X=q*1.95;m=s.mat(c,rough=.5,e=.9);li=[spoj(s,[s.box((0,0,0),(.235,.32,.03),b_,.005),s.box((0,.085,.018),(.18,.09,.01),m),s.box((0,-.05,.018),(.11,.02,.01),s.mat('#8a98a5'))]) for b_ in bi];schovaj(*li);s.box((X,0,.05),(3.5,4.6,.12),s.mat('#14233f',rough=.35,coat=.5),.04);s.box((X,0,.0),(3.58,4.68,.08),s.mat(c,e=1.4),.03);k=0
        for i in range(12):
            for j in range(12):s.copy(li[(i*5+j*3)%3],(X+(i-5.5)*.275,(j-5.5)*.365,.13),(0,0,rnd.uniform(-.06,.06)));k+=1
        assert k==144;s.an(n,(X,-2.55,.1));s.an(n+'h',(X,2.4,.2))
    s.box((-1.95,-.1,1.5),(.62,.05,.86),s.mat('#fff6d8',e=1.1,rough=.5),.02,(-.35,0,.12));s.box((-1.95,-.17,1.62),(.42,.04,.12),s.mat('#ff8a1c',e=1.2),0,(-.35,0,.12));s.tor((-1.95,.0,1.5),.72,.03,s.mat('#ffc04d',e=2.4),(math.pi/2-.35,0,0));s.point((-1.95,-.9,1.8),22,(1,.85,.5),.15);s.an('jeden',(-1.95,0,2.3));s.cam((0,-13.6,11.4),(0,-.1,.4),39.2);s.render('j6-hlas',.4)
if W=='snin': # mesto pod Vihorlatom a Poloninami: bukové lesy, rybník, skaly
    s=S('mesto',**RN);f=lambda x,y:max(0,y-1.8)**1.2*.55*(1+.35*math.sin(x*.8+.6))+.16*max(0,abs(x)-3.2)**1.5;krajina(s,f,-15,15,-9,20,'#2f6f45');vecer(s,10,.75);s.area((-5,-11,9),(0,0,1.5),5,900,(1,.88,.68),True);s.cyl((1.5,-2.2,.03),1.75,.06,s.mat('#2f9fe8',rough=.05,coat=1,e=.18),n=60).scale=(1.15,.62,1);B=budovy(s);D=domy(s)
    bu=[]
    for c in('#4d9a45','#6fae3f','#3f8a4a','#8ab54a'):bu.append(spoj(s,[s.cyl((0,0,.25),.04,.5,s.mat('#9aa39c',rough=.8),n=8),s.sph((0,0,.68),.3,s.mat(c,rough=.9),(1,1,1.05),12),s.sph((.14,-.08,.55),.19,s.mat(c,rough=.9),n=10),s.sph((-.15,.05,.58),.19,s.mat(c,rough=.9),n=10)]))
    schovaj(*bu)
    for i,(x,y) in enumerate(((-3.0,-.1),(-2.4,.35),(-1.8,.0),(-1.2,.45),(-.6,.1),(0,.5),(.6,.15),(1.2,.45),(1.8,.05),(2.5,.4))):s.copy(B[(i*2)%5],(x,y,0),None,(.95,)*3)
    for i,(x,y) in enumerate(((-2.8,-1.2),(-1.8,-1.0),(-.7,-1.0),(-3.0,-2.4),(-1.7,-2.3),(3.2,-1.0))):s.copy(D[i%4],(x,y,0),(0,0,-x*.07),(.8,)*3);s.point((x,y-.9,.6),9,(1,.66,.3),.15)
    k=kostol(s,False);k.location=(.4,-.55,0);k.scale=(.7,)*3;sk_=s.mat('#7d8790',rough=.9);[s.box((a,b,f(a,b)+h/2),(w,.6,h),sk_,.12,(0,.08*q,.3*q)) for a,b,w,h,q in((-1.7,5.2,.9,1.7,1),(-.9,5.5,.8,2.2,-1),(-.1,5.4,.7,1.5,1))]
    n=0
    while n<430:
        x,y=rnd.uniform(-12,12),rnd.uniform(-3,15)
        if y>2.0 and not(-2.4<x<.6 and 4.2<y<5.7) or abs(x)>4.0:q=rnd.uniform(.9,1.6);s.copy(rnd.choice(bu),(x,y,f(x,y)-.08),(0,0,rnd.uniform(0,6)),(q,)*3);n+=1
    lo_=spoj(s,[s.box((0,0,.08),(.62,.24,.13),s.mat('#c8102e',rough=.4,coat=.6),.05)]);lo_.location=(1.6,-2.3,.06);lo_.rotation_euler=(0,0,.4);osoba(s,(1.6,-2.3,.12),'#ffb52e',.55,.2,False);hviezdy(s,140,17,20,9,18);s.cam((0,-15.4,7.6),(0,.4,1.2),36);s.render('j6-snin',.45)
if W=='most': # Most SNP v mierke: 1 jednotka = 50 m
    s=S('mesto',**RN);M_=1/50;X0=-4.31;s.poly([(-20,-20),(20,-20),(20,20),(-20,20)],-.3,-.02,s.mat('#0f4a7a',rough=.12,coat=1,e=.06));vecer(s,10,.7);s.area((0,-11,7),(0,0,1),5,900,(1,.9,.74),True);k1=s.mat('#2b6446',rough=.85);s.poly([(-20,-20),(-2.55,-20),(-2.55,20),(-20,20)],-.3,.08,k1,.03);s.poly([(3.45,-20),(20,-20),(20,20),(3.45,20)],-.3,.08,k1,.03)
    oc=s.mat('#dfe6ee',metal=.35,rough=.35);sv=s.mat('#ffd98a',e=3);xp=X0+1.5;s.box((0,0,.42),(8.62,.42,.09),s.mat('#5a6678',rough=.5),.01);s.box((0,0,.36),(8.62,.25,.09),oc,.01);[s.box((X0+.1+i*.24,-.215,.5),(.05,.02,.04),sv) for i in range(36)]
    for q in(-1,1):s.line([(xp+.1,q*.27,.0),(xp-.35,q*.09,1.62)],.055,oc)
    s.box((xp-.31,0,1.5),(.13,.3,.07),oc);s.cyl((xp-.36,0,1.7),.33,.07,oc,.02,n=50,r2=.24);s.cyl((xp-.36,0,1.76),.335,.09,s.mat('#ffcf7a',e=2.6),n=50);s.cyl((xp-.36,0,1.83),.35,.05,oc,.02,n=50,r2=.2);s.cyl((xp-.36,0,1.95),.012,.22,oc,n=6)
    for x in(-.75,.9,2.55):s.line([(xp-.33,0,1.55),(x,0,.46)],.016,s.mat('#eef4ff',metal=.6,rough=.3,e=.2))
    s.line([(xp-.35,0,1.55),(X0+.15,0,.45)],.03,oc);[s.box((q*4.25,0,.2),(.25,.5,.4),s.mat('#8a93a5',rough=.8),.02) for q in(-1,1)]
    h=hrad6(s,'#f4ead4','#b0452f');s.sph((3.55,3.6,-.3),1.75,s.mat('#2f7a45',rough=.9),(1.15,1,.8),40);zosadit(s,h,(3.5,3.3,.92),.85,.0,20);B=budovy(s);D=domy(s);k=kostol(s,False);k.location=(3.95,.9,.08);k.scale=(.42,)*3
    [s.copy(D[i%4],(3.75+(i%4)*.42,1.35+(i//4)*.42,.08),None,(.36,)*3) for i in range(8)];[s.copy(D[i%4],(3.72+(i%4)*.45,-1.0-(i//4)*.6,.08),None,(.36,)*3) for i in range(8)];[s.copy(B[i%5],(-3.1-(i%5)*.42,2.0+(i//5)*1.0,.08),None,(.9+.25*(i%3),)*3) for i in range(15)];s.point((4,-.4,1),14,(1,.7,.35),.2);s.point((-3.6,.8,1.2),14,(1,.7,.35),.2)
    T=[strom(s,0,z) for z in ZELE];schovaj(*T);[s.copy(rnd.choice(T),(rnd.uniform(-5.2,-2.8),rnd.uniform(-3.5,-.6),.06),None,(rnd.uniform(.4,.7),)*3) for _ in range(46)]
    lb=s.mat('#f4f6fa',rough=.4,coat=.5);s.box((.6,-1.7,.06),(1.5,.36,.16),lb,.05,(0,0,.1));s.box((.5,-1.71,.2),(1.0,.28,.14),lb,.03,(0,0,.1));[s.box((.1+i*.16,-1.89+i*.016,.2),(.09,.02,.07),sv) for i in range(6)]
    hviezdy(s,140,16,18,7,16);s.an('pylon',(xp-.36,0,2.1));s.an('dlzka',(.9,-.2,.42));s.an('dunaj',(.5,-3.0,0));s.cam((0,-13.4,5.0),(0,.2,.8),33.5);s.render('j6-most',.55)
if W=='sev': # veľký kompas v snehu, dedina pod horou
    s=S('mesto',**RN);f=lambda x,y:max(0,y-2.4)**1.25*.5*(1+.25*math.sin(x*.7))+.05*math.sin(x)*math.cos(y);krajina(s,f,-15,15,-10,20,'#8fa9d0');vecer(s,10,.45);s.area((-5,-10,9),(0,0,2),5,430,(1,.88,.7),True);ko=s.mat('#ffc23a',metal=.85,rough=.22,e=.08);Y=-1.0
    s.cyl((0,Y,.12),1.95,.24,ko,.05,n=80);s.cyl((0,Y,.25),1.75,.03,s.mat('#13254a',rough=.3,coat=.8),n=80);[s.box((1.55*math.cos(a),Y+1.55*math.sin(a),.28),(.24 if i%6==0 else .12,.035,.02),s.mat('#eaf3ff',e=.8),0,(0,0,a)) for i,a in enumerate(np.linspace(0,2*math.pi,25)[:-1])]
    for t,x,y in(('S',0,1.2),('J',0,-1.2),('V',1.2,0),('Z',-1.2,0)):napis(s,t,(x,Y+y,.3),.42,s.mat('#ffd23e' if t=='S' else '#eaf3ff',e=1.2),(0,0,0),.02)
    for c,q in(('#ff2f3f',1),('#dfe6ee',-1)):siet(s,[(-.2,Y,.36),(.2,Y,.36),(0,Y+q*.98,.36),(0,Y,.52)],[(0,2,3),(1,3,2),(0,3,1)],s.mat(c,rough=.35,coat=.6,e=.5 if q>0 else .1))
    s.cyl((0,Y,.42),.1,.2,ko,n=20);D=domy(s,True)
    for i,(x,y) in enumerate(((-3.1,.9),(-2.0,1.7),(-.9,2.1),(1.0,2.1),(2.1,1.7),(3.2,.9))):s.copy(D[i%4],(x,y,f(x,y)),(0,0,-x*.08),(1.0,)*3);s.point((x,y-1,f(x,y)+.6),12,(1,.64,.26),.15)
    hory(s,0,8.5,((-4.2,.6,4.6,2.6),(-1.6,.3,6.0,3.0),(1.4,.8,6.8,3.4),(4.4,.2,5.0,2.8)));les(s,f,lambda x,y:y>3.0 and y<7.5 or abs(x)>4.0 and y>-3,300,-12,12,-3,9,(1,1.8),.8);hviezdy(s,140,17,20,9,18);s.cam((0,-15.2,9.0),(0,.2,1.2),36);s.render('j6-sev',.45)
if W=='skol': # celá škola v jednej triede, dvadsať žiakov
    s=S('mesto',**{**R,'bg':(.004,.009,.02)});vecer(s,9,.4);s.area((0,-8,10),(0,.5,1),5,860,(1,.93,.82),True);s.floor(-.06,(.006,.011,.026),.4);s.box((0,.3,.0),(7.4,6.4,.12),s.mat('#b98a56',rough=.6),.02);st=s.mat('#7fb5a8',rough=.85);s.box((0,3.45,1.7),(7.4,.14,3.4),st);[s.box((q*3.7,.3,1.1),(.12,6.4,2.2),st) for q in(-1,1)]
    dr=s.mat('#8a5a34',rough=.6);s.box((0,3.33,1.95),(3.6,.1,1.6),dr,.03);s.box((0,3.27,1.95),(3.4,.06,1.4),s.mat('#1d4a3a',rough=.7));kr=s.mat('#ffffff',e=.7);napis(s,'1 + 1 = 2',(-.55,3.22,2.2),.38,kr);napis(s,'a b c',(.7,3.22,1.65),.34,kr);w=s.mat('#ffe2a8',e=1.4)
    for x in(-2.75,2.75):s.box((x,3.35,2.1),(1.2,.06,1.3),s.mat('#f6f1e4',rough=.6),.02);s.box((x,3.31,2.1),(1.05,.05,1.15),w);s.box((x,3.28,2.1),(.05,.05,1.15),s.mat('#f6f1e4'));s.box((x,3.28,2.1),(1.05,.05,.05),s.mat('#f6f1e4'))
    osoba(s,(-2.3,2.5,.06),'#8b5cf6',1.6,.2,False);s.box((1.9,2.4,.45),(1.4,.6,.08),dr,.02);[s.box((1.9+q*.6,2.4,.24),(.08,.5,.4),dr) for q in(-1,1)];s.sph((2.3,2.4,.78),.2,s.mat('#2f8fe0',rough=.3,coat=.8),n=20);s.tor((2.3,2.4,.78),.24,.018,s.mat('#ffc23a',metal=.8),(math.pi/2,0,0));s.cyl((2.3,2.4,.54),.1,.08,dr,n=16)
    la=s.mat('#e0b070',rough=.5,coat=.4);n=0
    for r in range(4):
        for c in range(5):
            x=(c-2)*1.36;y=1.35-r*1.18;s.box((x,y+.28,.42),(.92,.36,.05),la,.02);[s.box((x+q*.38,y+.28,.24),(.05,.3,.36),s.mat('#26364a',rough=.5)) for q in(-1,1)];s.box((x+.1,y+.24,.46),(.3,.22,.03),s.mat(C6[(r+c*2)%6],rough=.6),0,(0,0,rnd.uniform(-.3,.3)));osoba(s,(x,y-.12,.1),LUD[(n*3+r)%8],.88,math.pi+rnd.uniform(-.35,.35),False);n+=1
    print(n);s.an('trieda',(0,-3.0,.05));s.cam((0,-13.8,11.2),(0,.15,.7),38);s.render('j6-skol',.4)
if W=='stur': # mesto pri Dunaji s výhľadom na chrám za riekou
    s=S('mesto',**RN);f=lambda x,y:(1.6*math.exp(-((x-.9)**2/7+(y-5.3)**2/3.4))+.12*max(0,y-7)) if y>2.2 else 0;krajina(s,f,-15,15,2.2,20,'#2f6f45');s.poly([(-20,-20),(20,-20),(20,-1.9),(-20,-1.9)],-.3,.05,s.mat('#2b6446',rough=.9));s.poly([(-20,-20),(20,-20),(20,20),(-20,20)],-.4,-.06,s.mat('#12508a',rough=.08,coat=1,e=.08));vecer(s,10,.75);s.area((-4,-11,8),(0,1,1.5),5,950,(1,.88,.68),True)
    b=s.mat('#f3e8cf',rough=.7);ku=s.mat('#4f9f8c',rough=.45,coat=.4);sv=s.mat('#ffc870',e=2.6);X,Y=.9,5.0;z=f(X,Y)-.1;s.box((X,Y,z+.55),(2.9,1.5,1.1),b,.02);s.box((X,Y-.85,z+.5),(1.7,.35,1.0),b,.02);[s.cyl((X-.7+i*.2,Y-1.08,z+.5),.055,.95,b,n=12) for i in range(8)];stit(s,X,Y-.95,z+1.0,1.8,.4,.01,b);siet(s,[(X-.95,Y-1.15,z+1.02),(X+.95,Y-1.15,z+1.02),(X,Y-1.15,z+1.42)],[(0,1,2)],b)
    s.cyl((X,Y,z+1.5),.72,.8,b,n=40);[s.box((X+.73*math.sin(a),Y-.73*math.cos(a),z+1.5),(.1,.04,.4),sv,0,(0,0,a)) for a in np.linspace(-1.3,1.3,7)];s.sph((X,Y,z+1.9),.78,ku,(1,1,.95),40);s.cyl((X,Y,z+2.72),.12,.3,b,n=16);s.sph((X,Y,z+2.9),.13,ku,n=14);s.box((X,Y,z+3.15),(.03,.03,.36),sv);s.box((X,Y,z+3.2),(.18,.03,.03),sv)
    for q in(-1,1):s.box((X+q*1.35,Y-.6,z+.85),(.42,.42,1.7),b,.02);s.sph((X+q*1.35,Y-.6,z+1.72),.24,ku,n=20)
    s.point((X,Y-2.6,z+1.2),60,(1,.8,.5),.4);oc=s.mat('#3f8f6a',rough=.45,metal=.2) # oblúkový most
    A_,B_=(-2.9,-2.3),(-1.9,3.0);n=5
    for i in range(n):
        p0=[A_[j]+(B_[j]-A_[j])*i/n for j in(0,1)];p1=[A_[j]+(B_[j]-A_[j])*(i+1)/n for j in(0,1)]
        for q in(-.2,.2):P=[(p0[0]+(p1[0]-p0[0])*t+q,p0[1]+(p1[1]-p0[1])*t,.42+.62*math.sin(math.pi*t)) for t in np.linspace(0,1,13)];s.line(P,.035,oc);[s.line([P[j],(P[j][0],P[j][1],.42)],.012,oc) for j in range(2,12,2)]
        s.box((p0[0],p0[1],.15),(.5,.16,.55),s.mat('#b8a888',rough=.9),.02)
    d=math.atan2(B_[0]-A_[0],B_[1]-A_[1]);s.box(((A_[0]+B_[0])/2,(A_[1]+B_[1])/2,.42),(.5,math.dist(A_,B_)+.4,.07),s.mat('#8a93a5',rough=.7),.01,(0,0,-d));[s.point((A_[0]+(B_[0]-A_[0])*t+.5,A_[1]+(B_[1]-A_[1])*t-.2,1.0),4,(1,.8,.5),.1) for t in(.2,.5,.8)]
    D=domy(s);[(s.copy(D[i%4],(x,y,.05),(0,0,-x*.06),(.95,)*3),s.point((x,y-.9,.6),9,(1,.66,.3),.15)) for i,(x,y) in enumerate(((-1.4,-2.7),(-.2,-2.5),(1.0,-2.7),(2.2,-2.5),(3.3,-2.8)))];D and [osoba(s,(x,-3.7,.05),c,1.15,math.pi+o_,False) for x,c,o_ in((-.6,'#c8102e',.2),(0,'#1f7ae0',-.1),(.55,'#ffb52e',.1))]
    lb=s.mat('#f4f6fa',rough=.4,coat=.5);s.box((1.6,.3,.03),(1.6,.36,.16),lb,.05,(0,0,.08));s.box((1.5,.29,.17),(1.05,.28,.14),lb,.03,(0,0,.08));[s.box((1.1+i*.16,.13+i*.013,.17),(.09,.02,.07),sv) for i in range(6)];les(s,f,lambda x,y:y>3.0 and ((x-.9)**2/4.5+(y-4.6)**2/3>1),230,-12,12,3,14,(.7,1.3),0,ZELE);hviezdy(s,140,17,20,8,17);s.cam((0,-15.4,6.6),(0,.4,1.4),36);s.render('j6-stur',.45)
if W=='stro': # starý strom a ľudia, čo ho objímajú v kruhu
    s=S('mesto',**RN);f=lambda x,y:max(0,y-5)**1.2*.35+.05*math.sin(x)*math.cos(y);krajina(s,f,-15,15,-10,20,'#2f6f45');vecer(s,10,.7);s.area((-4,-11,9),(0,0,2),5,950,(1,.9,.7),True);ko=s.mat('#6b4a30',rough=.9);r3=random.Random(9);s.cyl((0,.4,1.0),.62,2.2,ko,n=14,r2=.42)
    [s.line([(.2*math.cos(a),.4+.2*math.sin(a),.5),(.75*math.cos(a),.4+.75*math.sin(a),.12),(1.15*math.cos(a),.4+1.15*math.sin(a),-.05)],.15,ko,typ='NURBS') for a in np.linspace(0,2*math.pi,8)[:-1]];VE=[]
    for a,z,l in((-1.0,2.0,1.7),(1.0,2.1,1.7),(-.45,2.4,1.5),(.5,2.5,1.5),(0,2.5,1.4)):e=(l*math.sin(a),.4+.2*math.sin(a*3),z+l*math.cos(a)*.8);s.line([(0,.4,1.7),(e[0]*.5,.4,z),e],.17,ko,typ='NURBS');VE.append(e)
    zl=[s.mat(c,rough=.95) for c in('#3f8f45','#56a548','#2f7a3f','#74b84a')]
    for x,y,z in VE:
        for _ in range(17):s.sph((x+r3.gauss(0,.55),y+r3.gauss(0,.5),z+.25+r3.gauss(0,.38)),r3.uniform(.28,.52),r3.choice(zl),n=10)
    sv=s.mat('#ffe08a',e=3);[s.sph((r3.uniform(-2.3,2.3),-.75+r3.uniform(-.2,.3),r3.uniform(2.3,4.3)),.035,sv,n=6) for _ in range(46)]
    for i,a in enumerate(np.linspace(-math.pi,0,9)):x,y=1.95*math.cos(a),.4+1.95*math.sin(a);osoba(s,(x,y,.05),(C6+LUD)[i],1.15,a+math.pi/2+math.pi,False)
    s.cyl((2.75,-.9,.55),.05,1.1,ko,n=10);ta=s.box((2.75,-.97,1.15),(1.0,.08,.72),s.mat('#f4f7f6',rough=.4,coat=.4),.05);s.box((2.75,-1.02,1.15),(.88,.04,.6),s.mat('#1f7a45',rough=.4,e=.15),.03);t_=s.cyl((2.75,-1.05,1.24),.15,.24,s.mat('#eaf7e8',e=.5),n=20,r2=.02);s.box((2.75,-1.05,1.04),(.05,.03,.14),s.mat('#eaf7e8',e=.5));s.point((0,-2.6,2.6),45,(1,.85,.6),.4);lav=import_module('januar-3');les(s,f,lambda x,y:y>4.6 or abs(x)>4.4 and y>0,320,-13,13,0,16,(1,1.9),0,ZELE);hviezdy(s,140,17,20,9,18);s.cam((0,-15.0,5.6),(0,.4,2.2),36);s.render('j6-stro',.45)
if W=='zast': # tri futbalové ihriská za deň: pole, stavba, domy
    s=S('mesto',**RN);ram(s,1250);tr=[s.mat(c,rough=.9) for c in('#3f8f4a','#358142')];bi=s.mat('#ffffff',e=.5,rough=.6);D=domy(s);zt=s.mat('#ffc23a',rough=.4,coat=.5);be=s.mat('#aeb6c0',rough=.8);B=budovy(s)
    for i,X in enumerate((-2.62,0,2.62)):
        s.box((X,0,.0),(2.45,6.0,.16),s.mat('#14233c',rough=.4),.03);[s.box((X,-2.55+j*.73,.09),(2.3,.73,.06),tr[j%2] if i<1 else(tr[j%2] if i==1 else s.mat('#8f7a5a' if 0 else '#5a6577',rough=.8))) for j in range(8)]
        c=[(X-1.0,-2.7),(X+1.0,-2.7),(X+1.0,2.7),(X-1.0,2.7)];s.line([(x,y,.135) for x,y in c],.022,bi,True);s.line([(X-1.0,0,.135),(X+1.0,0,.135)],.022,bi);s.tor((X,0,.135),.42,.02,bi)
        for q in(-1,1):s.line([(X-.5,q*2.7,.135),(X-.5,q*2.05,.135),(X+.5,q*2.05,.135),(X+.5,q*2.7,.135)],.018,bi);s.line([(X-.28,q*2.72,.12),(X-.28,q*2.72,.5),(X+.28,q*2.72,.5),(X+.28,q*2.72,.12)],.025,bi)
        s.an(f'd{i}',(X,-3.05,.0))
    [osoba(s,(-2.62+x,y,.12),c,.62,o_,False) for x,y,c,o_ in((-.5,.7,'#c8102e',.5),(.45,1.2,'#1f7ae0',-1),(.2,-.9,'#c8102e',2),(-.35,-1.5,'#1f7ae0',.4),(.6,-.2,'#c8102e',1))];s.sph((-2.45,-.55,.2),.075,bi,n=12)
    X=0;ze=s.mat('#8a6a48',rough=.95);s.cyl((X+.3,-1.6,.25),.55,.36,ze,n=12,r2=.08);s.box((X-.3,1.3,.35),(1.2,1.2,.5),be,.02);[s.box((X-.3+a*.5,1.3+b*.5,.85),(.1,.1,.6),be) for a in(-1,1) for b in(-1,1)];s.box((X-.3,1.3,1.15),(1.2,1.2,.08),be,.01)
    s.box((X+.75,.6,1.7),(.13,.13,3.2),zt);s.box((X-.0,.6,3.2),(2.6,.12,.12),zt);s.box((X+1.25,.6,3.05),(.3,.24,.3),s.mat('#59606b'),.02);s.line([(X-.9,.6,3.15),(X-.9,.6,1.75)],.012,s.mat('#dfe6ee'));s.box((X-.9,.6,1.65),(.5,.3,.1),s.mat('#c8102e',rough=.5),.01);s.line([(X+.75,.6,3.75),(X-1.1,.6,3.25)],.014,zt);s.line([(X+.75,.6,3.75),(X+1.3,.6,3.25)],.014,zt);s.box((X+.75,.6,3.5),(.08,.08,.5),zt)
    a_=s.box((X-.55,-.9,.4),(.5,.42,.3),zt,.05);s.box((X-.68,-.9,.62),(.24,.36,.26),s.mat('#1b2a3a',rough=.1,coat=1),.04);s.line([(X-.3,-.9,.5),(X+.0,-1.0,.95),(X+.18,-1.15,.55)],.05,zt);[s.box((X-.55,-.9+q*.22,.22),(.62,.12,.16),s.mat('#1b2230'),.05) for q in(-1,1)];osoba(s,(X+.65,-.6,.12),'#ff8a1c',.7,.3,False)
    X=2.62;[(s.copy(D[(r*2+c)%4],(X+(c-.5)*1.05,1.95-r*1.25,.12),(0,0,0),(.72,)*3)) for r in range(4) for c in range(2)];[s.point((X,1.2-r*1.25,.8),7,(1,.66,.3),.12) for r in range(4)];s.box((X,-.0,.14),(.14,5.6,.02),s.mat('#2a3444',rough=.8))
    hviezdy(s,110,14,16,6,14);s.cam((0,-14.0,11.4),(0,-.15,.7),41);s.render('j6-zast',.4)
