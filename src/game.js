import * as T from 'three';
import {voxMat,voxGeo,Vox,Post,G,rnd,pick,clamp,lerp,newCube,lightCube,sampleLight,glow,hash,indoor} from './engine.js';
import {build,navInit,flow,rayWorld,slide,cell,N,MACHINE,PL,freeCell} from './world.js';
import {Horde,TYPES} from './zombies.js';
import {WEAP,ORDER,UPS,stats,buildGuns} from './weapons.js';
import {S,initAudio,mute,muted,intensity,slowmo,sleep} from './audio.js';

const $=id=>document.getElementById(id),mobile=matchMedia('(pointer:coarse)').matches,qs=new URLSearchParams(location.search),dbg=location.hash.includes('debug');
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('rotd6_'+k));return v??d}catch{return d}},set(k,v){try{localStorage.setItem('rotd6_'+k,JSON.stringify(v))}catch{}}};
const fmt=n=>Math.round(n).toLocaleString('it-IT');
const cache={};const txt=(id,v)=>{if(cache[id]!==v){cache[id]=v;$(id).textContent=v}},sty=(id,p,v)=>{const k=id+p;if(cache[k]!==v){cache[k]=v;$(id).style[p]=v}},cls=(id,c,v)=>{const k=id+'.'+c;if(cache[k]!==v){cache[k]=v;$(id).classList.toggle(c,v)}};
const opt=Object.assign({sens:1,auto:mobile,q:'auto',name:''},store.get('opt',{}));

// ---------- Renderer ----------
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance',stencil:false,depth:false,preserveDrawingBuffer:false})}catch(e){$('load').innerHTML='<h2>Questo browser non attiva la grafica 3D</h2><p>Aprilo in Safari o Chrome (non dentro Instagram o Facebook).</p><a href="classic/">Gioca la versione classica</a>';throw e}
R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.info.autoReset=false;
const scene=new T.Scene();scene.fog=new T.FogExp2(0x070b14,.030);const cam=new T.PerspectiveCamera(70,1,.04,160);cam.rotation.order='YXZ';scene.add(cam);
const post=new Post(R,0);
const Q={scale:mobile?.8:1,min:mobile?.42:.5,max:1,cap:mobile?2:2,shadow:!mobile,lock:false,hist:[],n:0,sum:0,ms:16};
function applyQ(){if(opt.q==='low'){Q.scale=.55;Q.shadow=false}else if(opt.q==='high'){Q.scale=1;Q.shadow=true}else{Q.scale=mobile?.8:1;Q.shadow=!mobile;Q.lock=false}torch.castShadow=Q.shadow;resize()}
let W=1,H=1;function resize(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,Q.cap);R.setPixelRatio(d);R.setSize(W,H,false);post.size(W*d*Q.scale,H*d*Q.scale);cam.aspect=W/H;baseFov=W>H?68:82;cam.fov=baseFov;cam.updateProjectionMatrix()}
let baseFov=70;
const ring=new Float32Array(48);function adapt(ms){if(opt.q!=='auto'||Q.lock||ms>120||g.t<2)return;ring[Q.n]=ms;if(++Q.n<48)return;Q.n=0;ring.sort();let a=0;for(let i=6;i<40;i++)a+=ring[i];a/=34;Q.ms=a;
  if(a>18.2){const p=Q.hist[Q.hist.length-1];if(Q.hist.length>=2&&p&&a>p*.95&&a>28){Q.lock=true;Q.scale=Math.max(Q.scale,.62);resize();return}Q.hist.push(a);if(Q.shadow&&a>22){Q.shadow=false;torch.castShadow=false}if(Q.scale>Q.min){Q.scale=Math.max(Q.min,Q.scale*(a>26?.8:.9));resize()}Q.up=0}
  else if(a<17.2&&Q.scale<Q.max&&!Q.hist.length&&++Q.up>6){Q.scale=Math.min(Q.max,Q.scale+.1);Q.up=0;resize()}}

const torch=new T.SpotLight(0xfff0d4,11,36,.50,.8,.72);torch.position.set(.22,-.12,-.25);torch.target.position.set(0,.0,-10);cam.add(torch,torch.target);torch.castShadow=Q.shadow;torch.shadow.mapSize.set(1024,1024);torch.shadow.camera.near=.4;torch.shadow.camera.far=26;torch.shadow.bias=-.0025;
const boomL=new T.PointLight(0xffa040,0,13,1.6);scene.add(boomL);let boomV=0;
let world,horde,guns,ready=false;const gunCube=newCube();

