// Oravský hrad bez strechy: bralo nad riekou, hrad v troch stupňoch, požiar a nové strechy. 3D model je zjednodušený.
import{T,W,V,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,izba,clovek,poza,nebo,kam,riadok,zdroj,adresa,film,kan}from'stavebnica';
import{mergeGeometries}from'jsm/utils/BufferGeometryUtils.js';
const ZL='#ffd23e',B='#ffffff',V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),fr=x=>x-Math.floor(x);
// ---------- textúry a materiály ----------
const tex=(w,h,f,rx=1,ry=1)=>{const t=kan(w,h,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
const omietka=tex(256,256,q=>{q.fillStyle='#f4efe6';q.fillRect(0,0,256,256);for(let i=0;i<900;i++){q.fillStyle=i%3?'#8a7a6610':'#ffffff22';q.beginPath();q.ellipse(R(i)*256,R(i+999)*256,2+14*R(i+5)**3,2+7*R(i+7)**3,0,0,7);q.fill()}for(let i=0;i<26;i++){q.fillStyle='#9a866c2c';q.fillRect(R(i+40)*240,R(i+41)*240,9,5)}},.55,.55);
// omietka po požiari: veľké plochy obnaženého kameňa, pukliny a sadze
const ruinaT=tex(512,512,q=>{q.fillStyle='#d6c8b2';q.fillRect(0,0,512,512);for(let i=0;i<20;i++){const x=R(i+200)*470,y=R(i+201)*470,r=18+52*R(i+202);for(let j=0;j<16;j++){const v=Math.round(130+55*R(i*31+j));q.fillStyle=`rgb(${v},${v*.9},${v*.8})`;q.beginPath();q.roundRect(x+(R(i*7+j)-.5)*r*2,y+(R(i*9+j)-.5)*r*1.3,22,13,4);q.fill()}}
 for(let i=0;i<40;i++){const a=q.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,'#1a100c44');a.addColorStop(1,'#1a100c00');q.save();q.translate(R(i+300)*512,R(i+301)*512);q.scale(12+26*R(i),30+60*R(i+1));q.fillStyle=a;q.beginPath();q.arc(0,0,1,0,7);q.fill();q.restore()}
 q.strokeStyle='#3a2c2488';q.lineWidth=2;for(let i=0;i<30;i++){let x=R(i+400)*512,y=R(i+401)*512;q.beginPath();q.moveTo(x,y);for(let j=0;j<5;j++){x+=(R(i*5+j)-.5)*26;y+=6+18*R(i*3+j);q.lineTo(x,y)}q.stroke()}},.42,.42);
const kamenT=tex(256,256,q=>{q.fillStyle='#7d7469';q.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=-1;x<6;x++){const v=Math.round(150+70*R(x*7+y*13));q.fillStyle=`rgb(${v},${v*.94},${v*.85})`;q.beginPath();q.roundRect(x*48+(y%2)*24+2+5*R(x+y*9),y*32+2,42,28,7);q.fill()}},.8,.8);
const sindelT=tex(256,256,q=>{q.fillStyle='#4a3b39';q.fillRect(0,0,256,256);for(let y=0;y<10;y++)for(let x=-1;x<15;x++){const v=Math.round(62+52*R(x*11+y*31));q.fillStyle=`rgb(${v*1.14},${v*.9},${v*.86})`;q.fillRect(x*18.3+(y%2)*9+1,y*25.6,16.3,25);q.fillStyle='#0007';q.fillRect(x*18.3+(y%2)*9+1,y*25.6+21,16.3,4.6)}},1,1);
const zharT=tex(256,256,q=>{q.fillStyle='#000';q.fillRect(0,0,256,256);for(let i=0;i<260;i++){q.fillStyle=['#ff5a10','#ff8a1c','#c22c06','#ffc24a'][i%4];q.fillRect(R(i)*250,Math.floor(R(i+80)*10)*25.6+18,3+12*R(i+3),2+5*R(i+4))}},1,1);
const ziarT=kan(64,64,q=>{const a=q.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#fff');a.addColorStop(.3,'#fff8');a.addColorStop(1,'#fff0');q.fillStyle=a;q.fillRect(0,0,64,64)});
const plamenT=kan(96,160,q=>{const G=(x,y,rx,ry,c)=>{q.save();q.translate(x,y);q.scale(rx,ry);const a=q.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,c);a.addColorStop(.55,c.slice(0,7)+'99');a.addColorStop(1,c.slice(0,7)+'00');q.fillStyle=a;q.beginPath();q.arc(0,0,1,0,7);q.fill();q.restore()};G(48,112,44,46,'#e8420cff');G(44,80,26,52,'#ff6a10ff');G(56,56,13,48,'#ff7a14ff');G(48,116,30,38,'#ffb020ff');G(48,126,17,26,'#fff0b0ff')});
const dymT=kan(128,128,q=>{for(let i=0;i<26;i++){const a=R(i)*6.3,r=30*Math.sqrt(R(i+40)),x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,g=q.createRadialGradient(x,y,0,x,y,26);g.addColorStop(0,'#ffffff3c');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,128,128)}});
const sprit=(rodic,map,c,adit=true)=>{const e=new T.Sprite(new T.SpriteMaterial({map,color:c,transparent:true,depthWrite:false,fog:false,toneMapped:false,blending:adit?T.AdditiveBlending:T.NormalBlending}));rodic.add(e);return e};
const mKamen=new T.MeshStandardMaterial({map:kamenT,color:0xd8c9b2,roughness:.95,envMapIntensity:.3}),mRim=mat(0xcfc0a6,{roughness:.9}),mTma=mat(0x17120f,{roughness:1}),mDrevo=mat(0x4a2f20,{roughness:.9});
const OKNO=sv(0xffc25e),SKLO=mat(0x1a2440,{roughness:.2,envMapIntensity:1.2}),SADZE=new T.MeshBasicMaterial({color:0x120c08,transparent:true,opacity:.55,depthWrite:false});
// ---------- scéna a svetlo ----------
const s=izba({bg:['#060c2c','#1b2a66','#5a5390'],sl:[-10,14,12],si:2.4,R0:17,am:.12,hem:[0x6d86e0,0x221c3a],hi:.75,kon:0x4a78ff,fg:[0x252e68,75,190]});
s.userData.forEach=undefined;
const sln=s.children.find(e=>e.isDirectionalLight&&e.castShadow),hemi=s.children.find(e=>e.isHemisphereLight),kont=s.children.find(e=>e.isDirectionalLight&&!e.castShadow);
sln.shadow.mapSize.set(3072,3072);sln.shadow.camera.far=120;sln.shadow.bias=-.0005;sln.shadow.normalBias=.04;sln.target.position.set(0,6,0);
const NEBA={noc:['#040a26','#16265e','#4a4c8a'],vecer:['#0b1240','#3a3078','#c8685a'],ohen:['#090a22','#3c1c3c','#b8482a'],den:['#101c55','#46498f','#f09a6a'],sumrak:['#081038','#2c3478','#d07868']};
for(const k in NEBA)NEBA[k]=nebo(...NEBA[k]);
const svetlo=(n,{c=0xaec2ff,i=2.2,p=[-10,14,12],h=.75,hc=0x6d86e0,fog=0x252e68,k=0x4a78ff,ki=1.1}={})=>{s.background=NEBA[n];sln.color.set(c);sln.intensity=i;sln.position.set(p[0]*2.4,p[1]*2.4,p[2]*2.4);hemi.intensity=h;hemi.color.set(hc);s.fog.color.set(fog);kont.color.set(k);kont.intensity=ki};
// ---------- bralo ----------
const sum=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=x-i,v=y-j,w=z-k,h=(a,b,c)=>R((i+a)*3.17+(j+b)*57.3+(k+c)*11.9),f=t=>t*t*(3-2*t),U=f(u);return mix(mix(mix(h(0,0,0),h(1,0,0),U),mix(h(0,1,0),h(1,1,0),U),f(v)),mix(mix(h(0,0,1),h(1,0,1),U),mix(h(0,1,1),h(1,1,1),U),f(v)),f(w))*2-1};
// [x, z, vrch, rx hore, rz hore, rx dole, rz dole, semienko]
const SKALY=[[-3.2,-1.6,11.2,1.55,1.4,3.3,3.1,1],[.5,-.2,7.2,3.5,2.05,4.9,3.8,2],[3.6,1.6,3.4,4,2.05,4.9,3.2,3],[-5.5,-.2,6.3,.25,.25,2.5,2.6,4],[-4.3,1.5,4.1,.35,.3,2.6,2.4,5],[8,.4,2.1,.3,.3,2.2,2.2,6],[-1.2,1.7,4.8,.35,.3,2.1,2.3,7]];
const hrad=new T.Group();s.add(hrad);
const mSkala=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,envMapIntensity:.25,flatShading:true});
const profil=(S,u,a)=>{const[,, top,rx,rz,bx,bz,sd]=S,y=mix(-1,top,u),n=4,q=u*n+.35*sum(a*2.3,sd*5,u*2),sch=(Math.floor(q)+os(q-Math.floor(q),.72,1))/n,k=clamp(mix(u,sch,.62)),e=Math.pow(k,.72),
 d=1+(.2*sum(Math.cos(a)*2.3+sd*9,y*.55,Math.sin(a)*2.3)+.13*sum(Math.cos(a)*7+sd,y*1.7,Math.sin(a)*7)+.07*sum(Math.cos(a)*15,y*.7,Math.sin(a)*15+sd))*(1-.72*os(u,.8,1));
 return[S[0]+Math.cos(a)*mix(bx,rx,e)*d,y,S[1]+Math.sin(a)*mix(bz,rz,e)*d]};
