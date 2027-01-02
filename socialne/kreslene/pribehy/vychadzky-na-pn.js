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
const Z='Zdroj: zákon č. 576/2004 Z. z., § 12a';
const seda=(p,c)=>{p.nohy.forEach(n=>n.visible=false);const m=mat(c,{roughness:.9});for(const x of[-.115,.115]){kus(p.g,ka(.095,.3),m,x,.64,.18,PI/2);kus(p.g,gu(.1),m,x,.64,.36);kus(p.g,ka(.085,.42),m,x,.35,.37);kus(p.g,kv(.17,.11,.3,.055),lesk(0xf3f0ea),x,.07,.42)}return p},
kreslo=(s,x,z,c)=>{const m=mat(c,{roughness:.95}),g=new T.Group();kus(g,kv(1.25,.4,.9,.14),m,0,.4,0);kus(g,kv(1.25,1.2,.25,.12),m,0,1.1,-.45);for(const k of[-.68,.68])kus(g,kv(.22,.55,.9,.1),m,k,.68,0);for(const k of[-.5,.5])for(const j of[-.3,.3])kus(g,va(.05,.04,.22,10),mat(0x5a3a22),k,.11,j);g.position.set(x,0,z);s.add(g)},
deka=p=>{const m=mat(0x5fae8a,{roughness:1});kus(p.g,kv(.62,.14,.5,.07),m,0,.75,.2);kus(p.g,kv(.6,.45,.09,.04),m,0,.5,.47);for(const x of[-.18,.18])kus(p.g,kv(.05,.46,.1,.02),mat(0xfffdf4),x,.5,.475);return p},
hrncek=(s,x,y,z)=>{kus(s,va(.1,.085,.2,24),lesk(0xf2645a),x,y,z);kus(s,new T.TorusGeometry(.065,.02,8,20),lesk(0xf2645a),x+.11,y,z)},
teplomer=()=>{const g=new T.Group();kus(g,ka(.028,.26),lesk(0xf4f7fa));kus(g,gu(.045),sv(0xff3b3b),0,-.17,0);kus(g,kv(.012,.18,.01,.003),sv(0xff3b3b),0,-.05,.028);return g},
/** Nástenné hodiny s povoleným úsekom; kresli(od, do, x) v hodinách, x: 0 povolené, 1 zrušené. */
hodiny=(s,x,y,z,r)=>{const g=new T.Group();kus(g,va(r+.08,r+.08,.1,56),mat(0x27324a),0,0,-.06,PI/2);const c=ziva(g,2*r,2*r,600,600,0,0,0);g.position.set(x,y,z);s.add(g);
 const u=h=>h/12*2*PI-PI/2;return{g,kresli:(od,po,zr=0,pas)=>c.kresli(q=>{q.fillStyle='#fffdf6';q.beginPath();q.arc(300,300,298,0,7);q.fill();if(po>od+.01){q.fillStyle=zr?'#b8c0c8':'#3dd88f';q.beginPath();q.moveTo(300,300);q.arc(300,300,262,u(od),u(po));q.fill()}
  for(let h=1;h<=12;h++){const a=u(h);txt(q,String(h),300+Math.cos(a)*222,303+Math.sin(a)*222,54,'#14305c')}q.lineCap='round';for(const[h,l,w,f]of[[od,150,20,'#0f7a55'],[po,195,14,'#c8303a']]){q.strokeStyle=f;q.lineWidth=w;q.beginPath();q.moveTo(300,300);q.lineTo(300+Math.cos(u(h))*l,300+Math.sin(u(h))*l);q.stroke()}q.fillStyle='#14305c';q.beginPath();q.arc(300,300,22,0,7);q.fill();
  if(zr>0){q.globalAlpha=zr;q.strokeStyle='#d33a3a';q.lineWidth=46;for(const[a,b]of[[150,450],[450,150]]){q.beginPath();q.moveTo(a,150);q.lineTo(b,450);q.stroke()}q.globalAlpha=1}if(pas){obd(q,60,372,480,112,30,'#14305c');txt(q,pas,300,431,82,'#fff')}})}},
