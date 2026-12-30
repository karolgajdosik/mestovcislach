import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,dom,strom,smrek,trava,chodnik,lampa,plot,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{dav,domcek,lavicka}from'../svet-mesto.js';
const Z='Zákon č. 369/1990 Zb., § 11a',ZL='#ffd23e',MO='#9fd4ff';
// ---------- veci ----------
const urna=()=>{const g=new T.Group(),b=lesk(0xd8152f),bi=lesk(0xf6f4ee),z=lesk(0xffc23d);kus(g,kv(1.9,.16,1.4,.05),mat(0x6b4630),0,.08,0);kus(g,kv(1.6,1.45,1.15,.1),bi,0,.88,0);kus(g,kv(1.7,.2,1.25,.07),b,0,1.68,0);kus(g,kv(1.66,.16,1.21,.05),b,0,.24,0);kus(g,kv(.78,.03,.12,.01),mat(0x14181f),0,1.79,0);
 napis(g,'REFERENDUM',0,1.02,.585,1.45,{v:80,f:'#c8102e',pomer:4.4});for(const x of[-.3,0,.3])kus(g,kv(.17,.05,.02,.008),z,x,.68,.585);
 const l=new T.Group();kus(l,kv(.62,.7,.025,.008),mat(0xfffdf5,{emissive:0x333025}),0,0,0);for(let i=0;i<4;i++){kus(l,new T.TorusGeometry(.04,.009,8,16),mat(0x2a3a6a),-.18,.2-i*.13,.02);kus(l,kv(.26,.025,.006,.002),mat(0x8a90a8),.07,.2-i*.13,.018)}kus(l,kv(.1,.016,.01,.003),mat(0x1a4ad0),-.18,.07,.032,0,0,.7);kus(l,kv(.1,.016,.01,.003),mat(0x1a4ad0),-.18,.07,.032,0,0,-.7);l.position.set(0,2.2,0);g.add(l);return{g,l,daj(t){const k=(t*.55)%1;l.position.y=mix(2.75,1.45,os(k,.15,.9));l.visible=k<.93;l.rotation.z=.08*Math.sin(k*9)}}};
