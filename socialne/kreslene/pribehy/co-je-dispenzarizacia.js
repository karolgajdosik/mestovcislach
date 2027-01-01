import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,dom,strom,smrek,lampa,plot,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: vyhláška MZ SR č. 127/2014 Z. z.',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.55}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
zaber=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
otaznik=(g,x,y,z,s)=>{const o=new T.Group();plocha(o,.6,.75,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=22;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,{svieti:true});o.userData={x,y,s};o.position.set(x,y,z);g.add(o);return o},
/** Fajka v krúžku. */
fajka=()=>{const g=new T.Group();plocha(g,.6,.6,240,240,q=>{q.fillStyle='#17a377';q.beginPath();q.arc(120,120,108,0,7);q.fill();q.lineWidth=12;q.strokeStyle='#fff';q.stroke();q.lineWidth=30;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(66,124);q.lineTo(106,164);q.lineTo(178,82);q.stroke()},0,0,0,{svieti:true});return g},

sestra=o=>lekarka(o),
lupaR=()=>{const g=new T.Group();kus(g,new T.TorusGeometry(.2,.035,14,36),lesk(0x27324a),0,.34,0);kus(g,new T.CircleGeometry(.18,28),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.35,roughness:.05,side:T.DoubleSide,depthWrite:false}),0,.34,0).castShadow=false;kus(g,va(.032,.038,.3,10),mat(0x8a5a34),0,0,0);return g};
// A: ambulancia, lekár povie dlhé slovo
const A=izba({bg:['#0f3a48','#2a8a80','#b8e8d0'],si:2.1,am:.34,hi:.55,R0:6,sl:[-5,7,7],kon:0x8fd8ff}),kA=kam(),lA=lekarka({ok:true}),pA=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),slovo=new T.Group(),wk=document.createElement('canvas'),QA=[];
podlaha(A,0x9fbab0);stena(A,0x2a7f7a,-1.8);
okno(A,-1.2,2.0,-1.66,0,.9);
{kus(A,kv(.66,.82,.05,.02),mat(0xfffdf6),.12,1.9,-1.68);for(const[a,b]of[[.22,.075],[.075,.22]])kus(A,kv(a,b,.02,.008),mat(0x17a377),.12,2.13,-1.65);for(let i=0;i<4;i++)kus(A,kv(.46,.035,.008,.002),mat(0x8b98a6),.12,1.88-i*.09,-1.65)}
kus(A,kv(1.5,.09,.62,.03),mat(0xf7faf6),0,.9,.15);kus(A,kv(1.35,.8,.05,.02),mat(0xd9ebe4),0,.46,.42);
kus(A,kv(.46,.32,.05,.02),mat(0x222a38),-.42,1.19,.08,0,.35,0);kus(A,va(.03,.06,.12,10),mat(0x222a38),-.42,.99,.08);kus(A,va(.07,.06,.16,16),lesk(0xf2645a),.45,1.03,.3);kus(A,kv(.3,.03,.22,.01),mat(0x17a377),.12,.96,.27,0,.2,0);
for(const x of[-1.85,1.85]){kus(A,va(.19,.14,.4,24),mat(0xc8643a),x*.95,.2,-1.1);for(let i=0;i<9;i++)kus(A,gu(.14,12),mat([0x3f8a48,0x67b04c][i%2]),x*.95+.15*Math.cos(i*2.4),.55+.08*i,-1.1+.12*Math.sin(i*2.4),0,0,i,[.55,1.5,.4])}
lA.g.position.set(-.92,0,-.2);lA.g.scale.setScalar(1.16);lA.g.rotation.y=.4;pA.g.position.set(.92,0,.45);pA.g.scale.setScalar(1.14);pA.g.rotation.y=-.45;A.add(lA.g,pA.g,slovo);
wk.width=1200;wk.height=260;const wt=new T.CanvasTexture(wk);wt.colorSpace=T.SRGBColorSpace;wt.anisotropy=8;
{const e=new T.Mesh(new T.PlaneGeometry(2.9,.628),new T.MeshBasicMaterial({map:wt,transparent:true,toneMapped:false}));slovo.add(e)}
const kresliSlovo=k=>{const q=wk.getContext('2d');q.clearRect(0,0,1200,260);const s='DISPENZARIZÁCIA';q.font='700 118px SG';const w=q.measureText(s).width,n=Math.max(1,Math.round(s.length*clamp(k))),cw=q.measureText(s.slice(0,n)).width+90;const x0=600-cw/2;q.fillStyle='#fffdf6';q.beginPath();q.roundRect(x0,30,cw,180,70);q.fill();q.beginPath();q.moveTo(x0+90,200);q.lineTo(x0+60,258);q.lineTo(x0+180,205);q.fill();q.lineWidth=10;q.strokeStyle='#17a377';q.beginPath();q.roundRect(x0+8,38,cw-16,164,62);q.stroke();q.fillStyle='#0b3a2c';q.textBaseline='middle';q.fillText(s.slice(0,n),x0+45,124);wt.needsUpdate=true};
for(const[x,y]of[[.6,2.62],[1.35,2.5]])QA.push(otaznik(A,x,y,.4,.55));
// B: cesta so zastávkami, pri každej lekár
const B=svet({sl:[-6,9,8],si:2.5,n:['#27458a','#7aa0d8','#ffd8a8'],hm:0xc8c0b0}),kB=kam(),pB=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),docs=[],lups=[],faj=[],graf=new T.Group(),gk=document.createElement('canvas'),STAN=[.2,2.3,4.4];
chodnik(B,.55,1.9);trava(B,900,-5,10,-6,-.6);trava(B,200,-4,9,1.7,3.5);
for(let i=-2;i<8;i++){strom(B,-3+i*1.9,-3.6-1.4*R(i+3),.9+.25*R(i),i+9);}
STAN.forEach((x,i)=>{lampa(B,x-.62,-.85);B.children.at(-1).scale.setScalar(.82);const p=lekarka(i===1?{typ:'kratke',vl:0x2a1a12,ko:0xc98a62,ok:true}:{ok:i===0,vl:i?0x8a5a3a:0x4a2a18});p.g.position.set(x+.25,.06,-.55);p.g.scale.setScalar(.98);p.g.rotation.y=-.2;B.add(p.g);docs.push(p);const l=lupaR();B.add(l);lups.push(l);const f=fajka();B.add(f);faj.push(f)});
gk.width=900;gk.height=300;const gt=new T.CanvasTexture(gk);gt.colorSpace=T.SRGBColorSpace;gt.anisotropy=8;kus(graf,kv(2.5,.9,.06,.05),mat(0x27324a));{const e=new T.Mesh(new T.PlaneGeometry(2.38,.79),new T.MeshBasicMaterial({map:gt,toneMapped:false,color:0xe8e8e8}));e.position.z=.035;graf.add(e)}B.add(graf,pB.g);pB.g.scale.setScalar(.98);
const kresliGraf=k=>{const q=gk.getContext('2d');q.fillStyle='#fffdf6';q.fillRect(0,0,900,300);q.fillStyle='#14584c';q.font='700 68px SG';q.fillText('ZDRAVIE',36,84);q.strokeStyle='#d8e4e0';q.lineWidth=4;for(const y of[120,190,260]){q.beginPath();q.moveTo(36,y);q.lineTo(864,y);q.stroke()}q.strokeStyle='#17a377';q.lineWidth=18;q.lineJoin=q.lineCap='round';q.beginPath();const n=Math.max(2,Math.round(k*80));let x=0,y=0;for(let i=0;i<n;i++){x=40+i*10.3;y=185+7*Math.sin(i*.5)+3*Math.sin(i*1.3);i?q.lineTo(x,y):q.moveTo(x,y)}q.stroke();q.fillStyle='#ffd23e';q.beginPath();q.arc(x,y,22,0,7);q.fill();gt.needsUpdate=true};
// C: glukomer a tlakomer pri stole
const C=izba({bg:['#3a2044','#8a4a68','#f0b080'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fb8ff}),kC=kam(),gl=clovek({tr:0x3a8a6a,no:0x3a3a58,typ:'sedive',vl:0xc9c9ce,ok:true,fuzy:true}),tl=clovek({tr:0x6a5ac8,no:0x2f3f5a,typ:'dlhe',vl:0x3b2012}),glu=new T.Group(),mon=new T.Group(),manz=new T.Group();
podlaha(C,0x9a6a58);stena(C,0xc87a68,-1.7);
for(let i=-6;i<7;i++)kus(C,kv(.07,7,.02,.008),mat(0xd48c76),i*.45,3.5,-1.59);
okno(C,0,2.75,-1.56,0,.95);for(const x of[-1.35,1.35]){kus(C,kv(1.05,.07,.34,.02),mat(0xd9a867),x,2.25,-1.45);for(let i=0;i<3;i++){kus(C,va(.11,.11,.28,16),lesk([0xf4f1ea,0x35c98e,0xffc23d][i]),x-.3+i*.3,2.43,-1.45);kus(C,va(.08,.08,.05,14),mat(0x8a5a34),x-.3+i*.3,2.6,-1.45)}}
kus(C,kv(3.1,.11,1,.04),mat(0xe9c48a,{roughness:.5}),0,.98,.55);kus(C,kv(2.9,.9,.07,.02),mat(0xa8713f),0,.47,1.0);
gl.g.position.set(-.9,0,-.05);gl.g.scale.setScalar(1.22);gl.g.rotation.y=.2;tl.g.position.set(.9,0,-.05);tl.g.scale.setScalar(1.22);tl.g.rotation.y=-.2;C.add(gl.g,tl.g,glu,mon);
kus(glu,kv(.34,.48,.08,.05),lesk(0x2f7fd6));plocha(glu,.27,.27,270,270,q=>{q.fillStyle='#dffff0';q.fillRect(0,0,270,270);q.fillStyle='#e8433f';q.beginPath();q.moveTo(135,40);q.bezierCurveTo(175,100,205,130,205,170);q.arc(135,170,70,0,PI);q.bezierCurveTo(65,130,95,100,135,40);q.fill();q.strokeStyle='#fff';q.lineWidth=18;q.lineCap='round';q.beginPath();q.moveTo(108,180);q.quadraticCurveTo(115,205,140,210);q.stroke()},0,.05,.043,{svieti:true});for(const x of[-.07,.07])kus(glu,gu(.028,10),mat(0xf4f5ef),x,-.16,.045);
const gziar=svit(C,0x8fe8ff,0,0,0,1,.4),mziar=svit(C,0x6fffb0,0,0,0,1.2,.4);
kus(mon,kv(.62,.42,.3,.06),mat(0xf2f6f8),0,0,0);const mk=document.createElement('canvas');mk.width=400;mk.height=240;const mt=new T.CanvasTexture(mk);mt.colorSpace=T.SRGBColorSpace;{const e=new T.Mesh(new T.PlaneGeometry(.46,.276),new T.MeshBasicMaterial({map:mt,toneMapped:false}));e.position.set(-.04,.01,.152);mon.add(e)}kus(mon,va(.035,.035,.03,14),lesk(0x17a377),.25,-.08,.155,PI/2);mon.position.set(.22,1.25,.7);mon.rotation.y=-.15;
const kresliM=t=>{const q=mk.getContext('2d');q.fillStyle='#0d2a24';q.fillRect(0,0,400,240);const s=1+.18*Math.max(0,Math.sin(t*7));q.save();q.translate(200,85);q.scale(s,s);q.fillStyle='#ff5a6a';q.beginPath();q.moveTo(0,40);q.bezierCurveTo(-75,-10,-45,-70,0,-30);q.bezierCurveTo(45,-70,75,-10,0,40);q.fill();q.restore();q.strokeStyle='#6fffb0';q.lineWidth=10;q.lineJoin='round';q.beginPath();for(let x=0;x<=400;x+=8){const u=((x/170-t*1.3)%1+1)%1,y=185+(u>.4&&u<.47?-48:u>=.47&&u<.55?22:0);x?q.lineTo(x,y):q.moveTo(x,y)}q.stroke();mt.needsUpdate=true};
{const m=mat(0x14305c,{roughness:.9});kus(manz,va(.13,.13,.24,24),m,0,-.14,0);for(const y of[-.04,-.24])kus(manz,va(.134,.134,.035,24),lesk(0x3df5b0),0,y,0);tl.ru[1].a.add(manz)}
const hadica=new T.Mesh(new T.BufferGeometry(),mat(0x27324a));hadica.frustumCulled=false;C.add(hadica);
// D: koleso roka a vyhláška
const D=izba({bg:['#0a1a40','#24488a','#8ab0d8'],si:2.2,am:.34,hi:.6,R0:6,sl:[-6,7,7],kon:0x6fffd0}),kD=kam(),lD=lekarka({ok:true}),koleso=new T.Group(),kniha=new T.Group(),kk=document.createElement('canvas'),iskD=[];
podlaha(D,0x3a4a7a);stena(D,0x1d2f66,-2);
for(const x of[-1.75,1.75])for(let j=0;j<4;j++){kus(D,kv(.8,.06,.34,.02),mat(0x8a5f3a),x,.5+j*.7,-1.8);for(let i=0;i<4;i++)kus(D,kv(.14,.44+.08*R(i+j*5+x),.24,.02),mat([0x35c98e,0xf4f1ea,0x3aa7e8,0xffc23d,0xf2645a][(i+j)%5]),x-.27+i*.18,.76+j*.7,-1.8)}
kk.width=kk.height=800;const kt=new T.CanvasTexture(kk);kt.colorSpace=T.SRGBColorSpace;kt.anisotropy=8;
kus(koleso,va(.99,.99,.08,64),lesk(0xe8c25a),0,0,-.05,PI/2);{const e=new T.Mesh(new T.CircleGeometry(.94,64),new T.MeshBasicMaterial({map:kt,toneMapped:false,color:0xe8e8e8}));koleso.add(e)}koleso.position.set(0,2.68,-1.1);D.add(koleso);
const MES=['JAN','FEB','MAR','APR','MÁJ','JÚN','JÚL','AUG','SEP','OKT','NOV','DEC'],kresliK=(ang,set,n)=>{const q=kk.getContext('2d');q.clearRect(0,0,800,800);q.save();q.translate(400,400);for(let i=0;i<12;i++){const a=-PI/2+i*PI/6;q.fillStyle=i%2?'#e6f3ee':'#fffdf6';q.beginPath();q.moveTo(0,0);q.arc(0,0,400,a-PI/12,a+PI/12);q.fill();q.fillStyle='#14305c';q.font='700 50px SG';q.textAlign='center';q.textBaseline='middle';q.fillText(MES[i],Math.cos(a)*335,Math.sin(a)*335)}
 set.slice(0,n).forEach(i=>{const a=-PI/2+i*PI/6;q.strokeStyle='#e8433f';q.lineWidth=16;q.beginPath();q.arc(Math.cos(a)*335,Math.sin(a)*335,62,0,7);q.stroke();q.fillStyle='#17a377';q.beginPath();q.arc(Math.cos(a)*210,Math.sin(a)*210,30,0,7);q.fill()});q.strokeStyle='#14305c';q.lineWidth=22;q.lineCap='round';q.beginPath();q.moveTo(0,0);q.lineTo(Math.cos(ang)*180,Math.sin(ang)*180);q.stroke();q.fillStyle='#ffd23e';q.beginPath();q.arc(0,0,36,0,7);q.fill();q.restore();kt.needsUpdate=true};
kus(D,kv(1.2,.1,.75,.03),mat(0xd9a867),.62,.85,.35);kus(D,va(.09,.14,.82,16),mat(0x8a5f3a),.62,.42,.35);kus(D,va(.45,.5,.07,28),mat(0x8a5f3a),.62,.04,.35);
{const c=mat(0x8a1f3a,{roughness:.55}),z=lesk(0xe8c25a);kus(kniha,kv(.9,1.1,.05,.015),c,0,0,.14);kus(kniha,kv(.9,1.1,.05,.015),c,0,0,-.14);kus(kniha,kv(.08,1.1,.33,.03),c,-.45,0,0);kus(kniha,kv(.84,1.04,.23,.01),mat(0xfffdf4),.01,0,0);for(const y of[-.42,.42])kus(kniha,kv(.72,.035,.01,.004),z,0,y,.17);napis(kniha,'VYHLÁŠKA',0,.14,.175,.76,{v:100,f:'#ffe9a8',pomer:3.6});for(const[a,b]of[[.22,.07],[.07,.22]])kus(kniha,kv(a,b,.012,.008),z,0,-.17,.175);
 for(const y of[-.3,0,.3])kus(kniha,kv(.1,.04,.34,.012),z,-.45,y,0)}
kniha.position.set(.62,1.46,.38);kniha.rotation.y=-.22;D.add(kniha);
lD.g.position.set(-1.02,0,.25);lD.g.scale.setScalar(1.04);lD.g.rotation.y=.45;D.add(lD.g);for(let i=0;i<12;i++)iskD.push(svit(D,0xffd23e,0,0,0,.14,.8));
// E: beží okolo ambulancie a predsa vojde
const E=svet({sl:[-6,8,8],si:2.5,n:['#2a4a9a','#f09a8a','#ffd8a0'],hm:0xe8b898}),kE=kam(),pE=clovek({tr:0x35c98e,no:0x2b3550,typ:'strapate',vl:0x3b2012}),dvere=new T.Group(),sm=[],srd=[];
chodnik(E,.4,4.6);trava(E,600,-7,7,-8,-2.6);
{const bi=mat(0xf2ead8,{roughness:.95});for(const s of[-1,1])kus(E,kv(1.25,2.75,1.1,.04),bi,s*1.08,1.37,-2);kus(E,kv(.92,.75,1.1,.02),bi,0,2.37,-2);kus(E,kv(.92,2,.1,.02),sv(0xffe2a0),0,1,-2.45);svit(E,0xffc878,0,1.1,-1.5,2.4,.4);kus(E,kv(3.6,.2,1.3,.05),mat(0x14584c),0,2.85,-2);napis(E,'AMBULANCIA',0,2.45,-1.44,1.9,{v:80,f:'#fff',bg:'#17a377',pomer:5});for(const x of[-1.1,1.1])okno(E,x,1.25,-1.43,0,.82);
 dvere.position.set(-.45,0,-1.45);kus(dvere,kv(.9,1.9,.07,.02),mat(0x0f5f4a),.45,.96,0);kus(dvere,kv(.5,.6,.02,.008),sv(0xcdeeff),.45,1.35,.04);kus(dvere,gu(.04),lesk(0xe8c25a),.76,.95,.06);E.add(dvere)}
strom(E,-3,-3.4,1.1,1);strom(E,3,-3.6,1.2,2);smrek(E,-2.3,-1.9,.8);smrek(E,2.3,-1.9,.8);plot(E,-6,-1.9,-1.0);plot(E,1.9,6,-1.0);
pE.g.scale.setScalar(.98);E.add(pE.g);for(let i=0;i<8;i++){sm.push(svit(E,0xffffff,0,0,0,.3,.5));}for(let i=0;i<8;i++)srd.push(svit(E,0x3df5b0,0,0,0,.2,.9));
// F: Dopi pri mape s ambulanciami
const F=izba({bg:['#0c1c40','#1f4a70','#6ab0a8'],si:2.3,am:.36,hi:.6,R0:6,sl:[-6,7,8],kon:0x6fffd0}),kF=kam(),dF=kapsula(),piny=[],hv=[];
podlaha(F,0x4a6a80);stena(F,0x1d3a5c,-2);
kus(F,kv(2.85,2.05,.1,.04),mat(0xd9a867),0,1.75,-1.75);plocha(F,2.7,1.9,1350,950,q=>{q.fillStyle='#dcebd8';q.fillRect(0,0,1350,950);q.fillStyle='#b8d8a8';for(let i=0;i<9;i++){q.beginPath();q.ellipse(R(i)*1350,R(i+9)*950,90+80*R(i+2),60+60*R(i+4),R(i)*3,0,7);q.fill()}q.strokeStyle='#8cc8f0';q.lineWidth=36;q.beginPath();q.moveTo(0,700);q.bezierCurveTo(400,520,700,900,1350,620);q.stroke();q.strokeStyle='#fff';q.lineCap='round';for(let i=0;i<7;i++){q.lineWidth=i<2?30:16;q.beginPath();if(i%2){const x=100+i*190;q.moveTo(x,0);q.quadraticCurveTo(x+200*(R(i)-.5),470,x+260*(R(i+3)-.5),950)}else{const y=90+i*130;q.moveTo(0,y);q.quadraticCurveTo(670,y+240*(R(i+1)-.5),1350,y+200*(R(i+5)-.5))}q.stroke()}},0,1.75,-1.69);
[[-1.05,2.7],[-.35,2.2],[.3,2.78],[.95,2.35],[-.9,1.65],[1.05,1.65],[.2,1.45]].forEach(([x,y],i)=>{const g=new T.Group();kus(g,gu(.15),lesk(i===3?0xe8433f:0x17a377),0,.2,0);kus(g,new T.ConeGeometry(.1,.2,20),lesk(i===3?0xe8433f:0x17a377),0,.04,0,PI);for(const[a,b]of[[.15,.045],[.045,.15]])kus(g,kv(a,b,.03,.012),sv(0xffffff),0,.2,.145);g.position.set(x,y-.32,-1.6);F.add(g);piny.push(g)});
const kruhF=kus(F,new T.TorusGeometry(.27,.028,10,44),sv(0xffd23e),.95,2.23,-1.55),kruhS=svit(F,0xffd23e,.95,2.23,-1.5,1.1,.4);
kus(F,va(1.0,1.1,.14,48),lesk(0xf7faf6),0,.07,.55);kus(F,new T.TorusGeometry(1.04,.025,8,56),sv(0x3df5b0),0,.09,.55,PI/2);
dF.g.scale.setScalar(.92);F.add(dF.g);for(let i=0;i<10;i++)hv.push(svit(F,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
const beh=(p,t,a)=>{const s=Math.sin(t*11)*a;p.nohy[0].rotation.x=s*.9;p.nohy[1].rotation.x=-s*.9;poza(p,[-s*.9+.1,.15,1.1*a],[s*.9+.1,.15,1.1*a])};
film('doplatky',[
{kres:(t,d)=>{kresliSlovo(os(t,.5,2.3));lA.z(.6,t,0);pA.z(t>1.2?-1:.2,t,1);
 lA.h.rotation.set(-.08,.1+.1*Math.sin(t*3),.04*Math.sin(t*2.2));pA.h.rotation.set(-.15*os(t,.8,1.3),-.15+.12*Math.sin(t*1.8)*os(t,2.4,3),.14*os(t,2.2,2.8));
 poza(lA,[0,0],[0,0]);siahni(lA,1,V3(-.28,1.62+.12*Math.sin(t*4),.3),[1,-.8,0]);siahni(lA,0,V3(-1.05,1.05,.25),[-1,-.2,-.3]);
 const up=os(t,1.2,1.7);poza(pA,[0,0],[0,0]);siahni(pA,0,V3(.5,1.05,.65).lerp(V3(.45,1.45,.85),up),[-1,-.6,0]);siahni(pA,1,V3(1.35,1.05,.6).lerp(hl(pA,.3,-.12,.12),up),[1,-.6,0]);
 slovo.visible=t>.5;slovo.position.set(0,2.95+.04*Math.sin(t*3),.1);slovo.scale.setScalar(.9+.1*pruz(t,.5,.4));slovo.rotation.z=.025*Math.sin(t*2.2);
 QA.forEach((g,i)=>{const{x,y,s}=g.userData,z=2.3+i*.35;g.visible=t>z;g.scale.setScalar(Math.max(.001,s*pruz(t,z,.4)));g.position.y=y-.15+.06*Math.sin(t*2.6+i*2);g.rotation.z=.12*Math.sin(t*2+i)});
 const u=t/d;zaber(kA,u,[-.4,10.8],[.3,10],2.7,[0,1.8,0],-160);return[A,kA]},text:t=>titul(t+1,['Dispenzarizácia','je čo?'],440,100)},
{veta:1,kres:(t,d)=>{const X=mix(-.9,3.9,t/d);pB.g.position.set(X,.06+.05*Math.abs(Math.sin(t*7)),.95);pB.g.rotation.y=1.0;pB.z(1,t,1);
 const s=Math.sin(t*7);pB.nohy[0].rotation.x=s*.6;pB.nohy[1].rotation.x=-s*.6;poza(pB,[-s*.5,.12,.3],[s*.5,.12,.3]);pB.h.rotation.set(0,-.55,.03*s);
 STAN.forEach((x,i)=>{const p=docs[i];p.z(1,t,i);p.h.rotation.set(.08,clamp((X-x)*.45,-.6,.6),.03*Math.sin(t*2+i));poza(p,[0,0],[0,0]);const H=V3(x+.62,1.22+.05*Math.sin(t*4+i),.05);lups[i].position.copy(H);lups[i].rotation.z=-.25+.12*Math.sin(t*3+i);siahni(p,1,H,[1,-.6,0]);siahni(p,0,V3(x-.15,.95,-.1),[-1,-.3,-.3]);
  const k=X>x-.15;faj[i].visible=k;faj[i].scale.setScalar(k?.5*Math.min(1.1,.4+(X-x+.15)*2):.001);faj[i].position.set(x+.25,2.3+.04*Math.sin(t*3+i),-.2)});
 kresliGraf(clamp(.2+.8*t/d));const cx=X*.92+.1;graf.position.set(cx,3.02,-.5);
 pohlad(kB,[cx-.9,4.7,11.3],[cx,1.65,0],-160);return[B,kB]},text:t=>{titul(t,['Pravidelné','sledovanie'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{gl.z(.7,t,0);tl.z(.6,t,1);gl.h.rotation.set(.16-.2*os(t,2.2,2.6),.18,.04*Math.sin(t*2));tl.h.rotation.set(.08-.1*os(t,2.4,2.8),-.2,-.04*Math.sin(t*1.7));
 const G=V3(-.72,1.5+.04*Math.sin(t*3),.72);glu.position.copy(G);glu.rotation.set(-.1,.1,.06*Math.sin(t*2.4));poza(gl,[0,0],[0,0]);siahni(gl,1,G.clone().add(V3(.17,-.12,-.02)),[1,-.7,0]);siahni(gl,0,G.clone().add(V3(-.17,-.14,-.02)),[-1,-.7,0]);
 poza(tl,[0,0],[0,0]);siahni(tl,0,V3(.7,1.14,.55),[-1,-.4,-.3]);siahni(tl,1,V3(1.36,1.14,.66),[1,-.15,-.1]);
 kresliM(t);gziar.position.set(G.x,G.y,G.z-.1);gziar.material.opacity=.3+.2*Math.sin(t*5);mziar.position.set(.22,1.3,.45);mziar.material.opacity=.3+.2*Math.sin(t*7);
 tl.g.updateMatrixWorld(true);const a=manz.localToWorld(V3(0,-.22,.12)),b=V3(.5,1.18,.78);hadica.geometry.dispose();hadica.geometry=new T.TubeGeometry(new T.QuadraticBezierCurve3(a,V3(.9,.95,1.15),b),24,.018,6);
 const u=t/d;zaber(kC,u,[.4,10.6],[-.3,10],2.8,[0,1.75,0],-150);return[C,kC]},text:t=>{titul(t,['Napríklad cukrovka','či vysoký tlak'],440,86);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const druha=t>2.3,set=druha?[0,6]:[0,3,6,9],s0=druha?2.3:.3,n=Math.floor(clamp((t-s0)/1.6)*set.length+.001);kresliK(-PI/2+t*2.4,set,n);
 koleso.scale.setScalar(1+.04*Math.max(0,1-Math.abs(t-2.35)/.2));koleso.rotation.z=.02*Math.sin(t*2);
 lD.z(.7,t,0);const k=os(t,2.6,3.2);lD.h.rotation.set(-.2+.22*k,.15+.2*k,.04*Math.sin(t*2));poza(lD,[0,0],[0,0]);siahni(lD,0,V3(-1.35,1.05,.45),[-1,-.3,-.3]);siahni(lD,1,V3(-.45,2.0,-.1).lerp(V3(.18,1.5,.55),k),[1,-.8,0]);
 kniha.position.y=1.46+.015*Math.sin(t*3);kniha.scale.setScalar(1+.06*Math.max(0,1-Math.abs(t-3.3)/.3));
 iskD.forEach((e,i)=>{const a=i*PI/6+t*.6;e.position.set(Math.cos(a)*1.1,2.68+Math.sin(a)*1.1,-1.05);e.material.opacity=.35+.35*Math.sin(t*4+i)});
 const u=t/d;zaber(kD,u,[-.4,10.7],[.35,10],2.7,[0,1.8,0],-170);return[D,kD]},text:t=>{titul(t,['Ako často?','Podľa choroby'],440,104);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const P=[[-1.7,.5],[-.3,1.5],[1.05,.9],[.95,.6]];let x,z,ry,a=0;
 if(t<1.3){const k=t/1.3,c=new T.CubicBezierCurve3(V3(-1.6,0,-.2),V3(-1.6,0,1.9),V3(.9,0,2.0),V3(.85,0,.5));const p=c.getPoint(clamp(k)),v=c.getTangent(clamp(k));x=p.x;z=p.z;ry=Math.atan2(v.x,v.z);a=1}
 else{const k=os(t,1.75,2.85);x=mix(.85,0,k);z=mix(.5,-1.5,k);ry=t<1.75?mix(PI,0,os(t,1.3,1.5)):mix(0,-2.55,os(t,1.75,2.0))-(0);a=t>1.8?.7:0}
 pE.g.position.set(x,.06+.07*Math.abs(Math.sin(t*11))*a,z);pE.g.rotation.y=ry;pE.z(1,t,0);beh(pE,t,a);pE.h.rotation.set(0,0,.04*Math.sin(t*5));if(t>=1.3&&t<1.75){pE.h.rotation.set(-.05,.0,.12*Math.sin(t*9));siahni(pE,1,hl(pE,.34,.12,.2),[1,-.5,0])}
 dvere.rotation.y=-1.8*os(t,1.5,1.95);
 sm.forEach((e,i)=>{const u=(t*2+i/8)%1;e.visible=a===1;e.position.set(x-Math.sin(ry)*(.2+u*.6),.12+u*.2,z-Math.cos(ry)*(.2+u*.6));e.material.opacity=.5*(1-u)});
 srd.forEach((e,i)=>{const u=(t*.7+R(i))%1;e.position.set(-1.3+2.6*R(i+4),1+2*u,-1.3);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kE,u,[.5,11.4],[-.2,10.4],4.3,[0,1.55,0],-140);return[E,kE]},text:t=>{titul(t,['Choď, aj keď','nič nebolí'],440,108)}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.set(-.3,.14+.08*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3)),.55);dF.g.rotation.y=.2+.1*Math.sin(t*1.7);poza(dF,[.15,.5+.3*Math.sin(t*6),.6],[.5,2.15+.08*Math.sin(t*5),.1]);
 piny.forEach((g,i)=>{const z=.2+i*.18;g.scale.setScalar(Math.max(.001,pruz(t,z,.35)*(i===3?1.15+.1*Math.sin(t*6):1)))});const k=os(t,1.6,2.0);kruhF.visible=k>0;kruhS.material.opacity=.4*k;kruhF.scale.setScalar(1+.4*(1-k)+.08*Math.sin(t*5));
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kF,u,[.5,11.8],[-.3,11],2.7,[0,1.7,0],-70);return[F,kF]},text:t=>{titul(t,['Nájdi svojho','lekára'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
