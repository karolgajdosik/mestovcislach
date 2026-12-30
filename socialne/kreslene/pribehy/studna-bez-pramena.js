// Studňa lásky na Trenčianskom hrade: povesť o Omarovi a Fatime a skutočná šachta v brale. 3D model hradu je zjednodušený.
import{T,W,V,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,izba,pohlad,kam,hranol,strecha,riadok,zdroj,adresa,film,kresli}from'stavebnica';
import{mergeGeometries}from'jsm/utils/BufferGeometryUtils.js';
const ZL='#ffd23e',B='#ffffff',UP=new T.Vector3(0,1,0);
// ---------- šum, textúry ----------
const h3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const sum=(x,y,z=0)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=a=>a*a*(3-2*a),u=f(x-i),v=f(y-j),w=f(z-k),p=(a,b,c)=>h3(i+a,j+b,k+c);return mix(mix(mix(p(0,0,0),p(1,0,0),u),mix(p(0,1,0),p(1,1,0),u),v),mix(mix(p(0,0,1),p(1,0,1),u),mix(p(0,1,1),p(1,1,1),u),v),w)};
const fbm=(x,y,z=0)=>sum(x,y,z)*.57+sum(x*2.3,y*2.3,z*2.3)*.29+sum(x*5.1,y*5.1,z*5.1)*.14;
const SKALY=[0x8a7a72,0x9d8b7c,0x6f6470,0xa99482,0x7d6c68,0x93847f].map(c=>new T.Color(c));
/** Farba vrstvy bralа podľa výšky. */
const vrstva=(x,y,z,o)=>{const v=y*1.25+fbm(x*.5,y*.3,z*.5)*2.2,i=Math.floor(v),c=o.copy(SKALY[Math.floor(h3(i,3,7)*SKALY.length)]);c.multiplyScalar(.82+.36*fbm(x*2.2,y*2.2,z*2.2));if(v-i<.09)c.multiplyScalar(.62);return c};
const mSk=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,flatShading:true,envMapIntensity:.3});
const zafarbi=(g,k=1,dy=0)=>{const p=g.attributes.position,c=new Float32Array(p.count*3),o=new T.Color();for(let i=0;i<p.count;i++){vrstva(p.getX(i),p.getY(i)+dy,p.getZ(i),o).multiplyScalar(k);c.set([o.r,o.g,o.b],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const murT=(zaklad,farba,seed)=>{const t=kan(256,256,q=>{q.fillStyle=zaklad;q.fillRect(0,0,256,256);let y=0,j=0;while(y<256){const h=[26,38,30,34][j%4];let x=-R(j+seed)*40,i=0;while(x<256){const w=34+38*R(i*7+j*13+seed),v=.8+.36*R(i*3+j*31+seed);q.fillStyle='#'+new T.Color(farba).multiplyScalar(v).getHexString();q.beginPath();q.roundRect(x+2,y+2,w-4,h-4,7);q.fill();if(x<0){q.beginPath();q.roundRect(x+258,y+2,w-4,h-4,7);q.fill()}x+=w;i++}y+=h;j++}});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const mMur=new T.MeshStandardMaterial({map:murT('#7a675c',0xd9c3a2,1),roughness:.95,envMapIntensity:.3}),mMur2=new T.MeshStandardMaterial({map:murT('#6d5c58',0xbfa48c,9),roughness:.95,envMapIntensity:.3}),mOm=new T.MeshStandardMaterial({map:murT('#b9a48c',0xf0dfc0,4),roughness:.95,envMapIntensity:.3});
/** Kváder s kameňmi v rovnakej mierke na každej stene. */
const blok=(a,b,c,m=.55)=>{const g=new T.BoxGeometry(a,b,c),u=g.attributes.uv,r=[[c,b],[c,b],[a,c],[a,c],[a,b],[a,b]];for(let i=0;i<u.count;i++){const[x,y]=r[Math.floor(i/4)];u.setXY(i,u.getX(i)*x*m,u.getY(i)*y*m)}return g};
const valec=(a,b,h,n=20,m=.55)=>{const g=new T.CylinderGeometry(a,b,h,n),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2*PI*b*m,u.getY(i)*h*m);return g};
const drevoT=kan(64,256,q=>{q.fillStyle='#8a5a34';q.fillRect(0,0,64,256);for(let i=0;i<60;i++){q.strokeStyle=i%2?'#5f3a1f99':'#b07c4a88';q.lineWidth=1+2*R(i);q.beginPath();const x=R(i+3)*64;q.moveTo(x,0);q.bezierCurveTo(x+6*R(i+5)-3,80,x-6*R(i+7)+3,170,x,256);q.stroke()}});
const mDr=new T.MeshStandardMaterial({map:drevoT,roughness:.82,envMapIntensity:.3}),mZel=mat(0x2b2f3a,{roughness:.4,metalness:.6,envMapIntensity:1}),mLano=mat(0xd8b57a,{roughness:1});
// ---------- obloha ----------
const hviezdy=(s,n,cx,cy,z,w,h)=>{const P=[];for(let i=0;i<n;i++)P.push(cx+(R(i+11)-.5)*w,cy+(R(i+511)-.5)*h,z-R(i+91)*3);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));const p=new T.Points(g,new T.PointsMaterial({color:0xcfd8ff,size:3,sizeAttenuation:false,fog:false,toneMapped:false,transparent:true,opacity:.75}));p.frustumCulled=false;s.add(p)};
const mesiac=(s,x,y,z,r)=>{const e=kus(s,gu(r),new T.MeshBasicMaterial({color:0xfff0cc,fog:false,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;for(const[k,o]of[[6,.45],[15,.16]]){const a=svit(s,0xffe2b0,x,y,z+r*1.1,r*k,o);a.material.fog=false}};
const sumrak=(o={})=>izba({bg:['#070d30','#2c2f72','#a4607e'],hem:[0x6f88e8,0x3a2c3c],hi:1.05,am:.22,si:2.9,kon:0x5a78ff,...o});
// ---------- bralo ----------
/** Členité bralo s rovným vrchom vo výške 0. */
const bralo=(g,r0,r1,h,seed=0,x=0,y=0,z=0,sx=1,sz=1,n=88,m=40,vrch=0x6d6660)=>{const G=new T.CylinderGeometry(r0,r1,h,n,m,true),p=G.attributes.position;for(let i=0;i<p.count;i++){const px=p.getX(i),py=p.getY(i),pz=p.getZ(i),r=Math.hypot(px,pz),a=Math.atan2(pz,px),d=(h/2-py)/h,cx=Math.cos(a),cz=Math.sin(a),
  q=(fbm(cx*3+seed,py*.45,cz*3)-.5)*r0*.55+(sum(cx*9+seed,py*1.6,cz*9)-.5)*r0*.16+Math.floor(d*7+fbm(cx*2,cz*2,seed)*1.5)*r0*.035,k=(r+q*clamp(d*5))/r;p.setXYZ(i,px*k,py+(d>0&&d<1?(sum(a*7,d*9,seed)-.5)*h/m*.8:0),pz*k)}
 const o=G.toNonIndexed();o.computeVertexNormals();zafarbi(o,1,seed);const e=kus(g,o,mSk,x,y-h/2,z,0,0,0,[sx,1,sz]);const c=kus(g,new T.CircleGeometry(r0*1.015,n),mat(vrch,{roughness:1}),x,y-.004,z,-PI/2,0,0,[sx,sz,1]);c.castShadow=false;return e};
// ---------- hrad (zjednodušený) ----------
const mOkno=sv(0xffc25c),mOkno2=sv(0xff9d3c),mRamik=mat(0x4a3830);
const okienko=(g,x,y,z,ry=0,w=.26,h=.42,m=mOkno)=>{const o=new T.Group();kus(o,kv(w+.1,h+.1,.06,.02),mRamik,0,0,0);kus(o,new T.PlaneGeometry(w,h),m,0,0,.034).castShadow=false;kus(o,new T.CircleGeometry(w/2,12,0,PI),m,0,h/2,.035).castShadow=false;kus(o,new T.TorusGeometry(w/2+.02,.03,6,12,PI),mRamik,0,h/2,.02);kus(o,kv(.035,h+w/2,.02,.008),mRamik,0,w/4,.045);o.position.set(x,y,z);o.rotation.y=ry;g.add(o);return o};
const zubky=(g,w,d,y,m=mMur,s=.22)=>{for(const[L,a]of[[w,0],[d,PI/2]]){const n=Math.max(2,Math.round(L/(s*2)));for(let i=0;i<n;i++){const u=-L/2+s/2+i*(L-s)/(n-1);for(const k of[-1,1]){const v=k*((a?w:d)/2-s/2);kus(g,blok(a?s:s,s*1.25,s),m,a?v:u,y+s*.62,a?u:v)}}}};
const palac=(g,x,z,w,d,h,ry=0,strcol=0xa8432f,m=mOm,rh=1.1)=>{const o=new T.Group();kus(o,blok(w,h,d),m,0,h/2,0);kus(o,hranol(w-.04,d,rh),m,0,h-.01,0);strecha(o,strcol,w+.3,d+.35,rh+.12,h-.08);
 const n=Math.round(w/.75);for(let i=0;i<n;i++){const u=-w/2+(i+.5)*w/n;for(const[r,yy]of[[0,h*.68],[1,h*.3]])if(yy>.3&&R(i*7+r*3+x*5)>.12)okienko(o,u,yy,d/2+.02,0,.22,.34,R(i+r+x)>.7?mOkno2:mOkno)}
 for(const k of[-1,1])okienko(o,k*(w/2+.02),h*.62,0,k*PI/2);kus(o,blok(.3,.8,.3),mMur2,w*.3,h+rh*.8,-d*.12);kus(o,kv(.4,.1,.4,.02),mat(0x8b7b6c),w*.3,h+rh*.8+.44,-d*.12);o.position.set(x,0,z);o.rotation.y=ry;g.add(o);return o};
/** Matúšova veža: mohutná hranatá veža so stanovou strechou. */
const veza=(g,x,z,a,h,ry=0)=>{const o=new T.Group();kus(o,blok(a*1.14,.7,a*1.14),mMur2,0,.35,0);kus(o,blok(a,h,a),mMur,0,h/2,0);for(const yy of[h*.52,h*.82])kus(o,kv(a+.12,.1,a+.12,.02),mOm,0,yy,0);
 for(let f=0;f<4;f++){const t=new T.Group();t.rotation.y=f*PI/2;okienko(t,-a*.2,h*.68,a/2+.02,0,a*.09,a*.17,f?mOkno2:mOkno);okienko(t,a*.18,h*.4,a/2+.02,0,a*.06,a*.16,mOkno2);for(const u of[-.24,.24])okienko(t,u*a,h*.91,a/2+.02,0,a*.11,a*.14);o.add(t)}
 kus(o,blok(a+.3,.22,a+.3),mOm,0,h+.1,0);zubky(o,a+.3,a+.3,h+.2,mMur,a*.085);
 kus(o,new T.ConeGeometry(a*.66,a*.62,4),mat(0x8e3a2c,{roughness:.75,flatShading:true}),0,h+.22+a*.31,0,0,PI/4);kus(o,va(.025,.025,a*.3,6),mZel,0,h+a*.95,0);kus(o,gu(.07,10),lesk(0xe2b653),0,h+a*1.1,0);o.position.set(x,0,z);o.rotation.y=ry;g.add(o);return o};
const basta=(g,x,z,r,h)=>{const o=new T.Group();kus(o,valec(r,r*1.14,h,20),mMur2,0,h/2,0);kus(o,va(r*1.12,r*1.12,.14,20),mOm,0,h,0);kus(o,new T.ConeGeometry(r*1.22,r*1.5,20),mat(0x9c4232,{flatShading:true}),0,h+r*.75+.05,0);for(const a of[-.6,.5])okienko(o,Math.sin(a)*(r*1.05),h*.7,Math.cos(a)*(r*1.05),a,.18,.3);o.position.set(x,0,z);g.add(o)};
const hradba=(g,x0,z0,x1,z1,h=1,m=mMur2)=>{const L=Math.hypot(x1-x0,z1-z0),o=new T.Group();kus(o,blok(L,h,.45),m,0,h/2,0);const n=Math.round(L/.62);for(let i=0;i<n;i++)kus(o,blok(.34,.3,.46),m,-L/2+(i+.5)*L/n,h+.14,0);o.position.set((x0+x1)/2,0,(z0+z1)/2);o.rotation.y=-Math.atan2(z1-z0,x1-x0);g.add(o)};
const hrad=g=>{veza(g,.6,-.8,2.5,6.2,-.25);palac(g,-2.9,.1,3.2,1.9,2.4,.1);palac(g,3.5,.3,2.6,1.7,2,-.3,0x97402f);palac(g,-1.1,2.1,2.4,1.3,1.35,0,0xb04a30,mMur);palac(g,-4.6,-1.7,2,1.6,3,.55,0x8c3a2e,mMur);basta(g,5,-.9,.8,2.5);basta(g,-5.3,1.3,.65,1.7);
 const P=[[-5.3,1.9],[-3.1,3.4],[0,3.9],[3,3.3],[5.2,1.2],[5.6,-1.4],[3,-3.1],[-1,-3.4],[-4.3,-3],[-5.7,-.6],[-5.3,1.9]];for(let i=1;i<P.length;i++)hradba(g,...P[i-1],...P[i],.75);
 for(const[x,z]of[[-3,2.9],[1.4,3.2],[4,1.9]]){kus(g,va(.03,.03,.5,6),mZel,x,1.1,z);kus(g,gu(.09,8),mOkno,x,1.4,z);svit(g,0xffa640,x,1.4,z+.15,1.5,.6)}};
const lesik=(g,n,fx,fz,y,seed)=>{const M=new T.Matrix4(),Q=new T.Quaternion(),G=mergeGeometries([[.55,.9,.55],[.43,.8,1],[.3,.7,1.42]].map(([a,h,yy])=>{const c=new T.ConeGeometry(a,h,9);c.translate(0,yy,0);return c})),e=new T.InstancedMesh(G,mat(0x1d4a44,{roughness:1,flatShading:true}),n);for(let i=0;i<n;i++){const[x,z]=[fx(i),fz(i)],s=.55+.65*R(i+seed);M.compose(new T.Vector3(x,y-.15,z),Q.setFromAxisAngle(UP,R(i)*6),new T.Vector3(s,s*(1+.3*R(i+2)),s));e.setMatrixAt(i,M)}e.receiveShadow=true;e.frustumCulled=false;g.add(e)};
const kaPlamen=(g,x,y,z,s=1)=>{const a=kus(g,new T.ConeGeometry(.09*s,.3*s,10),sv(0xffb02e),x,y+.14*s,z),b=kus(g,new T.ConeGeometry(.05*s,.18*s,8),sv(0xfff0a8),x,y+.1*s,z+.045*s);a.castShadow=b.castShadow=false;const o=svit(g,0xff8a2a,x,y+.15*s,z+.1,2.2*s,.55);return t=>{const k=.85+.3*sum(t*9,x*3,y);a.scale.set(1,k,1);b.scale.set(1,2-k,1);a.rotation.z=(sum(t*6,y,x)-.5)*.3;o.material.opacity=.4+.25*k*.7}};
// ---------- drobné ----------
const castice=(s,n,size,color,add=true)=>{const g=new T.BufferGeometry(),p=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({color,size,map:kan(32,32,q=>{const a=q.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,'#fff');a.addColorStop(.4,'#fffc');a.addColorStop(1,'#fff0');q.fillStyle=a;q.fillRect(0,0,32,32)}),transparent:true,depthWrite:false,toneMapped:false,blending:add?T.AdditiveBlending:T.NormalBlending});const e=new T.Points(g,m);e.frustumCulled=false;s.add(e);return(f)=>{for(let i=0;i<n;i++)p.set(f(i),i*3);g.attributes.position.needsUpdate=true}};
const trubka=(g,P,r,m,seg=20)=>kus(g,new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p))),seg,r,8),m);
// =============== 0: studňa na nádvorí ===============
const S0=(()=>{const s=sumrak({sl:[-7,10,6],si:2.4,R0:12,fg:[0x4b3a6a,30,80]});hviezdy(s,240,0,12,-45,50,26);mesiac(s,1.6,8.2,-40,.75);
 // dlažba s otvorom
 const t=kan(512,512,q=>{q.fillStyle='#4d4250';q.fillRect(0,0,512,512);for(let y=0;y<12;y++)for(let x=-1;x<11;x++){const v=.72+.4*R((x+10)%10*13+y*7);q.fillStyle='#'+new T.Color(0x9d8b86).multiplyScalar(v).getHexString();q.beginPath();q.roundRect(x*51.2+(y%2)*25.6+3+R((x+10)%10+y*5)*4,y*42.67+3,42+R((x+10)%10*3+y)*4,36,13);q.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;
 {const g=new T.RingGeometry(1.0,7.2,72,6),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/4.2,p.getY(i)/4.2);const e=kus(s,g,new T.MeshStandardMaterial({map:t,roughness:.9,envMapIntensity:.3}),0,0,0,-PI/2);e.castShadow=false}
 // šachta
 kus(s,new T.CylinderGeometry(.9,.9,5,40,1,true),new T.MeshBasicMaterial({side:T.BackSide,map:(()=>{const x=murT('#0b0a14',0x8a7484,5);x.repeat.set(3,2.6);return x})()}),0,-1.6,0).castShadow=false;
 kus(s,new T.CylinderGeometry(.905,.905,5,40,1,true),new T.MeshBasicMaterial({side:T.BackSide,transparent:true,depthWrite:false,map:kan(4,256,q=>{const a=q.createLinearGradient(0,0,0,256);a.addColorStop(0,'#04040a00');a.addColorStop(.12,'#04040a55');a.addColorStop(.42,'#04040aff');q.fillStyle=a;q.fillRect(0,0,4,256)})}),0,-1.599,0).renderOrder=1;
 {const e=kus(s,new T.CircleGeometry(.9,32),new T.MeshBasicMaterial({color:0x04040a}),0,-4,0,-PI/2);e.castShadow=false}
 // kamenný veniec
 const oblukG=(r0,r1,a,h)=>{const sh=new T.Shape();sh.absarc(0,0,r1,-a/2,a/2,false);sh.absarc(0,0,r0,a/2,-a/2,true);const g=new T.ExtrudeGeometry(sh,{depth:h-.05,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:5});g.rotateX(-PI/2);g.translate(0,.025,0);return g};
 const veniec=(n,r0,r1,y,h,off,farba,seed)=>{for(let i=0;i<n;i++){const a=2*PI/n,c=new T.Color(farba).multiplyScalar(.82+.32*R(i+seed));kus(s,oblukG(r0,r1-.05*R(i*3+seed),a-.035,h),mat(c.getHex(),{roughness:.95}),0,y,0,0,(i+off)*a,0)}};
 veniec(12,.96,1.62,0,.14,0,0x93837a,2);for(let j=0;j<3;j++)veniec(14,.93,1.29,.14+j*.27,.26,j*.5,[0xc7ae90,0xb89d84,0xd3bc9a][j],j*31+5);veniec(10,.88,1.42,.95,.2,.25,0xe6d3b2,77);
 kus(s,new T.CylinderGeometry(.93,.93,.96,48,1,true),mat(0x574a4a,{side:T.BackSide}),0,.48,0);
 // rumpál
 for(const k of[-1,1]){const x=k*1.82;kus(s,kv(.42,.22,.62,.05),mat(0x8d7d74),x,.11,0);kus(s,kv(.24,2.75,.26,.05),mDr,x,1.55,0);for(const z of[-1,1]){const e=kus(s,kv(.13,1.05,.13,.03),mDr,x,.55,z*.34,-z*.62,0,0)}kus(s,kv(.36,.36,.34,.05),mDr,x,2.45,0);kus(s,va(.19,.19,.05,18),mZel,x+k*.19,2.45,0,0,0,PI/2)}
 kus(s,kv(4,.2,.22,.05),mDr,0,3.0,0);
 const bub=new T.Group();bub.position.set(0,2.45,0);s.add(bub);kus(bub,va(.17,.17,3.3,18),mDr,0,0,0,0,0,PI/2);for(let i=0;i<13;i++)kus(bub,new T.TorusGeometry(.19,.033,8,24),mLano,-.36+i*.06,0,0,0,PI/2);for(const x of[-.5,.5])kus(bub,va(.22,.22,.07,18),mZel,x,0,0,0,0,PI/2);
 const kl=new T.Group();kl.position.set(2.1,2.45,0);s.add(kl);kus(kl,va(.05,.05,.3,8),mZel,0,0,0,0,0,PI/2);kus(kl,kv(.07,.55,.07,.02),mZel,.14,.24,0);kus(kl,va(.055,.055,.34,10),mDr,.32,.48,0,0,0,PI/2);
 const zav=new T.Group();zav.position.set(0,2.45,.2);s.add(zav);kus(zav,va(.028,.028,.9,8),mLano,0,-.45,0);
 const ved=new T.Group();ved.position.y=-.9;zav.add(ved);trubka(ved,[[-.29,-.42,0],[-.24,-.12,0],[0,0,0],[.24,-.12,0],[.29,-.42,0]],.022,mZel);
 kus(ved,new T.CylinderGeometry(.33,.26,.52,22,1,true),new T.MeshStandardMaterial({map:drevoT,roughness:.8,side:T.DoubleSide}),0,-.64,0);kus(ved,va(.26,.26,.04,22),mDr,0,-.89,0);for(const[y,r]of[[-.45,.325],[-.8,.279]])kus(ved,new T.TorusGeometry(r,.022,6,28),mZel,0,y,0,PI/2);
 // lampy
 const plam=[];const lamp=(x,z,i)=>{const o=new T.Group();kus(o,va(.05,.09,1.7,10),mZel,0,.85,0);kus(o,va(.16,.2,.14,12),mZel,0,.07,0);kus(o,kv(.3,.36,.3,.03),sv(0xffd27a),0,1.9,0).castShadow=false;for(const a of[-.15,.15])for(const b of[-.15,.15])kus(o,kv(.035,.4,.035,.01),mZel,a,1.9,b);kus(o,new T.ConeGeometry(.3,.22,4),mZel,0,2.2,0,0,PI/4);o.position.set(x,0,z);s.add(o);const g=svit(o,0xffa436,0,1.9,.2,2.6,.6);const l=new T.PointLight(0xff9c3c,9,8,1.7);l.position.set(x,2,z+.3);s.add(l);plam.push(t=>{const k=.9+.2*sum(t*5,i,2);g.material.opacity=.55*k;l.intensity=9*k})};
 lamp(-2.55,.6,1);lamp(2.65,-1.1,2);
 // debničky a vedro pri studni
 for(const[x,z,r,v]of[[-2.6,-1.5,.3,.6],[-3.05,-.9,.9,.45],[2.55,1.5,.5,.42]]){kus(s,kv(v,v,v,.04),mDr,x,v/2,z,0,r);for(const y of[.12,.88])kus(s,kv(v+.03,.05,v+.03,.01),mZel,x,v*y,z,0,r)}
 // nízky múrik na okraji nádvoria, za ním priepasť a hrad na brale
 for(let i=0;i<22;i++){const a=PI+(i+.5)/22*PI,x=Math.cos(a)*6.9,z=Math.sin(a)*6.9;kus(s,blok(.95,.55,.42),mMur2,x,.27,z,0,-a+PI/2);kus(s,blok(1.04,.12,.54),mOm,x,.6,z,0,-a+PI/2)}
 bralo(s,7.2,6.6,8,9,0,-.02,0,1,1,72,30);
 bralo(s,6.2,8.8,9,4,.3,-.85,-19,.9,.66,110,48,0x2f3d38);bralo(s,1.6,3.6,8,27,-9,-4.4,-17,1,1,60,30,0x2f3d38);bralo(s,1.6,3.4,7,33,8.6,-2.2,-16,1,1,60,30,0x2f3d38);
 const hr=new T.Group();hr.position.set(.1,-1.05,-18.6);hr.scale.setScalar(.6);s.add(hr);veza(hr,4.3,-.6,2.6,5.3,-.35);palac(hr,-2.4,0,3.4,1.9,2.5,.15);palac(hr,.4,1.4,2.2,1.3,1.6,0,0xb04a30,mMur);palac(hr,1.6,-1.6,2.6,1.7,2.9,-.2,0x97402f);palac(hr,-4.9,.5,2,1.5,1.8,.4,0x8c3a2e,mMur);basta(hr,-7,.9,.75,2.6);basta(hr,7.1,.9,.65,2);hradba(hr,-7.6,3,7.6,3,.7);
 for(const x of[-4.6,1.9,5.4]){kus(hr,gu(.11,8),mOkno,x,1.25,3.3);svit(hr,0xffa640,x,1.25,3.5,2.2,.7)}
 for(const x of[-3,3.4]){const l=new T.PointLight(0xffa04a,26,11,1.4);l.position.set(x,-.1,-14.5);s.add(l)}
 lesik(s,110,i=>(R(i+31)-.5)*30,i=>-13-12*R(i+77),-6.5,3);
 {const e=kus(s,new T.PlaneGeometry(200,120),mat(0x1c2438,{roughness:1}),0,-6.6,-30,-PI/2);e.castShadow=false}
 const pr=castice(s,70,.07,0xffd28a);const K=kam(36);
 return(t,d)=>{const k=os(t,-.6,d+.6);pohlad(K,[mix(2.4,1.2,k),mix(7,6.4,k),mix(16.8,15.6,k)],[0,2.35,0],-50);
  zav.rotation.z=Math.sin(t*1.8+.6)*.075;zav.rotation.x=Math.sin(t*1.3)*.03;ved.rotation.y=.5+Math.sin(t*.9)*.35;plam.forEach(f=>f(t));
  pr(i=>[(R(i)-.5)*7+Math.sin(t*.7+i)*.2,.3+((R(i+70)*4+t*.22)%4),(R(i+140)-.5)*5]);return[s,K]}})();
// =============== 1: povesť ===============
const S1=(()=>{const s=sumrak({bg:['#1a1046','#7a3f86','#f2a074'],hem:[0x9c8ae8,0x5a3a30],sl:[-5,7,8],si:2.5,kon:0xff7ab8,R0:8,fg:[0x6a3f6e,20,60]});hviezdy(s,220,0,9,-30,30,18);mesiac(s,-2.6,6.0,-24,.75);
 const zem=kus(s,new T.PlaneGeometry(60,60,80,80),mat(0x7a5a52,{roughness:1,flatShading:true}),0,0,-10,-PI/2);zem.castShadow=false;{const p=zem.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=Math.max(0,Math.hypot(x,y-10)-4);p.setZ(i,(fbm(x*.9,y*.9)-.5)*Math.min(.5,d*.3))}zem.geometry.computeVertexNormals()}
 bralo(s,3,5,2.4,11,-6,1.6,-12);bralo(s,2.4,4.5,3,23,7,2,-16);lesik(s,44,i=>(R(i+31)-.5)*26,i=>-8-9*R(i+77),0,8);
 // veža s balkónom
 const v=new T.Group();v.position.set(1.55,0,-1.2);v.rotation.y=-.2;s.add(v);kus(v,valec(1.08,1.25,6,28),mOm,0,3,0);kus(v,va(1.22,1.22,.2,28),mMur,0,5.95,0);kus(v,new T.ConeGeometry(1.4,1.7,28),mat(0x8e3f6a,{flatShading:true}),0,6.9,0);
 const by=2.55;kus(v,kv(1.6,.2,1.0,.05),mMur,0,by,1.45);for(const x of[-.55,.55]){kus(v,kv(.22,.6,.5,.06),mMur,x,by-.36,1.32,.5)}
 // lomené okno za balkónom
 {const sh=(w,h)=>{const p=new T.Shape();p.moveTo(-w,0);p.lineTo(-w,h);p.quadraticCurveTo(-w,h+w*.9,0,h+w*1.35);p.quadraticCurveTo(w,h+w*.9,w,h);p.lineTo(w,0);return p};
  kus(v,new T.ExtrudeGeometry(sh(.66,1.25),{depth:.14,bevelEnabled:false}),mMur2,0,by,1.07);kus(v,new T.ExtrudeGeometry(sh(.52,1.2),{depth:.03,bevelEnabled:false}),sv(0xffb566),0,by+.05,1.2).castShadow=false}
 const fa=clovek({tr:0xc2357a,no:0x7a2a86,vl:0x2a1610,typ:'dlhe',s:.95,sukna:true});fa.g.position.set(0,by+.1-.34,1.55);v.add(fa.g);
 {const z=new T.MeshStandardMaterial({color:0x66e0d8,roughness:.6,transparent:true,opacity:.82,side:T.DoubleSide});kus(fa.h,new T.SphereGeometry(.41,30,18,PI*.72+PI/2,PI*1.56-PI*.0,0,1.5),z,0,.05,-.03,-.3).visible=false;
  kus(fa.h,new T.SphereGeometry(.405,30,18,0,2*PI,0,1.15),z,0,.05,-.05,-.62);const c=kus(fa.h,new T.CylinderGeometry(.34,.56,.95,28,6,true,PI*.55,PI*.9),z,0,-.4,-.1);c.userData=1;kus(fa.h,new T.TorusGeometry(.29,.025,8,36),lesk(0xf2c94c),0,.2,-.0,PI/2-.55)}
 for(let i=0;i<9;i++){const x=-.72+i*.18;kus(v,va(.035,.05,.46,8),mOm,x,by+.33,1.9)}kus(v,kv(1.66,.1,.16,.03),mMur,0,by+.6,1.9);for(const k of[-1,1]){kus(v,kv(.12,.1,.85,.02),mMur,k*.76,by+.6,1.5);kus(v,va(.035,.05,.46,8),mOm,k*.76,by+.33,1.45)}
 for(const x of[-.86,.86]){kus(v,va(.035,.035,.3,8),mZel,x,by+1.25,1.12,.5);}const pl=[kaPlamen(v,-.86,by+1.4,1.2,.9),kaPlamen(v,.86,by+1.4,1.2,.9)];
 okienko(v,-.55,.95,1.14,-.47,.26,.42);okienko(v,.1,4.95,1.08,0,.22,.36);
 // popínavé ruže
 for(let i=0;i<60;i++){const u=i/60,a=.62+.22*Math.sin(u*11),r=1.25-.17*u*3.1/6+.02,y=u*3.3;kus(v,gu(.07+.04*R(i),8),mat(i%5?0x3d7a48:0xff5c8a),Math.sin(a+.18*(R(i)-.5))*r,y,Math.cos(a+.18*(R(i)-.5))*r)}
 // Omar
 const om=clovek({tr:0x1f8a8a,no:0x5a3a6a,vl:0x1d120c,typ:'kratke',ko:0xd9996a,s:1.18,fuzy:true});om.g.position.set(-1.45,0,.5);om.g.rotation.y=1.12;s.add(om.g);
 {const b=mat(0xf6efe0,{roughness:.9}),b2=mat(0xe4d6bd,{roughness:.9}),r=mat(0xd2402f,{roughness:.85}),h=new T.Group();h.position.set(0,.25,-.04);h.rotation.x=-.3;h.scale.set(1.04,.74,1);om.h.add(h);
  kus(h,gu(.365,36),b);for(const[x,z,m]of[[0,.34,b2],[0,-.34,b],[.3,.12,b2],[-.3,-.12,r],[0,0,b2]])kus(h,new T.TorusGeometry(.352,.042,10,48),m,0,0,0,PI/2+x,z);
  kus(h,gu(.062,12),lesk(0xf2c94c),0,.08,.37);kus(h,gu(.035,8),lesk(0xd8152f),0,.08,.425);kus(h,new T.ConeGeometry(.05,.32,8),r,0,.3,.33,.2)}
 const kr=new T.Group();{const e=om.ru[1].b;kr.position.set(0,-.3,0);kr.rotation.x=.82;e.add(kr);kus(kr,va(.032,.036,.95,8),mDr,0,0,.4,PI/2);kus(kr,kv(.11,.12,.14,.02),mZel,0,0,.86);for(const k of[-1,1])kus(kr,new T.ConeGeometry(.055,.34,8),mZel,0,k*.2,.86-.03,k>0?-.18:PI+.18)}
 // skala, do ktorej kope
 const kamen=(x,y,z,r,i)=>{const g=new T.IcosahedronGeometry(r,2),p=g.attributes.position;for(let j=0;j<p.count;j++){const a=p.getX(j),b=p.getY(j),c=p.getZ(j),k=.72+.55*sum(a*3.1/r*r+i,b*3.1,c*3.1);p.setXYZ(j,a*k,b*k*.8,c*k)}g.computeVertexNormals();zafarbi(g,1.15,i);kus(s,g,mSk,x,y,z,0,R(i)*6)};
 kamen(-.12,.12,1.0,.42,3);kamen(.35,.06,1.45,.2,7);kamen(-.5,.04,1.7,.15,9);for(let i=0;i<26;i++)kamen(-3+6*R(i+4),.02,-.3+3.2*R(i+44),.05+.09*R(i+2),i);
 for(let i=0;i<5;i++)kamen(-2.45+.22*i,.08+.1*(i===2),-.35-.1*(i%2),.26,i+20);
 const lamp=new T.Group();kus(lamp,va(.14,.16,.06,12),mZel,0,.03,0);kus(lamp,kv(.22,.3,.22,.03),sv(0xffd27a),0,.21,0);kus(lamp,new T.ConeGeometry(.2,.14,4),mZel,0,.43,0,0,PI/4);for(const a of[-.11,.11])for(const b of[-.11,.11])kus(lamp,kv(.025,.3,.025,.008),mZel,a,.21,b);lamp.position.set(-2.1,0,1.35);s.add(lamp);svit(lamp,0xffa436,0,.25,.15,2.4,.6);const pls=new T.PointLight(0xffa640,6,8,1.6);pls.position.set(-2,.7,1.6);s.add(pls);const lv=new T.PointLight(0xffb060,4,4,1.6);lv.position.set(1.3,4.1,1.2);s.add(lv);
 const isk=castice(s,28,.11,0xffc04a),kuz=castice(s,90,.085,0xffd9a0);
 const hmla=[...Array(18)].map((_,i)=>svit(s,0xd9a0d8,0,0,0,2.6+2*R(i),.14));
 const K=kam(32);
 return(t,d)=>{const k=os(t,-.5,d+.5);pohlad(K,[mix(-.7,.5,k),mix(3.5,3.1,k),mix(16.2,15.2,k)],[0,2.35,0],150);
  const P=1.05,f=((t+.3)%P)/P,u=f<.62?os(f,0,.55):1-Math.pow((f-.62)/.16,2)*(f<.78?1:0)-(f>=.78?1:0),h=clamp(u); // nápriah, úder
  const th=mix(.62,1.6,h);om.z(.2,t);for(const r of om.ru){r.a.rotation.set(-th,0,0);r.b.rotation.set(-.3-.45*h,0,0)}om.ru[0].a.rotation.z=.28;om.ru[1].a.rotation.z=-.28;om.te.rotation.x=mix(.42,.02,h);om.h.rotation.x=mix(.05,-.1,h);om.nohy[0].rotation.x=.12;om.nohy[1].rotation.x=-.12;
  const po=f-.78,zas=po>0?po:po+1-.78+.78;const a=(f>=.78?f-.78:f+.22)*P;isk(i=>{if(a>.38)return[0,-9,0];const w=R(i+Math.floor((t+.3)/P-.78)*7)*6.3,sp=.6+1.6*R(i+3);return[-.3+Math.cos(w)*sp*a,.48+(.8+1.6*R(i+9))*a-4*a*a,1.0+Math.sin(w)*sp*a*.6+.25]});
  fa.z(.7,t,2);fa.h.rotation.set(.22,-.45+Math.sin(t*.8)*.06,Math.sin(t*.9)*.07);fa.te.rotation.x=.08;poza(fa,[.85,.05,.9],[.85,.05,.9]);
  pl.forEach(f=>f(t));
  kuz(i=>{const a=R(i)*6.3+t*.25,r=1+2.6*R(i+200);return[Math.cos(a)*r*.9,.4+((R(i+40)*5+t*.3)%5),Math.sin(a)*r*.4+.8]});
  hmla.forEach((e,i)=>{const side=i%2?1:-1;e.position.set(side*(2.7+.5*R(i+3))+Math.sin(t*.4+i)*.25,(i>>1)*.72-.2,2);e.material.opacity=.13+.05*Math.sin(t+i)});return[s,K]}})();
function poza(p,L,P){[[p.ru[0],L,-1],[p.ru[1],P,1]].forEach(([q,[x,z,o],s])=>{q.a.rotation.set(-x,0,s*z);q.b.rotation.set(-o,0,0)})}
// =============== rez bralom ===============
/** Kraj šachty: nerovný, ale vždy rovnaký pre stenu aj šachtu. */
const kraj=(y,k,w)=>w+(sum(y*1.7,k*5,1)-.5)*.22+(sum(y*5,k*9,2)-.5)*.08;
/** Čelo rezu bralom v jednom kuse: od y0 po y1, nad dnom je v strede otvor šachty široký 2w. */
const celo=(g,w,dn,y0,y1,X,nx,hu,hd)=>{const Y=[],nd=Math.max(2,Math.round((dn-y0)/hd)),nu=Math.round((y1-dn)/hu),nm=Math.max(4,Math.round(2*w/(X-w)*nx)),N=2*nx+nm;for(let j=0;j<nd;j++)Y.push(mix(y0,dn,j/nd));for(let j=0;j<=nu;j++)Y.push(mix(dn,y1,j/nu));
 const P=[],ix=[];Y.forEach((y,j)=>{const l=-kraj(y,-1,w),r=kraj(y,1,w),h=y<dn?hd:hu;for(let i=0;i<=N;i++){const x=i<=nx?mix(-X,l,i/nx):i<nx+nm?mix(l,r,(i-nx)/nm):mix(r,X,(i-nx-nm)/nx),sach=i>=nx&&i<=nx+nm,otvor=y>=dn&&(i===nx||i===nx+nm),edge=i===0||i===N||j===0||j===Y.length-1||otvor||(sach&&j===nd)?0:1,vr=y*1.25+fbm(x*.5,y*.3,0)*2.2;
   P.push(x+edge*(sum(i*.9,y*2,4)-.5)*(X-w)/nx*1.1,y+edge*(sum(x*2,j*.9,8)-.5)*h*1.1,edge*((fbm(x*1.3,y*1.3,2)-.5)*.5+(fbm(x*.55+9,y*.7,5)-.5)*.75+(vr-Math.floor(vr))*.16-.05));
   if(i&&j&&!(j>nd&&i>nx&&i<=nx+nm)){const c=j*(N+1)+i;ix.push(c-N-2,c-N-1,c,c-N-2,c,c-1)}}});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(ix);const o=G.toNonIndexed();o.computeVertexNormals();zafarbi(o);return kus(g,o,mSk)};
const dlatoT=kan(256,256,q=>{q.fillStyle='#8a7466';q.fillRect(0,0,256,256);for(let i=0;i<900;i++){q.strokeStyle=['#5a4640aa','#b39a82aa','#6d584ecc'][i%3];q.lineWidth=1.5+2.5*R(i+2);const x=R(i)*256,y=R(i+900)*256,a=.9+.5*R(i+5);q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(a)*13,y+Math.sin(a)*13);q.stroke()}for(let i=0;i<14;i++){q.fillStyle='#3a2e3066';q.fillRect(0,i*19+R(i)*8,256,2)}});dlatoT.wrapS=dlatoT.wrapT=T.RepeatWrapping;dlatoT.anisotropy=8;
/** Zadná polovica šachty. */
const sachta=(g,w,y0,y1,hl,rep=1)=>{const ny=Math.round((y1-y0)*7),n=20,P=[],uv=[],ix=[];for(let j=0;j<=ny;j++){const y=mix(y0,y1,j/ny);for(let i=0;i<=n;i++){const a=PI+i/n*PI,l=kraj(y,-1,w),r=kraj(y,1,w),rx=Math.cos(a)<0?l:r,q=i&&i<n?1+(fbm(i*.6,y*1.6,3)-.5)*.3:1;P.push(Math.cos(a)*rx*q,y,Math.sin(a)*hl*q);uv.push(i/n*2*rep,y*.45*rep);if(i&&j){const c=j*(n+1)+i;ix.push(c-n-2,c-n-1,c,c-n-2,c,c-1)}}}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();const e=kus(g,G,new T.MeshStandardMaterial({map:dlatoT,color:0xb9a596,roughness:1,side:T.DoubleSide,envMapIntensity:.25}));e.castShadow=false;return e};
const dno=(g,w,y)=>{const e=kus(g,new T.CircleGeometry(w*1.15,20,0,PI),mat(0x6a5850,{roughness:1}),0,y,0,-PI/2);e.castShadow=false};
// =============== 2: ručne do skaly ===============
const S2=(()=>{const s=sumrak({bg:['#0a0c24','#141432','#1c1830'],hem:[0x8a94d8,0x4a3028],sl:[-3,6,9],si:1.7,R0:8,hi:.9});
 const W2=1.55,Y1=7.5,Y0=-4;celo(s,W2,0,Y0,Y1,6,22,.14,.15);
 sachta(s,W2,0,Y1,1.5);dno(s,W2,.003);
 // úlomky a vrecko s náradím
 const ulomok=i=>{const g=new T.IcosahedronGeometry(.07+.1*R(i),0);zafarbi(g,1.2,i);return g};for(let i=0;i<30;i++){const x=(R(i+4)-.5)*2.6,z=-1.1*R(i+8)+.0;if(Math.abs(x+.15)<.5&&z>-.7)continue;kus(s,ulomok(i),mSk,x,.06,z,R(i)*3,R(i+1)*3)}
 const m=clovek({tr:0xb5622e,no:0x3a3a4a,vl:0x3b2418,typ:'kratke',s:1.15,fuzy:true});s.add(m.g);m.g.position.set(-.55,-.33,-.35);m.g.rotation.y=.75;
 {kus(m.h,new T.SphereGeometry(.37,26,16,0,2*PI,0,1.25),mat(0x6e4a2c,{roughness:1}),0,.07,-.03,-.28);kus(m.h,new T.TorusGeometry(.355,.035,8,36),mat(0x4a301c),0,.19,-.06,PI/2-.28)}
 // kľačí: nohy dopredu a pod telo
 m.nohy[0].rotation.x=-1.03;m.nohy[1].rotation.x=.05;m.nohy[1].position.y=.66;
 // blok, do ktorého teše
 {const g=new T.BoxGeometry(.8,.56,.7,6,5,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=.88+.24*sum(x*5,y*5,z*5);p.setXYZ(i,x*q,y>.27?y:y*q,z*q)}const o=g.toNonIndexed();o.computeVertexNormals();zafarbi(o,1.25,2);kus(s,o,mSk,.9,.28,.1,0,.3)}
 const dl=new T.Group();kus(dl,va(.04,.04,.55,8),mZel,0,.3,0);kus(dl,new T.ConeGeometry(.045,.12,8),mZel,0,.03,0,PI);kus(dl,va(.07,.07,.06,10),mZel,0,.6,0);s.add(dl);dl.position.set(.76,.57,.12);dl.rotation.z=.42;
 const kl=new T.Group();kus(kl,va(.035,.04,.62,8),mDr,0,-.3,0);kus(kl,kv(.36,.2,.2,.04),mZel,0,0,0);s.add(kl);
 const ruk=[mat(0xb5622e,{roughness:.9}),mat(0xf0b98f,{roughness:.6})];
 m.ru.forEach(r=>r.a.visible=false);const paze=m.ru.map(()=>[kus(s,ka(.085,1),ruk[0]),kus(s,ka(.075,1),ruk[1]),kus(s,gu(.11),ruk[1])]);
 const usek=(e,a,b)=>{const d=b.clone().sub(a),L=d.length();e.position.copy(a).addScaledVector(d,.5);e.quaternion.setFromUnitVectors(UP,d.normalize());e.scale.set(1,L/1.16,1)};
 // fakle a rebrík
 const fk=[[-1.32,2.55],[1.32,3.6]].map(([x,y],i)=>{kus(s,va(.05,.035,.6,8),mDr,x,y-.28,-.5,0,0,x<0?-.3:.3);kus(s,va(.085,.07,.14,10),mZel,x+(x<0?.08:-.08),y,-.5);const l=new T.PointLight(0xff8a30,i?7:12,9,1.5);l.position.set(x*.6,y+.4,.3);s.add(l);const f=kaPlamen(s,x+(x<0?.08:-.08),y+.05,-.5,1.5);return t=>{f(t);l.intensity=(i?7:12)*(.85+.3*sum(t*8,i,4))}});
 {for(const x of[.55,1.0])trubka(s,[[x,0,-.75],[x,7.4,-1.25]],.045,mDr,4);for(let y=.4;y<7.3;y+=.42)kus(s,va(.03,.03,.5,6),mDr,.775,y,-.75-.5*y/7.4,0,0,PI/2)}
 const vl=new T.Group();s.add(vl);kus(vl,va(.02,.02,6,6),mLano,0,3,0);kus(vl,new T.CylinderGeometry(.28,.22,.42,18,1,true),new T.MeshStandardMaterial({map:drevoT,side:T.DoubleSide}),0,-.34,0);kus(vl,va(.22,.22,.04,18),mDr,0,-.55,0);trubka(vl,[[-.27,-.15,0],[0,.03,0],[.27,-.15,0]],.018,mZel);for(let i=0;i<5;i++)kus(vl,ulomok(i+60),mSk,(R(i)-.5)*.28,-.18,(R(i+4)-.5)*.25);
 const isk=castice(s,46,.1,0xffc24a),prach=castice(s,60,.045,0xd9b890);const bl=svit(s,0xffd27a,.76,.62,.4,1.4,0);
 const K=kam(32);
 return(t,d)=>{const k=os(t,-.6,d+.8);pohlad(K,[mix(-.5,.4,k),mix(3.4,2.8,k),mix(13.2,11.6,k)],[0,1.9,0],130);
  const P=.72,f=((t+.1)%P)/P,h=f<.7?os(f,0,.65):1-os(f,.7,.86),a=(f>=.86?f-.86:f+.14)*P;
  m.z(.1,t);m.te.rotation.x=.38-.08*h;m.h.rotation.x=.12;
  const hlava=new T.Vector3(.51,1.25,.14).lerp(new T.Vector3(.74,2.02,.45),h),uh=mix(-1.1,-.32,h);kl.position.copy(hlava);kl.rotation.z=uh;
  const hrana=new T.Vector3(0,-.55,0).applyAxisAngle(new T.Vector3(0,0,1),uh).add(hlava),dr=new T.Vector3(0,.34,0).applyAxisAngle(new T.Vector3(0,0,1),.42).add(dl.position);
  m.g.updateMatrixWorld(true);[[hrana,1],[dr,0]].forEach(([ciel,j])=>{const p=m.ru[j].a.getWorldPosition(new T.Vector3()),lk=p.clone().lerp(ciel,.5);lk.y-=.26;lk.z+=j?.18:-.05;const[x,y,z]=paze[j];usek(x,p,lk);usek(y,lk,ciel);z.position.copy(ciel)});
  isk(i=>{if(a>.3)return[0,-9,0];const n=Math.floor((t+.1)/P+.14),w=R(i+n*13)*PI*1.2-.1,sp=1+2.4*R(i+n*5+3);return[.76+Math.cos(w)*sp*a,.62+Math.sin(w)*sp*a-3*a*a,.32+(R(i+8)-.3)*a]});
  bl.material.opacity=a<.18?.9*(1-a/.18):0;fk.forEach(f=>f(t));
  vl.position.set(-.55+Math.sin(t*1.4)*.04,2.75+t*.18,-.9);vl.rotation.z=Math.sin(t*1.4)*.03;
  prach(i=>[(R(i)-.5)*2.7+Math.sin(t+i)*.08,(R(i+30)*5-t*.1+5)%5,-.8+1.4*R(i+90)]);return[s,K]}})();
