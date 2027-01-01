import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,dom,strom,smrek,trava,chodnik,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film,kresli}from'stavebnica';
import{mapa,bod,stitok,OBCE}from'../svet-svetielka.js';
import{stoObci,domcek}from'../svet-mesto.js';
const S=await(await fetch('/s/mapa/studne.json')).json(),VL=new Set(S.vlastny_zdroj);if(VL.size!==635)throw new Error('obcí je '+VL.size);
const Z='Zdroj: ŠÚ SR, sčítanie 2021, vlastný výpočet',ZL='#ffd23e',MO='#7fd4ff',SI=0x35a8ff,JA=0xffb52e;
const voda=new T.MeshStandardMaterial({color:0x2f9cf0,roughness:.12,envMapIntensity:1.2,emissive:0x0a3a70,emissiveIntensity:.5}),ch=lesk(0xd5dde8);
const priehl=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.06,envMapIntensity:1.4,depthWrite:false,side:T.DoubleSide});
/** Prúd vody z y0 do y1; f(t, y1) ho hýbe a skracuje podľa hladiny. */
const prud=(g,x,y0,z,r)=>{const e=kus(g,va(r,r*1.15,1,14),voda,x,y0,z),k=[...Array(12)].map(()=>kus(g,gu(r*.5,8),sv(0xbfe8ff),x,y0,z));e.castShadow=false;return(t,y1,zap=1)=>{e.visible=zap>.01;e.scale.set((1+.1*Math.sin(t*23))*zap,y0-y1,(1+.1*Math.cos(t*19))*zap);e.position.y=(y0+y1)/2;k.forEach((o,i)=>{const f=(t*1.9+R(i))%1,a=i*2.4;o.visible=zap>.5;o.position.set(x+Math.cos(a)*f*r*3,y1+Math.sin(f*PI)*r*3,z+Math.sin(a)*f*r*3);o.scale.setScalar(1-f*.7)})}};
// ========== kuchyňa (začiatok aj koniec) ==========
const s0=(()=>{const s=izba({bg:['#2a2450','#7a4a78','#d88a68'],R0:8,sl:[-4,8,8],kon:0x8ac0ff,am:.45,hi:.7});
 const ob=kan(256,256,q=>{q.fillStyle='#fff6e6';q.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=-1;x<3;x++){q.fillStyle=['#f2c27a','#f6cf90','#eeb868'][Math.floor(R(x+y*5+9)*3)];q.beginPath();q.roundRect(x*128+(y%2)*64+4,y*64+4,120,56,8);q.fill()}});ob.wrapS=ob.wrapT=T.RepeatWrapping;ob.repeat.set(5,4);
 kus(s,kv(14,9,.2,.02),mat(0x2f7f88,{roughness:.95}),0,4.5,-1.7);kus(s,kv(14,1.75,.06,.01),new T.MeshStandardMaterial({map:ob,roughness:.35,envMapIntensity:.5}),0,2.35,-1.58);
 for(let i=-9;i<10;i++)kus(s,kv(.74,.2,8,.02),mat(i%2?0xa8744a:0x96653f),i*.76,-.1,1);
 okno(s,0,4.25,-1.56,0,1.2);
 // linka, drez
 const sk=mat(0xd9583a,{roughness:.55}),dv=mat(0xe8704c,{roughness:.5});kus(s,kv(9,1.35,1.35,.04),sk,0,.72,-.9);kus(s,kv(9.1,.14,1.5,.04),lesk(0xfbf3e4),0,1.46,-.86);kus(s,kv(9,.14,1.25,.02),mat(0x3a2430),0,.07,-.9);
 for(let i=0;i<7;i++){const x=-3.9+i*1.3;kus(s,kv(1.18,1.08,.06,.03),dv,x,.76,-.2);kus(s,kv(.4,.06,.07,.02),lesk(0xf0bf45),x,1.14,-.14)}
 kus(s,kv(1.9,.06,1.05,.03),ch,1.05,1.53,-.82);kus(s,kv(1.66,.05,.85,.02),mat(0x8b98a8,{roughness:.3}),1.05,1.555,-.82);
 // kohútik s oblúkom
 const X=1.05;kus(s,va(.13,.15,.16,20),ch,X,1.62,-1.28);kus(s,va(.075,.085,1.15,18),ch,X,2.2,-1.28);kus(s,new T.TorusGeometry(.3,.075,14,30,PI),ch,X,2.77,-.98,0,PI/2,0);kus(s,va(.075,.075,.22,18),ch,X,2.68,-.68);kus(s,va(.1,.095,.1,18),ch,X,2.56,-.68);kus(s,va(.045,.045,.28,10),ch,X+.2,1.8,-1.28,0,0,PI/2);const pk=kus(s,ka(.045,.16),lesk(0xe8433f),X+.36,1.87,-1.28);
 const tec=prud(s,X,2.52,-.68,.055);
 // pohár
 const poh=new T.Group();s.add(poh);const st=kus(poh,new T.CylinderGeometry(.25,.2,.62,32,1,true),priehl(0xe4f6ff,.3),0,.31,0);st.castShadow=false;st.renderOrder=3;kus(poh,va(.2,.2,.04,32),priehl(0xe4f6ff,.6),0,.02,0);const okr=kus(poh,new T.TorusGeometry(.25,.014,8,36),sv(0xf2fbff),0,.62,0,PI/2);okr.castShadow=false;
 const vo=kus(poh,new T.CylinderGeometry(.225,.185,1,32),voda,0,.3,0),hl=kus(poh,va(.222,.222,.012,32),sv(0x9fe0ff),0,.5,0);vo.castShadow=hl.castShadow=false;
 const napln=h=>{h=Math.max(.02,h);vo.scale.y=h;vo.position.y=.04+h/2;hl.position.y=.045+h;const k=mix(.86,1,h/.55);hl.scale.set(k,1,k)};
 // police, rastlina, misa s ovocím, hrnčeky
 for(const x of[-2.5,2.6]){kus(s,kv(1.8,.1,.45,.03),mat(0x9a6a44),x,3.75,-1.35);for(let i=0;i<3;i++){kus(s,va(.14,.12,.28,18),lesk([0xffc53d,0x3fae8a,0x6fc4ff][(i+(x>0?1:0))%3]),x-.55+i*.5,3.94,-1.35);kus(s,new T.TorusGeometry(.075,.02,8,18),lesk([0xffc53d,0x3fae8a,0x6fc4ff][(i+(x>0?1:0))%3]),x-.38+i*.5,3.94,-1.35)}}
 kus(s,new T.LatheGeometry([[0,0],[.2,.01],[.42,.2],[.45,.24],[.38,.2],[0,.06]].map(p=>new T.Vector2(...p)),32),lesk(0xfffaf0),-2.15,1.54,-.85);[[0xe8433f,-.15,0],[0xffa62b,.14,.05],[0x7fbf3f,0,-.16],[0xffd23e,.02,.16]].forEach(([c,a,b])=>kus(s,gu(.16,18),lesk(c),-2.15+a,1.82,-.85+b));
 {const k=new T.Group();kus(k,va(.2,.15,.3,18),mat(0x3f7fbd),0,.15,0);for(let i=0;i<11;i++){const a=i*2.4;kus(k,ka(.035,.32),mat(i%2?0x3f9f5a:0x6fbf5a),Math.cos(a)*.14,.46+.1*R(i),Math.sin(a)*.14,Math.sin(a)*.5,0,-Math.cos(a)*.5)}k.position.set(2.75,1.53,-1);s.add(k)}
 // maskot na stoličke, aby dočiahol na linku
 const sto=mat(0x9a6a44);kus(s,kv(1.25,.12,.8,.04),sto,-.45,.62,.6);for(const x of[-.5,.5])for(const z of[-.28,.28])kus(s,kv(.11,.6,.11,.03),sto,-.45+x,.3,.6+z);
 const m=maskot();m.g.position.set(-.45,.7,.6);m.g.scale.setScalar(1.3);s.add(m.g);
 const l=[clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a,s:1.3}),clovek({tr:0xffa62b,typ:'strapate',vl:0x2a1c14,s:1.05})];l.forEach((p,i)=>{p.g.position.set(i?1.75:-1.8,0,i?1:.55);p.g.rotation.y=i?-.35:.35;s.add(p.g)});
 return{s,m,tec,poh,napln,l,X,pk}})(),k0=kam(34);
