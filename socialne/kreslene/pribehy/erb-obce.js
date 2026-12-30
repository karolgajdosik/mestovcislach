import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,dom,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{stitok}from'../svet-svetielka.js';
const Z='Zákon č. 369/1990 Zb., § 1b',VY='erby sú vymyslené',ZL='#ffd23e',VE={n:['#101a4c','#5a4a96','#ff9a68'],hm:0xa890b0,si:2.1};
const zd=()=>zdroj([VY,Z]);
// ---------- vymyslené erby ----------
const obrazy={};
const obraz=druh=>obrazy[druh]??=kan(256,300,q=>{const P={strom:['#1f6fd0','#2f9a4a'],kohut:['#c8102e','#ffcf33'],most:['#12856f','#f4ead2'],slnko:['#2a3f9e','#ffcf33'],ryba:['#0f5fa8','#e8edf5'],kluc:['#7a2a8e','#ffcf33'],zvon:['#2f7a3a','#ffcf33'],hviezda:['#a3341f','#ffe27a']}[druh],[bg,f]=P;
 q.fillStyle=bg;q.fillRect(0,0,256,300);q.fillStyle=f;q.strokeStyle=f;q.lineCap='round';q.lineJoin='round';const c=(x,y,r)=>{q.beginPath();q.arc(x,y,r,0,7);q.fill()},p=a=>{q.beginPath();a.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.fill()};
 const kopec=col=>{q.fillStyle=col;q.beginPath();q.ellipse(128,318,170,82,0,0,7);q.fill();q.fillStyle=f};
 if(druh==='strom'){kopec('#e8c45a');q.fillStyle='#7a4a24';q.fillRect(114,150,28,100);q.fillStyle=f;c(128,100,56);c(82,136,42);c(174,136,42);c(128,150,46);q.fillStyle='#ffd23e';for(const[x,y]of[[105,95],[160,125],[95,145],[140,65]])c(x,y,9)}
 if(druh==='kohut'){kopec('#2f7a3a');p([[62,110],[96,128],[88,182]]);p([[52,140],[100,150],[86,200]]);q.beginPath();q.ellipse(132,172,52,40,-.2,0,7);q.fill();p([[145,150],[182,88],[192,150]]);c(178,92,25);p([[196,82],[226,94],[196,104]]);q.fillStyle='#fff';for(const[x,y]of[[164,68],[179,60],[193,68]])c(x,y,11);c(194,116,10);q.fillStyle='#12224a';c(184,88,5);q.strokeStyle=f;q.lineWidth=10;for(const x of[118,146]){q.beginPath();q.moveTo(x,205);q.lineTo(x,240);q.lineTo(x+16,246);q.stroke()}}
 if(druh==='most'){q.fillRect(20,128,216,30);q.fillRect(20,150,30,90);q.fillRect(113,150,30,90);q.fillRect(206,150,30,90);for(const x of[50,143]){q.beginPath();q.moveTo(x,158);q.lineTo(x+63,158);q.lineTo(x+63,215);q.arc(x+31.5,215,31.5,0,PI,true);q.lineTo(x,158);q.fillStyle=bg;q.fill()}q.strokeStyle=f;q.lineWidth=8;for(let x=30;x<240;x+=30){q.beginPath();q.moveTo(x,128);q.lineTo(x,105);q.stroke()}q.beginPath();q.moveTo(24,105);q.lineTo(232,105);q.stroke();q.strokeStyle='#8fd8ff';q.lineWidth=9;for(const y of[248,270]){q.beginPath();for(let x=20;x<=236;x+=18)q.quadraticCurveTo(x-9,y-12,x,y);q.stroke()}}
 if(druh==='slnko'){kopec('#2f9a4a');q.fillStyle=f;for(let i=0;i<12;i++){const a=i*PI/6;p([[128+Math.cos(a-.14)*62,130+Math.sin(a-.14)*62],[128+Math.cos(a)*108,130+Math.sin(a)*108],[128+Math.cos(a+.14)*62,130+Math.sin(a+.14)*62]])}c(128,130,56);q.fillStyle='#7a4a10';c(108,120,7);c(148,120,7);q.strokeStyle='#7a4a10';q.lineWidth=7;q.beginPath();q.arc(128,135,24,.3,PI-.3);q.stroke()}
 if(druh==='ryba'){q.beginPath();q.ellipse(118,135,76,44,0,0,7);q.fill();p([[180,135],[230,90],[230,180]]);p([[100,96],[145,66],[150,100]]);q.fillStyle=bg;c(76,124,10);q.strokeStyle=bg;q.lineWidth=5;q.beginPath();q.arc(80,135,38,-1,1);q.stroke();q.strokeStyle='#8fd8ff';q.lineWidth=10;for(const y of[220,250]){q.beginPath();q.moveTo(20,y);for(let x=44;x<=236;x+=24)q.quadraticCurveTo(x-12,y-15,x,y);q.stroke()}}
 if(druh==='kluc'){q.lineWidth=22;q.beginPath();q.arc(128,82,38,0,7);q.stroke();q.fillRect(116,118,24,140);q.fillRect(136,200,46,20);q.fillRect(136,236,34,20);for(const x of[55,201]){p([[x,140],[x+9,162],[x+32,162],[x+14,176],[x+20,199],[x,186],[x-20,199],[x-14,176],[x-32,162],[x-9,162]])}}
 if(druh==='hviezda'){kopec('#24406e');p([...Array(10)].map((_,i)=>{const a=i*PI/5-PI/2,d=i%2?36:86;return[128+Math.cos(a)*d,128+Math.sin(a)*d]}))}
 if(druh==='zvon'){p([[96,200],[100,120],[108,80],[128,68],[148,80],[156,120],[160,200],[192,228],[64,228]]);c(128,62,16);c(128,245,20);q.fillStyle=bg;q.fillRect(90,190,76,10);q.fillStyle=f;for(const x of[55,201])c(x,90,14)}});
