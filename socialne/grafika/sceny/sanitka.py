# Slovenská sanitka: karoséria z hladkého telesa (prienik bočného, pôdorysného a čelného obrysu), farby a okná sú maľované na povrch.
# Vzhľad podľa predpisov: žltá RAL 1016, jeden signálne červený pás, nápis služby, AMBULANCIA na kapote, 155 a 112. Bez loga konkrétnej záchranky a bez značky auta.
from kit import *
from skimage import measure,draw
from scipy import ndimage as nd
from scipy.interpolate import splprep,splev
KR=float(os.environ.get('KROK','.009'))
X=np.arange(-3.08,3.12,KR,np.float32);Y=np.arange(-1.12,0.0+KR*3,KR,np.float32);Zz=np.arange(.12,2.86,KR,np.float32)
def pol2(P,a,b,os_=3):
    """Vzdialenosť od mnohouholníka P na mriežke a × b (záporná vnútri)"""
    h=KR/os_;A=np.arange(a[0]-.3,a[-1]+.3,h);B=np.arange(b[0]-.3,b[-1]+.3,h);M=draw.polygon2mask((len(A),len(B)),[((x-A[0])/h,(y-B[0])/h) for x,y in P])
    d=(nd.distance_transform_edt(~M)-nd.distance_transform_edt(M))*h;d=nd.gaussian_filter(d,.024/h)
    ii=(a-A[0])/h;jj=(b-B[0])/h;return nd.map_coordinates(d,np.meshgrid(ii,jj,indexing='ij'),order=1).astype(np.float32)
def zaobli(P,r=.08,n=10):
    o=[];N=len(P)
    for i in range(N):
        p,q,s=map(np.array,(P[i-1],P[i][:2],P[(i+1)%N]));rr=P[i][2] if len(P[i])>2 else r;p=p[:2];s=s[:2]
        u,v=(p-q),(s-q);lu,lv=np.linalg.norm(u),np.linalg.norm(v);k=min(rr,lu*.48,lv*.48);a,b=q+u/lu*k,q+v/lv*k
        for t in np.linspace(0,1,n):o.append((1-t)**2*a+2*t*(1-t)*q+t*t*b)
    return o
bok=zaobli([(-2.95,.42,.08),(-3.0,.62,.08),(-2.97,1.9,.4),(-2.86,2.66,.22),(-1.0,2.72,.6),(.72,2.68,.5),(1.18,2.47,.32),(1.62,2.02,.5),(2.06,1.52,.12),(2.42,1.40,.3),(2.78,1.22,.28),(2.96,.98,.22),(3.02,.62,.18),(2.97,.34,.1),(2.3,.28,.05),(-2.4,.34,.05)])
podor=zaobli([(-3.02,-.0),(-3.02,-.94,.12),(-2.6,-1.0,.5),(1.1,-1.0,.8),(2.2,-.985,.6),(2.74,-.9,.42),(3.0,-.62,.35),(3.06,0.0,.3),(3.06,.6),(-3.02,.6)])
celo=zaobli([(-.93,.1),(-.965,.36,.1),(-1.0,.8,.3),(-1.0,1.45,.4),(-.955,2.15,.5),(-.885,2.62,.2),(-.70,2.725,.25),(0,2.76,.5),(.6,2.76),(.6,.1)])
D1=pol2(bok,X,Zz)[:,None,:];D2=pol2(podor,X,Y)[:,:,None];D3=pol2(celo,Y,Zz)[None]
def smax(a,b,k):h=np.clip(k-np.abs(a-b),0,None)/k;return np.maximum(a,b)+h*h*k*.25
F=smax(smax(D1,D2,.16),D3,.10)
XX=X[:,None,None];YY=Y[None,:,None];ZZ=Zz[None,None]
# nábeh čelného skla: kabína sa smerom hore zužuje
OSI=(-1.78,1.88);RK=.36
for ox in OSI:
    r=np.sqrt((XX-ox)**2+(ZZ-.40)**2);prst=np.maximum(np.abs(r-.455)-.035,np.abs(YY+.965)-.055);prst=np.maximum(prst,.30-ZZ);h=np.clip(.06-np.abs(F-prst),0,None)/.06;F=np.minimum(F,prst)-h*h*.06*.25
    F=smax(F,-np.maximum(r-.435,YY+.55),.02)
