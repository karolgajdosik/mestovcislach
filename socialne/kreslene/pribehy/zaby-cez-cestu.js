import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,oko,clovek,maskot,poza,svet,strom,smrek,trava,lampa,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const Z='Zdroj: TASR, 28. 3. 2025',ZL='#ffd23e',V3=(x,y,z)=>new T.Vector3(x,y,z);
/** Auto otočené nosom doprava (+x). txt = nápis na boku. */
const auticko=({c=0xf6f4ee,pas,txt,maj,bg='#1b3f9a'}={})=>{const g=new T.Group(),b=lesk(c),sk=new T.MeshPhysicalMaterial({color:0x6fb4dc,roughness:.08,envMapIntensity:1.4}),K=[],S=[],BR=[];
 kus(g,kv(2.8,.62,1.2,.22),b,0,.66,0);kus(g,kv(1.55,.58,1.12,.22),b,-.2,1.14,0);
 for(const q of[-1,1]){kus(g,kv(.6,.33,.02,.08),sk,-.54,1.16,q*.562);kus(g,kv(.56,.33,.02,.08),sk,.14,1.16,q*.562);kus(g,kv(.2,.05,.03,.01),mat(0x222a38),-.3,.88,q*.605);
  if(pas)kus(g,kv(2.6,.1,.02,.005),lesk(pas),0,.91,q*.6);
  if(txt)napis(g,txt,0,.67,q*.612,1.62,{v:76,bg,pomer:5.4,ry:q>0?0:PI});
  for(const x of[-.9,.9]){const k=new T.Group();k.position.set(x,.34,q*.57);kus(k,va(.34,.34,.2,28),mat(0x14181f),0,0,0,PI/2);kus(k,va(.18,.18,.22,20),lesk(0xc9ccd2),0,0,0,PI/2);for(let i=0;i<5;i++)kus(k,va(.028,.028,.23,8),mat(0x59657a),Math.cos(i*1.257)*.1,Math.sin(i*1.257)*.1,0,PI/2);K.push(k);g.add(k)}
  kus(g,gu(.1,16),sv(0xfff0b8),1.39,.72,q*.38,0,0,0,[.45,1,1]);BR.push(kus(g,kv(.04,.14,.24,.015),mat(0xa01820),-1.4,.74,q*.38))}
 kus(g,kv(.02,.42,.92,.008),sk,.585,1.16,0,0,0,.02);kus(g,kv(.12,.16,1.22,.04),mat(0x2b3550),1.38,.45,0);kus(g,kv(.12,.16,1.22,.04),mat(0x2b3550),-1.38,.45,0);
 if(maj){kus(g,kv(.5,.06,.9,.02),mat(0x222a38),-.2,1.46,0);for(const[z,f]of[[-.27,0x2a62ff],[.27,maj]]){const e=kus(g,kv(.34,.14,.36,.05),sv(f),-.2,1.55,z);S.push([e,svit(g,f,-.2,1.6,z,1.3,.6)])}}
 return{g,K,BR,z(t){S.forEach(([e,v],i)=>{const on=Math.sin(t*11+i*PI)>0;v.material.opacity=on?.8:.1;e.scale.setScalar(on?1.08:.95)})},brzdi(k){BR.forEach(e=>e.material=k?sv(0xff2a2a):mat(0xa01820))}}};
