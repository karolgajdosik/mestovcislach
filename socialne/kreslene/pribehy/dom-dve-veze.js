// Dóm svätej Alžbety v Košiciach: zjednodušený model, 1 jednotka = 1 m. Západné priečelie mieri k +z, sever je -x.
import{T,W,V,PI,clamp,os,mix,R,mat,lesk,sv,kus,kv,svit,izba,kam,riadok,zdroj,adresa,film,kan,lampa,smrek}from'stavebnica';
import{mergeGeometries}from'jsm/utils/BufferGeometryUtils.js';
const ZL='#ffd23e',B='#ffffff',VS=59.7,VJ=41.5;
const s=izba({bg:['#070f36','#31408a','#e8875f'],sl:[30,30,40],si:2.5,R0:60,am:.18,hem:[0x6c86e8,0x2a2440],hi:.75,kon:0x4a6cff,fg:[0x3a3a78,190,520]});
const sln=s.children.find(e=>e.isDirectionalLight&&e.castShadow);sln.color.set(0xffa862);Object.assign(sln.shadow.camera,{far:260});sln.shadow.camera.updateProjectionMatrix();sln.shadow.bias=-.0006;sln.shadow.normalBias=.12;sln.shadow.radius=3;
sln.position.set(48,55,85);sln.target.position.set(0,18,0);sln.target.updateMatrixWorld();
// orezávacia rovina pre rast stavby
const REZ=new T.Plane(new T.Vector3(0,-1,0),1000);s.onBeforeRender=re=>{re.localClippingEnabled=true};
// ---------- textúry a materiály ----------
const tex=(w,h,f,rx=1,ry=1)=>{const t=kan(w,h,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
const kvadre=(z,f)=>tex(256,256,q=>{q.fillStyle=z;q.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){const v=.86+.28*R(x*7+y*13+3);q.fillStyle='#'+new T.Color(f).multiplyScalar(v).getHexString();q.beginPath();q.roundRect(x*60+(y%2)*30+2,y*32+2,56,28,4);q.fill()}});
const D=(o)=>new T.MeshStandardMaterial({envMapIntensity:.3,roughness:.85,clippingPlanes:[REZ],clipShadows:true,...o});
const mKam=D({map:kvadre('#9d876b',0xe2c9a0)}),mSvet=D({color:0xf2dfb8}),mTma=D({color:0x6e5946}),
 mSkridla=D({side:T.DoubleSide,roughness:.42,envMapIntensity:.8,map:tex(256,256,q=>{q.fillStyle='#17281f';q.fillRect(0,0,256,256);for(let j=0;j<32;j++)for(let i=-1;i<33;i++){const x=i+(j%2)*.5,d=Math.abs(((x%16)+16)%16-8)+Math.abs((j%16)-8)*1,c=d<3?0xf2c53d:d<5?0x9a4a22:d<7?0x2f8a55:d<9?0xf2c53d:d<11?0x2f8a55:0x8a3f20;q.fillStyle='#'+new T.Color(c).multiplyScalar(.85+.3*R(i*31+j)).getHexString();q.beginPath();q.roundRect(x*8+.4,j*8-1,7.2,8.6,[0,0,3.6,3.6]);q.fill()}})}),
 mMed=D({color:0x58b598,roughness:.45,metalness:.25,envMapIntensity:.9,flatShading:true,side:T.DoubleSide}),mMedT=D({color:0x2f7562,roughness:.5,metalness:.3}),
 mJuh=D({side:T.DoubleSide,roughness:1,envMapIntensity:.05,map:tex(128,128,q=>{q.fillStyle='#3d231c';q.fillRect(0,0,128,128);for(let j=0;j<8;j++)for(let i=-1;i<9;i++){q.fillStyle='#'+new T.Color(0x8a5a34).multiplyScalar(.8+.35*R(i*5+j*17)).getHexString();q.beginPath();q.roundRect(i*16+(j%2)*8+1,j*16,14,15,[0,0,7,7]);q.fill()}})}),
 mZlato=D({color:0xffc94a,roughness:.3,metalness:.7,emissive:0x5a3a00}),mDvere=D({color:0x4a2a17}),
 mSklo=new T.MeshBasicMaterial({toneMapped:false,clippingPlanes:[REZ],map:kan(128,256,q=>{const a=q.createLinearGradient(0,0,0,256);a.addColorStop(0,'#ffc766');a.addColorStop(.55,'#ffe39a');a.addColorStop(1,'#ff9238');q.fillStyle=a;q.fillRect(0,0,128,256);for(let y=0;y<16;y++)for(let x=0;x<8;x++){const u=R(x*11+y*5);if(u>.8){q.fillStyle=u>.95?'#2f7fbf99':u>.88?'#c23b3b99':'#8a5a1c88';q.fillRect(x*16,y*16,16,16)}}q.strokeStyle='#5a2c10';q.lineWidth=2;for(let i=-16;i<24;i++){q.beginPath();q.moveTo(i*16,0);q.lineTo(i*16+128,256);q.moveTo(i*16,0);q.lineTo(i*16-128,256);q.stroke()}})});
// ---------- skladanie dielov (zlúčia sa podľa materiálu) ----------
let VR=new Map(),PAR=new T.Matrix4();
const P=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,sc)=>{const M=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(...(sc||[1,1,1])));M.premultiply(PAR);let e=g.index?g.toNonIndexed():g.clone();e.applyMatrix4(M);if(!e.attributes.uv)e.setAttribute('uv',new T.Float32BufferAttribute(e.attributes.position.count*2,2));for(const k of Object.keys(e.attributes))if(!['position','normal','uv'].includes(k))e.deleteAttribute(k);(VR.get(m)??VR.set(m,[]).get(m)).push(e)};
const hotovo=(g,tien=true)=>{for(const[m,l]of VR){const e=mergeGeometries(l);if(m===mKam){const p=e.attributes.position,n=e.attributes.normal,u=e.attributes.uv;for(let i=0;i<p.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));u.setXY(i,(ny>.7?p.getX(i):nx>nz?p.getZ(i):p.getX(i))/5,(ny>.7?p.getZ(i):p.getY(i))/5)}}const o=new T.Mesh(e,m);o.castShadow=o.receiveShadow=tien;g.add(o)}VR=new Map()};
const v_=(x,y,z,ry,f)=>{const st=PAR;PAR=st.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z));f();PAR=st};
const bx=(w,h,d,m,x,y,z,ry=0)=>P(new T.BoxGeometry(w,h,d),m,x,y,z,0,ry);
const val=(a,b,h,n,m,x,y,z,ry=0)=>P(new T.CylinderGeometry(a,b,h,n),m,x,y,z,0,ry);
/** Štvorboký ihlan so stranami rovnobežnými s osami. */
const ihlan=(a,h,m,x,y,z)=>P(new T.ConeGeometry(a*Math.SQRT1_2,h,4,1,false,PI/4),m,x,y+h/2,z);
const tvarOk=(w,h,o=0)=>{const a=w/2,sp=h-w*.87,S=new T.Shape();S.moveTo(-a-o,-o);S.lineTo(a+o,-o);S.lineTo(a+o,sp);S.absarc(-a,sp,w+o,0,Math.acos(a/(w+o)),false);S.absarc(a,sp,w+o,PI-Math.acos(a/(w+o)),PI,false);S.lineTo(-a-o,-o);return S};
const ZIARE=[];
/** Lomené okno na stene: počiatok je stred parapetu, von mieri +z po otočení ry. */
const okno=(x,y,z,ry,w,h,{ziara=0,sklo=mSklo}={})=>v_(x,y,z,ry,()=>{const o=Math.min(.55,w*.16),r=tvarOk(w,h,o);r.holes.push(tvarOk(w,h));P(new T.ExtrudeGeometry(r,{depth:.55,bevelEnabled:false,curveSegments:10}),mSvet,0,0,-.05);
 const g=new T.ShapeGeometry(tvarOk(w,h),10),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);P(g,sklo,0,0,.08);
 const n=Math.max(1,Math.round(w/1.4));for(let i=1;i<n;i++)bx(.14,h-w*.55,.16,mSvet,-w/2+i*w/n,(h-w*.55)/2,.17);bx(w,.14,.16,mSvet,0,h-w*.87,.18);if(h>7)bx(w,.14,.16,mSvet,0,(h-w)*.5,.18);
 if(w>2.2)P(new T.TorusGeometry(w*.17,.09,6,18),mSvet,0,h-w*.55,.2);bx(w+2*o+.3,.3,.8,mSvet,0,-o-.1,.25);if(ziara){const q=new T.Vector3(0,h*.5,.9).applyMatrix4(PAR);ZIARE.push([q,ziara])}});
