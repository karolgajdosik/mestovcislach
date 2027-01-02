import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,strom,lampa,trava,chodnik,riadok,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 580/2004 Z. z., § 9d',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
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
// 1a: vlak prechádza cez hranicu
A=svet({sl:[-6,9,8],si:2.5,n:['#2a4a90','#7ab0e0','#ffe0b0'],hm:0xc0d8c8}),kA=kam(),krajina=new T.Group(),vlak=new T.Group(),kolA=[],pA=pacient(),dym=[];
A.add(krajina,vlak);
for(let i=0;i<26;i++){const x=-8+i*1.45;strom(krajina,x+R(i)*.5,-4.5-3*R(i+2),.65+.4*R(i+5),i)}
for(let i=0;i<9;i++){const x=-6+i*3.6;kus(krajina,kv(1,.85,.8,.04),mat([0xf2b46a,0xf6e6c4,0x9fc8d8][i%3]),x,.42,-9.5);kus(krajina,new T.ConeGeometry(.82,.6,4),mat(0xb0432f),x,1.15,-9.5,0,PI/4)}
{const g=new T.Group();for(const x of[-1.15,1.15])kus(g,va(.06,.06,4.4,12),mat(0xc9d2dc),x,2.2,0);kus(g,kv(2.5,.1,.1,.02),mat(0xc9d2dc),0,4.75,0);kus(g,kv(2,1.05,.08,.05),lesk(0x1f4fa8),0,4.12,0);plocha(g,1.9,.98,760,392,q=>{q.fillStyle='#1f4fa8';q.fillRect(0,0,760,392);q.fillStyle='#ffd23e';q.font='700 56px SG';q.textAlign='center';q.textBaseline='middle';for(let i=0;i<12;i++){const a=i*PI/6;q.fillText('★',380+Math.cos(a)*120,130+Math.sin(a)*90)}q.fillStyle='#fff';q.font='700 100px SG';q.fillText('HRANICA',380,316)},0,4.12,.05,true);g.position.set(0,0,-2.2);krajina.add(g);A.userData2=g}
{kus(A,kv(40,.08,.08,.02),lesk(0x8d97a5),0,.12,.5);kus(A,kv(40,.08,.08,.02),lesk(0x8d97a5),0,.12,-.5);kus(A,kv(40,.05,1.6,.01),mat(0x8a7a6a),0,.03,0);
 const prazce=new T.Group();for(let i=-30;i<30;i++)kus(prazce,kv(.18,.06,1.45,.01),mat(0x5a3a2a),i*.5,.07,0);A.add(prazce);A.userData3=prazce;
 const c=lesk(0x17a377),bi=lesk(0xf6f4ee),t=mat(0x222a38),vozen=(x,okna)=>{const g=new T.Group();kus(g,kv(4.5,.25,1.4,.08),t,0,.55,0);kus(g,kv(4.6,.95,1.5,.1),c,0,1.12,0);kus(g,kv(4.62,.14,1.52,.03),lesk(0xffd23e),0,1.38,0);kus(g,kv(4.6,.42,1.5,.14),bi,0,2.92,0);kus(g,kv(4.4,1.2,.08,.02),mat(0x2a6a80),0,2.15,-.68);for(const X of okna)kus(g,kv(.16,1.14,1.5,.04),bi,X,2.14,0);for(const X of[-1.6,-.85,.85,1.6])for(const s of[-1,1]){const w=new T.Group();w.position.set(X,.4,s*.6);kus(w,va(.3,.3,.14,28),t,0,0,0,PI/2);kus(w,va(.13,.13,.16,18),lesk(0xc9d2dc),0,0,0,PI/2);kus(w,kv(.05,.26,.18,.01),mat(0x59657a));g.add(w);kolA.push(w)}g.position.x=x;vlak.add(g)};
 vozen(0,[-2.22,-.95,.95,2.22]);vozen(-4.75,[-2.22,-1.1,0,1.1,2.22]);vozen(4.75,[-2.22,-1.1,0,1.1,2.22])}
