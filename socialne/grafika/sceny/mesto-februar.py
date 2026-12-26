from kit import *
O=[o for o in json.load(open(f'{PRAC}/D.json'))['obce'] if o.get('p')];W=sys.argv[1]
def top5(k,mn=20000,sm=1):return sorted([o for o in O if o.get(k) is not None and o['obyv']>=mn],key=lambda o:-sm*o[k])[:5]
def zem(s,k,ST,n=9,mk=.06):relief(s,farba=vypln([(*o['p'],o[k]) for o in O if o.get(k) is not None],ST,n,mk),he=.5)
def piny(s,T):
    for i,o in enumerate(T):spendlik(s,*o['p'],s.mat('#ffffff',e=.7),.45,.085,o['n'])
if W=='t1':
    print([(o['n'],o['tri']) for o in top5('tri')],[(o['n'],o['tri']) for o in O if o['n'] in('Bratislava','Košice')],np.percentile([o['tri'] for o in O if o.get('tri')],[5,25,50,75,95]))
    ST=[(15,'#5a2f3f'),(30,'#b8643a'),(42,'#d9b53a'),(55,'#4fbf5e'),(75,'#1fd8a0')]
    s=S('mesto');s.floor();s.lights(.9,8)
    for i,c in enumerate(('#f4c21f','#2f7bff','#2fbf5e')):
        x=(i-1)*2.2;m=s.mat(c,rough=.3,coat=.5);o=s.box((x,0,1.45),(1.6,1.5,2.5),m,.12)
        s.box((x,-.05,2.82),(1.72,1.68,.22),s.mat('#141a22',rough=.4,coat=.4),.08);s.cyl((x,-.77,2.25),.33,.06,s.mat('#0a0d12',rough=.6),rot=(math.pi/2,0,0))
        for q in(-.55,.55):s.cyl((x+q,-.6,.16),.16,.12,s.mat('#0a0d12'),.02,rot=(0,math.pi/2,0))
        a=[(.52*math.sin(2*math.pi*(j/3)+.0),1.3+.42*math.cos(2*math.pi*j/3)) for j in range(3)]
        for j in range(3):
            p,q=a[j],a[(j+1)%3];d=(q[0]-p[0],q[1]-p[1]);L=math.hypot(*d);u=(d[0]/L,d[1]/L);w=s.mat('#ffffff',e=.35)
            s.line([(x+p[0]+u[0]*.16,-.8,p[1]+u[1]*.16),(x+p[0]+u[0]*(L-.38),-.8,p[1]+u[1]*(L-.38))],.06,w);e=(x+p[0]+u[0]*(L-.28),p[1]+u[1]*(L-.28));t=s.cyl((e[0],-.8,e[1]),.17,.26,w,n=24,r2=.005);t.rotation_euler=Vector((u[0],0,u[1])).to_track_quat('Z','Y').to_euler()
    s.cam((0,-13.5,4.3),(0,0,1.6),50);s.render('t1-1',.4)
    s=S('mesto');zem(s,'tri',ST);piny(s,top5('tri'));mapka(s,None);s.render('t1-2',.4)
    s=S('mesto');s.floor();s.lights(.8,8)
    for x,n in((-1.6,'Bratislava'),(1.6,'Košice')):
        v=[o for o in O if o['n']==n][0]['tri'];s.an(n,(x,0,4.9))
        for j in range(100):
            r,c=divmod(j,10);s.sph((x-1.2+c*.267,0,.35+r*.43),.115,s.mat('#2fe08a',e=.6) if j<v else s.mat('#3a4656',rough=.5),n=20)
        s.box((x,.2,2.3),(2.9,.1,4.5),s.mat('#0f1a26',rough=.3,coat=.5),.05)
    s.cam((0,-14.5,4.2),(0,0,2.2),50);s.render('t1-3',.5)
