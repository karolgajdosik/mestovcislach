import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,poza,izba,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{navrh,sala,sien,pult,chodba,mikrofon,tlacidlo,obcan,kreslo,bublina,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 350/1996 Z. z., § 39 ods. 5',ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t),ZE=0x2fbf6a,CE=0xe0483a,OR=0xf0b020;
const skup=(s,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);s.add(g);return g};
const sedi=(p,y=-.1)=>{p.nohy.forEach(n=>n.rotation.x=-1.35);p.g.position.y=y};
/** Stojanový mikrofón s hlavou vo výške h. */
const stojan=(s,x,z,h=1.5)=>{const g=skup(s,x,0,z);kus(g,va(.22,.26,.07,28),lesk(0x20283a),0,.035,0);kus(g,va(.025,.025,h,12),lesk(0xb9c3d0),0,h/2,0);kus(g,kv(.09,.12,.09,.02),lesk(0x20283a),0,h,0);kus(g,ka(.085,.12),mat(0x39456a,{roughness:.4}),0,h+.15,.04,.35);for(const y of[-.04,.03,.1])kus(g,new T.TorusGeometry(.087,.008,8,24),lesk(0xb9c3d0),0,h+.15+y,.04+y*.35,PI/2+.35);kus(g,new T.TorusGeometry(.055,.012,8,24),sv(0xff5a5a),0,h+.03,0,PI/2);return g};
/** Vlny zvuku okolo bodu. */
const vlny=(g,x,y,z,c=0xffd76a)=>[0,1,2].flatMap(i=>[-1,1].map(d=>{const e=kus(g,new T.TorusGeometry(.2+i*.13,.018,8,32,PI*.5),sv(c),x,y,z,0,0,(d>0?0:PI)-PI/4);e.castShadow=e.receiveShadow=false;e.userData=i;return e}));
const znej=(v,t,on)=>v.forEach(e=>{e.visible=on&&((t*3-e.userData*.33+9)%1)<.72;e.scale.setScalar(1+.06*Math.sin(t*9-e.userData))});
// ---------- 0: tlačidlo, potom mikrofón ----------
const A=sala(.08),kA=kam();A.zap(()=>0);
const pA=obcan(0);pA.g.position.set(-.45,.12,.75);pA.g.scale.setScalar(1.15);A.s.add(pA.g);
kus(A.s,kv(3.5,.13,1.1,.04),mat(TD,{roughness:.35}),-.3,1.0,1.65);for(const x of[-1.9,1.3])kus(A.s,kv(.18,.95,.9,.04),mat(DR),x,.48,1.65);kus(A.s,kv(3.1,.6,.06,.03),mat(DR,{roughness:.5}),-.3,.6,2.0);kus(A.s,kv(2.8,.05,.03,.01),ZL(),-.3,.8,2.05);
const TL=[['ZA',ZE],['PROTI',CE],['ZDRŽAL SA',OR]].map(([s,c],i)=>{const b=tlacidlo(s,c);A.s.add(b.g);b.g.position.set(-1.42+i*.99,1.065,1.75);b.g.scale.setScalar(.78);return b});
const stA=stojan(A.s,1.45,1.3,2.0),vA=vlny(A.s,1.45,2.16,1.45);
const nA=navrh();nA.g.scale.setScalar(.45);A.s.add(nA.g);
// ---------- 1: pätina zo 150 ----------
const B=sala(.13),kB=kam();if(B.p.length!==150)throw new Error('kresiel nie je 150');
const PAT=B.p.map((_,i)=>i).filter(i=>i%5===2);if(PAT.length!==30)throw new Error('pätina nie je 30');
const ZN=PAT.map(i=>{const[x,y,z]=B.p[i],g=skup(B.s,x,y+1.22,z);kus(g,gu(.19,16),sv(0xffd23e));kus(g,new T.ConeGeometry(.13,.24,12),sv(0xffd23e),0,-.23,0,PI);svit(g,0xffb020,0,0,0,.95,.45);return g});
const nB=navrh();nB.g.position.set(0,0,-.5);nB.g.scale.setScalar(1.7);B.s.add(nB.g);
// ---------- 2: predsedajúci vyzýva ----------
const C=sien({bg:['#2a0f22','#5a2038','#8c3a48'],kon:0xffb080,hem:[0xffe8d0,0x4a2a2a]}),kC=kam();
kus(C,kv(4.6,1.3,1.5,.05),mat(TD,{roughness:.55}),0,.65,-1.9);kus(C,kv(4.66,.06,.06,.02),ZL(),0,1.29,-1.13);
const pr=obcan(2);pr.g.position.set(-.55,1.57,-2.15);pr.g.scale.setScalar(1.12);C.add(pr.g);
const pu=pult();pu.position.set(-.55,1.3,-1.55);pu.scale.set(.95,1,.8);C.add(pu);napis(pu,'PREDSEDAJÚCI',0,.56,.45,1.5,{v:70,f:'#fff',bg:'#3f6fd8',pomer:6.2});mikrofon(C,-.2,2.37,-1.35,-.2);
const zoz=skup(C,1.15,3.05,-1.5);kus(zoz,kv(1.5,1.9,.08,.05),mat(TD));
const zozT=(()=>{const c=document.createElement('canvas');c.width=420;c.height=540;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;kus(zoz,new T.PlaneGeometry(1.38,1.77),new T.MeshBasicMaterial({map:t,toneMapped:false}),0,0,.046).castShadow=false;
 return n=>{q.fillStyle='#fffdf4';q.fillRect(0,0,420,540);q.fillStyle='#2757c4';q.fillRect(0,0,420,104);q.fillStyle='#fff';q.textAlign='center';q.font='700 62px SG';q.fillText('ZOZNAM',210,74);q.textAlign='left';for(let i=0;i<4;i++){const y=186+i*100;if(i===n-1){q.fillStyle='#ffe9a8';q.fillRect(14,y-56,392,82)}q.fillStyle='#1c2c55';q.font='700 46px SG';q.fillText(i+1+'.',38,y);q.fillStyle='#b8c4dc';q.fillRect(108,y-26,200,20);if(i<n){q.strokeStyle='#1f9a5a';q.lineWidth=13;q.lineCap='round';q.beginPath();q.moveTo(332,y-20);q.lineTo(350,y-2);q.lineTo(386,y-42);q.stroke()}}t.needsUpdate=true}})();
