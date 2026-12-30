import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,skatulka,lekarka,presypky,kriz}from'../svet-doplatky.js';
const Z='Zdroj: ŠÚKL (cez TASR)',ZE=0x17a377,CER=0xe8332f,
ty=()=>clovek({tr:0xffb52e,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a}),
ruk=(p,i,y=-.3)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,y,0))},
lupa=r=>{const g=new T.Group(),rm=lesk(0x27324a),d=mat(0xc98a4a,{roughness:.4});kus(g,new T.TorusGeometry(r,.085,16,56),rm);kus(g,new T.TorusGeometry(r-.075,.022,8,56),lesk(0xf0bf45),0,0,.03);kus(g,ka(.11,r*.8),d,r*1.02,-r*1.02,0,0,0,PI/4);kus(g,va(.085,.085,.22,20),rm,r*.76,-r*.76,0,0,0,PI/4);return g};
// A: obrovská škatuľka s dátumom, lupa a Dopi
const A=lekaren(),kA=kam(),box=new T.Group(),lA=lupa(.7),dA=kapsula();
{const bi=mat(0xfbfaf5,{roughness:.55});kus(box,kv(2.6,1.65,.72,.08),bi,0,.83,0);kus(box,kv(2.615,.34,.735,.04),lesk(ZE),0,.25,0);for(const[a,b]of[[.42,.14],[.14,.42]])kus(box,kv(a,b,.03,.015),lesk(ZE),-.95,1.3,.37);for(let i=0;i<2;i++)kus(box,kv(1.35-.4*i,.085,.012,.004),mat(0xb9c2c8),.2-.2*i,1.4-i*.2,.366);napis(box,'EXP 01/2027',.22,.82,.368,1.2,{v:88,f:'#26323a',pomer:4.6,sv:false});box.position.set(-.05,1.12,-.15);box.rotation.y=.2;A.add(box)}
{const s=new T.Shape();s.absarc(0,0,.66,0,2*PI);kus(lA,new T.ShapeGeometry(s,56),new T.MeshBasicMaterial({color:0xfffdf2,toneMapped:false}),0,0,-.02).castShadow=false;napis(lA,'EXP',0,.27,0,.62,{v:200,f:'#5b6b73',pomer:2.4});napis(lA,'01/2027',0,-.09,.001,1.24,{v:150,f:'#10232c',pomer:3})}
dA.g.position.set(-1.2,1.12,.72);dA.g.scale.setScalar(.56);dA.g.rotation.y=.45;A.add(lA,dA.g);
// kalendár: hlavička, dni v týždni, mriežka od pondelka
const list=(nazov,c=CER)=>{const g=new T.Group();kus(g,kv(3.24,2.56,.08,.05),mat(0xfffdf6,{roughness:.6}),0,0,0);kus(g,kv(3.25,.46,.1,.04),lesk(c),0,1.05,0);napis(g,nazov,0,1.05,.06,2.4,{v:100,f:'#fff',pomer:5.4});for(let i=-3;i<=3;i++)if(i)kus(g,new T.TorusGeometry(.085,.024,8,20),lesk(0xc9d2dc),i*.43,1.29,.05,0,PI/2.6);return g},
januar=()=>{const g=list('JANUÁR 2027'),D=[];['PO','UT','ST','ŠT','PI','SO','NE'].forEach((s,i)=>napis(g,s,(i-3)*.44,.68,.05,.36,{v:240,f:i>4?'#d8332f':'#4a5a63',pomer:1.7,sv:false}));
 for(let n=1;n<=31;n++){const k=n+3,x=(k%7-3)*.44,y=.39-Math.floor(k/7)*.355,b=new T.Group();const bi=kus(b,kv(.4,.31,.04,.04),mat(0xe6ecef),0,0,0),ze=kus(b,kv(.4,.31,.045,.04),mat(0x3fe0a2,{roughness:.5}),0,0,.003);napis(b,String(n),0,0,.035,.4,{v:250,f:'#10232c',pomer:1.4,sv:false});b.position.set(x,y,.06);g.add(b);D.push({b,bi,ze,x,y})}
 if(D.length!==31||(31+3)%7!==6)throw new Error('január nesedí');return{g,D}};
