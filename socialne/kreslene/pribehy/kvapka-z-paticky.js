import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,smrek,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka}from'../svet-doplatky.js';
const ZE=0x17a377,
sklo=()=>new T.MeshPhysicalMaterial({color:0xe6f7ff,roughness:.05,transparent:true,opacity:.2,envMapIntensity:1.8,depthWrite:false,side:T.DoubleSide}),
obluk=(g,r,h,m,x,y,z,rz)=>kus(g,new T.TorusGeometry(r,h,8,24,PI*.8),m,x,y,z,0,0,rz),
/** Zavinuté bábätko: leží pozdĺž x, hlava vľavo, tvár k +z, vpravo vytŕča nožička. */
babo=()=>{const g=new T.Group(),p=mat(0xbdeede,{roughness:.9}),pr=mat(0x6fcdb4,{roughness:.9}),k=mat(0xf6c3a2,{roughness:.6}),tm=mat(0x4a2a20),h=new T.Group(),noha=new T.Group();
 kus(g,ka(.24,.38),p,.02,0,0,0,0,PI/2);for(const x of[-.12,.06,.22])kus(g,new T.TorusGeometry(.241,.018,8,32),pr,x,0,0,0,PI/2+.0,0);
 kus(h,gu(.25,36),k);for(const s of[-1,1]){obluk(h,.038,.009,tm,s*.085,.0,.245,PI*.1);kus(h,gu(.042),mat(0xf08d7c,{transparent:true,opacity:.5}),s*.135,-.07,.2,0,s*.5,0,[1.2,.8,.4]).castShadow=false}
 kus(h,gu(.028),k,0,-.045,.25);obluk(h,.038,.009,mat(0x8c3a34),0,-.095,.232,PI*1.1);
 kus(h,new T.SphereGeometry(.268,36,18,0,2*PI,0,1.2),mat(0xfff0f4,{roughness:.95}),0,.01,-.012,-.3);kus(h,new T.TorusGeometry(.232,.033,12,40),mat(0xff9fb0,{roughness:.9}),0,.11,.012,PI/2-.3);kus(h,gu(.07),mat(0xff9fb0,{roughness:1}),0,.3,-.09);
 h.position.set(-.44,.05,.02);h.rotation.z=.55;g.add(h);
 kus(noha,ka(.07,.1),k,.1,0,0,0,0,PI/2);kus(noha,gu(.095),k,.23,.02,0,0,0,-.1,[.75,1.15,.8]);for(let i=0;i<5;i++)kus(noha,gu(.028-.002*i,10),k,.25,.13-.008*i,-.055+i*.028);noha.position.set(.36,-.04,.08);g.add(noha);return{g,h,noha}},
/** Priehľadná postieľka na kolieskach; dno matraca je y = 1.0. */
vanicka=b=>{const g=new T.Group(),bi=lesk(0xf4faf8),n=mat(0xc9d2dc,{roughness:.3,metalness:.6}),m=sklo();kus(g,kv(1.6,.08,.82,.03),bi,0,.9,0);kus(g,kv(1.5,.12,.72,.06),mat(0xfff6e8,{roughness:.95}),0,.98,0);
 for(const z of[-.41,.41]){kus(g,new T.BoxGeometry(1.6,.46,.02),m,0,1.14,z).castShadow=false;kus(g,ka(.02,1.56),bi,0,1.37,z,0,0,PI/2)}for(const x of[-.8,.8]){kus(g,new T.BoxGeometry(.02,.46,.82),m,x,1.14,0).castShadow=false;kus(g,ka(.02,.78),bi,x,1.37,0,PI/2)}
 for(const x of[-.68,.68])for(const z of[-.3,.3]){kus(g,va(.028,.028,.76,10),n,x,.5,z);kus(g,va(.09,.09,.08,18),mat(0x2b3a48),x,.11,z,PI/2)}for(const z of[-.3,.3])kus(g,va(.02,.02,1.36,8),n,0,.32,z,0,0,PI/2);
 b.g.position.set(-.06,1.29,0);g.add(b.g);return g},
