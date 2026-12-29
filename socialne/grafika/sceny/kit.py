"""Spoločné stavebnice 3D scén (Blender cez balík bpy, výpočet na procesore). Návod je v socialne/README.md."""
import bpy,json,math,sys,os,time
PRAC=os.environ.get('GRAFIKA','/tmp/grafika');os.makedirs(f'{PRAC}/o',exist_ok=True)
DOPLATKY=os.environ.get('DOPLATKY',os.path.abspath(f'{os.path.dirname(__file__)}/../../../../doplatkyliekov'))
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
V={'mesto':((.78,.03,.09),(.02,.42,.62),(.25,.09,.75)),'doplatky':((.02,.62,.36),(.22,.16,.85),(.85,.33,.03)),'fakticka':((.06,.22,.85),(.28,.16,.8),(.03,.45,.6))}
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)
class S:
    def __init__(s,web,w=1080,h=1350,samples=64,bg=(.0012,.0018,.004)):
        bpy.ops.wm.read_factory_settings(use_empty=True);s.sc=sc=bpy.context.scene;s.web=web;s.M={};s.A={}
        sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('VZORKY',samples));sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;sc.cycles.device='CPU'
        sc.render.resolution_x=w;sc.render.resolution_y=h;sc.view_settings.view_transform='Standard'
        W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(*bg,1);W.node_tree.nodes['Background'].inputs[1].default_value=1
    def mat(s,c,e=0,rough=.35,metal=0,name=None,coat=0,alpha=1,trans=0):
        if isinstance(c,str):c=lin(c)
        k=(c,e,rough,metal,coat,alpha,trans)
        if k in s.M:return s.M[k]
        m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'].inputs
        b['Base Color'].default_value=(*c,1);b['Roughness'].default_value=rough;b['Metallic'].default_value=metal;b['Coat Weight'].default_value=coat;b['Alpha'].default_value=alpha;b['Transmission Weight'].default_value=trans
        if e:b['Emission Color'].default_value=(*c,1);b['Emission Strength'].default_value=e
        s.M[k]=m;return m
    def _o(s,m):
        o=bpy.context.object
        if m:o.data.materials.append(m)
        return o
    def smooth(s,o):
        for p in o.data.polygons:p.use_smooth=True
        return o
    def bevel(s,o,w,n=3):
        m=o.modifiers.new('b','BEVEL');m.width=w;m.segments=n;m.limit_method='ANGLE';return o
    def box(s,p,d,m,r=0,rot=(0,0,0)):
        bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot);o=s._o(m);o.scale=d
        bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        if r:s.bevel(o,r,4);s.smooth(o)
        return o
    def cyl(s,p,r,h,m,b=0,rot=(0,0,0),n=64,r2=None):
        if r2 is None:bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=p,rotation=rot,vertices=n)
        else:bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,location=p,rotation=rot,vertices=n)
        o=s._o(m)
        if b:s.bevel(o,b);s.smooth(o)
        return o
    def sph(s,p,r,m,sc=(1,1,1),n=32):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=p,segments=n,ring_count=n//2);o=s._o(m);o.scale=sc;return s.smooth(o)
    def tor(s,p,R,r,m,rot=(0,0,0)):
        bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=p,rotation=rot,major_segments=96,minor_segments=20);return s.smooth(s._o(m))
    def poly(s,pts,z0,z1,m,bev=0):
        """Vytiahnutý mnohouholník [(x,y)…]"""
        cu=bpy.data.curves.new('c','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';sp=cu.splines.new('POLY');sp.points.add(len(pts)-1)
        for q,(x,y) in zip(sp.points,pts):q.co=(x,y,0,1)
        sp.use_cyclic_u=True;cu.extrude=(z1-z0)/2;cu.bevel_depth=bev;cu.bevel_resolution=2
        o=bpy.data.objects.new('p',cu);o.location=(0,0,(z0+z1)/2);bpy.context.collection.objects.link(o);cu.materials.append(m);return o
    def line(s,pts,r,m,cyc=False,typ='POLY'):
        cu=bpy.data.curves.new('l','CURVE');cu.dimensions='3D';sp=cu.splines.new(typ);sp.points.add(len(pts)-1)
        for q,p in zip(sp.points,pts):q.co=(*p,1)
        if typ=='NURBS':sp.use_endpoint_u=True;sp.order_u=4
        sp.use_cyclic_u=cyc;cu.bevel_depth=r;cu.bevel_resolution=4;o=bpy.data.objects.new('l',cu);bpy.context.collection.objects.link(o);cu.materials.append(m);return o
    def copy(s,o,p,rot=None,sc=None):
        c=o.copy();c.location=p
        if rot:c.rotation_euler=rot
        if sc:c.scale=sc
        bpy.context.collection.objects.link(c);return c
    def cross(s,p,a,m,h=None,rot=(0,0,0),up=False):
        h=h or a*.35;t=a*.34
        pts=[(-t/1,-a),(t,-a),(t,-t),(a,-t),(a,t),(t,t),(t,a),(-t,a),(-t,t),(-a,t),(-a,-t),(-t,-t)]
        o=s.poly(pts,-h/2,h/2,m,a*.05);o.location=p;o.rotation_euler=(math.pi/2,0,rot[2]) if up else rot;return o
    def area(s,p,to,size,e,c,skryt=False):
        l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);o.visible_glossy=not skryt;o.location=p;o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o)
    def point(s,p,e,c,r=.1):
        l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=c;l.shadow_soft_size=r;o=bpy.data.objects.new('p',l);o.location=p;bpy.context.collection.objects.link(o)
    def floor(s,z=0,c=(.004,.006,.012),rough=.32):
        bpy.ops.mesh.primitive_plane_add(size=400,location=(0,0,z));return s._o(s.mat(c,rough=rough))
    def lights(s,k=1,R=10,kl=(1,.96,.9)):
        a,b,c=V[s.web];s.area((-R*.6,-R*.9,R*1.4),(0,0,0),R*.7,R*R*14*k,kl);s.area((R*1.2,R*.7,R*.8),(0,0,0),R*.8,R*R*22*k,a);s.area((-R*1.3,R*.6,R*.6),(0,0,0),R*.8,R*R*22*k,b)
    def cam(s,p,to,lens=50,shift=(0,0),ortho=None):
        c=bpy.data.cameras.new('c');c.lens=lens;c.shift_x,c.shift_y=shift;c.clip_end=1000
        if ortho:c.type='ORTHO';c.ortho_scale=ortho
        o=bpy.data.objects.new('c',c);o.location=p;o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);s.sc.camera=o;s.c=o
    def an(s,n,p):s.A[n]=p
    def render(s,name,glow=.5,pct=None):
        sc=s.sc;pct=pct or int(os.environ.get('PCT','100'))
        if pct<100:sc.render.resolution_percentage=pct;sc.cycles.samples=24
        bpy.context.view_layer.update();W,H=sc.render.resolution_x,sc.render.resolution_y
        J={n:[round(v.x*W,1),round((1-v.y)*H,1)] for n,p in s.A.items() for v in[world_to_camera_view(sc,s.c,Vector(p))]}
        json.dump(J,open(f'{PRAC}/o/{name}.json','w'),ensure_ascii=False)
        sc.render.image_settings.file_format='PNG';sc.render.filepath=f'{PRAC}/o/{name}.png';t=time.time();bpy.ops.render.render(write_still=True)
        # žiara cez Pillow (rýchla, na štvrtinovej veľkosti)
        from PIL import Image,ImageFilter,ImageChops
        im=Image.open(f'{PRAC}/o/{name}.png').convert('RGB');q=im.resize((im.width//4,im.height//4))
        br=q.point(lambda v:max(0,int((v-110)*1.76)))
        for r,k in((5,.55),(16,.45)):
            g=br.filter(ImageFilter.GaussianBlur(r)).resize(im.size,Image.BICUBIC).point(lambda v:int(v*k*glow*1.6));im=ImageChops.screen(im,g)
        im.save(f'{PRAC}/o/{name}.jpg',quality=93);print(name,round(time.time()-t),'s',flush=True)
# Slovensko: šírka 10 jednotiek, stred v nule
G=json.load(open(f'{PRAC}/D.json'))
KK=1/math.cos(math.radians(48.7));xy=lambda la,lo:((lo-19.7)*1.74,(la-48.68)*1.74*KK)
def okraj(r,eps=.012):
    P=[xy(b,a) for a,b in r];o=[P[0]]
    for p in P[1:]:
        if math.hypot(p[0]-o[-1][0],p[1]-o[-1][1])>eps:o.append(p)
    return o
def sk(s,z=.22,c='#10202c',hr='#3a8fa8',e=.6,gap=True,farby=None):
    for k in G['kraje']:
        m=s.mat(farby[k['n']] if farby else c,rough=.42)
        for r in k['r']:
            p=okraj(r);s.poly(p,0,z,m,.008);s.line([(x,y,z+.012) for x,y in p],.009,s.mat(hr,e=e),True)
import numpy as np
_T=None
def teren_data():
    global _T
    if _T is None:_T=dict(np.load(f'{PRAC}/teren.npz'))
    return _T
ZS=.3/1000
def vyska(la,lo,zs=ZS,z=.2):
    t=teren_data();j=np.clip(np.searchsorted(t['lo'],lo),2,1297);i=np.clip(np.searchsorted(t['la'],la),2,637);return z+float(t['E'][i-2:i+3,j-2:j+3].max())*zs
def ramp(E,st):
    X=[a for a,_ in st];C=np.array([lin(c) for _,c in st]);return np.stack([np.interp(E,X,C[:,k]) for k in range(3)],-1)
PRIR=[(90,'#3f7a55'),(250,'#4d9a5e'),(500,'#3f8f4e'),(850,'#2f7a45'),(1200,'#7d9474'),(1600,'#c3cccb'),(2100,'#ffffff')]
def reliéf(s,st=PRIR,z=.2,zs=ZS,farba=None,hranice='#7fe3ff',he=.8,rough=.75):
    """Skutočný terén Slovenska. farba(la,lo,E)->pole RGB prepíše farby podľa výšky."""
    t=teren_data();E,K,lo,la=t['E'],t['K'],t['lo'],t['la'];ny,nx=E.shape
    LO,LA=np.meshgrid(lo,la);X=(LO-19.7)*1.74;Y=(LA-48.68)*1.74*KK
    M=K>0;f=M[:-1,:-1]&M[1:,:-1]&M[:-1,1:]&M[1:,1:]
    idx=np.arange(nx*ny).reshape(ny,nx);F=np.stack([idx[:-1,:-1][f],idx[:-1,1:][f],idx[1:,1:][f],idx[1:,:-1][f]],1)
    u,inv=np.unique(F,return_inverse=True);F=inv.reshape(-1,4)
    P=np.stack([X.ravel()[u],Y.ravel()[u],z+E.ravel()[u]*zs],1)
    C=farba(LA.ravel()[u],LO.ravel()[u],E.ravel()[u],K.ravel()[u]) if farba else ramp(E.ravel()[u],st)
    me=bpy.data.meshes.new('t');me.vertices.add(len(P));me.vertices.foreach_set('co',P.astype(np.float32).ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel().astype(np.int32));me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,4,dtype=np.int32));me.update()
    me.polygons.foreach_set('use_smooth',np.ones(len(F),bool))
    a=me.color_attributes.new('C','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.concatenate([C,np.ones((len(C),1))],1).astype(np.float32).ravel())
    m=bpy.data.materials.new('t');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];at=n.nodes.new('ShaderNodeVertexColor');at.layer_name='C';n.links.new(at.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough
    me.materials.append(m);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o)
    bok=s.mat('#1b3947',rough=.5)
    for k in G['kraje']:
        for r in k['r']:
            p=okraj(r);s.poly(p,-.12,z+.012,bok,0)
            if hranice:s.line([(x,y,vyska((y/1.74/KK)+48.68,x/1.74+19.7,zs,z)+.012) for x,y in p],.0085,s.mat(hranice,e=he),True)
    return o
