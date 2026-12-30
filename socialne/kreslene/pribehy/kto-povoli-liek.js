import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,ruka,tvar,noha,clovek,poza,izba,svet,chodnik,lampa,strom,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,fasada,skatulka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 362/2011 Z. z. a EMA',MODRA=0x2f7fd8,
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,-.3,0))},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(30,.1,24),mat(c,{roughness:.55}),0,-.05,3).castShadow=false},
stena=(s,c,z,w=30)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
stol=(s,w,x,y,z,d=1,c=0xc08a52)=>{const dr=mat(c,{roughness:.5});kus(s,kv(w,.1,d,.04),dr,x,y-.05,z);for(const a of[-1,1])for(const b of[-1,1])kus(s,va(.05,.04,y-.1,10),dr,x+a*(w/2-.14),(y-.1)/2,z+b*(d/2-.14))},
sklo=()=>new T.MeshPhysicalMaterial({color:0xdff6ff,roughness:.05,transparent:true,opacity:.32,envMapIntensity:1.8,depthWrite:false}),
fajka=(c=0x17a377,r=.26)=>{const g=new T.Group(),i=new T.Group();kus(g,va(r,r,.07,36),lesk(c),0,0,0,PI/2);kus(i,ka(.03,.09),sv(0xffffff),-.065,-.035,.06,0,0,.8);kus(i,ka(.03,.22),sv(0xffffff),.05,.015,.06,0,0,-.7);i.scale.set(r/.26,r/.26,1);g.add(i);return g},
/** Nová krabička lieku ako postavička, bez názvu. */
krab=()=>{const g=new T.Group(),te=new T.Group(),m=mat(0xfbfaf5,{roughness:.55}),tm=mat(0x1c3a5a),bi=lesk(0xf4f8ff);te.position.y=.36;g.add(te);kus(te,kv(1.12,.98,.5,.07),m,0,.56,0);kus(te,kv(1.13,.24,.51,.03),lesk(MODRA),0,.22,0);kus(te,kv(1.13,.07,.51,.02),lesk(0x3df5b0),0,.39,0);for(const[a,b]of[[.18,.055],[.055,.18]])kus(te,kv(a,b,.02,.006),lesk(0x17a377),-.4,.9,.255);napis(te,'NOVÝ LIEK',0,.22,.262,.86,{v:92,pomer:4.4});
 const tv=tvar(te,0,.73,.255,{s:1.35,m,du:0x12406a,usta:0x3a1020,roz:.19}),ru=[-1,1].map(x=>ruka(te,x*.58,.56,tm,false,bi,.24,.048)),nohy=[-1,1].map(x=>noha(g,x*.24,.42,tm,bi));return{g,te,ru,nohy,z:tv.z}},
lupa=(rucka=true)=>{const g=new T.Group();kus(g,new T.TorusGeometry(.33,.05,14,48),lesk(0x27324a));kus(g,new T.CircleGeometry(.31,40),sklo()).castShadow=false;kus(g,ka(.012,.16),sv(0xffffff),-.14,.14,.01,0,0,-.8);if(rucka)kus(g,ka(.055,.3),lesk(0x8a5f3a),0,-.56,0);return g},
urednik=()=>clovek({tr:0x4a5a8a,no:0x2b3040,typ:'kratke',vl:0x5a4030,ok:true});
// A: závora pred lekárňou
const A=svet({n:['#121a52','#5a4a90','#f0a878'],hm:0x9a7a90,si:2.4,R0:7}),kA=kam(),kA1=krab(),rameno=new T.Group(),majak=[];
{const f=fasada(A);f.scale.setScalar(.66);f.position.set(-.2,0,-2.3);chodnik(A,.5,4);for(const[x,z,s,i]of[[-3.3,-3.6,1.1,1],[3.4,-3.8,1.2,4]])strom(A,x,z,s,i);lampa(A,-2.2,-.9);
 kus(A,kv(.34,1.15,.34,.07),lesk(0xf2b92c),1.5,.62,-.35);kus(A,va(.1,.1,.12,20),sv(0xff8a2a),1.5,1.27,-.35);majak.push(svit(A,0xff8a2a,1.5,1.3,-.25,1.2,.6));
 for(let i=0;i<9;i++)kus(rameno,kv(.36,.16,.1,.02),lesk(i%2?0xfaf4e8:0xe8602c),-.18-i*.36,0,0);rameno.position.set(1.5,.98,-.14);A.add(rameno);kus(A,kv(.14,.95,.14,.03),mat(0x27324a),-1.75,.48,-.35)}
