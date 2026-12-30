import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,dom,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{stitok}from'../svet-svetielka.js';
const Z='Zdroj: ŠÚ SR, 2025, vlastný výpočet',ZL='#ffd23e',MO='#8fdcff',VE={n:['#101a4c','#5a4a96','#ff9a68'],hm:0xa890b0,si:2.1};
const voda=new T.MeshStandardMaterial({color:0x2f9cf0,roughness:.12,envMapIntensity:1.2,emissive:0x0a3a70,emissiveIntensity:.5}),pena=mat(0xffffff,{roughness:.6,emissive:0x8090b0,emissiveIntensity:.25});
const sklo=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.08,envMapIntensity:1.3,depthWrite:false});
/** Prúd vody z výšky y0 do y1: stred v g, hýbe sa volaním vráteného f(t). */
const prud=(g,x,y0,y1,z,r=.08)=>{const e=kus(g,va(r,r*1.25,y0-y1,14),voda,x,(y0+y1)/2,z),k=[...Array(14)].map(()=>kus(g,gu(r*.55,8),sv(0xbfe8ff),x,y1,z));e.castShadow=false;return t=>{e.scale.set(1+.12*Math.sin(t*23),1,1+.12*Math.cos(t*19));k.forEach((o,i)=>{const f=(t*1.7+R(i))%1,a=i*2.4;o.position.set(x+Math.cos(a)*f*r*4.5,y1+Math.sin(f*PI)*r*3.5,z+Math.sin(a)*f*r*4.5);o.scale.setScalar(1-f*.7)})}};
const kacka=()=>{const g=new T.Group(),m=lesk(0xffd23e);kus(g,gu(.22,20),m,0,0,0,0,0,0,[1.25,.8,1]);kus(g,gu(.14,18),m,.14,.22,0);kus(g,new T.ConeGeometry(.06,.16,10),lesk(0xff8a1c),.3,.2,0,0,0,-PI/2);for(const z of[-.08,.08])kus(g,gu(.022,8),mat(0x15181e),.24,.26,z);return g};
// ========== 0: kúpeľňa ==========
const s0=(()=>{const s=izba({bg:['#132a52','#2f6a8a','#4a8a90'],R0:8,sl:[-4,8,8],kon:0xffa86a,am:.45,hi:.65});
 const obk=kan(256,256,q=>{q.fillStyle='#dff0f2';q.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=0;x<4;x++){q.fillStyle=['#5fb8c4','#6ac2cc','#54aab8'][Math.floor(R(x+y*4)*3)];q.beginPath();q.roundRect(x*64+3,y*64+3,58,58,7);q.fill()}});obk.wrapS=obk.wrapT=T.RepeatWrapping;obk.repeat.set(9,6);
 kus(s,kv(14,9,.2,.02),new T.MeshStandardMaterial({map:obk,roughness:.35,envMapIntensity:.6}),0,4.5,-1.8);
 const pod=kan(128,128,q=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){q.fillStyle=(x+y)%2?'#2b4a66':'#e8dcc4';q.fillRect(x*64,y*64,64,64)}});pod.wrapS=pod.wrapT=T.RepeatWrapping;pod.repeat.set(9,9);kus(s,kv(14,.2,12,.02),new T.MeshStandardMaterial({map:pod,roughness:.4}),0,-.1,0);
 okno(s,-1.55,4.05,-1.66,0,.95);
 // zrkadlo, polička, uterák
 kus(s,va(.62,.62,.08,36),lesk(0xf0bf45),2.1,3.2,-1.66,PI/2);kus(s,va(.52,.52,.1,36),lesk(0xbfe3f4),2.1,3.2,-1.64,PI/2);kus(s,kv(1.3,.08,.35,.02),lesk(0xf4f1ea),-2.05,2.2,-1.5);for(let i=0;i<4;i++){kus(s,va(.1,.11,.36+.1*R(i),14),lesk([0xff7aa0,0x7ce0a0,0xffc53d,0xb59cff][i]),-2.5+i*.3,2.44,-1.5);kus(s,va(.04,.04,.1,10),lesk(0xf4f1ea),-2.5+i*.3,2.69,-1.5)}
 kus(s,va(.025,.025,1.1,8),lesk(0xb9c3d0),2.15,2.15,-1.55,0,0,PI/2);kus(s,kv(.8,1.15,.1,.05),mat(0xff7a59,{roughness:1}),2.15,1.65,-1.5);for(const y of[1.3,1.45])kus(s,kv(.81,.07,.11,.02),mat(0xfff0d8),2.15,y,-1.5);
 // vaňa
 const bi=lesk(0xfdfaf4);for(const z of[-.7,.75])kus(s,kv(3.4,.95,.18,.09),bi,-.1,.72,z);for(const x of[-1.75,1.55])kus(s,kv(.2,.95,1.62,.09),bi,x,.72,.03);kus(s,kv(3.3,.12,1.5,.05),bi,-.1,.3,.03);for(const z of[-.72,.8])kus(s,kv(3.55,.13,.24,.06),bi,-.1,1.22,z);for(const x of[-1.78,1.58])kus(s,kv(.26,.13,1.6,.06),bi,x,1.22,.03);for(const x of[-1.5,1.3])for(const z of[-.55,.65])kus(s,gu(.16),lesk(0xf0bf45),x,.14,z);
 kus(s,kv(3.2,.04,1.4,.01),voda,-.1,.98,.03).castShadow=false;
 const peny=[];for(let i=0;i<110;i++){const x=-1.6+3*R(i),z=-.55+1.15*R(i+200);const e=kus(s,gu(.1+.11*R(i+400),14),pena,x,1.02+.07*R(i+7),z);e.castShadow=false;peny.push(e)}
 // kohútik zo steny
 const ch=lesk(0xd5dde8);kus(s,va(.3,.3,.1,24),ch,.95,2.95,-1.66,PI/2);kus(s,va(.16,.16,1.35,20),ch,.95,2.95,-1,PI/2);kus(s,gu(.19),ch,.95,2.95,-.32);kus(s,va(.17,.2,.42,20),ch,.95,2.75,-.3);kus(s,va(.05,.05,.3,10),ch,.95,3.27,-.8);kus(s,ka(.065,.5),lesk(0xe8433f),.95,3.45,-.8,0,0,PI/2);
 const tec=prud(s,.95,2.55,1.05,-.3,.14);
 const bub=[...Array(36)].map((_,i)=>kus(s,gu(.04+.07*R(i+9),12),sklo(0xdff6ff,.45),0,0,0));
 const k=kacka();k.position.set(1.05,1.17,.45);k.rotation.y=-2.3;s.add(k);
 const m=maskot();m.g.position.set(-.5,.22,0);m.g.scale.setScalar(1.3);s.add(m.g);
 // čiapka do sprchy
 kus(m.te,new T.SphereGeometry(.42,28,14,0,2*PI,0,PI/2),mat(0x6fc4ff,{roughness:.5}),0,1.08,0,0,0,0,[1.1,.65,.78]);kus(m.te,new T.TorusGeometry(.43,.04,8,32),lesk(0xffffff),0,1.09,0,PI/2,0,0,[1.08,.76,1]);
 return{s,m,tec,bub,k,peny}})(),k0=kam(34);
