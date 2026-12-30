import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,maskot,poza,izba,smrek,kam,pohlad,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const Z='Zdroj: Mineralia Slovaca 2/2012, ŠGÚDŠ',ZL='#ffd23e',MO='#bfe3ff';
// ---------- krajina so svahom ----------
const obloha=(bg,{sl=[-8,11,8],si=2.3,fg,hem=[0xcfd8ff,0x5a5058],hi=.7,R0=12,oblaky=0xb9b4d0}={})=>{const s=izba({bg,sl,si,R0,am:.4,hem,hi,kon:0x8aa6ff,fg});const ob=[];for(let i=0;i<5;i++){const o=new T.Group();for(let j=0;j<6;j++)kus(o,gu(1.1+.7*R(i*9+j),16),new T.MeshBasicMaterial({color:oblaky,fog:false}),(j-2.5)*1.25,.35*Math.sin(j*2),0).castShadow=false;o.position.set(-20+i*10,14+4*R(i+3),-55);o.scale.set(1,.45,1);s.add(o);ob.push(o)}s.userData=ob;return s};
const sum=(x,z)=>Math.sin(x*.71+z*.33)*.5+Math.sin(x*.23-z*.61+2)*.8+Math.sin(x*1.7+z*1.3)*.16;
/** Výška: rovina s mestečkom, za ňou svah a hrebeň. */
let HK=1; // strmosť svahu (prvý záber má kopec vyšší)
const H=(x,z)=>{const u=Math.max(0,-z-1.5);return u*u/(u+1.6)*.55*HK*(1-.35*os(u,13,20))+.14*sum(x,z)*os(u,0,4)+Math.max(0,Math.abs(x)-9)*.22};
const siet=(g,farba)=>{const p=g.attributes.position,c=[],C=new T.Color();for(let i=0;i<p.count;i++){C.set(farba(p.getX(i),p.getZ(i),p.getY(i),i));C.multiplyScalar(.93+.14*R(i));c.push(C.r,C.g,C.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return new T.MeshStandardMaterial({vertexColors:true,roughness:.95,envMapIntensity:.25,side:T.DoubleSide})};
const teren=(s,farba)=>{const g=new T.PlaneGeometry(64,52,160,150);g.rotateX(-PI/2);g.translate(0,0,-12);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));const e=kus(s,g,siet(g,farba));e.castShadow=false;return e};
/** Zosuvný prúd: jazyk zeme od odlučnej hrany po čelo. daj(m) ho posunie dolu svahom. */
const Z0=-12,Z1=-2.6,sirka=v=>3.4*Math.pow(Math.sin(PI*(.08+.84*v)),.6)*(1+.1*Math.sin(v*23));
const vZosuve=(x,z)=>{const v=(z-Z0)/(Z1-Z0);return v>0&&v<1&&Math.abs(x)<sirka(v)};
const jazyk=(s,farba)=>{const nx=60,nv=90,g=new T.PlaneGeometry(1,1,nx,nv),p=g.attributes.position,U=[];for(let i=0;i<p.count;i++)U.push([p.getX(i)*2,p.getY(i)+.5]);
 const hrb=(u,v,m)=>(.09+.13*Math.sin(v*31+u*2)*Math.sin(v*11)+.5*os(v,.75,.95)*os(m,0,2))*Math.sqrt(Math.max(0,1-u*u))*os(m,0,.5)+.035;
 const poloz=m=>{for(let i=0;i<p.count;i++){const[u,v]=U[i],x=u*sirka(v),z=mix(Z1,Z0,v)+m;p.setXYZ(i,x,H(x,z)+hrb(u,1-v,m),z)}p.needsUpdate=true;g.computeVertexNormals()};
 poloz(0);const e=kus(s,g,siet(g,(x,z,y,i)=>farba(x,z,y,U[i][0],U[i][1])));e.castShadow=false;return{e,daj(m){poloz(m)},y:(x,z,m)=>{const v=(z-m-Z1)/(Z0-Z1);return H(x,z)+hrb(x/sirka(clamp(v)),1-v,m)}}};
