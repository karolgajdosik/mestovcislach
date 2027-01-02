import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{sien,obcan,zakonnik,obklad,DR,TD}from'../svet-fakticka.js';
const Z=['Zdroj: Ústava SR, čl. 145 a 146;','zákon č. 385/2000 Z. z., § 5 až 7'],ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t);
const maskot=m=>{const z=zakonnik('ÚSTAVA',{nadpis:'SLOVENSKEJ REPUBLIKY',vn:[40,6],vr:[140,3]});z.g.scale.setScalar(m);return z};
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const podlaha=(s,c)=>{kus(s,new T.BoxGeometry(40,.1,30),mat(c,{roughness:.9}),0,-.05,2).castShadow=false};
const fajka=(g,c=0x1fa860,m=1)=>{const f=new T.Group();kus(f,kv(.08,.2,.04,.02),sv(c),-.08,-.04,0,0,0,.75);kus(f,kv(.08,.34,.04,.02),sv(c),.06,.03,0,0,0,-.65);f.scale.setScalar(m);g.add(f);return f};
const kvet=(s,x,z,m=1,y=0)=>{const g=new T.Group();kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<9;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.52+.3*R(i),.17*Math.sin(a),0,0,0,[1,1.4,1])}g.position.set(x,y,z);g.scale.setScalar(m);s.add(g)};
const FARBY=[0x2757c4,0x7c2f3c,0x2f7a5a,0xc48e1f,0x55628c];
const chod=(p,t,ide,r=10)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?.55*Math.sin(t*r+i*PI):0);
const plast=(p,y=-.55)=>kus(p.te,new T.LatheGeometry([[0,.575],[.15,.56],[.24,.47],[.265,.3],[.3,.02],[.37,y],[0,y+.02]].reverse().map(q=>new T.Vector2(...q)),32),mat(0x17161f,{roughness:.85,side:T.DoubleSide}),0,0,0,0,0,0,[1,1,.85]);
const stuhy=te=>{for(const s of[-1,1])kus(te,kv(.085,.56,.03,.012),lesk(0xb81f35),s*.095,.2,.235,-.12,0,s*.09);kus(te,kv(.11,.2,.03,.012),mat(0xffffff),0,.48,.205,-.3)};
// ---------- 1: cesta a schody k súdu ----------
const A=svet({R0:10,n:['#24348a','#8a6ac0','#ffb27a'],hm:0xe0a890,si:2.8,sl:[-6,9,8]}),kA=kam();
kus(A,new T.BoxGeometry(1.9,.06,7),mat(0xb9a896,{roughness:.9}),0,.03,3.2).castShadow=false;for(let i=0;i<9;i++)kus(A,kv(.14,.02,.4,.005),mat(0xfff4d8),0,.07,.4+i*.7);
const NS=8;for(let i=0;i<NS;i++){const h=.2*(i+1);kus(A,kv(3.3,h,.5,.02),mat(i%2?0xe8dcc0:0xd9ccb0),0,h/2,-.2-i*.5);kus(A,kv(1.3,.03,.5,.01),mat(0xb81f35),0,h+.012,-.2-i*.5)}
for(const x of[-1.8,1.8])for(let i=0;i<NS;i+=2){const h=.2*(i+1);kus(A,va(.05,.05,.7,10),ZL(),x,h+.35,-.2-i*.5);kus(A,gu(.1),ZL(),x,h+.75,-.2-i*.5)}
{const P=new T.Group(),b=mat(0xf6eedc),tm=mat(0xd9ccb0);P.position.set(0,1.6,-5);A.add(P);kus(P,kv(6,1.6,2.2,.04),mat(0xc9b89a),0,-.8,-.2);kus(P,kv(5.2,2.2,.9,.05),b,0,1.1,-.6);for(const x of[-2,-.7,.7,2])kus(P,va(.16,.19,2.2,24),b,x,1.1,.2),kus(P,kv(.46,.14,.46,.02),ZL(),x,2.22,.2);kus(P,kv(1,1.5,.08,.03),mat(TD),0,.75,-.12);for(const x of[-1.35,1.35])kus(P,kv(.5,.8,.05,.02),sv(0xffd98a),x,1.2,-.13);
 kus(P,kv(5.4,.5,1.6,.04),b,0,2.55,-.2);napis(P,'SÚD',0,2.56,.62,1.6,{v:130,f:'#7c2f3c',pomer:3.6});const s=new T.Shape([new T.Vector2(-2.8,0),new T.Vector2(2.8,0),new T.Vector2(0,1)]);kus(P,new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),tm,0,2.8,-.75);kus(P,gu(.18),ZL(),0,3.95,0)}
