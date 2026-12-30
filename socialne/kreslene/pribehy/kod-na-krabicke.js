import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,lampa,strom,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,fasada,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 362/2011 Z. z., § 61',ZE=0x17a377,V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.55}),0,-.05,3).castShadow=false},
stena=(s,c,z=-2)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
/** Plátno ako textúra plochy. */
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
/** Štvorcový dátový kód: plný ľavý a dolný okraj, hore a vpravo prerušovaný, vnútri náhodný vzor (nie je to skutočný kód). */
matica=(g,s,x,y,z)=>plocha(g,s,s,440,440,q=>{const N=18,m=20;q.fillStyle='#fff';q.fillRect(0,0,440,440);q.fillStyle='#0c1118';for(let i=0;i<N;i++)for(let j=0;j<N;j++){const c=i===0||j===N-1?true:j===0?i%2===0:i===N-1?j%2===1:R(i*31+j*7+5)>.52;if(c)q.fillRect(40+i*m,40+j*m,m+.5,m+.5)}},x,y,z),
/** Škatuľka bez názvu s kódom na prednej stene vpravo. */
krabica=(w=1,h=.66,d=.36)=>{const g=new T.Group();kus(g,kv(w,h,d,h*.045),mat(0xf4f5ef,{roughness:.6}),0,0,0);kus(g,kv(w*1.006,h*.17,d*1.015,h*.02),lesk(ZE),0,-h*.35,0);
 for(const[a,b]of[[.2,.065],[.065,.2]])kus(g,kv(a*h,b*h,.012,h*.008),lesk(ZE),-w*.37,h*.27,d/2+.002);for(let i=0;i<3;i++)kus(g,kv(w*(.34-.07*i),h*.04,.006,.002),mat(0x9fabb2),-w*(.24-.035*i),h*(.06-.11*i),d/2+.003);
 const kod=matica(g,h*.56,w*.22,h*.07,d/2+.006);g.userData={kod,w,h,d};return g},
zaber=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
/** Monitor: stav 0 čaká, 1 pravá, 2 pozor. */
monitor=(w=1,h=.72)=>{const g=new T.Group(),ram=lesk(0x222a38);kus(g,kv(w+.09,h+.09,.08,.03),ram,0,0,-.045);
 const T3=[q=>{q.fillStyle='#10343a';q.fillRect(0,0,500,360);q.strokeStyle='#5f98a0';q.lineWidth=14;q.beginPath();q.arc(250,180,70,0,4.6);q.stroke()},
  q=>{q.fillStyle='#e9fff4';q.fillRect(0,0,500,360);q.fillStyle='#17a377';q.beginPath();q.arc(250,135,105,0,7);q.fill();q.strokeStyle='#fff';q.lineWidth=30;q.lineCap='round';q.lineJoin='round';q.beginPath();q.moveTo(197,137);q.lineTo(235,176);q.lineTo(308,97);q.stroke();q.fillStyle='#0b3a2c';q.font='700 90px SG';q.textAlign='center';q.fillText('pravá',250,332)},
  q=>{q.fillStyle='#c8102e';q.fillRect(0,0,500,360);q.fillStyle='#ffd23e';q.beginPath();q.moveTo(250,35);q.lineTo(360,225);q.lineTo(140,225);q.closePath();q.fill();q.fillStyle='#3a0a10';q.fillRect(238,100,24,66);q.fillRect(238,183,24,24);q.fillStyle='#fff';q.font='700 100px SG';q.textAlign='center';q.fillText('pozor',250,332)}].map(f=>plocha(g,w,h,500,360,f,0,0,.001,{svieti:true}));
 return{g,st(n){T3.forEach((e,i)=>e.visible=i===n)}}},
/** Ručná čítačka; hlaveň mieri v smere -z (lookAt opačne). */
citacka=()=>{const g=new T.Group();kus(g,kv(.17,.15,.3,.05),lesk(0x27324a),0,0,0);kus(g,kv(.13,.11,.03,.012),sv(0xff5a5a),0,0,.16);kus(g,kv(.1,.26,.11,.04),lesk(0x1c2230),0,-.17,-.06,.3);kus(g,kv(.172,.025,.2,.008),lesk(0x3df5b0),0,.078,0);return g},
/** Lúč medzi dvoma bodmi. */
luc=(s,c=0xff3b4b)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.55,toneMapped:false,depthWrite:false,side:T.DoubleSide}),e=kus(g,new T.CylinderGeometry(.16,.015,1,4,1,true),m);e.castShadow=e.receiveShadow=false;s.add(g);const z=svit(s,c,0,0,0,.45,.8);
 return{set(a,b,o=1){const v=b.clone().sub(a),l=v.length();g.visible=z.visible=o>0;m.opacity=.45*o;e.scale.set(1,l,.12);e.position.copy(a).addScaledVector(v,.5);e.quaternion.setFromUnitVectors(V3(0,1,0),v.normalize());z.position.copy(b)}}};
