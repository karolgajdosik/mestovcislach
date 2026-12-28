"""Séria „Číslo pre samosprávu“: python3 starostovia.py uver|uver2|odpad|odpad2 (náhľad PCT=40). Hodnoty číta z $GRAFIKA/D.json (pole samosprava)."""
from dedina import *
A=G['samosprava']
def urad(s,sneh=False):
    """Obecný úrad so stĺpmi, hodinami a vlajkou"""
    b=s.mat('#f3e7cc',rough=.8);t=s.mat('#fff6e2',rough=.6);k=s.mat('#9c3d2c',rough=.7);w=s.mat('#ffb648',e=3);r=s.mat('#4a3426',rough=.7);o=[s.box((0,0,.65),(2.6,1.2,1.3),b),stit(s,0,0,1.3,2.6,1.2,.6,b),strecha(s,0,0,1.27,2.75,1.42,.68,k,.08)]
    o+=[s.box((0,-.72,.09),(1.3,.5,.18),t),s.box((0,-.7,1.38),(1.3,.5,.12),t)]+[s.cyl((x,-.85,.75),.065,1.2,t,n=20) for x in(-.55,-.2,.2,.55)]
    o+=[s.box((0,0,2.1),(.6,.6,1.1),b),s.box((0,0,2.66),(.72,.72,.07),t)];bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=.5,radius2=.02,depth=.75,location=(0,0,3.05),rotation=(0,0,math.pi/4));o.append(s._o(k))
    o+=[s.cyl((0,-.31,2.25),.2,.04,s.mat('#fffbe8',e=1.1),rot=(math.pi/2,0,0),n=32),s.box((0,-.34,2.31),(.025,.02,.13),r),s.box((.045,-.34,2.25),(.1,.02,.025),r)]
    for x in(-1.02,1.02):o+=[s.box((x,-.61,z),(.3,.03,.32),w) for z in(.4,.95)]+[s.box((x,-.63,z),(.025,.02,.32),r) for z in(.4,.95)]
    o+=[s.box((0,-.615,.55),(.34,.04,.74),r)]
    return spoj(s,o)
def minca(s,c='#ffc23a',R=.34):
    m=s.mat(c,metal=.85,rough=.24);o=[s.cyl((0,0,0),R,.075,m,.012,n=40),s.tor((0,0,.034),R*.8,.012,s.mat('#a8741a',metal=.8,rough=.3))];return spoj(s,o)
def stlp(s,pr,x,y,z,n):
    for i in range(n):s.copy(pr,(x+rnd.uniform(-.025,.025),y+rnd.uniform(-.025,.025),z+.04+i*.079),(0,0,rnd.uniform(0,6)))
def vrece(s,c='#26303f'):
    m=s.mat(c,rough=.22,coat=.6);o=[s.sph((0,0,.2),.22,m,(1,.92,.92),20),s.cyl((0,0,.43),.03,.1,m,n=10,r2=.075),s.tor((0,0,.39),.04,.014,s.mat('#ffb52e',rough=.5))];return spoj(s,o)
def kopa(s,pr,x,y,n):
    """n vriec: spodný rad po obvode, vyššie užšie vrstvy"""
    v=0
    while n>0:
        k=min(n,max(1,[9,6,4,2,1][v]));R=[.46,.33,.22,.12,0][v]
        for i in range(k):
            a=i*2*math.pi/k+v*.5;q=1 if i or v or k<8 else 0;s.copy(rnd.choice(pr),(x+R*math.cos(a)*q,y+R*math.sin(a)*q*.8,v*.3),(rnd.uniform(-.12,.12),rnd.uniform(-.12,.12),rnd.uniform(0,6)))
        n-=k;v+=1
