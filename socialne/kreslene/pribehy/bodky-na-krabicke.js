import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,poza,izba,okno,kam,pohlad,napis,riadok,titul,zdroj,adresa,film,kresli}from'stavebnica';
import{kapsula}from'../svet-doplatky.js';
const ZE=0x17a377,Z='Zdroj: zákon č. 362/2011 Z. z.',
/* Braillovo písmo: body 1,2,3 sú v ľavom stĺpci zhora nadol, 4,5,6 v pravom. */
BR={L:[1,2,3],I:[2,4],E:[1,5],K:[1,3],A:[1],B:[1,2],' ':[]},
miesto=(n,dx,dy)=>[(n>3?.5:-.5)*dx,(1-(n-1)%3)*dy],
/** Vypuklé bodky slova so stredom v (x,y) na ploche z; vracia zoznam bodiek. */
braille=(g,slovo,x,y,z,{p=.44,d=.17,r=.06,c=0xf4f6f4}={})=>{const o=[];[...slovo].forEach((ch,i)=>{if(!BR[ch])throw new Error('chýba znak '+ch);for(const n of BR[ch]){const[a,b]=miesto(n,d,d),e=kus(g,gu(r,20),new T.MeshStandardMaterial({color:c,roughness:.38,emissive:0x3df5b0,emissiveIntensity:0}),x+(i-(slovo.length-1)/2)*p+a,y+b,z,0,0,0,[1,1,.78]);e.userData={i,n};o.push(e)}});return o},
ziar=(o,k)=>o.material.emissiveIntensity=k,
/** Biela škatuľka bez názvu: zelený pás, krížik, bodky na prednej stene. */
krabica=(w,h,d,slovo,b={})=>{const g=new T.Group();kus(g,kv(w,h,d,h*.05),mat(0xdfe3e0,{roughness:.6}),0,0,0);kus(g,kv(w*1.006,h*.2,d*1.012,h*.03),lesk(ZE),0,-h*.34,0);
 for(const[a,c]of[[.2,.065],[.065,.2]])kus(g,kv(a*h,c*h,.02,h*.015),lesk(ZE),-w*.41,h*.3,d/2);for(let i=0;i<2;i++)kus(g,kv(w*(.3-.08*i),h*.035,.01,.003),mat(0x9fabb2),w*.3+w*.04*i,h*(.33-.09*i),d/2+.001);
 const dots=braille(g,slovo,0,-h*.02,d/2+.004,b);return{g,dots}},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.5}),0,-.05,3).castShadow=false},
stena=(s,c,z=-2)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
ruk=(p,i,y=-.3)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,y,0))},
/** Nevidiaci človek: tmavé okuliare, sedí. */
citatel=()=>{const p=clovek({tr:0x7a5ac8,typ:'kratke',vl:0x5a4a44,no:0x2f3f5a}),m=new T.MeshPhysicalMaterial({color:0x0c1118,roughness:.12,clearcoat:1,envMapIntensity:1.2}),r=lesk(0x2b3038);
 for(const s of[-1,1]){kus(p.h,gu(.115),m,s*.125,.035,.37,0,s*.12,0,[1.05,.9,.2]);kus(p.h,new T.TorusGeometry(.115,.012,8,32),r,s*.125,.035,.375,0,s*.12,0,[1.05,.9,1]);kus(p.h,ka(.009,.33),r,s*.285,.06,.2,PI/2,0,0)}kus(p.h,ka(.01,.05),r,0,.06,.385,0,0,PI/2);
 p.g.scale.setScalar(1.35);p.nohy.forEach(n=>n.rotation.x=-1.05);return p},
tyc=(g,a,b,r,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),e=kus(g,va(r,r,v.length(),14),m,0,0,0);e.position.copy(A).addScaledVector(v,.5);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return e},
/** Stôl, stolička a biela palica opretá o stôl. */
kutik=(s,h)=>{const d=mat(0xc98a52,{roughness:.6}),n=mat(0x5a3a28);kus(s,kv(2.3,.1,.9,.035),d,0,h-.05,.5);for(const x of[-1,1])for(const z of[.16,.86])kus(s,va(.045,.045,h-.1,10),n,x,(h-.1)/2,z);
 kus(s,kv(.9,.1,.7,.04),mat(0x3a7a74),0,.75,-.4);kus(s,kv(.95,.9,.1,.05),mat(0x3a7a74),0,1.25,-.72);for(const x of[-.38,.38])for(const z of[-.66,-.14])kus(s,va(.035,.035,.72,8),n,x,.36,z);
 const bi=lesk(0xf8f8f8);tyc(s,[1.52,.03,.62],[1.14,1.5,.45],.028,bi);tyc(s,[1.52,.03,.62],[1.46,.26,.59],.031,lesk(0xd8333a));tyc(s,[1.19,1.31,.47],[1.14,1.5,.45],.042,mat(0x222a32));kus(s,gu(.045),mat(0x222a32),1.52,.04,.62)},
