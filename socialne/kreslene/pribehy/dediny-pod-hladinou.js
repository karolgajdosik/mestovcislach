import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,maskot,poza,izba,hranol,kam,pohlad,napis,riadok,titul,zdroj,adresa,film,kan}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const Z='Zdroj: TASR, STVR, Slovakia Travel',ZL='#ffd23e',MO='#bfe3ff';
// ---------- večerná krajina ----------
const vecer=({sl=[-9,7,6],R0=12,fg=[0x9a7aa0,24,80]}={})=>{const s=izba({bg:['#17204c','#6a5590','#ffab6e'],sl,si:2.5,R0,am:.4,hem:[0xb9c2ff,0x5a4a4c],hi:.62,kon:0x7c9bff,fg});
 const ob=[];for(let i=0;i<5;i++){const o=new T.Group();for(let j=0;j<6;j++)kus(o,gu(1.1+.7*R(i*9+j),16),new T.MeshBasicMaterial({color:0xf0a9a0,fog:false}),(j-2.5)*1.25,.35*Math.sin(j*2),0).castShadow=false;o.position.set(-20+i*10,13+4*R(i+3),-55);o.scale.set(1,.42,1);s.add(o);ob.push(o)}s.userData=ob;
 svit(s,0xffc27a,-12,6,-54,22,.8).material.fog=false;return s};
const sum=(x,z)=>Math.sin(x*.71+z*.33)*.5+Math.sin(x*.23-z*.61+2)*.8+Math.sin(x*1.7+z*1.3)*.16;
/** Terén z výškovej funkcie; farba(x,z,y) vracia číslo farby. */
const teren=(s,f,farba,{w=70,d=60,cz=-14,nx=150,nz=130}={})=>{const g=new T.PlaneGeometry(w,d,nx,nz);g.rotateX(-PI/2);g.translate(0,0,cz);const p=g.attributes.position,c=[],C=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=f(x,z);p.setY(i,y);C.set(farba(x,z,y));C.multiplyScalar(.93+.14*R(i));c.push(C.r,C.g,C.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();const e=kus(s,g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,envMapIntensity:.25}));e.castShadow=false;return e};
/** Les zo smrekov v inštanciách. */
const les=(s,body)=>{const n=body.length,M=new T.Matrix4(),Q=new T.Quaternion();[[.42,.62,.5,0x2b5f46],[.33,.56,.82,0x336d4c],[.22,.5,1.12,0x3d7c53]].forEach(([a,h,y,c])=>{const g=new T.ConeGeometry(a,h,9);g.translate(0,y,0);const e=new T.InstancedMesh(g,mat(c,{roughness:1}),n);body.forEach((b,i)=>{M.compose(new T.Vector3(b[0],b[1]-.08,b[2]),Q,new T.Vector3(b[3],b[3],b[3]));e.setMatrixAt(i,M)});e.castShadow=e.receiveShadow=true;e.frustumCulled=false;s.add(e)})};
const rozsyp=(n,x0,x1,z0,z1,f,ok,sem=0,m=.55,md=.5)=>{const o=[];for(let i=0;i<n*6&&o.length<n;i++){const x=mix(x0,x1,R(i+sem)),z=mix(z0,z1,R(i+sem+5000)),y=f(x,z);if(ok(x,z,y))o.push([x,y,z,m+md*R(i+7)])}return o};
/** Hladina s vlnkami a odleskami. */
const voda=(s,{w=70,d=60,cz=-14,op=.8,c=0x3d6fae}={})=>{const g=new T.PlaneGeometry(w,d,110,110);g.rotateX(-PI/2);g.translate(0,0,cz);const p=g.attributes.position,m=new T.MeshStandardMaterial({color:c,roughness:.14,metalness:.35,envMapIntensity:1.1,transparent:true,opacity:op}),e=kus(s,g,m);e.castShadow=false;
 const bl=[...Array(160)].map((_,i)=>{const q=kus(s,new T.PlaneGeometry(.22+.3*R(i),.025),new T.MeshBasicMaterial({color:i%3?0xffd9a0:0xbfd8ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),(R(i+1)-.5)*26,0,12-30*R(i+2),-PI/2);q.castShadow=q.receiveShadow=false;return q});
 return{e,daj(t,y=0){for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,.022*Math.sin(x*2.1+t*1.9+z*.7)+.018*Math.sin(z*2.7-t*1.5+x*.9))}p.needsUpdate=true;g.computeVertexNormals();e.position.y=y;bl.forEach((q,i)=>{q.position.y=y+.05;q.material.opacity=.5*Math.max(0,Math.sin(t*2.2+i*2.7))})}}};