/** Nočné okno so snehom a mesiacom; sn(t) sype vločky. */
okno_noc=(w,h)=>{const g=new T.Group(),t=kan(256,256,q=>{const a=q.createLinearGradient(0,0,0,256);a.addColorStop(0,'#070d2c');a.addColorStop(1,'#31558a');q.fillStyle=a;q.fillRect(0,0,256,256);q.fillStyle='#fff';for(let i=0;i<50;i++)q.fillRect(R(i)*256,R(i+60)*150,2,2);q.fillStyle='#9fb8dc';q.beginPath();q.moveTo(0,200);q.quadraticCurveTo(70,150,140,205);q.quadraticCurveTo(200,165,256,190);q.lineTo(256,256);q.lineTo(0,256);q.fill();q.fillStyle='#e8f1ff';q.beginPath();q.moveTo(0,225);q.quadraticCurveTo(120,195,256,232);q.lineTo(256,256);q.lineTo(0,256);q.fill()});
 kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false}),0,0,0).castShadow=false;const r=mat(0xf4ead8,{roughness:.7});for(const y of[-h/2,h/2])kus(g,kv(w+.16,.11,.14,.03),r,0,y,.04);for(const x of[-w/2,0,w/2])kus(g,kv(.09,h,.1,.03),r,x,0,.04);kus(g,kv(w+.3,.09,.26,.03),r,0,-h/2-.09,.1);
 kus(g,new T.CircleGeometry(w*.11,32),sv(0xfff3c4),w*.24,h*.24,.012).castShadow=false;svit(g,0xffe9b0,w*.24,h*.24,.1,w*.55,.45);
 const S=[...Array(34)].map((_,i)=>kus(g,gu(.012+.012*R(i+2),8),sv(0xffffff),0,0,.02));return{g,sn(t){S.forEach((s,i)=>{const u=(R(i)+t*(.09+.07*R(i+9)))%1;s.position.x=(R(i+5)-.5)*(w-.1)+.04*Math.sin(t*2+i);s.position.y=h/2-u*h})}}},
miestnost=(s,st,pd,z=-2)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(pd,{roughness:.55}),0,-.05,3).castShadow=false;kus(s,new T.BoxGeometry(24,10,.2),mat(st,{roughness:.95}),0,5,z).castShadow=false},
teplo=(s,x,y,z,i=6)=>{const l=new T.PointLight(0xffb566,i,8,1.6);l.position.set(x,y,z);s.add(l);svit(s,0xffc06a,x,y,z-.1,1.8,.5)},
lampicka=(s,x,z)=>{kus(s,va(.025,.025,1.5,8),mat(0xc9a46a),x,.75,z);kus(s,va(.2,.24,.05,24),mat(0xc9a46a),x,.03,z);kus(s,va(.18,.3,.36,28),sv(0xffd9a0),x,1.62,z);teplo(s,x,1.6,z+.3,4)},
noc={bg:['#0d1234','#2a2a55','#5a3f52'],si:1.5,am:.34,hi:.5,R0:6,hem:[0xffe6cc,0x3a2a3c],kon:0x8fa8ff};
// A: pôrodnica v noci
const A=izba(noc),kA=kam(),bA=babo(),vA=vanicka(bA),sA=lekarka({tr:0xbfe9dc,typ:'dlhe',vl:0x6b3a1c}),oA=okno_noc(1.6,1.5);
miestnost(A,0x35426a,0x6a5a68);oA.g.position.set(-.75,2.3,-1.86);A.add(oA.g);lampicka(A,1.5,-1.1);vA.position.set(-.2,0,.55);vA.rotation.y=.12;sA.g.position.set(.98,0,-.4);sA.g.scale.setScalar(1.14);sA.g.rotation.y=-.4;A.add(vA,sA.g);
// B: papierik so štyrmi krúžkami
const B=izba({bg:['#16213f','#2c4a63','#58808a'],si:2,am:.4,hi:.55,R0:5,hem:[0xfff0dc,0x4a3a3c],sl:[-4,8,4]}),kB=kam(),karta=new T.Group(),KR=[],KV=[];
kus(B,kv(9,.3,6,.08),mat(0x9c6f4a,{roughness:.7}),0,.2,0);
{kus(karta,kv(2.3,2.6,.07,.08),mat(0xfffaf0,{roughness:.85}),0,0,0);kus(karta,kv(2.0,.26,.02,.01),lesk(ZE),0,1.03,.04);for(let i=0;i<2;i++)kus(karta,kv(1.3-.35*i,.055,.012,.004),mat(0xb9c2c8),-.3-.17*i,-.92-.16*i,.042);
 [[-.53,.42],[.53,.42],[-.53,-.42],[.53,-.42]].forEach(([x,y])=>{kus(karta,new T.TorusGeometry(.36,.022,10,48),lesk(0x35506a),x,y,.045);const f=kus(karta,va(.33,.33,.012,40),mat(0xc92a44,{roughness:.8}),x,y,.04,PI/2);const d=new T.Group(),m=new T.MeshPhysicalMaterial({color:0xd8283c,roughness:.15,clearcoat:1,envMapIntensity:1.2});kus(d,gu(.12),m);kus(d,new T.ConeGeometry(.106,.2,28),m,0,.15,0);B.add(d);KR.push({f,x,y});KV.push(d)})}