domov={bg:['#1a1d46','#3c4a72','#8a7a80'],si:2,am:.36,hi:.6,R0:5,hem:[0xfff0dc,0x3a3040],kon:0x8fa8ff};
// A: obrovská škatuľka, šikmé svetlo, prst a Dopi
const A=izba({bg:['#08222a','#14504e','#3f8a76'],si:2.7,am:.2,hi:.36,R0:4.5,sl:[-7,3.2,3],kon:0x6fffd0}),kA=kam(),bA=krabica(2.7,1.5,.8,'LIEK',{p:.46,d:.18,r:.066}),dA=kapsula(),ruka_=new T.Group();
A.children.forEach(o=>{if(o.isDirectionalLight&&o.castShadow){o.shadow.normalBias=.006;o.shadow.radius=2}});
podlaha(A,0x6fa89a);stena(A,0x17605a,-2.4);kus(A,va(1.75,1.85,.72,56),mat(0x2a8a72,{roughness:.6}),0,.36,-.1);kus(A,va(1.82,1.82,.08,56),mat(0xd9a867),0,.76,-.1);
bA.g.position.set(0,1.56,0);A.add(bA.g);
{const k=mat(0xf0b98f,{roughness:.55}),dl=(r,l,x,y,z,rz=0)=>kus(ruka_,ka(r,l),k,x,y,z,0,0,rz);dl(.075,.42,0,-.285,0);kus(ruka_,gu(.068,16),lesk(0xffd9c4),0,-.07,.038,0,0,0,[.7,1,.45]);kus(ruka_,kv(.4,.34,.19,.09),k,.11,-.66,0);
 for(let i=0;i<3;i++)dl(.068,.1,.13+i*.09,-.51-i*.04,-.02,-.1*i);dl(.075,.18,-.12,-.66,.02,-.6);kus(ruka_,va(.17,.19,.2,24),k,.11,-.9,0);kus(ruka_,va(.23,.27,2,24),mat(0x3f8fe0,{roughness:.9}),.11,-1.96,0);kus(ruka_,new T.TorusGeometry(.23,.05,10,30),mat(0x2f6fb8),.11,-.97,0,PI/2);ruka_.rotation.order='ZXY';ruka_.rotation.set(-.55,0,.95);A.add(ruka_)}
dA.g.position.set(-.74,0,1.95);dA.g.scale.setScalar(.72);dA.g.rotation.y=.55;A.add(dA.g);
// B: čítanie prstami
const B=izba(domov),kB=kam(),pB=citatel(),kniha=new T.Group(),DB=[],ZB=svit(B,0x3df5b0,0,0,0,.5,.35);
podlaha(B,0x8a6a62);stena(B,0x3a4a78);okno(B,-1.3,2.9,-1.84,0,1.0);kus(B,va(.16,.26,.3,24),sv(0xffd9a0),1.35,2.85,-1.7);svit(B,0xffc06a,1.35,2.85,-1.5,2.6,.5);
pB.g.position.set(0,0,-.25);B.add(pB.g);
{const zak=[.45,.08,1.0];poza(pB,zak,zak);const h=ruk(pB,1),u=.42;kniha.rotation.x=u;kniha.position.set(0,h.y-.135+(h.z-.45)*Math.tan(u),.45);
 kus(kniha,kv(1.56,.05,.74,.02),mat(0x2a5a8a),0,-.035,0);for(const s of[-1,1]){kus(kniha,kv(.72,.04,.68,.015),mat(0xfff6e4,{roughness:.85}),s*.37,.0,0);for(let j=0;j<4;j++){const g=new T.Group();g.rotation.x=-PI/2;g.position.set(s*.37,.022,-.21+j*.14);kniha.add(g);DB.push(...braille(g,'LIEK',0,0,0,{p:.135,d:.038,r:.017,c:0xb8a888}).map(e=>({e,x:s*.37+e.position.x,z:-.21+j*.14})))}}B.add(kniha);kutik(B,kniha.position.y-.2);
 kus(B,kv(.5,.14,.4,.03),mat(0x5a3a28),0,kniha.position.y-.13,.45)}