// B: stena s kalendárom
const B=lekaren({pult:false}),kB=kam(),JB=januar(),krB=new T.Group();JB.g.position.set(0,2.45,-.2);B.add(JB.g);
{kus(krB,new T.TorusGeometry(.27,.045,12,44),lesk(CER));const e=JB.D[30];krB.position.set(e.x,e.y,.13);JB.g.add(krB)}
// C: list sa otočí na február
const C=lekaren({pult:false}),kC=kam(),FE=list('FEBRUÁR 2027'),JC=januar(),pivot=new T.Group(),boxC=new T.Group(),xC=new T.Group(),tma=[];
{const q=new T.Group();kus(q,kv(1.55,1.55,.05,.16),lesk(CER));napis(q,'1',0,-.02,.04,1.5,{v:400,f:'#fff',pomer:1.25});q.position.set(0,-.3,.08);FE.add(q);FE.userData.q=q}
FE.position.set(0,2.95,-.3);FE.scale.setScalar(.74);C.add(FE);JC.D.forEach(e=>e.ze.visible=true);JC.g.position.y=-1.28;pivot.add(JC.g);pivot.position.set(0,2.95+1.28*.74,-.18);pivot.scale.setScalar(.74);C.add(pivot);
{const k=skatulka(ZE,1.35,'01/2027');boxC.add(k);boxC.position.set(0,1.09,.45);C.add(boxC);k.traverse(o=>{if(o.isMesh){o.material=o.material.clone();tma.push([o.material,o.material.color.clone()])}});kus(C,va(.95,1.02,1.08,48),mat(0x2a8a72,{roughness:.6}),0,.54,.45);kus(C,va(1.02,1.02,.08,48),mat(0xd9a867),0,1.05,.45);
 for(const s of[-1,1])kus(xC,kv(1.25,.17,.1,.07),lesk(CER),0,0,0,0,0,s*PI/5);xC.position.set(0,1.5,.95);C.add(xC)}
// D: kvapky, sirup a presýpacie hodiny
const D=lekaren(),kD=kam(),kvap=new T.Group(),sir=new T.Group(),pD=presypky(),kvapky=[...Array(3)].map(()=>kus(D,gu(.055,14),lesk(0x58c8ff),0,0,.55,0,0,0,[1,1.4,1]));
const lahev=(g,p,c)=>kus(g,new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),44),new T.MeshPhysicalMaterial({color:c,roughness:.12,clearcoat:1,envMapIntensity:1.3}));
{lahev(kvap,[[0,0],[.3,.01],[.33,.08],[.33,.72],[.25,.86],[.13,.93],[.13,1.04],[0,1.05]],0xb5651d);kus(kvap,va(.335,.335,.4,44),mat(0xfffdf4),0,.4,0);for(const[a,b]of[[.2,.065],[.065,.2]])kus(kvap,kv(a,b,.02,.008),lesk(ZE),0,.4,.338);kus(kvap,va(.17,.17,.16,32),lesk(0x1d2436),0,1.1,0);
 const k=new T.Group();lahev(k,[[0,0],[.012,0],[.04,.2],[.045,.55],[0,.56]],0xbfe8ff);kus(k,va(.14,.14,.14,28),lesk(0x1d2436),0,.62,0);kus(k,gu(.14,20),mat(0x39465c,{roughness:.4}),0,.78,0,0,0,0,[1,1.35,1]);k.position.set(.5,1.02,.1);k.rotation.z=.28;kvap.add(k);kvap.position.set(-1.25,1.12,.3);D.add(kvap);
 lahev(sir,[[0,0],[.4,.01],[.45,.1],[.45,1.0],[.36,1.17],[.18,1.28],[.18,1.43],[0,1.44]],0x7a2e8f);kus(sir,va(.458,.458,.56,44),mat(0xfffdf4),0,.55,0);kus(sir,va(.461,.461,.13,44),lesk(0xff7a59),0,.36,0);for(const[a,b]of[[.28,.09],[.09,.28]])kus(sir,kv(a,b,.02,.008),lesk(ZE),0,.66,.462);kus(sir,va(.22,.22,.2,32),lesk(0xf0bf45),0,1.52,0);sir.position.set(.02,1.12,.1);D.add(sir);pD.g.position.set(1.18,1.12,.2);pD.g.scale.setScalar(.76);D.add(pD.g)}
