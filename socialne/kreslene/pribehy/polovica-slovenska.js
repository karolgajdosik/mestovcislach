import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,strom,smrek,trava,chodnik,lampa,plot,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{mapa,bod,stitok,hrad,OBCE}from'../svet-svetielka.js';
import{vezak,domcek}from'../svet-mesto.js';
const L=await(await fetch('/s/mapa/ludia.json')).json(),VELKE=new Set(L.polovica),OST=OBCE.length-VELKE.size;
if(VELKE.size!==109||OST<2770||OST>=2800)throw new Error('čísla v texte nesedia s dátami');
const Z='Zdroj: Štatistický úrad SR, 31. 12. 2025, vlastný výpočet',ZL='#ffd23e',MO='#6fc4ff';
// ---------- mapa: 109 obcí ako zlaté stĺpiky so svetlom ----------
const M=mapa(),kM=kam(38);M.PB.visible=false;
const zr=kan(64,64,q=>{const a=q.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'#fff');a.addColorStop(.3,'#ffffffe0');a.addColorStop(.5,'#ffffff55');a.addColorStop(1,'#fff0');q.fillStyle=a;q.fillRect(0,0,64,64)});
const zlate=[...VELKE].map((i,j)=>{const g=new T.Group(),b=bod(OBCE[i][0],OBCE[i][1]);kus(g,va(.06,.085,.62,8),sv(0xffb52e),0,.31,0).castShadow=false;kus(g,gu(.15,12),sv(0xffe08a),0,.68,0).castShadow=false;g.position.set(...b);M.s.add(g);return g});
const zg=new T.BufferGeometry(),zp=new Float32Array(VELKE.size*3);zg.setAttribute('position',new T.BufferAttribute(zp,3));const zm=new T.PointsMaterial({map:zr,color:0xffd060,size:1.7,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}),zb=new T.Points(zg,zm);zb.frustumCulled=false;M.s.add(zb);
/** k = sila zlatých (0…1), t = čas */
const zlateDaj=(t,k,rast=1)=>{zlate.forEach((g,j)=>{const p=clamp(pruz(t,rast?.02+j*.004:-9,.3),0,1.2);g.visible=k>.02&&p>0;g.scale.set(k,Math.max(.001,p*k*(1+.12*Math.sin(t*4+j))),k);zp.set([g.position.x,g.position.y+.68*g.scale.y,g.position.z],j*3)});zg.attributes.position.needsUpdate=true;zm.opacity=.8*k;zb.visible=k>.02};
const zhora=(t,d,a,b)=>{const u=os(t,0,d);pohlad(kM,[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)],[mix(a[3],b[3],u),0,.3],-150)};
// ---------- Bratislava a Košice večer ----------
const VE={n:['#101a4c','#5a4a96','#ff9a68'],hm:0xa890b0,si:2.1};
const mesta=(()=>{const s=svet({sl:[-7,10,8],R0:11,...VE});
 [[-4.6,-6,9,0xe9d3ae],[-2.5,-7,11,0xc7d6e8],[-.6,-8.5,9,0xe8b4a0],[1.5,-7,7,0xdfe6d2],[3.4,-6,8,0xf6e6c2],[5.2,-7.5,6,0xe9d3ae],[-6.4,-9,7,0xdfe6d2],[6.8,-10,9,0xc7d6e8]].forEach(([x,z,p,c])=>vezak(s,x,z,p,c,4));
 for(const[x,z,v]of[[-4.3,-1.6,.95],[4.4,-1.8,1],[-3,-3.6,.8],[3,-3.8,.85]])strom(s,x,z,v,Math.round(x+9));lampa(s,-3.2,.6);lampa(s,3.2,.6,PI);chodnik(s,1.8,3.4,30);trava(s,1600,-7,7,-4.5,0);
 const tab=(x,y,meno,pocet)=>{const g=new T.Group();kus(g,va(.07,.09,y,14),mat(0x8d97a5),0,y/2,-.12);kus(g,kv(2.42,1.52,.14,.1),lesk(0xd8152f),0,y+.35,-.03);kus(g,kv(2.28,1.38,.1,.08),mat(0x0e1738),0,y+.35,.03);napis(g,meno,0,y+.73,.1,2.15,{v:80,pomer:4.2});napis(g,pocet,0,y+.12,.1,2.2,{v:112,f:'#ffd23e',pomer:3.4});g.position.set(x,0,0);s.add(g);return g};
 const tb=[tab(-1.26,2.55,'Bratislava','480 902'),tab(1.26,1.55,'Košice','222 286')];
 const h=hrad();h.position.set(-2.6,.4,-3.2);h.scale.setScalar(1.15);s.add(h);
 // veža dómu v Košiciach
 {const g=new T.Group(),m=mat(0xe8d6b0),z=mat(0x3f8a78,{roughness:.5});kus(g,kv(1.5,1.1,1,.04),m,.2,.55,0);const st=new T.CylinderGeometry(.01,.8,.7,4);st.rotateY(PI/4);kus(g,st,mat(0xb8442f),.3,1.45,0,0,0,0,[1.25,1,.9]);kus(g,kv(.55,2.2,.55,.04),m,-.55,1.1,.1);kus(g,new T.ConeGeometry(.42,1,8),z,-.55,2.7,.1);kus(g,gu(.07),lesk(0xf0bf45),-.55,3.24,.1);for(let i=0;i<4;i++)kus(g,kv(.16,.34,.02,.01),sv(0xffd27a),-.1+i*.26,.6,.51);g.position.set(2.45,0,-3);s.add(g)}
 const m=maskot();m.g.position.set(0,.06,2);m.g.scale.setScalar(.85);s.add(m.g);return{s,m,tb}})(),kB=kam(35);