kA1.g.position.set(-.35,.06,.75);A.add(kA1.g);
// B: laboratórium a dobrovoľníci
const B=izba({bg:['#10263a','#24506a','#5f9f98'],si:2.2,am:.42,hi:.65,R0:8,kon:0x9fd8ff}),kB=kam(),vedec=clovek({tr:0xf7fbfb,no:0x2f4a7a,typ:'dlhe',vl:0x3a2012,ok:true}),bubl=[],tekut=[];
podlaha(B,0x7a9ca0);stena(B,0x2a6070,-1.9);
{stol(B,2.7,0,.95,-.2,.85,0xe8eef2);const banka=(x,z,c,s)=>{const g=new T.Group();kus(g,new T.LatheGeometry([[0,0],[.25,0],[.26,.05],[.08,.37],[.075,.55],[.1,.57]].map(p=>new T.Vector2(...p)),32),sklo()).castShadow=false;kus(g,va(.13,.23,.19,28),lesk(c),0,.11,0);g.position.set(x,.95,z);g.scale.setScalar(s);B.add(g);for(let i=0;i<4;i++){const e=kus(B,gu(.03,10),lesk(c),x,1.4,z);bubl.push({e,x,z,i,s})}};banka(-1.05,-.15,0x35c98e,1.2);banka(-.45,.05,0x7a6be0,.85);banka(1.05,-.2,0xf2a32c,1.0);
 kus(B,kv(.55,.08,.2,.02),mat(0xc08a52),.45,.99,.05);for(let i=0;i<4;i++){kus(B,va(.045,.045,.34,14),sklo(),.27+i*.12,1.16,.05);kus(B,va(.035,.035,.16,14),lesk([0xff6a8a,0x3aa7e8,0x35c98e,0xffc23d][i]),.27+i*.12,1.1,.05)}
 for(const y of[2.45]){kus(B,kv(2.6,.07,.35,.02),mat(0xd9e2ea),0,y,-1.62);for(let i=0;i<8;i++){const h=.25+.22*R(i+3);kus(B,va(.1,.1,h,18),lesk([0x35c98e,0xf2a32c,0x7a6be0,0x3aa7e8][i%4]),-1.05+i*.3,y+.04+h/2,-1.62);kus(B,va(.05,.05,.08,12),mat(0xf4f1ea),-1.05+i*.3,y+.07+h,-1.62)}}
 vedec.g.position.set(.25,0,-.85);vedec.g.scale.setScalar(1.14);B.add(vedec.g)}