// =============== 3: takmer 80 metrov (1 jednotka = 5 m) ===============
const S3=(()=>{const s=sumrak({bg:['#0b1240','#3a3478','#b0688a'],sl:[-6,9,10],si:2.3,R0:14,hem:[0x8a9ae8,0x4a3430],hi:1.1});hviezdy(s,160,0,4,-14,16,9);mesiac(s,2.1,3.7,-13,.3);
 const DNO=-15.7,WS=.5,Yk=y=>-y/5;
 celo(s,WS,DNO,-25,-.05,7,18,.14,.23);
 sachta(s,WS,DNO,-.05,.55,1.6);dno(s,WS,DNO+.004);
 // vrch brala a hrad
 {const g=new T.BoxGeometry(14,.14,3),e=kus(s,g,mat(0x6b6a52,{roughness:1}),0,-.02,-1.9);for(const k of[-1,1]){const t=kus(s,kv(6.3,.14,.5,.05),mat(0x6b6a52,{roughness:1}),k*3.85,-.02,-.1)}}
 const hr=new T.Group();hr.position.set(0,.05,-1.9);hr.scale.setScalar(.34);s.add(hr);hrad(hr);
 for(const k of[-1,1]){kus(s,valec(.11,.11,.34,8,2),mOm,k*.66,.2,0);kus(s,kv(.09,.6,.09,.02),mDr,k*.66,.55,0)}kus(s,va(.06,.06,1.5,8),mDr,0,.82,0,0,0,PI/2);
 lesik(s,26,i=>(i%2?1:-1)*(2.1+2.6*R(i+5)),i=>-1.1-2*R(i+1),.2,5);
 // stupnica
 const mB=new T.MeshBasicMaterial({color:0xfff3d6,toneMapped:false}),mZ=new T.MeshBasicMaterial({color:0xffd23e,toneMapped:false}),X=-1.15;
 kus(s,kv(.07,16,.05,.02),mB,X,-8,.5);for(let m=0;m<=80;m+=5){const h=m%20===0;kus(s,kv(h?.42:.2,h?.07:.04,.05,.015),h?mZ:mB,X+(h?.16:.09),Yk(m),.52)}
 const stit=(tx,y,c)=>{const t=kan(256,112,q=>{q.fillStyle='#0b1030';q.beginPath();q.roundRect(3,3,250,106,30);q.fill();q.strokeStyle=c;q.lineWidth=6;q.stroke();q.fillStyle=c;q.font='700 66px SG';q.textAlign='center';q.textBaseline='middle';q.fillText(tx,128,60)});t.anisotropy=8;const e=kus(s,new T.PlaneGeometry(1.1,.48),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),X-.66,y,.56);e.castShadow=e.receiveShadow=false};
 for(const m of[0,20,40,60,80])stit(m+' m',Yk(m),m===80?'#ffd23e':'#fff3d6');
 // čiarkovaná úroveň dna
 const ciary=new T.Group();s.add(ciary);for(let x=-.95;x<-.6;x+=.14)kus(ciary,kv(.09,.035,.04,.01),mZ,x,DNO,.55);
 // fakle v šachte
 const fk=[];for(let i=0;i<8;i++){const y=-1.2-i*2,k=i%2?1:-1,x=k*(WS-.14);kus(s,va(.018,.014,.22,6),mDr,x,y-.1,-.12);const f=kaPlamen(s,x,y,-.12,.55);const l=new T.PointLight(0xff9038,2.2,3.2,1.4);l.position.set(x*.3,y+.2,.25);s.add(l);fk.push(f)}
 // lampáš na lane
 const lam=new T.Group();s.add(lam);kus(lam,va(.09,.1,.04,10),mZel,0,-.16,0);kus(lam,kv(.15,.22,.15,.02),sv(0xffe29a),0,-.03,0);kus(lam,new T.ConeGeometry(.14,.1,4),mZel,0,.13,0,0,PI/4);const lz=svit(lam,0xffb040,0,0,.15,1.7,.8),ll=new T.PointLight(0xffb050,5,4,1.3);ll.position.z=.4;lam.add(ll);
 const lano=kus(s,va(.014,.014,1,6),mLano);
 // kameň a náradie na dne
 for(let i=0;i<8;i++){const g=new T.IcosahedronGeometry(.05+.06*R(i),0);zafarbi(g,1.3,i);kus(s,g,mSk,(R(i+3)-.5)*.8,DNO+.04,-.35*R(i))}
 kus(s,va(.014,.014,.38,6),mDr,.14,DNO+.04,-.12,0,0,1.45);kus(s,kv(.07,.11,.09,.02),mZel,.32,DNO+.07,-.12,0,0,-.1);
 const K=kam(30);
 return(t,d)=>{const k=os(t,.1,d*.9),yc=mix(.45,-13.45,k);pohlad(K,[mix(.35,0,k),yc+mix(1.2,.5,k),20],[0,yc,0],0);
  const ly=Math.max(DNO+.2,mix(-.5,DNO+.22,os(t,0,d*.86)));lam.position.set(Math.sin(t*3)*.05,ly,.02);lano.position.set(Math.sin(t*3)*.025,(.82+ly+.18)/2,.02);lano.scale.y=.82-ly-.18;lano.rotation.z=-Math.sin(t*3)*.05/(.82-ly);
  lz.material.opacity=.7+.2*sum(t*7,1,1);fk.forEach(f=>f(t));return[s,K]}})();