// C: štyri bunky L, I, E, K
const C=izba({bg:['#0a1a30','#16425a','#2f7a78'],si:2.4,am:.38,hi:.6,R0:5,sl:[-6,6,4],kon:0x6fffd0}),kC=kam(),BUN=[];
stena(C,0x123848,-.6);
[...'LIEK'].forEach((ch,i)=>{const g=new T.Group();kus(g,kv(.73,1.12,.12,.08),mat(0x1d5a62,{roughness:.55}),0,0,0);const ob=kus(g,kv(.78,1.17,.08,.1),sv(0x3df5b0),0,0,-.04);
 for(let n=1;n<=6;n++){const[a,b]=miesto(n,.3,.31);kus(g,new T.TorusGeometry(.098,.008,8,32),mat(0x5f98a0),a,b,.064)}
 const D=BR[ch].map(n=>{const[a,b]=miesto(n,.3,.31);return kus(g,gu(.112,28),new T.MeshStandardMaterial({color:0xfffdf4,roughness:.3,emissive:0x3df5b0,emissiveIntensity:0}),a,b,.07,0,0,0,[1,1,.75])});
 const p=napis(g,ch,0,.88,.06,.62,{v:330,f:'#ffd23e',pomer:1.25});g.position.set((i-1.5)*.81,1.85,0);C.add(g);BUN.push({g,ob,D,p})});
// D: dve rovnaké krabičky, v ruke a na stole
const D=izba(domov),kD=kam(),pD=citatel(),K1=krabica(.7,.44,.22,'LIEK A',{p:.096,d:.038,r:.017}),K2=krabica(.7,.44,.22,'LIEK B',{p:.096,d:.038,r:.017}),ZIARA=new T.Group(),P0=[.55,.06,.95],P1=[.5,.06,1.62];
podlaha(D,0x8a6a62);stena(D,0x2f5a70);okno(D,1.3,2.9,-1.84,0,1.0);
pD.g.position.set(0,0,-.25);D.add(pD.g,K1.g,K2.g,ZIARA);
{poza(pD,P0,P0);const h=ruk(pD,1),y=h.y-.22;kutik(D,y);K2.g.position.set(-.82,y+.22,.55);K2.g.rotation.y=.2;svit(ZIARA,0x3df5b0,0,0,-.2,2.2,.6)}
// E: leták s bodkami a zvuk
const E=izba({bg:['#101a40','#24466e','#4f8a8a'],si:2.3,am:.4,hi:.6,R0:5,sl:[-6,6,5],kon:0x9fb8ff}),kE=kam(),letak=new T.Group(),PAN=[],DE=[],TLAC=[],sluch=new T.Group(),VLNY=[];
stena(E,0x1c3560,-1.4);
[-1,0,1].forEach(x=>{const p=new T.Group();kus(p,kv(.86,1.7,.04,.015),mat(0xfffaf0,{roughness:.85}),0,0,0);kus(p,kv(.7,.18,.012,.005),lesk([0x17a377,0x3aa7e8,0xf2a32c][x+1]),0,.68,.025);
 for(let j=0;j<4;j++){const y=.36-j*.29,l=kus(p,kv(.68-.16*R(j+x*9+9),.07,.01,.004),mat(0x9aa8b2),0,y,.024);l.userData=j;TLAC.push(l);braille(p,'LIEK',0,y,.024,{p:.18,d:.058,r:.025,c:0x35506a}).forEach(e=>{e.userData.j=j;DE.push(e)})}letak.add(p);PAN.push({p,x})});
