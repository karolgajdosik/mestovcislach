import os
PRAC=os.environ.get('GRAFIKA','/tmp/grafika')
import math,io,urllib.request,numpy as np,json
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
Z=9;N=2**Z
tx=lambda lo:(lo+180)/360*N;ty=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*N
x0,x1,y0,y1=int(tx(16.7)),int(tx(22.7)),int(ty(49.7)),int(ty(47.6))
def f(t):
    r=urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{t[0]}/{t[1]}.png",timeout=60).read();return t,np.array(Image.open(io.BytesIO(r)).convert('RGB')).astype(np.float32)
A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
with ThreadPoolExecutor(8) as e:
    for(t,a)in e.map(f,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]):
        A[(t[1]-y0)*256:(t[1]-y0+1)*256,(t[0]-x0)*256:(t[0]-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
# mriežka v súradniciach lon/lat
nx,ny=1300,640;lo=np.linspace(16.78,22.62,nx);la=np.linspace(47.70,49.65,ny)
px=(np.array([tx(l) for l in lo])-x0)*256;py=(np.array([ty(l) for l in la])-y0)*256
E=A[np.clip(py,0,A.shape[0]-1).astype(int)][:,np.clip(px,0,A.shape[1]-1).astype(int)]
G=json.load(open(f'{PRAC}/D.json'));K=np.zeros((ny,nx),np.uint8)
for i,k in enumerate(G['kraje']):
    im=Image.new('L',(nx,ny));d=ImageDraw.Draw(im)
    for r in k['r']:d.polygon([((a-16.78)/(22.62-16.78)*(nx-1),(b-47.70)/(49.65-47.70)*(ny-1)) for a,b in r],fill=i+1)
    m=np.array(im);K[m>0]=m[m>0]
np.savez_compressed(f'{PRAC}/teren.npz',E=E,K=K,lo=lo,la=la);print(E.min(),E.max(),(K>0).mean())