const RAD=[0,1,3,5].map((n,i)=>{const x=(i-1.5)*1.02,p=obcan(n),k=kreslo([0x2757c4,0x2757c4,0x2757c4,0x2757c4][i],1.3);p.g.position.set(x,0,.75);p.g.scale.setScalar(.93);k.position.set(x,0,.45);C.add(p.g,k);const s=svit(C,0xffe6a8,x,1.5,.6,2.2,0);return{p,s,x}});
const kruh=skup(C);kus(kruh,new T.TorusGeometry(.46,.045,10,48),sv(0xffd23e),0,0,0,PI/2);
const nC=navrh();nC.g.position.set(-1.8,1.3,-1.4);nC.g.scale.setScalar(.6);C.add(nC.g);
// ---------- 3: za, proti, zdržiavam sa ----------
const D=sien({bg:['#06302f','#0f5a58','#2a8a78'],kon:0x86ffe0}),kD=kam();
const TRI=[[0,'ZA','#1f9a55',.85,2.55,ZE],[1,'PROTI','#d0362a',1.1,3.2,CE],[3,'ZDRŽIAVAM SA','#f0b020',1.6,2.6,OR]].map(([n,s,bg,w,y,c],i)=>{const x=(i-1)*1.35,p=obcan(n);p.g.position.set(x,.06,0);p.g.scale.setScalar(1.05);D.add(p.g);
 kus(D,va(.52,.58,.12,40),lesk(c),x,.04,0);stojan(D,x+.3,.55,.95);const b=bublina(s,w,bg,i===2?'#2a1a00':'#ffffff',i===2?70:110);b.position.set(x-(i===2?.2:0),y,.3);D.add(b);const v=vlny(D,x+.3,1.1,.62,0xffffff);return{p,b,v,x,y}});