// ========== 1: vedrá ==========
const s1=(()=>{const s=izba({bg:['#2a1f52','#7a4a78','#d88a68'],R0:8,sl:[-4,8,8],kon:0x8ac0ff,am:.45,hi:.7});
 const drevo=mat(0x9a6a44,{roughness:.6});for(let i=-8;i<9;i++)kus(s,kv(.62,.2,9,.02),mat(i%2?0xa8744a:0x96653f),i*.64,-.1,0);for(let i=-9;i<10;i++)kus(s,kv(.5,8,.15,.02),mat(i%2?0xe9cfa6:0xe2c49a),i*.52,3.9,-1.5);
 kus(s,kv(4.6,.16,1.1,.04),drevo,0,2.12,-.55);for(const x of[-2.05,2.05])kus(s,kv(.14,2.1,.14,.03),drevo,x,1.05,-.9);
 const F=[0xe8433f,0xffa62b,0x3fae8a,0x2f6fd6,0x7a5ab0,0xff6f9c,0x13a0a0,0xf0bf45];
 const vedro=(x,y,z,c,h)=>{const g=new T.Group();g.position.set(x,y,z);s.add(g);const R0=.36,R1=.44,V=.95,m=lesk(c);kus(g,va(R0,R0,.08,32),m,0,.04,0);const st=kus(g,new T.CylinderGeometry(R1,R0,V,36,1,true),new T.MeshStandardMaterial({color:0xeaf6ff,transparent:true,opacity:.2,side:T.DoubleSide,roughness:.1,depthWrite:false}),0,V/2,0);st.castShadow=false;st.renderOrder=2;
  const vr=R0+(R1-R0)*h,wh=V*h;const w=kus(g,new T.CylinderGeometry(vr*.97,R0*.97,wh,36),voda,0,wh/2+.02,0);w.castShadow=false;kus(g,va(vr*.96,vr*.96,.012,36),sv(0x8fd8ff),0,wh+.028,0);
  kus(g,new T.TorusGeometry(R1,.035,10,44),m,0,V,0,PI/2);kus(g,new T.TorusGeometry(R0,.03,10,44),m,0,.06,0,PI/2);kus(g,new T.TorusGeometry(R1,.018,8,32,PI),lesk(0xb9c3d0),0,V,0,-.55);
  const pl=new T.Group();pl.position.set(0,-.02,.5);kus(pl,kv(.78,.22,.03,.015),lesk(0xfffaf0),0,0,0);napis(pl,'10 litrov',0,0,.02,.76,{v:112,f:'#1a2a52',pomer:3.6});g.add(pl);return g};
 const P=[...Array(8)].map((_,i)=>{const hore=i>=4,x=((i%4)-1.5)*1.03;return vedro(x,hore?2.2:.13,hore?-.5:.55,F[i],i<7?.95:.57)}); // ôsme: 57 % výšky kužeľa = 60 % objemu
 // hadica s kohútikom nad ôsmym vedrom
 const ch=lesk(0xd5dde8),x8=1.545;kus(s,va(.07,.07,1.05,16),ch,x8,4.1,-.98,PI/2);kus(s,gu(.1),ch,x8,4.1,-.5);kus(s,va(.08,.1,.34,16),ch,x8,3.93,-.5);kus(s,va(.19,.19,.08,20),ch,x8,4.1,-1.42,PI/2);kus(s,ka(.04,.28),lesk(0xe8433f),x8,4.3,-.75,0,0,PI/2);kus(s,va(.03,.03,.2,8),ch,x8,4.2,-.75);
 const tec=prud(s,x8,3.78,2.2+.56,-.5,.055);
 for(const[x,c]of[[-1.7,0xffc53d],[-1.3,0x6fc4ff]]){kus(s,kv(.34,.5,.2,.08),lesk(c),x,4.0,-1.35);kus(s,va(.05,.05,.12,10),lesk(0xf4f1ea),x,4.3,-1.35)}kus(s,kv(1.2,.08,.35,.02),drevo,-1.5,3.71,-1.3);
 return{s,P,tec}})(),k1=kam(34);