const fiala=(x,y,z,a,h)=>{bx(a,h*.4,a,mSvet,x,y+h*.2,z);bx(a*1.3,.18,a*1.3,mSvet,x,y+h*.4+.09,z);ihlan(a*1.05,h*.6,mSvet,x,y+h*.4+.18,z);P(new T.OctahedronGeometry(a*.22),mSvet,x,y+h+.3,z)};
/** Stupňovitý oporný pilier: von mieri +z po otočení ry. */
const opora=(x,z,ry,h,w=1.3,d=2.2,fh=4.5)=>v_(x,0,z,ry,()=>{[[0,.4,1],[.4,.72,.72],[.72,1,.45]].forEach(([a,b,k])=>{bx(w,h*(b-a),d*k,mKam,0,h*(a+b)/2,d*k/2);P(new T.BoxGeometry(w+.2,.35,.7),mSvet,0,h*b+.05,d*k-.2,.55)});fiala(0,h,d*.22,w*.7,fh)});
const rimsa=(w,d,y,x=0,z=0)=>{bx(w+.7,.35,d+.7,mSvet,x,y,z);bx(w+.35,.35,d+.35,mTma,x,y-.34,z)};
const portal=(x,z,ry,w,h)=>v_(x,0,z,ry,()=>{for(let i=0;i<3;i++){const a=tvarOk(w+i*.9,h+i*.75,.45);a.holes.push(tvarOk(w+i*.9,h+i*.75));P(new T.ExtrudeGeometry(a,{depth:.4+i*.3,bevelEnabled:false,curveSegments:10}),i%2?mKam:mSvet,0,.0,-.02)}
 const d=new T.ShapeGeometry(tvarOk(w,h),10);P(d,mDvere,0,0,.06);bx(.16,h*.68,.1,mZlato,0,h*.34,.14);bx(w,.3,.24,mSvet,0,h*.64,.18);const ty=new T.ShapeGeometry(tvarOk(w*.7,h*.28),8),p=ty.attributes.position,u=ty.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h*3);P(ty,mSklo,0,h*.68,.12);
 for(const k of[-1,1])fiala(k*(w/2+1.7),h*.45,.55,.6,h*.75);for(const k of[-1,1]){const dx=(w+2.6)/2,dy=h*.62;P(new T.BoxGeometry(Math.hypot(dx,dy),.34,.5),mSvet,k*dx/2,h*.8+dy/2+.9,.45,0,0,-k*Math.atan2(dy,dx))}P(new T.OctahedronGeometry(.45),mZlato,0,h*1.42+1.4,.45);
 for(let i=0;i<3;i++)bx(w+4-i*.5,.22,2.6-i*.55,mSvet,0,.11+i*.22,1.3-i*.27)});
