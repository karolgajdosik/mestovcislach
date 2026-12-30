import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,strom,smrek,trava,chodnik,lampa,plot,strecha,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek,lavicka}from'../svet-mesto.js';
import{stitok}from'../svet-svetielka.js';
const Z='Zákon č. 369/1990 Zb., § 18a, § 18d a § 18f',ZL='#ffd23e',MO='#9fd4ff';
const ZLATO=lesk(0xffc23d),ZLATO2=lesk(0xe8a820);
const minca=(r=.13)=>{const g=new T.Group();kus(g,va(r,r,r*.3,20),ZLATO);kus(g,va(r*.66,r*.66,r*.34,18),ZLATO2);return g};
const stlpik=(s,x,z,n,y=0)=>{for(let i=0;i<n;i++){const m=minca();m.position.set(x+(R(i+x*7)-.5)*.04,y+.022+i*.042,z+(R(i*3+z)-.5)*.04);s.add(m)}};
const lupa=(r=.45)=>{const g=new T.Group();kus(g,new T.TorusGeometry(r,r*.13,14,40),lesk(0x2b3550));kus(g,new T.TorusGeometry(r*.88,r*.04,10,40),ZLATO);const sk=kus(g,new T.CircleGeometry(r*.88,40),new T.MeshPhysicalMaterial({color:0xbfe6ff,transparent:true,opacity:.26,roughness:.05,envMapIntensity:2}));sk.castShadow=false;kus(g,new T.TorusGeometry(r*.6,r*.03,8,20,1),sv(0xffffff),0,0,.01,0,0,1.7).castShadow=false;
 const h=new T.Group();h.rotation.z=-.7;kus(h,va(r*.12,r*.14,r*.95,14),lesk(0xa0522d),0,-r*1.55,0);kus(h,va(r*.16,r*.16,r*.16,14),ZLATO,0,-r*1.1,0);g.add(h);return g};