for(const S of SKALY){const NA=60,NU=34,p=[],col=[],ix=[],c=new T.Color(),sd=S[7];
 const daj=(x,y,z,trava)=>{p.push(x,y,z);const v=sum(x*.9,y*3.2,z*.9),w=sum(x*2.6,y*.5,z*2.6);if(trava)c.set(0x33492f).multiplyScalar(1+.25*v);else{c.set(0x9d968c).multiplyScalar(.86+.22*v+.2*w);if(sum(x*.7+3,y*.9,z*.7)>.42)c.lerp(new T.Color(0x3d5236),.6);if(y<.35)c.multiplyScalar(.6)}col.push(c.r,c.g,c.b)};
 for(let j=0;j<=NU;j++)for(let i=0;i<NA;i++){const a=i/NA*2*PI,u=j/NU;daj(...profil(S,u,a),false)}
 for(let j=0;j<NU;j++)for(let i=0;i<NA;i++){const a=j*NA+i,b=j*NA+(i+1)%NA;ix.push(a,a+NA,b,b,a+NA,b+NA)}
 const o=p.length/3;for(let i=0;i<NA;i++)daj(...profil(S,1,i/NA*2*PI),true);daj(S[0],S[2]+.02,S[1],true);for(let i=0;i<NA;i++)ix.push(o+i,o+NA,o+(i+1)%NA);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);const n=g.toNonIndexed();n.computeVertexNormals();kus(hrad,n,mSkala)}
// ---------- stavby ----------
const bezIdx=g=>g.index?g.toNonIndexed():g,spoj=L=>mergeGeometries(L.map(bezIdx));
const box=(a,b,c,x,y,z,ry=0)=>{const g=new T.BoxGeometry(a,b,c);if(ry)g.rotateY(ry);g.translate(x,y,z);return g};
const doska=(body,diery,th)=>{const sh=new T.Shape(body.map(p=>new T.Vector2(...p)));for(const d of diery){const h=new T.Path(),[x,y,w,v]=d;h.moveTo(x-w/2,y);h.lineTo(x-w/2,y+v);h.absarc(x,y+v,w/2,PI,0,true);h.lineTo(x+w/2,y);h.lineTo(x-w/2,y);sh.holes.push(h)}const g=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:5});g.translate(0,0,-th/2);return g};
/** Valbová strecha: základ a×b vo výške 0, výška h. */
const valba=(a,b,h)=>{const dl=a>=b,L=Math.max(a,b),S=Math.min(a,b),r=Math.max(.04,(L-S)*.75),P=(l,y,k)=>dl?[l,y,k]:[-k,y,l],p=[],uv=[];
 const c=[P(-L/2,0,S/2),P(L/2,0,S/2),P(L/2,0,-S/2),P(-L/2,0,-S/2)],g0=P(-r/2,h,0),g1=P(r/2,h,0);
 const tri=(...v)=>{const[A,Bb,C]=v.map(x=>V3(...x)),e=Bb.clone().sub(A).normalize(),n=Bb.clone().sub(A).cross(C.clone().sub(A)),f=n.clone().cross(e).normalize();for(const x of[A,Bb,C]){p.push(x.x,x.y,x.z);const d=x.clone().sub(A);uv.push(d.dot(e)*.75,d.dot(f)*.75)}};
 tri(c[0],c[1],g1);tri(c[0],g1,g0);tri(c[1],c[2],g1);tri(c[2],c[3],g0);tri(c[2],g0,g1);tri(c[3],c[0],g0);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
const mStrecha=()=>new T.MeshStandardMaterial({map:sindelT,color:0xc9bfc4,roughness:.75,envMapIntensity:.45,emissive:0xffffff,emissiveMap:zharT,emissiveIntensity:0,side:T.DoubleSide});
const STAVBY=[];
/** zona: 'd' Dolný, 's' Stredný, 'h' Horný hrad. Múry siahajú pod povrch skaly. */
const budova=({x,y,z,w,d,h,rh,zona,c=0xf1e3c8,ry=0,rady,stlpce,vik=0,por=0})=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;hrad.add(g);
 const mm=new T.MeshStandardMaterial({map:omietka,color:c,roughness:.93,envMapIntensity:.25}),th=.13,mury=[],skla=[],rimsy=[],koruna=[],sadze=[],nr=rady??Math.max(1,Math.floor((h-.1)/.66));
 [[w,0,d/2-th/2,0],[w,0,-d/2+th/2,PI],[d-2*th,w/2-th/2,0,PI/2],[d-2*th,-w/2+th/2,0,-PI/2]].forEach(([dl,px,pz,u],k)=>{
  const n=k<2?(stlpce??Math.max(1,Math.floor(dl/.46))):Math.max(1,Math.floor(dl/.55)),diery=[],M=new T.Matrix4().makeRotationY(u).setPosition(px,0,pz),P=(ge)=>ge.applyMatrix4(M);
  for(let i=0;i<n;i++)for(let j=0;j<nr;j++){const ox=((i+.5)/n-.5)*(dl-.14),oy=.22+j*(h-.2)/nr;diery.push([ox,oy,.17,.24]);
   skla.push(P(box(.2,.36,.02,ox,oy+.16,-.02)));rimsy.push(P(box(.27,.05,.07,ox,oy-.025,th/2+.02)));rimsy.push(P(box(.03,.33,.03,ox,oy+.16,.005)));
   sadze.push(P(new T.CircleGeometry(.1,8).scale(1,1.9,1).translate(ox,oy+.44,th/2+.006)))}
  mury.push(P(doska([[-dl/2,-1],[dl/2,-1],[dl/2,h],[-dl/2,h]],diery,th)));
  rimsy.push(P(box(dl+(k<2?.07:0),.08,.07,0,h-.04,th/2+.02)));
  const m=Math.ceil(dl/.17),top=[[-dl/2,h-.01],[dl/2,h-.01]],stit=.2+.6*R(x*3+k*5+z),kde=.25+.5*R(x+k*9+z*3);for(let i=m;i>=0;i--){const q=i+k*40+x*13+z*7,u=i/m,v=.03+.3*R(q)+(R(q+31)>.85?.3:0)+stit*Math.max(0,1-Math.abs(u-kde)*2.6);top.push([-dl/2+u*dl,h+v]);if(i)top.push([-dl/2+(i-.45)*dl/m,h+v*(.4+.5*R(q+77))])}
  koruna.push(P(doska(top,[],th-.004)))});
 const mur=kus(g,spoj(mury),mm),sklo=kus(g,spoj(skla),SKLO),kor=kus(g,spoj(koruna),mm),sa=kus(g,spoj(sadze),SADZE);kus(g,spoj(rimsy),mRim);sa.castShadow=sa.receiveShadow=false;sklo.castShadow=false;
 kus(g,new T.PlaneGeometry(w-.1,d-.1),mTma,0,.05,0,-PI/2);
 const st=new T.Group();st.position.y=h;g.add(st);const ms=mStrecha();kus(st,valba(w+.3,d+.3,rh),ms);
 const L=Math.max(w,d),S=Math.min(w,d),r=Math.max(.04,(L+.3-S-.3)*.75);kus(st,w>=d?box(r+.06,.07,.09,0,rh,0):box(.09,.07,r+.06,0,rh,0),mat(0x2a2024));
 for(const k of[-1,1])kus(st,gu(.055,8),lesk(0xd9b25a),w>=d?k*r/2:0,rh+.09,w>=d?0:k*r/2);
 for(let i=0;i<vik;i++){const vx=((i+.5)/vik-.5)*w*.62,vy=rh*.27,vz=(d/2+.15)*(1-.27)-.02;kus(st,box(.24,.2,.24,vx,vy+.06,vz),mm);kus(st,valba(.34,.34,.24),ms,vx,vy+.16,vz);kus(st,box(.11,.11,.02,vx,vy+.06,vz+.125),SKLO).name='vik'}
 const o={g,st,ms,mm,sklo,kor,sa,w,d,h,rh,zona,c,por,x,y,z};STAVBY.push(o);return o};