// ---------- stavba ----------
const dom=new T.Group();s.add(dom);
const strechaQ=(pts,m=mSkridla)=>{const p=[],uv=[];const a=pts.map(q=>new T.Vector3(...q)),n=new T.Vector3().subVectors(a[1],a[0]).cross(new T.Vector3().subVectors(a.at(-1),a[0])).normalize(),u=new T.Vector3().subVectors(a[1],a[0]).normalize(),w=new T.Vector3().crossVectors(n,u);for(let i=1;i<a.length-1;i++)for(const q of[a[0],a[i],a[i+1]]){p.push(q.x,q.y,q.z);uv.push(q.dot(u)/6,q.dot(w)/6)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();P(g,m)};
const stit=(pts,x,z,ry,hr=.8)=>v_(x,0,z,ry,()=>{P(new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:hr,bevelEnabled:false}),mKam,0,0,-hr)});
const lem=(x0,y0,x1,y1,x,z,ry,n=4)=>v_(x,0,z,ry,()=>{const dx=x1-x0,dy=y1-y0;P(new T.BoxGeometry(Math.hypot(dx,dy),.45,1.2),mSvet,(x0+x1)/2,(y0+y1)/2+.15,-.35,0,0,Math.atan2(dy,dx));for(let i=1;i<=n;i++){const k=i/(n+.6);fiala(mix(x0,x1,k),mix(y0,y1,k),-.35,.45,2.1)}});
// loď, priečna loď, presbytérium
bx(26,22,36,mKam,0,11,0);bx(13,22,8,mKam,0,11,22);bx(36,22,14,mKam,0,11.0,-6);bx(15.8,21.8,6,mKam,0,10.9,-21);
{const S=new T.Shape([[-7.9,18],[-4,24],[4,24],[7.9,18]].map(p=>new T.Vector2(p[0],p[1])));P(new T.ExtrudeGeometry(S,{depth:21.8,bevelEnabled:false}),mKam,0,0,0,-PI/2)}
bx(26.8,.5,36.3,mSvet,0,21.85,0);bx(36.8,.5,14.8,mSvet,0,21.9,-6);bx(16.6,.5,6.2,mSvet,0,21.7,-21);bx(27,1.1,36.4,mTma,0,.55,0);bx(36.9,1.1,14.9,mTma,0,.56,-6);
// strechy
for(const k of[-1,1]){strechaQ([[k*13.7,22,26],[k*13.7,22,-18],[0,37,-18],[0,37,26]]);
 for(const j of[-1,1])strechaQ([[k*18.3,22,-6+j*7.5],[0,22,-6+j*7.5],[0,35.6,-6],[k*18.3,35.6,-6]]);
 strechaQ([[k*8.5,22,-18],[k*8.5,22,-24.2],[0,34,-24],[0,34,-18]]);strechaQ([[k*8.5,22,-24.2],[k*4.3,22,-30.5],[0,34,-24]])}
strechaQ([[4.3,22,-30.5],[-4.3,22,-30.5],[0,34,-24]]);
P(new T.CylinderGeometry(.22,.22,44,8),mTma,0,37.05,4,PI/2);P(new T.CylinderGeometry(.21,.21,36.6,8),mTma,0,35.65,-6,0,0,PI/2);
for(let z=24;z>-17;z-=1.6)P(new T.OctahedronGeometry(.32),mZlato,0,37.45,z);
stit([[-13,22],[13,22],[0,36.6]],0,-18,PI,.7);
// sanktusník na krížení
val(1.7,1.9,3.4,8,mMedT,0,37,-6,PI/8);for(let i=0;i<8;i++){const a=i*PI/4;bx(.7,1.7,.1,mSklo,Math.sin(a)*1.72,37.6,-6+Math.cos(a)*1.72,a)}val(2.2,2.2,.3,8,mZlato,0,38.9,-6,PI/8);
P(new T.ConeGeometry(1.8,9,8,1,false,PI/8),mMed,0,43.5,-6);P(new T.SphereGeometry(.4,10,8),mZlato,0,48.1,-6);bx(.14,1.8,.14,mZlato,0,49.2,-6);bx(.8,.14,.14,mZlato,0,49.4,-6);
// priečne štíty s oknami a portálmi
for(const k of[-1,1]){const ry=k*PI/2;stit([[-7,22],[7,22],[0,35.4]],k*18,-6,ry);for(const j of[-1,1])lem(j*7.3,22,0,35.9,k*18.05,-6,ry,3);fiala(k*17.7,35.8,-6,.7,3.2);
 okno(k*18,11.6,-6,ry,5,11.5,{ziara:9});okno(k*18,25,-6,ry,2.4,5);portal(k*18,-6,ry,3.4,6.2);for(const j of[-1,1]){opora(k*18,-6+j*6.3,ry,20,1.3,2.4,5);okno(k*18,8,-6+j*4.7,ry,1.3,9)}
 for(const z of[5.5,12.5])okno(k*13,5,z,ry,3,13.5,{ziara:6});for(const z of[2.2,9,15.8])opora(k*13,z,ry,20.5);okno(k*13,6,-15.6,ry,2.4,12);opora(k*13,-17.3,ry,20.5);
 okno(k*7.9,6,-21,ry,2.4,13,{ziara:5});opora(k*7.9,-23.6,ry+k*.3,19,1.2,2)}