const hora=(s,x,z,r,h,c,sneh=true)=>{const g=new T.ConeGeometry(r,h,40,14,true),p=g.attributes.position,col=[],C=new T.Color();for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),u=(p.getY(i)+h/2)/h,n=1+.16*Math.sin(a*5+u*7+x)+.08*Math.sin(a*11-u*13);if(u<.98)p.setXYZ(i,p.getX(i)*n,p.getY(i),p.getZ(i)*n);C.set(sneh&&u>.62+.08*Math.sin(a*6)+.05*Math.sin(a*13)?0xf3f4ff:c);col.push(C.r,C.g,C.b)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));const q=g.toNonIndexed();q.computeVertexNormals();kus(s,q,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}),x,h/2-1,z).castShadow=false};
const les=(s,body,farby=[0x2b5f46,0x336d4c,0x3d7c53],sneh)=>{const n=body.length,M=new T.Matrix4(),Q=new T.Quaternion();[[.42,.62,.5],[.33,.56,.82],[.22,.5,1.12]].forEach(([a,h,y],k)=>{const g=new T.ConeGeometry(a,h,9);g.translate(0,y,0);const e=new T.InstancedMesh(g,mat(sneh&&k===2?0xe8eefc:farby[k],{roughness:1}),n);body.forEach((b,i)=>{M.compose(new T.Vector3(b[0],b[1]-.08,b[2]),Q,new T.Vector3(b[3],b[3],b[3]));e.setMatrixAt(i,M)});e.castShadow=e.receiveShadow=true;e.frustumCulled=false;s.add(e)})};
const rozsyp=(n,x0,x1,z0,z1,ok,sem=0,m=.55,md=.45)=>{const o=[];for(let i=0;i<n*6&&o.length<n;i++){const x=mix(x0,x1,R(i+sem)),z=mix(z0,z1,R(i+sem+5000));if(ok(x,z))o.push([x,H(x,z),z,m+md*R(i+7)])}return o};
const smrekNa=(g,x,y,z,v,sneh)=>{const o=new T.Group();smrek(o,0,0,v);if(sneh)kus(o.children[0],new T.ConeGeometry(.22,.4,12),mat(0xf0f4ff),0,3.2,0);o.position.set(x,y,z);g.add(o);return o};
const stlp=()=>{const g=new T.Group(),d=mat(0x6b4630);kus(g,va(.045,.06,1.5,8),d,0,.75,0);kus(g,kv(.5,.05,.05,.01),d,0,1.4,0);for(const x of[-.2,.2])kus(g,gu(.035,8),lesk(0xdfe8ee),x,1.47,0);return g};
const plotik=(n=6)=>{const g=new T.Group(),d=mat(0x8a6038);for(let i=0;i<n;i++)kus(g,kv(.07,.42,.05,.015),d,(i-(n-1)/2)*.2,.2,0);for(const y of[.14,.32])kus(g,kv(n*.2,.045,.03,.01),d,0,y,.03);return g};
/** Kostol s tmavou strechou. */
const kostol=(g,x,z,sn)=>{const k=new T.Group(),b=mat(0xf6ead0);kus(k,kv(.7,2,.7,.03),b,0,1,0);const st=new T.ConeGeometry(.6,1.1,4);st.rotateY(PI/4);kus(k,st,mat(sn?0xdfe6f6:0x8a3b2d),0,2.55,0);kus(k,va(.018,.018,.34,6),lesk(0xf0bf45),0,3.2,0);kus(k,kv(.19,.035,.035,.008),lesk(0xf0bf45),0,3.26,0);kus(k,kv(.9,.9,1.4,.03),b,0,.45,-1);for(const s of[-1,1])kus(k,kv(.6,.08,1.5,.02),mat(sn?0xe8eefc:0x8a3b2d),s*.24,1.1,-1,0,0,s*-.65);kus(k,kv(.2,.34,.04,.015),sv(0xffd590),0,1.5,.36);kus(k,kv(.28,.5,.04,.015),mat(0x6a3520),0,.25,.36);k.position.set(x,0,z);g.add(k);return k};
/** Banská ťažná veža. */
const veza=(g,x,z)=>{const k=new T.Group(),m=mat(0x3a3a52,{roughness:.5});for(const s of[-1,1])for(const t of[-1,1])kus(k,va(.04,.05,2.6,8),m,s*.28,1.28,t*.28,-t*.09,0,s*.09);for(const y of[.6,1.3,2])for(const s of[-1,1]){const w=.66-y*.14;kus(k,kv(w,.045,.045,.01),m,0,y,s*w/2);kus(k,kv(.045,.045,w,.01),m,s*w/2,y,0)}const koleso=new T.Group();koleso.position.y=2.75;kus(koleso,new T.TorusGeometry(.3,.035,8,28),lesk(0xc4543c),0,0,0);for(let i=0;i<4;i++)kus(koleso,kv(.03,.58,.03,.008),m,0,0,0,0,0,i*PI/4);k.add(koleso);kus(k,kv(1.1,.6,.8,.03),mat(0xb8745a),.8,.3,0);kus(k,kv(1.2,.08,.9,.02),mat(0xe8eefc),.8,.64,0);k.position.set(x,0,z);g.add(k);return koleso};
const kufor=c=>{const g=new T.Group();kus(g,kv(.36,.27,.14,.04),mat(c,{roughness:.6}),0,0,0);kus(g,new T.TorusGeometry(.055,.014,6,14,PI),mat(0x2a2028),0,.135,0);for(const x of[-.09,.09])kus(g,kv(.03,.28,.15,.008),mat(0xd8b070),x,0,0);return g};
const ciapka=(p,c)=>{kus(p.h,new T.SphereGeometry(.375,28,14,0,2*PI,0,1.15),mat(c,{roughness:1}),0,.06,-.02,-.2);kus(p.h,gu(.09,12),mat(0xf4f1ea),0,.45,-.08);kus(p.te,new T.TorusGeometry(.135,.055,10,24),mat(c),0,.57,.01,PI/2)};
// ========== 0: december 1960 ==========
const s0=(()=>{HK=1.6;const s=obloha(['#141c46','#4a5288','#b9a6c4'],{fg:[0x8a86ac,24,80],sl:[-9,10,8],si:1.9});
 teren(s,(x,z,y)=>y<.5?0xe6ecfb:Math.floor(y*1.1+.5*sum(x,z))%2?0xb6c0e2:0xe6ecfb);
 les(s,rozsyp(1100,-24,24,-34,-3,(x,z)=>(!vZosuve(x,z)&&Math.abs(x)>3.6)||z<-13,3),[0x254a42,0x2d5a4c,0x376654],true);
 for(const[x,z,r,h]of[[-15,-44,11,17],[2,-50,14,21],[18,-42,11,15]])hora(s,x,z,r,h,0x55608c);
 for(const[x,z,v]of[[-1.8,-4,.42],[.9,-5.3,.46],[-.5,-7,.4],[2,-7.8,.45],[1.7,-3.8,.38],[-2.3,-8.6,.42]])smrekNa(s,x,H(x,z),z,v,true);
 for(let i=0;i<4;i++){const p=plotik(7),x=-2.2+i*1.45,z=-2.9;p.position.set(x,H(x,z),z);s.add(p)}
 const F=[0xf4d9a8,0xdfe6d2,0xe9c7a0,0xc7d6e8,0xe8b4a0];const domy=[[-3.3,.2,.3],[-1.2,-.7,.1],[1.3,-.4,-.2],[3.4,.4,-.45],[-4.2,3,.55],[-2,2.2,.25],[2.3,2.4,-.3],[4.4,3.4,-.6],[-5.4,-1.4,.4],[5.5,-1.2,-.4]];domy.forEach(([x,z,ry],i)=>domcek(s,x,z,F[i%5],0xe4eafa,ry,.95));
 kostol(s,.35,1,true);const kol=veza(s,-5,-.2);
 for(const[x,z]of[[-1.3,4],[1.6,4.1]]){const g=new T.Group();kus(g,va(.03,.045,1.6,8),mat(0x27324a),0,.8,0);kus(g,gu(.09,12),sv(0xffe3a0),0,1.65,0);svit(g,0xffc266,0,1.65,.05,1.7,.6);g.position.set(x,0,z);s.add(g)}
 const dym=domy.slice(0,8).flatMap(([x,z,ry],j)=>[0,1,2].map(i=>{const e=kus(s,gu(.12,10),new T.MeshBasicMaterial({color:0xd8d4ea,transparent:true,depthWrite:false}),0,0,0);e.castShadow=false;e.userData=[x+.38*Math.cos(ry),z-.2,i/3+j*.13];return e}));
 const lud=[clovek({tr:0xb4453c,typ:'dlhe',vl:0x4a2416,s:.55}),clovek({tr:0x3f6fb0,typ:'kratke',vl:0x2a1c14,s:.6}),clovek({tr:0x5a7a4a,typ:'strapate',vl:0x7a3a1c,s:.42})];ciapka(lud[0],0x2f6f5a);ciapka(lud[1],0x8a3a3a);ciapka(lud[2],0xd89a3a);lud.forEach(p=>s.add(p.g));
 const vlocky=[...Array(420)].map(()=>{const e=kus(s,gu(.028,5),sv(0xffffff),0,0,0);e.castShadow=false;return e});
 // trhlina v svahu
 const lom=[...Array(27)].map((_,i)=>{const x=-3.4+i*.26,z=-6+1.4*((i-13)/13)**2+(i%2?.3:-.2)*(.5+R(i));return new T.Vector3(x,H(x,z)+.12,z)}),trh=new T.Group();s.add(trh);const dr=new T.CurvePath();for(let i=1;i<lom.length;i++)dr.add(new T.LineCurve3(lom[i-1],lom[i]));const tg=new T.TubeGeometry(dr,240,.14,7);kus(trh,tg,mat(0x3a2418),0,0,0);
 HK=1;return{s,lud,dym,vlocky,trh,kol}})(),k0=kam(36);
