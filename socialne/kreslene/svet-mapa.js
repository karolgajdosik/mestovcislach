// Svet Mesta v číslach: 3D mapa strednej Európy (1 dielik = 100 km), pamiatky, lietadielko s maskotom a smerovník.
// mapa-europa.json: hranice Natural Earth 1 : 10 mil. (voľné dielo), rovnakovzdialenostné zobrazenie so stredom 48,6° a 18,4°.
import{T,W,V,PI,R,mix,clamp,os,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,izba,napis,strecha,hranol,maskot,kresli}from'stavebnica';
const D=await(await fetch('/s/mapa-europa.json')).json();
export const M=Object.fromEntries(Object.entries(D.mesta).map(([k,[x,y]])=>[k,new T.Vector3(x,k==='bratislava'||k==='sedlica'?.3:.14,-y)]));
const FARBY={sk:0x3f9f45,cz:0xc98f4e,pl:0xb98a5c,hu:0xc27a52,at:0xb5835a,si:0xcf9a52,hr:0xba7f56,de:0xa87c58,ua:0xb08a5e,ro:0xbd8a5a,rs:0xa87c58,ba:0xc08d5c,it:0xb08a5e};
const okna=(w,h,n,m,c='#f7efe0')=>kan(w,h,q=>{q.fillStyle=c;q.fillRect(0,0,w,h);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=w/n,b=h/m;q.fillStyle='#cdbf9f';q.fillRect(i*a+a*.25,j*b+b*.18,a*.5,b*.64);q.fillStyle=R(i*7+j*3)>.45?'#ffd27a':'#40557c';q.fillRect(i*a+a*.31,j*b+b*.24,a*.38,b*.52)}});
const ihlan=(g,c,a,h,x,y,z,n=4)=>kus(g,new T.ConeGeometry(a,h,n),mat(c,{roughness:.75}),x,y+h/2,z,0,n===4?PI/4:0);
/** Bratislavský hrad, šírka približne 5. */
export const hrad=()=>{const g=new T.Group(),t=okna(512,256,9,4),m=new T.MeshStandardMaterial({map:t,roughness:.9,envMapIntensity:.3}),b=mat(0xf7efe0,{roughness:.9}),s=0xb5462f;
 kus(g,new T.BoxGeometry(4,2.1,3),[m,m,b,b,m,m],0,1.05,0);kus(g,kv(4.12,.14,3.12,.03),mat(0xe2d3b4),0,2.12,0);
 for(const[x,z,rx,l]of[[0,1.2,0,4],[0,-1.2,0,4],[1.7,0,PI/2,3],[-1.7,0,PI/2,3]]){const h=new T.Group();kus(h,hranol(l,.85,.6),mat(s,{roughness:.85}),0,2.18,0);h.position.set(x,0,z);h.rotation.y=rx;g.add(h)}
 const vt=okna(128,320,2,6),vm=new T.MeshStandardMaterial({map:vt,roughness:.9,envMapIntensity:.3});
 for(const[x,z,h]of[[-2,1.5,3],[2,1.5,3],[-2,-1.5,3],[2,-1.5,3.7]]){kus(g,new T.BoxGeometry(.95,h,.95),[vm,vm,b,b,vm,vm],x,h/2,z);kus(g,kv(1.06,.12,1.06,.03),mat(0xe2d3b4),x,h,z);ihlan(g,s,.76,.85,x,h+.05,z);kus(g,gu(.06,10),lesk(0xffd23e),x,h+.95,z)}
 kus(g,kv(.8,1,.12,.04),mat(0x7a3f22),0,.5,1.5);kus(g,kv(1.1,1.25,.1,.04),mat(0xd9c49a),0,.6,1.48);return g};