// ---------- Particelle, macchie, traccianti ----------
const P={n:mobile?260:520,i:0};{const n=P.n;P.p=new Float32Array(n*3);P.v=new Float32Array(n*3);P.s=new Float32Array(n);P.l=new Float32Array(n);P.g=new Float32Array(n);P.c=new Float32Array(n*3);P.m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),n);P.m.frustumCulled=false;P.m.instanceMatrix.setUsage(T.DynamicDrawUsage);P.m.setColorAt(0,new T.Color());P.m.instanceColor.setUsage(T.DynamicDrawUsage);P.m.count=0;scene.add(P.m)}
const col=new T.Color(),sl=[0,0,0];
function part(x,y,z,vx,vy,vz,s,life,c,lit=1,grav=11){const i=P.i;P.i=(i+1)%P.n;P.p[i*3]=x;P.p[i*3+1]=y;P.p[i*3+2]=z;P.v[i*3]=vx;P.v[i*3+1]=vy;P.v[i*3+2]=vz;P.s[i]=s;P.l[i]=life;P.g[i]=grav;col.setHex(c);let a=1,b=1,d=1;if(lit===1){sampleLight(x,y,z,0,1,0,sl);a=sl[0]+.12;b=sl[1]+.12;d=sl[2]+.12}else a=b=d=lit;const h=rnd(.75,1.2);P.c[i*3]=col.r*a*h;P.c[i*3+1]=col.g*b*h;P.c[i*3+2]=col.b*d*h}
function burst(x,y,z,n,c,sp,s=.05,lit=1,up=2,life=.9){if(mobile)n=Math.ceil(n*.6);for(let i=0;i<n;i++)part(x,y,z,rnd(-sp,sp),rnd(-sp*.4,sp)+up,rnd(-sp,sp),rnd(s*.5,s*1.4),rnd(life*.5,life*1.4),Array.isArray(c)?pick(c):c,lit)}
function parts(dt){let k=0;const M=P.m.instanceMatrix.array,C=P.m.instanceColor.array,{p,v,s,l,g,c}=P;for(let i=0;i<P.n;i++){if(l[i]<=0)continue;l[i]-=dt;const a=i*3;v[a+1]-=g[i]*dt;p[a]+=v[a]*dt;p[a+1]+=v[a+1]*dt;p[a+2]+=v[a+2]*dt;if(p[a+1]<.03&&v[a+1]<0){p[a+1]=.03;v[a+1]*=-.35;v[a]*=.55;v[a+2]*=.55}const z=s[i]*Math.min(1,l[i]*4),m=k*16;M[m]=M[m+5]=M[m+10]=z;M[m+1]=M[m+2]=M[m+3]=M[m+4]=M[m+6]=M[m+7]=M[m+8]=M[m+9]=M[m+11]=0;M[m+12]=p[a];M[m+13]=p[a+1];M[m+14]=p[a+2];M[m+15]=1;C[k*3]=c[a];C[k*3+1]=c[a+1];C[k*3+2]=c[a+2];k++}P.m.count=k;if(k){const u=P.m.instanceMatrix,w=P.m.instanceColor;u.clearUpdateRanges();u.addUpdateRange(0,k*16);u.needsUpdate=true;w.clearUpdateRanges();w.addUpdateRange(0,k*3);w.needsUpdate=true}}
const o3=new T.Object3D();
function quadTex(f){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');f(g);const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;t.colorSpace=T.SRGBColorSpace;return t}
const Dn=mobile?50:110,decal=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:quadTex(g=>{for(let i=0;i<190;i++){const a=rnd(6.28),r=Math.pow(rnd(),1.6)*15;g.fillStyle=pick(['#4a0c0a','#360807','#5a1410']);const s=r>9?1:3;g.fillRect(16+Math.cos(a)*r|0,16+Math.sin(a)*r|0,s,s)}}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,color:0x777777}),Dn);decal.frustumCulled=false;decal.count=0;let di=0;scene.add(decal);
function splat(x,z,s=1){o3.position.set(x,.045+(di%9)*.0015,z);o3.rotation.set(0,rnd(6.28),0);o3.scale.set(s*rnd(.8,1.3),1,s*rnd(.8,1.3));o3.updateMatrix();decal.setMatrixAt(di%Dn,o3.matrix);di++;decal.count=Math.min(di,Dn);decal.instanceMatrix.needsUpdate=true}
const blob=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:quadTex(g=>{const r=g.createRadialGradient(16,16,1,16,16,15);r.addColorStop(0,'rgba(0,0,0,.8)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,32,32)}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),28);blob.frustumCulled=false;scene.add(blob);
const trG=new T.BoxGeometry(1,1,1).translate(0,0,.5),trac=[];for(let i=0;i<14;i++){const m=new T.Mesh(trG,new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.visible=false;m.frustumCulled=false;scene.add(m);trac.push({m,l:0})}let ti=0;
function tracer(a,b,c=0xffc060,w=.012,l=.06){const t=trac[ti++%14];t.m.position.copy(a);t.m.lookAt(b);t.m.scale.set(w,w,a.distanceTo(b));t.m.material.color.setHex(c).multiplyScalar(2.6);t.l=t.L=l;t.m.visible=true}
const flash=new T.Mesh(new T.PlaneGeometry(.42,.42),new T.MeshBasicMaterial({map:quadTex(g=>{for(let i=0;i<60;i++){const a=(i%8)*.785+rnd(-.12,.12),r=rnd(15);g.fillStyle=r<6?'#fffbe0':r<10?'#ffc040':'#ff7010';g.fillRect(15+Math.cos(a)*r|0,15+Math.sin(a)*r|0,3,3)}g.fillStyle='#fffff0';g.fillRect(11,11,10,10)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));flash.material.color.setScalar(3);flash.visible=false;scene.add(flash);
// proiettili: bicchieri, pizze, buchi neri
const shells=[];{const mk=(k,n,v,sc,org)=>{const g=voxGeo(v,sc,org),m=voxMat({kind:'dyn'});m.userData.u.uCube.value.forEach(c=>c.setScalar(.6));for(let i=0;i<n;i++){const q=new T.Mesh(g,m);q.visible=false;q.frustumCulled=false;scene.add(q);shells.push({k,m:q,v:new T.Vector3(),l:0})}};
 let v=new Vox(9,13,9);v.cyl(1,4,0,4,4,12,(x,y)=>y===4||y===7?0xe8e0cc:glow(0xff3040,2));v.box(4,12,4,1,1,1,0xffffff);mk('cannon',9,v,.022,[4.5,6,4.5]);
 v=new Vox(23,3,23);v.cyl(1,11,0,11,11,2,(x,y,z)=>{const a=(x-11)**2+(z-11)**2;return a>88?0xc88a40:hash(x>>1,1,z>>1)<.24?glow(0xd02818,1):glow(0xf0c040,1)});mk('pizza',8,v,.026,[11.5,1,11.5]);
 v=new Vox(9,9,9);v.ball(4,4,4,4,4,4,(x,y,z)=>hash(x,y,z)<.35?glow(0xb040ff,8):0x100818);mk('hole',3,v,.03,[4.5,4.5,4.5])}
const holes=[...Array(3)].map(()=>{const m=new T.Group(),b=new T.Mesh(new T.SphereGeometry(.55,18,12),new T.MeshBasicMaterial({color:0x000000,fog:false})),d=new T.Mesh(new T.PlaneGeometry(3.4,3.4),new T.MeshBasicMaterial({map:quadTex(q=>{for(let i=0;i<420;i++){const t=rnd(),a=t*9+(i%3)*2.09,r=4.5+t*11;q.fillStyle=pick(['#c050ff','#ff50d0','#7040ff','#fff0ff']);q.globalAlpha=1-t*.8;q.fillRect(16+Math.cos(a)*r|0,16+Math.sin(a)*r|0,1,1)}}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));d.material.color.setScalar(2.4);m.add(b,d);m.visible=false;scene.add(m);return{m,d,l:0,x:0,z:0}});

// ---------- Botte di refill a tempo ----------
const KC=[0x58ff68,0x30d0ff,0xffc028],KCS=['#6cff7a','#4fd8ff','#ffc83a'],KP=[10,15,20,25,30,40,50,60,75,100],tier=p=>p<30?0:p<60?1:2;
const kegG=new T.Group(),kegM=KC.map(c=>{const v=new Vox(17,24,17);v.cyl(1,8,0,8,7,24,(x,y)=>y%8<2?0xb8c0c4:y>9&&y<15?glow(0xffffff,3):glow(c,2));v.cyl(1,8,1,8,7.8,3,0x8a9296).cyl(1,8,20,8,7.8,3,0x8a9296);const m=new T.Mesh(voxGeo(v,.052,[8.5,0,8.5]),voxMat({kind:'dyn',rim:1}));m.material.userData.u.uCube.value.forEach(q=>q.setScalar(.8));kegG.add(m);return m});
const beamM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color()},k:{value:1},t:G.uT},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 c;uniform float k,t;void main(){float s=.6+.4*sin(u.y*60.-t*9.);gl_FragColor=vec4(c*k*s*pow(1.-u.y,1.6),1.);}'});
{const b=new T.Mesh(new T.CylinderGeometry(.62,.62,26,12,1,true).translate(0,13,0),beamM);b.frustumCulled=false;const r=new T.Mesh(new T.RingGeometry(.75,1.15,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}));r.position.y=.07;kegG.add(b,r);kegG.userData={b,r};kegG.visible=false;scene.add(kegG)}
function kegSpawn(pct,at){let best=null;if(at)best=at;else for(let i=0;i<90;i++){const x=rnd(-14.8,14.8),z=rnd(-20,23.8),c=cell(x,z),q=Math.hypot(x-player.x,z-player.z);if(!freeCell(x,z)||!freeCell(x+.5,z)||!freeCell(x-.5,z)||!freeCell(x,z+.5)||!freeCell(x,z-.5)||fP[c]>92||fM[c]>9000||q<7)continue;best=[x,z];break}
  if(!best)return false;const[x,z]=best,p=pct||pick(KP),T0=clamp(8+fP[cell(x,z)]*.5/3.4,14,25)*st.kegLong,k=tier(p);st.keg={x,z,p,k,t:T0,T:T0,y:15,al:0};kegM.forEach((m,i)=>m.visible=i===k);beamM.uniforms.c.value.setHex(KC[k]);kegG.userData.r.material.color.setHex(KC[k]);kegG.position.set(x,15,z);kegG.visible=true;$('keg').style.color=$('kmk').style.color=KCS[k];txt('kegt','BOTTE REFILL +'+p+'%');cls('keg','on',true);cls('kmk','on',true);return true}
function kegEnd(){st.keg=null;kegG.visible=false;cls('keg','on',false);cls('kmk','on',false);st.kegT=rnd(20,32)*st.kegK}
function kegTick(dt){const k=st.keg;if(!k){if(g.sub==='fight'&&(st.kegT-=dt)<0&&!kegSpawn())st.kegT=1;return}
  if(k.y>0){k.y=Math.max(0,k.y-dt*24);if(!k.y){S.boom(clamp((k.x-player.x)/12,-.7,.7));burst(k.x,.3,k.z,16,[0xffffff,KC[k.k]],3.4,.06,2,2.2,.8);say('BOTTE DI REFILL!','+'+k.p+'% · corri, prima che sparisca',1.7)}}
  if(g.sub==='fight')k.t-=dt;const f=k.t/k.T,near=Math.hypot(player.x-k.x,player.z-k.z);
  if((k.al-=dt)<0&&g.sub==='fight'){k.al=lerp(.34,1.5,f);const a=Math.atan2(k.x-player.x,-(k.z-player.z))+player.yaw;S.alarm(Math.sin(a)*.7,1-f)}
  kegG.position.y=k.y;for(const m of kegM)m.rotation.y+=dt*1.6;const pu=.5+.5*Math.sin(st.tt*lerp(22,7,f));beamM.uniforms.k.value=.2+.35*pu;kegG.userData.r.scale.setScalar(.9+.5*pu);kegG.userData.r.material.opacity=1-.6*pu;
  if(near<1.25&&k.y<1){const tot=st.ref+k.p,ex=Math.max(0,Math.round(tot-100));st.ref=Math.min(100,tot);st.coins+=ex;st.score+=200;st.kegs++;S.keg();burst(k.x,.8,k.z,34,[KC[k.k],0xffffff],4,.07,3,3,1);say('REFILL +'+k.p+'%',ex?'Distributore pieno: '+ex+'% in più = +'+ex+' 💰':'Slurp al '+Math.round(st.ref)+'%',1.9);kegEnd()}
  else if(k.t<=0){S.lost();burst(k.x,.8,k.z,14,[0x606870,KC[k.k]],2.4,.06,1,2,.8);pop('Botte sparita','v');kegEnd()}}
// ---------- Bottino ----------
const DROP={};const drops=[];
{const mk=(k,v,s,org)=>{const cube=newCube();cube.forEach(c=>c.setScalar(.75));const m=new T.InstancedMesh(voxGeo(v,s,org,{jit:.12}),voxMat({kind:'dyn',cube,rim:.8}),24);m.frustumCulled=false;m.count=0;scene.add(m);DROP[k]=m};
 const c=new Vox(11,11,3);c.cyl(2,5,5,0,5,3,glow(0xffc020,1));c.cyl(2,5,5,0,3.4,1,0xd89010);c.cyl(2,5,5,2,3.4,1,0xd89010);c.box(5,3,0,1,5,3,glow(0xffe880,2));mk('coin',c,.026,[5.5,0,1.5]);
 const b=new Vox(20,10,3);b.box(0,0,0,20,10,3,glow(0x3fa050,1));b.box(1,1,0,18,8,3,glow(0x68c070,1));b.box(8,2,0,4,6,3,0xe0ecc8);b.box(0,3,0,3,4,3,0xe8d890);mk('bill',b,.024,[10,0,1.5]);
 const d=new Vox(13,14,13);for(let y=0;y<14;y++){const r=y<9?y*.72:6.4-(y-9)*.9;d.box(0,y,0,13,1,13,(x,_,z)=>Math.abs(x-6)+Math.abs(z-6)<=r*1.25&&Math.max(Math.abs(x-6),Math.abs(z-6))<=r?glow((x+y+z)%3?0x40d8ff:0xc0f8ff,3):undefined)}mk('gem',d,.03,[6.5,0,6.5]);
 const a=new Vox(14,10,10);a.box(0,0,0,14,10,10,0x4a5a30);a.box(0,4,0,14,2,10,glow(0xffb020,2));mk('ammo',a,.03,[7,0,5]);
 const h=new Vox(10,14,10);h.cyl(1,5,0,5,4,12,(x,y)=>y>3&&y<9?glow(0xff3040,2):0xf0ead8);h.box(5,12,5,1,2,1,0xffffff);mk('hp',h,.032,[5.5,0,5.5])}
function drop(k,x,z,n=1){for(let i=0;i<n;i++){if(drops.length>70)drops.shift();drops.push({k,x,y:.9,z,vx:rnd(-2,2),vy:rnd(2.5,4.5),vz:rnd(-2,2),l:k==='gem'?60:24,r:rnd(6)})}}

// ---------- Stato ----------
const g={mode:'menu',paused:false,t:0};let st={};
const save={best:store.get('best',0)};
const player={x:0,y:1.65,z:7,vx:0,vz:0,yaw:0,pitch:0,bob:0};
const key={},touch={x:0,y:0,fire:false};
const fP=new Uint16Array(N),fM=new Uint16Array(N);
const PERKS=[
 {id:'dmg',i:'🌶️',n:'Salsa Extra Piccante',d:'+25% danni con tutte le armi',f:()=>st.dmg*=1.25},
 {id:'rate',i:'☕',n:'Caffè Quadruplo',d:'+25% velocità di fuoco',f:()=>st.rate*=.8},
 {id:'mag',i:'🧃',n:'Formato Maxi',d:'+40% colpi nel caricatore',f:()=>{st.mag*=1.4;for(const k of ORDER)st.ammo[k]=magOf(k)}},
 {id:'rel',i:'🧤',n:'Mani Unte',d:'Ricarica 35% più rapida',f:()=>st.rel*=.65},
 {id:'hp',i:'🍔',n:'Triplo Bacon',d:'+40 vita massima e cura completa',f:()=>{st.maxhp+=40;st.hp=st.maxhp}},
 {id:'spd',i:'🛼',n:'Pattini da Cameriere',d:'+15% velocità',f:()=>st.spd*=1.15},
 {id:'leech',i:'🩸',n:'Refill di Sangue',d:'Ogni eliminazione cura 3 vita',f:()=>st.leech+=3},
 {id:'bh',i:'🤯',n:'Testa Gassata',d:'I colpi alla testa letali esplodono',f:()=>st.bh++},
 {id:'crit',i:'🎯',n:'Occhio di Cassa',d:'+15% colpi critici (danno ×2,5)',f:()=>st.crit+=.15},
 {id:'coin',i:'🤑',n:'Mancia Generosa',d:'+60% denaro e calamita più larga',f:()=>{st.coinK*=1.6;st.mag2+=2}},
 {id:'tur',i:'🍟',n:'Friggitrice Armata',d:'Torretta automatica vicino al distributore',f:()=>{st.tur++;turret.visible=true}},
 {id:'ice',i:'🧊',n:'Ghiaccio Tritato',d:'I colpi rallentano i mostri',f:()=>st.ice=1},
 {id:'pierce',i:'🍢',n:'Spiedino',d:'I proiettili trapassano un mostro in più',f:()=>st.pierce++},
 {id:'rush',i:'🌀',n:'Zuccheri a Mille',d:'La Furia Slurp si carica il 50% più in fretta',f:()=>st.rushK*=1.5},
 {id:'armor',i:'🍳',n:'Grembiule di Ghisa',d:'Subisci il 30% di danni in meno',f:()=>st.armor=.7},
 {id:'thorn',i:'🌵',n:'Salsa al Cactus',d:'Chi ti colpisce si prende 120 danni',f:()=>st.thorn=120},
 {id:'plank',i:'🪵',n:'Assi di Ferro',d:'Barricate e porta resistono il doppio',f:()=>st.plankK=.5},
 {id:'fix',i:'🔨',n:'Martello Turbo',d:'Ripari le barricate 2,5 volte più in fretta',f:()=>st.fixK=2.5},
 {id:'drink',i:'🧋',n:'Cannuccia Larga',d:'Al distributore ti curi 2 volte più in fretta',f:()=>st.drinkK=2},
 {id:'mach',i:'🛡️',n:'Distributore Blindato',d:'I mostri bevono il 40% in meno',f:()=>st.machK=.6},
 {id:'gem',i:'💎',n:'Fiuto per i Diamanti',d:'Diamanti due volte più frequenti',f:()=>st.gemK=2},
 {id:'keg',i:'🛢️',n:'Fornitore di Fiducia',d:'Botti di refill più frequenti e 40% più lunghe',f:()=>{st.kegK=.55;st.kegLong=1.4;if(!st.keg)st.kegT*=.55}},
 {id:'combo',i:'⏱️',n:'Cassa Veloce',d:'La combo dura il doppio',f:()=>st.comboK=2},
 {id:'rushd',i:'🥤',n:'Bicchiere XXL',d:'La Furia Slurp dura 4 secondi in più',f:()=>st.rushD+=4},
 {id:'boom',i:'🧨',n:'Bollicine Instabili',d:'Esplosioni +35% raggio e danno',f:()=>st.boomK=1.35},
 {id:'ammo',i:'🎒',n:'Zaino del Fattorino',d:'+60% munizioni di riserva',f:()=>{st.resK=1.6;for(const k of ORDER)st.res[k]=Math.round(st.res[k]*1.6)}},
 {id:'life',i:'👼',n:'Ultima Goccia',d:'Una volta sola: invece di morire torni a 60 vita',f:()=>st.life=1}];
const turret=new T.Group();{const b=new Vox(20,16,18);b.box(0,0,0,20,16,18,(x,y,z)=>hash(x>>1,y>>1,z>>1)<.3?0x8a9296:0xa4acb0);b.box(0,10,0,20,2,18,0xc02820);b.box(3,15,3,14,1,12,glow(0xffb030,4));const h=new Vox(12,10,22);h.box(2,0,8,8,8,14,0xc02820);h.box(4,3,0,4,3,9,0x30383c);h.box(4,8,10,1,2,8,glow(0xffd040,3)).box(7,8,10,1,2,8,glow(0xffd040,3));const cu=newCube();turret.userData.cube=cu;const m=voxMat({kind:'dyn',cube:cu});const A=new T.Mesh(voxGeo(b,.045,[10,0,9]),m),B=new T.Mesh(voxGeo(h,.045,[6,0,14]),m);B.position.y=.78;turret.add(A,B);turret.position.set(2.6,0,10.6);turret.userData.head=B;turret.visible=false;scene.add(turret)}

function reset(){st={hp:100,maxhp:100,ref:100,wave:0,score:0,kills:0,heads:0,coins:0,gemsRun:0,dmg:1,rate:1,mag:1,rel:1,spd:1,leech:0,bh:0,crit:.05,coinK:1,mag2:0,tur:0,ice:0,pierce:0,rushK:1,armor:1,thorn:0,plankK:1,fixK:1,drinkK:1,machK:1,gemK:1,kegK:1,kegLong:1,comboK:1,rushD:7,boomK:1,resK:1,life:0,gems:0,kegs:0,keg:null,kegT:9,seen:{},rush:0,rushT:0,combo:0,comboT:0,bestCombo:0,ammo:{},res:{},lvl:{},own:new Set(['pistol']),w:'pistol',cool:0,reload:0,last:0,left:0,spawnT:0,breakT:0,shake:0,rec:0,hurtT:9,tt:0,slow:0,perks:{},startT:performance.now()};
  for(const k of ORDER){st.ammo[k]=WEAP[k].mag;st.res[k]=WEAP[k].res;st.lvl[k]=0}
  Object.assign(player,{x:0,z:7,yaw:0,pitch:0,vx:0,vz:0});horde.clear();drops.length=0;decal.count=di=0;kegG.visible=false;cls('keg','on',false);cls('kmk','on',false);for(const s of shells){s.l=0;s.m.visible=false}for(const h of holes){h.l=0;h.m.visible=false}turret.visible=false;for(const b of world.bars){b.n=5;b.hp=100;for(let j=0;j<5;j++)world.setPlank(b,j,1)}world.barrels.forEach(b=>world.setBarrel(b,true));G.uMood.value.setRGB(1,1,1);
  switchTo('pistol',true);hudWeapons()}
function start(){initAudio();torch.intensity=11;opt.name=$('nick').value.trim().slice(0,16);store.set('opt',opt);reset();g.mode='play';g.paused=false;show(null);document.body.classList.add('play');for(const k in key)key[k]=false;if(mobile){const e=document.documentElement;(e.requestFullscreen?.({navigationUI:'hide'})||Promise.reject()).then?.(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch?.(()=>{})}else lock();nextWave()}
const lock=()=>{if(!mobile&&!dbg)try{$('c').requestPointerLock()?.catch?.(()=>{})}catch{}};
function show(id){for(const k of['menu','cards','shop','over','pause'])cls(k,'on',k===id)}
let msgT=0;function say(a,b='',t=2.2){$('msg').innerHTML='';const h=document.createElement('b');h.textContent=a;const s=document.createElement('i');s.textContent=b;$('msg').append(h,s);$('msg').className='';void $('msg').offsetWidth;$('msg').className='on';msgT=t}
const pops=[...Array(6)].map(()=>{const d=document.createElement('div');d.className='pop';$('hud').append(d);return d});let pi=0;
function pop(t,c=''){const d=pops[pi++%6];d.textContent=t;d.className='pop';void d.offsetWidth;d.className='pop fly '+c;d.style.left=50+rnd(-7,9)+'%'}

// ---------- Ondate ----------
function nextWave(){st.wave++;const w=st.wave,boss=w%5===0;st.left=Math.min(56,5+w*3+(w>5?(w-5)*2:0));st.max=Math.min(mobile?11:15,5+w);st.spawnT=.5;st.boss=null;st.bossIn=boss?2.5:0;g.sub='fight';intensity(boss?3:w<3?1:2);S.wave();world.barrels.forEach(b=>!b.on&&world.setBarrel(b,true));
  G.uMood.value.setRGB(boss?1.25:1,boss?.5:1,boss?.45:1);
  say(boss?'IL DIRETTORE':'ONDATA '+w,boss?'«Niente refill senza scontrino!»':w===1?'Difendi il distributore di Slurp':w===2?'Attento al retro: c’è la porta laterale':w===3?'Il Bibitone esplode: colpiscilo da lontano':w===4?'È arrivata la mascotte…':pick(['Hanno ancora sete','Il turno è lungo','Nessuno ha pagato','Doppio straordinario']))}
function kind(){const w=st.wave,r=Math.random();if(w>=4&&r<.07+w*.004)return'burg';if(w>=3&&r<.18)return'fat';if(w>=2&&r<.18+Math.min(.3,w*.045))return'run';return pick(['a','b','c'])}
function spawn(k){const w=st.wave,first=w===1&&horde.live.length<4&&st.kills<4;for(let t=0;t<16;t++){const s=Math.random();let x,z;if(first){x=rnd(-8,8);z=rnd(-7.5,-4.5)}else if(w>1&&s<.2){x=rnd(-14,14);z=24.2}else if(w>1&&s<.3){x=(s<.25?-1:1)*14.8;z=rnd(4,20)}else if(s<.6){x=rnd(-14,14);z=w<3?-15.5:-23}else{x=(s<.8?-1:1)*14.8;z=rnd(-14,-4)}if(Math.hypot(x-player.x,z-player.z)<9||fM[cell(x,z)]>9000)continue;return horde.spawn(k,x,z,w)}return horde.spawn(k,rnd(-12,12),-23,w)}
const resMax=k=>WEAP[k].res*1.5*st.resK;
function waves(dt){if(g.sub==='fight'){if(st.bossIn>0&&(st.bossIn-=dt)<=0){st.boss=horde.spawn('boss',0,-22.5,st.wave,1+(st.wave/5-1)*.7);S.shout()}
    if(st.left>0&&(st.spawnT-=dt)<0&&horde.live.length<st.max){spawn(kind());st.left--;st.spawnT=Math.max(.32,1.5-st.wave*.09)*rnd(.6,1.3)}
    if(st.left<=0&&!(st.bossIn>0)&&!horde.live.some(e=>!e.dead)){g.sub='break';st.breakT=2.6;st.slow=.9;intensity(1);say('TURNO SUPERATO','+'+fmt(st.wave*150)+' punti',2.4);st.score+=st.wave*150;st.coins+=10+st.wave*5;S.card();G.uMood.value.setRGB(1,1,1)}}
  else if(g.sub==='break'&&(st.breakT-=dt)<=0){for(const k of st.own)if(WEAP[k].res!==Infinity)st.res[k]=Math.min(resMax(k),st.res[k]+Math.ceil(WEAP[k].res*.3*st.resK));st.hp=Math.min(st.maxhp,st.hp+25);st.ref=Math.min(100,st.ref+12);cards()}}
function release(){for(const k in key)key[k]=false;touch.x=touch.y=0;touch.fire=false;stick(null);if(document.pointerLockElement)document.exitPointerLock()}
function cards(){release();const ord=new Map(PERKS.map(p=>[p,(st.seen[p.id]||0)+Math.random()*.9])),p=PERKS.filter(p=>!st.perks[p.id]).sort((a,b)=>ord.get(a)-ord.get(b)).slice(0,3);if(!p.length){st.coins+=150;shop();return}g.mode='cards';for(const q of p)st.seen[q.id]=(st.seen[q.id]||0)+1;const box=$('cardbox');box.replaceChildren();p.forEach((k,i)=>{const b=document.createElement('button');b.className='card';b.style.animationDelay=i*.08+'s';for(const[t,v]of[['span',k.i],['b',k.n],['small',k.d]]){const e=document.createElement(t);e.textContent=v;b.append(e)}b.onclick=()=>{if(g.mode!=='cards')return;st.perks[k.id]=1;k.f();S.card();shop()};box.append(b)});show('cards')}
const upCost=k=>Math.round((WEAP[k].gem?90:k==='pistol'?40:60)*Math.pow(1.6,st.lvl[k])/10)*10;
function shop(){g.mode='shop';show('shop');drawShop()}
function drawShop(){txt('shopCoins',fmt(st.coins));txt('shopGems',fmt(st.gems));const box=$('shopbox');box.replaceChildren();for(const k of ORDER){const w=WEAP[k],own=st.own.has(k),d=document.createElement('div');d.className='item'+(w.gem?' gem':'')+(own?' own':'');const L=st.lvl[k],max=L>=6,cost=own?upCost(k):w.gem||w.price,can=own?!max&&st.coins>=cost:w.gem?st.gems>=cost:st.coins>=cost;
    const ic=document.createElement('span');ic.textContent=w.ico;const tx=document.createElement('div');const b=document.createElement('b');b.textContent=w.name;const s=document.createElement('small');const nx=UPS[L];s.textContent=own?(max?'Al massimo · ':'Liv. '+(L+1)+'/7 · ')+(max?w.evo:nx[0]+': '+(nx[1]||w.evo)):w.desc;tx.append(b,s);const bt=document.createElement('button');bt.disabled=!can;bt.textContent=own?(max?'MAX':'⬆ 💰 '+cost):(w.gem?'💎 ':'💰 ')+cost;bt.onclick=()=>buy(k);d.append(ic,tx,bt);box.append(d)}
  const h=$('buyHp');h.disabled=st.coins<40||st.hp>=st.maxhp;const r=$('buyRef');r.disabled=st.coins<50||st.ref>=100}
function buy(k){const w=WEAP[k];if(st.own.has(k)){const c=upCost(k);if(st.coins<c||st.lvl[k]>=6)return;st.coins-=c;st.lvl[k]++}else if(w.gem){if(st.gems<w.gem)return;st.gems-=w.gem;st.own.add(k);st.w=k}else{if(st.coins<w.price)return;st.coins-=w.price;st.own.add(k);st.w=k}
  st.ammo[k]=magOf(k);st.res[k]=Math.max(st.res[k],w.res*st.resK);S.card();drawShop();hudWeapons()}
function resume(){g.mode='play';show(null);switchTo(st.w,true);hudWeapons();lock();nextWave()}

// ---------- Armi ----------
const stOf=k=>stats(k,st.lvl[k],st),magOf=k=>stOf(k).mag;
const V=()=>new T.Vector3(),o=V(),d=V(),e1=V(),e2=V(),tmp=V(),mzp=V(),fwd=V(),qn=new T.Quaternion();
function switchTo(k,force){if(!st.own.has(k)||(k===st.w&&!force))return;st.w=k;st.reload=0;st.draw=.28;for(const q of ORDER)guns[q].visible=q===k;S.dry();hudWeapons()}
function cycle(n){const a=ORDER.filter(k=>st.own.has(k));switchTo(a[(a.indexOf(st.w)+n+a.length)%a.length])}
function reload(){const k=st.w,w=WEAP[k];if(st.reload>0||st.ammo[k]>=magOf(k)||st.res[k]<=0)return;st.reload=st.rl=stOf(k).rel;S.reload()}
const setO=()=>{o.set(player.x,cam.position.y,player.z);d.set(0,0,-1).applyQuaternion(cam.quaternion)};
function assist(){ // bersaglio vicino al mirino (solo touch o opzione)
  let b=null,ba=mobile?.085:.0;if(!ba)return null;for(const e of horde.live){if(e.dead)continue;horde.posOf(e,e.t.k==='burg'?0:1,tmp);tmp.y+=.18;const head=true;for(const h of[0,-.55]){e1.copy(tmp);e1.y+=h*(e.t.scale||1);e1.sub(o);const l=e1.length();if(l>26)continue;const a=e1.multiplyScalar(1/l).angleTo(d);if(a<ba*(l<5?1.7:1)&&rayWorld(o,e1,l)>l-.3){ba=a;b=b||V();b.copy(e1)}}}return b}
function fire(){const k=st.w,w=WEAP[k];if(st.cool>0||st.reload>0||st.draw>0)return;if(st.ammo[k]<=0){if(st.res[k]>0)reload();else{S.dry();st.cool=.3;const alt=ORDER.filter(q=>st.own.has(q)&&(st.ammo[q]>0||st.res[q]>0)).pop();if(alt)switchTo(alt)}return}
  const q=stOf(k),D=q.dmg*(st.rushT>0?2:1),heavy=w.kick>.03;if(!(st.rushT>0))st.ammo[k]--;st.cool=Math.max(st.cool,-(st.rdt||0))+q.rate*(st.rushT>0?.7:1);st.last=0;st.shots=(st.shots||0)+1;if(!w.cone||st.shots%2)S[k==='mini'||k==='tesla'?'smg':k]();if(k==='tesla')S.head(0);
  setO();const as=assist();if(as)d.lerp(as,.92).normalize();guns[k].userData.mz.getWorldPosition(mzp);
  if(!w.cone){flash.visible=true;flash.position.copy(mzp);flash.quaternion.copy(cam.quaternion);flash.rotateZ(rnd(6));flash.scale.setScalar(heavy?.72:k==='mini'||k==='smg'?.38:.46);flash.material.color.set(k==='tesla'?0x60c0ff:k==='hole'?0xc060ff:0xffd090).multiplyScalar(1.5);st.fl=.04}
  boomL.color.set(k==='tesla'||k==='gran'?0x60b0ff:k==='hole'?0xb050ff:k==='flame'?0xff7020:0xffb060);boomL.position.copy(mzp).addScaledVector(d,w.cone?2.2:1.1);boomV=Math.max(boomV,heavy?17:w.cone?13:8);
  st.rec=Math.min(.16,st.rec+w.kick*(mobile?.55:1));st.kb=Math.min(1,(st.kb||0)+(heavy?1:w.cone?.12:.45));st.shake=Math.max(st.shake,w.kick*3.2);if(heavy&&navigator.vibrate)navigator.vibrate(18);
  if(!w.gem&&!w.cone)part(mzp.x-d.x*.25,mzp.y,mzp.z-d.z*.25,d.z*1.8+rnd(-.4,.4),rnd(1.6,2.6),d.x*1.8+rnd(-.4,.4),.009,.9,k==='shotgun'?0xd02818:0xe0a030,.8);
  if(w.cone){const R0=w.range*(q.evo&&k==='flame'?1.5:1),ice=k==='gran';for(let i=0;i<(mobile?2:4);i++){const v=R0*rnd(1.5,2.1);part(mzp.x,mzp.y,mzp.z,d.x*v+rnd(-1.3,1.3),d.y*v+rnd(-.8,1),d.z*v+rnd(-1.3,1.3),rnd(.05,.15),rnd(.35,.55),pick(ice?[0xa0f0ff,0x60c8ff,0xffffff]:[0xffd040,0xff8018,0xff4008]),ice?1.6:4,ice?3:-3)}
    for(const e of[...horde.live]){if(e.dead)continue;horde.posOf(e,0,tmp);tmp.y+=.2;e1.copy(tmp).sub(o);const l=e1.length();if(l>R0||l<.01)continue;e1.multiplyScalar(1/l);if(e1.angleTo(d)>w.cone+(l<2.2?.45:0)||rayWorld(o,e1,l)<l-.3)continue;const dv=e1.clone();
      if(ice){e.slow=2.2;if(!e.t.boss&&!(e.frz>0)&&(e.cold+=.15)>=1){e.cold=0;e.frz=3;S.freeze(0);burst(tmp.x,tmp.y,tmp.z,10,[0xa0f0ff,0xffffff],2,.05,2)}}else{e.burn=2.6;e.burnD=q.dmg*1.6}
      dmgZ(e,0,D,dv,tmp.x,tmp.y,tmp.z,ice?'ice':'burn')}return}
  if(w.boom||w.bounce||w.vortex){const n=q.evo&&!w.vortex?3:1;for(let i=0;i<n;i++){const s=shells.find(s=>s.k===k&&s.l<=0);if(!s)break;const a=(i-(n-1)/2)*.16;s.m.position.copy(mzp);s.v.set(d.x*Math.cos(a)-d.z*Math.sin(a),d.y,d.x*Math.sin(a)+d.z*Math.cos(a)).multiplyScalar(w.bounce?21:w.vortex?17:24);if(!w.bounce)s.v.y+=2.2;s.l=w.bounce?2.6:3;s.D=D;s.evo=q.evo;s.left=(w.bounce||0)+st.pierce;s.seen=new Set();s.m.rotation.set(0,0,0);s.m.visible=true}return}
  if(w.chain){let r=horde.ray(o,d,45),t=rayWorld(o,d,r?r.t:45);e2.copy(o).addScaledVector(d,r&&t>=r.t?r.t:t);zap(mzp,e2);if(r&&t>=r.t){let cur=r.e,seen=new Set();hit(r,D,d);seen.add(cur);const from=e2.clone();for(let i=0;i<w.chain+st.pierce+(q.evo?6:0);i++){let n=null,bd=5.5;for(const e of horde.live)if(!e.dead&&!seen.has(e)){const q=Math.hypot(e.pos.x-from.x,e.pos.z-from.z);if(q<bd){bd=q;n=e}}if(!n)break;seen.add(n);horde.posOf(n,1,tmp);zap(from,tmp);from.copy(tmp);dmgZ(n,0,D*.7,d,tmp.x,tmp.y,tmp.z)}}else burst(e2.x,e2.y,e2.z,6,0x80d0ff,2,.03,3);return}
  const pel=w.pel+(q.evo?k==='shotgun'?7:k==='pistol'?1:0:0),dir=new T.Vector3();for(let i=0;i<pel;i++){const sp=(w.spread+(pel>1&&w.pel===1?.012:0))*(mobile&&w.pel===1?.6:1);dir.copy(d);dir.x+=rnd(-sp,sp);dir.y+=rnd(-sp,sp);dir.z+=rnd(-sp,sp);dir.normalize();const wt=rayWorld(o,dir,60);let left=1+st.pierce+(w.pierce||0)+(q.evo?k==='smg'?2:k==='sniper'?30:0:0),seen=null,end=wt;
    let bt=1e9,bb=null;for(const b of world.barrels)if(b.on){const dx=b.x-o.x,dy=.5-o.y,dz=b.z-o.z,tc=dx*dir.x+dy*dir.y+dz*dir.z;if(tc>0&&tc<wt){const q=dx*dx+dy*dy+dz*dz-tc*tc;if(q<.2&&tc<bt){bt=tc;bb=b}}}
    let last=0;while(left-->0){const r=horde.ray(o,dir,Math.min(wt,bt),seen);if(!r)break;hit(r,D*(w.pel>1?Math.max(.35,1-r.t/22):1),dir);last=end=r.t;(seen=seen||new Set()).add(r.e);if(left>0)end=wt}
    if(end>=bt){end=bt;boomBarrel(bb)}
    e2.copy(o).addScaledVector(dir,end);if(end===wt&&wt<59){burst(e2.x,e2.y,e2.z,w.pel>1?2:4,[0xb0a890,0x807868],1.4,.03,1,.8,.5);if(i<3)part(e2.x,e2.y,e2.z,rnd(-2,2),rnd(1,3),rnd(-2,2),.018,.3,0xffc050,4)}
    if(i<4)tracer(mzp,e2,k==='sniper'?0x60d8ff:0xffb850,w.pel>1?.007:k==='sniper'?.03:k==='magnum'?.018:.011,k==='sniper'?.16:.06);
    if(q.evo&&(k==='magnum'||(k==='mini'&&st.shots%8===0))){const t=last||end;explode(o.x+dir.x*t,Math.max(.3,o.y+dir.y*t),o.z+dir.z*t,k==='mini'?2.1:1.9,D*(k==='mini'?3:.6),.4)}}}
// proiettili in volo
function near(p,skip,R0){let b=null,bd=R0;for(const e of horde.live)if(!e.dead&&!skip.has(e)){const q=Math.hypot(e.pos.x-p.x,e.pos.z-p.z);if(q<bd&&q>.05){tmp.set(e.pos.x-p.x,1.15-p.y,e.pos.z-p.z);const l=tmp.length();tmp.multiplyScalar(1/l);if(rayWorld(p,tmp,l)>l-.3){bd=q;b=e}}}return b}
function fly(dt){const dv=new T.Vector3();for(const s of shells)if(s.l>0){s.l-=dt;const p=s.m.position,q=s.v.length();dv.copy(s.v).multiplyScalar(1/q);const step=q*dt,h=horde.ray(p,dv,step+.2,s.k==='pizza'?s.seen:null),w=rayWorld(p,dv,step+.1),wall=w<step+.09;
    if(s.k==='pizza'){s.m.rotation.y+=dt*22;if(h&&h.t<=w){const e=h.e,X=p.x+dv.x*h.t,Y=p.y+dv.y*h.t,Z=p.z+dv.z*h.t;s.seen.add(e);p.set(X,Y,Z);horde.wound(e,h.i,h.lx,h.ly,h.lz,.08);if(h.i>1)horde.sever(e,h.i,dv.x*3,1.5,dv.z*3);dmgZ(e,h.i,s.D,dv,X,Y,Z);S.boing(0);
          if(s.left--<=0)s.l=0;else{let n=near(p,s.seen,11);if(!n){s.seen=new Set([e]);n=near(p,s.seen,11)}if(n)s.v.set(n.pos.x-p.x,1.2-p.y,n.pos.z-p.z).normalize().multiplyScalar(21);s.l=Math.max(s.l,1)}}
      else if(wall){S.boing(0);burst(p.x,p.y,p.z,4,[0xf0c040,0xc88a40],1.6,.04);if(s.left--<=0)s.l=0;else{const n=near(p,s.seen,14);if(n)s.v.set(n.pos.x-p.x,1.2-p.y,n.pos.z-p.z).normalize().multiplyScalar(21);else{s.v.multiplyScalar(-1);s.v.y=0;s.v.applyAxisAngle(tmp.set(0,1,0),rnd(-.8,.8))}}}
      else p.addScaledVector(s.v,dt);if(s.l<=0)s.m.visible=false;else part(p.x,p.y,p.z,rnd(-.4,.4),rnd(.3),rnd(-.4,.4),.035,.35,pick([0xf0c040,0xd02818]),2,3);continue}
    if(h||wall||s.l<=0){s.l=0;s.m.visible=false;if(s.k==='hole'){const v=holes.find(v=>v.l<=0)||holes[0];v.x=p.x-dv.x*.5;v.z=p.z-dv.z*.5;v.l=v.T=2.4;v.R=WEAP.hole.vortex*(s.evo?1.5:1);v.D=s.D;v.m.visible=true;S.vortex(0);st.shake=Math.max(st.shake,.15)}else explode(p.x,Math.max(.4,p.y),p.z,WEAP.cannon.boom,s.D)}
    else{p.addScaledVector(s.v,dt);s.v.y-=9*dt;s.m.rotation.x+=dt*9;part(p.x,p.y,p.z,rnd(-.5,.5),rnd(.5),rnd(-.5,.5),.05,.4,pick(s.k==='hole'?[0xb040ff,0xff40c0]:[0xff3060,0x40ffd0]),3,2)}}
  for(const v of holes)if(v.l>0){v.l-=dt;v.s=(v.s||0)-dt;if(v.s<0){v.s=.7;S.vortex(clamp((v.x-player.x)/10,-.6,.6))}const k=Math.min(1,(v.T-v.l)*4)*(v.l<.25?v.l*4:1);v.m.position.set(v.x,1.25,v.z);v.m.scale.setScalar(Math.max(.01,k)*(v.R/5.5));v.d.quaternion.copy(cam.quaternion);v.d.rotateZ(-v.l*9);
    for(let i=0;i<2;i++){const a=rnd(6.28),r=rnd(2,v.R*.8);part(v.x+Math.cos(a)*r,rnd(.2,2.4),v.z+Math.sin(a)*r,-Math.cos(a)*r*2.4-Math.sin(a)*3,rnd(-.3,.3),-Math.sin(a)*r*2.4+Math.cos(a)*3,.05,.38,pick([0xc060ff,0xff60d0,0xffffff]),3,0)}
    for(const e of horde.live)if(!e.dead){const x=v.x-e.pos.x,z=v.z-e.pos.z,q=Math.hypot(x,z);if(q<v.R&&q>.25){const f=(e.t.boss?1.6:7.5)*(1.15-q/v.R)*dt/q;e.pos.x+=x*Math.min(f,.9);e.pos.z+=z*Math.min(f,.9);e.stag=.2;e.vx*=.6;e.vz*=.6;if(!e.t.boss)e.atk=0}}
    if(v.l<=0){v.m.visible=false;explode(v.x,1.1,v.z,v.R*.72,v.D,1.2)}}
  // chi brucia continua a bruciare
  for(const e of[...horde.live])if(!e.dead&&e.burn>0){e.burn-=dt;if((e.burnT-=dt)<0){e.burnT=.28;horde.posOf(e,0,tmp);const X=tmp.x,Y=tmp.y,Z=tmp.z;for(let i=0;i<3;i++)part(X+rnd(-.25,.25),Y+rnd(-.5,.5),Z+rnd(-.25,.25),0,rnd(1,2),0,rnd(.05,.1),.45,pick([0xffc030,0xff6010]),4,-2);dv.set(0,0,0);dmgZ(e,0,e.burnD,dv.clone(),X,Y,Z,'burn')}}}
function zap(a,b){let p=a.clone(),n=5;for(let i=1;i<=n;i++){const q=a.clone().lerp(b,i/n);if(i<n){q.x+=rnd(-.22,.22);q.y+=rnd(-.22,.22);q.z+=rnd(-.22,.22)}tracer(p,q,0x60c0ff,.028,.13);p=q}burst(b.x,b.y,b.z,5,0xa0e0ff,2.4,.03,4,1,.4)}
function hit(r,D,dv){e2.copy(o).addScaledVector(dv,r.t);horde.wound(r.e,r.i,r.lx,r.ly,r.lz,WEAP[st.w].pel>1?.075:.062);dmgZ(r.e,r.i,D,dv,e2.x,e2.y,e2.z)}
let hs=0;
function dmgZ(e,i,D,dv,x,y,z,src){if(e.dead)return;const head=i===1,crit=Math.random()<st.crit;let k=head?(e.t.k==='burg'?1.4:e.t.boss?1.7:2.6):i>1?.72:1;if(crit)k*=2.5;D*=k;e.hp-=D;e.php[i]-=D;e.u.uHit.value=.7;e.stag=e.t.boss?0:Math.max(e.stag,.14);if(st.ice&&!src)e.slow=1.6;const soft=src==='burn'||src==='ice';
  const c=e.t.boom?[0x8aff40,0x60c020]:[0x7a1410,0x5a0e0a,0x8a2018];if(!soft)burst(x,y,z,head?9:5,c,1.9,.045,e.t.boom?1.6:1,1.2);const pan=Math.sin(Math.atan2(e.pos.x-player.x,-(e.pos.z-player.z))+player.yaw)*.6;
  if(hs<=0&&!soft){(head?S.head:S.hit)(pan);hs=.045}st.hit=.12;st.hitH=head;const vx=dv.x*3,vz=dv.z*3;
  if(e.t.boom&&e.hp<=0){explodeZ(e,head);return}
  if(e.php[i]<=0&&i>1&&!e.sev[i]){horde.sever(e,i,vx,1,vz);S.gib(pan);burst(x,y,z,8,c,2.4,.05)}
  if(e.hp<=0)die(e,head,dv,pan,c,src)}
function die(e,head,dv,pan,c,src){if(e.dead)return;const frz=e.frz>0;const big=WEAP[st.w].pel>1||src==='boom';horde.kill(e,dv.x,dv.z,big?3.6:1.7);horde.posOf(e,1,tmp);const X=tmp.x,Y=tmp.y+.2,Z=tmp.z;
  if(head||(big&&Math.random()<.4)){if(Math.random()<.55||src==='boom')horde.sever(e,1,dv.x*3,2,dv.z*3);else{e.sev[1]=1;e.B[1].scale.setScalar(.0001);burst(X,Y,Z,24,e.t.k==='burg'?[0xc8843c,0x5a9a38,0xf0b028,0x6a1410]:[0x7d8c62,0x6b7a54,0x7a1410,0xc8c098,0x5a0e0a],3.6,.075,1,2.5,1.3)}S.gib(pan)}
  if(frz){e.frz=0;burst(X,1,Z,22,[0xa0f0ff,0x60c8ff,0xffffff],3.4,.08,2,2,1);S.freeze(pan);for(const i of[2,4,6,8])horde.sever(e,i,rnd(-3,3),2,rnd(-3,3))}
  if(src==='boom')for(const i of[2,4,6,8])if(Math.random()<.55)horde.sever(e,i,dv.x*4,3,dv.z*4);
  splat(e.pos.x+dv.x*.4,e.pos.z+dv.z*.4,1.5*(e.t.scale||1));if(!mobile)splat(e.pos.x+dv.x*1.1,e.pos.z+dv.z*1.1,.9);
  st.kills++;if(head)st.heads++;st.combo=st.comboT>0?st.combo+1:1;st.comboT=3.2*st.comboK;st.bestCombo=Math.max(st.bestCombo,st.combo);const mult=Math.min(5,1+Math.floor(st.combo/4)*.5),pts=Math.round(100*e.t.val*mult*(head?1.5:1)/10)*10;st.score+=pts;pop((head?'TESTA! ':'')+'+'+pts,head?'h':'');if(st.combo>=8&&st.combo%8===0){say(pick(['STRAGE!','SENZA RESTO!','MENÙ COMPLETO!','DOPPIO FORMATO!']),'Combo ×'+st.combo,1.2)}
  if(!(st.rushT>0)){const was=st.rush;st.rush=Math.min(100,st.rush+5.5*st.rushK*(head?1.4:1));if(was<100&&st.rush>=100){say('FURIA PRONTA',mobile?'Tocca 🥤':'Premi Q',1.5);S.pick()}}
  if(st.leech)st.hp=Math.min(st.maxhp,st.hp+st.leech);
  loot(e);if(st.bh&&head&&src!=='boom')explode(X,Y-.4,Z,2.1,75*st.dmg,.55);if(frz&&src!=='boom'&&st.lvl.gran>5)explode(X,1,Z,2.6,140*st.dmg,.45);if(e===st.boss){st.slow=1.4;st.shake=.5;say('LICENZIATO!','Il direttore è a terra',2.5);S.boom()}}
function loot(e){const x=e.pos.x,z=e.pos.z,v=e.t.val,r=Math.random();if(e.t.boss){drop('gem',x,z,3+(st.wave>5?1:0));drop('bill',x,z,6);drop('coin',x,z,8);drop('hp',x,z,1);return}
  if(r<.42)drop('coin',x,z,1+(Math.random()*2.4|0));else if(r<.55+v*.015)drop('bill',x,z,1);if(Math.random()<(e.t.k==='burg'?.4:e.t.k==='fat'?.2:.065)*st.gemK)drop('gem',x,z,1);if(Math.random()<.07)drop('ammo',x,z,1);if(Math.random()<(st.hp<45?.11:.035))drop('hp',x,z,1)}
function take(p){const k=p.k;if(k==='coin'){st.coins+=Math.round(5*st.coinK);S.pick()}else if(k==='bill'){const n=Math.round(20*st.coinK);st.coins+=n;S.pick();pop('+'+n+' 💰','m')}else if(k==='gem'){st.gems++;st.gemsRun++;S.card();pop('💎 DIAMANTE!','g')}else if(k==='hp'){st.hp=Math.min(st.maxhp,st.hp+30);S.slurp();pop('+30 VITA','v')}else{for(const w of st.own)if(WEAP[w].res!==Infinity)st.res[w]=Math.min(resMax(w),st.res[w]+Math.ceil(WEAP[w].res*.35*st.resK));S.reload();pop('MUNIZIONI','m')}}
function explode(x,y,z,r,D,pow=1){r*=st.boomK;D*=st.boomK;const ev=new T.Vector3();boomL.position.set(x,y+.6,z);boomL.color.set(0xff9030);boomV=220*pow;st.shake=Math.max(st.shake,clamp(1.2-Math.hypot(x-player.x,z-player.z)/14,0,1)*.42*pow);S.boom(0);if(navigator.vibrate)navigator.vibrate(40);
  burst(x,y,z,30*pow,[0xffd060,0xff8020,0xff4010],5.5,.11,3.5,3,.55);burst(x,y,z,16*pow,[0x403830,0x282420],4,.13,1,3.5,1.3);
  for(const e of[...horde.live]){if(e.dead)continue;const dx=e.pos.x-x,dz=e.pos.z-z,q=Math.hypot(dx,dz);if(q<r+.4){const l=q||1;ev.set(dx/l,.4,dz/l);dmgZ(e,0,D*(1-.55*q/(r+.4)),ev.clone(),e.pos.x,1,e.pos.z,'boom')}}
  for(const b of world.barrels)if(b.on&&Math.hypot(b.x-x,b.z-z)<r)setTimeout(()=>boomBarrel(b),130)}
function boomBarrel(b){if(!b||!b.on)return;world.setBarrel(b,false);explode(b.x,.6,b.z,4.4,260+st.wave*22);const q=Math.hypot(b.x-player.x,b.z-player.z);if(q<3.4)hurt(26*(1-q/4),b)}
function explodeZ(e,head){if(e.dead)return;const{x,z}=e.pos;die(e,head,new T.Vector3(0,1,0),0,[0x8aff40],'boom');for(let i=0;i<6;i++)if(!e.sev[i])horde.sever(e,i,rnd(-3,3),3,rnd(-3,3));horde.free(e);burst(x,1.1,z,40,[0x9aff40,0x60c020,0xd0ff90],5,.10,2.2,3,1.1);const q=Math.hypot(x-player.x,z-player.z);if(q<2.7)hurt(24*(1-q/3.6),{x,z});explode(x,1,z,3.1,130+st.wave*12,.6)}
function hurt(n,from,e){if(g.mode!=='play')return;n*=st.armor*(st.rushT>0?.4:1);st.hp-=n;if(st.thorn&&e&&!e.dead){const q=Math.hypot(e.pos.x-player.x,e.pos.z-player.z)||1;dmgZ(e,0,st.thorn,new T.Vector3((e.pos.x-player.x)/q,.2,(e.pos.z-player.z)/q),e.pos.x,1.2,e.pos.z,'thorn')}st.hurtT=0;st.dmgV=Math.min(1,(st.dmgV||0)+.35+n*.015);st.shake=Math.max(st.shake,.12+n*.005);S.hurt();if(navigator.vibrate)navigator.vibrate(50);const a=Math.atan2(from.x-player.x,-(from.z-player.z))+player.yaw;$('dir').style.transform=`translate(-50%,-50%) rotate(${a}rad)`;st.dirT=.7;if(st.hp<=0){if(st.life){st.life=0;st.hp=60;say('ULTIMA GOCCIA','Sei tornato in piedi',1.8);S.slurp();explode(player.x,1,player.z,4,220,.8)}else over('Ti hanno bevuto.')}}
function rush(){if(st.rush<100||st.rushT>0||g.mode!=='play')return;st.rush=0;st.rushT=st.rushD;S.slurp();say('FURIA SLURP!','Danni doppi, colpi infiniti',1.6);st.ammo[st.w]=magOf(st.w);st.reload=0}

// ---------- Fine partita ----------
let shot=null,wantShot=false;
function over(why){if(g.mode==='over')return;g.mode='over';wantShot=true;st.hp=Math.max(0,st.hp);S.over();intensity(0);slowmo(1);document.body.classList.remove('play');release();
  const rec=st.score>save.best;if(rec){save.best=st.score;store.set('best',st.score)}const runs=store.get('runs',[]);runs.push({n:opt.name||'Anonimo',s:st.score,w:st.wave});runs.sort((a,b)=>b.s-a.s);store.set('runs',runs.slice(0,10));
  txt('ovWhy',why);txt('ovScore',fmt(st.score));let t=rec?'NUOVO RECORD!':'Record: '+fmt(save.best);if(chal.s)t=st.score>chal.s?'HAI BATTUTO '+(chal.n||'LA SFIDA')+'!':'Ti mancano '+fmt(chal.s-st.score)+' punti per battere '+(chal.n||'la sfida');txt('ovRec',t);
  txt('ovWave',st.wave);txt('ovKills',st.kills);txt('ovHeads',st.heads);txt('ovCombo','×'+st.bestCombo);txt('ovGems','+'+st.gemsRun+' 💎');setTimeout(()=>{if(g.mode==='over')show('over')},900)}
function card(){const c=document.createElement('canvas'),X=1080,Y=1350;c.width=X;c.height=Y;const q=c.getContext('2d');q.fillStyle='#070a0c';q.fillRect(0,0,X,Y);if(shot){const s=Math.max(X/shot.width,820/shot.height);q.drawImage(shot,(X-shot.width*s)/2,(820-shot.height*s)/2,shot.width*s,shot.height*s)}const gr=q.createLinearGradient(0,420,0,860);gr.addColorStop(0,'#070a0c00');gr.addColorStop(1,'#070a0c');q.fillStyle=gr;q.fillRect(0,420,X,500);
  q.textAlign='center';const t=(s,y,z,f,sh)=>{q.font=`900 ${z}px Impact,"Arial Black",sans-serif`;if(sh){q.fillStyle=sh;q.fillText(s,X/2+6,y+7)}q.fillStyle=f;q.fillText(s,X/2,y,X-90)};t('REFILL OF THE DEAD',150,104,'#f2be32','#7a1c14');t(fmt(st.score),900,210,'#ffffff','#7a1c14');t('PUNTI',960,44,'#f2be32');t(`ONDATA ${st.wave}   ·   ${st.kills} MOSTRI   ·   ${st.heads} TESTE`,1050,50,'#d8d2b8');t('RIESCI A BATTERMI?',1190,96,'#ff5038');t(location.host+location.pathname.replace(/\/$/,''),1275,34,'#a8a490');return c}
async function share(){const u=new URL(location.origin+location.pathname);u.searchParams.set('s',st.score);if(opt.name)u.searchParams.set('n',opt.name);const text=`Ho fatto ${fmt(st.score)} punti a REFILL OF THE DEAD, ondata ${st.wave}. Riesci a battermi?`;const blob=await new Promise(r=>card().toBlob(r,'image/jpeg',.9));const f=new File([blob],'refill-of-the-dead.jpg',{type:'image/jpeg'});
  try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],text:text+' '+u});return}if(navigator.share){await navigator.share({text,url:u.href});return}}catch(e){if(e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='refill-of-the-dead.jpg';a.click();try{await navigator.clipboard.writeText(text+' '+u);txt('btShare','LINK COPIATO ✓')}catch{}}
const chal={s:clamp(parseInt(qs.get('s'))||0,0,1e8),n:(qs.get('n')||'').slice(0,16)};

// ---------- Aggiornamento ----------
function hudWeapons(){const a=ORDER.filter(k=>st.own.has(k)),b=$('slots');b.replaceChildren(...a.map((k,i)=>{const s=document.createElement('span');s.textContent=(mobile?'':i+1+' ')+WEAP[k].ico;s.className=k===st.w?'on':'';return s}));txt('wname',WEAP[st.w].name+(st.lvl[st.w]?' +'+st.lvl[st.w]:''))}
let flowT=0,swap=0,lookX=0,lookY=0,hintT=0;const frus=new T.Frustum(),pm=new T.Matrix4();
function move(dt){let f=(key.w||key.arrowup?1:0)-(key.s||key.arrowdown?1:0)-touch.y,s=(key.d?1:0)-(key.a?1:0)+touch.x;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}const run=key.shift||(mobile&&-touch.y>.9),sp=4.3*st.spd*(run&&f>0?1.38:1)*(st.rushT>0?1.25:1);
  if(key.arrowleft)player.yaw+=dt*2.2;if(key.arrowright)player.yaw-=dt*2.2;
  const sn=Math.sin(player.yaw),cs=Math.cos(player.yaw),tx=(-sn*f+cs*s)*sp,tz=(-cs*f-sn*s)*sp,k=Math.min(1,dt*13);player.vx+=(tx-player.vx)*k;player.vz+=(tz-player.vz)*k;player.x+=player.vx*dt;player.z+=player.vz*dt;slide(player,.34);
  for(const e of horde.live)if(!e.dead){const dx=player.x-e.pos.x,dz=player.z-e.pos.z,q=dx*dx+dz*dz,r=.62*(e.t.scale||1);if(q<r*r&&q>1e-5){const w=Math.sqrt(q);player.x+=dx/w*(r-w)*.6;player.z+=dz/w*(r-w)*.6}}
  player.x=clamp(player.x,PL.x0,PL.x1);player.z=clamp(player.z,PL.z0,PL.z1);const v=Math.hypot(player.vx,player.vz),was=Math.floor(player.bob/Math.PI);player.bob+=v*dt*2.05;if(Math.floor(player.bob/Math.PI)!==was&&v>1)S.step();player.v=v}
function camera(dt){cam.position.set(player.x,1.65+Math.abs(Math.sin(player.bob))*.05*Math.min(1,player.v/4)-.02,player.z);st.rec*=Math.pow(.0006,dt);st.shake*=Math.pow(.004,dt);const q=st.shake;player.pitch=clamp(player.pitch,-1.35,1.35);cam.rotation.set(player.pitch+st.rec+rnd(-q,q)*.12,player.yaw+rnd(-q,q)*.12,rnd(-q,q)*.08-(player.vx*Math.cos(player.yaw)-player.vz*Math.sin(player.yaw))*.0028);
  const fv=baseFov+(st.rushT>0?8:0)+(player.v>5?3:0);if(Math.abs(cam.fov-fv)>.1){cam.fov=lerp(cam.fov,fv,Math.min(1,dt*6));cam.updateProjectionMatrix()}
  const m=guns[st.w];lookX=lerp(lookX,0,Math.min(1,dt*9));lookY=lerp(lookY,0,Math.min(1,dt*9));st.kb=(st.kb||0)*Math.pow(.0002,dt);st.draw=Math.max(0,(st.draw||0)-dt);const b=Math.min(1,player.v/4),rl=st.reload>0?Math.sin(Math.min(1,(1-st.reload/st.rl))*Math.PI):0,por=W<H;
  m.position.set((por?.075:.135)+Math.cos(player.bob)*.007*b+lookX,-.125-Math.abs(Math.sin(player.bob))*.008*b-rl*.09-st.draw*.55+lookY,-.27+st.kb*.05);m.rotation.set(st.kb*.13-rl*.55-st.draw*1.6,.05+lookX*2,rl*.5);if(st.w==='mini'&&st.cool>0)m.rotation.z+=rnd(-.012,.012)}
const ctx={low:mobile,machine:MACHINE,get bars(){return world.bars},zspeed:1,groan(e,d){if(d<17&&g.mode==='play')S.groan(clamp((e.pos.x-player.x)*Math.cos(player.yaw)/8,-.8,.8),clamp(.5-d*.028,.05,.5),e.t.boss?.6:e.t.k==='run'?1.6:1)},hurt,los(p,dx,dz,l){if(l<.4)return true;tmp.set(dx/l,0,dz/l);e2.set(p.x,1.35,p.z);return rayWorld(e2,tmp,l)>l-.12},explodeZ:e=>explodeZ(e,false),splat,
  hitMachine(n){if(g.mode!=='play')return;st.ref-=n*st.machK;st.mT=.5;S.plank(0);burst(rnd(-1,1),1.4,12.2,6,[0xff2a6a,0x25e0ff,0x50ff60],2,.05,2);if(st.ref<=0){st.ref=0;over('Il distributore è a secco.')}else if(st.ref<35&&!(st.warn>0)){st.warn=8;say('IL DISTRIBUTORE!','Lo stanno prosciugando',1.6)}},
  hitBar(b,e){b.hp-=(e.t.boss?250:e.t.k==='burg'?90:34)*st.plankK*e.pow;if(b.door)world.door.hit=1;S.plank(clamp((b.x-player.x)/8,-.7,.7));while(b.hp<=0&&b.n>0){b.n--;b.hp+=100;world.setPlank(b,b.n,0);burst(b.x,.5+b.n*.5,b.z+.1,10,b.door?[0xa83226,0xc8ccc8]:[0x8a6034,0x6a4826],2.6,.07);if(b.door&&!b.n){S.boom(.3);burst(b.x,1.3,b.z,26,[0xa83226,0x8c281e,0xc8ccc8],3.6,.12);say('PORTA SFONDATA','Riparala restandole vicino',1.6)}}b.hp=Math.max(b.hp,1)},
  bossShout(e){if(g.mode!=='play')return;S.shout();st.shake=.3;say(pick(['«BRAAAAD!»','«STRAORDINARIO!»','«TUTTI IN CASSA!»','«SEI LICENZIATO!»']),'Il direttore chiama i rinforzi',1.5);for(let i=0;i<3;i++)spawn('run')}};
function sim(dt,rdt){st.tt+=dt;st.rdt=rdt;st.cool-=rdt;st.last+=rdt;hs-=rdt;if(st.warn>0)st.warn-=rdt;if(st.reload>0&&(st.reload-=rdt)<=0){const k=st.w,n=Math.min(magOf(k)-st.ammo[k],st.res[k]);st.ammo[k]+=n;st.res[k]-=n}
  if((st.comboT-=dt)<=0)st.combo=0;if(st.rushT>0&&(st.rushT-=rdt)<=0)S.dry();ctx.zspeed=1;st.hurtT+=dt;if(st.hurtT>5&&st.hp<st.maxhp*.6)st.hp+=dt*4;
  move(rdt);{const D=world.door,w=D.o;world.doorTick(rdt,player);if(w<.05&&D.o>=.05&&D.b.n)S.door()}camera(rdt);cam.updateMatrixWorld(true);setO();
  // distributore: bevi per curarti
  st.drink=0;if(st.hp<st.maxhp&&st.ref>8&&Math.hypot(player.x,player.z-MACHINE.z)<2.1&&player.z<12.6){st.hp=Math.min(st.maxhp,st.hp+dt*11*st.drinkK);st.ref-=dt*2.2;st.drink=1;if((st.dk=(st.dk||0)-dt)<0){st.dk=1.1;S.slurp()}}
  // riparazione automatica
  st.rep=0;for(const b of world.bars)if(b.n<5&&(b.door?Math.abs(player.z-b.z)<b.w/2+.5&&Math.abs(player.x-10.9)<1.8:Math.abs(player.x-b.x)<b.w/2+.4&&Math.abs(player.z-.3)<1.7)){st.rep=1;b.rt=(b.rt||0)+dt;if(b.rt>.7/st.fixK){b.rt=0;b.hp=100;b.n++;b.an=0;S.nail();st.score+=10}break}
  for(const b of world.bars)if(b.an!==undefined&&b.an<1){b.an=Math.min(1,b.an+dt*4);if(b.n>0)world.setPlank(b,b.n-1,b.an)}
  let want=key.fire||key[' ']||touch.fire;if(!want&&opt.auto&&st.cool<=0&&!(st.reload>0)){const r=WEAP[st.w];if((swap=(swap+1)%2)===0||st.af){const h=horde.ray(o,d,r.cone?stOf(st.w).evo&&st.w==='flame'?9:r.range-.5:st.w==='shotgun'?11:28);st.af=!!((h&&rayWorld(o,d,h.t)>=h.t-.01)||(!h&&assist()))}want=st.af}if(want){let n=0;do fire();while(st.cool<=0&&++n<3)}
  if((flowT-=dt)<0){flowT=.3;flow(fP,player.x,player.z)}
  pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frus.setFromProjectionMatrix(pm);waves(dt);if(g.mode!=='play')return;horde.update(dt,player,fP,fM,frus);
  // torretta
  if(st.tur&&(st.turT=(st.turT||0)-dt)<0){let b=null,bd=13;const tp=turret.position;for(const e of horde.live)if(!e.dead){const q=Math.hypot(e.pos.x-tp.x,e.pos.z-tp.z);if(q<bd){tmp.set(e.pos.x-tp.x,0,e.pos.z-tp.z).normalize();e1.set(tp.x,1.1,tp.z);if(rayWorld(e1,tmp,q)>q-.6){bd=q;b=e}}}if(b){st.turT=.42;const h=turret.userData.head;h.rotation.y=Math.atan2(-(b.pos.x-tp.x),-(b.pos.z-tp.z));e1.set(tp.x,1,tp.z);horde.posOf(b,0,tmp);tmp.y+=.3;const dv=tmp.clone().sub(e1).normalize();e1.addScaledVector(dv,.6);tracer(e1,tmp,0xffc030,.03,.09);S.nail();dmgZ(b,0,(34+st.wave*5)*st.dmg,dv,tmp.x,tmp.y,tmp.z)}else st.turT=.2}
  fly(dt);kegTick(rdt);
  // bottino
  const rad=2.3+st.mag2;for(let i=drops.length-1;i>=0;i--){const p=drops[i];p.l-=dt;p.r+=dt*3;const dx=player.x-p.x,dz=player.z-p.z,q=Math.hypot(dx,dz);if(q<rad||g.sub==='break'){const v=g.sub==='break'?Math.max(16,q*2.2):9;p.x+=dx/(q||1)*v*dt;p.z+=dz/(q||1)*v*dt;p.y=lerp(p.y,.9,dt*5);p.vy=0;if(q<.65||(g.sub==='break'&&st.breakT<.15)){drops.splice(i,1);take(p);continue}}else if(p.y>.12||p.vy>0){p.vy-=12*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;if(p.y<.12){p.y=.12;p.vy=0;slide(p,.3)}}if(p.l<=0)drops.splice(i,1)}}
function drawDrops(){for(const k in DROP)DROP[k].count=0;for(const p of drops){const m=DROP[p.k];if(m.count>=24||(p.l<4&&Math.sin(p.l*18)<0))continue;o3.position.set(p.x,p.y+.12+Math.sin(p.r*1.3)*.06,p.z);o3.rotation.set(0,p.r,0);o3.scale.setScalar(p.k==='gem'?1.15:1);o3.updateMatrix();m.setMatrixAt(m.count++,o3.matrix);m.instanceMatrix.needsUpdate=true}}
let thunder=8,blink=0;
function ambience(dt,t){G.uT.value=t%1000;thunder-=dt;if(thunder<0){thunder=rnd(11,26);blink=.55;if(g.mode!=='menu')setTimeout(()=>S.thunder(),rnd(300,1200))}blink=Math.max(0,blink-dt);G.uFlash.value=blink>0?(Math.sin(blink*46)>0?.5:.1)*blink*1.7:0;if(world){const f=world.signs.main;if(f)f.material.color.setScalar(Math.sin(t*2.1)+Math.sin(t*7.7)>1.72?.6:3.2)}}
function hud(dt){const lowhp=st.hp<35;txt('hp',Math.max(0,Math.ceil(st.hp)));sty('hpb','transform',`scaleX(${clamp(Math.round(st.hp/st.maxhp*100)/100,0,1)})`);cls('hpw','low',lowhp);txt('ref',Math.max(0,Math.ceil(st.ref)));sty('refb','transform',`scaleX(${clamp(Math.round(st.ref)/100,0,1)})`);cls('refw','low',(st.mT=(st.mT||0)-dt)>0||st.ref<25);txt('wave','ONDATA '+st.wave);txt('left',(st.left+horde.live.reduce((a,e)=>a+(e.dead?0:1),0))+' mostri');txt('score',fmt(st.score));txt('coins',fmt(st.coins));txt('gems',fmt(st.gems));
  const k=st.w;txt('ammo',st.reload>0?'···':String(st.ammo[k]));txt('res',st.res[k]===Infinity?'∞':String(Math.round(st.res[k])));cls('ammow','low',st.ammo[k]<=magOf(k)*.25);txt('combo',st.combo>2?'×'+st.combo:'');sty('combob','transform',`scaleX(${st.combo>2?clamp(Math.round(st.comboT/3.2/st.comboK*50)/50,0,1):0})`);sty('rushb','transform',`scaleY(${st.rushT>0?Math.round(st.rushT/st.rushD*50)/50:Math.round(st.rush)/100})`);cls('bRush','ready',st.rush>=100||st.rushT>0);
  st.hit=(st.hit||0)-dt;cls('x','hit',st.hit>0);cls('x','head',st.hit>0&&!!st.hitH);st.dirT=(st.dirT||0)-dt;sty('dir','opacity',st.dirT>0?'1':'0');txt('tip',st.reload>0?'RICARICA':st.drink?'SLUUURP… +VITA':st.rep?'RIPARO…':'');const b=st.boss&&!st.boss.dead&&st.boss.on;cls('boss','on',!!b);if(b)sty('bossb','transform',`scaleX(${clamp(Math.round(st.boss.hp/st.boss.max*200)/200,0,1)})`);if(msgT>0&&(msgT-=dt)<=0)$('msg').className='';
  const K=st.keg;if(K){sty('kegb','transform',`scaleX(${clamp(Math.round(K.t/K.T*200)/200,0,1)})`);cls('keg','hot',K.t<K.T*.35);tmp.set(K.x,1.5,K.z).project(cam);let X=tmp.x,Y=tmp.y;if(tmp.z>1){X=-X;Y=-1}const m=Math.max(Math.abs(X)/.88,Math.abs(Y)/.62,1);X/=m;Y/=m;$('kmk').style.transform=`translate(${((X*.5+.5)*W).toFixed(1)}px,${((.5-Y*.5)*H).toFixed(1)}px)`;txt('kmd',Math.round(Math.hypot(K.x-player.x,K.z-player.z))+' m')}}
let prev=0,menuT=0;const mcam={x:.9,y:1.25,z:-9.6};
function menuScene(){horde.clear();const put=(k,x,z)=>{const e=horde.spawn(k,x,z,1);if(e){e.shout=k==='boss'?-.7:9;e.did=1;e.root.rotation.y=Math.atan2(.4-x,-8.7-z)}return e};put('a',.25,-6.1);put('boss',-1.35,-4.3);put('run',-2.35,-6.2);put('burg',2.1,-2.4);put('b',-4.4,-3.2)}
function frame(t){requestAnimationFrame(frame);const raw=t-prev;prev=t;if(!ready||document.hidden)return;let rdt=clamp(raw/1000||.016,0,.05);if(g.paused||g.mode==='cards'||g.mode==='shop'){return}
  adapt(raw);let ts=1;if(g.mode==='play'){if(st.slow>0){st.slow-=rdt;ts=.28}else if(st.rushT>0)ts=.5}else if(g.mode==='over')ts=.35;slowmo(ts<1?.62:1);const dt=rdt*ts;g.t+=dt;ambience(dt,g.t);
  if(g.mode==='play')sim(dt,rdt);else if(g.mode==='menu'){menuT+=rdt;torch.intensity=5;const por=W<H;for(const k of ORDER)guns[k].visible=false;cam.fov=por?74:52;cam.position.set(mcam.x+Math.sin(menuT*.23)*.35+(por?-1.9:0),mcam.y+Math.sin(menuT*.31)*.08,mcam.z-(por?1.2:0));cam.lookAt(por?-1.1:.55,por?.55:1.62,-4.2);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frus.setFromProjectionMatrix(pm);ctx.zspeed=0;for(const e of horde.live)if(e.t.boss){e.shout=-.7;e.did=1}horde.update(rdt,{x:.4,z:-9.2},fP,fM,frus)}
  else if(g.mode==='over'){cam.position.y=Math.max(.35,cam.position.y-rdt*1.1);cam.rotation.z=lerp(cam.rotation.z,.7,rdt*2);cam.updateMatrixWorld(true);guns[st.w].visible=false;horde.update(dt,player,fP,fM,frus)}
  if(g.mode!=='menu')lightCube(gunCube,player.x,1.5,player.z,Math.min(1,rdt*8));
  parts(dt);drawDrops();for(const q of trac)if(q.l>0){q.l-=rdt;if(q.l<=0)q.m.visible=false}if((st.fl-=rdt)<0)flash.visible=false;boomV*=Math.pow(boomV>60?.0009:.00001,rdt);boomL.intensity=boomV>.4?boomV:0;
  let n=0;for(const e of horde.live){if(!e.mesh.visible||n>=28)continue;const s=(e.t.scale||1)*(e.crawl?1.5:1.15)*(e.dead?Math.max(0,1-e.dead*.3):1);o3.position.set(e.pos.x,.06,e.pos.z);o3.rotation.set(0,0,0);o3.scale.setScalar(s);o3.updateMatrix();blob.setMatrixAt(n++,o3.matrix)}blob.count=n;blob.instanceMatrix.needsUpdate=true;
  const u=post.fin.uniforms;st.dmgV=(st.dmgV||0)*Math.pow(.08,rdt);u.uT.value=t%997;u.dmg.value=(st.dmgV||0)+(g.mode==='play'&&st.hp<35?.25+.15*Math.sin(t*.008):0);u.rush.value=lerp(u.rush.value,g.mode==='play'&&st.rushT>0?1:0,Math.min(1,rdt*6));u.ab.value=(st.shake||0)*.02+(st.dmgV||0)*.012;
  if(dbg&&g.freeze)g.freeze();
  R.info.reset();post.render(scene,cam);if(wantShot){wantShot=false;shot=document.createElement('canvas');const c=R.domElement,k=Math.min(1,1280/c.width);shot.width=c.width*k;shot.height=c.height*k;shot.getContext('2d').drawImage(c,0,0,shot.width,shot.height)}
  if(g.mode==='play'||g.mode==='over')hud(rdt)}

// ---------- Comandi ----------
const sens=()=>opt.sens;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();if(g.mode==='play'&&[' ','arrowup','arrowdown','arrowleft','arrowright','tab'].includes(k))e.preventDefault();if(k==='p'||k==='escape'){if(!e.repeat)pause();return}if(g.mode!=='play'||g.paused)return;key[k]=true;if(e.repeat)return;if(k==='r')reload();if(k==='q')rush();if(k>='0'&&k<='9'){const a=ORDER.filter(q=>st.own.has(q)),q=a[k==='0'?9:k-1];if(q)switchTo(q)}});
addEventListener('keyup',e=>{key[e.key.toLowerCase()]=false});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement&&g.mode==='play'&&!g.paused){const mx=clamp(e.movementX,-220,220),my=clamp(e.movementY,-220,220);player.yaw-=mx*.0021*sens();player.pitch-=my*.0021*sens();lookX=clamp(lookX-mx*.00012,-.03,.03);lookY=clamp(lookY+my*.00012,-.03,.03)}});
document.addEventListener('mousedown',e=>{if(mobile||g.mode!=='play'||g.paused||e.target.closest('button'))return;if(!document.pointerLockElement){lock();if(!dbg)return}if(e.button===0)key.fire=true;else if(e.button===2)rush()});document.addEventListener('mouseup',()=>key.fire=false);
addEventListener('wheel',e=>{if(g.mode==='play'&&!g.paused){const n=performance.now();if(n-(st.wh||0)>160){st.wh=n;cycle(e.deltaY>0?1:-1)}}},{passive:true});addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&g.mode==='play'&&!mobile&&!dbg&&!g.paused)pause()});
const pad=$('pad'),sk=$('stick'),kn=$('knob');let sid=null,sx=0,sy=0;const looks=new Map();
function stick(p){if(!p){sid=null;touch.x=touch.y=0;sk.classList.remove('on');kn.style.transform='';return}let x=p.x-sx,y=p.y-sy;const l=Math.hypot(x,y),R0=52;if(l>R0){sx+=x/l*(l-R0);sy+=y/l*(l-R0);x=x/l*R0;y=y/l*R0;sk.style.transform=`translate(${sx}px,${sy}px)`}const m=Math.hypot(x,y)/R0;touch.x=m<.14?0:x/R0;touch.y=m<.14?0:y/R0;kn.style.transform=`translate(${x}px,${y}px)`}
pad.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||g.mode!=='play')return;e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch{}if(e.clientX<W*.42&&sid===null){sid=e.pointerId;sx=e.clientX;sy=e.clientY;sk.style.transform=`translate(${sx}px,${sy}px)`;sk.classList.add('on');stick({x:sx,y:sy})}else looks.set(e.pointerId,{x:e.clientX,y:e.clientY})});
const lookMove=e=>{const l=looks.get(e.pointerId);if(!l)return;const dx=e.clientX-l.x,dy=e.clientY-l.y;l.x=e.clientX;l.y=e.clientY;const a=1+Math.min(1.1,Math.hypot(dx,dy)*.035),k=.0044*sens()*a*(st.af?.72:1);player.yaw-=dx*k;player.pitch-=dy*k*.85;lookX=clamp(lookX-dx*.0003,-.03,.03)};
pad.addEventListener('pointermove',e=>{if(e.pointerId===sid)stick({x:e.clientX,y:e.clientY});else lookMove(e)});const up=e=>{if(e.pointerId===sid)stick(null);looks.delete(e.pointerId)};for(const k of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(k,up);
const bt=(id,dn,upf)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();dn(e);b.classList.add('dn')});for(const k of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(k,e=>{b.classList.remove('dn');upf&&upf(e)})};
bt('bFire',e=>{try{$('bFire').setPointerCapture(e.pointerId)}catch{}touch.fire=true;looks.set(e.pointerId,{x:e.clientX,y:e.clientY})},e=>{touch.fire=false;looks.delete(e.pointerId)});$('bFire').addEventListener('pointermove',lookMove);bt('bRel',()=>reload());bt('bSwap',()=>cycle(1));bt('bRush',()=>rush());
for(const k of['touchmove','gesturestart','dblclick'])document.addEventListener(k,e=>{if(g.mode==='play'&&!g.paused||k!=='touchmove')e.preventDefault()},{passive:false});
function pause(force){if(g.mode!=='play'||(force&&g.paused))return;g.paused=!g.paused;show(g.paused?'pause':null);if(g.paused){release();sleep(true)}else{sleep(false);prev=performance.now();lock()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});addEventListener('blur',()=>{for(const k in key)key[k]=false});addEventListener('resize',resize);
$('c').addEventListener('webglcontextlost',e=>{e.preventDefault();$('load').className='on';$('load').innerHTML='<h2>La grafica si è interrotta</h2><button onclick="location.reload()">RICARICA</button>'});
$('btPlay').onclick=start;$('btAgain').onclick=start;$('btHome').onclick=()=>{reset();g.mode='menu';menuScene();home();show('menu')};$('btShare').onclick=share;$('btNext').onclick=resume;$('btRes').onclick=()=>pause();$('btPause').onclick=()=>pause();$('btQuit').onclick=()=>{g.paused=false;sleep(false);over('Hai timbrato il cartellino.')};
$('buyHp').onclick=()=>{if(st.coins>=40&&st.hp<st.maxhp){st.coins-=40;st.hp=st.maxhp;S.slurp();drawShop()}};$('buyRef').onclick=()=>{if(st.coins>=50&&st.ref<100){st.coins-=50;st.ref=Math.min(100,st.ref+50);S.slurp();drawShop()}};
for(const b of document.querySelectorAll('[data-o]')){const paint=()=>{const k=b.dataset.o;b.textContent=k==='snd'?(muted()?'🔇 Audio spento':'🔊 Audio acceso'):k==='auto'?(opt.auto?'🎯 Fuoco automatico':'🎯 Fuoco manuale'):k==='q'?'🖥️ Grafica: '+({auto:'auto',low:'veloce',high:'massima'})[opt.q]:'🖱️ Sensibilità: '+opt.sens};paint();b.addEventListener('click',()=>{const k=b.dataset.o;if(k==='snd')mute(!muted());else if(k==='auto')opt.auto=!opt.auto;else if(k==='q'){opt.q={auto:'low',low:'high',high:'auto'}[opt.q];applyQ()}else opt.sens={'0.6':.8,'0.8':1,'1':1.3,'1.3':1.7,'1.7':.6}[opt.sens]||1;store.set('opt',opt);document.querySelectorAll('[data-o]').forEach(x=>x.paint())});b.paint=paint}
function home(){$('nick').value=opt.name||'';txt('mBest',fmt(save.best));txt('mGems',Math.max(0,...store.get('runs',[]).map(r=>r.w||0)));const c=$('chal');if(chal.s){c.hidden=false;c.textContent=(chal.n||'Un amico')+' ti sfida: batti '+fmt(chal.s)+' punti!'}const r=store.get('runs',[]),b=$('runs');b.replaceChildren(...r.slice(0,3).map((v,i)=>{const li=document.createElement('li');li.textContent=`${i+1}. ${v.n} — ${fmt(v.s)} · ondata ${v.w}`;return li}))}