// =============== 4: dažďová voda ===============
const S4=(()=>{const s=sumrak({bg:['#060a24','#1a2456','#3f4a80'],hem:[0x7f9ae8,0x34303c],sl:[-5,8,9],si:2,R0:9,hi:1.15,kon:0x6fb0ff});
 const WS=.8,DNO=-3.55;celo(s,WS,DNO,-9,-.05,6,16,.1,.18);
 sachta(s,WS,DNO,-.05,.85);dno(s,WS,DNO+.004);
 for(const k of[-1,1])kus(s,kv(5.6,.16,2.4,.05),mat(0x6d6a70,{roughness:.6}),k*3.62,-.05,-1.05);kus(s,kv(1.7,.16,.9,.05),mat(0x6d6a70,{roughness:.6}),0,-.05,-1.8);
 // veniec studne (zadná polovica)
 for(let j=0;j<3;j++)for(let i=0;i<9;i++){const a=PI+(i+.5+(j%2)*.0)/9*PI,c=new T.Color([0xc7ae90,0xb89d84,0xd3bc9a][j]).multiplyScalar(.82+.3*R(i+j*9));kus(s,kv(.34,.18,.24,.05),mat(c.getHex(),{roughness:.8}),Math.cos(a)*(WS+.16),.13+j*.19,Math.sin(a)*(WS+.16)*1.0,0,-a+PI/2)}
 // domy so strechami, žľaby
 const zlaby=[];for(const k of[-1,1]){const o=new T.Group();o.position.set(k*2.55,.02,-.5);s.add(o);kus(o,blok(1.7,1.55,1.5),mOm,0,.78,0);
   const st=new T.Group();st.rotation.y=PI/2;o.add(st);kus(st,hranol(1.46,1.7,1.05),mOm,0,1.54,0);strecha(st,k<0?0xa8432f:0x97402f,1.85,2.05,1.17,1.47);
   okienko(o,-.3*k,.85,.77,0,.3,.42);okienko(o,.36*k,.85,.77,0,.3,.42,mOkno2);kus(o,blok(.24,.6,.24),mMur2,k*.45,2.45,-.3);
   const A=new T.Vector3(k*1.6,1.5,.12),C=new T.Vector3(k*.42,.98,-.1);zlaby.push([A,C]);
   const d=C.clone().sub(A),L=d.length(),g=new T.Group();g.position.copy(A).addScaledVector(d,.5);g.rotation.z=Math.atan(d.y/d.x);g.rotation.y=-Math.atan(d.z/d.x);s.add(g);kus(g,kv(L+.08,.06,.3,.02),mDr,0,-.07,0);for(const z of[-.15,.15])kus(g,kv(L+.08,.17,.05,.02),mDr,0,0,z);kus(g,kv(L,.02,.24,.008),new T.MeshBasicMaterial({color:0x4aa8ff,transparent:true,opacity:.75,toneMapped:false}),0,-.025,0).castShadow=false;
   const P=A.clone().lerp(C,.45);kus(s,kv(.11,P.y-.1,.11,.02),mDr,P.x,(P.y-.1)/2,P.z);kus(s,kv(.16,.08,.42,.02),mDr,P.x,P.y-.14,P.z)}
 lesik(s,30,i=>(i%2?1:-1)*(1+4*R(i+5)),i=>-2.6-1.6*R(i+1),0,7);
 // dážď, kvapky v žľaboch a pád do studne
 const dz=(()=>{const n=420,g=new T.BufferGeometry(),p=new Float32Array(n*6);g.setAttribute('position',new T.BufferAttribute(p,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:0xa9c8ff,transparent:true,opacity:.5,depthWrite:false}));l.frustumCulled=false;s.add(l);return t=>{for(let i=0;i<n;i++){const x=(R(i)-.5)*10,z=i<300?-2.8+2.4*R(i+500):.3+1.6*R(i+500),y=((R(i+900)*7-t*(7+2*R(i+3)))%7+7)%7-.1,y1=y+.24;const off=i>=300&&Math.abs(x)<1;p.set(off?[0,-99,0,0,-99,0]:[x,y,z,x+.025,y1,z],i*6)}g.attributes.position.needsUpdate=true}})();
 const tec=castice(s,130,.12,0x9fd8ff),spl=castice(s,60,.07,0xbfe4ff);
 const mV=new T.MeshBasicMaterial({color:0x2a8cff,transparent:true,opacity:.62,depthWrite:false,toneMapped:false});
 const prud=[];for(const[A,C]of zlaby){const k=Math.sign(C.x),P=[[C.x,C.y,C.z],[C.x-k*.17,C.y-.16,-.18],[C.x-k*.27,C.y-.7,-.2],[C.x-k*.29,DNO+.2,-.2]];const tex=kan(16,128,q=>{q.fillStyle='#4fa0ee';q.fillRect(0,0,16,128);for(let i=0;i<22;i++){q.fillStyle='#dff2ff';q.fillRect(R(i)*16,R(i+5)*128,4,9)}});tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(1,1);const e=trubka(s,P,.035,new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.85,toneMapped:false}),40);e.material.map.rotation=PI/2;e.material.map.repeat.set(1,5);e.castShadow=e.receiveShadow=false;prud.push(e.material.map)}
 const voda=new T.Group();s.add(voda);const hlad=kus(voda,new T.CircleGeometry(WS*1.02,40,0,PI),new T.MeshBasicMaterial({color:0x63c4ff,toneMapped:false}),0,0,-.02,-PI/2,0,0,[1,1.0,1]);hlad.castShadow=false;
 const celoV=(()=>{const g=new T.PlaneGeometry(1,1,24,8),e=kus(s,g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.95,toneMapped:false}),0,0,.06);e.castShadow=e.receiveShadow=false;const p=g.attributes.position,c=new Float32Array(p.count*3),A=new T.Color(0x0a2a86),Bc=new T.Color(0x3fb0ff),o=new T.Color();g.setAttribute('color',new T.BufferAttribute(c,3));
  return(t,lv)=>{for(let j=0;j<9;j++)for(let i=0;i<25;i++){const n=j*25+i,v=j/8,y=mix(DNO,lv+(j===0?0:0),1-v),u=i/24,yy=y+(j===0?Math.sin(u*14+t*4)*.025+Math.sin(u*31-t*6)*.012:0),x=mix(-kraj(yy,-1,WS),kraj(yy,1,WS),u);p.setXYZ(n,x,yy,.06);o.copy(A).lerp(Bc,Math.pow(1-v,1.6)+.18*sum(u*9+t,v*7-t*.6,1)*(1-v));c.set([o.r,o.g,o.b],n*3)}p.needsUpdate=g.attributes.color.needsUpdate=true}})();
 const ziara=svit(s,0x3a9cff,0,0,.3,3.4,.55),vl=new T.PointLight(0x3aa0ff,9,5,1.3);s.add(vl);const pena=castice(s,50,.07,0xd8f2ff);
 const vr=[0,1,2].map(()=>{const e=kus(s,new T.TorusGeometry(.2,.012,6,32),new T.MeshBasicMaterial({color:0xd8f2ff,transparent:true,depthWrite:false,toneMapped:false}),0,0,0,PI/2);e.castShadow=false;return e});
 const K=kam(30);
 return(t,d)=>{const k=os(t,-.5,d+.5),lv=mix(-3.0,-1.9,os(t,0,d));pohlad(K,[mix(.5,-.3,k),mix(2.2,1.7,k),mix(20,18.8,k)],[0,-.6,0],-20);
  dz(t);celoV(t,lv);voda.position.y=lv;ziara.position.set(0,lv,.4);ziara.material.opacity=.5+.1*Math.sin(t*3);vl.position.set(0,lv+.35,.3);
  tec(i=>{const[A,C]=zlaby[i%2],u=(R(i)+t*.75)%1;if(i<90){const p=A.clone().lerp(C,u);return[p.x,p.y+.04+.02*R(i+3),p.z+(R(i+7)-.5)*.2]}const k=Math.sign(C.x),f=(R(i)+t*1.1)%1;return[C.x-k*(.27-.0)*Math.min(1,f*4)-k*.02*f+(R(i+5)-.5)*.07,mix(C.y-.1,lv,f*f),-.1-.1*Math.min(1,f*3)]});
  spl(i=>{const a=(R(i)+t*1.7)%1,k=i%2?1:-1,x=k*(-.13)+ (R(i+4)-.5)*.6*a;return[x,lv+.34*a*(1-a)*2.4,-.18+(R(i+6)-.5)*.2]});
  pena(i=>[(R(i)-.5)*1.4,DNO+((R(i+9)+t*.12)%1)*(lv-DNO),.09]);
  vr.forEach((e,i)=>{const a=(t*.9+i/3)%1;e.position.set(i%2?.13:-.13,lv+.012,-.32);e.scale.set(.4+a*2,.4+a*1.1,1);e.material.opacity=.8*(1-a)});
  prud.forEach(x=>x.offset.x=-t*3.4);return[s,K]}})();