/** Stav stavby: s = prítomnosť strechy, lit = svetlo v oknách. */
const nastav=(o,{stojí=true,ruina=!stojí,lit=false,zhar=0,pad=0,zdvih=0,ziara=0}={})=>{o.st.visible=stojí;o.kor.visible=o.sa.visible=ruina;o.sklo.visible=!ruina;o.sklo.material=lit?OKNO:SKLO;o.st.children.forEach(e=>{if(e.name==='vik')e.material=lit?OKNO:SKLO});
 o.st.position.y=o.h+zdvih-pad*(o.h*.55+o.rh*.3);o.st.rotation.set(pad*.22*(R(o.x*7+2)-.5)*2,0,pad*.35*(R(o.x*5+9)-.5)*2);o.st.scale.set(1-pad*.3,1-pad*.75,1-pad*.3);
 o.ms.emissiveIntensity=zhar*1.5;o.ms.color.set(0xc9bfc4).lerp(new T.Color(0x2a1a18),clamp(zhar*.75));o.mm.map=ruina?ruinaT:omietka;o.mm.color.set(o.c);if(ruina)o.mm.color.lerp(new T.Color(0x9a887a),.3);o.mm.emissive.set(0xff6a1e);o.mm.emissiveIntensity=ziara};
// Horný hrad (Citadela)
const CIT=budova({x:-3.15,y:11.2,z:-1.6,w:1.75,d:1.45,h:3.1,rh:2.15,zona:'h',rady:4,c:0xf4e8d0,vik:1,por:1});
const CIT2=budova({x:-2.05,y:11.2,z:-1.45,w:.62,d:.9,h:1.7,rh:1.05,zona:'h',rady:2,stlpce:1,c:0xe9d5b4,por:.8});
// Stredný hrad
const PAL=[budova({x:.55,y:7.2,z:-1.45,w:2.7,d:1.05,h:3.2,rh:1.55,zona:'s',c:0xf6ead2,rady:4,por:.55}),
 budova({x:-.95,y:7.2,z:.1,w:1.75,d:1.75,h:2.55,rh:1.75,zona:'s',c:0xefdcb8,vik:2,por:.25}),
 budova({x:.95,y:7.2,z:.45,w:2,d:1.55,h:1.95,rh:1.45,zona:'s',c:0xf7eee0,vik:3,por:0}),
 budova({x:2.75,y:7.2,z:.1,w:1.55,d:1.4,h:2.35,rh:1.35,zona:'s',c:0xe8cfae,vik:1,por:.12})];
// Dolný hrad: Archívna bašta, kaplnka, fara, brána
const KAP=budova({x:2.55,y:3.4,z:1.75,w:1.45,d:1.5,h:1.55,rh:1.3,zona:'d',c:0xf3e4c6,rady:1,stlpce:3});
const VEZ=budova({x:1.45,y:3.4,z:2.3,w:.76,d:.76,h:2.65,rh:1.5,zona:'d',c:0xf6ead2,rady:3,stlpce:1});
const FARA=budova({x:4.6,y:3.4,z:2.25,w:1.95,d:1.3,h:1.2,rh:1.15,zona:'d',c:0xecd3a6,rady:1,stlpce:4});
const BRANA=budova({x:6.55,y:3.4,z:1.6,w:1.25,d:1.25,h:1.75,rh:1.3,zona:'d',c:0xe6d4b8,rady:2,stlpce:2});
const DOM2=budova({x:4.2,y:3.4,z:.45,w:2.2,d:1.1,h:1.75,rh:1.1,zona:'d',c:0xefe0c4,rady:2});
// komín fary
const KOMIN=V3(5.15,6.32,2.25);{const k=new T.Group();k.position.set(5.15,4.9,2.25);hrad.add(k);kus(k,box(.34,1.3,.34,0,.65,0),mat(0xa5533c,{roughness:.95}));for(let i=0;i<8;i++)kus(k,box(.352,.018,.352,0,.2+i*.15,0),mat(0xd8b8a0));kus(k,box(.46,.1,.46,0,1.32,0),mRim);kus(k,box(.24,.08,.24,0,1.39,0),mTma)}
// Archívna bašta
const BASTA=(()=>{const g=new T.Group();g.position.set(.45,3.4,2.05);hrad.add(g);kus(g,va(.66,.74,3,20),mKamen,0,.6,0);kus(g,new T.TorusGeometry(.67,.05,6,20),mRim,0,2.08,0,PI/2);const ok=[];for(let i=0;i<5;i++){const a=-1.3+i*.65,e=kus(g,box(.14,.28,.05,0,0,0),SKLO,Math.sin(a)*.685,1.25,Math.cos(a)*.685,0,a);ok.push(e)}
 const st=new T.Group();st.position.y=2.1;g.add(st);const ms=mStrecha();const k=new T.ConeGeometry(.86,1.35,20);const u=k.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*4,u.getY(i)*1.3);kus(st,k,ms,0,.675,0);kus(st,gu(.07,8),lesk(0xd9b25a),0,1.42,0);return{g,st,ms,ok}})();
