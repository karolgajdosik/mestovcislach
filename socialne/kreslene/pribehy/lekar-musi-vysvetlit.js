import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,presypky,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 576/2004 Z. z., § 6',ZE=0x17a377,
ja=(o={})=>clovek({tr:0x5b8def,no:0x2b3550,typ:'strapate',vl:0x6b3a1c,...o}),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,-.3,0))},
/** Ambulancia: podlaha, stena, okno s nočnou oblohou. */
amb=({stena=0x2f8f88,ox,oy=2.8,...o}={})=>{const s=izba({bg:['#0b2a30','#1f6660','#8fd0ba'],am:.32,si:1.8,hi:.48,R0:7,kon:0x9ff0d8,...o});kus(s,new T.BoxGeometry(24,.1,24),mat(0x93b0a6,{roughness:.5}),0,-.05,3).castShadow=false;kus(s,new T.BoxGeometry(24,9,.2),mat(stena,{roughness:.95}),0,4.5,-2.4);
 if(ox!==undefined){const g=new T.Group(),r=mat(0xf4f1ea);kus(g,kv(1.35,1.5,.1,.04),r);kus(g,new T.PlaneGeometry(1.15,1.3),sv(0x12305c),0,0,.056);kus(g,gu(.13),sv(0xfff1c4),.27,.33,.06,0,0,0,[1,1,.2]);for(let i=0;i<10;i++)kus(g,gu(.015,6),sv(0xffffff),-.5+R(i),-.55+1.1*R(i+20),.065);for(let i=0;i<4;i++)kus(g,kv(.2,.25+.2*R(i),.01,.004),mat(0x0a1a30),-.42+i*.28,-.55+.12,.066);kus(g,kv(.05,1.3,.04,.01),r,0,0,.08);kus(g,kv(1.15,.05,.04,.01),r,0,0,.08);g.position.set(ox,oy,-2.27);s.add(g)}return s},
stol=(s,w,x,y,z,d=1)=>{const dr=mat(0xc08a52,{roughness:.5});kus(s,kv(w,.1,d,.04),dr,x,y-.05,z);for(const a of[-1,1])for(const b of[-1,1])kus(s,va(.05,.04,y-.1,10),dr,x+a*(w/2-.14),(y-.1)/2,z+b*(d/2-.14))},
/** Väčšie, prekvapené oči. */
oci=(p,k)=>p.h.children.forEach(o=>{if(o.isGroup&&Math.abs(o.position.z-.268)<.001)o.scale.setScalar(k)});
// A: lekárka podáva dosku so súhlasom
const A=amb({ox:0,oy:2.6}),kA=kam(),lA=lekarka(),pA=ja(),doska=new T.Group(),otaznik=napis(A,'?',.9,2.7,.2,.6,{v:430,pomer:1,f:'#ffd23e'});
{stol(A,2.3,0,.86,.55,.75);kus(doska,kv(.66,.84,.035,.02),mat(0x8a5f3a));kus(doska,kv(.58,.72,.012,.006),mat(0xfffdf4),0,-.03,.024);kus(doska,kv(.24,.09,.07,.02),lesk(0xc9d2dc),0,.4,.03);napis(doska,'SÚHLAS',0,.2,.033,.54,{v:120,f:'#0b3a2c',pomer:3.6,sv:false});for(let i=0;i<3;i++)kus(doska,kv(.44-.1*(i%2),.022,.006,.002),mat(0x9aa8b4),0,.03-i*.09,.032);kus(doska,kv(.4,.012,.006,.002),mat(0x35505e),0,-.28,.032);A.add(doska);
 kus(A,va(.1,.08,.18,20),lesk(0xf2a32c),-.85,.95,.55)}