// ---------- Avvio ----------
const tick=()=>new Promise(r=>setTimeout(r,20));
(async()=>{const bar=v=>$('loadb').style.transform=`scaleX(${v})`;try{resize();await tick();world=build(scene,mobile);navInit();flow(fM,MACHINE.x,11.6);flow(fP,0,7);lightCube(turret.userData.cube,2.6,1,10.6);bar(.45);await tick();horde=new Horde(scene,ctx);bar(.75);await tick();guns=buildGuns(cam,gunCube);world.doorTick(0,player);reset();applyQ();
  // riscaldamento: compila tutto prima di giocare, cosi' non scatta
  const vis=[];scene.traverse(q=>{if(q.isMesh||q.isLineSegments){vis.push([q,q.visible]);q.visible=true}});boomL.intensity=1;cam.position.set(0,1.6,-9);cam.lookAt(0,1,3);cam.updateMatrixWorld(true);post.render(scene,cam);for(const[q,v]of vis)q.visible=v;bar(1);
  menuScene();home();cls('kmk','on',false);ready=true;prev=performance.now();requestAnimationFrame(frame);show('menu');$('load').className='';document.body.dataset.ready='1'}catch(e){console.error(e);$('load').innerHTML='<h2>Avvio non riuscito</h2><p></p><button onclick="location.reload()">RIPROVA</button> <a href="classic/">Versione classica</a>';$('load').querySelector('p').textContent=e.message||String(e)}})();
if(dbg)window.__R={g,intensity,get st(){return st},player,horde:()=>horde,world:()=>world,R,Q,post,start,nextWave,over,drop,shop,cards,explode,key,touch,switchTo,save,card,TYPES,cam,opt,resume,fire,scene,fM,fP,PERKS,WEAP,ORDER,kegSpawn,hurt,stOf,world_:()=>world,hudWeapons,reload,rush,holes,shells,drops,ctx,say};