// kríž na vežičke
kus(VEZ.st,box(.04,.42,.04,0,1.75,0),lesk(0xe2b653));kus(VEZ.st,box(.2,.04,.04,0,1.83,0),lesk(0xe2b653));
// hradby so strieľňami po hrane Dolného a Stredného hradu
const hradby=(S,a0,a1,v,n)=>{const G=[],M=[];for(let i=0;i<n;i++){const P=k=>{const a=mix(a0,a1,k/n)*PI/180;return V3(S[0]+Math.cos(a)*S[3]*.95,S[2],S[1]+Math.sin(a)*S[4]*.95)},p=P(i),q=P(i+1),c=p.clone().add(q).multiplyScalar(.5),L=p.distanceTo(q),u=-Math.atan2(q.z-p.z,q.x-p.x);
  G.push(box(L+.08,v+.9,.17,c.x,S[2]+(v-.9)/2,c.z,u));for(const k of[.25,.75]){const x=p.clone().lerp(q,k);M.push(box(L*.3,.17,.19,x.x,S[2]+v+.08,x.z,u))}}
 kus(hrad,spoj(G),mKamen);kus(hrad,spoj(M),mRim)};
hradby(SKALY[2],8,156,.48,14);hradby(SKALY[1],25,72,.3,4);
// brána
{const g=new T.Group();g.position.set(6.55,3.4,2.25);hrad.add(g);const sh=new T.Shape();sh.moveTo(-.28,0);sh.lineTo(-.28,.42);sh.absarc(0,.42,.28,PI,0,true);sh.lineTo(.28,0);kus(g,new T.ShapeGeometry(sh),sv(0xffa447),0,.02,.005).castShadow=false;kus(g,new T.TorusGeometry(.32,.055,6,16,PI),mRim,0,.44,.02);for(const k of[-.14,0,.14])kus(g,box(.022,.68,.02,k,.36,.03),mDrevo)}
// ---------- zeleň ----------
const vStavbe=(x,y,z)=>STAVBY.some(o=>Math.abs(x-o.x)<o.w/2+.2&&Math.abs(z-o.z)<o.d/2+.2&&y>o.y-.5&&y<o.y+o.h+1);
const vSkale=(x,y,z,S)=>{if(y>S[2])return false;const u=clamp((y+1)/(S[2]+1)),e=Math.pow(u,.72);return((x-S[0])/mix(S[5],S[3],e))**2+((z-S[1])/mix(S[6],S[4],e))**2<.8};
const M4=new T.Matrix4(),Q=new T.Quaternion(),UP=V3(0,1,0),inst=(rodic,g,m,L)=>{const e=new T.InstancedMesh(g,m,L.length);L.forEach(([x,y,z,sx,sy,col],i)=>{M4.compose(V3(x,y,z),Q.setFromAxisAngle(UP,R(i)*6),V3(sx,sy,sx));e.setMatrixAt(i,M4);if(col!==undefined)e.setColorAt(i,new T.Color(col))});e.castShadow=e.receiveShadow=true;e.frustumCulled=false;rodic.add(e);return e};
const smrekG=spoj([[.5,.75,.55],[.4,.68,.95],[.27,.6,1.35]].map(([a,h,y])=>new T.ConeGeometry(a,h,7).translate(0,y,0)));
{const kry=[],str=[];SKALY.forEach((S,si)=>{for(let i=0;i<230;i++){const q=si*1000+i,a=R(q)*PI*1.3-.15*PI,u=.12+.82*R(q+1),p=profil(S,u,a),p2=profil(S,Math.min(1,u+.05),a),ry=Math.hypot(p[0]-S[0],p[2]-S[1])-Math.hypot(p2[0]-S[0],p2[2]-S[1]);
  if(ry<.13||SKALY.some(o=>o!==S&&vSkale(...p,o))||vStavbe(...p)||p[1]<.2)continue;const v=.11+.15*R(q+2);(R(q+3)>.78?str:kry).push([p[0],p[1]+(R(q+3)>.78?-.12:.02),p[2],R(q+3)>.78?v*2.2:v,R(q+3)>.78?v*2.4:v*.8,[0x2f4a30,0x3d5a34,0x55612f,0x26402f][q%4]])}});
 SKALY.slice(3).forEach((S,k)=>{for(let i=0;i<5;i++){const q=k*9+i;str.push([S[0]+(R(q)-.5)*.6,S[2]-.28,S[1]+(R(q+1)-.5)*.5,.3+.2*R(q+2),.4+.3*R(q+3),0x2a4632])}});
 for(let i=0;i<150;i++){const x=mix(-11,11,R(i+600)),z=mix(1.4,3.6,R(i+601));if(SKALY.some(o=>vSkale(x,-.2,z,o)))continue;if(z<2.5)str.push([x,0,z,.4+.3*R(i),.45+.4*R(i+2),0x1d3b30])}
 inst(hrad,new T.IcosahedronGeometry(1,1),mat(0xffffff,{roughness:1,flatShading:true}),kry);inst(hrad,smrekG,mat(0xffffff,{roughness:1}),str)}
// dedina pod bralom
const domceky=[];{const mo=[0xe9dcc4,0xd8c3a0,0xcfd2d8];[[-8.6,2.3,.2],[-7.3,2.9,-.3],[-8,.8,.1],[-10,1.4,-.2],[9,2.6,.25],[10.2,1.6,-.3],[8.3,1,.1],[11,2.7,.2],[-11.5,2.2,.3]].forEach(([x,z,ry],i)=>{const g=new T.Group();g.position.set(x,.1,z);g.rotation.y=ry;s.add(g);kus(g,box(1,.62,.72,0,.31,0),mat(mo[i%3]));kus(g,valba(1.18,.9,.58),mat(i%2?0x6e3a34:0x40323a,{side:T.DoubleSide}),0,.62,0);kus(g,box(.14,.4,.14,.24,1,0),mat(0x8d5a48));for(const k of[-.27,.27])kus(g,box(.17,.2,.02,k,.33,.365),R(i*3+k)>.2?OKNO:SKLO).castShadow=false;svit(g,0xffa648,0,.35,.5,1.3,.3);domceky.push(g)})}
// ---------- krajina ----------
kus(s,new T.BoxGeometry(120,.5,70),mat(0x1f3530,{roughness:1}),0,-.1,-32.5).castShadow=false;
{const les=[],K=[[-24,-30,13,9],[-9,-40,16,10.5],[9,-36,15,8],[24,-31,13,10],[40,-42,16,12],[-40,-45,16,12],[0,-55,22,14],[-16,-18,7,3.6],[17,-19,8,4.2]];
 K.forEach(([x,z,r,h],k)=>{const g=new T.ConeGeometry(r,h,40,8,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),u=clamp(.5-b/h),kk=(1+.2*sum(a*.3+k,b*.4,c*.3))*Math.pow(u,-.28||1);if(u>.001)p.setXYZ(i,a*Math.min(1.7,kk),b+sum(a*.4,k,c*.4)*.7,c*Math.min(1.7,kk))}g.computeVertexNormals();kus(s,g,mat([0x1d3040,0x22384a,0x1a2b3c][k%3],{roughness:1}),x,h/2-.3,z).castShadow=false;
  const n=k>6?170:230;for(let i=0;i<n;i++){const q=k*997+i,u=.14+.86*Math.sqrt(R(q)),a=R(q+1)*PI*1.1-.05*PI,y=h*(1-u)-.3,v=.55+.5*R(q+2),rr=r*u*Math.pow(u,-.28)*(1+.2*sum(Math.cos(a)*r*u*.3+k,(h/2-h*u)*.4,Math.sin(a)*r*u*.3));les.push([x+Math.cos(a)*rr*.99,y-.35,z+Math.sin(a)*rr*.99,v,v*1.15,[0x17332f,0x1d3d36,0x12292c][q%3]])}});
 for(let i=0;i<420;i++){const x=mix(-30,30,R(i+50)),z=mix(-20,.4,R(i+51));if(SKALY.some(o=>vSkale(x,-.3,z,o)))continue;const v=.6+.5*R(i+52);les.push([x,.1,z,v,v*1.2,[0x1c3a33,0x234539,0x152f2e][i%3]])}
 inst(s,smrekG,mat(0xffffff,{roughness:1}),les)}