ukazovatko=()=>{const g=new T.Group();kus(g,va(.016,.016,1,8),lesk(0x8a5a34));kus(g,gu(.042),sv(0xffd23e),0,.5,0);return g},
veduce=(g,a,b)=>{const v=b.clone().sub(a),l=v.length();g.position.copy(a).addScaledVector(v,.5);g.scale.set(1,l,1);g.children[1].scale.set(1,1/l,1);g.quaternion.setFromUnitVectors(V3(0,1,0),v.normalize())},
visacka=(g,w,s1,s2,x,y,z)=>{const e=new T.Group();kus(e,kv(w+.08,.62,.08,.05),mat(0x27324a),0,0,-.05);const c=ziva(e,w,.54,Math.round(w*400),216,0,0,0);c.kresli(q=>{const W=w*400;obd(q,0,0,W,216,28,'#fffdf6');txt(q,s1,W/2,s2?74:112,s2?78:84,'#14584c');if(s2)txt(q,s2,W/2,168,52,'#7a8a96')});e.position.set(x,y,z);g.add(e);return e},
stlp=(s,x,z,v)=>kus(s,va(.045,.055,v,12),mat(0x6b4630),x,v/2,z),
parkSvet=(n)=>{const s=svet({sl:[-6,8,8],si:2.6,n,hm:0x9fd0b0});chodnik(s,.7,2.4);trava(s,900,-6,6,-7,-.7);strom(s,-2.4,-3.6,1.25,1);strom(s,2.4,-4,1.3,2);strom(s,.2,-8,1.2,0);plot(s,-6,6,-3);
 const d=mat(0xb8794a,{roughness:.6}),m=mat(0x27324a);for(const z of[-1.15,-.93,-.71])kus(s,kv(1.6,.07,.19,.02),d,-.7,.55,z);for(const y of[.85,1.12])kus(s,kv(1.6,.19,.06,.02),d,-.7,y,-1.3);for(const x of[-1.4,0]){kus(s,kv(.08,.55,.6,.02),m,x,.27,-.93);kus(s,kv(.08,1.2,.08,.02),m,x,.6,-1.34)}
 for(let i=0;i<60;i++){const x=-3+6*R(i),z=i%2?-1.8-R(i+3):2.1+.6*R(i+5);kus(s,gu(.055,8),mat([0xff4d6d,0xffc53d,0xffffff,0xb07aff][i%4]),x,.14,z)}return s},