// ========== 2: štyri miestnosti ==========
const s2=(()=>{const s=svet({sl:[-6,10,12],R0:10,...VE});const M=[];const W0=2.25,H0=2.15;
 const izbicka=(x,y,c)=>{const g=new T.Group();g.position.set(x,y,0);s.add(g);kus(g,kv(W0,H0,.12,.02),mat(c,{roughness:.9}),0,H0/2,-.8);for(const q of[-W0/2,W0/2])kus(g,kv(.1,H0,1.3,.02),mat(0xfbf3e0),q,H0/2,-.2);for(const q of[0,H0])kus(g,kv(W0+.1,.12,1.4,.02),mat(0xfbf3e0),0,q,-.15);const l=svit(g,0xffe0a0,0,H0-.3,-.4,2.6,0);kus(g,gu(.1),sv(0xffe6a8),0,H0-.14,-.3);M.push({g,l});return g};
 const sp=izbicka(-1.18,2.85,0x6fc4c8),pr=izbicka(1.18,2.85,0x9a8ad0),ku=izbicka(-1.18,.55,0xe9b96a),za=izbicka(1.18,.55,0x8ac48a),ch=lesk(0xd5dde8),bi=lesk(0xfdfaf4);
 // sprcha
 kus(sp,kv(1.4,.14,.9,.05),bi,0,.14,-.2);kus(sp,va(.035,.035,1.55,10),ch,-.55,.95,-.65);kus(sp,va(.03,.03,.45,8),ch,-.34,1.72,-.6,0,0,PI/2);kus(sp,new T.ConeGeometry(.24,.16,20),ch,-.1,1.65,-.55);
 const kv_=[...Array(60)].map((_,i)=>kus(sp,ka(.012,.06),sv(0x8fd8ff),0,0,0));kus(sp,kv(.05,1.7,.6,.01),sklo(0xcfeeff,.28),.75,1.05,-.25).castShadow=false;
 const p=clovek({tr:0x3fae8a,typ:'strapate',vl:0x7a3a1c,s:.68});p.g.position.set(-.05,.2,-.3);sp.add(p.g);for(let i=0;i<22;i++)kus(sp,gu(.07+.05*R(i),10),pena,-.4+.75*R(i+3),.28+.18*R(i+30),-.05+.25*R(i+60));
 // práčka
 kus(pr,kv(1.15,1.25,.85,.1),bi,-.25,.7,-.3);kus(pr,kv(1.05,.2,.04,.02),mat(0xc7d6e8),-.25,1.18,.15);for(let i=0;i<3;i++)kus(pr,va(.05,.05,.06,12),lesk([0x2f6fd6,0xe8433f,0x3fae8a][i]),-.6+i*.18,1.18,.19,PI/2);kus(pr,new T.TorusGeometry(.38,.075,14,36),ch,-.25,.62,.15);kus(pr,va(.36,.36,.04,32),mat(0x2a4a80),-.25,.62,.13,PI/2);
 const bub=new T.Group();bub.position.set(-.25,.62,.17);pr.add(bub);[[0xff4d6d,0],[0xffc53d,2.1],[0xf4f1ea,4.2],[0x6fc4ff,1.1],[0xff7a59,3.2]].forEach(([c,a],i)=>kus(bub,gu(.13-.012*i,14),mat(c),Math.cos(a)*.17,Math.sin(a)*.17,0,0,0,a,[1.4,.8,.3]));
 kus(pr,va(.3,.24,.42,18),mat(0xc99a62),.68,.29,-.1);for(let i=0;i<5;i++)kus(pr,gu(.13,12),mat([0xff4d6d,0x6fc4ff,0xf4f1ea,0xb59cff,0xffc53d][i]),.55+.07*i,.52+.05*(i%2),-.1,0,0,0,[1.2,.7,1]);kus(pr,kv(.8,.07,.3,.02),mat(0x8a5a3c),.4,1.65,-.65);for(const x of[.15,.45,.7])kus(pr,kv(.2,.34,.18,.04),lesk([0x3fae8a,0xffa62b,0x2f6fd6][Math.round(x*3)%3]),x,1.87,-.65);
 // kuchyňa
 kus(ku,kv(2,.72,.7,.04),mat(0xa5673f),0,.42,-.38);kus(ku,kv(2.08,.08,.78,.02),lesk(0xf4f1ea),0,.82,-.36);for(const x of[-.66,0,.66]){kus(ku,kv(.58,.55,.03,.01),mat(0x8a5030),x,.42,-.02);kus(ku,gu(.035,8),lesk(0xf0bf45),x+.18,.55,.02)}
 kus(ku,va(.3,.28,.34,24),lesk(0xe8433f),.52,1.04,-.3);kus(ku,va(.32,.32,.05,24),lesk(0xb9c3d0),.52,1.24,-.3);kus(ku,gu(.06),mat(0x222a38),.52,1.3,-.3);const para=[...Array(8)].map(()=>kus(ku,gu(.09,10),sklo(0xffffff,.4),.52,1.4,-.3));
 kus(ku,kv(.7,.05,.5,.02),ch,-.5,.87,-.35);kus(ku,va(.035,.035,.5,10),ch,-.5,1.12,-.65);kus(ku,va(.03,.03,.34,8),ch,-.5,1.36,-.5,PI/2);const tk=prud(ku,-.5,1.34,.9,-.34,.028);kus(ku,va(.16,.14,.18,16),lesk(0x2f6fd6),-.5,.96,-.34);
 for(let i=0;i<3;i++){kus(ku,va(.015,.015,.3,8),ch,-.1+i*.22,1.75,-.7);kus(ku,gu(.08,12),mat(0x59657a),-.1+i*.22,1.55,-.7,0,0,0,[1,1,.5])}
 // záchod
 kus(za,kv(.8,.6,.28,.08),bi,0,1.1,-.62);kus(za,va(.05,.05,.05,10),ch,.2,1.43,-.62);kus(za,va(.16,.22,.42,24),bi,0,.28,-.3);kus(za,va(.42,.24,.3,32),bi,0,.6,-.2);kus(za,new T.TorusGeometry(.33,.075,12,36),bi,0,.76,-.2,PI/2);kus(za,va(.3,.3,.03,28),voda,0,.74,-.2);
 const vir=new T.Group();vir.position.set(0,.77,-.2);za.add(vir);for(const[r,a]of[[.22,0],[.14,2],[.07,4]])kus(vir,new T.TorusGeometry(r,.018,6,24,PI*1.3),sv(0xcfeeff),0,0,0,PI/2,0,a);
 kus(za,va(.09,.09,.2,16),lesk(0xffffff),-.75,.95,-.66,0,0,PI/2);kus(za,va(.02,.02,.3,8),ch,-.75,.95,-.7,0,0,PI/2);kus(za,kv(.18,.3,.02,.005),lesk(0xffffff),-.75,.73,-.58);kus(za,va(.13,.1,.22,14),mat(0xc4543c),.75,.17,-.3);for(let i=0;i<8;i++)kus(za,gu(.09,10),mat(0x3f8f4e),.75+.1*Math.cos(i*2.4),.34+.2*R(i),-.3+.09*Math.sin(i*2.4));
 // strecha a okolie
 kus(s,hranol(1.4,4.9,1.15),mat(0xf4d9a8),0,5.1,-.15,0,PI/2);{const g=new T.Group();strecha(g,0xb8442f,1.6,5.4,1.25,0);g.rotation.y=PI/2;g.position.set(0,5.1,-.15);s.add(g)}kus(s,kv(4.95,.5,1.5,.05),mat(0x8d7f74),0,.25,-.15);
 for(const[x,z,v]of[[-3.7,-1,1],[3.7,-1.2,1.1],[-4,-6,1.6],[4,-6,1.5]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-13-3*R(i),1.6+R(i+2));plot(s,-4.8,-2.8,.6);plot(s,2.8,4.8,.6);chodnik(s,1.6,1.8,30);trava(s,1800,-7,7,2.6,7);
 return{s,M,kv_,p,bub,para,tk,vir}})(),k2=kam(34);
// ========== 3: dvor s 28 kockami ==========
const s3=(()=>{const s=svet({sl:[-9,13,7],R0:11,n:['#1a2a66','#6a6ab0','#ffb080'],hm:0xc0a8b0,si:2.5});
 kus(s,kv(6.4,.08,9.4,.03),mat(0xcdbfa6,{roughness:1}),0,.03,0);
 const teleso=new T.MeshStandardMaterial({color:0x1a8ee8,transparent:true,opacity:.66,roughness:.1,envMapIntensity:1.2,emissive:0x0a4a8a,emissiveIntensity:.55,depthWrite:false}),hrana=sv(0xd8f4ff),K=[];
 for(let i=0;i<28;i++){const c=i%4,r=Math.floor(i/4),h=i<27?1:.74,g=new T.Group();g.position.set((c-1.5)*1.18,.08,(r-3)*1.18);s.add(g);const w=kus(g,new T.BoxGeometry(.96,h*.98,.96),teleso,0,h/2,0);w.castShadow=true;w.renderOrder=1;kus(g,new T.PlaneGeometry(.96,.96),sv(0x9fe2ff),0,h*.99+.002,0,-PI/2).castShadow=false;
  for(const a of[-.5,.5])for(const b of[-.5,.5]){kus(g,va(.016,.016,1,6),hrana,a,.5,b);kus(g,va(.016,.016,1,6),hrana,a,1,0,PI/2).position.set(a,b+.5,0);kus(g,va(.016,.016,1,6),hrana,0,b+.5,a,0,0,PI/2)}K.push(g)}
 if(K.length!==28)throw new Error('kociek je '+K.length);
 const p=clovek({tr:0xffa62b,typ:'kratke',vl:0x2a1c14,no:0x2f4a7a,s:.875});p.g.position.set(2.62,.07,1.5);p.g.rotation.y=-.3;s.add(p.g);
 dom(s,-5.4,-6,.45,0xf4d9a8,0xb8442f,1);dom(s,5.4,-7,-.45,0xc7d6e8,0x8a3b2d,1);for(const[x,z,v]of[[-4.6,-1,1],[4.7,-2,1.1],[-4.8,3.4,.9],[0,-9,1.6],[-2.6,-9.5,1.4],[2.8,-9,1.5]])strom(s,x,z,v,Math.round(x*2+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));plot(s,-4.6,4.6,-5.2);trava(s,2500,-9,-3.4,-5,9);trava(s,2500,3.4,9,-5,9);trava(s,900,-3.4,3.4,5,10);
 for(let i=0;i<150;i++){const x=(i%2?1:-1)*(3.5+2*R(i)),z=-5+12*R(i+77);kus(s,gu(.08,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),x,.12,z)}
 return{s,K,p}})(),k3=kam(34);
// ========== 4: studňa ==========
const s4=(()=>{const s=svet({sl:[-7,9,8],R0:10,n:['#24306e','#8a5a9a','#ffac6a'],hm:0xc09aa8,si:2.6}),dr=mat(0x7a4a2a),kam_=[0xb9b0a4,0xa59c92,0xcfc4b4];
 const st=new T.Group();st.position.set(.45,0,0);s.add(st);for(let r=0;r<5;r++)for(let i=0;i<16;i++){const a=(i+(r%2)*.5)*PI/8;kus(st,kv(.36,.22,.24,.07),mat(kam_[(i+r*2)%3],{roughness:1}),Math.sin(a)*.86,.13+r*.23,Math.cos(a)*.86,0,a,0)}
 kus(st,va(.75,.75,.04,32),mat(0x0e2a48,{roughness:.1}),0,.9,0);kus(st,new T.TorusGeometry(.86,.09,10,40),mat(0x8d7f74),0,1.22,0,PI/2);
 for(const x of[-1,1])kus(st,kv(.15,2.7,.15,.03),dr,x*.95,1.4,0);{const g=new T.Group();strecha(g,0xb8442f,2.5,1.9,.7,0);g.position.y=2.68;st.add(g)}
 const valec=new T.Group();valec.position.set(0,1.95,0);st.add(valec);kus(valec,va(.15,.15,1.8,16),mat(0xa5673f),0,0,0,0,0,PI/2);for(let i=0;i<9;i++)kus(valec,new T.TorusGeometry(.16,.025,8,24),mat(0xd8b878),-.2+i*.05,0,0,0,PI/2);
 const klu=new T.Group();klu.position.set(-1.1,0,0);valec.add(klu);const zel=lesk(0x39435a);kus(klu,va(.04,.04,.2,8),zel,0,0,0,0,0,PI/2);kus(klu,kv(.07,.24,.07,.02),zel,-.1,.1,0);kus(klu,va(.05,.05,.28,10),dr,-.25,.2,0,0,0,PI/2);
 const lano=kus(st,va(.022,.022,1,8),mat(0xd8b878),0,0,0);const ved=new T.Group();st.add(ved);kus(ved,va(.28,.22,.42,20),mat(0x9a6236),0,0,0);for(const y of[-.12,.12])kus(ved,new T.TorusGeometry(.26+y*.12,.02,6,28),zel,0,y,0,PI/2);kus(ved,va(.25,.25,.02,20),sv(0x6fc4ff),0,.215,0);kus(ved,new T.TorusGeometry(.26,.015,6,20,PI),zel,0,.2,0);
 const kvap=[...Array(5)].map(()=>kus(st,gu(.035,8),sv(0xbfe8ff),0,0,0));
 const p=clovek({tr:0x3f7fbd,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x4a3f38,s:1.25});p.g.position.set(-1.55,0,0);p.g.rotation.y=.9;s.add(p.g);
 dom(s,3.3,-5,-.35,0xf6e6c2,0xa65a42,.95);for(const[x,z,v]of[[-3.3,-3,1.1],[-1.6,-7,1.4],[5,-2,.9],[-5,-7,1.6],[1,-8,1.5]])strom(s,x,z,v,Math.round(x*2+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-13-3*R(i),1.6+R(i+2));plot(s,-4.6,4.6,-2);
 // záhony
 for(const x of[-2.7,2.55])for(let r=0;r<2;r++){const bx=x+r*(x<0?-.75:.75);kus(s,kv(.55,.14,2.6,.06),mat(0x6b4630),bx,.07,.4);for(let i=0;i<6;i++){const z=-.7+i*.43;for(let j=0;j<5;j++)kus(s,gu(.09,8),mat(r?0x4f9b45:0x67b04c),bx+.1*Math.cos(j*1.3),.2+.03*j,z+.1*Math.sin(j*1.3));if(!r)kus(s,gu(.07,10),lesk(0xe8433f),bx+.09,.27,z+.1)}}
 for(let i=0;i<5;i++){const x=-.3+i*.45-((i>2)?0:.3);kus(s,va(.03,.03,.5,6),mat(0x3f8f4e),x+1.1,.25,1.75+.2*R(i));kus(s,gu(.13,12),mat(0xffc53d),x+1.1,.55,1.75+.2*R(i),0,0,0,[1,1,.4]);kus(s,gu(.055,8),mat(0x6b4630),x+1.1,.55,1.82+.2*R(i))}
 trava(s,2400,-6,6,1.2,7,(x,z)=>Math.abs(x)>2.2&&z<1.8);
 return{s,p,valec,lano,ved,kvap}})(),k4=kam(34);
// ========== 5: fontána ==========
const s5=(()=>{const s=svet({sl:[-6,10,9],R0:11,...VE}),kam_=mat(0xe9dfcb);
 dom(s,-4.2,-6.5,.3,0xc7d6e8,0x8a3b2d,.95);dom(s,4.2,-6.8,-.3,0xf4d9a8,0xb8442f,.95);dom(s,0,-10,0,0xe8b4a0,0xa65a42,1.05);for(const[x,z,v]of[[-3.9,-2.6,.9],[3.9,-2.8,1],[-2.4,-10,1.4],[2.6,-10.5,1.5],[6.5,-8,1.6],[-6.5,-8,1.6]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));
 kus(s,kv(9,.1,7,.03),mat(0xc9bba8,{roughness:1}),0,.02,0);for(let i=-6;i<7;i++)for(let j=-4;j<5;j++)kus(s,kv(.66,.02,.66,.02),mat((i+j)%2?0xd8cbb6:0xbfae9c),i*.7,.08,j*.7).castShadow=false;
 const f=new T.Group();f.position.set(0,0,-1.1);s.add(f);kus(f,new T.LatheGeometry([[0,0],[1.75,0],[1.95,.18],[1.85,.3],[1.92,.62],[2.02,.7],[1.72,.72],[1.66,.3],[0,.26]].map(p=>new T.Vector2(...p)),48),mat(0xe9dfcb,{side:T.DoubleSide}),0,.08,0);kus(f,va(1.68,1.68,.04,48),voda,0,.62,0);
 kus(f,va(.2,.32,1.6,20),kam_,0,1.1,0);kus(f,new T.LatheGeometry([[0,0],[.3,.02],[.9,.3],[.92,.4],[.8,.38],[0,.24]].map(p=>new T.Vector2(...p)),40),mat(0xfbf3e0,{side:T.DoubleSide}),0,1.82,0);kus(f,va(.8,.8,.03,36),voda,0,2.13,0);kus(f,va(.09,.14,.7,14),kam_,0,2.5,0);kus(f,gu(.16),lesk(0xf0bf45),0,2.9,0);
 const k=[...Array(220)].map((_,i)=>kus(f,gu(.035+.025*R(i),8),sv([0xbfe8ff,0x8fd8ff,0xe8f8ff][i%3]),0,0,0));k.forEach(o=>o.castShadow=false);
 lampa(s,-2.9,.6);lampa(s,2.9,.6,PI);const l=[clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c}),clovek({tr:0xffa62b,typ:'strapate',vl:0x2a1c14,s:.75})];l.forEach((p,i)=>{p.g.position.set(i?1.75:-1.75,.09,1.3);p.g.rotation.y=i?-.3:.3;s.add(p.g)});
 const m=maskot();m.g.position.set(0,.09,1.9);m.g.scale.setScalar(1.1);s.add(m.g);trava(s,1200,-7,7,3.7,7);return{s,m,l,k}})(),k5=kam(34);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=s0;z.m.z(t);z.tec(t);z.m.g.rotation.y=.2+.14*Math.sin(t*2);z.m.te.rotation.z=.06*Math.sin(t*2.6);poza(z.m,[.2,1.9+.3*Math.sin(t*5),.3],[.5,1.7+.3*Math.sin(t*5+2),.5]);
  z.bub.forEach((b,i)=>{const f=(t*(.12+.1*R(i))+R(i+5))%1;b.position.set(-1.9+3.8*R(i+2)+.12*Math.sin(t*2+i),1.2+f*3.4,-.5+1.2*R(i+8))});z.k.position.y=1.19+.04*Math.sin(t*3);z.k.rotation.z=.12*Math.sin(t*2.4);z.peny.forEach((p,i)=>p.scale.setScalar(1+.09*Math.sin(t*3+i)));
  pohlad(k0,[mix(2.4,-1.2,u),mix(4,3.5,u),mix(14.6,13,u)],[0,1.95,0],-170);return[z.s,k0]},text:t=>{cislo(t+.5,'76 litrov',555,200,ZL);riadok('pitnej vody doma',64,634,50,'#fff',700,os(t+1,.2,.5));riadok('na človeka za deň',64,698,50,MO,700,os(t,2.6,2.9));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=s1;z.tec(t);z.P.forEach((g,i)=>g.scale.setScalar(Math.max(.001,pruz(t,-.1+i*.14,.35))));pohlad(k1,[mix(-1.3,.9,u),mix(4.6,4.2,u),mix(15.6,14.6,u)],[0,1.95,0],-120);return[z.s,k1]},text:t=>{titul(t,['7 plných vedier','a kus ôsmeho'],430,100);riadok('ôsme je naplnené na 60 %',64,620,48,MO,700,os(t,1.4,1.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=s2,kedy=[.7,1.3,1.85,2.45];z.M.forEach(({g,l},i)=>{const k=os(t,kedy[i],kedy[i]+.2),p=Math.sin(clamp((t-kedy[i])/.5)*PI);l.material.opacity=.12+.3*k;g.position.z=.45*p});
  z.kv_.forEach((o,i)=>{const f=(t*2.3+R(i))%1,a=i*2.4,r=R(i+9)*(.14+f*.2);o.position.set(-.1+Math.cos(a)*r,1.58-f*1.35,-.5+Math.sin(a)*r+f*.2)});z.p.z(1,t,2);poza(z.p,[.3,2.6+.2*Math.sin(t*11),.9],[.3,2.6-.2*Math.sin(t*11),.9]);
  z.bub.rotation.z=-t*7;z.tk(t);z.vir.rotation.y=t*8;z.para.forEach((o,i)=>{const f=(t*.7+i/8)%1;o.position.set(.52+.12*Math.sin(i*3+t*3),1.3+f*.65,-.3);o.scale.setScalar(.4+f)});
  pohlad(k2,[mix(-2,1.6,u),mix(4.4,4,u),mix(18.6,17.8,u)],[0,3,0],-110);return[z.s,k2]},text:t=>{titul(t,['Počíta sa'],420,96);const kedy=[.7,1.3,1.85,2.45];[['sprcha',[-1.18,2.9,.6]],['pranie',[1.18,2.9,.6]],['varenie',[-1.18,.6,.6]],['splachovanie',[1.18,.6,.6]]].forEach(([n,p],i)=>stitok(k2,p,n,{f:ZL,v:44,dy:-22,a:os(t,kedy[i],kedy[i]+.2)}));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=s3;z.K.forEach((g,i)=>g.scale.y=Math.max(.001,pruz(t,-.6+i*.022,.35)));z.p.z(1,t,1);const w=.25*Math.sin(t*8);poza(z.p,[.2,.25],[.4,2.5+w,.3]);pohlad(k3,[mix(5.5,2.2,u),mix(13.5,12,u),mix(20.5,19,u)],[.3,0,-.2],-190);return[z.s,k3]},text:t=>{riadok('takmer',64,432,58,'#fff',700,os(t+.3,0,.2));cislo(t+.5,'28 000',590,190,ZL);riadok('litrov za rok',64,664,56,'#fff',700,os(t+.2,0,.2));riadok('1 kocka má hranu 1 m = 1 000 litrov',64,1562,28,'#ffffffe8',500,os(t,.3,.6));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=s4,a=t*4.2;z.valec.rotation.x=a;const y=1.14+.2*os(t,0,d);z.ved.position.set(0,y,0);z.ved.rotation.z=.07*Math.sin(t*5);z.lano.position.set(0,(y+.45+1.82)/2,.0);z.lano.scale.y=Math.max(.02,1.82-(y+.45));
  z.kvap.forEach((o,i)=>{const f=(t*1.6+i/5)%1;o.position.set(.14*Math.cos(i*2.4),y-.2-f*f*(y-1),.18)});z.p.z(1,t,3);poza(z.p,[.35,.3,.2],[2.25+.22*Math.cos(a),-.02+.05*Math.sin(a),0]);
  pohlad(k4,[mix(-1.8,1,u),mix(4,3.5,u),mix(13.6,12.6,u)],[0,1.65,0],-150);return[z.s,k4]},text:t=>{titul(t+.3,['Vlastná studňa','sa neráta'],450,108);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,z=s5,w=Math.sin(t*2.4);z.m.z(t);z.m.g.position.y=.09+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.5],[.3,2.85+.2*Math.sin(t*8),.1]);
  z.k.forEach((o,i)=>{const f=(t*(.75+.2*R(i))+R(i+3))%1,a=i*2.39996,h=i<130,r=h?.1+f*(.9+.15*R(i)):.86+f*.45;o.position.set(Math.cos(a)*r,h?2.9+1.15*f*(1-f)*4*.55-f*.75:2.14-f*f*1.5,Math.sin(a)*r)});
  z.l.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i?[.3,.3]:[.3,q,.1],i?[.3,q,.1]:[.3,.3])});
  pohlad(k5,[mix(1.4,-1.2,u),mix(4.4,3.9,u),mix(16,14.6,u)],[0,1.8,0],-80);return[z.s,k5]},text:t=>{titul(t,['Koľko vody','miniete vy?'],450,116);adresa(t-2,'mesto',1480);zdroj('Hlas: umelá inteligencia',os(t,2.2,2.5));if(t<2.2)zdroj(Z,1-os(t,1.9,2.2))}}]);