// hviezdy a mesiac
{const g=new T.BufferGeometry(),p=[];for(let i=0;i<420;i++)p.push(mix(-70,70,R(i)),mix(8,75,R(i+1000)),-90);g.setAttribute('position',new T.Float32BufferAttribute(p,3));const e=new T.Points(g,new T.PointsMaterial({color:0xdfe8ff,size:2.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.75,depthWrite:false}));e.frustumCulled=false;s.add(e)}
const MES=new T.Group();s.add(MES);{const d=new T.Mesh(new T.CircleGeometry(1.25,40),new T.MeshBasicMaterial({map:kan(128,128,q=>{q.fillStyle='#f4f1e2';q.fillRect(0,0,128,128);for(let i=0;i<22;i++){q.fillStyle='#b9bcc455';q.beginPath();q.arc(20+88*R(i),20+88*R(i+9),3+13*R(i+4)**2,0,7);q.fill()}}),fog:false,toneMapped:false}));MES.add(d);for(const[sz,o]of[[5,.55],[12,.22]]){const e=sprit(MES,ziarT,0x9fb8ff);e.position.z=-.8;e.scale.set(sz,sz,1);e.material.opacity=o}}
// ---------- rieka ----------
const zrkadlo=hrad.clone(true);zrkadlo.scale.y=-1;s.add(zrkadlo);const PARY=[];{const a=[],b=[];hrad.traverse(e=>a.push(e));zrkadlo.traverse(e=>b.push(e));a.forEach((e,i)=>{if(i){PARY.push([e,b[i]]);b[i].castShadow=false}})}
const zrkDom=domceky.map(g=>{const c=g.clone(true);c.scale.y=-1;c.position.y=-.1;s.add(c);return c});
const zrkadli=()=>{for(const[a,b]of PARY){b.visible=a.visible;b.position.copy(a.position);b.rotation.copy(a.rotation);b.scale.copy(a.scale);if(a.isMesh)b.material=a.material}};
const VODA=new T.Mesh(new T.PlaneGeometry(120,80),new T.MeshBasicMaterial({color:0x0b1740,transparent:true,opacity:.66,depthWrite:false}));VODA.rotation.x=-PI/2;VODA.position.set(0,0,42.4);VODA.renderOrder=1;s.add(VODA);
const VLN=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:ziarT,color:0x8fa8ff,transparent:true,opacity:.32,depthWrite:false,blending:T.AdditiveBlending}),520);VLN.frustumCulled=false;VLN.renderOrder=2;s.add(VLN);
const odrazy=[...Array(34)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:ziarT,color:0xffb04a,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));m.renderOrder=3;s.add(m);return m});
const voda=(t,teple=.8,farba=0xffb04a)=>{for(let i=0;i<520;i++){const z=mix(4,44,R(i)**1.4),x=mix(-22,22,fr(R(i+1)+t*.008*(1+R(i+2))));M4.compose(V3(x,.02,z),Q.set(0,0,0,1),V3((.5+1.6*R(i+3))*(.65+.35*Math.sin(t*2+i)),1,.07));VLN.setMatrixAt(i,M4)}VLN.instanceMatrix.needsUpdate=true;
 odrazy.forEach((m,i)=>{const k=i%17,x=[-8.6,-7.3,9,10.2,1.45,2.55,4.6,6.55,.5,4,-8,11,3,5.4,-1,1.8,-3][k]+.18*Math.sin(t*2.3+i*1.7)+(R(i)-.5)*.3,z=5.3+(i<17?0:3.6)+R(i+8)*2.4+(Math.abs(x)>7?-1.4:0);m.position.set(x,.03,z);m.scale.set(.7+.4*R(i+2)+.14*Math.sin(t*3+i),1,.8+R(i+4)*1.8);m.material.opacity=teple*(.85+.2*Math.sin(t*2.7+i*2.1));m.material.color.set(farba);m.visible=teple>0})};
// ---------- žiary okien ----------
const lampy=[...Array(3)].map(()=>{const l=new T.PointLight(0xff9c40,0,9,1.7);s.add(l);return l});
const ziary=[[KAP,0,1,.85],[FARA,0,.7,.75],[BRANA,0,.7,.8],[VEZ,0,1.4,.45],[DOM2,0,1,.7],[CIT,0,1.8,.9],[PAL[0],0,2.2,.7],[PAL[1],0,1.3,1],[PAL[2],0,1,.9],[PAL[3],0,1.2,.9]].map(([o,dx,dy,dz])=>{const e=sprit(s,ziarT,0xffa448);e.position.set(o.x+dx,o.y+dy,o.z+o.d/2+.25);e.scale.set(2.7,2.7,1);return{e,o}});
// ---------- oheň, dym, iskry ----------
const HORIA=[CIT,CIT2,...PAL,KAP,VEZ,FARA,DOM2,BRANA,{x:.45,y:3.4,z:2.05,w:1.1,d:1.1,h:2.1,rh:1.35}];
const PLAM=[...Array(190)].map((_,i)=>sprit(s,plamenT,0xffffff)),DYM=[...Array(70)].map(()=>sprit(s,dymT,0x3a3038,false)),ZIAR=HORIA.map(()=>sprit(s,ziarT,0xff6a18));
DYM.forEach((e,i)=>{e.renderOrder=4;e.material.rotation=R(i)*6});PLAM.forEach(e=>e.renderOrder=5);
/** Bod na prednej strane strechy, u = výška 0…1. */
const naStreche=(o,a,u,pad=0)=>V3(o.x+(a-.5)*(o.w+.1)*(1-u*.55),o.y+o.h+u*o.rh*(1-pad*.75)-pad*o.h*.5,o.z+(o.d/2+.2)*(1-u));
const ohen=(t,sila,dymS=sila)=>{PLAM.forEach((e,i)=>{const k=i%HORIA.length,o=HORIA[k],f=sila(o),n=Math.floor(i/HORIA.length),ziv=fr(t*(1.3+R(i)*.9)+R(i+3)),p=naStreche(o,R(i+11),R(i+12)*.75,o.pad||0);e.visible=f>.02;if(!e.visible)return;const v=(.45+.6*R(i+5))*f*(.55+.6*Math.sin(ziv*PI));e.position.set(p.x+.12*Math.sin(t*7+i),p.y+v*.55+ziv*.4,p.z+.18);e.scale.set(v*.75,v*1.55,1);e.material.opacity=clamp(f*1.3)*(.55+.45*Math.sin(ziv*PI))*(n%3===2?.7:1)});
 ZIAR.forEach((e,i)=>{const o=HORIA[i],f=sila(o);e.visible=f>.02;e.position.set(o.x,o.y+o.h+o.rh*.4,o.z+o.d/2+.5);const v=(o.w+1.9)*(1+.06*Math.sin(t*11+i*2));e.scale.set(v,v,1);e.material.opacity=.34*f});
 DYM.forEach((e,i)=>{const o=HORIA[i%HORIA.length],f=dymS(o),z=fr(t*.34+R(i+20));e.visible=f>.05;if(!e.visible)return;e.position.set(o.x+z*z*4.5+(R(i)-.5)*.8,o.y+o.h+o.rh+.1+z*5.5,o.z-.5-z*2);const v=.7+2.4*z;e.scale.set(v,v,1);e.material.opacity=.6*f*os(z,0,.14)*(1-z)})};