const urad=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 kus(g,kv(1.5,2.2,1.5,.05),c,0,4.4,.35);kus(g,kv(1.68,.16,1.68,.04),b,0,5.52,.35);kus(g,new T.ConeGeometry(1.15,1.3,4),lesk(0x3f8a78),0,6.25,.35,0,PI/4);kus(g,gu(.12),ZLATO,0,7,.35);
 kus(g,va(.42,.42,.08,32),mat(0xfffaf0),0,4.75,1.14,PI/2);kus(g,kv(.05,.28,.02,.01),mat(0x222a38),0,4.87,1.2);kus(g,kv(.22,.05,.02,.01),mat(0x222a38),.09,4.75,1.2);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,2.02,1.3,2.3,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const okolie=(s,hl=true)=>{for(const[x,z,v]of[[-4.4,-3.5,1.1],[4.5,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(hl){domcek(s,-4.6,-7,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,4.8,-7.5,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const kontrolor=s=>{const p=clovek({tr:0x1f4a8a,typ:'kratke',vl:0x4a2f1c,no:0x2b3040,ok:true});kus(p.te,kv(.09,.28,.03,.01),lesk(0xd8152f),0,.34,.21);s.add(p.g);return p};
const ruka=(p,i=1,v=new T.Vector3())=>{p.g.updateMatrixWorld(true);v.set(0,-.33,0);return p.ru[i].b.localToWorld(v)};
// ========== 0: truhlica pred úradom ==========
const z0=(()=>{const s=svet({sl:[-6,9,8],R0:10,n:['#1c2c70','#8a5aa0','#ffb070'],hm:0xc89890,si:2.8});urad(s,0,-5.4,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1600,-7,7,4.6,9);lampa(s,-3.2,-1);lampa(s,3.2,-1,PI);
 const tr=new T.Group();tr.position.set(-.55,.06,1.3);tr.rotation.y=.18;s.add(tr);const d=mat(0x8a4a26,{roughness:.55}),kovanie=ZLATO;
 kus(tr,kv(2.1,.12,1.25,.04),d,0,.08,0);kus(tr,kv(2.1,.85,.12,.04),d,0,.5,.6);kus(tr,kv(2.1,.85,.12,.04),d,0,.5,-.6);for(const x of[-1,1])kus(tr,kv(.12,.85,1.25,.04),d,x,.5,0);for(const x of[-.72,.72])kus(tr,kv(.14,.9,.06,.02),kovanie,x,.5,.67);kus(tr,kv(2.18,.09,1.33,.03),kovanie,0,.93,0).visible=false;for(const z of[-.62,.62])kus(tr,kv(2.18,.09,.09,.03),kovanie,0,.94,z);kus(tr,kv(.3,.36,.08,.05),kovanie,0,.68,.68);kus(tr,gu(.05,8),mat(0x2a1c14),0,.68,.73);
 const veko=new T.Group();veko.position.set(0,.96,-.62);veko.rotation.x=-.42;tr.add(veko);kus(veko,va(.62,.62,2.1,24),d,0,.04,0,0,0,PI/2,[.55,1,1]).visible=false;kus(veko,kv(2.12,1.1,.18,.08),d,0,.55,-.04);for(const x of[-.72,.72])kus(veko,kv(.14,1.12,.04,.02),kovanie,x,.55,.07);
 kus(tr,gu(.9,24),ZLATO2,0,.62,0,0,0,0,[1.05,.5,.6]);for(let i=0;i<110;i++){const m=minca(.11),a=i*2.4,q=Math.sqrt((i+.5)/110);m.position.set(Math.cos(a)*q*.9,.78+.34*(1-q*q)+.05*R(i),Math.sin(a)*q*.48);m.rotation.set((R(i+1)-.5)*.9,0,(R(i+2)-.5)*.9);tr.add(m)}svit(tr,0xffd860,0,1.2,.3,2.8,.35);
 for(const[x,z,n]of[[-1.85,1.9,9],[-1.55,2.35,5],[.65,2.5,7],[.95,2.2,12]])stlpik(s,x,z,n,.06);
 const pad=[...Array(9)].map((_,i)=>{const m=minca(.13);s.add(m);return m});
 const k=kontrolor(s);k.g.position.set(1.4,.06,1.5);k.g.rotation.y=-.38;k.g.scale.setScalar(1.18);const l=lupa(.46);s.add(l);return{s,tr,k,l,pad}})(),k0=kam(35);
// ========== 1: voľba v zastupiteľstve ==========
const z1=(()=>{const s=izba({bg:['#1c2040','#4a3a68','#8a5a68'],sl:[-4,9,8],si:2.3,am:.45,hem:[0xfff0d8,0x4a3a4a],kon:0x7ab0ff});
 kus(s,new T.BoxGeometry(30,.3,20),mat(0x8a5a3a,{roughness:.55}),0,-.15,0);for(let i=-14;i<15;i++)kus(s,kv(.025,.02,20,.008),mat(0x5e3c24),i*.7,.005,0);kus(s,kv(2,.03,8,.01),mat(0xa0283a,{roughness:1}),0,.02,1.5);
 kus(s,kv(16,9,.3,.05),mat(0xc9aa88,{roughness:.9}),0,4.5,-4.6);kus(s,kv(16,1.5,.36,.05),mat(0x6a4230),0,.75,-4.55);for(const x of[-3.1,3.1]){kus(s,kv(1.3,2.2,.1,.04),mat(0xfaf4e8),x,2.8,-4.4);kus(s,new T.PlaneGeometry(1.1,2),sv(0x6a78c0),x,2.8,-4.33);kus(s,kv(.05,2,.03,.01),mat(0xfaf4e8),x,2.8,-4.3);kus(s,kv(1.1,.05,.03,.01),mat(0xfaf4e8),x,2.8,-4.3)}
 // šesť rokov = šesť lístkov kalendára
 const roky=[...Array(6)].map((_,i)=>{const g=new T.Group();g.position.set((i-2.5)*.72,3.7,-3.6);kus(g,kv(.62,.78,.1,.06),lesk(0xfffdf6));kus(g,kv(.63,.24,.12,.05),lesk(0xc8102e),0,.3,0);napis(g,'rok',0,-.12,.07,.58,{v:230,f:'#1c2a50',pomer:1.8});s.add(g);return g});
 // pódium s kontrolórom
 kus(s,va(1.05,1.15,.5,40),mat(0x6a3a22,{roughness:.5}),0,.25,-2.4);kus(s,va(1.08,1.08,.06,40),ZLATO,0,.52,-2.4);const k=kontrolor(s);k.g.position.set(0,.55,-2.35);k.g.scale.setScalar(1.2);const l=lupa(.3);s.add(l);
 const hv=[...Array(14)].map(()=>svit(s,0xffd860,0,0,0,.3,.9));
 const P=[[-2,2.3,1.15],[-2.05,.6,1],[-2.1,-1.1,.8],[2,2.3,-1.15],[2.05,.6,-1],[2.1,-1.1,-.8]].map(([x,z,r],i)=>{const p=osoba(s,i,{sukna:false});p.g.position.set(x,.05,z);p.g.rotation.y=r*.75;p.g.scale.setScalar(.95);const c=new T.Group();kus(c,kv(.34,.42,.05,.03),sv(0x35d070));kus(c,kv(.06,.15,.02,.005),sv(0xffffff),-.055,-.025,.035,0,0,.75);kus(c,kv(.06,.24,.02,.005),sv(0xffffff),.05,.01,.035,0,0,-.65);s.add(c);
  const st=new T.Group();st.position.set(x,0,z);st.rotation.y=r*.75;kus(st,kv(.9,.1,.5,.03),mat(0x9a5a30,{roughness:.45}),0,.74,.55);kus(st,kv(.82,.66,.06,.02),mat(0x6a3a22),0,.36,.78);kus(st,kv(.34,.012,.26,.003),mat(0xfffaf0),0,.8,.55);s.add(st);p.c=c;return p});
 return{s,roky,k,l,P,hv}})(),k1=kam(35);
// ========== 2: čo sleduje ==========
const auticko=c=>{const g=new T.Group();kus(g,kv(1.5,.42,.8,.16),lesk(c),0,.42,0);kus(g,kv(.85,.4,.74,.16),lesk(c),-.1,.78,0);for(const q of[-1,1]){kus(g,kv(.3,.24,.02,.05),mat(0x9fd4ee,{roughness:.1}),-.3,.79,q*.372);kus(g,kv(.3,.24,.02,.05),mat(0x9fd4ee,{roughness:.1}),.1,.79,q*.372);for(const x of[-.48,.48]){kus(g,va(.2,.2,.16,20),mat(0x14181f),x,.21,q*.37,PI/2);kus(g,va(.09,.09,.17,12),lesk(0xc9ccd2),x,.21,q*.37,PI/2)}}for(const q of[-.26,.26])kus(g,gu(.075,10),sv(0xfff0b8),.75,.46,q);kus(g,va(.09,.11,.14,14),sv(0xffa928),-.1,1.06,0);return g};
const z2=(()=>{const s=svet({sl:[-6,12,9],R0:12,n:['#1c2c66','#5f7fc4','#ffc79a'],hm:0xb9b4cc,si:2.6});
 const G=[[-.85,-3.7],[.9,-.3],[-.85,3.1]].map(([x,z],i)=>{const g=new T.Group();g.position.set(x,0,z);s.add(g);kus(g,va(2.05,1.8,.5,40),mat(0x7a5a40,{roughness:1}),0,.1,0,0,0,0,[1,1,.82]);kus(g,va(2.15,2.1,.16,40),mat([0xd8c8a4,0x86bd62,0xb9b4ae][i],{roughness:1}),0,.4,0,0,0,0,[1,1,.82]);const v=new T.Group();v.position.y=.48;g.add(v);return v});
 // míňa: faktúry a mince
 const g0=G[0],fak=[...Array(7)].map((_,i)=>{const g=new T.Group();kus(g,kv(.95,.03,1.2,.008),mat(0xfffaf0,{emissive:0x333333}));for(let j=0;j<5;j++)kus(g,kv(.6,.008,.05,.002),mat(0x8a90a8),-.08,.02,-.3+j*.14);g.position.set(-.55,.04+i*.05,.1);g.rotation.y=(R(i)-.5)*.35;g0.add(g);return g});const na=napis(g0,'FAKTÚRA',-.55,.405,-.33,.8,{v:96,f:'#c8102e',pomer:3.6,rx:-PI/2});for(const[x,z,n]of[[.5,.2,12],[.85,-.15,8],[.95,.4,5],[.45,.65,3]])stlpik(g0,x,z,n);
 const let0=[...Array(5)].map(()=>{const m=minca(.15);g0.add(m);return m});
 // majetok: auto, lavička, hojdačka
 const g1=G[1];const a=auticko(0xf08a1c);a.position.set(-.55,0,.6);a.rotation.y=-.25;g1.add(a);const lv=lavicka();lv.scale.setScalar(.6);lv.position.set(.95,0,.35);lv.rotation.y=-.35;g1.add(lv);
 for(const x of[-.55,.95])for(const q of[-.25,.25])kus(g1,va(.045,.045,1.8,8),lesk(0x2f6fd6),x,.88,-.8+q,q<0?.14:-.14);kus(g1,va(.05,.05,1.6,10),lesk(0xd8152f),.2,1.75,-.8,0,0,PI/2);const hoj=new T.Group();hoj.position.set(.2,1.75,-.8);for(const x of[-.22,.22])kus(hoj,va(.014,.014,1.2,6),mat(0x555a66),x,-.6,0);kus(hoj,kv(.56,.07,.28,.02),lesk(0xffc21a),0,-1.22,0);g1.add(hoj);strom(g1,-1.45,-.75,.55,2);
 // uznesenia: tabuľa s odškrtávaním
 const g2=G[2];for(const x of[-.85,.85])kus(g2,va(.06,.07,2.1,10),mat(0x6a4228),x,1,-.45);kus(g2,kv(2.1,1.55,.12,.06),mat(0x6a4228),0,1.55,-.45);kus(g2,kv(1.92,1.38,.1,.03),mat(0xfffaf0,{emissive:0x222222}),0,1.55,-.4);napis(g2,'UZNESENIA',0,2.05,-.34,1.6,{v:80,f:'#1c2a50',pomer:4.6});
 const fajky=[0,1,2].map(i=>{const y=1.68-i*.33;kus(g2,kv(.24,.24,.02,.04),lesk(0xdfe6f2),-.65,y,-.34);kus(g2,kv(1,.07,.01,.003),mat(0x8a90a8),.15,y,-.345);const f=new T.Group();kus(f,kv(.06,.15,.03,.008),sv(0x17a34a),-.05,-.025,0,0,0,.75);kus(f,kv(.06,.27,.03,.008),sv(0x17a34a),.055,.02,0,0,0,-.65);f.position.set(-.65,y+.02,-.31);g2.add(f);return f});
 const k=kontrolor(g2);k.g.position.set(1.35,0,.35);k.g.rotation.y=-.55;
 for(const[x,z,v]of[[-4.6,-9,1.3],[3.6,-9.6,1.5],[4.6,-5,1.1],[-4.8,0,1],[4.6,3.2,.9],[-5,6.5,.9],[1.4,-12,1.6],[-2,-14,1.7]])strom(s,x,z,v,Math.round(x*3+30));for(let i=0;i<14;i++)smrek(s,-20+i*3,-17-3*R(i),1.6+R(i+2));for(let i=0;i<260;i++)kus(s,gu(.075,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),(R(i+11)-.5)*11,.12,(R(i+511)-.5)*17);trava(s,3000,-7,7,-10,9);
 const l=lupa(.7);s.add(l);return{s,G,let0,a,hoj,fajky,k,l}})(),k2=kam(33);
// ========== 3: stôl so šanónmi ==========
const sanon=(t,c,rr)=>{const g=new T.Group();kus(g,kv(1.22,1.62,.46,.05),lesk(c),0,.81,0);kus(g,kv(1.04,.92,.02,.02),mat(0xfffaf0,{emissive:0x333333}),0,.95,.24);rr.forEach((r,i)=>napis(g,r,0,1.1-i*.24+(rr.length<2?-.12:0),.262,1,{v:96,f:'#141c3c',pomer:3.6}));kus(g,new T.TorusGeometry(.11,.028,10,24),lesk(0xc9ccd2),0,.27,.24);return g};
const stanovisko=()=>kan(384,480,q=>{q.fillStyle='#fffaf0';q.fillRect(0,0,384,480);q.fillStyle='#141c3c';q.font='700 50px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('STANOVISKO',192,62);q.fillStyle='#c8102e';q.fillRect(36,108,312,8);q.fillStyle='#8a90a8';for(let i=0;i<10;i++)q.fillRect(36,150+i*29,i%3===2?190:312,9)});
const z3=(()=>{const s=izba({bg:['#141c40','#34508a','#c88a70'],sl:[-5,9,8],si:2.3,am:.5,hem:[0xfff0d8,0x4a3a4a],kon:0x7ab0ff});
 kus(s,new T.BoxGeometry(30,.3,20),mat(0x7a4a30,{roughness:.6}),0,-.15,0);kus(s,kv(16,9,.3,.05),mat(0x6f8aa8,{roughness:.9}),0,4.5,-4);
 // polica so zakladačmi a okno
 for(const y of[1.5,2.75]){kus(s,kv(3,.1,.6,.02),mat(0x8a5a3a),-2.3,y,-3.6);for(let i=0;i<9;i++)kus(s,kv(.24,.85+.1*R(i+y),.4,.03),lesk([0xc8102e,0x2f6fd6,0x3fae8a,0xffa62b,0x7a5ab0][(i+Math.round(y))%5]),-3.55+i*.29,y+.5,-3.6)}
 kus(s,kv(2.1,2.3,.12,.05),mat(0xfaf4e8),2,2.9,-3.82);kus(s,new T.PlaneGeometry(1.85,2.05),new T.MeshBasicMaterial({map:kan(128,144,q=>{const a=q.createLinearGradient(0,0,0,144);a.addColorStop(0,'#5a78d0');a.addColorStop(1,'#ffc090');q.fillStyle=a;q.fillRect(0,0,128,144);q.fillStyle='#3a5a50';q.beginPath();q.moveTo(0,110);q.quadraticCurveTo(40,80,80,108);q.quadraticCurveTo(110,90,128,104);q.lineTo(128,144);q.lineTo(0,144);q.fill();q.fillStyle='#ffe9a8';q.beginPath();q.arc(96,40,14,0,7);q.fill()}),toneMapped:false}),2,2.9,-3.75);kus(s,kv(.07,2.1,.04,.01),mat(0xfaf4e8),2,2.9,-3.72);kus(s,kv(1.9,.07,.04,.01),mat(0xfaf4e8),2,2.9,-3.72);
 const k=kontrolor(s);k.g.position.set(0,.12,-1.45);k.g.scale.setScalar(1.3);
 // stôl
 kus(s,kv(5,.16,2.7,.05),mat(0xa5673f,{roughness:.45}),0,1,.25);kus(s,kv(4.7,.9,.1,.03),mat(0x6a3a22),0,.47,1.45);
 const a=sanon('R',0x1d5ab0,['ROZPOČET']);a.position.set(-1.28,1.08,-.05);a.rotation.y=.22;s.add(a);const b=sanon('U',0x1a8a5a,['ZÁVEREČNÝ','ÚČET']);b.position.set(1.28,1.08,-.05);b.rotation.y=-.22;s.add(b);
 const dok=new T.Group();dok.position.set(-.1,1.1,.95);s.add(dok);kus(dok,new T.PlaneGeometry(1.12,1.4),new T.MeshStandardMaterial({map:stanovisko(),roughness:.85,emissive:0x333333}),0,.02,0,-PI/2+.28,0,0).position.y=.2;
 const odt=new T.Group();kus(odt,new T.TorusGeometry(.23,.035,10,40),sv(0xc8102e));kus(odt,kv(.06,.14,.02,.005),sv(0xc8102e),-.055,-.025,0,0,0,.75);kus(odt,kv(.06,.25,.02,.005),sv(0xc8102e),.05,.01,0,0,0,-.65);odt.position.set(.22,1.3,1.19);odt.rotation.x=-PI/2+.28;s.add(odt);
 const pec=new T.Group();kus(pec,va(.25,.27,.16,28),lesk(0x2b3550),0,.08,0);kus(pec,va(.08,.11,.35,16),lesk(0xa0522d),0,.33,0);kus(pec,gu(.17,18),lesk(0xa0522d),0,.56,0);s.add(pec);
 // lampa, káva, pero
 const la=new T.Group();kus(la,va(.2,.24,.06,20),lesk(0xd8a020),0,.03,0);kus(la,va(.028,.028,.9,8),lesk(0xd8a020),0,.45,0,0,0,.22);kus(la,new T.ConeGeometry(.27,.3,24,1,true),lesk(0x1a8a5a),.1,.95,0,0,0,.35);kus(la,gu(.1),sv(0xffe8a8),.13,.84,0);svit(la,0xffc266,.15,.8,.1,2,.5);la.position.set(-2.15,1.08,.75);s.add(la);
 kus(s,va(.16,.13,.28,20),lesk(0xf4f1ea),1.85,1.22,.95);kus(s,new T.TorusGeometry(.08,.025,8,18),lesk(0xf4f1ea),2.02,1.23,.95);const para=[0,1,2].map(i=>svit(s,0xffffff,1.85,1.5,.95,.25,.3));stlpik(s,1.35,1.15,6,1.08);
 return{s,k,a,b,odt,pec,para}})(),k3=kam(35);
// ========== 4: správa poslancom ==========
const sprava=()=>{const g=new T.Group();kus(g,kv(.82,1.02,.09,.03),lesk(0xc8102e));kus(g,kv(.68,.86,.02,.01),mat(0xfffaf0,{emissive:0x444444}),0,0,.055);napis(g,'SPRÁVA',0,.26,.072,.62,{v:110,f:'#141c3c',pomer:3.4});napis(g,'o kontrole',0,.07,.072,.6,{v:96,f:'#c8102e',pomer:4});for(let i=0;i<4;i++)kus(g,kv(.48,.028,.005,.002),mat(0x8a90a8),0,-.09-i*.08,.07);return g};
const z4=(()=>{const s=izba({bg:['#201c48','#5a3a70','#d08060'],sl:[-6,9,7],si:2.4,am:.5,hem:[0xfff0d8,0x4a3a4a],kon:0x7ab0ff});
 kus(s,new T.BoxGeometry(30,.3,20),mat(0x8a5a3a,{roughness:.55}),0,-.15,0);kus(s,kv(18,9,.3,.05),mat(0xb88a80,{roughness:.9}),0,4.5,-4.2);for(const x of[-3.4,0,3.4]){kus(s,kv(1.5,2.3,.1,.5),mat(0xfaf4e8),x,2.7,-4.05);kus(s,new T.PlaneGeometry(1.25,2.05),sv(0x6a78c0),x,2.7,-3.98);kus(s,kv(.06,2.05,.03,.01),mat(0xfaf4e8),x,2.7,-3.95)}
 for(const x of[-1.8,1.8]){kus(s,va(.05,.05,.8,8),ZLATO,x,4.9,-2);kus(s,new T.ConeGeometry(.42,.34,28,1,true),lesk(0x2b3550),x,4.45,-2);kus(s,gu(.13),sv(0xffe8a8),x,4.3,-2);svit(s,0xffc266,x,4.3,-1.9,2.4,.45)}
 // poslanci za stolom
 const P=[[-.35,-1.2],[.8,-1.5],[1.95,-1.2]].map(([x,z],i)=>{const p=osoba(s,[0,2,4][i],{sukna:false});p.g.position.set(x,.12,z);p.g.rotation.y=-.3;return p});
 kus(s,kv(3.6,.12,.95,.04),mat(0x9a5a30,{roughness:.45}),.9,.9,-.45);kus(s,kv(3.4,.84,.08,.02),mat(0x6a3a22),.9,.42,-.05);for(const x of[-.3,.85,2]){kus(s,kv(.4,.015,.3,.004),mat(0xfffaf0),x,.975,-.4);kus(s,va(.06,.05,.18,14),lesk(0xbfe0ff),x+.35,1.05,-.55)}
 const k=kontrolor(s);k.g.scale.setScalar(1.15);const sp=sprava();s.add(sp);const hv=[...Array(10)].map(()=>svit(s,0xffd860,0,0,0,.26,.9));return{s,P,k,sp,hv}})(),k4=kam(35);
// ========== 5: záver na námestí ==========
const graf=()=>{const g=new T.Group();for(const x of[-.8,.8])kus(g,va(.055,.07,1.6,10),mat(0x8d97a5),x,.8,-.05);kus(g,kv(2.25,1.6,.14,.08),lesk(0x1a2030),0,2.1,0);kus(g,kv(2.08,1.42,.05,.04),sv(0xf2f6ff),0,2.1,.06).castShadow=false;napis(g,'Hospodárenie',0,2.6,.1,1.8,{v:80,f:'#141c3c',pomer:5});const st=[[0x2f6fd6,.45],[0x3fae8a,.62],[0xffa62b,.52],[0xd8152f,.75]].map(([c,h],i)=>{const e=kus(g,kv(.28,1,.06,.02),lesk(c),-.6+i*.4,1.5+h/2,.11);e.userData=h;return e});return{g,st}};
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-6.4,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);
 const gr=graf();gr.g.position.set(0,.3,-1.2);gr.g.scale.setScalar(1.05);s.add(gr.g);
 const m=maskot();m.g.position.set(-.15,.06,1.3);m.g.scale.setScalar(1.15);s.add(m.g);const k=kontrolor(s);k.g.position.set(-1.75,.06,.9);k.g.rotation.y=.35;const q=osoba(s,4);q.g.position.set(1.7,.06,.9);q.g.rotation.y=-.35;const l=lupa(.28);s.add(l);
 const mi=[...Array(16)].map(()=>{const m=minca(.12);s.add(m);return m});return{s,m,k,q,gr,l,mi}})(),k5=kam(35);
const V=new T.Vector3();
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.k.z(1,t,0);z.k.h.rotation.x=.18;z.k.h.rotation.y=-.2+.12*Math.sin(t*2.4);poza(z.k,[.1,.2],[1.25+.12*Math.sin(t*3),-.15,.5]);ruka(z.k,1,z.l.position);z.l.position.x-=.3+.12*Math.sin(t*2.6);z.l.position.y+=.28+.08*Math.sin(t*3.4);z.l.position.z+=.25;z.l.rotation.set(-.15,-.2,.1*Math.sin(t*3));
  z.pad.forEach((m,i)=>{const k=(t*.75+i/9)%1;m.position.set(-.55+(R(i)-.5)*1.5,4.1-2.9*k*k,1.3+(R(i+4)-.5)*.6);m.rotation.set(t*5+i,0,t*3+i*2)});
  pohlad(k0,[mix(-2.2,.9,os(t,-.5,d)),mix(5,4.2,u),mix(15.4,13.6,u)],[0,1.7,0],-150);return[z.s,k0]},
 text:t=>{titul(t+1,['Kto stráži peniaze','tvojej obce?'],440,92);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;z.k.z(1,t,0);z.k.h.rotation.y=.2*Math.sin(t*1.7);poza(z.k,[.1,.2],[.9,.35,1.2]);ruka(z.k,1,z.l.position);z.l.position.y+=.36;z.l.position.z+=.12;z.l.rotation.z=.12*Math.sin(t*3);
  z.P.forEach((p,i)=>{p.z(1,t,i);const k=os(t,1.1+i*.12,1.55+i*.12);p.h.rotation.y=.12*Math.sin(t*2+i);poza(p,[.5,.1,.7],[mix(.5,.15,k),mix(.1,2.6,k)+.07*k*Math.sin(t*6+i),mix(.7,.15,k)]);ruka(p,1,p.c.position);p.c.position.y+=.18;p.c.position.z+=.05;p.c.scale.setScalar(Math.max(.001,pruz(t,1.2+i*.12,.35)))});
  z.roky.forEach((g,i)=>{const a=3.1+i*.2,k=pruz(t,a,.35);g.scale.setScalar(Math.max(.001,k));g.position.y=3.55+.06*Math.sin(t*3+i)});
  z.hv.forEach((h,i)=>{const k=(t*.5+R(i))%1;h.position.set((R(i+2)-.5)*3,.6+2.8*k,-2+R(i+5));h.material.opacity=Math.sin(k*PI)*os(t,1.6,2)});
  pohlad(k1,[mix(-1.4,1.2,os(t,-.5,d)),mix(6.6,5.6,u),mix(16.6,15.2,u)],[0,1.6,-.6],-275);return[z.s,k1]},
 text:t=>{titul(t+.3,['Hlavný kontrolór'],430,96);riadok('volia ho poslanci',64,512,56,MO,700,os(t,.9,1.2));cislo(t-3.1,'na 6 rokov',668,150,ZL);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,A=[.55,1.8,3.05];z.k.z(1,t,0);poza(z.k,[.1,.2],[1.3,.3,.5+.1*Math.sin(t*4)]);
  z.G.forEach((g,i)=>g.parent.position.y=.05*Math.sin(t*2.2+i*2)+.35*Math.sin(clamp((t-A[i])/.5)*PI));
  z.let0.forEach((m,i)=>{const k=(t*.8+i/5)%1;m.position.set(mix(-.6,.8,k),.5+1.5*Math.sin(k*PI),mix(.1,.2,k)+.1*i);m.rotation.set(t*6+i,0,.5)});
  z.a.position.x=mix(-.95,-.45,os(t,1.6,3.2));z.hoj.rotation.x=.55*Math.sin(t*4.2);z.fajky.forEach((f,i)=>f.scale.setScalar(Math.max(.001,pruz(t,3.05+i*.36,.3))));
  const b=[[-1.4,1.9,-2.9],[1,1.95,.75],[-1.15,2.45,3.2]],p=V.set(...b[0]),q=os(t,1.35,1.95),r=os(t,2.6,3.2);p.lerp(new T.Vector3(...b[1]),q).lerp(new T.Vector3(...b[2]),r);z.l.position.copy(p);z.l.position.x+=.28*Math.sin(t*3.2);z.l.position.y+=.14*Math.cos(t*3.2);z.l.rotation.set(-.3,0,.12*Math.sin(t*2.6));z.l.scale.setScalar(Math.max(.001,pruz(t,0,.4)));
  pohlad(k2,[mix(-.8,.8,u),mix(18,17,u),mix(16.6,15.8,u)],[0,.8,-.1],-75);return[z.s,k2]},
 text:t=>{titul(t+.2,['Sleduje, ako obec…'],430,82);[['míňa',0,.55,.4,.9,-.4,80,90],['narába s majetkom',1,1.8,.4,1.5,-.8,100,40],['plní uznesenia',2,3.05,-.2,2.35,-.45,45,110]].forEach(([n,i,a,x,y,q,dy,dx])=>{const g=z2.G[i].parent.position;stitok(k2,[g.x+x,g.y+y+.4,g.z+q],n,{f:ZL,v:54,dy,dx,a:os(t,a,a+.25)})});zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3;z.k.z(1,t,0);z.k.h.rotation.x=.12;z.k.h.rotation.y=.35*Math.sin(t*1.5);poza(z.k,[.5,.45,.9],[.7+.1*Math.sin(t*7),.4,1]);
  z.a.scale.setScalar(Math.max(.001,pruz(t,.2,.5)*(1+.06*Math.sin(PI*os(t,.9,1.5)))));z.b.scale.setScalar(Math.max(.001,pruz(t,.5,.5)*(1+.06*Math.sin(PI*os(t,1.9,2.5)))));
  const dole=os(t,3.6,3.95)*(1-os(t,4.15,4.6)),x=.22,y=mix(2.55+.08*Math.sin(t*4),1.32,dole),zz=mix(1.0,1.2,dole);z.pec.position.set(mix(x,1.05,os(t,4.3,4.8)),y+.25*os(t,4.3,4.8),zz);z.pec.rotation.set(.28*dole,0,.2*Math.sin(t*3)*(1-dole));
  z.odt.scale.setScalar(Math.max(.001,os(t,3.9,4.05)));z.para.forEach((p,i)=>{const k=(t*.5+i/3)%1;p.position.set(1.85+.08*Math.sin(k*7+i),1.42+.7*k,.95);p.material.opacity=.35*Math.sin(k*PI)});
  pohlad(k3,[mix(-1.4,1,os(t,-.5,d)),mix(5.6,5,u),mix(14.6,13.4,u)],[0,1.75,0],-200);return[z.s,k3]},
 text:t=>{titul(t,['Musí napísať','stanovisko'],430,92);riadok('k rozpočtu aj k záverečnému účtu',64,628,46,MO,700,os(t,.7,1));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,k=os(t,.2,1.6);z.k.g.position.set(mix(-2.2,-1.45,k),.06+.06*Math.abs(Math.sin(t*9))*(1-os(t,1.4,1.7)),mix(1.6,.85,k));z.k.g.rotation.y=.75;z.k.nohy.forEach((n,i)=>n.rotation.x=.45*Math.sin(t*9+i*PI)*(1-os(t,1.4,1.7)));z.k.z(1,t,0);poza(z.k,[1.15,.05,.3],[1.15,.05,.3]);
  const a=ruka(z.k,0,new T.Vector3()).add(ruka(z.k,1,new T.Vector3())).multiplyScalar(.5);a.y+=.35;a.z+=.1;const b=new T.Vector3(-.15,1.75,.15),f=os(t,1.5,2.3);z.sp.position.copy(a).lerp(b,f);z.sp.position.y+=.35*Math.sin(f*PI);z.sp.rotation.set(-.06,.25-.4*f,.06*Math.sin(t*5)*(1-f));
  z.P.forEach((p,i)=>{p.z(1,t,i+1);p.h.rotation.y=i?-.45:-.15;p.h.rotation.x=.05*Math.sin(t*4+i);poza(p,i?[.6,.15,.8]:[mix(.6,1.25,f),.1,.5],[.6,.15,.8])});
  z.hv.forEach((h,i)=>{const k=(t*1.1+R(i))%1,a=i*.7;h.position.set(z.sp.position.x+Math.cos(a)*(.5+.4*k),z.sp.position.y+Math.sin(a)*(.6+.4*k),z.sp.position.z+.2);h.material.opacity=os(t,2.2,2.4)*(1-k)});
  pohlad(k4,[mix(2.6,1,u),mix(4.4,4,u),mix(13.8,12.8,u)],[-.15,1.55,0],-190);return[z.s,k4]},
 text:t=>{titul(t+.2,['Správu o kontrole','dáva poslancom'],430,86);riadok('priamo zastupiteľstvu',64,628,50,MO,700,os(t,.6,.9));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,3,4));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.k.z(1,t,0);z.q.z(1,t,1);poza(z.k,[.1,.15],[.9,.3,1.1]);poza(z.q,[.1,.15],[1.3+.15*Math.sin(t*5),.45,.4]);z.q.h.rotation.y=-.2+.15*Math.sin(t*2);ruka(z.k,1,z.l.position);z.l.position.y+=.33;z.l.position.z+=.1;
  z.gr.st.forEach((e,i)=>{const h=e.userData*Math.max(.02,pruz(t,.4+i*.25,.6))*(1+.04*Math.sin(t*3+i));e.scale.y=h;e.position.y=1.5+h/2});
  z.mi.forEach((m,i)=>{const k=(t*.35+R(i))%1;m.position.set((i%2?1:-1)*(1.5+R(i+3)),5.2-5*k,-1+R(i+6)*2);m.rotation.set(t*4+i,0,t*3+i)});
  pohlad(k5,[mix(1.6,-1.2,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.8,u)],[0,2,0],-50);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si hospodárenie','svojej obce'],430,82);adresa(t-1.8,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'],1)}}]);
