import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,dom,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,izba,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{mapa,bod,stitok,OBCE}from'../svet-svetielka.js';
import{domcek}from'../svet-mesto.js';
const SK=await(await fetch('/s/mapa/mapa.json')).json();
const Z='Vlastný výpočet pre rovný obzor, 18. 1.',ZL='#ffd23e',MO='#9fd4ff';
const bez=c=>{const m=new T.MeshBasicMaterial({color:c,toneMapped:false,fog:false});return m};
const slnko=(s,r)=>{const g=new T.Group();kus(g,gu(r,40),bez(0xffe9a0)).castShadow=false;for(const[k,o,c]of[[3.4,.95,0xffc23e],[7.5,.55,0xff8a30]])svit(g,c,0,0,0,r*k,o).material.fog=false;s.add(g);return g};
const hviezdy=(s,n,y0,y1,z)=>{for(let i=0;i<n;i++){const e=kus(s,gu(.045+.06*R(i+3),6),bez(0xfff4d8),(R(i)-.5)*55,mix(y0,y1,R(i+7)),z-R(i+2)*5);e.castShadow=false}};
// ---------- hodiny (ručičky ukazujú zadaný čas) ----------
const hodiny=(hod,min)=>{const g=new T.Group();kus(g,va(1.08,1.08,.22,48),lesk(0xd8152f),0,0,0,PI/2);kus(g,va(.94,.94,.24,48),mat(0xfff8ea,{roughness:.5,emissive:0x554c3a}),0,0,.01,PI/2);
 for(let i=0;i<12;i++){const a=i*PI/6,v=i%3?.11:.2;kus(g,kv(i%3?.04:.07,v,.02,.008),mat(0x20283a),Math.sin(a)*(.84-v/2),Math.cos(a)*(.84-v/2),.14,0,0,-a)}
 for(const[u,d,w,z]of[[(hod+min/60)/12,.48,.11,.16],[min/60,.74,.065,.19]]){const r=new T.Group();r.rotation.z=-u*2*PI;r.position.z=z;kus(r,kv(w,d+.1,.03,.012),mat(0x16203a),0,d/2-.05,0);g.add(r)}kus(g,gu(.09),lesk(0xffc23d),0,0,.2);return g};
