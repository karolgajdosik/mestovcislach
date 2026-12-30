import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,hranol,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,regal}from'../svet-doplatky.js';
const Z='Zdroj: ŠÚKL a smernica 2002/46/ES',ZE=0x17a377,V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.55}),0,-.05,3).castShadow=false},
stena=(s,c,z=-2)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
/** Plátno ako textúra plochy. */
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
/** Dve takmer rovnaké škatuľky, líšia sa nápisom. */
krabica=typ=>{const g=new T.Group(),c=typ==='liek'?0x2f7fd6:0x2a9fc0;kus(g,kv(.94,.64,.34,.03),mat(0xfbfaf5,{roughness:.55}),0,0,0);kus(g,kv(.948,.13,.348,.012),lesk(c),0,-.22,0);
 plocha(g,.9,.45,450,225,q=>{q.fillStyle='#10262a';q.textAlign='center';q.textBaseline='middle';const r=typ==='liek'?[['LIEK',150,112]]:[['VÝŽIVOVÝ',76,68],['DOPLNOK',86,160]];for(const[s,v,y]of r){q.font=`700 ${v}px SG`;q.fillText(s,225,y)}},0,.07,.172);return g};
// A: dve podobné krabičky na pulte, zákazník sa škrabe na hlave
const A=lekaren(),kA=kam(),zA=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),a1=krabica('liek'),a2=krabica('doplnok'),ot=new T.Group(),ots=[];
zA.g.position.set(0,.14,-.82);zA.g.scale.setScalar(1.36);a1.position.set(-.7,1.44,.2);a2.position.set(.7,1.44,.2);a1.rotation.y=.14;a2.rotation.y=-.14;A.add(zA.g,a1,a2,ot);
[[0,3.12,.95],[-.78,2.6,.6],[.82,2.72,.6]].forEach(([x,y,s])=>{const g=new T.Group();plocha(g,.6,.75,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=22;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,{svieti:true});g.userData={x,y,s};g.position.set(x,y,.1);ot.add(g);ots.push(g)});
// B: pás v laboratóriu a pečiatka „povolený“
const B=izba({bg:['#08202e','#135064','#4fa0a0'],si:2.2,am:.36,hi:.6,R0:6,sl:[-6,7,7],kon:0x9fd0ff}),kB=kam(),vB=clovek({tr:0xf7fbfb,no:0x2b4a66,typ:'sedive',vl:0xc9c9ce,ok:true}),bB=krabica('liek'),pist=new T.Group(),pov=new T.Group(),valce=[],bubl=[],pasy=[],prB=[];
podlaha(B,0x5a8a92);stena(B,0x1a5a66,-2.3);
for(const x of[-1.45,1.45]){kus(B,kv(1.1,.07,.4,.02),mat(0xc9d2dc),x,2.25,-2);for(let i=0;i<3;i++){const c=[0x3df5b0,0xffc23d,0xff7a9a][(i+(x>0?1:0))%3];kus(B,new T.ConeGeometry(.14,.3,20),lesk(c),x-.32+i*.32,2.44,-2);kus(B,va(.035,.035,.14,10),mat(0xdff3ff),x-.32+i*.32,2.62,-2)}}
kus(B,kv(1,.95,.7,.05),mat(0xf2f6f8),1.25,.48,-1.2);{const m=lesk(0x27324a);kus(B,kv(.45,.08,.35,.03),m,1.3,.99,-1.15);kus(B,va(.045,.045,.55,12),m,1.42,1.28,-1.2,0,0,-.15);kus(B,va(.07,.07,.4,16),lesk(0xc9d2dc),1.26,1.52,-1.15,.2,0,.55)}
kus(B,va(.2,.23,.34,28),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.3,roughness:.05,depthWrite:false}),.9,1.12,-.95).castShadow=false;kus(B,va(.18,.21,.2,28),mat(0x35c98e),.9,1.06,-.95);for(let i=0;i<6;i++)bubl.push(kus(B,gu(.03,8),sv(0xc8ffe8),0,0,0));
vB.g.position.set(-1.05,0,-.95);vB.g.scale.setScalar(1.25);vB.g.rotation.y=.35;B.add(vB.g,bB,pist);
kus(B,kv(4.6,.2,.8,.05),mat(0x27324a),0,.86,.15);kus(B,kv(4.6,.05,.72,.02),mat(0x3a4458),0,.975,.15);for(let i=0;i<15;i++)valce.push(kus(B,va(.075,.075,.02,12),lesk(0xc9d2dc),-2.1+i*.3,.86,.56,PI/2));for(const x of[-1.5,1.5])kus(B,kv(.2,.8,.6,.04),mat(0x1d2a3a),x,.4,.15);for(let i=0;i<14;i++)pasy.push(kus(B,kv(.05,.012,.7,.004),mat(0x6a7488),0,1.003,.15));
{const m=lesk(0xaab8c8);kus(B,kv(.24,3.1,.18,.05),m,0,1.55,-.55);kus(B,kv(.95,.28,.34,.08),lesk(0x17a377),0,3.08,-.42);kus(B,kv(.2,.14,.8,.04),m,0,3.0,-.12);
 kus(pist,va(.055,.055,1.1,14),m,0,.72,0);kus(pist,kv(.7,.2,.34,.07),lesk(0xc8102e),0,.1,0);kus(pist,kv(.72,.04,.36,.015),mat(0x3a1a20),0,-.015,0)}