okno(0,6,-30,PI,2.6,13);for(const k of[-1,1]){opora(k*4,-29.9,k*(PI-.45),19,1.1,1.8);okno(k*5.95,6,-27,k*(PI-PI*.313),2.4,13)}
// západné priečelie medzi vežami
stit([[-6.5,22],[6.5,22],[6.5,30.6],[0,38],[-6.5,30.6]],0,26,0,1);for(const k of[-1,1]){lem(k*6.6,30.6,0,38.3,0,26.1,0,3);opora(k*5.75,26,0,23,1,2,6)}
fiala(0,38.2,25.7,.8,3.6);portal(0,26,0,4.2,7);okno(0,13.2,26,0,7.2,12.6,{ziara:13});okno(0,28,26,0,3,6,{ziara:5});for(const k of[-1,1])okno(k*3.4,27.3,26,0,1.3,3.8);bx(13,.45,.7,mSvet,0,12.2,26.2);bx(13,.45,.7,mSvet,0,26.6,26.2);
for(let i=-6;i<=6;i++)bx(.22,1.1,.25,mSvet,i*.9,27.3,26.62);bx(12,.2,.35,mSvet,0,27.9,26.62);
// veže
const veza=(x,h)=>{bx(10,h,10,mKam,x,h/2,23);bx(10.6,1.2,10.6,mTma,x,.6,23);for(const y of[12.2,22])rimsa(10,10,y,x,23);rimsa(10,10,h,x,23);const k=Math.sign(x);
 for(const[y,w,hh]of[[3.5,2,6.5],[14,2.6,6.4],[23.6,1.8,5.6]]){if(y>20)for(const j of[-1.7,1.7]){okno(x+j,y,28,0,w,hh);okno(x+k*5,y,23+j,k*PI/2,w,hh)}else{okno(x,y,28,0,w,hh,{ziara:y>10?5:0});okno(x+k*5,y,23,k*PI/2,w,hh)}}
 for(const j of[-1,1]){opora(x+j*4.3,28,0,21,1.3,2,5);opora(x+j*5,27,j*PI/2,21,1.3,1.6,5)}opora(x+k*5,19.2,k*PI/2,21,1.3,1.8,5)};
veza(-11.5,31);veza(11.5,34);
// severná: osemboká časť, hodiny, rokoková prilba
const X=-11.5,Z=23,hod=kan(256,256,q=>{q.fillStyle='#ffd873';q.beginPath();q.arc(128,128,126,0,7);q.fill();q.fillStyle='#14204a';q.beginPath();q.arc(128,128,112,0,7);q.fill();q.strokeStyle=q.fillStyle='#ffe08a';q.lineWidth=9;for(let i=0;i<12;i++){const a=i*PI/6;q.beginPath();q.moveTo(128+Math.sin(a)*82,128-Math.cos(a)*82);q.lineTo(128+Math.sin(a)*103,128-Math.cos(a)*103);q.stroke()}q.lineCap='round';q.lineWidth=12;q.beginPath();q.moveTo(128,128);q.lineTo(83,100);q.moveTo(128,128);q.lineTo(166,62);q.stroke();q.beginPath();q.arc(128,128,12,0,7);q.fill()}),mHod=new T.MeshBasicMaterial({map:hod,toneMapped:false,clippingPlanes:[REZ],transparent:true,alphaTest:.5});
val(5,5,14,8,mKam,X,38,Z,PI/8);val(5.45,5.3,.6,8,mSvet,X,31.6,Z,PI/8);val(5.7,5.2,.8,8,mSvet,X,45,Z,PI/8);
for(const j of[-1,1])for(const k of[-1,1])fiala(X+j*4.4,31.2,Z+k*4.4,1,6);
for(let i=0;i<8;i++){const a=i*PI/4,d=4.62;if(i%2===0){okno(X+Math.sin(a)*d,32.7,Z+Math.cos(a)*d,a,1.9,6.2);v_(X+Math.sin(a)*d,0,Z+Math.cos(a)*d,a,()=>{P(new T.CircleGeometry(1.65,32),mHod,0,42,.3);P(new T.TorusGeometry(1.7,.17,8,32),mZlato,0,42,.3);bx(2.6,.35,.6,mSvet,0,44.1,.2)})}else okno(X+Math.sin(a)*d,33.5,Z+Math.cos(a)*d,a,1.5,8)}
for(let i=0;i<8;i++){const a=i*PI/4+PI/8;bx(.55,13.4,.55,mSvet,X+Math.sin(a)*5,38.4,Z+Math.cos(a)*5,a);fiala(X+Math.sin(a)*5.25,45.4,Z+Math.cos(a)*5.25,.45,2)}
const lat=(pr,m)=>P(new T.LatheGeometry(pr.map(p=>new T.Vector2(...p)),8,PI/8),m,X,0,Z);
lat([[5.5,45.4],[5.35,46.2],[4.5,47.1],[3.4,47.8],[2.85,48.6],[2.75,49.2],[3.45,49.9],[3.75,50.7],[3.5,51.5],[2.6,52.3],[1.75,52.8],[1.6,53.2]],mMed);
val(2,2,.3,8,mZlato,X,53.2,Z,PI/8);for(let i=0;i<8;i++){const a=i*PI/4+PI/8;bx(.28,2.1,.28,mMedT,X+Math.sin(a)*1.45,54.4,Z+Math.cos(a)*1.45,a)}val(.95,.95,2,8,mSklo,X,54.4,Z,PI/8);val(1.85,1.85,.3,8,mZlato,X,55.5,Z,PI/8);
lat([[1.7,55.6],[1.95,56.2],[1.75,56.8],[1.05,57.25],[.45,57.6],[.2,58],[0,58.1]],mMed);
P(new T.SphereGeometry(.42,12,10),mZlato,X,58.1,Z);bx(.22,1.55,.22,mZlato,X,VS-.775,Z);bx(1.15,.22,.22,mZlato,X,VS-.5,Z);
for(let i=0;i<8;i++){const a=i*PI/4+PI/8;P(new T.SphereGeometry(.2,8,6),mZlato,X+Math.sin(a)*3.78,50.7,Z+Math.cos(a)*3.78)}
// južná: nízka ihlanová strecha, odrezaná
for(let i=-4;i<=4;i++)for(const k of[-1,1]){bx(.6,.8,.35,mSvet,11.5+i*1.15,34.55,23+k*5.1);if(Math.abs(i)<4)bx(.35,.8,.6,mSvet,11.5+k*5.1,34.55,23+i*1.15)}
ihlan(10,5.6,mJuh,11.5,34.2,23);P(new T.SphereGeometry(.45,12,10),mZlato,11.5,40,23);bx(.18,1.4,.18,mZlato,11.5,VJ-.7,23);
hotovo(dom);
const svetla=ZIARE.map(([p,sz])=>{const e=svit(dom,0xffa040,p.x,p.y,p.z,sz,.2);e.userData=p.y;return e});
for(const[x,z]of[[-24,38],[0,44],[24,38],[-28,-4]]){const l=new T.PointLight(0xff9a48,190,48,1.7);l.position.set(x,3,z);s.add(l)}
// vrchy rozostavaných múrov
const VRCH=[[0,0,25.9,35.9,22,.00],[0,22,12.9,7.9,22,.03],[0,-6,35.9,13.9,22,.06],[0,-21,15.7,5.9,22,.09],[-11.5,23,9.9,9.9,31,.12],[11.5,23,9.9,9.9,34,.12],[-11.5,23,6.4,6.4,45,.15]].map(([x,z,w,d,top,o],i)=>{const e=kus(s,new T.BoxGeometry(w,.4,d),mat(0xc9a87a,{roughness:1}),x,0,z);e.userData={top,o,od:i===6?31:0};return e});
// ---------- lešenie ----------
const mDrevo=mat(0x96602f,{roughness:.9}),mDosky=mat(0xd9a766,{roughness:.9}),LES=[];
const lesenie=(obr,y0,y1,krok=4)=>{for(let y=y0;y<y1-.5;y+=krok){obr.forEach(([ax,az],i)=>{const[bx_,bz]=obr[(i+1)%obr.length],L=Math.hypot(bx_-ax,bz-az),n=Math.max(1,Math.round(L/5.4)),u=Math.atan2(bx_-ax,bz-az),h=Math.min(krok,y1-y);
  for(let j=0;j<n;j++){const x=mix(ax,bx_,j/n),z=mix(az,bz,j/n);bx(.24,h+.4,.24,mDrevo,x,y+h/2+.2,z,u);if((j+i+y/krok)%3===0){const l=L/n;P(new T.BoxGeometry(.14,.14,Math.hypot(l,h)),mDrevo,mix(ax,bx_,(j+.5)/n),y+h/2,mix(az,bz,(j+.5)/n),(j%2?1:-1)*Math.atan2(h,l),u,0)}}
  bx(.9,.16,L+.6,mDosky,(ax+bx_)/2,y+h+(i%2)*.03,(az+bz)/2,u);bx(.14,.14,L,mDrevo,(ax+bx_)/2,y+h+1.05,(az+bz)/2,u)});const g=new T.Group();s.add(g);hotovo(g);LES.push([y,g])}};