if(KR.length!==4)throw new Error('krúžky nie sú 4');karta.position.set(0,1.45,0);karta.rotation.x=-.85;B.add(karta);
// C: časová os, 72. a 96. hodina
const C=izba({bg:['#0d1234','#27305e','#4b5a86'],si:1.9,am:.4,hi:.65,R0:6,hem:[0xfff0dc,0x3a2a4c],kon:0x9fb8ff}),kC=kam(),bC=babo(),rucicky=[],PIN=[],CAST=[],OB=[];
miestnost(C,0x2b3566,0x1c2348,-1.2);
{const ho=new T.Group();kus(ho,va(.66,.66,.1,56),mat(0xfffaf0),0,0,0,PI/2);kus(ho,new T.TorusGeometry(.67,.06,14,64),lesk(0xf0bf45),0,0,.05);for(let i=0;i<12;i++){const a=i*PI/6;kus(ho,kv(.03,i%3?.07:.13,.02,.008),mat(0x35506a),Math.sin(a)*.54,Math.cos(a)*.54,.07,0,0,-a)}
 for(const[l,w]of[[.34,.055],[.5,.035]]){const r=new T.Group();kus(r,kv(w,l,.025,.012),mat(0x10232c),0,l/2-.04,0);r.position.z=.09+rucicky.length*.03;ho.add(r);rucicky.push(r)}kus(ho,gu(.05),lesk(ZE),0,0,.15);ho.position.set(.3,2.72,-.9);ho.scale.setScalar(.7);C.add(ho)}
{const Y=.95;kus(C,kv(3.1,.1,.1,.045),mat(0x8d9ac4),.0,Y,0);for(let i=0;i<=12;i++)kus(C,kv(.03,i%2?.16:.24,.06,.012),mat(0xc9d2ec),-1.35+i*.225,Y,.04);const u=kus(C,kv(.9,.16,.16,.07),sv(0x3df5b0),0,Y,0);CAST.push(u);
 for(let i=0;i<30;i++){const a=PI*i/29,e=kus(C,gu(.04,10),sv(0x3df5b0),-.45*Math.cos(a),Y+1.0+.34*Math.sin(a),0);OB.push(e)}
 [[-.45,'72'],[.45,'96']].forEach(([x,s])=>{const g=new T.Group();kus(g,va(.38,.38,.09,48),lesk(0xfffaf0),0,0,0,PI/2);kus(g,new T.TorusGeometry(.38,.045,12,48),lesk(ZE),0,0,.05);napis(g,s,0,0,.062,.62,{v:260,f:'#0b3a2c',pomer:1.5});kus(g,new T.ConeGeometry(.13,.3,20),lesk(ZE),0,-.52,0,PI,0,0);g.position.set(x,Y+.66,.08);C.add(g);PIN.push(g)});
 for(let i=0;i<5;i++){const x=-.9+i*.45;if(i%2){kus(C,gu(.1),sv(0xfff0c4),x,Y-.34,0);kus(C,gu(.085),mat(0x2b3566),x+.055,Y-.31,.05)}else{kus(C,gu(.1),sv(0xffc23d),x,Y-.34,0);svit(C,0xffc23d,x,Y-.34,.1,.55,.5)}}
 bC.g.position.set(.05,.27,.45);bC.g.scale.setScalar(.78);C.add(bC.g);kus(C,kv(1.3,.1,.6,.05),mat(0xfff6e8,{roughness:.95}),0,.05,.45);
 for(let i=0;i<26;i++)svit(C,0xfff0c4,-2.6+5.2*R(i),1.8+2.8*R(i+40),-1.05,.1+.14*R(i+7),.7)}
