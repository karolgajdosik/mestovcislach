from kit import *
import random
W=sys.argv[1];D=json.load(open(f'{PRAC}/D.json'));O=[o for o in D['obce'] if o.get('p')];P=json.load(open(f'{PRAC}/D-doplatky.json'));F=json.load(open(f'{PRAC}/D-fakticka.json'))
R=dict(w=1080,h=1920);TMA=[(90,'#17303c'),(600,'#1c3d49'),(1500,'#486672'),(2300,'#9fb3bb')];TZ=[(90,'#1c3a34'),(600,'#1f473c'),(1500,'#4a6a66'),(2300,'#9fb3b3')]
def mk(s,L=35,sh=.05):s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-12.4,14.6),(0,-.1,0),L,shift=(0,sh))
for z in((0,1) if W!='sanitka' else (1,)):
    if W=='zachranky':
        s=S('doplatky',**R);relief(s,he=.5,st=TZ);a=s.mat('#ff4a3d',e=1.0);b=s.mat('#4a9bff',e=1.2)
        if z:
            for i,p in enumerate(P['stanice']):x,y=xy(*p[:2]);h=vyska(*p[:2]);s.cyl((x,y,h+.09),.03,.18,s.mat('#dfe7ee',rough=.4),n=10);s.sph((x,y,h+.2),.062,b if i%2 else a,n=14)
        mk(s)
    if W=='sanitka':
        import sanitka as san;s=S('doplatky',**R);s.floor();s.area((-3,-9,8),(0,0,1),5,620,(1,.97,.92));s.area((9,-5,5),(1,0,1),4,420,(.8,.9,1));s.area((-7,6,6),(0,0,1.5),5,900,(.3,.45,1));s.area((6,8,5),(0,0,1.5),5,260,(.1,.8,.5));san.sanitka(s)
        for q in(-.6,.6):s.point((.62,q,3.05),70,lin('#2f7bff'),.15)
        s.point((4.6,-.9,.5),34,(1,.92,.78),.15);s.cam((7.4,-9.2,2.6),(.06,0,1.3),35,shift=(0,.0))
    if W=='vlak':
        s=S('mesto',**R);relief(s,he=.5,st=TMA)
        if z:
            m=s.mat('#ffc04a',e=1.0);o0=None
            for o in O:
                if o.get('vlak'):x,y=xy(*o['p']);p=(x,y,vyska(*o['p'])+.05);o0=s.copy(o0,p) if o0 else s.sph(p,.05,m,n=12)
        mk(s)
    if W=='cyklo':
        s=S('mesto',**R);relief(s,he=.5,st=TMA);T=sorted([o for o in O if o.get('cyklo')],key=lambda o:-o['cyklo']);mx=T[0]['cyklo']
        for i,o in enumerate(T):
            if not z and i>4:break
            x,y=xy(*o['p']);b=vyska(*o['p'])-.03;h=max(.02,2.1*o['cyklo']/mx)
            if z or i<5:s.cyl((x,y,b+h/2),.11 if i<5 else .022,h,s.mat(('#ffb52e' if i<5 else '#29c7ff') if z else '#34505c',e=.6 if z else 0,rough=.3),n=28 if i<5 else 8)
            if i<5:s.an(o['n'],(x,y,b+h))
        mk(s,33,.055)
    if W=='kraje':
        s=S('doplatky',**R);v={k['n']:k['na10'] for k in P['vKraji']};lo,hi=min(v.values()),max(v.values());ST=[(0,'#1d5a8a'),(.5,'#1fae8c'),(1,'#7dffb0')]
        for k in D['kraje']:
            n=k['n'];q=v.get(n,v.get(n.replace(' kraj',''),None));t=(q-lo)/(hi-lo);h=.25+.8*t;c=ramp(np.array([t]),ST)[0];m=s.mat(tuple(c) if z else '#20353a',e=.22 if z else 0,rough=.35,coat=.4)
            for r in k['r']:
                p=okraj(r);s.poly(p,-.1,h,m,.012);s.line([(x,y,h+.015) for x,y in p],.012,s.mat('#d9fff0' if z else '#4a6a66',e=.6 if z else .1),True)
            big=max(k['r'],key=len);A=np.array(okraj(big));cx,cy=(A[:,0].min()+A[:,0].max())/2,(A[:,1].min()+A[:,1].max())/2;s.an(n,(cx,cy,h))
        mk(s,32,.05)
    if W=='dni':
        s=S('fakticka',**R);s.floor();s.lights(.7,9);v=F['dniTyzdna'][1:6];mx=max(v)
        for i,q in enumerate(v):
            x=(i-2)*1.25;h=4.2*q/mx;n=max(1,round(q/50))
            for j in range(n):s.box((x,0,(j+.5)*h/n),(.92,.92,h/n*.86),s.mat(('#ffb52e' if q==mx else '#4f86ff') if z else '#2a3654',e=.42 if z else 0,rough=.3,coat=.4),.03)
            s.an(f'd{i}',(x,-.6,0));s.an(f't{i}',(x,0,h))
        s.cam((0,-14,5.6),(0,0,2.0),31,shift=(0,.025))
    if W=='mesiace':
        s=S('fakticka',**R);s.floor();s.lights(.7,9);K=F['kumulativne'];N=len(K);mx=K[-1]
        for i,q in enumerate(K):
            x=(i-(N-1)/2)*6.6/N;h=max(.04,4.0*q/mx);t=i/(N-1);c=ramp(np.array([t]),[(0,'#3fd0ff'),(.5,'#4f86ff'),(1,'#a06bff')])[0]
            s.box((x,0,h/2),(5.2/N,1.0,h),s.mat(tuple(c) if z else '#26314d',e=.5 if z else 0,rough=.3,coat=.4),.02)
            s.an(f'm{i}',(x,-.6,0))
        s.cam((-1.5,-14,5.2),(0,0,1.9),32,shift=(0,.03))
    if W=='rodi':
        s=S('mesto',**R);s.floor();s.lights(.7,9);A,B=D['narodeni'],D['zomreli'];mn=0;mx=max(A+B)
        for i in range(10):
            y0=(i-4.5)*.70
            for q,(v,c) in enumerate(((A[i],'#38d6ff'),(B[i],'#ff6a78'))):
                h=4.2*(v-mn)/(mx-mn);s.cyl((y0+(q-.5)*.29,0,h/2),.125,h,s.mat(c if z else '#2b3947',e=.5 if z else 0,rough=.3),.02,n=32)
            s.an(f'r{i}',(y0,-.35,0))
        s.cam((0,-14,4.8),(0,0,2.0),31,shift=(0,.035))
    # kvízy: predmet v páse medzi nadpisom a možnosťami
    if W=='mesta':
        s=S('mesto',**R);relief(s,he=.5,st=TMA);T=sorted(O,key=lambda o:-o['obyv'])[:6]
        for i,o in enumerate(T):
            x,y=xy(*o['p']);b=vyska(*o['p']);h=.35+2.0*o['obyv']/T[0]['obyv'];s.cyl((x,y,b+h/2),.13,h,s.mat('#ffb52e' if z and i==2 else '#29c7ff' if i<2 else '#5b7c8c',e=.9 if z and i==2 else .45 if i<2 else .1,rough=.3),.02,n=32)
        mk(s,33,-.055)
    if W=='zub':
        from doplatky_zub import zub
        s=S('doplatky',**R);s.floor();s.lights(.8,7);zub(s,0,0,.45,1.5,s.mat('#f2f6f5',rough=.12,coat=1));g=s.mat('#2dffa6',e=1.1 if z else .15);s.tor((0,0,.05),2.0,.05,g)
        for x,y,q,a in((2.0,-.4,2.9,.34),(-2.0,-.3,2.0,.24),(-2.3,.4,3.2,.16)):s.cross((x,y,q),a,g,up=True)
        s.cam((0,-15,3.6),(0,0,1.75),32,shift=(0,-.05))
    if W=='zakon':
        s=S('fakticka',**R);s.floor();s.lights(.8,7);r=(math.radians(-14),0,math.radians(-10));pa=s.mat('#eef2fb',rough=.5);li=s.mat('#8fa2c8',rough=.5);mo=s.mat('#ffb52e' if z else '#3a4560',e=.8 if z else .05,rough=.3)
        for k in range(3):s.box((-.25+k*.10,.12*(2-k),1.55),(2.0,.03,2.75),pa,.02,rot=r)
        import mathutils
        M_=mathutils.Euler(r).to_matrix();q=lambda x,z:tuple(Vector((-.05,0,1.55))+M_@Vector((x,-.03,z)))
        s.box(q(0,1.0),(1.2,.02,.16),s.mat('#2f5bd8',rough=.4,e=.2),0,rot=r)
        for j in range(6):s.box(q(-.05 if j%3!=2 else -.35,.62-j*.22),(1.55 if j%3!=2 else .95,.02,.055),li,0,rot=r)
        s.cyl(q(.62,-1.0),.24,.06,s.mat('#d23a4a',rough=.3,coat=1),.02,rot=(math.pi/2+r[0],0,r[2]))
        A=[(2.35*math.cos(t),-.3,1.55+1.55*math.sin(t)) for t in np.linspace(math.radians(-50),math.radians(205),50)];s.line(A,.085,mo);e=Vector(A[-1]);d=(e-Vector(A[-3])).normalized();c=s.cyl(tuple(e+d*.2),.26,.5,mo,n=32,r2=.005);c.rotation_euler=d.to_track_quat('Z','Y').to_euler()
        s.cam((0,-15,3.2),(0,0,1.65),34,shift=(0,-.055))
    if W=='lieky':
        s=S('doplatky',**R);s.floor();s.lights(.85,7);random.seed(3);C=['#22c48a','#3f7bff','#ff8a3c','#8a6bff','#f0f4f3','#ff5f7a'];bi=s.mat('#f4f7f6',rough=.35)
        for k,(x,y,zz,a) in enumerate(((-1.7,.3,0,.12),(0,.35,0,-.06),(1.7,.3,0,.08),(-.85,.32,1,-.1),(.85,.32,1,.1),(0,.3,2,.04))):
            c=C[k];z0=.5+zz*1.0;s.box((x,y,z0),(1.55,.62,.94),bi,.02,(0,0,a));dx,dy=math.sin(a)*.315,-math.cos(a)*.315
            s.box((x+dx,y+dy,z0-.28),(1.54,.012,.36),s.mat(c,rough=.3,e=.35 if z else .03),0,(0,0,a));s.box((x+dx-.25*math.cos(a),y+dy-.25*math.sin(a),z0+.18),(.8,.012,.09),s.mat('#33424a',rough=.5),0,(0,0,a));s.box((x+dx-.35*math.cos(a),y+dy-.35*math.sin(a),z0+.02),(.6,.012,.05),s.mat('#8a979d',rough=.5),0,(0,0,a))
            s.cross((x+dx+.52*math.cos(a),y+dy+.52*math.sin(a)-.01,z0+.2),.13,s.mat('#22c48a',e=.8 if z else .1),h=.02,rot=(0,0,a),up=True)
        s.box((.2,-1.25,.05),(1.7,.8,.05),s.mat('#c4ced2',metal=1,rough=.25),.03,(0,0,.25))
        for i in range(8):
            u,w=-.6+(i%4)*.4,-.18+(i//4)*.36;x,y=.2+u*math.cos(.25)-w*math.sin(.25),-1.25+u*math.sin(.25)+w*math.cos(.25);s.sph((x,y,.09),.13,s.mat('#ffffff' if i%2 else '#ffb02e',rough=.2,coat=1),(1,1,.55),20)
        s.cam((0,-15,4.6),(0,0,1.35),35,shift=(0,-.055))
    s.render(f'r-{W}-{z}',.5)
