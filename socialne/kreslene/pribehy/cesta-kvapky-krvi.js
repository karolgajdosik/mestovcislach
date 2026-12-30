import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,ruka,tvar,noha,clovek,poza,izba,svet,chodnik,lampa,strom,smrek,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{kapsula,denKocka}from'../svet-doplatky.js';
const Z='Zdroj: Národná transfúzna služba',ZE=0x17a377,CV=0xd8283c,
/** Kvapka: lesklá červená postavička s rúčkami a nožičkami. */
kvapka=()=>{const g=new T.Group(),te=new T.Group(),m=new T.MeshPhysicalMaterial({color:CV,roughness:.2,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.9}),tm=mat(0x8f1526,{roughness:.4}),bi=lesk(0xfff4f2);te.position.y=.36;g.add(te);
 kus(te,new T.LatheGeometry([[0,0],[.2,.02],[.36,.09],[.47,.22],[.52,.4],[.5,.58],[.43,.74],[.33,.9],[.22,1.05],[.12,1.18],[.05,1.27],[0,1.31]].map(p=>new T.Vector2(...p)),48),m);
 kus(te,gu(.07),new T.MeshBasicMaterial({color:0xffd5d8,transparent:true,opacity:.75}),-.25,.82,.31,.45,-.6,.55,[.6,1.6,.25]).castShadow=false;
 const tv=tvar(te,0,.62,.505,{s:1.35,m,du:0x3a1418,usta:0x4a0510,roz:.17}),ru=[-1,1].map(x=>ruka(te,x*.51,.45,tm,false,bi,.24,.048)),nohy=[-1,1].map(x=>noha(g,x*.18,.42,tm,bi));return{g,te,ru,nohy,z:tv.z}},
krv=()=>new T.MeshPhysicalMaterial({color:0xc41f36,roughness:.25,clearcoat:1,envMapIntensity:.9}),
folia=()=>new T.MeshPhysicalMaterial({color:0xdff6ff,roughness:.06,transparent:true,opacity:.24,envMapIntensity:1.8,depthWrite:false}),
rurka=(g,body,c=0xb51e34,r=.028)=>kus(g,new T.TubeGeometry(new T.CatmullRomCurve3(body.map(p=>new T.Vector3(...p))),60,r,10),lesk(c)),
/** Odberový vak: fólia, tekutina s hladinou, vývody; hl(t) hojdá hladinu. */
vak=(w,h,c,uroven=.66,ciarky=true)=>{const g=new T.Group(),q=Math.min(w,h)*.2,tek=new T.MeshPhysicalMaterial({color:c,roughness:.2,clearcoat:1,envMapIntensity:.9});
 const obal=kus(g,kv(w,h,w*.28,q),folia(),0,0,0);obal.castShadow=false;obal.renderOrder=2;
 for(const y of[h/2,-h/2])kus(g,kv(w*.86,.07*h,w*.1,.03),mat(0xe8f4f8),0,y,0);for(const x of[-.18,0,.18])kus(g,va(w*.035,w*.035,h*.1,12),mat(0xe8f4f8),x*w,-h/2-h*.07,0);
 let tel=null;const hl=t=>{const a=w*.45,b=-h*.45,u=b+h*.9*uroven,s=new T.Shape();s.moveTo(-a,b+q*.7);s.quadraticCurveTo(-a,b,-a+q*.7,b);s.lineTo(a-q*.7,b);s.quadraticCurveTo(a,b,a,b+q*.7);for(let i=0;i<=20;i++){const x=a-i*a/10;s.lineTo(x,u+.022*h*Math.sin(x*7/w+t*3.2))}
  if(tel){g.remove(tel);tel.geometry.dispose()}tel=kus(g,new T.ExtrudeGeometry(s,{depth:w*.16,bevelEnabled:false}),tek,0,0,-w*.08)};hl(0);
 if(ciarky)for(let i=0;i<9;i++)kus(g,kv(i%2?w*.09:w*.17,h*.012,.012,.004),sv(0xffffff),w*.36-(i%2?w*.09:w*.17)/2,-h*.34+i*h*.082,w*.145);return{g,hl}},