const tvarStitu=(w)=>{const s=new T.Shape(),h=w*1.17;s.moveTo(-w/2,h/2);s.lineTo(w/2,h/2);s.lineTo(w/2,-h*.06);s.quadraticCurveTo(w/2,-h*.38,0,-h/2);s.quadraticCurveTo(-w/2,-h*.38,-w/2,-h*.06);s.closePath();return s};
/** Štít s vymysleným erbom, stred v nule, lícom k +z. */
const stit=(druh,w=1)=>{const g=new T.Group(),h=w*1.17,o=new T.ExtrudeGeometry(tvarStitu(w*1.1),{depth:w*.07,bevelEnabled:true,bevelSize:w*.012,bevelThickness:w*.012,bevelSegments:2});kus(g,o,lesk(0xf0bf45),0,0,-w*.08);const f=new T.ShapeGeometry(tvarStitu(w),20),p=f.attributes.position,u=f.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);const e=kus(g,f,new T.MeshStandardMaterial({map:obraz(druh),roughness:.55,envMapIntensity:.4}),0,0,w*.015);e.castShadow=false;return g};
// ---------- tričko ----------
const tricko=(druh,farba=0xf6f1e6)=>{const g=new T.Group(),s=new T.Shape([[-.28,.62],[-.55,.55],[-1.02,.2],[-.82,-.14],[-.6,.02],[-.62,-.72],[.62,-.72],[.6,.02],[.82,-.14],[1.02,.2],[.55,.55],[.28,.62]].map(p=>new T.Vector2(...p)));s.quadraticCurveTo(0,.36,-.28,.62);
 kus(g,new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:3}),mat(farba,{roughness:.95}),0,0,-.07);const e=stit(druh,.55);e.scale.z=.25;e.position.set(0,-.03,.115);g.add(e);
 const c=new T.Color(farba).multiplyScalar(.8).getHex();for(const x of[-1,1])kus(g,kv(.05,.36,.02,.01),mat(c),x*.9,.04,.12,0,0,x*.62);kus(g,kv(1.22,.04,.02,.01),mat(c),0,-.66,.115);return g};
// ========== 0: tričko na šnúre ==========
const s0=(()=>{const s=svet({sl:[-6,10,9],R0:10,...VE}),dr=mat(0x8b5a36);for(const x of[-2.35,2.35]){kus(s,va(.08,.11,4.3,12),dr,x,2.15,0);kus(s,gu(.13),lesk(0xf0bf45),x,4.34,0)}
 kus(s,va(.018,.018,4.7,8),mat(0x3a3040),0,4.12,0,0,0,PI/2);
 const tr=new T.Group();tr.position.set(.45,4.12,0);const vis=new T.Group();tr.add(vis);kus(vis,new T.TorusGeometry(.13,.028,8,20,PI*1.4),lesk(0xb9c3d0),0,.0,0,0,0,-.2);for(const x of[-1,1])kus(vis,va(.03,.03,.9,8),mat(0xc99a62),x*.4,-.3,0,0,0,x*-1.2);kus(vis,va(.02,.02,.26,6),lesk(0xb9c3d0),0,-.14,0);
 const t=tricko('strom');t.scale.setScalar(1.38);t.position.y=-1.3;vis.add(t);s.add(tr);
 // ponožky na šnúre
 for(const[x,c]of[[-1.75,0xe8433f],[-1.35,0x2f9aff]]){kus(s,kv(.22,.5,.08,.06),mat(c),x,3.83,0);kus(s,kv(.34,.2,.09,.07),mat(c),x+.08,3.56,0);kus(s,kv(.07,.14,.14,.02),mat(0xffc23d),x,4.11,0)}
 dom(s,-4.2,-6,.3,0xc7d6e8,0x8a3b2d,.9);dom(s,3.8,-6.5,-.3,0xf4d9a8,0xb8442f,.95);
 // kostol
 {const g=new T.Group();kus(g,kv(1.4,4.2,1.4,.05),mat(0xfbf0d2),0,2.1,0);kus(g,new T.ConeGeometry(1.1,2,4),mat(0xa8452f),0,5.2,0,0,PI/4);kus(g,va(.03,.03,.6,6),lesk(0xf0bf45),0,6.4,0);kus(g,kv(.3,.05,.05,.01),lesk(0xf0bf45),0,6.5,0);kus(g,gu(.25,16),sv(0xffe2a0),0,3.4,.72,0,0,0,[1,1,.2]);g.position.set(-.6,0,-10);s.add(g)}
 for(const[x,z,v]of[[-3.6,-2,.9],[3.6,-2.4,1],[-2,-8,1.3],[2,-9,1.4],[6,-8,1.5],[-6.5,-9,1.5]])strom(s,x,z,v,Math.round(x+15));plot(s,-4.6,4.6,-1.4);chodnik(s,1.5,1.6,30);trava(s,2200,-6,6,-1.2,.6);trava(s,1500,-6,6,2.4,6);for(let i=0;i<120;i++)kus(s,gu(.06,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),(R(i+11)-.5)*8,.12,i%2?-1+1.4*R(i+5):2.5+3*R(i+7));
 const m=maskot();m.g.position.set(-1.15,.06,1.6);m.g.scale.setScalar(.95);s.add(m.g);return{s,m,vis}})(),k0=kam(34);
