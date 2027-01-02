import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{sien,obcan,zakonnik,obklad,mikrofon,DR,TD}from'../svet-fakticka.js';
const Z=['Zdroj: Ústava SR, čl. 149,','zákon č. 153/2001 Z. z., § 3 a 4'],ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t);
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const skup=(s,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);s.add(g);return g};
const podlaha=(s,c)=>{kus(s,new T.BoxGeometry(30,.1,30),mat(c,{roughness:1}),0,-.05,2).castShadow=false};
const maskot=m=>{const z=zakonnik('PORIADOK',{nadpis:'TRESTNÝ',c:0x24605a,tm:0x10302c,vn:[92,4],vr:[92,3.4]});z.g.scale.setScalar(m);return z};
const kvet=(s,x,z,m=1,y=0)=>{const g=skup(s,x,y,z);kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<9;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.52+.3*R(i),.17*Math.sin(a),0,0,0,[1,1.4,1])}g.scale.setScalar(m)};
const knihy=(s,x,y,z,n=10,w=.17)=>{for(let i=0;i<n;i++){const h=.42+.2*R(i+x*7+y);kus(s,kv(w*.88,h,.3,.02),mat([0x2757c4,0x7c2f3c,0x2f7a5a,0xc48e1f,0x55628c][Math.floor(R(i*5+y*3+x)*5)]),x+i*w,y+h/2,z);kus(s,kv(w*.6,.03,.01,.004),ZL(),x+i*w,y+h*.72,z+.152)}kus(s,kv(n*w+.1,.06,.38,.01),mat(TD),x+(n-1)*w/2,y-.03,z)};
/** Postava v talári; lem = farba lemu. tma = stmavená postava v tieni. */
const talar=({lem=0xb81f35,typ='kratke',vl=0x3b2418,ko=0xf0b98f,ok,sukno=0x17161f,no=0x101018}={})=>{const p=clovek({tr:sukno,no,ko,typ,vl,ok});
 kus(p.te,new T.LatheGeometry([[0,.575],[.15,.56],[.24,.47],[.265,.3],[.3,.02],[.37,-.55],[0,-.53]].reverse().map(q=>new T.Vector2(...q)),32),mat(sukno,{roughness:.85,side:T.DoubleSide}),0,0,0,0,0,0,[1,1,.85]);
 for(const s of[-1,1])kus(p.te,kv(.085,.56,.03,.012),lesk(lem),s*.095,.2,.235,-.12,0,s*.09);kus(p.te,kv(.11,.2,.03,.012),mat(0xffffff),0,.48,.205,-.3);return p};
