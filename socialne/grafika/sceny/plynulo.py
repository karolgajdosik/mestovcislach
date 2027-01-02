"""Z polôh fm-<n>-p.jpg doráta medzipolohy (ffmpeg minterpolate), aby bol pohyb vo videu plynulý: python3 plynulo.py [názvy].
Výsledok fm-<n>-i.jpg sa nekomituje, pred vykreslením videí marca treba skript spustiť. Trvá pár sekúnd."""
import json,os,subprocess,sys,tempfile
from PIL import Image
KAM=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));J=json.load(open(f'{KAM}/fm-pohyb.json'));K=4
for n in sys.argv[1:] or J:
    z=J[n];w,h=z['v'][2:];im=Image.open(f'{KAM}/fm-{n}-p.jpg');N=z['n'];P=[im.crop(((i//z['r'])*w,(i%z['r'])*h,(i//z['r'])*w+w,(i%z['r'])*h+h)) for i in range(N)]
    with tempfile.TemporaryDirectory() as d:
        W,H=w//2*2,h//2*2
        for i in range(3*N):P[i%N].crop((0,0,W,H)).save(f'{d}/a{i:03}.png')
        subprocess.run(['ffmpeg','-v','error','-framerate','5','-i',f'{d}/a%03d.png','-vf',f'minterpolate=fps={5*K}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none',f'{d}/b%03d.png'],check=True)
        r=max(1,min(N*K,15000//h));s=-(-N*K//r);o=Image.new('RGB',(w*s,h*r))
        for i in range(N*K):q=Image.open(f'{d}/b{N*K+i+1:03}.png').convert('RGB');c=P[round(i/K)%N].copy();c.paste(q,(0,0));o.paste(c,((i//r)*w,(i%r)*h))
        o.save(f'{KAM}/fm-{n}-i.jpg',quality=86);print(n,o.size)
