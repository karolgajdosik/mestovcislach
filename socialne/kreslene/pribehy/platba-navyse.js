import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,strom,smrek,dom,lampa,trava,chodnik,riadok,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz,spendlik}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 577/2004 Z. z., § 44',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
/** Ruka i postavy p siahne dlaňou na bod vo svete; pol = kam uhne lakeť. */
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,svieti)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7}),x,y,z);e.castShadow=false;return e};
const podlaha=(s,c,o={})=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.55,...o}),0,-.05,3).castShadow=false},
stena=(s,c,z=-2)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
rastlina=(s,x,z)=>{kus(s,va(.24,.18,.45,24),mat(0xc8643a),x,.23,z);for(let i=0;i<10;i++)kus(s,gu(.16,12),mat([0x3f8a48,0x67b04c][i%2]),x+.17*Math.cos(i*2.4),.62+.09*i,z+.13*Math.sin(i*2.4),0,0,i,[.55,1.5,.4])},
pacient=()=>clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),
znak=(ok)=>{const g=new T.Group();plocha(g,.62,.62,240,240,q=>{q.fillStyle=ok?'#17a377':'#d8402f';q.beginPath();q.arc(120,120,108,0,7);q.fill();q.lineWidth=12;q.strokeStyle='#fff';q.stroke();q.lineWidth=30;q.lineCap=q.lineJoin='round';q.beginPath();if(ok){q.moveTo(66,124);q.lineTo(106,164);q.lineTo(178,82)}else{q.moveTo(80,80);q.lineTo(160,160);q.moveTo(160,80);q.lineTo(80,160)}q.stroke()},0,0,0,true);return g},
doklad=(nadpis,c,w=.5)=>{const g=new T.Group(),h=w*1.3;kus(g,kv(w,h,.025,.006),mat(0xfffdf4,{roughness:.6,emissive:0x222218}));plocha(g,w*.94,h*.94,340,440,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,340,440);q.fillStyle=c;q.fillRect(0,0,340,104);q.fillStyle='#fff';q.textAlign='center';q.font='700 66px SG';while(q.measureText(nadpis).width>310)q.font=`700 ${parseInt(q.font.split(' ')[1])-3}px SG`;q.fillText(nadpis,170,76);q.fillStyle='#8b98a6';for(let i=0;i<6;i++)q.fillRect(34,146+i*46,i%3===2?170:272,16)},0,0,.016);return g},
obalka=(s)=>{const g=new T.Group();kus(g,kv(.9,.58,.05,.015),mat(0xfff3d6,{roughness:.6,emissive:0x332a18}));for(const k of[-1,1])kus(g,kv(.53,.018,.008,.002),mat(0xb89a60),k*.22,.13,.03,0,0,-k*.57);napis(g,s,0,-.11,.032,.68,{v:96,f:'#14584c',pomer:3.6});return g},
pacientka=()=>clovek({tr:0x8a5ac8,no:0x36466a,typ:'dlhe',vl:0xb8632a}),
doktor=()=>lekarka({typ:'dlhe',vl:0x2a1a12,ok:true}),
otaz=()=>{const g=new T.Group();plocha(g,.62,.78,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=24;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,true);return g},
pokladnica=()=>{const g=new T.Group(),c=lesk(0xd8402f),t=mat(0x27324a);kus(g,kv(.8,.2,.55,.05),t,0,.1,0);kus(g,kv(.74,.26,.48,.07),c,0,.32,0);kus(g,kv(.5,.2,.22,.04),c,0,.54,-.08,-.35);kus(g,kv(.36,.1,.012,.003),sv(0x9ff0d8),0,.56,.045,-.35);for(let i=0;i<12;i++)kus(g,kv(.08,.035,.06,.012),lesk(0xfffdf4),-.2+(i%4)*.13,.465,.02+Math.floor(i/4)*.085);const z=new T.Group();kus(z,kv(.7,.1,.48,.02),mat(0x8d97a5),0,0,0);kus(z,kv(.16,.025,.03,.008),lesk(0xffd23e),0,0,.25);z.position.set(0,.1,.06);g.add(z);g.userData=z;return g},
karticka=()=>{const g=new T.Group();kus(g,kv(.46,.3,.025,.02),lesk(0x2f7fd6));plocha(g,.42,.26,420,260,q=>{q.fillStyle='#2f7fd6';q.fillRect(0,0,420,260);q.fillStyle='#fff';q.font='700 58px SG';q.textAlign='center';q.fillText('PREUKAZ',210,80);q.fillText('POISTENCA',210,150);q.fillStyle='#ffd23e';q.fillRect(40,190,90,44)},0,0,.014,true);return g},
ambulancia=(farba,podl)=>{const s=izba({bg:['#16384a','#3a8a8a','#c8e8d8'],si:2.1,am:.36,hi:.58,R0:6,sl:[-5,7,7],kon:0x8fe8d0});podlaha(s,podl);stena(s,farba,-1.9);return s},
// 1a: ambulancia so zmluvou
A=ambulancia(0xe8c8a0,0x9a7a60),kA=kam(),lA=doktor(),pA=pacientka(),krA=karticka(),zmF=znak(true);
{kus(A,kv(1.5,1.1,.06,.03),mat(0x9c6f42),-.72,2.95,-1.76);plocha(A,1.36,.96,680,480,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,680,480);q.fillStyle='#14584c';q.textAlign='center';q.font='700 110px SG';q.fillText('ZMLUVA',340,150);q.font='700 60px SG';q.fillText('s poisťovňou',340,240);q.strokeStyle='#2f4a8a';q.lineWidth=8;q.beginPath();q.moveTo(70,370);q.bezierCurveTo(130,300,150,420,220,350);q.bezierCurveTo(250,320,260,390,300,360);q.stroke();q.strokeStyle='#c8307a';q.beginPath();q.arc(530,360,66,0,7);q.stroke()},-.72,2.95,-1.72,true)}
zmF.position.set(-.05,2.45,-1.65);zmF.scale.setScalar(.6);A.add(zmF);kriz(A,1.25,3.0,-1.75,.46);
kus(A,kv(1.5,.92,.6,.05),mat(0xf7faf6),.55,.46,-.1);kus(A,kv(1.66,.08,.76,.03),mat(0x2a9d8a),.55,.96,-.1);kus(A,kv(.5,.34,.05,.02),mat(0x222a38),1.0,1.27,-.25,0,-.35);kus(A,va(.03,.08,.12,10),mat(0x222a38),1.0,1.05,-.25);rastlina(A,-1.95,-1.2);
lA.g.position.set(.55,0,-.75);lA.g.scale.setScalar(1.25);lA.g.rotation.y=-.3;pA.g.position.set(-.8,0,.45);pA.g.scale.setScalar(1.2);pA.g.rotation.y=.5;A.add(lA.g,pA.g,krA);
// 1b: pokladnička na pulte
const B=ambulancia(0x2a7a72,0x8a9a90),kB=kam(),lB=doktor(),pkB=pokladnica(),oB=otaz(),miB=[];
kriz(B,-1.15,3.0,-1.75,.5);for(const y of[2.25,2.75]){kus(B,kv(1.1,.06,.3,.02),mat(0xd9a867),1.05,y,-1.65);for(let i=0;i<5;i++)kus(B,kv(.15,.34,.22,.02),mat([0xffc23d,0x3aa7e8,0xf6f6f2,0xf2645a,0x35c98e][(i+(y>2.5?2:0))%5]),.65+i*.2,y+.2,-1.65)}
kus(B,kv(2.9,.95,.75,.06),mat(0xf7faf6,{roughness:.4}),0,.475,0);kus(B,kv(3.05,.09,.9,.03),mat(0xd9a867),0,.99,0);
pkB.position.set(.35,1.03,.08);pkB.scale.setScalar(1.25);B.add(pkB);lB.g.position.set(-.75,0,-.75);lB.g.scale.setScalar(1.35);lB.g.rotation.y=.35;B.add(lB.g,oB);
const mincaB=()=>{const g=new T.Group();kus(g,va(.15,.15,.05,28),mat(0xe9b83c,{roughness:.28,metalness:.75,envMapIntensity:1.3}));kus(g,va(.09,.09,.056,24),mat(0xc8902a,{roughness:.3,metalness:.7}));return g};
for(let i=0;i<5;i++){const m=mincaB();B.add(m);miB.push(m)}
// 2: plne hradené = nie
const C=izba({bg:['#141c3c','#3b3560','#7a8ac0'],si:2.3,am:.36,hi:.6,R0:6,sl:[-5,8,7],kon:0x6fffd0}),kC=kam(),pC=pacientka(),lC=doktor(),nie=new T.Group(),kopa=new T.Group(),xC=znak(false);
podlaha(C,0x5a5a8a);stena(C,0x34346a,-1.9);kus(C,va(1.7,1.7,.03,56),mat(0x6a6aaa),0,.012,0);
napis(C,'PLNE HRADENÉ',0,3.05,-1.74,2.3,{v:80,f:'#fff',bg:'#17a377',pomer:5});
plocha(nie,.98,.56,600,344,q=>{q.fillStyle='#d8402f';q.beginPath();q.roundRect(6,6,588,332,60);q.fill();q.lineWidth=16;q.strokeStyle='#fff';q.stroke();q.fillStyle='#fff';q.font='700 240px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('NIE',300,186)},0,0,0,true);
pC.g.position.set(-1.1,0,.2);lC.g.position.set(1.1,0,.2);pC.g.scale.setScalar(1.22);lC.g.scale.setScalar(1.22);pC.g.rotation.y=.35;lC.g.rotation.y=-.35;
kus(C,kv(.62,.08,.62,.03),mat(0xf7faf6),0,.9,.35);kus(C,va(.06,.1,.86,14),mat(0xc9d2dc),0,.45,.35);for(let i=0;i<6;i++){const m=mincaB();m.position.set(0,.97+i*.052,.35);kopa.add(m)}C.add(pC.g,lC.g,kopa,nie,xC);
// 3: bublina „bez platby neošetrím“ preškrtnutá, dvere sa otvoria
const D=ambulancia(0xd89a78,0x8a7a70),kD=kam(),lD=doktor(),pD=pacientka(),dvere=new T.Group(),bub=new T.Group(),kriz3=new T.Group();
kus(D,kv(1.5,3.05,.04,.01),sv(0xfff0c9),.72,1.5,-1.79);for(const x of[-.06,1.5])kus(D,kv(.12,3.2,.14,.03),mat(0xfaf4e8),x,1.6,-1.72);kus(D,kv(1.7,.14,.14,.03),mat(0xfaf4e8),.72,3.16,-1.72);
dvere.position.set(1.44,0,-1.68);kus(dvere,kv(1.42,3.06,.08,.02),mat(0x2a7f72),-.71,1.54,0);kus(dvere,gu(.07),lesk(0xe8c25a),-1.25,1.4,.08);napis(dvere,'AMBULANCIA',-.71,2.55,.05,1.15,{v:80,f:'#fff',bg:'#14584c',pomer:5});D.add(dvere);
rastlina(D,-1.9,-1.3);for(let i=0;i<3;i++){const x=-1.55+i*.52;kus(D,kv(.46,.08,.46,.03),mat(0x3aa7e8),x,.55,-1.4);kus(D,kv(.46,.5,.07,.03),mat(0x3aa7e8),x,.9,-1.63);for(const a of[-.18,.18])kus(D,va(.025,.025,.52,8),lesk(0xc9d2dc),x+a,.26,-1.3)}
lD.g.position.set(.72,0,-.6);lD.g.scale.setScalar(1.28);lD.g.rotation.y=-.35;pD.g.position.set(-.85,0,.5);pD.g.scale.setScalar(1.2);pD.g.rotation.y=.55;D.add(lD.g,pD.g,bub,kriz3);
plocha(bub,1.75,1.05,700,420,q=>{q.fillStyle='#fffdf4';q.beginPath();q.roundRect(8,8,684,330,80);q.fill();q.beginPath();q.moveTo(440,330);q.lineTo(520,412);q.lineTo(560,325);q.fill();q.fillStyle='#14305c';q.textAlign='center';q.font='700 84px SG';q.fillText('„Bez platby',350,140);q.fillText('neošetrím.“',350,250)},0,0,0,true);
for(const y of[.08,-.17])kus(kriz3,kv(1.5,.045,.02,.015),sv(0xe8352a),0,y,0,0,0,.03);const zx=znak(false);zx.position.set(.78,.34,.03);zx.scale.setScalar(.7);kriz3.add(zx);
// 4: darček a obálka
const E=ambulancia(0x8ab8c8,0x7a6a78),kE=kam(),lE=doktor(),pE=pacientka(),darcek=new T.Group(),oE=obalka('OBÁLKA'),xE=znak(false);
kriz(E,.0,3.2,-1.75,.4);for(const x of[-1.15,1.15]){kus(E,kv(.86,1.05,.05,.02),mat(0xfaf4e8),x,2.65,-1.78);plocha(E,.76,.95,300,380,q=>{q.fillStyle='#eaf6ff';q.fillRect(0,0,300,380);q.fillStyle=x<0?'#f2645a':'#35c98e';q.beginPath();q.arc(150,150,80,0,7);q.fill();q.fillStyle='#8b98a6';for(let i=0;i<3;i++)q.fillRect(50,270+i*34,200,14)},x,2.65,-1.74)}
kus(E,kv(1.3,.1,.8,.03),mat(0xd9a867),0,.93,-.2);for(const x of[-.55,.55])kus(E,va(.05,.05,.9,12),mat(0x8a5f3a),x,.45,-.2);
{kus(darcek,kv(.46,.36,.4,.03),lesk(0xc8307a),0,0,0);kus(darcek,kv(.08,.37,.41,.005),lesk(0xffd23e),0,0,0);kus(darcek,kv(.47,.37,.08,.005),lesk(0xffd23e),0,0,0);for(const a of[-1,1])kus(darcek,new T.TorusGeometry(.08,.028,10,22),lesk(0xffd23e),a*.08,.23,0,0,0,a*.5)}
pE.g.position.set(-.95,0,.35);pE.g.scale.setScalar(1.22);pE.g.rotation.y=.6;lE.g.position.set(.95,0,.35);lE.g.scale.setScalar(1.22);lE.g.rotation.y=-.6;E.add(pE.g,lE.g,darcek,oE,xE);
// 5: cenník na stene čakárne
const F=izba({bg:['#3a2416','#8a5a34','#e8b880'],si:2.1,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9ff0d8}),kF=kam(),pF=pacientka(),cen=new T.Group(),ram=[],uk=new T.Group(),hod=new T.Group(),doF=doklad('DOKLAD','#14584c',.4);
podlaha(F,0x9a6a48);stena(F,0x4f9a88,-1.9);
kus(cen,kv(2.06,2.2,.08,.05),mat(0x9c6f42));plocha(cen,1.9,2.04,950,1020,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,950,1020);q.fillStyle='#14584c';q.fillRect(0,0,950,220);q.fillStyle='#fff';q.font='700 140px SG';q.textAlign='center';q.fillText('CENNÍK',475,160);q.textAlign='left';for(let i=0;i<4;i++){const y=370+i*180;q.fillStyle='#14305c';q.font='700 74px SG';q.fillText('služba navyše',60,y);q.textAlign='right';q.fillText('… €',890,y);q.textAlign='left';q.fillStyle='#b9d6ca';q.fillRect(60,y+50,830,8)}},0,0,.045,true);cen.position.set(.38,2.25,-1.78);F.add(cen);
for(const[a,b,x,y]of[[1.86,.04,0,.19],[1.86,.04,0,-.19],[.04,.4,-.92,0],[.04,.4,.92,0]]){ram.push(kus(cen,kv(a,b,.02,.01),sv(0xe8352a),x,y,.07))}
for(let i=0;i<2;i++){const x=.2+i*.75;kus(F,kv(.62,.09,.55,.03),mat(0xffc23d),x,.55,-1.4);kus(F,kv(.62,.5,.08,.03),mat(0xffc23d),x,.88,-1.66);for(const a of[-.25,.25])kus(F,va(.028,.028,.52,8),lesk(0xc9d2dc),x+a,.26,-1.28)}
rastlina(F,1.95,-.8);pF.g.position.set(-1.12,0,.1);pF.g.scale.setScalar(1.22);pF.g.rotation.y=.65;F.add(pF.g,uk,doF);
kus(uk,va(.018,.018,1,8),lesk(0x8a5a34));kus(uk,gu(.05),sv(0xe8352a),0,.5,0);
// 6: telefonát do poisťovne
const G2=izba({bg:['#241a40','#5a4a80','#e09a90'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fb8ff}),kG=kam(),pG=pacientka(),tG=new T.Group(),op=new T.Group(),oP=clovek({tr:0x2f6fd6,no:0x2b3550,typ:'kratke',vl:0x2a1a12}),vl=[],oG=otaz(),fG=znak(true);
podlaha(G2,0x7a5a70);stena(G2,0x5a4a8a,-1.9);
okno(G2,1.15,2.9,-1.75,0,.8);kus(G2,kv(1.4,.5,.75,.18),mat(0xd8604a),-.75,.4,-1.1);kus(G2,kv(1.4,.9,.26,.13),mat(0xd8604a),-.75,.95,-1.45);for(const x of[-1.5,0])kus(G2,kv(.24,.45,.75,.1),mat(0xb84a38),x,.75,-1.1);
kus(G2,va(.03,.04,2.2,10),mat(0x27324a),1.75,1.1,-1.2);kus(G2,new T.ConeGeometry(.32,.34,26,1,true),mat(0xffd9a0,{side:T.DoubleSide,emissive:0xa87030}),1.75,2.25,-1.2);rastlina(G2,-2,-.4);
pG.g.position.set(-.65,0,.35);pG.g.scale.setScalar(1.35);pG.g.rotation.y=.35;G2.add(pG.g,tG,op,oG,fG);
kus(tG,kv(.17,.34,.05,.025),lesk(0x1c2230));kus(tG,kv(.14,.27,.006,.003),sv(0x8fe8ff),0,0,.028);
for(let i=0;i<3;i++)vl.push(kus(G2,new T.TorusGeometry(.12+i*.09,.015,8,26,PI*.55),new T.MeshBasicMaterial({color:0xfff1c4,transparent:true,toneMapped:false,depthWrite:false})));
{kus(op,va(.74,.74,.08,48),lesk(0xffffff),0,0,0,PI/2);kus(op,va(.67,.67,.02,48),mat(0x1c5a6a),0,0,.05,PI/2);kus(op,new T.ConeGeometry(.14,.4,4),lesk(0xffffff),-.5,-.62,0,0,0,-.75,[1,1,.3]);
 oP.nohy.forEach(n=>n.visible=false);oP.g.position.set(0,-1.14,.17);oP.g.scale.setScalar(.92);op.add(oP.g);kus(op,kv(1.14,.15,.32,.05),mat(0xd9a867),0,-.5,.32);napis(op,'POISŤOVŇA',0,-.5,.49,.9,{v:90,f:'#3a2410',pomer:5.4});
 const m=mat(0x14181f);kus(oP.h,new T.TorusGeometry(.38,.03,10,36,PI),m,0,.02,0);for(const x of[-.37,.37])kus(oP.h,kv(.09,.2,.16,.04),m,x,-.03,0);kus(oP.h,ka(.018,.24),m,-.27,-.19,.2,0,.6,1.15);kus(oP.h,gu(.045),m,-.15,-.23,.32)}
// 7: mestečko so špendlíkmi, Dopi hľadá lekára
const H=svet({sl:[-6,9,8],si:2.5,n:['#27358a','#b87aa0','#ffc080'],hm:0xd8a890}),kH=kam(),dH=kapsula(),lupa=new T.Group(),sp=[],lH=doktor(),hv=[];
chodnik(H,.9,3.2);trava(H,800,-7,7,-7,-1);
[[-2.1,-3.1,.3,0xf2b46a,0xb0432f],[.1,-4.4,0,0x9fd0c0,0x3a5a78],[2.2,-3.2,-.3,0xf2a0a0,0x8a3b2d]].forEach(([x,z,ry,c,k])=>dom(H,x,z,ry,c,k,.42));strom(H,-3.2,-2.2,.9,1);strom(H,3.2,-2.4,.95,2);smrek(H,-1,-5.5,1);smrek(H,1.5,-6,1.2);lampa(H,1.75,-1);
[[-1.35,-.3],[-.95,-2.1],[.55,-.8]].forEach(([x,z])=>{const p=spendlik(0x2f7fd6,'kriz');p.position.set(x,.06,z);H.add(p);sp.push(p)});
dH.g.position.set(-.25,.06,.75);dH.g.scale.setScalar(1.08);lH.g.position.set(1.2,.06,.1);lH.g.scale.setScalar(1.08);lH.g.rotation.y=-.45;H.add(dH.g,lH.g,lupa);
kus(lupa,new T.TorusGeometry(.27,.048,14,40),lesk(0x27324a),0,.48,0);kus(lupa,new T.CircleGeometry(.24,32),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.35,roughness:.05,side:T.DoubleSide,depthWrite:false}),0,.48,0).castShadow=false;kus(lupa,va(.04,.048,.36,12),mat(0x8a5a34),0,.07,0);
for(let i=0;i<10;i++)hv.push(svit(H,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
const T1=3.2,vyska=(g,t,a)=>g.scale.setScalar(Math.max(.001,pruz(t,a,.45)));
film('doplatky',[
{kres:(t,d)=>{
 if(t<T1){pA.z(.7,t,0);lA.z(.8,t,1);pA.h.rotation.set(-.05,.1+.1*Math.sin(t*1.6),.04*Math.sin(t*2));lA.h.rotation.set(.04+.1*Math.max(0,Math.sin(t*6))*os(t,1.6,1.9)*(1-os(t,2.4,2.7)),.2,.03*Math.sin(t*2.2));
  const k=os(t,.5,1.4),P=V3(mix(-.65,-.25,k),mix(1.3,1.65,k)+.03*Math.sin(t*3),mix(.75,.65,k));krA.position.copy(P);krA.rotation.set(-.05,.05,.06*Math.sin(t*2.5));poza(pA,[0,.1,0],[0,0]);poza(lA,[0,0],[0,0]);siahni(pA,1,P.clone().add(V3(-.2,-.08,-.02)),[.4,-1,0]);siahni(lA,0,V3(.15,1.1,.2).lerp(V3(.1,1.55,.3),os(t,1.4,2)),[-1,-.5,0]);siahni(lA,1,V3(1.0,1.08,.15),[1,-.4,0]);
  zmF.scale.setScalar(Math.max(.001,.6*pruz(t,1.5,.4)));zmF.visible=t>1.5;
  const u=t/T1;pohlad(kA,[mix(-.7,.3,u),mix(3,2.8,u),mix(11.6,10.3,u)],[0,1.8,0],-150);return[A,kA]}
 const s=t-T1,o=os(s,.5,.8);pkB.userData.position.z=.06+.3*o+.015*Math.sin(s*14)*(1-os(s,.8,1.2))*o;lB.z(s>1.4?0:.6,s,1);lB.h.rotation.set(.06,.15,.1*Math.sin(s*2.2));
 poza(lB,[0,0],[0,0]);siahni(lB,1,V3(-.05,1.3,.2),[1,-.6,0]);siahni(lB,0,V3(-1.25,1.08,.25),[-1,-.4,0]);
 miB.forEach((m,i)=>{const a=.7+i*.18,u=os(s,a,a+.3);m.visible=s>a;m.position.set(-.95+i*.17,1.065+(1-u*u)*.9,.3+.06*(i%2))});
 oB.visible=s>1.1;vyska(oB,s,1.1);oB.position.set(.55,2.55+.06*Math.sin(s*4),.3);oB.rotation.z=.1*Math.sin(s*3);
 const u=s/(d-T1);pohlad(kB,[mix(.6,-.2,u),2.9,mix(10.4,9.6,u)],[0,1.75,0],-140);return[B,kB]},
 text:t=>{if(t<T1)titul(t+1,['Hradí poisťovňa.','Zmluva platí.'],450,104);else{titul(t-T1,['Môže lekár','pýtať peniaze?'],450,108)}zdroj(Z)}},
{veta:1,kres:(t,d)=>{pC.z(os(t,.6,.9),t,0);lC.z(.8,t,1);const vrt=Math.sin(t*9)*.22*os(t,.2,.5)*(1-os(t,1.4,1.8));lC.h.rotation.set(.02,-.2+vrt,0);pC.h.rotation.set(-.04,.2,.06*Math.sin(t*3));
 const k=os(t,.4,1.1),x=-.78*k;kopa.position.set(x*0,0,0);kopa.children.forEach((m,i)=>m.position.set(-.2*k+.012*Math.sin(i*3),.97+i*.052,.35));
 poza(pC,[0,0],[0,0]);poza(lC,[0,0],[0,0]);siahni(pC,1,V3(-.46*1+.0,mix(1.2,1.05,k),.5),[.4,-1,0]);siahni(pC,0,V3(-1.35,.95,.4),[-1,-.4,0]);siahni(lC,0,V3(.4,1.45+.05*Math.sin(t*9)*os(t,.2,.5),.75),[-.4,-1,.2]);siahni(lC,1,V3(1.35,.95,.4),[1,-.4,0]);
 nie.visible=t>.3;vyska(nie,t,.3);nie.position.set(0,2.18+.03*Math.sin(t*4),.55);nie.rotation.z=-.07+.02*Math.sin(t*3);
 xC.visible=t>1.1;xC.position.set(.02,1.5,.8);xC.scale.setScalar(Math.max(.001,.7*pruz(t,1.1,.35)));
 const u=t/d;pohlad(kC,[mix(-.5,.4,u),2.8,mix(10.8,9.9,u)],[0,1.75,0],-180);return[C,kC]},text:t=>{titul(t+.05,['Za plne hradené','neplatíš'],450,108);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const x=os(t,1.0,1.35),otv=os(t,1.7,2.4);pD.z(t<1.6?-.7:.8,t,0);lD.z(t<1.6?0:.9,t,1);pD.h.rotation.set(.1*(1-otv),.15,.08*(1-otv));lD.h.rotation.set(.02,.05*Math.sin(t*2),.04*Math.sin(t*2.4));
 bub.visible=t<2.2;bub.position.set(-.18,2.8,.25);bub.scale.setScalar(Math.max(.001,pruz(t,.1,.4)*(1-os(t,1.9,2.2))));
 kriz3.visible=t>1&&t<2.2;kriz3.position.set(-.18,2.89,.32);kriz3.scale.set(Math.max(.001,x*(1-os(t,1.9,2.2))),1-os(t,1.9,2.2)+.001,1);
 dvere.rotation.y=1.75*otv;poza(pD,[0,.1,0],[0,.1,0]);poza(lD,[0,0],[0,0]);siahni(lD,0,V3(.45,1.05,.0).lerp(V3(-.05,1.5,.1),otv),[-1,-.6,0]);siahni(lD,1,V3(1.35,1.05,-.4),[1,-.4,0]);
 const u=t/d;pohlad(kD,[mix(.5,-.4,u),2.8,mix(11,10.1,u)],[0,1.75,0],-140);return[D,kD]},text:t=>{titul(t+.05,['Ošetrenie platbou','nepodmieňuje'],450,100);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const pon=os(t,.15,.8),odm=os(t,.9,1.3),spat=os(t,1.7,2.4);pE.z(odm>.5?-.2:.8,t,0);lE.z(.5,t,1);
 lE.h.rotation.set(.02,.15+.28*Math.sin(t*8)*os(t,1,1.3)*(1-os(t,2.2,2.6)),0);pE.h.rotation.set(.08*spat,-.1,.05*Math.sin(t*2));
 const pr=pon*(1-spat),O=V3(mix(-.55,-.2,pr),mix(1.25,1.55,pr),mix(.9,.75,pr)),Dp=V3(mix(-1.25,-.62,pr),mix(1.15,1.2,pr),mix(.9,.9,pr));
 oE.position.copy(O);oE.scale.setScalar(.62);oE.rotation.set(-.1,.15,.08*Math.sin(t*4));darcek.position.copy(Dp);darcek.scale.setScalar(.8);darcek.rotation.y=.3;
 poza(pE,[0,0],[0,0]);poza(lE,[0,0],[0,0]);siahni(pE,1,O.clone().add(V3(-.24,-.1,-.03)),[.5,-1,0]);siahni(pE,0,Dp.clone().add(V3(0,-.14,-.05)),[-1,-.6,0]);
 siahni(lE,0,V3(.8,1.1,.6).lerp(V3(.38,1.62+.03*Math.sin(t*8),.75),odm),[-.5,-1,.1]);siahni(lE,1,V3(1.4,.95,.55),[1,-.4,0]);
 xE.visible=t>1.15;xE.position.set(0,2.35+.04*Math.sin(t*4),.6);xE.scale.setScalar(Math.max(.001,pruz(t,1.15,.4)));
 const u=t/d;pohlad(kE,[mix(-.4,.4,u),2.8,mix(10.9,10,u)],[0,1.75,0],-130);return[E,kE]},text:t=>{titul(t+.05,['Ani darček,','ani protislužbu'],450,108);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const k=os(t,.4,1);pF.z(.6,t,0);pF.h.rotation.set(-.12*k,-.05+.15*os(t,2.6,3),.04*Math.sin(t*2));
 const i=Math.min(3,Math.floor(Math.max(0,t-1.1)/.65));ram.forEach(e=>e.visible=t>1.1);const yy=.33-i*.34;ram[0].position.y=yy+.16;ram[1].position.y=yy-.14;ram[2].position.y=ram[3].position.y=yy+.01;ram[2].scale.y=ram[3].scale.y=.75;
 const H0=V3(-.62,1.5,.45),cil=V3(-.55,mix(2.2,2.55-i*.34,os(t,1,1.3)),-1.6),v=cil.clone().sub(H0),l=v.length()*.5*(.3+.7*k);v.normalize();uk.position.copy(H0).addScaledVector(v,l/2);uk.scale.set(1,l,1);uk.quaternion.setFromUnitVectors(V3(0,1,0),v);uk.children[1].scale.set(1,1/l,1);
 poza(pF,[0,0],[0,0]);siahni(pF,1,H0,[1,-.8,0]);const P=V3(-1.35,1.15,.75);siahni(pF,0,P.clone().add(V3(.02,-.2,0)),[-1,-.3,0]);doF.position.copy(P);doF.rotation.set(-.1,.45,.1);doF.visible=false;
 const u=t/d;pohlad(kF,[mix(.5,-.3,u),2.8,mix(11,10,u)],[0,1.85,0],-180);return[F,kF]},text:t=>{titul(t,['Služby navyše?','Pozri cenník'],450,108);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const q=os(t,1.5,1.9);pG.z(q>.5?1:-.2,t,0);oP.z(.8,t,2);pG.h.rotation.set(.02+.1*Math.max(0,Math.sin((t-1.8)*8))*os(t,1.8,2)*(1-os(t,2.4,2.7)),.05,.1*(1-q)+.02*Math.sin(t*2));oP.h.rotation.set(.04*Math.sin(t*6),-.2,.04*Math.sin(t*2));poza(oP,[.5,.2,1.2],[.5,.2,1.2]);
 const p=hl(pG,.385,-.04,.1);tG.position.copy(p);tG.rotation.set(0,pG.g.rotation.y,.2);poza(pG,[0,0],[0,0]);siahni(pG,1,hl(pG,.43,-.17,.12),[1,-.6,.3]);siahni(pG,0,V3(-1.05,1.3+.08*Math.sin(t*4)*(1-q),.85),[-1,-.7,.2]);
 vl.forEach((w,i)=>{w.position.set(p.x+.08,p.y+.18,p.z+.05);w.rotation.z=PI*.02;w.material.opacity=Math.max(0,Math.sin(t*7-i*1.2))});
 op.position.set(.75,2.15+.03*Math.sin(t*2.5),.35);op.scale.setScalar(Math.max(.001,.9*pruz(t,.25,.45)));
 oG.visible=t<1.5;oG.scale.setScalar(Math.max(.001,.8*pruz(t,.1,.35)*(1-os(t,1.3,1.5))));oG.position.set(-1.15,2.75+.05*Math.sin(t*4),.5);fG.visible=t>=1.5;fG.scale.setScalar(Math.max(.001,.8*pruz(t,1.5,.4)));fG.position.set(-1.15,2.75,.5);
 const u=t/d;pohlad(kG,[mix(-.5,.35,u),2.8,mix(10.8,10,u)],[0,1.75,0],-150);return[G2,kG]},text:t=>{titul(t+.05,['Nie si si istý?','Volaj poisťovňu'],450,104);zdroj(Z)}},
{veta:6,kres:(t,d)=>{dH.z(t);dH.g.position.y=.06+.09*Math.abs(Math.sin(t*3.8))*(1-.7*os(t,2,3));dH.g.rotation.y=.12*Math.sin(t*1.7);poza(dH,[.8,.6,.6],[.25,2.6+.2*Math.sin(t*8),.1]);
 const h=ruk(dH,0);lupa.position.set(h.x-.02,h.y-.06,h.z+.08);lupa.rotation.set(0,.2*Math.sin(t*2),.15+.1*Math.sin(t*3));
 lH.z(.9,t,1);lH.h.rotation.set(.03,.2,.05*Math.sin(t*2));poza(lH,[.1,.15,.2],[.2,2.5+.25*Math.sin(t*7),.3]);
 sp.forEach((p,i)=>{const a=.2+i*.35;p.visible=t>a;const u=os(t,a,a+.35);p.position.y=.06+(1-u*u)*1.6;p.scale.setScalar(1.25*(1+.08*Math.max(0,Math.sin(t*5-i*2))*u))});
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.8*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;pohlad(kH,[mix(.7,-.5,u),mix(4.4,3.8,u),mix(12.4,11.2,u)],[0,1.25,0],-40);return[H,kH]},text:t=>{titul(t+.05,['Nájdi si','svojho lekára'],450,112);adresa(t-1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
