import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{urna,sien,obcan,DR,TD,obklad}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 180/2014 Z. z., § 29, 30, 61 a 63',ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t);
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const fajka=(g,c=0x1fa860,m=1)=>{const f=new T.Group();kus(f,kv(.08,.2,.04,.02),sv(c),-.08,-.04,0,0,0,.75);kus(f,kv(.08,.34,.04,.02),sv(c),.06,.03,0,0,0,-.65);f.scale.setScalar(m);g.add(f);return f};
const kvet=(s,x,z,m=1,y=0)=>{const g=new T.Group();kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<9;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.52+.3*R(i),.17*Math.sin(a),0,0,0,[1,1.4,1])}g.position.set(x,y,z);g.scale.setScalar(m);s.add(g)};
const hodiny=(g,x,y,z,r=.45)=>{const h=new T.Group();kus(h,va(r,r,.1,40),mat(0xfffdf4),0,0,0,PI/2);kus(h,new T.TorusGeometry(r,r*.11,10,44),ZL(),0,0,.05);for(let i=0;i<12;i++){const a=i/12*2*PI;kus(h,kv(r*.05,r*.14,.02,.004),mat(0x20283a),Math.sin(a)*r*.76,Math.cos(a)*r*.76,.06,0,0,-a)}
 const ru=[[r*.46,.075],[r*.7,.05]].map(([d,w])=>{const p=new T.Group();kus(p,kv(w*r*2,d,.03,.008),mat(0x20283a),0,d/2,0);p.position.z=.075;h.add(p);return p});kus(h,gu(r*.09),ZL(),0,0,.09);h.position.set(x,y,z);g.add(h);return ru};
const rozsir=m=>{const u=urna();u.g.scale.setScalar(m);return u};
const listok3=(g,strana,kruhy=true)=>{const l=new T.Group();kus(l,kv(.5,.66,.015,.005),mat(0xfffdf4));platno(l,.48,.64,240,320,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,240,320);q.fillStyle='#2757c4';q.fillRect(0,0,240,64);pis(q,'STRANA '+strana,120,34,36,'#fff');for(let i=0;i<5;i++){pis(q,(i+1)+'.',34,102+i*46,32,'#141c44');obd(q,70,94+i*46,120+(i%2)*24,14,7,'#9aa6c4');if(kruhy&&(i===1||i===3)){q.strokeStyle='#c8102e';q.lineWidth=6;q.beginPath();q.arc(32,101+i*46,21,0,7);q.stroke()}}},0,0,.01);g.add(l);return l};
// ---------- 1: škola v noci, dvere sa zatvárajú ----------
const A=svet({R0:10,n:['#050920','#182260','#56448a'],hm:0x262c60,si:1.3,sl:[-5,9,8]}),kA=kam();A.add(new T.HemisphereLight(0x8fa8ff,0x2a3050,.45));chodnik(A,1.4,6);
const okna=[];{const P=new T.Group();P.position.set(0,0,-3);A.add(P);const st=mat(0xd9a66a,{roughness:.9});kus(P,kv(8.4,3.9,1.4,.06),st,0,1.95,-.3);kus(P,kv(8.7,.28,1.7,.05),mat(0x8c3a30),0,4,-.3);kus(P,kv(8.5,.45,1.5,.04),mat(0x6d5a52),0,.22,-.3);
 for(const y of[1.45,3.05])for(const x of[-3.35,-2.3,2.3,3.35]){kus(P,kv(.8,1,.08,.02),mat(0xfaf4e8),x,y,.42);const m=new T.MeshBasicMaterial({color:0xffcf78,toneMapped:false});kus(P,kv(.66,.86,.05,.01),m,x,y,.46);kus(P,kv(.04,.86,.02,.006),mat(0xfaf4e8),x,y,.5);kus(P,kv(.66,.04,.02,.006),mat(0xfaf4e8),x,y,.5);okna.push([m,svit(P,0xffa54a,x,y,.8,1.6,.25)])}
 kus(P,kv(2.2,.5,.1,.03),mat(0x141c44),0,3.35,.45);napis(P,'ZÁKLADNÁ ŠKOLA',0,3.35,.51,2.1,{v:90,f:'#fff',pomer:5.4});
 kus(P,kv(2.3,.46,.1,.05),lesk(0x2757c4),0,2.82,.5);napis(P,'VOLEBNÁ MIESTNOSŤ',0,2.82,.56,2.2,{v:80,f:'#fff',pomer:6.2});
 kus(P,kv(2.1,2.5,.06,.02),sv(0xffd28a),0,1.25,.4);kus(P,kv(1.1,.06,.02,.01),mat(0xb8804a),0,.9,.45);kus(P,kv(2.3,.14,.3,.03),ZL(),0,2.53,.5);for(const x of[-1.1,1.1])kus(P,kv(.14,2.5,.3,.03),ZL(),x,1.25,.5);
 for(let i=0;i<3;i++)kus(P,kv(2.6+i*.4,.13,.35,.03),mat(0xb9b0a4),0,.2-i*.07,.6+i*.3)}
