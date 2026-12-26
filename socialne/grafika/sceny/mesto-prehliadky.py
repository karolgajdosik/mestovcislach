from kit import *
O=[o for o in json.load(open(f'{PRAC}/D.json'))['obce'] if o.get('p')];W=sys.argv[1]
KM=('Bratislava','Trnava','Nitra','Trenčín','Žilina','Banská Bystrica','Prešov','Košice')
def sir(s):mapka(s,(((.0,-12.4,13.2),(-.22,.1,0)),dict(lens=45.5)))
if W=='m29':
    ST=[(35,'#1c2f6e'),(48,'#1f6f9c'),(58,'#23b39a'),(68,'#e6c22e'),(82,'#ff6a1f')];f=vypln([(*o['p'],o['uc']) for o in O if o.get('uc')],ST,9,.06)
    s=S('mesto');relief(s,farba=f,he=.5);mapka(s,None);x=[o for o in O if o.get('uc')==100][0];spendlik(s,*x['p'],s.mat('#ffffff',e=.8),.8,.1,'x');s.render('m29-1',.45)
    s=S('mesto');relief(s,farba=f,he=.5);T=sorted([o for o in O if o.get('uc') and o['obyv']>=2000],key=lambda o:-o['uc'])[:5];print([(o['n'],o['uc']) for o in T])
    for i,o in enumerate(T):spendlik(s,*o['p'],s.mat('#ffffff',e=.7),.4,.08,o['n'])
    spendlik(s,*x['p'],s.mat('#ffd23e',e=.9),.7,.1,'x');mapka(s,None);s.render('m29-2',.45)
    s=S('mesto');relief(s,he=.5,st=[(90,'#17303c'),(600,'#1c3d49'),(1500,'#486672'),(2300,'#9fb3bb')])
    for n in KM:
        o=[o for o in O if o['n']==n][0];X,Y=xy(*o['p']);h=o['uc']/28;b=vyska(*o['p']);s.cyl((X,Y,b+h/2),.17,h,s.mat('#ffb52e' if n=='Bratislava' else '#29c7ff',e=.55,rough=.3),.03,n=40);s.an(n,(X,Y,b+h))
    sir(s);s.render('m29-3',.5)