relief=reliéf
from mathutils.kdtree import KDTree
def polkruh(n=150,rad=7,r0=1.5,dr=.52):
    """Sedadlá v polkruhu zľava doprava"""
    R=[r0+i*dr for i in range(rad)];sc=n/sum(R);k=[round(x*sc) for x in R];k[-1]+=n-sum(k);P=[]
    for i,(r,m) in enumerate(zip(R,k)):
        for j in range(m):a=math.pi*(1-(j+.5)/m);P.append((a,r*math.cos(a),r*math.sin(a),i))
    return sorted(P,key=lambda p:-p[0])
def clovek(s,p,m,v=1,proto={}):
    k=(id(s),id(m),v)
    if k not in proto:
        me=[];s.cyl((0,0,.33*v),.15*v,.5*v,m,.06*v,n=20,r2=.11*v);a=bpy.context.object;s.sph((0,0,.74*v),.125*v,m,n=18);b=bpy.context.object
        bpy.ops.object.select_all(action='DESELECT');a.select_set(True);b.select_set(True);bpy.context.view_layer.objects.active=a
        for q in a.modifiers[:]:
            bpy.ops.object.modifier_apply(modifier=q.name)
        bpy.ops.object.join();a.location=(0,0,.33*v);proto[k]=a;a.location=(500,500,0)
    o=proto[k].copy();o.location=(p[0],p[1],(p[2] if len(p)>2 else 0)+.33*v);bpy.context.collection.objects.link(o);return o
