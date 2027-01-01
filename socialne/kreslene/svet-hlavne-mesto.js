// Dóm svätej Alžbety, Hodinová veža v Banskej Bystrici, meštianske domy, námestie za zlatej hodiny a rázcestník.
import{T,PI,R,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,svet,hranol,strom,lampa,napis}from'stavebnica';
const tex=(w,h,f,rx=1,ry=1)=>{const t=kan(w,h,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
// pestrá glazovaná škridla s kosoštvorcami
const vzor=(rx,ry)=>new T.MeshStandardMaterial({roughness:.45,envMapIntensity:.6,map:tex(256,256,q=>{const F=['#1f6b4a','#e8b63c','#8a3424','#f1e3c2'];q.fillStyle=F[2];q.fillRect(0,0,256,256);const S=16;for(let y=0;y<16;y++)for(let x=-1;x<17;x++){const X=x*S+(y%2)*S/2,u=((x+(y%2)*.5)%8+8)%8,d=Math.abs(u-4)+Math.abs(y%8-4);q.fillStyle=d<1.6?F[3]:d<3?F[1]:d<4.6?F[0]:F[2];q.beginPath();q.roundRect(X+.6,y*S,S-1.2,S+3,[0,0,7,7]);q.fill();q.fillStyle='#0004';q.fillRect(X+.6,y*S,S-1.2,2)}},rx,ry)});
const kamen=(c,rx=2,ry=3)=>new T.MeshStandardMaterial({roughness:.92,envMapIntensity:.3,map:tex(256,256,q=>{q.fillStyle=c;q.fillRect(0,0,256,256);for(let y=0;y<10;y++)for(let x=-1;x<6;x++){const v=R(x*11+y*37);q.fillStyle=v>.5?`rgba(255,244,214,${(v-.5)*.35})`:`rgba(90,62,40,${(.5-v)*.3})`;q.fillRect(x*51+(y%2)*25+1,y*25.6+1,49,24)}},rx,ry)});
const sklo=()=>new T.MeshBasicMaterial({toneMapped:false,map:tex(64,128,q=>{const a=q.createLinearGradient(0,0,0,128);a.addColorStop(0,'#ffd27a');a.addColorStop(1,'#ff8f3a');q.fillStyle=a;q.fillRect(0,0,64,128);q.strokeStyle='#5a3418';q.lineWidth=3;for(let y=8;y<128;y+=20){q.beginPath();q.moveTo(0,y);q.lineTo(64,y);q.stroke()}})});
/** Lomený oblúk: šírka w, výška po pätu oblúka h. */
const oblukT=(w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.quadraticCurveTo(w/2,h+w*.55,0,h+w*.9);s.quadraticCurveTo(-w/2,h+w*.55,-w/2,h);s.closePath();return s};
const okno=(g,m,ram,x,y,z,w,h,ry=0)=>{const o=new T.Group(),a=new T.ShapeGeometry(oblukT(w,h),12),u=a.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/w+.5,u.getY(i)/(h+w*.9));
 const R0=kus(o,new T.ExtrudeGeometry(oblukT(w+.16,h+.02),{depth:.08,bevelEnabled:false}),ram,0,-.06,-.07);R0.castShadow=false;kus(o,a,m,0,0,.022);const p=mat(0x6a4a30);kus(o,kv(.035,h+w*.5,.03,.008),p,0,(h+w*.5)/2,.035);if(w>.5){for(const s of[-1,1])kus(o,kv(.03,h,.03,.008),p,s*w/4,h/2,.035);kus(o,new T.TorusGeometry(w*.17,.022,8,24),p,0,h+w*.3,.035)}o.position.set(x,y,z);o.rotation.y=ry;g.add(o)};
const fiala=(g,m,x,y,z,s=1)=>{kus(g,kv(.2*s,.5*s,.2*s,.02),m,x,y+.25*s,z);kus(g,new T.ConeGeometry(.17*s,.7*s,4),m,x,y+.85*s,z,0,PI/4);kus(g,gu(.055*s,8),m,x,y+1.22*s,z)};
const kriz=(g,x,y,z,s=1)=>{const m=lesk(0xf0c85a);kus(g,gu(.13*s,14),m,x,y,z);kus(g,va(.02*s,.03*s,.6*s,8),m,x,y+.35*s,z);kus(g,kv(.26*s,.05*s,.04*s,.01),m,x,y+.48*s,z)};
const rozeta=(g,m,ram,x,y,z,r)=>{kus(g,new T.CircleGeometry(r,32),m,x,y,z);kus(g,new T.TorusGeometry(r,r*.14,10,36),ram,x,y,z+.02);kus(g,new T.TorusGeometry(r*.4,r*.06,8,24),ram,x,y,z+.03);for(let i=0;i<6;i++)kus(g,kv(r*2,r*.07,.03,.008),ram,x,y,z+.015,0,0,i*PI/6)};
/** Dóm svätej Alžbety: priečelie smeruje k +z, severná (ľavá) veža je vyššia s barokovou helmicou. Výška asi 13. */
export const domAlzbety=()=>{const g=new T.Group(),m=kamen('#dcb98a'),m2=kamen('#e9cda0',1,2),ram=mat(0xf6e4c0,{roughness:.8}),tm=mat(0x9a7650),med=mat(0x4f9c86,{roughness:.45,envMapIntensity:.8}),ok=sklo(),st=vzor(3,2);
 const strecha=(L,b,h,x,y,z,ry)=>{const e=new T.Group();kus(e,hranol(L-.06,b-.06,h-.04),m,0,0,0);const u=Math.atan2(h,b/2),d=Math.hypot(b/2,h);for(const s of[-1,1])kus(e,new T.BoxGeometry(L,d+.08,.09),st,0,h/2+.02,s*(b/4+.025),-s*(PI/2-u),0,0);kus(e,ka(.07,L),mat(0x1f6b4a),0,h+.05,0,0,0,PI/2);for(let i=0;i<=L/.45;i++)kus(e,new T.ConeGeometry(.045,.22,6),lesk(0xe8b63c),-L/2+i*.45,h+.2,0);e.position.set(x,y,z);e.rotation.y=ry;g.add(e)};
 kus(g,kv(5.2,.3,7.2,.05),tm,0,.15,-2.9);
 // loď a priečna loď so strmými strechami
 kus(g,kv(4.4,4.6,6.4,.04),m,0,2.3,-3.2);strecha(6.5,4.8,3.6,0,4.6,-3.2,PI/2);
 kus(g,kv(7.4,4.6,2.4,.04),m,0,2.3,-3.8);strecha(7.6,2.7,3,0,4.55,-3.8,0);
 for(const s of[-1,1]){okno(g,ok,ram,s*3.73,1.2,-3.8,.9,2.1,s*PI/2);for(const z of[-1.5,-2.3,-5.6])okno(g,ok,ram,s*2.22,1.1,z,.46,2,s*PI/2);for(const z of[-1.1,-1.95,-2.55,-5.05,-6.25]){kus(g,kv(.5,3.9,.2,.03),m2,s*2.35,1.95,z);fiala(g,ram,s*2.45,3.9,z,.8)}
  for(const z of[-2.62,-4.98]){kus(g,kv(.28,4.4,.28,.03),m2,s*3.66,2.2,z);fiala(g,ram,s*3.66,4.4,z)}
  const c=kus(g,new T.ShapeGeometry(new T.Shape([new T.Vector2(-1.2,0),new T.Vector2(1.2,0),new T.Vector2(0,2.6)])),m2,s*3.815,4.6,-3.8,0,s*PI/2);c.castShadow=false;rozeta(g,ok,ram,s*3.85,5.4,-3.8,.001);kus(g,gu(.01),ram,s*3.85,5.4,-3.8);okno(g,ok,ram,s*3.83,4.85,-3.8,.46,.6,s*PI/2);fiala(g,ram,s*3.8,7.1,-3.8)}
 // štít priečelia s rozetou
 {const sh=new T.Shape([new T.Vector2(-2.3,0),new T.Vector2(2.3,0),new T.Vector2(0,3.55)]);kus(g,new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),m2,0,4.6,-.16);const L=Math.hypot(2.3,3.55),u=Math.atan2(3.55,2.3);for(const s of[-1,1]){kus(g,kv(L,.16,.4,.03),ram,s*1.15,6.38,0,0,0,-s*u);for(const k of[.25,.5,.75])fiala(g,ram,s*2.3*(1-k),4.5+3.55*k,.05,.55)}fiala(g,ram,0,8.05,0,.9);kriz(g,0,9.35,0,.8)}
 rozeta(g,ok,ram,0,5.75,.17,.66);okno(g,ok,ram,0,6.6,.18,.24,.25);
 // rímsy, veľké okno a portál
 for(const y of[4.6,2.9])kus(g,kv(3.9,.16,.4,.03),ram,0,y,.05);okno(g,ok,ram,0,3.03,.08,1.5,.25);
 for(let i=0;i<3;i++){const w=2.1-i*.34,h=1.5-i*.17;kus(g,new T.ExtrudeGeometry(oblukT(w,h),{depth:.1,bevelEnabled:false}),[m2,ram,tm][i],0,.2,.02+i*.085)}
 kus(g,new T.ShapeGeometry(oblukT(1,.95)),mat(0x5a3018),0,.2,.31);kus(g,new T.ShapeGeometry(oblukT(.9,.08)),ok,0,1.25,.315);kus(g,kv(.035,1.05,.02,.005),tm,0,.72,.32);for(const s of[-1,1]){kus(g,gu(.05,8),lesk(0xe8c25a),s*.1,.75,.33);fiala(g,ram,s*1.22,1.7,.2,.7);kus(g,kv(.18,1.7,.18,.02),ram,s*1.22,.9,.2)}
 for(let i=0;i<3;i++)kus(g,kv(2.9-i*.3,.1,.5,.02),mat(0xcdbb9c),0,.05+i*.08,.75-i*.18);
 // veže: severná vyššia s barokovou helmicou, južná nižšia
 const veza=(x,h,sever)=>{const w=1.9;kus(g,kv(w,h,w,.05),m,x,h/2,-.55);for(const y of[2.9,4.6,h-1.9,h])kus(g,kv(w+.22,.16,w+.22,.03),ram,x,y,-.55);
  for(const a of[-1,1])for(const b of[-1,1]){kus(g,kv(.28,h*.62,.28,.03),m2,x+a*w/2,h*.31,-.55+b*w/2);fiala(g,ram,x+a*w/2,h*.62,-.55+b*w/2,.75);fiala(g,ram,x+a*(w/2),h,-.55+b*(w/2),.85)}
  for(const[y,s,v]of[[.9,.46,1],[3.2,.44,.8],[h-1.65,.62,.8]]){okno(g,ok,ram,x,y,.43,s,v);okno(g,ok,ram,x+Math.sign(x)*.97,y,-.55,s,v,Math.sign(x)*PI/2)}
  rozeta(g,mat(0xfff6df),lesk(0x8a6a30),x,h-2.5,.43,.34);kus(g,kv(.03,.25,.02,.005),mat(0x222222),x,h-2.41,.48);kus(g,kv(.18,.03,.02,.005),mat(0x222222),x+.08,h-2.5,.48);
  const o=sever?1.5:.9;kus(g,va(.78,.84,o,8),m2,x,h+o/2,-.55,0,PI/8);for(let i=0;i<4;i++)okno(g,ok,ram,x+.79*Math.sin(i*PI/2),h+.2,-.55+.79*Math.cos(i*PI/2),.34,o-.75,i*PI/2);kus(g,va(.94,.94,.14,8),ram,x,h+o,-.55,0,PI/8);
  const tvarH=sever?[[.86,0],[1,.22],[.92,.6],[.55,.95],[.28,1.2],[.3,1.35],[.42,1.42],[.4,1.5],[.4,1.95],[.5,2],[.58,2.2],[.45,2.5],[.16,2.72],[.1,3],[.18,3.15],[.06,3.35],[.04,3.9],[0,3.9]]:[[.9,0],[.86,.22],[.62,.55],[.3,.72],[.22,.8],[.24,1.15],[.34,1.2],[.25,1.4],[.08,1.6],[.04,2],[0,2]];
  kus(g,new T.LatheGeometry(tvarH.map(p=>new T.Vector2(...p)),16),med,x,h+o+.05,-.55);for(let i=0;i<4;i++)kus(g,gu(.09,10),sv(0xffd27a),x+(sever?.41:.23)*Math.sin(i*PI/2),h+o+(sever?1.75:1.0),-.55+(sever?.41:.23)*Math.cos(i*PI/2));kriz(g,x,h+o+(sever?3.95:2.05),-.55,sever?1:.75)};
 veza(-2.75,8.2,true);veza(2.75,6.6,false);return g};