// D: obálka letí do skríningového centra
const D=izba({bg:['#050c24','#16305e','#4a6f9e'],si:1.5,am:.34,hi:.65,R0:8,hem:[0xcfe0ff,0x5a6a8c],kon:0x9fb8ff,sl:[-5,8,6]}),kD=kam(),ob=new T.Group(),ST=[],SN=[];
kus(D,new T.BoxGeometry(40,.1,40),mat(0xdfeaf8,{roughness:.9}),0,-.05,0).castShadow=false;
for(const[x,y,z,r,h]of[[-6,0,-12,3.6,1.35],[1.5,0,-15,5,1.4],[7,0,-11,3.4,1.2],[-1.5,0,-9,2.2,1]]){kus(D,gu(r,40),mat(0x8ba6cc,{roughness:1}),x,y-r*.35,z,0,0,0,[1,h,.8]).castShadow=false;kus(D,new T.SphereGeometry(r*1.012,40,16,0,2*PI,0,.62),mat(0xf4f8ff,{roughness:1}),x,y-r*.35,z,0,0,0,[1,h,.8]).castShadow=false}
for(const[x,z,s]of[[-2.1,-1.5,.8],[-2.7,-3.5,1],[2.2,-2.6,.85],[-1.3,-4.5,.9],[2.9,-5,1.1]]){smrek(D,x,z,s);kus(D,new T.ConeGeometry(.3*s,.5*s,16),mat(0xf4f8ff),x,3.05*s,z)}
for(let i=0;i<16;i++){const x=-4.2+i*.55+.2*R(i),z=-6-1.5*R(i+3),h=.35+.4*R(i+8);kus(D,kv(.36,h,.3,.03),mat([0x34456e,0x46507e,0x2b3a5e][i%3]),x,h/2,z);kus(D,new T.ConeGeometry(.3,.22,4),mat(0xf4f8ff),x,h+.11,z,0,PI/4);kus(D,new T.PlaneGeometry(.11,.13),sv(0xffd98a),x,h*.55,z+.16).castShadow=false;if(i%3===0)svit(D,0xffc878,x,h*.6,z+.3,.9,.5)}
const DOM=new T.Group();{const w=mat(0xf0e4d0,{roughness:.9});kus(DOM,kv(2.3,1.5,.9,.05),w,0,.75,0);kus(DOM,kv(2.46,.14,1.04,.04),mat(0x35506a),0,1.57,0);kus(DOM,kv(2.5,.1,1.08,.04),mat(0xf4f8ff),0,1.68,0);for(const x of[-.8,-.42,.42,.8])for(const y of[.38,.84]){kus(DOM,kv(.27,.3,.04,.02),mat(0xffffff),x,y,.45);kus(DOM,new T.PlaneGeometry(.2,.23),sv(0xffdf9e),x,y,.475)}
 kus(DOM,kv(.4,.72,.05,.02),lesk(0x17705a),0,.36,.46);kus(DOM,new T.PlaneGeometry(.26,.3),sv(0xffe9b8),0,.48,.49);kus(DOM,kv(2.2,.36,.1,.05),lesk(ZE),0,1.3,.5);napis(DOM,'SKRÍNINGOVÉ CENTRUM',0,1.3,.556,2.12,{v:100,f:'#fff',pomer:8});svit(DOM,0xffc878,0,.6,.8,3,.3);
 for(const x of[-.55,.55])kus(DOM,va(.025,.025,.5,8),mat(0x8d97a5),x,.25,.95);kus(DOM,kv(1.5,.34,.08,.05),lesk(0x24466a),0,.55,.97);napis(DOM,'Banská Bystrica',0,.55,1.015,1.42,{v:110,f:'#fff',pomer:4.6});DOM.position.set(.25,0,.2);D.add(DOM)}
{kus(ob,kv(.78,.5,.06,.02),mat(0xfffaf0,{roughness:.7}),0,0,0);for(const s of[-1,1])kus(ob,kv(.47,.022,.012,.005),mat(0xc9b48a),s*.19,.085,.035,0,0,s*.46);kus(ob,va(.075,.075,.03,24),lesk(0xd8435a),0,-.015,.04,PI/2);kus(ob,kv(.14,.11,.012,.004),lesk(ZE),.27,-.14,.035);D.add(ob);
 for(let i=0;i<14;i++)ST.push(svit(D,0x9ff0d8,0,0,0,.22,.8));for(let i=0;i<80;i++)SN.push(kus(D,gu(.014+.014*R(i),6),sv(0xffffff),0,0,0));
 kus(D,gu(.45),sv(0xfff1c4),1.9,5.4,-8).castShadow=false;svit(D,0xffe9b0,1.9,5.4,-7.6,2.6,.5);for(let i=0;i<50;i++)kus(D,gu(.02+.02*R(i),6),sv(0xffffff),-6+12*R(i+3),3.5+5*R(i+50),-18).castShadow=false}
