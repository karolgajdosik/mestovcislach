import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{kniznica,sien,obcan,zakonnik,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 400/2015 Z. z., § 12, 15 a 19',ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t);
const maskot=m=>{const z=zakonnik('ZÁKONOV',{nadpis:'ZBIERKA',vn:[62,4.6],vr:[116,3.2]});z.g.scale.setScalar(m);return z};
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const kvet=(s,x,z,m=1,y=0)=>{const g=new T.Group();kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<9;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.52+.3*R(i),.17*Math.sin(a),0,0,0,[1,1.4,1])}g.position.set(x,y,z);g.scale.setScalar(m);s.add(g)};
const FARBY=[0x2757c4,0x7c2f3c,0x2f7a5a,0xc48e1f,0x55628c];
const knihy=(s,x,y,z,n,ry=0)=>{const g=new T.Group();for(let i=0;i<n;i++){const k=new T.Group();kus(k,kv(.72,.14,.5,.03),mat(FARBY[(i*2+1)%5]));kus(k,kv(.66,.1,.02,.005),mat(0xf6efdc),.02,0,.245);k.position.set((R(i+2)-.5)*.1,.07+i*.145,0);k.rotation.y=(R(i+7)-.5)*.3;g.add(k)}g.position.set(x,y,z);g.rotation.y=ry;s.add(g);return g};
const chod=(p,t,ide,r=10)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?.55*Math.sin(t*r+i*PI):0);
// ---------- 1: obrovská knižnica s rebríkom ----------
const A=kniznica(),kA=kam();
const tabula=new T.Group();kus(tabula,kv(3.3,.62,.12,.06),mat(0x141c44));kus(tabula,kv(3.42,.05,.14,.02),ZL(),0,.33,0);kus(tabula,kv(3.42,.05,.14,.02),ZL(),0,-.33,0);napis(tabula,'ZBIERKA ZÁKONOV',0,0,.07,3.1,{v:80,f:'#ffd76a',pomer:6});tabula.position.set(-.45,3.42,-2.95);A.add(tabula);const zTab=svit(A,0xffd76a,-.45,3.42,-2.7,5,0);
const RE=new T.Group();for(const x of[-.34,.34])kus(RE,kv(.08,4.2,.1,.02),mat(0xb8804a),x,2.1,0);for(let i=0;i<11;i++)kus(RE,kv(.7,.06,.12,.02),mat(0x9a6a45),0,.3+i*.36,0);for(const x of[-.34,.34])kus(RE,va(.09,.09,.07,16),lesk(0x20283a),x,.08,0,0,0,PI/2);RE.position.set(1.8,0,-2.35);RE.rotation.x=-.12;A.add(RE);
const cit=clovek({tr:0xff7a45,no:0x2f4a7a,vl:0x7a3a1c,typ:'strapate'});cit.g.scale.setScalar(.82);cit.g.rotation.y=PI;A.add(cit.g);
const vKn=new T.Group();kus(vKn,kv(.3,.4,.09,.02),lesk(0x7c2f3c));kus(vKn,kv(.26,.36,.07,.01),mat(0xf6efdc),.02,0,0);cit.ru[1].b.add(vKn);vKn.position.set(0,-.36,.05);
for(const x of[-2.25,2.3]){const l=new T.Group();kus(l,va(.04,.05,1.5,10),ZL(),0,.75,0);kus(l,new T.ConeGeometry(.32,.34,24,1,true),new T.MeshStandardMaterial({color:0x2f9a6a,side:T.DoubleSide}),0,1.58,0);kus(l,gu(.1),sv(0xffe6a8),0,1.5,0);svit(l,0xffc060,0,1.5,.1,2.2,.55);l.position.set(x,0,-1.8);A.add(l)}
kus(A,va(.75,.75,.09,40),mat(DR,{roughness:.4}),-1.35,.72,-.5);kus(A,va(.08,.2,.7,16),mat(TD),-1.35,.35,-.5);knihy(A,-1.55,.77,-.55,4);
{const g=new T.Group();kus(g,gu(.24),lesk(0x2f78e0),0,.33,0);for(let i=0;i<7;i++)kus(g,gu(.09,10),mat(0x57a34c),.19*Math.cos(i*2.3),.33+.13*Math.sin(i*1.7),.19*Math.sin(i*2.3));kus(g,new T.TorusGeometry(.29,.018,8,30,PI*1.5),ZL(),0,.33,0,0,0,.8);kus(g,va(.14,.17,.05,20),ZL(),0,.02,0);g.position.set(-.95,.77,-.4);A.add(g)}
knihy(A,1.9,0,-.9,6,.4);kvet(A,-2.6,.2,1.1);
const lietK=[0,1,2].map(i=>{const g=new T.Group();for(const d of[-1,1]){const p=new T.Group();kus(p,kv(.34,.46,.03,.01),lesk(FARBY[i]),d*.17,0,0);kus(p,kv(.31,.42,.02,.006),mat(0xfffdf4),d*.165,0,.025);p.rotation.y=-d*.35;g.add(p)}A.add(g);return g});
const mA=maskot(.72);A.add(mA.g);
// ---------- 2: tlačiarenský stroj ----------
const B=izba({bg:['#2a1220','#6a2a38','#b0583f'],kon:0xffb060,R0:8,si:2.5,hem:[0xffe8d0,0x3a2a2a]}),kB=kam();
kus(B,new T.BoxGeometry(30,.1,30),mat(0x4a3440,{roughness:.9}),0,-.05,2).castShadow=false;kus(B,kv(16,9,.3,.02),mat(0x7a3a3c,{roughness:.95}),0,4.5,-3.2);for(let r=0;r<16;r++)kus(B,kv(16,.03,.02,.005),mat(0x5a2830),0,.4+r*.4,-3.04);
for(const x of[-2.6,2.6]){kus(B,va(.02,.02,2,8),mat(0x20283a),x*.6,6.2,-1.5);kus(B,new T.ConeGeometry(.45,.35,24,1,true),new T.MeshStandardMaterial({color:0x2f6a6a,side:T.DoubleSide}),x*.6,5.1,-1.5);kus(B,gu(.14),sv(0xffe6a8),x*.6,5,-1.5);svit(B,0xffc060,x*.6,4.95,-1.4,2.6,.6)}
const koliesko=(x,y,z,r,c=0xf0bf45)=>{const g=new T.Group(),m=lesk(c);kus(g,new T.TorusGeometry(r,r*.14,10,40),m);for(let i=0;i<12;i++){const a=i/12*2*PI;kus(g,kv(r*.24,r*.24,r*.22,.01),m,Math.cos(a)*r*1.17,Math.sin(a)*r*1.17,0,0,0,a)}for(let i=0;i<4;i++)kus(g,kv(r*1.9,r*.12,r*.12,.01),m,0,0,0,0,0,i*PI/4);kus(g,va(r*.22,r*.22,r*.4,20),mat(0x20283a),0,0,0,PI/2);g.position.set(x,y,z);B.add(g);return g};
kus(B,kv(3.2,1.1,1.5,.1),lesk(0x1f4a6a),0,.75,-.9);for(const x of[-1.35,1.35])for(const z of[-1.4,-.4])kus(B,va(.11,.14,.24,14),mat(0x20283a),x,.11,z);
for(const x of[-1.5,1.5]){kus(B,kv(.22,1.7,1.2,.08),lesk(0x1f4a6a),x,1.95,-.9)}kus(B,kv(3.3,.2,1,.07),ZL(),0,2.86,-.9);
const valec=[[2.35,0xb9c3d0],[1.62,0x2a2f3a]].map(([y,c])=>{const g=new T.Group();kus(g,va(.34,.34,2.75,32),lesk(c),0,0,0,0,0,PI/2);for(let i=0;i<5;i++){const a=i/5*2*PI;kus(g,kv(2.6,.04,.04,.01),lesk(0xf6f4ee),0,.34*Math.cos(a),.34*Math.sin(a))}g.position.set(0,y,-.8);B.add(g);return g});
const kol=[koliesko(-1.68,2.3,-.25,.36),koliesko(-1.68,1.45,-.25,.3,0xc2573c),koliesko(1.68,1.9,-.25,.42)];
kus(B,kv(2.2,.14,.2,.04),mat(0x10131a),0,1.28,-.12);
const harok=new T.Group();{kus(harok,kv(1.55,1.7,.025,.008),mat(0xfffdf4),0,0,0);platno(harok,1.5,1.65,450,495,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,450,495);pis(q,'ZBIERKA ZÁKONOV',225,40,32,'#7c2f3c');q.fillStyle='#7c2f3c';q.fillRect(30,68,390,5);pis(q,'ZÁKON',225,138,104,'#141c44');for(let i=0;i<7;i++){q.fillStyle='#9aa6c4';q.fillRect(40,215+i*36,i===6?200:370-(i%3)*26,13)}},0,0,.016)}B.add(harok);
kus(B,kv(2.1,.14,1.2,.04),mat(DR,{roughness:.5}),0,.28,.75);for(const x of[-.9,.9])kus(B,kv(.12,.3,.9,.03),mat(TD),x,.12,.75);
const semf=new T.Group();kus(semf,va(.07,.1,2.1,14),mat(0x20283a),0,1.05,0);kus(semf,kv(.56,1,.34,.12),mat(0x141824),0,2.55,0);const svC=new T.MeshBasicMaterial({color:0xff4040,toneMapped:false}),svZ=svC.clone();kus(semf,gu(.17),svC,0,2.77,.14,0,0,0,[1,1,.6]);kus(semf,gu(.17),svZ,0,2.33,.14,0,0,0,[1,1,.6]);const zC=svit(semf,0xff4040,0,2.77,.35,1.6,.8),zZ=svit(semf,0x40ff90,0,2.33,.35,1.9,0);semf.position.set(1.68,0,.1);B.add(semf);
const cedN=new T.Group(),cedA=new T.Group();napis(cedN,'NEPLATÍ',0,0,0,1.5,{v:96,f:'#fff',bg:'#c8102e',pomer:3.4});napis(cedA,'PLATÍ',0,0,0,1.5,{v:110,f:'#06251b',bg:'#3df58c',pomer:3.4});for(const c of[cedN,cedA]){c.position.set(1.2,3.5,.3);B.add(c)}
for(let i=0;i<3;i++){kus(B,va(.24,.24,.5,24),lesk([0x141c44,0xc8102e,0x2f7a5a][i]),-2.55+i*.1,.25+0*i,-1.5+i*.62);kus(B,va(.25,.25,.05,24),ZL(),-2.55+i*.1,.52,-1.5+i*.62)}
for(let i=0;i<14;i++)kus(B,kv(1,.04,.7,.008),mat(0xfffdf4),2.5,.05+i*.045,-1.6,0,(R(i)-.5)*.15,0);
const mB=maskot(.62);B.add(mB.g);
// ---------- 3: námestie, listy nad hlavami ----------
const C=svet({R0:10,n:['#3a2a80','#c86a9a','#ffc07a'],hm:0xe8a890,si:2.7,sl:[-6,9,8]}),kC=kam();chodnik(C,-.5,13);
for(let i=0;i<9;i++){const h=2+1.5*R(i+5),x=(i-4)*1.65,c=[0xf4a259,0x8ecae6,0xf2cc8f,0x81b29a,0xd4a5c9][i%5];kus(C,kv(1.55,h,1,.04),mat(c,{roughness:.9}),x,h/2,-6.2);kus(C,new T.ConeGeometry(1.15,.8,4),mat(0x9a4a3a),x,h+.4,-6.2,0,PI/4,0,[1,1,.65]);for(let r=0;r<Math.floor(h/.6)-1;r++)for(const s of[-.34,.34])kus(C,kv(.3,.36,.03,.01),sv(0xffd98a),x+s,.75+r*.6,-5.68)}
{const g=new T.Group(),kam2=mat(0xd9ccb0);kus(g,va(1.15,1.25,.36,40),kam2,0,.18,0);kus(g,va(1.02,1.02,.06,40),lesk(0x6ac8f0),0,.37,0);kus(g,va(.18,.26,1.1,20),kam2,0,.8,0);kus(g,va(.55,.3,.16,32),kam2,0,1.42,0);kus(g,gu(.16),ZL(),0,1.66,0);g.position.set(0,0,-3.2);C.add(g)}
for(const x of[-3.3,3.3]){strom(C,x,-3.4,.95,x+5);lampa(C,x*.78,-1.6,x<0?0:PI)}
const LU=[[-1.75,-1.5],[-.6,-1.85],[.65,-1.8],[1.8,-1.4],[-1.25,-.05],[0,-.4],[1.25,0],[-1.8,1.3],[1.8,1.35],[-.65,1.2]].map(([x,z],i)=>{const p=obcan(i);p.g.position.set(x,.06,z);p.g.scale.setScalar(.78+.06*R(i));p.g.rotation.y=-x*.12;C.add(p.g);return p});
const listTex=kan(300,400,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,300,400);pis(q,'ZÁKON',150,62,70,'#141c44');q.fillStyle='#7c2f3c';q.fillRect(30,106,240,7);for(let i=0;i<7;i++){q.fillStyle='#9aa6c4';q.fillRect(34,140+i*34,i===6?130:232-(i%3)*20,11)}});listTex.anisotropy=8;
const listM=new T.MeshBasicMaterial({map:listTex,side:T.DoubleSide,color:0xf0ece0});
const LI=[...Array(9)].map((_,i)=>{const g=new T.Group(),e=kus(g,new T.PlaneGeometry(.55,.73,6,1),listM);e.castShadow=false;const p=e.geometry.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,.07*Math.sin(p.getX(k)*8+i));C.add(g);return g});
const mC=maskot(.66);C.add(mC.g);
// ---------- 4: stôl s notebookom ----------
const D=izba({bg:['#06243f','#10557a','#2a90a0'],kon:0x86e0ff,R0:8,si:2.3}),kD=kam();
kus(D,new T.BoxGeometry(30,.1,30),mat(0x1c3a52,{roughness:.9}),0,-.05,2).castShadow=false;kus(D,kv(16,9,.3,.02),mat(0x1d4d68,{roughness:.95}),0,4.5,-2.8);
for(const[y,n]of[[3.55,13],[4.55,13]]){kus(D,kv(4.6,.08,.45,.02),mat(TD),0,y,-2.45);for(let i=0;i<n*2;i++){const h=.55+.25*R(i+y*9);kus(D,kv(.14,h,.32,.02),mat(FARBY[Math.floor(R(i*5+y)*5)]),-2.15+i*.172,y+.04+h/2,-2.45)}}
kus(D,kv(5,.16,2.1,.05),mat(DR,{roughness:.4}),0,1,-.2);for(const x of[-2.25,2.25])for(const z of[-1,.6])kus(D,kv(.16,1,.16,.03),mat(TD),x,.5,z);
const NB=new T.Group();NB.position.set(-.35,1.09,-.25);D.add(NB);kus(NB,kv(2.5,.09,1.05,.04),lesk(0xb9c3d0),0,.02,.4);for(let r=0;r<4;r++)for(let i=0;i<12;i++)kus(NB,kv(.13,.02,.11,.008),mat(0x39456a),-.98+i*.178,.075,.1+r*.14);kus(NB,kv(.6,.012,.2,.004),mat(0x9aa6c4),0,.072,.77);
const viko=new T.Group();viko.position.set(0,.06,-.13);viko.rotation.x=-.1;NB.add(viko);kus(viko,kv(2.55,1.85,.08,.05),lesk(0x2a3348),0,.93,0);
const obr=document.createElement('canvas');obr.width=960;obr.height=680;const oq=obr.getContext('2d'),ot=new T.CanvasTexture(obr);ot.colorSpace=T.SRGBColorSpace;ot.anisotropy=8;
{const e=kus(viko,new T.PlaneGeometry(2.4,1.7),new T.MeshBasicMaterial({map:ot,toneMapped:false}),0,.93,.043);e.castShadow=e.receiveShadow=false}
const kresliObr=t=>{const q=oq;q.fillStyle='#eef3fb';q.fillRect(0,0,960,680);q.fillStyle='#1f3f8a';q.fillRect(0,0,960,150);pis(q,'Slov-Lex',48,78,96,'#fff','left');obd(q,560,42,352,70,35,'#fff');pis(q,'zákon|'.slice(0,t<1?Math.floor(t*5):6),600,78,44,'#1f3f8a','left');
 for(let i=0;i<4;i++){const k=os(t,.5+i*.3,.8+i*.3);if(k<=0)continue;q.globalAlpha=k;const y=180+i*122,vyb=i===1&&t>2.4;obd(q,40,y,880,104,18,vyb?'#ffe9a8':'#fff');obd(q,62,y+18,68,68,12,'#2757c4');pis(q,'§',96,y+54,52,'#fff');pis(q,'ZÁKON',160,y+36,44,'#141c44','left');obd(q,160,y+68,520-(i%2)*120,16,8,'#b8c4dc');obd(q,780,y+32,116,42,21,'#2f9a6a');pis(q,'čítaj',838,y+54,30,'#fff');q.globalAlpha=1}ot.needsUpdate=true};