def lin2d(P):
    P=np.array(P);
    def d(a,b):
        m=np.full(np.broadcast(a,b).shape,9.,np.float32)
        for p,q in zip(P[:-1],P[1:]):
            v=q-p;t=np.clip(((a-p[0])*v[0]+(b-p[1])*v[1])/(v@v),0,1);m=np.minimum(m,np.hypot(a-p[0]-t*v[0],b-p[1]-t*v[1]))
        return m
    return d
# škáry dverí a prelisy na boku
SK=[[(.98,.46),(.98,2.38)],[(.98,.46),(1.42,.46)],[(2.13,1.0),(2.02,1.46)],[(.98,2.38),(1.18,2.36),(1.95,1.56)],[(-.42,.46),(-.42,2.42),(.9,2.42)],[(-.42,.46),(.98,.46)]]
g=np.full((len(X),len(Zz)),9.,np.float32)
for P in SK:g=np.minimum(g,lin2d(P)(X[:,None],Zz[None]))
F+=(.016*np.exp(-(g/.010)**2))[:,None,:]*(YY<-.7)
for z,a in((.80,.008),(1.40,-.010)):F+=a*np.exp(-((ZZ-z)/.022)**2)*(YY<-.6)*np.clip((2.25-XX)*4,0,1)*np.clip((XX+2.85)*4,0,1)
# škára kapoty a dverí vzadu
k_=lin2d([(-.86,1.43),(-.80,1.06),(-.5,.93),(.3,.93)])(Y[:,None],Zz[None]);F+=(.013*np.exp(-(k_/.010)**2))[None]*(XX>2.2)
F=np.concatenate([F,F[:,:-3][:,::-1][:,2:]],1) if False else F
def hrana(A,os_,ax):
    i=np.argmax(A<0,axis=ax);i=np.maximum(i,1);a=np.take_along_axis(A,np.expand_dims(i-1,ax),ax).squeeze(ax);b=np.take_along_axis(A,np.expand_dims(i,ax),ax).squeeze(ax);return os_[0]+(i-1+a/(a-b+1e-9))*(os_[1]-os_[0])