// ========== 1: rez svahom v daždi ==========
const prof=x=>.55+3.3*os(x,-3.2,3.6)+.14*Math.sin(x*1.7),ily=x=>prof(x)-1.5*Math.sin(PI*clamp((x+3.6)/7.4))-.1;
const s1=(()=>{const s=obloha(['#0d1230','#2b3860','#5a6a8c'],{si:1.5,hem:[0xaab8e8,0x3a3840],oblaky:0x4a5278,sl:[-5,9,12]});
 const tvarS=(f,g,x0,x1)=>{const sh=new T.Shape();sh.moveTo(x0,g(x0));for(let i=0;i<=60;i++){const x=mix(x0,x1,i/60);sh.lineTo(x,f(x))}for(let i=60;i>=0;i--){const x=mix(x0,x1,i/60);sh.lineTo(x,g(x))}return sh};
 const vrstva=(grp,f,g,c,x0=-9,x1=9,dz=0)=>kus(grp,new T.ExtrudeGeometry(tvarS(f,g,x0,x1),{depth:2.4,bevelEnabled:false}),mat(c,{roughness:1}),0,0,-2.4+dz);
 vrstva(s,x=>ily(x),x=>ily(x)-.42,0x8c93a8);vrstva(s,x=>ily(x)-.42,x=>-1.3+.2*Math.sin(x),0x6a5a58);vrstva(s,x=>-1.3+.2*Math.sin(x),()=>-9,0x4a3e46);
 for(let i=0;i<130;i++){const x=-6+12*R(i),top=ily(x)-.55,y=top-(top+4)*R(i+3);kus(s,new T.DodecahedronGeometry(.07+.13*R(i+5),0),mat([0x8d8078,0x5a4e54,0xa09088][i%3],{flatShading:true}),x,y,0,i,i*2,0,[1,.7,.4])}
 // vrch, ktorý sa pohne
 const hore=new T.Group();s.add(hore);vrstva(hore,x=>prof(x),x=>mix(ily(x),prof(x),.5),0x9a6a44,-3.5,3.7,.02);vrstva(hore,x=>mix(ily(x),prof(x),.5),x=>ily(x),0xc49a66,-3.5,3.7,.02);vrstva(hore,x=>prof(x)+.14,x=>prof(x),0x5f8a48,-3.5,3.7,.05);
 vrstva(s,x=>prof(x),x=>ily(x),0xa87c52,-9,-3.5);vrstva(s,x=>prof(x)+.14,x=>prof(x),0x5f8a48,-9,-3.5,.03);vrstva(s,x=>prof(x),x=>ily(x),0xa87c52,3.7,9);vrstva(s,x=>prof(x)+.14,x=>prof(x),0x5f8a48,3.7,9,.03);
 const stromy=[-1.5,-.4,.7,1.7,2.7,3.3].map((x,i)=>smrekNa(hore,x,prof(x)+.08,-.8-.6*(i%2),.5));
 [-3.2,-2.1].forEach((x,i)=>domcek(s,x,-.5,[0xf4d9a8,0xc7d6e8][i],0xa65a42,.1,.75).position.y=prof(x)+.12);smrekNa(s,5,prof(5),-1,.6);smrekNa(s,4.3,prof(4.3),-1.7,.5);
 // mraky, dážď a vsakovanie
 const mraky=[[-2.6,7.4],[.6,7.9],[3.2,7.2]].map(([x,y],i)=>{const o=new T.Group();for(let j=0;j<9;j++)kus(o,gu(.55+.3*R(i*9+j),20),mat([0x6a7096,0x7a80a4,0x5a6088][j%3],{roughness:1}),(j-4)*.34,.3*Math.sin(j*2.1),.3*Math.cos(j)).castShadow=false;o.position.set(x,y,-.6);s.add(o);return o});
 const dm=new T.MeshBasicMaterial({color:0xaee0ff,transparent:true,opacity:.75}),dazd=[...Array(260)].map(()=>{const e=kus(s,va(.01,.014,.22,5),dm,0,0,0,0,0,.12);e.castShadow=false;return e});
 const vsak=[...Array(90)].map(()=>{const e=kus(s,gu(.045,8),sv(0x6fd0ff),0,0,0,0,0,0,[1,1.5,.5]);e.castShadow=false;return e});
 const voda=[...Array(46)].map((_,i)=>{const x=-3.3+i*.148,e=kus(s,gu(.1,10),sv(0x3fb4ff),x,ily(x)+.02,.06,0,0,0,[1.2,.55,.4]);e.castShadow=false;return e}),lesky=[-2,0,2].map(x=>svit(s,0x4fc0ff,x,ily(x),.3,2,.4));
 return{s,hore,stromy,mraky,dazd,vsak,voda,lesky}})(),k1=kam(34);