const stlp=(s,x,z,y,hod,min,m=1)=>{kus(s,va(.08,.12,y,14),mat(0x3a3040),x,y/2,z-.15);kus(s,va(.28,.34,.22,18),mat(0x3a3040),x,.11,z-.15);const h=hodiny(hod,min);h.position.set(x,y+.6*m,z);h.scale.setScalar(m);s.add(h);return h};
// v januári je sneh: biela zem, bez trávy, kvetov a lístia
const sneh=s=>{const m=mat(0xdfe8f6,{roughness:.95});s.children.forEach(o=>{if(o.isInstancedMesh)o.visible=false;else if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===160)o.material=m});for(let i=0;i<70;i++)kus(s,gu(.18+.3*R(i+2),12),m,(R(i)-.5)*13,.02,(R(i+40)-.5)*16-2,0,0,0,[1.6,.35,1]).castShadow=false};
// ---------- 0: mapa za úsvitu ----------
// v januári svitá skôr aj južnejšie: hranica svetla ide zo severovýchodu na juhozápad (0,96° dĺžky na 1° šírky)
const SIK=o=>o[0]-.96*(o[1]-48.7),Z0=bod(19.3,48.7)[2].toFixed(3);
const M=mapa(),kM=kam(38);M.PB.visible=false;const FX={value:6};
M.s.traverse(e=>{const m=e.material;if(!m||!m.alphaMap)return;m.onBeforeCompile=p=>{p.uniforms.fx=FX;p.vertexShader='varying float vX;\n'+p.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wP=modelMatrix*vec4(transformed,1.);vX=wP.x+.637*(wP.z-('+Z0+'));');
 p.fragmentShader='uniform float fx;varying float vX;\n'+p.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nfloat kk=smoothstep(fx-1.2,fx+1.2,vX);gl_FragColor.rgb*=mix(vec3(.3,.34,.55),vec3(2.1,1.35,.85),kk);gl_FragColor.rgb+=kk*vec3(.1,.045,.0)+vec3(.22,.09,.01)*exp(-pow((vX-fx)*1.3,2.))*gl_FragColor.a;')};m.needsUpdate=true});
const lon=x=>x*24/73.76+19.3;
const vych=slnko(M.s,1);vych.position.set(13.2,.5,-1.5);
const NS=bod(22.52,49.05),ZV=bod(16.85,48.38);
for(const[p,c]of[[NS,0xffd23e],[ZV,0x9fd4ff]]){kus(M.s,va(.05,.05,.9,8),sv(0xffffff),p[0],p[1]+.45,p[2]);kus(M.s,gu(.22),sv(c),p[0],p[1]+.95,p[2]);svit(M.s,c,p[0],p[1]+.95,p[2],1.6,.8)}
// maskot stojí na zemi južne od Slovenska, na mieste, ktoré je v obraze vpravo dole
const mM=maskot();{const k=kam(38),a=.46,r=30.7;pohlad(k,[1.3-Math.sin(a)*r,44.5,.3+Math.cos(a)*r],[1.3,0,.3],-170);const v=new T.Vector3((830/1080)*2-1,1-(1500/1920)*2,.5).unproject(k).sub(k.position),p=k.position.clone().addScaledVector(v,(.7-k.position.y)/v.y);
 mM.g.position.copy(p);mM.g.scale.setScalar(3.4);mM.g.rotation.order='YXZ';mM.g.rotation.set(-.45,Math.atan2(k.position.x-p.x,k.position.z-p.z),0);M.s.add(mM.g);const l=new T.PointLight(0xffe0c0,60,14,1.6);l.position.copy(p).add(new T.Vector3(-1,5,4));M.s.add(l)}
// ---------- drevenica ----------
const drevenica=(s,x,z,ry=0,m=1,svieti=false)=>{const g=new T.Group(),d=[0x8a5630,0x9d6638];for(let i=0;i<8;i++){const y=.34+i*.25;for(const q of[-1.15,1.15])kus(g,ka(.13,3.3),mat(d[i%2]),0,y,q,0,0,PI/2);for(const q of[-1.65,1.65])kus(g,ka(.13,2.3),mat(d[(i+1)%2]),q,y+.02,0,PI/2);kus(g,kv(3.3,.06,2.3,.02),mat(0xe8dcc0),0,y+.125,0)}
 kus(g,kv(3.6,.24,2.6,.04),mat(0x8d8078),0,.12,0);kus(g,hranol(3.3,2.3,1.6),mat(0x7a4a2a),0,2.28,0);strecha(g,0x5a3a30,4.1,3.2,1.85,2.2);kus(g,kv(.4,.9,.4,.03),mat(0x9a7a6a),.9,3.9,-.3);
 for(const q of[-.95,.95]){kus(g,kv(.76,.8,.1,.03),mat(0xfaf4e8),q,1.35,1.27);kus(g,new T.PlaneGeometry(.6,.64),svieti?sv(0xffd27a):mat(0x33446e,{roughness:.2}),q,1.35,1.33).castShadow=false;kus(g,kv(.045,.64,.03,.01),mat(0xfaf4e8),q,1.35,1.34);kus(g,kv(.6,.045,.03,.01),mat(0xfaf4e8),q,1.35,1.34);for(let i=0;i<5;i++)kus(g,gu(.07,10),mat([0xff4d6d,0x3f8f4e][i%2]),q-.28+i*.14,.93,1.36)}
 kus(g,kv(.72,1.45,.1,.03),mat(0x4a2a18),0,.96,1.28);kus(g,gu(.045,10),lesk(0xe8c25a),.22,.95,1.36);g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(m);s.add(g);return g};
const kohut=()=>{const g=new T.Group(),t=new T.Group(),h=new T.Group();g.add(t);kus(t,gu(.26),mat(0xc4532a),0,.34,0,0,0,0,[1.2,1,.9]);kus(t,gu(.16),mat(0xe07a2a),.08,.4,.17,0,0,0,[1.1,.8,.45]);
 for(let i=0;i<5;i++)kus(t,ka(.045,.34),mat([0x1f6a5a,0x2a4a6a,0x8a2a20][i%3]),-.36+i*.012,.55+i*.04,(i-2)*.035,0,0,.5+i*.18);
 h.position.set(.24,.52,0);kus(h,ka(.09,.14),mat(0xf0a52a),0,.04,0,0,0,-.35);kus(h,gu(.13),mat(0xe8632a),.07,.2,0);for(let i=0;i<3;i++)kus(h,gu(.055),mat(0xd8152f),.02+i*.055,.34-.012*Math.abs(i-1),0);kus(h,gu(.045),mat(0xd8152f),.15,.08,0,0,0,0,[.8,1.4,.8]);
 const z1=kus(h,new T.ConeGeometry(.05,.16,8),lesk(0xffc23d),.23,.22,0,0,0,-PI/2+.15),z2=kus(h,new T.ConeGeometry(.038,.12,8),lesk(0xe8a020),.21,.15,0,0,0,-PI/2-.15);for(const q of[-.11,.11]){kus(h,gu(.028),sv(0x111111),.12,.23,q);kus(t,va(.022,.022,.18,8),lesk(0xffc23d),0,.07,q*.7)}t.add(h);
 return{g,daj(t2){const k=clamp(Math.sin(t2*2.2)*2.5);h.rotation.z=.45*k;z1.rotation.z=-PI/2+.15+.25*k;z2.rotation.z=-PI/2-.15-.3*k}}};
// ---------- 1: Nová Sedlica ----------
const sedlica=(()=>{const s=svet({sl:[5,5,6],R0:11,n:['#1b2c6e','#c2628a','#ffb45a'],hm:0xe8a878,si:2.7});
 const kop=(x,y,z,a,b,c)=>{kus(s,gu(a,40),mat(c,{roughness:1}),x,y,z,0,0,0,[1,b/a,.45]).castShadow=false};
 kop(-7,-1,-15,7,7.4,0x2f5a50);kop(8,-1,-16,6.5,6.6,0x2a4f4c);kop(1,-1,-19,8,5,0x4a7560);
 const sl=slnko(s,1.25);sl.position.set(1.3,4,-23);
 for(let i=0;i<34;i++){const x=(R(i+3)-.5)*20,z=-8-R(i+9)*3;smrek(s,x,z,.55+.5*R(i))}
 drevenica(s,-2.5,-2.4,.4,.85,true);drevenica(s,2.7,-4.2,-.35,.85);drevenica(s,-1,-7,.1,.8,true);
 plot(s,-3.6,.2,1.9,0x9a6a44);plot(s,1.6,3.6,1.9,0x9a6a44);const k=kohut();k.g.position.set(-.95,.99,1.86);k.g.scale.setScalar(1.25);s.add(k.g);
 const hod=stlp(s,1.45,.8,2.2,7,17,.85);sneh(s);return{s,sl,k}})(),kS=kam(35);
// ---------- 2: Záhorská Ves pri rieke ----------
const ves=(()=>{const s=svet({sl:[6,4,6],R0:11,n:['#070d2e','#1d2a62','#5a4a78'],hm:0x3a3a66,si:.85});hviezdy(s,70,9,30,-50);
 const sl=slnko(s,1);sl.position.set(-3,-3,-30);s.environmentIntensity=.22;s.children.forEach(l=>{if(l.isHemisphereLight)l.intensity=.34;if(l.isDirectionalLight&&!l.castShadow)l.intensity=.5});
 for(const[x,z,ry,c,k]of[[-3.3,-7,.25,0xc7d6e8,0x8a3b2d],[-.7,-8.5,0,0xf4d9a8,0xb8442f],[2,-7.6,-.2,0xe9c7a0,0xa65a42],[4.4,-9,-.3,0xdfe6d2,0x8a3b2d],[-5.4,-10,.3,0xf6e6c2,0xa65a42]]){domcek(s,x,z,c,k,ry,1.5);svit(s,0xffb04a,x,.8,z+1.2,1.8,.4)}
 // veža kostola
 kus(s,kv(.9,3.4,.9,.04),mat(0xd8d2e0),.9,1.7,-11);kus(s,new T.ConeGeometry(.75,1.6,4),mat(0x8a3b2d),.9,4.2,-11,0,PI/4);kus(s,kv(.26,.4,.02,.01),sv(0xffd98a),.9,2.8,-10.53);
 kus(s,new T.BoxGeometry(60,.06,3.6),mat(0x1c3f78,{roughness:.12,envMapIntensity:1.5,emissive:0x0a1a40}),0,.03,-3.4).castShadow=false;
 const vl=[];for(let i=0;i<70;i++){const e=kus(s,kv(.2+.5*R(i),.015,.035,.005),sv(R(i+4)>.65?0xffc46a:0x6f9ae0),(R(i+8)-.5)*12,.075,-4.9+3*R(i+2));e.castShadow=false;vl.push(e)}
 for(const q of[-1.55,-5.3])for(let i=0;i<40;i++){kus(s,gu(.18+.12*R(i+q*3|0),10),mat(0x4a6a52,{roughness:1}),-10+i*.5,.06,q+(R(i)-.5)*.2,0,0,0,[1,.55,1])}
 for(const[x,z,v]of[[-4.4,-1.2,.9],[4.3,-1.6,1],[-6,-6,1.3],[6,-6,1.2]])smrek(s,x,z,v*1.1);
 lampa(s,-2.5,.2);const hod=stlp(s,1.3,.5,2.3,7,37,.85);
 const p=clovek({tr:0xd8632a,typ:'kratke',vl:0x5a3a22,no:0x34405e});p.g.position.set(-.8,.06,2.2);p.g.rotation.y=.2;p.g.scale.setScalar(1.15);s.add(p.g);
 const hr=new T.Group();kus(hr,va(.11,.095,.22,18),lesk(0xf4f1ea),0,0,0);kus(hr,va(.095,.095,.01,18),mat(0x5a3418),0,.112,0);kus(hr,new T.TorusGeometry(.065,.022,8,18),lesk(0xf4f1ea),.12,0,0);hr.position.set(0,-.34,.09);hr.rotation.x=1.65;p.ru[1].b.add(hr);
 const para=[0,1,2].map(i=>svit(s,0xffffff,0,0,0,.2,.25));chodnik(s,2.4,1.6,30);sneh(s);return{s,sl,p,hr,para,vl}})(),kV=kam(35);
// ---------- 3: glóbus ----------
const glob=(()=>{const s=new T.Scene();s.background=kan(8,512,q=>{const g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,'#03061a');g.addColorStop(1,'#0c1440');q.fillStyle=g;q.fillRect(0,0,8,512)});s.userData=[];
 for(let i=0;i<420;i++)kus(s,gu(.015+.04*R(i+3)*R(i+5),6),bez(i%7?0xfff4e0:0x9fc4ff),(R(i)-.5)*30,(R(i+7)-.5)*40,-14-R(i+2)*8);
 const W=4096,H=2048,tx=kan(W,H,q=>{const P=(l,c)=>{q.fillStyle=c;q.strokeStyle=c;q.lineWidth=3;q.beginPath();l.forEach(([a,b],i)=>q[i?'lineTo':'moveTo']((a+180)/360*W,(90-b)/180*H));q.closePath();q.fill();q.stroke()};const o=q.createLinearGradient(0,0,0,H);o.addColorStop(0,'#2b7ac4');o.addColorStop(.5,'#1f8ad8');o.addColorStop(1,'#2b7ac4');q.fillStyle=o;q.fillRect(0,0,W,H);
  const Z='#57b455',Pu='#e6c57e';
  // Európa a Ázia (hrubý obrys)
  P([[-9,37],[-9,43],[-2,43.5],[-1,46],[-4.5,48],[1,50],[4,52],[8,54],[8,57],[10,57.5],[11,54.5],[14,54],[19,54.5],[21,57],[24,59],[30,60],[23,60],[21,63],[25,65.5],[22,66],[18,63],[17,60],[19,59.5],[16,56],[13,55.5],[11,59],[5,59],[5,62],[12,67],[18,70],[28,71],[41,67],[35,65],[45,68],[60,69],[75,73],[105,77],[140,73],[180,68],[180,65],[160,60],[156,51],[140,55],[135,44],[127,35],[122,31],[121,23],[108,18],[105,9],[100,13],[98,8],[94,17],[90,22],[80,8],[73,18],[67,25],[57,26],[50,30],[48,30],[56,24],[59,22],[52,17],[43,13],[39,21],[35,28],[32,31],[36,36],[28,36],[26,40],[29,41],[34,42],[41,42],[37,45],[31,46],[28,43],[28,41],[23,40],[23,36.5],[21,38],[19,42],[14,45],[12,44],[18,40],[16,38],[12,42],[9,44],[3,43],[0,39],[-5,36]],Z);
  P([[-5,50],[1,51],[2,53],[-2,56],[-3,58.5],[-6,57],[-3,54],[-5,52]],Z);P([[-10,51.5],[-6,52],[-6,55],[-10,54]],Z);P([[-24,64],[-14,64],[-14,66.5],[-23,66]],Z);P([[9,42.5],[9,39],[8,39],[8.5,41]],Z);
  // Afrika
  P([[-17,15],[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,32],[25,31.5],[34,31],[35,24],[43,12],[51,12],[40,-3],[40,-15],[35,-24],[27,-34],[18,-34],[12,-17],[13,-5],[9,4],[-8,4]],Z);P([[-13,19],[-8,28],[0,31],[20,30],[33,29],[36,22],[30,17],[15,16],[0,16],[-13,15]],Pu);P([[43,13],[50,30],[56,24],[52,17]],Pu);P([[44,-13],[50,-16],[47,-25],[44,-22]],Z);
  // Amerika, Austrália, ľad
  P([[-168,66],[-140,70],[-95,72],[-60,60],[-55,50],[-75,38],[-81,25],[-97,26],[-97,16],[-80,8],[-105,20],[-125,40],[-130,55],[-165,60]],Z);P([[-80,8],[-60,10],[-35,-6],[-40,-23],[-58,-35],[-68,-55],[-72,-18],[-81,-5]],Z);P([[-55,60],[-22,70],[-20,82],[-60,82],[-55,70]],'#eef4ff');P([[113,-22],[130,-12],[145,-15],[153,-28],[140,-38],[115,-34]],Z);P([[-180,-70],[180,-70],[180,-90],[-180,-90]],'#eef4ff');
  q.fillStyle='#1f8ad8';for(const[x,y,a,b]of[[51,42,3,5],[34.5,43.3,6,2]]){q.beginPath();q.ellipse((x+180)/360*W,(90-y)/180*H,a/360*W,b/180*H,0,0,7);q.fill()}
  q.strokeStyle='#ffffff2e';q.lineWidth=2;for(let a=0;a<=360;a+=15){q.beginPath();q.moveTo(a/360*W,0);q.lineTo(a/360*W,H);q.stroke()}for(let b=0;b<=180;b+=15){q.beginPath();q.moveTo(0,b/180*H);q.lineTo(W,b/180*H);q.stroke()}
  for(const o of SK.okresy.flat())P(o,'#ff3b4e')});tx.anisotropy=16;
 const N=new T.Vector3(0,Math.cos(.5),Math.sin(.5)),sun=new T.Vector3(1,0,0).addScaledVector(N,-.34).normalize();
 const m=new T.ShaderMaterial({uniforms:{m:{value:tx},s:{value:sun}},vertexShader:'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D m;uniform vec3 s;varying vec2 u;varying vec3 n;void main(){vec3 c=texture2D(m,u).rgb;float d=dot(normalize(n),s);float k=smoothstep(-.05,.07,d);vec3 noc=c*vec3(.07,.09,.2)+vec3(.004,.006,.02);vec3 den=c*(.75+.75*max(d,0.))*vec3(1.12,1.03,.9);vec3 f=mix(noc,den,k)+vec3(.55,.2,.03)*exp(-d*d*260.);gl_FragColor=vec4(f,1.);\n#include <colorspace_fragment>\n}'});
 const os_=new T.Group(),g=new T.Group();os_.rotation.x=.5;s.add(os_);os_.add(g);kus(g,new T.SphereGeometry(2.3,128,96),m).castShadow=false;
 svit(s,0x4aa8ff,0,0,-1.5,7.4,.45);
 const sl=slnko(s,.55);sl.position.set(2.75,3.3,-4);
 // špendlík na Slovensku
 const la=48.6*PI/180,lo=(19.5+90)*PI/180,dir=new T.Vector3(Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)),pin=new T.Group();kus(pin,va(.012,.012,.36,8),bez(0xffffff),0,.18,0);kus(pin,gu(.075),bez(0xffd23e),0,.4,0);svit(pin,0xffd23e,0,.4,0,.55,.7);pin.position.copy(dir).multiplyScalar(2.3);pin.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);g.add(pin);
 // šípka smeru otáčania pod glóbusom
 const sip=new T.Group();kus(sip,new T.TorusGeometry(2.75,.045,10,60,1.5),bez(0x9fd4ff),0,0,0,PI/2,0,PI/2-.75);const hr=kus(sip,new T.ConeGeometry(.17,.4,14),bez(0x9fd4ff),Math.sin(.75)*2.75,0,Math.cos(.75)*2.75);hr.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.cos(.75),0,-Math.sin(.75)));sip.position.y=-1.15;os_.add(sip);
 // natočenie, pri ktorom špendlík prechádza hranicou svetla
 const nat=f=>f*PI/180-(19.5+90)*PI/180;let hran=0;for(let f=-90;f<60;f+=.25){g.rotation.y=nat(f);os_.updateMatrixWorld();if(dir.clone().applyMatrix4(g.matrixWorld).dot(sun)>0){hran=f;break}}
 return{s,g,pin,nat,hran}})(),kG=kam(34);