// ========== 1: pult obecného úradu ==========
const s1=(()=>{const s=izba({bg:['#2a2350','#6a4a68','#a86a58'],R0:7,kon:0xffa86a,am:.45,hi:.65});
 kus(s,kv(14,.2,12,.02),mat(0x9a6a4a),0,-.1,0);kus(s,kv(14,8,.2,.02),mat(0xe9d3ae),0,4,-2.6);kus(s,kv(14,1.2,.06,.02),mat(0x8a5a3c),0,.6,-2.47);
 // police so šanónmi
 for(let r=0;r<3;r++){kus(s,kv(2.2,.08,.45,.02),mat(0x8a5a3c),-2.2,1.55+r*.75,-2.25);for(let i=0;i<9;i++)kus(s,kv(.18,.52+.08*R(i+r*9),.34,.02),mat([0xc4543c,0x2f6fd6,0x3fae8a,0xffb52e][(i+r)%4]),-3.15+i*.23,1.87+r*.75,-2.22)}
 okno(s,1.8,2.7,-2.45,0,1.3);kus(s,kv(2.3,.54,.1,.05),lesk(0x24406e),.05,3.12,-2.4);napis(s,'OBECNÝ ÚRAD',.05,3.12,-2.34,2.15,{v:80,pomer:5});
 // pult
 kus(s,kv(3.4,.8,.85,.05),mat(0xa5673f,{roughness:.55}),.55,.4,0);kus(s,kv(3.6,.09,1,.03),lesk(0xe9d3ae),.55,.83,0);for(const x of[-.45,.55,1.55])kus(s,kv(.8,.55,.04,.02),mat(0x8a5030),x,.4,.44);
 const u=clovek({tr:0x3f7fbd,typ:'dlhe',vl:0x4a2416,ok:true,sukna:true});u.g.position.set(.75,.0,-.68);u.g.rotation.y=-.12;s.add(u.g);
 // pečiatka v ruke
 const pec=new T.Group();kus(pec,gu(.075),lesk(0x8a3b2d),0,0,0);kus(pec,va(.035,.035,.1,10),lesk(0x8a3b2d),0,-.07,0);kus(pec,kv(.2,.07,.16,.02),lesk(0xc8102e),0,-.14,0);pec.position.set(0,-.33,.02);u.ru[0].b.add(pec);
 const pap=new T.Group();pap.position.set(.38,.885,-.02);kus(pap,kv(.8,.012,.62,.005),mat(0xfffdf6),0,0,0);for(let i=0;i<4;i++)kus(pap,kv(.55,.004,.025,.002),mat(0x8d97a5),-.05,.01,-.2+i*.08);s.add(pap);
 const otl=napis(s,'SÚHLAS',.45,.9,.14,.55,{v:110,f:'#1a9a4a',pomer:2.6,rx:-PI/2});
 // kvet a zvonček
 kus(s,va(.16,.12,.26,16),mat(0xc4543c),1.95,1,-.05);for(let i=0;i<9;i++)kus(s,gu(.11,10),mat(0x3f8f4e),1.95+.14*Math.cos(i*2.4),1.22+.18*R(i),-.05+.12*Math.sin(i*2.4));
 const c=clovek({tr:0xffa62b,typ:'strapate',vl:0x2a1c14,no:0x2f4a7a});c.g.position.set(-1.1,0,.55);c.g.rotation.y=.38;s.add(c.g);const t=tricko('kohut',0xfaf6ee);t.scale.setScalar(.56);t.position.set(0,.93,.56);c.g.add(t);
 // veľký odznak súhlasu
 const ok=new T.Group();kus(ok,va(.46,.46,.1,32),lesk(0x1a9a4a),0,0,0,PI/2);kus(ok,kv(.13,.34,.08,.03),lesk(0xffffff),-.14,-.05,.08,0,0,.75);kus(ok,kv(.13,.56,.08,.03),lesk(0xffffff),.09,.03,.08,0,0,-.68);ok.position.set(.85,2.3,-.6);s.add(ok);
 return{s,u,c,otl,ok}})(),k1=kam(34);
