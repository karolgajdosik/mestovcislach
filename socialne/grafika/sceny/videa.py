from kit import *
W=sys.argv[1];O=json.load(open(f'{PRAC}/D.json'))['obce'];F=json.load(open(f'{PRAC}/D-fakticka.json'))
R=dict(w=1080,h=1920)
for zap in(0,1):
    if W=='do50':
        s=S('mesto',**R);relief(s,he=.5,st=[(90,'#17303c'),(600,'#1c3d49'),(1500,'#486672'),(2300,'#9fb3bb')])
        if zap:
            m=s.mat('#ffc23e',e=.95);n=0
            for o in O:
                if o['obyv']<50 and o.get('p'):x,y=xy(*o['p']);b=vyska(*o['p']);s.cyl((x,y,b+.16),.035,.32,m,n=14);s.sph((x,y,b+.34),.07,m,n=16);n+=1
            print('obcí',n)
        s.floor(-.12);s.lights(.9);s.area((-9,7,9),(0,0,0),3,1500,(1,.95,.85),True);s.cam((0,-12.4,14.6),(0,-.1,0),35,shift=(0,.05));
    if W=='prejde':
        p=round(100*F['schvalenych']/F['hlasovani']);print('p',p);s=S('fakticka',**R);s.floor();s.lights(.6,9);g=s.mat('#33405e',rough=.3);b=s.mat('#4f86ff',e=.55,rough=.3);k=s.mat('#15233f',rough=.35,coat=.4)
        for i in range(100):
            c,r=divmod(i,10);x,y=(c-4.5)*.8,(4.5-r)*.8;s.cyl((x,y,.04),.36,.08,k,.02,n=40);s.sph((x,y,.34),.29,b if zap and i<p else g)
        s.cam((0,-10.5,13),(0,.1,0),25,shift=(0,.035))
    if W=='limit':
        import random;random.seed(5);s=S('doplatky',**R);s.floor();s.lights(.95,7);zl=s.mat('#e0a83a',metal=1,rough=.28,e=.0);st=s.mat('#cfd6da',metal=1,rough=.25)
        for x,y,n in((-1.6,.6,9),(-.45,1.0,14),(.75,.9,20),(1.75,.3,6),(-.9,-.7,5),(.35,-.6,8)):
            for j in range(n):
                px,py=x+random.uniform(-.035,.035),y+random.uniform(-.035,.035);s.cyl((px,py,.06+j*.125),.5,.11,st,.02);s.cyl((px,py,.06+j*.125),.37,.122,zl,.015)
        def kaps(x,y,z,a,c1,c2):
            for q,c in((-1,c1),(1,c2)):
                dx,dy=math.cos(a)*q,math.sin(a)*q;m=s.mat(c,rough=.15,coat=1,e=.35 if zap and c!='#f3f6f5' else 0);s.cyl((x+dx*.17,y+dy*.17,z),.17,.34,m,rot=(math.pi/2,0,a+math.pi/2));s.sph((x+dx*.34,y+dy*.34,z),.17,m)
        for x,y,a,c in((-2.0,-1.3,.5,'#22e08a'),(1.5,-1.2,-.5,'#22e08a'),(.1,-1.75,.1,'#8a7fff'),(2.4,-.6,1.1,'#ffb02e'),(-2.5,-.2,1.3,'#ffb02e')):kaps(x,y,.18,a,c,'#f3f6f5')
        if zap:s.tor((0,0,.03),3.1,.04,s.mat('#22e08a',e=1))
        s.cam((0,-13.5,7.2),(0,-.1,1.05),43,shift=(0,.05))
    if W=='slovo':
        s=S('fakticka',**R);s.floor();s.lights(.9,7);k=s.mat('#1a2036',rough=.3,coat=.6);kov=s.mat('#b9c4dc',metal=1,rough=.25);t=math.radians(-28)
        s.box((0,.3,.75),(3.6,1.3,1.5),k,.08);s.box((0,-.36,1.35),(3.3,.03,.05),s.mat('#4f86ff',e=1 if zap else .12),0)
        for x in(-.75,.75):
            pt=[(x,.3,1.5),(x,.3,2.3),(x*.9,.15,3.0),(x*.55,-.25,3.45)];s.line(pt,.045,kov,typ='NURBS');s.cyl((x,.3,1.54),.2,.1,kov,.02)
            d=(Vector(pt[3])-Vector(pt[2])).normalized();r=d.to_track_quat('Z','Y').to_euler();c=Vector(pt[3])+d*.22;s.cyl(tuple(c),.17,.5,s.mat('#0c0f18',rough=.8),.08,rot=r);q=c-d*.27;s.cyl(tuple(q),.18,.06,s.mat('#ff4b4b',e=1.1) if zap else s.mat('#3a2030'),rot=r)
        if zap:
            for i in range(4):s.tor((0,-.4,3.75),.62+i*.3,.022,s.mat('#7ba4ff',e=1-.2*i),(math.pi/2-.2,0,0))
        s.cam((0,-13,3.6),(0,0,2.35),29,shift=(0,.085))
    s.render(f'r-{W}-{zap}',.5)
