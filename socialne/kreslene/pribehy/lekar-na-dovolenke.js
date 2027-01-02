import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,dom,strom,smrek,lampa,plot,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz,skatulka,spendlik}from'../svet-doplatky.js';
const V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
/** Ruka i postavy p siahne dlaňou na bod vo svete; pol = kam uhne lakeť. */
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.6}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
/** Prekresľovaná plocha. */
ziva=(g,w,h,pw,ph,x=0,y=0,z=0)=>{const k=document.createElement('canvas');k.width=pw;k.height=ph;const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,color:0xeeeeee}),x,y,z);m.castShadow=m.receiveShadow=false;const q=k.getContext('2d');return{m,kresli:f=>{q.clearRect(0,0,pw,ph);f(q);t.needsUpdate=true}}},
txt=(q,s,x,y,v,f='#14305c',al='center')=>{q.font=`700 ${v}px SG`;q.textAlign=al;q.textBaseline='middle';q.fillStyle=f;q.fillText(s,x,y)},
obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()},
cam=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
hlas=(t)=>zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6)),
kvet=(s,x,z)=>{kus(s,va(.2,.15,.4,24),mat(0xc8643a),x,.2,z);for(let i=0;i<10;i++)kus(s,gu(.15,12),mat([0x3f8a48,0x67b04c][i%2]),x+.15*Math.cos(i*2.4),.55+.08*i,z+.11*Math.sin(i*2.4),0,0,i,[.55,1.5,.4])},
lupaG=()=>{const g=new T.Group();kus(g,new T.TorusGeometry(.25,.05,14,40),lesk(0x27324a),0,.46,0);kus(g,new T.CircleGeometry(.23,32),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.28,roughness:.05,side:T.DoubleSide,depthWrite:false}),0,.46,0).castShadow=false;kus(g,va(.04,.048,.36,12),mat(0x8a5a34),0,.06,0);return g},
pacient=(o={})=>clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b,...o}),
chod=(p,t,a=1)=>{p.nohy.forEach((n,i)=>n.rotation.x=Math.sin(t*8+i*PI)*.5*a);p.g.position.y+=.035*Math.abs(Math.sin(t*8))*a},
karta=()=>{const g=new T.Group();kus(g,kv(.62,.42,.04,.015),mat(0x2f7fd6));plocha(g,.58,.38,580,380,q=>{obd(q,0,0,580,380,30,'#e8f4ff');obd(q,0,0,580,110,30,'#2f7fd6');txt(q,'PREUKAZ',290,60,78,'#fff');txt(q,'POISTENCA',290,190,76);obd(q,50,260,120,80,14,'#f0bf45');obd(q,200,272,320,18,9,'#9fb4cc');obd(q,200,312,240,18,9,'#9fb4cc')},0,0,.025,{svieti:true});return g},
zoznam=()=>{const g=new T.Group();kus(g,kv(.46,.62,.03,.01),mat(0xfffdf4));plocha(g,.44,.6,440,600,q=>{obd(q,0,0,440,600,16,'#fffdf4');txt(q,'MOJE',220,70,84,'#14584c');txt(q,'LIEKY',220,160,84,'#14584c');for(let i=0;i<5;i++){obd(q,50,250+i*66,36,36,8,'#17a377');obd(q,110,258+i*66,i%2?200:270,20,10,'#8b98a6')}},0,0,.018,{svieti:true});return g};
const Z='Zdroj: zákon č. 578/2004 Z. z., § 79';
const kufor=()=>{const g=new T.Group(),m=lesk(0xf2a33d),k=mat(0x27324a);kus(g,kv(.56,.72,.28,.08),m,0,.46,0);for(const x of[-.14,.14])kus(g,kv(.05,.74,.3,.015),mat(0xc0702a),x,.46,0);for(const x of[-.2,.2])kus(g,va(.055,.055,.06,16),k,x,.06,.05,0,0,PI/2);for(const x of[-.11,.11])kus(g,va(.018,.018,.28,8),lesk(0xc9d2dc),x,.94,0);kus(g,ka(.035,.22),k,0,1.08,0,0,0,PI/2);kus(g,gu(.07),sv(0x6fd0ff),.08,.5,.15,0,0,0,[1,1,.15]);return g},
klobukS=p=>{const m=mat(0xf4dfa0,{roughness:1});kus(p.h,va(.5,.5,.03,40),m,0,.25,-.02,-.12);kus(p.h,va(.25,.31,.22,32),m,0,.36,-.05,-.12);kus(p.h,va(.315,.32,.07,32),mat(0xe0663f),0,.29,-.04,-.12);return p},
zastupca=()=>lekarka({typ:'kratke',vl:0x1f140e,ko:0xd9a074,ok:false,tr:0xf7fbfb,no:0x2f4a7a}),
/** Dvere ambulancie so stredom v x, kľučka vľavo. */
dvere=(s,x,z,c)=>{kus(s,kv(1.75,3.12,.12,.03),mat(0xfaf4e8),x,1.55,z);kus(s,kv(1.54,3,.12,.03),mat(c,{roughness:.6}),x,1.49,z+.06);kus(s,gu(.085),lesk(0xe8c25a),x-.56,1.26,z+.17);kus(s,kv(.05,.14,.03,.01),mat(0x6a5020),x-.56,1.06,z+.13);napis(s,'AMBULANCIA',x,3.34,z+.1,1.45,{v:80,f:'#fff',bg:'#14584c',pomer:5})},
oznam=(g,w,h,f,x,y,z)=>{kus(g,kv(w+.07,h+.07,.04,.015),mat(0x27324a),x,y,z);const p=ziva(g,w,h,Math.round(w*500),Math.round(h*500),x,y,z+.03);p.kresli(q=>f(q,w*500,h*500));for(const a of[-1,1])kus(g,gu(.045),lesk(0xd8152f),x+a*(w/2-.07),y+h/2-.07,z+.06);return p},
zastupOznam=(q,W,H)=>{obd(q,0,0,W,H,24,'#fffdf4');obd(q,0,0,W,H*.34,24,'#17a377');txt(q,'DOVOLENKA',W/2,H*.18,H*.15,'#fff');txt(q,'Zastupuje:',W/2,H*.48,H*.12,'#14305c');txt(q,'meno lekára',W/2,H*.66,H*.15,'#c8303a');txt(q,'príklad',W/2,H*.87,H*.09,'#7a8a96')},
chodba=(bg,st,pod)=>{const s=izba({bg,si:2.1,am:.36,hi:.58,R0:6,kon:0x9fd0ff,sl:[-5,7,7]});podlaha(s,pod);stena(s,st,-1.45);for(let i=-8;i<9;i++)kus(s,kv(.4,.02,.35,.006),mat(0xffffff),i*.5,.012,-1.1);return s},
lampy=s=>{for(const x of[-1.8,1.8]){kus(s,va(.012,.012,1.5,6),mat(0x24313a),x,4.6,-.4);kus(s,new T.ConeGeometry(.3,.28,28,1,true),lesk(0x35c98e),x,3.75,-.4);kus(s,gu(.1),sv(0xfff0c4),x,3.65,-.4);svit(s,0xffd98a,x,3.6,-.3,1.7,.35)}},
rameno=(p,i,a,b,l)=>siahni(p,i,V3(a,b,l));
// A: zamknuté dvere, lekárka odchádza s kufrom
const A=chodba(['#22305a','#5a6a9a','#c8a0a0'],0x7a8ab8,0x8a7a72),kA=kam(),pA=pacient(),lA=klobukS(lekarka()),ku=kufor(),zA=[];
dvere(A,-.3,-1.35,0x9c6f42);oznam(A,.9,.7,(q,W,H)=>{obd(q,0,0,W,H,20,'#fff3c8');txt(q,'DOVOLENKA',W/2,H*.4,H*.2,'#c8303a');txt(q,'zatvorené',W/2,H*.72,H*.17,'#14305c')},-.22,2.15,-1.2);lampy(A);kvet(A,1.72,-1.1);
kus(A,kv(.7,.08,.4,.03),mat(0xd9a867),-1.75,.6,-1.15);for(const x of[-2,-1.5])kus(A,va(.03,.03,.56,8),mat(0x8a5f3a),x,.28,-1.15);
pA.g.position.set(-1.33,0,-.95);pA.g.scale.setScalar(1.12);lA.g.scale.setScalar(1.08);A.add(pA.g,lA.g,ku);
// B: odovzdanie zástupu
const B=izba({bg:['#0f3a40','#2a7f7a','#a8e0cc'],si:2.1,am:.36,hi:.55,R0:6,kon:0x9ff0d8}),kB=kam(),pB=pacient(),lB=klobukS(lekarka()),dB=zastupca(),kuB=kufor(),isk=[],klud=new T.Group();
podlaha(B,0x9fbab0);stena(B,0x2a7f7a,-1.5);kriz(B,-1.15,2.95,-1.35,.34);napis(B,'ZÁSTUP',.6,3.05,-1.38,1.35,{v:90,f:'#fff',bg:'#14584c',pomer:4});
for(const y of[1.55,2.0]){kus(B,kv(.95,.06,.3,.02),mat(0xd9a867),-1.25,y,-1.25);for(let i=0;i<4;i++)kus(B,va(.07,.07,.2,14),lesk([0xf6f6f2,0xffc23d,0x3aa7e8,0x35c98e][(i+(y>1.7?1:0))%4]),-1.57+i*.22,y+.13,-1.23)}
pB.g.position.set(-1.2,0,.35);pB.g.scale.setScalar(1.0);pB.g.rotation.y=.5;lB.g.position.set(-.05,0,-.1);lB.g.scale.setScalar(1.14);lB.g.rotation.y=.55;dB.g.position.set(1.08,0,-.1);dB.g.scale.setScalar(1.18);dB.g.rotation.y=-.55;kuB.position.set(-.62,0,-.75);B.add(pB.g,lB.g,dB.g,kuB);kvet(B,1.75,-1);
for(let i=0;i<10;i++)isk.push(svit(B,0xffd23e,0,0,0,.18,.9));
// C: lekárka pripína oznam na viditeľné miesto
const C=chodba(['#241a40','#5a4a80','#d8a0a0'],0x5a4a88,0x8a6a80),kC=kam(),lC=lekarka(),pripis=new T.Group(),spC=[];
dvere(C,.35,-1.35,0x14705a);const ozC=new T.Group();oznam(ozC,1.3,1.05,zastupOznam,0,0,0);ozC.position.set(.35,2.22,-1.17);C.add(ozC);lampy(C);
lC.g.position.set(-.95,0,-.35);lC.g.scale.setScalar(1.14);lC.g.rotation.y=.55;C.add(lC.g);kvet(C,1.75,-1);
for(let i=0;i<14;i++)spC.push(svit(C,0xffd23e,0,0,0,.18,.9));
// D: Dopi a pacient čítajú oznam na dverách
const D=chodba(['#0a1830','#1c3a5a','#3f6a80'],0x2c5a72,0x54687a),kD=kam(),dD=kapsula(),pD=pacient(),lp=lupaG();
dvere(D,0,-1.35,0x9c6f42);oznam(D,1.35,1.08,zastupOznam,0,2.3,-1.17);lampy(D);kvet(D,-1.75,-1);
const ziD=svit(D,0xfff1c4,0,2.3,-1,2.8,.2);
dD.g.position.set(-.82,0,-.15);dD.g.scale.setScalar(.86);dD.g.rotation.y=.5;pD.g.position.set(.88,0,-.35);pD.g.scale.setScalar(1.08);pD.g.rotation.y=-.55;D.add(dD.g,pD.g,lp);
// E1: cesta k zastupujúcemu lekárovi
const E=svet({sl:[-6,8,8],si:2.5,n:['#3a5aa0','#9ab0d8','#ffd0a0'],hm:0xd8b8a0}),kE=kam(),pE=pacient(),tE=new T.Group();
chodnik(E,.8,2.4);trava(E,800,-6,6,-8,-.6);dom(E,-2.7,-3.4,.3,0xf2a0a0,0x8a3b2d,.55);strom(E,-.8,-3.8,1,1);strom(E,3.4,-3,1.1,2);lampa(E,-1.5,-.4);E.children.at(-1).scale.setScalar(.65);plot(E,-5,-.2,-1.7);
kus(E,kv(2,2.15,1,.05),mat(0xf6e6c4,{roughness:.95}),1.35,1.07,-2);kus(E,kv(2.15,.17,1.15,.04),mat(0x14584c),1.35,2.2,-2);kus(E,kv(.72,1.45,.05,.02),sv(0xffe2a0),1.35,.73,-1.49);kriz(E,1.35,1.82,-1.45,.24);
{kus(E,va(.05,.06,2.5,12),mat(0x6b4630),.62,1.25,-.35);const b=new T.Group();kus(b,kv(1.62,.72,.08,.05),mat(0x27324a),0,0,-.05);const c=ziva(b,1.54,.64,770,320,0,0,0);c.kresli(q=>{obd(q,0,0,770,320,30,'#fffdf6');txt(q,'Zastupujúci',385,80,92,'#14584c');txt(q,'lekár',385,176,92,'#14584c');q.fillStyle='#17a377';q.fillRect(220,248,270,28);q.beginPath();q.moveTo(480,226);q.lineTo(560,262);q.lineTo(480,298);q.fill()});b.position.set(.62,2.7,-.32);E.add(b)}
E.add(pE.g);pE.g.scale.setScalar(1.14);
// E2: preukaz a zoznam liekov v ruke
const F=izba({bg:['#3a2416','#8a5a34','#e8b878'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9ff0d8}),kF=kam(),pF=pacient(),dF=zastupca(),kt=karta(),zz=zoznam();
podlaha(F,0x9a7a5a);stena(F,0x2f8f88,-1.8);kriz(F,1.05,3.05,-1.65,.32);
kus(F,kv(1.5,1,.7,.06),mat(0xf7faf6),1.15,.5,-.75);kus(F,kv(1.65,.09,.85,.03),mat(0xd9a867),1.15,1.04,-.75);kus(F,kv(1.52,.05,.02,.008),sv(0x3df5b0),1.15,.75,-.39);
pF.g.position.set(-.35,0,.3);pF.g.scale.setScalar(1.24);pF.g.rotation.y=.08;dF.g.position.set(1.1,0,-1.3);dF.g.scale.setScalar(1.16);dF.g.rotation.y=-.35;F.add(pF.g,dF.g,kt,zz);kvet(F,-1.75,-1.1);
// G: kapsula na ulici
const G=svet({sl:[-6,8,8],si:2.6,n:['#18265a','#6a5a96','#f0a882']}),kG=kam(),dG=kapsula(),lG=lupaG();
chodnik(G,.5,3.6);trava(G,500,-6,6,-7,-2);
kus(G,kv(2.8,2.4,1.4,.06),mat(0xf6e6c4,{roughness:.95}),.6,1.2,-2.9);kus(G,kv(3,.2,1.55,.05),mat(0x7d3527),.6,2.46,-2.9);napis(G,'AMBULANCIA',.6,2.05,-2.18,2,{v:80,f:'#fff',bg:'#17a377',pomer:5});okno(G,1.35,1.05,-2.16,0,.85);kus(G,kv(.85,1.6,.08,.03),mat(0x0f5f4a),.05,.8,-2.18);
dom(G,-2.6,-4,.3,0x9fd0c0,0x3a5a78,.55);strom(G,-2.3,-2.8,1,1);strom(G,3,-3.4,1.2,2);lampa(G,-1.9,-.9);plot(G,-4,-1.2,-2.2);
dG.g.position.set(.05,.06,.6);dG.g.scale.setScalar(1.05);G.add(dG.g,lG);
film('doplatky',[
{kres:(t,d)=>{const u=t/d,tr=t>.25&&t<1.6?Math.sin(t*26):0;pA.z(t>1.8?-.9:-.2,t,0);pA.g.rotation.y=1.15-.85*os(t,1.8,2.4);pA.h.rotation.set(.05,-.45+1.05*os(t,1.8,2.4),.03*Math.sin(t*2));poza(pA,[0,0],[0,0]);
 const h=os(t,1.8,2.4);siahni(pA,0,V3(-.9+.025*tr,1.26,-1.1).lerp(V3(-1.55,.95,-.7),h),[-.3,-1,.3]);if(h>.5)siahni(pA,1,V3(-1.0,.95,-.8),[1,-.4,-.3]);
 const w=os(t,.6,d),x=mix(.85,1.25,w),z=mix(.1,.55,w),ide=w>0&&w<1?1:0;lA.g.position.set(x,0,z);lA.g.rotation.y=.35-.5*Math.sin(PI*os(t,1.6,3));lA.z(1,t,1);lA.h.rotation.set(-.04,-.2,.05*Math.sin(t*3));poza(lA,[0,0],[0,0]);chod(lA,t,.6*ide);
 ku.position.set(x-.5,0,z-.12);ku.rotation.z=.04*Math.sin(t*8)*ide;siahni(lA,0,V3(x-.45,1.04,z-.1),[-1,-.3,-.3]);siahni(lA,1,V3(x+.52+.12*Math.sin(t*8),1.75,z+.15),[1,-.5,0]);
 cam(kA,u,[.35,11.4],[-.15,10.3],2.6,[0,1.75,0],-150);return[A,kA]},text:t=>titul(t+1,['Zamknuté.','Má dovolenku'],440,108)},
{veta:1,kres:(t,d)=>{const u=t/d,k=os(t,d*.35,d*.35+.6),sh=Math.sin(t*9)*.035*os(t,d*.35+.6,d*.35+.8);lB.z(1,t,0);dB.z(1,t,1);pB.z(k>.5?1:-.4,t,2);
 lB.h.rotation.set(-.02,.05,.04*Math.sin(t*2));dB.h.rotation.set(.02+.1*Math.max(0,Math.sin(t*6))*os(t,d*.6,d*.6+.3),-.05,-.03*Math.sin(t*2.3));pB.h.rotation.set(-.1,.25,.05*Math.sin(t*2));
 const H=V3(.52,1.38+sh,.32);poza(lB,[0,0],[0,0]);poza(dB,[0,0],[0,0]);poza(pB,[.1,.15,.2],[.1,.15,.2]);
 siahni(lB,1,V3(.35,1.0,.3).lerp(H,k),[1,-.7,0]);siahni(lB,0,V3(-.55,1.05,.15),[-1,-.4,-.3]);siahni(dB,0,V3(.75,1.0,.3).lerp(H.clone().add(V3(.02,0,.02)),k),[-1,-.7,0]);siahni(dB,1,V3(1.55,1.1,.1),[1,-.4,-.3]);
 isk.forEach((e,i)=>{const q=(t-d*.35-.6)/.7;e.visible=q>0&&q<1;const a=i*2*PI/10;e.position.set(H.x+Math.cos(a)*(.15+.4*q),H.y+Math.sin(a)*(.15+.4*q),.6);e.material.opacity=1-q});
 cam(kB,u,[-.4,11.2],[.35,10.4],2.7,[0,1.75,0],-140);return[B,kB]},text:t=>{titul(t,['Zástup','musí byť'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,k=os(t,.15,1.0);ozC.position.set(mix(-.05,.35,k),mix(1.75,2.22,k),-1.17+.25*Math.sin(PI*k));ozC.rotation.z=.12*(1-k);
 lC.z(.8,t,0);lC.h.rotation.set(-.1*(1-os(t,1.4,1.8)),.35-.4*os(t,1.4,1.8),.04*Math.sin(t*2));poza(lC,[0,0],[0,0]);const P=V3(ozC.position.x-.62,ozC.position.y-.38,-1.08),o=os(t,1.4,1.9);siahni(lC,1,P.clone().lerp(V3(-.4,1.6,-.6),o),[.5,-1,.2]);siahni(lC,0,V3(-1.5,1.0,-.1),[-1,-.4,-.3]);
 spC.forEach((e,i)=>{const q=(t-1.2+0*i)%1.6/1.6,a=i*2*PI/14;e.visible=t>1.2;e.position.set(.35+Math.cos(a)*(.8+.15*q),2.22+Math.sin(a)*(.68+.15*q),-1.0);e.material.opacity=.9*Math.sin(PI*clamp(q))});
 cam(kC,u,[-.35,11],[.3,10.2],2.6,[0,1.8,0],-150);return[C,kC]},text:t=>{titul(t,['Na viditeľnom','mieste'],440,108);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d;dD.z(t);pD.z(t>1.2?1:.2,t,1);pD.h.rotation.set(-.14,-.15+.05*Math.sin(t*2),.05*Math.sin(t*2.2));
 poza(dD,[.4,.5,.3],[1.7,.25+.12*Math.sin(t*2.4),.5]);const h=ruk(dD,1);lp.position.set(h.x,h.y,h.z+.04);lp.rotation.z=-.3+.2*Math.sin(t*2.4);
 poza(pD,[0,0],[0,0]);siahni(pD,0,V3(.52,1.85+.04*Math.sin(t*4),-.75),[-.5,-1,.2]);siahni(pD,1,V3(1.35,1.0,-.15),[1,-.4,-.3]);ziD.material.opacity=.15+.12*Math.sin(t*4);
 cam(kD,os(u,0,1),[.25,11.2],[-.1,9.4],2.5,[0,1.85,0],-150);return[D,kD]},text:t=>{titul(t,['Pozri oznam','na dverách'],440,108);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const pol=d*.4;if(t<pol){const k=t/pol;pE.g.position.set(mix(-1.25,.0,k),.06,.75);pE.g.rotation.y=1.05;pE.z(.6,t,0);pE.h.rotation.set(-.05,-.5,.03*Math.sin(t*4));poza(pE,[.35*Math.sin(t*8+PI),.12,.2],[.35*Math.sin(t*8),.12,.2]);chod(pE,t);
  cam(kE,k,[-.3,11.4],[.3,10.8],2.7,[0,1.75,0],-130);return[E,kE]}
 const s=t-pol,L=d-pol,a=os(s,.1,.55),b=os(s,.9,1.4);pF.z(1,s,0);dF.z(1,s,1);pF.h.rotation.set(.04,-.22*a+.44*b,.03*Math.sin(s*2));dF.h.rotation.set(.04,.05,.06*Math.sin(s*1.7));
 const K=V3(-.95,mix(.9,1.65,a),.8),Zz=V3(.34,mix(.9,1.55,b),.82);kt.position.copy(K);kt.rotation.set(0,.12,.06*Math.sin(s*3));kt.scale.setScalar(1.05);zz.position.copy(Zz);zz.rotation.set(0,-.12,-.06*Math.sin(s*3+1));zz.scale.setScalar(1.05);kt.visible=a>0;zz.visible=b>0;
 poza(pF,[0,0],[0,0]);poza(dF,[0,0],[0,0]);siahni(pF,0,K.clone().add(V3(.16,-.23,-.04)),[-1,-.7,0]);siahni(pF,1,Zz.clone().add(V3(-.16,-.3,-.04)),[1,-.7,0]);siahni(dF,0,V3(.7,1.25,-.75),[-1,-.4,-.3]);siahni(dF,1,V3(1.6,1.25,-.75),[1,-.4,-.3]);
 cam(kF,s/L,[.3,11],[-.25,10.4],2.6,[0,1.7,0],-140);return[F,kF]},text:t=>{titul(t,['Vezmi preukaz','a zoznam liekov'],440,96);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d;dG.z(t);dG.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.rotation.y=.15*Math.sin(t*1.7);poza(dG,[.45,.85+.08*Math.sin(t*2.5),.5],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dG,0);lG.position.set(h.x,h.y-.02,h.z+.04);lG.rotation.z=.28+.12*Math.sin(t*2.4);
 cam(kG,u,[-.6,12],[.6,11.2],2.6,[0,1.75,0],30);return[G,kG]},text:t=>{titul(t,['Nájdi svojho','lekára'],440,108);adresa(t-1.1,'doplatky');hlas(t)}}]);