const ISK=[...Array(150)].map(()=>sprit(s,ziarT,0xffc060));ISK.forEach(e=>e.renderOrder=6);
/** Iskry vo vzduchu nad horiacim hradom. */
const uhliky=(t,f)=>ISK.forEach((e,i)=>{const z=fr(t*(.28+.25*R(i))+R(i+1));e.visible=f>0;e.position.set(mix(-5,6,R(i+2))+z*3+.3*Math.sin(t*3+i),mix(4.5,12,R(i+3))+z*4,mix(0,3.6,R(i+4)));const v=(.09+.1*R(i+5))*(1+Math.sin(t*9+i)*.25);e.scale.set(v,v,1);e.material.opacity=f*(1-z)});
const CIEL=[PAL[1],PAL[2],PAL[3],PAL[2],PAL[1],CIT,FARA,DOM2].map((o,i)=>naStreche(o,.3+.4*R(i+70),.3+.3*R(i+71)).add(V3(0,.04,.06)));
/** Iskry z komína letia oblúkom na šindle. */
const iskry=(t,n)=>ISK.forEach((e,i)=>{const c=CIEL[i%CIEL.length],dlz=1.5+.6*R(i+2),start=R(i)*dlz,a=t+.5-start,u=a<0?-1:fr(a/dlz);e.visible=u>=0&&i<n;if(!e.visible)return;const ob=Math.sin(u*PI),p=KOMIN.clone().lerp(c,u);e.position.set(p.x+ob*(.9+.7*R(i+3)-.8)+.14*Math.sin(u*17+i),p.y+ob*(1.3+1.1*R(i+4))+.12*Math.sin(u*23+i*2),p.z+ob*.5);const v=(.13+.12*R(i+5))*(1+.3*Math.sin(t*13+i))*(1-.3*u);e.scale.set(v,v,1);e.material.opacity=os(u,0,.06)*(1-os(u,.9,1))});
const tlie=CIEL.map((p,i)=>{const e=sprit(s,ziarT,0xff6a14),j=sprit(s,ziarT,0xffe08a);e.position.copy(p);j.position.copy(p);e.renderOrder=j.renderOrder=6;return[e,j]});
const tlej=(t,f)=>tlie.forEach(([e,j],i)=>{const k=f(i);e.visible=j.visible=k>0;const v=k*(.75+.12*Math.sin(t*12+i*3));e.scale.set(v*1.3,v*1.3,1);j.scale.set(v*.38,v*.38,1);e.material.opacity=.8*k;j.material.opacity=k});
const dymKom=[...Array(12)].map(()=>{const e=sprit(s,dymT,0x9a93a8,false);e.renderOrder=4;return e});
const komin=(t,f)=>dymKom.forEach((e,i)=>{const z=fr(t*.55+i/12);e.visible=f>0;e.position.set(KOMIN.x+z*z*1.5,KOMIN.y+.1+z*2,KOMIN.z-z*.3);const v=.22+1*z;e.scale.set(v,v,1);e.material.opacity=.5*f*os(z,0,.12)*(1-z)});
// ---------- majitelia nad plánom (v popredí na druhom brehu) ----------
const BREH=new T.Group();s.add(BREH);
const MAJ=[{tr:0x6b2a30,no:0x2a2430,vl:0x5a3a22,fuzy:true},{tr:0x1f3d63,no:0x22242e,vl:0xb9b4ae,typ:'sedive',ok:true},{tr:0x2f5040,no:0x302822,vl:0x241712}].map((o,i)=>{const p=clovek(o),m=mat(o.tr,{roughness:.9}),h=mat(0x17161c,{roughness:.45});
 kus(p.te,new T.LatheGeometry([[.242,.16],[.27,0],[.31,-.3],[.29,-.31]].map(q=>new T.Vector2(...q)),30,PI*.22,PI*1.56),mat(o.tr,{roughness:.9,side:T.DoubleSide}),0,0,0,0,0,0,[1,1,.85]);for(const y of[.18,.3,.42])kus(p.te,gu(.025,8),lesk(0xe2b653),0,y,.205);kus(p.te,gu(.08,10),mat(0xf4f0e6),0,.54,.14,0,0,0,[1.1,1.1,.6]);
 kus(p.h,va(.42,.42,.035,28),h,0,.33,-.02,-.08);kus(p.h,va(.27,.245,.46,28),h,0,.56,-.04,-.08);kus(p.h,va(.256,.251,.08,28),m,0,.395,-.026,-.08);BREH.add(p.g);return p});
MAJ[0].g.position.set(-1.28,0,.15);MAJ[0].g.rotation.y=.5;MAJ[1].g.position.set(0,0,-.55);MAJ[2].g.position.set(1.28,0,.15);MAJ[2].g.rotation.y=-.5;
{const d=mat(0x5a3a26,{roughness:.8});kus(BREH,kv(2.1,.09,.95,.03),d,0,.88,.28);for(const x of[-.92,.92])for(const z of[-.05,.62])kus(BREH,va(.05,.04,.86,10),d,x,.43,z);
 const plan=kan(512,300,q=>{q.fillStyle='#efdfb8';q.fillRect(0,0,512,300);q.strokeStyle='#6b4a2c';q.lineWidth=5;q.lineJoin='round';q.beginPath();[[30,270],[70,210],[110,205],[140,90],[160,55],[185,88],[190,150],[240,148],[270,105],[300,148],[360,150],[362,200],[470,205],[490,270]].forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x,y));q.closePath();q.stroke();for(const[x,y]of[[150,110],[165,140],[220,175],[260,170],[300,180],[340,175],[390,230],[430,230]])q.strokeRect(x,y,14,20);q.strokeStyle='#b23a2a';q.lineWidth=9;q.beginPath();q.moveTo(115,50);q.lineTo(215,160);q.moveTo(215,50);q.lineTo(115,160);q.stroke()});
 kus(BREH,new T.PlaneGeometry(1.45,.85),new T.MeshStandardMaterial({map:plan,roughness:.9}),0,.935,.3,-PI/2+.32).position.y=1.06;
 for(const k of[-1,1])kus(BREH,va(.04,.04,.86,12),mat(0xd9c393),k*.74,1.06,.3,PI/2+.32);
 kus(BREH,va(.1,.12,.06,14),lesk(0x8a6a3a),.93,.96,.5);kus(BREH,va(.075,.075,.2,14),sv(0xffd58a),.93,1.09,.5);svit(BREH,0xffb04a,.93,1.12,.5,1.9,.55);
 const l=new T.PointLight(0xffb266,5,6,1.6);l.position.set(.6,1.7,1.2);BREH.add(l);
 kus(BREH,new T.CylinderGeometry(3,4.4,7,40),mat(0x27402f,{roughness:1}),0,-3.52,0,0,0,0,[1.15,1,.75]);
 const tr=[];for(let i=0;i<500;i++){const a=R(i)*2*PI,r=Math.sqrt(R(i+1))*2.95,x=Math.cos(a)*r*1.15,z=Math.sin(a)*r*.75;tr.push([x,.05,z,.03,.1+.1*R(i+2),[0x3f6a3c,0x517a40,0x33563a][i%3]])}inst(BREH,new T.ConeGeometry(1,2,4),mat(0xffffff,{roughness:1}),tr)}
// ---------- kamera ----------
const K=kam(30);K.near=.3;K.far=300;
const m3=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
const pol=(p,c,f=30,dy=0)=>{K.fov=f;K.updateProjectionMatrix();K.position.set(...p);K.up.set(0,1,0);K.lookAt(...c);K.setViewOffset(W,V,0,dy,W,V);K.updateMatrixWorld();
 // mesiac drží miesto vpravo hore
 const v=V3((900/W)*2-1,1-(300/V)*2,.5).unproject(K).sub(K.position).normalize();MES.position.copy(K.position).addScaledVector(v,(-85-K.position.z)/v.z);MES.lookAt(K.position)};
