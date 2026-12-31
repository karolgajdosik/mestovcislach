import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,strom,smrek,trava,chodnik,lampa,plot,strecha,dom,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
import{stitok}from'../svet-svetielka.js';
const Z='Účtovné závierky 2 844 obcí za rok 2025, vlastný výpočet';
const ZL='#ffd23e',MO='#9fd4ff',ZLATO=lesk(0xffc23d),ZLATO2=lesk(0xe8a820);
const minca=(r=.13)=>{const g=new T.Group();kus(g,va(r,r,r*.3,24),ZLATO);kus(g,va(r*.66,r*.66,r*.34,20),ZLATO2);return g};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const urad=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 kus(g,kv(1.5,2.2,1.5,.05),c,0,4.4,.35);kus(g,kv(1.68,.16,1.68,.04),b,0,5.52,.35);kus(g,new T.ConeGeometry(1.15,1.3,4),lesk(0x3f8a78),0,6.25,.35,0,PI/4);kus(g,gu(.12),ZLATO,0,7,.35);
 kus(g,va(.42,.42,.08,32),mat(0xfffaf0),0,4.75,1.14,PI/2);kus(g,kv(.05,.28,.02,.01),mat(0x222a38),0,4.87,1.2);kus(g,kv(.22,.05,.02,.01),mat(0x222a38),.09,4.75,1.2);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,2.02,1.3,2.3,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const skaluj=(o,k,m=1)=>o.scale.setScalar(Math.max(.001,k)*m);
// ---------- sto mincí: 55 z daní, 26 transfery, 19 ostatné ==========
const SKUP=[55,26,19];if(SKUP.reduce((a,b)=>a+b)!==100)throw new Error('nie je sto');
const FARBY=[[0xffc62e,0xe8a514],[0x4ac8ff,0x2a9ad8],[0x58e08a,0x2fb866]];
/** Kamera kolmo na mriežku: P(x, y) prevedie bod obrazu na súradnice v rovine z = 0. */
const PPU=100,DIST=960/(Math.tan(PI/12)*PPU),P=(x,y)=>[(x-540)/PPU,(960-y)/PPU];
const celo=(k,t)=>{pohlad(k,[.9*Math.sin(t*.5),.3*Math.sin(t*.37),DIST-.4*os(t,0,6)],[0,0,0],0);return k};
const tmaIzba=()=>izba({bg:['#141c48','#2a3a78','#141a3c'],sl:[-5,7,12],si:2.2,R0:11,am:.6,hem:[0xfff0d8,0x2a2a4a],kon:0x6a9aff});
/** Mriežka 10 × 10: skup = ktorá skupina svieti, stred a krok v pixeloch obrazu. */
const mriezka=(s,skup,cx,cy,krok)=>{const od=SKUP.slice(0,skup).reduce((a,b)=>a+b,0),n=SKUP[skup],r=krok/PPU*.45,[X,Y]=P(cx,cy),[zl,zl2]=FARBY[skup];
 const d=kv(krok*10/PPU+.3,krok*10/PPU+.3,.14,.2);kus(s,d,mat(0x202a58,{roughness:.6}),X,Y,-.3);
 const M=[...Array(100)].map((_,i)=>{const sv_=i>=od&&i<od+n,g=new T.Group(),m=new T.Group();m.rotation.x=PI/2;g.add(m);kus(m,va(r,r,r*.3,28),sv_?mat(zl,{roughness:.3,envMapIntensity:.8,emissive:zl,emissiveIntensity:.28}):mat(0x56618e,{roughness:.5}));kus(m,va(r*.68,r*.68,r*.38,24),sv_?mat(zl2,{roughness:.3,emissive:zl2,emissiveIntensity:.25}):mat(0x434d76,{roughness:.5}));napis(g,'€',0,0,r*.2+.004,r*1.3,{v:400,f:sv_?'#fff8e0':'#8a94c0',pomer:1});g.position.set(X+(i%10-4.5)*krok/PPU,Y-(Math.floor(i/10)-4.5)*krok/PPU,sv_?.05:-.1);g.userData=sv_;s.add(g);return g});
 if(M.filter(g=>g.userData).length!==n||M.length!==100)throw new Error('zlý počet mincí');
 return t=>M.forEach((g,i)=>{const w=Math.sin(t*3.2-(i%10)*.45-Math.floor(i/10)*.3);if(g.userData){g.position.z=.06+.09*Math.max(0,w);g.rotation.y=.35*w;g.scale.setScalar(1.04)}else g.scale.setScalar(.92)})};