const chod=(p,t,ide)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?.6*Math.sin(t*10+i*PI):0);
const stol=(s,x,z,w,napisS,bg='#ffffff',f='#1c2c55')=>{const g=skup(s,x,0,z);kus(g,kv(w,.09,.72,.03),mat(TD,{roughness:.4}),0,.84,0);kus(g,kv(w-.12,.8,.6,.04),mat(DR,{roughness:.55}),0,.4,0);kus(g,kv(w-.3,.04,.02,.01),ZL(),0,.66,.31);napis(g,napisS,0,.42,.315,w-.14,{v:96,f,bg,pomer:4.6});return g};
const papier=(g,x,y,z,ry=0)=>{const p=skup(g,x,y,z);p.rotation.y=ry;kus(p,kv(.3,.02,.4,.005),mat(0xfffdf4),0,0,0);for(let i=0;i<3;i++)kus(p,kv(.2,.006,.025,.002),mat(0x9aa6c4),0,.013,-.08+i*.08);return p};
const kladivko=g=>{const k=new T.Group(),h=new T.Group();g.add(k);k.add(h);kus(h,va(.035,.035,.55,12),mat(TD),-.27,0,0,0,0,PI/2);kus(h,va(.11,.11,.3,24),mat(DR,{roughness:.4}),-.55,0,0);for(const y of[-.1,.1])kus(h,new T.TorusGeometry(.112,.014,8,28),ZL(),-.55,y,0,PI/2);return{k,h}};
// ---------- 0: súdna sieň ----------
const A=izba({bg:['#0b1236','#2a3a78','#5468b4'],kon:0x86a8ff,R0:8,si:2.6}),kA=kam();podlaha(A,0x2f4f9a);obklad(A,-4);
kus(A,kv(3.4,1.1,1,.05),mat(TD,{roughness:.6}),0,.55,-2.2);kus(A,kv(2.6,.95,.8,.05),mat(DR,{roughness:.5}),0,1.5,-1.95);kus(A,kv(2.75,.09,.95,.03),mat(TD),0,2.01,-1.95);kus(A,kv(2.3,.05,.03,.01),ZL(),0,1.86,-1.54);
napis(A,'SÚD',0,1.45,-1.54,1.3,{v:150,f:'#1c2c55',bg:'#ffd76a',pomer:3.4});
const suA=talar({typ:'sedive',vl:0xc9ccd2,ok:true,lem:0x8a2be2});suA.g.position.set(0,1.1,-2.55);suA.g.scale.setScalar(1.05);A.add(suA.g);
for(const x of[-2.3,2.3]){kus(A,va(.17,.2,4.6,24),mat(0xf4efe2),x,2.3,-3.5);kus(A,kv(.55,.2,.45,.04),ZL(),x,4.6,-3.5);kus(A,kv(.55,.2,.45,.04),mat(0xf4efe2),x,.1,-3.5)}
const sA1=stol(A,-1.42,.3,1.5,'PROKURÁTOR','#ffd76a'),sA2=stol(A,1.42,.3,1.5,'OBŽALOVANÝ');
const prA=talar({typ:'kratke',vl:0x2a1d14});prA.g.position.set(-1.45,.05,-.35);prA.g.scale.setScalar(.98);prA.g.rotation.y=.45;A.add(prA.g);
const obz=obcan(3),obh=talar({typ:'dlhe',vl:0x7a3a1c,lem:0x2f78e0});obz.g.position.set(1.05,.02,-.35);obh.g.position.set(1.85,.02,-.35);obz.g.scale.setScalar(.93);obh.g.scale.setScalar(.93);obz.g.rotation.y=-.3;obh.g.rotation.y=-.45;A.add(obz.g,obh.g);
papier(A,-1.7,.9,.35,.2);papier(A,-1.15,.9,.32,-.15);papier(A,1.6,.9,.35,.1);mikrofon(A,-.9,.89,.3,-.4);mikrofon(A,.9,.89,.3,.4);
const klA=kladivko(A);klA.k.position.set(1.05,2.19,-1.6);
const mA=maskot(.5);A.add(mA.g);for(const x of[-2.6,2.6])kvet(A,x,-1.6,1.3);
// ---------- 1: vyšetrovanie ----------
const B=izba({bg:['#052a2e','#0f5458','#2a8478'],kon:0x86ffe0,R0:8,si:2.2,am:.45}),kB=kam();podlaha(B,0x1d4a4a);kus(B,kv(14,9,.2,.02),mat(0x14464c),0,4.5,-2);
const TA=skup(B,.42,2.55,-1.75);kus(TA,kv(3.0,2.2,.1,.05),mat(0x8b5a2b));kus(TA,kv(2.82,2.02,.04,.02),mat(0xc99a62,{roughness:1}),0,0,.05);
const ikona=[q=>{q.strokeStyle='#c48e1f';q.lineWidth=22;q.beginPath();q.arc(80,110,34,0,7);q.moveTo(112,110);q.lineTo(200,110);q.moveTo(170,110);q.lineTo(170,148);q.moveTo(198,110);q.lineTo(198,140);q.stroke()},
 q=>{q.fillStyle='#d8352f';q.beginPath();q.roundRect(34,108,172,48,16);q.fill();q.beginPath();q.moveTo(66,110);q.lineTo(90,66);q.lineTo(156,66);q.lineTo(186,110);q.fill();q.fillStyle='#bfe6ff';q.fillRect(96,78,26,28);q.fillRect(132,78,28,28);q.fillStyle='#20283a';for(const x of[70,170]){q.beginPath();q.arc(x,160,22,0,7);q.fill()}},
 q=>{q.fillStyle='#4a3a2a';q.beginPath();q.ellipse(120,86,38,56,.12,0,7);q.fill();q.beginPath();q.ellipse(112,170,26,28,.1,0,7);q.fill();q.strokeStyle='#fffdf4';q.lineWidth=8;for(let y=58;y<130;y+=20){q.beginPath();q.moveTo(92,y);q.lineTo(148,y+8);q.stroke()}},
 q=>{q.fillStyle='#20283a';q.beginPath();q.roundRect(78,36,86,164,18);q.fill();q.fillStyle='#6ac8ff';q.fillRect(86,54,70,120);q.fillStyle='#fff';q.fillRect(108,184,26,6)},
 q=>{q.fillStyle='#7a4a24';q.beginPath();q.roundRect(40,70,160,108,14);q.fill();q.fillStyle='#8fd08f';q.fillRect(58,48,110,34);q.fillStyle='#5d3a26';q.beginPath();q.roundRect(128,102,80,46,12);q.fill();q.fillStyle='#f0bf45';q.beginPath();q.arc(148,125,10,0,7);q.fill()},
 q=>{q.fillStyle='#8a6a4a';q.fillRect(48,44,144,148);q.fillStyle='#bfe6ff';q.fillRect(60,56,120,124);q.fillStyle='#8a6a4a';q.fillRect(116,56,8,124);q.fillRect(60,114,120,8);q.strokeStyle='#d8352f';q.lineWidth=7;for(const[x,y]of[[70,80],[110,70],[105,140],[60,120],[90,170]]){q.beginPath();q.moveTo(92,104);q.lineTo(x,y);q.stroke()}}];
