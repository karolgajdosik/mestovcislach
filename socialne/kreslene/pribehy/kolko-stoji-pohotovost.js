import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,poza,izba,svet,chodnik,lampa,smrek,strom,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,euro,kriz}from'../svet-doplatky.js';
const Z=['Zdroj: zákon č. 577/2004 Z. z., stav od 1. 1. 2027','Výnimky sú v popise'],chod=(p,t,r=9,k=.7)=>p.nohy.forEach((n,i)=>n.rotation.x=k*Math.sin(t*r+i*PI)),
rodic=()=>clovek({tr:0x2f78e0,vl:0x4a2c1b}),dieta=()=>clovek({tr:0xffc23d,typ:'strapate',vl:0x6b3a1c,s:.66}),
NOC={n:['#060d24','#14305a','#3a5f8a'],hm:0x2a4668};
/** Vchod do nemocnice alebo na pohotovosť: budova šírky w so svietiacim nápisom. */
const budova=(s,w,c)=>{const g=new T.Group(),H=2.9;kus(g,kv(w,H,1.4,.06),mat(0xdfe8ee,{roughness:.9}),0,H/2,-.7);kus(g,kv(w+.16,.2,1.6,.05),mat(0x35506a),0,H+.08,-.7);kus(g,kv(w-.12,.62,.16,.06),lesk(c),0,2.22,.06);napis(g,s,0,2.22,.15,w-.22,{v:100,f:'#fff',pomer:4.6});
 const d=Math.min(1.2,w*.5);kus(g,kv(d+.14,1.62,.1,.03),mat(0x35506a),0,.81,.02);for(const x of[-1,1])kus(g,new T.PlaneGeometry(d/2-.06,1.48),sv(0xffe9b8),x*d/4,.77,.08);kus(g,kv(d+.45,.1,.6,.04),lesk(0x35506a),0,1.72,.3);
 if(w>2.4)for(const x of[-w/2+.45,w/2-.45]){kus(g,kv(.66,.92,.08,.03),mat(0xffffff),x,1.1,.02);kus(g,new T.PlaneGeometry(.54,.8),sv(0xffdf9e),x,1.1,.065);kus(g,kv(.04,.8,.02,.008),mat(0xffffff),x,1.1,.08);svit(g,0xffc878,x,1.1,.2,1.7,.3)}
 kus(g,va(.23,.23,.05,32),mat(0x0f3a34),0,1.74,.62,PI/2);kriz(g,0,1.74,.7,.34);svit(g,0xffe0a0,0,.9,.35,2.6,.4);svit(g,c,0,2.22,.35,w*1.3,.2);return g};
/** Sanitka zboku, predok doľava; maj() bliká. */
const sanitka=()=>{const g=new T.Group(),bi=lesk(0xf6f4ee),c=lesk(0xe8433f),z=lesk(0xffd23e),t=mat(0x222a38),sk=new T.MeshPhysicalMaterial({color:0x9fd4ee,roughness:.08,envMapIntensity:1.4});
 kus(g,kv(3.1,.2,1.1,.05),t,0,.46,0);kus(g,kv(2.05,1.35,1.3,.14),bi,.5,1.2,0);kus(g,kv(1.02,.82,1.28,.2),bi,-1.04,.94,0);kus(g,kv(.66,.6,1.2,.22),bi,-.86,1.32,0);kus(g,kv(.55,.42,.03,.08),sk,-.93,1.32,.645);kus(g,kv(.04,.42,1.02,.015),sk,-1.2,1.34,0,0,0,-.0);
 kus(g,kv(2.06,.22,1.32,.03),c,.5,.95,0);kus(g,kv(1.03,.22,1.3,.03),c,-1.04,.95,0);for(let i=0;i<7;i++)kus(g,kv(.15,.1,.02,.008),i%2?z:c,-.34+i*.28,.68,.66);
 for(const[a,b]of[[.46,.15],[.15,.46]])kus(g,kv(a,b,.04,.02),c,.02,1.45,.665);napis(g,'155',.85,1.46,.665,.85,{v:230,f:'#e8332f',pomer:2.1});kus(g,kv(.1,.14,.3,.03),sv(0xfff0b8),-1.54,.8,.42);svit(g,0xffdc8a,-1.64,.8,.6,.9,.6);
 for(const x of[-.98,.98])for(const s of[-1,1]){const k=new T.Group();k.position.set(x,.33,s*.58);kus(k,va(.33,.33,.22,28),mat(0x14181f),0,0,0,PI/2);kus(k,va(.17,.17,.24,20),lesk(0xb9c3d0),0,0,0,PI/2);g.add(k)}
 const M=[-.2,.2].map((x,i)=>{kus(g,kv(.3,.17,.4,.06),sv(0x3f9bff),-.6+x*.9+.45,1.96,0);return svit(g,0x3f9bff,-.6+x*.9+.45,2.0,.35,1.7,.6)});
 return{g,maj(t){M.forEach((m,i)=>m.material.opacity=.15+.75*Math.max(0,Math.sin(t*9+i*PI)))}}};