srdce=(c,s=1)=>{const h=new T.Shape();h.moveTo(0,-.24);h.bezierCurveTo(-.08,-.14,-.3,0,-.28,.12);h.bezierCurveTo(-.26,.27,-.06,.28,0,.14);h.bezierCurveTo(.06,.28,.26,.27,.28,.12);h.bezierCurveTo(.3,0,.08,-.14,0,-.24);const g=new T.Group(),e=kus(g,new T.ExtrudeGeometry(h,{depth:.08,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4}),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.55,roughness:.3}),0,0,-.04);e.castShadow=false;svit(g,c,0,0,.15,1.15,.5);g.scale.setScalar(s);return g},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.45}),0,-.05,3).castShadow=false},
stena=(s,c,z)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false;kus(s,kv(24,.12,.06,.02),sv(0x3df5b0),0,.75,z+.13)},
ruk=(p,i,y=-.3)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,y,0))};
// A: odberová miestnosť s kreslom a stojanom
const A=izba({bg:['#0c2a33','#1d5c60','#4f9c90'],si:2.3,am:.36,hi:.55,R0:6}),kA=kam(),dar=clovek({tr:0x3f8fe0,no:0x33415c,vl:0x4a2c1b}),kA1=kvapka(),kreslo=new T.Group(),vA=vak(.5,.68,0xc41f36,.6,false);
podlaha(A,0xb9d6cc);stena(A,0x2a7a70,-2);okno(A,-1.25,2.35,-1.86,0,1.05);
{const k=new T.Group();for(const[a,b]of[[.5,.16],[.16,.5]])kus(k,kv(a,b,.08,.03),sv(0x3df5b0));svit(k,0x3df5b0,0,0,.2,1.4,.35);k.position.set(.35,2.75,-1.85);A.add(k)}
{const c=mat(0x2fae8c,{roughness:.6}),n=mat(0xc9d2dc,{roughness:.3,metalness:.6});kus(kreslo,kv(.78,.16,.68,.06),c,0,.48,-.12);kus(kreslo,kv(.56,.13,.62,.06),c,0,.5,.48,.02);kus(kreslo,kv(.72,.86,.16,.07),c,0,.88,-.41,-.3);kus(kreslo,kv(.5,.3,.14,.07),mat(0xf4fbf8),0,1.66,-.73,-.2);kus(kreslo,va(.035,.035,.5,10),n,0,1.38,-.69,-.3);
 for(const x of[-.47,.47]){kus(kreslo,kv(.17,.09,.68,.04),c,x,.86,.02);kus(kreslo,va(.03,.03,.4,10),n,x,.64,.1)}kus(kreslo,va(.09,.12,.36,20),n,0,.22,0);kus(kreslo,va(.42,.48,.09,32),mat(0x2b3a48),0,.05,0)}
dar.nohy.forEach((n,i)=>n.rotation.x=-1.5);dar.te.rotation.x=-.3;kreslo.add(dar.g);kreslo.position.set(-.5,.14,-.15);kreslo.scale.setScalar(1.12);kreslo.rotation.y=.62;A.add(kreslo);
{const n=mat(0xd5dee6,{roughness:.25,metalness:.7});kus(A,va(.03,.03,2.45,12),n,.86,1.22,-.55);kus(A,va(.3,.34,.07,28),mat(0x2b3a48),.86,.04,-.55);kus(A,kv(.44,.04,.04,.01),n,.68,2.43,-.55);vA.g.position.set(.52,1.99,-.55);A.add(vA.g);
 A.updateMatrixWorld(true);const a=kreslo.localToWorld(new T.Vector3(.47,.93,.22));rurka(A,[[.52,1.6,-.55],[.5,1.15,-.45],[mix(.5,a.x,.55),.86,mix(-.45,a.z,.55)],[a.x+.05,a.y+.02,a.z]],0xb51e34,.02);kus(A,kv(.14,.05,.12,.02),mat(0xffffff),a.x,a.y,a.z,0,.62)}
