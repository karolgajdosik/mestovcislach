import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek,lavicka,dav}from'../svet-mesto.js';
const ZL='#ffd23e',MO='#9fd4ff',V=new T.Vector3();
const ZLATO=lesk(0xffc23d),ZLATO2=lesk(0xe8a820);
const urad=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 kus(g,kv(1.5,2.2,1.5,.05),c,0,4.4,.35);kus(g,kv(1.68,.16,1.68,.04),b,0,5.52,.35);kus(g,new T.ConeGeometry(1.15,1.3,4),lesk(0x3f8a78),0,6.25,.35,0,PI/4);kus(g,gu(.12),ZLATO,0,7,.35);
 kus(g,va(.42,.42,.08,32),mat(0xfffaf0),0,4.75,1.14,PI/2);kus(g,kv(.05,.28,.02,.01),mat(0x222a38),0,4.87,1.2);kus(g,kv(.22,.05,.02,.01),mat(0x222a38),.09,4.75,1.2);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,2.02,1.3,2.3,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const okolie=(s,hl=true)=>{for(const[x,z,v]of[[-4.6,-3.5,1.1],[4.7,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(hl){domcek(s,-4.9,-7.2,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5,-7.6,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const drz=(p,i=1,v=new T.Vector3())=>{p.g.updateMatrixWorld(true);v.set(0,-.33,0);return p.ru[i].b.localToWorld(v)};
const vyskoc=(o,t,a,m=1)=>o.scale.setScalar(Math.max(.001,m*pruz(t,a,.4)));
/** Chôdza z bodu a do bodu b podľa k (0..1). */
const chod=(p,t,k,a,b,i=0,y=.06)=>{const ide=k>0&&k<.98?1:0;p.g.position.set(mix(a[0],b[0],k),y+.05*Math.abs(Math.sin(t*9+i))*ide,mix(a[1],b[1],k));p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*9+i+j*PI)*ide);return ide};
/** Záver: úrad, námestie, maskot a dvaja susedia. */
const zaver=(extra)=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.6,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);for(const x of[-2.4,2.4]){const l=lavicka();l.scale.setScalar(.6);l.position.set(x,.06,-1.6);l.rotation.y=x<0?.4:-.4;s.add(l)}
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.25);s.add(m.g);const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));const x=extra(s);return{s,m,hv,x}};
const zaverKres=(z,k,t,d,f)=>{const u=t/d,w=Math.sin(t*2.4);z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.hv.forEach((h,i)=>{const q=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*q,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(q*PI)});f(u);
 pohlad(k,[mix(1.4,-1,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.6,u)],[0,2,0],-50);return[z.s,k]};