const noc=(R0=8)=>{const s=svet({sl:[-5,9,8],R0,si:1.35,...NOC});chodnik(s,1.3,5.4);for(const[x,i]of[[-4.4,3],[4.3,5]])strom(s,x,-4.6,1.3,i);for(let i=0;i<12;i++)smrek(s,-15+i*2.7,-13-3*R(i),1.3+.7*R(i+2));const me=kus(s,gu(1),sv(0xfff1c4),6,12.5,-32);me.castShadow=false;svit(s,0xffe9b0,6,12.5,-31,6,.4);for(let i=0;i<60;i++)kus(s,gu(.05+.05*R(i),6),sv(0xffffff),-14+28*R(i+3),8+14*R(i+50),-34).castShadow=false;return s};
// A: noc pred pohotovosťou
const A=noc(),kA=kam(),sA=sanitka(),oA=rodic(),cA=dieta();{const g=budova('POHOTOVOSŤ',3.5,0xe8433f);g.position.set(-.1,0,-2.2);A.add(g)}lampa(A,-2.6,-.6);
sA.g.position.set(.82,.06,.1);sA.g.scale.setScalar(.6);oA.g.position.set(-1.05,.06,1.25);oA.g.scale.setScalar(.92);cA.g.position.set(-.38,.06,1.5);A.add(sA.g,oA.g,cA.g);
// B: ambulancia a dve eurá na stole
const B=izba({bg:['#0f3a40','#2a7f7a','#a8e0cc'],si:2.2,am:.38,hi:.5,R0:6,kon:0x9ff0d8}),kB=kam();
kus(B,new T.BoxGeometry(24,.1,24),mat(0xcfe0d8,{roughness:.4}),0,-.05,3).castShadow=false;kus(B,new T.BoxGeometry(24,9,.2),mat(0x2f8f88,{roughness:.95}),0,4.5,-2.3);okno(B,-1.35,2.4,-2.14,0,1.05);
{const o=new T.Group();kus(o,kv(.9,1.05,.3,.05),mat(0xf6faf8));kriz(o,0,0,.18,.45);o.position.set(1.35,2.45,-2.05);B.add(o);const l=new T.Group();kus(l,kv(.9,.14,1.1,.05),mat(0x2f9f8a),0,.85,0);kus(l,kv(.9,.12,.35,.05),mat(0xffffff),0,.98,-.35);for(const x of[-.38,.38])kus(l,va(.04,.04,.8,8),lesk(0xc9d2dc),x,.4,0);l.position.set(1.65,0,-1.5);B.add(l)}
{const dr=mat(0xd9a867,{roughness:.55});kus(B,kv(3,.12,1,.04),dr,0,.99,.3);kus(B,kv(2.8,.72,.06,.02),mat(0xf6faf8),0,.56,.55);for(const x of[-1.35,1.35])kus(B,kv(.12,.95,.8,.03),mat(0xf6faf8),x,.48,.3);kriz(B,0,.58,.62,.24)}
const lB=lekarka(),MB=[-.72,.72].map(x=>{const g=euro();g.userData=x;B.add(g);return g});if(MB.length!==2)throw new Error('mince nie sú 2');lB.g.position.set(0,0,-.8);lB.g.scale.setScalar(1.17);B.add(lB.g);
// C: urgent a desať mincí
const C=noc(7),kC=kam();{const g=budova('URGENT',3.4,0xe8433f);g.position.set(0,.55,-1.4);C.add(g);kus(C,kv(3.9,.55,2,.05),mat(0x8d9aa6),0,.27,-1.9)}
{const m=mat(0x24466a,{roughness:.6});kus(C,kv(3.35,1.42,.12,.08),m,0,1.45,.62);for(const y of[.84,1.47])kus(C,kv(3.3,.05,.34,.02),lesk(0x3df5b0),0,y,.74);for(const x of[-1.4,1.4])kus(C,va(.05,.05,.8,10),m,x,.4,.6)}
const MC=[...Array(10)].map((_,i)=>{const g=euro();g.userData=[(i%5-2)*.63,i<5?1.79:1.16];C.add(g);return g});if(MC.length!==10)throw new Error('mincí nie je 10');
// D: z pohotovosti na urgent
const D=noc(7),kD=kam(),oD=rodic(),paD=new T.Group();
{const a=budova('POHOTOVOSŤ',1.82,0x17a377),b=budova('URGENT',1.82,0xe8433f);a.position.set(-.95,0,-.9);b.position.set(.95,0,-.9);a.scale.setScalar(.88);b.scale.setScalar(.88);D.add(a,b)}
const SD=[...Array(6)].map((_,i)=>{const g=new T.Group(),s=new T.Shape([[-.13,.24],[.12,0],[-.13,-.24],[-.01,-.24],[.24,0],[-.01,.24]].map(p=>new T.Vector2(...p)));const e=kus(g,new T.ShapeGeometry(s),sv(0x12c98a),0,0,0,-PI/2,0,0,[1.15,1.5,1]);e.castShadow=false;g.position.set(-1.05+i*.42,.09,.55);D.add(g);return g});
kus(paD,kv(.34,.46,.03,.02),mat(0xfffdf4));kus(paD,kv(.34,.1,.035,.01),lesk(0x17a377),0,.18,0);for(let i=0;i<3;i++)kus(paD,kv(.22,.025,.02,.006),mat(0x8b9ac4),0,.03-i*.08,.02);oD.g.scale.setScalar(.8);D.add(oD.g,paD);
// E: na lôžku so sadrou
const E=izba({bg:['#16324a','#2d6a78','#7fc4b0'],si:2.1,am:.38,hi:.55,R0:6,kon:0x7ce0c0}),kE=kam(),pE=clovek({tr:0x6fb8d8,no:0x3a4a66,vl:0x4a2c1b}),lE=lekarka(),dE=kapsula();
kus(E,new T.BoxGeometry(24,.1,24),mat(0xcfd8d4,{roughness:.4}),0,-.05,3).castShadow=false;kus(E,new T.BoxGeometry(24,9,.2),mat(0x4a8fa8,{roughness:.95}),0,4.5,-2.3);okno(E,-1.35,2.55,-2.14,0,1.05);
for(let i=0;i<9;i++)kus(E,ka(.09,2.6),mat(i%2?0x7fd0b8:0x9fdcc8,{roughness:.9}),1.2+i*.19,2.1,-2.1);
{const k=mat(0xc9d2dc,{roughness:.3,metalness:.6});kus(E,va(.025,.025,2.6,8),k,-1.55,1.3,-.9);kus(E,kv(.4,.04,.04,.01),k,-1.55,2.58,-.9);kus(E,kv(.22,.36,.08,.06),new T.MeshPhysicalMaterial({color:0xbfe8ff,roughness:.1,transparent:true,opacity:.7}),-1.38,2.33,-.9);
 kus(E,kv(2.9,.16,1.1,.06),lesk(0xc9d2dc),0,.55,0);kus(E,kv(2.8,.24,1.06,.11),mat(0x8fc4e8,{roughness:.8}),0,.72,0);for(const x of[-1.45,1.45]){kus(E,kv(.1,x<0?1.15:.75,1.15,.05),lesk(0x2f9f8a),x,x<0?.9:.7,0);for(const z of[-.45,.45])kus(E,gu(.1),mat(0x222a38),x*.93,.1,z);kus(E,va(.04,.04,.5,8),k,x*.93,.33,0)}kus(E,kv(.3,.75,.85,.14),mat(0xf4fbff),-1.22,1.2,0,0,0,.25)}