kA1.g.position.set(.72,0,1.25);kA1.g.scale.setScalar(.72);kA1.g.rotation.y=-.28;A.add(kA1.g);
// B: veľký vak na stojane
const B=izba({bg:['#0d2233','#1b4a5c','#3d7f80'],si:2.2,am:.45,hi:.6,R0:6}),kB=kam(),vB=vak(1.55,1.95,0xc41f36,.7),kB1=kvapka();
podlaha(B,0x9fc4bc);stena(B,0x1f5d66,-2.2);
{const n=mat(0xd5dee6,{roughness:.25,metalness:.7});kus(B,va(.05,.05,3.5,12),n,-1.22,1.75,-.5);kus(B,va(.4,.46,.08,28),mat(0x2b3a48),-1.22,.04,-.5);kus(B,kv(.92,.06,.06,.02),n,-.8,3.44,-.5);kus(B,va(.015,.015,.28,8),n,-.42,3.3,-.45,.2);
 vB.g.position.set(-.42,2.14,-.3);B.add(vB.g);rurka(B,[[-.42,.94,-.3],[-.45,.6,-.2],[-.15,.28,.15],[.3,.1,.1],[.8,.08,-.4],[1.6,.07,-.6]]);kus(B,va(.6,.7,.12,40),sv(0x1f8f70),.82,.02,.6)}
kB1.g.position.set(.7,.08,.6);kB1.g.scale.setScalar(.84);kB1.g.rotation.y=-.42;B.add(kB1.g);
// C: odstredivka a tri vaky na tyči
const C=izba({bg:['#10173a','#24406e','#3d7f90'],si:2.3,am:.45,hi:.6,R0:6,kon:0x9fb8ff}),kC=kam(),tanier=new T.Group(),kC1=kvapka(),skum=[];
podlaha(C,0x274a62);
{kus(C,va(1.25,1.4,.22,56),mat(0xd5dee6,{roughness:.3,metalness:.4}),0,.11,0);kus(C,new T.TorusGeometry(1.36,.03,10,70),sv(0x3df5b0),0,.11,0,PI/2);
 for(let i=0;i<10;i++){const e=kus(tanier,new T.CylinderGeometry(1.2,1.2,.1,8,1,false,i*PI/5,PI/5),lesk(i%2?0x2fae8c:0xf4fbf8),0,0,0)}kus(tanier,new T.TorusGeometry(1.2,.05,12,64),lesk(0xf0bf45),0,.05,0,PI/2);kus(tanier,va(.11,.16,.5,20),lesk(0xf0bf45),0,.3,0);kus(tanier,gu(.14),sv(0xfff0c4),0,.6,0);svit(tanier,0xffd98a,0,.6,.1,1,.5);tanier.position.y=.29;C.add(tanier);
 for(let i=0;i<3;i++){const s=new T.Group();[[0xc41f36,.24,.17],[0xf4f1ea,.04,.31],[0xf5c93a,.24,.45]].forEach(([c,h,y])=>kus(s,va(.085,.085,h,18),lesk(c),0,y,0));kus(s,ka(.11,.52),folia(),0,.34,0).castShadow=false;kus(s,va(.12,.12,.08,18),lesk(0x35506a),0,.73,0);C.add(s);skum.push(s)}}