// ========== 2: štyri podstavce ==========
const s2=(()=>{const s=izba({bg:['#0e1746','#3a2f78','#7a4a80'],R0:8,sl:[-4,8,7],kon:0xffa0d0,am:.45,fg:['#2a2058',18,40]});
 kus(s,va(12,12,.2,48),mat(0x3a2f68,{roughness:.5}),0,-.1,0);for(let i=0;i<40;i++){const x=(R(i)-.5)*12,y=R(i+5)*9,z=-5-3*R(i+9);svit(s,[0xffd27a,0xff9ac0,0x9ac8ff][i%3],x,y,z,.3+.5*R(i+2),.5)}
 for(const x of[-3.6,3.6]){kus(s,kv(1.3,9,.5,.2),mat(0x8a1f3a),x,4.5,-3.4);for(const d of[-.4,0,.4])kus(s,va(.16,.2,9,14),mat(0xa82a48),x+d,4.5,-3.2)}
 const miesta=[[-1.12,1.7,-1.2,'ERB'],[1.12,1.7,-1.2,'VLAJKA'],[-1.12,.55,1,'PEČAŤ'],[1.12,.55,1,'ZNELKA']];
 const P=miesta.map(([x,h,z,n])=>{const g=new T.Group();g.position.set(x,0,z);s.add(g);kus(g,va(.78,.86,h,32),mat(0xe9e0cc,{roughness:.5}),0,h/2,0);kus(g,va(.88,.88,.1,32),lesk(0xf0bf45),0,h+.02,0);kus(g,va(.94,.94,.1,32),lesk(0xf0bf45),0,.06,0);
  const pl=new T.Group();pl.position.set(0,h>1?h-.38:.3,.9);kus(pl,kv(1.3,.38,.06,.03),lesk(0x24204a),0,0,0);napis(pl,n,0,0,.04,1.25,{v:92,f:ZL,pomer:3.6});g.add(pl);
  const vec=new T.Group();vec.position.y=h+.07;g.add(vec);const sp=svit(g,0xffd27a,0,h+.8,-.3,2.6,.35);return{g,vec,pl,sp,h}});
 {const e=stit('slnko',1.05);e.position.y=.82;P[0].vec.add(e);kus(P[0].vec,kv(.7,.12,.3,.04),lesk(0xb0862a),0,.08,0)}
 let vl;{const v=P[1].vec;kus(v,va(.035,.045,1.75,10),lesk(0xb9c3d0),-.5,.88,0);kus(v,gu(.08),lesk(0xf0bf45),-.5,1.8,0);const geo=new T.PlaneGeometry(1.05,.72,20,8);geo.translate(.525,0,0);const tx=kan(210,144,q=>{[['#2f9a4a',0],['#ffffff',48],['#ffcf33',96]].forEach(([c,y])=>{q.fillStyle=c;q.fillRect(0,y,210,48)})});vl=kus(v,geo,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:.8}),-.46,1.33,0)}
 let raz;{const v=P[2].vec;kus(v,va(.5,.52,.1,40),mat(0xfff6dc),-.14,.07,.08);kus(v,va(.34,.34,.05,32),lesk(0xc8102e),-.14,.13,.08);kus(v,new T.TorusGeometry(.26,.025,8,32),lesk(0xf0bf45),-.14,.16,.08,PI/2);const m=stit('most',.27);m.rotation.x=-PI/2;m.position.set(-.14,.17,.08);v.add(m);
  raz=new T.Group();kus(raz,va(.26,.26,.14,28),lesk(0xb0862a),0,.07,0);kus(raz,va(.09,.14,.4,16),mat(0x7a3f22),0,.33,0);kus(raz,gu(.18),mat(0x7a3f22),0,.62,0);raz.position.set(.4,0,-.18);v.add(raz)}
 const noty=[];{const v=P[3].vec,zl=lesk(0xf0bf45);kus(v,kv(.55,.8,.38,.08),mat(0x24283a),-.34,.42,-.1);kus(v,va(.19,.19,.06,28),lesk(0x8d97a5),-.34,.3,.11,PI/2);kus(v,va(.09,.09,.08,20),lesk(0x8d97a5),-.34,.62,.11,PI/2);
  const tr=new T.Group();kus(tr,va(.035,.035,.75,12),zl,0,0,0,0,0,PI/2);kus(tr,new T.CylinderGeometry(.24,.04,.34,24,1,true),lesk(0xf0bf45,),.5,0,0,0,0,-PI/2);kus(tr,new T.TorusGeometry(.13,.028,8,24),zl,-.02,-.09,0);for(const x of[-.12,0,.12])kus(tr,va(.022,.022,.16,8),zl,x,.1,0);tr.position.set(.16,.34,.22);tr.rotation.z=.3;v.add(tr);kus(v,va(.03,.05,.28,8),mat(0x24283a),.12,.14,.2);
  for(let i=0;i<4;i++){const n=new T.Group(),m=sv([0xffd23e,0x6fe0ff,0xff8ac0,0x9affb0][i]);kus(n,gu(.075,12),m,0,0,0,0,0,0,[1.2,.9,.6]);kus(n,kv(.022,.3,.022,.008),m,.075,.15,0);kus(n,kv(.13,.05,.022,.008),m,.13,.29,0,0,0,-.4);v.add(n);noty.push(n)}}
 return{s,P,vl,raz,noty}})(),k2=kam(34);
