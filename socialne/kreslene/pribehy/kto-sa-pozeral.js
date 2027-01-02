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
const Z='Zdroj: zákon č. 153/2013 Z. z., § 5';
const klobuk=d=>{const m=mat(0x7a5a3a,{roughness:.9});kus(d.te,va(.56,.56,.04,40),m,0,1.37,0,-.08);kus(d.te,va(.27,.33,.3,32),m,0,1.52,-.01,-.08);kus(d.te,va(.335,.34,.07,32),mat(0x3a2a1a),0,1.42,0,-.08);return d},
detektiv=()=>klobuk(kapsula()),
kniha=()=>{const g=new T.Group(),ob=lesk(0x0f6a52);kus(g,kv(2.44,1.66,.09,.05),ob,0,0,-.08);const L=ziva(g,1.12,1.5,448,600,-.575,0,.02),Rr=ziva(g,1.12,1.5,448,600,.575,0,.02);L.m.rotation.y=.12;Rr.m.rotation.y=-.12;kus(g,kv(.05,1.54,.06,.02),mat(0xcdbf9a),0,0,-.02);
 L.kresli(q=>{obd(q,0,0,448,600,20,'#fffdf4');txt(q,'MOJA',224,80,68,'#14584c');txt(q,'ZDRAVOTNÁ',224,160,62,'#14584c');txt(q,'KNIŽKA',224,235,68,'#14584c');obd(q,174,300,100,240,24,'#17a377');obd(q,104,370,240,100,24,'#17a377')});
 Rr.kresli(q=>{obd(q,0,0,448,600,20,'#fffdf4');for(let i=0;i<9;i++)obd(q,40,60+i*58,i%3===2?230:360,18,9,'#a8bcc8')});return g},
pult=(s,x,z,v)=>{const d=mat(0x8a5a34);kus(s,va(.09,.14,v,20),d,x,v/2,z);kus(s,va(.5,.56,.1,32),d,x,.05,z);kus(s,kv(1.5,.09,.5,.03),d,x,v,z,-.35)},
oci=(s,x,y,z)=>{const g=new T.Group();kus(g,gu(.3),mat(0x0a0c1a),0,-.02,-.08,0,0,0,[1,1.1,.6]);const o=[-1,1].map(k=>{const e=kus(g,gu(.075),sv(0xfff6c0),k*.11,0,.12,0,0,0,[1,1,.4]);kus(e,gu(.035),mat(0x10131a),0,0,.07);return e});g.position.set(x,y,z);s.add(g);return{g,o}};
// A: tmavý archív, svietiaca kniha a zvedavé oči
const A=izba({bg:['#070b1e','#15204a','#2a3a6a'],si:1.7,am:.28,hi:.45,R0:6,kon:0x6fffd0}),kA=kam(),kn=kniha(),pA=pacient(),OC=[],prach=[];
podlaha(A,0x2a3350);stena(A,0x16204a,-2.3);
for(const s of[-1,1]){kus(A,kv(.8,3.5,.5,.03),mat(0x23305a),s*1.75,1.75,-1.6);for(let j=0;j<6;j++)for(let i=0;i<4;i++)kus(A,kv(.13,.38+.08*R(i+j*7),.2,.02),mat([0x3aa7e8,0x7a6be0,0x35c98e,0xc87b4a][(i+j)%4]),s*1.75-.27+i*.18,.4+j*.55,-1.3)}
OC.push(oci(A,-.75,3.36,-1.3),oci(A,.82,3.42,-1.3),oci(A,1.22,1.2,-1.0));
pult(A,0,-.35,1.33);kn.position.set(0,2.2,-.28);kn.rotation.x=-.18;A.add(kn);
const zaraA=svit(A,0x3df5b0,0,2.2,-.7,4.2,.55);
pA.g.position.set(-.95,0,.75);pA.g.scale.setScalar(.95);pA.g.rotation.y=.5;A.add(pA.g);
for(let i=0;i<20;i++)prach.push(svit(A,0x9ff0d8,0,0,0,.08,.7));
// B: záznam návštev a detektív
const B=izba({bg:['#0c2f33','#1c6a62','#6fc8a8'],si:2.1,am:.34,hi:.55,R0:6,kon:0x6fffd0}),kB=kam(),dB=detektiv(),lu=lupaG(),zz=new T.Group();
podlaha(B,0x86a89c);stena(B,0x1f6a5e,-1.9);
for(let i=-6;i<7;i++)kus(B,kv(.05,7,.02,.008),mat(0x2a7c6c),i*.45,3.5,-1.79);
kus(zz,kv(2.5,1.88,.1,.06),lesk(0x0f6a52),0,0,-.07);const tB=ziva(zz,2.34,1.72,936,688,0,0,0);zz.position.set(0,2.52,-.7);B.add(zz);
for(const x of[-.95,.95])kus(B,va(.04,.05,1.7,12),lesk(0x8d97a5),x,.8,-.8);
dB.g.position.set(-.7,0,.75);dB.g.scale.setScalar(.82);dB.g.rotation.y=.35;B.add(dB.g,lu);
kvet(B,1.5,-.5);
const ikona=(q,x,y,c)=>{q.fillStyle=c;q.beginPath();q.arc(x,y-14,20,0,7);q.fill();obd(q,x-30,y+10,60,34,17,c)};
const zaznam=(n)=>tB.kresli(q=>{obd(q,0,0,936,688,30,'#fffdf4');obd(q,0,0,936,120,30,'#17a377');txt(q,'ZÁZNAM PRÍSTUPOV',468,64,66,'#fff');
 [['lekár','po 08:10'],['zubár','st 16:45'],['lekárka','pi 09:30'],['lekár','ut 11:05']].forEach(([kto,kedy],i)=>{if(n<=i)return;const y=150+i*115,k=clamp(n-i);q.globalAlpha=k;obd(q,30,y,876,100,22,i%2?'#e6f3ee':'#d6ebe4');ikona(q,90,y+48,['#2f7fd6','#c8307a','#d98a14','#7a5ac8'][i]);txt(q,kto,150,y+52,58,'#14305c','left');txt(q,kedy,760,y+52,54,'#3a5a6a','right');txt(q,'✓',845,y+52,66,'#17a377');q.globalAlpha=1});
 txt(q,'príklad',468,645,42,'#7a8a96')});