const kridla=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*1.03,0,-2.42);kus(g,kv(1.02,2.4,.09,.03),mat(0x7a3f22,{roughness:.5}),-s*.51,1.27,0);for(const y of[.7,1.75])kus(g,kv(.7,.75,.04,.02),mat(0x8b4a2b),-s*.51,y,.055);kus(g,gu(.065,12),ZL(),-s*.87,1.25,.1);A.add(g);return g});
const lampyA=[[-2.6,.2,0],[2.6,.2,PI]].map(([x,z,ry])=>{const g=new T.Group();lampa(g,x,z,ry);A.add(g);const spr=[];g.traverse(o=>{if(o.isSprite)spr.push(o)});const bulb=[];g.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial){o.material=o.material.clone();bulb.push(o)}});return{spr,bulb}});
for(const[x,z,s]of[[-4.6,-1,1.1],[4.7,-1.4,1.2],[-5.6,-4,1.4],[5.8,-4,1.3]])smrek(A,x,z,s);
kus(A,gu(.6),sv(0xfff2c8),-2.6,8,-16);svit(A,0xbfd0ff,-2.6,8,-15.5,4.5,.45);for(let i=0;i<90;i++)kus(A,gu(.025+.025*R(i+4),6),sv(0xffffff),-11+22*R(i),3+10*R(i+77),-20);
const hodA=hodiny(A,0,3.86,-2.45,.3);
const listy=[...Array(26)].map((_,i)=>kus(A,new T.PlaneGeometry(.16,.1),mat([0xe0a030,0xc2573c,0x8a9a3a][i%3],{side:T.DoubleSide}),0,0,0));
const uA=rozsir(.8);A.add(uA.g);
// ---------- 2: komisia, presne 5 ľudí ----------
const B=izba({bg:['#2a0f22','#5a2038','#a0502c'],kon:0xffb080,R0:8,si:2.5,hem:[0xffe8d0,0x4a2a2a]}),kB=kam();
kus(B,new T.BoxGeometry(30,.1,30),mat(0x6a4434,{roughness:.8}),0,-.05,2).castShadow=false;obklad(B,-3.4);
const KO=[0,1,2,3,4].map(i=>{const p=obcan(i);p.g.position.set((i-2)*1.02,.94,-.75);p.g.scale.setScalar(.72);B.add(p.g);return p});if(KO.length!==5)throw new Error('komisia nemá 5 ľudí');
for(let i=0;i<5;i++){kus(B,kv(.62,1,.1,.04),mat(0x2757c4),(i-2)*1.02,1.5,-1.15)}
kus(B,kv(5.3,.13,1.35,.04),mat(DR,{roughness:.4}),0,1.12,.05);kus(B,kv(5.1,1,.12,.04),mat(0x8c2f45,{roughness:.9}),0,.56,.68);kus(B,kv(5.14,.06,.03,.01),ZL(),0,.96,.75);
for(const x of[-2.45,2.45])kus(B,kv(.14,1.1,1.1,.03),mat(TD),x,.55,0);
napis(B,'VOLEBNÁ KOMISIA',0,.6,.755,2.6,{v:70,f:'#fff',bg:'#141c44',pomer:6});
const balik=new T.Group();balik.position.set(-.85,1.2,.35);B.add(balik);for(let i=0;i<9;i++)kus(balik,kv(.82,.045,.55,.006),mat(i===8?0xfffdf4:0xf0ead8),(R(i)-.5)*.03,.02+i*.047,(R(i+9)-.5)*.03);
const nl=new T.Group();napis(nl,'NEPOUŽITÉ LÍSTKY',0,0,0,1.55,{v:66,f:'#1c2c55',bg:'#ffffff',pomer:5.4});nl.position.set(-.95,2.8,.3);B.add(nl);
const paska=new T.Group();kus(paska,kv(.2,.02,.6,.006),lesk(0xc8102e),0,.44,0);kus(paska,kv(.2,.44,.02,.006),lesk(0xc8102e),0,.22,.295);kus(paska,kv(.86,.02,.14,.006),lesk(0xc8102e),0,.455,.0);for(const d of[-.43,.43])kus(paska,kv(.02,.44,.14,.006),lesk(0xc8102e),d,.23,0);balik.add(paska);
const pecat=new T.Group();kus(pecat,va(.19,.19,.05,28),lesk(0xf0bf45),0,0,0,PI/2);kus(pecat,new T.TorusGeometry(.15,.02,8,28),lesk(0xc48e1f),0,0,.025);fajka(pecat,0x7c2f3c,.6).position.z=.035;pecat.position.set(0,.24,.33);balik.add(pecat);
const razidlo=new T.Group();kus(razidlo,va(.17,.17,.1,24),mat(TD),0,0,0,PI/2);kus(razidlo,va(.06,.08,.34,16),lesk(0x8a5a3a),0,0,.2,PI/2);kus(razidlo,gu(.11),lesk(0x8a5a3a),0,0,.38);balik.add(razidlo);
const box=new T.Group();box.position.set(.55,1.19,.4);box.scale.setScalar(.84);B.add(box);const modr=lesk(0x3f6fd8);
kus(box,kv(1.05,.08,.72,.02),modr,0,.04,0);for(const x of[-.5,.5])kus(box,kv(.06,.6,.72,.02),modr,x,.37,0);for(const z of[-.33,.33])kus(box,kv(1.05,.6,.06,.02),modr,0,.37,z);napis(box,'SCHRÁNKA',0,.36,.366,.94,{v:92,f:'#fff',pomer:4.4});
const veko=new T.Group();veko.position.set(0,.69,-.36);box.add(veko);kus(veko,kv(1.12,.09,.78,.03),lesk(0x24305c),0,.02,.36);kus(veko,kv(.46,.02,.08,.008),mat(0x0a1030),0,.07,.36);
const obvn=[...Array(9)].map((_,i)=>kus(box,kv(.34,.22,.03,.008),mat(0xf3e2b8),(i%3-1)*.3+(R(i)-.5)*.08,.66+Math.floor(i/3)*.035,-.18+Math.floor(i/3)*.16,(R(i+3)-.5)*.6,(R(i+5)-.5)*.6,(R(i+7)-.5)*.5));
for(const x of[-3,3]){const l=new T.Group();kus(l,va(.02,.02,2,8),mat(0x20283a),0,1,0);kus(l,new T.ConeGeometry(.42,.32,24,1,true),new T.MeshStandardMaterial({color:0x2f9a6a,side:T.DoubleSide}),0,0,0);kus(l,gu(.13),sv(0xffe6a8),0,-.1,0);svit(l,0xffc060,0,-.15,.1,2.6,.6);l.position.set(x*.6,4.2,-1.6);B.add(l)}
const hodB=hodiny(B,0,3.4,-3.1,.5);kvet(B,-3,-2.4,1.7);kvet(B,3,-2.4,1.7);
const uB=rozsir(.55);B.add(uB.g);
// ---------- 3: obálky, počítadlo, zoznam ----------
const C=izba({bg:['#06243a','#0f5a6a','#2a9a90'],kon:0x86ffe0,R0:8,si:2.4}),kC=kam();
kus(C,new T.BoxGeometry(30,.1,30),mat(0x1d4a58,{roughness:.9}),0,-.05,2).castShadow=false;kus(C,kv(16,9,.3,.02),mat(0x17555f,{roughness:.95}),0,4.5,-3);
for(let v=0;v<2;v++){kus(C,kv(5.4,.08,.45,.02),mat(TD),0,3.7+v*1,-2.65);for(let i=0;i<22;i++){const h=.55+.25*R(i+v*31);kus(C,kv(.2,h,.34,.03),mat([0x2757c4,0x7c2f3c,0x2f7a5a,0xc48e1f,0x55628c][Math.floor(R(i*5+v*3)*5)]),-2.5+i*.235,3.74+v*1+h/2,-2.65)}}
kus(C,kv(5,.16,2,.05),mat(DR,{roughness:.4}),0,.9,0);for(const x of[-2.25,2.25])for(const z of[-.8,.8])kus(C,kv(.16,.9,.16,.03),mat(TD),x,.45,z);
const N=12,obalky=[...Array(N)].map((_,i)=>{const g=new T.Group();kus(g,kv(.7,.075,.46,.008),mat(i%2?0xf3e2b8:0xead3a0));for(const d of[-1,1])kus(g,kv(.4,.008,.014,.003),mat(0xb08a4a),d*.165,.041,-.07,0,d*.5,0);C.add(g);return g});
const poc=new T.Group();kus(poc,kv(1.5,.95,.3,.12),lesk(0x1c2c55));kus(poc,kv(1.56,.08,.34,.03),ZL(),0,.5,0);const pc=document.createElement('canvas');pc.width=300;pc.height=170;const pq=pc.getContext('2d'),pt=new T.CanvasTexture(pc);pt.colorSpace=T.SRGBColorSpace;{const e=kus(poc,new T.PlaneGeometry(1.3,.74),new T.MeshBasicMaterial({map:pt,toneMapped:false}),0,-.02,.156);e.castShadow=e.receiveShadow=false}
poc.position.set(-1.05,2.55,-.5);C.add(poc);kus(C,va(.05,.05,1.2,12),ZL(),-1.05,1.55,-.55);
const poctu=n=>{pq.fillStyle='#061a2a';pq.fillRect(0,0,300,170);pis(pq,'obálky',150,30,32,'#8fe0ff');pis(pq,String(n),150,108,108,'#7ff0b0');pt.needsUpdate=true};
const zoz=new T.Group();zoz.position.set(1.05,2.25,-.25);zoz.rotation.y=-.18;C.add(zoz);kus(zoz,kv(1.66,2.3,.1,.05),mat(0x8b5a2b));kus(zoz,kv(1.52,2.1,.04,.02),mat(0xfffdf4),0,-.04,.06);kus(zoz,kv(.55,.18,.1,.04),lesk(0xb9c3d0),0,1.13,.07);napis(zoz,'ZOZNAM VOLIČOV',0,.79,.09,1.4,{v:60,f:'#1c2c55',pomer:5.4,sv:false});
const FA=[...Array(N)].map((_,i)=>{const y=.52-i*.123;kus(zoz,kv(.09,.085,.01,.004),mat(0x9aa6c4),-.55,y,.085);kus(zoz,kv(.55+.3*R(i+2),.04,.01,.004),mat(0x9aa6c4),-.38+(.55+.3*R(i+2))/2,y,.085);const f=fajka(zoz,0x1fa860,.36);f.position.set(-.53,y+.02,.11);return f});
const rovna=new T.Group();napis(rovna,'12 = 12',0,0,0,1.5,{v:120,f:'#06251b',bg:'#7ff0b0',pomer:3});rovna.position.set(-1.05,3.45,-.4);C.add(rovna);
const ukC=new T.Group();napis(ukC,'ukážka',0,0,0,.7,{v:110,f:'#fff',bg:'#141c44',pomer:3});ukC.position.set(1.7,.95,1.03);C.add(ukC);
kvet(C,-2.75,-1.8,1.8);kvet(C,2.85,-1.8,1.8);
const uC=rozsir(.62);C.add(uC.g);
// ---------- 4: tri rovnaké kopy a lístok s krúžkami ----------
const D=sien({R0:8}),kD=kam();
kus(D,kv(5.2,.16,1.9,.05),mat(DR,{roughness:.4}),0,.9,.1);for(const x of[-2.35,2.35])for(const z of[-.6,.8])kus(D,kv(.16,.9,.16,.03),mat(TD),x,.45,z);
const KOP=['A','B','C'].map((st,j)=>{const x=(j-1)*1.3,g=new T.Group();g.position.set(x,.98,.45);D.add(g);const l=[...Array(8)].map((_,i)=>{const e=listok3(g,st);e.rotation.set(-PI/2,0,(R(i+j*9)-.5)*.2);e.position.set(0,.02+i*.03,0);return e});const s=new T.Group();kus(s,kv(1.02,.36,.08,.05),lesk([0x2757c4,0x6a3fb8,0x1f8a7a][j]));napis(s,'STRANA '+st,0,0,.05,.96,{v:100,f:'#fff',pomer:3.6});s.position.set(x,.6,1.12);D.add(s);return{g,l,x}});
if(KOP.some(k=>k.l.length!==8))throw new Error('kopy nie sú rovnaké');
const velky=new T.Group();listok3(velky,'A').scale.setScalar(3.1);velky.position.set(0,2.75,-.5);D.add(velky);
const lup=new T.Group();kus(lup,new T.TorusGeometry(.42,.06,14,48),ZL());kus(lup,new T.CircleGeometry(.39,40),new T.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.16,depthWrite:false}));kus(lup,va(.07,.08,.6,16),mat(TD),.46,-.46,0,0,0,PI/4);D.add(lup);
for(const x of[-2.8,2.8])kvet(D,x,-2.6,1.8);
const uD=rozsir(.58);D.add(uD.g);
// ---------- 5: zápisnica, notebook a svetelná čiara do noci ----------
const E=svet({R0:10,n:['#04081c','#131c55','#3a3a80'],hm:0x222a58,si:1.3,sl:[-5,9,8]}),kE=kam();E.add(new T.HemisphereLight(0x8fa8ff,0x2a3050,.5));
for(let i=0;i<46;i++){const x=-9+18*R(i+3),z=-13+9*R(i+41),h=.35+.4*R(i+8);if(x>0&&x<3.6&&z>-9.5&&z<-6)continue;kus(E,kv(.6,h,.5,.03),mat([0x6d5a78,0x55628c,0x7a6d62,0x3d6478][i%4]),x,h/2,z);kus(E,new T.ConeGeometry(.52,.32,4),mat(0x8c3a30),x,h+.16,z,0,PI/4,0);kus(E,kv(.13,.14,.02,.004),sv(0xffd27a),x,h*.55,z+.26)}
for(let i=0;i<16;i++)smrek(E,-9+18*R(i+91),-13+8*R(i+55),.45+.25*R(i));
const ciel=new T.Group();ciel.position.set(1.7,0,-7.5);E.add(ciel);kus(ciel,kv(3,2.5,1,.05),mat(0xf2e4c4),0,1.25,0);kus(ciel,kv(3.3,.22,1.2,.04),mat(0x9a4a3a),0,2.6,0);for(const x of[-1,-.35,.35,1])for(const y of[.55,1.35])kus(ciel,kv(.36,.46,.04,.02),sv(0xffd27a),x,y,.52);kus(ciel,kv(2.9,.5,.1,.04),lesk(0x2757c4),0,2.05,.55);napis(ciel,'OKRESNÁ KOMISIA',0,2.05,.62,2.8,{v:82,f:'#fff',pomer:5.8});const zCiel=svit(ciel,0x7ff0ff,0,1.5,.8,4.5,0);
kus(E,gu(.6),sv(0xfff2c8),-3.4,7.4,-18);svit(E,0xbfd0ff,-3.4,7.4,-17.5,4.5,.4);for(let i=0;i<110;i++)kus(E,gu(.028+.025*R(i+4),6),sv(0xffffff),-12+24*R(i),2.5+11*R(i+77),-22);
kus(E,kv(4.8,.16,1.8,.05),mat(DR,{roughness:.4}),0,.9,1);for(const x of[-2.15,2.15])for(const z of[.35,1.65])kus(E,kv(.16,.9,.16,.03),mat(TD),x,.45,z);
const zap=new T.Group();kus(zap,kv(1.25,1.65,.04,.015),mat(0xfffdf4));napis(zap,'ZÁPISNICA',0,.6,.025,1.1,{v:90,f:'#1c2c55',pomer:4,sv:false});const riad=[...Array(7)].map((_,i)=>{const e=kus(zap,kv(.95,.045,.008,.003),mat(0x55628c),0,.3-i*.13,.025);return e});const pz=new T.Group();kus(pz,new T.TorusGeometry(.14,.025,8,28),sv(0x2757c4));fajka(pz,0x2757c4,.55);pz.position.set(.32,-.62,.04);zap.add(pz);zap.position.set(-1.05,1.88,1);zap.rotation.set(-.16,.16,0);E.add(zap);
const pero=new T.Group();kus(pero,va(.045,.045,.6,12),lesk(0x2757c4),0,.34,0);kus(pero,new T.ConeGeometry(.045,.12,12),ZL(),0,-.02,0,PI);E.add(pero);
const NB=new T.Group();NB.position.set(.95,.99,1.05);NB.rotation.y=-.2;E.add(NB);kus(NB,kv(1.7,.08,.8,.03),lesk(0xb9c3d0),0,.02,.15);for(let r=0;r<3;r++)for(let i=0;i<9;i++)kus(NB,kv(.12,.02,.11,.006),mat(0x39456a),-.66+i*.165,.07,-.05+r*.15);
const viko=new T.Group();viko.position.set(0,.06,-.23);viko.rotation.x=-.12;NB.add(viko);kus(viko,kv(1.74,1.2,.06,.04),lesk(0x2a3348),0,.6,0);const eo=document.createElement('canvas');eo.width=640;eo.height=420;const eq=eo.getContext('2d'),et=new T.CanvasTexture(eo);et.colorSpace=T.SRGBColorSpace;{const e=kus(viko,new T.PlaneGeometry(1.62,1.08),new T.MeshBasicMaterial({map:et,toneMapped:false}),0,.6,.032);e.castShadow=e.receiveShadow=false}
const obraz=(k,hot)=>{const q=eq;q.fillStyle='#0d1c48';q.fillRect(0,0,640,420);pis(q,hot?'ODOSLANÉ':'VÝSLEDOK',320,110,90,hot?'#7ff0b0':'#fff');obd(q,80,210,480,52,26,'#27366e');if(k>0)obd(q,80,210,480*Math.max(.11,k),52,26,'#7ff0b0');for(let i=0;i<2;i++)obd(q,120,310+i*40,400-i*110,16,8,'#55628c');et.needsUpdate=true};
const krivka=new T.CubicBezierCurve3(new T.Vector3(.95,2.25,.8),new T.Vector3(2.7,3.9,-1),new T.Vector3(3,5.6,-5),new T.Vector3(1.7,2.9,-7.2));
const ciara=[...Array(70)].map((_,i)=>{const e=kus(E,gu(.045,8),sv(0x7ff0ff));e.castShadow=false;e.position.copy(krivka.getPoint(i/69));return e});const gule=[...Array(3)].map(()=>svit(E,0xbff8ff,0,0,0,.9,.9));
const uE=rozsir(.6);E.add(uE.g);
// ---------- 6: pozvanie ----------
const F=sien({R0:7}),kF=kam(),mF=urna(),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.5:-1.5,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});for(const x of[-2.7,2.7])kvet(F,x,-2.5,1.5);
for(const[s,n,st]of[[-1,6,'A'],[1,6,'B']]){const g=new T.Group();g.position.set(s*1.85,.02,1.15);g.rotation.y=-s*.35;F.add(g);for(let i=0;i<n;i++){const l=listok3(g,st,false);l.rotation.set(-PI/2,0,(R(i+s*7)-.5)*.3);l.position.y=i*.035}}
film('fakticka',[
{kres:(t,d)=>{const zav=os(t,.9,2.4);kridla.forEach((g,i)=>g.rotation.y=(i?1:-1)*1.75*(1-zav));
 lampyA.forEach((l,i)=>{const von=os(t,2.3+i*.6,2.5+i*.6);l.spr.forEach(s=>s.material.opacity=.55*(1-von));l.bulb.forEach(b=>b.material.color.set(0xffe3a0).lerp(new T.Color(0x3a3a50),von))});
 okna.forEach(([m,s],i)=>{m.color.set(0xffcf78).multiplyScalar(.92+.08*Math.sin(t*2+i*3));s.material.opacity=.22+.06*Math.sin(t*2.5+i)});
 hodA[0].rotation.z=-(10+t*.02)/12*2*PI;hodA[1].rotation.z=-t*.12;
 listy.forEach((e,i)=>{const u=(t*(.07+.05*R(i))+R(i+5))%1;e.position.set(-4+8*R(i+2)+.4*Math.sin(t*2+i),4.5*(1-u),-1.5+4*R(i+8));e.rotation.set(t*2+i,t*1.3+i*2,t+i)});
 uA.z(t);const pr=os(t,0,1.6);uA.g.position.set(mix(-1.75,-1.05,pr),.08+.09*Math.abs(Math.sin(t*9))*(pr<1?1:.2),.9);uA.g.rotation.y=mix(1,.3,pr);uA.nohy.forEach((n,i)=>n.rotation.x=pr<1?.6*Math.sin(t*10+i*PI):0);poza(uA,[.3,.5],t>2.2?[1.2,.7,.5]:[.3,.6]);
 const u=t/d;pohlad(kA,[mix(1.6,-.8,u),mix(3.2,2.9,u),mix(15.6,14,u)],[0,2.2,-1],-190);return[A,kA]},text:t=>{titul(t+1,['Voľby sa','skončili'],440,116);riadok('Čo sa deje vnútri?',64,682,62,'#ffd76a',700,os(t,2,2.3));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const lep=os(t,.3,1.1),raz=os(t,1.15,1.45),otv=os(t,2.5,3.2);paska.visible=t>.3;paska.scale.set(1,1,k0(lep));paska.position.y=.3*(1-lep);razidlo.visible=t>.9&&t<2;razidlo.position.set(0,.24,mix(1.1,.45,raz)+.7*os(t,1.5,2));pecat.visible=t>1.45;pecat.scale.setScalar(k0(pruz(t,1.45,.3)));const zd=os(t,2.5,3.2);veko.position.set(1.3*zd,.69-.64*zd+.7*Math.sin(zd*PI),-.36+.1*zd);veko.rotation.y=.2*zd;obvn.forEach((e,i)=>e.visible=otv>.15);nl.scale.setScalar(k0(pruz(t,.2,.4)));
 KO.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.y=(i<2?.2:i>2?-.25:0)*os(t,0,.5)+.08*Math.sin(t*2+i*1.7);p.h.rotation.x=.14+.05*Math.sin(t*2.4+i);const h=i===1?os(t,.2,.6)*(1-os(t,2,2.4)):i===3?os(t,2.2,2.6):0;poza(p,[.5,.15,.9],i===2?[.5,.15,.9]:[mix(.5,1.2,h),mix(.15,.2,h),mix(.9,.4,h)])});
 hodB[0].rotation.z=-(10.2)/12*2*PI;hodB[1].rotation.z=-t*.3;
 uB.z(t,true);uB.g.position.set(1.85,.02+.05*Math.abs(Math.sin(t*4)),1.6);uB.g.rotation.y=-.5;poza(uB,[.3,.6],[1.1,.4,.3]);
 const u=t/d;pohlad(kB,[mix(-1.5,1.2,u),mix(4.3,4,u),mix(16,15,u)],[0,1.55,0],-210);return[B,kB]},text:t=>{titul(t,['Najprv','zapečatiť'],440,112);riadok('nepoužité lístky',64,672,60,'#ffd76a',700,os(t,.5,.8));riadok('až potom otvoria schránku',64,740,46,'#fff',500,os(t,2.4,2.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{let n=0;obalky.forEach((g,i)=>{const a=.05+i*.15,k=os(t,a,a+.3);if(t>=a+.3)n++;g.visible=t>a;const stl=Math.floor(i/6),h=i%6;g.position.set(mix(-2.8,-1.45+stl*.8,k),mix(2.2,1.02+h*.078,k)+.45*Math.sin(k*PI),.45);g.rotation.set(0,(R(i+4)-.5)*.16+(1-k)*2,0)});poctu(n);FA.forEach((f,i)=>{const k=pruz(t,.35+i*.15,.2);f.visible=t>.35+i*.15;f.scale.setScalar(.36*k0(k))});
 rovna.visible=t>2.2;rovna.scale.setScalar(k0(pruz(t,2.2,.35))*(1+.04*Math.sin(t*6)));poc.position.y=2.55+.03*Math.sin(t*2);
 uC.z(t);uC.g.scale.setScalar(.5);uC.g.position.set(-.05,.98+.04*Math.abs(Math.sin(t*4)),.75);uC.g.rotation.y=.15*Math.sin(t*1.8);poza(uC,[.4,.8+.2*Math.sin(t*4)],[.9,.5,.3]);
 const u=t/d;pohlad(kC,[mix(1,-1,u),mix(3.8,3.4,u),mix(13.8,13,u)],[0,2.1,0],-190);return[C,kC]},text:t=>{titul(t,['Spočítať','obálky'],440,112);riadok('a porovnať so zoznamom',64,672,54,'#ffd76a',700,os(t,1.6,1.9));zdroj(Z)}},
{veta:3,kres:(t,d)=>{KOP.forEach((k,j)=>k.l.forEach((e,i)=>{const a=-.2+(i*3+j)*.085,u=os(t,a,a+.4);e.visible=t>a;e.position.set(mix(-k.x*.6,0,u),mix(1.3,.02+i*.03,u)+.5*Math.sin(u*PI),mix(-.3,0,u));e.rotation.set(-PI/2*u,0,(R(i+j*9)-.5)*.2+(1-u)*.6)}));
 velky.scale.setScalar(k0(pruz(t,1.7,.45)));velky.position.y=2.75+.05*Math.sin(t*2.5);velky.rotation.y=.1*Math.sin(t*1.6);
 const k=os(t,2.3,2.8),m=os(t,3.2,3.6);lup.visible=t>2.3;lup.position.set(mix(1.6,.1,k),mix(3.8,mix(3.05,2.2,m),k),.2);
 uD.z(t);uD.g.scale.setScalar(.48);uD.g.position.set(2.12,.98+.04*Math.abs(Math.sin(t*4)),.35);uD.g.rotation.y=-.45;poza(uD,[1.2,.5,.3],[.3,.6+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kD,[mix(-1.2,1,u),mix(3.9,3.5,u),mix(15,13.8,u)],[0,1.95,0],-200);return[D,kD]},text:t=>{titul(t,['Roztriediť','lístky'],440,112);riadok('a zrátať krúžky pri menách',64,672,52,'#ffd76a',700,os(t,2,2.3));zdroj(Z)}},
{veta:4,kres:(tt,d)=>{const t=tt*1.25;riad.forEach((e,i)=>{const k=os(t,.1+i*.14,.3+i*.14);e.scale.x=k0(k);e.position.x=-.475*(1-k)});pz.visible=t>1.2;pz.scale.setScalar(k0(pruz(t,1.2,.3)));
 const pis2=t<1.15;pero.position.set(pis2?-1.05+.35*Math.sin(t*13):-1,pis2?2.2-Math.floor(t/.14)*.12:1.1,pis2?1.15:1.5);pero.rotation.z=pis2?-.5:-1.5;
 const nah=os(t,1.3,2.2),let_=os(t,2.2,3.1);obraz(nah,t>2.25);ciara.forEach((e,i)=>{e.visible=i/69<=let_;e.scale.setScalar(.75+.35*Math.max(0,Math.sin(t*8-i*.35)))});gule.forEach((g,i)=>{g.visible=t>2.5;g.position.copy(krivka.getPoint((t*.55+i/3)%1))});zCiel.material.opacity=.5*os(t,3,3.4)*(.85+.15*Math.sin(t*6));
 uE.z(t);uE.g.scale.setScalar(.48);uE.g.position.set(-.18,.98+.04*Math.abs(Math.sin(t*4)),1.35);uE.g.rotation.y=.1;poza(uE,[.3,.6],t>3?[.4,2.4+.2*Math.sin(t*8),.3]:[1,.4,.4]);
 const u=tt/d;pohlad(kE,[mix(-1.2,.9,u),mix(4.6,4.2,u),mix(16,15,u)],[0,2.25,-1],-190);return[E,kE]},text:t=>{titul(t,['Poslať','výsledok'],440,112);riadok('zapísaný v zápisnici',64,672,56,'#ffd76a',700,os(t,.4,.7));zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+.1*Math.abs(Math.sin(t*3.6))*(1-.5*os(t,2.5,4));mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.75+.18*Math.sin(t*8),.1]);mF.ru[1].a.scale.setScalar(1.4);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});
 const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.4,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