bublina=(s,s1,w)=>{const g=new T.Group();plocha(g,w,w*.6,600,360,q=>{obd(q,10,10,580,270,80,'#fff');q.fillStyle='#fff';q.beginPath();q.moveTo(150,270);q.lineTo(100,350);q.lineTo(260,270);q.fill();txt(q,s1,300,148,94,'#14584c')},0,0,0,{svieti:true});s.add(g);return g};
// A: chorý doma pri okne
const A=izba({bg:['#2a2a5a','#8a7aa0','#ffc898'],si:2,am:.34,hi:.55,R0:6,sl:[-6,6,7],kon:0x8fc8ff}),kA=kam(),pA=deka(seda(pacient(),0x3a4a7a)),tm=teplomer(),para=[];
podlaha(A,0xa8784e);stena(A,0xd8a878,-1.9);for(let i=-7;i<8;i++)kus(A,kv(.05,7,.02,.008),mat(0xe4bc90),i*.42,3.5,-1.79);
{const g=new T.Group();kus(g,kv(2.3,1.9,.08,.03),mat(0xfaf4e8));plocha(g,2.14,1.74,856,696,q=>{const a=q.createLinearGradient(0,0,0,696);a.addColorStop(0,'#5ab0f0');a.addColorStop(1,'#d8f0ff');q.fillStyle=a;q.fillRect(0,0,856,696);const k=(c,x,y,r)=>{q.fillStyle=c;q.beginPath();q.arc(x,y,r,0,7);q.fill()};k('#fff2a0',690,130,70);q.fillStyle='#7cc45a';q.fillRect(0,470,856,226);q.fillStyle='#e8d8b8';q.beginPath();q.moveTo(380,470);q.lineTo(450,470);q.lineTo(640,696);q.lineTo(230,696);q.fill();for(const[x,y,r]of[[130,340,120],[730,370,100],[300,420,60]]){q.fillStyle='#6b4630';q.fillRect(x-12,y,24,130);k('#3f8a4a',x,y,r);k('#57a54e',x-30,y-30,r*.6)}for(let i=0;i<30;i++)k(['#ff4d6d','#ffc53d','#fff'][i%3],R(i)*856,520+170*R(i+4),9)},0,0,.045,{svieti:true});
 kus(g,kv(.06,1.76,.04,.01),mat(0xfaf4e8),0,0,.07);kus(g,kv(2.16,.06,.04,.01),mat(0xfaf4e8),0,0,.07);kus(g,kv(2.5,.09,.28,.02),mat(0xe9dfcb),0,-.99,.1);for(const s of[-1,1])for(let i=0;i<3;i++)kus(g,ka(.075,1.9),mat(0xc8507a,{roughness:1}),s*(1.18+i*.11),-.03,.1+.03*(i%2));g.position.set(.3,2.35,-1.75);A.add(g);svit(A,0xfff0c0,.3,2.4,-1.4,3.6,.3)}