// ========== 3: register ==========
const s3=(()=>{const s=izba({bg:['#1a1238','#4a2f50','#7a4a40'],R0:8,sl:[-4,8,8],kon:0xffb070,am:.4,hi:.6});
 kus(s,kv(16,11,.3,.02),mat(0x5a3626),0,3,-4.2);for(let r=0;r<6;r++){kus(s,kv(10,.1,.5,.02),mat(0x7a4a30),0,-1.2+r*1.35,-3.9);for(let i=0;i<34;i++)kus(s,kv(.2,.85+.3*R(i+r*40),.35,.03),mat([0x8a2a2a,0x2a4a7a,0x2f6a4a,0xb0862a,0x5a2a5a][Math.floor(R(i*3+r)*5)]),-4.6+i*.28,-.68+r*1.35,-3.85)}
 const stol=new T.Group();s.add(stol);kus(stol,kv(9,.3,5,.05),mat(0x6a3f28,{roughness:.45}),0,-.3,0);
 // lampa
 kus(s,va(.3,.34,.08,24),lesk(0xb0862a),-2.3,-.1,-1.6);kus(s,va(.04,.04,2,10),lesk(0xb0862a),-2.3,.9,-1.6);kus(s,va(.28,.55,.5,28),lesk(0x2f7a4a),-2.0,2.0,-1.6,0,0,.3);kus(s,gu(.14),sv(0xffe6a0),-1.93,1.76,-1.6);svit(s,0xffc266,-1.9,1.7,-1.4,3,.45);
 const kn=new T.Group();kn.position.set(0,1.15,.1);kn.rotation.x=.92;s.add(kn); // kniha: rovina x, z; hore y
 const stranka=(hore,c)=>kan(384,512,q=>{q.fillStyle='#fff6df';q.fillRect(0,0,384,512);q.fillStyle='#7a5a30';q.font='700 34px SG';q.textAlign='center';q.fillText(hore,192,52);q.fillStyle='#c9b48a';q.fillRect(40,68,304,4);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=36+i*170,y=100+j*200;q.strokeStyle='#d8c49a';q.lineWidth=3;q.strokeRect(x,y,142,150);for(let k=0;k<2;k++){q.fillStyle='#b9a47a';q.fillRect(x+14,y+162+k*13,114-k*30,4)}}});
 const W2=1.98,H=2.75;kus(kn,kv(W2+.1,.14,H+.18,.05),mat(0x7a1830),W2/2,-.14,0);const lava=new T.Group();kn.add(lava);kus(lava,kv(W2+.1,.14,H+.18,.05),mat(0x7a1830),-W2/2,-.14,0);
 const list=(x,tx)=>{const kam_=x<0?lava:kn;kus(kam_,kv(W2-.04,.16,H,.02),mat(0xf2e6c8),x,0,0);const p=kus(kam_,new T.PlaneGeometry(W2-.06,H-.04),new T.MeshStandardMaterial({map:tx,roughness:.85}),x,.083,0,-PI/2);p.castShadow=false;return p};
 const pp=list(W2/2,stranka('symboly obcí'));const lp=list(-W2/2,stranka('register'));
 const ob=new T.Group();ob.position.set(0,.17,0);kn.add(ob);kus(ob,kv(W2+.08,.1,H+.16,.04),lesk(0x8a1c36),W2/2,0,0);
 const tit=kan(384,512,q=>{q.fillStyle='#8a1c36';q.fillRect(0,0,384,512);q.strokeStyle='#f0bf45';q.lineWidth=10;q.strokeRect(24,24,336,464);q.lineWidth=3;q.strokeRect(40,40,304,432);q.fillStyle='#ffd966';q.textAlign='center';q.font='700 46px SG';q.fillText('HERALDICKÝ',192,190);q.fillText('REGISTER',192,252);q.beginPath();q.moveTo(142,300);q.lineTo(242,300);q.lineTo(242,350);q.quadraticCurveTo(232,395,192,420);q.quadraticCurveTo(152,395,142,350);q.closePath();q.fill()});
 const tp=kus(ob,new T.PlaneGeometry(W2-.02,H+.06),new T.MeshBasicMaterial({map:tit,toneMapped:false,color:0xd8d0c8}),W2/2,.053,0,-PI/2);tp.castShadow=false;
 const vnut=kus(ob,new T.PlaneGeometry(W2-.04,H),new T.MeshStandardMaterial({color:0xe8d8b0}),W2/2,-.053,0,PI/2);vnut.castShadow=false;
 // erby: miesta v rámikoch stránok
 const M=[];for(const strana of[-1,1])for(let i=0;i<2;i++)for(let j=0;j<2;j++){const u=(36+i*170+71)/384,v=(100+j*200+75)/512;M.push([strana*W2/2+(u-.5)*(W2-.06),(v-.5)*(H-.04)])}
 const druhy=['strom','kohut','most','slnko','ryba','kluc','zvon','hviezda'];const poradie=[4,0,6,2,5,1,7,3];
 const E=poradie.map((m,i)=>{const g=new T.Group(),e=stit(druhy[i],.55);e.rotation.x=-PI/2;g.add(e);kn.add(g);return{g,cx:M[m][0],cz:M[m][1],i}});
 return{s,kn,ob,E,lava}})(),k3=kam(34);
