from kit import *
import datetime as dt
W=sys.argv[1];D=json.load(open(f'{PRAC}/D-fakticka.json'));H={int(k):v for k,v in D['poHodinach'].items()}
if W=='hod':
    s=S('fakticka');s.lights(.7,8);zl=s.mat('#ffb52e',e=.8);mo=s.mat('#4f86ff',e=.45);tm=s.mat('#0c1424',rough=.25,coat=.8)
    s.floor(-.9)
    # celý ciferník sa kreslí v rovine xy a kamera pozerá zhora šikmo
    s.cyl((0,0,-.35),3.0,.5,tm,.12,n=128);s.tor((0,0,-.1),3.0,.09,s.mat('#9fb4d8',metal=1,rough=.18))
    s.cyl((0,0,-.05),2.86,.12,s.mat('#0f1b33',rough=.4),0,n=128)
    A=lambda h:math.pi/2-h/24*2*math.pi
    for h in range(24):
        a=A(h);s.box((2.62*math.cos(a),2.62*math.sin(a),.04),(.3 if h%6==0 else .16,.05,.05),s.mat('#dfe8fa',e=.5),rot=(0,0,a));s.an(f'h{h}',(3.38*math.cos(a),3.38*math.sin(a),.0))
        n=H.get(h,0)
        if n:
            a=A(h+.5);z=.04+2.0*n/2036;o=s.box((1.72*math.cos(a),1.72*math.sin(a),z/2),(.95,.34,z),zl if h in(11,17) else mo,.05,rot=(0,0,a));s.an(f't{h}',(1.72*math.cos(a),1.72*math.sin(a),z))
    s.cyl((0,0,.15),.3,.4,s.mat('#c7d3ea',metal=1,rough=.2),.06)
    s.cam((0,-8.2,11.6),(0,.05,.3),49,shift=(0,.0));s.render('f27-1',.7)
if W=='kal':
    # každý deň hlasovania ako stĺpec, tri roky pod sebou
    s=S('fakticka',bg=(.002,.003,.007));s.lights(.7,11);s.floor(-.12);P=D['poDnoch'];mx=max(P.values())
    roky=[2024,2025,2026]
    for i,r in enumerate(roky):
        y0=3.5-i*3.5;d=dt.date(r,1,1);prvy=d.weekday()
        s.box((0,y0,-.05),(10.5,1.95,.08),s.mat('#0d1830',rough=.35,coat=.5),.03);s.an(f'r{r}',(-5.2,y0+1.25,0))
        for m in range(12):
            t=((dt.date(r,m+1,1)-d).days+prvy)//7;s.an(f'm{r}-{m+1}',(-5.05+t*.19,y0-1.2,0))
        while d.year==r:
            if d.weekday()<5:
                n=P.get(d.isoformat(),0);x=-5.05+((d-dt.date(r,1,1)).days+prvy)//7*.19;y=y0+.72-d.weekday()*.36
                if n:
                    z=.06+3.2*n/mx;naj=n==mx;t=min(1,n/160);c=(.05+.3*t,.22+.35*t,.9)
                    s.box((x,y,z/2),(.16,.31,z),s.mat('#ffb52e',e=.9) if naj else s.mat(tuple(round(v,1) for v in c),e=.5),0)
                    if naj:s.an('naj',(x,y,z))
                elif d<=dt.date(2026,12,15) and d>=dt.date(2023,10,25):s.box((x,y,0),(.14,.28,.02),s.mat('#2b4274',rough=.6))
            d+=dt.timedelta(1)
    s.cam((0,-10.5,18.6),(0,-.2,0),48,shift=(0,.085));s.render('f27-3',.6)
if W=='pan':
    # panoráma podľa hodín 7–23
    s=S('fakticka');s.lights(.7,9);s.floor()
    for i,h in enumerate(range(7,24)):
        n=H.get(h,0);x=-4+i*.5;z=.05+3.5*n/2036;s.box((x,0,z/2),(.38,.6,z),s.mat('#ffb52e',e=.8) if h in(11,17) else s.mat('#4f86ff',e=.45),.04);s.an(f'h{h}',(x,-.75,0));s.an(f't{h}',(x,0,z))
    s.cam((0,-15,4.6),(0,0,1.9),48,shift=(0,.015));s.render('f27-2',.7)
