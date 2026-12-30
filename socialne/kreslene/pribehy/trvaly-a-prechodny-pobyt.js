import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,dom,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{vezak,domcek,lavicka,balik}from'../svet-mesto.js';
const Z=['Zdroj: zákon č. 253/1998 Z. z., § 3 a § 8;','nariadenie vlády č. 668/2004 Z. z., § 2'],ZL='#ffd23e',MO='#bfe3ff';
const DEN={n:['#16307a','#4f8ad0','#ffd0a0'],hm:0xbfc4d8,si:2.8};
const kvety=(s,n,x0,x1,z0,z1,volno)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,R(i+21)),z=mix(z0,z1,R(i+621));if(volno&&volno(x,z))continue;kus(s,gu(.05,6),sv([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),x,.11,z).castShadow=false}};
const kluc=(m=1)=>{const g=new T.Group(),z=lesk(0xffc53d);kus(g,new T.TorusGeometry(.17,.052,12,28),z,0,0,0);kus(g,ka(.04,.5),z,0,-.45,0);for(const[y,d]of[[-.62,.2],[-.74,.14]])kus(g,kv(d,.07,.07,.02),z,d/2,y,0);g.scale.setScalar(m);svit(g,0xffd23e,0,-.3,.1,1.3,.4);return g};
/** Špendlík na mape s nápisom v hlave. */
const spendlik=(s,c,t)=>{const g=new T.Group();kus(g,new T.ConeGeometry(.45,1.1,28),lesk(c),0,.55,0,PI);kus(g,gu(.66,36),lesk(c),0,1.42,0);kus(g,va(.45,.45,.1,36),lesk(0xfffaf0),0,1.45,.61,PI/2);napis(g,t,0,1.45,.672,.8,{v:400,f:'#c8102e',pomer:1});s.add(g);return g};
const srdce=()=>{const sh=new T.Shape();sh.moveTo(0,-.42);sh.bezierCurveTo(-.7,.02,-.5,.55,0,.22);sh.bezierCurveTo(.5,.55,.7,.02,0,-.42);return new T.ExtrudeGeometry(sh,{depth:.14,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3})};
// ========== 0: kľúče medzi dvoma domami ==========
const s0=(()=>{const s=svet({sl:[-6,11,9],R0:10,...DEN});
 const d=dom(s,-2.45,-2.2,.38,0xf4d9a8,0xb8442f,.56);const v=vezak(s,2.55,-2.5,8,0xc7d6e8,4,-.34,.86);
 strom(s,-3.9,.2,.7,1);strom(s,4.2,-.4,.65,2);plot(s,-4.2,-1.9,.1);
 for(const[x,z]of[[-1.2,-3.8],[.9,-4.4],[-4.6,-5],[4.8,-5.4],[0,-7],[-2.6,-8],[2.8,-8.4]])strom(s,x,z,.9+.4*R(x+9),Math.round(x+9));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));
 // cestička sa rozdvojuje k obom domom
 for(const k of[-1,1])for(let i=0;i<14;i++){const u=i/13;kus(s,va(.36,.38,.05,14),mat(0xdcc9a0,{roughness:1}),k*2.4*u*u,.03,2.6-4.2*u)}
 for(let i=0;i<5;i++)kus(s,va(.38,.4,.05,14),mat(0xdcc9a0,{roughness:1}),0,.031,2.7+i*.55);
 trava(s,2800,-7,7,-1,7,(x,z)=>Math.abs(x)<.6&&z>1);kvety(s,260,-6,6,-.6,6,(x,z)=>Math.abs(x)<.7);
 const p=clovek({tr:0x3f8fd0,typ:'dlhe',vl:0x7a3a1c,no:0x2f3a5a,s:1.1});p.g.position.set(0,0,2.4);s.add(p.g);const k=kluc(1.05);s.add(k);const ru=new T.Vector3();
 const q=[-1,1].map((x,i)=>{const e=new T.Group();napis(e,'?',0,0,0,1.1,{v:400,f:i?'#8fdcff':'#ffd23e',pomer:1});s.add(e);return e});
 return{s,p,k,q,ru}})(),k0=kam(34);