const PAM={
 bratislava:()=>{const g=new T.Group(),h=hrad();kus(g,gu(.34,24),mat(0x3f8a48,{roughness:1}),0,-.1,0,0,0,0,[1,.62,.8]);h.scale.setScalar(.105);h.position.y=.08;g.add(h);return g},
 praha:()=>{const g=new T.Group(),k=mat(0xb9a88f);kus(g,kv(.2,.3,.34,.01),k,0,.15,-.05);kus(g,hranol(.2,.34,.2),mat(0x8a3b2d),0,.3,-.05,0,0,0);for(const x of[-.12,.12]){kus(g,kv(.13,.5,.13,.01),k,x,.25,.12);ihlan(g,0x2b2f3a,.1,.3,x,.5,.12);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])ihlan(g,0x2b2f3a,.03,.14,x+a*.055,.5,.12+b*.055);kus(g,gu(.016,8),lesk(0xffd23e),x,.81,.12)}return g},
 zahreb:()=>{const g=new T.Group(),k=mat(0xf0e6d2);kus(g,kv(.22,.26,.36,.01),k,0,.13,-.08);kus(g,hranol(.22,.36,.18),mat(0x3d8f8a),0,.26,-.08);for(const x of[-.12,.12]){kus(g,kv(.12,.46,.12,.01),k,x,.23,.12);ihlan(g,0xf7efe0,.085,.42,x,.46,.12,8);kus(g,gu(.016,8),lesk(0xffd23e),x,.89,.12)}return g},
 lublana:()=>{const g=new T.Group(),k=mat(0xefe2c8);kus(g,gu(.32,24),mat(0x3f8a48,{roughness:1}),0,-.04,0,0,0,0,[1,.7,.85]);kus(g,kv(.4,.14,.24,.01),k,0,.24,0);kus(g,hranol(.4,.26,.1),mat(0xb8442f),0,.31,0);kus(g,kv(.11,.36,.11,.01),k,.1,.36,.03);ihlan(g,0xb8442f,.09,.12,.1,.54,.03);kus(g,va(.07,.07,.24,14),k,-.2,.28,.05);kus(g,new T.ConeGeometry(.09,.12,14),mat(0xb8442f),-.2,.46,.05);kus(g,va(.005,.005,.16,6),mat(0xffffff),.1,.72,.03);kus(g,kv(.12,.07,.01,.002),sv(0x3fae5a),.16,.76,.03);return g},
 varsava:()=>{const g=new T.Group(),k=mat(0xe2cba4);kus(g,kv(.46,.16,.34,.01),k,0,.08,0);for(const x of[-.19,.19])kus(g,kv(.09,.28,.09,.01),k,x,.14,.1);kus(g,kv(.2,.6,.2,.01),k,0,.3,0);kus(g,kv(.15,.2,.15,.01),k,0,.68,0);kus(g,kv(.09,.12,.09,.01),k,0,.83,0);ihlan(g,0xc9b184,.05,.36,0,.88,0,8);for(let i=0;i<4;i++)kus(g,gu(.02,8),sv(0xffd27a),(i%2?1:-1)*.1,.6,(i<2?1:-1)*.1);return g},
 sedlica:()=>{const g=new T.Group();for(const[x,z,r]of[[-.16,.04,.2],[.1,.1,-.3],[-.02,-.16,.1]]){const d=new T.Group();kus(d,kv(.17,.11,.13,.01),mat(0x9a6238),0,.055,0);kus(d,hranol(.19,.17,.1),mat(0x5a3423),0,.11,0);kus(d,kv(.035,.045,.01,.002),sv(0xffd27a),.04,.06,.066);d.position.set(x,0,z);d.rotation.y=r;g.add(d)}for(let i=0;i<9;i++){const a=i*.75-1.2;kus(g,new T.ConeGeometry(.055,.2,8),mat(0x2d6e4a,{roughness:1}),Math.cos(a)*.34,.1,Math.sin(a)*.3)}return g}};