const pero=new T.Group();{kus(pero,va(.03,.03,.42,14),lesk(0x2f6fd6),0,0,0);kus(pero,va(.03,.005,.09,14),lesk(0xf0bf45),0,-.255,0);A.add(pero)}
lA.g.position.set(-.98,0,-.05);lA.g.scale.setScalar(1.14);lA.g.rotation.y=.6;pA.g.position.set(1.0,0,-.05);pA.g.scale.setScalar(1.14);pA.g.rotation.y=-.55;A.add(lA.g,pA.g);
// B: tabuľa s kolenom
const B=amb(),kB=kam(),lB=lekarka(),pB=ja(),ukaz=new T.Group();
{const t=kan(640,800,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,640,800);q.lineJoin='round';q.lineWidth=12;q.strokeStyle='#35505e';q.fillStyle='#f3e6c8';const tvar=f=>{q.beginPath();f();q.closePath();q.fill();q.stroke()};
 tvar(()=>{q.moveTo(240,60);q.lineTo(380,60);q.lineTo(372,260);q.bezierCurveTo(470,300,450,390,370,385);q.quadraticCurveTo(320,350,270,385);q.bezierCurveTo(180,390,170,300,250,260)});
 tvar(()=>{q.moveTo(200,450);q.quadraticCurveTo(320,410,440,450);q.bezierCurveTo(445,510,385,520,370,560);q.lineTo(362,750);q.lineTo(268,750);q.lineTo(260,560);q.bezierCurveTo(240,520,190,510,200,450)});
 tvar(()=>{q.moveTo(465,520);q.lineTo(505,530);q.lineTo(492,750);q.lineTo(462,750)});
 q.fillStyle='#8fd8e8';q.beginPath();q.ellipse(320,417,105,22,0,0,7);q.fill();q.fillStyle='#f3e6c8';q.beginPath();q.ellipse(160,385,52,68,0,0,7);q.fill();q.stroke()});t.anisotropy=8;
 kus(B,kv(2.05,2.5,.1,.06),mat(0x35506a),-.45,2.0,-.9);kus(B,new T.PlaneGeometry(1.88,2.34),new T.MeshBasicMaterial({map:t,color:0xdfe6e2,toneMapped:false}),-.45,2.0,-.845);
 kus(ukaz,va(.018,.028,1,10),mat(0x8a5f3a),0,.5,0);kus(ukaz,gu(.05,12),lesk(0xe8433f),0,1,0);B.add(ukaz)}
const ruzok=new T.Mesh(new T.TorusGeometry(.27,.03,10,40),sv(0x17d695));ruzok.position.set(-.45,1.93,-.8);B.add(ruzok);
lB.g.position.set(.95,0,-.35);lB.g.scale.setScalar(1.12);lB.g.rotation.y=-.45;pB.g.position.set(-.65,0,1.15);pB.g.scale.setScalar(.78);pB.g.rotation.y=2.6;B.add(lB.g,pB.g);
// C: tri karty na stene
const C=amb({stena:0x226a66}),kC=kam(),lC=lekarka(),
karta=(y,nadpis,farba,ikona)=>{const g=new T.Group();kus(g,kv(2.3,.74,.1,.12),mat(0xfffdf6,{roughness:.55}));kus(g,kv(.66,.62,.04,.1),lesk(farba),-.75,0,.055);const i=new T.Group();ikona(i);i.position.set(-.75,0,.09);g.add(i);nadpis.forEach((r,j,o)=>napis(g,r,.36,(o.length-1)*.15-j*.3,.056,1.42,{v:92,f:'#10232c',pomer:4.4,sv:false}));g.position.set(-.55,y,-.5);g.traverse(o=>{o.castShadow=false});C.add(g);return g},
K=[karta(2.95,['RIZIKÁ'],0xf2a32c,g=>{const s=new T.Shape([[-.24,-.19],[.24,-.19],[0,.23]].map(p=>new T.Vector2(...p)));kus(g,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),mat(0xfffdf4));kus(g,kv(.045,.17,.03,.015),mat(0x2a1800),0,0,.03);kus(g,gu(.028,10),mat(0x2a1800),0,-.135,.03)}),
 karta(2.08,['MOŽNOSTI'],0x2f8fd8,g=>{const b=mat(0xffffff);kus(g,kv(.05,.48,.03,.015),b);for(const[y,s]of[[.13,1],[-.04,-1]]){kus(g,kv(.26,.12,.035,.015),b,s*.11,y,.01);kus(g,new T.ConeGeometry(.085,.09,4),b,s*.27,y,.01,0,0,-s*PI/2,[1,1,.3])}}),
 karta(1.21,['KEĎ','ODMIETNEŠ'],0xd8332f,g=>{kus(g,va(.25,.25,.03,8),mat(0xffffff),0,0,0,PI/2,PI/8);kus(g,va(.21,.21,.04,8),mat(0xd8332f),0,0,.005,PI/2,PI/8);napis(g,'STOP',0,0,.03,.36,{v:190,pomer:2})})];