// E1: rozložený leták s lupou
const E=lekaren(),kE=kam(),let_=new T.Group(),lE=lupa(.46),dE=kapsula();
{const strana=i=>kan(256,480,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,256,480);q.fillStyle=['#17a377','#3aa7e8','#f2a32c'][i];q.fillRect(22,26,212,40);q.fillStyle='#8b9ba6';for(let y=96,j=0;y<452;y+=26,j++){if(j%5===4){q.fillStyle='#35505e';q.fillRect(22,y,130,13);q.fillStyle='#8b9ba6'}else q.fillRect(22,y,150+62*R(i*31+j),9)}});
 [-1,0,1].forEach((x,i)=>{const m=new T.MeshStandardMaterial({map:strana(i),roughness:.8,side:T.DoubleSide}),p=kus(let_,new T.PlaneGeometry(.88,1.66),m,x*.85,0,x?.11:0,0,-x*.28);p.castShadow=true});let_.position.set(0,1.98,0);E.add(let_,lE);dE.g.position.set(1.18,1.12,.65);dE.g.scale.setScalar(.54);dE.g.rotation.y=-.45;E.add(dE.g)}
// E2: starý liek späť do lekárne
const G=lekaren({pult:false}),kG=kam(),lG=lekarka({ok:true,vl:0x2a1a14}),oG=ty(),boxG=new T.Group();
{kus(G,kv(2.3,1.02,.8,.07),mat(0xf7faf6,{roughness:.4}),-.75,.51,.15);kus(G,kv(2.5,.1,1,.04),mat(0xd9a867,{roughness:.75}),-.75,1.07,.15);kriz(G,-.75,.55,.58,.26);const b=skatulka(0x8a6bd1,.55);b.position.y=-.17;boxG.add(b);
 lG.g.position.set(-.85,0,-.65);lG.g.scale.setScalar(1.17);lG.g.rotation.y=.4;oG.g.position.set(1.12,0,.4);oG.g.rotation.y=-1.0;oG.g.scale.setScalar(1.08);G.add(lG.g,oG.g,boxG)}