const hviezdy=(s,n=40)=>{const h=[...Array(n)].map((_,i)=>svit(s,[0xffd860,0x9fd4ff][i%2],0,0,0,.22,.7));return t=>h.forEach((e,i)=>{const k=(t*.09+R(i))%1;e.position.set((R(i+2)-.5)*11,-9+18*k,-2-R(i+5)*2);e.material.opacity=.6*Math.sin(k*PI)})};
const statna=(s,x,z,m=1)=>{const g=new T.Group(),b=mat(0xfbf4e6,{roughness:.8}),c=mat(0xe6d8bc,{roughness:.9});kus(g,kv(3.6,.18,2,.03),mat(0xb9b0a4),0,.09,0);kus(g,kv(3.3,.16,1.8,.03),mat(0xcfc6b8),0,.25,0);kus(g,kv(3,1.8,1.2,.03),c,0,1.23,-.2);for(let i=0;i<6;i++){const q=-1.35+i*.54;kus(g,va(.11,.13,1.8,20),b,q,1.23,.58);kus(g,kv(.32,.09,.32,.02),b,q,2.16,.58);kus(g,kv(.32,.09,.32,.02),b,q,.37,.58)}kus(g,kv(3.25,.3,1.75,.03),b,0,2.34,0);
 const t=new T.Shape([new T.Vector2(-1.66,0),new T.Vector2(1.66,0),new T.Vector2(0,.8)]),e=new T.ExtrudeGeometry(t,{depth:1.7,bevelEnabled:false});e.translate(0,0,-.85);kus(g,e,b,0,2.49,0);kus(g,va(.22,.22,.06,28),ZLATO,0,2.77,.87,PI/2);for(const q of[-.9,0,.9])kus(g,kv(.42,.9,.05,.18),sv(0xffd98a),q,1.05,.41);
 kus(g,va(.03,.03,1,8),mat(0x8d97a5),0,3.75,0);const vl=new T.Group();vl.position.set(0,4.05,0);g.add(vl);[0xf4f4f4,0x2a58c8,0xd8152f].forEach((f,i)=>kus(vl,kv(.66,.13,.03,.008),mat(f),.34,-i*.13+.13,0));g.userData=vl;g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const obluk=(n,s)=>[...Array(n)].map(()=>{const m=minca(.19);s.add(m);return m});
const let_=(M,t,od,k_,vys,r=.55,f=0)=>M.forEach((m,i)=>{const k=(t*r+i/M.length+f)%1;m.position.set(mix(od[0],k_[0],k),mix(od[1],k_[1],k)+vys*Math.sin(k*PI),mix(od[2],k_[2],k));m.rotation.set(PI/2+.4*Math.sin(t*4+i),t*4+i,0);m.scale.setScalar(Math.min(1,k*8,(1-k)*8)+.001)});
const krajina=(o={})=>{const s=svet({sl:[-6,10,9],R0:11,n:['#1c2c70','#6a78c0','#ffbc88'],hm:0xc0a8b0,si:2.3,...o});for(const[x,z,v]of[[-6,-9,1.5],[6.2,-9.5,1.6],[-5,-2.5,1],[5,-2.2,.95]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2));return s};
// ========== 0: mince tečú k úradu z troch strán ==========
const z0=(()=>{const s=krajina();urad(s,0,-2.6,.66);domcek(s,-4.3,-7,0xc7d6e8,0x8a3b2d,.3,1.6);domcek(s,4.5,-7.4,0xe8b4a0,0xa65a42,-.3,1.6);chodnik(s,.3,2.4,30);trava(s,2200,-7,7,1.7,9);
 const C=[[-3.1,1.3,.2],[3.1,1.3,.2],[.1,.25,2.9]],K=[[-.55,1.1,-1.2],[.55,1.1,-1.2],[0,.6,-1.5]],M=C.map(()=>obluk(9,s));
 const kopy=C.slice(0,3).map(([x,,z],i)=>{const g=new T.Group();g.position.set([-1.95,1.95,.1][i],0,[1,1,1.7][i]);s.add(g);for(const[dx,dz,n]of[[-.25,0,6],[.12,.12,9],[.36,-.15,4]])for(let j=0;j<n;j++){const m=minca(.19);m.position.set(dx+(R(j+dx*9)-.5)*.04,.05+j*.062,dz);g.add(m)}return g});
 return{s,C,K,M,kopy}})(),k0=kam(35);
// ========== 1: 55 zo 100 ==========
const z1=(()=>{const s=tmaIzba(),mr=mriezka(s,0,540,1028,68),hv=hviezdy(s);return{s,mr,hv}})(),k1=kam(30);
// ========== 2: dom a štát posielajú obci ==========
const z2=(()=>{const s=krajina({n:['#1a2a68','#5a78c0','#ffc496']});
 const d=dom(s,-1.45,-3.1,.5,0xf4d9a8,0xb8442f,.4);const st=statna(s,1.45,-3.1,.72);st.rotation.y=-.35;urad(s,0,1.1,.42);chodnik(s,2.3,1.3,30);trava(s,2200,-7,7,3.2,9);trava(s,900,-7,7,-6,-4.6);
 for(const[a,b]of[[-1.45,-.35],[1.45,.35]])for(let i=0;i<8;i++){const k=(i+.5)/8;kus(s,va(.16,.16,.03,16),mat(0xd8c8a4,{roughness:1}),mix(a,b,k),.02,mix(-2,.9,k))}
 const A=obluk(8,s),B=obluk(8,s);const p=osoba(s,0);p.g.position.set(-1.95,.05,-1.3);p.g.rotation.y=.6;p.g.scale.setScalar(.8);return{s,A,B,st,p}})(),k2=kam(35);
/** Vec pod horným stmavením obrazu trochu rozsvietime. */
const rozsviet=(o,k=.55)=>o.traverse(e=>{if(e.isMesh&&e.material.isMeshStandardMaterial){e.material=e.material.clone();e.material.emissive=e.material.color.clone();e.material.emissiveMap=e.material.map;e.material.emissiveIntensity=k}});
// ========== 3: 26 – transfery na školy ==========
const skola=()=>{const g=new T.Group(),c=mat(0xf0a860,{roughness:.9}),b=mat(0xfff6e2);kus(g,kv(3,1.6,1,.05),c,0,.8,0);strecha(g,0xb8442f,3.3,1.3,.6,1.6);kus(g,kv(.9,.8,.9,.04),c,0,2,.1);kus(g,new T.ConeGeometry(.72,.6,4),lesk(0x3f8a78),0,2.7,.1,0,PI/4);kus(g,gu(.19,16),ZLATO,0,2.1,.6);
 for(const x of[-1.1,-.6,.6,1.1])for(const y of[.5,1.15]){kus(g,kv(.36,.44,.05,.04),b,x,y,.5);kus(g,new T.PlaneGeometry(.26,.34),sv(0xffd98a),x,y,.53)}kus(g,kv(.56,.94,.08,.2),b,0,.47,.5);kus(g,kv(.4,.82,.1,.14),mat(0x7a3f22),0,.43,.53);napis(g,'ŠKOLA',0,1.36,.56,1,{v:120,f:'#1c2a50',bg:'#fff6e2',pomer:3.2});kus(g,va(1.9,2,.12,40),mat(0x86bd62,{roughness:1}),0,-.07,.1,0,0,0,[1,1,.5]);return g};
const z3=(()=>{const s=tmaIzba(),mr=mriezka(s,1,540,1074,58),hv=hviezdy(s);const sk=skola(),[x,y]=P(800,690);sk.position.set(x,y,0);sk.scale.setScalar(.98);sk.rotation.x=.12;s.add(sk);rozsviet(sk,.4);
 const zi=[0,1].map(i=>{const p=clovek({tr:i?0x3fae8a:0xd8152f,typ:i?'dlhe':'kratke',vl:i?0x7a3a1c:0x2a1c14});const[a,b]=P(i?1035:655,752);p.g.position.set(a,b,.6);p.g.scale.setScalar(.55);s.add(p.g);rozsviet(p.g,.35);return p});
 const M=obluk(5,s);M.forEach(m=>{});return{s,mr,hv,sk,zi,M}})(),k3=kam(30);
// ========== 4: 19 – poplatky a tržby ==========
const z4=(()=>{const s=tmaIzba(),mr=mriezka(s,2,540,1074,58),hv=hviezdy(s);const pr=new T.Group(),[x,y]=P(850,630);pr.position.set(x,y,.2);s.add(pr);const r1=lesk(0xff8fb0),r2=lesk(0xff7aa0);kus(pr,gu(.72,32),r1,.1,0,0,0,0,0,[1.2,1,1]);const hl=new T.Group();hl.position.set(-.7,.14,.3);hl.rotation.y=-.25;pr.add(hl);kus(hl,gu(.45),r1);kus(hl,va(.2,.22,.2,24),r2,-.06,-.07,.43,PI/2);for(const q of[-.13,.01])kus(hl,gu(.04,8),mat(0x7a2a44),q,-.07,.54);for(const q of[-.18,.18]){kus(hl,gu(.075,16),sv(0xffffff),q,.13,.39);kus(hl,gu(.045,12),mat(0x1a1420),q,.13,.45);kus(hl,new T.ConeGeometry(.16,.32,12),r2,q*1.5,.45,0,0,0,-q*2.2)}for(const q of[-.4,.55])for(const z of[-.3,.3])kus(pr,va(.14,.12,.34,12),r2,q,-.72,z);kus(pr,kv(.46,.04,.14,.015),mat(0x7a2a44),.12,.722,0);kus(pr,new T.TorusGeometry(.13,.035,8,20,PI*1.6),r2,1,.12,0);
 const M=obluk(4,s);rozsviet(pr,.4);return{s,mr,hv,pr,M}})(),k4=kam(30);
// ========== 5: záver ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.4,.95);for(const[x,z,v]of[[-4.8,-3.5,1.1],[4.9,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));domcek(s,-5,-7.5,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5.1,-7.8,0xe8b4a0,0xa65a42,-.3,1.7);for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2));chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.3);s.add(m.g);const lu=[osoba(s,0),osoba(s,2)];[[-1.6,.7,.25],[1.65,.7,-.25]].forEach(([x,z,r],i)=>{lu[i].g.position.set(x,.06,z);lu[i].g.rotation.y=r});
 const hv=[...Array(16)].map(()=>{const m=minca(.14);s.add(m);return m});return{s,m,lu,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.M.forEach((M,i)=>let_(M,t+2,z.C[i],z.K[i],i<2?1.6:.45,.5,i*.04));z.kopy.forEach((g,i)=>g.scale.y=1+.05*Math.sin(t*5+i*2));
  pohlad(k0,[mix(-1.4,1,os(t,-.5,d)),mix(7.2,6.2,u),mix(14.6,13,u)],[0,1.1,0],-200);return[z.s,k0]},
 text:t=>{titul(t+1,['Odkiaľ má obec','peniaze?'],440,108);zdroj(Z)}},
{veta:1,kres:(t)=>{const z=z1;z.mr(t);z.hv(t);return[z.s,celo(k1,t)]},
 text:t=>{titul(t+.5,['Zo 100 € v roku 2025'],400,70);cislo(t+.5,'55 €',600,190,ZL);riadok('bolo z daní',560,590,56,'#fff',700,os(t,.1,.4),480);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2;z.st.userData.rotation.y=.35*Math.sin(t*4);let_(z.A,t+2,[-1.45,1.5,-2.6],[-.2,1.5,.9],1.2,.55);let_(z.B,t+2,[1.45,2,-2.6],[.2,1.5,.9],1.2,.55,.06);z.p.z(1,t,1);poza(z.p,[.2,.2],[.3,2.2+.25*Math.sin(t*7),.2]);
  pohlad(k2,[mix(1.2,-.9,os(t,-.3,d)),mix(8.6,7.8,u),mix(14.4,13.2,u)],[0,.9,-.8],-200);return[z.s,k2]},
 text:t=>{titul(t+.3,['Medzi dane patrí'],430,90);
  stitok(k2,[-1.45,2.35,-3],'daň z nehnuteľností',{f:ZL,v:40,dy:56,dx:-40,a:os(t,.2,.45)});stitok(k2,[1.3,2.3,-2.6],'aj podiel z daní,',{pod:'ktoré vyberá štát',f:MO,v:40,dy:150,dx:40,a:os(t,1.3,1.55)});zdroj(Z)}},
{veta:3,kres:(t)=>{const z=z3;z.mr(t);z.hv(t);z.sk.rotation.y=.16*Math.sin(t*1.4);z.zi.forEach((p,i)=>{p.z(1,t,i);const q=2.2+.35*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[.3,q,.2],i?[.3,q,.2]:[.3,.3]);p.g.position.y=P(0,752)[1]+.07*Math.abs(Math.sin(t*5+i*1.7))});
  const a=P(1090,560),b=P(850,640);let_(z.M,t,[a[0],a[1],.8],[b[0],b[1],.7],.5,.6);return[z.s,celo(k3,t)]},
 text:t=>{titul(t+.5,['Transfery'],420,84);cislo(t+.5,'26 €',600,180,'#6fd4ff');riadok('napríklad od štátu',64,668,46,'#fff',700,os(t,.3,.6),560);riadok('na školy',64,724,46,'#fff',700,os(t,.45,.75),560);zdroj(Z)}},
{veta:4,kres:(t)=>{const z=z4;z.mr(t);z.hv(t);const[x,y]=P(850,630);z.pr.position.y=y+.07*Math.sin(t*4);z.pr.scale.setScalar(1.15*(1+.03*Math.max(0,Math.sin(t*5))));z.pr.rotation.y=.12*Math.sin(t*1.5);
  z.M.forEach((m,i)=>{const k=(t*.85+i/4)%1;m.position.set(x+.12,mix(P(0,420)[1],y+.72,k*k),.2);m.rotation.set(0,0,0);m.rotation.z=PI/2;m.rotation.y=t*5+i;m.scale.setScalar(k>.94?.001:1)});return[z.s,celo(k4,t)]},
 text:t=>{titul(t+.5,['Zvyšných'],420,84);cislo(t+.5,'19 €',600,180,'#7cf0a8');riadok('poplatky, tržby',64,668,46,'#fff',700,os(t,.3,.6),560);riadok('a ďalšie výnosy',64,724,46,'#fff',700,os(t,.45,.75),560);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i===1?[.3,q,.1]:[.3,.3],i===0?[.3,q,.1]:[.3,.3])});
  z.hv.forEach((h,i)=>{const k=(t*.3+R(i))%1;h.position.set((R(i+2)-.5)*7,5.5-5.3*k,-2+R(i+5)*2);h.rotation.set(PI/2,t*3+i,0);h.scale.setScalar(Math.min(1,k*6,(1-k)*6)+.001)});
  pohlad(k5,[mix(1.6,-1.2,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.4,u)],[0,2,0],0);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