/** Meštiansky dom námestia: šírka w, výška h, priečelie k +z. */
export const mestiansky=(w,h,c,kr,i=0)=>{const g=new T.Group(),m=mat(c,{roughness:.95}),b=mat(0xfbf3e2),ok=sv(0xffc368),tm=mat(0x4a3428);kus(g,kv(w,h,1.6,.04),m,0,h/2,-.8);kus(g,kv(w+.08,.34,1.68,.03),mat(0x9a8574),0,.17,-.8);kus(g,kv(w+.16,.14,1.76,.03),b,0,h,-.8);kus(g,kv(w+.06,.07,1.66,.02),b,0,1.15,-.8);
 kus(g,hranol(w+.1,1.8,.85),mat(kr,{roughness:.8}),0,h+.05,-.8);kus(g,kv(.22,.55,.22,.02),mat(0xa65a42),w*.28,h+.8,-.9);
 const n=Math.max(2,Math.round(w/.6)),p=Math.max(1,Math.round((h-1.2)/.8));for(let a=0;a<n;a++)for(let j=0;j<p;j++){const x=-w/2+(a+.5)*w/n,y=1.6+j*(h-1.35)/p;kus(g,kv(.34,.5,.05,.02),b,x,y,.01);kus(g,kv(.24,.4,.03,.008),R(i*31+a*7+j)>.3?ok:mat(0x5a6a88,{roughness:.2}),x,y,.035);kus(g,kv(.02,.4,.02,.004),b,x,y,.055);kus(g,kv(.4,.07,.1,.015),b,x,y+.3,.03)}
 const d=new T.ShapeGeometry(oblukT(.44,.52));kus(g,d,tm,-w*.22,.05,.03);kus(g,kv(.5,.42,.04,.01),ok,w*.22,.62,.02);kus(g,kv(.66,.1,.34,.03),mat([0xc8324a,0x2f7d6a,0x355f9a][i%3]),w*.22,.95,.14,.35);return g};