/** Stôl s mapou. mesta = ktoré pamiatky na nej stoja. */
export const mapa=mesta=>{const s=izba({bg:['#0b1740','#1d3f7a','#2f6f9c'],sl:[-7,11,6],si:2.3,R0:9,am:.3,hem:[0xcfe2ff,0x5a4a3c],kon:0x7ea6ff,hi:.4,fg:[0x24528a,19,40]});
 kus(s,new T.PlaneGeometry(80,80),mat(0x2f7fb0,{roughness:.35,envMapIntensity:.6}),0,-.02,0,-PI/2).castShadow=false;
 const c=mat(0xffffff);for(const[k,pl]of Object.entries(D.staty)){const h=k==='sk'?.28:.12,m=mat(FARBY[k]??0xa87c58,{roughness:.9}),b=mat(k==='sk'?0x2f7f42:0x7d5537,{roughness:.9});for(const p of pl){const g=new T.ExtrudeGeometry(new T.Shape(p.map(a=>new T.Vector2(...a))),{depth:h,bevelEnabled:false});g.rotateX(-PI/2);kus(s,g,[m,b]);const l=new T.Line(new T.BufferGeometry().setFromPoints([...p,p[0]].map(([x,y])=>new T.Vector3(x,h+.006,-y))),new T.LineBasicMaterial({color:k==='sk'?0xffffff:0xffe6bd}));s.add(l)}}
 // Tatry a lesy na Slovensku (ozdoba, nie presná poloha)
 for(let i=0;i<13;i++){const x=.75+i*.085+.05*R(i),z=-.62-.05*R(i+3),h=.2+.22*R(i+7);kus(s,new T.ConeGeometry(.11,h,6),mat(0x7e8c94,{roughness:1}),x,.28+h/2,z,0,R(i)*3);kus(s,new T.ConeGeometry(.045,h*.4,6),mat(0xffffff),x,.285+h*.8,z,0,R(i)*3)}
 for(let i=0;i<44;i++){const x=.1+2.2*R(i+20),z=.08-.42*R(i+70)+(x<.8?.1:0);kus(s,new T.ConeGeometry(.045,.13,7),mat([0x2d6e4a,0x3c8658][i%2],{roughness:1}),x,.34,z)}
 for(const k of mesta){const g=PAM[k]();g.position.copy(M[k]);g.scale.setScalar(k==='sedlica'?1.5:1.45);s.add(g);g.name=k}
 for(let i=0;i<5;i++){const o=new T.Group();for(let j=0;j<5;j++)kus(o,gu(.16+.1*R(i*5+j),12),mat(0xffffff,{transparent:true,opacity:.85}),(j-2)*.19,.05*Math.sin(j*2),0).castShadow=false;o.scale.y=.6;o.position.set(...[[-5.2,1.3,-2.6],[4.9,1.4,-2.4],[-.6,1.2,-5.6],[4.6,1.3,2.6],[-5.4,1.2,1.2]][i]);s.add(o)}
 return s};
/** Letová čiara: q(k) nakreslí časť 0 až 1, b(k) je bod na nej. */
export const let_=(s,a,b,c,vys=.9)=>{const A=M[a].clone().add(new T.Vector3(0,.12,0)),B=M[b].clone().add(new T.Vector3(0,.12,0)),S=A.clone().lerp(B,.5);S.y+=vys*2;const k=new T.QuadraticBezierCurve3(A,S,B),g=new T.TubeGeometry(k,120,.05,10),m=kus(s,g,sv(c)),n=g.index.count,x=new T.Mesh(new T.TubeGeometry(k,120,.12,10),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.2,depthWrite:false}));s.add(x);
 return{q(u){for(const e of[m,x]){e.visible=u>0;e.geometry.setDrawRange(0,Math.floor(clamp(u)*120)*(n/120))}},b:u=>k.getPoint(clamp(u)),s:u=>k.getTangent(clamp(u))}};