// C: zamknuté dvere a neúspešný pokus
const C=izba({bg:['#12081e','#3a1a3a','#7a3a4a'],si:1.9,am:.3,hi:.5,R0:6,kon:0xff8fa0}),kC=kam(),pC=clovek({tr:0x4a5266,no:0x23283a,typ:'strapate',vl:0x14100f}),zC=new T.Group(),pan=new T.Group();
podlaha(C,0x4a3a4a);stena(C,0x3a2240,-1.35);
kus(C,kv(1.5,2.75,.12,.03),mat(0xcfc4b4),.35,1.37,-1.22);kus(C,kv(1.3,2.62,.12,.03),mat(0x14584c,{roughness:.55}),.35,1.31,-1.15);
for(const y of[.6,2.2])kus(C,kv(.95,.5,.04,.02),mat(0x1c6a5a),.35,y,-1.08);napis(C,'MOJA KNIŽKA',.35,2.2,-1.05,.9,{v:76,f:'#fff',pomer:4.5});kriz(C,.35,.62,-1.04,.18);
kus(C,gu(.085),lesk(0xe8c25a),-.1,1.28,-1.04);
{const m=mat(0xf0bf45,{roughness:.3,metalness:.7}),o=mat(0xc9d2dc,{roughness:.25,metalness:.8});kus(zC,kv(.46,.38,.14,.07),m);kus(zC,va(.05,.05,.02,20),mat(0x3a2a10),0,.02,.075,PI/2);kus(zC,kv(.035,.12,.02,.008),mat(0x3a2a10),0,-.05,.075);kus(zC,new T.TorusGeometry(.14,.04,14,32,PI),o,0,.24,0);for(const x of[-.14,.14])kus(zC,va(.04,.04,.1,14),o,x,.2,0)}
zC.position.set(.35,1.45,-.98);C.add(zC);
const red=svit(C,0xff3b3b,.35,1.45,-.8,2.4,.0);
kus(C,gu(.09),sv(0xff5a5a),1.35,2.4,-1.18);const red2=svit(C,0xff3b3b,1.35,2.4,-1.1,1.4,.3);
kus(pan,kv(2.34,.62,.08,.04),mat(0x101420),0,0,-.05);const tP=ziva(pan,2.24,.54,896,216,0,0,0);tP.kresli(q=>{obd(q,0,0,896,216,26,'#fff3f3');obd(q,0,0,150,216,26,'#d33a3a');txt(q,'✕',75,112,120,'#fff');txt(q,'Pokus o prístup',525,70,68,'#7a1020');txt(q,'zapísaný v zázname',525,152,60,'#3a2a3a')});
C.add(pan);pC.g.scale.setScalar(1.12);C.add(pC.g);kvet(C,1.45,-.7);
// D: pacientka pri počítači
const D=izba({bg:['#2a3a6a','#7a9ac8','#f0c8a0'],si:2.1,am:.34,hi:.55,R0:6,kon:0x8fc8ff,sl:[-6,7,7]}),kD=kam(),pD=clovek({tr:0x7a5ac8,no:0x2f3f5a,typ:'dlhe',vl:0x1f140e,ko:0xe8ad84}),mys=new T.Group();
podlaha(D,0xa87a52);stena(D,0x6a8ab0,-1.8);
kus(D,kv(2.6,.1,1,.03),mat(0xd9a867),.25,.98,-.4);for(const x of[-.9,1.4])for(const z of[-.8,0])kus(D,va(.045,.045,.95,10),mat(0x8a5f3a),x,.48,z);
kus(D,kv(2.46,1.74,.09,.05),mat(0x222a38),.22,2.4,-.75);const tD=ziva(D,2.34,1.62,936,648,.22,2.4,-.7);kus(D,va(.07,.07,.6,14),mat(0x222a38),.22,1.3,-.78);kus(D,va(.35,.4,.05,32),mat(0x222a38),.22,1.05,-.75);
kus(D,kv(.8,.05,.3,.015),mat(0xe9eef0),0,1.06,-.02);for(let i=0;i<10;i++)kus(D,kv(.055,.012,.18,.004),mat(0x9aa8b4),-.32+i*.07,1.09,-.02);kus(mys,gu(.075),lesk(0xe9eef0),0,0,0,0,0,0,[1,.6,1.3]);D.add(mys);
kus(D,va(.09,.08,.18,24),lesk(0xf2645a),1.25,1.12,-.15);
pD.g.position.set(-1.12,0,.15);pD.g.scale.setScalar(1.08);pD.g.rotation.y=.65;D.add(pD.g);kvet(D,1.6,.1);
const obrazovka=k=>tD.kresli(q=>{obd(q,0,0,936,648,18,'#eef6ff');obd(q,0,0,936,170,18,'#1f5f9e');txt(q,'Národný portál',468,52,66,'#fff');txt(q,'zdravia',468,125,66,'#fff');txt(q,'Prístupy do knižky',468,225,50,'#14305c');
 for(let i=0;i<3;i++){const y=270+i*105,on=Math.floor(k*3)%3===i&&k>0;obd(q,60,y,816,88,18,on?'#ffe9a0':'#fff');ikona(q,120,y+42,['#2f7fd6','#c8307a','#d98a14'][i]);txt(q,['lekár','zubár','lekárka'][i],185,y+46,50,'#14305c','left');txt(q,['po 08:10','st 16:45','pi 09:30'][i],840,y+46,46,'#3a5a6a','right')}
 txt(q,'príklad',468,610,38,'#7a8a96')});