lesenie([[-19.5,31],[19.5,31],[19.5,19],[15.8,14],[15.8,2],[21,2],[21,-14],[10.5,-20],[6,-33],[-6,-33],[-10.5,-20],[-21,-14],[-21,2],[-15.8,2],[-15.8,14],[-19.5,19]],0,24);
lesenie([[-18.6,30.8],[-4.6,30.8],[-4.6,16],[-18.6,16]],24,48);lesenie([[-16.4,28],[-6.6,28],[-6.6,18],[-16.4,18]],48,57);lesenie([[4.6,30.8],[18.6,30.8],[18.6,16],[4.6,16]],24,40);
const lesDaj=h=>LES.forEach(([y,g])=>{g.visible=y<h;g.scale.y=1});
// ---------- žeriav na šliapacie koleso ----------
const zer=new T.Group();zer.position.set(-27,0,40);s.add(zer);const md=mat(0x8a5a30,{roughness:.9}),mdd=mat(0xb9814a,{roughness:.9});
const trám=(g,a,b,w,m=md)=>{const A=new T.Vector3(...a),Bb=new T.Vector3(...b),e=kus(g,new T.BoxGeometry(w,A.distanceTo(Bb),w),m);e.position.addVectors(A,Bb).multiplyScalar(.5);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),Bb.sub(A).normalize());return e};
trám(zer,[-4,.3,0],[5,.3,0],.7);trám(zer,[0,.3,-3],[0,.3,3],.6);trám(zer,[1.5,0,0],[1.5,17,0],.8);for(const[x,z]of[[5,0],[1.5,3],[1.5,-3],[-1,0]])trám(zer,[x,.4,z],[1.5,8,0],.4);
trám(zer,[-1,15.2,0],[10,20,0],.55);trám(zer,[1.5,19.5,0],[10,20,0],.14);trám(zer,[1.5,15,0],[1.5,19.8,0],.5);trám(zer,[1.5,13,0],[5.5,17.9,0],.35);
const kol=new T.Group();kol.position.set(-1.4,4.4,0);zer.add(kol);for(const z of[-1,1]){kus(kol,new T.TorusGeometry(3.5,.22,6,28),mdd,0,0,z);for(let i=0;i<4;i++)kus(kol,new T.BoxGeometry(6.9,.22,.18),md,0,0,z,0,0,i*PI/4)}for(let i=0;i<20;i++){const a=i*PI/10;kus(kol,new T.BoxGeometry(.9,.12,2),mdd,Math.cos(a)*3.45,Math.sin(a)*3.45,0,0,0,a+PI/2)}
trám(zer,[-1.4,4.4,-1.5],[-1.4,4.4,1.5],.4);for(const z of[-1.5,1.5])trám(zer,[-1.4,0,z],[-1.4,4.6,z],.4);
const osoba=(f,g)=>{const o=new T.Group(),n=[-1,1].map(k=>{const a=new T.Group();a.position.set(k*.16,.75,0);kus(a,new T.BoxGeometry(.24,.75,.26),mat(0x20243a),0,-.37,0);o.add(a);return a});kus(o,new T.CapsuleGeometry(.34,.6,4,8),mat(f),0,1.3,0);kus(o,new T.SphereGeometry(.28,10,8),mat(0xf0b98f),0,2.08,0);kus(o,new T.SphereGeometry(.3,10,6,0,2*PI,0,1.3),mat(0x3a2418),0,2.13,0);g.add(o);return{o,n,chod(t){n.forEach((a,i)=>a.rotation.x=.55*Math.sin(t*6+i*PI))}}};
const slapac=osoba(0xc8102e,zer);slapac.o.position.set(-1.4,1.05,0);slapac.o.rotation.y=PI/2;
const lano=kus(zer,new T.CylinderGeometry(.06,.06,1,6),mat(0xe8d6a8),10,10,0),kvader=new T.Group();zer.add(kvader);kus(kvader,kv(2.1,1.3,1.5,.1),mat(0xf0dcb0),0,0,0);for(const k of[-1,1])trám(kvader,[k*.85,.65,0],[0,1.9,0],.09,mat(0xe8d6a8));
const zeriavDaj=(t)=>{const y=3+t*2.1;kvader.position.set(10+.12*Math.sin(t*2),y,0);lano.scale.y=20-y-1.9;lano.position.set(10+.06*Math.sin(t*2),(20+y+1.9)/2,0);kol.rotation.z=-t*1.3;slapac.chod(t)};
// kopy kameňa a dreva pri stavbe
const sklad=new T.Group();s.add(sklad);for(let i=0;i<22;i++)kus(sklad,kv(1.7,1,1.2,.08),mat([0xe8d2a6,0xd9c298,0xf0dcb4][i%3]),18+(i%5)*1.9+R(i),.5+(i>14?1.02:0),38+Math.floor((i%15)/5)*1.7,0,R(i+3)*.25);for(let i=0;i<9;i++)kus(sklad,new T.CylinderGeometry(.32,.32,8,8),mdd,-17+(i%5)*.68+(i>4?.34:0),.32+(i>4?.56:0),47,PI/2,0,0);
// ---------- okolie ----------
{const t=tex(512,512,q=>{q.fillStyle='#4a4460';q.fillRect(0,0,512,512);for(let y=0;y<16;y++)for(let x=-1;x<17;x++){const v=.78+.4*R(x*13+y*29);q.fillStyle='#'+new T.Color(0x8d8496).multiplyScalar(v).getHexString();q.beginPath();q.roundRect(x*32+(y%2)*16+1.5,y*32+1.5,29,29,6);q.fill()}for(let i=0;i<160;i++){const x=R(i)*512,y=R(i+500)*512,r=8+26*R(i+90),g=q.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#e4e8ff55');g.addColorStop(1,'#e4e8ff00');q.fillStyle=g;q.fillRect(x-r,y-r,2*r,2*r)}},30,30);
 const e=kus(s,new T.PlaneGeometry(600,600),new T.MeshStandardMaterial({map:t,roughness:.95,envMapIntensity:.2}),0,0,0,-PI/2);e.castShadow=false}
// meštianske domy okolo námestia
{const mo=sv(0xffc46a),mt=sv(0x35406e),F=[0x9a6f8e,0xc08a6a,0x7d87b0,0xb5a58a,0x8a5f6a,0x6f8f8c],mr=[0x5a2f36,0x3a3552,0x6a3a2c].map(c=>mat(c,{side:T.DoubleSide}));
 const domcek=(x,z,ry,i)=>{const w=8+4*R(i),h=8+6*R(i+7),d=10;v_(x,0,z,ry,()=>{bx(w,h,d,mat(F[i%6],{roughness:.95}),0,h/2,0);bx(w+.3,.4,d+.3,mat(0xd8cbbb),0,h,0);P(new T.CylinderGeometry(1,1,w,3,1,false),mr[i%3],0,h+1.9,0,0,0,PI/2,[3.4,1,6.3]);bx(.9,2.4,.9,mat(0x7a4a42),w*.25,h+3.6,0);
   for(let r=0;r<Math.floor(h/3.4);r++)for(let c=0;c<3;c++){bx(1.6,2.1,.1,mat(0xe6dccb),(c-1)*w*.3,2+r*3.2,d/2+.02);bx(1.2,1.7,.1,R(i*19+r*5+c)>.4?mo:mt,(c-1)*w*.3,2+r*3.2,d/2+.09)}})};
 let i=1;for(let x=-110;x<=110;x+=12.2){domcek(x+R(i),-78-6*R(i+2),0,i++);domcek(x*1.4+3,-105-8*R(i),0,i++)}for(let z=-66;z<=30;z+=12.4){domcek(-62-3*R(i),z,PI/2,i++);domcek(62+3*R(i),z,-PI/2,i++)}for(let x=-200;x<=200;x+=13){domcek(x+R(i)*4,-135-10*R(i),0,i++);domcek(x*1.15+6,-170-14*R(i),0,i++)}hotovo(s,false)}
for(let i=0;i<14;i++){const e=kus(s,new T.SphereGeometry(1,24,12),mat([0x27305e,0x2c3566,0x222a52][i%3],{roughness:1}),-420+i*65+30*R(i),-4,-300-30*R(i+9),0,0,0,[75+30*R(i+3),24+18*R(i+5),30]);e.castShadow=e.receiveShadow=false}
for(const[x,z,k]of[[-33,22,2.4],[-36,5,2],[-31,-20,2.6],[33,26,2.2],[36,6,2.6],[31,-22,2.2],[-44,48,2.5],[44,52,2.3],[-24,-44,2.4],[22,-46,2.8],[-46,-6,2.2],[46,-10,2]]){smrek(s,x,z,k)}
for(const[x,z]of[[-33,42],[23,34],[-13,52],[15,53],[-30,4],[30,6],[-38,66],[38,68]]){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(1.7);s.add(g);lampa(g,0,0,x<0?0:PI)}
const L=[...Array(22)].map((_,i)=>({p:osoba([0xc8102e,0x2f6fd6,0xe0a020,0x2f8a55,0x7a4f9e,0x444a5c][i%6],s),x:-26+52*R(i+31),z:34+22*R(i+77),v:(R(i+5)>.5?1:-1)*(.8+R(i+9))}));
const ludia=t=>L.forEach((l,i)=>{l.p.o.position.set(((l.x+l.v*t+30)%60+60)%60-30,0,l.z);l.p.o.rotation.y=l.v>0?PI/2:-PI/2;l.p.chod(t+i)});
// hviezdy a sneh
const bod=kan(32,32,q=>{const a=q.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,'#fff');a.addColorStop(.5,'#fffa');a.addColorStop(1,'#fff0');q.fillStyle=a;q.fillRect(0,0,32,32)});
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...Array(260)].flatMap((_,i)=>[-300+600*R(i),45+190*R(i+400),-330]),3));s.add(new T.Points(g,new T.PointsMaterial({color:0xdfe6ff,size:2.2,sizeAttenuation:false,map:bod,transparent:true,opacity:.8,fog:false,depthWrite:false})))}
const SN=800,sg=new T.BufferGeometry(),sp=new Float32Array(SN*3);sg.setAttribute('position',new T.BufferAttribute(sp,3));const snm=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.4,map:bod,transparent:true,opacity:.75,depthWrite:false}));snm.frustumCulled=false;s.add(snm);
const sneh=(t,n,sz)=>{const m=(x,n)=>((x%n)+n)%n;for(let i=0;i<SN;i++){sp[i*3]=-55+m(R(i)*110+t*.9+Math.sin(t+i)*.6,110);sp[i*3+1]=m(R(i+900)*75-t*(2.2+1.6*R(i+5)),75);sp[i*3+2]=-20+m(R(i+1800)*95-t*.6,95)}sg.attributes.position.needsUpdate=true;sg.setDrawRange(0,n);snm.material.size=sz};
// ---------- meracia čiara a obrys chýbajúcej časti ----------
const ziarM=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,toneMapped:false,depthWrite:false,fog:false,blending:o<1?T.AdditiveBlending:T.NormalBlending});
const MER=new T.Group();MER.position.set(-20.2,0,23);s.add(MER);const mc1=ziarM(0xffd23e),cL=kus(MER,new T.CylinderGeometry(.16,.16,1,8),mc1),cH=kus(MER,new T.CylinderGeometry(.55,.55,1,10),ziarM(0xffb020,.25)),TIK=[...Array(13)].map((_,i)=>kus(MER,new T.BoxGeometry(i%3?.9:1.7,.16,.16),mc1,0,i*VS/12,0)),hlava=svit(MER,0xffd060,0,0,0,4.5,.9),vrchC=kus(MER,new T.BoxGeometry(8.1,.14,.14),mc1,4.05,VS,0);
for(const e of[cL,cH,vrchC,...TIK])e.castShadow=e.receiveShadow=false;
const merDaj=h=>{MER.visible=h>0;cL.scale.y=cH.scale.y=Math.max(.01,h);cL.position.y=cH.position.y=h/2;TIK.forEach(e=>e.visible=e.position.y<=h+.01);hlava.position.y=h;vrchC.visible=h>=VS-.01};
const OBR=new T.Group();OBR.position.set(11.5,0,23);s.add(OBR);const mo1=ziarM(0x9fe4ff),mo2=ziarM(0x56b8ff,.3),mo3=ziarM(0x56b8ff,.1);mo1.blending=T.AdditiveBlending;
{const ciara=(a,b)=>{const A=new T.Vector3(...a),Bb=new T.Vector3(...b),L=A.distanceTo(Bb);for(const[r,m]of[[.13,mo1],[.42,mo2]]){const e=kus(OBR,new T.CylinderGeometry(r,r,L,6),m);e.position.addVectors(A,Bb).multiplyScalar(.5);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),Bb.clone().sub(A).normalize());e.castShadow=e.receiveShadow=false;e.renderOrder=6}};
 const ok=(r,y,i)=>{const a=i*PI/4+PI/8;return[Math.sin(a)*r,y,Math.cos(a)*r]};for(let i=0;i<8;i++){ciara(ok(4.7,35.5,i),ok(4.7,47,i));for(const y of[37.2,47])ciara(ok(4.7,y,i),ok(4.7,y,i+1));ciara(ok(4.7,47,i),[0,56,0])}
 const e=kus(OBR,new T.CylinderGeometry(4.7,4.7,11.5,8,1,true,PI/8),mo3,0,41.3,0);e.castShadow=e.receiveShadow=false;const f=kus(OBR,new T.ConeGeometry(4.7,9,8,1,true,PI/8),mo3,0,51.5,0);f.castShadow=f.receiveShadow=false}