/** Žaba hlavou k +z. f(t,h) : h = fáza skoku 0..1 (0 = sedí). Vracia {g, f}. */
const zaba=(s,m=1,c=0x4fbf3a)=>{const g=new T.Group(),te=new T.Group(),Zc=lesk(c),Tm=lesk(new T.Color(c).multiplyScalar(.62).getHex()),Br=mat(0xe4f59a,{roughness:.6});g.add(te);
 const t=new T.Group();t.position.y=.25;t.rotation.x=-.3;te.add(t);kus(t,gu(.27,32),Zc,0,0,-.05,0,0,0,[1,.72,1.2]);kus(t,gu(.22,24),Br,0,-.055,.07,0,0,0,[1,.7,1.15]);for(const[x,y,z,r]of[[-.1,.17,-.1,.05],[.12,.16,-.18,.04],[.02,.19,-.02,.032]])kus(t,gu(r,12),Tm,x,y,z,0,0,0,[1,.45,1.2]);
 const h=new T.Group();h.position.set(0,.4,.22);te.add(h);kus(h,gu(.23,32),Zc,0,0,0,0,0,0,[1.3,.74,1]);kus(h,gu(.19,24),Br,0,-.075,.06,0,0,0,[1.3,.55,.92]);
 const oci=[-1,1].map(q=>{kus(h,gu(.125,24),Zc,q*.16,.15,.03);return oko(h,q*.16,.19,.13,1,0x6a5208)});
 const us=kus(h,new T.TorusGeometry(.2,.012,8,28,PI*.62),mat(0x1e4a18),0,.13,.205,.22,0,PI*1.19);us.castShadow=false;for(const q of[-1,1])kus(h,gu(.014,8),mat(0x1e4a18),q*.035,.035,.23);
 const zadne=[-1,1].map(q=>{const st=new T.Group();st.position.set(q*.2,.23,-.17);te.add(st);kus(st,ka(.09,.2),Zc,q*.08,0,.08,PI/2-.15,q*.35,0).rotation.order='YXZ';const ly=new T.Group();ly.position.set(q*.15,-.02,.2);st.add(ly);kus(ly,ka(.052,.24),Zc,q*.03,-.07,-.11,PI/2+.4,0,0);const ch=new T.Group();ch.position.set(q*.05,-.18,-.2);ly.add(ch);for(const a of[-.45,0,.45]){kus(ch,ka(.022,.22),Zc,Math.sin(a+q*.3)*.12,0,Math.cos(a+q*.3)*.12,PI/2,a+q*.3,0).rotation.order='YXZ';kus(ch,gu(.034,8),Zc,Math.sin(a+q*.3)*.25,0,Math.cos(a+q*.3)*.25)}return{st,ly,ch}});
 for(const q of[-1,1]){kus(te,ka(.045,.17),Zc,q*.2,.17,.19,-.35,0,q*.35);for(const a of[-.5,0,.5])kus(te,ka(.018,.08),Zc,q*.25+Math.sin(a)*.06,.03,.27+Math.cos(a)*.05,PI/2,a,0).rotation.order='YXZ'}
 g.scale.setScalar(m);s.add(g);return{g,f(cas,sk=0){const v=Math.sin(PI*clamp(sk));te.position.y=.42*v;te.rotation.x=-.35*Math.cos(PI*clamp(sk))*v;zadne.forEach(z=>{z.st.rotation.x=.75*v;z.ly.rotation.x=-.9*v;z.ch.rotation.x=.4*v});const b=((cas*1+g.position.x*.7+3)%2.4)/.16,k=b>0&&b<1?Math.sin(b*PI):0;oci.forEach(o=>o.scale.y=1-.9*k);h.scale.y=1+.04*Math.sin(cas*7+g.position.x*3)}}};