// ========== 4: úrad v reze ==========
const s4=(()=>{const s=svet({sl:[-5,11,12],R0:10,...VE});
 const F=1.85,mur=mat(0xf4d9a8,{roughness:.95}),kraj=mat(0xfbf3e0);
 kus(s,kv(4.7,3*F,.2,.03),mur,0,1.5*F,-1.3);for(const x of[-2.38,2.38])kus(s,kv(.16,3*F,1.5,.03),kraj,x,1.5*F,-.6);for(let i=1;i<=3;i++)kus(s,kv(5,.14,1.7,.03),kraj,0,i*F,-.55);kus(s,kv(5,.1,1.7,.03),mat(0xb9b0a4),0,.04,-.55);
 kus(s,hranol(1.8,5,1.05),mur,0,3*F+.05,-.55,0,PI/2);{const g=new T.Group();strecha(g,0xb8442f,2,5.5,1.15,0);g.rotation.y=PI/2;g.position.set(0,3*F+.05,-.55);s.add(g)}
 kus(s,gu(.24,20),sv(0xffe2a0),0,3*F+.5,.36,0,0,0,[1,1,.15]);
 // prízemie: priečelie
 kus(s,kv(4.6,F-.14,.16,.02),mat(0xe9b98a),0,F/2,-.35);kus(s,kv(1,1.15,.08,.03),mat(0xfaf4e8),0,.66,-.24);kus(s,kv(.84,1.05,.08,.03),mat(0x7a3f22),0,.62,-.21);kus(s,kv(.02,1,.03,.005),mat(0x4a2414),0,.62,-.16);for(const x of[-.1,.1])kus(s,gu(.035,8),lesk(0xf0bf45),x,.62,-.14);
 for(const x of[-1.55,1.55])okno(s,x,.9,-.24,0,.75);napis(s,'OBECNÝ ÚRAD',-1.45,1.58,-.25,1.35,{v:74,f:'#24406e',bg:'#fbf3e0',pomer:4.6});
 const erby=[];const erb=(x,y,z,w)=>{const sp=svit(s,0xffd23e,x,y,z+.05,w*3,0),e=stit('strom',w);e.position.set(x,y,z);s.add(e);erby.push({e,sp,w})};
 erb(0,1.44,-.16,.4);
 const vl=[];for(const x of[.72,-.72]){kus(s,va(.02,.02,.85,8),lesk(0xb9c3d0),x+(x>0?.18:-.18),1.25,.0,.55,0,x>0?-.5:.5);const geo=new T.PlaneGeometry(.55,.4,12,6);geo.translate(.275,0,0);const tx=kan(110,80,q=>{[['#2f9a4a',0],['#ffffff',27],['#ffcf33',53]].forEach(([c,y])=>{q.fillStyle=c;q.fillRect(0,y,110,27)})});vl.push(kus(s,geo,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide}),x>0?x+.38:x-.93,1.36,.22))}
 // zasadačka
 kus(s,kv(4.6,F-.14,.02,.005),mat(0x8fb3d9),0,F*1.5,-1.18);erb(0,F+1.3,-1.1,.5);
 const lud=[];for(const[i,x]of[-1.7,-.9,.9,1.7].entries()){const p=clovek({tr:[0x2f6fd6,0xc4543c,0x3fae8a,0x7a5ab0][i],typ:['kratke','dlhe','sedive','strapate'][i],vl:[0x2a1c14,0x7a3a1c,0xc9ccd2,0xc79a55][i],s:.66});p.g.position.set(x,F+.07,-.72);s.add(p.g);lud.push(p)}
 kus(s,kv(4.2,.08,.55,.03),lesk(0xa5673f),0,F+.6,-.22);kus(s,kv(4,.5,.06,.02),mat(0x8a5030),0,F+.33,0);for(const x of[-1.7,-.9,0,.9,1.7]){kus(s,va(.012,.012,.2,6),mat(0x222a38),x+.12,F+.74,-.2);kus(s,kv(.24,.02,.18,.005),mat(0xfffdf6),x-.1,F+.65,-.15)}
 // kancelária starostu
 kus(s,kv(4.6,F-.14,.02,.005),mat(0xc98a8a),0,F*2.5,-1.18);erb(0,2*F+1.36,-1.1,.5);
 const st=clovek({tr:0x2b3550,typ:'kratke',vl:0x4a2f1c,s:.68,ok:true});st.g.position.set(.1,2*F+.07,-.62);s.add(st.g);
 kus(s,kv(1.9,.09,.7,.03),lesk(0x7a4a30),.1,2*F+.6,-.1);kus(s,kv(1.75,.52,.08,.03),mat(0x6a3a24),.1,2*F+.34,.15);kus(s,kv(.4,.02,.3,.005),mat(0xfffdf6),-.25,2*F+.66,-.05);kus(s,va(.07,.06,.14,14),lesk(0xf4f1ea),.7,2*F+.72,-.05);
 okno(s,-1.6,2*F+.95,-1.14,0,.7);for(let i=0;i<10;i++)kus(s,kv(.11,.42+.1*R(i),.25,.015),mat([0xc4543c,0x2f6fd6,0x3fae8a,0xffb52e][i%4]),1.3+i*.095,2*F+.45,-1.02);kus(s,kv(1.2,.08,.4,.02),mat(0x8a5a3c),1.73,2*F+.18,-1);
 kus(s,va(.16,.12,.26,16),mat(0x2f6fd6),-1.9,F*2+.22,-.2);for(let i=0;i<9;i++)kus(s,gu(.11,10),mat(0x3f8f4e),-1.9+.14*Math.cos(i*2.4),2*F+.44+.2*R(i),-.2+.12*Math.sin(i*2.4));
 for(const[x,z,v]of[[-3.6,-1.5,1],[3.7,-1.6,1.1],[-4,-6,1.6],[4,-6,1.5]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-13-3*R(i),1.6+R(i+2));lampa(s,-3,.9);lampa(s,3,.9,PI);chodnik(s,1.4,2.2,30);trava(s,1800,-7,7,2.6,7);
 return{s,erby,vl,lud,st}})(),k4=kam(34);