if W=='t2':
    T=top5('tep',0,-1);print([(o['n'],o['tep']) for o in T]);ST=[(2.5,'#e9f6ff'),(5,'#7cc7ff'),(7.5,'#3a72d8'),(9.5,'#7a4fb0'),(11,'#e0604a'),(12.5,'#ffae3a')]
    s=S('mesto');zem(s,'tep',ST,5,.03);mapka(s,None);s.render('t2-1',.4)
    s=S('mesto');zem(s,'tep',ST,5,.03);piny(s,T);cx=sum(xy(*o['p'])[0] for o in T)/5;cy=sum(xy(*o['p'])[1] for o in T)/5
    mapka(s,(((cx,cy-4.6,5.6),(cx,cy-.05,0)),dict(lens=50)));s.render('t2-2',.4)
    s=S('mesto');s.floor();s.lights(.9,8);sk_=s.mat('#dfe9f2',rough=.08,coat=1);
    for x,h,c,n in((-1.45,.3+T[0]['tep']*.25,'#4fb4ff','zima'),(1.45,.3+max(o['tep'] for o in O if o.get('tep') is not None)*.25,'#ff5a3c','teplo')):
        s.box((x,.25,2.75),(1.5,.12,5.3),s.mat('#13202c',rough=.3,coat=.6),.1);s.sph((x,0,.95),.48,s.mat(c,e=.6,rough=.2,coat=1));s.cyl((x,0,1.3+h/2),.17,h,s.mat(c,e=.6,rough=.2,coat=1));s.cyl((x,.05,3.1),.22,3.9,s.mat('#5c7084',rough=.15,alpha=.35))
        for j in range(14):s.box((x+.48,.12,1.6+j*.25),(.32 if j%5==0 else .18,.05,.03),s.mat('#dfe9f2',e=.3),0)
        s.an(n,(x,0,5.5))
    s.cam((0,-15.5,4.2),(0,0,2.7),50);s.render('t2-3',.5)
if W=='t3':
    T=top5('vek');ml=top5('vek',20000,-1)[0];print([(o['n'],o['vek']) for o in T],ml['n'],ml['vek']);ST=[(33,'#ffd23e'),(38,'#ff8a4a'),(42,'#d8487e'),(46,'#7a3fc0'),(52,'#3a4fd8')]
    s=S('mesto');s.floor();s.lights(.9,7);kr=s.mat('#f4e6d8',rough=.5);ru=s.mat('#e5476a',rough=.35,coat=.5)
    for r,z,h in((2.1,.55,1.1),(1.45,1.6,1.0)):
        s.cyl((0,0,z),r,h,kr,.08,n=96);s.tor((0,0,z+h/2),r-.04,.13,ru)
        for j in range(int(r*11)):a=2*math.pi*j/int(r*11);s.sph((r*math.cos(a),r*math.sin(a),z-h/2+.12),.13,ru,n=14)
    n=0
    for R_,k in((1.75,26),(1.1,16),(.5,5)):
        for j in range(k):
            a=2*math.pi*(j+.5)/k;z=1.1 if R_>1.5 else 2.1;x,y=R_*math.cos(a),R_*math.sin(a);s.cyl((x,y,z+.3),.045,.6,s.mat(('#ffd23e','#38c8ff','#ffffff')[j%3],rough=.4),n=14);s.sph((x,y,z+.7),.07,s.mat('#ffb02e',e=1.3),(.8,.8,1.6),12);n+=1
    s.point((0,-.5,3.6),160,lin('#ffb060'),.4);print('sviečok',n);s.cyl((0,0,.03),2.6,.06,s.mat('#25303c',rough=.2,coat=1),.02,n=96)
    s.cam((0,-11.5,5.6),(0,0,1.15),50);s.render('t3-1',.6)
    s=S('mesto');zem(s,'vek',ST);piny(s,T);mapka(s,None);s.render('t3-2',.4)
    s=S('mesto');s.floor();s.lights(.8,8)
    for x,o,c in((-1.6,T[0],'#8f6bff'),(1.6,ml,'#ffb52e')):
        for j in range(int(o['vek'])):s.cyl((x+.03*math.sin(j*1.7),.03*math.cos(j*2.3),.05+j*.09),.95,.066,s.mat(c,e=.3,rough=.3),.015,n=48)
        s.an('naj' if x<0 else 'ml',(x,0,.05+int(o['vek'])*.09))
    s.cam((0,-14.5,5.8),(0,0,2.0),50);s.render('t3-3',.4)