pE.g.position.set(-.72,.13,.2);pE.g.scale.setScalar(1.18);pE.g.rotation.y=PI/2;pE.nohy.forEach((n,i)=>n.rotation.x=-1.52);{const n=pE.nohy[0],bi=mat(0xfaf6ea,{roughness:.95});kus(n,ka(.155,.34),bi,0,-.38,.0);for(const y of[-.22,-.4,-.56])kus(n,new T.TorusGeometry(.157,.007,6,28),lesk(0x2f8fd8),0,y,0,PI/2)}
lE.g.position.set(.82,0,-.95);lE.g.scale.setScalar(1.14);lE.g.rotation.y=-.3;dE.g.position.set(1.08,0,1.15);dE.g.scale.setScalar(.72);dE.g.rotation.y=-.45;E.add(pE.g,lE.g,dE.g);
// F: záver pred vchodom
const F=noc(9),kF=kam(),dF=kapsula(),sF=sanitka(),oF=rodic(),cF=dieta();{const g=budova('POHOTOVOSŤ',3.4,0xe8433f);g.position.set(0,0,-2.6);F.add(g)}lampa(F,-2.5,-.6);
dF.g.position.set(.3,.06,1.35);dF.g.scale.setScalar(1.12);sF.g.position.set(1.15,.06,-.5);sF.g.scale.setScalar(.55);oF.g.position.set(-1.42,.06,.2);oF.g.scale.setScalar(.85);oF.g.rotation.y=.25;cF.g.position.set(-.82,.06,.62);F.add(dF.g,sF.g,oF.g,cF.g);
const minca=(g,t,z,x,y,zz,s,i)=>{const k=pruz(t,z,.35);g.scale.setScalar(Math.max(.001,k)*s);g.position.set(x,y+.03*Math.sin(t*3+i*.9),zz);g.rotation.y=.28*Math.sin(t*2.2+i*.6)};
film('doplatky',[
{kres:(t,d)=>{sA.maj(t);oA.z(-.6,t,0);oA.h.rotation.set(.1,.35+.05*Math.sin(t*2),.06*Math.sin(t*1.6));poza(oA,[.3,.2],[.25,.45,.2]);cA.z(-.8,t,1);cA.h.rotation.set(.12,-.15,.1*Math.sin(t*2.2));poza(cA,[1,-.15,1.6],[.2,.4]);
 const u=t/d;pohlad(kA,[mix(-.8,.6,u),2.6,mix(11.4,10.4,u)],[0,1.3,0],-150);return[A,kA]},text:t=>titul(t+1,['Koľko stojí','pohotovosť?'],440,108)},
{veta:1,kres:(t,d)=>{MB.forEach((g,i)=>minca(g,t+.3,i*.15,g.userData,1.5,.55,1.45,i));lB.z(1,t,0);lB.h.rotation.set(.05,.2*Math.sin(t*2),.04*Math.sin(t*2.4));poza(lB,[.3,.25],[.3,.25]);const u=t/d;pohlad(kB,[mix(.6,-.5,u),2.7,mix(11,10.3,u)],[0,1.75,0],-180);return[B,kB]},text:t=>{cislo(t-.05,'2 €',600,210,'#3df5b0');riadok('ambulantná pohotovosť',64,686,54,'#fff',500,os(t,.15,.4));zdroj(Z)}},
{veta:2,kres:(t,d)=>{MC.forEach((g,i)=>minca(g,t+.3,i*.035,g.userData[0],g.userData[1],.86,.98,i));const u=t/d;pohlad(kC,[mix(-.5,.5,u),2.4,mix(10.9,10.4,u)],[0,1.7,.4],-180);return[C,kC]},text:t=>{cislo(t-.05,'10 €',600,210,'#3df5b0');riadok('urgent v nemocnici, zvyčajne',64,686,48,'#fff',500,os(t,.15,.4));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const k=os(t,.35,d-.9),x=mix(-1.15,1.05,k),ide=k>.02&&k<.98;oD.g.position.set(x,.09+(ide?.05*Math.abs(Math.sin(t*9)):0),.7);oD.g.rotation.y=ide?.8:-.15;chod(oD,t,9,ide?.6:0);oD.z(ide?0:1,t,0);oD.h.rotation.set(0,ide?-.45:0,.03*Math.sin(t*3));poza(oD,[ide?.4*Math.sin(t*9):.2,.2],[1.05,.3,.8]);paD.position.set(x+.42,1.05,1.05);paD.rotation.set(-.1,-.15,-.12+.04*Math.sin(t*5));
 SD.forEach((g,i)=>g.scale.setScalar(Math.max(.001,pruz(t+.3,i*.08,.3))*(1+.22*Math.max(0,Math.sin(t*7-i*1.1)))));const u=t/d;pohlad(kD,[mix(-.5,.5,u),4,mix(11,10.4,u)],[0,1.3,0],-90);return[D,kD]},text:t=>{cislo(t-.05,'spolu 2 €',580,165,'#3df5b0');riadok('z pohotovosti na urgent',64,662,50,'#fff',500,os(t,.2,.45));zdroj(Z)}},
{veta:4,kres:(t,d)=>{pE.z(mix(0,1,os(t,2.4,3)),t,1);pE.h.rotation.set(-.04,-1.1+.08*Math.sin(t*2),.05*Math.sin(t*2.5));poza(pE,[.5,.2,.6],[.5,.15+.05*Math.sin(t*3),.7]);lE.z(1,t,0);lE.h.rotation.set(.12,-.2,.04*Math.sin(t*2));poza(lE,[.25,.2],[.5+.1*Math.sin(t*4),1.5,1.1]);dE.z(t,true);dE.g.position.y=.08*Math.abs(Math.sin(t*4));poza(dE,[.3,.5],[.3,1.9+.25*Math.sin(t*6),.2]);
 const u=t/d;pohlad(kE,[mix(.7,-.6,u),2.7,mix(11,10.3,u)],[0,1.4,0],-160);return[E,kE]},text:t=>{cislo(t-.05,'0 €',565,200,'#3df5b0');riadok('hneď po úraze',64,650,52,'#fff',700,os(t,.1,.35));riadok('pri prijatí do nemocnice',64,718,52,'#fff',700,os(t,1.25,1.55));zdroj(Z)}},
{veta:5,kres:(t,d)=>{sF.maj(t);dF.z(t);dF.g.position.y=.06+.14*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dF.g.rotation.y=.2*Math.sin(t*1.7);poza(dF,[.3,2.9+.18*Math.sin(t*8),.1],[.4,.5]);oF.z(1,t,1);oF.h.rotation.z=.05*Math.sin(t*3);poza(oF,[.3,.2],[.25,.45,.2]);cF.z(1,t,2);cF.h.rotation.z=.08*Math.sin(t*3+1);poza(cF,[1,-.15,1.6],[.3,2.3+.3*Math.sin(t*8),.15]);
 const u=t/d;pohlad(kF,[mix(-.7,.7,u),2.7,mix(12,11.2,u)],[0,1.25,0],-110);return[F,kF]},text:t=>{titul(t,['Kde je tá','najbližšia?'],440,108);riadok('ohrozenie života: 155 alebo 112',64,652,42,'#ffffff',500,os(t,.4,.7));adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