SB=hrana(F,Y,1);SV=hrana(F[:,:,::-1],Zz[::-1],2)
def nabok(a,z):return nd.map_coordinates(nd.gaussian_filter(SB,1),[(a-X[0])/KR,(z-Zz[0])/KR],order=1,mode='nearest')
def navrch(a,b):return nd.map_coordinates(nd.gaussian_filter(SV,1),[(a-X[0])/KR,(-np.abs(b)-Y[0])/KR],order=1,mode='nearest')
V,T,_,_=measure.marching_cubes(F,0,spacing=(KR,)*3);V=V+np.array([X[0],Y[0],Zz[0]]);V[:,1]=np.minimum(V[:,1],0);T=T[~(V[T][:,:,1]>-1e-6).all(1)]
V2=V*np.array([1,-1,1]);T=T[:,::-1];n0=len(V);V=np.concatenate([V,V2]);T=np.concatenate([T,T[:,::-1]+n0])
_,i,j=np.unique(np.round(V/1e-5).astype(np.int64),axis=0,return_index=True,return_inverse=True);V=V[i];T=j.ravel()[T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
x,y,z=V.T;ay=np.abs(y)
def mp(P,a,b):
    """Ostrosť 1 vnútri mnohouholníka, 0 mimo, hrana vyhladená"""
    P=np.array(P,float);d=np.full(len(a),9.);w=np.zeros(len(a),bool)
    for p,q in zip(P,np.roll(P,-1,0)):
        v=q-p;t=np.clip(((a-p[0])*v[0]+(b-p[1])*v[1])/(v@v),0,1);d=np.minimum(d,np.hypot(a-p[0]-t*v[0],b-p[1]-t*v[1]))
        c=((p[1]>b)!=(q[1]>b));xs=(q[0]-p[0])*(b-p[1])/((q[1]-p[1]) or 1e-9)+p[0];w^=c&(a<xs)
    return np.clip(.5+np.where(w,d,-d)/(KR*1.1),0,1)
C=np.tile(np.array(lin('#f6cc08')),(len(V),1));R=np.full(len(V),.26);Em=np.zeros(len(V))
def maluj(m,c,r,e=0):
    global C,R,Em;m=np.clip(m,0,1);C=C*(1-m[:,None])+np.array(lin(c))*m[:,None];R=R*(1-m)+r*m;Em=Em*(1-m)+e*m
strana=np.clip((ay-.62)*20,0,1);vpr=np.clip((x-2.55)*20,0,1)
# červený pás po obvode
maluj(np.clip(.5+(.085-np.abs(z-1.12))/KR,0,1)*(1-np.clip((x-2.38)/KR,0,1)),'#c8101e',.3,.10)
# spodný plast a nárazníky
maluj(np.clip(.5+(.47-z)/KR,0,1),'#15181b',.6);maluj(np.clip(.5+(.62-z)/KR,0,1)*np.clip((x-2.45)/KR,0,1),'#1a1d21',.55)
okno='#070a0d'
maluj(mp(zaobli([(1.06,1.50,.05),(1.06,2.27,.06),(1.22,2.25,.08),(1.88,1.60,.06),(1.92,1.50,.04)]),x,z)*strana,okno,.04)
maluj(mp(zaobli([(-.30,1.52),(-.30,2.26),(.86,2.26),(.86,1.52)],.09),x,z)*strana,okno,.05)
# čelné sklo: podľa výšky a šírky, na sklonenej ploche
sk_=mp(zaobli([(-.80,1.525,.05),(-.70,2.32,.14),(0,2.40,.4),(.70,2.32,.14),(.80,1.525,.05),(0,1.50,.3)]),y,z)*np.clip((x-1.17)*30,0,1);maluj(sk_,okno,.09)
maluj(mp([(-.84,1.46),(-.84,1.525),(.84,1.525),(.84,1.46)],y,z)*np.clip((x-1.9)*30,0,1),'#0c0e10',.6)
# maska chladiča, spodný nasávač, svetlá
maluj(mp(zaobli([(-.44,.74,.05),(-.50,.92,.05),(.50,.92,.05),(.44,.74,.05)]),y,z)*vpr,'#0b0d10',.4)
for q in(.79,.83,.87):maluj(np.clip(.5+(.006-np.abs(z-q))/KR,0,1)*(ay<.44)*vpr,'#8f999f',.25)
maluj(mp(zaobli([(-.6,.36),(-.6,.52),(.6,.52),(.6,.36)],.05),y,z)*vpr,'#050608',.7)
sv=[(.53,.80,.04),(.50,.97,.05),(.80,1.12,.06),(.955,1.17,.03),(.93,.90,.08),(.80,.78,.06)]
hl=mp(zaobli(sv),ay,z)*np.clip((x-2.3)*30,0,1);maluj(hl,'#1a1e23',.05)
for a,b,r,e in((.64,.90,.062,5),(.80,.96,.055,2.2)):maluj(np.clip(.5+(r-np.hypot(ay-a,z-b))/KR,0,1)*(x>2.3),'#fff3dc',.1,e)
maluj(np.clip(.5+(.012-np.abs(z-(.82+(ay-.55)*.18)))/KR,0,1)*hl,'#ffffff',.1,3.5)
# zadné svetlá
maluj(mp(zaobli([(-3.1,1.3),(-3.1,1.95),(-2.9,1.95),(-2.9,1.3)],.03),x,z)*strana,'#b30f18',.15,.6)
def karos(s):
    me=bpy.data.meshes.new('k');me.vertices.add(len(V));me.vertices.foreach_set('co',V.astype(np.float32).ravel());me.loops.add(T.size);me.loops.foreach_set('vertex_index',T.ravel().astype(np.int32));me.polygons.add(len(T));me.polygons.foreach_set('loop_start',np.arange(0,T.size,3,dtype=np.int32));me.update();me.polygons.foreach_set('use_smooth',np.ones(len(T),bool))
    for n,a in(('C',np.c_[C,np.ones(len(V))]),('R',np.c_[R,Em/10,R*0,np.ones(len(V))])):
        q=me.color_attributes.new(n,'FLOAT_COLOR','POINT');q.data.foreach_set('color',a.astype(np.float32).ravel())
    m=bpy.data.materials.new('k');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];c=n.nodes.new('ShaderNodeVertexColor');c.layer_name='C';r=n.nodes.new('ShaderNodeVertexColor');r.layer_name='R';q=n.nodes.new('ShaderNodeSeparateColor');k=n.nodes.new('ShaderNodeMath');k.operation='MULTIPLY';k.inputs[1].default_value=10
    n.links.new(c.outputs[0],b.inputs['Base Color']);n.links.new(c.outputs[0],b.inputs['Emission Color']);n.links.new(r.outputs[0],q.inputs[0]);n.links.new(q.outputs[0],b.inputs['Roughness']);n.links.new(q.outputs[1],k.inputs[0]);n.links.new(k.outputs[0],b.inputs['Emission Strength']);b.inputs['Coat Weight'].default_value=.7;b.inputs['Coat Roughness'].default_value=.05
    me.materials.append(m);o=bpy.data.objects.new('k',me);bpy.context.collection.objects.link(o);return o
