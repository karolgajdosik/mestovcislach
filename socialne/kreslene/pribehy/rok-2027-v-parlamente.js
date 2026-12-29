import{T,PI,R,os,clamp,mix,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,hranol,poza,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{navrh,urna,listok,sala,sien,mikrofon,DR,TD}from'../svet-fakticka.js';
import{zima,ohnostroj,salva,sneh,konfety,girlanda,domcekZima,smrekZima,capica}from'../svet-novyrok.js';
const Z=['Harmonogram schôdzí NR SR na rok 2027,','TASR 13. 12. 2026'],MO=0x8ab4ff,ZL=0xffd23e;
const svetla=(s,y=3,i=22)=>{const a=new T.PointLight(0xffd0a0,i,18),b=new T.PointLight(0x9fb8ff,0,45);a.position.set(1.5,y,5);b.position.set(0,9,0);s.add(a,b);return k=>{b.intensity=260*k}};
/** Vymyslená parlamentná budova: schody, stĺpy, štít a dve krídla. Bez znakov a vlajok. */
const budova=()=>{const g=new T.Group(),m=mat(0xf3ead6,{roughness:.85}),st=mat(0xcfc3ab,{roughness:.8}),ok=sv(0xffd27a),sn=mat(0xdfe8fb);
 for(let i=0;i<4;i++){kus(g,kv(3.4-i*.16,.13,1.9-i*.2,.03),st,0,.065+i*.13,.4-i*.06)}
 kus(g,kv(2.7,1.7,1.2,.04),m,0,1.37,-.4);for(let i=0;i<6;i++){const x=-1.15+i*.46;kus(g,va(.085,.1,1.45,16),mat(0xfffaf0),x,1.25,.38);kus(g,kv(.25,.09,.25,.02),st,x,2.0,.38);kus(g,kv(.25,.09,.25,.02),st,x,.56,.38)}
 for(let i=0;i<5;i++)kus(g,kv(.2,i===2?1:.62,.05,.06),ok,-.92+i*.46,i===2?1.02:1.25,.22);kus(g,kv(2.9,.22,1.7,.03),m,0,2.15,-.15);const h=hranol(1.7,2.9,.72);h.rotateY(-PI/2);kus(g,h,m,0,2.26,-.15);const u=Math.atan2(.72,1.45);for(const s of[-1,1])kus(g,kv(1.68,.09,1.8,.04),sn,s*.73,2.66,-.15,0,0,s*-u);kus(g,gu(.14),lesk(0xf0bf45),0,2.56,.72);svit(g,0xffc860,0,1.2,.9,3.4,.25);
 for(const s of[-1,1]){kus(g,kv(1.6,1.35,1,.04),m,s*2.12,.68,-.45);kus(g,kv(1.72,.14,1.12,.03),st,s*2.12,1.4,-.45);kus(g,kv(1.7,.12,1.1,.05),sn,s*2.12,1.52,-.45);for(let i=0;i<4;i++)for(let j=0;j<2;j++)kus(g,kv(.2,.34,.05,.04),R(i*3+j+s)>.2?ok:sv(0x4a5a90),s*2.12-.54+i*.36,.42+j*.54,.07)}
 return g};
/** Kopec v zime s budovou na vrchu. */
const kopec=()=>{const s=zima({R0:12});kus(s,va(3.9,6.2,1.7,48),mat(0xaebde6,{roughness:1}),0,.83,-8.2);const b=budova();b.position.set(0,1.68,-7.4);s.add(b);for(let i=0;i<9;i++)kus(s,kv(1.3-i*.05,.1,.42,.03),mat(0xd5def5),0,1.62-i*.19,-4.55+i*.34);
 for(const[x,z,v]of[[-3.5,-5.5,1.1],[3.6,-5.3,1.15],[-4.8,-8,1.4],[4.9,-8.2,1.5],[-3,-12,1.7],[3.2,-12.5,1.8],[0,-14,2],[-7,-13,1.9],[7,-13,2]])smrekZima(s,x,z,v);
 const g=[girlanda(s,[-3.4,2.6,-3.6],[0,2.2,-3.6],13,.3,.065),girlanda(s,[0,2.2,-3.6],[3.4,2.6,-3.6],13,.3,.065)];for(const x of[-3.4,0,3.4])kus(s,va(.04,.06,x?2.6:0.01,10),mat(0x27324a),x,x?1.3:0,-3.6);return{s,g}};
const mavaj=(p,t,y=0)=>{p.z(t);p.g.position.y=y+.24*Math.abs(Math.sin(t*4.4));poza(p,[.3,.8+.2*Math.sin(t*5)],[.3,2.4+.35*Math.sin(t*9),.15])};
// A: budova na kopci
const A=kopec(),kA=kam(36),nA=navrh('ROK 2027');nA.g.position.set(0,0,1.6);nA.g.scale.setScalar(1.12);A.s.add(nA.g);
const oA=ohnostroj(A.s,[{t:-.45,x:-2.6,y:7.6,z:-14,r:3,c:0x8ab4ff},{t:-.15,x:2.8,y:8.8,z:-15,r:2.8,c:0xffd23e},{t:.3,x:.2,y:6.6,z:-16,r:2.3,c:0xff8adf},...salva(12,.8,5.8,[-4.5,4.5],[6,10],-15,2.6,6)],{size:.42,iskier:100}),snA=sneh(A.s,700,[14,10,15],.08),fA=svetla(A.s),kfA=konfety(A.s,-.15,[0,2.2,1.8],180,.9);
// B: sála
const B=sala(.085),kB=kam(42),nB=navrh('ROK 2027');nB.g.position.set(0,0,-.9);nB.g.scale.setScalar(.95);B.s.add(nB.g);const fB=svetla(B.s,4,16),kfB=konfety(B.s,.2,[0,2.6,-.5],160,1);
// C: mesiace od januára do júla a dva míľniky
const C=sien(),kC=kam(34),nC=navrh('ROK 2027'),ME=['január','február','marec','apríl','máj','jún','júl'],MY=i=>.95+i*.55;
const MS=ME.map((m,i)=>{const g=new T.Group(),k=mat(0x31406e,{roughness:.6,emissive:0x3f6fd8,emissiveIntensity:0});kus(g,kv(1.45,.47,.25,.09),k);napis(g,m,0,0,.13,1.3,{v:100,f:'#fff',pomer:3.4});g.position.set(-.95,MY(i),0);C.add(g);return{g,k}});
kus(C,va(.035,.035,MY(6)-MY(0),10),sv(0x5a72b8),-.95,(MY(0)+MY(6))/2,-.18);
const milnik=(a,r,c,y,h)=>{const g=new T.Group();kus(g,kv(2,h,.2,.1),sv(c),0,0,0).castShadow=false;const n=r.length;napis(g,a,0,n>1?.29:.16,.115,1.85,{v:110,f:'#0b1430',pomer:4});r.forEach((t,i)=>napis(g,t,0,(n>1?-.07:-.24)-i*.27,.115,1.85,{v:n>1?58:72,f:'#0b1430',pomer:6.4}));const s=new T.Mesh(new T.ConeGeometry(.2,.34,3),sv(c));s.position.set(-1.14,0,0);s.rotation.z=PI/2;s.scale.z=.3;g.add(s);g.position.set(.93,y,.05);C.add(g);return g};
const M1=milnik('26. januára',['začiatok'],ZL,MY(0)+.12,.94),M2=milnik('2. júla',['plánovaný koniec','poslednej schôdze'],0x6f9cf0,MY(6)-.12,1.2);nC.g.position.set(.95,1.68,-.2);nC.g.scale.setScalar(.82);C.add(nC.g);kus(C,va(.55,.62,1.65,36),mat(TD,{roughness:.5}),.95,.82,-.25);kus(C,va(.59,.59,.06,36),lesk(0xf0bf45),.95,1.66,-.25);
const fC=svetla(C,3,9),kC1=konfety(C,.55,[.9,1,.8],120,.7),kC2=konfety(C,3.2,[-1.9,.6,.8],150,.6);
// D: urna a lístok
const D=sien(),kD=kam(34),uD=urna(),US=1.35,UY=.6;uD.g.position.set(0,UY,0);uD.g.scale.setScalar(US);D.add(uD.g);kus(D,va(1.25,1.4,UY,48),mat(TD,{roughness:.45}),0,UY/2,0);kus(D,va(1.3,1.3,.07,48),lesk(0xf0bf45),0,UY,0);
const LD=[...Array(3)].map(()=>{const l=listok();l.scale.setScalar(1.45);D.add(l);return l}),DH=UY+1.63*US+.05;const gD=[girlanda(D,[-2.6,3.75,-1.5],[2.6,3.75,-1.5],20,.4,.06)],fD=svetla(D,3,9),kD1=konfety(D,.3,[-1.3,1,1],120,.8),kD2=konfety(D,3.7,[1.3,1,1],140,.8);
// E: odpočítavanie, listy z kalendára, sneh sa mení na lístie
const E=zima({R0:9}),kE=kam(35),nE=navrh('ROK 2027'),bl=new T.Group();for(let i=0;i<13;i++)smrekZima(E,-12+i*2,-10-3*R(i),1.2+.6*R(i+2));for(const[x,i]of[[-3.4,0],[3.4,1]])domcekZima(E,x,-6,[0xf4d9a8,0xc7d6e8][i],0xb8442f,i?-.3:.3,1);
kus(bl,kv(2.9,2.25,.35,.1),mat(0xfffdf4,{roughness:.6,emissive:0xfffdf4,emissiveIntensity:.18}),0,0,0);kus(bl,kv(2.94,.42,.38,.08),lesk(0x3f6fd8),0,1.03,0);for(const x of[-.9,.9])kus(bl,new T.TorusGeometry(.15,.035,10,24),lesk(0xc9d2dc),x,1.25,.05,0,PI/2);napis(bl,'267',0,.12,.19,2.7,{v:250,f:'#0b1430',pomer:2});napis(bl,'dní',0,-.74,.19,1.8,{v:150,f:'#2c54a8',pomer:3});bl.position.set(0,2.75,0);E.add(bl);for(const x of[-1,1])kus(E,va(.06,.08,1.8,12),mat(TD),x,.9,-.2);
nE.g.position.set(1.05,0,1.5);nE.g.scale.setScalar(.72);E.add(nE.g);
const LE=[...Array(9)].map((_,i)=>{const g=new T.Group();kus(g,kv(.62,.74,.012,.004),mat(0xfffdf4,{emissive:0xfffdf4,emissiveIntensity:.2}));kus(g,kv(.62,.14,.016,.004),lesk(0x3f6fd8),0,.3,0);for(let j=0;j<3;j++)kus(g,kv(.4,.035,.016,.004),mat(0x9aa6c4),0,.05-j*.13,0);E.add(g);return g});
const lg=new T.SphereGeometry(.09,8,6),lm=new T.InstancedMesh(lg,mat(0xffffff,{roughness:.6,emissive:0x602800}),150);for(let i=0;i<150;i++)lm.setColorAt(i,new T.Color([0xff8a1f,0xffc23d,0xe8532f,0xd9a02a][i%4]));lm.frustumCulled=false;E.add(lm);
const listie=(t,k)=>{const M=new T.Matrix4(),Q=new T.Quaternion(),e=new T.Euler(),p=new T.Vector3(),s=new T.Vector3();for(let i=0;i<150;i++){const v=1.3+R(i+3),q=i/150<k?1:.001;p.set((R(i)-.5)*8+.4*Math.sin(t*2+i),7-((R(i+7)*7+t*v)%7),(R(i+5)-.5)*6-2.6);M.compose(p,Q.setFromEuler(e.set(t*3+i,t*2+i*2,i)),s.set(q,.25*q,.65*q));lm.setMatrixAt(i,M)}lm.instanceMatrix.needsUpdate=true};
const snE=sneh(E,600,[12,9,12],.08),fE=svetla(E,3,20);
// F: záver pred budovou
const F=kopec(),kF=kam(36),nF=navrh('ROK 2027'),uF=urna();nF.g.position.set(-.82,0,.9);nF.g.rotation.y=.2;uF.g.position.set(.86,0,.9);uF.g.rotation.y=-.2;F.s.add(nF.g,uF.g);
const oF=ohnostroj(F.s,salva(18,-.4,6.6,[-4.5,4.5],[6.2,10.4],-15,2.8,13),{size:.42,iskier:100}),snF=sneh(F.s,700,[14,10,15],.08),fF=svetla(F.s),kf1=konfety(F.s,.2,[-1.8,1.2,2],150,.9),kf2=konfety(F.s,.45,[1.8,1.2,2],150,.9);
film('fakticka',[
{kres:(t,d)=>{oA.z(t);snA(t);kfA(t);A.g.forEach(g=>g(t));fA(oA.jas(t));mavaj(nA,t);nA.g.rotation.y=.2*Math.sin(t*2.3);const u=t/d,k=os(t,0,1.2);pohlad(kA,[mix(-1.4,1.2,u),3,mix(12.6,15,k)-.6*u],[0,mix(2.1,1.9,k),-1],-90);return[A.s,kA]},text:t=>titul(t+1,['Čo čaká parlament','v roku 2027?'],445,98)},
{veta:1,kres:(t,d)=>{B.zap(i=>{const p=B.p[i],a=Math.atan2(-(p[2]+1.2),p[0]),w=.5+.5*Math.sin(t*5-a*3-p[4]*.6);return[.15+.85*w*w,w>.6?0xffd76a:0x8ab4ff]});mavaj(nB,t);nB.g.rotation.y=.18*Math.sin(t*2);fB(0);kfB(t);const u=t/d;pohlad(kB,[mix(1.4,-1.4,u),mix(8.2,7.6,u),mix(9.4,8.6,u)],[0,1.5,-3.1],-120);return[B.s,kB]},
 text:t=>{cislo(t+.2,'64 dní',560,180);riadok('najmenej toľko majú do volieb',64,636,48,'#fff',700,os(t,.3,.6));riadok('v pláne zasadať',64,696,48,'#fff',700,os(t,.45,.75));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const a=.45,b=2.75;MS.forEach((e,i)=>{const k=pruz(t,.02+i*.05,.3),p=os(t,a+i*(b-a)/7,a+i*(b-a)/7+.35);e.g.scale.setScalar(Math.max(.001,k)*(1+.05*p*Math.max(0,Math.sin(t*5-i*.8))));e.k.emissiveIntensity=p*(.75+.2*Math.sin(t*5-i*.8));e.g.position.z=.12*p});
 for(const[g,s]of[[M1,a],[M2,b]]){g.visible=t>s;g.scale.setScalar(Math.max(.001,pruz(t,s,.45))*(1+.025*Math.sin(t*5)));g.position.z=.3}nC.z(t);nC.g.position.y=1.69+.16*Math.abs(Math.sin(t*4.4));nC.g.rotation.y=-.25+.12*Math.sin(t*2);poza(nC,t<b?[.3,.7]:[.3,2.4+.3*Math.sin(t*9),.15],t<b?[.3,1.6+.3*Math.sin(t*6)]:[.3,2.4-.3*Math.sin(t*9),.15]);kC1(t);kC2(t);fC(0);const u=t/d;pohlad(kC,[mix(-.7,.7,u),3.2,mix(15.8,15,u)],[0,2.6,0],-40);return[C,kC]},
 text:t=>{titul(t,['Od januára','do júla'],440,96);zdroj(Z)}},
{veta:3,kres:(t,d)=>{uD.z(t);uD.g.position.y=UY+.07*Math.abs(Math.sin(t*4.4));uD.g.rotation.y=.15*Math.sin(t*1.8);poza(uD,[.4,2.2+.2*Math.sin(t*6)],[.4,2.2-.2*Math.sin(t*6)]);LD.forEach((l,i)=>{const u=((t*.6+i/3+.15)%1),p=clamp(u/.8);l.position.set(Math.sin(p*7+i*2)*(1-p)*1.1,mix(DH+1.2,DH-.45,p*p),.12*US);l.rotation.set(0,(1-p)*3+i,Math.sin(p*9)*(1-p)*.6);l.visible=u<.97;l.scale.set(1.45,1.45*(1-clamp((u-.8)/.17)*.9),1.45);if(u>.8)l.position.y=DH-.45-(u-.8)*2.4});gD.forEach(g=>g(t));kD1(t);kD2(t);fD(0);const u=t/d;pohlad(kD,[mix(-1,1,u),mix(3.4,3,u),mix(13.6,12.8,u)],[0,2.25,0],-150);return[D,kD]},
 text:t=>{cislo(t+.2,'25. septembra',560,116);riadok('plánovaný deň volieb',64,636,54,'#fff',700,os(t,.3,.6));riadok('vyhlásiť ich musí predseda parlamentu',64,704,44,'#8ab4ff',700,os(t,3.6,3.9));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const k=os(t,.4,1.8);snE(t);E.children.forEach(e=>{if(e.isPoints){e.material.opacity=1-.85*k}});listie(t,k);LE.forEach((l,i)=>{const u=((t+.5)*.75+i/9)%1,s=i%2?1:-1,a=R(i);l.position.set(s*(1.55+u*(.5+.6*a)),2.7+u*(1.6-4.8*u)+a*.3,.2+u*.6);l.rotation.set(u*5+i,u*4,s*u*5);l.scale.setScalar(.85*Math.min(1,u*7,(1-u)*5)+.001)});bl.scale.setScalar(1+.035*Math.sin(t*7));bl.rotation.z=.02*Math.sin(t*3);mavaj(nE,t);fE(0);const u=t/d;pohlad(kE,[mix(-.6,.6,u),2.8,mix(13,12.4,u)],[0,2.15,0],-140);return[E,kE]},
 text:t=>{titul(t+.3,['Do plánovaných','volieb zostáva'],445,100);zdroj(Z)}},
{veta:5,kres:(t,d)=>{oF.z(t);snF(t);kf1(t);kf2(t);F.g.forEach(g=>g(t));fF(oF.jas(t));mavaj(nF,t);uF.z(t);uF.g.position.y=.16*Math.abs(Math.sin(t*4.4+1.5));poza(uF,[.3,2.4+.3*Math.sin(t*9+1),.15],[.3,.8]);const u=t/d;pohlad(kF,[mix(1.6,-1,u),3.2,mix(14.8,13.6,u)],[0,1.9,-1],-30);return[F.s,kF]},
 text:t=>{titul(t,['Sledujte, ako','hlasujú'],445,112);adresa(t-1.4,'fakticka',1470);zdroj('Hlas: umelá inteligencia',os(t,1.6,1.9))}}]);