const hora=(s,x,z,r,h,c=0x4a5a86,sneh=true)=>{const g=new T.ConeGeometry(r,h,40,14,true),p=g.attributes.position,col=[],C=new T.Color();for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),u=(p.getY(i)+h/2)/h,n=1+.16*Math.sin(a*5+u*7+x)+.08*Math.sin(a*11-u*13);if(u<.98)p.setXYZ(i,p.getX(i)*n,p.getY(i)+.04*h*Math.sin(a*7+u*9)*(1-u),p.getZ(i)*n);C.set(sneh&&u>.66+.08*Math.sin(a*6)+.05*Math.sin(a*13)?0xf3eefc:c);col.push(C.r,C.g,C.b)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));const q=g.toNonIndexed();q.computeVertexNormals();const e=kus(s,q,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}),x,h/2-1,z);e.castShadow=false;return e};
const cibula=new T.LatheGeometry([[0,0],[.3,0],[.36,.14],[.3,.3],[.12,.42],[.07,.52],[.11,.6],[.04,.68],[0,.74]].map(p=>new T.Vector2(...p)),24);
const okienko=(g,x,y,z,a=.16,b=.3)=>{kus(g,kv(a,b,.04,.015),sv(0xffd590),x,y,z);kus(g,va(a/2,a/2,.04,14),sv(0xffd590),x,y+b/2,z,PI/2)};
/** Biely barokový kostol s dvoma vežami. */
const kostol2=()=>{const g=new T.Group(),b=mat(0xfdf6e6,{roughness:.85}),st=mat(0x9a3f2e),ta=lesk(0x35415e),zl=lesk(0xf0bf45);kus(g,kv(1.3,1.25,2.1,.04),b,0,.62,-.4);kus(g,hranol(2.1,1.3,.65),st,0,1.24,-.4,0,PI/2);
 for(const x of[-.55,.55]){kus(g,kv(.55,2.3,.55,.04),b,x,1.15,.72);kus(g,kv(.66,.09,.66,.02),mat(0xe7d9bd),x,1.72,.72);kus(g,kv(.66,.09,.66,.02),mat(0xe7d9bd),x,2.3,.72);kus(g,cibula,ta,x,2.33,.72,0,0,0,[1.05,1.15,1.05]);kus(g,va(.014,.014,.3,6),zl,x,3.3,.72);kus(g,kv(.15,.028,.028,.008),zl,x,3.37,.72);okienko(g,x,2,1.0,.13,.22);okienko(g,x,1.2,1.0,.12,.2)}
 kus(g,kv(.6,1.5,.4,.03),b,0,.75,.74);kus(g,hranol(.4,.62,.4),b,0,1.5,.74,0,PI/2);kus(g,va(.13,.13,.05,20),sv(0xffd590),0,1.33,.96,PI/2);kus(g,kv(.3,.52,.05,.02),mat(0x6a3520),0,.27,.96);kus(g,va(.15,.15,.05,16),mat(0x6a3520),0,.53,.96,PI/2);for(const x of[-.67,.67])for(const z of[-1,-.3])okienko(g,x,.72,z,.04,.34);return g};
/** Kamenná veža, ktorá zostala po kostole. */
const vezaK=()=>{const g=new T.Group(),k=[0xcdbb9c,0xbca98a,0xdccbab,0xae9c80].map(c=>mat(c,{roughness:1}));kus(g,kv(1.15,3.4,1.15,.03),k[0],0,1.7,0);
 for(let j=0;j<22;j++)for(let i=0;i<4;i++){const x=-.43+i*.29+(j%2)*.1,m=k[1+Math.floor(R(i*31+j)*3)];if(R(i+j*7)>.35){kus(g,kv(.24,.12,.05,.02),m,x,.12+j*.15,.58);kus(g,kv(.05,.12,.24,.02),m,.58,.12+j*.15,x);kus(g,kv(.05,.12,.24,.02),m,-.58,.12+j*.15,x)}}
 for(const y of[2.45,3.38])kus(g,kv(1.32,.12,1.32,.02),k[2],0,y,0);for(const x of[-.22,.22]){okienko(g,x,2.82,.6,.19,.34);kus(g,kv(.035,.4,.05,.01),k[1],x,2.82,.63)}okienko(g,0,1.55,.62,.17,.28);kus(g,kv(.46,.72,.08,.02),mat(0x4a2c1c),0,.36,.6);kus(g,va(.23,.23,.08,18),mat(0x4a2c1c),0,.72,.6,PI/2);
 const st=new T.ConeGeometry(.98,1.35,4);st.rotateY(PI/4);kus(g,st,mat(0x8a3b2d,{flatShading:true}),0,4.1,0);kus(g,va(.022,.022,.5,6),lesk(0x4a5060),0,5,0);kus(g,kv(.26,.04,.04,.01),lesk(0x4a5060),0,5.08,0);return g};