// A: veľká krabička na podstavci, lupa ukazuje na kód
const A=izba({bg:['#0a1438','#1c3470','#4a6ab0'],si:2.3,am:.28,hi:.5,R0:5,sl:[-6,5,7],kon:0x6fffd0}),kA=kam(),bA=krabica(2.5,1.65,.75),lupa=new T.Group(),skvrny=[];
podlaha(A,0x3a4a78);stena(A,0x1a2a5c,-2.5);kus(A,va(1.55,1.7,.8,56),mat(0x2a8a72,{roughness:.55}),0,.4,-.1);kus(A,va(1.62,1.62,.09,56),lesk(0xf7faf6),0,.84,-.1);
for(const x of[-1.55,1.55])for(let j=0;j<3;j++){kus(A,kv(.9,.07,.4,.02),mat(0x35508a),x,1.3+j*.85,-2.2);for(let i=0;i<3;i++)kus(A,kv(.22,.42,.2,.02),mat([0x35c98e,0xf4f1ea,0x3aa7e8,0xffc23d][(i+j+(x>0?1:0))%4]),x-.27+i*.27,1.55+j*.85,-2.2)}
for(let i=0;i<22;i++)skvrny.push(svit(A,[0x3df5b0,0x8fb8ff,0xffffff][i%3],0,0,-1.7,.14,.8));
bA.position.set(0,1.73,0);A.add(bA);
{kus(lupa,new T.TorusGeometry(.5,.07,18,48),lesk(0x1c2230),0,0,0);kus(lupa,new T.CircleGeometry(.47,40),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.13,roughness:.05,depthWrite:false}),0,0,0).castShadow=false;kus(lupa,kv(.3,.03,.01,.004),sv(0xffffff),-.18,.27,.02,0,0,.6);
 const d=new T.Group();d.rotation.z=.62;kus(d,va(.085,.095,.72,20),mat(0x8a5a34,{roughness:.6}),0,-.92,0);kus(d,va(.09,.09,.08,20),lesk(0xc9d2dc),0,-.57,0);const k=mat(0xf0b98f,{roughness:.55});kus(d,kv(.26,.36,.24,.1),k,.06,-1.04,-.02);for(let i=0;i<4;i++)kus(d,ka(.05,.14),k,-.01,-.9-i*.095,.11,0,0,PI/2);kus(d,ka(.06,.14),k,.02,-.83,.02,0,0,.9);
 kus(d,va(.14,.15,.16,24),k,.07,-1.29,-.02);kus(d,va(.19,.23,1.7,24),mat(0x3f8fe0,{roughness:.9}),.07,-2.18,-.02);kus(d,new T.TorusGeometry(.19,.045,10,30),mat(0x2f6fb8),.07,-1.34,-.02,PI/2);lupa.add(d);A.add(lupa)}
// B: z kódu vyletia štyri kartičky
const B=izba({bg:['#08222a','#12484c','#2f7a70'],si:2.1,am:.34,hi:.55,R0:6,sl:[-5,5,8],kon:0x9fb8ff}),kB=kam(),bB=krabica(1.5,1,.5),KAR=[],LUC=[];
podlaha(B,0x2f6a62);stena(B,0x123c44,-1.6);kus(B,va(.85,.95,.3,48),mat(0x1d5a62),0,.15,0);kus(B,va(.9,.9,.06,48),lesk(0x3df5b0),0,.32,0);bB.position.set(0,.86,0);B.add(bB);
const IK={vyrobok:q=>{q.strokeRect(196,62,120,100);q.beginPath();q.moveTo(196,62);q.lineTo(226,34);q.lineTo(346,34);q.lineTo(316,62);q.moveTo(346,34);q.lineTo(346,134);q.lineTo(316,162);q.stroke();q.fillRect(214,128,84,16)},
 sarza:q=>{for(const[x,y]of[[176,104],[264,104],[220,28]]){q.strokeRect(x,y,72,66);q.fillRect(x+27,y,18,26)}},
 spotreba:q=>{q.strokeRect(188,48,136,122);q.fillRect(188,48,136,32);for(const x of[222,290])q.fillRect(x-7,26,14,40);for(let i=0;i<3;i++)for(let j=0;j<2;j++)q.fillRect(208+i*36,102+j*32,24,18)},
 cislo:q=>{q.lineWidth=11;for(let i=1;i<6;i++){q.beginPath();q.ellipse(256,104,i*14,i*17,0,PI*(.62+.13*(i%3)),PI*(2.38-.11*(i%2)));q.stroke()}}};