def spendlik(s,la,lo,m,h=.5,r=.07,n=None):
    x,y=xy(la,lo);b=vyska(la,lo);s.cyl((x,y,b+h/2),.018,h,s.mat('#e8eef5',rough=.3),n=10);s.sph((x,y,b+h),r,m,n=20)
    if n:s.an(n,(x,y,b+h+r))
def mapka(s,p):
    s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True)
    s.cam((0,-12.1,13.8),(0,-.15,0),50.5) if p is None else s.cam(*p[0],**p[1])
def vypln(hodn,st,n=3,mk=.02):
    """Farba terénu podľa hodnoty najbližšej obce; hodn: [(la,lo,v)]"""
    t=KDTree(len(hodn))
    for i,(a,b,_) in enumerate(hodn):t.insert((*xy(a,b),0),i)
    t.balance();v=np.array([h[2] for h in hodn])
    def f(la,lo,E,K):
        out=np.empty(len(la))
        for i in range(len(la)):
            q=t.find_n((*xy(la[i],lo[i]),0),n);w=[1/(d+mk)**2 for _,_,d in q];out[i]=sum(v[j]*a for(_,j,_),a in zip(q,w))/sum(w)
        C=ramp(out,st);sh=np.clip(.75+E/2600,0.7,1.25);return np.clip(C*sh[:,None],0,1)
    return f
def papier(s,p,m,w=.7,h=1,rot=(0,0,0)):return s.box(p,(w,h,.02),m,.0,rot)