// ========== 1: domov v reze ==========
const s1=(()=>{const s=svet({sl:[-5,10,10],R0:9,n:['#2a2a70','#8a6ab0','#ffc090'],hm:0xb098b8,si:2.5});
 const g=new T.Group();s.add(g);const st=mat(0xffe3b8,{roughness:1});
 kus(g,kv(5,.2,2.6,.03),mat(0x9a6a44),0,.1,0);for(let i=0;i<11;i++)kus(g,kv(.02,.01,2.6,.004),mat(0x6e4a30),-2.3+i*.46,.205,0);
 kus(g,kv(5,2.9,.16,.02),st,0,1.65,-1.3);for(const x of[-2.5,2.5]){kus(g,kv(.18,2.9,2.7,.03),mat(0xc4785a),x,1.65,0)}kus(g,kv(5.2,.16,2.8,.02),mat(0x8d5a44),0,3.14,0);
 kus(g,hranol(2.6,5.2,1.6),st,0,3.2,-.05,0,PI/2);{const r=Math.atan2(1.6,2.6),L=Math.hypot(2.6,1.6);for(const k of[-1,1]){kus(g,kv(L+.35,.16,3.1,.03),mat(0xb8442f),k*1.33,4.05,0,0,0,-k*r)}}kus(g,kv(.45,1,.45,.03),mat(0xa65a42),1.6,4.6,-.6); 
 okno(g,-1.4,2,-1.17,0,.85);
 // posteľ, stôl, polica, lampa, koberec, mačka
 kus(g,kv(1.5,.35,.95,.08),mat(0x8a5a3a),-1.55,.38,-.6);kus(g,kv(1.45,.2,.92,.09),mat(0x4a8fd0,{roughness:1}),-1.55,.62,-.6);kus(g,kv(.4,.17,.7,.08),mat(0xfffaf0),-2.07,.78,-.6);kus(g,kv(.14,.8,.98,.04),mat(0x6e4a30),-2.33,.6,-.6);
 kus(g,va(.55,.55,.07,30),mat(0xd8a064),1.45,.85,-.35);kus(g,va(.07,.14,.65,12),mat(0x6e4a30),1.45,.52,-.35);for(const[x,c]of[[1.25,0xd8152f],[1.68,0x3fae8a]]){kus(g,va(.09,.075,.17,14),lesk(c),x,.98,-.3);kus(g,new T.TorusGeometry(.055,.016,6,14),lesk(c),x+.1,.98,-.3)}
 kus(g,kv(1.5,.07,.3,.02),mat(0x8a5a3a),1.3,2.25,-1.07);for(let i=0;i<9;i++)kus(g,kv(.09,.3+.14*R(i),.2,.01),mat([0xd8152f,0x2f6fd6,0xffc23d,0x3fae8a,0x8d6bd0][i%5]),.72+i*.12,2.45+.05*R(i),-1.07);
 kus(g,va(.012,.012,.5,5),mat(0x3a3040),.2,2.85,-.2);kus(g,new T.ConeGeometry(.3,.26,22,1,true),new T.MeshBasicMaterial({color:0xffd58a,side:T.DoubleSide,toneMapped:false}),.2,2.52,-.2);svit(g,0xffc266,.2,2.4,0,3,.45);
 kus(g,va(.95,.95,.02,36),mat(0xc4544c,{roughness:1}),0,.215,.2,0,0,0,[1,1,.7]);
 const mac=new T.Group();{const m=mat(0xf09a3a);kus(mac,gu(.2,18),m,0,.18,0,0,0,0,[1.2,.9,.9]);kus(mac,gu(.14,18),m,.2,.38,.04);for(const x of[-.07,.07])kus(mac,new T.ConeGeometry(.05,.11,8),m,.2+x,.52,.04);for(const x of[-.05,.05]){kus(mac,gu(.022,8),sv(0x1a2030),.2+x,.4,.17)}}const chv=new T.Group();kus(chv,ka(.04,.34),mat(0xf09a3a),-.2,0,0,0,0,PI/2);chv.position.set(-.18,.14,0);mac.add(chv);mac.position.set(-1.35,.72,-.45);g.add(mac);
 kus(g,va(.2,.15,.3,16),mat(0xc4683c),2.15,.35,.85);for(let i=0;i<10;i++)kus(g,gu(.11,10),mat(0x3f8f4e),2.15+.17*Math.cos(i*2.4),.58+.3*R(i),.85+.14*Math.sin(i*2.4));
 const p=clovek({tr:0x3f8fd0,typ:'dlhe',vl:0x7a3a1c,no:0x2f3a5a,s:1});p.g.position.set(.25,.2,.45);g.add(p.g);
 const sr=new T.Mesh(srdce(),lesk(0xff4d6d));sr.castShadow=true;s.add(sr);const sp=spendlik(s,0xd8152f,'1');
 plot(s,-4.4,-2.9,1.6);plot(s,2.9,4.4,1.6);strom(s,-4,-1,.85,4);strom(s,4.1,-1.6,.95,5);for(const[x,z]of[[-5,-6],[5,-6.5],[-2.5,-9],[2.8,-9.5]])strom(s,x,z,1.3,Math.round(x+8));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));chodnik(s,2.6,1.6,30);trava(s,1800,-7,7,3.5,7);kvety(s,200,-6,6,3.5,7);
 return{s,p,sr,sp,chv,mac}})(),k1=kam(34);