const obrDaj=a=>{OBR.visible=a>0;mo1.opacity=a;mo2.opacity=.28*a;mo3.opacity=.13*a};
// ---------- kamera a zábery ----------
const K=kam(36);K.far=900;K.near=1;
/** Kamera; bod kotvy sa posunie na obrazovke na [x,y]. */
const pol=(p,c,f,bod_,x,y)=>{K.fov=f;K.clearViewOffset();K.updateProjectionMatrix();K.position.set(...p);K.up.set(0,1,0);K.lookAt(...c);K.updateMatrixWorld();if(bod_){const q=new T.Vector3(...bod_).project(K);K.setViewOffset(W,V,(q.x+1)/2*W-x,(1-q.y)/2*V-y,W,V)}K.updateMatrixWorld()};
/** Kamera okolo stredu c: az od západu (záporné = zo severu), vzdialenosť d, výška y. */
const obez=(c,az,d,y)=>[c[0]+Math.sin(az)*d,y,c[2]+Math.cos(az)*d];
const OBRYS=[[-18,0,30],[18,0,30],[-20,0,1],[20,0,1],[-18,22,-6],[18,22,-6],[-17,31,28],[17,34,28]];
/** Celý Dóm: vzdialenosť sa dopočíta tak, aby kríž severnej veže bol na výške yk a päta priečelia na yp; vodorovne vycentrované. */
const cely=(az,y,f,yk,yp,c=[0,24,16])=>{const q=new T.Vector3(),sy=p=>(1-q.set(...p).project(K).y)/2*V,sx=p=>(q.set(...p).project(K).x+1)/2*W;let a=90,b=420;for(let i=0;i<24;i++){const d=(a+b)/2;pol(obez(c,az,d,y),c,f);if(sy([0,0,29])-sy([-11.5,VS,23])>yp-yk)a=d;else b=d}const xs=OBRYS.map(sx),mid=(Math.min(...xs)+Math.max(...xs))/2;pol(obez(c,az,a,y),c,f,[0,0,29],sx([0,0,29])+540-mid,yp)};
const scena=(t,{rez=1000,les=0,zera=false,mer=0,obr=0,sn=260,vel=.34,sk=false}={})=>{REZ.constant=rez;lesDaj(les);zer.visible=zera;sklad.visible=sk;merDaj(mer);obrDaj(obr);
 VRCH.forEach(e=>{const{top,o,od}=e.userData;e.visible=rez<top&&rez>od;e.position.y=rez-.2+o*.3});svetla.forEach(e=>e.visible=e.userData<rez-3);const g=window.cas||t;ludia(g);sneh(g,sn,vel);return[s,K]};
