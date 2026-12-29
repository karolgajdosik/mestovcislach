import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,poza,izba,svet,chodnik,lampa,strom,smrek,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,fasada,lekarnicka,receptik,denKocka,lekarka,skatulka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 362/2011 Z. z.',chod=(p,t,r=9,k=.7)=>p.nohy.forEach((n,i)=>n.rotation.x=k*Math.sin(t*r+i*PI)),
ty=()=>clovek({tr:0xffb52e,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a}),otec=()=>clovek({tr:0x2f78e0,vl:0x4a2c1b});
// A: recept v lekárni, okolo neho dvanásť mesiacov
const A=lekaren(),kA=kam(),rA=receptik(),MES=['jan','feb','mar','apr','máj','jún','júl','aug','sep','okt','nov','dec'],
KA=MES.map((s,i)=>{const g=denKocka(s,[0x2f8fd8,0x17a377,0xf2a32c,0xe8624a][Math.floor(i/3)],.5);A.add(g);return g});
if(KA.length!==12)throw new Error('mesiacov nie je 12');rA.g.scale.setScalar(.82);A.add(rA.g);
{const h=svit(A,0xfff0b0,0,2,-.2,4,.35);h.name='h'}
// B: ambulancia, lekárka a pacient
const B=izba({bg:['#0f3a40','#2a7f7a','#a8e0cc'],si:2.2,am:.38,hi:.5,R0:6,kon:0x9ff0d8}),kB=kam();
kus(B,new T.BoxGeometry(24,.1,24),mat(0xcfe0d8,{roughness:.4}),0,-.05,3).castShadow=false;kus(B,new T.BoxGeometry(24,9,.2),mat(0x2f8f88,{roughness:.95}),0,4.5,-2.3);kus(B,kv(24,1.1,.06,.02),mat(0xeafaf4),0,.55,-2.17);
okno(B,-1.35,2.6,-2.14,0,1.15);{const o=new T.Group();kus(o,kv(.8,1.25,.05,.03),mat(0xffffff));['E','F P','T O Z','L P E D','P E C F D'].forEach((s,i)=>napis(o,s,0,.42-i*.21,.03,.55-.02*i,{v:200-i*34,f:'#24313a',pomer:3,sv:false}));o.position.set(1.4,2.55,-2.15);B.add(o)}
{const g=new T.Group();kus(g,va(.2,.15,.4,20),mat(0xc2573c),0,.2,0);for(let i=0;i<10;i++){const a=i*2.4;kus(g,gu(.19,14),mat([0x3f8a48,0x67b04c][i%2]),Math.cos(a)*.17,.6+i*.09,Math.sin(a)*.17,.4*Math.sin(a),0,.4*Math.cos(a),[.6,1.45,.4])}g.position.set(1.75,0,-1.5);B.add(g)}
{const dr=mat(0xd9a867,{roughness:.55});kus(B,kv(1.85,.1,.85,.04),dr,-.65,.98,.2);kus(B,kv(1.7,.74,.06,.02),mat(0xf6faf8),-.65,.55,.55);for(const x of[-1.5,.2])kus(B,kv(.1,.94,.75,.03),mat(0xf6faf8),x,.47,.2);kriz(B,-.65,.6,.62,.22);
 const mo=new T.Group();kus(mo,kv(.66,.48,.06,.03),lesk(0x1d2436),0,.42,0);kus(mo,new T.PlaneGeometry(.57,.39),sv(0x8fd8ff),0,.42,.034);for(let i=0;i<3;i++)kus(mo,kv(.38-.07*i,.03,.01,.004),mat(0x2a5a8a),-.06+.03*i,.51-i*.09,.04);kus(mo,kv(.07,.18,.05,.02),lesk(0x1d2436),0,.1,-.02);kus(mo,kv(.3,.03,.2,.01),lesk(0x1d2436),0,.015,0);mo.position.set(-1.25,1.03,.15);mo.rotation.y=.45;B.add(mo);
 kus(B,kv(.4,.014,.32,.004),mat(0xfffdf4),-.3,1.04,.4,0,.12);kus(B,va(.08,.065,.17,20),lesk(0xe8433f),.02,1.12,.35)}
{const c=mat(0x2f9f8a,{roughness:.8}),n=mat(0x34405e);kus(B,kv(.56,.12,.54,.05),c,.95,.5,.72,0,-.8);kus(B,kv(.56,.7,.11,.05),c,1.18,.88,.5,0,-.8);kus(B,va(.05,.05,.46,12),n,.95,.23,.72);kus(B,va(.25,.28,.05,28),n,.95,.03,.72)}
const lB=lekarka(),pB=otec(),rcp=new T.Group();lB.g.position.set(-.55,0,-.55);lB.g.rotation.y=.3;lB.g.scale.setScalar(1.14);pB.g.position.set(.95,-.04,.72);pB.g.rotation.y=-.8;pB.g.scale.setScalar(.95);pB.nohy.forEach(n=>n.rotation.x=-1.42);
kus(rcp,kv(.78,.98,.05,.05),mat(0xfffdf4),0,0,0);kus(rcp,kv(.78,.2,.06,.03),lesk(0x17a377),0,.4,0);napis(rcp,'RECEPT',0,.4,.035,.66,{v:90,f:'#fff',pomer:4});
{const m=lesk(0x17a377);for(const s of[0,PI]){const g=new T.Group();g.rotation.z=s;kus(g,new T.TorusGeometry(.2,.04,10,30,PI*.75),m,0,0,0,0,0,.35);const a=.35+PI*.75;kus(g,new T.ConeGeometry(.09,.16,12),m,Math.cos(a)*.2,Math.sin(a)*.2,0,0,0,a);g.position.set(0,-.1,.05);rcp.add(g)}}
B.add(lB.g,pB.g,rcp);
// C: pult, tri škatuľky a tri mesiace
const C=lekaren(),kC=kam(),fC=lekarka({ok:true,vl:0x2a1a14}),XC=[-1.12,0,1.12],
SK=[0x3aa7e8,0xf2a32c,0x7a6be0].map((c,i)=>{const g=skatulka(c,.78);g.position.set(XC[i],1.12,.3);C.add(g);return g}),
KC=['jan','feb','mar'].map((s,i)=>{const g=denKocka(s,[0x2f8fd8,0x17a377,0xf2a32c][i],.72);C.add(g);return g});
if(SK.length!==3||KC.length!==3)throw new Error('nie sú 3');fC.g.position.set(.02,0,-.95);fC.g.scale.setScalar(1.22);C.add(fC.g);
// D: ulica s tromi lekárňami
const D=svet({sl:[-6,10,8],R0:8,si:2.8,n:['#1d3f7a','#4f97c8','#ffd9a8'],hm:0xd9c4b0}),kD=kam(),XD=[-1.27,0,1.27],
LK=[0xf3e4c8,0xd8eadb,0xf6d3bd].map((c,i)=>{const g=lekarnicka(true,c);g.position.set(XD[i],.02,-.9);g.scale.setScalar(.7);D.add(g);return g});
chodnik(D,.5,3.6);for(const[x,i]of[[-3.3,3],[3.3,5],[-.7,1],[.8,2]])strom(D,x*1.5,-6.5,.8,i);for(let i=0;i<12;i++)smrek(D,-14+i*2.5,-13-3*R(i),.9+.5*R(i+2));
const oD=ty(),paD=new T.Group();kus(paD,kv(.3,.4,.03,.02),mat(0xfffdf4));kus(paD,kv(.3,.09,.035,.01),lesk(0x17a377),0,.16,0);oD.g.scale.setScalar(.72);D.add(oD.g,paD);
const BD=[...Array(14)].map((_,i)=>kus(D,gu(.05,10),sv(0xffffff),-1.3+i*.2,.09,1.45));
// E: prvý predpis ešte nie
const E=lekaren({pult:false}),kE=kam(),rE=receptik(),dE=kapsula(),tab=new T.Group(),krx=new T.Group();
{const dr=mat(0xb98752,{roughness:.7});for(const x of[-.5,.5])kus(E,va(.04,.04,2,10),dr,x,1,-.14,0,0,x*.12);kus(tab,kv(1.45,1.5,.1,.06),lesk(0x34507a),0,0,0);kus(tab,kv(1.31,1.36,.04,.04),mat(0xfffdf6),0,0,.05);napis(tab,'1. predpis',0,.45,.08,1.2,{v:96,f:'#16313a',pomer:3.6,sv:false});
for(const s of[-1,1])kus(krx,kv(.95,.17,.08,.06),lesk(0xe8332f),0,0,0,0,0,s*PI/4);krx.position.set(0,-.17,.12);tab.add(krx);tab.position.set(0,1.75,0);E.add(tab)}
rE.g.position.set(-1.18,0,.55);rE.g.scale.setScalar(.82);rE.g.rotation.y=.3;dE.g.position.set(1.18,0,.55);dE.g.scale.setScalar(.82);dE.g.rotation.y=-.4;E.add(rE.g,dE.g);
kus(E,va(1.9,1.9,.03,48),mat(0x35c98e,{roughness:1}),0,.02,.4);
// F: záver pred lekárňou
const F=svet({sl:[-6,9,8],R0:9,n:['#0b2030','#1f5a68','#ffb27a'],hm:0xd9a88a}),kF=kam(35);{const g=fasada(F);g.position.set(0,0,-4.4);g.scale.setScalar(.8)}chodnik(F,1.1,8.4);for(const[x,i]of[[-5.6,3],[5.8,5]])strom(F,x,-5.5,1.5,i);for(let i=0;i<12;i++)smrek(F,-15+i*2.7,-13-3*R(i),1.5+.8*R(i+2));
const dF=kapsula(),oF=ty(),mF=otec();dF.g.position.set(-.1,.06,1.2);dF.g.scale.setScalar(1.3);oF.g.position.set(-1.45,.06,-.2);oF.g.rotation.y=.25;mF.g.position.set(1.45,.06,-.2);mF.g.rotation.y=-.25;F.add(dF.g,oF.g,mF.g);
film('doplatky',[
{kres:(t,d)=>{rA.z(t);rA.g.position.set(0,1.14+.05*Math.abs(Math.sin(t*3.4)),.2);rA.g.rotation.y=.18*Math.sin(t*1.6);poza(rA,[.1,.95+.08*Math.sin(t*3),1.5],[.1,.95+.08*Math.sin(t*3),1.5]);
 KA.forEach((g,i)=>{const a=PI/2-i*PI/6-t*.22,k=pruz(t+.45,i*.025,.35);g.position.set(Math.cos(a)*1.42,2.05+Math.sin(a)*1.14,.55);g.scale.setScalar(Math.max(.001,k)*(1+.04*Math.sin(t*4-i*.6)));g.rotation.set(0,.18*Math.sin(t*2+i),.05*Math.sin(t*2.4+i))});
 const u=t/d;pohlad(kA,[mix(-.5,.5,u),2.6,mix(11,10.4,u)],[0,1.75,0],-190);return[A,kA]},text:t=>titul(t+1,['Recept, ktorý','platí až rok'],440,104)},
{veta:1,kres:(t,d)=>{lB.z(1,t,0);lB.h.rotation.set(.08+.05*Math.sin(t*3),.4,.03*Math.sin(t*2));poza(lB,[.55,.2,.7],[.9+.06*Math.sin(t*5),.35,.5]);pB.z(mix(0,1,os(t,.6,1.4)),t,1);pB.h.rotation.set(-.05+.07*Math.max(0,Math.sin(t*4)),-.1,.05*Math.sin(t*2.4));poza(pB,[.7,.1,.7],[.7+.08*Math.sin(t*3),.1,.7]);
 const k=pruz(t,.5,.5);rcp.scale.setScalar(Math.max(.001,k)*.92);rcp.position.set(.42,2.5+.07*Math.sin(t*3),.1);rcp.rotation.set(0,.15*Math.sin(t*1.8),.04*Math.sin(t*2.3));rcp.children.forEach(c=>{if(c.isGroup)c.rotation.z=(c.userData.z??=c.rotation.z)-t*1.2});
 const u=t/d;pohlad(kB,[mix(.8,-.5,u),2.7,mix(11.2,10.4,u)],[0,1.65,0],-150);return[B,kB]},text:(t,d,v)=>{titul(t,['opakovaný recept'],470,88);riadok('pri dlhodobom užívaní',64,556,52,'#3df5b0',700,os(t,2.6,3));zdroj(Z)}},
{veta:2,kres:(t,d)=>{SK.forEach((g,i)=>{const k=pruz(t,.05+i*.18,.4);g.scale.setScalar(.78*Math.max(.001,k));g.rotation.y=.12*Math.sin(t*2+i)});KC.forEach((g,i)=>{const k=pruz(t,.15+i*.18,.4);g.scale.setScalar(Math.max(.001,k));g.position.set(XC[i],2.82+.05*Math.sin(t*3+i*1.7),.3);g.rotation.y=.15*Math.sin(t*2+i)});
 fC.z(1,t,0);fC.h.rotation.set(.04,.2*Math.sin(t*1.7),.05*Math.sin(t*2.6));poza(fC,[.2,.2],[.2,.2]);const u=t/d;pohlad(kC,[mix(.5,-.5,u),2.7,mix(10.9,10.2,u)],[0,1.75,0],-180);return[C,kC]},text:t=>{cislo(t-.05,'3 mesiace',560,170,'#3df5b0');riadok('najviac naraz',64,636,54,'#fff',500,os(t,.2,.45));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const k=os(t,.1,d-.25),x=mix(-1.3,1.3,k),ide=k>.02&&k<.98;oD.g.position.set(x,.08+(ide?.05*Math.abs(Math.sin(t*10)):0),.75);oD.g.rotation.y=ide?.85:0;chod(oD,t,10,ide?.6:0);oD.z(1,t,0);oD.h.rotation.set(0,-.5,0);poza(oD,[ide?.4*Math.sin(t*10):.2,.2],[1.1,.3,.8]);paD.position.set(x+.36,.95,1.05);paD.rotation.set(-.1,-.2,-.1);
 LK.forEach((g,i)=>{const n=clamp(1-Math.abs(x-XD[i])*1.3);g.scale.setScalar(.7*(1+.08*n));});BD.forEach((b,i)=>{const bx=-1.3+i*.2,n=bx<x?1:.45;b.scale.setScalar(n+.25*Math.max(0,Math.sin(t*9-i*.7)))});
 const u=t/d;pohlad(kD,[mix(-.4,.4,u),3.2,mix(10.9,10.5,u)],[0,1.25,0],-170);return[D,kD]},text:t=>{titul(t,['vyber si lekáreň'],500,96);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const nie=os(t,.3,.6);rE.z(t);rE.g.rotation.y=.3+.5*Math.sin(t*9)*nie*(1-os(t,2.6,3.1));rE.te.rotation.z=.05*Math.sin(t*9)*nie;poza(rE,[.3,.7],[.3,.7]);dE.z(t,true);dE.g.position.y=.04*Math.abs(Math.sin(t*4));poza(dE,[.3,.5],[.2,1.5+.15*Math.sin(t*5),.3]);
 const k=pruz(t,.55,.45);krx.scale.setScalar(Math.max(.001,k)*(1+.04*Math.sin(t*6)));tab.rotation.z=.025*Math.sin(t*3)*nie;
 const u=t/d;pohlad(kE,[mix(.6,-.6,u),2.6,mix(11,10.3,u)],[0,1.15,0],-135);return[E,kE]},text:t=>{titul(t,['pri prvom','predpísaní nie'],440,104);zdroj(Z)}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=.06+.14*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dF.g.rotation.y=.2*Math.sin(t*1.7);poza(dF,[.3,2.9+.18*Math.sin(t*8),.1],[.4,.5]);[oF,mF].forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.06*Math.sin(t*3+i);poza(p,i?[.3,.3]:[.3,2.4+.25*Math.sin(t*8),.1],i?[.3,2.4+.25*Math.sin(t*8+1),.1]:[.3,.3])});
 const u=t/d;pohlad(kF,[mix(-.8,.8,u),2.6,mix(12.6,11.8,u)],[0,1.45,-1],-105);return[F,kF]},text:t=>{titul(t,['Kde máš','najbližšiu?'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