[['výrobok',IK.vyrobok,-.83,3.02,.25],['šarža',IK.sarza,.83,3.02,1.15],['spotreba',IK.spotreba,-.83,1.93,1.85],['jedinečné číslo',IK.cislo,.83,1.93,3.0]].forEach(([s,ik,x,y,z],i)=>{const g=new T.Group(),f=['#17a377','#2f7fd6','#d98a14','#c8307a'][i];kus(g,kv(1.56,.98,.07,.08),mat(0xfffdf6,{roughness:.55}));kus(g,kv(1.62,1.04,.05,.1),lesk(f),0,0,-.03);
 plocha(g,1.44,.9,512,320,q=>{q.strokeStyle=q.fillStyle=f;q.lineWidth=14;q.lineJoin=q.lineCap='round';ik(q);q.fillStyle='#10262a';q.textAlign='center';let v=84;q.font=`700 ${v}px SG`;while(q.measureText(s).width>480)q.font=`700 ${--v}px SG`;q.fillText(s,256,280)},0,0,.04);
 g.userData={x,y,z};B.add(g);KAR.push(g);LUC.push([...Array(9)].map(()=>svit(B,[0x3df5b0,0x8fb8ff,0xffd23e,0xff8fc8][i],0,0,.2,.13,.9)))});