const PB=[[-.92,.52],[0,.6],[.92,.48],[-.86,-.46],[.06,-.54],[.94,-.44]],fot=PB.map(([x,y],i)=>{const g=skup(TA,x,y,.09);g.rotation.z=(R(i+2)-.5)*.14;platno(g,.66,.66,240,240,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,240,240);q.fillStyle='#e4ecf6';q.fillRect(16,16,208,208);ikona[i](q);q.fillStyle='#1c2c55';q.font='700 34px SG';q.textAlign='center';q.fillText(i+1,212,48)});kus(g,gu(.045,14),lesk(0xd8352f),0,.27,.04);return g});
const nite=[[0,1],[1,2],[0,4],[1,4],[3,4],[4,5],[2,5]].map(([a,b])=>{const[x0,y0]=PB[a],[x1,y1]=PB[b],A0=new T.Vector3(x0,y0+.27,.15),B0=new T.Vector3(x1,y1+.27,.15),d=B0.clone().sub(A0),g=new T.Group();g.position.copy(A0);g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());const e=kus(g,va(.011,.011,1,6),sv(0xff3b4a),0,.5,0);e.castShadow=false;g.userData=d.length();TA.add(g);return g});
kus(B,kv(3.2,.1,1.1,.04),mat(TD,{roughness:.4}),.2,.92,.35);for(const x of[-1.25,1.65])kus(B,kv(.12,.9,.9,.03),mat(DR),x,.46,.35);kus(B,kv(1,.66,.8,.04),mat(DR,{roughness:.55}),1.05,.52,.35);for(const y of[.38,.66]){kus(B,kv(.3,.04,.03,.01),ZL(),1.05,y,.77)}
const spis=skup(B,.0,1.0,.55);kus(spis,kv(1.3,.1,.8,.02),mat(0x2757c4));kus(spis,kv(1.2,.06,.74,.01),mat(0xfffdf4),.03,.08,0);const spisT=platno(spis,1.14,.7,570,350,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,570,350);q.fillStyle='#1c2c55';q.font='700 66px SG';q.textAlign='center';q.fillText('SPIS',285,76);q.fillStyle='#9aa6c4';for(let i=0;i<6;i++)q.fillRect(50,120+i*36,i===5?240:470,13)},.03,.115,0);spisT.rotation.x=-PI/2;spis.rotation.x=.22;
const lupa=skup(B);kus(lupa,new T.TorusGeometry(.3,.045,14,48),ZL());kus(lupa,new T.CircleGeometry(.28,36),new T.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.28,depthWrite:false})).castShadow=false;kus(lupa,va(.045,.05,.4,14),mat(TD),.33,-.33,0,0,0,PI/4);kus(lupa,kv(.13,.025,.01,.005),sv(0xffffff),-.1,.15,.02,0,0,.6);
const lmp=skup(B,-1.05,.97,.15);kus(lmp,va(.18,.2,.06,28),lesk(0x20283a),0,.03,0);kus(lmp,va(.025,.025,.75,10),lesk(0xf0bf45),.08,.4,0,0,0,-.22);kus(lmp,new T.ConeGeometry(.24,.26,28),lesk(0x2f9a6a),.24,.76,0,0,0,.75);kus(lmp,gu(.09),sv(0xffe6a8),.3,.66,0);svit(lmp,0xffe0a0,.33,.62,.05,1.1,.6);
knihy(B,1.2,.97,.1,3,.16);papier(B,-.9,.99,.62,.3);
const prB=talar({typ:'kratke',vl:0x2a1d14});prB.g.position.set(-1.55,.03,-.35);prB.g.scale.setScalar(1.05);B.add(prB.g);
const mB=maskot(.45);B.add(mB.g);kvet(B,2.15,-1,1.1);
// ---------- 2: obžaloba na súd ----------
const C=izba({bg:['#3a1c10','#8a4a2a','#d89a5a'],kon:0xffd090,R0:8,si:2.5,hem:[0xfff0d8,0x5a3a2a]}),kC=kam();podlaha(C,0x8a6a50);kus(C,kv(16,9,.2,.02),mat(0xa8684a,{roughness:.95}),0,4.5,-2.4);
for(const x of[-2.35,-1.25,2.35]){kus(C,va(.18,.22,4.4,24),mat(0xf4efe2),x,2.2,-2.05);kus(C,kv(.6,.2,.45,.04),ZL(),x,4.4,-2.05);kus(C,kv(.6,.2,.45,.04),mat(0xf4efe2),x,.1,-2.05)}
kus(C,kv(2.5,1.75,.08,.04),mat(TD),.62,1.95,-2.25);kus(C,kv(2.3,1.55,.04,.02),sv(0xffd9a0),.62,1.95,-2.19);napis(C,'SÚD',.62,3.2,-2.15,1.9,{v:150,f:'#1c2c55',bg:'#ffd76a',pomer:3.4});
const ur=obcan(4);ur.g.position.set(1.15,.3,-.75);ur.g.scale.setScalar(1.02);C.add(ur.g);
kus(C,kv(2.7,.98,.6,.04),mat(DR,{roughness:.5}),.72,.49,0);kus(C,kv(2.85,.09,.75,.03),mat(TD,{roughness:.35}),.72,1.02,0);napis(C,'PODATEĽŇA',.5,.56,.315,1.65,{v:100,f:'#fff',bg:'#1f4fa8',pomer:5});
const sanon=(w,h,d,c)=>{const g=new T.Group();kus(g,kv(w,h,d,.04),lesk(c));kus(g,kv(w-.06,h-.06,d-.08,.01),mat(0xfffdf4),.06,0,0);kus(g,kv(.12,h+.01,d+.01,.02),lesk(c),-w/2+.06,0,0);return g};
const obza=sanon(1.1,.82,.34,0x7c2f3c);napis(obza,'OBŽALOBA',.01,.05,.178,.96,{v:100,f:'#7c1f30',bg:'#fffdf4',pomer:3.6});kus(obza,kv(.6,.04,.01,.004),ZL(),.01,-.25,.176);C.add(obza);
[0,1,2].forEach(i=>{const s=sanon(.6,.16,.42,[0x2757c4,0x2f7a5a,0xc48e1f][i]);s.position.set(2.0-.02*i,1.15+i*.17,-.05);s.rotation.y=(R(i)-.5)*.2;C.add(s)});
const peciatka=skup(C);kus(peciatka,va(.13,.15,.12,24),mat(0x20283a),0,.06,0);kus(peciatka,va(.05,.05,.24,14),mat(TD),0,.23,0);kus(peciatka,gu(.09),mat(TD),0,.37,0);
const prijate=skup(C,.45,2.35,.3);napis(prijate,'PRIJATÉ',0,0,0,1.05,{v:130,f:'#ffffff',bg:'#1f9a5a',pomer:3.4});
const prC=talar({typ:'kratke',vl:0x2a1d14});prC.g.scale.setScalar(1.05);C.add(prC.g);
const mC=maskot(.42);C.add(mC.g);kvet(C,-1.95,-1.2,1.3);
// ---------- 3: o vine rozhoduje súd ----------
const D=izba({bg:['#08041a','#1e1244','#3a2468'],kon:0x9a7aff,R0:8,si:.7,am:.28,hi:.45,hem:[0xc8b8ff,0x2a1a30]}),kD=kam();podlaha(D,0x241a44);kus(D,kv(14,10,.2,.02),mat(0x221650),0,5,-3.4);
for(let i=-4;i<=4;i++)kus(D,ka(.16,7),mat(0x32206a),i*.75,4,-3.2);
const sp=new T.SpotLight(0xffe2a8,110,16,.33,.5,1.6);sp.position.set(.0,7,2);sp.target.position.set(-.1,2,-1.6);sp.castShadow=true;D.add(sp,sp.target);
{const k=kus(D,new T.ConeGeometry(1.45,4.8,40,1,true),new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.085,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),-.15,3.6,-1.5);k.castShadow=k.receiveShadow=false}
kus(D,kv(2.7,1.15,1,.05),mat(TD,{roughness:.6}),-.15,.57,-1.75);kus(D,kv(2.3,.85,.85,.05),mat(DR,{roughness:.45}),-.15,1.5,-1.6);kus(D,kv(2.5,.1,1,.03),mat(TD),-.15,1.97,-1.6);napis(D,'SÚD',-.15,1.45,-1.16,1.2,{v:150,f:'#1c2c55',bg:'#ffd76a',pomer:3.4});
const suD=talar({typ:'sedive',vl:0xc9ccd2,ok:true,lem:0x8a2be2});suD.g.position.set(-.3,1.12,-2.15);suD.g.scale.setScalar(1.18);D.add(suD.g);
const klD=kladivko(D);klD.k.position.set(.78,2.18,-1.25);kus(D,va(.2,.22,.08,28),mat(TD),.23,2.06,-1.25);const uder=svit(D,0xffd76a,.23,2.2,-1.1,1.6,0);
const vaha=skup(D,1.38,0,-.3);vaha.scale.setScalar(.88);kus(vaha,va(.3,.36,.14,32),ZL(),0,.07,0);kus(vaha,va(.05,.065,2.3,16),ZL(),0,1.2,0);kus(vaha,gu(.1),ZL(),0,2.42,0);const rameno=skup(vaha,0,2.3,0);kus(rameno,kv(1.3,.07,.08,.03),ZL());
const misky=[-1,1].map(d=>{const m=skup(vaha);for(const x of[-.2,.2]){const dl=Math.hypot(x,.62);kus(m,va(.008,.008,dl,6),ZL(),x/2,-.31,0,0,0,Math.atan2(x,.62))}kus(m,va(.27,.14,.09,32),ZL(),0,-.66,0);return m});
const tien=talar({typ:'kratke',vl:0x4a2c1b,ko:0xe3b08c,lem:0xb81f35,sukno:0x0c0b12,no:0x08080c});tien.g.position.set(-1.45,.02,.45);tien.g.scale.setScalar(.98);tien.g.rotation.y=.75;D.add(tien.g);
const stit=skup(D,-1.53,2.42,.45);napis(stit,'PROKURÁTOR',0,0,0,.95,{v:80,f:'#c8c4e0',bg:'#2a2248',pomer:4.6});
const mD=maskot(.42);D.add(mD.g);
// ---------- 4: väznice a úrady ----------
const E=izba({bg:['#10182e','#28406a','#5a7ab0'],kon:0xffe0b0,R0:8,si:2.5}),kE=kam();
kus(E,new T.BoxGeometry(8,.1,14),mat(0x4a5264,{roughness:1}),-4,-.05,2).castShadow=false;kus(E,new T.BoxGeometry(8,.1,14),mat(0xa87a50,{roughness:.8}),4,-.05,2).castShadow=false;
kus(E,kv(4,7,.3,.02),mat(0x66748c,{roughness:1}),-2.02,3.5,-1.6);for(let r=0;r<16;r++)for(let i=0;i<8;i++){const x=-3.95+i*.52+(r%2)*.26;if(x<-.25)kus(E,kv(.48,.26,.06,.02),mat([0x77869e,0x6c7a92,0x808ea4][Math.floor(R(r*9+i)*3)],{roughness:1}),x,.16+r*.3,-1.43)}
kus(E,kv(4,7,.3,.02),mat(0xd8a060,{roughness:1}),2.02,3.5,-1.6);
kus(E,kv(1.3,1.0,.14,.03),mat(0x2a3040),-1.15,2.25,-1.36);kus(E,kv(1.1,.8,.02,.005),sv(0x8fbef0),-1.15,2.25,-1.28);for(let i=0;i<5;i++)kus(E,va(.035,.035,1.02,12),lesk(0x2a3040),-1.6+i*.225,2.25,-1.2);kus(E,kv(1.2,.06,.08,.02),lesk(0x2a3040),-1.15,2.25,-1.2);
for(let i=0;i<7;i++)kus(E,va(.04,.04,1.5,12),lesk(0x9aa6bc),-2.05+i*.3,.76,-.75);for(const y of[.14,1.5])kus(E,kv(2.0,.09,.1,.02),lesk(0x9aa6bc),-1.15,y,-.75);kus(E,kv(.24,.3,.12,.04),lesk(0x20283a),-.35,.85,-.68);
napis(E,'VÄZNICA',-1.15,3.12,-1.36,1.55,{v:110,f:'#fff',bg:'#2a3040',pomer:3.8});
kus(E,kv(1.6,1.2,.08,.04),mat(TD),1.18,2.05,-1.42);kus(E,kv(1.44,1.04,.04,.02),sv(0xfff0c8),1.18,2.05,-1.37);
const urE=obcan(5);urE.g.position.set(1.4,.4,-1.0);urE.g.scale.setScalar(.95);E.add(urE.g);
kus(E,kv(1.85,1.05,.5,.04),mat(DR,{roughness:.5}),1.2,.53,-.6);kus(E,kv(2,.09,.65,.03),mat(TD),1.2,1.1,-.6);knihy(E,.5,1.16,-.62,3,.15);kvet(E,2.0,-.6,.6,1.14);
napis(E,'ÚRAD',1.18,3.12,-1.36,1.4,{v:120,f:'#1c2c55',bg:'#ffd76a',pomer:3.4});
kus(E,kv(.1,7,.5,.03),ZL(),0,3.5,-1.35);
const prE=talar({typ:'kratke',vl:0x2a1d14});prE.g.scale.setScalar(1.02);prE.g.position.set(-.55,.02,.6);E.add(prE.g);
const zoz=skup(E,.35,1.12,1.05);kus(zoz,kv(.88,1.05,.05,.03),mat(0x8b5a2b));kus(zoz,kv(.3,.11,.08,.03),lesk(0xb9c3d0),0,.53,.03);
const zozT=(()=>{const c=document.createElement('canvas');c.width=400;c.height=480;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;kus(zoz,new T.PlaneGeometry(.8,.96),new T.MeshBasicMaterial({map:t,toneMapped:false}),0,-.01,.03).castShadow=false;
 return(a,b)=>{q.fillStyle='#fffdf4';q.fillRect(0,0,400,480);q.fillStyle='#1c2c55';q.font='700 54px SG';q.textAlign='center';q.fillText('KONTROLA',200,80);q.textAlign='left';q.font='700 58px SG';[['väznice',a],['úrady',b]].forEach(([s,k],i)=>{const y=200+i*140;q.strokeStyle='#1c2c55';q.lineWidth=7;q.strokeRect(36,y-52,64,64);q.fillStyle='#1c2c55';q.fillText(s,128,y);if(k>0){q.strokeStyle='#1f9a5a';q.lineWidth=16;q.lineCap='round';q.beginPath();q.moveTo(46,y-22);q.lineTo(46+22*Math.min(1,k*2),y-22+22*Math.min(1,k*2));if(k>.5)q.lineTo(68+48*(k*2-1),y-62*(k*2-1));q.stroke()}});t.needsUpdate=true}})();