// ---------- 4: dva domy, rovnaké hodiny ----------
const dva=(()=>{const s=svet({sl:[9,7,7],R0:9,n:['#000','#000','#000'],hm:0x6a5a80,si:2.5});s.fog=null;
 s.background=kan(512,512,q=>{const g=q.createLinearGradient(0,0,512,0);g.addColorStop(0,'#060b28');g.addColorStop(.42,'#1a2258');g.addColorStop(.58,'#c86a70');g.addColorStop(1,'#ffc45a');q.fillStyle=g;q.fillRect(0,0,512,512)});
 s.children.filter(o=>o.isMesh&&o.geometry.type==='SphereGeometry').forEach(o=>o.visible=false);s.userData.forEach(o=>o.visible=false);
 const tm=kus(s,new T.PlaneGeometry(30,30),new T.MeshBasicMaterial({color:0x040a24,transparent:true,opacity:.66,depthWrite:false}),-15,.07,0,-PI/2);tm.castShadow=false;
 for(const[x,svt]of[[-1.45,true],[1.45,false]]){const d=drevenica(s,x,-.6,0,.68,svt);if(svt)svit(s,0xffb04a,x,1,.8,2.4,.45);stlp(s,x,1.25,2.8,7,17,.82)}
 for(let i=0;i<60;i++){const e=kus(s,gu(.025+.035*R(i),6),bez(0xfff4d8),-6.5+6*R(i+4),3+7*R(i+9),-8)}
 const mes=new T.Group();kus(mes,gu(.42),bez(0xfff0c4));kus(mes,gu(.38),bez(0x0c1236),.2,.1,.2);mes.position.set(-1.7,5.1,-1);s.add(mes);const sl=slnko(s,.55);sl.position.set(1.6,4.9,-1);
 for(const[x,n,c]of[[-1.2,'západ: tma','#9fd4ff'],[1.2,'východ: svetlo','#ffd23e']])napis(s,n,x,1.02,2.75,1.95,{v:68,f:c,bg:'#0a1230',pomer:4});
 for(const[x,z,v]of[[-3.4,-3,1],[3.4,-3.4,1.1],[0,-6,1.3],[-5,-8,1.6],[5,-8,1.6]])smrek(s,x,z,v);trava(s,1600,-5,5,.6,6);plot(s,-3,-.3,2.3,0x9a6a44);plot(s,.3,3,2.3,0x9a6a44);sneh(s);return{s,sl,mes}})(),kD=kam(35);