for(const[x,z,m,i]of[[-3.4,-1.5,1.2,1],[3.5,-2,1.3,2],[-4.3,-4.5,1.4,3],[4.4,-4.8,1.3,4]])strom(A,x,z,m,i);for(const x of[-2.25,2.25]){lampa(A,x,.4,x<0?0:PI);for(let i=0;i<3;i++)kvet(A,x*.95,1.4+i*.9,.6)}
const TA=new T.Group();{const m=mat(0x17161f,{roughness:.8,side:T.DoubleSide});kus(TA,va(.22,.26,.06,24),ZL(),0,.03,0);kus(TA,va(.03,.03,1.4,10),ZL(),0,.73,0);kus(TA,new T.LatheGeometry([[0,.62],[.1,.61],[.3,.5],[.27,.2],[.4,-.55],[0,-.53]].reverse().map(q=>new T.Vector2(...q)),32),m,0,.95,0,0,0,0,[1,1,.7]);for(const s of[-1,1])kus(TA,ka(.08,.6),m,s*.34,1.2,0,0,0,s*.25);const st=new T.Group();st.position.y=.95;stuhy(st);TA.add(st);kus(TA,va(.14,.17,.14,24),m,0,1.68,0);kus(TA,kv(.4,.03,.4,.008),m,0,1.77,0,0,PI/5,0)}
TA.position.set(.8,.8,-1.7);A.add(TA);const zT=svit(A,0xffe6a8,.8,2,-1.9,3,.45);
const zia=clovek({tr:0x2f78e0,no:0x2b3550,vl:0x4a2c1b,typ:'strapate'});A.add(zia.g);kus(zia.te,kv(.34,.44,.18,.07),lesk(0xff7a45),0,.28,-.27);
const hvA=[...Array(5)].map(()=>svit(A,0xffe870,0,0,0,.3,.9));
const mA=maskot(.56);A.add(mA.g);
// ---------- 2: univerzita ----------
const B=izba({bg:['#06302f','#0f5a58','#2a8a78'],kon:0xffe0a0,R0:8,si:2.5}),kB=kam();podlaha(B,0x8a5a3a);kus(B,kv(16,9,.3,.02),mat(0x1d5a5e,{roughness:.95}),0,4.5,-3);
const tab=new T.Group();tab.position.set(-.55,3.05,-2.75);B.add(tab);kus(tab,kv(3.3,2,.12,.03),mat(0x8b5a2b));platno(tab,3.1,1.8,620,360,q=>{q.fillStyle='#173f32';q.fillRect(0,0,620,360);pis(q,'PRÁVNICKÁ',310,70,66,'#f4f8ee');pis(q,'FAKULTA',310,142,66,'#f4f8ee');pis(q,'§ § §',310,232,70,'#ffd76a');q.strokeStyle='#ffffff90';q.lineWidth=5;for(let i=0;i<2;i++){q.beginPath();q.moveTo(80,296+i*26);q.lineTo(540-i*140,296+i*26);q.stroke()}},0,0,.07);
const kal=new T.Group();kal.position.set(1.6,3.05,-2.6);B.add(kal);kus(kal,kv(1.2,1.5,.1,.04),mat(0xfffdf4));kus(kal,kv(1.2,.36,.12,.03),lesk(0xc8102e),0,.58,.02);napis(kal,'ASPOŇ',0,.58,.09,1.1,{v:110,f:'#fff',pomer:4});napis(kal,'30',0,.03,.06,1.15,{v:280,f:'#141c44',pomer:1.7});napis(kal,'rokov',0,-.5,.06,1,{v:110,f:'#141c44',pomer:4});for(const x of[-.35,.35])kus(kal,new T.TorusGeometry(.09,.022,8,20),lesk(0xb9c3d0),x,.77,.03,0,PI/2);
kus(B,kv(4.6,.14,1.5,.04),mat(DR,{roughness:.4}),0,.95,.1);for(const x of[-2.1,2.1])for(const z of[-.45,.65])kus(B,kv(.15,.95,.15,.03),mat(TD),x,.47,z);
const knP=[0,1,2,3,4].map(i=>{const g=new T.Group();kus(g,kv(1.1,.2,.7,.03),mat(FARBY[i%5]));kus(g,kv(1.02,.14,.02,.005),mat(0xf6efdc),.04,0,.345);napis(g,'PRÁVO',-.06,0,.362,.72,{v:100,f:'#ffd76a',pomer:4.2});g.position.set(-1.35+(R(i)-.5)*.12,1.12+i*.205,.3);g.rotation.y=(R(i+4)-.5)*.22;B.add(g);return g});
const stu=clovek({tr:0x8a6bd1,no:0x2f4a7a,vl:0x7a3a1c,typ:'dlhe'});stu.g.position.set(.1,0,-.55);stu.g.scale.setScalar(1.12);B.add(stu.g);
const ot=new T.Group();for(const d of[-1,1]){const p=new T.Group();kus(p,kv(.42,.03,.55,.008),lesk(0x2757c4),d*.21,0,0);kus(p,kv(.39,.03,.51,.008),mat(0xfffdf4),d*.205,.025,0);for(let i=0;i<5;i++)kus(p,kv(.28,.008,.022,.003),mat(0x9aa6c4),d*.2,.043,-.16+i*.08);p.rotation.z=d*.14;ot.add(p)}ot.position.set(.1,1.06,.45);B.add(ot);
{const c=new T.Group();kus(c,va(.34,.34,.26,32),mat(0xf2a0b4),0,.14,0);kus(c,va(.35,.35,.06,32),mat(0xfffdf4),0,.29,0);for(let i=0;i<10;i++)kus(c,gu(.04,8),mat(0xc8102e),.26*Math.cos(i*.63),.34,.26*Math.sin(i*.63));c.position.set(1.55,1.02,.2);B.add(c)}
const plam=[];for(const x of[-.09,.09]){kus(B,va(.02,.02,.2,8),mat(0x8ab4ff),1.55+x,1.45,.2);plam.push(svit(B,0xffb040,1.55+x,1.6,.22,.3,.95))}
const ciap=new T.Group();kus(ciap,va(.19,.21,.14,24),mat(0x17161f),0,0,0);kus(ciap,kv(.55,.04,.55,.01),mat(0x17161f),0,.09,0,0,PI/5,0);kus(ciap,va(.012,.012,.28,8),ZL(),.23,-.02,.1);kus(ciap,gu(.04),ZL(),.23,-.17,.1);B.add(ciap);
kvet(B,-2.7,-2,1.9);kvet(B,2.8,-1.9,1.6);
const mB=maskot(.55);B.add(mB.g);
// ---------- 3: skúška pred komisiou a výber ----------
const C=izba({bg:['#1a1040','#3a2a7a','#6a58b0'],kon:0x86a8ff,R0:9,si:2.5}),kC=kam();podlaha(C,0x34346a);kus(C,kv(30,10,.3,.02),mat(0x34286a,{roughness:.95}),4,5,-3.4);for(let i=-4;i<=12;i++)kus(C,kv(.12,7,.08,.02),ZL(),i*1.3+.65,3.5,-3.2);
const KM=[0,1,2].map(i=>{const p=obcan([2,6,4][i]);p.g.position.set((i-1)*1.25,.62,-1.3);p.g.scale.setScalar(.82);C.add(p.g);kus(C,kv(.75,1.1,.1,.04),mat(0x7c2f3c),(i-1)*1.25,1.5,-1.75);return p});if(KM.length!==3)throw new Error('komisia nemá 3 ľudí');
kus(C,kv(4,.12,1,.04),mat(DR,{roughness:.4}),0,1.2,-.6);kus(C,kv(3.8,1.1,.1,.03),mat(TD),0,.6,-.16);const cK=new T.Group();napis(cK,'SKÚŠOBNÁ KOMISIA',0,0,0,2.7,{v:68,f:'#141c44',bg:'#f0bf45',pomer:6.4});cK.position.set(0,.7,-.09);C.add(cK);
for(const x of[-1.2,0,1.2]){kus(C,kv(.45,.02,.55,.006),mat(0xfffdf4),x,1.27,-.5,0,x*.1,0);kus(C,va(.09,.08,.2,16),new T.MeshPhysicalMaterial({color:0xbfe6ff,roughness:.05,transparent:true,opacity:.5}),x+.4,1.36,-.6)}
const kand=clovek({tr:0x2f9a6a,no:0x2b3550,vl:0x4a2c1b,typ:'kratke'});kand.g.position.set(-1.6,0,.9);kand.g.scale.setScalar(1);C.add(kand.g);
const bub=new T.Group();napis(bub,'§ ?',0,0,0,1.15,{v:120,f:'#141c44',bg:'#ffffff',pomer:2.2});C.add(bub);
const XR=7,RK=[0,1,2,3,4].map(i=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:0x2a2f55,roughness:.55,emissive:0xf0bf45,emissiveIntensity:0});kus(g,new T.LatheGeometry([[0,0],[.3,.02],[.25,.5],[.32,.95],[.26,1.2],[.09,1.3],[0,1.31]].map(q=>new T.Vector2(...q)),32),m,0,0,0,0,0,0,[1,1,.75]);kus(g,gu(.27),m,0,1.57,0);kus(g,va(.42,.46,.14,32),lesk(0x55628c),0,-.07,0);g.position.set(XR+(i-2)*.9,.45,0);C.add(g);return{g,m}});
kus(C,kv(4.9,.36,1.2,.05),mat(TD),XR,.18,0);const zK=svit(C,0xffe6a8,XR,2,-.4,3.6,0),luc=kus(C,new T.ConeGeometry(.85,3.4,32,1,true),new T.MeshBasicMaterial({color:0xffe6a8,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),XR,3,0);luc.castShadow=false;
const vf=new T.Group();napis(vf,'VÝBEROVÉ KONANIE',0,0,0,3.4,{v:68,f:'#fff',bg:'#2757c4',pomer:6.4});vf.position.set(XR,3.35,-1);C.add(vf);
for(const x of[-3,3,XR-3.2,XR+3.2])kvet(C,x,-2.4,1.8);
const mC=maskot(.54);C.add(mC.g);
// ---------- 4: Súdna rada navrhne, prezident vymenuje ----------
const D=sien({R0:8}),kD=kam();for(const x of[-3.1,3.1]){kus(D,va(.2,.24,6,24),mat(0xf4efe2),x,3,-3.7);kus(D,kv(.65,.2,.5,.04),ZL(),x,6,-3.7)}
const za=clovek({tr:0x17161f,no:0x101018,vl:0xc9ccd2,typ:'sedive',ok:true});plast(za);stuhy(za.te);za.g.position.set(-1.6,0,-.05);za.g.scale.setScalar(1.08);za.g.rotation.y=.45;D.add(za.g);
const cR=new T.Group();kus(cR,kv(1.65,.42,.1,.05),lesk(0x7c2f3c));napis(cR,'SÚDNA RADA',0,0,.06,1.55,{v:80,f:'#ffd76a',pomer:4.8});cR.position.set(-1.25,2.95,-.3);D.add(cR);
const NP=new T.Group();{const m=mat(0x8d9ac8,{roughness:.55});kus(NP,new T.LatheGeometry([[0,0],[.34,.02],[.3,.5],[.36,1.05],[.3,1.3],[.1,1.42],[0,1.43]].map(q=>new T.Vector2(...q)),36),m,0,0,0,0,0,0,[1,1,.75]);kus(NP,gu(.3),m,0,1.72,0,0,0,0,[1,1.1,1]);kus(NP,ka(.08,.55),m,-.42,.93,0,0,0,-.18)}NP.position.set(1.25,.05,-.6);NP.scale.setScalar(1.18);D.add(NP);
const rukaN=new T.Group();kus(rukaN,ka(.085,.55),mat(0x8d9ac8),0,0,0);D.add(rukaN);
kus(D,kv(2,.12,1.05,.04),mat(DR,{roughness:.4}),.95,1.05,.25);kus(D,kv(1.8,1,.12,.03),mat(TD),.95,.5,.7);const cP=new T.Group();napis(cP,'PREZIDENT',0,0,0,1.55,{v:84,f:'#141c44',bg:'#f0bf45',pomer:4.6});cP.position.set(.95,.62,.77);D.add(cP);
const DOK=new T.Group();kus(DOK,kv(.66,.86,.03,.01),mat(0xfffdf4));platno(DOK,.62,.82,310,410,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,310,410);q.fillStyle='#7c2f3c';q.fillRect(0,0,310,100);pis(q,'NÁVRH',155,54,64,'#fff');pis(q,'na sudcu',155,142,40,'#141c44');q.fillStyle='#b8c4dc';for(let i=0;i<4;i++)q.fillRect(32,190+i*36,i===3?140:246,12);q.strokeStyle='#55628c';q.lineWidth=4;q.beginPath();q.moveTo(120,370);q.lineTo(280,370);q.stroke()},0,0,.02);D.add(DOK);
const podpis=new T.Group();{const k=[[0,0],[.06,.07],[.09,-.02],[.15,.05],[.2,-.03],[.27,.03],[.34,0]].map(([x,y])=>new T.Vector3(x,y,0));const e=kus(podpis,new T.TubeGeometry(new T.CatmullRomCurve3(k),60,.012,8),sv(0x2757c4));e.castShadow=false}D.add(podpis);
const pero=new T.Group();kus(pero,va(.035,.035,.45,12),lesk(0x141c44),0,.25,0);kus(pero,new T.ConeGeometry(.035,.09,12),ZL(),0,-.02,0,PI);D.add(pero);
const ozn=new T.Group();kus(ozn,va(.36,.36,.08,32),lesk(0x2fae6a),0,0,0,PI/2);fajka(ozn,0xffffff,1.3).position.z=.07;ozn.position.set(1.62,2.78,.2);D.add(ozn);
const mD=maskot(.5);D.add(mD.g);
// ---------- 5: sudkyňa, kalendár, hodiny, vek 67 ----------
const E=izba({bg:['#2a0f22','#5a2048','#8c3a68'],kon:0xffb080,R0:8,si:2.6,hem:[0xffe8d0,0x4a2a2a]}),kE=kam();podlaha(E,0x5a3440);obklad(E,-3);
const su=clovek({tr:0x17161f,no:0x101018,vl:0x3b2418,typ:'dlhe'});plast(su);stuhy(su.te);su.g.position.set(0,.72,-.55);su.g.scale.setScalar(1.12);E.add(su.g);kus(E,kv(.9,1.7,.14,.08),mat(0x7c2f3c),0,1.9,-1.05);kus(E,gu(.12),ZL(),0,2.8,-1.05);
kus(E,kv(3.7,1.45,.85,.05),mat(DR,{roughness:.45}),0,.73,.15);kus(E,kv(3.9,.13,1.05,.04),mat(TD),0,1.5,.15);for(const x of[-1.1,0,1.1]){kus(E,kv(.85,.85,.06,.03),mat(0x9a6a45),x,.7,.6);kus(E,new T.TorusGeometry(.22,.02,8,32),ZL(),x,.7,.64)}
const klad=new T.Group();kus(klad,va(.13,.13,.42,20),mat(TD),0,0,0,0,0,PI/2);for(const x of[-.2,.2])kus(klad,va(.14,.14,.05,20),ZL(),x,0,0,0,0,PI/2);kus(klad,va(.035,.04,.55,10),mat(DR),0,0,.3,PI/2);klad.position.set(.95,1.75,.35);E.add(klad);kus(E,va(.22,.24,.08,24),mat(TD),.95,1.6,.3);
{const g=new T.Group();for(let i=0;i<3;i++)kus(g,kv(.66,.14,.46,.03),mat(FARBY[i]),(R(i)-.5)*.08,.07+i*.145,0);g.position.set(-1.25,1.57,.2);E.add(g)}
const kl=new T.Group();kl.position.set(-1.42,3.1,-1);E.add(kl);kus(kl,kv(1.05,1.2,.08,.04),mat(0xfffdf4));kus(kl,kv(1.05,.3,.1,.03),lesk(0xc8102e),0,.45,.01);for(const x of[-.3,.3])kus(kl,new T.TorusGeometry(.08,.02,8,20),lesk(0xb9c3d0),x,.62,.02,0,PI/2);for(let r=0;r<4;r++)for(let i=0;i<5;i++)kus(kl,kv(.13,.11,.02,.01),mat(0x9aa6c4),-.36+i*.18,.14-r*.19,.045);
const strany=[...Array(4)].map(()=>{const g=new T.Group();kus(g,kv(.95,.82,.012,.004),mat(0xfffdf4),0,-.41,0);for(let r=0;r<4;r++)for(let i=0;i<5;i++)kus(g,kv(.11,.095,.008,.003),mat(0x55628c),-.34+i*.17,-.15-r*.18,.012);kl.add(g);return g});
const hod=new T.Group();hod.position.set(1.42,3.1,-1);E.add(hod);kus(hod,va(.62,.62,.12,48),mat(0xfffdf4),0,0,0,PI/2);kus(hod,new T.TorusGeometry(.62,.07,12,48),ZL(),0,0,.06);for(let i=0;i<12;i++){const a=i/12*2*PI;kus(hod,kv(.035,.09,.02,.006),mat(0x20283a),Math.sin(a)*.47,Math.cos(a)*.47,.07,0,0,-a)}const RC=[[.3,.07],[.44,.045]].map(([d,w])=>{const p=new T.Group();kus(p,kv(w,d,.03,.01),mat(0x20283a),0,d/2,0);p.position.z=.09;hod.add(p);return p});kus(hod,gu(.06),ZL(),0,0,.11);
const nek=new T.Group();napis(nek,'67',0,0,0,1.5,{v:210,f:'#ffd23e',bg:'#2a0f22',pomer:2.2});const zN=svit(nek,0xffd76a,0,0,-.1,2.8,.4);nek.position.set(0,3.5,-.8);E.add(nek);
kvet(E,-2.6,-1.6,2);kvet(E,2.6,-1.6,2);
const mE=maskot(.52);E.add(mE.g);
// ---------- 6: pozvanie ----------
const F=sien({R0:7}),kF=kam(),mF=maskot(.95),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.5:-1.5,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});for(const x of[-2.7,2.7])kvet(F,x,-2.5,1.5);
film('fakticka',[
{kres:(t,d)=>{const pr=os(t,0,3.2);zia.z(t<2?0:1,t);zia.g.position.set(-.55,.06,mix(1.7,.45,pr));zia.g.rotation.y=PI-.12+mix(0,-.9,os(t,3,3.5))+.06*Math.sin(t*2);chod(zia,t,pr<1,9);zia.h.rotation.x=-.2*os(t,.8,1.6);poza(zia,[pr<1?.4*Math.sin(t*9):.2,.2],[pr<1?-.4*Math.sin(t*9):mix(.2,2.2,os(t,3.2,3.7)),.2,.2]);
 TA.rotation.y=-.25+.3*Math.sin(t*1.2);zT.material.opacity=.4+.15*Math.sin(t*3);hvA.forEach((s,i)=>s.position.set(.8+.6*Math.cos(t*1.3+i*1.26),2+.5*Math.sin(t*1.7+i*2),-1.4));
 mA.z(t);mA.g.position.set(1.4,.06+.07*Math.abs(Math.sin(t*4)),.9);mA.g.rotation.y=-.5;poza(mA,[1.5,.4,.3],[.3,.6]);
 const u=t/d;pohlad(kA,[mix(-1.2,.8,u),mix(3.6,4.2,u),mix(17,15.4,u)],[0,2.25,-1.4],-200);return[A,kA]},text:t=>{titul(t+1,['Ako sa stať','sudcom?'],440,112);riadok('priprav sa na dlhú cestu',64,676,56,'#ffd76a',700,os(t,1.8,2.1));zdroj(Z)}},
{veta:1,kres:(t,d)=>{knP.forEach((g,i)=>{const k=pruz(t,-.2+i*.16,.4);g.visible=k>0;g.position.y=1.12+i*.205+(1-k)*1.2});stu.z(1,t,1);stu.h.rotation.set(.18-.3*os(t,2,2.4),.15*Math.sin(t*1.4),0);const h=os(t,2.2,2.7);poza(stu,[.7,.15,.9],[mix(.7,.3,h),mix(.15,2.4,h),mix(.9,.2,h)]);
 kal.scale.setScalar(k0(pruz(t,1.2,.45))*(1+.05*Math.sin(t*6)*os(t,1.6,2)));kal.rotation.z=.05*Math.sin(t*2);plam.forEach((p,i)=>p.scale.setScalar(.3+.07*Math.sin(t*13+i*2)));
 const c=os(t,2.3,3);ciap.visible=t>2.3;ciap.position.set(.1+.2*Math.sin(c*PI),mix(4.4,2.3,c),-.55);ciap.rotation.z=(1-c)*4+.1;
 mB.z(t);mB.g.position.set(1.35,1.02+.04*Math.abs(Math.sin(t*4)),.6);mB.g.position.set(1.7,0,1.45);mB.g.rotation.y=-.5;poza(mB,[1.2,.4,.3],[.3,.6+.2*Math.sin(t*5)]);
 const u=t/d;pohlad(kB,[mix(1,-.9,u),mix(3.6,3.3,u),mix(14,13,u)],[0,2,0],-190);return[B,kB]},text:t=>{titul(t,['Právo','a 30 rokov'],440,112);riadok('potrebuješ oboje',64,672,60,'#ffd76a',700,os(t,1.4,1.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const p=os(t,d*.46,d*.64),x=XR*p;KM.forEach((c,i)=>{c.z(t<1.5?0:1,t,i);c.h.rotation.set(.1+.07*Math.sin(t*3+i*2),-(i-1)*.25,0);poza(c,[.6,.15,.9],i===1?[1.1,.25,.6+.3*Math.sin(t*6)]:[.6,.15,.9])});
 kand.z(1,t,4);kand.g.rotation.y=PI-.65+.06*Math.sin(t*2);poza(kand,[.3+.25*Math.sin(t*4),.3,.7],[.3-.25*Math.sin(t*4),.3,.7]);bub.position.set(.2,2.95,-.9);bub.scale.setScalar(k0(pruz(t,.3,.35))*(1+.05*Math.sin(t*5)));
 const a=d*.66,k=os(t,a,a+.4);RK.forEach((r,i)=>{const j=i===2;r.g.position.y=.45+(j?.3*k:0)+.04*Math.sin(t*3+i)*(1-k*(j?0:1));r.m.emissiveIntensity=j?.85*k:0;r.m.color.set(0x2a2f55).lerp(new T.Color(j?0xf0bf45:0x20243f),k)});zK.material.opacity=.45*k;luc.material.opacity=.13*k;vf.scale.setScalar(k0(pruz(t,d*.5,.4)));
 mC.z(t);mC.g.position.set(mix(1.45,XR+1.8,p),.05+.3*Math.abs(Math.sin(t*9))*(p>0&&p<1?1:.2),1.7);mC.g.rotation.y=-.45;poza(mC,[.3,.6],[1.3,.5,.4]);
 const u=t/d;pohlad(kC,[x+mix(.9,-.9,u),mix(4,3.7,u),14.4],[x,1.85,0],-135);return[C,kC]},text:(t,d)=>{titul(t,['Skúška','a výber'],440,112);if(t<d*.55)riadok('justičná skúška',64,672,62,'#ffd76a',700,os(t,.5,.8));zdroj(Z)}},
{veta:3,kres:(tt,d)=>{const t=tt*1.45,daj=os(t,.4,1.2),pod=os(t,1.7,2.6),hot=t>2.7;za.z(1,t,2);za.h.rotation.y=.2*os(t,0,.5);poza(za,[.15,.2],[mix(1.3,.3,os(t,1.3,1.8)),.15,.25]);
 DOK.position.set(mix(-.95,.75,daj),mix(1.55,1.62,daj)+.5*Math.sin(daj*PI),mix(.55,.5,daj));DOK.rotation.set(mix(0,-.45,daj),mix(.4,0,daj),.03*Math.sin(t*3)*(1-daj));
 D.updateMatrixWorld(true);podpis.visible=pod>0;const P0=DOK.localToWorld(new T.Vector3(-.13,-.27,.05));podpis.position.copy(P0);podpis.quaternion.copy(DOK.quaternion);podpis.scale.set(k0(pod),1,1);
 const hr=new T.Vector3(P0.x+.34*pod,P0.y+.03*Math.sin(t*25)*(pod>0&&pod<1?1:0),P0.z+.05),vystr=os(t,1.3,1.7);pero.visible=t>1.3&&t<3.1;pero.position.copy(hr);pero.rotation.z=-.55;
 const rameno=new T.Vector3(.8,1.55,-.45),kon=hr.clone().add(new T.Vector3(.22,.18,0)),str=rameno.clone().lerp(kon,k0(vystr));rukaN.visible=t>1.3&&t<3.3;rukaN.position.copy(rameno).add(str).multiplyScalar(.5);const sm=str.clone().sub(rameno);rukaN.scale.y=k0(sm.length()/.72);rukaN.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),sm.normalize());
 NP.rotation.y=-.15+.05*Math.sin(t*1.5);NP.position.y=.05+.015*Math.sin(t*2.2);ozn.visible=hot;ozn.scale.setScalar(k0(pruz(t,2.7,.35)));ozn.rotation.y=.3*Math.sin(t*3);cR.position.y=2.95+.04*Math.sin(t*2);
 mD.z(t);mD.g.position.set(-.35,.05+(hot?.2*Math.abs(Math.sin((t-2.7)*6)):0),1.55);mD.g.rotation.y=.15;poza(mD,hot?[.3,2+.3*Math.sin(t*8),.3]:[.3,.6],[.4,.6]);
 const u=tt/d;pohlad(kD,[mix(-1.2,1,u),mix(3.6,3.3,u),mix(14.4,13.4,u)],[0,1.85,0],-130);return[D,kD]},text:t=>{titul(t,['Vymenuje ho','prezident'],440,108);riadok('na návrh Súdnej rady',64,668,58,'#ffd76a',700,os(t,.3,.6));zdroj(Z)}},
{veta:4,kres:(t,d)=>{su.z(.8,t,3);su.h.rotation.set(.06*Math.sin(t*1.7),.2*Math.sin(t*1.1),0);const tuk=Math.max(0,Math.sin(t*4.2))**6;poza(su,[.8,.15,.8],[mix(1.15,.85,tuk),.3,.7]);klad.rotation.x=mix(-.5,.05,tuk);klad.position.y=mix(1.95,1.72,tuk);
 strany.forEach((g,i)=>{const u=(t*.85+i/4)%1;g.position.set(u>.45?(u-.45)*.5:0,.27-Math.max(0,u-.45)*1.7,.07+.1*Math.sin(Math.min(1,u/.45)*PI/2)-i*.001+(u<.45?u*.05:.05));g.rotation.set(-Math.min(u,.45)*2.2,0,u>.45?-(u-.45)*1.4:0);g.visible=u<.92});
 RC[0].rotation.z=-t*.7;RC[1].rotation.z=-t*5;nek.scale.setScalar(k0(pruz(t,.2,.45)));nek.rotation.y=.25*Math.sin(t*1.4);zN.material.opacity=.35+.1*Math.sin(t*3);
 mE.z(t);mE.g.position.set(1.55,.05+.05*Math.abs(Math.sin(t*4)),1.45);mE.g.rotation.y=-.45;poza(mE,[1.1,.5,.3],[.3,.7+.2*Math.sin(t*4)]);
 const u=t/d;pohlad(kE,[mix(-1,1,u),mix(3.5,3.2,u),mix(14.6,13.6,u)],[0,2.2,0],-135);return[E,kE]},text:t=>{titul(t,['Najviac','do 67 rokov'],440,108);riadok('potom funkcia zaniká',64,668,56,'#ffd76a',700,os(t,.8,1.1));zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+.1*Math.abs(Math.sin(t*3.6))*(1-.5*os(t,2.5,4));mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.75+.18*Math.sin(t*8),.1]);mF.ru[1].a.scale.setScalar(1.4);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.4,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