knihy(D,1.55,1.09,-.15,5,-.3);knihy(D,-2,1.09,-.6,3,.25);
{const g=new T.Group();kus(g,va(.16,.14,.32,24),lesk(0xff7a45),0,.16,0);kus(g,new T.TorusGeometry(.09,.025,8,20),lesk(0xff7a45),.17,.17,0);kus(g,va(.14,.14,.01,24),mat(0x5a3a22),0,.315,0);g.position.set(-1.85,1.09,.45);D.add(g)}
const para=[0,1,2].map(i=>{const g=new T.Group();kus(g,va(.09,.09,.02,20),mat(0xf6f4ee,{transparent:true,opacity:.25}));g.children[0].castShadow=false;D.add(g);return g});
{const l=new T.Group();kus(l,va(.2,.24,.08,24),ZL(),0,.04,0);kus(l,va(.025,.025,1.1,10),ZL(),0,.6,0);kus(l,va(.025,.025,.55,10),ZL(),-.22,1.22,0,0,0,1.05);kus(l,new T.ConeGeometry(.26,.3,24,1,true),new T.MeshStandardMaterial({color:0x2f9a6a,side:T.DoubleSide}),-.5,1.3,0,0,0,-.5);kus(l,gu(.08),sv(0xffe6a8),-.52,1.23,0);svit(l,0xffc060,-.55,1.15,.15,1.9,.6);l.position.set(2.15,1.09,-.7);D.add(l)}
kvet(D,-2.6,-1.6,2);kvet(D,2.7,-1.5,1.6);
const mD=maskot(.6);D.add(mD.g);
// ---------- 5: lavička v parku večer ----------
const E=svet({R0:9,n:['#070b2a','#24307a','#7a58a0'],hm:0x2a3068,si:1.5,sl:[-4,9,8]}),kE=kam();E.add(new T.HemisphereLight(0x8fa8ff,0x2a3050,.5));chodnik(E,.5,4);
for(const[x,z,s,i]of[[-3.2,-3,1.2,1],[-1.2,-5,1.1,2],[2.9,-3.4,1.25,3],[1,-6,1.3,4],[4.5,-5,1,5]])strom(E,x,z,s,i);smrek(E,-4.3,-4.5,1.2);
lampa(E,-1.95,-.9,0);const zL=new T.PointLight(0xffc266,9,8,1.6);zL.position.set(-1.2,2.9,-.3);E.add(zL);
kus(E,gu(.55),sv(0xfff2c8),2.4,6.4,-14);svit(E,0xbfd0ff,2.4,6.4,-13.5,4,.5);for(let i=0;i<90;i++)kus(E,gu(.025+.025*R(i+4),6),sv(0xffffff),-11+22*R(i),3+9*R(i+77),-20);
{const g=new T.Group(),d=mat(0xa8683a,{roughness:.6}),m=mat(0x20283a);for(let i=0;i<3;i++)kus(g,kv(2.5,.08,.2,.03),d,0,.62,-.22+i*.22);for(let i=0;i<3;i++)kus(g,kv(2.5,.18,.07,.03),d,0,.92+i*.24,-.38-i*.03);for(const x of[-1.12,1.12]){kus(g,kv(.09,.62,.09,.02),m,x,.31,.2);kus(g,kv(.09,1.5,.09,.02),m,x,.75,-.36);kus(g,kv(.11,.07,.7,.02),m,x,.95,-.05);kus(g,kv(.08,.32,.08,.02),m,x,.78,.24)}g.position.set(.1,.06,0);E.add(g)}
const dv=clovek({tr:0xc4487a,no:0x2f4a7a,vl:0x3b2418,typ:'dlhe'});dv.g.position.set(-.25,.1,.05);dv.g.scale.setScalar(1.08);dv.nohy.forEach(n=>n.visible=false);E.add(dv.g);
for(const d of[-.13,.13]){const nm=mat(0x2f4a7a,{roughness:.9});kus(E,ka(.1,.36),nm,-.25+d,.76,.3,PI/2);kus(E,ka(.09,.4),nm,-.25+d,.44,.56);kus(E,kv(.2,.12,.32,.05),lesk(0xf3f0ea),-.25+d,.13,.63)}
const mob=new T.Group();kus(mob,kv(.34,.56,.05,.03),lesk(0x141824));platno(mob,.3,.5,180,300,q=>{q.fillStyle='#eef3fb';q.fillRect(0,0,180,300);q.fillStyle='#1f3f8a';q.fillRect(0,0,180,60);pis(q,'Slov-Lex',90,32,34,'#fff');pis(q,'ZÁKON',90,94,36,'#141c44');for(let i=0;i<8;i++){q.fillStyle='#8a96b8';q.fillRect(18,130+i*19,i===7?80:145-(i%2)*18,8)}},0,0,-.028).rotation.y=PI;
const zad=kus(mob,new T.PlaneGeometry(.3,.5),sv(0x2a3348),0,0,.028);mob.position.set(-.25,1.27,.66);mob.rotation.set(-.35,PI,0);E.add(mob);zad.visible=false;const zM=svit(E,0x9fd8ff,-.25,1.55,.5,1.1,.35);
const cena=new T.Group();kus(cena,va(.62,.62,.12,48),lesk(0x2fae6a),0,0,0,PI/2);kus(cena,new T.TorusGeometry(.62,.06,12,48),ZL(),0,0,.05);napis(cena,'0 €',0,0,.075,1.1,{v:210,pomer:1.7});E.add(cena);const zC2=svit(E,0x60ffb0,.9,2.7,.3,2.6,.35);
const SVE=[...Array(14)].map(()=>svit(E,0xffe870,0,0,0,.16,.9));
for(let i=0;i<22;i++){const x=-4+8*R(i+31),z=-2+4*R(i+61);if(Math.abs(x)<1.8&&z>-.8)continue;kus(E,gu(.06,8),mat([0xff6a8a,0xffd23e,0xf6f4ee][i%3]),x,.16,z)}
const mE=maskot(.58);E.add(mE.g);
// ---------- 6: pozvanie ----------
const F=sien({R0:7}),kF=kam(),mF=maskot(.95),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.5:-1.5,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});for(const x of[-2.7,2.7])kvet(F,x,-2.5,1.5);knihy(F,-1.9,0,1.1,4,.4);knihy(F,1.9,0,1.1,3,-.4);
film('fakticka',[
{kres:(t,d)=>{const hore=os(t,0,2.6),y=mix(.95,1.7,hore);cit.z(1,t,1);cit.g.position.set(1.8,y,-2.0-(y-.95)*.11);chod(cit,t,hore<1,8);
 const siah=os(t,2.4,2.9);poza(cit,[hore<1?2.3+.5*Math.sin(t*8):2.3,.2,.4],[hore<1?2.3-.5*Math.sin(t*8):mix(2.3,.9,siah),.3,mix(.4,1.4,siah)]);vKn.visible=siah>.3;cit.h.rotation.y=mix(0,.9,os(t,2.8,3.3));
 const k=os(t,1.7,2.3);zTab.material.opacity=.45*k*(1+.15*Math.sin(t*5));tabula.scale.setScalar(1+.08*Math.sin(clamp((t-1.8)/.5)*PI));
 lietK.forEach((g,i)=>{const a=t*.9+i*2.1;g.position.set(-.5+1.7*Math.cos(a),2.55+.35*Math.sin(t*2+i*2),-1.6+.5*Math.sin(a));g.rotation.set(.2,.6*Math.sin(t*1.5+i),.15*Math.sin(t*2+i));g.scale.setScalar(.75);g.children.forEach((p,j)=>p.rotation.y=(j?-1:1)*(.35+.3*Math.sin(t*6+i)))});
 mA.z(t);mA.g.position.set(.25,.02+.06*Math.abs(Math.sin(t*3.5)),1.1);mA.g.rotation.y=.25*Math.sin(t*1.4);poza(mA,[.3,.6],[.3,2.2+.25*Math.sin(t*6),.3]);
 const u=t/d;pohlad(kA,[mix(-1.4,.9,u),mix(3,3.5,u),mix(13.8,12.8,u)],[0,2,0],-200);return[A,kA]},text:t=>{titul(t+1,['Kde nájdeš','každý zákon?'],440,104);riadok('v Zbierke zákonov',64,664,66,'#ffd76a',700,os(t,2.1,2.4));zdroj(Z)}},
{veta:1,kres:(tt,d)=>{const t=tt*.88,von=os(t,.2,1.9),pl=t>2.1;valec[0].rotation.x=t*4*(1-os(t,2.1,2.4));valec[1].rotation.x=-t*4*(1-os(t,2.1,2.4));const r=von*9;kol[0].rotation.z=r;kol[1].rotation.z=-r*1.2;kol[2].rotation.z=r*.85;
 harok.position.set(0,mix(1.65,1.3,von)-.3*os(t,2.1,2.5),mix(-1,.62,von));harok.position.y=mix(1.3,.98,von)+.4*os(t,2.2,2.7);harok.rotation.set(mix(-1.45,-.32,os(t,1.2,2.6)),0,0);harok.scale.set(1,mix(.25,1,von),1);
 svC.color.set(pl?0x3a1418:0xff4040);svZ.color.set(pl?0x20e860:0x123a26);zC.material.opacity=pl?0:.8*(.8+.2*Math.sin(t*9));zZ.material.opacity=pl?.85:0;cedN.visible=!pl;cedA.visible=pl;cedA.scale.setScalar(k0(pruz(t,2.1,.4))*(1+.04*Math.sin(t*6)));
 mB.z(t);mB.g.position.set(-1.45,.02+(pl?.2*Math.abs(Math.sin((t-2.2)*5)):0),1.5);mB.g.rotation.y=.45+.08*Math.sin(t*2);poza(mB,pl?[.3,2.2+.2*Math.sin(t*7),.2]:[.2,.35],pl?[.3,2.2-.2*Math.sin(t*7),.2]:[1.2,.4,.3]);
 const u=tt/d;pohlad(kB,[mix(1.4,-.8,u),mix(3.6,3.1,u),mix(13.8,12.9,u)],[0,1.75,0],-190);return[B,kB]},text:t=>{titul(t,['Kým nevyjde,','neplatí'],440,108);zdroj(Z)}},
{veta:2,kres:(t,d)=>{LU.forEach((p,i)=>{p.z(t<1.6?0:1,t,i);p.h.rotation.x=-.28+.1*Math.sin(t*2+i);p.h.rotation.y=.35*Math.sin(t*1.3+i*1.9);const h=i%3===0?os(t,.5+i*.05,.9+i*.05):0;poza(p,[.15,.2],[mix(.15,.5,h),mix(.2,2.4+.15*Math.sin(t*5+i),h),h*.3])});
 LI.forEach((g,i)=>{const u=(t*.16+i/9)%1;g.position.set(mix(-3,3,u)+.2*Math.sin(t*2+i),2.5+.75*R(i+3)+.25*Math.sin(t*2.3+i*1.3),-1.6+1.8*R(i+11));g.rotation.set(.25*Math.sin(t*2+i),.5*Math.sin(t*1.5+i*2),.35*Math.sin(t*1.8+i));g.scale.setScalar(k0(os(t,-.5+i*.06,.1+i*.06))*.95)});
 mC.z(t);mC.g.position.set(.55,.06+.08*Math.abs(Math.sin(t*4)),2);mC.g.rotation.y=-.2;poza(mC,[.4,.5],[1.9+.2*Math.sin(t*5),.5,.4]);
 const u=t/d;pohlad(kC,[mix(-1.6,1.2,u),mix(4.4,3.8,u),mix(15.4,14.2,u)],[0,1.75,0],-205);return[C,kC]},text:t=>{titul(t,['Pozná ho','každý?'],440,112);riadok('zákon to predpokladá',64,672,60,'#ffd76a',700,os(t,1.2,1.5));zdroj(Z)}},
{veta:3,kres:(t,d)=>{kresliObr(t+.3);para.forEach((g,i)=>{const u=(t*.5+i/3)%1;g.position.set(-1.85+.08*Math.sin(t*3+i),1.45+u*.6,.45);g.scale.setScalar(.4+u*.8)});
 viko.rotation.x=-.1+.02*Math.sin(t);mD.z(t);mD.g.position.set(1.35,1.08,.45);mD.g.rotation.y=-.55+.1*Math.sin(t*1.8);mD.g.position.y=1.08+.05*Math.abs(Math.sin(t*4))*os(t,2.4,2.6);poza(mD,[1.35,.5,.2],[.3,.6+.1*Math.sin(t*3)]);
 const u=t/d;pohlad(kD,[mix(.9,-.9,u),mix(3.9,3.5,u),mix(13.6,12.2,os(t,0,d))],[0,2.05,0],-185);return[D,kD]},text:t=>{titul(t,['Je aj','na internete'],440,112);riadok('na portáli Slov-Lex',64,672,62,'#ffd76a',700,os(t,2,2.3));zdroj(Z)}},
{veta:4,kres:(t,d)=>{dv.z(1,t,3);dv.h.rotation.set(.22+.04*Math.sin(t*2),.06*Math.sin(t*1.3),.05*Math.sin(t*1.7));dv.te.rotation.x=.03*Math.sin(t*1.5);poza(dv,[.55,.02,1.35],[.55,.02,1.35+.05*Math.sin(t*5)]);
 cena.position.set(1.25,2.55+.08*Math.sin(t*3),.2);cena.scale.setScalar(k0(pruz(t,.25,.45)));cena.rotation.y=.35*Math.sin(t*2.2);zC2.position.set(1.25,2.55,.1);zC2.material.opacity=.35*os(t,.25,.6);zM.material.opacity=.3+.06*Math.sin(t*4);
 SVE.forEach((e,i)=>e.position.set(-2.8+5.6*R(i+2)+.25*Math.sin(t*1.3+i),.5+2.2*R(i+9)+.2*Math.sin(t*2+i*3),-1.5+2*R(i+15)));
 mE.z(t);mE.g.position.set(1.55,.07+.04*Math.abs(Math.sin(t*3)),1.05);mE.g.rotation.y=-.45;poza(mE,[.3,.6],[.6,2+.2*Math.sin(t*6),.3]);
 const u=t/d;pohlad(kE,[mix(-1,.9,u),mix(3,2.7,u),mix(13,11.8,u)],[0,1.7,0],-180);return[E,kE]},text:t=>{titul(t+.2,['Zadarmo'],478,150,'#7ff0b0');riadok('každý zákon na Slov-Lexe',64,574,58,'#fff',700,os(t,.3,.6));zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+.1*Math.abs(Math.sin(t*3.6))*(1-.5*os(t,2.5,4));mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.75+.18*Math.sin(t*8),.1]);mF.ru[1].a.scale.setScalar(1.4);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.4,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