/** Skáče z a do b: n skokov za dobu od t0 po t1. */
const skoky=(z,t,a,b,t0,t1,n,y=.03)=>{const k=clamp((t-t0)/(t1-t0))*n,i=Math.floor(k),f=k-i,h=k>=n?0:clamp((f-.15)/.7),p=(Math.min(n,i)+(k>=n?0:os(h,0,1)))/n;z.g.position.set(mix(a[0],b[0],p),y,mix(a[1],b[1],p));z.f(t,h)};
const cesta=(s,z,w)=>{kus(s,new T.BoxGeometry(40,.08,w),mat(0x4c5064,{roughness:.95}),0,.01,z).castShadow=false;for(let x=-18;x<=18;x+=1.5)kus(s,new T.BoxGeometry(.75,.012,.08),mat(0xf0f0e8),x,.055,z).castShadow=false;for(const q of[-1,1])kus(s,new T.BoxGeometry(40,.05,.07),mat(0xe8e4d8),0,.05,z+q*(w/2-.12)).castShadow=false};
const vedro=zaby=>{const g=new T.Group(),m=lesk(0x2f7ad0);kus(g,new T.CylinderGeometry(.27,.21,.42,28,1,true),mat(0x2f7ad0,{roughness:.4,side:T.DoubleSide}),0,.21,0);kus(g,va(.215,.215,.03,28),m,0,.015,0);kus(g,new T.TorusGeometry(.27,.022,10,32),m,0,.42,0,PI/2);kus(g,new T.TorusGeometry(.27,.014,8,24,PI),mat(0xc9ccd2),0,.42,0);const Q=zaby?[[-.11,.06,.4],[.12,.02,-.35],[0,-.09,0]].map(([x,z,r])=>{const q=zaba(g,.42);q.g.position.set(x,.26,z);q.g.rotation.y=r;return q}):[];return{g,Q}};
const drz=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.33,0))};
const vesta=p=>{const c=mat(0xe9f23a,{roughness:.8}),r=lesk(0xdfe6ee);kus(p.te,new T.LatheGeometry([[.255,.08],[.262,.2],[.246,.36],[.21,.5],[.15,.58]].map(q=>new T.Vector2(...q)),36),mat(0xe9f23a,{roughness:.8,side:T.DoubleSide}),0,0,0,0,0,0,[1,1,.82]);for(const[y,q]of[[.15,.268],[.29,.263]])kus(p.te,va(q,q,.045,36),r,0,y,0,0,0,0,[1,1,.83])};
const okolie=(s,domy=true)=>{for(const[x,z,v]of[[-4.6,-4.5,1.1],[4.7,-4.2,1],[-6,-10,1.5],[6.2,-10.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(domy){domcek(s,-4.9,-8.2,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5,-8.6,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const rybnik=(s,x,z,rx,rz)=>{kus(s,va(1,1,.05,48),mat(0x9a8458,{roughness:1}),x,.012,z,0,0,0,[rx+.25,1,rz+.25]).castShadow=false;kus(s,va(1,1,.05,48),lesk(0x2f8fd0),x,.03,z,0,0,0,[rx,1,rz]).castShadow=false;
 for(let i=0;i<16;i++){const a=PI*.95+i/15*PI*1.1,px=x+Math.cos(a)*(rx+.08),pz=z+Math.sin(a)*(rz+.08),h=.6+.4*R(i);kus(s,va(.016,.022,h,6),mat(0x4f8a3a),px,h/2,pz);if(i%2)kus(s,ka(.045,.15),mat(0x7a4a22),px,h+.06,pz)}
 for(const[a,b]of[[-.45,.25],[.4,-.3],[.15,.4]])kus(s,va(.24,.24,.015,24),mat(0x3f9a46),x+a*rx,.065,z+b*rz);
 const V=[[-.2,.55],[.5,.25]].map(([a,b])=>{const g=new T.Group();g.position.set(x+a*rx,.08,z+b*rz);const sk=new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.5,roughness:.15});for(let i=0;i<16;i++){const u=i*2.4,q=.06*Math.sqrt(i),px=Math.cos(u)*q,pz=Math.sin(u)*q;kus(g,gu(.065,12),sk,px,0,pz).castShadow=false;kus(g,gu(.028,8),mat(0x15181e),px,.045,pz)}s.add(g);return g});return V};
// ========== 0: žaby pri ceste večer ==========
const vecer={sl:[-6,7,9],R0:10,n:['#141c52','#6a4a90','#ff9a58'],hm:0x8a6a8a,si:2.5};
const z0=(()=>{const s=svet(vecer);okolie(s);cesta(s,-.2,2.6);trava(s,1700,-7,7,-7,-1.7);trava(s,900,-7,7,1.25,8);lampa(s,-2.8,-1.9);
 const p=clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c});vesta(p);p.g.scale.setScalar(1.3);p.g.position.set(.95,.02,-1.6);p.g.rotation.y=-.35;s.add(p.g);const v=vedro();v.g.scale.setScalar(1.15);s.add(v.g);
 const Q=[zaba(s,1.35),zaba(s,1.15,0x6cc832),zaba(s,1.05,0x3ea63c),zaba(s,.95)];return{s,p,v,Q}})(),k0=kam(35);
// ========== 1: k vode ==========
const z1=(()=>{const s=svet({sl:[-6,10,8],R0:10,n:['#3a70c0','#98c4ee','#ffe0a8'],hm:0xd0d4d8,si:3});okolie(s);trava(s,2200,-7,7,-7,8,(x,z)=>((x-.9)/2.1)**2+((z+.9)/1.9)**2<1);const V=rybnik(s,.9,-.9,1.75,1.55);
 const t=new T.Group();t.position.set(-1.55,0,-.2);t.rotation.y=.18;s.add(t);kus(t,va(.06,.07,1.1,10),mat(0x6a4228),0,.55,-.05);kus(t,kv(.86,2.2,.1,.2),lesk(0xfffdf6),0,2.1,0);kus(t,va(.085,.085,1.25,20),mat(0xd8dfe8),-.1,1.9,.06);kus(t,gu(.17,20),lesk(0xe8342a),-.1,1.3,.08);const st=kus(t,va(.062,.062,1,16),lesk(0xe8342a),-.1,1.5,.12);for(let i=0;i<7;i++)kus(t,kv(.14,.025,.02,.008),mat(0x2b3550),.14,1.55+i*.16,.06);
 const sl=new T.Group();sl.position.set(0,2.92,.09);t.add(sl);kus(sl,gu(.17,24),sv(0xffc21a),0,0,0,0,0,0,[1,1,.4]);for(let i=0;i<8;i++){const a=i*PI/4;kus(sl,ka(.022,.07),sv(0xffc21a),Math.cos(a)*.27,Math.sin(a)*.27,0,0,0,a-PI/2)}svit(sl,0xffd860,0,0,.1,1,.6);
 const Q=[zaba(s,1.25),zaba(s,1.05,0x6cc832),zaba(s,.95,0x3ea63c)];return{s,st,sl,Q,V}})(),k1=kam(35);
// ========== 2: zábrana a vedrá ==========
const z2=(()=>{const s=svet({sl:[-6,9,9],R0:10,n:['#243478','#7a78c0','#ffc890'],hm:0xc8a8a0,si:2.7});okolie(s);cesta(s,-.2,2.4);trava(s,1400,-7,7,-7,-1.6);trava(s,1300,-7,7,1.3,8);
 const f=new T.MeshStandardMaterial({color:0x4fa888,roughness:.22,side:T.DoubleSide});for(let i=0;i<14;i++){const x=-3.5+i*.5;if(i<13){kus(s,kv(.52,.36,.025,.01),f,x+.25,.2,1.6,.04*(i%2?1:-1),0,0)}kus(s,va(.028,.022,.55,8),mat(0xc99a62),x,.27,1.63);kus(s,va(.036,.036,.04,8),lesk(0xd8152f),x,.55,1.63)}
 const p=clovek({tr:0x3f7fd0,typ:'kratke',vl:0x2a1c14});vesta(p);p.g.scale.setScalar(1.3);s.add(p.g);const v=vedro(true);v.g.scale.setScalar(1.15);s.add(v.g);
 const a=auticko({c:0x3f7fd0});a.g.scale.setScalar(.85);s.add(a.g);const Q=[zaba(s,1.15),zaba(s,.95,0x6cc832),zaba(s,1,0x3ea63c)];return{s,p,v,a,Q}})(),k2=kam(35);
// ========== 3: pod Tatrami ==========
const z3=(()=>{const s=svet({sl:[-8,10,7],R0:10,n:['#2a58a8','#80b0e4','#f8dcc0'],hm:0xb8c4dc,si:2.9});
 [[-13,6.5,4.6],[-8.5,9,5],[-4,7.4,4.2],[.3,10.4,5.4],[5,8,4.4],[9,9.4,5],[14,6.8,4.6]].forEach(([x,h,r],i)=>{const z=-27-2*R(i),hora=(r0,h0,y,c)=>{const e=kus(s,new T.ConeGeometry(r0,h0,7),new T.MeshStandardMaterial({color:c,roughness:1,flatShading:true,fog:false}),x,y,z,0,i*1.3,0);e.castShadow=false};hora(r,h,h/2,[0x6f7fa8,0x5d6c96,0x8290b4][i%3]);hora(r*.47,h*.46,h*.775,0xffffff)});
 for(let i=0;i<22;i++)smrek(s,-16+i*1.5,-13-4*R(i),.6+.4*R(i+2));for(const[x,z,c,k]of[[-3.6,-7,0xf4d9a8,0xb8442f],[3.7,-7.6,0xc7d6e8,0x8a3b2d]])domcek(s,x,z,c,k,x<0?.3:-.3,1.4);trava(s,2400,-7,7,-6,8);
 const t=new T.Group();t.position.set(0,0,-.9);s.add(t);for(const x of[-1.2,1.2])kus(t,va(.08,.09,1.9,10),mat(0x6a4228),x,.95,-.09);kus(t,kv(3.25,1.3,.14,.1),mat(0x6a3a22),0,2.15,0);kus(t,kv(3.05,1.1,.16,.08),mat(0xfffaf0,{emissive:0x222222}),0,2.15,.01);napis(t,'asi 6\u00a0500 žiab',0,2.15,.1,2.9,{v:80,f:'#1d6b22',pomer:3.4});
 const u=new T.Group();u.position.set(1.45,0,1.2);u.rotation.y=-.2;s.add(u);kus(u,va(.028,.032,.6,8),mat(0x6a4228),0,.3,-.03);kus(u,kv(.92,.34,.06,.05),lesk(0xfff2a8),0,.68,0);napis(u,'ukážka',0,.68,.04,.86,{v:120,f:'#1c2a50',pomer:2.8});
 const Q=[[-1.6,.5,1.05,.5],[-.95,1.55,1,.2],[-.3,.35,1,-.1],[.15,1.5,.95,-.3],[.6,.4,.9,-.35]].map(([x,z,m,r],i)=>{const q=zaba(s,m,[0x4fbf3a,0x6cc832,0x3ea63c][i%3]);q.g.position.set(x,.03,z);q.g.rotation.y=r;return q});return{s,Q}})(),k3=kam(35);
// ========== 4: spomaľ ==========
const z4=(()=>{const s=svet(vecer);okolie(s);cesta(s,.3,2.6);trava(s,1500,-7,7,-7,-1.2);trava(s,900,-7,7,1.8,8);lampa(s,2.9,-1.5,PI);
 const a=auticko({c:0xe8433f});a.g.scale.setScalar(.9);s.add(a.g);const sv_=svit(s,0xfff0b8,0,.7,.4,1.6,.6);const Q=[[.95,.95,1.15,-.75],[1.45,-.25,1,-.5],[1.9,.9,.9,-.9]].map(([x,z,m,r],i)=>{const q=zaba(s,m,[0x4fbf3a,0x6cc832,0x3ea63c][i]);q.g.position.set(x,.06,z);q.g.rotation.y=r;return q});return{s,a,Q,sv_}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});okolie(s);trava(s,1800,-7,7,.2,9);trava(s,600,-7,7,-9,-4.5);rybnik(s,0,-2.2,2.8,1.7);
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.25);s.add(m.g);const Q=[[-1.5,.25,1.15,.45],[1.5,.15,1.1,-.45],[-1.05,-.75,.8,.25]].map(([x,z,v,r],i)=>{const q=zaba(s,v,[0x4fbf3a,0x6cc832,0x3ea63c][i]);q.g.position.set(x,.04,z);q.g.rotation.y=r;return q});const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));return{s,m,Q,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0,p=z.p;p.z(.6,t);p.h.rotation.x=.15;p.h.rotation.y=-.15+.1*Math.sin(t*2);poza(p,[.15,.25,.2],[.35+.05*Math.sin(t*3),.32,.35]);const h=drz(p,1);z.v.g.position.set(h.x,h.y-.74,h.z);z.v.g.rotation.z=.05*Math.sin(t*3);
  const Q=z.Q;Q[0].g.rotation.y=.35;skoky(Q[0],t,[-1.05,-.2],[-.5,.65],.2,d,3,.05);Q[1].g.rotation.y=.15;skoky(Q[1],t,[.25,-.55],[.35,.45],.5,d+.3,2,.05);Q[2].g.rotation.y=.9;skoky(Q[2],t,[-1.75,.85],[-1.3,1.15],.9,d+.5,2);Q[3].g.rotation.y=-.5;skoky(Q[3],t,[1.55,.7],[1.15,1.2],0,2,2);
  pohlad(k0,[mix(-1.1,.7,os(t,-.4,d)),mix(4.6,4,u),mix(13.4,12,u)],[0,1.3,.2],-200);return[z.s,k0]},
 text:(t,d)=>{titul(t+1,['Prečo ľudia','prenášajú žaby?'],440,96);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1,k=os(t,0,1.8);z.st.scale.y=mix(.2,.92,k);z.st.position.y=1.35+mix(.2,.92,k)/2;z.sl.rotation.z=t*.8;z.sl.scale.setScalar(1+.08*Math.sin(t*4));
  const Q=z.Q;[[0,[-1.6,1.9],[-.45,.7],0,3],[1,[.5,1.55],[1.4,.1],.35,3],[2,[-.85,-.15],[.55,-1.55],.15,3]].forEach(([i,a,b,t0,n])=>{Q[i].g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1])*.55;skoky(Q[i],t,a,b,t0,d+t0*.5,n,.06)});z.V.forEach((v,i)=>v.position.y=.08+.012*Math.sin(t*3+i*2));
  pohlad(k1,[mix(1.2,-.8,os(t,-.3,d)),mix(5.4,4.6,u),mix(13.8,12.4,u)],[0,1.3,0],-190);return[z.s,k1]},
 text:t=>{titul(t+.3,['Keď sa oteplí'],440,104);riadok('žaby putujú k vode,',64,550,64,ZL,700,os(t,.4,.7));riadok('kde kladú vajíčka',64,626,64,ZL,700,os(t,1.6,1.9));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,p=z.p;const auX=mix(-5.8,6.5,clamp(t/2.2));z.a.g.position.set(auX,.06,-.45);z.a.K.forEach(k=>k.rotation.z=-auX/.3);z.a.g.visible=t<2.25;
  const ide=os(t,2.1,d-.5),go=ide>0&&ide<.99?1:0;p.g.position.set(mix(-1.15,.9,ide),.07+.05*Math.abs(Math.sin(t*8))*go,mix(1.05,-.65,ide));p.g.rotation.y=mix(.25,1.1,os(t,2,2.6))-.85*os(t,d-1.1,d-.4);p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*8+j*PI)*go);p.z(.8,t);
  poza(p,[.15,.25,.2],[.45,.38,.35+.04*Math.sin(t*8)*go]);const h=drz(p,1);z.v.g.position.set(h.x,h.y-.74,h.z);z.v.g.rotation.z=.07*Math.sin(t*5);z.v.Q.forEach((q,i)=>q.f(t,0));
  z.Q.forEach((q,i)=>{const x=[-.2,.75,1.6][i];q.g.rotation.y=[-.9,.35,-.4][i];skoky(q,t,[x+.25,2.75+.2*i%2],[x,2.15],.5+i*.9,2.3+i*1.2,2)});
  pohlad(k2,[mix(-1,1.1,os(t,-.3,d)),mix(5.4,4.6,u),mix(13.8,12.6,u)],[0,1.2,.4],-190);return[z.s,k2]},
 text:(t,d)=>{titul(t+.3,['Cesta im stojí','v ceste'],430,94);riadok('Dobrovoľníci postavia zábranu',64,650,54,ZL,700,os(t,2.5,2.8));riadok('a žaby prenesú vo vedrách.',64,720,54,ZL,700,os(t,2.5,2.8));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3;z.Q.forEach((q,i)=>{const k=((t+i*.43)%2.1)/.6;q.f(t,k<1?k:0)});
  pohlad(k3,[mix(-1.5,1.3,os(t,-.3,d)),mix(4.4,3.8,u),mix(14.4,12.8,u)],[0,1.45,0],-180);return[z.s,k3]},
 text:t=>{titul(t+.3,['Mlynčeky','pod Tatrami'],430,96);riadok('preniesli v prvých rokoch',64,660,56,ZL,700,os(t,.4,.7));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,k=clamp((t+.15)/1.5),x=mix(-4.6,-1.4,1-(1-k)**2.2);z.a.g.position.set(x,.06+(k<1?0:0),.45);z.a.g.rotation.z=-.035*Math.sin(clamp((t-.9)/.8)*PI);z.a.K.forEach(w=>w.rotation.z=-x/.31);z.a.brzdi(t>.4);z.sv_.position.set(x+1.5,.68,.9);
  z.Q.forEach((q,i)=>{const h=((t+i*.5)%1.7)/.55;q.f(t,h<1?h:0)});
  pohlad(k4,[mix(-.6,.7,os(t,-.3,d)),mix(3.8,3.5,u),mix(13.4,12.6,u)],[0,1.2,.4],-190);return[z.s,k4]},
 text:t=>{titul(t+.3,['Vidíš žaby','na ceste?'],430,94);riadok('Spomaľ.',64,670,90,ZL,700,os(t,.3,.55));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.Q.forEach((q,i)=>{const h=((t+i*.6)%1.8)/.6;q.f(t,h<1?h:0)});
  z.hv.forEach((h,i)=>{const q=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*q,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(q*PI)});
  pohlad(k5,[mix(1.4,-1,os(t,-.5,d)),mix(4.4,4,u),mix(15.6,14.2,u)],[0,1.8,0],-60);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
