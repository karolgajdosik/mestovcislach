"""Hotové obrázky z $GRAFIKA/o prenesie do socialne/grafika: python3 vloz.py d28-1 d28-2 … (--tma pridá aj zhasnutú verziu <názov>-0 pre videá)"""
import json,os,sys
from PIL import Image,ImageEnhance
PRAC=os.environ.get('GRAFIKA','/tmp/grafika');KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TMA='--tma' in sys.argv
for n in [a for a in sys.argv[1:] if a!='--tma']:
    im=Image.open(f'{PRAC}/o/{n}.jpg');im.save(f'{KAM}/{n}.jpg',quality=88)
    if TMA:ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(.25)).enhance(.34).save(f'{KAM}/{n}-0.jpg',quality=88)
    j=json.load(open(f'{PRAC}/o/{n}.json'))
    if j:open(f'{KAM}/{n}.json','w').write(json.dumps(j,ensure_ascii=False)+'\n')