const DOB=[[-1.14,.88,{tr:0xffc23d,typ:'strapate',vl:0x6b3a1c}],[-.38,.98,{tr:0x2fae8c,typ:'dlhe',vl:0x2a1a12,no:0x7a3f62,sukna:true,ko:0xc98a62}],[.4,1.0,{tr:0xe8647a,typ:'kratke',vl:0x1c1410,fuzy:true}],[1.16,.92,{tr:0x4a6fb8,typ:'sedive',vl:0xd9dde2,ok:true,no:0x4a3f38}]].map(([x,s,o],i)=>{const p=clovek(o),f=fajka(0x17a377,.2);p.g.position.set(5+x,0,i%2?.4:0);p.g.scale.setScalar(s);B.add(p.g,f);return{p,f,x,s,i}});
{kus(B,kv(3.0,.62,.08,.1),mat(0xf4f8fa),5,3.0,-1.72);napis(B,'KLINICKÁ ŠTÚDIA',5,3.0,-1.67,2.8,{v:62,f:'#12406a',pomer:5.4,sv:false});for(let i=0;i<4;i++)kus(B,va(.34,.34,.03,36),mat(0x3df5b0),3.86+i*.76,.02,i%2?.4:0)}
// C: úrad, spis a lupa
const C=izba({bg:['#141c3c','#34406a','#8a90b8'],si:2.0,am:.4,hi:.62,R0:6,kon:0xb0c4ff}),kC=kam(),ur=urednik(),lu=lupa(),odt=[];
podlaha(C,0x8a6a52);stena(C,0x44527e,-1.8);
{for(const x of[-1.55,1.55])for(let v=0;v<4;v++){kus(C,kv(.7,.06,.35,.02),mat(0x8a5f3a),x,.45+v*.55,-1.55);for(let i=0;i<5;i++)kus(C,kv(.1,.36+.08*R(i+v*5+x),.26,.015),lesk([0xc9584a,0x3aa7e8,0x35c98e,0xf2b92c,0x7a6be0][(i+v)%5]),x-.26+i*.13,.68+v*.55,-1.55)}
 [['účinkuje',3.32],['bezpečný',2.8]].forEach(([s,y])=>{kus(C,kv(1.95,.46,.08,.1),mat(0xfffdf6),.0,y,-1.62);kus(C,kv(.32,.32,.03,.06),mat(0xc9d6dc),-.66,y,-1.56);napis(C,s,.24,y,-1.56,1.25,{v:100,f:'#10232c',pomer:3.6,sv:false});const f=fajka(0x17a377,.21);f.position.set(-.66,y,-1.5);C.add(f);odt.push(f)});
 stol(C,2.5,0,.92,.45,.85);
 for(let i=0;i<9;i++)kus(C,kv(.82,.045,.56,.008),mat(i%3?0xfffdf4:0xe9dfc8),.34+.02*Math.sin(i*5),.945+i*.047,.5,0,.03*Math.sin(i*3),0);kus(C,kv(.9,.05,.62,.015),lesk(0x2f5f9a),.34,1.38,.5);kus(C,kv(.6,.012,.38,.004),mat(0xfffdf4),.34,1.412,.5);for(let i=0;i<4;i++)kus(C,kv(.44,.006,.02,.002),mat(0x8a9aa8),.34,1.42,.38+i*.08);
 kus(C,va(.09,.08,.17,20),lesk(0xf2a32c),-.95,1.0,.6);const sk=skatulka(MODRA,.42);sk.position.set(1.05,.92,.55);sk.rotation.y=-.3;C.add(sk);kus(C,va(.03,.03,.45,10),mat(0x27324a),-.75,1.14,.2);kus(C,new T.ConeGeometry(.17,.18,24,1,true),lesk(0x17a377),-.75,1.42,.2);svit(C,0xffd98a,-.75,1.33,.25,.9,.5);C.add(lu)}