const let_=u=>new T.Vector3(mix(-1.35,.25,u),mix(.95,2.45,u)+.9*Math.sin(PI*u),1.0-.3*u);
// E: laboratórium
const E=izba({bg:['#08222e','#155060','#3f8f90'],si:2,am:.42,hi:.55,R0:6,kon:0x6fffd0}),kE=kam(),lE=lekarka({ok:true,typ:'dlhe',vl:0x2a1a14}),kar=new T.Group(),luc=new T.Group(),lupa=new T.Group(),stit=new T.Group();
miestnost(E,0x1d5660,0x8fb8b4);
const stitTvar=(g,s=1,c=ZE)=>{const h=new T.Shape();h.moveTo(0,.5);h.quadraticCurveTo(.2,.38,.42,.38);h.quadraticCurveTo(.44,-.18,0,-.5);h.quadraticCurveTo(-.44,-.18,-.42,.38);h.quadraticCurveTo(-.2,.38,0,.5);kus(g,new T.ExtrudeGeometry(h,{depth:.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:4}),lesk(c),0,0,-.04);const b=sv(0xffffff);kus(g,kv(.09,.28,.03,.015),b,-.12,-.04,.1,0,0,.75);kus(g,kv(.09,.52,.03,.015),b,.08,.03,.1,0,0,-.68);svit(g,0x3df5b0,0,0,.2,1.9,.35);g.scale.setScalar(s);return g};
{for(let j=0;j<1;j++){kus(E,kv(3.4,.07,.34,.02),mat(0xd9e8e4),0,2.55+j*.78,-1.75);for(let i=0;i<9;i++){const x=-1.45+i*.36;kus(E,va(.09,.11,.3+.12*R(i+j*9),18),new T.MeshPhysicalMaterial({color:[0x5ad0ff,0x3df5b0,0xffc23d,0xc08bff][(i+j)%4],roughness:.15,transparent:true,opacity:.7}),x,2.74+j*.78,-1.75)}}
 const w=mat(0xf4faf8,{roughness:.4});kus(E,kv(3.2,.1,1.2,.04),w,0,1.02,.35);kus(E,kv(3.0,.95,.08,.03),mat(0x2f7a78),0,.5,.82);for(const x of[-1.45,1.45])kus(E,kv(.12,1,1.0,.03),w,x,.5,.3);
 const m=new T.Group(),bi=lesk(0xf1f5f6),tm=mat(0x2b3a48);kus(m,kv(.6,.1,.5,.04),bi,0,.05,0);kus(m,kv(.14,.75,.16,.06),bi,.2,.45,-.14,.0,0,-.12);kus(m,va(.085,.085,.5,24),bi,.0,.82,-.04,.5,0,.15);kus(m,va(.06,.06,.14,20),tm,-.05,1.09,.09,.5,0,.15);kus(m,va(.045,.06,.16,20),tm,.04,.53,-.18+.22,.5,0,.15);kus(m,kv(.36,.04,.3,.02),tm,-.03,.36,.06);m.position.set(1.0,1.07,.15);m.scale.setScalar(.95);E.add(m);
 kus(E,kv(1.45,.12,.74,.05),lesk(0x35506a),-.3,1.13,.5);kus(kar,kv(1.2,.04,.6,.02),mat(0xfffaf0),0,0,0);for(let i=0;i<4;i++){kus(kar,new T.TorusGeometry(.1,.012,8,32),lesk(0x35506a),-.42+i*.28,.025,0,PI/2);kus(kar,va(.088,.088,.012,28),mat(0xc92a44),-.42+i*.28,.022,0)}kar.position.set(-.3,1.21,.52);kar.rotation.x=.12;E.add(kar);
 kus(luc,new T.BoxGeometry(.04,.56,.68),new T.MeshBasicMaterial({color:0x3df5b0,transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false}),0,.28,0).castShadow=false;svit(luc,0x3df5b0,0,.06,.3,.8,.8);luc.position.set(-.3,1.23,.52);E.add(luc);
 kus(lupa,new T.TorusGeometry(.33,.05,14,48),lesk(0x27324a));kus(lupa,new T.CircleGeometry(.31,40),sklo(),0,0,0).castShadow=false;kus(lupa,ka(.06,.28),mat(0xc98a4a),.34,-.34,0,0,0,PI/4);E.add(lupa);
 stitTvar(stit);E.add(stit)}