C.add(kC1.g);
const lista=new T.Group(),TRI=[[-1.08,0xc41f36],[0,0xf2b92c],[1.08,0xf7dd8a]].map(([x,c])=>{const g=new T.Group(),v=vak(.8,1.02,c,.7,false);v.g.position.y=-.71;g.add(v.g);kus(g,va(.014,.014,.2,8),lesk(0xc9d2dc),0,-.09,0);g.position.set(x,3.3,-.2);lista.add(g);return{g,v,x}});
kus(lista,kv(3.3,.09,.09,.04),lesk(0xc9d2dc),0,3.3,-.2);for(const x of[-1.62,1.62])kus(lista,va(.035,.035,3.4,10),lesk(0x8d97a5),x,1.7,-.95);for(const x of[-1.62,1.62])kus(lista,kv(.07,.07,.8,.02),lesk(0x8d97a5),x,3.3,-.58);C.add(lista);
// D: traja ľudia, ku každému srdiečko
const D=izba({bg:['#171b45','#4a3a6e','#c2707a'],si:2.2,am:.42,hi:.65,R0:6,kon:0xff9fb0,hem:[0xfff0e8,0x4a3a4c]}),kD=kam();
podlaha(D,0x3c3158);
const L3=[[-1.12,.7,{tr:0xffc23d,typ:'strapate',vl:0x6b3a1c}],[-.02,.98,{tr:0x2fae8c,typ:'dlhe',vl:0x3a2012,no:0x7a3f62,sukna:true}],[1.13,1,{tr:0x4a6fb8,typ:'sedive',vl:0xd9dde2,fuzy:true,ok:true,no:0x4a3f38}]].map(([x,s,o],i)=>{const p=clovek(o);p.g.position.set(x,0,.1*i%2);p.g.scale.setScalar(s);D.add(p.g);kus(D,va(.48,.54,.06,40),sv(0x8a5a9a),x,.02,.1*i%2);const h=srdce([0xff4d6d,0xff6a5a,0xff4d8d][i],.95);D.add(h);return{p,h,x,s}});
if(L3.length!==3)throw new Error('ľudia nie sú 3');
for(let i=0;i<22;i++)svit(D,0xffd9a8,-2.6+5.2*R(i),1.2+3*R(i+40),-2.5,.18+.2*R(i+7),.6);
// E: muž a žena s kalendárovými lístkami
const E=izba({bg:['#0f2c38','#236a6a','#7ab8a4'],si:2.2,am:.4,hi:.6,R0:6}),kE=kam(),muz=clovek({tr:0x2f78e0,vl:0x3b2418}),zena=clovek({tr:0xe8647a,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a});
podlaha(E,0x8fbcb0);stena(E,0x1f6a64,-1.8);
muz.g.position.set(-.86,0,0);zena.g.position.set(.86,0,0);muz.g.rotation.y=.18;zena.g.rotation.y=-.18;E.add(muz.g,zena.g);
const listky=(n,x,w,d,c)=>[...Array(n)].map((_,i)=>{const g=denKocka(String(i+1),c,w);g.position.set(x+(i-(n-1)/2)*d,2.42,.1);E.add(g);return g}),LM=listky(3,-.86,.45,.49,0x2f78e0),LZ=listky(4,.84,.37,.4,0xd8506a);
if(LM.length!==3||LZ.length!==4)throw new Error('lístky nesedia');
// F: záver vo večernom parku
const F=svet({n:['#0a1440','#2c4a7a','#c07a86'],hm:0x3a4a70,si:1.7,R0:7}),kF=kam(),dF=kapsula(),kF1=kvapka(),SR=[];
chodnik(F,1,5);for(const[x,z,s,i]of[[-3,-3.5,1.15,1],[3.1,-4,1.3,4],[-1.3,-7,1.1,2]])strom(F,x,z,s,i);lampa(F,-2,-1.2);lampa(F,2.2,-2,PI);
{const d=mat(0xc98a4a,{roughness:.6}),m=mat(0x27324a);for(let i=0;i<3;i++)kus(F,kv(2.3,.09,.16,.03),d,0,.48,-1.35+i*.18);for(let i=0;i<2;i++)kus(F,kv(2.3,.14,.06,.02),d,0,.75+i*.22,-1.48);for(const x of[-1,1]){kus(F,kv(.09,.48,.5,.03),m,x,.22,-1.17);kus(F,kv(.08,.6,.08,.02),m,x,.75,-1.55)}}
for(let i=0;i<7;i++){const h=srdce(0xff5a78,.3);F.add(h);SR.push(h)}
dF.g.position.set(.66,.06,.55);dF.g.scale.setScalar(.95);dF.g.rotation.y=-.2;kF1.g.position.set(-.68,.06,.6);kF1.g.scale.setScalar(.88);kF1.g.rotation.y=.22;F.add(dF.g,kF1.g);
const stred=(s,x,y,v,f='#fff',a=1)=>{if(a<=0)return;const q=document.createElement('canvas').getContext('2d');q.font=`700 ${v}px SG`;riadok(s,x-q.measureText(s).width/2,y,v,f,700,a)};
film('doplatky',[
{kres:(t,d)=>{vA.hl(t);dar.z(1,t,0);dar.h.rotation.set(.25,-.3+.05*Math.sin(t*2),.05*Math.sin(t*1.7));poza(dar,[.55,.42,.75],[.55,.42,.75]);kA1.z(t);kA1.g.position.y=.07*Math.abs(Math.sin(t*4));poza(kA1,[.25,.5],[.2,2.6+.3*Math.sin(t*8),.2]);
 const u=t/d;pohlad(kA,[mix(-.5,.4,u),2.7,mix(10.2,9.5,u)],[0,1.25,0],-190);return[A,kA]},text:t=>titul(t+1,['Kam putuje','darovaná krv?'],440,108)},
{veta:1,kres:(t,d)=>{vB.hl(t);vB.g.rotation.z=.025*Math.sin(t*2.2);kB1.z(t);kB1.g.position.y=.08+.05*Math.abs(Math.sin(t*3.6));kB1.g.rotation.y=-.42+.1*Math.sin(t*2);poza(kB1,[.3,.4],[.5,2.2+.15*Math.sin(t*5),.3]);
 const u=t/d;pohlad(kB,[mix(.6,-.3,u),2.7,mix(11.1,10.5,u)],[0,1.8,0],-230);return[B,kB]},text:t=>{riadok('pri jednom odbere asi',64,440,56,'#fff',700,os(t,0,.3));cislo(t-1.35,'450 ml',625,200)}},
{veta:2,kres:(t,d)=>{const a=1.2+t*3.1;tanier.rotation.y=a;kC1.g.position.set(Math.cos(a)*.74,.33+.04*Math.abs(Math.sin(t*9)),-Math.sin(a)*.74);kC1.g.scale.setScalar(.6);kC1.g.rotation.z=.1*Math.sin(t*6);kC1.z(t,true);poza(kC1,[.2,2.3+.2*Math.sin(t*7),.2],[.2,2.3+.2*Math.cos(t*7),.2]);
 skum.forEach((s,i)=>{const b=a+PI/3+i*2*PI/3;s.position.set(Math.cos(b)*.8,.34,-Math.sin(b)*.8)});const k=os(t,1.4,2.15);lista.visible=t>2.1;lista.position.y=.3*(1-os(t,2.1,2.35));
 TRI.forEach((e,i)=>{const z=[2.3,3.4,4.02][i],p=pruz(t,z,.38);e.g.visible=t>=z;e.g.scale.setScalar(Math.max(.001,p));e.v.hl(t+i);e.g.rotation.z=.06*Math.sin(t*4+i)*Math.max(0,1-(t-z)*.5)});
 pohlad(kC,[mix(-.3,.3,t/d),mix(3.3,2.9,k),mix(8.4,10.9,k)],[0,mix(1,1.75,k),0],mix(-230,-200,k));return[C,kC]},text:t=>{titul(t,['rozdelia ju'],440,96);riadok('na 3 časti',64,548,96,'#3df5b0',700,os(t,.9,1.15));
 [[2.3,233,['červené','krvinky']],[3.4,540,['plazma']],[4.02,847,['krvné','doštičky']]].forEach(([z,x,r],i)=>r.forEach((s,j)=>stred(s,x,1148+j*52,48,['#ff8a94','#ffd23e','#ffeeb0'][i],os(t,z,z+.2))));zdroj(Z)}},
{veta:3,kres:(t,d)=>{L3.forEach(({p,h,x,s},i)=>{const z=.35+i*.32,k=os(t,z,z+.75),top=2.05*s+.36;h.position.set(mix(i-1,x,k)*(1)+(1-k)*(i-1)*.6,mix(3.15,top,k)+(k>=1?.05*Math.sin(t*5+i):.0),.3);h.visible=t>z;h.scale.setScalar(.95*(1+.16*Math.max(0,Math.sin(t*7-i))*os(t,z+.7,z+.9)));h.rotation.y=.35*Math.sin(t*3+i);
  const r=os(t,z+.6,z+.9);p.z(mix(.35,1,r),t,i);p.h.rotation.set(mix(-.22,0,r),0,.06*Math.sin(t*2.5+i));p.g.position.y=.08*r*Math.abs(Math.sin((t-z)*6))*Math.max(0,1-(t-z-.7)*.6);poza(p,[.15,.15+.9*r*(i===0?1:0),.2],[mix(.2,.5,r),mix(.15,i===0?1.5:.3,r),mix(.2,1,r)])});
 const u=t/d;pohlad(kD,[mix(-.5,.5,u),2.5,mix(10.8,10.2,u)],[0,1.3,0],-170);return[D,kD]},text:t=>{titul(t,['jeden odber'],440,104);riadok('až 3 ľudia',64,565,118,'#3df5b0',700,os(t,1.45,1.7))}},
{veta:4,kres:(t,d)=>{muz.z(1,t,0);zena.z(1,t,1);const m=t>1.1,z=t>2.7;muz.h.rotation.set(m?-.12:0,.1,.04*Math.sin(t*2));zena.h.rotation.set(z?-.12:0,-.1,.05*Math.sin(t*2.3));poza(muz,[.2,.2],[mix(.2,.5,os(t,1,1.4)),mix(.2,1.2,os(t,1,1.4)),.9*os(t,1,1.4)]);poza(zena,[mix(.2,.5,os(t,2.7,3.1)),mix(.2,1.2,os(t,2.7,3.1)),.9*os(t,2.7,3.1)],[.2,.2]);
 LM.forEach((g,i)=>{const k=pruz(t,1.15+i*.2,.35);g.scale.setScalar(Math.max(.001,k));g.visible=t>1.15+i*.2;g.position.y=2.42+.03*Math.sin(t*3+i)});LZ.forEach((g,i)=>{const k=pruz(t,2.8+i*.16,.35);g.scale.setScalar(Math.max(.001,k));g.visible=t>2.8+i*.16;g.position.y=2.42+.03*Math.sin(t*3+i+1)});
 const u=t/d;pohlad(kE,[mix(-.3,.3,u),2.3,mix(10.7,10.3,u)],[0,1.3,0],-160);return[E,kE]},text:t=>{const a=os(t,1.1,1.35),b=os(t,2.75,3);stred('muži',270,450,62,'#a9d0ff',os(t,.1,.3));stred('raz za 3',270,555,84,'#fff',a);stred('mesiace',270,645,84,'#fff',a);stred('ženy',810,450,62,'#ffb4c2',os(t,2.6,2.8));stred('raz za 4',810,555,84,'#fff',b);stred('mesiace',810,645,84,'#fff',b)}},
{veta:5,kres:(t,d)=>{dF.z(t);kF1.z(t,true);const s=1-.6*os(t,2.6,3.6);dF.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*s;kF1.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8+1.4))*s;poza(dF,[.25,.5],[.2,2.85+.25*Math.sin(t*8),.1]);poza(kF1,[.2,2.85+.25*Math.sin(t*8+1),.1],[.25,.5]);
 SR.forEach((h,i)=>{const u=(t*.22+R(i))%1;h.position.set(-1.8+3.6*R(i+9)+.15*Math.sin(t*2+i),1.6+1.9*u,-1.6);h.scale.setScalar(.3*Math.sin(PI*u)+.001)});
 const u=t/d;pohlad(kF,[mix(-.6,.6,u),2.5,mix(10.4,9.7,u)],[0,1.2,0],-60);return[F,kF]},text:t=>{titul(t,['Viac o zdraví?','Nájdeš u nás'],440,96);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