const tit=(t,rr,y=470)=>rr.forEach(([x,f],i)=>{const k=os(t,-.12+i*.12,.16+i*.12);riadok(x,64,y+i*122+(1-k)*30,118,f,700,k,W-100)});
film('mesto',[
 {veta:0,kres(t,d){const k=os(t,-1,d+1.5);cely(mix(-.36,-.2,k),3,42,652,1540-6*k);return scena(t,{})},text(t){tit(t+.4,[['KAŽDÁ VEŽA',B],['JE INÁ',ZL]])}},
 {veta:1,kres(t,d){const h=mix(5,45.2,clamp((t+.1)/(d-.7))),k=os(t,-.5,d+.5);cely(mix(-.6,-.42,k),48,42,652,1480);zeriavDaj(t);return scena(t,{rez:h,les:h+1,zera:true,sk:true,sn:120})},text(t){tit(t,[['STAVALI HO',B],['130 ROKOV',ZL]])}},
 {veta:2,kres(t,d){const k=os(t,0,d-.4),y=mix(12,47.5,k),c=[-13,y,23];pol(obez(c,mix(-.5,-.22,k),mix(80,76,k),mix(4,44,k)),c,40,[-13,y,25],600,mix(1110,1130,k));return scena(t,{mer:mix(3,VS,os(t,.1,d-.6)),sn:120,vel:.22})},text(t){tit(t,[['TAKMER',B],['60 METROV',ZL]])}},
 {veta:3,kres(t,d){const k=os(t,-.4,d+.4),c=[11.5,34,23];pol(obez(c,mix(.62,.3,k),mix(108,102,k),mix(72,66,k)),c,38,[11.5,34,23],560,1310);const a=os(t,.35,.8)*(1-os(t,d-.75,d-.25));return scena(t,{obr:a,sn:100,vel:.25})},
  text(t,d){tit(t,[['NEDOKONČENÁ',ZL]]);const a=os(t,.5,.9)*(1-os(t,d-.75,d-.35));if(a>0){const q=new T.Vector3(11.5,49,23).project(K);riadok('ilustrácia',(q.x+1)/2*W+165,(1-q.y)/2*V,44,'#ffffff',700,a)}}},
 {veta:4,kres(t,d){const k=os(t,-.4,d+.4);cely(mix(.34,-.3,k),mix(30,14,k),42,575,1500);const h=t<d*.55?70:mix(70,0,os(t,d*.55,d*.82));return scena(t,{les:h,sk:false,sn:150})},text(t){tit(t,[['1877 AŽ 1896',ZL]])}},
 {veta:5,kres(t,d){const k=os(t,-.5,d+.5);cely(mix(-.66,-.46,k),mix(34,26,k),42,652,1312);return scena(t,{sn:SN,vel:.8})},text(t){tit(t,[['KTORÁ JE',B],['KRAJŠIA?',ZL]]);adresa(t-.9,'mesto',1390);zdroj(['Zdroj: mesto Košice, Slovakia Travel','3D model je zjednodušený','Hlas: umelá inteligencia'])}},
]);