// ========== 5: ľudia so štítmi ==========
const s5=(()=>{const s=svet({sl:[-6,10,9],R0:10,...VE});
 dom(s,-4.3,-6,.3,0xc7d6e8,0x8a3b2d,.9);dom(s,4.3,-6.2,-.3,0xf4d9a8,0xb8442f,.95);dom(s,0,-9,0,0xe8b4a0,0xa65a42,1);for(const[x,z,v]of[[-3.7,-2,.9],[3.7,-2.2,1],[-2.4,-9,1.4],[2.6,-9.5,1.5],[6.5,-8,1.6],[-6.5,-8,1.6]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));
 // zástavky na šnúre
 for(const x of[-3,3])kus(s,va(.05,.06,4.2,10),mat(0x8b5a36),x,2.1,-2.4);for(let i=0;i<24;i++){const u=i/23,x=-3+6*u,y=4.15-.7*Math.sin(u*PI);kus(s,new T.ConeGeometry(.13,.28,3),mat([0xff4d6d,0xffc53d,0x3fae8a,0x6fc4ff][i%4]),x,y-.14,-2.4,PI,0,0,[1,1,.2]);if(i<23)kus(s,va(.008,.008,.29,4),mat(0x3a3040),x+.13,4.15-.7*Math.sin((u+1/46)*PI),-2.4,0,0,PI/2)}
 kus(s,kv(5.2,.5,1.6,.08),mat(0xb9b0a4),0,.25,-.9);plot(s,-4.8,-3.2,.2);plot(s,3.2,4.8,.2);chodnik(s,2,2.6,30);trava(s,1500,-7,7,3.4,6);
 const lud=[[-1.55,.06,1.1,.25,'kohut',{tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c}],[1.55,.06,1.1,-.25,'most',{tr:0xffa62b,typ:'sedive',vl:0xc9ccd2,fuzy:true,ok:true}],[-1,.5,-.75,.1,'slnko',{tr:0x2f6fd6,typ:'strapate',vl:0x2a1c14}],[1,.5,-.75,-.1,'ryba',{tr:0x7a5ab0,typ:'kratke',vl:0x4a2416}]].map(([x,y,z,ry,d,o])=>{const p=clovek(o);p.g.position.set(x,y,z);p.g.rotation.y=ry;s.add(p.g);const e=stit(d,.68);e.position.set(0,1.02,.56);p.g.add(e);return{p,e}});
 const m=maskot();m.g.position.set(0,.06,1.9);m.g.scale.setScalar(1.05);s.add(m.g);return{s,m,lud}})(),k5=kam(34);
