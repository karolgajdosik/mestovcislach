"""Faktická poznámka, videá s pohybom od prvej sekundy (šablóna zaciatok a kviz3d s pohybom v reels.js): python3 zaciatky.py pots|sals|nocs|otas|cass (náhľad PCT=35).
Scény sú v f2.py, tu sa z nich len vyberie to, čo sa hýbe, a vykreslí po polohách. Hotové obrázky rovno uloží do socialne/grafika ako z-<názov>-<poloha>.jpg."""
import re
from importlib import import_module
globals().update({k:v for k,v in vars(import_module('f2')).items() if not k.startswith('__')})
from PIL import Image,ImageFilter,ImageChops
import shutil
KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));HOT=int(os.environ.get('PCT','100'))==100;V=[]
def blok(w,*n):
    """Kód scény z f2.py bez záverečného kreslenia, n = dvojice (čo, čím) nahradiť"""
    t=re.search(rf"^if W=='{w}':.*\n((?:    .*\n)+)",open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'f2.py')).read(),re.M).group(1)
    for a,b in((";kon(s,",";bez_odleskov();(lambda *a:None)("),)+n:
        assert a in t,a;t=t.replace(a,b)
    exec(re.sub('^    ','',t,flags=re.M),globals())
def ziara(im,g):
    q=im.resize((im.width//4,im.height//4));br=q.point(lambda v:max(0,int((v-110)*1.76)))
    for r,k in((5,.55),(16,.45)):im=ImageChops.screen(im,br.filter(ImageFilter.GaussianBlur(r)).resize(im.size,Image.BICUBIC).point(lambda v:int(v*k*g*1.6)))
    return im
def polohy(nazov,n,nastav,pas=None,g=.45):
    """Vykreslí n polôh; od druhej len vodorovný pás (od, do) v podieloch výšky (alebo obdĺžnik x0,x1,y0,y1), zvyšok je z prvej"""
    rn=s.sc.render;zaklad=None
    for f in range(n):
        nastav(f);rn.use_border=bool(pas and f)
        if rn.use_border:
            x0,x1,y0,y1=pas if len(pas)==4 else(0,1,*pas);rn.border_min_x,rn.border_max_x,rn.border_min_y,rn.border_max_y=x0,x1,1-y1,1-y0
        m=f'z-{nazov}-{f}';s.render(m,0);p=f'{PRAC}/o/{m}.png';im=Image.open(p).convert('RGB')
        if rn.use_border:
            W_,H_=im.size;b=(int(W_*x0)+2,int(H_*y0)+2,int(W_*x1)-2,int(H_*y1)-2);c=zaklad.copy();c.paste(im.crop(b),b[:2]);im=c
        else:zaklad=im
        ziara(im,g).save(f'{PRAC}/o/{m}.jpg',quality=90)
        if HOT:shutil.copy(f'{PRAC}/o/{m}.jpg',KAM)

if W=='pots': # tlieskajúce ruky, 0 = otvorené, 6 = dotyk
    _o=osoba;osoba=lambda *a,**k:V.append(_o(*a,**k))
    blok('pot',("ruka(s,-1.15,4.15,-1,'#23365e');ruka(s,1.15,4.15,1,'#c8102e')","RU=[ruka(s,-1.15,4.15,-1,'#23365e'),ruka(s,1.15,4.15,1,'#c8102e')]"),("konfety(s,70,.4,1.6,8.3);",""))
    def na(f):
        p=f/6;x=1.62-1.1*p;th=.4-.2*p
        for q,e in zip((-1,1),RU):e.location=(q*x,1.2,4.15);e.rotation_euler=(0,-q*th,-q*.28*(1-.6*p))
        for j,o in enumerate(V):o.location.z=.16*(p if j%2 else 1-p)
    polohy('pot',7,na,None,.5)
if W=='sals': # poslanci vstávajú vo vlne
    _o=osoba;sala.__globals__['osoba']=lambda *a,**k:V.append(_o(*a,**k))
    blok('sal');Z0=[o.location.z for o in V]
    def na(f):
        c=-6+12*f/10
        for o,z in zip(V,Z0):o.location.z=z+.5*math.exp(-((o.location.x-c)/.8)**2)
    polohy('sal',10,na,(.52,.78))
if W=='nocs': # sova krúti hlavou a žmurkne, písmená z kreslí až video
    blok('noc',("[napis(s,'z',(x+.25+j*.28,y,f(x,y)+1.75+j*.42),.3+j*.13,tm,(M2,0.2,0),.02) for j in range(3)]","s.an('z%d'%i,(x+.25,y,f(x,y)+1.75))"),("sova(s,-2.1,-4.7,3.85,.98)","P0=set(bpy.data.objects);sova(s,-2.1,-4.7,3.85,.98);V=[o for o in bpy.data.objects if o not in P0]"))
    bpy.context.view_layer.update();HL=[(o,o.location.copy(),o.rotation_euler.copy()) for o in V if o.location.z>4.3];OC=[o for o,l,_ in HL if abs(l.z-4.556)<.02 and l.y<-5.08]
    print('hlava',len(HL),'oči',len(OC))
    def na(f):
        a=(-.62,-.31,0,.31,.62,0)[f]
        for o,l,r in HL:x,y=l.x+2.1,l.y+4.7;o.location=(-2.1+x*math.cos(a)-y*math.sin(a),-4.7+x*math.sin(a)+y*math.cos(a),l.z);o.rotation_euler=(r.x,r.y,r.z+a)
        for o in OC:o.hide_render=f==5
    s.an('sova',(-2.1,-4.7,4.5));bpy.context.view_layer.update();v=world_to_camera_view(s.sc,s.c,Vector((-2.1,-4.7,4.3)));print(v)
    polohy('noc',6,na,(max(0,v.x-.13),v.x+.13,1-v.y-.1,1-v.y+.08),.6)
# z-ota-0 treba ešte preniesť cez vloz.py (vyhladí horizont), z-otazniky.png skopírovať z $GRAFIKA/o ručne
if W=='otas': # kniha bez otáznikov a hárok s otáznikmi (6 farieb x 4 natočenia)
    blok('ota',("for i in range(110)","for i in range(0)"));s.an('kniha',(0,.5,z+.5));polohy('ota',1,lambda f:None)
    s=S('fakticka',**RS);s.lights(.9,9);s.area((0,-9,6),(0,0,3),6,700,(1,.95,.88),True)
    for i,c in enumerate(JAS):
        m=s.mat(c,rough=.3,coat=.7,e=.35)
        for j,a in enumerate((-.55,-.2,.2,.55)):napis(s,'?',((i-2.5)*1.2,0,(1.5-j)*1.5),1.5,m,(M2,0,a),h=.13)
    s.cam((0,-20,0),(0,0,0),50,shift=(0,.0));s.c.data.type='ORTHO';s.c.data.ortho_scale=12.8;s.sc.render.film_transparent=True;s.sc.render.image_settings.color_mode='RGBA';s.render('z-otazniky',0)
    im=Image.open(f'{PRAC}/o/z-otazniky.png');print(im.mode,im.getbbox())
if W=='cass': # časomer bez ručičky a číslic, doplní ich video
    blok('cas',("s.box((X,Y-.32,Z+.62),(.09,.04,1.45),s.mat('#d0202e',e=.5),.02);s.cyl((X,Y-.34,Z),.13,.06,s.mat('#d0202e',e=.4),0,(M2,0,0),24);",""),("napis(s,'0:00',(X,Y-.36,Z-.72),.48,cr,h=.01)","None"))
    s.an('stred',(X,Y-.34,Z));s.an('hore',(X,Y-.34,Z+1.34));s.an('displej',(X,Y-.36,Z-.72));polohy('cas',1,lambda f:None)