const kostol=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf6ead0,{roughness:.9});kus(g,kv(1.7,5,1.7,.05),c,0,2.5,0);kus(g,kv(1.86,.18,1.86,.04),mat(0xc4a882),0,5.05,0);kus(g,gu(.95),lesk(0x3f8a78),0,5.55,0,0,0,0,[1,.85,1]);kus(g,va(.25,.32,.5,16),c,0,6.4,0);kus(g,new T.ConeGeometry(.36,1.1,16),lesk(0x3f8a78),0,7.15,0);kus(g,gu(.11),lesk(0xf0bf45),0,7.75,0);
 kus(g,va(.45,.45,.08,30),mat(0xfffaf0),0,4.1,.87,PI/2);kus(g,kv(.05,.3,.02,.01),mat(0x222a38),0,4.23,.93);kus(g,kv(.24,.05,.02,.01),mat(0x222a38),.1,4.1,.93);kus(g,kv(.45,.75,.06,.2),sv(0xffd98a),0,2.8,.86);kus(g,kv(.85,1.4,.1,.3),mat(0x6a3a22),0,.7,.86);
 kus(g,kv(3,2.8,3.4,.05),c,0,1.4,-2.4);kus(g,new T.ConeGeometry(2.5,1.7,4),mat(0xa84a34),0,3.6,-2.4,0,PI/4);g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const zastavky=(s,x0,x1,y,z,n=16)=>{for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),h=y-.35*Math.sin(u*PI);kus(s,new T.ConeGeometry(.13,.26,3),mat([0xffc53d,0xff4d6d,0x4aa8ff,0x5ad08a][i%4]),x,h-.12,z,PI,0,0,[1,1,.2]);if(i<n){const x2=mix(x0,x1,(i+1)/n),h2=y-.35*Math.sin((i+1)/n*PI);kus(s,va(.012,.012,Math.hypot(x2-x,h2-h),6),mat(0xf4ede0),(x+x2)/2,(h+h2)/2,z,0,0,Math.atan2(h2-h,x2-x)-PI/2)}}};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const namestie=o=>{const s=svet({sl:[-6,9,8],R0:11,...o});kostol(s,1.9,-8.5,1.05);
 dom(s,-4.3,-5.6,.45,0xf4d9a8,0xb8442f,.8);dom(s,5.6,-4.6,-.6,0xc7d6e8,0x8a3b2d,.75);dom(s,-7,-11,.2,0xe8b4a0,0xa65a42,.9);dom(s,7.5,-12,-.3,0xdfe6d2,0xb8442f,.9);dom(s,-1.8,-13,0,0xf6e6c2,0x8a3b2d,.85);
 for(const[x,z,v]of[[-3.3,-2.2,1],[3.7,-2,.85],[-4.5,-9,1.4],[4.6,-9,1.3]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-17-3*R(i),1.6+R(i+2));
 chodnik(s,0,9,40);zastavky(s,-3.2,3.2,4.1,-2.6);for(const q of[-3.2,3.2])kus(s,va(.05,.07,4.2,10),mat(0x6b4630),q,2.1,-2.6);
 lampa(s,-3,.8);lampa(s,3,.8,PI);const l=lavicka();l.position.set(-2.6,.06,-1.2);l.rotation.y=.4;l.scale.setScalar(.75);s.add(l);trava(s,1500,-8,8,4.7,9);
 for(const x of[-2.3,2.3]){kus(s,va(.34,.26,.38,20),mat(0xa65a42),x,.25,1.9);for(let i=0;i<14;i++){kus(s,gu(.1,10),mat(0x3f8f4e),x+(R(i)-.5)*.45,.5,1.9+(R(i+3)-.5)*.4);kus(s,gu(.065,8),mat([0xff4d6d,0xffc53d,0xffffff][i%3]),x+(R(i+5)-.5)*.5,.6,1.9+(R(i+9)-.5)*.45)}}return s};
// ---------- 0: námestie ----------
const n0=(()=>{const s=namestie({n:['#1c2c70','#8a5aa0','#ffb070'],hm:0xc89890,si:2.8});const u=urna();u.g.position.set(.2,.06,0);s.add(u.g);
 const m=maskot();m.g.position.set(-1.45,.06,1.2);s.add(m.g);const P=[[-3.6,-.4,-1.9,.2],[3.9,.6,1.75,.7],[-3.8,-2,-1.5,-1],[3.6,-1.6,1.45,-.9],[4.4,2.2,1.9,2.1]].map(([x0,z0,x1,z1],i)=>({p:osoba(s,i),x0,z0,x1,z1}));return{s,u,m,P}})(),k0=kam(35);
const chodza=(p,x0,z0,x1,z1,k,t,i)=>{p.g.position.set(mix(x0,x1,k),.06,mix(z0,z1,k));const ide=k<.995,w=ide?Math.sin(t*9+i):0;p.g.rotation.y=ide?Math.atan2(x1-x0,z1-z0):Math.atan2(.2-x1,.9-z1)*.6;p.nohy[0].rotation.x=.45*w;p.nohy[1].rotation.x=-.45*w;poza(p,[-.35*w,.12,.2],[.35*w,.12,.2]);p.z(1,t,i)};
// ---------- 1: sto voličov ----------
const sto=(()=>{const s=svet({sl:[-6,12,8],R0:9,n:['#10204a','#3f6aa8','#ffc08a'],hm:0xc9b8b0,si:2.6});chodnik(s,-1,11,7);
 const P=[...Array(100)].map((_,i)=>[(i%10-4.5)*.56,(4.5-Math.floor(i/10))*.9-.9]);const D=dav(s,100);
 const hr=[],perá=[];for(let i=0;i<30;i++){const[x,z]=P[i],g=new T.Group();kus(g,kv(.24,.3,.02,.006),mat(0xffffff,{emissive:0x555555}),0,0,0);for(let j=0;j<4;j++)kus(g,kv(.17,.018,.005,.002),mat(0x6a7698),0,.085-j*.052,.013);s.add(g);hr.push(g);
  const p=new T.Group();kus(p,va(.022,.022,.26,8),lesk(0x1a4ad0),0,0,0);kus(p,new T.ConeGeometry(.022,.06,8),lesk(0xffc23d),0,-.16,0,PI);kus(p,gu(.045,10),mat(0xf0b98f),0,-.04,0);s.add(p);perá.push(p)}
 const ZF=[0xff9d1e,0xffc21a,0xff6a3d];
 for(const[x,z,v]of[[-4.6,-6,1.3],[4.6,-6.5,1.4],[-3.6,-9,1.5],[3.4,-9.5,1.6],[-4.3,1,.9],[4.4,1.2,.9]])strom(s,x,z,v,Math.round(x+9));for(const[x,z,i]of[[-3,-8.5,0],[0,-9.5,1],[3,-8,2]])domcek(s,x,z,[0xf4d9a8,0xc7d6e8,0xe8b4a0][i],0xb8442f,(i-1)*-.2,1.5);trava(s,2000,-7,7,5,9);
 lampa(s,-3.1,-1.8);lampa(s,3.1,-1.8,PI);
 return{s,daj(t){D.daj(i=>{const[x,z]=P[i],a=i<30,y=.06+(a?.07*Math.max(0,Math.sin(t*5-(i%10)*.55-Math.floor(i/10))):0);return[x,y,z,a?1.18:.9,a?ZF[Math.floor(i/10)]:[0x343c55,0x2f374e,0x3a425a][i%3]]});
   hr.forEach((g,i)=>{const[x,z]=P[i],y=.06+.07*Math.max(0,Math.sin(t*5-(i%10)*.55-Math.floor(i/10)));g.position.set(x-.05,y+.52,z+.26);g.scale.setScalar(1.3);g.rotation.set(-.3,0,.06);const p=perá[i];p.position.set(x+.15+.04*Math.sin(t*9+i),y+.6,z+.31);p.scale.setScalar(1.3);p.rotation.z=-.55+.12*Math.sin(t*9+i)})}}})(),k1=kam(35);
// ---------- 2: kalendár ----------
const kalendar=(()=>{const s=izba({bg:['#1a1c48','#5a3f7a','#c87a6a'],sl:[-5,7,8],si:2.3,am:.45,hem:[0xffead0,0x4a3a4a],kon:0x7aa0ff});
 kus(s,new T.BoxGeometry(30,.3,14),mat(0x9a6a44,{roughness:.6}),0,-.15,0);for(let i=-14;i<15;i++)kus(s,kv(.03,.02,14,.008),mat(0x6e482c),i,.005,0);
 // okno s večernou dedinou
 const ok=kan(512,512,q=>{const g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,'#141c50');g.addColorStop(.7,'#c0607a');g.addColorStop(1,'#ffb060');q.fillStyle=g;q.fillRect(0,0,512,512);q.fillStyle='#fff4d0';q.beginPath();q.arc(110,330,30,0,7);q.fill();q.fillStyle='#1c1838';for(let i=0;i<7;i++){const x=i*78-10,h=90+60*R(i);q.fillRect(x,512-h,62,h);q.beginPath();q.moveTo(x-8,512-h);q.lineTo(x+31,512-h-45);q.lineTo(x+70,512-h);q.fill();q.save();q.fillStyle='#ffd27a';q.fillRect(x+12,540-h,14,18);q.fillRect(x+36,540-h,14,18);q.restore()}});
 kus(s,new T.PlaneGeometry(6.4,5.6),new T.MeshBasicMaterial({map:ok,toneMapped:false}),0,4.3,-3.4);const rm=mat(0x8a5a3a);for(const x of[-3.3,0,3.3])kus(s,kv(.16,5.9,.14,.04),rm,x,4.3,-3.3);for(const y of[1.45,4.3,7.15])kus(s,kv(6.8,.16,.14,.04),rm,0,y,-3.3);
 // police s knihami a kvety
 for(const x of[-3.4,3.4]){kus(s,kv(1.7,.1,.7,.03),rm,x,1.5,-2.6);for(let i=0;i<9;i++)kus(s,kv(.13,.55+.25*R(i+x),.45,.02),mat([0xc4472f,0x3f7f8a,0xe8b23a,0x6a4a9a,0x4a9a5a][i%5]),x-.64+i*.16,1.84+.1*R(i+x),-2.6);kus(s,va(.28,.22,.5,18),mat(0xd8632a),x*.82,.25,.4);for(let i=0;i<12;i++)kus(s,new T.IcosahedronGeometry(.2,2),mat([0x4f9b45,0x67b04c][i%2]),x*.82+(R(i)-.5)*.5,.75+R(i+4)*.6,.4+(R(i+8)-.5)*.4)}
 // stojan a kalendár
 const g=new T.Group();s.add(g);const dr=mat(0x5a3a28);for(const x of[-1.5,1.5]){kus(g,kv(.14,4.3,.14,.04),dr,x,2.1,-.3,.06);kus(g,kv(.14,.14,1.6,.04),dr,x,.08,0)}kus(g,kv(3.2,.14,.14,.04),dr,0,.9,-.18);
 const strana=j=>kan(512,600,q=>{q.fillStyle='#fffaf0';q.fillRect(0,0,512,600);q.fillStyle=['#d8152f','#2f6fd6','#2f9a6a'][j];q.fillRect(0,0,512,130);q.fillStyle='#fff';q.font='700 64px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('LEHOTA',256,68);for(let r=0;r<5;r++)for(let c=0;c<7;c++){const x=40+c*63,y=165+r*83;q.fillStyle=c>4?'#f6d8d0':'#e4e8f4';q.beginPath();q.roundRect(x,y,52,66,10);q.fill();if((r*7+c)<[19,27,33][j]){q.strokeStyle='#1a4ad0';q.lineWidth=7;q.beginPath();q.moveTo(x+11,y+17);q.lineTo(x+41,y+49);q.moveTo(x+41,y+17);q.lineTo(x+11,y+49);q.stroke()}}});
 const M=[0,1,2].map(j=>new T.MeshStandardMaterial({map:strana(j),roughness:.8,emissive:0x222222,side:T.DoubleSide}));
 kus(g,kv(2.75,3.2,.1,.04),mat(0xe4ddcc),0,2.55,-.08);const spod=kus(g,new T.PlaneGeometry(2.6,3.05),M[0],0,2.55,.0);
 const listy=[0,1].map(()=>{const p=new T.Group(),geo=new T.PlaneGeometry(2.6,3.05,1,1);geo.translate(0,-1.525,0);const e=kus(p,geo,M[0]);p.position.set(0,4.08,.03);g.add(p);return{p,e}});
 for(let i=0;i<9;i++)kus(g,new T.TorusGeometry(.1,.028,8,20),lesk(0xc9ccd2),-1.12+i*.28,4.13,0,0,PI/2);
 const kuka=(x,y,m)=>{const h=new T.Group();kus(h,va(.62,.62,.18,36),lesk(0xffc23d),0,0,0,PI/2);kus(h,va(.52,.52,.2,36),mat(0xfff8ea),0,0,.01,PI/2);const r=[[.3,.07],[.42,.045]].map(([d,w])=>{const p=new T.Group();p.position.z=.13;kus(p,kv(w,d,.03,.01),mat(0x16203a),0,d/2,0);h.add(p);return p});for(const q of[-.42,.42])kus(h,gu(.2),lesk(0xd8152f),q,.55,0);h.position.set(x,y,m);s.add(h);return{h,r}};const bud=kuka(1.75,.72,1.6);bud.h.scale.setScalar(.8);
 return{s,daj(t){const T_=.55;listy.forEach((l,i)=>{const f=t/T_+i*.5,n=Math.floor(f),k=f-n;const q=(n+i)%2?1:-1,f2=k*k;l.p.position.set(q*2.3*f2,4.08-3.9*f2,.05+.02*i+1.4*os(k,0,.6));l.p.rotation.set(-.9*k,0,q*.9*k);l.e.material=M[((n+i)%3+3)%3];l.p.visible=k<.94});spod.material=M[(Math.floor(t/T_+.5)+1)%3];bud.r[0].rotation.z=-t*1.2;bud.r[1].rotation.z=-t*7;bud.h.rotation.z=.07*Math.sin(t*28)*(Math.sin(t*3)>0?1:0)}}})(),k2=kam(35);
// ---------- 3: hlasovacia miestnosť ----------
const miest=(()=>{const s=izba({bg:['#0e2444','#1d5a68','#5aa890'],sl:[-4,8,8],si:2.4,am:.5,hem:[0xeaf6ff,0x5a4a3c],kon:0xffc080});
 kus(s,new T.BoxGeometry(30,.3,16),mat(0xb98a5c,{roughness:.55}),0,-.15,0);for(let i=-14;i<15;i++)kus(s,kv(.025,.02,16,.008),mat(0x8a623e),i*.8,.005,0);
 kus(s,kv(14,9,.3,.05),mat(0xc8a880,{roughness:.9}),0,4.5,-4.2);kus(s,kv(14,1.5,.36,.05),mat(0x3f7a80),0,.75,-4.15);
 napis(s,'HLASOVACIA MIESTNOSŤ',0,1.75,-3.95,4.4,{v:52,f:'#fff',bg:'#1c3a66',pomer:8});
 for(const x of[-1.85,1.85]){kus(s,kv(1.35,1.7,.1,.04),mat(0xfaf4e8),x,3,-4);kus(s,new T.PlaneGeometry(1.15,1.5),sv(0x3a5a9a),x,3,-3.93);kus(s,kv(.06,1.5,.04,.01),mat(0xfaf4e8),x,3,-3.9);kus(s,kv(1.15,.06,.04,.01),mat(0xfaf4e8),x,3,-3.9);kus(s,gu(.09),sv(0xfff0c0),x+.3,3.4,-3.9)}
 // zástavky a plenty
 kus(s,va(.55,.55,.1,32),lesk(0xffc23d),0,3.4,-4,PI/2);kus(s,va(.47,.47,.12,32),mat(0xfff8ea),0,3.4,-3.99,PI/2);kus(s,kv(.05,.32,.02,.01),mat(0x16203a),0,3.54,-3.9);kus(s,kv(.24,.05,.02,.01),mat(0x16203a),.1,3.4,-3.9);
 for(const x of[-3,3]){for(const q of[-.55,.55])kus(s,va(.04,.04,2.4,10),lesk(0x8d97a5),x+q,1.2,-2.8);kus(s,kv(1.2,1.7,.08,.03),mat(0x8a2a44,{roughness:.95}),x,1.5,-2.8);for(let i=0;i<6;i++)kus(s,ka(.07,1.55),mat(0xa0345a,{roughness:.95}),x-.5+i*.2,1.5,-2.74)}
 const OBS=[0,2,4,6,8],Ps=[];let i=0;for(let r=0;r<2;r++)for(let c=0;c<5;c++,i++){const x=(c-2)*1.02,z=r?1.25:-1.25,ch=new T.Group(),m=mat(0xd8952a,{roughness:.5});kus(ch,kv(.68,.1,.6,.04),m,0,.5,0);kus(ch,kv(.68,.62,.08,.04),m,0,.98,-.3);for(const a of[-.29,.29])for(const b of[-.25,.25])kus(ch,va(.032,.03,.5,8),mat(0x5a3a28),a,.25,b);ch.position.set(x,0,z);s.add(ch);
   if(OBS.includes(i)){const p=osoba(s,Ps.length+1);p.g.scale.setScalar(.82);p.g.position.set(x,.02,z-.02);p.nohy.forEach((n,j)=>{n.visible=false;const q=j?1:-1,no=mat([0x2f4a7a,0x3a3440,0x2b3550][Ps.length%3]);kus(p.g,ka(.095,.3),no,q*.12,.68,.2,PI/2);kus(p.g,ka(.085,.36),no,q*.12,.38,.43);kus(p.g,kv(.17,.11,.3,.055),lesk(0xf3f0ea),q*.12,.09,.48)});p.te.position.y=.66;Ps.push(p)}}
 if(Ps.length!==5)throw new Error('zlý počet');const u=urna();u.g.scale.setScalar(.62);u.g.position.set(1.9,0,2.7);s.add(u.g);
 return{s,Ps,u}})(),k3=kam(35);
// ---------- 4: dve dediny a tabuľa ----------
const dediny=(()=>{const s=svet({sl:[-7,11,9],R0:12,n:['#1a2660','#6a5aa8','#ffa878'],hm:0xc0a0a8,si:2.7});
 const ost=(c,f)=>{const g=new T.Group();s.add(g);kus(g,va(1.55,1.15,.6,36),mat(0x7a5a40,{roughness:1}),0,.3,0);kus(g,va(1.65,1.6,.2,36),mat(c,{roughness:1}),0,.68,0);const i=new T.Group();i.position.y=.76;g.add(i);f.forEach(([x,z,fa,k,ry,m])=>domcek(i,x,z,fa,k,ry,m));for(const[x,z,v]of[[-1.2,.5,.35],[1.25,.3,.4],[.2,-1.2,.4]])strom(i,x,z,v,Math.round(x*5+9));return g};
 const a=ost(0x86bd62,[[-.62,-.45,0xf4d9a8,0xb8442f,.3,.9],[.65,-.5,0xfff0d8,0xa65a42,-.2,.8],[.15,.65,0xe9c7a0,0x8a3b2d,-.1,.8]]),b=ost(0x9ac462,[[.62,-.45,0xc7d6e8,0x2f5a8a,-.3,.9],[-.65,-.5,0xdfe6d2,0x3f6a5a,.2,.8],[-.15,.65,0xc7d6e8,0x35607a,.15,.8]]);
 const t=new T.Group();s.add(t);for(const x of[-1.25,1.25])kus(t,va(.07,.08,1.3,12),mat(0x8d97a5),x,.65,-.1);const d=new T.Group();d.position.y=1.75;t.add(d);t.scale.setScalar(.95);kus(d,kv(3.1,.95,.12,.08),lesk(0xf4f1ea),0,0,0);
 const n=['Horná Ves','Dolná Ves'].map(m=>{const e=napis(d,m,0,0,.07,2.95,{v:100,f:'#fff',bg:'#1d5ab0',pomer:3.4});return e});t.position.set(0,.06,2.4);
 for(const[x,z,v]of[[-4.5,-6,1.3],[4.5,-6.5,1.4],[-3,-10,1.6],[3,-10.5,1.7],[0,-12,1.5]])strom(s,x,z,v,Math.round(x+9));for(let i=0;i<14;i++)smrek(s,-20+i*3,-16-3*R(i),1.6+R(i+2));trava(s,2600,-7,7,-7,8,(x,z)=>Math.abs(x)<1.5&&Math.abs(z-2.6)<.3);for(let i=0;i<120;i++)kus(s,gu(.07,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),(R(i+11)-.5)*9,.1,1+R(i+511)*5);
 const sip=[-1,1].map(q=>{const g=new T.Group();kus(g,kv(.55,.16,.1,.04),sv(0xffd23e),0,0,0);kus(g,new T.ConeGeometry(.22,.36,4),sv(0xffd23e),-q*.42,0,0,0,0,q*PI/2);s.add(g);return g});
 return{s,a,b,d,n,sip}})(),k4=kam(35);
// ---------- 5: záver pri urne ----------
const n5=(()=>{const s=namestie({n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});const u=urna();u.g.position.set(.95,.06,.2);s.add(u.g);const m=maskot();m.g.position.set(-.55,.06,1.8);m.g.scale.setScalar(1.3);s.add(m.g);const lu=[osoba(s,0),osoba(s,2,{fuzy:true}),osoba(s,3),osoba(s,4)];[[-1.85,.2,.35],[2.3,1.1,-.45],[-1.1,-1.3,.15],[2.5,-.9,-.35]].forEach(([x,z,r],i)=>{lu[i].g.position.set(x,.06,z);lu[i].g.rotation.y=r});return{s,u,m,lu}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=n0;z.u.daj(t+.5);z.m.z(t);z.m.g.rotation.y=.35+.1*Math.sin(t*2);poza(z.m,[.3,.4],[.9+.2*Math.sin(t*5),.6,.7]);z.P.forEach((o,i)=>chodza(o.p,o.x0,o.z0,o.x1,o.z1,clamp((t+1.1-i*.18)/2.6),t,i));pohlad(k0,[mix(-2.6,1,os(t,-.5,d)),mix(4.4,3.8,u),mix(17,13.6,u)],[.05,2.1,-.5],-110);return[z.s,k0]},
 text:t=>{titul(t+1,['Referendum','aj v jednej dedine'],450,88);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d;sto.daj(t);pohlad(k1,[mix(-.9,.9,u),mix(13,12.4,u),mix(15.4,14.8,u)],[0,.4,-.9],-135);return[sto.s,k1]},
 text:t=>{riadok('aspoň',64,412,54,'#fff',700,os(t,0,.2));cislo(t-.05,'30 %',580,190,ZL);riadok('voličov podpíše petíciu',64,656,52,'#fff',700,os(t,.2,.5));riadok('30 zo 100 na obrázku',64,712,34,MO,500,os(t,.8,1.1));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d;kalendar.daj(t+.2);pohlad(k2,[mix(2.4,-1.6,os(t,-.3,d)),mix(3.6,3,u),mix(16.6,15.2,u)],[0,2.4,0],-215);return[kalendar.s,k2]},
 text:t=>{titul(t,['Hlasovať sa musí'],430,84);cislo(t-.1,'do 90 dní',620,180,ZL);riadok('od doručenia petície',64,694,50,'#fff',500,os(t,.5,.8));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=miest;z.u.daj(t);z.Ps.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.y=.22*Math.sin(t*1.8+i*2);poza(p,[.55,.1,.7],i===2?[1.1,.25,1+.15*Math.sin(t*6)]:[.55,.1,.7])});pohlad(k3,[mix(-1.6,1.4,u),mix(9.6,9,u),mix(15,14.2,u)],[0,1.2,0],-230);return[z.s,k3]},
 text:t=>{titul(t,['Platí, keď príde'],430,84);cislo(t-.1,'aspoň polovica',590,124,ZL);riadok('voličov',64,662,52,'#fff',500,os(t,.4,.7));riadok('ukážka: 5 z 10',64,718,34,MO,500,os(t,.7,1));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=dediny,k=os(t,.1,d*.85),x=mix(2.3,1.72,k);[z.a,z.b].forEach((g,i)=>{const q=i?1:-1;g.position.set(q*x,1.85+.08*Math.sin(t*3+i*2),-.2);g.scale.setScalar(1.06)});z.sip.forEach((g,i)=>{const q=i?1:-1;g.position.set(q*mix(2.2,.65,k),1.15,1.6);g.visible=k<.93});
  const f=os(t,d*.45,d*.72);z.d.rotation.x=f<.5?f*PI:(f-1)*PI;z.n[0].visible=f<.5;z.n[1].visible=f>=.5;pohlad(k4,[mix(-1.1,1.1,u),mix(8.6,7.8,u),mix(16.6,15.4,u)],[0,2.2,0],-160);return[z.s,k4]},
 text:t=>{titul(t,['Bez referenda','sa obec nedá'],430,84);cislo(t-.1,'zlúčiť ani premenovať',660,82,ZL);riadok('ukážka, názvy sú vymyslené',64,1545,32,MO,500,os(t,.3,.6));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=n5;z.u.daj(t);z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,3,4));z.m.g.rotation.y=.18*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i%2?[.3,.3]:[.3,q,.1],i%2?[.3,q,.1]:[.3,.3])});pohlad(k5,[mix(1.8,-1.2,os(t,-.5,d)),3.4,mix(15.6,13.8,u)],[0,2.1,0],25);return[z.s,k5]},
 text:t=>{titul(t,['O čom by sa','malo hlasovať','u vás?'],440,96);adresa(t-2,'mesto',1480);zdroj('Hlas: umelá inteligencia',os(t,2.2,2.5))}}]);