/** Model Košíc na mapu: Dóm s domami námestia na tanieri. */
export const modelKE=()=>{const g=new T.Group();kus(g,va(1.15,1.25,.1,32),mat(0xcdb894),0,.03,0);const d=domAlzbety();d.scale.setScalar(.17);d.position.set(0,.06,.3);d.rotation.y=-.3;g.add(d);
 [[-.95,.1,.9,0xe9a96a],[.95,0,-.9,0xf2d38a],[-.75,.6,.5,0xbfd3e0],[.75,.6,-.5,0xeab8a0]].forEach(([x,z,ry,c],i)=>{const h=mestiansky(1.6,1.9,c,0xa8452f,i);h.scale.setScalar(.28);h.position.set(x,.06,z);h.rotation.y=ry;g.add(h)});svit(g,0xffb24a,0,1,.9,4,.22).material.depthTest=false;g.scale.setScalar(1.12);return g};
/** Hodinová veža v Banskej Bystrici, mierne naklonená. */
export const hodinovaVeza=()=>{const g=new T.Group(),m=kamen('#f0d8a8',1,3),b=mat(0xfbf3e2),st=mat(0xa83a2c,{roughness:.6}),tm=mat(0x3a2a22),ok=sv(0xffc368);kus(g,kv(1.25,4.4,1.25,.04),m,0,2.2,0);for(const y of[.25,1.5,3,4.4])kus(g,kv(1.4,.14,1.4,.03),b,0,y,0);
 for(let i=0;i<4;i++){const e=new T.Group();e.rotation.y=i*PI/2;kus(e,new T.ShapeGeometry(oblukT(.5,.55)),tm,0,.3,.635);for(const y of[1.85,2.4])kus(e,kv(.22,.34,.03,.008),ok,0,y,.635);kus(e,new T.CircleGeometry(.42,32),sv(0xfffaf0),0,3.65,.65);kus(e,new T.TorusGeometry(.42,.06,10,36),lesk(0x3a2a22),0,3.65,.66);for(let j=0;j<12;j++)kus(e,kv(.025,.08,.01,.004),tm,.33*Math.sin(j*PI/6),3.65+.33*Math.cos(j*PI/6),.665,0,0,-j*PI/6);kus(e,kv(.04,.3,.02,.005),tm,0,3.77,.675);kus(e,kv(.22,.05,.02,.005),tm,.09,3.65,.68);g.add(e)}
 kus(g,kv(1.75,.14,1.75,.03),b,0,4.6,0);for(let i=0;i<4;i++){const e=new T.Group();e.rotation.y=i*PI/2;for(let x=-.8;x<=.8;x+=.2)kus(e,kv(.04,.32,.04,.008),tm,x,4.83,.82);kus(e,kv(1.72,.06,.08,.015),tm,0,5,.82);g.add(e)}
 kus(g,kv(.95,.85,.95,.03),m,0,5.08,0);for(let i=0;i<4;i++)kus(g,new T.ShapeGeometry(oblukT(.28,.28)),ok,.48*Math.sin(i*PI/2),4.88,.48*Math.cos(i*PI/2),0,i*PI/2);
 kus(g,new T.LatheGeometry([[.72,0],[.78,.18],[.6,.5],[.26,.72],[.22,.85],[.3,.95],[.28,1.05],[.08,1.25],[.04,1.9],[0,1.9]].map(p=>new T.Vector2(...p)),16),st,0,5.5,0);kriz(g,0,7.45,0,.8);return g};
