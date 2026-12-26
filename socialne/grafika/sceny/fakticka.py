from kit import *
import datetime as dt
D=json.load(open(f'{PRAC}/D-fakticka.json'));W=sys.argv[1];Z='#ffb52e'
def sala(s,F,k=1,o=(0,0),r=.17):
    pr={}
    for i,(a,x,y,rad) in enumerate(polkruh()):
        c=F(i);z=.1+rad*.14*k;p=(o[0]+x*k,o[1]+y*k,z+.2*k)
        if c not in pr:pr[c]=s.sph(p,r*k,s.mat(c,e=.4,rough=.3),n=24)
        else:s.copy(pr[c],p)
    for rad in range(7):
        R=(1.5+rad*.52)*k;s.poly([((R+.26*k*g)*math.cos(t)+o[0],(R+.26*k*g)*math.sin(t)+o[1]) for g,rng in((1,range(49)),(-1,range(48,-1,-1))) for t in[math.pi*j/48 for j in rng]],0,.1+rad*.14*k,s.mat('#15233f',rough=.35,coat=.4),0)
if W=='f28':
    v=sorted(D['veky']);F=['#3fd0ff','#4f86ff','#8f6bff','#ff6fae',Z];g=lambda x:min(4,max(0,(x-30)//10))
    s=S('fakticka');s.floor();s.lights(.6,9);sala(s,lambda i:F[g(v[i])] if i<len(v) else '#33405e');s.cyl((0,.1,.25),.5,.5,s.mat('#22365f',rough=.3,coat=.5),.06)
    s.cam((0,-12.2,9.9),(0,2.0,0),46,shift=(0,.03));s.render('f28-1',.4)
    s=S('fakticka');s.floor();s.lights(.6,9);poc={};pr={}
    for x in v:
        n=poc[x]=poc.get(x,0)+1;p=((x-53.5)*.155,0,.12+(n-1)*.36);c=F[g(x)]
        if c not in pr:pr[c]=s.box(p,(.128,.5,.32),s.mat(c,e=.4,rough=.3),.03)
        else:s.copy(pr[c],p)
    for a in(25,30,40,50,60,70,80,v[0],v[-1]):s.an(f'v{a}',((a-53.5)*.155,-.6,0));s.an(f't{a}',((a-53.5)*.155,0,.12+poc.get(a,0)*.36))
    print(poc,max(poc.values()));s.cam((0,-18.6,5.2),(.05,0,1.55),50);s.render('f28-2',.4)
    s=S('fakticka');s.floor();s.lights(.6,8)
    for x0,n,c in((-1.7,v[0],F[0]),(1.7,v[-1],F[4])):
        for j in range(n):s.cyl((x0+.03*math.sin(j*1.7),.03*math.cos(j*2.3),.04+j*.075),.95,.055,s.mat(c,e=.3,rough=.3),.015,n=48)
        s.an(f'n{n}',(x0,0,.04+n*.075))
    s.cam((0,-15,6.2),(0,0,2.5),50);s.render('f28-3',.4)
if W=='f29':
    s=S('fakticka');s.floor();s.lights(.6,9);sala(s,lambda i:'#4f86ff' if i<120 else '#33405e');s.cyl((0,.1,.25),.5,.5,s.mat('#22365f',rough=.3,coat=.5),.06)
    s.cam((0,-12.2,9.9),(0,2.0,0),46,shift=(0,.03));s.render('f29-1',.5)
    for h in(144,145):
        s=S('fakticka',w=520,h=330);s.floor();s.lights(.6,9);sala(s,lambda i:'#4f86ff' if i<h else '#33405e');s.cam((0,-10.6,10.6),(0,2.15,0),52);s.render(f'f29-{h}',.5)
    s=S('fakticka');s.floor();s.lights(.7,9);a=s.mat('#c9d6f2',rough=.5);b=s.mat(Z,e=.55);
    for i in range(371):
        r,c=divmod(i,21);p=((c-10)*.42,3.6-r*.56,.3);s.box(p,(.32,.02,.44),b if i<50 else a,0,rot=(math.radians(-24),0,0))
    s.cam((0,-13.4,13.4),(0,-.7,0),44.5,shift=(0,-.02));s.render('f29-3',.5)
if W=='f30':
    s=S('fakticka');s.floor();s.lights(.7,10)
    P=[(-2.6,4.6),(1.9,3.4),(-1.9,1.4),(2.2,-.7),(-1.3,-3.2)]
    pts=[(-2.6,4.6,.06),(-.6,4.9,.06),(1.2,4.4,.06),(1.9,3.4,.06),(1.2,2.4,.06),(-.9,2.3,.06),(-1.9,1.4,.06),(-1.2,.3,.06),(1.1,.3,.06),(2.2,-.7,.06),(1.5,-1.9,.06),(-.4,-2.0,.06),(-1.3,-3.2,.06)]
    s.line(pts,.09,s.mat('#4f86ff',e=.9),typ='NURBS')
    # cesta podľa krivky interpolujúcej body
    F=['#3fd0ff','#4f86ff','#8f6bff','#c46bff',Z]
    for i,(x,y) in enumerate(P):
        s.cyl((x,y,.14),.78,.28,s.mat('#14233f',rough=.25,coat=.8),.05);s.tor((x,y,.28),.74,.035,s.mat(F[i],e=.9));s.an(f'k{i+1}',(x,y,.3))
        o=s.box((x,y+.05,.86),(.62,.05,.86),s.mat('#eef3fd',rough=.5),.02,rot=(math.radians(-14),0,math.radians(8 if x<0 else -8)))
        for j in range(4):
            q=o.matrix_world if False else None
            s.box((x-(.06 if j==3 else 0),y-.0+.05-.045-.0*(j),1.1-j*.15),(.4 if j<3 else .28,.03,.035),s.mat(F[i],e=.3),0,rot=(math.radians(-14),0,math.radians(8 if x<0 else -8)))
    s.cam((0,-10.8,11.8),(0,.55,0),50,shift=(0,.015));s.render('f30-1',.6)
    s=S('fakticka');s.floor();s.lights(.7,9)
    for i in range(5):
        h=.55*(i+1);s.box((-3+i*1.5,0,h/2),(1.42,2.0,h),s.mat('#16264a',rough=.3,coat=.6),.05);s.box((-3+i*1.5,-1.02,h-.05),(1.3,.04,.05),s.mat(F[i],e=1),0);s.an(f'k{i+1}',(-3+i*1.5,-1.0,h));s.an(f'd{i+1}',(-3+i*1.5,-1.02,h/2))
        s.box((-3+i*1.5,.1,h+.42),(.56,.05,.78),s.mat('#eef3fd',rough=.5),.02,rot=(math.radians(-10),0,0))
    s.sph((3,0.1,3.85),.2,s.mat(Z,e=.9));s.cam((0,-14.5,6.4),(0,0,1.9),50);s.render('f30-2',.6)
    s=S('fakticka');s.floor();s.lights(.7,8);import random;random.seed(2);A_=[s.mat(c,rough=.55) for c in('#f2f5fc','#dfe7f8','#cdd9f2')];z=[0,0,0]
    for i in range(371):
        k=i%3;s.box(((-2.35,0,2.35)[k]+random.uniform(-.04,.04),random.uniform(-.04,.04)+(0,.5,0)[k],.02+z[k]*.034),(1.75,2.4,.026),A_[i%3],0,rot=(0,0,random.uniform(-.05,.05)));z[k]+=1
    s.box((0,.5,z[1]*.034+.12),(1.0,.5,.22),s.mat(Z,e=.5),.06);s.cam((0,-13.5,8.2),(0,0,1.7),50);s.render('f30-3',.35)
if W=='f31':
    s=S('fakticka');s.floor(-.1);s.lights(.65,11);P=D['poDnoch'];mx=max(v for k,v in P.items() if k[:4]=='2026');n=0
    for m in range(12):
        cx,cy=-3.15+(m%3)*3.15,4.2-(m//3)*2.75;s.box((cx,cy,-.04),(2.85,2.2,.08),s.mat('#0f1c38',rough=.35,coat=.5),.04);s.an(f'm{m+1}',(cx-1.35,cy+1.28,0));d=dt.date(2026,m+1,1);w0=d.weekday()
        while d.month==m+1:
            k=d.day-1+w0;x,y=cx-1.17+k%7*.39,cy+.82-k//7*.34;h=P.get(d.isoformat(),0)
            if h:n+=1;z=.1+1.7*h/mx;s.box((x,y,z/2),(.32,.28,z),s.mat(Z,e=.75) if h==mx else s.mat('#4f86ff',e=.55),.02);(h==mx) and s.an('naj',(x,y,z))
            else:s.box((x,y,.02),(.32,.28,.03),s.mat('#223760',rough=.5),0)
            d+=dt.timedelta(1)
    print('dni',n,mx,[k for k,v in P.items() if v==mx]);s.cam((0,-8.5,17.6),(0,.0,0),43.5,shift=(0,.0));s.render('f31-1',.5)
    s=S('fakticka');s.floor();s.lights(.7,9);a=s.mat('#e6edfb',rough=.5);b=s.mat('#4f86ff',e=.6)
    for i in range(104):
        r,c=divmod(i,13);x,y=(c-6)*.66,3.4-r*.95;s.box((x,y,.42),(.5,.03,.7),a,0,rot=(math.radians(-22),0,0))
        for j in range(3):s.box((x,y-.045-.0*j,.6-j*.14),(.32,.02,.035),b,0,rot=(math.radians(-22),0,0))
    s.cam((0,-12.6,11.4),(0,-.2,0),46,shift=(0,.03));s.render('f31-2',.4)
    s=S('fakticka');s.floor();s.lights(.7,8)
    for i in range(26):
        r,c=divmod(i,6);x=(c-2.5)*1.25+(1.25*2 if r==4 else 0);y=2.6-r*1.3
        s.cyl((x,y,.1),.5,.2,s.mat('#c3cfe8',metal=1,rough=.25),.05);s.cyl((x,y,.24),.36,.2,s.mat('#2fd08a' if 0 else '#4f86ff',e=.6,rough=.25,coat=.6),.07)
    s.cam((0,-10.8,9.2),(0,-.1,0),46.5,shift=(0,-.01));s.render('f31-3',.5)
