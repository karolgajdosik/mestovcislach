"""Podklady videa s vlakmi: terén s podložím tratí, trate z OpenStreetMap (výpis Slovenska), trasy vlakov, zastávky, stromy.
python3 vlak3d.py <slovakia.osm.pbf> → $VLAK/{teren.bin,vlak.json}; potom node vlak3d.mjs"""
import os,sys,json,math,heapq,numpy as np,osmium
from collections import defaultdict
PRAC=os.environ.get('GRAFIKA','/tmp/grafika');KAM=os.environ.get('VLAK','/tmp/vlak');os.makedirs(KAM,exist_ok=True)
t=np.load(f'{PRAC}/teren.npz');E,K,lo,la=t['E'],t['K'],t['lo'],t['la'];D=json.load(open(f'{PRAC}/D.json'))
KK=1/math.cos(math.radians(48.7));xy=lambda a,o:((o-19.7)*1.74,(a-48.68)*1.74*KK);ZS=.42/1000
X=(lo-19.7)*1.74;Y=(la-48.68)*1.74*KK;H=np.maximum(E,90)*ZS;ny,nx=H.shape;dx=X[1]-X[0];dy=Y[1]-Y[0]
vnutri=lambda x,y:0<=(i:=int(round((y-Y[0])/dy)))<ny and 0<=(j:=int(round((x-X[0])/dx)))<nx and K[i,j]>0
G=defaultdict(dict);C=defaultdict(dict);P={} # G = trate na kreslenie, C = aj staničné koľaje, po nich sa hľadajú trasy
for w in osmium.FileProcessor(sys.argv[1]).with_locations().with_filter(osmium.filter.KeyFilter('railway')):
    if not w.is_way():continue
    g=w.tags
    if g.get('railway') not in('rail','narrow_gauge') or not(g.get('service') or g.get('usage') in('main','branch')):continue
    sl=bool(g.get('service'))
    n=[(q.ref,*xy(q.lat,q.lon)) for q in w.nodes if q.location.valid()]
    for a in n:P[a[0]]=a[1:]
    for a,b in zip(n,n[1:]):d=math.dist(a[1:],b[1:]);C[a[0]][b[0]]=C[b[0]][a[0]]=d*(1.6 if sl else 1)
    if not sl:
        for a,b in zip(n,n[1:]):d=math.dist(a[1:],b[1:]);G[a[0]][b[0]]=G[b[0]][a[0]]=d
print('uzly',len(P))
O={o['n']:o for o in D['obce'] if o.get('p')};uz=np.array(list(G));uP=np.array([P[u] for u in uz])
def naj(n):q=xy(*O[n]['p']);return uz[np.argmin(((uP-q)**2).sum(1))]
def cesta(a,b):
    a,b=naj(a),naj(b);d={a:0};z={};h=[(0,a)]
    while h:
        c,u=heapq.heappop(h)
        if u==b:break
        if c>d[u]:continue
        for v,q in C[u].items():
            if c+q<d.get(v,9e9):d[v]=c+q;z[v]=u;heapq.heappush(h,(c+q,v))
    if b not in z:return None
    r=[b]
    while r[-1]!=a:r.append(z[r[-1]])
    return [P[u] for u in r[::-1]]
def hladko(p,krok=.012,s=5):
    p=np.array(p);d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];m=max(3,int(d[-1]/krok));u=np.linspace(0,d[-1],m);q=np.stack([np.interp(u,d,p[:,k]) for k in(0,1)],1)
    k=np.exp(-.5*(np.arange(-3*s,3*s+1)/s)**2);k/=k.sum();R=np.pad(q,((3*s,3*s),(0,0)),'edge');return np.stack([np.convolve(R[:,i],k,'valid') for i in(0,1)],1)
TR=[('Bratislava','Žilina'),('Žilina','Poprad'),('Poprad','Košice'),('Bratislava','Štúrovo'),('Bratislava','Kúty'),('Žilina','Čadca'),('Košice','Humenné'),('Košice','Prešov'),('Prešov','Plaveč'),('Zvolen','Košice'),('Zvolen','Nové Zámky'),('Zvolen','Vrútky'),('Zvolen','Šahy'),('Leopoldov','Nitra'),('Nitra','Topoľčany'),('Topoľčany','Prievidza'),('Prievidza','Horná Štubňa'),('Bratislava','Komárno'),('Trnava','Kúty'),('Nové Mesto nad Váhom','Vrbovce'),('Kraľovany','Trstená'),('Brezno','Margecany'),('Banská Bystrica','Brezno'),('Košice','Čierna nad Tisou'),('Humenné','Medzilaborce'),('Fiľakovo','Lučenec'),('Komárno','Nové Zámky'),('Plešivec','Muráň')]
V=[]
for a,b in TR:
    if a not in O or b not in O:print('nie je',a,b);continue
    c=cesta(a,b)
    if c and len(c)>4:
        q=np.array([x for x in hladko(c)])
        V.append({'od':a,'do':b,'p':q})
    else:print('bez trasy',a,b)