// ========== 2: izba v inom meste ==========
const s2=(()=>{const s=izba({bg:['#101a48','#243a70','#3a4a7a'],sl:[5,8,8],si:2.3,R0:7,am:.45,hem:[0xdfe8ff,0x4a3a3c],kon:0x7c9bff,hi:.6});
 kus(s,kv(16,.3,9,.03),mat(0xa87a54,{roughness:.7}),0,-.15,1.5);for(let i=0;i<22;i++)kus(s,kv(.02,.01,9,.004),mat(0x7a5436),-7.6+i*.72,.005,1.5);
 const st=mat(0x6fa8a0,{roughness:1});kus(s,kv(16,9,.2,.02),st,0,4.4,-2.1);
 // okno s nočným mestom
 const vyh=kan(512,512,q=>{const g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,'#14225a');g.addColorStop(1,'#e8845a');q.fillStyle=g;q.fillRect(0,0,512,512);for(let i=0;i<13;i++){const x=i*42-12,h=140+220*R(i+3);q.fillStyle=['#1d2648','#263058','#171f3c'][i%3];q.fillRect(x,512-h,40,h);for(let j=0;j<h/26-1;j++)for(let k=0;k<3;k++)if(R(i*31+j*7+k)>.45){q.fillStyle='#ffd27a';q.fillRect(x+6+k*11,512-h+12+j*26,6,11)}}q.fillStyle='#fff4d8';q.beginPath();q.arc(410,90,34,0,7);q.fill()});
 kus(s,new T.PlaneGeometry(2.4,2.3),new T.MeshBasicMaterial({map:vyh,toneMapped:false}),.35,3.5,-1.96).castShadow=false;const ra=mat(0xfaf2e4);for(const x of[-.85,.35,1.55])kus(s,kv(.09,2.4,.12,.02),ra,x,3.5,-1.92);for(const y of[2.33,3.6,4.67])kus(s,kv(2.55,.09,.14,.02),ra,.35,y,-1.92);
 // poschodová posteľ
 const d=mat(0x8a5a3a,{roughness:.6});for(const x of[-2.95,-1.25])for(const z of[-1.85,-.8])kus(s,kv(.12,2.9,.12,.03),d,x,1.45,z);for(const[y,c]of[[.65,0xd8694c],[2.05,0x5a7ad0]]){kus(s,kv(1.82,.16,1.2,.04),d,-2.1,y,-1.32);kus(s,kv(1.7,.2,1.08,.09),mat(c,{roughness:1}),-2.1,y+.17,-1.32);kus(s,kv(.45,.17,.75,.08),mat(0xfffaf0),-2.65,y+.33,-1.32)}for(let i=0;i<5;i++)kus(s,kv(.4,.06,.06,.02),d,-1.35,.45+i*.4,-.72);for(const x of[-1.55,-1.15])kus(s,kv(.06,2.3,.06,.02),d,x,1.15,-.72);
 // stôl s notebookom a lampou
 kus(s,kv(1.75,.11,.85,.03),mat(0xd8a064),2.15,1.2,-1.4);for(const x of[1.4,2.9])for(const z of[-1.7,-1.1])kus(s,kv(.09,1.2,.09,.02),d,x,.6,z);kus(s,kv(.75,.04,.48,.01),lesk(0xb9c3d0),1.95,1.28,-1.3);kus(s,kv(.75,.5,.04,.01),lesk(0xb9c3d0),1.95,1.53,-1.58,-.2);kus(s,new T.PlaneGeometry(.64,.4),sv(0x9fe0ff),1.95,1.535,-1.552,-.2);kus(s,va(.022,.022,.65,8),mat(0x2b3550),2.75,1.6,-1.5,0,0,.25);kus(s,new T.ConeGeometry(.2,.24,18),lesk(0xffc23d),2.62,1.96,-1.5,0,0,-.5);svit(s,0xffd58a,2.5,1.8,-1.3,1.8,.55);
 kus(s,va(1.2,1.2,.02,40),mat(0x7a5ab0,{roughness:1}),.3,.02,.5,0,0,0,[1.2,1,.8]);
 // kufor, z ktorého lietajú veci do police
 const kf=new T.Group();kus(kf,kv(1.1,.34,.72,.09),lesk(0xd8152f),0,.17,0);kus(kf,kv(1.0,.08,.62,.02),mat(0xf2e8d8),0,.34,0);kus(kf,kv(1.1,.72,.13,.06),lesk(0xb81028),0,.68,-.4,-.15);for(const x of[-.3,.3])kus(kf,kv(.09,.36,.74,.02),mat(0xf0c060),x,.17,0);[0x3fae8a,0xffc23d,0x2f6fd6].forEach((c,i)=>kus(kf,kv(.34,.13,.42,.06),mat(c,{roughness:1}),-.3+i*.3,.4,0));kf.position.set(1.35,0,.55);kf.rotation.y=-.3;s.add(kf);
 const p=clovek({tr:0x3f8fd0,typ:'dlhe',vl:0x7a3a1c,no:0x2f3a5a,s:1.08});p.g.position.set(.1,0,.5);s.add(p.g);const tr=kus(p.te,kv(.46,.14,.34,.06),mat(0xffa62b,{roughness:1}),0,.17,.42);
 const kr=[0,1].map(i=>{const b=balik(1.1);b.position.set(-2.8+i*.62,.19,.8+i*.25);b.rotation.y=.4-i;s.add(b);return b});
 // plagát a hodiny
 kus(s,va(.42,.42,.08,32),lesk(0xfffaf0),-1.6,3.4,-1.95,PI/2);const ru=[.3,.22].map((l,i)=>{const g=new T.Group();g.position.set(-1.6,3.4,-1.88+i*.01);kus(g,kv(.045-i*.01,l,.02,.008),mat(0x1a2030),0,l/2,0);s.add(g);return g});kus(s,kv(.9,1.15,.05,.02),mat(0xffc23d),2.55,3.5,-1.97);kus(s,gu(.22,20),mat(0xd8152f),2.55,3.62,-1.93,0,0,0,[1,1,.2]);for(let i=0;i<3;i++)kus(s,kv(.6,.06,.02,.008),mat(0x24406e),2.55,3.22-i*.14,-1.93);
 return{s,p,ru,tr}})(),k2=kam(34);