lC.g.position.set(1.32,0,-.1);lC.g.scale.setScalar(1.1);lC.g.rotation.y=-.45;C.add(lC.g);
// D: kreslo, presýpacie hodiny a čaj
const D=amb({ox:.25,oy:2.55}),kD=kam(),pD=ja(),lD=lekarka(),hod=presypky(),para=[];
{const k=mat(0x7a5fc0,{roughness:.9}),k2=mat(0x66509f,{roughness:.9});kus(D,kv(1.2,.34,.85,.14),k,-.85,.35,-.2);kus(D,kv(1.2,1.5,.28,.14),k2,-.85,1.05,-.72);for(const x of[-1.5,-.2])kus(D,kv(.24,.62,.95,.11),k2,x,.56,-.2);
 stol(D,1.0,.5,.9,.55,.7);hod.g.position.set(.38,.9,.5);hod.g.scale.setScalar(.42);D.add(hod.g);kus(D,va(.13,.1,.2,24),lesk(0xf4f1ea),.8,1.0,.65);kus(D,new T.TorusGeometry(.065,.02,8,20,PI*1.3),lesk(0xf4f1ea),.93,1.0,.65,0,0,-PI*.65);kus(D,va(.115,.115,.01,24),mat(0xa8632a),.8,1.096,.65);
 for(let i=0;i<9;i++){const e=svit(D,0xeafff8,.8,1.2,.65,.2,.4);para.push(e)}}