/** Kópia pod hladinou = odraz. */
const odraz=(s,g,y=0)=>{const k=g.clone();k.scale.y*=-1;k.position.y=2*y-g.position.y;k.traverse(e=>{e.castShadow=false});s.add(k);return k};
const vtaky=(s,n,x,y,z)=>{const m=mat(0x2a2440),V=[...Array(n)].map((_,i)=>{const g=new T.Group();for(const k of[-1,1]){const w=new T.Group();kus(w,kv(.2,.018,.07,.008),m,k*.1,0,0);g.add(w)}s.add(g);return g});return t=>V.forEach((g,i)=>{g.position.set(x+i*.55+t*.5,y+.3*R(i)+.08*Math.sin(t*2+i),z-.4*(i%3));g.children.forEach((w,j)=>w.rotation.z=(j?1:-1)*.5*Math.sin(t*7+i*1.7))})};
// ========== 0: dedina v údolí, voda stúpa ==========
const s0=(()=>{const s=vecer({R0:13});const f=(x,z)=>{const d=Math.abs(x-.5*Math.sin(z*.25));const reka=-.42*(1-os(Math.abs(x+2.55-.6*Math.sin(z*.3)),.25,.85));return Math.pow(Math.max(0,d-4.2-.6*Math.sin(z*.4)),1.25)*.62+Math.max(0,-z-17)*.3+reka+.05*sum(x,z)*os(d,3,6)};
 teren(s,f,(x,z,y)=>y<-.12?0x8a7a5a:y>2.6?0x35584a:y>.7?0x4a7a4a:[0x7aa84f,0x8cb656,0xa8b25a,0x6d9c4a][Math.floor(R(Math.floor(x*.8)*7+Math.floor(z*.55)*13)*4)]);
 les(s,rozsyp(900,-22,22,-34,9,f,(x,z,y)=>y>.55,3));les(s,rozsyp(40,-4.4,4.4,-16,4,f,(x,z,y)=>y>-.05&&(x>3.1||z<-9),90,.45,.3));
 for(const[x,z,r,h]of[[-13,-36,9,10],[4,-42,12,13],[17,-36,9,9]])hora(s,x,z,r,h);
 const F=[0xf4d9a8,0xdfe6d2,0xe9c7a0,0xf6e6c2,0xc7d6e8,0xe8b4a0],K=[0xb8442f,0x8a3b2d,0xa65a42];
 [[-1,2.6,.5],[1.3,3.1,-.35],[2.9,1.4,-1],[.2,.2,.1],[-1.3,-1,.9],[2.3,-1.6,-.4],[.9,-3.3,.3],[-.9,-4.6,.6],[2.9,-4.4,-.8],[1.5,-6.6,0],[-1.6,-7.4,.8],[2.6,-8.6,-.3],[.2,-9.6,.2]].forEach(([x,z,ry],i)=>domcek(s,x,z,F[i%6],K[i%3],ry,.82));
 const k=new T.Group();{const b=mat(0xfbf0d2);kus(k,kv(.6,1.8,.6,.03),b,0,.9,0);const st=new T.ConeGeometry(.52,.9,4);st.rotateY(PI/4);kus(k,st,mat(0x8a3b2d),0,2.25,0);kus(k,va(.015,.015,.3,6),lesk(0xf0bf45),0,2.8,0);kus(k,kv(.16,.03,.03,.008),lesk(0xf0bf45),0,2.85,0);kus(k,kv(.8,.8,1.2,.03),b,0,.4,-.85);kus(k,hranol(1.2,.84,.45),mat(0x8a3b2d),0,.8,-.85,0,PI/2);okienko(k,0,1.35,.31,.16,.24);kus(k,kv(.24,.45,.04,.015),mat(0x6a3520),0,.22,.31)}k.position.set(.55,0,-1.9);s.add(k);
 // cesta a ploty
 for(let i=0;i<60;i++){const z=6-i*.3,x=.4+.55*Math.sin(z*.45);kus(s,kv(.55,.03,.33,.01),mat(0xd8c098,{roughness:1}),x,.02,z)}
 for(let i=0;i<34;i++){const x=i<17?-1.9+i*.13:1.3+(i-17)*.13,z=4.4;kus(s,kv(.05,.3,.035,.01),mat(0xf0e6d2),x,.14,z)}
 const v=voda(s,{op:.82}),vt=vtaky(s,6,-4,6,-12);return{s,v,vt}})(),k0=kam(36);