// ========== 3: päť rokov ==========
const s3=(()=>{const s=svet({sl:[-6,11,10],R0:9,n:['#1c2460','#6a5aa8','#ffb088'],hm:0xb4a0bc,si:2.5});
 kus(s,va(4.4,4.6,.3,56),mat(0xd8c8a4,{roughness:1}),0,0,-.5,0,0,0,[1,1,.75]);
 // päť listov kalendára = päť rokov
 const listy=[0,1,2,3,4].map(i=>{const g=new T.Group(),a=(i-2)*.36;kus(g,kv(.98,1.25,.13,.06),lesk(0xfffdf6),0,0,0);const hl=kus(g,kv(1,.34,.16,.05),mat(0x8d97a5),0,.49,0);napis(g,'ROK',0,.49,.09,.8,{v:150,pomer:3});for(const x of[-.26,.26])kus(g,new T.TorusGeometry(.07,.022,8,16),lesk(0xb9c3d0),x,.66,0,0,PI/2);for(let j=0;j<12;j++)kus(g,kv(.14,.13,.02,.01),mat(0xc9d0e0),-.27+(j%4)*.18,.12-Math.floor(j/4)*.2,.072);
  const f=new T.Group();kus(f,va(.3,.3,.06,28),lesk(0x1fa563),0,0,0,PI/2);kus(f,kv(.08,.18,.04,.015),lesk(0xffffff),-.08,-.03,.045,0,0,.75);kus(f,kv(.08,.32,.04,.015),lesk(0xffffff),.055,.015,.045,0,0,-.68);f.position.set(0,-.22,.16);g.add(f);
  g.position.set((i-2)*1.04,2.55+.42*Math.abs(i-2)*.0,-.8+Math.abs(i-2)*.22);g.rotation.y=-a*.5;s.add(g);return{g,hl,f}});
 const siv=mat(0x8d97a5),cer=mat(0xd8152f);
 // kruhová šípka: ohlásiť znova
 const sip=new T.Group();{const m=lesk(0xffc21a);kus(sip,new T.TorusGeometry(.62,.11,14,60,PI*1.55),m,0,0,0);const a=PI*1.55;kus(sip,new T.ConeGeometry(.26,.42,20),m,.62*Math.cos(a),.62*Math.sin(a),0,0,0,a)}sip.position.set(0,1.72,1.7);s.add(sip);
 const p=clovek({tr:0x3f8fd0,typ:'dlhe',vl:0x7a3a1c,no:0x2f3a5a,s:1});p.g.position.set(-1.25,.15,1.2);p.g.rotation.y=.4;s.add(p.g);
 // okienko úradu
 const pult=new T.Group();kus(pult,kv(1.7,.95,.7,.05),mat(0x8a5a3a,{roughness:.5}),0,.48,0);kus(pult,kv(1.85,.09,.85,.03),mat(0xd8a064),0,.99,0);kus(pult,kv(1.3,.3,.06,.02),lesk(0x24406e),0,.55,.38);napis(pult,'OHLASOVŇA',0,.55,.415,1.2,{v:80,pomer:4.6});const list=new T.Group();kus(list,kv(.42,.54,.015,.004),mat(0xffffff),0,0,0);for(let i=0;i<5;i++)kus(list,kv(.3,.025,.01,.003),mat(0x8d97a5),0,.16-i*.08,.012);list.position.set(-.45,1.3,.2);list.rotation.x=-.35;pult.add(list);pult.position.set(1.2,.15,1.1);s.add(pult);
 const ur=clovek({tr:0x7a5ab0,typ:'sedive',vl:0xc9ccd2,ok:true,s:1});ur.g.position.set(1.45,.15,.45);ur.g.rotation.y=-.35;s.add(ur.g);
 for(const[x,z]of[[-4.2,-3],[4.3,-3.2],[-5.4,-7],[5.5,-7.4],[-2.6,-9],[2.4,-10]])strom(s,x,z,1.2,Math.round(x+8));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));lampa(s,-3.4,-1);lampa(s,3.4,-1,PI);kvety(s,260,-6,6,1.6,7);trava(s,1500,-7,7,3,7);
 return{s,listy,siv,cer,sip,p,ur,list}})(),k3=kam(34);