// ---------- váha: veľké a malé obce, na každej strane polovica ľudí ----------
const vaha=(()=>{const s=svet({sl:[-6,10,8],R0:9,n:['#122257','#4a72b8','#ffbe8a'],hm:0xbcb4c4,si:2.7}),os_=1.55,d=new T.Group();d.position.set(0,os_,0);s.add(d);
 kus(s,new T.ConeGeometry(.85,os_,4),lesk(0x2f6fd6),0,os_/2,0,0,PI/4);kus(s,gu(.14),lesk(0xffc23d),0,os_,.4);kus(d,kv(5.3,.18,.7,.07),lesk(0xf2544a),0,.05,0);
 const misky=[-1,1].map(x=>{kus(d,va(.07,.07,.4,14),lesk(0xffc23d),x*1.42,.3,0);const g=new T.Group();g.position.set(x*1.42,.56,0);d.add(g);kus(g,kv(2.5,.18,1.9,.08),mat(0xc99a62,{roughness:.8}),0,0,0);kus(g,kv(2.34,.06,1.74,.03),mat(x<0?0x8d97a5:0x86bd62,{roughness:1}),0,.1,0);return g});
 // mesto
 const bm=misky[0];const h=hrad();h.scale.setScalar(.68);h.position.set(-.52,.34,.28);bm.add(h);[[-.85,-.55,7,0xe9d3ae],[0,-.62,9,0xc7d6e8],[.82,-.5,6,0xe8b4a0],[.78,.2,4,0xdfe6d2],[.18,.05,3,0xf6e6c2]].forEach(([x,z,p,c])=>vezak(bm,x,z,p,c,3,0,.4).position.y=.12);
 // dedinky
 const dm=misky[1],FA=[0xf4d9a8,0xdfe6d2,0xe9c7a0,0xf6e6c2,0xc7d6e8,0xe8b4a0],STR=[0xb8442f,0x8a3b2d,0xa65a42];let i=0;for(let r=0;r<4;r++)for(let c=0;c<5;c++,i++)domcek(dm,-.96+c*.48+(R(i)-.5)*.1,-.68+r*.44,FA[i%6],STR[(i+r)%3],(R(i+3)-.5)*.6,.29).position.y=.12;for(const[x,z]of[[-1.1,.75],[1.1,-.75],[1.12,.3],[-.5,-.85],[.3,.8]])smrek(dm,x,z,.17);
 napis(bm,'109 obcí',0,-.36,.99,1.9,{v:80,f:'#0a1430',bg:'#ffd23e',pomer:4.4});napis(dm,'ostatné',0,-.36,.99,1.9,{v:80,f:'#0a1430',bg:'#ffd23e',pomer:4.4});
 for(const[x,z,v]of[[-4.4,-4,1.3],[4.4,-4.2,1.4],[-3.2,-7,1.5],[3,-7.5,1.6],[0,-9,1.4],[-6.5,-8,1.8],[6.8,-8,1.8]])strom(s,x,z,v,Math.round(x+9));chodnik(s,1.3,3,30);trava(s,2200,-7,7,-6,-.3);for(let j=0;j<10;j++)smrek(s,-16+j*3.5,-14-3*R(j),1.6+R(j+2));
 for(const[x,z]of[[-3.5,.6],[3.75,.8],[-3.1,2.2],[3.3,2.4]])strom(s,x,z-1.6,.55,Math.round(x*3+12));
 return{s,daj(t){const a=.085*Math.exp(-t*.5)+.012;d.rotation.z=a*Math.sin(t*2.5+.8);misky.forEach(g=>g.rotation.z=-d.rotation.z)}}})(),kV=kam(35);