// ========== 1: rez zemou, dom s vlastným zdrojom ==========
const s1=(()=>{const s=svet({sl:[-6,9,10],R0:10,n:['#2a5fb8','#7fb4e4','#ffe0b0'],hm:0xcfd8dc,si:2.7});
 s.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry').forEach(o=>o.position.set(0,-.02,-61.6)); // lúka končí pri reze
 const vrstva=(y,h,c)=>kus(s,new T.BoxGeometry(30,h,4),mat(c,{roughness:1}),0,y-h/2,-3.3);kus(s,kv(30,.22,4.05,.08),mat(0x6fa84f,{roughness:1}),0,0,-3.3);vrstva(-.1,1.1,0x7a5236);vrstva(-1.2,1.5,0x96683f);vrstva(-2.7,1.2,0xb08a58);vrstva(-5.1,3,0x5a5058);
 for(let i=0;i<46;i++){const y=-.4-2.9*R(i);kus(s,gu(.07+.13*R(i+50),10),mat([0xb9a58a,0x8d7f74,0xcbb698][i%3],{roughness:1}),-7+14*R(i+9),y,-1.3,0,0,R(i)*3,[1.4,.8,.5])}
 kus(s,new T.BoxGeometry(30,1.25,4.02),voda,0,-4.48,-3.3).castShadow=false;const vlny=[...Array(16)].map((_,i)=>kus(s,ka(.03,.5),sv(0xaee4ff),0,-4.15-.8*R(i),-1.27,0,0,PI/2));
 for(let i=0;i<60;i++)kus(s,gu(.05+.05*R(i),8),mat(0x3d79b0),-7+14*R(i+70),-4+.1-1*R(i+33),-1.3);
 // dom s otvorenou kuchyňou
 const d=new T.Group();d.position.set(1.15,.1,-2.9);s.add(d);const mu=mat(0xf6d9a0,{roughness:.9});kus(d,kv(4.1,2.9,.16,.03),mat(0x7cc0b8,{roughness:.95}),0,1.45,-1.1);for(const x of[-2.05,2.05])kus(d,kv(.18,2.9,2.5,.03),mu,x,1.45,.1);kus(d,kv(4.2,.16,2.6,.03),mat(0xa8744a),0,.06,.1);kus(d,kv(4.25,.16,2.6,.03),mu,0,2.92,.1);kus(d,hranol(4.2,2.6,1.25),mu,0,3,.1);strecha(d,0xc4472f,4.9,3.3,1.45,2.98);kus(d,kv(.4,1.1,.4,.03),mat(0xa65a42),1.2,4.5,-.3);okno(d,-1.15,1.95,-1,0,.75);svit(d,0xffe0a0,0,2.5,.2,4,.22);
 kus(d,kv(2.3,.82,.7,.04),mat(0xd9583a),.8,.55,-.6);kus(d,kv(2.4,.08,.78,.03),lesk(0xfbf3e4),.8,.99,-.58);for(const x of[.1,.8,1.5]){kus(d,kv(.62,.64,.04,.02),mat(0xe8704c),x,.56,-.23);kus(d,gu(.035,8),lesk(0xf0bf45),x+.2,.7,-.2)}
 kus(d,va(.045,.045,.55,12),ch,.5,1.28,-.78);kus(d,new T.TorusGeometry(.14,.045,10,20,PI),ch,.5,1.55,-.64,0,PI/2,0);kus(d,va(.045,.045,.1,12),ch,.5,1.52,-.5);const tk=prud(d,.5,1.46,-.5,.032);kus(d,kv(.7,.04,.45,.02),ch,.5,1.04,-.5);kus(d,va(.19,.17,.26,18),lesk(0xe8433f),1.4,1.16,-.55);
 const p=clovek({tr:0x3f7fbd,typ:'dlhe',vl:0x3b2418,no:0x4a3f6a,s:.92});p.g.position.set(-.6,.14,.25);p.g.rotation.y=.55;d.add(p.g);
 // vlastný zdroj: šachta, rúra, čerpadlo
 const xs=-2.35,zs=-1.32;for(let i=0;i<9;i++)for(const q of[-1,1])kus(s,kv(.17,.42,.34,.05),mat([0xb9b0a4,0xa59c92,0xcfc4b4][(i+(q>0?1:0))%3],{roughness:1}),xs+q*.5,-.25-i*.44,zs+.05);kus(s,kv(.86,3.95,.05,.01),mat(0x1d2740),xs,-1.98,zs-.03);kus(s,kv(.84,.75,.12,.02),voda,xs,-3.75,zs+.02);
 for(let r=0;r<3;r++)for(let i=0;i<12;i++){const a=(i+(r%2)*.5)*PI/6;kus(s,kv(.33,.22,.2,.05),mat([0xb9b0a4,0xa59c92,0xcfc4b4][(i+r)%3],{roughness:1}),xs+Math.sin(a)*.6,.2+r*.23,-2+Math.cos(a)*.6,0,a,0)}for(const q of[-1,1])kus(s,kv(.11,1.5,.11,.02),mat(0x7a4a2a),xs+q*.62,1.3,-2);{const g=new T.Group();strecha(g,0x3f7f6a,1.7,1.3,.5,0);g.position.set(xs,2.02,-2);s.add(g)}
 const ru=priehl(0xd4ecff,.42),B=[[xs,-3.75],[xs,-.62],[1.65,-.62],[1.65,1.1]],za=-1.16;const rura=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),e=kus(s,va(.13,.13,L,18),ru,(a[0]+b[0])/2,(a[1]+b[1])/2,za,0,0,a[0]===b[0]?0:PI/2);e.castShadow=false;e.renderOrder=3};
 rura(B[0],B[1]);rura(B[1],B[2]);rura(B[2],[1.65,.1]);for(const b of[B[1],B[2]])kus(s,gu(.18),ch,b[0],b[1],za);kus(s,va(.2,.2,.1,20),ch,1.65,.1,za);kus(s,ka(.19,.34),lesk(0x2f6f8f),xs,-3.55,za);kus(s,va(.2,.2,.07,20),lesk(0xffc53d),xs,-3.3,za);
 const Ls=B.slice(0,3).map((b,i)=>Math.hypot(B[i+1][0]-b[0],B[i+1][1]-b[1]));Ls[2]=.75;const LS=Ls[0]+Ls[1]+Ls[2],kv_=[...Array(30)].map(()=>{const e=kus(s,gu(.1,12),sv(0x49b8ff),0,0,za);e.castShadow=false;return e});
 const tok=(t,z)=>kv_.forEach((o,i)=>{let l=((i/30)*LS+t*1.5)%LS;o.visible=l<z*LS;let j=0;while(l>Ls[j]&&j<2)l-=Ls[j++];const u=l/Math.hypot(B[j+1][0]-B[j][0],B[j+1][1]-B[j][1]);o.position.set(mix(B[j][0],B[j+1][0],u),mix(B[j][1],B[j+1][1],u),za);o.scale.setScalar(.85+.25*Math.sin(i*2+t*6))});
 for(const[x,z,v]of[[-4.3,-3.6,1],[4.3,-3.8,1.1],[-3.4,-8,1.5],[3.6,-9,1.6],[0,-10,1.7]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<10;i++)smrek(s,-16+i*3.5,-14-3*R(i),1.6+R(i+2));trava(s,1500,-6,6,-5,-1.35,(x,z)=>x>-1.1&&x<3.4||Math.abs(x-xs)<.8);
 return{s,p,tk,tok,vlny}})(),k1=kam(34);