const nD=navrh();nD.g.position.set(-.68,0,1.05);nD.g.scale.setScalar(.45);D.add(nD.g);
// ---------- 4: iná odpoveď ----------
const E=sien({bg:['#1e0f40','#3c2478','#6a48b0'],kon:0xc0a0ff}),kE=kam();
const pE=obcan(4);pE.g.position.set(-1.2,.02,.2);pE.g.scale.setScalar(1.12);pE.g.rotation.y=.35;E.add(pE.g);stojan(E,-.7,.75,1.0);
const moz=bublina('MOŽNO',1.3,'#ffffff','#1c2c55',110);moz.position.set(-1.15,3.0,.3);E.add(moz);
const box=skup(E,1.05,0,.1);kus(box,kv(1.55,1.15,.85,.08),lesk(OR),0,.6,0);kus(box,kv(1.66,.12,.95,.04),lesk(0xc48e1f),0,1.22,0);kus(box,kv(.95,.02,.14,.008),mat(0x2a1a00),0,1.29,.05);napis(box,'ZDRŽAL SA',0,.6,.436,1.4,{v:88,f:'#2a1a00',bg:'#fff3c8',pomer:3.4});
[['ZA',ZE,.55],['PROTI',CE,1.55]].forEach(([s,c,x])=>{const g=skup(E,x,0,-1.5);kus(g,kv(.82,.6,.5,.06),mat(c,{roughness:.8}),0,.3,0);napis(g,s,0,.32,.256,.72,{v:120,f:'#fff',pomer:2.6})});
const bod=[...Array(14)].map((_,i)=>{const u=i/13,e=kus(E,gu(.05,10),sv(0xffd23e),mix(-.42,1.0,u),2.95+.45*Math.sin(u*PI)-1.0*u*u,.3);e.castShadow=false;return e});
const hrot=kus(E,new T.ConeGeometry(.15,.3,20),sv(0xffd23e),1.04,1.78,.3,PI);
const zet=skup(E);const zb=napis(zet,'MOŽNO',0,0,0,.75,{v:130,f:'#1c2c55',bg:'#ffffff',pomer:3});
const plus=skup(E,1.05,1.95,.55);napis(plus,'+1',0,0,0,.66,{v:200,f:'#2a1a00',bg:'#ffd23e',pomer:2});
const nE=navrh();nE.g.position.set(.0,0,.95);nE.g.scale.setScalar(.58);E.add(nE.g);
// ---------- 5: pozvanie ----------
const F=chodba({preklad:false}),kF=kam(),nF=navrh(),LF=[obcan(0),obcan(1),obcan(2)];nF.g.scale.setScalar(1.15);F.add(nF.g);[[-1.6,.2],[1.6,.2],[-2.1,-1.2]].forEach(([x,z],i)=>{LF[i].g.position.set(x,0,z);LF[i].g.rotation.y=-x*.14;F.add(LF[i].g)});
film('fakticka',[
{kres:(t,d)=>{const nah=os(t,2.0,2.6),stl=t>.45&&t<2.2;TL.forEach((b,j)=>b.zap(j===0?(stl?1:0):0));
 pA.z(.6,t,1);pA.h.rotation.set(t<2?.18:0,mix(-.1,.45,nah),0);const tuk=Math.sin(clamp((t-.3)/.5)*PI);poza(pA,[.3,.2,.3],t<2?[.95+.25*tuk,.1,.35-.2*tuk]:[mix(.95,.6,nah),mix(.1,.9,nah),.9]);
 const hor=pruz(t,1.9,.5);stA.position.y=mix(-2.6,0,hor);znej(vA,t,t>2.45);vA.forEach(e=>e.position.y=2.16+stA.position.y);
 nA.z(t);nA.g.position.set(1.08,1.08+.06*Math.abs(Math.sin(t*4)),1.7);nA.g.rotation.y=-.4;poza(nA,[.5,.8],[.5,1.4+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kA,[mix(-.9,.6,u),4.3,mix(15,13.8,u)],[0,1.55,0],-190);return[A.s,kA]},text:t=>{titul(t+1,['Hlasovať sa dá','aj nahlas'],440,108);riadok('väčšinou sa hlasuje tlačidlom',64,690,48,'#ffd76a',700,os(t,.4,.7));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const kol=Math.floor(clamp((t-2.5)/1.6)*30+1e-6);ZN.forEach((g,i)=>{g.visible=i<kol;g.scale.setScalar(k0(pruz(t,2.5+i*1.6/30,.3)));g.position.y=B.p[PAT[i]][1]+1.22+.07*Math.sin(t*4+i*.7)});
 B.zap(()=>0); // svieti len 30 značiek nad hlavami, lampičky by počet zdvojili
 nB.z(t);nB.g.position.y=.12*Math.abs(Math.sin(t*4));poza(nB,[.5,.9],[.5,2.0+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kB,[mix(-2.5,2.5,u),mix(35,37,u),mix(33,31,u)],[0,.6,-4.3],-200);return[B.s,kB]},text:t=>{if(t<2.2){titul(t,['Hlasovanie','podľa mien'],440,108);riadok('poslanci sa vyjadrujú nahlas',64,690,48,'#ffd76a',700,os(t,.8,1.1))}else{titul(t-2.2,['Navrhne ho','pätina prítomných'],440,96);riadok('tu 30 zo 150',64,690,66,'#ffd23e',700,os(t,3.3,3.6))}zdroj(Z)}},
{veta:2,kres:(t,d)=>{let n=0;RAD.forEach((r,i)=>{const a=.3+i*.68,h=os(t,a,a+.3),dnu=os(t,a+.75,a+1.0)*(i<3?1:0),st=h*(1-dnu);if(t>a+.15)n=i+1;const p=r.p;p.z(i<n?1:.1,t,i);p.nohy.forEach(q=>q.rotation.x=-1.35*(1-st));p.g.position.set(r.x,mix(-.08,.18,st),.75+.3*st);p.h.rotation.set(0,.15*Math.sin(t*2+i),0);poza(p,[.5*(1-st)+.15,.15,.4*(1-st)],[.5*(1-st)+.15,.15+.5*st,.4*(1-st)+1.4*st]);r.s.material.opacity=.55*st});
 zozT(n);const c=RAD[Math.max(0,n-1)];kruh.visible=n>0;kruh.position.set(c.x,.06,.95);kruh.scale.setScalar(1+.07*Math.sin(t*7));
 pr.z(1,t,2);pr.h.rotation.y=(c.x+.55)*.22;poza(pr,[.5,.2,.6],[1.25+.1*Math.sin(t*6),.35,.3]);
 nC.z(t);nC.g.rotation.y=.35;poza(nC,[.5,.9],[.5,1.1+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kC,[mix(-1,.9,u),mix(5.9,5.5,u),mix(14.4,13.6,u)],[0,1.7,0],-185);return[C,kC]},text:t=>{titul(t,['Vyzýva ich','po jednom'],440,112);zdroj(Z)}},
{veta:3,kres:(t,d)=>{TRI.forEach((r,i)=>{const a=.25+i*.9,hov=t>a&&t<a+.95,p=r.p;p.z(1,t,i);p.h.rotation.set(hov?.06*Math.sin(t*14):0,-r.x*.08,0);const h=os(t,a,a+.25);poza(p,[.2,.2],[mix(.2,.9,h),mix(.2,.45,h),mix(0,1.3,h)]);r.b.scale.setScalar(k0(pruz(t,a,.35))*(hov?1+.04*Math.sin(t*12):1));r.b.position.y=r.y+.03*Math.sin(t*3+i);znej(r.v,t,hov)});
 nD.z(t);nD.g.position.y=.05*Math.abs(Math.sin(t*4));nD.g.rotation.y=.2*Math.sin(t*1.5);poza(nD,[.5,.8],[.5,1.0+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kD,[mix(.9,-.7,u),3.2,mix(13.8,13.1,u)],[0,1.7,0],-185);return[D,kD]},text:t=>{titul(t,['Za, proti,','zdržiavam sa'],440,104);riadok('každý to povie nahlas',64,690,54,'#7ff0d0',700,os(t,.6,.9));zdroj(Z)}},
{veta:4,kres:(t,d)=>{pE.z(t<1.6?.1:0,t,4);pE.h.rotation.set(0,.1*Math.sin(t*2),t<1.5?.14*Math.sin(t*4):.08);const krc=os(t,.1,.5);poza(pE,[mix(.2,.6,krc),mix(.2,.75,krc),1.2*krc],[mix(.2,.6,krc),mix(.2,.75,krc),1.2*krc]);
 moz.scale.setScalar(k0(pruz(t,.2,.35)));bod.forEach((e,i)=>e.visible=t>.8+i*.045);hrot.visible=t>1.45;
 const let_=os(t,1.3,2.2);zet.visible=t>1.3&&t<2.25;zet.position.set(mix(-1.0,1.05,let_),2.75+.65*Math.sin(let_*PI)-1.5*let_*let_,.6);zet.scale.setScalar(1-.45*os(t,2,2.25));zet.rotation.z=-.5*let_;
 const dopad=Math.sin(clamp((t-2.2)/.4)*PI);box.scale.set(1+.08*dopad,1-.1*dopad,1);plus.visible=t>2.3;plus.scale.setScalar(k0(pruz(t,2.3,.35)));plus.position.y=1.9+.08*Math.sin(t*4);
 nE.z(t);nE.g.position.y=.06*Math.abs(Math.sin(t*4.4));nE.g.rotation.y=-.2;poza(nE,[.4,.6],[.3,mix(.6,2.1,os(t,2.2,2.6))+.15*Math.sin(t*5)]);
 const u=t/d;pohlad(kE,[mix(-.8,.7,u),3.2,mix(13.6,12.9,u)],[0,1.7,0],-185);return[E,kE]},text:t=>{titul(t,['Povie niečo iné?','Akoby sa zdržal.'],440,96);zdroj(Z)}},
{veta:5,kres:(t,d)=>{nF.z(t);nF.g.position.set(0,.18*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3)),.9);nF.g.rotation.y=.13*Math.sin(t*1.7);poza(nF,[.3,.4],[.3,2.8+.15*Math.sin(t*8),.15]);LF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.25*Math.sin(t*8+i);poza(p,i%2?[.3,.3]:[.3,2.4+w,.1],i%2?[.3,2.4+w,.1]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-1,u),2.7,mix(13,12.2,u)],[0,1.6,0],-110);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