ur.g.position.set(-.32,0,-.35);ur.g.scale.setScalar(1.1);ur.g.rotation.y=.12;C.add(ur.g);
// D: budova ŠÚKL so slovenskou vlajkou
const D=svet({n:['#10276a','#4a6aa8','#f0c0a0'],hm:0x90a0c0,si:2.6,R0:8}),kD=kam(),vlajka=(()=>{const t=kan(600,400,q=>{q.fillStyle='#fff';q.fillRect(0,0,600,400);q.fillStyle='#0b4ea2';q.fillRect(0,133,600,134);q.fillStyle='#ee1c25';q.fillRect(0,267,600,133);
 const stit=()=>{q.beginPath();q.moveTo(95,95);q.lineTo(285,95);q.lineTo(285,215);q.bezierCurveTo(285,275,240,305,190,325);q.bezierCurveTo(140,305,95,275,95,215);q.closePath()};stit();q.fillStyle='#ee1c25';q.fill();q.save();stit();q.clip();q.fillStyle='#fff';q.fillRect(178,120,24,160);q.fillRect(148,150,84,22);q.fillRect(132,195,116,22);q.fillStyle='#0b4ea2';for(const[x,y,r]of[[135,315,48],[245,315,48],[190,295,50]]){q.beginPath();q.arc(x,y,r,0,7);q.fill()}q.restore();stit();q.strokeStyle='#fff';q.lineWidth=10;q.stroke()}),g=new T.PlaneGeometry(1.0,.667,24,6),m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,color:0xe8e8e8,side:T.DoubleSide,toneMapped:false}));g.translate(.5,0,0);const o=g.attributes.position.array.slice();return{m,v(t){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=o[i*3];p.setZ(i,.07*x*Math.sin(x*7-t*5))}p.needsUpdate=true}}})(),ludD=clovek({tr:0x2fae8c,typ:'dlhe',vl:0x7a3a1c,no:0x33415c}),kD1=krab();
{chodnik(D,.6,4.5);const m=mat(0xf0e6d2,{roughness:.9}),s=mat(0xfffaf0,{roughness:.8});kus(D,kv(3.0,2.5,1.2,.05),m,-.55,1.3,-2.4);kus(D,kv(3.25,.28,1.4,.04),s,-.55,2.67,-2.4);kus(D,new T.ConeGeometry(2.2,.6,4),mat(0x8a3b2d),-.55,3.11,-2.4,0,PI/4,0,[1,1,.42]);
 for(const x of[-1.85,-1.2,.1,.75])kus(D,va(.09,.11,1.55,20),s,x,.9,-1.7);kus(D,kv(2.9,.14,.5,.03),s,-.55,.08,-1.65);kus(D,kv(.55,1.2,.06,.02),mat(0x6a4a32),-.55,.75,-1.78);
 kus(D,kv(2.75,.82,.1,.08),lesk(0x12406a),-.55,2.12,-1.62);napis(D,'ŠÚKL',-.55,2.27,-1.56,1.6,{v:112,pomer:3.6});napis(D,'Štátny ústav pre kontrolu liečiv',-.55,1.87,-1.56,2.55,{v:34,pomer:12});
 for(const[x,z,k,i]of[[-3,-3,1.1,1],[3.2,-3.4,1.2,3]])strom(D,x,z,k,i);lampa(D,-2.1,-.8);for(let i=0;i<9;i++)kus(D,gu(.16,12),mat(0x3f8f4e,{roughness:1}),-2.05+i*.38,.14,-1.3-(i%2)*.05)}