kreslo(A,-.35,-.25,0x5a4a8a);pA.g.position.set(-.35,.02,-.15);pA.g.scale.setScalar(1.14);pA.g.rotation.y=.18;A.add(pA.g,tm);
kus(A,va(.4,.4,.06,32),mat(0xd9a867),1.02,.82,.25);kus(A,va(.05,.05,.8,12),mat(0x8a5f3a),1.02,.4,.25);kus(A,va(.25,.28,.05,24),mat(0x8a5f3a),1.02,.03,.25);hrncek(A,.92,.95,.3);kus(A,kv(.22,.14,.16,.03),mat(0x6fc3ff),1.18,.92,.18);kus(A,kv(.23,.03,.17,.01),mat(0xfffdf4),1.18,1.0,.18);
for(let i=0;i<6;i++)para.push(svit(A,0xffffff,0,0,0,.14,.4));kvet(A,-1.7,-1);
// B: lekárka povoľuje vychádzky (pečiatka)
const B=izba({bg:['#0f3a40','#2a7f7a','#a8e0cc'],si:2,am:.36,hi:.55,R0:6,kon:0x9ff0d8}),kB=kam(),lB=lekarka({ok:true}),pB=pacient(),list=new T.Group(),peciatka=new T.Group(),isk=[];
podlaha(B,0x9fbab0);stena(B,0x2a7f7a,-1.7);kriz(B,-1.25,3.0,-1.55,.3);
kus(B,kv(2.7,.1,.9,.03),mat(0xd9a867),0,1.03,.35);kus(B,kv(2.6,.9,.08,.03),mat(0xf7faf6),0,.53,.74);kus(B,kv(2.62,.05,.02,.008),sv(0x3df5b0),0,.72,.79);
const lB2=ziva(list,1.5,1.05,750,525,0,0,0);kus(list,kv(1.58,1.13,.05,.02),mat(0x8a5f3a),0,0,-.035);list.position.set(0,2.72,-1.25);B.add(list);for(const x of[-.6,.6])kus(B,va(.035,.035,2.2,10),lesk(0x8d97a5),x,1.1,-1.35);
const povolenie=k=>lB2.kresli(q=>{obd(q,0,0,750,525,16,'#fffdf4');txt(q,'VYCHÁDZKY',375,90,92,'#14584c');for(let i=0;i<4;i++)obd(q,70,180+i*70,i%2?420:560,22,11,'#b8c6c0');if(k>0){q.save();q.translate(430,340);q.rotate(-.18);q.globalAlpha=Math.min(1,k);q.strokeStyle='#0f9a62';q.lineWidth=14;q.beginPath();q.roundRect(-260,-75,520,150,26);q.stroke();txt(q,'POVOLENÉ',0,6,88,'#0f9a62');q.restore()}});
kus(peciatka,va(.13,.13,.09,28),lesk(0x27324a),0,.05,0);kus(peciatka,va(.05,.05,.14,16),mat(0x8a5a34),0,.16,0);kus(peciatka,gu(.09),mat(0x8a5a34),0,.26,0);
kus(B,kv(.4,.012,.52,.004),mat(0xfffdf4),.02,1.09,.4);
for(let i=0;i<10;i++)isk.push(svit(B,0x3df5b0,0,0,0,.18,.9));
lB.g.position.set(-.72,0,-.12);lB.g.scale.setScalar(1.18);lB.g.rotation.y=.35;pB.g.position.set(.82,0,-.1);pB.g.scale.setScalar(1.15);pB.g.rotation.y=-.45;B.add(lB.g,pB.g,peciatka);
// C1: určenie času na hodinách
const C=izba({bg:['#241a40','#5a4a80','#d8a0a0'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fb8ff}),kC=kam(),lC=lekarka({ok:true}),uk=ukazovatko();
podlaha(C,0x8a6a80);stena(C,0x4a3a70,-1.8);const hC=hodiny(C,.38,2.55,-.9,.84);for(const x of[-.15,.9])kus(C,va(.035,.035,1.8,10),lesk(0x8d97a5),x,.9,-1.05);
const cas=visacka(C,1.7,'10:00 – 12:00','príklad',.38,1.28,-.5);
lC.g.position.set(-1.05,0,.1);lC.g.scale.setScalar(1.12);lC.g.rotation.y=.5;C.add(lC.g,uk);kvet(C,1.65,-.9);
// C2: prechádzka v parku
const P=parkSvet(['#1a3a70','#4aa0b8','#c8f0c0']),kP=kam(),pP=pacient(),tab=new T.Group();
pP.g.scale.setScalar(1.16);P.add(pP.g);stlp(P,.85,-.25,2.5);const tabP=visacka(P,1.5,'10:00 – 12:00','príklad',.65,2.75,-.2);
// D: zmena stavu, čas sa upraví alebo zruší
const D=izba({bg:['#0a1830','#1c3a5a','#3f6a80'],si:2.1,am:.34,hi:.55,R0:6,sl:[-5,6,7],kon:0xff9a80}),kD=kam(),lD=lekarka({ok:true}),pD=seda(pacient(),0x2b3550),tm2=teplomer();
podlaha(D,0x54687a);stena(D,0x1c3450,-1.9);const hD=hodiny(D,0,2.75,-1.1,.72);
{const k=lesk(0xc9d2dc);kus(D,kv(.95,.14,.75,.05),mat(0x6fb0d8),.85,.58,.05);for(const x of[.46,1.24])for(const z of[-.24,.34])kus(D,va(.035,.035,.52,10),k,x,.26,z)}
pD.g.position.set(.85,.03,.05);pD.g.scale.setScalar(1.12);pD.g.rotation.y=-.45;lD.g.position.set(-.88,0,.15);lD.g.scale.setScalar(1.15);lD.g.rotation.y=.5;D.add(pD.g,lD.g,tm2);
// E: návrat domov na nahlásenú adresu
const E=svet({sl:[-6,8,8],si:2.3,n:['#1c2560','#8a5a9a','#ffb070'],hm:0x9a7a90}),kE=kam(),pE=pacient();
chodnik(E,1.2,2.6);trava(E,700,-6,6,-8,-.4);dom(E,-.2,-1.7,.06,0xf6d9a0,0xb0432f,.78);plot(E,-4,-2,.0);plot(E,2,4,.0);strom(E,-3,-2.6,1.1,1);strom(E,2.9,-3,1.2,2);lampa(E,-1.75,.3);E.children.at(-1).scale.setScalar(.65);
stlp(E,1.12,.45,2.3);visacka(E,1.5,'nahlásená','adresa',.83,2.4,.52);
pE.g.scale.setScalar(1.02);E.add(pE.g);
// F: spýtaj sa v ambulancii
const F=izba({bg:['#3a2416','#8a5a34','#e8b878'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9ff0d8}),kF=kam(),lF=lekarka({ok:true,typ:'kratke',vl:0x8a8a92}),pF=pacient();
podlaha(F,0x9a7a5a);stena(F,0x2f8f88,-1.8);
kus(F,kv(1.35,2.9,.1,.03),mat(0xfaf4e8),-1.05,1.45,-1.72);kus(F,kv(1.15,2.75,.1,.03),mat(0x9c6f42),-1.05,1.37,-1.66);napis(F,'AMBULANCIA',.9,3.3,-1.68,1.4,{v:80,f:'#fff',bg:'#14584c',pomer:5});kriz(F,.9,2.8,-1.65,.28);
kus(F,va(.18,.14,.35,24),mat(0xc8643a),1.65,.18,-1);kus(F,gu(.3,16),mat(0x4f9b45),1.65,.65,-1);
const b1=bublina(F,'Môžem von?',1.5),b2=bublina(F,'Poďme na to',1.25);
pF.g.position.set(-.62,0,.35);pF.g.scale.setScalar(1.16);pF.g.rotation.y=.6;lF.g.position.set(.65,0,.15);lF.g.scale.setScalar(1.16);lF.g.rotation.y=-.6;F.add(pF.g,lF.g);
// G: kapsula v parku pred ambulanciou
const G=parkSvet(['#18265a','#6a5a96','#f0a882']),kG=kam(),dG=kapsula(),lp=lupaG();
kus(G,kv(1.7,1.9,.9,.05),mat(0xe8f2ee,{roughness:.95}),1.05,.95,-2.2);kus(G,kv(1.85,.18,1.05,.04),mat(0x14584c),1.05,1.95,-2.2);napis(G,'AMBULANCIA',1.05,2.25,-1.72,1.5,{v:80,f:'#fff',bg:'#17a377',pomer:5});kus(G,kv(.55,1.25,.05,.02),mat(0x0f5f4a),1.05,.63,-1.73);
dG.g.position.set(.0,.06,.65);dG.g.scale.setScalar(1.05);G.add(dG.g,lp);
film('doplatky',[
{kres:(t,d)=>{const u=t/d;pA.z(-.6,t,0);const k=os(t,1.5,2.3);pA.h.rotation.set(.1-.12*k,.05+.5*k-.4*os(t,3,3.5),.1*Math.sin(t*1.5));
 const H=V3(.05+.03*Math.sin(t*2),1.48,.5);poza(pA,[0,0],[0,0]);siahni(pA,1,H,[1,-.8,0]);siahni(pA,0,V3(-.6,1.0,.45),[-1,-.3,-.3]);tm.position.copy(H).add(V3(.02,.13,.04));tm.rotation.z=.35;
 para.forEach((e,i)=>{const q=(t*.4+i/6)%1;e.position.set(.92+.08*Math.sin(q*6+i),1.1+.7*q,.3);e.material.opacity=.45*Math.sin(PI*q)});
 cam(kA,u,[.4,11.4],[-.2,10],2.6,[0,1.8,0],-150);return[A,kA]},text:t=>titul(t+1,['Si na PN.','Smieš von?'],440,112)},
{veta:1,kres:(t,d)=>{const u=t/d,dole=os(t,.65,.85),hore=os(t,1.05,1.4);const H=V3(mix(-.35,.02,os(t,.1,.5)),1.4+.12*os(t,.3,.6)-.55*dole+.45*hore,.5);
 povolenie(os(t,.85,1.05));lB.z(.7,t,0);pB.z(t>1.1?1:0,t,1);lB.h.rotation.set(.12,.25-.15*os(t,1.2,1.6),.03*Math.sin(t*2));pB.h.rotation.set(-.08+.1*Math.max(0,Math.sin(t*7))*os(t,1.4,1.7),-.2,.04*Math.sin(t*2));
 poza(lB,[0,0],[0,0]);poza(pB,[0,0],[0,0]);siahni(lB,1,H,[1,-.6,0]);peciatka.position.copy(ruk(lB,1)).add(V3(0,-.25,.03));siahni(lB,0,V3(-1.05,1.15,.4),[-1,-.4,-.3]);siahni(pB,0,V3(.5,1.15,.45),[-1,-.4,-.3]);siahni(pB,1,V3(1.15,1.15+.05*Math.sin(t*3),.45),[1,-.4,-.3]);
 isk.forEach((e,i)=>{const q=(t-.9)/.7;e.visible=q>0&&q<1;const a=i*2*PI/10;e.position.set(Math.cos(a)*(.3+.6*q),2.7+Math.sin(a)*(.25+.4*q),-1.0);e.material.opacity=1-q});
 cam(kB,u,[-.4,11],[.3,10.2],2.7,[0,1.85,0],-150);return[B,kB]},text:t=>{titul(t,['Len so súhlasom','lekára'],440,100);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const pol=d*.56;if(t<pol){const po=mix(10.05,12,os(t,.35,pol-.35));hC.kresli(10,po);lC.z(.8,t,0);lC.h.rotation.set(-.08,.2,.03*Math.sin(t*2.5));
  const a=po/12*2*PI,tip=V3(.38+Math.sin(a)*.66,2.55+Math.cos(a)*.66,-.82),Hr=V3(-.52,1.6,.25);poza(lC,[0,0],[0,0]);siahni(lC,1,Hr,[1,-.8,0]);siahni(lC,0,V3(-1.4,1.1,.4),[-1,-.4,-.3]);veduce(uk,ruk(lC,1),tip);
  cas.scale.setScalar(Math.max(.001,pruz(t,.6,.45)));cam(kC,t/pol,[.35,11],[-.15,10.3],2.6,[0,1.85,0],-150);return[C,kC]}
 const s=t-pol,L=d-pol;pP.g.position.set(mix(-1.15,-.05,clamp(s/L)),.06,.75);pP.g.rotation.y=1.0;pP.z(1,s,0);poza(pP,[.35*Math.sin(s*8+PI),.12,.2],[.35*Math.sin(s*8),.12,.2]);chod(pP,s);pP.h.rotation.set(-.12,-.5,.04*Math.sin(s*4));
 cam(kP,s/L,[-.3,11.2],[.3,10.4],2.6,[0,1.75,0],-150);return[P,kP]},text:t=>{titul(t,['Presný čas','vonku'],440,112);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,zm=os(t,d*.22,d*.45),zr=os(t,d*.64,d*.7);hD.kresli(10,12-1*zm,zr,t>=d*.66?'ZRUŠENÉ':t>d*.3?'UPRAVENÉ':null);
 pD.z(-.8,t,0);lD.z(-.1,t,1);const ch=Math.max(0,Math.sin(t*9))*(t<1.2?1:0)*.14;pD.h.rotation.set(.1+ch,.15*Math.sin(t*1.3),.1);lD.h.rotation.set(.05,.15+.3*os(t,d*.5,d*.6)-.3*os(t,d*.75,d*.85),-.04*Math.sin(t*2));
 poza(pD,[0,0],[0,0]);const Ht=V3(.78,1.38+ch*.5,.5);siahni(pD,0,Ht,[-1,-.8,0]);siahni(pD,1,V3(1.22,.95,.4),[1,-.3,-.3]);tm2.position.copy(Ht).add(V3(-.03,.13,.05));tm2.rotation.z=-.3;
 poza(lD,[0,0],[0,0]);siahni(lD,1,V3(-.4,1.6+.06*Math.sin(t*4),.5),[1,-.8,0]);siahni(lD,0,V3(-1.25,1.05,.45),[-1,-.4,-.3]);
 cam(kD,u,[-.4,11.2],[.3,10.2],2.7,[0,1.85,0],-150);return[D,kD]},text:t=>{titul(t,['Zmení čas','alebo zruší'],440,108);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,k=clamp(t/(d*.62)),idz=k<1;pE.g.position.set(mix(1.55,-.2,k),.06,mix(1.4,.55,os(k,.4,1)));pE.g.rotation.y=idz?-1.25:0;pE.g.rotation.y=mix(-1.25,.1,os(t,d*.6,d*.75));pE.z(1,t,0);
 poza(pE,[.3*Math.sin(t*8+PI)*(idz?1:0),.12,.2],[.3*Math.sin(t*8)*(idz?1:0),.12,.2]);chod(pE,t,idz?1:0);if(!idz)pE.nohy.forEach(n=>n.rotation.x=0);const m=os(t,d*.75,d*.85);if(m>0)poza(pE,[0,.12,.2],[.1,.4+2.2*m+.25*Math.sin(t*9)*m,.2]);
 cam(kE,u,[.5,12],[-.2,11],2.9,[0,1.8,0],-100);return[E,kE]},text:t=>{titul(t,['Inak buď','na adrese'],440,112);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,od=os(t,1.4,1.7);pF.z(t>1.6?1:.2,t,0);lF.z(1,t,1);pF.h.rotation.set(-.06,-.1,.08*Math.sin(t*2)*(1-od));lF.h.rotation.set(.04+.16*Math.max(0,Math.sin(t*7))*os(t,1.6,1.9)*(1-os(t,2.6,2.9)),.1,-.03*Math.sin(t*2));
 poza(pF,[0,0],[0,0]);poza(lF,[0,0],[0,0]);siahni(pF,1,V3(-.12,1.4+.06*Math.sin(t*4),.75),[.8,-.8,0]);siahni(pF,0,V3(-1.05,1.05,.55),[-1,-.4,-.3]);siahni(lF,0,V3(.15,1.3+.2*od,.7),[-1,-.6,0]);siahni(lF,1,V3(1.15,1.05,.4),[1,-.4,-.3]);
 b1.visible=t>.3;b1.scale.setScalar(Math.max(.001,pruz(t,.3,.4)));b1.position.set(-.6,2.88+.03*Math.sin(t*3),.35);b2.visible=t>1.7;b2.scale.setScalar(Math.max(.001,pruz(t,1.7,.4)));b2.position.set(.85,2.3+.03*Math.sin(t*3+1),.5);
 cam(kF,u,[-.35,11],[.3,10.3],2.6,[0,1.8,0],-150);return[F,kF]},text:t=>{titul(t,['Spýtaj sa','v ambulancii'],440,108);zdroj(Z)}},
{veta:6,kres:(t,d)=>{const u=t/d;dG.z(t);dG.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.rotation.y=.15*Math.sin(t*1.7);poza(dG,[.45,.85+.08*Math.sin(t*2.5),.5],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dG,0);lp.position.set(h.x,h.y-.02,h.z+.04);lp.rotation.z=.28+.12*Math.sin(t*2.4);
 cam(kG,u,[-.6,12],[.6,11.2],2.6,[0,1.75,0],30);return[G,kG]},text:t=>{titul(t,['Nájdi svojho','lekára'],440,108);adresa(t-1.1,'doplatky');hlas(t)}}]);