# všetky trate ako čiary (každá hrana raz), spojené do reťazí
hr=set();cary=[]
for u in list(G):
    if len(G[u])==2:continue
    for v in G[u]:
        if (u,v) in hr:continue
        l=[u,v];hr|={(u,v),(v,u)}
        while len(G[l[-1]])==2:
            w=[q for q in G[l[-1]] if q!=l[-2]]
            if not w or(l[-1],w[0]) in hr:break
            hr|={(l[-1],w[0]),(w[0],l[-1])};l.append(w[0])
        p=[P[q] for q in l]
        if sum(math.dist(a,b) for a,b in zip(p,p[1:]))>.05:cary.append(hladko(p,.014,4))
# podložie: výška trate = vyhladený terén, okolie sa k nej prispôsobí
import numpy.ma as ma
def vz(q):i=np.clip(np.round((q[:,1]-Y[0])/dy).astype(int),0,ny-1);j=np.clip(np.round((q[:,0]-X[0])/dx).astype(int),0,nx-1);return i,j
W=np.zeros_like(H);Zt=np.zeros_like(H)
for q in [v['p'] for v in V]+cary:
    i,j=vz(q);z=np.minimum.reduce([H[np.clip(i+a,0,ny-1),np.clip(j+b,0,nx-1)] for a in(-3,0,3) for b in(-3,0,3)]);s=14;k=np.ones(2*s+1)/(2*s+1);z=np.convolve(np.pad(z,s,'edge'),k,'valid')
    R=8
    for a in range(-R,R+1):
        for b in range(-R,R+1):
            w=max(0,1-math.hypot(a,b)/R)
            if not w:continue
            w=w**1.5*4+(30 if math.hypot(a,b)<2.6 else 0);np.add.at(W,(np.clip(i+a,0,ny-1),np.clip(j+b,0,nx-1)),w);np.add.at(Zt,(np.clip(i+a,0,ny-1),np.clip(j+b,0,nx-1)),w*z)
f=np.where(W>0,W/(W+3),0);H2=np.where(W>0,H*(1-f)+f*Zt/np.maximum(W,1e-9),H)
def vyska(q):
    u=np.clip((q[:,0]-X[0])/dx,0,nx-1.01);v=np.clip((q[:,1]-Y[0])/dy,0,ny-1.01);j=u.astype(int);i=v.astype(int);a=u-j;b=v-i
    return (H2[i,j]*(1-a)+H2[i,j+1]*a)*(1-b)+(H2[i+1,j]*(1-a)+H2[i+1,j+1]*a)*b
def z3(q,s=8):
    z=vyska(q);k=np.ones(2*s+1)/(2*s+1);z=np.maximum(z,np.convolve(np.pad(z,s,'edge'),k,'valid')) if len(z)>2*s else z;return np.round(np.c_[q,z],4)
ink=lambda q:[[p.tolist() for p in z3(np.array(c))] for c in useky(q)]
def useky(q):
    r=[];c=[]
    for p in q:
        if vnutri(*p):c.append(p)
        elif len(c)>3:r.append(c);c=[]
        else:c=[]
    if len(c)>3:r.append(c)
    return r
# stromy: strmšie a vyššie svahy, mimo tratí (ilustračne)
rn=np.random.default_rng(3);S=[];gx,gy=np.gradient(H2,dy,dx);sk=np.hypot(gx,gy);prv=(H>380*ZS)&(H<1450*ZS)&(K>0)&(W<.3)&(sk>.12);I,J=np.nonzero(prv);c=rn.choice(len(I),min(26000,len(I)),False)
for i,j in zip(I[c],J[c]):S+=[round(float(X[j]),4),round(float(Y[i]),4),round(float(H2[i,j]),4),round(float(rn.uniform(.75,1.35)),2)]
z=[o for o in D['obce'] if o.get('vlak') and o.get('p')];zp=np.array([xy(*o['p']) for o in z]);zh=vyska(zp)
okr=[[[*map(lambda v:round(v,4),xy(b,a))] for a,b in r] for k in D['kraje'] for r in k['r']]
json.dump({'nx':nx,'ny':ny,'x0':X[0],'y0':Y[0],'dx':dx,'dy':dy,'trate':[u for c in cary for u in ink(c)],'vlaky':[{'od':v['od'],'do':v['do'],'p':max(ink(v['p']),key=len)} for v in V],'zast':np.round(np.c_[zp,zh],4).tolist(),'stromy':S,'kraje':[z3(np.array(r)).tolist() for r in okr],'ZS':ZS},open(f'{KAM}/vlak.json','w'),default=float)
H2.astype('<f4').tofile(f'{KAM}/teren.bin');K.astype('u1').tofile(f'{KAM}/maska.bin');print('zastávky',len(z),'trate',len(cary),'vlaky',len(V),'km',[round(len(v['p'])*.012*43) for v in V])