const Z='Ministerstvo vnútra SR, územné zmeny obcí',Z2='Zákon č. 369/1990 Zb., § 2a';
const voda=(s,y=.02)=>{const t=kan(512,512,q=>{q.fillStyle='#3f8fd0';q.fillRect(0,0,512,512);q.lineCap='round';for(let i=0;i<120;i++){q.strokeStyle=R(i)>.5?'#7fc4f0':'#2f78b8';q.lineWidth=4;const x=R(i+1)*512,y=R(i+2)*512;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+14,y-7,x+28,y);q.stroke()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(21,18);s.children.find(c=>c.geometry?.type==='PlaneGeometry').visible=false;const e=kus(s,new T.PlaneGeometry(90,76),new T.MeshStandardMaterial({map:t,roughness:.35,envMapIntensity:.5}),0,y,0,-PI/2);e.castShadow=false;return u=>t.offset.set(u*.012,Math.sin(u*.6)*.012)};
const ostrov=(s,x,z,r,c=0x8fcf5e)=>{const g=new T.Group();g.position.set(x,0,z);kus(g,va(r*1.06,r*.92,.2,40),mat(0xe8d29a,{roughness:1}),0,.08,0);kus(g,va(r,r,.1,40),mat(c,{roughness:1}),0,.21,0);s.add(g);const v=new T.Group();v.position.y=.26;g.add(v);return{g,v}};
const jedla=(g,x,z,m=1)=>{kus(g,va(.025,.035,.12,8),mat(0x6b4630),x,.06*m,z,0,0,0,[m,m,m]);kus(g,new T.ConeGeometry(.13,.34,10),mat(0x2d6e4a),x,.27*m,z,0,0,0,[m,m,m])};
const DC=[0xf4d9a8,0xfbfaf6,0xc7d6e8,0xf6e6c2,0xe9c7a0,0xe8b4a0],DK=[0xb8442f,0x8a3b2d,0xa65a42,0xc8552f];
const kostol=(g,x,z,m=1)=>{const k=new T.Group();kus(k,kv(.4,1.15,.4,.03),mat(0xfbf0d2),0,.575,0);kus(k,new T.ConeGeometry(.34,.62,4),lesk(0x3f8a78),0,1.46,0,0,PI/4);kus(k,gu(.06,10),ZLATO,0,1.82,0);kus(k,va(.11,.11,.03,24),mat(0xfffaf0),0,.9,.21,PI/2);kus(k,kv(.62,.55,.5,.03),mat(0xfbf0d2),.42,.275,-.05);kus(k,hranol(.64,.62,.3),mat(0xb8442f),.42,.55,-.05);kus(k,kv(.14,.28,.03,.01),mat(0x7a3f22),0,.14,.205);k.position.set(x,0,z);k.scale.setScalar(m);g.add(k)};
/** Tabuľa s názvom obce na dvoch nohách. */
const tabula=(g,t,w,x,y,z,c='#1f55c0')=>{const k=new T.Group();for(const q of[-.3,.3])kus(k,va(.03,.03,y,8),mat(0xaab2bd),q*w,y/2,-.05);kus(k,kv(w,w*.27,.07,.04),mat(0xffffff),0,y,0);napis(k,t,0,y,.045,w*.95,{v:96,bg:c,pomer:3.9});k.position.set(x,0,z);g.add(k);return k};
// ========== 0: 39 domčekov ==========
const z0=(()=>{const s=svet({sl:[-6,12,8],R0:9,n:['#1c2c70','#5f7fc4','#ffc79a'],hm:0xb9c4e0,si:2.7}),v=voda(s),RADY=[6,7,6,7,6,7],O=[];
 RADY.forEach((n,j)=>{for(let i=0;i<n;i++){const k=O.length,x=(i-(n-1)/2)*.69,z=(j-2.5)*.82,o=ostrov(s,x,z,.31);domcek(o.v,-.03,0,DC[k%6],DK[(k*3)%4],(R(k)-.5)*.5,.27);jedla(o.v,.21,.05,.7);O.push(o)}});
 if(O.length!==39)throw new Error('domčekov je '+O.length);return{s,v,O}})(),k0=kam(35);
// ========== 1: odpojenie od mesta ==========
const z1=(()=>{const s=svet({sl:[-6,12,8],R0:9,n:['#1c2c70','#6a7ac0','#ffc090'],hm:0xb9b4cc,si:2.6}),v=voda(s);
 const M=ostrov(s,-.55,-1.25,1.75);[[-1.05,-.3],[-.35,.45],[.55,.55],[.95,-.2],[.35,-.8],[-.7,-1],[-.95,.65]].forEach(([x,z],i)=>domcek(M.v,x,z,DC[i%6],DK[i%4],(R(i)-.5)*.5,.4));kostol(M.v,0,-.3,.95);for(const[x,z]of[[1.3,.4],[-1.4,.1],[.4,-1.4],[-.2,1.25]])jedla(M.v,x,z,1.2);tabula(M.v,'MESTO',1.15,.35,.55,1.25);
 const D=ostrov(s,0,0,.95,0xb4dc62);[[-.45,-.15],[.1,-.45],[.45,.05]].forEach(([x,z],i)=>domcek(D.v,x,z,DC[(i+3)%6],DK[(i+1)%4],(i-1)*.3,.4));for(const[x,z]of[[-.7,.3],[.65,-.4],[-.15,-.7]])jedla(D.v,x,z,1.1);tabula(D.v,'OBEC',.95,-.05,.5,.55,'#c8102e');
 const P=[0,1].map(i=>{const p=osoba(D.v,[0,4][i]);p.g.scale.setScalar(.34);p.g.position.set([-.5,.52][i],0,[.4,.42][i]);return p});
 const crk=[...Array(11)].map((_,i)=>{const e=kus(s,kv(.2,.05,.06,.015),sv(0xff4d4d));e.userData=i;return e});const iskry=[...Array(12)].map(()=>svit(s,0xffe08a,0,0,0,.3,.9));return{s,v,M,D,P,crk,iskry}})(),k1=kam(35);
// ========== 2: Topoľčany a tri obce ==========
const z2=(()=>{const s=svet({sl:[-6,12,8],R0:9,n:['#1c2c70','#6a7ac0','#ffc090'],hm:0xb9b4cc,si:2.6}),v=voda(s);
 const M=ostrov(s,0,-1.5,1.55,0x9fc878);[[-1,-.15],[-.55,.4],[.6,.35],[1.05,-.2],[.55,-.7],[-.6,-.75]].forEach(([x,z],i)=>domcek(M.v,x,z,DC[i%6],DK[i%4],(R(i)-.5)*.5,.38));kostol(M.v,-.1,-.35,.9);tabula(M.v,'Topoľčany',2,0,.62,1.05);
 const O=[['Nemčice',-1.5,.85],['Práznovce',1.5,.85],['Kuzmice',0,2.3]].map(([n,x,z],i)=>{const o=ostrov(s,0,0,.72,0xb4dc62);domcek(o.v,-.22,-.22,DC[i+1],DK[i],.25,.36);domcek(o.v,.3,-.15,DC[i+3],DK[i+1],-.25,.32);jedla(o.v,.02,-.48,1.2);tabula(o.v,n,1.24,0,.36,.34,'#c8102e');return{o,x,z}});return{s,v,M,O}})(),k2=kam(35);
// ========== 3: december 2002 ==========
const kalendar=()=>{const g=new T.Group();kus(g,kv(3.3,2,.16,.12),lesk(0xfffdf6),0,0,0);kus(g,kv(3.34,.6,.2,.08),lesk(0xc8102e),0,.72,0);napis(g,'december',0,.72,.11,2.6,{v:96,pomer:5});napis(g,'2002',0,-.22,.09,2.9,{v:200,f:'#1c2a50',pomer:2.4});for(const x of[-1,1])kus(g,new T.TorusGeometry(.14,.035,10,24),lesk(0xc9ccd2),x,1.05,0,0,PI/2);return g};
const z3=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#141f60','#6a5aa8','#ff9f6a'],hm:0xb89ca8,si:2.6});for(const[x,z,v]of[[-4.6,-4,1.1],[4.7,-3.6,1],[-4.4,1,.9],[4.4,1.5,.9]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-13-3*R(i),1.6+R(i+2));trava(s,2200,-7,7,-8,8);
 const kal=kalendar();kal.position.set(0,2.05,-2.4);kal.scale.setScalar(.85);s.add(kal);for(const x of[-1.2,1.2])kus(s,va(.07,.09,1.6,10),mat(0x6a4228),x,.8,-2.5);
 const H=[...Array(8)].map((_,i)=>{const g=new T.Group();g.position.set((i%4-1.5)*1.15+(i<4?-.08:.08),0,i<4?-.5:1.4);s.add(g);kus(g,va(.5,.56,.14,32),mat(0xd8c8a4,{roughness:1}),0,.06,0);const h=new T.Group();h.position.y=.12;g.add(h);domcek(h,0,0,DC[i%6],DK[i%4],(R(i)-.5)*.3,.58);return{g,h}});
 if(H.length!==8)throw new Error('domčekov je '+H.length);const C=[...Array(90)].map((_,i)=>{const e=kus(s,kv(.09,.14,.015,.004),sv([0xffd23e,0xff6a7a,0x6ac8ff,0x8ae08a][i%4]));e.castShadow=false;return e});return{s,kal,H,C}})(),k3=kam(35);