// ========== 2: svah sa posúva ==========
const s2=(()=>{const s=obloha(['#1b2250','#5a5a90','#e8a890'],{fg:[0x8a7ca0,30,90],sl:[9,11,7],si:2.4});
 teren(s,(x,z,y)=>vZosuve(x,z)?0x6e4a32:y>.2&&R(Math.floor(x*1.1)*7+Math.floor(z*1.1)*13)>.55?0xdfe6f4:0x8a9a62);
 les(s,rozsyp(700,-24,24,-34,-1,(x,z)=>Math.abs(x)>4.4||z<-13.5,9),[0x2a5244,0x32604e,0x3c6e56]);for(const[x,z,r,h]of[[-15,-42,11,13],[4,-48,13,17],[19,-40,10,12]])hora(s,x,z,r,h,0x55608c);
 const J=jazyk(s,(x,z,y,u,v)=>Math.abs(u)>.86?0x5a3a28:R(Math.floor(x*1.6)*11+Math.floor(z*1.6)*3)>.62?0x84603e:v>.93?0x6e4a32:0x8f9c60);
 const veci=[];[[-2,-9.2],[-.5,-8],[1.6,-9.6],[.6,-10.6],[2.2,-6.8],[-1.9,-6],[-.2,-5],[1.3,-4.4],[-2.3,-3.8]].forEach(([x,z],i)=>veci.push([smrekNa(s,0,0,0,.55+.15*R(i)),x,z,i]));[[-.9,-7],[1,-5.8],[-1.2,-3.4]].forEach(([x,z],i)=>{const p=plotik(6);s.add(p);veci.push([p,x,z,i+9])});[[2,-4],[-.6,-9]].forEach(([x,z],i)=>{const p=stlp();s.add(p);veci.push([p,x,z,i+12])});
 const hrudy=[...Array(60)].map((_,i)=>{const e=kus(s,new T.DodecahedronGeometry(.08+.16*R(i+1),0),mat([0x6e4a32,0x8a6a48,0x9a9088][i%3],{flatShading:true}),0,0,0);return e});
 const dom_=domcek(s,3.2,-.2,0xf4d9a8,0xb8442f,-.4,1);domcek(s,-3.6,.6,0xc7d6e8,0x8a3b2d,.5,1);domcek(s,-1,2,0xe8b4a0,0xa65a42,.15,.9);
 // meracie kolíky: jeden stojí na pevnej zemi, druhý ide so zosuvom
 const kolik=c=>{const g=new T.Group();for(let i=0;i<6;i++)kus(g,va(.055,.055,.22,10),lesk(i%2?0xffffff:c),0,.11+i*.22,0);kus(g,gu(.1,12),sv(c),0,1.42,0);svit(g,c,0,1.42,0,.9,.7);s.add(g);return g},pevny=kolik(0x35d6ff),ide=kolik(0xffd23e);
 const sip=[0,1,2].map(i=>{const sh=new T.Shape([[-.26,.42],[-.26,-.02],[-.6,-.02],[0,-.62],[.6,-.02],[.26,-.02],[.26,.42]].map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(sh,{depth:.14,bevelEnabled:true,bevelSize:.03,bevelThickness:.03});g.rotateX(-PI/2);g.scale(1,1,-1);const m=new T.MeshBasicMaterial({color:0xffd23e,transparent:true,toneMapped:false,side:T.DoubleSide});const e=kus(s,g,m);e.castShadow=false;return e});
 return{s,J,veci,hrudy,pevny,ide,sip}})(),k2=kam(36);
// ========== 3: zničené domy a cesta ==========
const s3=(()=>{const s=obloha(['#1a2048','#54527e','#c89a98'],{fg:[0x80749a,26,80],sl:[-8,11,10],si:2.2});
 teren(s,(x,z,y)=>z<-2.6&&Math.abs(x)<5?0x7a5438:R(Math.floor(x*1.1)*7+Math.floor(z*1.1)*13)>.6?0xdfe6f4:0x8c9668);
 les(s,rozsyp(600,-24,24,-34,-2,(x,z)=>Math.abs(x)>5||z<-13,19),[0x2a5244,0x32604e,0x3c6e56]);
 for(let i=0;i<150;i++){const x=-4.6+9.2*R(i+4),z=-7+5.4*R(i+90);kus(s,new T.DodecahedronGeometry(.1+.3*R(i+2),0),mat([0x6e4a32,0x8a6a48,0x5a3c2a][i%3],{flatShading:true}),x,H(x,z),z,i,i,0)}
 const trhlina=(d,x,y,n,sm)=>{let px=x,py=y;for(let i=0;i<n;i++){const dx=sm*(.04+.08*R(i+x*9))*(i%2?1.6:-.5),dy=-.16,l=Math.hypot(dx,dy);kus(d,kv(.045,l+.02,.02,.008),mat(0x2a1a18),px+dx/2,py+dy/2,.66,0,0,Math.atan2(dx,-dy));px+=dx;py+=dy}};
 const domy=[[-2.6,-1.4,.3,.19,-.1,0xf4d9a8,1.35],[.3,-2.3,-.1,-.24,.08,0xc7d6e8,1.3],[3,-1,-.45,.14,.12,0xe8b4a0,1.3],[-4.6,1.2,.6,-.1,0,0xdfe6d2,1.1],[5,1.6,-.6,.09,0,0xf6e6c2,1.1]].map(([x,z,ry,nz,nx,c,m],i)=>{const d=domcek(s,x,z,c,[0xb8442f,0x8a3b2d,0xa65a42][i%3],ry,m);d.rotation.set(nx,ry,nz,'YXZ');d.position.y=-.05;trhlina(d,-.2,.92,5,1);if(i%2===0)trhlina(d,.66,.78,4,-1);kus(d,kv(.4,.04,.02,.01),mat(0x8a6038),-.47,.52,.66,0,0,.6);return d});
 // zvlnená a popraskaná cesta
 for(let i=0;i<34;i++){const x=-8.5+i*.52,v=Math.abs(x)<4?1:.2,y=.08+v*(.22*Math.sin(i*1.25)+.12*R(i)),g=new T.Group();g.position.set(x,y,1.55+v*.3*Math.sin(i*.8));g.rotation.set(v*.16*(R(i+3)-.5),v*.2*(R(i+5)-.5),v*.35*Math.cos(i*1.25));kus(g,kv(.5,.14,1.3,.02),mat(0x444a5e),0,0,0);if(i%2)kus(g,kv(.3,.015,.08,.004),mat(0xf4f1ea),0,.078,0);for(const k of[-1,1])kus(g,kv(.5,.09,.13,.02),mat(0xbcb4ac),0,.03,k*.7);s.add(g)}
 for(const[x,z,r]of[[-2,-.1,.5],[2,-.3,-.45],[5.8,-1,.3]]){const p=stlp();p.position.set(x,0,z);p.rotation.z=r;s.add(p)}
 // ľudia so susedmi vynášajú veci
 const skrina=new T.Group();kus(skrina,kv(1.25,.62,.45,.03),mat(0x8a5432,{roughness:.6}),0,0,0);for(const x of[-.3,.3]){kus(skrina,kv(.52,.5,.03,.01),mat(0xa56a3e),x,0,.23);kus(skrina,gu(.03,8),lesk(0xf0bf45),x*.25,0,.26)}s.add(skrina);
 const P=[[0x3f6fb0,'kratke',0x3b2418,.9],[0x5a7a4a,'sedive',0xc9ccd2,.86],[0xb4453c,'dlhe',0x6a3a1c,.86],[0xd89a3a,'strapate',0x2a1c14,.6],[0x7a5ab0,'dlhe',0x2a1c14,.82]].map(([tr,typ,vl,m],i)=>{const p=clovek({tr,typ,vl,s:m,sukna:i===2});ciapka(p,[0x8a3a3a,0x3a4a6a,0x2f6f5a,0x4a5a9a,0xc4543c][i]);s.add(p.g);return p});
 const k1_=kufor(0x8a3a34);k1_.position.set(0,-.35,0);P[2].ru[1].b.add(k1_);const uzol=new T.Group();kus(uzol,gu(.22,14),mat(0xcdbf9a),0,0,0,0,0,0,[1,.85,1]);kus(uzol,gu(.07,8),mat(0xcdbf9a),0,.2,0);uzol.position.set(0,.2,.28);P[3].te.add(uzol);const lampicka=new T.Group();kus(lampicka,va(.03,.09,.3,10),lesk(0xf0bf45),0,0,0);kus(lampicka,new T.ConeGeometry(.17,.2,14,1,true),new T.MeshBasicMaterial({color:0xffd58a,side:T.DoubleSide}),0,.24,0);svit(lampicka,0xffc266,0,.2,0,1,.6);lampicka.position.set(0,.22,.3);P[4].te.add(lampicka);
 const vlocky=[...Array(160)].map(()=>{const e=kus(s,gu(.022,5),sv(0xffffff),0,0,0);e.castShadow=false;return e});return{s,P,skrina,vlocky}})(),k3=kam(36);
// ========== 4 a 5: jar a dnešok ==========
const jar=dnes=>{const s=obloha(dnes?['#2a5aa8','#7fb4e8','#ffe0b8']:['#2a4a90','#7aa0d8','#ffd0a0'],{fg:[dnes?0xa8c4d8:0xb0b4d0,28,90],sl:[-9,11,9],si:2.7,hem:[0xdfe8ff,0x6a5a48],oblaky:0xfff0e8});
 teren(s,(x,z,y)=>!dnes&&vZosuve(x,z)?(Math.floor((x+z*.6)*1.5)%3?0x9a7a50:0x8aa050):R(Math.floor(x)*7+Math.floor(z)*13)>.75?0x8fbc56:0x6fa448);
 les(s,rozsyp(dnes?1700:800,-24,24,-34,-1.8,(x,z)=>dnes?Math.abs(x)>1.9||z<-4.5:Math.abs(x)>4||z<-12.8,29));for(const[x,z,r,h]of[[-15,-42,11,13],[4,-48,13,17],[19,-40,10,12]])hora(s,x,z,r,h,0x5a78a0);
 for(let i=0;i<520;i++){const x=-8+16*R(i+3),z=-2+9*R(i+703);if(Math.abs(x)<.4&&z>0)continue;kus(s,gu(.045,6),sv([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),x,H(x,z)+.07,z).castShadow=false}
 [[-4.2,.3,.4,0xf4d9a8],[-6,3,.6,0xc7d6e8],[4.3,.2,-.4,0xe8b4a0],[6,2.8,-.6,0xdfe6d2],[-2.6,-.9,.2,0xf6e6c2],[2.7,-1.1,-.2,0xc7d6e8]].forEach(([x,z,ry,c],i)=>domcek(s,x,z,c,[0xb8442f,0x8a3b2d,0xa65a42][i%3],ry,1.05));
 return s};
const s4=(()=>{const s=jar(false);
 const mlade=[];for(let j=0;j<8;j++)for(let i=0;i<9;i++){const x=(i-4)*.66+.24*(j%2),z=-10.8+j*.95;if(!vZosuve(x,z)||Math.abs(x+.0)<.45)continue;const g=smrekNa(s,x,H(x,z),z,.22);kus(g.children[0],va(.04,.04,1.6,5),mat(0x9a6a40),1.1,.8,0);mlade.push(g)}
 // odvodňovacie rúry a priekopa s vodou
 const rura=lesk(0x5a6680);const tube=pts=>kus(s,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,H(x,z)+.13,z))),70,.11,10),rura,0,0,0);tube([[0,-10.5],[.15,-8],[-.1,-5],[0,-2.4],[0,.4]]);tube([[-2.4,-8.6],[-1.3,-7.4],[.1,-6.4]]);tube([[2.3,-7],[1.2,-5.6],[0,-4.4]]);tube([[-2,-4.8],[-1,-3.6],[0,-2.8]]);
 for(const z of[-9,-7,-5,-3,-1])kus(s,new T.TorusGeometry(.13,.035,8,18),mat(0x3a4458),0,H(0,z)+.13,z);
 const jazierko=kus(s,va(.75,.75,.06,30),mat(0x3f9ae0,{roughness:.12,metalness:.3}),0,.05,1.15);for(let i=0;i<16;i++)kus(s,new T.DodecahedronGeometry(.13,0),mat(0xb9b0a4,{flatShading:true}),.82*Math.cos(i*.39),.08,1.15+.82*Math.sin(i*.39),i,i,0);
 const vm=new T.MeshStandardMaterial({color:0x6fd0ff,emissive:0x2a7ac0,roughness:.1}),kv_=[...Array(30)].map(()=>kus(s,gu(.05,8),vm,0,0,0)),beh=[...Array(24)].map(()=>{const e=svit(s,0x6fd0ff,0,0,0,.42,.9);return e});
 const geo=clovek({tr:0xff9a2b,typ:'kratke',vl:0x4a2f1c,s:.95,no:0x3a4a3a,ok:true});kus(geo.h,new T.SphereGeometry(.375,28,14,0,2*PI,0,1.3),lesk(0xffd23e),0,.07,-.02,-.15);kus(geo.h,va(.42,.42,.04,28),lesk(0xffd23e),0,.17,0,-.15);geo.g.position.set(-1.55,0,1.7);geo.g.rotation.y=.75;s.add(geo.g);
 const stat=new T.Group();for(let i=0;i<3;i++){const a=i*2.09+.5;kus(stat,va(.022,.022,1.05,6),mat(0xd8a860),.2*Math.cos(a),.48,.2*Math.sin(a),-.38*Math.sin(a),0,.38*Math.cos(a))}const hl=new T.Group();hl.position.y=1.06;kus(hl,kv(.24,.26,.2,.04),lesk(0xf2c94a),0,0,0);kus(hl,va(.07,.07,.26,16),mat(0x22283a),0,.05,-.14,PI/2);kus(hl,gu(.035,8),sv(0x9fe4ff),0,.05,-.28);stat.add(hl);stat.position.set(-.8,0,1.6);stat.scale.setScalar(.95);s.add(stat);
 const pom=clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c,s:.8});pom.g.position.set(1.65,0,1.7);pom.g.rotation.y=-.6;s.add(pom.g);const sad=smrekNa(s,0,0,0,.3);pom.ru[0].b.add(sad);sad.position.set(.12,-.42,.12);
 return{s,mlade,kv_,beh,geo,pom,hl}})(),k4=kam(36);