export const modelBB=()=>{const g=new T.Group();kus(g,va(1.15,1.25,.1,32),mat(0xcdb894),0,.03,0);const v=hodinovaVeza();v.scale.setScalar(.31);v.position.set(0,.06,.1);v.rotation.set(0,.35,-.07);g.add(v);
 [[-.8,-.25,.35,0xe9a96a],[.8,-.25,-.35,0xbfd3e0],[-.75,.5,.8,0xf2d38a],[.75,.5,-.8,0xeab8a0]].forEach(([x,z,ry,c],i)=>{const h=mestiansky(1.7,1.9,c,0xa8452f,i+1);h.scale.setScalar(.34);h.position.set(x,.06,z);h.rotation.y=ry;g.add(h)});svit(g,0xff6ab8,0,1,.9,3.8,.2).material.depthTest=false;g.scale.setScalar(1.12);return g};
/** Hlavné košické námestie za zlatej hodiny. Vráti {s, zije(t)}. */
export const namestie=({dom=true,sd=.56,dx=0}={})=>{const s=svet({sl:[-11,8,9],R0:13,hm:0xe6ac84,n:['#28407c','#d9877a','#ffd48c'],si:3.4});
 const dl=tex(512,512,q=>{q.fillStyle='#8d7868';q.fillRect(0,0,512,512);for(let y=0;y<16;y++)for(let x=-1;x<16;x++){const v=R(x*13+y*29);q.fillStyle=`rgb(${176+46*v},${150+40*v},${128+34*v})`;q.beginPath();q.roundRect(x*34.2+(y%2)*17+2,y*32+2,30,28,9);q.fill()}},26,20);
 kus(s,new T.BoxGeometry(60,.1,44),new T.MeshStandardMaterial({map:dl,roughness:.9,envMapIntensity:.3}),0,-.03,-8).castShadow=false;
 if(dom){const d=domAlzbety();d.scale.setScalar(sd);d.position.set(dx,0,-12.5);d.rotation.y=-.12;s.add(d)}
 const C=[0xe9a96a,0xf2d38a,0xbfd3e0,0xeab8a0,0xcfe0b8,0xf4e4c8],KR=[0xa8452f,0x8a3b2d,0x6f4a5a];
 for(const k of[-1,1])for(let i=0;i<7;i++){const h=mestiansky(1.9+.5*R(i+k*9),2.5+1.1*R(i*3+k),C[(i*2+(k>0?1:0))%6],KR[i%3],i);h.position.set(k*(6.3-.17*i),0,-17+i*2.5);h.rotation.y=-k*1.05;s.add(h)}
 for(let i=0;i<9;i++){const h=mestiansky(2.4,2.6+1.4*R(i+40),C[(i+3)%6],KR[(i+1)%3],i+9);h.position.set(-11+i*2.75,0,-21-R(i));s.add(h)}
 for(const[x,z,v,i]of[[-3.9,-8.6,.85,1],[4,-8.4,.9,2],[-3.7,-3.4,.8,4],[3.8,-3,.75,6]]){strom(s,x,z,v,i);kus(s,va(.72,.8,.22,24),mat(0xb9a58c),x,.1,z);kus(s,va(.62,.62,.06,24),mat(0x5f8a45),x,.23,z)}
 lampa(s,-2.75,-1.6);lampa(s,2.75,-1.6,PI);
 // fontána s kvapkami
 const F=new T.Group(),km=mat(0xd8c7ac);kus(F,va(1.05,1.15,.28,36),km,0,.14,0);kus(F,va(.95,.95,.04,36),lesk(0x6fc4e0),0,.29,0);kus(F,va(.12,.18,.6,16),km,0,.5,0);kus(F,va(.35,.18,.1,24),km,0,.82,0);F.position.set(2.2,0,-5.6);F.scale.setScalar(.85);s.add(F);
 const K=[...Array(56)].map(()=>kus(F,gu(.032,6),sv(0xd8f4ff),0,.9,0));K.forEach(e=>e.castShadow=false);
 // holuby
 const H=[[-1.9,-2.2],[-1.5,-2.7],[1.6,-2],[2,-4],[-2.4,-5.4]].map(([x,z],i)=>{const h=new T.Group(),p=mat(0x8d97a8);kus(h,gu(.1,12),p,0,.13,0,0,0,0,[1,.85,1.5]);const hl=new T.Group();hl.position.set(0,.2,.11);kus(hl,gu(.055,10),mat(0x68738a));kus(hl,new T.ConeGeometry(.018,.06,6),mat(0xffb02e),0,-.005,.07,PI/2);h.add(hl);h.position.set(x,0,z);h.rotation.y=R(i)*6;s.add(h);return hl});
 return{s,zije(t){K.forEach((e,i)=>{const u=(t*.8+i/56)%1,a=i*2.4;e.position.set(Math.cos(a)*u*.75,.9+1.9*u-2.4*u*u,Math.sin(a)*u*.75)});H.forEach((h,i)=>{h.rotation.x=.9*Math.max(0,Math.sin(t*5+i*2))})}}};
/** Smerová tabuľa so šípkou: smer 1 doprava, −1 doľava. */
export const tabula=(g,s,y,c,smer)=>{const t=new T.Group();kus(t,kv(2.35,.56,.1,.05),lesk(c),0,0,0);const h=kus(t,new T.CylinderGeometry(.4,.4,.1,3),lesk(c),smer*1.2,0,0,PI/2,smer>0?PI/2:-PI/2,0);h.scale.set(1,1,.8);napis(t,s,0,0,.07,2.2,{v:92,f:'#0a1430',pomer:4.2});t.position.set(smer*.5,y,.3);g.add(t);return t};