// ========== 4: aspoň 3 000 obyvateľov ==========
const z4=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#1c2c66','#5f7fc4','#ffc79a'],hm:0xb9b4cc,si:2.6});for(const[x,z,v]of[[-4.6,-5,1.1],[4.7,-4.6,1],[-4.6,1,.9],[4.6,1.5,.9]])strom(s,x,z,v,Math.round(x+25));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-13-3*R(i),1.6+R(i+2));chodnik(s,2.2,5.6,30);trava(s,1500,-7,7,-8,-.8);
 // brána so závorou
 for(const x of[-2.15,2.15]){kus(s,kv(.42,2.5,.42,.06),lesk(0x1c3a66),x,1.25,-.8);kus(s,gu(.24,20),ZLATO,x,2.68,-.8)}kus(s,kv(4.6,.62,.24,.08),lesk(0x1c3a66),0,2.35,-.8);napis(s,'NOVÁ OBEC',0,2.35,-.66,3.2,{v:92,pomer:6});
 const zav=new T.Group();zav.position.set(-1.9,.85,-.5);for(let i=0;i<8;i++)kus(zav,kv(.48,.15,.12,.02),lesk(i%2?0xf6f4ee:0xd8152f),.24+i*.475,0,0);s.add(zav);
 // za bránou budúca obec
 for(const[x,z,i]of[[-1.2,-3.4,0],[0,-4.1,1],[1.25,-3.3,2]])domcek(s,x,z,DC[i],DK[i],-x*.2,.75);
 const N=65,D=dav(s,N),F=[0x3fae8a,0xffa62b,0x3f7fd0,0x8a5ac8,0xe86a4a,0x4a9a4a,0xd05a8a];return{s,D,N,F,zav}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=zaver(s=>{const p=osoba(s,0),q=osoba(s,4);p.g.position.set(-1.65,.06,.6);p.g.rotation.y=.3;q.g.position.set(1.65,.06,.6);q.g.rotation.y=-.3;return{p,q}}),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.v(t);z.O.forEach((o,i)=>{const x=o.g.position.x,q=o.g.position.z;o.g.position.y=.03+.04*Math.sin(t*2.4+x*1.6+q*1.3)+.2*Math.max(0,Math.sin(clamp((t-.6-(q+2.1)*.22-x*.08)/.6)*PI))});
  pohlad(k0,[mix(-1.6,1.2,os(t,-.5,d)),mix(13.4,12.8,u),mix(11.6,10.8,u)],[0,0,0],-165);return[z.s,k0]},
 text:t=>{titul(t+1,['Obce, ktoré sa','osamostatnili'],420,76);cislo(t+1,'39',720,190,ZL);riadok('od leta 1993',330,660,64,'#fff',700,os(t+1,0,.4));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1,k=os(t,.6,d-.2);z.v(t);z.D.g.position.set(mix(.55,1.15,k),.02+.03*Math.sin(t*3),mix(.65,1.75,k));z.M.g.position.y=.02*Math.sin(t*2);
  z.crk.forEach((e,i)=>{const q=(i-5)/5;const a=os(t,.15+i*.03,.35+i*.03);e.position.set(q*1.25+mix(.1,.35,k),.34,mix(.3,.68,k)-q*.62+(i%2?.09:-.09));e.rotation.y=.45+(i%2?.7:-.7);e.scale.setScalar(Math.max(.001,a))});
  z.iskry.forEach((h,i)=>{const q=(t*1.4+R(i))%1;h.position.set((R(i+3)-.5)*2+.25,.35+q*.9,.5-(R(i+3)-.5));h.material.opacity=os(t,.3,.6)*(1-q)});
  z.P.forEach((p,i)=>{p.z(1,t,i);poza(p,[.2,.3],i?[.2,2.3+.3*Math.sin(t*8),.2]:[.2,.3])});
  pohlad(k1,[mix(-1.6,.8,os(t,-.3,d)),mix(10.8,10,u),mix(12.8,12,u)],[0,.2,0],-110);return[z.s,k1]},
 text:t=>{titul(t+.3,['Predtým patrili'],430,92);riadok('pod susedné mesto',64,530,60,MO,700,os(t,.5,.8));riadok('alebo inú obec',64,610,60,ZL,700,os(t,1.2,1.5));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2;z.v(t);z.O.forEach(({o,x,z:q},i)=>{const k=os(t,.6+i*.7,1.9+i*.7);o.g.position.set(mix(x*.78,x,k),.02+.03*Math.sin(t*3+i*2)+.3*Math.sin(k*PI),mix(mix(-1.2,q,.6),q,k))});
  pohlad(k2,[mix(-1.2,1,os(t,-.3,d)),mix(11.4,10.8,u),mix(13.8,13,u)],[0,.2,.3],-95);return[z.s,k2]},
 text:t=>{titul(t+.2,['Od Topoľčian'],430,96);riadok('sa oddelili tri',64,540,72,ZL,700,os(t,.4,.7));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,A=Math.max(.5,d-2.2);z.kal.rotation.z=.04*Math.sin(t*2.2);z.kal.rotation.y=.1*Math.sin(t*1.3);
  z.H.forEach(({g,h},i)=>{h.scale.setScalar(Math.max(.001,pruz(t,A,.45)));h.position.y=.12+.5*Math.sin(clamp((t-A)/.55)*PI)+(t>A+.6?.04*Math.abs(Math.sin(t*5+i)):0);g.scale.setScalar(1+.05*Math.sin(t*6+i)*(t<A?1:0))});
  z.C.forEach((e,i)=>{const q=t-A-.25*R(i);e.visible=q>0;const x=(R(i+1)-.5)*5.4;e.position.set(x+.2*Math.sin(q*4+i),Math.max(.05,.6+(3+2*R(i+2))*q-3.4*q*q),.6+(R(i+3)-.5)*3);e.rotation.set(q*6+i,q*4,i)});
  pohlad(k3,[mix(-1.2,1,os(t,-.5,d)),mix(10.8,10,u),mix(15.2,14.2,u)],[0,1,0],-150);return[z.s,k3]},
 text:(t,d)=>{const A=Math.max(.5,d-2.2);titul(t+.2,['Naraz ich pribudlo','najviac'],430,86);riadok('až 8',64,672,110,ZL,700,os(t,A,A+.2));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4;z.zav.rotation.z=.015*Math.sin(t*5);
  z.D.daj(i=>{const r=Math.floor(i/13),c=i%13,a=os(t,-.6+r*.12+R(i)*.3,1.4+r*.12+R(i)*.3);return[(c-6)*.36+(R(i+3)-.5)*.12,.08+.07*Math.abs(Math.sin(t*(3+2*R(i+5))+i)),mix(1.6,0,a)+r*.36,.62+.1*R(i+8),z.F[(i*5)%7],PI+.15*Math.sin(t*2+i)]});
  pohlad(k4,[mix(-1.4,1.2,os(t,-.3,d)),mix(8.8,8,u),mix(16.8,15.8,u)],[0,1.2,0],-235);return[z.s,k4]},
 text:t=>{titul(t+.2,['Dnes by to bolo','ťažšie'],400,80);riadok('Nová obec musí mať',64,590,46,MO,700,os(t,1.4,1.7));cislo(t-2.1,'aspoň 3 000',702,108,ZL);riadok('obyvateľov',64,766,54,'#fff',700,os(t,2.3,2.6));riadok('ilustračný obrázok',64,818,28,'#ffffffc0',500,os(t,2.3,2.6));zdroj(Z2)}},
{veta:5,kres:(t,d)=>zaverKres(z5,k5,t,d,()=>{const{p,q}=z5.x;p.z(1,t,0);q.z(1,t,1);poza(p,[.1,.15],[.3,2.3+.25*Math.sin(t*7),.1]);poza(q,[.3,2.3+.2*Math.sin(t*6),.1],[.3,.3])}),
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-1.5,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
