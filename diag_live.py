import json, urllib.request
UA={'User-Agent':'mestovcislach.sk (info@mestovcislach.sk)'}
g=lambda u: urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
d=json.loads(g('https://mestovcislach.sk/data/studio/obce.json'))
v=[o for o in d['oblasti'] if o['id']=='volby'][0]
print('volby polia',len(v['polia']),[p['k'] for p in v['polia']][-18:][:4],'pokrytie',v['polia'][-1]['pocet'])
ii=[o[0] for o in d['obce']].index('508454')
h=json.loads(g('https://mestovcislach.sk/data/studio/volby.json'))['h']
print('Badin PS 2023',h['n23ps'][ii],'Pellegrini',h['p24peterpellegrini'][ii])
for u in ['https://mestovcislach.sk/data/mestovcislach-obce.pbids','https://mestovcislach.sk/data/mestovcislach-obce.pq']:
    r=urllib.request.urlopen(urllib.request.Request(u,headers=UA)); print(u.split('/')[-1],r.status,r.headers.get('content-type'),r.headers.get('content-disposition'))
t=g('https://mestovcislach.sk/banskobystricky-kraj/ziar-nad-hronom/kremnica/').decode()
print('Kremnica title', t.split('<title>')[1].split('</title>')[0])
print('HOTOVO')