const mE=maskot(.45);E.add(mE.g);
// ---------- 5: pozvanie ----------
const F=sien({R0:7}),kF=kam(),mF=maskot(.95),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.5:-1.5,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});for(const x of[-2.5,2.5])kvet(F,x,-2.5,1.5);
film('fakticka',[
{kres:(t,d)=>{suA.z(.2,t,2);suA.h.rotation.y=.25*Math.sin(t*1.3);const u1=os(t,.5,1)*(1-.15*Math.sin(t*4));prA.z(.2,t);prA.h.rotation.set(0,.15*Math.sin(t*2),0);poza(prA,[.3,.25,.3],[mix(.3,1.45,u1),.15,mix(.3,.15,u1)+.1*Math.sin(t*5)]);
 obz.z(-.7,t,1);obz.h.rotation.set(.1,-.35+.15*Math.sin(t*1.6),0);poza(obz,[.25,.1,.4],[.25,.1,.4]);obh.z(.4,t,3);obh.h.rotation.y=-.4+.2*Math.sin(t*2.1);poza(obh,[.3,.3,.6],[.8+.15*Math.sin(t*4),.3,.9]);
 const k=Math.abs(Math.sin(t*3.2));klA.h.rotation.z=-.15-.6*k*os(t,1,1.4);
 mA.z(t);mA.g.position.set(0,.02+.08*Math.abs(Math.sin(t*4)),1.45);mA.g.rotation.y=.3*Math.sin(t*1.5);poza(mA,[.3,.5],[.5,1.6+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kA,[mix(-1,.7,u),4.3,mix(14.4,13.4,u)],[0,1.45,0],-200);return[A,kA]},text:t=>{titul(t+1,['Čo robí','prokurátor?'],440,112);riadok('na súde stojí proti obžalovanému',64,690,46,'#ffd76a',700,os(t,2.1,2.4));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const i=Math.min(5,Math.floor(t/.55));fot.forEach((g,j)=>g.scale.setScalar(k0(pruz(t,.05+j*.14,.35))*(j===i?1.1+.03*Math.sin(t*9):1)));nite.forEach((g,j)=>{const k=os(t,.6+j*.25,.95+j*.25);g.visible=k>0;g.scale.y=k0(k*g.userData)});
 const lx=.55+.22*Math.sin(t*1.7),ly=1.58+.08*Math.sin(t*2.6);lupa.position.set(lx,ly,1.05);lupa.rotation.set(-.55,0,.1*Math.sin(t*2));
 prB.z(.1,t);prB.g.rotation.y=.5;prB.h.rotation.set(.22+.05*Math.sin(t*2),.18*Math.sin(t*1.7),0);poza(prB,[.5,.15,.8],[1.15+.1*Math.sin(t*1.7),.2,.35]);
 mB.z(t);mB.g.position.set(1.5,.02+.05*Math.abs(Math.sin(t*4)),1.1);mB.g.rotation.y=-.45;poza(mB,[1.3,.4,.3],[.3,.6+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kB,[mix(1.1,-.8,u),3.4,mix(13.6,12.6,u)],[0,1.75,0],-180);return[B,kB]},text:t=>{titul(t,['Dozerá','na vyšetrovanie'],440,108);riadok('či prebieha podľa zákona',64,692,56,'#7ff0d0',700,os(t,1.3,1.6));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const pr=os(t,0,.9),daj=os(t,.9,1.4),ide=pr<1;const px=mix(-2.4,-1.05,pr);prC.z(.6,t);prC.g.position.set(px,.02+(ide?.07*Math.abs(Math.sin(t*10)):0),.55);prC.g.rotation.y=mix(1,.55,daj);chod(prC,t,ide);const spat=os(t,1.55,2);poza(prC,[mix(1.1,.3,spat),.05,mix(.5,.2,spat)],[mix(1.1,.3,spat),.05,mix(.5,.2,spat)]);
 obza.position.set(mix(px+.45,.12,daj),mix(1.2,1.48,daj)+.2*Math.sin(daj*PI)+(ide?.07*Math.abs(Math.sin(t*10)):0),mix(1.1,.12,daj));obza.rotation.set(0,mix(.25,-.08,daj),mix(-.08,0,daj));
 const dole=Math.sin(clamp((t-1.45)/.55)*PI);peciatka.position.set(1.1,t<1.45||t>2?1.07:1.07+.5*(1-Math.abs(2*clamp((t-1.45)/.55)-1)),.2);prijate.scale.setScalar(k0(pruz(t,1.8,.35)));prijate.rotation.z=-.08+.02*Math.sin(t*4);
 ur.z(t<1.7?.2:1,t,2);ur.g.rotation.y=-.35;ur.h.rotation.y=-.2*os(t,.5,1.2);poza(ur,[.6,.2,.9],t>1.4&&t<2.1?[1.0+.35*dole,.2,.7]:[.6,.2,.9]);
 mC.z(t);mC.g.position.set(1.72,.02+.07*Math.abs(Math.sin(t*5))*os(t,1.8,2.1),1.0);mC.g.rotation.y=-.45;poza(mC,[.3,.6+.4*os(t,1.9,2.2)],[.3,.6+1.4*os(t,1.9,2.2)]);
 const u=t/d;pohlad(kC,[mix(-1,.8,u),3.3,mix(13.6,12.8,u)],[0,1.6,0],-190);return[C,kC]},text:t=>{titul(t,['Podá','obžalobu'],440,116);riadok('keď je dôkazov dosť',64,694,58,'#ffd76a',700,os(t,.6,.9));zdroj(Z)}},
{veta:3,kres:(t,d)=>{suD.z(.1,t,2);suD.h.rotation.y=.12*Math.sin(t*1.4);const f=t<.5?1:((t-.5)%1.2)/1.2,zd=f<.15?1-f/.15:os(f,.25,1);klD.h.rotation.z=mix(.02,-.75,zd);
 uder.material.opacity=f>.13&&f<.3?.9:0;poza(suD,[.7,.25,.8],[1.0,.35,.5+.3*zd]);
 const nak=.13*Math.sin(t*2.1);rameno.rotation.z=nak;misky.forEach((m,i)=>{const d0=i?1:-1;m.position.set(d0*.62*Math.cos(nak),2.3+d0*.62*Math.sin(nak),0)});vaha.rotation.y=.2*Math.sin(t*.9);
 tien.z(0,t);tien.h.rotation.set(-.12,.25+.1*Math.sin(t*1.2),0);poza(tien,[.1,.1],[.1,.1]);
 mD.z(t);mD.g.position.set(.55,.02+.04*Math.abs(Math.sin(t*4)),1.05);mD.g.rotation.y=-.2;poza(mD,[.3,.5],[.5,2.1+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kD,[mix(-.7,.6,u),3.4,mix(14,13,u)],[0,1.65,0],-185);return[D,kD]},text:t=>{titul(t,['O vine','rozhoduje súd'],440,112);riadok('nie prokurátor',64,696,58,'#ffd76a',700,os(t,.8,1.1));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const vpravo=os(t,1.5,2),a=os(t,.7,1.2),b=os(t,2.2,2.7);prE.z(.5,t);prE.g.rotation.y=mix(-.35,.55,vpravo);prE.h.rotation.set(0,mix(-.55,.45,vpravo),0);poza(prE,[.2,.15],[1.05,.15,.55+.1*Math.sin(t*9)*((t>.7&&t<1.2)||(t>2.2&&t<2.7)?1:0)]);
 zozT(a,b);zoz.position.y=1.12+.03*Math.sin(t*3);zoz.rotation.set(-.08,-.1,-.04);urE.z(.5,t,2);urE.h.rotation.y=-.2;poza(urE,[.4,.3,.9],[.4,.3+.3*os(t,2.4,2.9),.9]);
 mE.z(t);mE.g.position.set(1.45,.02+.05*Math.abs(Math.sin(t*4)),.9);mE.g.rotation.y=-.45;poza(mE,[.5,.6],[.3,.5+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kE,[mix(-.6,.6,u),3.2,mix(13.6,13,u)],[0,1.7,0],-185);return[E,kE]},text:t=>{titul(t,['Kontroluje','aj úrady'],440,112);riadok('či sa dodržiava zákon',64,696,56,'#ffd76a',700,os(t,.8,1.1));zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+.1*Math.abs(Math.sin(t*3.6))*(1-.5*os(t,2.5,4));mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.8+.12*Math.sin(t*8),.1]);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.4,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