plocha(pov,.82,.25,520,160,q=>{q.fillStyle='#fffdf6';q.fillRect(6,6,508,148);q.strokeStyle=q.fillStyle='#0f7a56';q.lineWidth=13;q.strokeRect(11,11,498,138);q.font='700 82px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('POVOLENÝ',260,86)});pov.position.set(0,-.18,.18);pov.rotation.z=.09;bB.add(pov);
for(let i=0;i<10;i++)prB.push(svit(B,0xfff1c4,0,0,0,.2,.9));
// C: polica s potravinami, hygienik zakladá oznámenie
const C=izba({bg:['#2a2440','#6a5a70','#e0c090'],si:2.2,am:.38,hi:.65,R0:6,sl:[-5,7,7],kon:0x9fb8ff}),kC=kam(),hC=clovek({tr:0x3a6ab0,no:0x2b3550,typ:'kratke',vl:0x6a3a1a,ok:true}),bC=krabica('doplnok'),list=new T.Group(),sanon=new T.Group(),doska=new T.Group();
podlaha(C,0xa8805a);stena(C,0xd9b48a,-1.9);
{const d=mat(0xa8713f,{roughness:.7});for(const x of[-1.85,.55])kus(C,kv(.1,3.1,.6,.03),d,x,1.55,-1.45);kus(C,kv(2.4,3.1,.04,.01),mat(0x7a5030),-.65,1.55,-1.73);for(const y of[.45,1.35,2.25,3.05])kus(C,kv(2.45,.09,.66,.02),d,-.65,y,-1.42)}
{const jab=(x,y,c)=>{kus(C,gu(.17),lesk(c),x,y+.15,-1.3,0,0,0,[1,.93,1]);kus(C,va(.012,.012,.09,6),mat(0x5a3a20),x,y+.33,-1.3);kus(C,gu(.05,10),mat(0x3f8f4e),x+.05,y+.34,-1.3,0,0,.5,[1.5,.4,.8])},
 chlieb=(x,y)=>{kus(C,ka(.17,.34),mat(0xc8843a,{roughness:.85}),x,y+.18,-1.33,0,0,PI/2,[1,1,.9]);for(let i=0;i<3;i++)kus(C,ka(.018,.14),mat(0xf0c078),x-.15+i*.15,y+.335,-1.27,PI/2,0,.5)},
 mlieko=(x,y)=>{kus(C,kv(.27,.46,.25,.03),mat(0xf8fafc),x,y+.28,-1.35);kus(C,hranol(.27,.25,.12),mat(0xf8fafc),x,y+.5,-1.35,0,0,0);kus(C,kv(.275,.14,.255,.01),lesk(0x2f7fd6),x,y+.22,-1.35);kus(C,va(.04,.04,.05,10),lesk(0x2f7fd6),x,y+.63,-1.35)};
 for(const x of[-1.55,-1.2,-.85])jab(x,2.3,x<-1.3?0xd8332f:x<-1?0x8ac03a:0xe8503a);chlieb(-.3,2.3);chlieb(.22,2.3);mlieko(-1.55,1.35);mlieko(-1.2,1.35);for(const x of[.05,.33])jab(x,1.38,x<.2?0x8ac03a:0xd8332f);chlieb(-1.35,.5);for(const x of[-.7,-.35])mlieko(x,.5);jab(.1,.5,0xd8332f)}
bC.position.set(-.48,1.73,-1.2);bC.scale.setScalar(.86);C.add(bC);
hC.g.position.set(1.08,0,-.15);hC.g.scale.setScalar(1.3);hC.g.rotation.y=-.45;C.add(hC.g,list,sanon,doska);
kus(C,kv(1.5,.1,.8,.04),mat(0x8a5a34),.75,1.0,.6);for(const x of[.1,1.4])for(const z of[.3,.9])kus(C,va(.045,.045,.96,10),mat(0x5a3a22),x,.48,z);
{const m=mat(0x17a377,{roughness:.55});kus(sanon,kv(.66,.06,.46,.02),m,0,0,0);kus(sanon,kv(.66,.48,.05,.02),m,0,.23,-.22);kus(sanon,kv(.66,.34,.05,.02),m,0,.16,.22);for(const x of[-.31,.31])kus(sanon,kv(.05,.34,.46,.015),m,x,.16,0);for(let i=0;i<4;i++)kus(sanon,kv(.54,.4-.02*i,.012,.003),mat(i%2?0xfffdf4:0xf2e8d0),0,.24+.012*i,-.15+i*.05);napis(sanon,'OZNÁMENIA',0,.15,.249,.58,{v:78,f:'#fff',pomer:4.2})}
sanon.position.set(.35,1.08,.62);
kus(list,kv(.5,.62,.012,.003),mat(0xfffdf4,{roughness:.6,emissive:0x222218}));napis(list,'OZNÁMENIE',0,.23,.009,.46,{v:80,f:'#0b3a2c',pomer:4.2,sv:false});for(let i=0;i<4;i++)kus(list,kv(.36,.022,.006,.002),mat(0x8b98a6),0,.09-i*.085,.008);
// D: nálepku „lieči“ strhne pinzeta
const D=izba({bg:['#1c0c2e','#4a2458','#8a4a6a'],si:2.3,am:.32,hi:.55,R0:5,sl:[-6,6,7],kon:0xff9fd0}),kD=kam(),bD=krabica('doplnok'),nal=new T.Group(),pin=new T.Group(),lesky=[];
podlaha(D,0x5a3a6a);stena(D,0x341848,-2.2);kus(D,va(1.3,1.4,.1,56),lesk(0xf7faf6),0,.92,0);kus(D,va(.16,.22,.9,24),mat(0x8a5f9a),0,.46,0);kus(D,va(.6,.7,.08,40),mat(0x8a5f9a),0,.05,0);
for(const x of[-1.55,1.55]){kus(D,va(.04,.04,2.8,10),mat(0x2a1a3a),x,1.4,-1.7);kus(D,gu(.2),sv(0xffd9a0),x,2.9,-1.7);svit(D,0xffc070,x,2.9,-1.5,2,.45)}
bD.position.set(0,1.79,0);bD.scale.setScalar(2.05);D.add(bD,nal,pin);for(let i=0;i<16;i++)lesky.push(svit(D,[0xff9fd0,0xffd23e][i%2],0,0,-1.4,.14,.8));
plocha(nal,.9,.55,450,275,q=>{q.fillStyle='#ffd23e';q.beginPath();q.roundRect(5,5,440,265,60);q.fill();q.strokeStyle='#c8102e';q.lineWidth=16;q.beginPath();q.roundRect(20,20,410,235,48);q.stroke();q.fillStyle='#a00c24';q.font='700 140px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('LIEČI',225,145)},0,0,0,{svieti:true});
{const m=lesk(0xd9e0e8),k=mat(0xf0b98f,{roughness:.55});for(const s of[-1,1])kus(pin,kv(.62,.05,.035,.012),m,.31,s*.05,0,0,0,s*.11);kus(pin,kv(.09,.17,.05,.02),m,.63,0,0);kus(pin,gu(.14,18),k,.56,-.04,-.05,0,0,0,[1.1,.95,.8]);kus(pin,ka(.042,.16),k,.45,.1,.02,0,0,PI/2-.2);kus(pin,ka(.045,.16),k,.45,-.12,.05,0,0,PI/2+.15);kus(pin,va(.1,.11,.24,18),k,.76,-.1,-.05,0,0,PI/2-.25);kus(pin,va(.14,.19,1.6,20),mat(0x3f8fe0,{roughness:.9}),1.6,-.32,-.05,0,0,PI/2-.25)}
// E: lupa nájde nápis „výživový doplnok“
const E=izba({bg:['#0a2a2a','#1d6a60','#b8e0c0'],si:2.2,am:.34,hi:.6,R0:5,sl:[-6,6,7],kon:0xffd9a0}),kE=kam(),lupa=new T.Group(),EW=2.3,EH=2.1;
const obal=(q,zv)=>{q.fillStyle='#fdfcf6';q.fillRect(0,0,920,840);q.fillStyle='#17a377';q.fillRect(0,0,920,130);q.fillStyle='#fff';for(const[x,y,w,h]of[[70,50,90,30],[100,20,30,90]])q.fillRect(x,y,w,h);
 for(const[x,c]of[[300,'#e8503a'],[460,'#8ac03a'],[620,'#f2a32c']]){q.fillStyle=c;q.beginPath();q.arc(x,290,66,0,7);q.fill();q.fillStyle='#3f8f4e';q.beginPath();q.ellipse(x+26,218,34,15,-.5,0,7);q.fill()}
 q.fillStyle='#c6ced4';for(const[y,w]of[[420,620],[470,500],[730,560],[775,380]])q.fillRect((920-w)/2,y,w,18);
 if(zv>0){q.fillStyle='#ffe14a';q.fillRect(150,540,620*zv,145)}q.fillStyle='#10262a';q.font='700 66px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('výživový doplnok',460,615)};
const platno=()=>{const k=document.createElement('canvas');k.width=920;k.height=840;const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{t,c:k.getContext('2d')}},pE=platno(),pL=platno();
podlaha(E,0x6a9a88);stena(E,0x2a7a6c,-2);for(let i=-7;i<8;i++)for(let j=0;j<9;j++)kus(E,kv(.46,.46,.02,.01),mat((i+j)%2?0x2f8676:0x26705f),i*.5,.3+j*.5,-1.88);
kus(E,kv(4,.14,1.4,.04),mat(0xd9a867),0,.6,0);for(const x of[-1.7,1.7])kus(E,va(.07,.07,.55,12),mat(0x8a5f3a),x,.28,0);
kus(E,kv(EW+.06,EH+.06,.6,.07),mat(0x17a377,{roughness:.6}),0,.67+EH/2+.03,-.1);
{const e=kus(E,new T.PlaneGeometry(EW,EH),new T.MeshBasicMaterial({map:pE.t,toneMapped:false,color:0xe4e4e4}),0,.7+EH/2,.204);e.castShadow=false}
{const R0=.6,m=lesk(0x1c2230),k=mat(0xf0b98f,{roughness:.55});const sk=new T.Mesh(new T.CircleGeometry(R0,48),new T.MeshBasicMaterial({map:pL.t,toneMapped:false}));lupa.add(sk);kus(lupa,new T.TorusGeometry(R0+.02,.065,18,56),m,0,0,.01);kus(lupa,kv(.3,.03,.01,.004),sv(0xffffff),-.24,.36,.03,0,0,.62);
 const d=new T.Group();d.rotation.z=.6;kus(d,va(.085,.095,.62,20),mat(0x8a5a34),0,-.98,0);kus(d,va(.09,.09,.08,20),lesk(0xc9d2dc),0,-.69,0);kus(d,kv(.26,.34,.24,.1),k,.06,-1.08,-.02);for(let i=0;i<4;i++)kus(d,ka(.05,.14),k,-.01,-.95-i*.095,.11,0,0,PI/2);kus(d,ka(.06,.14),k,.02,-.88,.02,0,0,.9);kus(d,va(.14,.15,.16,24),k,.07,-1.32,-.02);kus(d,va(.19,.23,1.8,24),mat(0x7a5ac8,{roughness:.9}),.07,-2.26,-.02);lupa.add(d);E.add(lupa)}
// F: zákazník ukazuje lekárnikovi obe krabičky
const F=lekaren(),kF=kam(),lF=clovek({tr:0xf7fbfb,no:0x3f8f8a,typ:'dlhe',vl:0x1f140e,ko:0xe8ad84}),zF=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),f1=krabica('liek'),f2=krabica('doplnok'),ok=new T.Group();
kus(lF.te,kv(.05,.17,.02,.006),lesk(ZE),.12,.4,.195);kus(lF.te,kv(.17,.05,.02,.006),lesk(ZE),.12,.4,.195);
lF.g.position.set(-1.02,0,-.72);lF.g.scale.setScalar(1.3);lF.g.rotation.y=.55;zF.g.position.set(.92,0,.98);zF.g.scale.setScalar(1.24);zF.g.rotation.y=-.95;F.add(lF.g,zF.g,f1,f2);f1.scale.setScalar(.66);f2.scale.setScalar(.66);
// G: Dopi pri regáli s liekmi
const G=izba({bg:['#0c1c40','#1f4a70','#6ab0a8'],si:2.4,am:.38,hi:.6,R0:6,sl:[-6,7,8],kon:0x6fffd0}),kG=kam(),dG=kapsula(),rg=regal(6,4),tel=new T.Group(),hv=[];
podlaha(G,0x4a6a80);stena(G,0x1d3a5c,-2.2);rg.g.position.set(0,.45,-1.5);G.add(rg.g);kus(G,va(1.05,1.15,.16,48),lesk(0xf7faf6),0,.08,.6);kus(G,new T.TorusGeometry(1.1,.025,8,56),sv(0x3df5b0),0,.1,.6,PI/2);
dG.g.position.set(.05,.16,.6);dG.g.scale.setScalar(1.08);G.add(dG.g,tel);kus(tel,kv(.34,.62,.06,.04),lesk(0x1c2230));plocha(tel,.29,.54,290,540,q=>{q.fillStyle='#eafff5';q.fillRect(0,0,290,540);q.fillStyle='#17a377';q.fillRect(0,0,290,80);for(let i=0;i<4;i++){const y=110+i*105;q.fillStyle='#fff';q.fillRect(16,y,258,86);q.fillStyle='#3df5b0';q.beginPath();q.arc(62,y+43,24,0,7);q.fill();q.fillStyle='#9fb4ac';q.fillRect(106,y+22,140,14);q.fillRect(106,y+52,100,12)}},0,0,.034,{svieti:true});
for(let i=0;i<10;i++)hv.push(svit(G,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
const kruz=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy);
film('doplatky',[
{kres:(t,d)=>{zA.z(-.4,t,0);zA.h.rotation.set(.1,.3*Math.sin(t*1.5),.09*Math.sin(t*1.1)+.06);poza(zA,[0,0],[0,0]);
 siahni(zA,1,hl(zA,.3+.03*Math.sin(t*12),.19+.035*Math.cos(t*12),.14),[1,-.4,.1]);siahni(zA,0,V3(-.5,1.17,-.42),[-1,0,-.3]);
 a1.position.y=1.44+.02*Math.max(0,Math.sin(t*3));a2.position.y=1.44+.02*Math.max(0,Math.sin(t*3+PI));
 ots.forEach((g,i)=>{const{x,y,s}=g.userData,z=i*.3;g.scale.setScalar(Math.max(.001,s*pruz(t,z-.2,.4)));g.position.y=y+.07*Math.sin(t*2.6+i*2);g.rotation.z=.12*Math.sin(t*2+i)});
 const u=t/d;kruz(kA,u,[-.6,10.6],[.35,9.7],2.7,[0,1.85,0],-140);return[A,kA]},text:t=>titul(t+1,['Liek či','doplnok?'],440,112)},
{veta:1,kres:(t,d)=>{const x=mix(-1.7,0,os(t,-.3,1.7))+mix(0,1.3,os(t,3.1,d+.3));bB.position.set(x,1.35,.15);const posun=x+t*0;
 pasy.forEach((p,i)=>p.position.x=-2.1+((i*.3+posun)%4.2+4.2)%4.2);valce.forEach(v=>v.rotation.y=-posun*5);
 const dole=os(t,2.1,2.5),hore=os(t,2.75,3.1);pist.position.set(0,mix(2.35,1.7,dole)+.65*hore,.15);pov.visible=t>2.52;
 prB.forEach((e,i)=>{const u=(t-2.5)/.6;e.visible=u>0&&u<1;const a=i*2*PI/10;e.position.set(Math.cos(a)*(.4+.55*u),1.6+Math.sin(a)*(.2+.4*u),.5);e.material.opacity=1-u});
 bubl.forEach((b,i)=>{const u=(t*.6+R(i))%1;b.position.set(.9+.13*Math.sin(i*2.4),.98+u*.17,-.76)});
 vB.z(t>2.6?1:.3,t,0);vB.h.rotation.set(.12,.15+.15*os(t,1,2),.04*Math.sin(t*2));poza(vB,[0,0],[.3,.3,.4]);siahni(vB,0,V3(-1.5,1.35,-.45),[-1,-.5,-.3]);siahni(vB,1,V3(-.6,1.55+.06*Math.sin(t*3),-.4),[1,-1,0]);
 const u=t/d;kruz(kB,u,[.7,10.8],[-.5,10],2.9,[0,1.8,0],-140);return[B,kB]},text:t=>{titul(t,['Liek: skúšky','a povolenie'],440,100);zdroj(Z)}},
{veta:2,kres:(t,d)=>{bC.rotation.y=.12*Math.sin(t*1.4);const k=os(t,2.4,3.3),m=os(t,3.3,3.9);
 const P=V3(mix(.4,.35,k),mix(1.6,1.82,Math.sin(PI*k*.5)),mix(.6,.57,k));if(m>0)P.y=mix(1.82,1.42,m);list.position.copy(P);list.rotation.set(0,-.2*(1-k),.05*Math.sin(t*2)*(1-k));
 hC.z(t>3.6?1:.4,t,0);hC.h.rotation.set(.04+.22*os(t,2.4,3.0),-.25*os(t,0,.5)*(1-os(t,1.8,2.4))+.02*Math.sin(t*2),.03*Math.sin(t*1.7));poza(hC,[0,0],[0,0]);
 const r=os(t,3.9,4.4);siahni(hC,0,P.clone().add(V3(.27,.02,-.02)).lerp(V3(.72,1.3,.45),r),[-.4,-1,.2]);siahni(hC,1,V3(1.55,1.35,.25),[1,-.5,-.3]);
 const u=t/d;kruz(kC,u,[-.7,10.8],[.4,9.9],2.7,[0,1.75,0],-140);return[C,kC]},text:t=>{titul(t,['Doplnok je','potravina'],440,112);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const s=pruz(t,.15,.4),o=os(t,1.75,2.7);nal.visible=t>.15;nal.scale.setScalar(Math.max(.001,s));
 const zac=V3(.25,2.12,.47),P=zac.clone().add(V3(1.0*o,.95*o,.45*o));nal.position.copy(P);nal.rotation.set(-.5*o,.55*o*(1-o)*2,.13-.5*o);
 const pr=os(t,.8,1.6),roh=V3(.36,-.12,.02).applyEuler(nal.rotation).add(P);pin.position.set(mix(2.4,roh.x,pr),mix(1.3,roh.y,pr),mix(1.0,roh.z,pr));pin.rotation.z=.06*Math.sin(t*9)*(o>0&&o<1?1:0)-.05;
 bD.rotation.y=.04*Math.sin(t*1.6);lesky.forEach((e,i)=>{const u=(t*.12+R(i))%1;e.position.set(-2.2+4.4*R(i+9),.8+3*u,-1.4);e.material.opacity=.7*Math.sin(PI*u)});
 const u=t/d;kruz(kD,u,[-.5,10.6],[.4,10],2.6,[0,1.8,0],-140);return[D,kD]},text:t=>{titul(t,['Nesmie tvrdiť,','že lieči'],440,104);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const k=os(t,.2,2.2),cy=.7+EH/2;
 const lx=mix(.75,-.42,k)+.62*os(t,2.2,2.8)+.62*os(t,3.2,3.9),ly=mix(2.55,cy-(615/840-.5)*EH,os(t,.4,1.8))+.015*Math.sin(t*5)+1.05*os(t,3.2,3.9),zv=os(t,2.3,2.9);
 obal(pE.c,zv);pE.t.needsUpdate=true;
 const q=pL.c,z=1.45,u0=(lx/EW+.5)*920,v0=(.5-(ly-cy)/EH)*840,rx=.6/EW*920,ry=.6/EH*840;q.save();q.clearRect(0,0,920,840);q.fillStyle='#17a377';q.fillRect(0,0,920,840);q.scale(920/(2*rx/z),840/(2*ry/z));q.translate(-(u0-rx/z),-(v0-ry/z));obal(q,zv);q.restore();pL.t.needsUpdate=true;
 lupa.position.set(lx,ly,.78);
 const u=t/d;kruz(kE,u,[-.45,10.4],[.35,9.8],2.5,[0,1.8,0],-140);return[E,kE]},text:t=>{titul(t,['Hľadaj nápis','na obale'],440,104);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const k=os(t,-.2,.7),P1=V3(-.45,1.33,.3),P2=V3(mix(.34,.2,k),1.33,mix(.2,.42,k));f1.position.copy(P1);f2.position.copy(P2);f1.rotation.set(0,.22,0);f2.rotation.set(0,-.12,0);
 zF.z(.3,t,0);zF.h.rotation.set(-.02,.3+.1*Math.sin(t*2),.04*Math.sin(t*2.5));poza(zF,[0,0],[0,0]);siahni(zF,0,P2.clone().add(V3(.3,.14,.08)),[-.4,-1,.3]);siahni(zF,1,V3(1.15,1.35+.1*Math.sin(t*4),.7),[1,-1,0]);
 lF.z(1,t,1);lF.h.rotation.set(.1+.07*Math.sin(t*5)*os(t,1.6,2),.1,.03*Math.sin(t*2));poza(lF,[0,0],[0,0]);siahni(lF,1,V3(-.62,1.55+.05*Math.sin(t*4),-.15),[1,-.8,0]);siahni(lF,0,V3(-1.35,1.2,-.2),[-1,-.4,-.3]);
 const u=t/d;kruz(kF,u,[-.3,10.4],[.3,9.8],2.8,[0,1.75,0],-140);return[F,kF]},text:t=>titul(t,['Povedz to','lekárnikovi'],440,108)},
{veta:6,kres:(t,d)=>{dG.z(t);dG.g.position.y=.16+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.rotation.y=.15*Math.sin(t*1.7);poza(dG,[.7,.7,.6],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dG,0);tel.position.set(h.x-.03,h.y+.26,h.z+.08);tel.rotation.set(0,.2+.12*Math.sin(t*2),.1+.05*Math.sin(t*3));
 rg.zap(i=>{const k=os(t,.4+((i*7)%24)*.07,.7+((i*7)%24)*.07),ano=(i*5)%7<3;return[ano?k:0,ano?0x3df5b0:undefined,ano?0:.55*os(t,1.5,2.5)]});
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;kruz(kG,u,[-.6,12],[.6,11.2],2.7,[0,1.75,0],80);return[G,kG]},text:t=>{titul(t,['Hradené lieky?','Nájdeš tu'],440,100);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