// ========== 4: peniaze pre obec ==========
const s4=(()=>{const s=svet({sl:[-6,12,10],R0:11,n:['#1a2a6c','#5a78c0','#ffc490'],hm:0xbcb0c4,si:2.6});
 // obecný úrad
 {const g=new T.Group();kus(g,kv(2.8,1.6,1.3,.05),mat(0xf4d9a8),0,.8,0);strecha(g,0xb8442f,3.1,1.8,.8,1.56);kus(g,kv(.75,2.9,.75,.04),mat(0xfbf0d2),0,1.45,.35);const st=new T.ConeGeometry(.6,.8,4);st.rotateY(PI/4);kus(g,st,mat(0x3f8a78),0,3.3,.35);kus(g,va(.23,.23,.05,28),lesk(0xfffaf0),0,2.55,.75,PI/2);kus(g,kv(.03,.17,.02,.005),mat(0x15181e),0,2.62,.79);kus(g,kv(.12,.03,.02,.005),mat(0x15181e),.05,2.55,.79);kus(g,kv(1.9,.34,.08,.02),lesk(0x24406e),0,1.25,.75);napis(g,'OBECNÝ ÚRAD',0,1.25,.8,1.8,{v:76,pomer:5.6});for(const x of[-1,1])okno(g,x,.7,.66,0,.6);kus(g,kv(.45,.75,.06,.02),mat(0x7a3f22),0,.38,.75);g.position.set(0,0,-6.6);s.add(g)}
 // škola
 const skola=new T.Group();{const g=skola;kus(g,kv(2.1,1.35,1.1,.05),mat(0xf6c9a4),0,.68,0);strecha(g,0x8a3b2d,2.35,1.55,.65,1.32);kus(g,kv(1.1,.32,.08,.02),lesk(0xfffaf0),0,1.17,.58);napis(g,'ŠKOLA',0,1.17,.63,1,{v:110,f:'#c8102e',pomer:3.4});for(const x of[-.7,.7])okno(g,x,.62,.56,0,.6);kus(g,kv(.4,.72,.06,.02),mat(0x2f6fd6),0,.37,.57)}skola.position.set(2.1,0,-1.9);skola.rotation.y=-.3;s.add(skola);
 // ihrisko so šmykľavkou a hojdačkou
 const ihr=new T.Group(),hojd=new T.Group();{kus(ihr,va(1.25,1.25,.07,40),mat(0xe8c87a,{roughness:1}),0,.03,0,0,0,0,[1.1,1,.85]);const m=lesk(0x2f6fd6);for(const x of[-.95,-.05])for(const z of[-.3,.3])kus(ihr,va(.035,.035,1.55,8),m,x,.74,z,z>0?-.2:.2);kus(ihr,va(.04,.04,1,10),m,-.5,1.5,0,0,0,PI/2);hojd.position.set(-.5,1.5,0);for(const x of[-.2,.2])kus(hojd,va(.012,.012,1,6),mat(0x3a3040),x,-.5,0);kus(hojd,kv(.52,.07,.24,.02),lesk(0xf2544a),0,-1,0);const dieta=clovek({tr:0xffc23d,typ:'strapate',vl:0x4a2416,s:.45});dieta.g.position.set(0,-1.24,0);dieta.nohy.forEach(n=>n.rotation.x=-1.3);poza(dieta,[.9,.35],[.9,.35]);hojd.add(dieta.g);ihr.add(hojd);
  kus(ihr,kv(.4,.09,1.25,.03),lesk(0xffc21a),.7,.5,.25,.62);for(const x of[.5,.9])kus(ihr,kv(.04,.13,1.25,.02),lesk(0xf2544a),x,.57,.25,.62);kus(ihr,kv(.46,.08,.4,.02),lesk(0x3fae8a),.7,.88,-.45);for(const x of[.52,.88])for(const z of[-.6,-.3])kus(ihr,va(.03,.03,.88,8),m,x,.44,z)}ihr.position.set(-1.7,0,-2.3);ihr.rotation.y=.2;s.add(ihr);
 // nová lampa uprostred
 const lm=new T.Group();lampa(lm,0,0,0);lm.scale.setScalar(.62);lm.position.set(.3,0,.1);s.add(lm);const ziara=svit(s,0xffd27a,.7,2,.2,3,0);
 const lud=[[-2.3,0x2f6fd6,'kratke',0x3b2418,.82,false],[-1.15,0xd8694c,'dlhe',0x7a3a1c,.78,true],[0,0x3fae8a,'sedive',0xc9ccd2,.76,false],[1.15,0x7a5ab0,'dlhe',0x2a1c14,.8,false],[2.3,0xffa62b,'strapate',0x4a2416,.6,false]].map(([x,tr,typ,vl,m,sukna])=>{const p=clovek({tr,typ,vl,s:m,sukna});p.g.position.set(x,.04,1.5-.12*Math.abs(x));p.g.rotation.y=-x*.08;s.add(p.g);return p});
 const ciele=[[-1.9,1.5,-2.2],[.72,2.15,.1],[2.1,2.1,-1.9]];
 const mince=[...Array(36)].map((_,i)=>{const g=new T.Group();kus(g,va(.15,.15,.045,24),lesk(0xffc53d),0,0,0,PI/2);kus(g,va(.09,.09,.055,20),lesk(0xffe08a),0,0,0,PI/2);svit(g,0xffd23e,0,0,.05,.55,.35);s.add(g);return g});
 for(const[x,z]of[[-4,-4.4],[4.2,-4.6],[-5,-7.6],[5,-8],[-2.8,-9.6],[2.8,-10]])strom(s,x,z,1.2,Math.round(x+8));strom(s,-3.9,0,.7,3);strom(s,3.9,-.4,.7,4);for(const[x,z,ry]of[[-3.7,-7,.4],[3.8,-7,-.4]])domcek(s,x,z,0xc7d6e8,0xa65a42,ry,1.2);for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));chodnik(s,1.5,1.5,30);trava(s,1800,-7,7,3,7);kvety(s,200,-6,6,2.6,7);
 return{s,hojd,lud,mince,ciele,ziara,skola,ihr,lm}})(),k4=kam(34);