vlajka.m.position.set(1.14,2.92,-.6);vlajka.m.scale.setScalar(.66);kus(D,va(.035,.045,3.3,12),lesk(0xc9d2dc),1.12,1.65,-.6);kus(D,gu(.07),lesk(0xf0bf45),1.12,3.32,-.6);D.add(vlajka.m);
ludD.g.position.set(-.95,.06,.4);ludD.g.scale.setScalar(.82);ludD.g.rotation.y=.4;kD1.g.position.set(.7,.06,.7);kD1.g.scale.setScalar(.7);kD1.g.rotation.y=-.3;D.add(ludD.g,kD1.g);
// E: vlajka EÚ, pečiatka
const E=izba({bg:['#0a1038','#1c2c70','#4a62a8'],si:2.0,am:.4,hi:.6,R0:6,kon:0x9fb8ff}),kE=kam(),komis=clovek({tr:0x2b3550,no:0x20263a,typ:'dlhe',vl:0xb9803a,ok:true}),peciatka=new T.Group(),odtlacok=new T.Group();
podlaha(E,0x2a3660);stena(E,0x222e62,-1.8);
{const t=kan(900,600,q=>{q.fillStyle='#003399';q.fillRect(0,0,900,600);q.fillStyle='#ffcc00';for(let i=0;i<12;i++){const a=i*PI/6,x=450+200*Math.sin(a),y=300-200*Math.cos(a);q.beginPath();for(let k=0;k<10;k++){const u=k*PI/5,r=k%2?13:34;q.lineTo(x+r*Math.sin(u),y-r*Math.cos(u))}q.fill()}});
 kus(E,kv(3.0,2.04,.08,.03),lesk(0xf0bf45),0,2.5,-1.68);kus(E,new T.PlaneGeometry(2.9,1.933),new T.MeshBasicMaterial({map:t,color:0xf0f0f0,toneMapped:false}),0,2.5,-1.63);
 stol(E,2.7,0,.95,.55,.95,0x7a4a2c);const sk=skatulka(MODRA,.72);sk.position.set(-.72,.95,.55);sk.rotation.y=.28;E.add(sk);
 kus(odtlacok,kv(.92,.03,.68,.01),mat(0xfffdf4),0,0,0);E.add(odtlacok);odtlacok.position.set(.42,1.13,.75);odtlacok.rotation.x=.55;kus(E,kv(.7,.16,.2,.03),mat(0x8a5f3a),.42,1.0,.55);
 for(let i=0;i<3;i++)kus(odtlacok,kv(.66,.006,.025,.002),mat(0x8a9aa8),0,.02,-.25+i*.08);
 kus(peciatka,va(.13,.14,.09,28),lesk(0x8a5f3a),0,.045,0);kus(peciatka,va(.045,.07,.16,16),lesk(0x8a5f3a),0,.17,0);kus(peciatka,gu(.09),lesk(0x6a4428),0,.29,0);kus(peciatka,va(.135,.135,.025,28),mat(0x17a377),0,0,0);E.add(peciatka)}
const razitko=napis(odtlacok,'POVOLENÉ',0,.022,.1,.84,{v:100,f:'#0d8a5c',pomer:3.4,rx:-PI/2});
komis.g.position.set(.72,0,-.25);komis.g.scale.setScalar(1.18);komis.g.rotation.y=-.22;E.add(komis.g);
// F: lekáreň, krabička na pulte pod dohľadom
const F=lekaren(),kF=kam(),kF1=krab(),strazca=urednik(),lF=lupa(false),tyc=new T.Mesh(va(.045,.045,1,12),lesk(0x8a5f3a)),vlny=[],radar=new T.Group();
{kF1.g.position.set(-.55,1.12,.15);kF1.g.scale.setScalar(.82);F.add(kF1.g);strazca.g.position.set(.95,.34,-.75);strazca.g.scale.setScalar(1.18);strazca.g.rotation.y=-.45;F.add(strazca.g,lF,tyc);kus(F,kv(.8,.34,.6,.04),mat(0x9c6f42),.95,.17,-.75);
 for(let i=0;i<3;i++){const e=new T.Mesh(new T.TorusGeometry(.7,.018,8,64),new T.MeshBasicMaterial({color:0x3df5b0,transparent:true,depthWrite:false}));e.position.set(-.55,1.14,.15);e.rotation.x=PI/2;F.add(e);vlny.push(e)}
 kus(radar,va(.1,.14,.1,20),lesk(0x27324a),0,0,0);kus(radar,va(.03,.03,.25,10),lesk(0x8d97a5),0,.15,0);const m=new T.Group();kus(m,new T.SphereGeometry(.26,32,16,0,2*PI,0,PI/3),mat(0xf4f8fa,{side:T.DoubleSide,roughness:.4}),0,0,0,-PI/2,0,0).position.z=.2;kus(m,gu(.035,10),sv(0x3df5b0),0,0,.12);m.position.y=.34;radar.add(m);radar.userData=m;radar.position.set(1.4,1.17,.2);F.add(radar)}
