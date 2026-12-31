"""Plán výroby vlastných kópií leteckých snímok pre živé prelety: ktoré dlaždice treba a z ktorých hárkov GKÚ a NLC ich zložiť.
python scripts/letecke/plan.py <plan.json> [obec …]   bez obcí je to 100 najväčších miest bez vlastného filmu
Výber dlaždíc musí sedieť s postav() v src/scripts/prelet-zivy/svet.ts. Postup je v scripts/letecke/README.md."""
import json,glob,math,collections,os,sys,io,zipfile,struct,time,zlib,urllib.request
from concurrent.futures import ThreadPoolExecutor
from pyproj import Transformer
UA='mestovcislach.sk (info@mestovcislach.sk)'
B='https://opendata.skgeodesy.sk/static/Ortofotomozaika_SR/3_cyklus_2023-2025/'
class R(io.RawIOBase):
    def __init__(s,u): s.u=u; s.p=0; r=urllib.request.urlopen(urllib.request.Request(u,headers={'Range':'bytes=0-0','User-Agent':UA})); s.n=int(r.headers['Content-Range'].split('/')[1]); s.k=0
    def seekable(s): return True
    def readable(s): return True
    def seek(s,o,w=0): s.p=o if w==0 else s.p+o if w==1 else s.n+o; return s.p
    def tell(s): return s.p
    def readinto(s,b):
        if s.p>=s.n: return 0
        e=min(s.p+len(b),s.n)-1; d=urllib.request.urlopen(urllib.request.Request(s.u,headers={'Range':f'bytes={s.p}-{e}','User-Agent':UA}),timeout=60).read(); b[:len(d)]=d; s.p+=len(d); s.k+=len(d); return len(d)
def otvor(m): r=R(B+m); return r, zipfile.ZipFile(io.BufferedReader(r,1<<20))
MAPY=['Ortofoto_2023_zapad_rgb_1','Ortofoto_2023_zapad_rgb_2','Ortofoto_2024_stred_rgb_1','Ortofoto_2024_stred_rgb_2','Ortofoto_2025_vychod_rgb_1','Ortofoto_2025_vychod_rgb_2']
def tfw(t):
    m,o,c=t; h=urllib.request.urlopen(urllib.request.Request(B+m+'.zip',headers={'Range':f'bytes={o}-{o+500}','User-Agent':UA}),timeout=60).read(); n,e=struct.unpack('<HH',h[26:30]); return [float(x.replace(',','.')) for x in zlib.decompress(h[30+n+e:30+n+e+c],-15).decode().split()]
def hotovy_index(p='/tmp/letecke-index.json'):
    """zoznam hárkov v ZIPoch úradu a polohy dvoch hárkov z každého listu (číta len obsah ZIPov, snímky nesťahuje)"""
    if os.path.exists(p): return json.load(open(p))
    def g(m): return [(m,i.filename,i.header_offset,i.compress_size,i.file_size,i.compress_type) for i in otvor(m+'.zip')[1].infolist() if i.filename[-3:] in('tif','tfw')]
    with ThreadPoolExecutor(6) as e: L=sum(e.map(g,MAPY),[])
    D=collections.defaultdict(dict)
    for m,n,o,c,u,k in L:
        if n.endswith('tfw'): l,s=n.rsplit('/',1)[1][:-4].rsplit('_',1); D[l][s]=(m,o,c)
    with ThreadPoolExecutor(6) as e: R=dict(e.map(lambda l:(l,[(s,tfw(D[l][s])) for s in sorted({min(D[l]),max(D[l])})]),sorted(D)))
    json.dump([L,R],open(p,'w')); return L,R
W='data/'; J=lambda f: json.load(open(W+f)); TX=J('prelety-obce.json')['obce']; VE=J('prelety-veze.json'); ST=J('prelety-stred.json')
FILM={'Bratislava','Trnava','Trenčín','Nitra','Žilina','Banská Bystrica'}
O=[]
for p in glob.glob(W+'obce/*-kraj.json'):
    for o in json.load(open(p))['obce']:
        ob=o.get('obyvatelia') or {}; n=ob.get(max(ob),0) if ob else 0
        if o.get('poloha') and o['nazov'] not in FILM: O.append((n or 0,o['kod'],o['nazov'],o['okres'],ST.get(o['kod']) or o['poloha']))