letak.position.set(0,2.15,0);E.add(letak);const dE=kapsula();dE.g.position.set(-1.12,0,.75);dE.g.scale.setScalar(.72);dE.g.rotation.y=.4;E.add(dE.g);letak.traverse(o=>o.castShadow=false);
{const m=lesk(0x35e0a0),t=mat(0x12503c);kus(sluch,new T.TorusGeometry(.42,.055,14,48,PI),m,0,0,0);for(const s of[-1,1]){kus(sluch,va(.19,.19,.17,32),m,s*.42,-.05,0,0,0,PI/2);kus(sluch,va(.15,.15,.08,32),t,s*.31,-.05,0,0,0,PI/2);for(let i=0;i<3;i++){const w=kus(sluch,new T.TorusGeometry(.2+i*.17,.022,8,32,PI*.5),new T.MeshBasicMaterial({color:0x9ff0d8,transparent:true,toneMapped:false}),s*.55,-.05,0,0,0,s>0?-PI/4:PI*.75);VLNY.push({w,i})}}sluch.position.set(.38,.62,.4);E.add(sluch)}
// F: záver, Dopi na veľkej krabičke
const F=izba({bg:['#0e1438','#2a3c6a','#7a5a7a'],si:2.6,am:.34,hi:.55,R0:5,sl:[-7,5,4],kon:0x6fffd0}),kF=kam(),bF=krabica(2.7,1.05,.95,'LIEK',{p:.44,d:.17,r:.062}),dF=kapsula(),HV=[];
podlaha(F,0x4a4a6a);stena(F,0x26315c,-2.6);okno(F,-1.3,2.15,-2.44,0,1.0);bF.g.position.set(0,.54,0);F.add(bF.g);dF.g.position.set(.15,1.06,0);dF.g.scale.setScalar(.86);F.add(dF.g);
for(let i=0;i<14;i++)HV.push(svit(F,[0x3df5b0,0xffd23e,0x8fb8ff][i%3],0,0,-1,.25,.8));
film('doplatky',[
{kres:(t,d)=>{const k=os(t,-.5,.7),j=os(t,.7,d-.1),x=mix(-.78,.82,j);ruka_.position.set(mix(1.7,x,k),mix(.3,1.51,k)+.012*Math.sin(t*14)*k,mix(1.6,.4+.066*.78+.082,k));bA.dots.forEach(e=>ziar(e,k>.9?.9*Math.max(0,1-Math.abs(e.position.x-x)/.2):0));
 dA.z(t);dA.g.position.y=.05*Math.abs(Math.sin(t*3.4));poza(dA,[.2,.5],[1.0,.5,1.3+.15*Math.sin(t*4)]);
 const u=t/d;pohlad(kA,[mix(-.7,.3,u),2.55,mix(9.8,9.1,u)],[0,1.45,0],-170);return[A,kA]},text:t=>titul(t+1,['Načo sú','tieto bodky?'],440,112)},
{veta:1,kres:(t,d)=>{const s=.08+.13*Math.sin(t*2.1),zak=[.45,.08,1.0];pB.z(1,t,0);pB.h.rotation.set(.1,.08*Math.sin(t*1.3),.05*Math.sin(t*1.7));poza(pB,zak,[.45,s,1.0]);
 const h=ruk(pB,1);kniha.updateMatrixWorld(true);const l=kniha.worldToLocal(h.clone());ZB.position.copy(h);ZB.position.z+=.12;ZB.position.y-=.08;DB.forEach(({e,x,z})=>{const k=clamp(1.6-Math.hypot(x-l.x,(z-l.z)*1.2)/.17);ziar(e,.7*k);e.material.color.set(0xb8a888).lerp(new T.Color(0x0f9f6c),k)});
 const u=t/d;pohlad(kB,[mix(.9,-.5,u),mix(3.7,3.45,u),mix(8.6,7.9,u)],[0,1.6,0],-130);return[B,kB]},text:t=>{titul(t,['Braillovo písmo'],440,100);riadok('čítajú ho prstami',64,540,62,'#3df5b0',700,os(t,1.2,1.5))}},
{veta:2,kres:(t,d)=>{BUN.forEach((b,i)=>{const z=.2+i*.4,k=os(t,z,z+.25),p=pruz(t,z,.4);b.ob.visible=k>0;b.p.visible=t>z;b.p.scale.setScalar(Math.max(.001,p));b.D.forEach(e=>{ziar(e,.55*k);e.scale.setScalar(1+.18*Math.max(0,1-Math.abs(t-z-.18)/.18));e.scale.z*=.75});b.g.position.z=.16*Math.max(0,1-Math.abs(t-z-.2)/.25);b.g.position.y=1.85+.025*Math.sin(t*3+i)});
 const u=t/d;pohlad(kC,[mix(-.35,.35,u),2,mix(10.5,10.1,u)],[0,1.65,0],-175);return[C,kC]},text:t=>{titul(t,['Bodky hovoria,','ako sa liek volá'],440,88);riadok('ukážka: slovo LIEK',64,636,40,'#cfe8e0',500,os(t,.2,.5));
 const k=pruz(t,2.85,.35);if(t>2.85)kresli(540,1345,mix(1.7,1,k),q=>{q.rotate(-.09);q.globalAlpha=os(t,2.85,2.95);q.fillStyle='#0b2420e0';q.beginPath();q.roundRect(-330,-72,660,144,26);q.fill();q.strokeStyle='#3df5b0';q.lineWidth=10;q.stroke();q.fillStyle='#3df5b0';q.font='700 82px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('ZO ZÁKONA',0,5)});zdroj(Z)}},
{veta:3,kres:(t,d)=>{const k=os(t,1.05,2.0),P=P0.map((v,i)=>mix(v,P1[i],k));pD.z(1,t,0);pD.h.rotation.set(mix(.2,.1,k),mix(0,-.12,k),.04*Math.sin(t*2));poza(pD,P,P);
 const a=ruk(pD,0),b=ruk(pD,1);K1.g.position.copy(a.add(b).multiplyScalar(.5));K1.g.rotation.z=(1-k)*.015*Math.sin(t*11);K1.dots.forEach((e,i)=>{const s=(t-.15)*1.6-e.userData.i*.22;ziar(e,k>.6?1:1.4*Math.max(0,1-Math.abs(s-.3)/.3))});K2.dots.forEach(e=>ziar(e,0));
 const z=os(t,1.7,2.2);ZIARA.visible=z>0;ZIARA.position.copy(K1.g.position);ZIARA.scale.setScalar(Math.max(.001,z)*(1+.08*Math.sin(t*6)));
 const u=t/d;pohlad(kD,[mix(-.7,.3,u),2.9,mix(8.2,7.4,u)],[0,1.45,0],-150);return[D,kD]},text:t=>titul(t,['ľahšie ich','rozozná'],440,108)},
{veta:4,kres:(t,d)=>{const o=pruz(t+.15,0,.8);PAN.forEach(({p,x})=>{p.position.set(x*mix(.08,.87,o),0,x?.04+Math.abs(x)*.06:(1-o)*.14);p.rotation.y=-x*mix(1.45,.16,Math.min(1,o))});
 DE.forEach((e,i)=>{const z=1.15+(i%5)*.03+e.userData.j*.24,p=pruz(t,z,.3);e.visible=t>z;e.scale.set(p,p,.78*p);ziar(e,.8*Math.max(0,1-(t-z)*1.6))});TLAC.forEach(l=>l.visible=t<1.15+l.userData*.24);letak.position.y=2.15+.04*Math.sin(t*2.2);
 dE.z(t);dE.g.position.y=.05*Math.abs(Math.sin(t*3.4));poza(dE,[.2,.4],[.5,2.3+.15*Math.sin(t*4),.2]);const s=pruz(t,1.9,.45);sluch.visible=t>1.9;sluch.scale.setScalar(Math.max(.001,s));sluch.rotation.z=.05*Math.sin(t*3);VLNY.forEach(({w,i})=>w.material.opacity=.15+.85*Math.max(0,Math.sin(t*7-i*1.3)));
 const u=t/d;pohlad(kE,[mix(.8,-.6,u),2.3,mix(10.7,10.1,u)],[0,1.6,0],-160);return[E,kE]},text:t=>{titul(t,['aj leták','na požiadanie'],440,108);zdroj(Z)}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=1.065+.14*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.4,3.4));dF.g.rotation.y=.2*Math.sin(t*1.7);poza(dF,[.3,.6+.15*Math.sin(t*2.5)],[.2,2.85+.25*Math.sin(t*8),.1]);
 bF.dots.forEach(e=>ziar(e,.9*Math.max(0,Math.sin(t*3-e.userData.i*.9))));HV.forEach((h,i)=>{const u=(t*.2+R(i))%1;h.position.set(-2+4*R(i+9),1.1+2.4*u,-1);h.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;pohlad(kF,[mix(-.7,.7,u),2.5,mix(10.4,9.8,u)],[0,1.2,0],-60);return[F,kF]},text:t=>{titul(t,['Nájdi svoj','liek'],440,112);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