// E: súhlas lekárovi a odvolanie
const E=izba({bg:['#122a44','#2a6a7a','#b8e0d8'],si:2.1,am:.36,hi:.6,R0:6,kon:0x9fc8ff,sl:[-5,7,7]}),kE=kam(),pE=pacient(),lE=lekarka({ok:true}),pr=new T.Group();
podlaha(E,0x9fb4b0);stena(E,0x3a7a8a,-1.8);
kus(pr,kv(2.5,1.1,.1,.08),mat(0x27324a),0,0,-.07);const tE=ziva(pr,2.38,.98,952,392,0,0,0);pr.position.set(0,2.85,-1);E.add(pr);
for(const x of[-1.15,1.15])kus(E,va(.035,.035,2.4,10),lesk(0x8d97a5),x,1.2,-1.1);
kus(E,va(.2,.26,.95,28),mat(0xf7faf6,{roughness:.4}),0,.48,.25);kus(E,va(.34,.34,.08,32),mat(0x27324a),0,.99,.25);const tl=kus(E,va(.2,.22,.1,32),lesk(0x17a377),0,1.07,.25),tlz=svit(E,0x3df5b0,0,1.15,.35,1.1,.3);
pE.g.position.set(-.72,0,.25);pE.g.scale.setScalar(1.12);pE.g.rotation.y=.6;lE.g.position.set(.74,0,.15);lE.g.scale.setScalar(1.12);lE.g.rotation.y=-.6;E.add(pE.g,lE.g);kvet(E,-1.6,-1);
const prepinac=(p)=>tE.kresli(q=>{obd(q,0,0,952,392,40,'#fffdf6');txt(q,'prístup ďalšieho lekára',476,62,58,'#14305c');obd(q,306,122,340,130,65,p>.5?'#17a377':'#9aa4b0');q.fillStyle='#fff';q.beginPath();q.arc(mix(371,581,p),187,56,0,7);q.fill();txt(q,p>.5?'SÚHLAS DANÝ':'ODVOLANÝ',476,325,76,p>.5?'#17a377':'#c8303a')});
// F: detektív na ulici
const F=svet({sl:[-6,8,8],si:2.6,n:['#18265a','#6a5a96','#f0a882']}),kF=kam(),dF=detektiv(),lF=lupaG();
chodnik(F,.5,3.6);trava(F,500,-6,6,-7,-2);
kus(F,kv(2.6,2.7,1.4,.06),mat(0xe8f2ee,{roughness:.95}),-.7,1.35,-2.9);kus(F,kv(2.8,.2,1.55,.05),mat(0x14584c),-.7,2.76,-2.9);napis(F,'AMBULANCIA',-.7,2.35,-2.18,2,{v:80,f:'#fff',bg:'#17a377',pomer:5});okno(F,-1.35,1.2,-2.16,0,.9);kus(F,kv(.85,1.75,.08,.03),mat(0x0f5f4a),-.1,.88,-2.18);kus(F,kv(.5,.6,.02,.008),sv(0xfff0c9),-.1,1.2,-2.13);
dom(F,2.2,-4,-.3,0xf2b46a,0xb0432f,.55);strom(F,-3,-3.4,1.1,1);strom(F,3,-3,1.1,2);lampa(F,1.4,-1.2);plot(F,.9,4,-2.4);
dF.g.position.set(.05,.06,.6);dF.g.scale.setScalar(.98);F.add(dF.g,lF);
film('doplatky',[
{kres:(t,d)=>{const u=t/d;pA.z(-.4,t,0);pA.h.rotation.set(-.15,.25+.35*Math.sin(t*1.9),.04*Math.sin(t*2));poza(pA,[.1,.15,.2],[0,0]);siahni(pA,1,V3(-.45,1.35+.04*Math.sin(t*2),.75),[1,-.6,0]);
 kn.position.y=2.2;zaraA.material.opacity=.45+.15*Math.sin(t*4);
 OC.forEach((o,i)=>{const b=((t+i*.9+.5)%2.2)/.18,z=b<1?Math.sin(b*PI):0;o.o.forEach(e=>e.scale.y=1-.9*z);o.g.children.forEach((c,j)=>{if(j)c.position.x=(j===1?-.11:.11)+.035*Math.sin(t*2.4+i*2)})});
 prach.forEach((e,i)=>{const q=(t*.18+R(i))%1;e.position.set(-1+2*R(i+7),1.6+1.6*q,-.2+.5*R(i+3));e.material.opacity=.7*Math.sin(PI*q)});
 cam(kA,u,[.5,11.4],[-.2,9.8],2.6,[0,1.8,0],-150);return[A,kA]},text:t=>titul(t+1,['Kto sa ti pozeral','do knižky?'],440,100)},
{veta:1,kres:(t,d)=>{const u=t/d,n=clamp((t-.5)/Math.max(1,d-1.3))*4;zaznam(Math.max(.01,n));dB.z(t);dB.g.position.y=.03*Math.abs(Math.sin(t*3));
 poza(dB,[1.2,.5,.2],[1.5+.25*Math.sin(t*2.6),.35,.3]);const h=ruk(dB,1);lu.position.set(h.x,h.y-.02,h.z+.03);lu.rotation.z=-.25+.15*Math.sin(t*2.6);lu.scale.setScalar(.95);
 cam(kB,u,[-.5,11],[.35,10.1],2.6,[0,1.9,0],-150);return[B,kB]},text:t=>{titul(t,['Každý prístup','sa zapíše'],440,108);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,prich=os(t,0,.8);pC.g.position.set(mix(-1.6,-.5,prich),0,-.55);pC.g.rotation.y=mix(1.4,.55,prich);pC.z(t>1.2?-.8:.2,t,0);
 const tr=t>.8&&t<1.9?Math.sin(t*28):0;pC.h.rotation.set(.08,.1-.5*os(t,1.9,2.3),.03*Math.sin(t*2));poza(pC,[0,0],[0,0]);if(prich<1)chod(pC,t,1-prich);
 const o=os(t,.5,.9);siahni(pC,1,V3(-.35,1.0,0).lerp(V3(-.12+.03*tr,1.28,-.93),o),[.5,-1,0]);siahni(pC,0,V3(pC.g.position.x-.35,.95,-.3),[-1,-.4,-.3]);
 zC.rotation.z=.16*tr;red.material.opacity=t>.9?.35+.3*Math.sin(t*12):0;red2.material.opacity=t>.9?.5+.4*Math.sin(t*12):.15;
 const k=pruz(t,1.15,.45);pan.visible=t>1.15;pan.scale.setScalar(Math.max(.001,k));pan.position.set(.05,3.12,-1.18);
 cam(kC,u,[.4,11],[-.25,10.2],2.5,[0,1.75,0],-150);return[C,kC]},text:t=>{titul(t,['Aj pokus,','čo nevyšiel'],440,108);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d;obrazovka(clamp((t-.5)/d));pD.z(t>1.5?.8:.2,t,0);pD.h.rotation.set(-.14,.15+.08*Math.sin(t*1.8),.03*Math.sin(t*2.2));
 const M=V3(-.52+.07*Math.sin(t*3),1.09,.14+.04*Math.cos(t*3));mys.position.copy(M);poza(pD,[0,0],[0,0]);siahni(pD,1,M.clone().add(V3(0,.07,0)),[.6,-1,.2]);siahni(pD,0,V3(-1.45,1.05,.5),[-1,-.4,-.3]);
 cam(kD,u,[-.55,11.2],[.25,10.2],2.7,[0,1.85,0],-150);return[D,kD]},text:t=>{titul(t,['Pozri sa cez','portál zdravia'],440,100);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,on=os(t,.6,.9)*(1-os(t,d*.66,d*.66+.3));prepinac(on);const st=Math.max(0,1-Math.abs(t-.65)/.25,1-Math.abs(t-d*.66-.05)/.25);tl.position.y=1.07-.045*st;tlz.material.opacity=.2+.5*on;
 pE.z(1,t,0);lE.z(on>.5?1:.1,t,1);pE.h.rotation.set(-.04,-.1,.04*Math.sin(t*2));lE.h.rotation.set(.04+.12*Math.max(0,Math.sin(t*6))*os(t,1,1.3)*(1-os(t,1.8,2.1)),.15,-.03*Math.sin(t*2.4));
 poza(pE,[0,0],[0,0]);poza(lE,[0,0],[0,0]);siahni(pE,1,V3(-.06,1.2-.07*st,.33),[.5,-1,0]);siahni(pE,0,V3(-1.15,1.05,.5),[-1,-.4,-.3]);siahni(lE,0,V3(.42,1.28+.1*on+.03*Math.sin(t*3),.55),[-.6,-1,0]);siahni(lE,1,V3(1.18,1.0,.35),[1,-.3,-.3]);
 cam(kE,u,[.35,11],[-.35,10.2],2.6,[0,1.85,0],-150);return[E,kE]},text:t=>{titul(t,['Súhlas dáš','aj odvoláš'],440,108);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d;dF.z(t);dF.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dF.g.rotation.y=.15*Math.sin(t*1.7);poza(dF,[.45,.85+.08*Math.sin(t*2.5),.5],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dF,0);lF.position.set(h.x,h.y-.02,h.z+.04);lF.rotation.z=.28+.12*Math.sin(t*2.4);
 cam(kF,u,[-.6,12],[.6,11.2],2.6,[0,1.75,0],30);return[F,kF]},text:t=>{titul(t,['Nájdi svojho','lekára'],440,108);adresa(t-1.1,'doplatky');hlas(t)}}]);