lE.g.position.set(-.28,0,-.55);lE.g.scale.setScalar(1.3);E.add(lE.g);
// F: rodičia s bábätkom a štít
const F=izba({bg:['#12183c','#3c3560','#9a6670'],si:2,am:.38,hi:.6,R0:6,hem:[0xfff0dc,0x4a3a44],kon:0x8fa8ff}),kF=kam(),mama=clovek({tr:0xe8647a,typ:'dlhe',vl:0x6b3a1c,no:0x3a4a6a}),oco=clovek({tr:0x2f78e0,vl:0x3b2418}),bF=babo(),sF=new T.Group(),oF=okno_noc(1.2,1.3);
miestnost(F,0x4a4470,0x7a5a58);oF.g.position.set(-1.05,2.75,-1.86);F.add(oF.g);lampicka(F,1.6,-1.2);
mama.g.position.set(-.42,0,0);mama.g.scale.setScalar(1.14);mama.g.rotation.y=.2;oco.g.position.set(.48,0,-.04);oco.g.scale.setScalar(1.22);oco.g.rotation.y=-.3;bF.g.position.set(-.33,1.04,.54);bF.g.scale.setScalar(.74);bF.g.rotation.z=-.36;bF.noha.visible=false;stitTvar(sF,.95);F.add(mama.g,oco.g,bF.g,sF);
// G: záver pri hojdajúcej sa postieľke doma
const Gs=izba({bg:['#0f2340','#2c5a70','#7a9a94'],si:2,am:.38,hi:.6,R0:6,hem:[0xfff0dc,0x3a3a44]}),kG=kam(),dG=kapsula(),bG=babo(),kol=new T.Group(),oG=okno_noc(1.4,1.3),HV=[];
miestnost(Gs,0x2f6a70,0x8a6a58);oG.g.position.set(.8,2.7,-1.86);Gs.add(oG.g);lampicka(Gs,-1.55,-1.1);
{const d=mat(0xd9a867,{roughness:.6}),w=mat(0xf2d9ac,{roughness:.7});kus(kol,kv(1.55,.09,.8,.03),d,0,.48,0);kus(kol,kv(1.48,.14,.72,.06),mat(0xfff6e8,{roughness:.95}),0,.57,0);for(const z of[-.4,.4]){kus(kol,kv(1.6,.22,.07,.03),w,0,.62,z);for(let i=0;i<8;i++)kus(kol,va(.022,.022,.24,8),w,-.7+i*.2,.82,z);kus(kol,ka(.03,1.52),d,0,.95,z,0,0,PI/2)}
 for(const x of[-.8,.8]){kus(kol,kv(.08,.62,.86,.035),w,x,.73,0);kus(kol,new T.TorusGeometry(.85,.045,10,40,PI*.42),d,x*.93,.9,0,0,PI/2,0).rotation.set(0,PI/2,-PI*.71)}bG.g.position.set(-.06,.89,0);kol.add(bG.g);kol.position.set(-.38,0,.45);Gs.add(kol);
 for(let i=0;i<3;i++){const g=new T.Group(),s=new T.Shape();for(let j=0;j<10;j++){const a=j*PI/5+PI/2,r=j%2?.07:.16;s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}kus(g,new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),sv(0xffd23e));kus(g,va(.006,.006,.7,6),mat(0xc9d2dc),0,.45,.02);Gs.add(g);HV.push(g)}
 dG.g.position.set(.98,0,.55);dG.g.scale.setScalar(.9);dG.g.rotation.y=-.45;Gs.add(dG.g)}