// ---------- záver: maskot medzi mestom a dedinou ----------
const zaver=(()=>{const s=svet({sl:[-6,10,8],R0:10,...VE});
 [[-4.4,-5,7,0xe9d3ae],[-2.6,-5.6,9,0xc7d6e8],[-1.5,-8,8,0xe8b4a0],[-5.6,-8,6,0xdfe6d2]].forEach(([x,z,p,c])=>vezak(s,x,z,p,c,3,.2,.9));
 [[1.7,-3.4,-.25,0xf4d9a8,0xb8442f],[3.6,-4.8,-.4,0xc7d6e8,0x8a3b2d],[2.2,-7,.05,0xe9c7a0,0xa65a42],[5.3,-7.6,-.3,0xf6e6c2,0xb8442f]].forEach(([x,z,ry,c,k])=>domcek(s,x,z,c,k,ry,1.25));
 strom(s,4.2,-2.2,.85,2);strom(s,.5,-10,1.4,5);lampa(s,-3,-1.2);plot(s,1.7,3.8,-1.5);chodnik(s,1.6,2.8,30);trava(s,2400,-7,7,-2.6,.1);trava(s,1200,-7,7,3.1,6);for(let j=0;j<10;j++)smrek(s,-16+j*3.5,-14-3*R(j),1.6+R(j+2));
 const m=maskot();m.g.position.set(0,.06,1.6);m.g.scale.setScalar(1.35);s.add(m.g);
 const lud=[clovek({tr:0x3f8fd0,typ:'kratke',vl:0x2a1c14,no:0x2b3550}),clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a})];lud.forEach((p,i)=>{p.g.position.set(i?1.75:-1.75,.06,.3);p.g.rotation.y=i?-.25:.25;s.add(p.g)});return{s,m,lud}})(),kZ=kam(35);
film('mesto',[
{kres:(t,d)=>{M.stav(t,{vel:.26,farba:i=>VELKE.has(i)?[0xffd27a,1]:[0x7a84ac,.16]});zlateDaj(t+.55,1);zhora(t,d,[-2,40,19,.8],[.6,43,21,1.1]);return[M.s,kM]},text:t=>{titul(t+1,['Polovica Slovenska'],440,92);cislo(t,'109 obcí',650,200,ZL);riadok('žije len v nich',64,724,48,'#fff',500,os(t,.5,.8));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const k=1-os(t,.05,.7);M.stav(t+4,{vel:.42,farba:i=>{const z=os(t,.2+R(i)*.9,.5+R(i)*.9);return VELKE.has(i)?[new T.Color(0xffd27a).lerp(new T.Color(0x7a84ac),1-k),mix(.18,1,k)]:[new T.Color(0x7a84ac).lerp(new T.Color(0x6fc0ff),z),mix(.16,1.1,z)]}});zlateDaj(t+9,k,0);zhora(t,d,[2.6,43,21,1.2],[-.4,40,19,1]);return[M.s,kM]},text:t=>{titul(t,['Druhá polovica'],440,92);cislo(t-.05,'takmer 2 800',645,142,MO);riadok('ostatných obcí',64,724,48,'#fff',500,os(t,.5,.8));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d;mesta.m.z(t);poza(mesta.m,[.3,2.2+.2*Math.sin(t*5),.2],[.3,.5]);mesta.m.g.rotation.y=-.25;mesta.tb.forEach((g,i)=>{const k=pruz(t,i?1.2:-.2,.45);g.visible=k>0;g.scale.setScalar(Math.max(.001,k))});pohlad(kB,[mix(-1,1,u),3.3,mix(15.8,15,u)],[0,2.5,0],-50);return[mesta.s,kB]},text:t=>{titul(t,['Najviac ľudí'],440,112);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d;vaha.daj(t);pohlad(kV,[mix(-1.1,1.1,u),mix(6,5.6,u),mix(16.4,15.6,u)],[0,2,0],-250);return[vaha.s,kV]},text:t=>{riadok('necelých',64,424,56,'#fff',700,os(t,0,.2));cislo(t-.1,'1 000 ľudí',566,150,ZL);riadok('priemerná obec v druhej polovici',64,642,50,'#fff',700,os(t,.3,.6));riadok('ukážka, nie skutočný počet domov',64,1562,27,'#ffffffd8',500,os(t,.9,1.2));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=zaver,c=os((t%2.6),1,1.5);z.m.z(t);z.m.g.position.y=.06+.07*Math.abs(Math.sin(t*3.8));z.m.g.rotation.y=.16*Math.sin(t*2.4);const w=.14*Math.sin(t*6);poza(z.m,[.3,2.8+w],[.3,2.8-w]);z.lud.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i?[.3,.3]:[.3,q,.1],i?[.3,q,.1]:[.3,.3])});pohlad(kZ,[mix(1,-1,u),3,mix(14.4,13.4,u)],[0,2,0],30);return[z.s,kZ]},text:t=>{titul(t,['A kde','bývaš ty?'],450,120);adresa(t-2,'mesto',1480);zdroj('Hlas: umelá inteligencia',os(t,2.2,2.5))}}]);