PIS=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../pisma/SpaceGrotesk_700Bold.ttf')
def napis(t,p,v,m,rot=(math.pi/2,0,0),al='LEFT'):
    cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.font=bpy.data.fonts.load(PIS,check_existing=True);cu.size=v;cu.align_x=al;cu.extrude=0;o=bpy.data.objects.new('t',cu);o.location=p;o.rotation_euler=rot;bpy.context.collection.objects.link(o);cu.materials.append(m);return o
def nalepka(o,kam='bok',h=.004):
    """Predmet premietne na povrch karosérie ako fóliu"""
    bpy.context.view_layer.update();bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
    if o.type!='MESH':bpy.ops.object.convert(target='MESH');o=bpy.context.object
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.triangulate(b,faces=b.faces)
    for _ in range(4):
        e=[q for q in b.edges if q.calc_length()>.05]
        if not e:break
        bmesh.ops.subdivide_edges(b,edges=e,cuts=1);bmesh.ops.triangulate(b,faces=[f for f in b.faces if len(f.verts)>3])
    b.to_mesh(o.data);b.free();P=np.empty(len(o.data.vertices)*3,np.float32);o.data.vertices.foreach_get('co',P);P=P.reshape(-1,3)
    if kam=='bok':P[:,1]=nabok(P[:,0],P[:,2])-h
    else:P[:,2]=navrch(P[:,0],P[:,1])+h
    o.data.vertices.foreach_set('co',P.ravel());o.data.update();return o
def koleso(s,x,y,sg):
    gu=s.mat('#0c0d0f',rough=.75);ra=s.mat('#aeb7bd',metal=1,rough=.28);tm=s.mat('#15181b',rough=.5);r=(math.pi/2,0,0)
    o=s.cyl((x,y,RK),RK,.24,gu,.045,r,n=96);s.cyl((x,y+sg*.105,RK),.235,.05,tm,.0,r,n=64);s.tor((x,y+sg*.122,RK),.232,.014,ra,r)
    for i in range(10):
        a=2*math.pi*i/10;s.box((x+.135*math.cos(a),y+sg*.125,RK+.135*math.sin(a)),(.19,.02,.034),ra,.008,rot=(0,-a,0))
    s.cyl((x,y+sg*.13,RK),.06,.04,ra,.01,r,n=32)
