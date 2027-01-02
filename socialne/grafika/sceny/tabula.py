"""Séria „Pýtate sa, čísla odpovedajú“, školská tabuľa s kriedovými domami: PCT=40 python3 tabula.py ot|odp|vyzva|vlaky1|vlaky2|pet1|pet2|chodci1|chodci2|zapo1|zapo2|naj1|naj2|cud1|cud2|cud3|stav1|stav2|neh1|neh2|les1|les2 (potrebuje bpy, cud3 aj shapely)"""
import os,random,sys
from kit import *
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
V=sys.argv[1] if len(sys.argv)>1 else 'odp';T=f'/tmp/grafika/tab-{V}.png';W,H=2400,1500;r=random.Random(4);FN=os.path.join(os.path.dirname(os.path.abspath(__file__)),'CaveatBrush-Regular.ttf')
D=[('1970',45465,'#e9f0ea'),('1980',64062,'#ffd84a'),('1991',71783,'#e9f0ea'),('2025',63184,'#8fdcff')]
im=Image.new('RGB',(W,H),'#1c4a39');n=np.random.default_rng(3)
sm=Image.fromarray((n.random((15,24))*255).astype('uint8')).resize((W,H),Image.BICUBIC).filter(ImageFilter.GaussianBlur(40));im=Image.composite(Image.new('RGB',(W,H),'#33634f'),im,sm.point(lambda v:int(v*.55)))
zrn=Image.fromarray((np.clip(n.normal(.86,.3,(H,W)),0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))
def krieda(f,c):
    global im
    m=Image.new('L',(W,H));f(ImageDraw.Draw(m));m=ImageChops.multiply(m.filter(ImageFilter.GaussianBlur(1.2)),zrn);im=Image.composite(Image.new('RGB',(W,H),c),im,m)
    h=m.filter(ImageFilter.GaussianBlur(16)).point(lambda v:int(v*.16));im=Image.composite(Image.new('RGB',(W,H),c),im,h)
def ciara(d,a,b,w=9):
    k=max(2,int(math.dist(a,b)/60));P=[(a[0]+(b[0]-a[0])*i/k+r.uniform(-2.5,2.5),a[1]+(b[1]-a[1])*i/k+r.uniform(-2.5,2.5)) for i in range(k+1)];d.line(P,fill=235,width=w,joint='curve')
F=lambda v:ImageFont.truetype(FN,v)
Z0=1290;q=950/80000;y80=Z0-80000*q
def c80(d):
    for x in range(110,2290,75):ciara(d,(x,y80),(x+42,y80),8)
    d.text((120,y80-20),'80 000?',font=F(135),fill=245,anchor='ls')
if V=='odp':krieda(c80,'#ff9a8a')
if V in('ot','odp','vlaky1','pet1','pet2','zapo1','zapo2','naj1','stav1','stav2','neh1','neh2','les1'):krieda(lambda d:ciara(d,(90,Z0),(2310,Z0),11),'#e9f0ea')
def panelak(d,x,w,y,plne=.5):
    for a,b in(((x,Z0),(x,y)),((x,y),(x+w,y)),((x+w,y),(x+w,Z0))):ciara(d,a,b,11)
    ry=y+45
    while ry<Z0-150:
        for k in range(max(2,int(w/82))):
            a=x+34+k*78;d.rounded_rectangle((a,ry,a+46,ry+46),4,outline=215,width=5,fill=120 if r.random()<plne else 0)
        ry+=82
    d.rectangle((x+w/2-30,Z0-86,x+w/2+30,Z0),outline=225,width=7)
if V=='ot':
    krieda(lambda d:[panelak(d,x,w,y) for x,w,y in((130,360,760),(1900,370,640))],'#8fdcff')
    krieda(lambda d:(d.text((1200,560),'80 000',font=F(510),fill=255,anchor='mm'),d.text((1200,1010),'v roku 1980?',font=F(250),fill=250,anchor='mm')),'#ffd84a')
PET=[('1993',127544,'#e9f0ea'),('2001',124149,'#8fdcff'),('2011',105763,'#ff9a8a'),('2025',112118,'#ffd84a')]
if V=='pet1':
    for x,w,y,c in((110,330,700,'#8fdcff'),(470,300,860,'#e9f0ea'),(1620,300,820,'#e9f0ea'),(1950,340,660,'#8fdcff')):krieda(lambda d:panelak(d,x,w,y,.6),c)
    def most(d): # most s vyhliadkou nad Dunajom
        ciara(d,(800,Z0-90),(1590,Z0-90),12)
        for a in(1010,1090):ciara(d,(a,Z0-90),(a+(1050-a)*.5,760),11)
        d.ellipse((960,690,1140,770),outline=245,width=11);[d.ellipse((985+i*32,718,1005+i*32,738),fill=220) for i in range(5)]
        for b in(830,1300,1420,1560):ciara(d,(1050,790),(b,Z0-90),6)
        for j in range(2):
            for i in range(9):a=815+i*88;d.arc((a,Z0-62+j*34,a+76,Z0-30+j*34),200,340,fill=210,width=6)
    krieda(most,'#e9f0ea');krieda(lambda d:(d.text((1200,250),'Vyľudňuje sa',font=F(300),fill=255,anchor='mm'),d.text((1200,520),'Petržalka?',font=F(300),fill=255,anchor='mm')),'#ffd84a')
if V=='pet2': # výška panelákov od nuly podľa počtu obyvateľov
    for i,(rok,v,c) in enumerate(PET):
        x=170+i*545;y=Z0-v*900/130000
        def dom(d):
            panelak(d,x,430,y+0,v/140000);d.text((x+215,y-75),f'{v:,}'.replace(',',' '),font=F(150),fill=255,anchor='mm');d.text((x+215,Z0+88),rok,font=F(135),fill=250,anchor='mm')
        krieda(dom,c)
def vlak(d,x,y,k,w=9,pocet=2):
    """Vlak kriedou, (x, y) je ľavý dolný roh, k mierka"""
    L=300*k;H=150*k
    for i in range(pocet+1):
        a=x+i*(L+26*k)
        if i==pocet:P=[(a,y),(a,y-H),(a+L*.62,y-H),(a+L,y-H*.45),(a+L,y),(a,y)] # čelo
        else:P=[(a,y),(a,y-H),(a+L,y-H),(a+L,y),(a,y)]
        for p,q_ in zip(P,P[1:]):ciara(d,p,q_,w)
        for j in range(3 if i<pocet else 2):b=a+L*(.1+j*.3);d.rounded_rectangle((b,y-H*.8,b+L*.2,y-H*.45),6,outline=225,width=max(4,w-3),fill=130)
        for j in(.2,.8):c=a+L*j;d.ellipse((c-24*k,y-8*k,c+24*k,y+40*k),outline=240,width=max(4,w-2))
        if i<pocet:ciara(d,(a+L,y-24*k),(a+L+26*k,y-24*k),w)
def vlacik(d,x,y,w=6):d.rounded_rectangle((x,y-40,x+82,y),12,outline=245,width=w,fill=95);[d.rectangle((x+14+j*21,y-30,x+26+j*21,y-17),fill=250) for j in range(3)];[d.ellipse((x+c-8,y-3,x+c+8,y+13),outline=245,width=5) for c in(20,62)]
if V=='vlaky1':
    krieda(lambda d:vlak(d,330,Z0-50,1.72,13),'#8fdcff');krieda(lambda d:[d.ellipse((1980,150,2290,460),outline=250,width=14),ciara(d,(2135,305),(2135,190),13),ciara(d,(2135,305),(2215,345),13)],'#e9f0ea')
    krieda(lambda d:d.text((1020,430),'Načas?',font=F(560),fill=255,anchor='mm'),'#ffd84a')
if V=='vlaky2':
    krieda(lambda d:[vlacik(d,130+(i%20)*108,790+(i//20)*128) for i in range(100) if i<90],'#e9f0ea');krieda(lambda d:[vlacik(d,130+(i%20)*108,790+(i//20)*128,8) for i in range(90,100)],'#ff8a7a')
    krieda(lambda d:d.text((1200,360),'90 zo 100',font=F(520),fill=255,anchor='mm'),'#ffd84a')
def panak(d,x,y,k=1,w=10):
    """Chodec kriedou v pohybe, (x, y) je stred pri nohách"""
    d.ellipse((x-22*k,y-210*k,x+22*k,y-166*k),outline=245,width=w);ciara(d,(x,y-166*k),(x-4*k,y-82*k),w);ciara(d,(x-4*k,y-82*k),(x+34*k,y),w);ciara(d,(x-4*k,y-82*k),(x-40*k,y-6*k),w);ciara(d,(x,y-146*k),(x+42*k,y-104*k),w);ciara(d,(x,y-146*k),(x-40*k,y-100*k),w)
def auto(d,x,y,k=1,w=11):
    """Auto kriedou, (x, y) je ľavý dolný roh"""
    P=[(0,-30),(0,-90),(70,-100),(130,-165),(290,-165),(350,-100),(420,-88),(420,-30),(0,-30)]
    for a,b in zip(P,P[1:]):ciara(d,(x+a[0]*k,y+a[1]*k),(x+b[0]*k,y+b[1]*k),w)
    for a,b in(((142,-150),(200,-105)),((215,-150),(285,-105))):d.rounded_rectangle((x+a[0]*k,y+a[1]*k,x+b[0]*k,y+b[1]*k),6,outline=225,width=6,fill=110)
    for c in(95,325):d.ellipse((x+(c-36)*k,y-66*k,x+(c+36)*k,y+6*k),fill=0,outline=245,width=w);d.ellipse((x+(c-9)*k,y-39*k,x+(c+9)*k,y-21*k),fill=240)
if V=='chodci1':
    krieda(lambda d:(ciara(d,(90,Z0+60),(2310,Z0+60),11),ciara(d,(90,Z0-330),(820,Z0-330),7),ciara(d,(1580,Z0-330),(2310,Z0-330),7)),'#e9f0ea')
    krieda(lambda d:[d.polygon([(900+i*118,Z0+30),(972+i*118,Z0+30),(952+i*92,Z0-300),(896+i*92,Z0-300)],fill=70) for i in range(6)],'#e9f0ea')
    krieda(lambda d:auto(d,170,Z0-20,1.45,14),'#ff9a8a');krieda(lambda d:(panak(d,1130,Z0-20,1.4,19),panak(d,1420,Z0-50,1.0,16)),'#ffd84a')
    krieda(lambda d:(ciara(d,(1960,Z0-20),(1960,Z0-500),12),d.rounded_rectangle((1840,Z0-760,2080,Z0-500),18,outline=245,width=13),d.polygon([(1960,Z0-725),(2045,Z0-540),(1875,Z0-540)],outline=245,width=9),panak(d,1960,Z0-548,.62,8)),'#e9f0ea')
    krieda(lambda d:d.text((1010,360),'Koľko zrážok',font=F(270),fill=255,anchor='mm'),'#ffd84a');krieda(lambda d:d.text((1010,630),'s chodcami?',font=F(270),fill=255,anchor='mm'),'#ffd84a')
if V=='chodci2': # 100 chodcov, 92 v obci
    krieda(lambda d:[panak(d,190+(i%20)*106,760+(i//20)*158,.62,7) for i in range(92)],'#e9f0ea');krieda(lambda d:[panak(d,190+(i%20)*106,760+(i//20)*158,.62,8) for i in range(92,100)],'#ff8a7a')
    krieda(lambda d:d.text((1200,330),'92 zo 100 v obci',font=F(350),fill=255,anchor='mm'),'#ffd84a')
if V=='vyzva':
    krieda(lambda d:d.text((1200,640),'?',font=F(1150),fill=255,anchor='mm'),'#ffd84a')
    for t,x,y,v,c in(('Koľko nás je?',480,300,175,'#e9f0ea'),('Kam ide vlak?',1900,330,175,'#8fdcff'),('Kde je škôlka?',500,1230,175,'#8fdcff'),('Kto triedi najviac?',1810,1230,165,'#ff9a8a'),('Koľko stojí byt?',440,760,160,'#ff9a8a'),('Kde prší?',1960,790,185,'#e9f0ea')):krieda(lambda d:d.text((x,y),t,font=F(v),fill=250,anchor='mm'),c)
ZAPO=[('1993',85686,90963),('2015',81114,89959),('2025',79873,81223),('sept. 2026',79680,80816)]
if V=='zapo1': # dve mestá bežia dopredu, Žilina a Prešov
    krieda(lambda d:[panelak(d,x,w,y,.6) for x,w,y in((130,270,800),(430,210,930),(670,250,860))],'#8fdcff')
    krieda(lambda d:[panelak(d,x,w,y,.6) for x,w,y in((1490,250,820),(1770,210,900),(2010,270,740))],'#ff9a8a')
    krieda(lambda d:(ciara(d,(1010,1080),(1390,1080),14),ciara(d,(1390,1080),(1310,1015),14),ciara(d,(1390,1080),(1310,1145),14)),'#ffd84a')
    krieda(lambda d:(d.text((1200,250),'Dobieha Žilina',font=F(300),fill=255,anchor='mm'),d.text((1200,520),'Prešov?',font=F(300),fill=255,anchor='mm')),'#ffd84a')
if V=='zapo2': # výška domov od nuly, dvojice Žilina a Prešov
    for i,(rok,a_,b_) in enumerate(ZAPO):
        x=130+i*555
        for j,(v,c) in enumerate(((a_,'#8fdcff'),(b_,'#ff9a8a'))):
            y=Z0-v*820/90963;krieda(lambda d:(panelak(d,x+j*235,205,y,.45),d.text((x+j*235+102,y-52),f'{v/1000:.1f}'.replace('.',','),font=F(104),fill=255,anchor='mm')),c)
        krieda(lambda d:d.text((x+220,Z0+88),rok,font=F(120),fill=250,anchor='mm'),'#e9f0ea')
    krieda(lambda d:d.text((760,170),'Žilina',font=F(210),fill=255,anchor='mm'),'#8fdcff');krieda(lambda d:d.text((1640,170),'Prešov',font=F(210),fill=255,anchor='mm'),'#ff9a8a')
def kluc(d,x,y,k=1,w=14):d.ellipse((x-120*k,y-120*k,x+120*k,y+120*k),outline=250,width=w);d.ellipse((x-45*k,y-45*k,x+45*k,y+45*k),outline=235,width=w-3);ciara(d,(x+120*k,y),(x+560*k,y),w+3);[ciara(d,(x+q*k,y),(x+q*k,y+h*k),w) for q,h in((440,110),(500,80),(555,120))]
def domcek(d,x,y,a,w=9):
    for p,q_ in(((x,y),(x,y-a*.6)),((x,y-a*.6),(x+a/2,y-a)),((x+a/2,y-a),(x+a,y-a*.6)),((x+a,y-a*.6),(x+a,y)),((x+a,y),(x,y))):ciara(d,p,q_,w)
    d.rectangle((x+a*.4,y-a*.34,x+a*.6,y),outline=225,width=max(4,w-3))
if V=='naj1':
    krieda(lambda d:(domcek(d,170,Z0,560,14),domcek(d,1690,Z0,560,14)),'#8fdcff');krieda(lambda d:kluc(d,960,1090,.95),'#e9f0ea');krieda(lambda d:(d.text((1200,250),'Koľko ľudí býva',font=F(290),fill=255,anchor='mm'),d.text((1200,520),'v nájme?',font=F(290),fill=255,anchor='mm')),'#ffd84a')
if V=='naj2': # zo sto ľudí šiesti v nájme (Eurostat 2025)
    krieda(lambda d:[domcek(d,130+(i%20)*108,640+(i//20)*150,82,6) for i in range(6,100)],'#e9f0ea');krieda(lambda d:[domcek(d,130+(i%20)*108,640+(i//20)*150,82,11) for i in range(6)],'#ffd84a')
    krieda(lambda d:d.text((1200,290),'Asi 6 ľudí zo 100',font=F(330),fill=255,anchor='mm'),'#ffd84a')
def zeriav(d,x,y,h,w=12):
    """Vežový žeriav kriedou, (x, y) je päta veže"""
    for a in(-26,26):ciara(d,(x+a,y),(x+a,y-h),w)
    n=int(h/70)
    for i in range(n):ciara(d,(x-26 if i%2 else x+26,y-i*70),(x+26 if i%2 else x-26,y-(i+1)*70),7)
    ciara(d,(x-190,y-h),(x+430,y-h),w);ciara(d,(x-26,y-h),(x,y-h-110),w);ciara(d,(x+26,y-h),(x,y-h-110),w);ciara(d,(x,y-h-110),(x+400,y-h),7);ciara(d,(x,y-h-110),(x-180,y-h),7);d.rectangle((x-190,y-h,x-120,y-h+62),outline=240,width=w,fill=110)
    ciara(d,(x+350,y-h),(x+350,y-h+190),7);d.rectangle((x+290,y-h+190,x+410,y-h+250),outline=245,width=w-2,fill=130)
STAV=[('Senec',57.8,'#ffd84a'),('Dun. Streda',37.5,'#8fdcff'),('Malacky',34.4,'#e9f0ea'),('Trnava',32.5,'#ff9a8a'),('Galanta',30.2,'#8fdcff')]
if V=='stav1':
    krieda(lambda d:(panelak(d,1000,360,900,.6),panelak(d,1420,300,1010,.3)),'#8fdcff');krieda(lambda d:zeriav(d,1840,Z0,500),'#ff9a8a');krieda(lambda d:(domcek(d,150,Z0,360,12),domcek(d,570,Z0,330,12)),'#e9f0ea')
    krieda(lambda d:(d.text((1200,215),'Kde sa najviac',font=F(290),fill=255,anchor='mm'),d.text((1200,490),'stavajú byty?',font=F(290),fill=255,anchor='mm')),'#ffd84a')
if V=='stav2': # výška od nuly podľa počtu nových bytov na 1 000 ľudí, okresy 2021 až 2025
    for i,(o_,v,c) in enumerate(STAV):
        x=130+i*440;y=Z0-v*1000/57.8
        krieda(lambda d:(panelak(d,x,360,y,.55),d.text((x+180,y-72),f'{v}'.replace('.',','),font=F(150),fill=255,anchor='mm'),d.text((x+180,Z0+88),o_,font=F(100),fill=250,anchor='mm')),c)
    krieda(lambda d:(d.text((1560,250),'Nové byty',font=F(230),fill=255,anchor='mm'),d.text((1560,450),'na 1 000 ľudí',font=F(190),fill=255,anchor='mm')),'#ffd84a')
def kufor(d,x,y,b,h,w=11):
    """Kufor kriedou, (x, y) je ľavý dolný roh"""
    k=h/480;d.rounded_rectangle((x,y-h,x+b,y),int(46*k),outline=245,width=w);d.arc((x+b*.36,y-h-105*k,x+b*.64,y-h+75*k),180,360,fill=245,width=w)
    for q in(.13,.87):ciara(d,(x+b*q,y-h+4),(x+b*q,y-4),max(5,w-4));d.rounded_rectangle((x+b*q-20*k,y-h*.94,x+b*q+20*k,y-h*.82),5,outline=235,width=max(4,w-5),fill=130)
CUD=[('z Ukrajiny',221920,'#ffd84a'),('z krajín EÚ',55896,'#ff9a8a'),('odinakiaľ',99016,'#8fdcff')] # Polícia SR, platné pobyty 30. 6. 2026, spolu 376 832
def auto_k(d,x,y,k=1.0,o=1):
    """Kriedové auto, o = smer"""
    P=[(-260,0),(-260,-80),(-170,-95),(-95,-185),(95,-185),(175,-95),(265,-75),(265,0)];P=[(x+a*k*o,y-52*k+b*k) for a,b in P]
    for a,b in zip(P,P[1:]+P[:1]):ciara(d,a,b,11)
    for q in(-150,150):d.ellipse((x+q*k*o-52*k,y-104*k,x+q*k*o+52*k,y),outline=245,width=11,fill=0);d.ellipse((x+q*k*o-16*k,y-68*k,x+q*k*o+16*k,y-36*k),fill=235)
    ciara(d,(x-85*k*o,y-155*k),(x-120*k*o,y-150*k+5),1);d.rectangle(sorted_box(x-8*k*o,y-218*k,x-76*k*o,y-152*k),outline=225,width=7);d.rectangle(sorted_box(x+12*k*o,y-218*k,x+78*k*o,y-152*k),outline=225,width=7)
def sorted_box(a,b,c,e):return (min(a,c),min(b,e),max(a,c),max(b,e))
if V=='neh1': # dve autá a výstražný trojuholník
    krieda(lambda d:auto_k(d,520,Z0,1.35),'#8fdcff');krieda(lambda d:auto_k(d,1890,Z0,1.35,-1),'#ff9a8a')
    krieda(lambda d:([ciara(d,a,b,14) for a,b in(((1060,Z0-20),(1200,Z0-270)),((1200,Z0-270),(1340,Z0-20)),((1340,Z0-20),(1060,Z0-20)))],ciara(d,(1200,Z0-190),(1200,Z0-100),16),d.ellipse((1188,Z0-72,1212,Z0-48),fill=245)),'#ff6a5a')
    krieda(lambda d:(d.text((1200,300),'Kde je najviac',font=F(290),fill=255,anchor='mm'),d.text((1200,580),'nehôd?',font=F(330),fill=255,anchor='mm')),'#ffd84a')
if V=='neh2': # výška od nuly podľa počtu nehôd v okrese 2025
    for i,(n,v,c) in enumerate((('Bratislava',1045,'#ff9a8a'),('Nitra',691,'#ffd84a'),('Prešov',546,'#8fdcff'),('Žilina',515,'#a8f0a0'),('Poprad',398,'#e9f0ea'))):
        x=330+i*440;h=v*.9;y=Z0-h;krieda(lambda d:([ciara(d,a,b,11) for a,b in(((x-130,Z0),(x-130,y)),((x-130,y),(x+130,y)),((x+130,y),(x+130,Z0)))],[ciara(d,(x-120,q),(x+120,q-60),5) for q in np.arange(y+80,Z0,62)]),c);krieda(lambda d:(d.text((x,y-85),f'{v:,}'.replace(',',' '),font=F(165),fill=255,anchor='mm'),d.text((x,Z0+95),n,font=F(112),fill=250,anchor='mm')),c)
def smrek_k(d,x,y,k=1.0):
    for z,w in((0,150),(-110,118),(-210,84)):
        a=[(x-w*k,y-60*k+z*k),(x,y-250*k+z*k),(x+w*k,y-60*k+z*k)];ciara(d,a[0],a[1],10);ciara(d,a[1],a[2],10);ciara(d,a[2],a[0],10)
    ciara(d,(x-16*k,y-58*k),(x-16*k,y),9);ciara(d,(x+16*k,y-58*k),(x+16*k,y),9)
def pen_k(d,x,y,k=1.0):d.ellipse((x-62*k,y-120*k,x+62*k,y-76*k),outline=245,width=9);d.ellipse((x-30*k,y-110*k,x+30*k,y-86*k),outline=225,width=6);ciara(d,(x-62*k,y-98*k),(x-74*k,y),9);ciara(d,(x+62*k,y-98*k),(x+74*k,y),9)
if V=='les1': # les, v ktorom chýba časť stromov
    krieda(lambda d:[smrek_k(d,x,Z0,1.15) for x in(260,590,1810,2140)],'#a8f0a0');krieda(lambda d:[pen_k(d,x,Z0-6,1.25) for x in(960,1200,1440)],'#ffc98a')
    krieda(lambda d:(d.text((1200,300),'Koľko lesa',font=F(310),fill=255,anchor='mm'),d.text((1200,600),'ubudlo?',font=F(310),fill=255,anchor='mm')),'#ffd84a')
if V=='les2': # vodorovné pásy, dĺžka od nuly podľa hektárov (kraje, 2016 až 2025)
    for i,(n,v) in enumerate((('Žilinský',41156),('Banskobystrický',26648),('Prešovský',16364),('Košický',12140),('Trenčiansky',6270),('Nitriansky',2132),('Trnavský',2062),('Bratislavský',2028))):
        y=150+i*168;w=v/41156*1130;c='#ffd84a' if i==0 else '#8fdcff' if i<4 else '#e9f0ea';krieda(lambda d:(d.text((770,y),n,font=F(118),fill=250,anchor='rm'),d.rectangle((800,y-48,800+w,y+48),outline=245,width=9),[ciara(d,(800+q,y+44),(min(800+q+40,800+w),y-44),4) for q in np.arange(6,w-10,34)],d.text((830+w,y),f'{v/1000:.1f}'.replace('.',','),font=F(128),fill=255,anchor='lm')),c)
if V=='cud1': # príchod: ľudia s kuframi idú k domu
    krieda(lambda d:ciara(d,(90,Z0),(2310,Z0),11),'#e9f0ea')
    krieda(lambda d:(domcek(d,1700,Z0,560,14),[d.rounded_rectangle((a,Z0-290,a+90,Z0-190),6,outline=230,width=9,fill=120) for a in(1770,2100)]),'#8fdcff')
    krieda(lambda d:(panak(d,360,Z0-14,1.75,17),panak(d,1290,Z0-14,1.75,17)),'#e9f0ea');krieda(lambda d:panak(d,890,Z0-14,1.35,15),'#ffd84a')
    krieda(lambda d:[kufor(d,x+38,Z0-36,140,130,12) for x in(360,1290)],'#ff9a8a');krieda(lambda d:kufor(d,922,Z0-28,108,100,10),'#8fdcff')
    krieda(lambda d:(d.text((1200,250),'Koľko cudzincov',font=F(290),fill=255,anchor='mm'),d.text((1200,520),'u nás žije?',font=F(290),fill=255,anchor='mm')),'#ffd84a')
if V=='cud2': # plocha kufra podľa počtu platných pobytov
    krieda(lambda d:ciara(d,(90,Z0-60),(2310,Z0-60),11),'#e9f0ea');x=135
    for n_,v,c in CUD:
        q_=math.sqrt(v/CUD[0][1]);b,h=880*q_,640*q_
        krieda(lambda d:(kufor(d,x,Z0-72,b,h,max(9,int(15*q_))),d.text((x+b/2,Z0-72-h*.47),f'{v:,}'.replace(',',' '),font=F(int(200*q_)),fill=255,anchor='mm'),d.text((x+b/2,Z0+48),n_,font=F(125),fill=250,anchor='mm')),c);x+=b+110
    krieda(lambda d:d.text((1200,235),'Odkiaľ sú?',font=F(320),fill=255,anchor='mm'),'#e9f0ea')
KR={'Bratislavský':111103,'Trnavský':34096,'Trenčiansky':20944,'Nitriansky':38735,'Žilinský':25208,'Banskobystrický':16488,'Prešovský':24739,'Košický':49623} # bez občanov EÚ, spolu 320 936
if V=='cud3': # mapa krajov, čísla v tisícoch
    from shapely.geometry import shape
    K=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../data/obce/mapa.json')))['kraje'];G={k['nazov'].replace(' kraj',''):shape(k['geom']) for k in K};B=[g.bounds for g in G.values()];x0,x1,y0=min(b[0] for b in B),max(b[2] for b in B),min(b[1] for b in B)
    krieda(lambda d:d.text((1640,190),'V tisícoch',font=F(210),fill=250,anchor='mm'),'#ffd84a')
    kx=math.cos(math.radians(48.7));m_=2180/((x1-x0)*kx);pt=lambda p:(110+(p[0]-x0)*kx*m_,Z0+60-(p[1]-y0)*m_);FB={'Bratislavský':'#ffd84a','Košický':'#ff9a8a','Nitriansky':'#8fdcff'}
    for kn,g in G.items():
        g=max(g.geoms,key=lambda a:a.area) if g.geom_type=='MultiPolygon' else g;q_=[pt(p) for p in g.simplify(.006).exterior.coords];a={'Bratislavský':(236,970),'Trnavský':(428,1010)}.get(kn) or pt(g.centroid.coords[0])
        krieda(lambda d:(d.polygon(q_,fill=int(28+KR[kn]/111103*95)),d.line(q_+q_[:2],fill=240,width=9,joint='curve')),FB.get(kn,'#e9f0ea'));krieda(lambda d:d.text(a,str(round(KR[kn]/1000)),font=F({'Bratislavský':125,'Trnavský':118}.get(kn,190)),fill=255,anchor='mm',stroke_width=2),'#ffffff')
for i,(rok,v,c) in enumerate(D if V=='odp' else []):
    x=170+i*545;w=430;y=Z0-v*q
    def dom(d):
        for a,b in(((x,Z0),(x,y)),((x,y),(x+w,y)),((x+w,y),(x+w,Z0)),((x+60,y),(x+60,y-28)),((x+60,y-28),(x+130,y-28)),((x+130,y-28),(x+130,y))):ciara(d,a,b,12 if i==1 else 9)
        ry=y+175
        while ry<Z0-125:
            for k in range(5):
                a=x+38+k*76;d.rounded_rectangle((a,ry,a+48,ry+46),4,outline=215,width=5,fill=120 if r.random()<.5 else 0)
            ry+=80
        d.rectangle((x+w/2-32,Z0-88,x+w/2+32,Z0),outline=225,width=7)
        d.text((x+w/2,y+92),f'{v:,}'.replace(',',' '),font=F(148),fill=255,anchor='mm');d.text((x+w/2,Z0+88),rok,font=F(135),fill=250,anchor='mm')
    krieda(dom,c)
im.save(T)
s=S('mesto',samples=48);wd=s.mat('#8a5a34',rough=.5,coat=.3);wt=s.mat('#6d4426',rough=.5);BW,BH=8.4,5.25
m=bpy.data.materials.new('t');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(T);nt.links.new(t.outputs[0],b.inputs['Base Color']);nt.links.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.42;b.inputs['Roughness'].default_value=.75
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,-.06,0),rotation=(math.pi/2,0,0));o=bpy.context.object;o.scale=(BW,BH,1);o.data.materials.append(m)
for z in(-1,1):s.box((0,-.08,z*(BH/2+.1)),(BW+.4,.24,.2),wd,.04);s.box((z*(BW/2+.1),-.08,0),(.21,.27,BH+.42),wd,.04)
s.box((0,-.38,-BH/2-.22),(BW*.8,.5,.08),wd,.03)
for x,c in((-1.6,'#fff'),(-1.1,'#ffd84a'),(1.5,'#8fdcff'),(2.1,'#ff9a8a')):s.cyl((x,-.42,-BH/2-.13),.05,.42,s.mat(c.ljust(7,'f') if len(c)==4 else c,rough=.9),.01,(0,math.pi/2,r.uniform(-.4,.4)),n=16)
s.box((.3,-.4,-BH/2-.09),(.62,.26,.18),s.mat('#d8b27a',rough=.8),.03);s.box((.3,-.4,-BH/2+.02),(.62,.26,.07),s.mat('#30343a',rough=.95),.02)
s.box((0,.12,0),(40,.1,30),s.mat('#1a2230',rough=.85))
z=-3.72;s.box((0,-3,z-.09),(9.2,2.6,.18),wt,.05);s.box((0,-4.1,z-1.1),(8.8,.12,1.9),s.mat('#4a2d1a',rough=.6),.03)
# glóbus
gx,gy=3.1,-3;s.cyl((gx,gy,z+.05),.48,.1,wd,.03);s.cyl((gx,gy,z+.25),.06,.4,s.mat('#c9a34e',metal=1,rough=.25));R=.72;c=z+1.18
g=s.sph((gx,gy,c),R,s.mat('#2f86c9',rough=.25,coat=.6),n=64);nt=g.active_material.node_tree;no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=1.7;no.inputs['Detail'].default_value=6;cr=nt.nodes.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.53;e[0].color=(*lin('#2a78bd'),1);e[1].position=.545;e[1].color=(*lin('#7fae52'),1);tc=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(tc.outputs['Object'],no.inputs['Vector']);nt.links.new(no.outputs[0],cr.inputs[0]);nt.links.new(cr.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
s.tor((gx,gy,c),R+.09,.035,s.mat('#c9a34e',metal=1,rough=.25),(math.pi/2,0,.35))
# knihy, jablko, ceruzky
zz=z
for i,(cc,w,h) in enumerate((('#b3202c',1.75,.24),('#1f5fa8',1.6,.2),('#e0a92e',1.5,.22))):
    a=r.uniform(-.14,.14);s.box((-3,-3,zz+h/2),(w-.08,1.06,h-.06),s.mat('#efe6d2',rough=.9),0,(0,0,a))
    for k in(0,1):s.box((-3,-3,zz+(h-.02 if k else .02)),(w,1.16,.04),s.mat(cc,rough=.5),.012,(0,0,a))
    zz+=h
s.sph((-3.05,-3,zz+.29),.33,s.mat('#d3202b',rough=.2,coat=.8),(1,1,.92));s.cyl((-3.03,-3,zz+.66),.02,.2,s.mat('#5a3a20'),0,(.2,.2,0),n=10);s.sph((-2.92,-3,zz+.7),.12,s.mat('#5fae3c',rough=.5),(1,.5,.2))
px=1.35;s.cyl((px,-3,z+.36),.27,.72,s.mat('#e9ecef',rough=.3,coat=.5),.03);s.cyl((px,-3,z+.36),.275,.16,s.mat('#c8102e',rough=.3))
for i,cc in enumerate(('#ffd23e','#38a169','#e5484d','#3b82f6','#ff8c42')):
    a=i*1.256;dx,dy=.13*math.cos(a),.13*math.sin(a);s.cyl((px+dx*1.6,-3+dy*1.6,z+.78),.045,1.1,s.mat(cc,rough=.4),0,(-dy*1.3,dx*1.3,0),n=6);s.cyl((px+dx*2.75,-3+dy*2.75,z+1.38),.045,.13,s.mat('#ecc9a0',rough=.8),0,(-dy*1.3,dx*1.3,0),n=6,r2=.005)
# otvorený zošit
s.box((-.75,-3.1,z+.03),(2.1,1.3,.05),s.mat('#2b5fa8',rough=.6),.01,(0,0,.06))
for k in(-1,1):
    s.box((-.75+k*.5,-3.1+k*.03,z+.08),(.98,1.22,.04),s.mat('#f4f1e6',rough=.9),.01,(0,0,.06))
    for j in range(7):s.box((-.75+k*.5,-2.68-j*.14+k*.03,z+.102),(.8,.012,.003),s.mat('#7fa3d6',rough=.9),0,(0,0,.06))
s.cyl((-.2,-3.25,z+.15),.045,1.1,s.mat('#ffd23e',rough=.4),0,(math.pi/2,0,-.9),n=6)
s.area((-5,-6,5),(0,-1,-.5),2.5,620,(1,.86,.66),True);s.area((7,-4,1),(1,-2,-3),3,330,(1,.12,.2),True);s.area((-7,-3,-1),(-1,-2,-3),3,260,(.05,.5,.9),True);s.area((0,-7,-1),(0,-3,-4),4,170,(1,.92,.8),True)
s.cam((0,-14,1.6),(0,0,-.62),40.5,shift=(0,.1));s.render('t-'+V,.35)