O.sort(reverse=True); 
N=65536; OB=40075016.68557849
def dl(p): la,lo=p; return (lo+180)/360*N,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*N
def dlazdice(kod,s,okr=520):
    m=OB*math.cos(math.radians(s[0]))/N; tx,ty=dl(s); body=[((0,0),okr,0)]
    for z in TX.get(kod,[]):
        v=VE.get(f"{kod}/{z['q']}") or {}; x,y=dl(v.get('p') or z['p']); body.append((((x-tx)*m,(y-ty)*m),okr*.8,240))
    jem={}; s14=set(); ax,ay=int(tx)>>2,int(ty)>>2
    for b,r,d in body:
        bi,bj=math.floor(b[0]/m+tx),math.floor(b[1]/m+ty)
        for i in range(bi-2,bi+3):
            for j in range(bj-2,bj+3):
                x,z=(i-tx)*m,(j-ty)*m; v=math.hypot(max(x-b[0],0,b[0]-x-m),max(z-b[1],0,b[1]-z-m))
                if v<r: jem[(i,j)]=max(jem.get((i,j),0),2 if v<d else 1)
    def ok(x,y,r):
        for i in range(-r,r+1):
            for j in range(-r,r+1): s14.add((x+i,y+j))
    ok(ax,ay,2)
    for b,_,_ in body[1:]: ok(math.floor((b[0]/m+tx)/4),math.floor((b[1]/m+ty)/4),1)
    return jem,s14
Tj=Transformer.from_crs(3857,8353,always_xy=True)
G={}; L,R=hotovy_index(); TFW={n.rsplit('/',1)[1][:-4]:(m,o,c) for m,n,o,c,u,k in L if n.endswith('tfw')}; IDX={(n.rsplit('/',1)[1][:-4]):(m,o,c,u) for m,n,o,c,u,k in L if n.endswith('tif')}
for l,x in R.items():
    s,t=x[0]; c,r=map(int,s.split('-')); G.setdefault((round((t[4]+c*2500)/2500),round((t[5]+r*2000)/2000)),[]).append(l)
def harok(X,Y): # stred bodu -> nazov harku
    a=math.floor(X/2500+1e-9); b=math.ceil(Y/2000-1e-9)
    for c in range(10):
        for r in range(10):
            for l in G.get((a+c,b+r),()):
                if f'{l}_{c}-{r}' in IDX: return f'{l}_{c}-{r}'
def harky(z,x,y,e=0):
    s=OB/2**z; w=(x-e)*s-OB/2; n=OB/2-(y-e)*s; d=s*(1+2*e); H=set(); k=max(2,math.ceil(d/1200)+1)
    for i in range(k):
        for j in range(k):
            X,Y=Tj.transform(w+d*i/(k-1),n-d*j/(k-1)); h=harok(X,Y)
            if h: H.add(h)
    return H
def sprav(obce,von):
    J16={}; J14=set(); J12=set()
    for n,kod,naz,ok,s in obce:
        a,b=dlazdice(kod,s)
        for k,v in a.items(): J16[k]=max(J16.get(k,0),v)
        J14|=b; a,b=dl(s); a,b=int(a)>>4,int(b)>>4; J12|={(a+i,b+j) for i in range(-2,3) for j in range(-2,3)}
    T=[(16,x,y,1024) for x,y in sorted(J16)]+[(16,x,y,2048) for x,y in sorted(J16) if J16[(x,y)]==2]+[(14,x,y,1024) for x,y in sorted(J14)]; H={}
    for i,(z,x,y,R) in enumerate(T):
        for h in harky(z,x,y,.125 if z==16 else 0): H.setdefault(h,[]).append(i)
    poz={}
    inv={l:k for k,v in G.items() for l in v}
    def xy(h): l,s=h.rsplit('_',1); c,r=map(int,s.split('-')); a,b=inv[l]; return (a-c)*2500,(b-r)*2000
    D={}
    for h in sorted(H,key=lambda h:(xy(h)[0]//20000,xy(h)[1])): m,o,c,u=IDX[h]; x,y=xy(h); D[h]=dict(m=m,o=o,c=c,x=x,y=y,t=H[h])
    # hárky na hranici sú orezané a súbor TIFF polohu nemá, preto sa berie z .tfw každého hárku
    def poloha(h):
        for k in range(5):
            try: t=tfw(TFW[h]); break
            except Exception: time.sleep(2**k)
        else: raise SystemExit(h)
        assert abs(t[0]-.15)<1e-6 and abs(t[3]+.15)<1e-6 and abs(t[4]-D[h]['x'])<2600 and abs(t[5]-D[h]['y'])<2100,(h,t); return h,round(t[4]-.075,3),round(t[5]+.075,3)
    with ThreadPoolExecutor(6) as e:
        for h,x,y in e.map(poloha,list(D)): D[h].update(x=x,y=y)
    json.dump({'dlazdice':T,'harky':D,'dal':sorted(J12),'obce':[o[1] for o in obce]},open(von,'w'),separators=(',',':')); print(len(J12),len(T),len(D),round(sum(h['c'] for h in D.values())/1e9,1),'GB')
if __name__=='__main__': sprav([o for o in O if o[2] in sys.argv[2:]] if len(sys.argv)>2 else O[:100],sys.argv[1])