// ========== 2: sto domov ==========
const s2=(()=>{const o=stoObci(97,SI,23),F=new T.Color(JA);const zast=o.s.children.filter(g=>g.isGroup&&g.children.length===3&&g.children[2].isSprite);if(zast.length!==97)throw new Error('zástaviek je '+zast.length);zast.slice(79).forEach(g=>{g.children[1].material=sv(JA);g.children[2].material.color.copy(F)});return o})(),k2=kam(34);
// ========== 3: mapa ==========
const M=mapa(),k3=kam(38);M.PB.visible=M.HB.visible=false;
const st=[...VL],ins=(ge,m)=>{const e=new T.InstancedMesh(ge,m,st.length);e.frustumCulled=false;e.castShadow=false;M.s.add(e);return e},stlp=va(.035,.055,.5,8);stlp.translate(0,.25,0);const I1=ins(stlp,sv(0xffb52e)),I2=ins(gu(.085,10),sv(0xffe08a)),PO=st.map(i=>bod(OBCE[i][0],OBCE[i][1])),MM=new T.Matrix4(),rad=st.map((_,j)=>R(j*3+2));
const studne=t=>{PO.forEach((b,j)=>{const k=Math.max(.001,pruz(t,rad[j]*1.1-.35,.35)),h=k*(1+.12*Math.sin(t*3.5+j));I1.setMatrixAt(j,MM.makeScale(k,h,k).setPosition(...b));I2.setMatrixAt(j,MM.makeScale(k,k,k).setPosition(b[0],b[1]+.5*h,b[2]))});I1.instanceMatrix.needsUpdate=I2.instanceMatrix.needsUpdate=true};
// ========== 4: Štvrtok na Ostrove ==========
const s4=(()=>{const s=svet({sl:[-7,9,8],R0:10,n:['#1f3f8a','#7a8ad0','#ffc08a'],hm:0xc8b0b8,si:2.6});
 const tab=new T.Group();for(const x of[-1.35,1.35])kus(tab,va(.06,.07,2.3,14),mat(0x8d97a5),x,1.15,0);kus(tab,kv(3.5,.95,.1,.06),lesk(0x2b3550),0,2.25,.03);kus(tab,kv(3.38,.83,.1,.05),lesk(0xffffff),0,2.25,.05);napis(tab,'Štvrtok na Ostrove',0,2.25,.11,3.25,{v:60,f:'#16203c',pomer:4.6});tab.scale.setScalar(.92);tab.position.set(.75,.55,-2.2);s.add(tab);
 // ručné pumpy, z každej tečie do vedra
 const pumpa=(x,z,c,m=1)=>{const g=new T.Group(),b=lesk(c);kus(g,va(.52,.58,.16,26),mat(0xb9b0a4,{roughness:1}),0,.08,0);kus(g,va(.13,.17,1.15,20),b,0,.72,0);kus(g,va(.2,.2,.12,20),b,0,1.3,0);kus(g,va(.17,.13,.16,20),b,0,1.43,0);kus(g,gu(.07),lesk(0xf0bf45),0,1.56,0);kus(g,va(.07,.07,.42,14),b,0,1.06,.26,PI/2);kus(g,va(.07,.08,.16,14),b,0,1,.46);const r=new T.Group();r.position.set(-.1,1.4,0);kus(r,ka(.04,.78),b,-.39,0,0,0,0,PI/2);kus(r,gu(.08),lesk(0xe8433f),-.8,0,0);g.add(r);
  const v=new T.Group();kus(v,va(.25,.2,.36,24),lesk(0x9fb0c4),0,.18,0);kus(v,va(.225,.225,.02,24),sv(0x6fc4ff),0,.35,0);kus(v,new T.TorusGeometry(.25,.018,8,28),ch,0,.36,0,PI/2);v.position.set(0,.16,.5);g.add(v);const tk=prud(g,0,.94,.46,.045);g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return{g,r,tk}};
 const P=[pumpa(.55,1.5,0x2f8f6a,1.3),pumpa(-3.1,-3.1,0x3f6fc4),pumpa(3.3,-2.6,0xc4543c)];
 const p=clovek({tr:0xe8704c,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x3a4a6a,s:1.35});p.g.position.set(-1.4,0,1.15);p.g.rotation.y=.95;s.add(p.g);
 dom(s,-3.6,-6.6,.35,0xf4d9a8,0xb8442f,.85);dom(s,3.9,-6.4,-.35,0xc7d6e8,0x8a3b2d,.85);dom(s,0,-9.5,0,0xe9c7a0,0xa65a42,.9);[[-7.5,-11],[-4,-13],[4.2,-13],[7.6,-11],[0,-16]].forEach(([x,z],i)=>domcek(s,x,z,[0xdfe6d2,0xf6e6c2,0xe8b4a0][i%3],0xb8442f,0,1.7));
 plot(s,-4.8,-2.2,-1.9);plot(s,2.2,4.8,-1.6);for(const[x,z,v]of[[-5,-3.6,1],[5.2,-3.6,1.1],[-1.9,-8,1],[1.9,-8.2,1.1]])strom(s,x,z,v,Math.round(x*2+15));trava(s,2600,-7,7,-6,5);
 for(let i=0;i<60;i++){const x=(i%2?1:-1)*(2.2+2.6*R(i)),z=-1.2+4*R(i+7);kus(s,va(.015,.015,.28,5),mat(0x3f8f4e),x,.14,z);kus(s,gu(.085,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),x,.3,z)}
 return{s,P,p}})(),k4=kam(34);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=s0,h=mix(.05,.5,os(t,-.2,d*.95));z.l.forEach(p=>p.g.visible=false);z.poh.position.set(z.X,1.58,-.68);z.napln(h);z.tec(t,1.62+h);z.m.z(t);z.m.g.rotation.y=.28+.06*Math.sin(t*2.2);z.m.te.rotation.z=.05*Math.sin(t*3.2);poza(z.m,[.5,.9,1.3],[1.35+.06*Math.sin(t*3),.75,.1]);
  pohlad(k0,[mix(-1.2,.7,u),mix(3.5,3.2,u),mix(13.6,12,u)],[.25,2.05,0],-130);return[z.s,k0]},text:t=>{titul(t+1,['Odkiaľ tečie voda','z tvojho kohútika?'],430,104);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=s1;z.tok(t,os(t,-.4,1.1));z.tk(t,1.06,os(t,1,1.2));z.p.z(1,t,1);poza(z.p,[.3,.3],[1.25,.15,.2]);z.vlny.forEach((o,i)=>o.position.x=((R(i+4)*13+t*.35)%13)-6.5);pohlad(k1,[mix(-1.5,1.2,u),mix(1.9,1.5,u),mix(17.4,16.6,u)],[-.1,-.1,-1.5],-150);return[z.s,k1]},text:(t,d,v)=>{titul(t+.2,['Vlastný zdroj vody'],420,92);cislo(t-.9,'17,7 %',640,210,ZL);riadok('domov v roku 2021',64,718,52,'#fff',700,os(t,1.3,1.6));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d;s2.zap(i=>pruz(t,i<79?-.35+i*.012:1.3+(i-79)*.04,.35));pohlad(k2,[mix(1.6,-1,u),mix(13.2,12.5,u),mix(18,17.2,u)],[0,0,-1.3],-125);return[s2.s,k2]},text:t=>{cislo(t+.3,'78,6 %',560,200,MO);riadok('domov z verejnej siete',64,636,52,'#fff',700,os(t+.2,0,.3));const a=os(t,.5,.8),b=os(t,1.3,1.6);kresli(0,0,1,q=>{q.globalAlpha=a;q.fillStyle='#060c1fd8';q.beginPath();q.roundRect(44,1436,620,128,26);q.fill()});riadok('■',64,1490,40,MO,700,a);riadok('verejná sieť: 79 zo 100',112,1490,40,'#fff',700,a);riadok('■',64,1540,40,ZL,700,b);riadok('vlastný zdroj: 18 zo 100',112,1540,40,'#fff',700,b);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=os(t,0,d);M.stav(t+4,{vel:.24,farba:i=>VL.has(i)?[0xffd27a,1]:[0x8a94ba,.22]});studne(t);pohlad(k3,[mix(-1.4,2.4,u),mix(47,45,u),mix(23,22,u)],[mix(.8,1,u),0,.3],-150);return[M.s,k3]},text:t=>{cislo(t+.3,'635 obcí',580,190,ZL);riadok('kde mala vlastný zdroj vody',64,660,50,'#fff',700,os(t+.1,0,.3));riadok('väčšina domov',64,722,50,'#fff',700,os(t,.2,.5));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=s4,a=.32*Math.sin(t*4.4);z.P.forEach((p,i)=>{p.r.rotation.z=(i?.32*Math.sin(t*4+i):a)-.08;p.tk(t+i,.52,.75+.25*Math.sin(t*4.4+i))});z.p.z(1,t,2);z.p.te.rotation.x=.06+.05*Math.sin(t*4.4);poza(z.p,[.3,.25],[1.88-a*1.1,.05,.1]);pohlad(k4,[mix(1.8,-1,u),mix(3.6,3.3,u),mix(14.6,13.6,u)],[0,1.6,0],-130);return[z.s,k4]},text:t=>{riadok('Štvrtok na Ostrove',64,424,70,'#fff',700,os(t+.3,0,.2));cislo(t-.2,'97,8 %',620,210,ZL);riadok('domov s vlastným zdrojom vody',64,696,48,'#fff',700,os(t,.5,.8));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,z=s0,w=Math.sin(t*2.4),p=os(t,.1,.5);z.l.forEach((c,i)=>{c.g.visible=true;c.z(1,t,i);c.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(c,i?[.3,.3]:[.3,q,.1],i?[.3,q,.1]:[.3,.3])});z.m.z(t);z.m.g.rotation.y=.1*w;z.m.te.rotation.z=.04*w;z.tec(t,1.6,0);z.napln(.5);poza(z.m,[.3,.5],[.5,2.5+.06*w,.1]);z.m.g.updateMatrixWorld(true);const r=z.m.ru[1].b.localToWorld(new T.Vector3(0,-.3,0));z.poh.position.set(r.x+.04,r.y-.02,r.z+.16);
  pohlad(k0,[mix(1.4,-1.1,u),mix(3.6,3.2,u),mix(16.4,15.2,u)],[0,2.05,0],-60);return[z.s,k0]},text:t=>{titul(t+.2,['A čo','tvoja obec?'],450,120);adresa(t-2.6,'mesto',1480);zdroj('Hlas: umelá inteligencia',os(t,2.6,2.9));if(t<2.6)zdroj(Z,1-os(t,2.3,2.6))}}]);