// ========== 1: Slanický ostrov ==========
const s1=(()=>{const s=vecer({sl:[-8,8,9],R0:10});
 const o=new T.Group();{kus(o,va(3,3.5,.5,48),mat(0x9a8a70,{roughness:1}),0,0,0);kus(o,va(2.65,2.95,.34,48),mat(0x6fa24e,{roughness:1}),0,.35,0);for(let i=0;i<46;i++){const a=i*2.4;kus(o,new T.DodecahedronGeometry(.13+.17*R(i),0),mat([0xb9ab92,0x8d8170,0xcdbfa4][i%3],{flatShading:true}),Math.cos(a)*(2.95+.4*R(i+3)),.12+.1*R(i+5),Math.sin(a)*(2.95+.4*R(i+3)),i,i*2,0)}
  const k=kostol2();k.position.set(-.1,.5,-.3);k.scale.setScalar(1.12);k.rotation.y=.18;o.add(k);
  for(const[x,z,v]of[[-2,-.4,1],[-1.6,-1.4,.8],[1.9,-1,1.05],[2.2,.1,.75],[-2.3,.8,.6],[1.4,-1.8,.85],[.2,-2.2,.9]]){const d=new T.Group();kus(d,va(.07,.1,.6,8),mat(0x6b4630),0,.3,0);for(let j=0;j<7;j++)kus(d,new T.IcosahedronGeometry(.28+.1*R(j+x),3),mat([0x4f8a3c,0x689c44,0x3f7a42][j%3],{roughness:1}),.3*Math.cos(j*2.4),.75+.35*R(j*3+z),.3*Math.sin(j*2.4));d.position.set(x,.5,z);d.scale.setScalar(v);o.add(d)}
  // kaplnka a chodník
  const kp=new T.Group();kus(kp,kv(.45,.55,.45,.03),mat(0xfdf6e6),0,.28,0);const st=new T.ConeGeometry(.42,.4,4);st.rotateY(PI/4);kus(kp,st,mat(0x9a3f2e),0,.75,0);okienko(kp,0,.25,.23,.14,.2);kp.position.set(1.55,.5,.9);o.add(kp);
  for(let i=0;i<9;i++)kus(o,va(.2,.2,.04,10),mat(0xd8c8a4),-.1+.12*Math.sin(i),.54,.95+i*.19);kus(o,kv(.8,.07,.9,.02),mat(0x8a5a3a),-.1,.27,3.3);for(const x of[-.45,.25])for(const z of[3.1,3.65])kus(o,va(.04,.04,.5,8),mat(0x6b4630),x,.05,z)}
 s.add(o);odraz(s,o,0);
 // loďka s veslárom
 const lod=new T.Group();{const d=mat(0x9a5a34,{roughness:.7});const tr=new T.Shape([[-1,.34],[.62,.36],[1.15,0],[.62,-.36],[-1,-.34]].map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(tr,{depth:.24,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});g.rotateX(-PI/2);kus(lod,g,d,0,.02,0);kus(lod,kv(1.6,.04,.5,.02),mat(0x6e3d22),-.1,.33,0);
  const c=[clovek({tr:0x3f6fb0,typ:'sedive',vl:0xc9ccd2,s:.55}),clovek({tr:0xc4543c,typ:'dlhe',vl:0x4a2416,s:.55})];c.forEach((p,i)=>{p.g.position.set(i?.45:-.45,.05,0);p.g.rotation.y=i?-PI/2+.9:PI/2-.6;lod.add(p.g)});lod.userData.c=c;
  lod.userData.v=[-1,1].map(k=>{const g=new T.Group();g.position.set(-.3,.42,k*.34);kus(g,va(.022,.022,1,6),mat(0xc9a070),0,-.1,k*.38,k*1.25,0,0);kus(g,kv(.16,.03,.26,.01),mat(0xc9a070),0,-.26,k*.86,k*-.3);lod.add(g);return g})}s.add(lod);
 for(const[x,z,r,h,c]of[[-16,-30,10,8,0x4a5684],[0,-38,13,10,0x57628e],[15,-30,10,7,0x44527c]])hora(s,x,z,r,h,c,x===0);
 for(const[x,z]of[[-14,-20],[13,-19]]){const g=new T.SphereGeometry(1,30,16,0,2*PI,0,PI/2);kus(s,g,mat(0x3d6a4e,{roughness:1}),x,-.1,z,0,0,0,[9,2.2,5]);les(s,rozsyp(110,x-8,x+8,z-4,z+4.5,(a,b)=>2.2*Math.sqrt(Math.max(0,1-((a-x)/9)**2-((b-z)/5)**2))-.1,(a,b,y)=>y>.2,x+40,.6,.5))}
 const v=voda(s,{op:.8}),vt=vtaky(s,5,-5,5.6,-8);return{s,v,vt,lod,o}})(),k1=kam(34);
// ========== 2: veža na brehu Liptovskej Mary ==========
const s2=(()=>{const s=vecer({sl:[7,7,8],R0:11,fg:[0x8f7aa8,26,90]});
 const f=(x,z)=>{const e=(x-3.6-.7*Math.sin(z*.5))*.55+(z-2.2)*.55+.4*sum(x,z)*.4;return clamp(e,-1.4,.9)+(z<-26?Math.min(2.2,(-26-z)*.35)+.3*sum(x,z):0)};
 teren(s,f,(x,z,y)=>y<.08?0xbfae8a:y>.55&&z<-25?0x3b6650:R(Math.floor(x*2)*3+Math.floor(z*2)*11)>.7?0x8fae52:0x6f9c4a,{nx:220,nz:180});
 const v=new T.Group();v.add(vezaK());v.position.set(1.7,.55,1.9);v.rotation.y=-.38;v.scale.setScalar(1.08);s.add(v);
 kus(s,va(1.25,1.7,.6,30),mat(0x76a04c,{roughness:1}),1.7,.28,1.9);
 for(let i=0;i<60;i++){const a=i*2.4,r=1.25+1.5*R(i),x=1.7+Math.cos(a)*r,z=1.9+Math.sin(a)*r*.8;if(f(x,z)>.1)kus(s,new T.DodecahedronGeometry(.05+.1*R(i+2),0),mat(0xb9ab92,{flatShading:true}),x,f(x,z),z,i,i,0)}
 for(let i=0;i<420;i++){const x=-4.5+9*R(i+3),z=1+6*R(i+803),y=f(x,z);if(y>.1&&Math.hypot(x-1.7,z-1.9)>1.3)kus(s,i%9?new T.ConeGeometry(.03,.26,4):gu(.05,6),mat(i%9?0x86b456:[0xffe25a,0xffffff,0xd9a0ff][i%3]),x,y+.1,z)}
 const trs=[...Array(70)].map((_,i)=>{const z=1.2+3*R(i+4),x=-2.8+5*R(i+9)*.6+(z<2.5?1.5:0),g=new T.Group();if(f(x,z)<.02&&f(x,z)>-.5){kus(g,va(.012,.018,.8,5),mat(0x8a9a4a),0,.4,0);kus(g,ka(.035,.14),mat(0x7a4a2a),0,.82,0);g.position.set(x,f(x,z),z);s.add(g)}return g});
 les(s,rozsyp(260,-24,24,-36,-27,f,(x,z,y)=>y>.4,11,.6,.6));
 for(const[x,z,r,h]of[[-14,-42,8,9],[-6,-45,9,12],[2,-43,8,10.5],[9,-46,10,13],[18,-42,8,8.5]])hora(s,x,z,r,h,0x55608f);
 const pl=[[-3.4,-7,1],[1.5,-13,.8],[-1,-19,.7]].map(([x,z,m],i)=>{const g=new T.Group();kus(g,kv(1.3,.2,.4,.1),lesk(0xf6f4ee),0,.08,0);kus(g,va(.02,.02,1.7,6),mat(0x6b4630),0,.95,0);const sh=new T.Shape([[0,0],[.75,0],[0,1.45]].map(p=>new T.Vector2(...p)));kus(g,new T.ShapeGeometry(sh),new T.MeshStandardMaterial({color:i===1?0xffd9a0:0xfffaf0,side:T.DoubleSide,roughness:.8}),.04,.3,0);g.scale.setScalar(m);g.position.set(x,0,z);g.userData=x;s.add(g);return g});
 const vo=voda(s,{op:.86,c:0x3f74b4}),vt=vtaky(s,7,-6,6.4,-14);return{s,v,vo,vt,pl}})(),k2=kam(36);
// ========== 3: Starina, rodiny odchádzajú ==========
const kufor=(c,m=1)=>{const g=new T.Group();kus(g,kv(.34,.26,.13,.04),mat(c,{roughness:.6}),0,0,0);kus(g,new T.TorusGeometry(.055,.014,6,14,PI),mat(0x2a2028),0,.13,0);for(const x of[-.09,.09])kus(g,kv(.03,.27,.14,.008),mat(0xd8b070),x,0,0);g.scale.setScalar(m);return g};
const s3=(()=>{const s=vecer({sl:[-8,11,10],R0:12});
 const cesta=z=>1.5*Math.sin(z*.28+1.1)+.3;
 const f=(x,z)=>{const d=Math.abs(x-.6*Math.sin(z*.17));const dol=Math.pow(Math.max(0,d-4.3),1.15)*.75+.12*sum(x,z)*os(d,4,7);return z<-6?mix(0,-1.3,os(-z,6,8.5))+dol*1.05:dol};
 teren(s,f,(x,z,y)=>Math.abs(x-cesta(z))<.75&&z>-5.6?0xc9ac80:y<-.3?0x7a6a50:y>2.5?0x2f5444:y>.5?0x44744a:0x79a64e,{nx:170,nz:150});
 les(s,rozsyp(1500,-22,22,-38,10,f,(x,z,y)=>y>.55,21,.5,.6));
 for(const[x,z,r,h]of[[-14,-40,10,13],[3,-46,13,15],[18,-38,10,12]])hora(s,x,z,r,h,0x46587e,x===3);
 const v=voda(s,{d:40,cz:-27,op:.93});
 // hrádza
 kus(s,kv(13,.62,.9,.06),mat(0xb8b0a8,{roughness:1}),0,-.02,-6.1);kus(s,kv(13,.1,1.02,.02),mat(0x8d8580),0,.32,-6.1);for(let i=-20;i<=20;i++)kus(s,kv(.045,.24,.045,.01),mat(0x4a4458),i*.3,.47,-5.66);kus(s,kv(13,.035,.035,.01),mat(0x4a4458),0,.6,-5.66);
 const tw=new T.Group();kus(tw,va(.34,.4,1.7,16),mat(0xd8d0c4),0,.6,0);kus(tw,new T.ConeGeometry(.55,.4,16),mat(0x8a3b2d),0,1.65,0);okienko(tw,0,1.1,.37,.14,.16);tw.position.set(-1.9,0,-8.4);s.add(tw);
 // voz s koňom a vecami
 const voz=new T.Group(),kol=[];{const d=mat(0x9a6a40,{roughness:.8});kus(voz,kv(.95,.1,1.35,.02),d,0,.48,0);for(const x of[-.47,.47]){kus(voz,kv(.07,.28,1.35,.02),d,x,.66,0);for(const z of[-.45,.45]){const k=new T.Group();k.position.set(x*1.28,.33,z);kus(k,new T.TorusGeometry(.29,.045,8,24),mat(0x4a2c1c),0,0,0,0,PI/2);for(let i=0;i<4;i++)kus(k,kv(.035,.56,.035,.01),d,0,0,0,i*PI/4);kus(k,va(.07,.07,.09,10),mat(0x3a2418),0,0,0,0,0,PI/2);voz.add(k);kol.push(k)}}
  kus(voz,kv(.75,.42,.45,.05),mat(0x8a5a3a),0,.75,-.35);kus(voz,gu(.24,16),mat(0xcdbf9a),.18,.72,.2,0,0,0,[1,.8,1]);kus(voz,gu(.2,16),mat(0xb8a880),-.22,.7,.28);const k1=kufor(0x8a3a34,1.25);k1.position.set(-.05,1.1,-.35);voz.add(k1);kus(voz,va(.11,.11,.75,12),mat(0x9a3f50),0,.98,.05,0,0,PI/2);
  const st=new T.Group();kus(st,kv(.32,.04,.3,.01),d,0,0,0);kus(st,kv(.32,.34,.04,.01),d,0,.18,-.14);for(const x of[-.13,.13])for(const z of[-.12,.12])kus(st,kv(.035,.25,.035,.01),d,x,-.13,z);st.position.set(.15,1.05,.45);st.rotation.set(.2,.5,.15);voz.add(st);
  for(const x of[-.3,.3])kus(voz,va(.03,.03,1,6),d,x,.52,1.1,PI/2);
  const kon=new T.Group(),h=mat(0x7a4a2c,{roughness:.8}),hr=mat(0x2f1d14);kus(kon,ka(.27,.6),h,0,.78,0,PI/2);kus(kon,ka(.12,.4),h,0,1.05,.48,.6);kus(kon,ka(.12,.26),h,0,1.22,.74,1.9);kus(kon,ka(.05,.4),hr,0,1.17,.4,.6);for(const x of[-.06,.06]){kus(kon,new T.ConeGeometry(.045,.13,8),h,x,1.43,.64);kus(kon,gu(.028,8),mat(0x111111),x*1.7,1.29,.74)}kus(kon,ka(.07,.35),hr,0,.66,-.62,-.5);
  const no=[[-.15,-.32],[.15,-.32],[-.15,.32],[.15,.32]].map(([x,z])=>{const n=new T.Group();n.position.set(x,.68,z);kus(n,ka(.065,.48),h,0,-.3,0);kus(n,va(.075,.085,.09,10),hr,0,-.61,0);kon.add(n);return n});kon.position.z=1.75;voz.add(kon);voz.userData=no}s.add(voz);
 const lud=[[0x3f6a8a,'kratke',0x3b2418,.92,false],[0xa85a6a,'dlhe',0x6a3a1c,.86,true],[0x5a7a5a,'sedive',0xc9ccd2,.82,false],[0xd89a3a,'strapate',0x2a1c14,.58,false]].map(([tr,typ,vl,m,sukna],i)=>{const p=clovek({tr,typ,vl,s:m,sukna});if(i<3){const k=kufor([0x8a3a34,0x3a4a7a,0x6a5030][i],1.15/m);k.position.set(0,-.34,0);p.ru[i%2].b.add(k)}else{kus(p.te,gu(.19,14),mat(0xb8a880),0,.35,-.26)}s.add(p.g);return p});
 const vt=vtaky(s,5,-4,6.5,-16);return{s,v,voz,kol,lud,cesta,vt}})(),k3=kam(36);
// ========== 4: voda z kohútika ==========
const s4=(()=>{const s=izba({bg:['#2a2448','#4a3a62','#6a4a5a'],sl:[-4,7,6],si:2.1,R0:6,am:.45,hem:[0xffe6c8,0x4a3a42],kon:0x7c9bff,hi:.6});
 const st=mat(0xd8b99a,{roughness:1});kus(s,kv(3.2,9,.2,.02),st,-3.05,3,-1.6);kus(s,kv(3.2,9,.2,.02),st,3.05,3,-1.6);kus(s,kv(3,2.2,.2,.02),st,0,.1,-1.6);kus(s,kv(3,3.5,.2,.02),st,0,7.15,-1.6);
 // výhľad z okna na nádrž
 const vyh=kan(600,720,q=>{const g=q.createLinearGradient(0,0,0,430);g.addColorStop(0,'#26306a');g.addColorStop(.6,'#9a6a98');g.addColorStop(1,'#ffb074');q.fillStyle=g;q.fillRect(0,0,600,720);const kop=(y,a,c,f)=>{q.fillStyle=c;q.beginPath();q.moveTo(0,720);for(let x=0;x<=600;x+=10)q.lineTo(x,y+a*Math.sin(x*f+y)+a*.4*Math.sin(x*f*3));q.lineTo(600,720);q.fill()};kop(300,46,'#4a4a7a',.012);kop(380,30,'#2f4a58',.016);
  const w=q.createLinearGradient(0,420,0,720);w.addColorStop(0,'#d98e78');w.addColorStop(.3,'#5a6ea8');w.addColorStop(1,'#24406e');q.fillStyle=w;q.fillRect(0,425,600,300);for(let i=0;i<90;i++){q.fillStyle=i%3?'#ffd9a055':'#bfd8ff55';q.fillRect(R(i)*600,440+R(i+1)*270,14+40*R(i+2),3)}
  for(let i=0;i<60;i++){const x=(i%2?600-R(i)*190:R(i)*190),y=400+R(i+5)*40,h=30+30*R(i+9);q.fillStyle='#1d3a34';q.beginPath();q.moveTo(x,y-h);q.lineTo(x-h*.3,y);q.lineTo(x+h*.3,y);q.fill()}});
 const e=kus(s,new T.PlaneGeometry(2.95,3.55),new T.MeshBasicMaterial({map:vyh,toneMapped:false}),0,3.3,-1.7);e.castShadow=false;
 const ra=mat(0xfaf2e4);for(const x of[-1.5,0,1.5])kus(s,kv(x?.14:.08,3.6,.12,.02),ra,x,3.3,-1.52);for(const y of[1.5,3.9,5.1])kus(s,kv(3.14,.12,.14,.02),ra,0,y,-1.52);kus(s,kv(3.4,.12,.5,.03),ra,0,1.44,-1.35);
 for(const k of[-1,1]){const zv=mat(0xc4544c,{roughness:1});for(let i=0;i<5;i++)kus(s,ka(.13,3.7),zv,k*(1.72+i*.16),3.35,-1.38+.05*(i%2))}
 kus(s,va(.022,.022,4.8,8),lesk(0xc9a060),0,5.45,-1.35,0,0,PI/2);
 // kuchynská linka, drez, kohútik, pohár
 kus(s,kv(9,.22,2.2,.04),mat(0x8a5a3c,{roughness:.5}),0,.9,-.45);kus(s,kv(9,2.6,1.9,.03),mat(0x3f6a72),0,-.5,-.6);for(const x of[-2.2,0,2.2]){kus(s,kv(2,1.9,.06,.03),mat(0x4a7a82),x,-.45,.38);kus(s,ka(.035,.4),lesk(0xe8d6a8),x+.65,.1,.46)}
 const ch=lesk(0xdfe6ee);ch.metalness=.85;const tr=new T.CatmullRomCurve3([[-1.1,1,-.6],[-1.1,2.2,-.6],[-.86,2.66,-.45],[-.35,2.74,-.2],[-.03,2.5,0],[0,2.25,.05]].map(p=>new T.Vector3(...p)));kus(s,new T.TubeGeometry(tr,50,.09,14),ch);kus(s,va(.2,.24,.14,24),ch,-1.1,1.07,-.6);kus(s,va(.12,.12,.16,18),ch,0,2.22,.05);kus(s,ka(.05,.42),ch,-1.35,1.45,-.6,0,0,1.1);
 const skl=new T.MeshPhysicalMaterial({color:0xdff2ff,roughness:.04,metalness:0,transparent:true,opacity:.24,envMapIntensity:2,side:T.DoubleSide,depthWrite:false}),g=new T.Group();g.position.set(0,1.01,.05);s.add(g);kus(g,new T.CylinderGeometry(.4,.33,1,36,1,true),skl,0,.5,0);kus(g,va(.33,.33,.05,36),skl,0,.025,0);kus(g,new T.TorusGeometry(.4,.014,8,40),lesk(0xf4fbff),0,1,0,PI/2);
 const vod=new T.MeshStandardMaterial({color:0x6fc4f0,roughness:.08,metalness:.25,transparent:true,opacity:.72,envMapIntensity:1.6}),hl=kus(g,va(1,1,1,36),vod,0,.1,0),pr=kus(s,va(.05,.042,1,14),vod,0,1.7,.05),bub=[...Array(18)].map(()=>kus(g,gu(.022,8),sv(0xe8fbff))),kv_=[...Array(12)].map(()=>kus(s,gu(.028,8),vod));
 // fotografia starej dediny, hrniec s kvetom
 const fo=kan(300,220,q=>{q.fillStyle='#e8d2a8';q.fillRect(0,0,300,220);q.fillStyle='#b89a6a';q.beginPath();q.moveTo(0,150);q.quadraticCurveTo(90,70,170,130);q.quadraticCurveTo(230,90,300,140);q.lineTo(300,220);q.lineTo(0,220);q.fill();const d=(x,y,a)=>{q.fillStyle='#7a5a3a';q.fillRect(x,y,a,a*.6);q.beginPath();q.moveTo(x-4,y);q.lineTo(x+a/2,y-a*.45);q.lineTo(x+a+4,y);q.fill()};d(40,165,36);d(100,172,42);d(210,168,38);q.fillStyle='#6a4a2a';q.fillRect(163,110,20,76);q.beginPath();q.moveTo(159,112);q.lineTo(173,82);q.lineTo(187,112);q.fill()});
 const ram=new T.Group();kus(ram,kv(.92,.72,.08,.03),mat(0x6a4028),0,0,0);kus(ram,new T.PlaneGeometry(.78,.58),new T.MeshStandardMaterial({map:fo,roughness:.8}),0,0,.045);ram.position.set(1.25,1.38,-.3);ram.rotation.set(-.12,-.28,0);s.add(ram);
 kus(s,va(.24,.18,.34,20),mat(0xc4683c),-.9,1.67,-1.32);for(let i=0;i<14;i++)kus(s,gu(.09,10),mat(i%4?0x4a8a44:0xff6f8c),-.9+.25*Math.cos(i*2.4)*R(i),1.95+.22*R(i+3),-1.32+.2*Math.sin(i*2.4)*R(i));
 return{s,hl,pr,bub,kv_}})(),k4=kam(34);
// ========== 5: pokojný breh ==========
const s5=(()=>{const s=vecer({sl:[-7,7,9],R0:10});
 const f=(x,z)=>clamp((z+.6-.5*Math.sin(x*.8))*.4,-1,.32);
 teren(s,f,(x,z,y)=>y<.07?0xc8b48e:0x719e4a,{nx:200,nz:180});
 for(let i=0;i<700;i++){const x=-5+10*R(i+31),z=.5+9*R(i+77),y=f(x,z);if(y>.12&&Math.hypot(x,z-2.6)>.7)kus(s,i%11?new T.ConeGeometry(.028,.2,4):gu(.045,6),mat(i%11?0x86b456:[0xffe25a,0xffffff,0xd9a0ff][i%3]),x,y+.08,z)}
 for(let i=0;i<40;i++){const x=(i%2?1:-1)*(2.2+1.6*R(i)),z=-.6+1.6*R(i+3);const g=new T.Group();kus(g,va(.012,.018,.75,5),mat(0x8a9a4a),0,.37,0);kus(g,ka(.033,.13),mat(0x7a4a2a),0,.76,0);g.position.set(x,f(x,z),z);s.add(g)}
 const o=new T.Group();kus(o,va(1.4,1.7,.45,36),mat(0x5f8a48,{roughness:1}),0,0,0);const k=kostol2();k.position.set(0,.18,0);k.scale.setScalar(.62);o.add(k);les(o,[[-.9,.2,0,.7],[.95,.2,-.2,.8],[.6,.2,-.8,.6]]);o.position.set(-3.4,0,-15);s.add(o);odraz(s,o);
 const vz=new T.Group();vz.add(vezaK());vz.position.set(4,0,-18);vz.scale.setScalar(.85);s.add(vz);odraz(s,vz);kus(s,va(1.5,1.9,.3,30),mat(0x5f8a48),4,-.03,-18);
 for(const[x,z,r,h]of[[-13,-34,9,8],[0,-40,13,11],[13,-33,9,7.5]])hora(s,x,z,r,h,0x4f5a88,x===0);
 for(const x of[-13,13]){kus(s,new T.SphereGeometry(1,30,16,0,2*PI,0,PI/2),mat(0x3a664c,{roughness:1}),x,-.1,-22,0,0,0,[8,2,5]);les(s,rozsyp(90,x-7,x+7,-26,-18,(a,b)=>2*Math.sqrt(Math.max(0,1-((a-x)/8)**2-((b+22)/5)**2))-.1,(a,b,y)=>y>.2,x+60,.6,.5))}
 const m=maskot();m.g.position.set(0,f(0,2.6),2.6);m.g.scale.setScalar(1.25);s.add(m.g);
 const v=voda(s,{op:.84}),vt=vtaky(s,5,-5,5.2,-10);return{s,v,m,vt,y:f(0,2.6)}})(),k5=kam(34);
const obce=(t,n,pod,a=.25)=>{const k=pruz(t,a,.45);if(t<a)return;riadok(n,64,590,190*(.8+.2*k),ZL,700,os(t,a,a+.2));riadok(pod,68,665,52,'#fff',700,os(t,a+.2,a+.45))};
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=s0;z.v.daj(t,mix(-.17,.4,os(t,.5,d+.6)));z.vt(t);pohlad(k0,[mix(-4,1.5,u),mix(13,11,u),mix(27,23,u)],[0,.3,-3.4],-200);return[z.s,k0]},text:t=>{titul(t+1,['Kam zmizlo'],430,96);riadok('25 dedín?',64,600,170,ZL,700,1);riadok('Ustúpili vode priehrad.',68,676,54,'#fff',700,os(t,2.5,2.8));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=s1;z.v.daj(t,0);z.vt(t);const a=mix(1.2,1.85,u),l=z.lod;l.position.set(4.1*Math.cos(a),.03+.035*Math.sin(t*2.4),4.1*Math.sin(a));l.rotation.set(.025*Math.sin(t*2),-a-PI/2,0);l.userData.v.forEach((g,i)=>{g.rotation.y=(i?-1:1)*.45*Math.sin(t*3.2);g.rotation.x=(i?-1:1)*.12*Math.cos(t*3.2)});l.userData.c.forEach((c,i)=>{c.z(.2,t,i);poza(c,i?[.4,.15,.5]:[.9+.35*Math.sin(t*3.2),.2,.4],i?[.4,.15,.5]:[.9+.35*Math.sin(t*3.2),.2,.4]);c.nohy.forEach(n=>n.rotation.x=-1.5)});
  const b=mix(-.5,.22,u);pohlad(k1,[Math.sin(b)*20,mix(6.6,5.4,u),Math.cos(b)*20],[0,1.4,0],-185);return[z.s,k1]},text:t=>{titul(t,['Oravská priehrada'],412,82);obce(t,'5 obcí','pod hladinou',1.1);riadok('Zostal ostrov s kostolom.',68,740,46,MO,700,os(t,2.7,3));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=s2;z.vo.daj(t,0);z.vt(t);z.pl.forEach((g,i)=>{g.position.x=g.userData+t*(i===1?-.25:.22);g.position.y=.03*Math.sin(t*2+i);g.rotation.z=.04*Math.sin(t*1.6+i)});pohlad(k2,[mix(-4,-1.2,u),mix(3.6,4.4,u),mix(19,17.6,u)],[mix(.3,.6,u),2.3,0],-120);return[z.s,k2]},text:t=>{titul(t,['Liptovská Mara'],412,90);obce(t,'13 obcí','ustúpilo vode',.8);riadok('Na brehu stojí veža ich kostola.',68,740,44,MO,700,os(t,2.9,3.2));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=s3;z.v.daj(t,-.08);z.vt(t);const zz=-1.4+t*.55,yaw=q=>Math.atan2(z.cesta(q+.3)-z.cesta(q-.3),.6);z.voz.position.set(z.cesta(zz),0,zz);z.voz.rotation.y=yaw(zz);z.kol.forEach(k=>k.rotation.x=t*1.7);z.voz.userData.forEach((n,i)=>n.rotation.x=.32*Math.sin(t*5+(i===1||i===2?PI:0)));
  z.lud.forEach((p,i)=>{const q=zz+[2.9,2,-1.7,3.4][i],x=z.cesta(q)+[-.9,.55,-.2,-.25][i];p.g.position.set(x,.03*Math.abs(Math.sin(t*5+i)),q);p.g.rotation.y=yaw(q);p.z(-.4,t,i);p.h.rotation.x=.1;const w=.35*Math.sin(t*5+i);p.nohy[0].rotation.x=w;p.nohy[1].rotation.x=-w;poza(p,i%2?[-w,.15]:[0,.2],i%2?[0,.2]:[w,.15]);if(i===2){p.h.rotation.y=.9*os(t,1,1.8)}});
  pohlad(k3,[mix(5.6,4,u),mix(7,8,u),mix(17,18.5,u)],[0,.8,-1.2],-150);return[z.s,k3]},text:t=>{titul(t,['Starina'],412,96);obce(t,'7 dedín','sa vysťahovalo',1.3);riadok('pre pitnú vodu',68,740,48,MO,700,os(t,.2,.5));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=s4,h=mix(.16,.82,clamp(t/d));z.hl.scale.set(.345+.04*h,h,.345+.04*h);z.hl.position.y=.05+h/2;const dno=1.01+.05+h,vrch=2.15;z.pr.scale.set(1+.12*Math.sin(t*23),vrch-dno,1+.12*Math.cos(t*19));z.pr.position.y=(vrch+dno)/2;
  z.bub.forEach((b,i)=>{const k=(t*(.7+R(i))+R(i+4))%1;b.position.set((R(i+1)-.5)*.45,.08+k*h*.9,(R(i+2)-.5)*.45)});z.kv_.forEach((b,i)=>{const k=(t*2.2+R(i))%1,a=i*2.4;b.position.set(Math.cos(a)*.28*k,dno+.55*k*(1-k),.05+Math.sin(a)*.28*k)});
  pohlad(k4,[mix(-.9,.6,u),mix(3.6,3.3,u),mix(11,10,u)],[0,2.5,0],-110);return[z.s,k4]},text:t=>{riadok('Vtedy odišlo takmer',64,440,64,'#fff',700,os(t+.3,0,.2));riadok('3,5 tisíca',64,600,160,ZL,700,os(t,.2,.45));riadok('ľudí',68,690,84,'#fff',700,os(t,.4,.65));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,z=s5;z.v.daj(t,0);z.vt(t);z.m.z(t);z.m.g.rotation.y=.06*Math.sin(t*1.6);const q=os(t,.7,1.2);poza(z.m,[.25,.35],[mix(.25,.3,q),mix(.35,2.85+.18*Math.sin(t*5),q),.1]);pohlad(k5,[mix(.9,-.7,u),mix(3.9,3.6,u),mix(17,15.6,u)],[0,1.75,0],-50);return[z.s,k5]},text:t=>{titul(t,['Pozri si','svoju obec'],450,108);riadok('na webe Mesto v číslach',68,660,50,'#fff',500,os(t,.5,.8));adresa(t-1.5,'mesto',1430);zdroj('Hlas: umelá inteligencia',os(t,1.7,2));if(t<1.7)zdroj(Z,1-os(t,1.4,1.7))}}]);