const vlaj=(m,t,a=.1)=>{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*6-t*7)*a*x)}p.needsUpdate=true;m.geometry.computeVertexNormals()};
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=s0;z.m.z(t);z.m.g.rotation.y=.45+.12*Math.sin(t*3);z.m.g.position.y=.06+.09*Math.abs(Math.sin(t*4.4));poza(z.m,[.3,.5],[.5,2.0+.15*Math.sin(t*7),.3]);z.vis.rotation.z=.07*Math.sin(t*3.2);z.vis.rotation.y=.22*Math.sin(t*2.1);pohlad(k0,[mix(-2.2,.6,u),mix(3.6,3.1,u),mix(15.5,13.6,u)],[0,2.4,0],-110);return[z.s,k0]},text:t=>{titul(t+1,['Erb obce','na tričko?'],450,120);zd()}},
{veta:1,kres:(t,d)=>{const u=t/d,z=s1;z.u.z(.6,t,1);z.c.z(1,t,2);
  const a=t<.35?mix(1.3,2.0,os(t,0,.35)):t<.6?mix(2.0,1.05,os(t,.35,.6)):mix(1.05,1.6,os(t,.75,1.05));poza(z.u,[a,.05,.1],[.9,.12,.5]);
  z.otl.visible=t>.6;z.ok.scale.setScalar(Math.max(.001,pruz(t,.62,.4)));z.ok.visible=t>.62;z.ok.rotation.z=.08*Math.sin(t*5);
  poza(z.c,[1.0,.16,.45],[1.0,.16,.45]);z.c.h.rotation.z=.08*Math.sin(t*4);pohlad(k1,[mix(-1.6,-.4,u),mix(3.6,3.3,u),mix(12.6,11.6,u)],[0,1.45,0],-180);return[z.s,k1]},text:t=>{titul(t,['Len so súhlasom','obce'],450,100);zd()}},
{veta:2,kres:(t,d)=>{const u=t/d,z=s2,kedy=[.35,2.4,3.0,4.15];z.P.forEach((p,i)=>{const k=pruz(t,kedy[i],.45),nazov=i?kedy[i]:1.6;p.vec.visible=k>0;p.vec.scale.setScalar(Math.max(.001,k));p.pl.visible=t>nazov;p.pl.scale.setScalar(Math.max(.001,pruz(t,nazov,.35)));p.sp.material.opacity=.12+.45*os(t,kedy[i],kedy[i]+.3)*(1-.4*os(t,kedy[i]+.6,kedy[i]+1.2))});
  z.P[0].vec.rotation.y=.35*Math.sin(t*1.6);vlaj(z.vl,t,.16);z.raz.position.y=Math.abs(Math.sin(clamp((t-3.2)/.9)*PI*2))*.3;
  z.noty.forEach((n,i)=>{const f=((t*.55+i*.25)%1);n.position.set(.35+.38*Math.sin(f*5+i*2),.6+f*1.0,.3);n.scale.setScalar(Math.sin(f*PI)*1.1+.001)});
  pohlad(k2,[mix(-1.5,1.5,u),mix(6.2,5.6,u),mix(15.6,14.8,u)],[0,1.6,0],-95);return[z.s,k2]},text:(t)=>{titul(t,['Symboly obce'],440,100);riadok('právo má každá obec',64,516,48,'#fff',500,os(t,.4,.7));riadok('a znelku môže mať',64,584,48,ZL,700,os(t,4.0,4.3));zd()}},
{veta:3,kres:(t,d)=>{const u=t/d,z=s3,o=os(t,.55,1.35);z.ob.rotation.z=o*PI;z.ob.position.y=.17-.3*o;z.lava.visible=o>.85;
  z.E.forEach(({g,cx,cz,i})=>{const a=1.2+i*.2,k=os(t,a,a+.55);g.visible=t>a;g.position.set(mix(cx*1.9,cx,k),mix(1.5,.12,k)+.35*Math.sin(k*PI),mix(cz-1.2,cz,k));g.rotation.set(.0,0,(1-k)*(i%2?.9:-.9));g.scale.setScalar(mix(1.3,1,k))});
  pohlad(k3,[mix(1,-.8,u),mix(3.3,3.0,u),mix(14.6,13.4,u)],[mix(.95,0,o),1.1,0],-130);return[z.s,k3]},text:t=>{titul(t,['Zápis do','registra'],450,100);zd()}},
{veta:4,kres:(t,d)=>{const u=os(t,0,d*.85),z=s4;z.lud.forEach((p,i)=>{p.z(.6,t,i);p.h.rotation.y=.25*Math.sin(t*1.7+i*2);poza(p,[1.0,.1,.4],i===1?[1.2,.3,1.2+.2*Math.sin(t*5)]:[1.0,.1,.4])});z.st.z(1,t,5);const w=.25*Math.sin(t*8);poza(z.st,[.9,.1,.5],[.3,2.4+w,.3]);z.vl.forEach(m=>vlaj(m,t,.14));
  const kedy=[1.0,2.45,3.3];z.erby.forEach((e,i)=>{const k=os(t,kedy[i],kedy[i]+.25),p=Math.sin(clamp((t-kedy[i])/.6)*PI);e.e.scale.setScalar(1+.35*p);e.sp.material.opacity=.55*k});
  pohlad(k4,[mix(-2.4,1.8,t/d),mix(3.6,4.3,u),mix(18.6,20.2,u)],[0,mix(2.8,3.05,u),-.4],-175);return[z.s,k4]},text:t=>{titul(t,['Kde erb nájdeš?'],420,84);const F=1.85;[['na úrade',[.2,1.44,0],1.0,230,-10],['v zasadačke',[.3,F+1.3,-1],2.45,230,30],['u starostu',[.3,2*F+1.36,-1],3.3,250,40]].forEach(([n,p,a,dx,dy])=>stitok(k4,p,n,{f:ZL,v:40,dx,dy,a:os(t,a,a+.25)}));zd()}},
{veta:5,kres:(t,d)=>{const u=t/d,z=s5,w=Math.sin(t*2.4);z.m.z(t);z.m.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.5],[.3,2.85+.2*Math.sin(t*8),.1]);
  z.lud.forEach(({p,e},i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*1.7);poza(p,[1.05,.14,.4],[1.05,.14,.4]);const h=.03*Math.sin(t*4+i*2);e.position.y=1.02+h;e.rotation.z=.05*Math.sin(t*3+i)});
  pohlad(k5,[mix(1.3,-1.1,u),mix(3.8,3.4,u),mix(15.6,14.2,u)],[0,1.8,0],-60);return[z.s,k5]},text:t=>{titul(t,['Čo je v erbe','u vás?'],450,116);adresa(t-2,'mesto',1480);zdroj([VY+' · '+Z,'Hlas: umelá inteligencia'])}}]);
