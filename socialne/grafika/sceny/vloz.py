"""Hotové obrázky z $GRAFIKA/o prenesie do socialne/grafika: python3 vloz.py d28-1 d28-2 … (--dole=60 posunie obrázok aj body o 60 px nižšie, aby scéna nesiahala do nadpisu; --tma pridá aj zhasnutú verziu <názov>-0 pre videá, --tma=0.55 ju nechá svetlejšiu)"""
import json,os,sys
import numpy as np
from PIL import Image,ImageEnhance
PRAC=os.environ.get('GRAFIKA','/tmp/grafika');KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TMA=next((float(a[6:] or .34) for a in sys.argv if a.startswith('--tma')),0)
DOLE=next((int(a[7:]) for a in sys.argv if a.startswith('--dole=')),0)
def nizsie(im):
    if not DOLE:return im
    a=np.asarray(im.convert('RGB'));return Image.fromarray(np.concatenate([a[:DOLE][::-1],a[:-DOLE]]))
def bez_hrany(im):
    """Jednofarebná obloha štúdia sa na horizonte láme do tmavšej podlahy, prechod sa vyhladí. Predmety pred oblohou ostanú."""
    a=np.asarray(im.convert('RGB')).astype(np.float32);o=a[:12].mean((0,1))
    if a[:12].std((0,1)).max()>1.5:return im
    r=[y for y in range(60,a.shape[0]//2) if np.abs(a[y-4:y,4:16].mean((0,1))-o).max()<3 and 5<np.abs(a[y+2:y+8,4:16].mean((0,1))-o).sum()<60]
    if not r:return im
    h=r[0];k=min(h,460);p=a[h+4:h+16,[*range(4,24),*range(-24,-4)]].mean((0,1));x=np.clip((np.arange(a.shape[0])-h+k)/k,0,1);x=(x*x*(3-2*x))[:,None,None];x[h+2:]=0
    m=np.clip((9-np.abs(a-o).max(2,keepdims=True))/5,0,1);return Image.fromarray((a+(p-o)*x*m+.5).clip(0,255).astype(np.uint8))
def bez_kraja(im):
    """Keď kamera dole dovidí za kraj podlahy, posledný pás nahradí plynulý prechod do jej farby (video ho pri posune naťahuje nižšie)."""
    a=np.asarray(im.convert('RGB')).astype(np.float32);H=a.shape[0];r=a.mean((1,2));o=range(H*24//25,H-1)
    if H<1900:return im
    k=max(o,key=lambda y:abs(r[y+1]-r[y]))-14
    if abs(r[k+15]-r[k+14])<8:return im
    c=a[k-30:k].mean((0,1));w=300
    for y in range(k-w,H):
        x=min(1,(y-k+w)/w);x=x*x*(3-2*x);a[y]=a[min(y,k)]*(1-x)+c*x
    return Image.fromarray((a+.5).clip(0,255).astype(np.uint8))
for n in [a for a in sys.argv[1:] if a[:2]!='--']:
    im=nizsie(bez_kraja(bez_hrany(Image.open(f'{PRAC}/o/{n}.jpg'))));im.save(f'{KAM}/{n}.jpg',quality=88)
    if TMA:ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(TMA*.74)).enhance(TMA).save(f'{KAM}/{n}-0.jpg',quality=88)
    j={k:[v[0],v[1]+DOLE] for k,v in json.load(open(f'{PRAC}/o/{n}.json')).items()}
    if j:open(f'{KAM}/{n}.json','w').write(json.dumps(j,ensure_ascii=False)+'\n')