// =============== 5: hrad na brale ===============
const S5=(()=>{const s=sumrak({bg:['#070d30','#343576','#e0806e'],sl:[-14,9,8],si:2.8,R0:13,fg:[0x55407a,45,120]});s.children.find(e=>e.isDirectionalLight&&e.castShadow).shadow.camera.far=60;hviezdy(s,320,0,14,-55,70,38);mesiac(s,-1,29,-48,1.2);
 bralo(s,6.3,8.4,7.5,6,0,0,0,1.03,.78,110,56,0x36443c);bralo(s,2.4,4,5,14,-6,-2.6,.6);bralo(s,2,3.8,4,31,6,-3.4,1.2);bralo(s,1.4,2.8,4,45,2.4,-3.4,5);
 hrad(s);
 lesik(s,330,i=>(R(i+31)-.5)*34,i=>{const x=(R(i+31)-.5)*34,q=R(i+77);return Math.abs(x)<10?6.6+9*q:-10+24*q},-7,8);lesik(s,60,i=>(i%2?1:-1)*(3.8+4*R(i+2)),i=>2+4.5*R(i+9),-5.4,4);
 {const e=kus(s,new T.PlaneGeometry(200,120),mat(0x20303c,{roughness:1}),0,-7.1,-20,-PI/2);e.castShadow=false}
 for(let i=0;i<9;i++)kus(s,gu(7+5*R(i),20),mat([0x2e3566,0x39396c,0x2a305c][i%3],{roughness:1}),-40+i*10,-9,-38-6*R(i+4),0,0,0,[1.5,.7+.4*R(i+9),1]).castShadow=false;
 // mestečko pod bralom
 for(let i=0;i<46;i++){const x=(R(i+3)-.5)*22,z=8.6+6*R(i+13),h=.35+.35*R(i),o=new T.Group();kus(o,kv(.8,h,.6,.02),mat([0xd9c7a8,0xc9a284,0xb9b4c4][i%3]),0,h/2,0);kus(o,hranol(.88,.7,.4),mat(0x8e3f34),0,h,0);for(const a of[-.2,.2])if(R(i*5+a*9)>.3)kus(o,new T.PlaneGeometry(.12,.14),mOkno,a,h*.55,.305);o.position.set(x,-7.05,z);o.rotation.y=(R(i+8)-.5)*.8;s.add(o);if(i%3===0)svit(s,0xffa040,x,-6.5,z+.5,1.6,.45)}
 const sv5=[[-2.9,1.3,1.3],[3.5,1.1,1.3],[.6,4.5,.8],[-1.1,.8,2.9]].map(([x,y,z])=>[svit(s,0xffa646,x,y,z,3.2,.22),x]);
 const hl=new T.PointLight(0xffa04a,12,14,1.4);hl.position.set(0,1.6,5.4);s.add(hl);
 const pr=castice(s,60,.09,0xffd28a);const K=kam(34);
 return(t,d)=>{const k=os(t,-1,d+1.5),a=mix(-.2,.2,k),r=mix(52,47,k);pohlad(K,[Math.sin(a)*r,mix(10,8,k),Math.cos(a)*r],[0,.4,0],-140);
  sv5.forEach(([e,x],i)=>e.material.opacity=.22+.08*sum(t*3,i,x));pr(i=>[(R(i)-.5)*13+Math.sin(t*.6+i)*.3,((R(i+60)*7+t*.3)%7),3.5+2*R(i+99)]);return[s,K]}})();