pA.g.position.set(0,.45,.15);pA.g.scale.setScalar(1.15);vlak.add(pA.g);for(const[x,c]of[[-1.55,0x3aa7e8],[1.55,0xf2645a]]){kus(vlak,kv(.6,.85,.16,.08),mat(c),x,1.8,-.45);kus(vlak,kv(.4,.22,.14,.08),mat(c),x,2.35,-.45)}kus(vlak,kv(.52,.3,.3,.08),lesk(0xffc23d),-1.55,1.72,.2);
// 1b: ambulancia v inej krajine, účet
const B=izba({bg:['#1a2450','#4a5a90','#e0b890'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9fc8ff}),kB=kam(),pB=pacient(),lB=lekarka({tr:0x4a7ad0,no:0x2a3a78,typ:'kratke',vl:0x14100f,ko:0xc98a62,ok:true}),uB=doklad('ÚČET','#c8307a',.56),oB=new T.Group();
podlaha(B,0xb8a890);stena(B,0xe8d0a8,-1.9);
{const g=new T.Group();kus(g,kv(1.5,1.35,.08,.03),mat(0xfaf4e8));plocha(g,1.36,1.22,560,500,q=>{const a=q.createLinearGradient(0,0,0,500);a.addColorStop(0,'#6ab4f0');a.addColorStop(1,'#ffd8a0');q.fillStyle=a;q.fillRect(0,0,560,500);const c=['#c8643a','#e8a860','#d87a5a','#f0c890'];for(let i=0;i<7;i++){const x=i*82-10,h=150+130*R(i+4);q.fillStyle=c[i%4];q.fillRect(x,500-h,74,h);q.fillStyle='#8a3b2d';q.beginPath();q.moveTo(x-4,500-h);q.lineTo(x+37,500-h-60-40*(i%2));q.lineTo(x+78,500-h);q.fill();q.fillStyle='#fff6c8';for(let j=0;j<3;j++)q.fillRect(x+26,520-h+j*44,22,28)}},0,0,.045,true);kus(g,kv(.05,1.24,.03,.01),mat(0xfaf4e8),0,0,.07);g.position.set(-.95,2.55,-1.76);B.add(g)}
kriz(B,.35,3.1,-1.72,.42);napis(B,'CLINIC',1.15,3.1,-1.74,.9,{v:130,f:'#fff',bg:'#2a4a9a',pomer:3});
kus(B,kv(1.5,.9,.6,.05),mat(0xf7faf6),.75,.45,.05);kus(B,kv(1.66,.08,.75,.03),mat(0x4a7ad0),.75,.94,.05);
kus(B,kv(.42,.16,.3,.04),mat(0x27324a),1.15,1.06,.05);kus(B,kv(.24,.03,.18,.01),sv(0x8fe8ff),1.15,1.15,.08);rastlina(B,-1.9,-1.1);
lB.g.position.set(.95,0,-.55);lB.g.scale.setScalar(1.3);lB.g.rotation.y=-.5;pB.g.position.set(-.8,0,.4);pB.g.scale.setScalar(1.2);pB.g.rotation.y=.55;B.add(lB.g,pB.g,uB,oB);
plocha(oB,.62,.78,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=24;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,true);
// 2: poisťovňa doma: hradené aj u nás / nehradené
const C=izba({bg:['#0c2f33','#1c6a62','#7fd6b8'],si:2.1,am:.34,hi:.55,R0:6,sl:[-5,7,7],kon:0x6fffd0}),kC=kam(),urC=clovek({tr:0x2f6fd6,no:0x2b3550,typ:'dlhe',vl:0x1f140e,ok:true}),karty=[];
podlaha(C,0x9fc0b0);stena(C,0x1f7a68,-1.9);
for(let i=-6;i<7;i++)kus(C,kv(.06,7,.02,.008),mat(0x2a8a76),i*.62,3.5,-1.79);
napis(C,'POISŤOVŇA U NÁS',0,.62,.17,2.3,{v:64,f:'#fff',bg:'#14584c',pomer:6});
[[-.78,'HRADENÉ',true,'#17a377'],[.78,'NEHRADENÉ',false,'#b23b3b']].forEach(([x,s,ok,c])=>{const g=new T.Group();kus(g,kv(1.36,1.42,.08,.08),mat(0xfffdf4,{roughness:.6}));napis(g,s,0,.46,.05,1.2,{v:84,f:'#fff',bg:c,pomer:4.4});if(ok){kus(g,va(.035,.035,.5,10),mat(0x27324a),-.16,-.02,.08,0,0,.5);kus(g,new T.TorusGeometry(.19,.05,12,28),lesk(0x27324a),.08,.17,.08);kus(g,new T.CircleGeometry(.16,24),sv(0x9fe0ff),.08,.17,.075)}else{kus(g,gu(.2),lesk(0xffc23d),0,.02,.08,0,0,0,[1,1,.35]);for(let i=0;i<8;i++){const a=i*PI/4;kus(g,ka(.022,.1),lesk(0xffc23d),Math.cos(a)*.31,.02+Math.sin(a)*.31,.07,0,0,a-PI/2)}}const z=znak(ok);z.position.set(0,-.5,.12);z.scale.setScalar(.75);g.add(z);g.position.set(x,2.55,-1.4);C.add(g);karty.push([g,z])});
urC.g.position.set(0,0,-.75);urC.g.scale.setScalar(1.15);C.add(urC.g);
kus(C,kv(3,.95,.6,.06),mat(0xf7faf6,{roughness:.4}),0,.475,-.15);kus(C,kv(3.15,.09,.75,.03),mat(0xd9a867),0,.99,-.15);kus(C,kv(3.02,.05,.03,.01),sv(0x3df5b0),0,.3,.16);
const pC=pacient(),uC=doklad('ÚČET','#c8307a',.44);pC.g.position.set(-1.25,0,.75);pC.g.scale.setScalar(.95);pC.g.rotation.y=.75;C.add(pC.g,uC);rastlina(C,1.9,-.5);
// 3: dve kopy mincí
const D=izba({bg:['#241a40','#5a4a80','#d8a0a0'],si:2.3,am:.38,hi:.6,R0:6,sl:[-5,8,7],kon:0x8fb8ff}),kD=kam(),dD=kapsula(),mince=[[],[]],strop=new T.Group(),rozdiel=new T.Group();
podlaha(D,0x6a4a80);stena(D,0x3a2a68,-1.9);
kus(D,kv(3.7,.12,1.3,.04),mat(0xd9a867,{roughness:.6}),0,.9,0);for(const x of[-1.65,1.65])for(const z of[-.5,.5])kus(D,va(.06,.06,.86,12),mat(0x8a5f3a),x,.43,z);
{const z=mat(0xe9b83c,{roughness:.28,metalness:.75,envMapIntensity:1.3}),ob=mat(0xc8902a,{roughness:.3,metalness:.75});[[-.95,14],[.15,9]].forEach(([x,n],k)=>{for(let i=0;i<n;i++){const g=new T.Group();kus(g,va(.34,.34,.1,40),z);kus(g,new T.TorusGeometry(.33,.014,8,40),ob,0,.05,0,PI/2);kus(g,va(.22,.22,.104,32),ob);g.userData=[x+.025*(R(i+k*20)-.5)*2,1.01+i*.108];D.add(g);mince[k].push(g)}})}
const cedulka=(s,x,c)=>{napis(D,s,x,.62,.68,1.14,{v:84,f:'#fff',bg:c,pomer:3.4})};cedulka('cena tam',-.95,'#c8307a');cedulka('úhrada u nás',.28,'#17a377');
for(let i=0;i<14;i++)kus(strop,kv(.11,.035,.035,.01),sv(0x3df5b0),-1.18+i*.155,0,0);strop.position.set(-.2,1.96,.4);D.add(strop);
napis(rozdiel,'rozdiel platíš ty',0,0,0,1.5,{v:64,f:'#3a2400',bg:'#ffd23e',pomer:4.6});kus(rozdiel,new T.ConeGeometry(.1,.22,4),sv(0xffd23e),-.6,-.24,0,0,0,PI+.6);rozdiel.position.set(.1,2.75,.4);D.add(rozdiel);
dD.g.position.set(1.36,0,.75);dD.g.scale.setScalar(.92);dD.g.rotation.y=-.5;D.add(dD.g);
// 4: súhlas ešte pred cestou
const E=izba({bg:['#122a44','#3a6a80','#b8d8d8'],si:2.1,am:.38,hi:.6,R0:6,sl:[-5,8,7],kon:0x9fc8ff}),kE=kam(),urE=clovek({tr:0x2f6fd6,no:0x2b3550,typ:'dlhe',vl:0x1f140e,ok:true}),pE=pacient(),lis=new T.Group(),peciat=new T.Group(),odtlacok=new T.Group(),kufor=new T.Group(),lietadlo=new T.Group();
podlaha(E,0x8fa8ac);stena(E,0x3a7a8a,-1.9);
{const g=new T.Group();kus(g,kv(1.5,1.1,.05,.02),mat(0xfaf4e8));plocha(g,1.4,1,700,500,q=>{q.fillStyle='#8fd0f0';q.fillRect(0,0,700,500);q.fillStyle='#fff';for(const[x,y]of[[130,120],[540,90],[480,250]]){q.beginPath();q.ellipse(x,y,90,34,0,0,7);q.fill()}q.save();q.translate(350,240);q.rotate(-.25);q.fillStyle='#14584c';q.beginPath();q.roundRect(-190,-34,380,68,34);q.fill();q.beginPath();q.moveTo(-20,0);q.lineTo(-110,-150);q.lineTo(-50,-150);q.lineTo(70,0);q.lineTo(-50,150);q.lineTo(-110,150);q.fill();q.beginPath();q.moveTo(-170,0);q.lineTo(-215,-80);q.lineTo(-175,-80);q.lineTo(-115,0);q.fill();q.restore();q.fillStyle='#14305c';q.font='700 76px SG';q.textAlign='center';q.fillText('PRED CESTOU',350,460)},0,0,.035,true);g.position.set(-.85,2.9,-1.76);E.add(g)}
napis(E,'POISŤOVŇA',.95,3.2,-1.74,1.45,{v:76,f:'#fff',bg:'#14584c',pomer:4.6});
kus(E,kv(2.2,.95,.65,.06),mat(0xf7faf6,{roughness:.4}),.45,.475,0);kus(E,kv(2.35,.09,.8,.03),mat(0xd9a867),.45,.99,0);
urE.g.position.set(.85,0,-.65);urE.g.scale.setScalar(1.2);urE.g.rotation.y=-.25;pE.g.position.set(-1.25,0,.55);pE.g.scale.setScalar(1.15);pE.g.rotation.y=.55;E.add(urE.g,pE.g,lis,peciat,kufor);
kus(lis,kv(.78,.025,.52,.006),mat(0xfffdf4,{emissive:0x222218}));for(let i=0;i<4;i++)kus(lis,kv(.5,.006,.028,.002),mat(0x8b98a6),-.06,.016,-.17+i*.09);lis.position.set(.15,1.05,.08);
napis(odtlacok,'SÚHLAS',0,0,0,.66,{v:120,f:'#0d7a50',pomer:3,rx:-PI/2});odtlacok.position.set(.02,.02,.1);odtlacok.scale.setScalar(1.05);lis.add(odtlacok);
kus(peciat,kv(.34,.12,.2,.03),mat(0x27324a),0,.06,0);kus(peciat,va(.05,.07,.18,14),lesk(0xc98a4a),0,.2,0);kus(peciat,gu(.1),lesk(0xc98a4a),0,.32,0);
{kus(kufor,kv(.66,.82,.34,.1),lesk(0xd8402f),0,.5,0);for(const x of[-.17,.17])kus(kufor,kv(.07,.83,.35,.015),mat(0x8a2418),x,.5,0);for(const x of[-.13,.13])kus(kufor,va(.018,.018,.34,8),lesk(0xc9d2dc),x,1.05,0);kus(kufor,kv(.34,.07,.09,.03),mat(0x222a38),0,1.23,0);for(const x of[-.24,.24])kus(kufor,va(.07,.07,.28,16),mat(0x14181f),x,.07,0,PI/2)}
kufor.position.set(-1.1,0,1.25);kufor.scale.setScalar(.85);rastlina(E,1.95,-1.2);
// 5: doma za stolom: účet, správa, 6 mesiacov, obálka do schránky
const F=izba({bg:['#3a2416','#8a5a34','#e0a870'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9ff0d8}),kF=kam(),pF=pacient(),mes=[],uF=doklad('ÚČET','#c8307a',.5),spF=doklad('SPRÁVA','#2f7fd6',.5),ob=obalka('ŽIADOSŤ'),schranka=new T.Group(),iskF=[];
podlaha(F,0x8a5a3a);stena(F,0xc8885a,-1.9);
{const g=new T.Group();kus(g,kv(3.2,1.34,.07,.06),mat(0xfffdf6,{roughness:.5}));kus(g,kv(3.22,.24,.09,.04),lesk(0xc8102e),0,.6,0);for(let i=0;i<6;i++){const m=new T.Group();m.position.set(-1+(i%3)*1,.2-Math.floor(i/3)*.54,.07);const off=new T.Group(),on=new T.Group();kus(off,kv(.9,.46,.06,.05),mat(0xdfe4e9));napis(off,`${i+1}. mesiac`,0,0,.035,.8,{v:96,f:'#5a6a7a',pomer:2.6});kus(on,kv(.9,.46,.07,.05),lesk(0x17a377));napis(on,`${i+1}. mesiac`,0,0,.04,.8,{v:96,f:'#ffffff',pomer:2.6});m.add(off,on);g.add(m);mes.push([m,off,on])}g.position.set(0,2.85,-1.65);F.add(g)}
kus(F,kv(2.3,.1,1,.04),mat(0xa8713f,{roughness:.6}),-.35,.95,.1);for(const x of[-1.4,.7])for(const z of[-.28,.48])kus(F,va(.05,.05,.92,12),mat(0x6b4630),x,.46,z);
pF.g.position.set(-.55,0,-.65);pF.g.scale.setScalar(1.18);F.add(pF.g,uF,spF,ob,schranka);
{const z=lesk(0xffc23d);kus(schranka,va(.06,.07,.95,14),mat(0x27324a),0,.48,0);kus(schranka,kv(1.02,.72,.5,.14),z,0,1.3,0);kus(schranka,kv(.94,.05,.04,.01),mat(0x3a2a10),0,1.5,.255);napis(schranka,'POŠTA',0,1.18,.256,.7,{v:110,f:'#3a2a10',pomer:3.4})}
schranka.position.set(1.12,0,.25);schranka.rotation.y=-.2;
kus(F,va(.13,.11,.24,24),lesk(0x35c98e),-1.3,1.12,.05);for(let i=0;i<10;i++)iskF.push(svit(F,0xffd23e,0,0,0,.18,.9));
// 6: Dopi pred ambulanciou s telefónom
const H=svet({sl:[-6,8,8],si:2.6,n:['#1a3a70','#4aa0b8','#ffe0b0'],hm:0xb8d0b0}),kH=kam(),dH=kapsula(),tel=new T.Group(),lH=lekarka({ok:true}),pH=pacient(),hv=[],spH=new T.Group();
chodnik(H,.7,3);trava(H,900,-6,6,-7,-1);strom(H,-2.9,-3.6,1.15,1);strom(H,2.9,-4,1.2,2);lampa(H,-2,-.9);
kus(H,kv(3.6,2.5,1.2,.06),mat(0xf6e6c4,{roughness:.95}),0,1.25,-2.9);kus(H,kv(3.8,.2,1.35,.05),mat(0x14584c),0,2.6,-2.9);napis(H,'AMBULANCIA',0,2.18,-2.27,2,{v:80,f:'#fff',bg:'#17a377',pomer:5});kus(H,kv(.8,1.65,.06,.02),mat(0x0f5f4a),0,.83,-2.28);for(const x of[-1.15,1.15])okno(H,x,1.15,-2.26,0,.85);
lH.g.position.set(-1.38,.06,-.5);pH.g.position.set(1.4,.06,-.55);lH.g.scale.setScalar(1.05);pH.g.scale.setScalar(1.05);lH.g.rotation.y=.35;pH.g.rotation.y=-.35;
dH.g.position.set(0,.06,.8);dH.g.scale.setScalar(1.05);H.add(dH.g,tel,lH.g,pH.g);
kus(tel,kv(.46,.84,.06,.05),lesk(0x1c2230));plocha(tel,.4,.76,300,570,q=>{q.fillStyle='#eafff5';q.fillRect(0,0,300,570);q.fillStyle='#17a377';q.fillRect(0,0,300,110);q.fillStyle='#fff';q.font='700 50px SG';q.textAlign='center';q.fillText('Lekári',150,74);for(let i=0;i<4;i++){const y=135+i*106;q.fillStyle='#fff';q.fillRect(14,y,272,90);q.fillStyle='#3df5b0';q.beginPath();q.arc(60,y+45,26,0,7);q.fill();q.fillStyle='#0b3a2c';q.fillRect(52,y+41,16,8);q.fillRect(56,y+37,8,16);q.fillStyle='#9fb4ac';q.fillRect(104,y+22,150,16);q.fillRect(104,y+54,104,13)}},0,0,.034,true);
for(let i=0;i<10;i++)hv.push(svit(H,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
const T1=3.05;
film('doplatky',[
{kres:(t,d)=>{
 if(t<T1){const v=2.4,x=v*(.75-t);krajina.position.x=x;A.userData3.position.x=(x%.5);kolA.forEach(w=>w.rotation.z=-t*v/.3);vlak.position.y=.015*Math.sin(t*19);
  pA.z(.9,t,0);pA.h.rotation.set(.02,.22*Math.sin(t*1.9),.05*Math.sin(t*2.3));poza(pA,[0,.1,0],[0,0]);siahni(pA,1,V3(.55,2.0+.14*Math.sin(t*9),.8),[1,-1,0]);
  const u=t/T1;pohlad(kA,[mix(-1.1,.5,u),mix(3,2.5,u),mix(13.2,11.6,u)],[0,2,0],-200);return[A,kA]}
 const s=t-T1,k=os(s,.5,1.4);pB.z(s>1.9?-.5:.3,s,0);lB.z(.6,s,1);pB.h.rotation.set(.05+.2*os(s,1.3,1.6),-.05,.08*os(s,1.9,2.3));lB.h.rotation.set(.04,.2,.03*Math.sin(s*2));
 const P=V3(mix(.4,-.17,k),mix(1.35,1.42,k)+.12*Math.sin(PI*k),mix(.15,.65,k));uB.position.copy(P);uB.rotation.set(-.1,.1,-.05+.03*Math.sin(s*3));
 poza(lB,[0,0],[0,0]);poza(pB,[0,0],[0,0]);const o=os(s,1.5,1.9);siahni(lB,0,P.clone().add(V3(.27,-.15,-.02)).lerp(V3(.45,1.2,.25),o),[-.3,-1,0]);siahni(pB,1,V3(-.45,.95,.8).lerp(P.clone().add(V3(-.27,-.17,0)),os(s,.6,1.2)),[.6,-1,0]);siahni(pB,0,V3(-1.35,1.05,.75),[-1,-.3,-.3]);
 oB.visible=s>1.8;oB.scale.setScalar(Math.max(.001,pruz(s,1.8,.45)));oB.position.set(-.35,2.75+.05*Math.sin(s*4),.5);oB.rotation.z=.1*Math.sin(s*3);
 const u=s/(d-T1);pohlad(kB,[mix(.6,-.2,u),2.7,mix(11,10.2,u)],[0,1.75,0],-110);return[B,kB]},
 text:t=>{if(t<T1)titul(t+1,['K lekárovi','za hranicami'],450,112);else{titul(t-T1,['Účet zaplatíš.','Vráti sa ti?'],450,104);zdroj(Z)}}},
{veta:1,kres:(t,d)=>{karty.forEach(([g,z],i)=>{const a=.15+i*1.1;g.scale.setScalar(.8+.2*pruz(t,a,.4)+.06*Math.max(0,1-Math.abs(t-a-.55)/.25));z.visible=t>a+.35;z.scale.setScalar(Math.max(.001,.75*pruz(t,a+.35,.4)))});
 urC.z(.6,t,2);urC.h.rotation.set(.03+.1*Math.max(0,Math.sin(t*7))*(1-os(t,.9,1.2)),mix(-.25,.25,os(t,1,1.5)),.03*Math.sin(t*2));poza(urC,[0,0],[0,0]);siahni(urC,0,V3(-.45,mix(1.15,1.7,os(t,.1,.5)*(1-os(t,1,1.3))),-.3),[-1,-.8,0]);siahni(urC,1,V3(.45,mix(1.15,1.7,os(t,1.2,1.6)),-.3),[1,-.8,0]);
 pC.z(t>1.5?-.2:.5,t,0);pC.h.rotation.set(-.15,.1+.25*os(t,1.1,1.6),0);const P=V3(-.72,1.28+.03*Math.sin(t*3),.72);uC.position.copy(P);uC.rotation.set(-.1,.15,.08);poza(pC,[0,0],[0,0]);siahni(pC,1,P.clone().add(V3(-.18,-.22,0)),[.4,-1,0]);
 const u=t/d;pohlad(kC,[mix(-.6,.45,u),2.7,mix(11,10.1,u)],[0,1.8,0],-180);return[C,kC]},text:t=>{titul(t+.05,['Len to, čo','hradí aj u nás'],450,108);zdroj(Z)}},
{veta:2,kres:(t,d)=>{mince.forEach((M,k)=>M.forEach((g,i)=>{const a=(k?.9:0)+i*.065,u=os(t,a,a+.22),[x,y]=g.userData;g.visible=t>a;g.position.set(x,y+(1-u*u)*1.3,0)}));
 const s=os(t,1.75,2.2);strop.visible=t>1.75;strop.scale.x=Math.max(.001,s);strop.position.x=-.2;
 mince[0].forEach((g,i)=>{if(i>=9){const u=os(t,2.3,2.7);g.position.x=g.userData[0]-.09*u;g.position.y=g.userData[1]+.03*u*(1+(i-9))+.02*Math.sin(t*5)*u}});
 rozdiel.visible=t>2.5;rozdiel.scale.setScalar(Math.max(.001,pruz(t,2.5,.4)));rozdiel.position.y=2.86+.04*Math.sin(t*4);
 dD.z(t,true);dD.g.rotation.y=-.55;poza(dD,[.1,.1,.2],[.2,mix(.3,2.1,os(t,1.6,2)),.2]);
 const u=t/d;pohlad(kD,[mix(.4,-.3,u),2.9,mix(12.4,11.8,u)],[0,1.65,0],-120);return[D,kD]},text:t=>{titul(t,['Najviac toľko,','koľko stojí doma'],450,100);riadok('príklad',64,640,40,'#ffd23e',500,os(t,.5,.8));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const dole=os(t,1.25,1.5)*(1-os(t,1.75,2.05)),hore=os(t,.5,1.0);
 peciat.position.set(mix(.75,.17,hore)+.8*os(t,1.95,2.3),mix(1.04,1.5,hore*(1-os(t,2,2.4)))-(.43)*dole,mix(.05,.2,hore));odtlacok.visible=t>1.5;const zd=os(t,2.25,2.8);lis.position.set(mix(.15,.02,zd),mix(1.05,1.72,zd),mix(.08,.5,zd));lis.rotation.x=zd*PI/2*.92;
 urE.z(.6,t,1);urE.h.rotation.set(.12*(1-os(t,1.9,2.3)),-.2,.03*Math.sin(t*2));poza(urE,[0,0],[0,0]);siahni(urE,0,peciat.position.clone().add(V3(.02,.32,0)),[-1,.2,0]);siahni(urE,1,V3(1.25,1.1,.0).lerp(V3(.42,1.72,.48),zd),[1,-.5,-.2]);
 const r=os(t,2.2,2.9);pE.z(r>.5?1:.2,t,0);pE.h.rotation.set(.1-.15*r,.05+.15*Math.sin(t*1.5),0);poza(pE,[0,0],[0,0]);siahni(pE,1,V3(-.55,1.08,.4).lerp(V3(-.55,1.75+.1*Math.sin(t*10),.8),r),[1,-1,0]);siahni(pE,0,V3(kufor.position.x-.02,1.05,kufor.position.z),[-1,-.2,-.3]);
 const u=t/d;pohlad(kE,[mix(-.55,.35,u),mix(3.5,3.2,u),mix(11,10.2,u)],[0,1.7,0],-130);return[E,kE]},text:t=>{titul(t,['Niečo treba','schváliť vopred'],450,104);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const vloz=os(t,.9,1.6),let_=os(t,2.5,3.3);pF.z(let_>.8?1:.5,t,0);pF.h.rotation.set(.16*(1-os(t,1.6,2)),.35*let_+.03,.03*Math.sin(t*2));
 mes.forEach(([m,off,on],i)=>{const a=1.5+i*.22;on.visible=t>a;off.visible=!on.visible;m.scale.setScalar(1+.14*Math.max(0,1-Math.abs(t-a-.1)/.15))});
 const O=V3(-.25,1.38,.55),cil=V3(1.08,1.5,.52),P=O.clone().lerp(cil,let_);P.y+=.45*Math.sin(PI*let_);
 ob.position.copy(P);ob.rotation.set(-.15,-.1*let_,0);ob.visible=t>.6&&t<3.38;ob.scale.setScalar(os(t,.6,.9)*(1-.35*let_)*(1-os(t,3.25,3.38))+.001);
 [[uF,-1,.06],[spF,1,-.06]].forEach(([g,s,rz])=>{const Q=V3(-.25+s*.42,1.45+.03*Math.sin(t*3+s),.6).lerp(O.clone().add(V3(s*.05,0,-.06)),vloz);g.position.copy(Q);g.rotation.set(-.1,0,rz);g.scale.setScalar(1-.55*vloz);g.visible=t<1.6});
 poza(pF,[0,0],[0,0]);const L=t<1.6?uF.position.clone().add(V3(-.2,-.2,-.02)):P.clone().add(V3(-.4,-.1,-.05)),Pr=t<1.6?spF.position.clone().add(V3(.2,-.2,-.02)):P.clone().add(V3(.4,-.1,-.05));
 const pust=os(t,2.55,2.9);siahni(pF,0,L.lerp(V3(-1.15,1.08,.2),pust),[-1,-.5,0]);siahni(pF,1,Pr.lerp(V3(.15,1.08,.25),pust),[1,-.5,0]);
 iskF.forEach((e,i)=>{const u=(t-3.3)/.7;e.visible=u>0&&u<1;const a=i*2*PI/10;e.position.set(1.12+Math.cos(a)*(.4+.35*u),1.4+Math.sin(a)*(.4+.35*u),.6);e.material.opacity=1-u});
 const u=t/d;pohlad(kF,[mix(.45,-.35,u),2.9,mix(11,10.2,u)],[0,1.8,0],-185);return[F,kF]},text:t=>{titul(t,['Žiadosť podaj','do 6 mesiacov'],450,108);zdroj(Z)}},
{veta:5,kres:(t,d)=>{dH.z(t);dH.g.position.y=.06+.09*Math.abs(Math.sin(t*3.8))*(1-.7*os(t,2,3));dH.g.rotation.y=.14*Math.sin(t*1.7);poza(dH,[.9,.55,.5],[.25,2.7+.2*Math.sin(t*8),.1]);
 const h=ruk(dH,0);tel.position.set(h.x-.05,h.y+.34,h.z+.08);tel.rotation.set(-.05,.15+.1*Math.sin(t*2),.08+.04*Math.sin(t*3));
 lH.z(.8,t,1);pH.z(.8,t,2);lH.h.rotation.set(.03,.15,.04*Math.sin(t*2));pH.h.rotation.set(.03,-.15,-.04*Math.sin(t*2.3));poza(lH,[.1,.15,.2],[.2,2.5+.25*Math.sin(t*7),.3]);poza(pH,[.2,2.5+.25*Math.sin(t*7+2),.3],[.1,.15,.2]);
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.8*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;pohlad(kH,[mix(-.6,.5,u),3,mix(12,10.9,u)],[0,1.45,0],-40);return[H,kH]},text:t=>{titul(t+.05,['Nájdi si','svojho lekára'],450,112);adresa(t-1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