/** Lietadielko s maskotom; nos mieri na +x. */
export const lietadlo=()=>{const g=new T.Group(),z=lesk(0xffc23d),b=lesk(0xffffff),m=lesk(0x2f6fd6),tm=mat(0x222a38);
 kus(g,new T.LatheGeometry([[0,-1.9],[.12,-1.85],[.3,-1.2],[.58,-.4],[.66,.3],[.6,.9],[.45,1.2],[0,1.25]].map(p=>new T.Vector2(...p)),36),z,0,0,0,0,0,-PI/2);kus(g,va(.61,.63,.16,36),m,.75,0,0,0,0,PI/2);
 kus(g,new T.TorusGeometry(.5,.07,12,36),tm,-.02,.52,0,PI/2,0,0,[1.05,1,1]);
 kus(g,kv(.95,.11,4.4,.05),b,.25,-.12,0);for(const k of[-1,1]){kus(g,kv(.96,.115,.5,.05),m,.25,-.12,k*1.9);kus(g,kv(.55,.08,.8,.035),b,-1.6,.1,k*.42);kus(g,va(.05,.05,.5,10),tm,.45,-.62,k*.42);kus(g,new T.TorusGeometry(.14,.075,12,24),tm,.45,-.86,k*.42)}
 kus(g,kv(.55,.85,.09,.04),m,-1.62,.5,0,0,0,.22);
 const v=new T.Group();v.position.x=1.3;kus(v,gu(.15),lesk(0xd8152f),0,0,0);for(const k of[0,1])kus(v,kv(.05,1.7,.17,.02),mat(0x7a4a2a),.04,0,0,k*PI/2);g.add(v);kus(v,new T.CircleGeometry(.88,32),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false}),.06,0,0,0,PI/2).castShadow=false;
 const p=maskot();p.g.scale.setScalar(.78);p.g.position.set(-.02,.06,0);p.nohy.forEach(n=>n.visible=false);g.add(p.g);return{g,p,v}};
/** Smerovník: tabule [text, farba, výška, natočenie, smer]. */
export const smerovnik=t=>{const g=new T.Group();kus(g,va(.07,.09,3.5,14),mat(0x7a5232),0,1.75,0);kus(g,gu(.12),lesk(0xffd23e),0,3.55,0);for(const[s,c,y,ry,k]of t){const b=new T.Group(),q=new T.Shape([[-1.15,-.27],[.95,-.27],[1.3,0],[.95,.27],[-1.15,.27]].map(p=>new T.Vector2(p[0]*k,p[1])));kus(b,new T.ExtrudeGeometry(q,{depth:.1,bevelEnabled:true,bevelSize:.025,bevelThickness:.02,bevelSegments:2}),lesk(c),0,0,0);napis(b,s,-.05*k,0,.135,2.05,{v:92,pomer:4.6});b.position.set(.42*k,y,.05);b.rotation.y=ry;g.add(b)}return g};
/** Štítok s textom pri bode mapy, p = bod, dx a dy = posun v bodoch obrazu. */
export const stitok=(k,p,a,b,u,{dx=0,dy=0,f='#ffd23e'}={})=>{if(u<=0)return;const c=p.clone().project(k),z=clamp(u),x=(c.x+1)/2*W+dx,y=(1-c.y)/2*V+dy;kresli(x,y,.8+.2*z,q=>{q.globalAlpha=z;q.font='700 46px SG';const w1=q.measureText(b).width;q.font='500 34px SG';const w=Math.max(w1,q.measureText(a).width)+52;q.shadowColor='#0008';q.shadowBlur=20;q.fillStyle='#0a1433e8';q.beginPath();q.roundRect(-w/2,-60,w,b?120:66,24);q.fill();q.shadowBlur=0;q.textAlign='center';q.fillStyle='#fff';q.fillText(a,0,b?-17:-15);q.font='700 46px SG';q.fillStyle=f;if(b)q.fillText(b,0,36)})};