// ---------- 5: záver ----------
const zaver=(()=>{const s=svet({sl:[5,6,8],R0:10,n:['#1c2a70','#c0628c','#ffb860'],hm:0xe0a080,si:2.6});
 const sl=slnko(s,1.5);sl.position.set(0,1,-24);
 for(const[x,y,z,a,c]of[[-9,-2,-17,6,0x3f6a5a],[9,-2,-18,6,0x355c55]])kus(s,gu(a,36),mat(c,{roughness:1}),x,y,z,0,0,0,[1.1,.75,.45]).castShadow=false;
 drevenica(s,-3.6,-5,.45,.85,true);drevenica(s,3.7,-5.6,-.45,.85,true);for(const[x,z,v]of[[-3.4,-1.6,.8],[3.5,-2,.85],[-5,-9,1.4],[5,-10,1.5]])smrek(s,x,z,v*1.1);for(let i=0;i<14;i++)smrek(s,-16+i*2.5,-11-3*R(i),.8+R(i+2)*.7);
 plot(s,-4.6,-1.9,.1,0x9a6a44);plot(s,1.9,4.6,.1,0x9a6a44);chodnik(s,1.8,2.4,30);trava(s,2000,-7,7,-6,.3);trava(s,900,-6,6,3.2,6);
 const m=maskot();m.g.position.set(0,.06,2);m.g.scale.setScalar(1.3);s.add(m.g);
 const lu=[clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a}),clovek({tr:0x3f7fd0,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x4a3f38,ok:true})];lu.forEach((p,i)=>{p.g.position.set(i?1.55:-1.55,.06,.7);p.g.rotation.y=i?-.25:.25;s.add(p.g)});sneh(s);return{s,sl,m,lu}})(),kZ=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,fx=mix(5.2,-2.2,os(t,-1,d+.4));FX.value=fx;const lf=lon(fx);
  M.stav(t,{vel:.3,farba:i=>{const k=os(SIK(OBCE[i]),lf-.35,lf+.35),b=Math.exp(-((SIK(OBCE[i])-lf)**2)*9);return[new T.Color(0x5a6aa8).lerp(new T.Color(0xffc45a),k),mix(.3,1.15,k)+b]}});
  vych.scale.setScalar(1+.05*Math.sin(t*3));mM.z(t);poza(mM,[.3,.45],[.5,1.7+.35*Math.sin(t*5),.6]);mM.te.rotation.z=.07*Math.sin(t*2.6);const e=os(t,0,d),a=mix(.52,.4,e),r=mix(30,31.5,e);pohlad(kM,[1.3-Math.sin(a)*r,mix(43,46,e),.3+Math.cos(a)*r],[1.3,0,.3],-170);return[M.s,kM]},
 text:(t,d)=>{titul(t+1,['Na východe svitá skôr'],430,72);cislo(t,'o 20 minút',600,170,ZL);riadok('než na západe',64,672,52,'#fff',500,os(t,.6,.9));stitok(kM,[NS[0],NS[1]+1,NS[2]],'východ',{f:ZL,v:42,dy:90,dx:-40,a:os(t,.8,1.1)});stitok(kM,[ZV[0],ZV[1]+1,ZV[2]],'západ',{f:MO,v:42,dy:90,dx:40,a:os(t,1.6,1.9)});zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d;sedlica.sl.position.y=mix(4.4,5.9,os(t,-.3,d));sedlica.k.daj(t);pohlad(kS,[mix(-1.4,.9,u),mix(3.6,3.2,u),mix(16.6,14.6,u)],[0,2.3,0],-170);return[sedlica.s,kS]},
 text:t=>{titul(t,['Nová Sedlica'],440,100);cislo(t-.1,'7:17',660,200,ZL);riadok('východ slnka 18. januára',64,736,48,'#fff',500,os(t,.4,.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d;ves.sl.position.y=mix(-1,4.3,os(t,d*.45,d));ves.p.z(.3+.5*os(t,d*.6,d),t,1);ves.p.h.rotation.y=.35*os(t,d*.55,d*.85);poza(ves.p,[.1,.15,.1],[.35,.12,1.3]);
  ves.p.g.updateMatrixWorld(true);const o=new T.Vector3();ves.hr.getWorldPosition(o);ves.para.forEach((e,i)=>{const k=(t*.7+i/3)%1;e.position.set(o.x+.06*Math.sin(k*7+i),o.y+.18+k*.5,o.z);e.material.opacity=.3*Math.sin(k*PI);e.scale.setScalar(.12+.2*k)});ves.vl.forEach((e,i)=>e.position.x=(R(i+8)-.5)*12+.18*Math.sin(t*1.6+i));
  pohlad(kV,[mix(1.4,-.9,u),mix(3.7,3.3,u),mix(16.4,14.8,u)],[0,2.2,0],-170);return[ves.s,kV]},
 text:t=>{titul(t,['Záhorská Ves'],440,100);cislo(t-.1,'7:37',660,200,MO);riadok('východ slnka 18. januára',64,736,48,'#fff',500,os(t,.4,.7));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,f=glob.hran+mix(-17,27,os(t,-.3,d+.2));glob.g.rotation.y=glob.nat(f);pohlad(kG,[mix(.5,-.3,u),mix(.4,.1,u),mix(18,16.8,u)],[0,0,0],-60);return[glob.s,kG]},
 text:(t,d)=>{titul(t,['Zem sa otáča','na východ'],450,96);const p=glob.pin.localToWorld(new T.Vector3(0,.45,0));stitok(kG,p.toArray(),'Slovensko',{f:ZL,v:44,dy:120,dx:-90,a:os(t,.4,.7)});riadok('noc',90,1330,52,MO,700,os(t,.3,.6));riadok('deň',890,1330,52,ZL,700,os(t,.3,.6));riadok('smer otáčania',410,1545,40,'#fff',500,os(t,.6,.9));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d;dva.sl.scale.setScalar(1+.08*Math.sin(t*5));dva.mes.rotation.z=.12*Math.sin(t*3);pohlad(kD,[mix(-.35,.35,u),3.4,mix(17.2,16,u)],[0,3,0],-60);return[dva.s,kD]},
 text:t=>{titul(t,['Hodiny máme','rovnaké'],440,96); zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=zaver;z.sl.position.y=mix(.8,2.6,os(t,0,d));z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));z.m.g.rotation.y=.18*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.06*Math.sin(t*3+i);const q=2.3+.25*Math.sin(t*7+i);poza(p,i?[.3,.3]:[.3,q,.1],i?[.3,q,.1]:[.3,.3])});pohlad(kZ,[mix(1,-1,u),3,mix(15,13.8,u)],[0,2.1,0],30);return[z.s,kZ]},
 text:t=>{titul(t,['Kde svitá tebe?'],450,104);riadok('Pozri si svoju obec',64,540,52,'#fff',500,os(t,.5,.8));adresa(t-2,'mesto',1480);zdroj('Hlas: umelá inteligencia',os(t,2.2,2.5))}}]);