// ---------- text ----------
const tit=(t,rr,y=470)=>rr.forEach(([x,f],i)=>{const k=os(t,-.12+i*.12,.16+i*.12);riadok(x,64,y+i*122+(1-k)*30,118,f,700,k,W-100)});
/** Zahmlené okraje rozprávky. */
const hmlovina=()=>kresli(0,0,1,q=>{q.translate(W/2,1050);q.scale(1,1.6);const g=q.createRadialGradient(0,0,450,0,0,760);g.addColorStop(0,'#f4c6e800');g.addColorStop(.6,'#e7b6e430');g.addColorStop(1,'#f8dcf09c');q.fillStyle=g;q.fillRect(-W/2,-700,W,1300)});
film('mesto',[
 {veta:0,kres:(t,d)=>S0(t,d),text(t){tit(t+.3,[['STUDŇA',B],['BEZ PRAMEŇA',ZL]])}},
 {veta:1,kres:(t,d)=>S1(t,d),text(t){hmlovina();tit(t,[['POVESŤ',ZL]])}},
 {veta:2,kres:(t,d)=>S2(t,d),text(t){tit(t,[['16. STOROČIE',ZL]])}},
 {veta:3,kres:(t,d)=>S3(t,d),text(t){tit(t,[['TAKMER',B],['80 METROV',ZL]])}},
 {veta:4,kres:(t,d)=>S4(t,d),text(t){tit(t,[['IBA DAŽĎOVÁ',B],['VODA',ZL]])}},
 {veta:5,kres:(t,d)=>S5(t,d),text(t){tit(t,[['POVESŤ,',B],['ALEBO SKALA?',ZL]]);adresa(t-.9,'mesto',1390);zdroj(['Zdroj: Trenčiansky hrad','3D model je zjednodušený','Hlas: umelá inteligencia'])}},
]);