/** Spoločný stav: kto má strechu, kde sa svieti. */
const hradStav=(t,f,{odraz=true}={})=>{for(const o of STAVBY){const u=f(o);o.pad=u.pad||0;nastav(o,u)}
 BASTA.st.visible=true;BASTA.st.scale.set(1,1,1);BASTA.st.position.y=2.1;HORIA.at(-1).pad=0;BASTA.ms.emissiveIntensity=0;BASTA.ok.forEach(e=>e.material=f(KAP).lit?OKNO:SKLO);
 ziary.forEach(({e,o},i)=>{const u=f(o),k=u.lit?(typeof u.lit==='number'?u.lit:1):0;e.visible=k>0;e.material.opacity=.2*k*(1+.08*Math.sin(t*3+i*2))});
 [[2.3,4.4,3.7,KAP],[5.8,4.3,3.5,BRANA],[.8,8.6,2,PAL[1]]].forEach(([x,y,z,o],i)=>{lampy[i].position.set(x,y,z);lampy[i].color.set(0xff9c40);lampy[i].intensity=f(o).lit?9:0});
 zrkadlo.visible=odraz;zrkadli()};
const LIT={lit:true},RUINA={stojí:false};
const hotovo=()=>LIT,zrucanina=o=>o.zona==='d'?LIT:RUINA;
const cisti=(t)=>{BREH.visible=false;ohen(t,()=>0);ISK.forEach(e=>e.visible=false);tlej(t,()=>0);komin(t,0)};
// ---------- zvon (detail vo vežičke) ----------
const sz=izba({bg:['#0a0a24','#4a1a2c','#e0642a'],sl:[-5,6,9],si:1.5,R0:7,am:.35,hem:[0x6a70c0,0x301810],hi:.6,kon:0xff6a20});sz.userData.forEach=undefined;
const zvonM=new T.MeshStandardMaterial({color:0x9a6a34,metalness:.75,roughness:.34,envMapIntensity:1.2,emissive:0xff4a08,side:T.DoubleSide});
const zvonG=new T.Group(),Kz=kam(30);sz.add(zvonG);
{const mk=new T.MeshStandardMaterial({map:kamenT,color:0xc9b49a,roughness:.95});const sh=new T.Shape([[-7,-9],[7,-9],[7,8],[-7,8]].map(p=>new T.Vector2(...p))),h=new T.Path();h.moveTo(-2.15,-2.3);h.lineTo(-2.15,1.3);h.absarc(0,1.3,2.15,PI,0,true);h.lineTo(2.15,-2.3);h.lineTo(-2.15,-2.3);sh.holes.push(h);
 kus(sz,new T.ExtrudeGeometry(sh,{depth:1.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,curveSegments:24}),mk,0,0,-.4);
 for(let i=0;i<=14;i++){const a=i/14*PI;kus(sz,kv(.42,.52,.2,.05),mat(0xa8957a),Math.cos(a)*2.36,1.3+Math.sin(a)*2.36,.76,0,0,a-PI/2)}for(const k of[-1,1])for(let j=0;j<7;j++)kus(sz,kv(.52,.46,.2,.05),mat(0xa8957a),k*2.36,-2.05+j*.52,.76);
 kus(sz,kv(5.6,.36,1.7,.08),mRim,0,-2.48,.4);kus(sz,kv(4.7,.34,.5,.06),mDrevo,0,2.22,0);
 const P=[[0,1.62],[.3,1.6],[.52,1.48],[.6,1.15],[.66,.6],[.8,.15],[1.04,-.18],[1.22,-.34],[1.2,-.46],[1.06,-.44],[.9,-.2],[.62,.3],[.48,1.1],[0,1.4]].map(p=>new T.Vector2(...p));
 kus(zvonG,new T.LatheGeometry(P,48),zvonM,0,-1.75,0);for(const[r,y]of[[1.1,-2],[.69,-1.25],[.61,-.55]])kus(zvonG,new T.TorusGeometry(r,.035,8,48),zvonM,0,y,0,PI/2);
 kus(zvonG,new T.TorusGeometry(.24,.09,10,20),zvonM,0,-.02,0);kus(zvonG,va(.05,.05,1.3,10),zvonM,0,-1.4,0);kus(zvonG,gu(.19),zvonM,0,-2.1,0);for(const x of[-.2,.2])kus(sz,kv(.1,.6,.56,.02),mat(0x2a2a30,{metalness:.6,roughness:.4}),x,2.05,0);
 zvonG.position.y=1.95;zvonG.children.forEach(e=>e.position.y-=0)}
const kvapkaG=new T.LatheGeometry([[0,-.08],[.05,-.065],[.075,-.02],[.06,.025],[.025,.08],[0,.17]].map(p=>new T.Vector2(...p)),12),kvapky=[...Array(12)].map(()=>kus(sz,kvapkaG,sv(0xffa030)));const kluze=[...Array(3)].map((_,i)=>{const e=kus(sz,gu(.3,16),sv(0xff6a14),[-.7,.15,.85][i],-2.29,[.75,.95,.65][i]);e.castShadow=false;return e});
const zPl=[...Array(46)].map((_,i)=>{const e=sprit(sz,plamenT,0xff3c30);e.renderOrder=2;return e}),zSv=sprit(sz,ziarT,0xff6a14),zIsk=[...Array(60)].map(()=>sprit(sz,ziarT,0xffc060));
const zLampa=new T.PointLight(0xff6a18,14,14,1.5);sz.add(zLampa);
const zvon=(t,u)=>{const k=os(u,0,1.6);zvonM.emissiveIntensity=.06+.72*k;zvonG.rotation.z=.035*Math.sin(t*3.4);zSv.position.set(0,.1,.9);zSv.scale.set(5,5,1);zSv.material.opacity=.12+.2*k+.02*Math.sin(t*12);zLampa.position.set(0,-1.6,2);zLampa.intensity=6+5*k+Math.sin(t*13);
 zPl.forEach((e,i)=>{const z=fr(t*(1.1+R(i))+R(i+3)),x=mix(-2.6,2.6,R(i+1)),v=(.7+1*R(i+2))*(.6+.6*Math.sin(z*PI));e.position.set(x+.15*Math.sin(t*6+i),-2.9+v*.6+z*.5,-1.5-R(i+4));e.scale.set(v*.8,v*1.6,1);e.material.opacity=.42*Math.sin(z*PI)});
 kvapky.forEach((e,i)=>{const d=[-.7,.15,.85][i%3],z=fr(t*1.15+R(i)),y0=1.95-2.2,y=z<.35?y0-.04*z:y0-((z-.35)/.65)**2*(y0+2.24);e.position.set(d,y,[.75,.95,.65][i%3]);const rast=z<.35?z/.35:1;e.scale.set(rast*1.15,rast*(z<.35?1:1.45),rast)});
 kluze.forEach((e,i)=>e.scale.set((.4+.9*k)*(1+.06*Math.sin(t*5+i)),.13,.6+.6*k));
 zIsk.forEach((e,i)=>{const z=fr(t*(.3+.4*R(i))+R(i+9));e.position.set(mix(-3,3,R(i+1))+.2*Math.sin(t*3+i),-2.4+z*6,1.3+R(i+2));const v=.05+.08*R(i+3);e.scale.set(v,v,1);e.material.opacity=1-z});
 Kz.position.set(mix(1.6,.4,os(u,0,1.8)),.1,mix(16.4,14.6,os(u,0,1.8)));Kz.lookAt(0,.3,0);Kz.setViewOffset(W,V,0,-190,W,V);Kz.updateMatrixWorld();return[sz,Kz]};