// C: lekárnik skenuje pri pulte
const C=lekaren(),kC=kam(),lk=clovek({tr:0xf7fbfb,no:0x3f8f8a,typ:'kratke',vl:0x2a1a12,ok:true}),bC=krabica(.72,.48,.3),sC=citacka(),mC=monitor(1.0,.72),lC=luc(C);
kus(lk.te,kv(.05,.17,.02,.006),lesk(ZE),.12,.4,.195);kus(lk.te,kv(.17,.05,.02,.006),lesk(ZE),.12,.4,.195);
lk.g.position.set(-.82,0,-.78);lk.g.scale.setScalar(1.3);lk.g.rotation.y=.35;bC.position.set(-.05,1.37,.12);bC.rotation.y=-.3;mC.g.position.set(.82,1.83,-.15);mC.g.rotation.y=-.2;
kus(C,va(.045,.06,.3,14),lesk(0x222a38),.82,1.3,-.22);kus(C,va(.22,.24,.05,24),lesk(0x222a38),.82,1.14,-.22);C.add(lk.g,bC,sC,mC.g);
// D: pečiatka „vydaná“ a krabička k zákazníčke
const D=izba({bg:['#3a1c34','#8a4a58','#e0a074'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fa8ff}),kD=kam(),zD=clovek({tr:0x3a9a6a,no:0x3a3a58,typ:'dlhe',vl:0x1f140e,ko:0xe8ad84,sukna:true}),bD=krabica(.86,.57,.32),raz=new T.Group(),vyd=new T.Group(),prach=[];
podlaha(D,0x9a6a5a);stena(D,0xb0605a,-2.1);
kus(D,kv(1.7,1.55,.08,.03),mat(0xfaf4e8),.7,2.35,-1.98);kus(D,new T.PlaneGeometry(1.52,1.37),sv(0x2a3a6a),.7,2.35,-1.93);for(let i=0;i<14;i++)kus(D,kv(.09,.11,.004,.002),sv(0xffd98a),.1+(i%7)*.2,1.95+.45*Math.floor(i/7)+.1*R(i),-1.92);kus(D,kv(.05,1.37,.04,.01),mat(0xfaf4e8),.7,2.35,-1.9);
for(const y of[1.6,2.3,3])for(let i=0;i<4;i++){kus(D,kv(.3,.4+.12*R(i+y*9),.25,.02),mat([0x3aa7e8,0xf4f1ea,0xffc23d,0x35c98e][(i+Math.round(y))%4]),-1.75+i*.36,y+.22,-1.85);if(!i)kus(D,kv(1.6,.06,.32,.02),mat(0xd9a867),-1.2,y-.02,-1.85)}
kus(D,kv(1.9,1.02,.9,.07),mat(0xf7faf6,{roughness:.4}),-.8,.51,.15);kus(D,kv(2.05,.1,1.05,.04),mat(0xd9a867),-.8,1.07,.15);kriz(D,-.8,.55,.63,.26);
kus(D,kv(.34,.42,.24,.02),mat(0xc9a06a),-1.45,1.33,-.05);for(const x of[-.07,.07])kus(D,new T.TorusGeometry(.055,.012,8,20,PI),mat(0x6b4630),-1.45+x,1.54,-.05);
zD.g.position.set(1.0,0,.45);zD.g.scale.setScalar(1.28);zD.g.rotation.y=-.55;D.add(zD.g,bD,raz);
{kus(raz,kv(.6,.2,.16,.04),lesk(0xc8102e),0,0,0);kus(raz,va(.07,.1,.2,16),mat(0xc08a52),0,0,.18,PI/2);kus(raz,gu(.11,18),mat(0xc08a52),0,0,.3);
 const k=mat(0xf0b98f);kus(raz,gu(.15,16),k,-.09,-.02,.31,0,0,0,[1.05,.95,.9]);for(let i=0;i<3;i++)kus(raz,ka(.042,.14),k,.0,.07-i*.085,.4,0,0,PI/2);kus(raz,va(.09,.11,.22,16),k,-.27,-.05,.31,0,0,PI/2+.15);kus(raz,va(.13,.17,2,20),mat(0xf7fbfb,{roughness:.9}),-1.36,-.21,.31,0,0,PI/2+.15);kus(raz,new T.TorusGeometry(.135,.03,10,24),lesk(ZE),-.38,-.063,.31,0,PI/2,0)}
plocha(vyd,.78,.26,480,160,q=>{q.fillStyle='#fffdf6';q.fillRect(8,8,464,144);q.strokeStyle=q.fillStyle='#c8102e';q.lineWidth=14;q.strokeRect(12,12,456,136);q.font='700 92px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('VYDANÁ',240,86)});vyd.position.set(-.05,.0,.172);vyd.rotation.z=.12;bD.add(vyd);
for(let i=0;i<9;i++)prach.push(svit(D,0xfff1c4,0,0,0,.2,.9));
// E: dve rovnaké krabičky, druhá spustí poplach
const E=izba({bg:['#070c22','#122044','#27405e'],si:1.7,am:.3,hi:.5,R0:6,sl:[-5,7,8],kon:0x6fa0ff}),kE=kam(),b1=krabica(.92,.62,.36),b2=krabica(.92,.62,.36),mE=monitor(1.55,.95),sE=citacka(),lE=luc(E),maj=new T.Group(),zarE=[],red=new T.PointLight(0xff2030,0,9,1.5),led=[];
podlaha(E,0x202c48);stena(E,0x0f1a3a,-1.7);
for(const s of[-1,1]){kus(E,kv(.8,3.1,.5,.04),mat(0x1c2744),s*1.75,1.55,-1.35);for(let i=0;i<9;i++)for(let j=0;j<4;j++)led.push(kus(E,kv(.06,.035,.01,.004),sv(0x3df5b0),s*1.75-.24+j*.16,.45+i*.29,-1.09))}
kus(E,kv(2.9,.12,1.1,.04),mat(0xaab6c8,{roughness:.35}),0,.98,.1);for(const x of[-1.3,1.3])for(const z of[-.35,.55])kus(E,va(.05,.05,.92,10),mat(0x5a6478),x,.46,z);
mE.g.position.set(0,2.42,-.55);kus(E,va(.06,.06,.9,12),lesk(0x222a38),0,1.5,-.65);kus(E,va(.26,.28,.05,24),lesk(0x222a38),0,1.07,-.65);E.add(mE.g,b1,b2,sE,maj);
{kus(maj,va(.17,.19,.09,24),lesk(0x222a38),0,0,0);const k=kus(maj,new T.SphereGeometry(.15,24,16,0,2*PI,0,PI/2),new T.MeshStandardMaterial({color:0x7a1a24,roughness:.15,emissive:0xff1020,emissiveIntensity:0}),0,.05,0,0,0,0,[1,1.25,1]);maj.userData=k.material;for(let i=0;i<3;i++)zarE.push(svit(E,0xff2030,0,0,0,1.6,0))}maj.position.set(0,3.02,-.6);red.position.set(0,3,.4);E.add(red);
// stojan čítačky
kus(E,va(.16,.19,.07,24),lesk(0x222a38),0,1.08,.45);const krk=kus(E,va(.03,.03,1,10),lesk(0x8d97a5),0,1.3,.45);
// F: Dopi pred lekárňou
const F=svet({sl:[-6,8,8],si:2.5,n:['#141f55','#5a4a8e','#f09a78']}),kF=kam(),dF=kapsula(),bF=krabica(.62,.42,.22),hv=[];
chodnik(F,.6,3.8);{const f=fasada(F);f.position.set(0,0,-2.4);f.scale.setScalar(.72)}trava(F,400,-7,7,-7,-4.5);strom(F,-4,-3.4,1.1,1);strom(F,4,-3.6,1.2,2);lampa(F,-2.0,-.6);
dF.g.position.set(.05,.06,.8);dF.g.scale.setScalar(1.08);F.add(dF.g,bF);for(let i=0;i<10;i++)hv.push(svit(F,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
film('doplatky',[
{kres:(t,d)=>{bA.position.y=1.73+.025*Math.sin(t*2);bA.rotation.y=-.12+.1*os(t,0,d);const k=os(t,-.6,1.2),K=V3(.55,1.85,.42);
 lupa.position.set(mix(1.9,K.x,k)+.07*Math.sin(t*2.6)*k,mix(.8,K.y,k)+.05*Math.cos(t*2.1),mix(1.4,.85,k));lupa.scale.setScalar(.86);
 skvrny.forEach((e,i)=>{const u=(R(i)+t*.07*(1+R(i+3)))%1;e.position.set(-2.4+4.8*R(i+7),.6+3.6*u,-1.8);e.material.opacity=.7*Math.sin(PI*u)});
 const u=t/d;zaber(kA,u,[-.9,10.2],[.3,9.3],2.5,[0,1.55,0],-160);return[A,kA]},text:t=>titul(t+1,['Čo skrýva','ten kód?'],440,112)},
{veta:1,kres:(t,d)=>{bB.rotation.y=.05*Math.sin(t*1.3);const K=V3(.33,.93,.27);KAR.forEach((g,i)=>{const{x,y,z}=g.userData,k=clamp((t-z)/.55),e=1-Math.pow(1-k,3);g.visible=k>0;g.position.set(mix(K.x,x,e),mix(K.y,y,e)+.03*Math.sin(t*2.4+i*2)*e,mix(.5,.15,e));g.scale.setScalar(.1+.9*pruz(t,z,.55));g.rotation.set(0,(1-e)*2.2*(x<0?1:-1)-.07*Math.sign(x),.02*Math.sin(t*1.7+i));
  LUC[i].forEach((s,j)=>{const u=(j/9+t*.7)%1;s.visible=k>0;s.position.set(mix(K.x,x,u*e),mix(K.y,y,u*e),.05);s.material.opacity=.8*Math.sin(PI*u)*(t-z<1.3?1:.4)})});
 const u=t/d;zaber(kB,u,[-.45,11],[.4,10.4],2.4,[0,1.95,0],-160);return[B,kB]},text:t=>{titul(t,['Čo je','v kóde'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const k=os(t,.2,1.0);lk.z(t>2.6?1:.3,t,0);lk.h.rotation.set(.1-.06*os(t,2.6,3),.05+.25*os(t,2.5,2.9),.03*Math.sin(t*2));
 const S=V3(-.62+.06*Math.sin(t*2.3),mix(1.45,1.72,k),mix(.3,.62,k));bC.updateMatrixWorld(true);const cil=bC.userData.kod.getWorldPosition(V3(0,0,0));sC.position.copy(S);sC.lookAt(cil);
 poza(lk,[.3,.25,.6],[.3,.2,.6]);siahni(lk,1,sC.localToWorld(V3(0,-.2,-.07)),[.6,-1,.1]);siahni(lk,0,V3(-.95,1.22,-.05),[-1,-.4,-.4]);
 lC.set(sC.localToWorld(V3(0,0,.17)),cil.add(V3(.015*Math.sin(t*17),.09*Math.sin(t*9),.01)),t>1&&t<2.9?1:0);mC.st(t>2.6?1:0);mC.g.scale.setScalar(1+.1*Math.max(0,1-Math.abs(t-2.75)/.2));
 const u=t/d;zaber(kC,u,[-.6,10.2],[.3,9.3],2.75,[0,1.75,0],-140);return[C,kC]},text:t=>titul(t,['Lekárnik overí,','či je pravá'],440,96)},
{veta:3,kres:(t,d)=>{const k=os(t,.72,1.4),P=V3(-.45,1.41,.45).lerp(V3(.48,1.5,1.05),k);P.y+=.45*Math.sin(PI*k);bD.position.copy(P);bD.rotation.set(0,mix(.1,-.3,k),.12*Math.sin(PI*k));
 const dole=os(t,.12,.4),hore=os(t,.52,.85);raz.position.set(-.48+-.9*hore,mix(2.25,1.41,dole)+.7*hore,mix(1.0,.69,dole)+.1*hore);raz.visible=t<1.2;vyd.visible=t>.42;
 prach.forEach((e,i)=>{const u=(t-.42)/.45;e.visible=u>0&&u<1;const a=i*2*PI/9;e.position.set(-.48+Math.cos(a)*(.3+.45*u),1.41+Math.sin(a)*(.2+.3*u),.75);e.material.opacity=1-u});
 zD.z(t>1?1:.4,t,1);zD.h.rotation.set(.1,-.15,.04*Math.sin(t*3));poza(zD,[0,0],[0,0]);const r=os(t,.5,1.1);
 siahni(zD,0,V3(.6,1.05,1.0).lerp(V3(.48-.42,1.4,1.15),r),[-1,-.7,0]);siahni(zD,1,V3(1.4,1.05,.6).lerp(V3(.48+.43,1.42,.98),r),[1,-.7,0]);
 const u=t/d;zaber(kD,u,[-.4,10.2],[.3,9.8],2.6,[0,1.65,0],-150);return[D,kD]},text:t=>titul(t+.05,['Potom:','vydaná'],440,112)},
{veta:4,kres:(t,d)=>{const pr=os(t,.3,1.4),sc=os(t,1.7,2.3),al=t>3.0;
 b1.position.set(-.72,1.36,.05);b1.rotation.y=.12;b2.visible=t>.3;b2.position.set(mix(2.6,.72,pr),1.36,.05);b2.rotation.y=-.12;
 const x=mix(-.62,.62,sc),S=V3(x*.55,1.82,.72);sE.position.copy(S);b1.updateMatrixWorld(true);b2.updateMatrixWorld(true);const c1=b1.userData.kod.getWorldPosition(V3(0,0,0)),c2=b2.userData.kod.getWorldPosition(V3(0,0,0)),cil=c1.clone().lerp(c2,sc);sE.lookAt(cil);
 krk.position.set(S.x/2,(1.1+1.64)/2,.5);const v=V3(S.x,1.64,.55).sub(V3(0,1.1,.45));krk.scale.y=v.length();krk.quaternion.setFromUnitVectors(V3(0,1,0),v.normalize());
 lE.set(sE.localToWorld(V3(0,0,.17)),cil.clone().add(V3(.012*Math.sin(t*19),.1*Math.sin(t*11),.01)),(t>.15&&t<1.3)||(t>2.35)?1:0);
 mE.st(al?2:t>.55&&t<1.9?1:0);mE.g.scale.setScalar(1+.08*Math.max(0,1-Math.abs(t-3.15)/.2));
 const bl=al?.5+.5*Math.sin(t*11):0;maj.userData.emissiveIntensity=al?.4+1.6*bl:0;red.intensity=al?3+9*bl:0;zarE.forEach((z,i)=>{const a=t*7+i*2.09;z.position.set(Math.cos(a)*.3,3.08,-.55+Math.sin(a)*.3);z.material.opacity=al?.45*bl+.15:0});
 led.forEach((e,i)=>{const on=R(i+Math.floor(t*5+R(i)*7))>.4;e.material=sv(al?(on?0xff3b4b:0x4a1018):(on?0x3df5b0:0x1c4a48))});
 const u=t/d;zaber(kE,u,[.5,11],[-.3,9.9],2.7,[0,1.95,0],-150);return[E,kE]},text:t=>{titul(t,['Falošná kópia?'],440,104);const k=os(t,3.0,3.25);if(k>0)titul(t-3.0,['Poplach!'],560,104,'#ff6a70');zdroj(Z)}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dF.g.rotation.y=.15*Math.sin(t*1.7);poza(dF,[.7,.7,.6],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dF,0);bF.position.set(h.x-.08,h.y+.24,h.z+.06);bF.rotation.set(0,.2+.15*Math.sin(t*2),.06*Math.sin(t*3));hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kF,u,[-.6,12],[.6,11.2],2.6,[0,1.75,0],50);return[F,kF]},text:t=>{titul(t,['Koľko','doplatíš?'],440,112);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