film('doplatky',[
{kres:(t,d)=>{oA.sn(t);bA.noha.rotation.z=.12*Math.sin(t*3);bA.g.scale.setScalar(1+.012*Math.sin(t*2.4));sA.z(1,t,0);sA.h.rotation.set(.22,-.15,.07*Math.sin(t*1.5));poza(sA,[.25,.2],[.5,.25,.6+.1*Math.sin(t*2)]);
 const u=t/d;pohlad(kA,[mix(-.5,.3,u),3,mix(10.2,9.5,u)],[0,1.45,0],-170);return[A,kA]},text:t=>titul(t+1,['Prečo pichnú','do pätičky?'],440,108)},
{veta:1,kres:(t,d)=>{karta.updateMatrixWorld(true);KR.forEach((k,i)=>{const z=.2+i*.34,u=clamp((t-z)/.42),cie=karta.localToWorld(new T.Vector3(k.x,k.y,.1)),dr=KV[i];dr.visible=t>z&&u<1;dr.position.set(cie.x,cie.y+(1-u*u)*1.0,cie.z);const p=os(t,z+.4,z+.75);k.f.visible=p>0;k.f.scale.set(Math.max(.01,p),1,Math.max(.01,p))});
 const u=t/d;pohlad(kB,[mix(-.4,.4,u),mix(5.4,5,u),mix(7.6,7,u)],[0,1.4,0],-120);return[B,kB]},text:t=>titul(t,['pár kvapiek','na papierik'],440,108)},
{veta:2,kres:(t,d)=>{rucicky[0].rotation.z=-t*.9;rucicky[1].rotation.z=-t*5;[.75,2.35].forEach((z,i)=>{const p=pruz(t,z,.45);PIN[i].visible=t>z;PIN[i].scale.setScalar(Math.max(.001,p)*(1+.04*Math.sin(t*6+i)));PIN[i].position.y=1.61+.04*Math.sin(t*3+i)});
 const k=os(t,2.55,3.5);OB.forEach((o,i)=>{o.visible=i/29<=k&&k>0;o.scale.setScalar(1+.45*Math.max(0,Math.sin(t*7-i*.5)))});CAST[0].visible=k>0;CAST[0].scale.x=Math.max(.01,k);CAST[0].position.x=-.45*(1-k);bC.g.scale.setScalar(.78*(1+.015*Math.sin(t*2.4)));
 const u=t/d;pohlad(kC,[mix(-.4,.4,u),2.4,mix(10.9,10.3,u)],[0,1.6,0],-110);return[C,kC]},text:t=>{riadok('72. až 96.',64,450,120,'#3df5b0',700,os(t,.8,1.05));riadok('hodina života',64,552,84,'#fff',700,os(t,.95,1.2));zdroj('Zdroj: zákon č. 577/2004 Z. z.')}},
{veta:3,kres:(t,d)=>{const u=os(t,0,d-.5),p=let_(u);ob.position.copy(p);ob.position.y+=.04*Math.sin(t*7);ob.rotation.set(0,.25*Math.sin(t*3),.18*(1-u)*Math.sin(t*2)+.1*(1-u));ST.forEach((s,i)=>{const q=u-(i+1)*.04;s.visible=q>0;if(q>0){s.position.copy(let_(q));s.position.z-=.1;s.material.opacity=.8*(1-i/14)}});
 SN.forEach((s,i)=>s.position.set(-3+6*R(i+5)+.1*Math.sin(t*2+i),5.5-((R(i)*5.5+t*(.35+.3*R(i+9)))%5.5),-3+5*R(i+17)));
 const k=t/d;pohlad(kD,[mix(-.6,.4,k),2.9,mix(11.4,10.2,k)],[0,1.5,0],-130);return[D,kD]},text:t=>titul(t,['papierik putuje','do centra'],440,104)},
{veta:4,kres:(t,d)=>{const k=(t*.75)%1;luc.visible=t<2.5;luc.position.x=-.85+1.1*k;lE.z(1,t,0);lE.h.rotation.set(.16,.1*Math.sin(t*1.6),.04*Math.sin(t*2));poza(lE,[.35,.2,.7],[.45,.2,.8+.1*Math.sin(t*3)]);
 const a=pruz(t,.8,.45);lupa.visible=t>.8;lupa.position.set(-.55+.5*os(t,.9,2.3),1.46+.05*Math.sin(t*3),.98);lupa.scale.setScalar(Math.max(.001,a));const s=pruz(t,2.0,.5);stit.visible=t>2;stit.scale.setScalar(Math.max(.001,s)*(1+.04*Math.sin(t*6)));stit.position.set(.98,2.75+.04*Math.sin(t*3),.3);stit.rotation.y=.25*Math.sin(t*2);
 const u=t/d;pohlad(kE,[mix(.6,-.4,u),3.1,mix(10.4,9.7,u)],[0,1.65,0],-150);return[E,kE]},text:t=>titul(t,['skôr, než sa','choroba prejaví'],440,104)},
{veta:5,kres:(t,d)=>{oF.sn(t);mama.z(1,t,0);mama.h.rotation.set(.22,.18,.05*Math.sin(t*1.8));poza(mama,[.55,-.02,1.0],[.45,.05,1.15]);oco.z(1,t,1);oco.h.rotation.set(.18,-.3,.04*Math.sin(t*2));poza(oco,[.2,.15],[.25,.2,.3]);bF.g.position.y=1.04+.025*Math.sin(t*2.6);bF.g.rotation.z=-.36+.04*Math.sin(t*2.6);
 const p=pruz(t,.35,.5);sF.visible=t>.35;sF.scale.setScalar(Math.max(.001,p)*.72*(1+.04*Math.sin(t*5)));sF.position.set(.08,2.98+.04*Math.sin(t*3),0);sF.rotation.y=.25*Math.sin(t*2.2);
 const u=t/d;pohlad(kF,[mix(-.4,.4,u),2.5,mix(10.4,9.8,u)],[0,1.65,0],-215);return[F,kF]},text:t=>{titul(t,['plne hradené','poistením'],440,108);zdroj('Zdroj: zákon č. 577/2004 Z. z.')}},
{veta:6,kres:(t,d)=>{oG.sn(t);const k=Math.sin(t*2.3);kol.rotation.z=.075*k;kol.position.x=-.38-.04*k;HV.forEach((h,i)=>{h.position.set(-.75+i*.45+.06*Math.sin(t*1.5+i),2.3+(i%2)*.22,-.2);h.rotation.y=Math.sin(t*1.8+i*2)*.7});
 dG.z(t);dG.g.position.y=.08*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.5,3.5));poza(dG,[.3,.6+.15*Math.sin(t*2.3)],[.2,2.85+.25*Math.sin(t*8),.1]);
 const u=t/d;pohlad(kG,[mix(-.5,.5,u),2.8,mix(10.4,9.7,u)],[0,1.2,0],-60);return[Gs,kG]},text:t=>{titul(t,['Hľadáš detského','lekára?'],440,100);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
