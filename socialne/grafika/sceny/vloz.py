"""Hotové obrázky z $GRAFIKA/o prenesie do socialne/grafika: python3 vloz.py d28-1 d28-2 …"""
import json,os,sys
from PIL import Image
PRAC=os.environ.get('GRAFIKA','/tmp/grafika');KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for n in sys.argv[1:]:
    Image.open(f'{PRAC}/o/{n}.jpg').save(f'{KAM}/{n}.jpg',quality=88);j=json.load(open(f'{PRAC}/o/{n}.json'))
    if j:open(f'{KAM}/{n}.json','w').write(json.dumps(j,ensure_ascii=False)+'\n')