// ---------- text ----------
const tit=(t,rr,y=470)=>rr.forEach(([x,f],i)=>{const k=os(t,-.12+i*.12,.16+i*.12);riadok(x,64,y+i*122+(1-k)*30,118,f,700,k,W-100)});
// ---------- zábery ----------
const CEL=[.6,7.6,0];
film('mesto',[
 {veta:0,kres(t,d){const g=window.cas||t,k=os(t,-.5,d+.6);cisti(g);svetlo('noc',{c:0xcfdcff,i:3.5,p:[-11,13,12],h:1,k:0x5a80ff,ki:1.5});hradStav(g,zrucanina);voda(g,.6);
   pol(m3([6,15,66],[2.5,14,69],k),CEL,27.2,-140);return[s,K]},
  text(t){tit(t+.3,[['HRAD',B],['BEZ STRECHY',ZL]])}},
 {veta:1,kres(t,d){const g=window.cas||t,k=os(t,1.3,d-.5);cisti(g);svetlo('vecer',{c:0xffb080,i:1.9,p:[12,9,11],h:.75,hc:0x7a78d0,fog:0x3a2c60,ki:1});hradStav(g,()=>LIT);voda(g,.55);
   komin(g,1);iskry(t,Math.round(mix(60,150,os(t,.3,2.5))));tlej(g,i=>os(t,1.7+i*.33,3+i*.36)*(i===6?.6:1));
   pol(m3(m3([8.6,8.4,16.5],[8,8.8,18],t/d),[5,13.5,60],k),m3([4.6,6.5,2],[.8,8.4,0],k),30,mix(-150,-120,k));return[s,K]},
  text(t){tit(t,[['APRÍL 1800',ZL]])}},
 {veta:2,kres(t,d){const g=window.cas||t,rez=Math.min(2.05,d*.54);if(t>=rez)return zvon(g,t-rez);
   cisti(g);svetlo('ohen',{c:0xff8a50,i:1.5,p:[9,9,12],h:.55,hc:0x8a60a0,fog:0x3a1830,k:0xff5a20,ki:1.3});
   const pad=o=>os(t,.75+(1-o.por)*.25+R(o.x*3+1)*.25,1.65+R(o.x*7)*.3),CELE=[KAP,HORIA.at(-1)],sila=o=>CELE.includes(o)?0:(.75+.25*os(t,0,.5))*(1-.35*pad(o)); // kaplnku a Archívnu baštu oheň ušetril
   hradStav(g,o=>{if(o===KAP)return LIT;const p=pad(o);return{stojí:p<.97,ruina:p>.55,zhar:.65+.2*Math.sin(g*9+o.x),pad:p,ziara:.14+.04*Math.sin(g*11+o.x*3)}});
   zrkadli();voda(g,.8,0xff7a28);ohen(g,sila);uhliky(g,1);
   lampy.forEach((l,i)=>{l.position.set([-2,1,4][i],[13,10,6][i],[1,2.5,4][i]);l.color.set(0xff6a18);l.intensity=16+3*Math.sin(g*13+i*2)});
   const k=t/rez;pol(m3([3,14,67],[1,13.5,63],k),m3([.4,8.4,0],[.2,8.5,0],k),30,-145);return[s,K]},
  text(t){tit(t,[['ROZTOPILI SA',B],['AJ ZVONY',ZL]])}},
 {veta:3,kres(t,d){const g=window.cas||t,k=os(t,-.6,d+.8);cisti(g);BREH.visible=true;svetlo('sumrak',{c:0xffc4a0,i:2.1,p:[-9,10,14],h:.85,hc:0x8490d8,fog:0x333670,ki:1.1});hradStav(g,zrucanina);voda(g,.5);
   pol(m3([-5,13.5,69],[1,13,66],k),m3([.3,8,0],[0,7.8,0],k),30,-95);
   // majitelia stoja na brehu pred kamerou
   const v=V3(0,1-(1560/V)*2,.5).unproject(K).sub(K.position).normalize(),vz=K.getWorldDirection(V3()),dist=24;BREH.position.copy(K.position).addScaledVector(v,dist/v.dot(vz));BREH.rotation.set(0,Math.atan2(K.position.x-BREH.position.x,K.position.z-BREH.position.z),0);BREH.scale.setScalar(1.13);
   const nie=os(t,d*.55,d*.64);
   MAJ.forEach((m,i)=>{m.z(i===2?-.5*nie:i===1?-.3*nie:.2,g,i)});
   const uk=os(t,.6,1.4);poza(MAJ[0],[.25,.15,.5],[.9+.12*Math.sin(g*2.4)*uk,.1,.55]);poza(MAJ[1],[.55,.1,.9],[.55,.1,.9]);poza(MAJ[2],[.3,.15,.6],[.5+.5*nie,.25+.35*nie,1.1]);
   MAJ[0].h.rotation.set(.22+.06*Math.sin(g*1.7),0,0);MAJ[1].h.rotation.set(.16+.1*Math.sin(g*3.1)*(1-nie),.3*Math.sin(g*1.1),0);MAJ[2].h.rotation.set(.14,Math.sin((t-d*.55)*8.5)*.5*nie,0);
   return[s,K]},
  text(t){tit(t,[['PRIVEĽMI',B],['DRAHÉ',ZL]])}},
 {veta:4,kres(t,d){const g=window.cas||t,k=os(t,-.3,d+.4);cisti(g);svetlo('den',{c:0xffd0a0,i:2.6,p:[10,11,12],h:.85,hc:0x8a96e0,fog:0x444884,ki:1.1});
   const zac=o=>o.zona==='s'?.25+[1.5,0,1,.5][PAL.indexOf(o)]*.95:o===CIT2?2.35:2.75,dopad=o=>zac(o)+.75;
   hradStav(g,o=>{if(o.zona==='d')return LIT;const u=clamp((t-zac(o))/.75);return{stojí:u>0,ruina:u<1,zdvih:(1-u*u)*2+(u>=1?.09*Math.sin(clamp((t-dopad(o))/.3)*PI):0),lit:t>dopad(o)+.35}});voda(g,.55);
   let j=0;for(const o of HORIA.filter(o=>o.zona!=='d')){const a=(t-dopad(o))/.7;for(let i=0;i<14;i++,j++){const e=ISK[j],w=i/14*2*PI;e.visible=a>0&&a<1;e.position.set(o.x+Math.cos(w)*(o.w*.6+a*.6),o.y+o.h+.15+Math.abs(Math.sin(w*3))*.5*a,o.z+Math.sin(w)*(o.d*.6+a*.5)+.2);const v=.26*(1-a)+.04;e.scale.set(v,v,1);e.material.opacity=1-a}}
   pol(m3([-7,14,67],[-2,14.5,70],k),m3([0,8.1,0],CEL,k),30,-140);return[s,K]},
  text(t){tit(t,[['1814',ZL],['NOVÉ STRECHY',B]])}},
 {veta:5,kres(t,d){const g=window.cas||t,k=os(t,-.4,d+.8);cisti(g);svetlo('sumrak',{c:0xffb890,i:2.2,p:[-10,9,13],h:.85,hc:0x8490d8,fog:0x333670,ki:1.3});hradStav(g,hotovo);voda(g,.85);komin(g,.7);
   pol(m3([1,12.5,68],[6,15,78],k),m3([1,8,0],CEL,k),30,-130);return[s,K]},
  text(t){tit(t,[['KTORÝ HRAD',B],['BUDE ĎALŠÍ?',ZL]]);adresa(t-.9,'mesto',1390);zdroj(['Zdroj: Oravské múzeum','3D model je zjednodušený','Hlas: umelá inteligencia'],os(t,.9,1.2))}},
]);