// G: záver
const G=svet({n:['#0a1440','#2c4a7a','#c07a86'],hm:0x3a4a70,si:1.8,R0:7}),kG=kam(),dG=kapsula(),kG1=krab();
chodnik(G,.6,4.5);for(const[x,z,s,i]of[[-3,-3.5,1.15,1],[3.1,-4,1.3,4],[-.8,-7,1.1,2]])strom(G,x,z,s,i);{const f=fasada(G);f.scale.setScalar(.5);f.position.set(.3,0,-3.4)}lampa(G,-2,-1.2);lampa(G,2.2,-2,PI);
kG1.g.position.set(-.68,.06,.6);kG1.g.scale.setScalar(.88);kG1.g.rotation.y=.22;dG.g.position.set(.7,.06,.55);dG.g.scale.setScalar(.95);dG.g.rotation.y=-.2;G.add(kG1.g,dG.g);
film('doplatky',[
{kres:(t,d)=>{kA1.z(t);const h=Math.max(0,Math.sin(t*3.4))*(t>1&&t<2.8?1:0);kA1.g.position.y=.06+.16*h;kA1.g.rotation.y=.12*Math.sin(t*1.5);poza(kA1,[.25,.55+.3*os(t,2.6,3),.2],[.25,.55+1.6*os(t,2.6,3),.4+.5*os(t,2.6,3)]);majak[0].material.opacity=.3+.5*Math.abs(Math.sin(t*5));rameno.rotation.z=-.012*Math.sin(t*9)*Math.max(0,1-(t-1)*.8)*os(t,.9,1);
 const u=t/d;pohlad(kA,[mix(-.6,.5,u),2.6,mix(10.8,10.0,u)],[0,1.45,0],-140);return[A,kA]},text:t=>titul(t+1,['Kto povolí','nový liek?'],440,108)},
{veta:1,kres:(t,d,v)=>{const p=os(t,1.9,2.6),x=5*p;vedec.z(1,t,0);vedec.h.rotation.set(.08,.12*Math.sin(t*1.6),0);poza(vedec,[1.0,.35,1.0+.2*Math.sin(t*4)],[.6,.2,.5]);bubl.forEach(({e,x:bx,z,i,s})=>{const u=(t*.7+i/4+bx)%1;e.position.set(bx+.04*Math.sin(u*9+i),.95+s*.55+u*.55,z);e.scale.setScalar(Math.sin(PI*u)+.001)});
 DOB.forEach(({p:o,f,x:dx,s,i})=>{const z=2.7+i*.28;o.z(1,t,i);o.h.rotation.set(0,0,.06*Math.sin(t*2.6+i));o.g.position.y=.08*Math.abs(Math.sin((t-z)*6))*os(t,z,z+.1)*Math.max(0,1-(t-z)*.9);poza(o,[.15,.18,.2],[.15,.18+(i===0?1.9*os(t,3.2,3.6):0),.2]);f.position.set(5+dx,2.14*s+.28,i%2?.4:0);f.visible=t>z;f.scale.setScalar(pruz(t,z,.4)+.001)});
 pohlad(kB,[x+mix(-.35,.35,t/d),2.6,10.8],[x,1.55,0],-130);return[B,kB]},text:t=>{if(t<2.25)titul(t,['najprv','laboratórium'],440,104);else titul(t-2.3,['potom štúdie','s dobrovoľníkmi'],440,100)}},
{veta:2,kres:(t,d)=>{ur.z(t>4.9?1:.2,t,0);const s=Math.sin(t*2.1);ur.h.rotation.set(.17-.3*os(t,3,3.3)*(1-os(t,4.9,5.2)),.1*s,0);poza(ur,[.8,.1,.7],[1.1+.08*Math.cos(t*2.1),.15+.12*s,.5]);const h=ruk(ur,1);lu.position.set(h.x,h.y+.5,h.z+.1);lu.rotation.set(-.3,0,-.08*s);
 odt.forEach((f,i)=>{const z=[3.35,4.5][i];f.visible=t>z;f.scale.setScalar(pruz(t,z,.4)+.001)});
 const u=t/d;pohlad(kC,[mix(.5,-.4,u),2.7,mix(11.2,10.5,u)],[0,1.75,0],-130);return[C,kC]},text:t=>{titul(t,['liekový úrad','výsledky preverí'],440,96);zdroj(Z)}},
{veta:3,kres:(t,d)=>{vlajka.v(t);ludD.z(1,t,0);ludD.h.rotation.set(-.12,.2,.04*Math.sin(t*2));poza(ludD,[.2,.2],[.3,1.5+.12*Math.sin(t*3),.5]);kD1.z(t,true);kD1.g.position.y=.06+.09*Math.abs(Math.sin(t*4));poza(kD1,[.2,.5],[.2,.5]);
 const u=t/d;pohlad(kD,[mix(-.7,.6,u),2.6,mix(11.3,10.7,u)],[0,1.6,0],-130);return[D,kD]},text:t=>{titul(t,['na Slovensku','je to ŠÚKL'],440,104);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const k=os(t,.6,1.25)-os(t,1.6,2.2);komis.z(1,t,0);komis.h.rotation.set(.12*k,-.12,.04*Math.sin(t*2.4));
 poza(komis,[.3,.25,.3],[mix(1.15,.75,k),.05,mix(.9,.35,k)]);const h=ruk(komis,1);const cie=new T.Vector3(.45,1.2,.8),horny=new T.Vector3(h.x,h.y-.24,h.z+.06);peciatka.position.lerpVectors(horny,cie,k);peciatka.rotation.x=.55*k;
 razitko.visible=t>1.3;razitko.scale.setScalar(t>1.3?mix(1.5,1,os(t,1.3,1.55)):1);
 const u=t/d;pohlad(kE,[mix(-.45,.45,u),2.7,mix(11.1,10.5,u)],[0,1.7,0],-130);return[E,kE]},text:t=>{titul(t,['pre celú úniu','Európska komisia'],440,96);zdroj(Z)}},
{veta:5,kres:(t,d)=>{kF1.z(t,true);poza(kF1,[.2,.5,.2],[.2,.5+1.4*os(t,2,2.4),.3+.3*Math.sin(t*7)*os(t,2,2.4)]);strazca.z(.6,t,0);strazca.h.rotation.set(.16,-.15,.04*Math.sin(t*2));poza(strazca,[1.2+.08*Math.sin(t*2.3),.1+.08*Math.sin(t*1.9),.3],[.2,.2]);const h=ruk(strazca,0);lF.position.set(-.32+.16*Math.sin(t*1.9),2.68+.06*Math.sin(t*2.3),.15);lF.rotation.set(-.2,0,0);const sm=h.clone().sub(lF.position),dl=sm.length()-.33;sm.normalize();tyc.scale.y=dl;tyc.position.copy(lF.position).addScaledVector(sm,.33+dl/2);tyc.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),sm);
 vlny.forEach((e,i)=>{const u=(t*.55+i/3)%1;e.scale.setScalar(.5+1.0*u);e.material.opacity=.85*Math.sin(PI*u)});radar.userData.rotation.y=Math.sin(t*2.2)*1.1-.5;
 const u=t/d;pohlad(kF,[mix(.55,-.45,u),2.9,mix(11,10.3,u)],[0,1.75,0],-130);return[F,kF]},text:t=>{titul(t,['kontrola','pokračuje'],440,104)}},
{veta:6,kres:(t,d)=>{dG.z(t);kG1.z(t,true);const s=1-.6*os(t,2.6,3.6);dG.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*s;kG1.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8+1.4))*s;poza(dG,[.25,.5],[.2,2.85+.22*Math.sin(t*8),.1]);poza(kG1,[.2,2.85+.22*Math.sin(t*8+1),.1],[.25,.5]);
 const u=t/d;pohlad(kG,[mix(-.6,.6,u),2.5,mix(10.6,9.9,u)],[0,1.25,0],-70);return[G,kG]},text:t=>{titul(t,['Viac o liekoch?','Nájdeš u nás'],440,96);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