// ========== 5: obec ==========
const s5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#101a4c','#5a4a96','#ff9a68'],hm:0xa890b0,si:2.3});
 [[-3.4,-3.4,.35,0xf4d9a8,0xb8442f],[-.9,-5.6,.05,0xc7d6e8,0x8a3b2d],[1.9,-4.6,-.15,0xdfe6d2,0xa65a42],[3.8,-2.6,-.4,0xf6e6c2,0xb8442f],[-5,-6.5,.3,0xe8b4a0,0x8a3b2d],[5.2,-6.8,-.3,0xf4d9a8,0xa65a42],[.8,-9,0,0xe9c7a0,0xb8442f],[-3,-9.4,.2,0xdfe6d2,0x8a3b2d]].forEach(([x,z,ry,c,kr])=>domcek(s,x,z,c,kr,ry,1.35));
 for(const[x,z,v]of[[-4.3,-1.2,1],[4.6,-.6,.95],[-2.2,-8,1.2],[3,-7.6,1.3],[-7,-4,1.4],[7,-4,1.4]])strom(s,x,z,v,Math.round(x*3+20));plot(s,-4.4,-2.2,-1.2);plot(s,2.2,4.4,-1.2);lampa(s,-2.9,.6);lampa(s,2.9,.6,PI);chodnik(s,1.6,2.6,30);trava(s,2400,-7,7,-1.1,.2);trava(s,1500,-7,7,3,7);kvety(s,200,-6,6,3,7);for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));
 const m=maskot();m.g.position.set(0,.06,1.9);m.g.scale.setScalar(1.3);s.add(m.g);
 const lud=[clovek({tr:0x3f8fd0,typ:'dlhe',vl:0x7a3a1c,no:0x2f3a5a}),clovek({tr:0xffc23d,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x4a3f38})];lud.forEach((p,i)=>{p.g.position.set(i?1.75:-1.75,.06,.7);p.g.rotation.y=i?-.25:.25;s.add(p.g)});return{s,m,lud}})(),k5=kam(34);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=s0,w=Math.sin(t*1.9);z.p.z(w>0?.6:.1,t,1);z.p.h.rotation.y=.6*w;z.p.g.rotation.y=.18*w;poza(z.p,[.15,.3],[.7,1.35,.7]);z.p.g.updateMatrixWorld(true);z.p.ru[1].b.localToWorld(z.ru.set(0,-.3,0));z.k.position.copy(z.ru).add(new T.Vector3(.05,.82,.15));z.k.rotation.z=.22*Math.sin(t*5);z.q.forEach((e,i)=>{const k=pruz(t,.5+i*.5,.4);e.position.set(i?1:-1,3+.12*Math.sin(t*3+i*2),1.6);e.scale.setScalar(Math.max(.001,k));e.visible=k>0;e.rotation.z=.15*Math.sin(t*2.4+i*3)});
  pohlad(k0,[mix(-1.6,1.2,u),mix(5.4,4.8,u),mix(20,18.4,u)],[0,2.3,0],-120);return[z.s,k0]},text:t=>{titul(t+1,['Trvalý','a prechodný pobyt'],430,96);riadok('Aký je medzi nimi rozdiel?',68,660,54,ZL,700,os(t,1.7,2));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=s1,k=pruz(t,.5,.5);z.p.z(1,t,1);const q=2.2+.2*Math.sin(t*6);poza(z.p,[.2,.3],[.3,q,.2]);z.chv.rotation.z=-.5-.4*Math.sin(t*3);z.sp.visible=k>0;z.sp.scale.setScalar(.68);z.sp.position.set(0,3.28+(1-clamp(k))*2.5+.08*Math.abs(Math.sin(t*3)),1.6);z.sp.rotation.y=.2*Math.sin(t*1.7);
  const h=os(t,2.3,2.6);z.sr.visible=h>0;z.sr.scale.setScalar(Math.max(.001,h*(1+.12*Math.max(0,Math.sin(t*7)))));z.sr.position.set(1.05,2.0+.08*Math.sin(t*2),.9);
  pohlad(k1,[mix(2.6,-1.4,u),mix(5.4,4.6,u),mix(20,18.4,u)],[0,3.1,0],-170);return[z.s,k1]},text:t=>{titul(t,['Trvalý pobyt:','naraz iba jeden'],430,96);riadok('spravidla tam, kde naozaj bývaš',68,650,46,ZL,700,os(t,2,2.3));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=s2;z.p.z(1,t,1);const k=.5+.5*Math.sin(t*2.6);z.p.g.position.set(mix(.55,-.55,k),.04*Math.abs(Math.sin(t*5)),.5);z.p.g.rotation.y=mix(.9,-.8,k);poza(z.p,[.85,.12,.6],[.85,.12,.6]);z.ru[0].rotation.z=-t*2.4;z.ru[1].rotation.z=-t*.4;
  pohlad(k2,[mix(-2.6,1.6,u),mix(4.6,4,u),mix(17.8,16.4,u)],[0,2.3,-.5],-170);return[z.s,k2]},text:t=>{titul(t,['Prechodný pobyt'],430,90);riadok('keď inde bývaš dlhšie ako',68,510,48,'#fff',700,os(t,.6,.9));riadok('90 dní',64,680,180,ZL,700,os(t,2.4,2.65));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=s3;z.listy.forEach((l,i)=>{const a=.35+i*.2,k=os(t,a,a+.2),p=pruz(t,a,.4);l.hl.material=k>.5?z.cer:z.siv;l.f.visible=k>0;l.f.scale.setScalar(Math.max(.001,p));l.g.position.y=2.5+.22*Math.sin(PI*clamp((t-a)/.4))+.03*Math.sin(t*3+i);l.g.scale.setScalar(Math.max(.001,pruz(t+.2,i*.07,.4)))});
  const s=pruz(t,1.7,.4);z.sip.visible=s>0;z.sip.scale.setScalar(Math.max(.001,s*.6));z.sip.rotation.z=-t*2.2;z.p.z(1,t,1);z.ur.z(1,t,2);poza(z.p,[.2,.2],[mix(.2,1.2,os(t,1.6,2.1)),.1,.5]);poza(z.ur,[.6,.2,.6],[.6,.2,1+.2*Math.sin(t*9)]);z.ur.h.rotation.x=.1*Math.sin(t*3);z.list.position.y=1.3+.04*Math.sin(t*4);
  pohlad(k3,[mix(1.8,-1.4,u),mix(5,4.5,u),mix(18,16.6,u)],[0,2.4,0],-130);return[z.s,k3]},text:t=>{titul(t,['Platí najviac'],430,90);riadok('5 rokov',64,600,180,ZL,700,os(t,.2,.45));riadok('potom ho ohlásiš znova',68,690,54,MO,700,os(t,1.6,1.9));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=s4;z.hojd.rotation.x=.5*Math.sin(t*2.8);z.lud.forEach((p,i)=>{p.z(1,t,i);const q=os(t,.4+i*.15,.7+i*.15);poza(p,[.2,.2],[mix(.2,.3,q),mix(.2,2.3+.2*Math.sin(t*7+i),q),.1]);p.g.position.y=.04+.05*Math.max(0,Math.sin(t*4+i*1.4))});
  z.mince.forEach((c,i)=>{const od=z.lud[i%5].g.position,ci=z.ciele[i%3],s=t-.6-i*.09,k=(s*.55)%1;c.visible=s>0;const x=mix(od.x,ci[0],k),y=mix(od.y+1.4,ci[1],k)+.8*Math.sin(PI*k),q=mix(od.z,ci[2],k);c.position.set(x,y,q);c.rotation.y=t*6+i;c.scale.setScalar(Math.max(.001,Math.min(1,k*6,(1-k)*5)))});
  const g=os(t,2,3.2);z.ziara.material.opacity=.45*g;[z.skola,z.ihr].forEach((o,i)=>o.scale.setScalar(1+.07*Math.sin(PI*os(t,1.9+i*.6,2.5+i*.6))));
  pohlad(k4,[mix(-1.8,1.6,u),mix(10.6,9.8,u),mix(19,17.6,u)],[0,1.2,-1.8],-200);return[z.s,k4]},text:t=>{titul(t,['Peniaze pre obec'],430,88);riadok('z daní aj podľa toho,',68,520,50,'#fff',700,os(t,.3,.6));riadok('koľko ľudí v nej má',68,590,50,'#fff',700,os(t,.6,.9));riadok('trvalý pobyt',64,692,104,ZL,700,os(t,2.6,2.9));riadok('zjednodušený obrázok',64,1536,27,'#ffffffd8',500);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,z=s5,w=Math.sin(t*2.4);z.m.z(t);z.m.g.position.y=.09+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lud.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.06*Math.sin(t*3+i);poza(p,[.15,.2],[.15,.2])});
  pohlad(k5,[mix(1.1,-1,u),mix(4.4,3.9,u),mix(17,15.6,u)],[0,2.1,0],10);return[z.s,k5]},text:t=>{titul(t,['Koľko ľudí má','tvoja obec?'],450,104);riadok('Pozri si to na webe Mesto v číslach',64,660,44,'#fff',500,os(t,.8,1.1));adresa(t-2,'mesto',1440);zdroj('Hlas: umelá inteligencia',os(t,2.2,2.5));if(t<2.2)zdroj(Z,1-os(t,1.9,2.2))}}]);