def sanitka(s):
    karos(s);ci=s.mat('#0d0f12',rough=.45);bl=s.mat('#1f6bff',e=3.2,rough=.1);mo=s.mat('#1238b0',rough=.35,e=.12);ce=s.mat('#c8101e',rough=.35,e=.12);bi=s.mat('#f4f6f7',rough=.35)
    for ox in OSI:
        for q in(-1,1):koleso(s,ox,q*.845,q)
    # svetelná rampa a zadné majáky
    s.box((.62,0,2.735),(.34,1.34,.05),ci,.02)
    for q in(-1,1):s.box((.62,q*.44,2.80),(.27,.46,.11),bl,.045);s.box((-2.62,q*.62,2.76),(.2,.26,.12),bl,.045)
    s.box((.62,0,2.80),(.27,.36,.10),s.mat('#dfe6ea',rough=.2,coat=1),.04)
    for q in(-.22,.22):s.box((2.985,q*1.3,.70),(.03,.13,.04),bl,.012)
    # zrkadlá, kľučky, stierače, tabuľka
    for q in(-1,1):
        s.line([(1.93,q*.95,1.58),(1.93,q*1.10,1.60)],.03,ci);s.box((1.92,q*1.18,1.74),(.12,.20,.36),ci,.045);s.box((1.855,q*1.18,1.76),(.012,.15,.26),s.mat('#8fa0ad',metal=1,rough=.05),.01)
        s.box((1.13,q*1.0,1.27),(.18,.045,.035),ci,.012);s.box((-.28,q*1.0,1.27),(.18,.045,.035),ci,.012)
    for q in(-.45,.12):s.line([(2.13,q,1.525),(1.93,q+.5,1.70)],.009,ci)
    s.box((3.035,0,.585),(.012,.52,.115),bi,.004);s.box((3.043,-.235,.585),(.004,.045,.11),mo,0)
    # nápisy a hviezda života ako fólie na boku a na kapote
    for t,p,v,m in(('ZÁCHRANNÁ',(-2.78,-1.2,2.13),.27,ce),('ZDRAVOTNÁ SLUŽBA',(-2.78,-1.2,1.90),.2,ce),('155',(-2.78,-1.2,1.45),.40,mo),('SOS 112',(-1.98,-1.2,1.455),.27,ce)):nalepka(napis(t,p,v,m))
    hv=[(math.cos(a)*r,math.sin(a)*r) for i in range(6) for a,r in((math.radians(90+60*i)-.29,.215),(math.radians(90+60*i)+.29,.215),(math.radians(120+60*i),.123))]
    o=s.poly([(a,b) for a,b in hv],0,.0001,mo);o.location=(-.80,-1.2,2.1);o.rotation_euler=(math.pi/2,0,0);nalepka(o)
    l=lambda P,h:nalepka(_pl(s,P,bi),h=h)
    l([(-.811,1.93),(-.789,1.93),(-.789,2.27),(-.811,2.27)],.006)
    W=[(-.80+.045*math.sin(t*2.2),1.97+.25*t/(2*math.pi)) for t in np.linspace(0,2*math.pi,40)];l([(a-.010,b) for a,b in W]+[(a+.010,b) for a,b in W[::-1]],.007)
    nalepka(napis('AMBULANCIA',(2.60,0,1.6),.235,ce,(0,0,math.pi/2),'CENTER'),'vrch')
def _pl(s,P,m):
    o=s.poly(P,0,.0001,m);o.location=(0,-1.2,0);o.rotation_euler=(math.pi/2,0,0);return o
if __name__=='__main__':
    s=S('doplatky');s.floor();s.area((-3,-9,8),(0,0,1),5,620,(1,.97,.92));s.area((9,-5,5),(1,0,1),4,420,(.8,.9,1));s.area((-7,6,6),(0,0,1.5),5,900,(.3,.45,1));s.area((6,8,5),(0,0,1.5),5,260,(.1,.8,.5))
    sanitka(s)
    for q in(-.6,.6):s.point((.62,q,3.05),70,lin('#2f7bff'),.15)
    s.point((4.6,-.9,.5),34,(1,.92,.78),.15)
    s.cam((7.4,-9.2,2.6),(.06,0,1.25),54,shift=(0,.02));s.render('d27-3',.55)