pD.g.position.set(-.85,-.13,-.3);pD.g.scale.setScalar(1.14);pD.nohy.forEach(n=>n.rotation.x=-1.45);lD.g.position.set(1.15,0,-.45);lD.g.scale.setScalar(1.14);lD.g.rotation.y=-.55;D.add(pD.g,lD.g);
// E: tri tlačidlá
const E=amb({stena:0x1f5c68}),kE=kam(),pE=ja(),
tlac=(y,nadpis,farba)=>{const g=new T.Group(),telo=new T.Group(),m=new T.MeshStandardMaterial({color:farba,roughness:.35,emissive:farba,emissiveIntensity:0});kus(g,kv(2.15,.78,.14,.3),mat(0x14303a),0,0,-.08);kus(telo,kv(2.0,.64,.18,.26),m);napis(telo,nadpis,0,0,.096,1.8,{v:128,pomer:3.4});g.add(telo);g.position.set(-.62,y,-.3);g.traverse(o=>{o.castShadow=false});E.add(g);return{g,telo,m,z:svit(E,farba,-.62,y,0,3,0)}},
TL=[tlac(2.95,'ÁNO',0x17a377),tlac(2.05,'NIE',0xd8433f),tlac(1.15,'ODVOLAŤ',0xe09a1c)];
pE.g.position.set(1.3,0,.15);pE.g.scale.setScalar(1.12);pE.g.rotation.y=-.5;E.add(pE.g);
// F: záver v ambulancii s oknom
const F=amb({ox:.1,oy:2.45}),kF=kam(),dF=kapsula(),lF=lekarka();
{kus(F,kv(.8,.9,.25,.05),mat(0xf6faf8),1.35,2.6,-2.2);kriz(F,1.35,2.6,-2.04,.36);kus(F,va(.2,.24,.4,24),lesk(0xc98a4a),-1.45,.2,-1.4);for(let i=0;i<7;i++)kus(F,gu(.2,12),mat(0x3f9a54,{roughness:.9}),-1.45+.22*Math.sin(i*2.4),.55+.12*i,-1.4+.15*Math.cos(i*2.4))}
lF.g.position.set(-.68,0,-.1);lF.g.scale.setScalar(1.22);lF.g.rotation.y=.2;dF.g.position.set(.7,0,.5);dF.g.scale.setScalar(1.02);dF.g.rotation.y=-.2;F.add(lF.g,dF.g);
film('doplatky',[
{kres:(t,d)=>{const k=os(t,0,1.1);lA.z(1,t,0);lA.h.rotation.set(.05,.1,.04*Math.sin(t*2.4));poza(lA,[.8,.25,1.1],[mix(.5,1.15,k),mix(.3,-.1,k),mix(1.0,.35,k)]);const h=ruk(lA,1);doska.position.set(h.x+.24,h.y+.16,h.z+.12);doska.rotation.set(-.12,-.1,.04*Math.sin(t*3));const l=ruk(lA,0);pero.position.set(l.x+.02,l.y+.1,l.z+.08);pero.rotation.z=-.3;
 const w=os(t,.8,1.1);pA.z(t<.9?0:-.95,t,1);oci(pA,1+.3*w);pA.h.rotation.set(-.06*w,-.15,.06*Math.sin(t*2));poza(pA,[.2,.3],[mix(.2,.9,w),mix(.2,.4,w),mix(.2,1.7,w)]);
 otaznik.scale.setScalar(Math.max(.001,pruz(t,1.4,.45)));otaznik.position.y=2.85+.08*Math.sin(t*3);otaznik.rotation.z=.15*Math.sin(t*2.2);
 const u=t/d;pohlad(kA,[mix(-.5,.4,u),2.5,mix(11,10.2,u)],[0,1.65,0],-140);return[A,kA]},text:t=>titul(t+1,['Vieš, čo','podpisuješ?'],440,108)},
{veta:1,kres:(t,d)=>{lB.z(1,t,0);lB.h.rotation.set(.04,-.05,.04*Math.sin(t*2.5));// ukazovadlo v ruke bližšej k tabuli
 poza(lB,[.95,.25,.5],[.25,.2]);const r=ruk(lB,0),cie=new T.Vector3(-.45+.2*Math.sin(t*2.6),1.93+.22*Math.sin(t*1.9+1),-.78),dir=cie.sub(r);ukaz.position.copy(r);ukaz.scale.set(1,dir.length(),1);ukaz.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
 ruzok.scale.setScalar(pruz(t,.5,.4)*(1+.08*Math.sin(t*6))+.001);pB.z(1,t,1);pB.h.rotation.set(.13*Math.max(0,Math.sin(t*6.5))*os(t,.9,1.2),0,0);
 const u=t/d;pohlad(kB,[mix(.5,-.3,u),2.7,mix(11,10.2,u)],[0,1.7,0],-140);return[B,kB]},text:t=>{titul(t,['čo a prečo'],440,108);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const kedy=[.8,1.9,3.3];K.forEach((g,i)=>{const k=pruz(t,kedy[i],.4);g.visible=t>kedy[i];g.scale.setScalar(Math.max(.001,k));g.rotation.z=.015*Math.sin(t*2+i*2)});const i=t<kedy[1]?0:t<kedy[2]?1:2;lC.z(1,t,0);lC.h.rotation.set(0,-.1,.05*Math.sin(t*2.3));poza(lC,[[.3,1.8,.3],[.35,1.35,.3],[.4,.8,.6]][i],[.2,.25,.3]);
 const u=t/d;pohlad(kC,[mix(-.45,.35,u),2.4,mix(11.2,10.5,u)],[0,1.85,0],-90);return[C,kC]},text:t=>titul(t,['povie ti aj'],440,100)},
{veta:3,kres:(t,d)=>{hod.sy(clamp(.12+t/d*.78));para.forEach((e,i)=>{const u=(t*.45+i/9)%1;e.position.set(.8+.09*Math.sin(u*7+i),1.15+u*.75,.65);e.scale.setScalar(.14+.22*u);e.material.opacity=.45*Math.sin(PI*u)});
 pD.z(.7,t*.7,1);pD.h.rotation.set(.1+.05*Math.sin(t*1.5),.25+.15*Math.sin(t*.9),.08*Math.sin(t*1.2));poza(pD,[.5,.1,.9],[.5,.1,.9]);lD.z(1,t,0);lD.h.rotation.set(.03,-.1,.05*Math.sin(t*1.4));poza(lD,[.35,-.15,1.1],[.35,-.15,1.1]);
 const u=t/d;pohlad(kD,[mix(.6,-.4,u),2.8,mix(11,10.2,u)],[0,1.5,0],-150);return[D,kD]},text:t=>{titul(t,['bez nátlaku','a s časom'],440,108);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const kedy=[.8,1.2,1.75],i=t<kedy[0]?-1:t<kedy[1]?0:t<kedy[2]?1:2;TL.forEach((b,j)=>{const on=j===i,k=on?os(t,kedy[j],kedy[j]+.15):0;b.g.scale.setScalar(.9*pruz(t+.35,j*.08,.35)*(1+.09*k)+.001);b.m.emissiveIntensity=.22*k;b.m.color.set([0x17a377,0xd8433f,0xe09a1c][j]).multiplyScalar(on||i<0?1:.45);b.z.material.opacity=.35*k;b.telo.position.z=-.05*os(t,kedy[j],kedy[j]+.08)*(1-os(t,kedy[j]+.08,kedy[j]+.3))});
 pE.z(1,t,0);pE.h.rotation.set([.0,-.15,.0,.15][i+1],-.25,.04*Math.sin(t*3));poza(pE,[[.2,.4,.3],[.2,1.7,.5],[.2,1.3,.6],[.2,.85,.8]][i+1],[.2,.2]);
 const u=t/d;pohlad(kE,[mix(-.4,.4,u),2.4,mix(11,10.4,u)],[0,1.85,0],-90);return[E,kE]},text:t=>titul(t,['súhlas','je tvoj'],440,100)},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));poza(dF,[.3,.5],[.3,2.85+.2*Math.sin(t*8),.1]);lF.z(1,t,1);lF.h.rotation.z=.06*Math.sin(t*2.6);poza(lF,[.25,.2],[.3,2.5+.3*Math.sin(t*7),.25]);
 const u=t/d;pohlad(kF,[mix(-.7,.7,u),2.7,mix(11.4,10.6,u)],[0,1.5,0],-30);return[F,kF]},text:t=>{titul(t,['Kto je tvoj','lekár?'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