if W=='m31':
    L=sorted([o for o in O if o.get('lozka')],key=lambda o:o['lozka']);mx=L[-1]['lozka'];F=[(0,'#2a7bd6'),(1500,'#2fd3ff'),(4000,'#ffb52e'),(mx,'#ff5a3c')]
    for nm in('m31-1','m31-2'):
        s=S('mesto');relief(s,he=.5,st=[(90,'#17303c'),(600,'#1c3d49'),(1500,'#486672'),(2300,'#9fb3bb')])
        for i,o in enumerate(L):
            top=i>=len(L)-5;X,Y=xy(*o['p']);h=max(.02,2.6*o['lozka']/mx);b=vyska(*o['p'])-.03;c=ramp(np.array([o['lozka']//250*250]),F)[0]
            if nm=='m31-2' and not top:c=lin('#2a7bd6')
            r=.03+.07*math.sqrt(o['lozka']/mx);s.cyl((X,Y,b+h/2),r,h,s.mat(tuple(c),e=.6,rough=.3),n=20)
            if top:s.an(o['n'],(X,Y,b+h))
        sir(s);s.render(nm,.5)
    s=S('mesto');s.floor();s.lights(.7,9);ram=s.mat('#8a6a4a',rough=.5);ram2=s.mat('#33475c',rough=.5);ob=[]
    for d,p1,r1 in((s.mat('#ffb52e',e=.45,rough=.6),s.mat('#fff3d8',e=.2,rough=.6),ram),(s.mat('#3b6f9c',rough=.6),s.mat('#b9c9d9',rough=.6),ram2)):
        a=[s.box((500,0,.16),(.5,.8,.12),r1,.02),s.box((500,.4,.3),(.5,.05,.42),r1,.02),s.box((500,-.08,.26),(.46,.62,.12),d,.04),s.box((500,.27,.28),(.36,.17,.12),p1,.04)];ob.append(a)
    for i in range(100):
        r,c=divmod(i,10);x,y=(c-4.5)*.72,4.1-r*1.0
        for q in ob[0 if i<26 else 1]:s.copy(q,(x,y+q.location.y,q.location.z))
    s.cam((0,-12.5,13),(0,-.5,0),48,shift=(0,.03));s.render('m31-3',.4)
if W=='d30':
    def zub(s,x,y,z,k,m):
        mb=bpy.data.metaballs.new('z');mb.resolution=.06*k;mb.render_resolution=.03*k;mb.threshold=.5;o=bpy.data.objects.new('z',mb);bpy.context.collection.objects.link(o);mb.materials.append(m)
        def e(a,b,c,r,q=(1,1,1)):
            l=mb.elements.new(type='ELLIPSOID');l.co=(x+a*k,y+b*k,z+c*k);l.radius=r*k*1.8;l.size_x,l.size_y,l.size_z=q
        for a in(-.42,.42):
            for b in(-.25,.25):e(a,b,1.75,.42);e(a*.95,b,1.35,.42)
            for j in range(8):t=j/7;e(a*(1-.12*t),0,1.05-t*1.15,.3-.15*t)
        e(0,0,1.3,.45)
    def podst(s,x,c):s.cyl((x,0,.12),.8,.24,s.mat('#142624',rough=.25,coat=.8),.05);s.tor((x,0,.24),.76,.03,s.mat(c,e=.9))
    s=S('doplatky');s.floor();s.lights(.8,7);zub(s,0,0,.55,1.75,s.mat('#f2f6f5',rough=.12,coat=1))
    s.tor((0,0,.05),2.1,.05,s.mat('#2dffa6',e=1));s.cross((1.9,-.7,3.6),.42,s.mat('#2dffa6',e=.8),up=True);s.cross((-1.95,-.4,2.3),.25,s.mat('#2dffa6',e=.8),up=True);s.cam((0,-13,3.6),(0,0,2.3),50);s.render('d30-1',.5)
    FF=['#2dffa6','#ff7ab8','#ff5a5a','#ff9ad0']
    def srdce(s,x,z,k,m):
        s.o=s.poly([(k*.062*16*math.sin(t)**3,k*.062*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in[2*math.pi*i/90 for i in range(4,87)]],-.12,.12,m,.05);s.o.rotation_euler=(math.pi/2,0,0);s.o.location=(x,0,z)
    s=S('doplatky');s.floor();s.lights(.8,8);X=[-1.35,1.35]
    # dve poschodia po dvoch
    def znak(s,i,x,z0,c):
        s.cyl((x,0,z0+.1),.95,.2,s.mat('#142624',rough=.25,coat=.8),.05);s.tor((x,0,z0+.2),.9,.03,s.mat(c,e=.9));m=s.mat(c,e=.45,rough=.25,coat=.6);s.an(f'z{i}',(x,-.9,z0))
        if i==0:zub(s,x,0,z0+.4,.72,s.mat('#f2f6f5',rough=.15,coat=1))
        if i==1:s.tor((x,0,z0+1.35),.4,.08,m,(math.pi/2,0,0));s.box((x,0,z0+.62),(.15,.15,.66),m,.05);s.box((x,0,z0+.62),(.5,.15,.15),m,.05)
        if i==2:srdce(s,x,z0+1.1,.7,m)
        if i==3:s.line([(x-.42,0,z0+.3),(x-.1,0,z0+.9),(x+.3,.0,z0+1.5),(x+.02,.03,z0+1.95),(x-.3,.06,z0+1.5),(x+.1,.12,z0+.9),(x+.42,.12,z0+.3)],.1,m,typ='NURBS')
        if i==4:
            s.sph((x,0,z0+.85),.42,m);s.cyl((x,0,z0+1.38),.36,.75,m,r2=.01)
        if i==5:s.line([(x+a,0,z0+b) for a,b in((-.5,.5),(-.53,.8),(-.53,1.2),(-.55,1.62),(-.3,1.6),(0,1.35),(.3,1.6),(.55,1.65),(.53,1.2),(.53,.8),(.5,.5),(.15,.62),(.05,.5),(.03,.3))],.13,m,typ='NURBS')
        if i==6:s.tor((x-.08,0,z0+.72),.38,.08,m,(math.pi/2,0,0));s.box((x+.42,0,z0+1.22),(.15,.15,.55),m,.05,rot=(0,math.pi/4,0));s.box((x+.42,0,z0+1.46),(.42,.15,.14),m,.04);s.box((x+.56,0,z0+1.32),(.14,.15,.42),m,.04)
    for i in range(4):znak(s,i,X[i%2],3.3 if i<2 else 0,FF[i])
    for z in(3.24,):s.box((0,.2,z),(5.2,2.4,.1),s.mat('#0f1d1c',rough=.3,coat=.6),.04)
    s.cam((0,-15,4.2),(0,0,2.75),50);s.render('d30-2',.5)
    s=S('doplatky');s.floor();s.lights(.8,8)
    for i,c in((4,'#ff5a5a'),(5,'#ffb02e'),(6,'#38c8ff')):znak(s,i,(i-5)*2.15,0,c)
    s.cam((0,-13.5,3.3),(0,0,1.2),50);s.render('d30-3',.5)