def namestie(s):
    f=lambda x,y:max(0,y-4)**1.3*.22+.1*max(0,abs(x)-4.5)**1.3;krajina(s,f,-16,16,-9,20,'#28513a');vecer(s,10,.62);s.poly([(-4.2,-9),(4.2,-9),(4.2,1.6),(-4.2,1.6)],-.1,.06,s.mat('#4a5568',rough=.7))
    dl=s.mat('#5b6880',rough=.7)
    for i in range(-7,8):
        for j in range(-14,3):
            if (i+j)%2:s.box((i*.56,j*.6,.06),(.52,.56,.02),dl)
    D=[dom(s,a,c,False) for a,c in(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'),('#dfe7ee','#8e3b2a'),('#cfe0c2','#a8432f'))]
    for d in D:d.location=(0,0,-60)
    for x,y,r in((-3.6,2.3,.25),(3.6,2.2,-.25),(-5.2,.4,.7),(5.2,.4,-.7),(-5.4,3.8,.3),(5.3,3.9,-.3),(-2.6,5.2,.1),(2.5,5.3,-.1),(-7.2,2.2,.5),(7.2,2.1,-.5)):s.copy(rnd.choice(D),(x,y,f(x,y)),(0,0,r),(1.25,)*3);s.point((x*.95,y-1.1,f(x,y)+.5),12,(1,.6,.22),.12)
    les(s,f,lambda x,y:y>7 or abs(x)>7.8,420,-15,15,-3,18,(.9,1.6),0,('#2f7d45','#27693f','#3b8f4a'));hviezdy(s,110,16,19,6,14);return f
MES=['#c8102e','#1f7ae0','#ffb52e','#23b39a','#8b5cf6','#ff6a3c','#e0457b']
if W=='uver':
    s=S('mesto',bg=(.004,.009,.026));namestie(s);u=urad(s);u.location=(0,1.2,.06);u.scale=(1.35,)*3;s.point((0,-.9,1.2),60,(1,.7,.35),.3)
    pr=minca(s);pr.location=(0,0,-60)
    for x,y,n in((-1.15,-3.2,13),(-.4,-3.5,20),(.4,-3.3,9),(1.15,-3.4,16),(0,-2.7,25),(-.8,-2.6,17),(.85,-2.6,21)):stlp(s,pr,x,y,.07,n)
    for x,y,c,v in((-2.3,-3.1,0,.98),(2.3,-3.2,1,.98),(-2.7,-1.7,2,.95),(2.75,-1.8,3,.95),(-1.8,-.9,4,.9)):osoba(s,(x,y,.07),MES[c],v,math.atan2(x,-(y+2.8))+math.pi,False)
    s.point((0,-5,2.6),40,(1,.8,.5),.5);s.cam((0,-14.6,6.6),(0,.2,1.15),42);s.render('s-uver-1',.5)
if W=='uver2':
    s=S('mesto',bg=(.0012,.0025,.007));s.floor(0,(.006,.01,.022),.3);vecer(s,10,.9);s.area((0,-9,8),(0,0,1.5),5,480,(1,.93,.82),True);pr=minca(s,R=.46);pr.location=(0,0,-60)
    m=s.mat('#2b4a76',rough=.5);w=s.mat('#ffc86a',e=1.6)
    def mesto(n):
        o=[]
        for i in range(n):
            x,y=(i%3-1)*.27,(i//3)*.26-.1;h=[.7,1.05,.55,.9,1.3,.75][i%6];o.append(s.box((x,y,h/2),(.23,.22,h),m,.01));o+=[s.box((x+d,y-.115,.14+j*.16),(.06,.01,.08),w) for j in range(int(h/.17)-1) for d in(-.055,.055)]
        return spoj(s,o)
    d=dom(s,'#f4e6cb','#a8432f',False);d.location=(0,0,-60)
    for i,r in enumerate(A['uver']['pasma']):
        x=(i-2)*1.42;n=round(r['p']/1.5);stlp(s,pr,x,0,0,n);h=.04+n*.079;s.cyl((x,0,h+.03),.52,.06,s.mat('#2f7d45',rough=.8),.015,n=40)
        if i<4:
            for q,(a,b) in enumerate([[(0,0)],[(-.2,.08),(.2,-.08)],[(-.24,.12),(.24,.12),(0,-.2)],[(-.27,.16),(.27,.16),(-.2,-.16),(.22,-.18)]][i]):s.copy(d,(x+a,b,h+.06),(0,0,.2*(-1)**q),(.6-.11*i+.03*(i==3),)*3)
        else:k=mesto(6);k.location=(x,0,h+.05);k.scale=(.95,)*3
        s.an(f'v{i}',(x,-.4,h/2));s.an(f'h{i}',(x,0,h+.9));s.an(f'd{i}',(x,-.5,0))
    s.cam((0,-15,5.2),(0,0,1.1),55,shift=(0,.08));s.render('s-uver-2',.4)
if W=='odpad':
    s=S('mesto',bg=(.004,.009,.026));f=lambda x,y:max(0,y-3.4)**1.3*.2;krajina(s,f,-16,16,-9,20,'#28513a');vecer(s,10,.7);s.area((0,-10,8),(0,0,1),4,560,(1,.88,.7),True)
    s.poly([(-9,-9),(9,-9),(9,.7),(-9,.7)],-.1,.05,s.mat('#4a5568',rough=.75));V=[vrece(s,c) for c in('#26303f','#1d2733','#313d50')]
    for v in V:v.location=(0,0,-60)
    a,b=A['odpad']['pasma'][0]['v'],A['odpad']['pasma'][-1]['v']
    D=[dom(s,p,q,False) for p,q in(('#f4e6cb','#a8432f'),('#e8b27a','#7a3327'))]
    for d in D:d.location=(0,0,-60)
    for x,y,r in((-3.4,2.2,.2),(-1.6,2.6,-.15),(-2.6,4.3,.1),(-4.9,3.6,.3)):s.copy(rnd.choice(D),(x,y,f(x,y)),(0,0,r),(1.15,)*3);s.point((x,y-1,f(x,y)+.5),14,(1,.6,.22),.12)
    m=[s.mat(c,rough=.5) for c in('#3b5d8f','#546f9b','#7a5a8f')];w=s.mat('#ffc86a',e=1.6)
    for i,(x,y,h) in enumerate(((1.2,2.6,3.0),(2.4,2.2,2.1),(3.5,2.7,3.6),(4.8,2.4,2.5),(2.0,4.2,3.5),(4.2,4.4,3.8))):
        s.box((x,y,f(x,y)+h/2),(1,.9,h),m[i%3],.03)
        for j in range(int(h/.38)):
            for d in(-.3,0,.3):
                if rnd.random()<.75:s.box((x+d,y-.46,f(x,y)+.3+j*.38),(.17,.02,.2),w)
    for x,n,c in((-1.75,round(a/10),0),(1.75,round(b/10),1)):
        s.cyl((x,-2.6,.06),1.12,.1,s.mat('#dfe8f7',rough=.6),.03);kopa(s,V,x+.12,-2.45,n);osoba(s,(x-.72,-3.2,.1),MES[c],1.25,.2,False);s.an(f'k{c}',(x+.1,-2.45,1.6))
    s.cam((-.0,-13.4,5.4),(0,0,.95),46);s.render('s-odpad-1',.45)
if W=='odpad2':
    s=S('mesto',bg=(.0012,.0025,.007));s.floor(0,(.006,.01,.022),.3);vecer(s,10,.9);s.area((0,-9,8),(0,0,1.5),5,560,(1,.93,.82),True);V=[vrece(s,c) for c in('#3a4a63','#2f3d54','#46597a')]
    for v in V:v.location=(0,0,-60)
    P=A['odpad']['pasma']
    for i,r in enumerate(P):
        x,y,z=((i-1)*2.35,2.2,1.9) if i<3 else((i-3.5)*2.5,-.6,0)
        if i<3:s.box((x,y,z/2-.02),(2.2,1.9,z-.04),s.mat('#0f1c30',rough=.35,coat=.5),.05)
        else:s.cyl((x,y,.03),1.05,.06,s.mat('#0f1c30',rough=.35,coat=.5),.02)
        o0=len(bpy.data.objects);vor=set(bpy.data.objects);kopa(s,V,x+.2,y,round(r['v']/10));osoba(s,(x-.62,y-.35,0),MES[i],1.05,.2,False)
        for o in set(bpy.data.objects)-vor:
            if o.location.z>-20:o.location.z+=z+(.06 if i>2 else 0)
        s.an(f'k{i}',(x,y-.9,z))
    s.cam((0,-15,6.6),(0,0,1.35),63);s.render('s-odpad-2',.4)