// F: záver
const F=lekaren(),kF=kam(),dF=kapsula();dF.g.position.set(0,1.12,.35);dF.g.scale.setScalar(1.05);F.add(dF.g);
const SF=[[-1.28,.8,0x3aa7e8,.25],[1.28,.8,0xf2a32c,-.25],[-1.15,.55,0x7a6be0,-.15],[1.15,.55,0xf2645a,.2]].map(([x,s,c,r],i)=>{const g=skatulka(c,i<2?s:.6);g.position.set(x,i<2?1.12:1.62,i<2?.25:.22);g.rotation.y=r;F.add(g);return g});
film('doplatky',[
{kres:(t,d)=>{const k=os(t,-1.4,.6);lA.position.set(mix(.55,.22,k)+.04*Math.sin(t*1.7),mix(2.4,1.97,k)+.03*Math.sin(t*2.3),.75);lA.rotation.z=.05*Math.sin(t*1.9);box.rotation.y=.2+.05*Math.sin(t*1.3);dA.z(t);dA.g.position.y=1.12+.07*Math.abs(Math.sin(t*3.6));poza(dA,[.2,.5],[.4,1.7+.2*Math.sin(t*4),.3]);
 const u=t/d;pohlad(kA,[mix(-.6,.5,u),2.6,mix(11,10.2,u)],[0,1.75,0],-180);return[A,kA]},text:t=>titul(t+1,['Dokedy','platí liek?'],440,112)},
{veta:1,kres:(t,d)=>{JB.D.forEach((e,i)=>{const k=t-(.45+i*.12),z=k>0;e.ze.visible=z;e.bi.visible=!z;e.b.scale.setScalar(1+.14*Math.max(0,1-Math.abs(k-.08)/.16))});const k=pruz(t,4.3,.45);krB.scale.setScalar(Math.max(.001,k)*(1+.08*Math.sin(t*7)));JB.D[30].b.position.z=.06+.04*os(t,4.3,4.6);
 const u=t/d;pohlad(kB,[mix(-.35,.35,u),2.45,mix(11.4,11,u)],[0,2.45,0],-70);return[B,kB]},text:t=>{if(t<4.15)titul(t,['do posledného','dňa mesiaca'],440,92);else{cislo(t-4.15,'31. januára',565,150,'#3df5b0');riadok('posledný deň platnosti',64,634,48,'#fff',500,os(t,4.35,4.6))}zdroj(Z)}},
{veta:2,kres:(t,d)=>{const k=os(t,.05,.65);pivot.visible=k<.98;pivot.rotation.x=-PI*.85*k;const n=os(t,.6,1.1);tma.forEach(([m,c])=>m.color.copy(c).multiplyScalar(1-.55*n));const p=pruz(t,.75,.4);xC.scale.setScalar(Math.max(.001,p)*(1+.05*Math.sin(t*8)));boxC.rotation.z=.04*Math.sin(t*14)*os(t,.8,1)*(1-os(t,1.3,1.6));FE.userData.q.scale.setScalar(1+.05*Math.sin(t*6)*os(t,.6,.9));
 const u=t/d;pohlad(kC,[mix(.4,-.4,u),2.6,mix(11.4,10.8,u)],[0,2.35,0],-60);return[C,kC]},text:t=>{titul(t,['od 1. februára','už nie'],440,104);zdroj(Z)}},
{veta:3,kres:(t,d)=>{pD.sy(clamp(.15+t/d*.75));kvapky.forEach((g,i)=>{const u=(t*.9+i/3)%1;g.visible=u<.85;g.position.set(-.75,2.14-u*u*1.15,.4)});sir.rotation.z=.04*Math.sin(t*3);sir.scale.setScalar(pruz(t+.3,.05,.4));kvap.scale.setScalar(pruz(t+.3,0,.4));pD.g.rotation.y=.2*Math.sin(t*1.6);
 const u=t/d;pohlad(kD,[mix(-.6,.6,u),2.8,mix(10.8,10.1,u)],[0,1.8,0],-175);return[D,kD]},text:t=>titul(t,['po otvorení','často kratšie'],440,104)},
{veta:4,kres:(t,d)=>{const u=t/d;if(t<1.54){dE.z(t);poza(dE,[.3,.5],[.3,1.5+.2*Math.sin(t*5),.3]);const o=pruz(t+.25,0,.55);let_.children.forEach((p,i)=>p.position.x=(i-1)*.85*o);lE.position.set(-.45+.6*os(t,0,1.5),2.05+.22*Math.sin(t*3.2),.55);lE.rotation.z=.06*Math.sin(t*2);pohlad(kE,[mix(-.5,.2,u),2.7,mix(10.6,10,u)],[0,1.75,0],-180);return[E,kE]}
 const s=t-1.54,k=os(s,.25,1.25);lG.z(1,t,0);lG.h.rotation.set(.08,.15,.04*Math.sin(t*2.5));poza(lG,[.25,.2],[mix(.3,1.15,os(s,.5,1.2)),.25,.4]);oG.z(1,t,1);oG.h.rotation.set(.02,.35,.05*Math.sin(t*3));poza(oG,[mix(1.1,1.35,k),.1,.3],[.2,.2]);const h=ruk(oG,0);boxG.position.set(mix(h.x-.12,-.05,k),mix(h.y+.16,1.32,k)+.25*Math.sin(PI*k),mix(h.z+.1,.3,k));boxG.rotation.set(0,-.3+.2*Math.sin(t*3),.05*Math.sin(t*4));
 pohlad(kG,[mix(.5,-.4,s/2),2.6,mix(11,10.4,s/2)],[0,1.4,0],-160);return[G,kG]},text:t=>{if(t<1.54)titul(t,['pozri leták'],500,104);else titul(t-1.54,['starý liek patrí','do lekárne'],440,96)}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=1.12+.13*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.5,3.5));dF.g.rotation.y=.2*Math.sin(t*1.7);poza(dF,[.3,2.4+.28*Math.sin(t*8),.15],[.4,.5]);SF.forEach((g,i)=>{g.rotation.z=.07*Math.sin(t*3+i*1.6)});
 const u=t/d;pohlad(kF,[mix(-.6,.6,u),2.7,mix(10.8,10,u)],[0,1.8,0],-170);return[F,kF]},text:t=>{titul(t,['Vieš čítať','leták?'],440,112);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