const s5=(()=>{const s=jar(true);const m=maskot();m.g.position.set(0,.02,3.4);m.g.scale.setScalar(1.25);s.add(m.g);
 const lud=[clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a,s:.95}),clovek({tr:0xffc23d,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x4a3f38,s:.95})];lud.forEach((p,i)=>{p.g.position.set(i?1.75:-1.75,0,2.6);p.g.rotation.y=i?-.25:.25;s.add(p.g)});
 kostol(s,0,-1.4,false);const vt=[...Array(5)].map((_,i)=>{const g=new T.Group();for(const k of[-1,1]){const w=new T.Group();kus(w,kv(.3,.02,.09,.008),mat(0x2a2440),k*.15,0,0);g.add(w)}s.add(g);return g});return{s,m,lud,vt}})(),k5=kam(36);
const sneh=(v,t,n=1)=>v.forEach((o,i)=>o.position.set((R(i)-.5)*20+.25*Math.sin(t+i),9-((t*(.7+.3*R(i+5))+R(i+1)*9)%9),-12+22*R(i+2)));
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=s0,tras=os(t,2.5,2.9)*(1-os(t,d-.5,d));z.kol.rotation.z=t*1.1;sneh(z.vlocky,t);z.dym.forEach(e=>{const[x,q,f]=e.userData,k=(t*.3+f)%1;e.position.set(x+k*.5,1.6+k*1.4,q);e.scale.setScalar(.5+k*1.4);e.material.opacity=.55*(1-k)});
  z.lud.forEach((p,i)=>{p.z(tras>.3?-.5:.5,t,i);const x=[-1.9,1.2,1.7][i]+(i?-.12:.14)*t,q=[5.4,5.2,5.5][i];p.g.position.set(x,0,q);p.g.rotation.y=tras>.3?PI*.82:(i?-PI/2:PI/2)*.8;const w=tras>.3?0:.35*Math.sin(t*5+i);p.nohy[0].rotation.x=w;p.nohy[1].rotation.x=-w;poza(p,[-w,.2],[w,.2])});
  const tg=z.trh.children[0].geometry;tg.setDrawRange(0,Math.floor(240*os(t,2.4,3.6))*7*6);z.trh.visible=t>2.4;
  pohlad(k0,[mix(-4,1,u)+.07*tras*Math.sin(t*47),mix(5,4.4,u)+.05*tras*Math.sin(t*61),mix(26,22.5,u)],[0,3,-5],120);return[z.s,k0]},text:t=>{titul(t+1,['December','1960'],440,130);riadok('V Handlovej sa pohla zem.',68,710,56,ZL,700,os(t,2.4,2.7));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=s1,p=os(t,d-1.5,d+.3);z.mraky.forEach((m,i)=>m.position.x=[-2.6,.6,3.2][i]+.25*Math.sin(t*.8+i*2));z.dazd.forEach((e,i)=>{const x=-4+8*R(i),y=7-((t*(5+2*R(i+3))+R(i+1)*8)%8);e.position.set(x-(7-y)*.1,y,-1.8+2.3*R(i+2));e.visible=y>prof(e.position.x)+.15});
  z.vsak.forEach((e,i)=>{const x=-3+6.4*R(i+11),k=(t*.55+R(i+31))%1;e.position.set(x+.05*Math.sin(t*4+i),mix(prof(x),ily(x)+.08,k),.1);e.visible=t>.3+R(i)*.8});
  const n=os(t,.9,d-.9);z.voda.forEach((e,i)=>e.scale.setScalar(Math.max(.001,os(n*1.6,R(i)*.6,R(i)*.6+.9))).multiply(new T.Vector3(1.2,.6+.15*Math.sin(t*5+i),.4)));z.lesky.forEach((q,i)=>q.material.opacity=.5*n*(.8+.2*Math.sin(t*4+i)));
  z.hore.position.set(-.55*p+.02*Math.sin(t*40)*p*(1-p)*4,-.17*p,0);z.stromy.forEach((g,i)=>g.rotation.z=p*(i%2?-.2:.28));
  pohlad(k1,[mix(-1.2,.8,u),mix(3.4,3.8,u),mix(22,20.4,u)],[0,2.5,0],-150);return[z.s,k1]},text:t=>{titul(t,['Mimoriadne','daždivé mesiace'],430,96);riadok('Do pohybu sa dal celý svah.',68,690,52,ZL,700,os(t,2,2.3));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=s2,m=mix(.2,2,clamp(t/d));z.J.daj(m);z.veci.forEach(([g,x,q,i])=>{const zz=q+m;g.position.set(x,z.J.y(x,zz,m)-.06,zz);const k=(.12+.3*R(i+4))*os(m,.2,1.6);g.rotation.set(k*(R(i)-.3),(i>8?.3*Math.sin(i):0),k*(i%2?1:-1)*1.2+.015*Math.sin(t*23+i)*(1-u*.5))});
  z.hrudy.forEach((e,i)=>{const k=(t*.45+R(i+7))%1,x=(R(i)-.5)*6,zz=-4.5+m+2.2*k+R(i+3)*.8;e.position.set(x,H(x,zz)+.14+.25*Math.abs(Math.sin(k*9))*(1-k),zz);e.rotation.set(t*3+i,t*2,i)});
  z.pevny.position.set(-3.95,H(-3.95,-7.4),-7.4);const zz=-7.4+m*1.25;z.ide.position.set(-2.55,z.J.y(-2.55,zz,m),zz);z.ide.rotation.z=.12*os(t,0,d);
  z.sip.forEach((e,i)=>{const k=(t*.5+i/3)%1,q=-8.5+5.5*k;e.position.set(.25,H(.25,q)+1.5,q);e.rotation.x=Math.atan(.5);e.material.opacity=Math.sin(PI*k)*.95});
  pohlad(k2,[mix(12.5,9,u),mix(12,10.5,u),mix(13,15,u)],[-.3,2,-5.2],-150);return[z.s,k2]},text:t=>{riadok('V najhorších dňoch',64,430,60,'#fff',700,os(t+.3,0,.2));riadok('6 metrov',64,600,180,ZL,700,os(t,.9,1.15));riadok('za deň',68,710,96,'#fff',700,os(t,1.6,1.85));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=s3;sneh(z.vlocky,t);const x=-1.9+.42*t;z.skrina.position.set(x,.98+.03*Math.abs(Math.sin(t*6)),3.7);z.skrina.rotation.z=.04*Math.sin(t*3);
  z.P.forEach((p,i)=>{p.z(-.45,t,i);const w=.34*Math.sin(t*6+i*1.3);p.nohy[0].rotation.x=w;p.nohy[1].rotation.x=-w;const q=[[x-.95,3.7,PI/2],[x+.95,3.7,-PI/2],[1.6+.35*t,4.4,1.25],[2.4+.35*t,3.6,1.2],[-3.9+.3*t,4.5,1.3]][i];p.g.position.set(q[0],.03*Math.abs(Math.sin(t*6+i)),q[1]);p.g.rotation.y=q[2];
   if(i<2)poza(p,[1.15,.05,.35],[1.15,.05,.35]);else if(i===2)poza(p,[-w,.15],[0,.2]);else poza(p,[.9,-.15,1],[.9,-.15,1])});
  pohlad(k3,[mix(-2,2,u),mix(9,8.2,u),mix(23,21.5,u)],[0,1,0],-170);return[z.s,k3]},text:t=>{riadok('150 domov',64,500,160,ZL,700,os(t+.1,0,.25));riadok('a 2 km cesty',68,630,100,'#fff',700,os(t,1.5,1.75));riadok('zničil zosuv',68,710,52,MO,700,os(t,.4,.7));riadok('ukážka, nie presný počet domov',64,1562,27,'#ffffffd8',500);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=s4;z.mlade.forEach((g,i)=>{const k=pruz(t,1.7+(i%9)*.06+Math.floor(i/9)*.12,.4);g.visible=k>0;g.scale.setScalar(Math.max(.001,k*.34));g.rotation.z=.04*Math.sin(t*2+i)});
  z.kv_.forEach((e,i)=>{const k=(t*1.6+R(i))%1;e.position.set((R(i+2)-.5)*.14,.3-.24*k*k,.45+.55*k)});z.beh.forEach((e,i)=>{const k=(t*.16+i/24)%1,q=mix(-10.5,.4,k);e.position.set(0,H(0,q)+.3,q)});
  z.geo.z(.7,t,1);poza(z.geo,[1,.1,.9],[1.1,.15,.7]);z.geo.h.rotation.x=.16+.05*Math.sin(t*2);z.hl.rotation.y=.35*Math.sin(t*1.1);z.pom.z(.8,t,2);poza(z.pom,[.8,.1,.6],[.4,.4]);z.pom.g.position.y=.04*Math.abs(Math.sin(t*3));
  pohlad(k4,[mix(2.6,-1.6,u),mix(8,9,u),mix(19,17.6,u)],[0,1.5,-2],-150);return[z.s,k4]},text:t=>{titul(t,['Koncom mája','sa upokojil'],430,100);riadok('Svah odvodnili',68,690,56,MO,700,os(t,1.5,1.8));riadok('a vysadili na ňom les.',68,762,56,ZL,700,os(t,2.6,2.9));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,z=s5;z.m.z(t);z.m.g.rotation.y=.07*Math.sin(t*1.6);const q=os(t,.6,1.1);poza(z.m,[.3,.4],[mix(.3,.3,q),mix(.4,2.85+.18*Math.sin(t*6),q),.1]);z.lud.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.05*Math.sin(t*2+i);poza(p,[.15,.2],[.15,.2])});z.vt.forEach((g,i)=>{g.position.set(-5+i*.8+t*.6,6.2+.4*R(i)+.1*Math.sin(t*2+i),-6-(i%3));g.children.forEach((w,j)=>w.rotation.z=(j?1:-1)*.5*Math.sin(t*8+i))});
  pohlad(k5,[mix(1.2,-.9,u),mix(4.2,3.8,u),mix(19.6,18,u)],[0,2.3,0],30);return[z.s,k5]},text:t=>{titul(t,['Zosuvy v okolí','tvojej obce?'],450,104);riadok('Pozri si ich na webe Mesto v číslach',64,660,44,'#fff',500,os(t,.6,.9));adresa(t-2,'mesto',1440);zdroj('Hlas: umelá inteligencia',os(t,2.2,2.5));if(t<2.2)zdroj(Z,1-os(t,1.9,2.2))}}]);
