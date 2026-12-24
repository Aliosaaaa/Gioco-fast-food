// Mostri: modelli voxel a pezzi, ossa, ferite, smembramento, IA.
import * as T from 'three';
import {Vox,Buf,voxMat,glow,hash,rnd,pick,clamp,lerp,lightCube,newCube,indoor} from './engine.js';
import {flowDir,slide,OPENZ} from './nav.js';
const S=.036,SK=[[0x7d8c62,0x6b7a54,0x8c9a70,0x58674a],[0x8a9068,0x767c58,0x9ca27c,0x5e6448],[0x64805a,0x54704c,0x769068,0x44583e]];
const n3=(p,s)=>(x,y,z)=>p[hash(x+s,y*3+s,z+7)*p.length|0];
const BLOOD=[0x5a1410,0x3c0c0a,0x6e1c14];
/* parti: 0 busto 1 testa 2/3 braccio sx 4/5 braccio dx 6/7 gamba sx 8/9 gamba dx */
const PIV={torso:[8.5,0,4.5]};
function model(o){
  const sk=n3(SK[o.skin||0],o.seed),sh=n3(o.shirt,3),pa=n3(o.pants,5),buf=new Buf(24000),w=o.wide||0,H=(x,y,z)=>hash(x+o.seed,y,z);
  const torn=(c,k)=>(x,y,z)=>H(x>>1,y>>1,z>>1)<k?(H(x,y,z)<.35?pick(BLOOD):sk(x,y,z)):c(x,y,z);
  // busto
  const tw=17+w*2,td=9+w*2,t=new Vox(tw,18,td);t.box(1,0,1,tw-2,3,td-2,pa);t.box(0,3,0,tw,14,td,torn(sh,o.rag));t.box(5+w,17,2+w,7,1,5,sk);
  if(o.rag>.1)for(let x=0;x<tw;x++)for(const z of[0,td-1])if(H(x,1,z)<.55)t.box(x,3,z,1,1+(H(x,2,z)*3|0),1,-1);
  for(let i=0;i<4;i++)t.set(6+w+i,15-i,td-1,sk(i,1,1)).set(10+w-i,15-i,td-1,sk(i,2,1));
  if(o.gut){t.cut(3,6,td-2,6,5,2);t.box(3,6,td-3,6,5,1,n3(BLOOD,1));for(const y of[6,8,10])t.box(3,y,td-2,5,1,1,0xc8c0a0)}
  if(o.belly){t.ball(tw/2-.5,8,td/2+.5,tw/2+1.4,8.5,td/2+1,(x,y,z)=>H(x>>1,y>>1,z>>1)<.35?glow(0x9aff40,3):sk(x,y,z))}
  if(o.apron){t.box(3,3,td-1,tw-6,11,1,n3([0xd8d4c0,0xc4bea8],2));t.box(5,6,td-1,3,2,1,0x8a2018)}
  if(o.badge)t.box(tw-6,12,td-1,4,2,1,0xe8e0c0);
  if(o.collar){t.box(4+w,15,td-1,9,2,1,o.collar)}
  t.emit(buf,S,[tw/2,0,td/2],{part:0});
  // testa
  if(o.burger){const h=new Vox(21,18,19);const bun=n3([0xc8843c,0xb87430,0xd89448],3);h.ball(10,9,9,10.4,9,9.6,(x,y,z)=>y>9?(y>13&&H(x,y,z)<.10?0xf0e4c0:bun(x,y,z)):undefined);h.box(1,8,1,19,2,17,n3([0x5a9a38,0x4a8830],1));h.box(0,7,2,21,1,15,0xf0b028);h.box(1,4,1,19,3,17,n3([0x5a2c1a,0x482014],2));h.box(2,0,2,17,4,15,bun);
    h.box(4,11,16,4,4,3,0x181410).box(13,11,16,4,4,3,0x181410);h.box(5,12,18,2,2,1,glow(0xffd840,9)).box(14,12,18,2,2,1,glow(0xffd840,9));for(let x=3;x<18;x+=2)h.box(x,6,18,1,2,1,0xe8e0c8);h.box(3,5,18,15,1,1,0x6a1010);h.emit(buf,S*1.12,[10.5,0,9.5],{part:1})}
  else{const h=new Vox(15,19,16),ox=1,oz=1;h.box(ox,0,oz,13,14,12,sk);h.cut(ox,0,oz,2,1,12).cut(ox+11,0,oz,2,1,12);h.box(0,6,6,1,4,3,sk);if(H(1,2,3)<.6)h.box(14,6,6,1,4,3,sk);
    for(const x of[ox+2,ox+8]){h.box(x,7,oz+10,3,4,1,0x14160e);h.cut(x,7,oz+11,3,4,1);h.box(x-1,11,oz+11,5,1,2,sk);h.box(x+(x>5?0:1),8,oz+10,2,2,1,glow(o.eye,9))}
    h.box(ox+6,5,oz+11,1,3,2,sk);h.cut(ox+5,5,oz+11,1,1,1).cut(ox+7,5,oz+11,1,1,1);
    h.box(ox+2,1,oz+10,9,4,2,0x1c0a08);h.cut(ox+2,1,oz+11,9,4,1);for(let i=0;i<9;i++){if(H(i,9,1)<.62)h.set(ox+2+i,4,oz+11,0xd4cca4);if(H(i,9,2)<.5)h.set(ox+2+i,1,oz+11,0xc8c098)}h.box(ox+2,0,oz+11,9,1,1,sk);
    if(o.drool)for(const x of[4,7,8])h.box(ox+x,-0,oz+12,1,3+(x&1),1,n3([0x3c0c0a,0x5a1410],x));
    for(let i=0;i<16;i++){const x=ox+H(i,5,5)*13|0,y=2+H(i,6,5)*12|0,z=oz+H(i,7,5)*12|0;if(H(i,1,8)<.5)h.set(x,y,oz+11,pick(BLOOD));else h.set(x,13,z,0x4a3830)}
    if(o.hair)for(let x=0;x<13;x++)for(let z=0;z<11;z++)if(H(x>>1,3,z>>1)<.75)h.box(ox+x,14,oz+z,1,1+(H(x,8,z)*2|0),1,n3([o.hair,(o.hair>>1)&0x7f7f7f],1));
    if(o.cap){h.box(ox-1,11,oz-1,15,5,13,n3([o.cap,(o.cap>>1&0x7f7f7f)+0x101010],2));h.cut(ox,11,oz+11,13,1,1);h.box(ox-1,11,oz+11,15,2,4,n3([o.cap,0x101828],4));h.box(ox+1,16,oz+1,11,1,9,o.cap)}
    h.emit(buf,S,[7.5,0,7],{part:1})}
  // braccia
  for(const s of[0,1]){const u=new Vox(6+w,10,6+w);u.box(0,0,0,6+w,10,6+w,sk);u.box(0,o.sleeve||4,0,6+w,10-(o.sleeve||4),6+w,torn(sh,o.rag*.8));u.emit(buf,S,[3+w/2,9,3+w/2],{part:2+s*2});
    const holds=s===1&&(o.cup||o.horn),f=new Vox(holds?26:9,holds?26:15,holds?26:11),c=holds?9:2,b=holds?10:2,y0=holds?5:0;f.box(c,y0+4,b,5+w,11,5+w,torn(sk,.0));for(let i=0;i<7;i++)f.set(c+(H(i,s,1)*5|0),y0+5+(H(i,s,2)*8|0),b+4+w,pick(BLOOD));f.box(c-.0,y0+2,b,5+w,2,5+w,sk);for(let i=0;i<3+(w>1?1:0);i++)f.box(c+i*2,y0,b+3,1,3,2+w,sk);
    if(s===1&&o.cup){f.cyl(2,11,6,14,4,11,(x,y,z)=>z>=23?0xe8e4d0:z===17||z===19?0xe8e0cc:n3([0xb8281c,0xa01e14],2)(x,y,z));f.box(11,7,24,1,1,2,0xffffff);f.box(12,2,24,2,4,1,0x3a1408)}
    if(s===1&&o.horn){f.box(10,3,12,4,5,5,0xb02418);for(let i=0;i<8;i++)f.cyl(2,12,6,17+i,2+i*.75,1,i===7?0xf0ece0:0xd8d4c4);f.cyl(2,12,6,24,5,1,0x2a2c2c);f.cyl(2,12,6,24,2,1,0xe0dccc)}
    f.emit(buf,S,[c+2.5+w/2,y0+14,b+2.5+w/2],{part:3+s*2})}
  // gambe
  for(const s of[0,1]){const u=new Vox(7+w,10,7+w);u.box(0,0,0,7+w,10,7+w,torn(pa,o.rag*.5));u.emit(buf,S,[3.5+w/2,9.5,3.5+w/2],{part:6+s*2});
    const l=new Vox(7+w,13,11+w);l.box(0,3,0,7+w,10,7+w,(x,y,z)=>H(x>>1,y>>1,s)<(o.rag+.1)||y<5?sk(x,y,z):pa(x,y,z));l.box(0,0,0,7+w,3,10+w,o.shoe?n3([o.shoe,(o.shoe>>1)&0x7f7f7f],1):sk);l.emit(buf,S,[3.5+w/2,12.5,3.5+w/2],{part:7+s*2})}
  const g=buf.geometry(true);g.boundingSphere=new T.Sphere(new T.Vector3(),1e4);
  const gibs=buf.parts.map(p=>{const q=new T.BufferGeometry();for(const k in g.attributes)if(!k.startsWith('skin'))q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.setDrawRange(p.start,p.count);q.boundingSphere=new T.Sphere(new T.Vector3(),1);return q});
  return{geo:g,parts:buf.parts,gibs,w,o}}

export const TYPES={
  a:{n:5,hp:1,sp:1.15,val:1,col:0xc86a20,o:{seed:1,skin:1,shirt:[0xd8701c,0xc06018,0xe07c28],pants:[0x2c4a72,0x243c5e,0x365682],rag:.13,eye:0xffe890,cup:1,shoe:0x3a3430}},
  b:{n:5,hp:1,sp:1.2,val:1,col:0x2a7a78,o:{seed:9,skin:0,shirt:[0x2a7a78,0x226664,0xd8c060],pants:[0x5a5040,0x4a4234],rag:.12,eye:0xffd860,hair:0x3a2818,shoe:0x201c1c,gut:1}},
  c:{n:4,hp:1.1,sp:1.1,val:1,col:0xc8c4b0,o:{seed:17,skin:2,shirt:[0xb02c28,0x9a2420,0xd8d0b8],pants:[0x282c34,0x20242c],rag:.10,eye:0xffa040,hair:0x6a5a48,apron:1,shoe:0x101214}},
  run:{n:6,hp:.62,sp:3.1,val:1.4,col:0x6a7a50,o:{seed:23,skin:2,shirt:[0x6a5a4c,0x5a2a22,0x7a6a5a],pants:[0x4a2a24,0x3c221e],rag:.34,eye:0x50ff30,drool:1,gut:1}},
  fat:{n:3,hp:1.7,sp:.95,val:2,col:0x9aff40,boom:1,scale:1.12,o:{seed:31,skin:0,shirt:[0xc8b458,0xb0a048],pants:[0x4a4e6a,0x3c405a],rag:.16,eye:0xa0ff40,wide:2,belly:1,shoe:0x202020}},
  burg:{n:3,hp:4,sp:1.0,val:4,col:0xc8843c,scale:1.22,o:{seed:41,skin:1,shirt:[0xd83020,0xc02818,0xe0b030],pants:[0xe0b030,0xc89a24],rag:.05,eye:0xffd840,burger:1,wide:2,sleeve:1,shoe:0xb02018}},
  boss:{n:1,hp:26,sp:1.35,val:25,col:0x24406a,scale:1.72,boss:1,o:{seed:53,skin:0,shirt:[0x263f66,0x1e3354,0x2e4a76],pants:[0x1e2e48,0x18263c],rag:.05,eye:0xffc830,cap:0x223a5e,horn:1,wide:1,sleeve:3,badge:1,collar:0x1a2c48,shoe:0x181818}}
};
const V=()=>new T.Vector3(),m4=new T.Matrix4(),lo=V(),ld=V(),tv=V(),dir={x:0,z:0},IDM=new T.Matrix4();
export class Horde{
  constructor(scene,ctx){this.scene=scene;this.ctx=ctx;this.all=[];this.live=[];this.gibs=[];
    for(const k in TYPES){const t=TYPES[k];t.m=model(t.o);t.k=k;for(let i=0;i<t.n;i++)this.all.push(this.make(t))}
    for(let i=0;i<(ctx.low?12:22);i++){const m=new T.Mesh(this.all[0].t.m.gibs[1],voxMat({kind:'dyn',rim:.6}));m.visible=false;scene.add(m);this.gibs.push({m,v:V(),w:V(),life:0})}}
  make(t){const B=[],bone=(p,x,y,z)=>{const b=new T.Bone();b.position.set(x,y,z);p&&p.add(b);B.push(b);return b},root=new T.Object3D(),hip=new T.Object3D(),w=t.o.wide||0;root.rotation.order='YXZ';root.scale.setScalar(t.scale||1);root.add(hip);hip.position.y=22*S;
    const to=bone(hip,0,0,0);bone(to,0,18*S,.02);for(const s of[-1,1]){const u=bone(to,s*(11.2+w*1.4)*S,16*S,0);bone(u,0,-8.5*S,0)}for(const s of[-1,1]){const u=bone(hip,s*(4.4+w*.6)*S,0,0);bone(u,0,-9.5*S,0)}
    const mat=voxMat({kind:'dyn',holes:true,rim:1,scale:S}),mesh=new T.SkinnedMesh(t.m.geo,mat);mesh.frustumCulled=false;mesh.castShadow=true;mesh.matrixAutoUpdate=false;mesh.bind(new T.Skeleton(B,B.map(()=>IDM.clone())),IDM);root.visible=mesh.visible=false;this.scene.add(mesh,root);
    if(t.boss){const lab=(s,W,H,bg,fg,p,x,y,z,sw)=>{const c=document.createElement('canvas');c.width=128;c.height=W>H*5?20:32;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,128,40);g.fillStyle=fg;g.font=`900 ${sw}px monospace`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,64,c.height/2+1,124);const x2=new T.CanvasTexture(c);x2.magFilter=T.NearestFilter;x2.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:x2,color:0x9a9a9a}));m.position.set(x,y,z);p.add(m);m.castShadow=false};
      lab('SHIFT MANAGER',.46,.085,'#1c304e','#f0e8d0',B[1],0,14.2*S,6.12*S+.001,15);lab('BRAAAAD',.2,.06,'#e8e0c8','#1a1a1a',B[0],-.16,13.2*S,5.6*S,26)}
    return{t,root,hip,mesh,B,mat,u:mat.userData.u,on:false,hole:0,sev:new Uint8Array(10),php:new Float32Array(10),pos:root.position,vis:true}}
  spawn(k,x,z,wave,mul=1){let e=this.all.find(e=>!e.on&&e.t.k===k)||this.all.find(e=>!e.on&&!e.t.boss);if(!e)return null;const t=e.t;Object.assign(e,{on:true,dead:0,ph:rnd(6),st:0,atk:0,cd:0,stag:0,crawl:false,slow:0,burn:0,spd:t.sp*rnd(1.05,1.35)*(1+Math.min(.5,wave*.022)),machine:!t.boss&&Math.random()<.38,sy:0,vx:0,vz:0,fall:0,talk:rnd(1,6),lt:0,shout:t.boss?5:0,frz:0,cold:0,pow:1+Math.min(1.2,.06*(wave-1)),burnT:0,charge:0,hole:0,rise:1,arc:0,tilt:rnd(-.16,.16)});
    e.max=e.hp=62*t.hp*(1+.12*(wave-1)+.03*(wave-1)**2)*mul;e.u.uHP.value.fill(-1);e.u.uHit.value=0;e.u.uIce.value=0;e.sev.fill(0);for(const b of e.B)b.scale.setScalar(1);const L=e.max;e.php.set([L*9,L,L*.34,L*.26,L*.34,L*.26,L*.42,L*.34,L*.42,L*.34]);if(t.boss)e.php.fill(L*9);
    e.root.position.set(x,0,z);e.root.rotation.set(0,0,0);e.root.visible=e.mesh.visible=true;lightCube(e.u.uCube.value,x,1.2,z,1);this.live.push(e);return e}
  free(e){e.on=false;e.root.visible=e.mesh.visible=false;const i=this.live.indexOf(e);if(i>=0)this.live.splice(i,1)}
  clear(){for(const e of[...this.live])this.free(e);for(const g of this.gibs){g.life=0;g.m.visible=false}}
  // raggio contro i pezzi del corpo
  ray(o,d,max,skip){let best=null,bt=max;for(const e of this.live){if(e.dead||e===skip||(skip&&skip.has&&skip.has(e)))continue;const s=e.t.scale||1;tv.set(e.pos.x-o.x,1.05*s-o.y,e.pos.z-o.z);const tc=tv.dot(d),r=1.5*s;if(tc<-r||tc-r>bt||tv.lengthSq()-tc*tc>r*r)continue;
      for(let i=0;i<10;i++){if(e.sev[i])continue;m4.copy(e.B[i].matrixWorld).invert();lo.copy(o).applyMatrix4(m4);const E=m4.elements;ld.set(E[0]*d.x+E[4]*d.y+E[8]*d.z,E[1]*d.x+E[5]*d.y+E[9]*d.z,E[2]*d.x+E[6]*d.y+E[10]*d.z);const p=e.t.m.parts[i];let a=0,b=bt;
        const x0=i===5&&(e.t.o.cup||e.t.o.horn)?Math.max(p.min.x,-.12):p.min.x;
        for(const k of['x','y','z']){const mn=k==='x'?x0:p.min[k],mx=p.max[k];if(Math.abs(ld[k])<1e-7){if(lo[k]<mn||lo[k]>mx){a=1e9;break}}else{let u=(mn-lo[k])/ld[k],v=(mx-lo[k])/ld[k];if(u>v){const q=u;u=v;v=q}if(u>a)a=u;if(v<b)b=v}}
        if(a<=b&&a<bt){bt=a;best=best||{};best.e=e;best.i=i;best.t=a;best.lx=lo.x+ld.x*(a+.03);best.ly=lo.y+ld.y*(a+.03);best.lz=lo.z+ld.z*(a+.03)}}}
    return best}
  wound(e,i,x,y,z,r){const h=e.hole++%8;e.u.uHole.value[h].set(x,y,z,r);e.u.uHP.value[h]=i}
  gib(e,i,vx,vy,vz){let g=this.gibs.find(g=>g.life<=0)||this.gibs.reduce((a,b)=>a.life<b.life?a:b);const b=e.B[i];g.m.geometry=e.t.m.gibs[i];b.updateWorldMatrix(true,false);b.matrixWorld.decompose(g.m.position,g.m.quaternion,g.m.scale);g.v.set(vx+rnd(-1.4,1.4),vy+rnd(1.5,4),vz+rnd(-1.4,1.4));g.w.set(rnd(-9,9),rnd(-9,9),rnd(-9,9));g.life=rnd(4,6);g.m.visible=true;const c=e.u.uCube.value,k=g.m.material.userData.u.uCube.value;for(let j=0;j<6;j++)k[j].copy(c[j])}
  sever(e,i,vx,vy,vz){if(e.sev[i])return;this.gib(e,i,vx,vy,vz);const ch=i>=2&&i%2===0?i+1:-1;if(ch>0&&!e.sev[ch]){this.gib(e,ch,vx,vy,vz);e.sev[ch]=1}e.sev[i]=1;e.B[i].scale.setScalar(.0001);
    if(i>=6&&!e.dead&&!e.crawl){e.crawl=true;e.spd*=.62}}
  posOf(e,i,out){return out.setFromMatrixPosition(e.B[i].matrixWorld)}
  update(dt,player,fP,fM,frustum){const c=this.ctx,L=this.live;
    for(let n=L.length-1;n>=0;n--){const e=L[n],t=e.t,p=e.pos,s=t.scale||1,B=e.B;e.u.uHit.value=Math.max(0,e.u.uHit.value-dt*7);
      if((e.lt-=dt)<0){e.lt=.12;lightCube(e.u.uCube.value,p.x,1.2,p.z,.5)}
      tv.set(p.x,1.1,p.z);e.sph=e.sph||new T.Sphere();e.sph.center.copy(tv);e.sph.radius=1.7*s;e.mesh.visible=frustum.intersectsSphere(e.sph);
      if(e.dead){e.dead+=dt;e.fall=Math.min(1,e.fall+dt*2.6);const f=e.fall*e.fall;e.root.rotation.x=e.fdir*f*1.5;p.y=(e.crawl?0:.13*s*f)-(e.dead>3?(e.dead-3)*.35:0);e.pushx*=.93;e.pushz*=.93;p.x+=e.pushx*dt;p.z+=e.pushz*dt;const k=1-f;for(let i=2;i<6;i+=2)B[i].rotation.x=lerp(B[i].rotation.x,-2.6+i*.2,dt*5);B[6].rotation.x=-.25*f;B[8].rotation.x=.12*f;B[7].rotation.x=.4*k+.2;if(e.dead>4.6)this.free(e);continue}
      e.cold=Math.max(0,e.cold-dt*.35);e.u.uIce.value+=((e.frz>0?1:Math.min(.6,e.cold*.6))-e.u.uIce.value)*Math.min(1,dt*10);if(e.frz>0){e.frz-=dt;e.vx=e.vz=0;e.atk=0;continue}
      const dx=player.x-p.x,dz=player.z-p.z,pd=Math.hypot(dx,dz);let tx=0,tz=0,go=true,face=null,near=1.05+.35*s;
      e.cd-=dt;e.stag=Math.max(0,e.stag-dt);if((e.talk-=dt)<0){e.talk=rnd(3,8);c.groan(e,pd)}
      const mz=c.machine,md=Math.hypot(p.x-mz.x,p.z-mz.z);
      const wantM=e.machine&&pd>3.2&&!t.boss;
      let bar=null;for(const b of c.bars)if(b.n>0&&(b.door?Math.abs(p.z-b.z)<b.w/2+.3&&p.x>11.1&&p.x<12.6:Math.abs(p.x-b.x)<b.w/2+.3&&p.z<.25&&p.z>-1.15)){bar=b;break}
      const playerSame=indoor(player.x,player.z)===indoor(p.x,p.z),reach=pd<near+.45&&(playerSame||!bar)&&c.los(p,dx,dz,pd),bf=b=>b.door?[-1,0]:[0,1];
      if(e.atk>0){go=false;const was=e.atk;e.atk-=dt*(t.k==='run'?1.6:1.05);if(was>.45&&e.atk<=.45){if(e.tgt==='p'){if(reach)c.hurt((t.boss?30:t.k==='burg'?20:t.k==='run'?8:11)*(e.crawl?.6:1)*e.pow,p,e)}else if(e.tgt==='m')c.hitMachine((t.boss?9:3.2)*e.pow);else if(e.bar&&e.bar.n>0)c.hitBar(e.bar,e)}
        face=e.tgt==='p'?[dx,dz]:e.tgt==='m'?[mz.x-p.x,mz.z-p.z]:bf(e.bar)}
      else if(pd<near&&e.cd<0&&reach){if(t.boom){c.explodeZ(e);continue}e.atk=1;e.cd=.35;e.tgt='p'}
      else if(bar&&(bar.door?p.x>11.2:p.z<0)&&!(pd<near&&reach)){if(e.cd<0){e.atk=1;e.cd=t.boss?0:.5;e.tgt='b';e.bar=bar}go=bar.door?p.x>12.15:p.z<-.95;face=bf(bar)}
      else if(wantM&&md<1.75){if(e.cd<0){e.atk=1;e.cd=.6;e.tgt='m'}go=false;face=[mz.x-p.x,mz.z-p.z]}
      if(t.boss&&!e.atk){e.shout-=dt;if(e.shout<0&&e.shout>-1.5){if(!e.did){e.did=1;c.bossShout(e)}go=false;face=[dx,dz]}else if(e.shout<-1.5){e.shout=rnd(9,12);e.did=0;e.charge=2.6}e.charge=Math.max(0,e.charge-dt)}
      const shouting=t.boss&&e.shout<0;
      if(go){const f=wantM?fM:fP;if(!wantM&&pd<2.2&&playerSame){tx=dx/pd;tz=dz/pd}else if(flowDir(f,p.x,p.z,dir)){tx=dir.x;tz=dir.z}else if(pd>.1){tx=dx/pd;tz=dz/pd}
        if(pd<near*.8&&!wantM)tx=tz=0;
        for(const o of L)if(o!==e&&!o.dead){const ox=p.x-o.pos.x,oz=p.z-o.pos.z,l=ox*ox+oz*oz,r=.42*(s+(o.t.scale||1));if(l<r*r&&l>1e-5){const q=Math.sqrt(l),k=(r-q)/r*1.6;tx+=ox/q*k;tz+=oz/q*k}}}
      const sp=e.spd*(e.stag>0?.15:1)*(e.slow>0?.4:1)*(e.charge>0?2.5:1)*c.zspeed;e.slow=Math.max(0,e.slow-dt);
      const k=Math.min(1,dt*7);e.vx+=(tx*sp-e.vx)*k;e.vz+=(tz*sp-e.vz)*k;p.x+=e.vx*dt;p.z+=e.vz*dt;if(p.z>-23.5&&Math.abs(p.x)<15.6)slide(p,.3*Math.min(s,1.3));const v=Math.hypot(e.vx,e.vz);
      if(!face&&v>.1)face=[e.vx,e.vz];if(face){let a=Math.atan2(face[0],face[1])-e.root.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));e.root.rotation.y+=a*Math.min(1,dt*7)}
      // animazione
      e.ph+=dt*(1.2+v*(e.crawl?5:3.9)/s);const q=Math.sin(e.ph),q2=Math.cos(e.ph),run=t.k==='run'||e.charge>0?1:0,A=Math.min(1,v/.8),st=e.stag>0?e.stag*2.4:0;
      let at=0;if(e.atk>0){const u=1-e.atk;at=u<.5?-u*1.6:u<.68?-.8+(u-.5)*11:1.18*(1-(u-.68)/.32)}
      e.sy+=((e.crawl?1:0)-e.sy)*Math.min(1,dt*6);const C=e.sy;
      e.hip.position.y=lerp(22*S+Math.abs(q2)*.035*A-run*.05,.17,C);e.hip.position.x=q*.035*A;
      B[0].rotation.set(lerp(.16+run*.32+at*.28-st*.8,1.38,C),q*.10*A+at*.12,e.tilt*.5+q*.07*A);B[1].rotation.set(lerp(-.12-run*.25+st*.7+(shouting?-.25:0),-1.05,C),Math.sin(e.ph*.37)*.22,e.tilt*1.4+q2*.09);
      const arm=run?-.9:-1.32;B[2].rotation.set(lerp(arm+q*(run?.75:.14)-at*1.0,-2.7+q*.55,C),0,.10);B[4].rotation.set(lerp((t.o.cup?-.7:shouting?-1.5:arm)-q*(run?.75:.14)-at*1.15,-2.7-q*.55,C),shouting?.35:0,-.10);B[3].rotation.x=lerp(-.28-run*.5,-.2-q*.2,C);B[5].rotation.x=lerp(t.o.cup?-.55:shouting?-.75:-.28-run*.5,-.2+q*.2,C);
      const lg=.5+run*.35;B[6].rotation.set(lerp(-q*lg*A,.1+q*.2,C),0,.02);B[8].rotation.set(lerp(q*lg*A,.1-q*.2,C),0,-.02);B[7].rotation.x=lerp(Math.max(0,q2)*.95*A+.06,.15,C);B[9].rotation.x=lerp(Math.max(0,-q2)*.95*A+.06,.15,C)}
    for(const g of this.gibs)if(g.life>0){g.life-=dt;const p=g.m.position;g.v.y-=13*dt;p.addScaledVector(g.v,dt);if(p.y<.1){p.y=.1;if(g.v.y<-1.2)c.splat(p.x,p.z,.5);g.v.y*=-.32;g.v.x*=.6;g.v.z*=.6;g.w.multiplyScalar(.5)}g.m.rotation.x+=g.w.x*dt;g.m.rotation.y+=g.w.y*dt;g.m.rotation.z+=g.w.z*dt;if(g.life<.6)g.m.scale.multiplyScalar(1-dt*4);if(g.life<=0)g.m.visible=false}}
  kill(e,dx,dz,force){e.dead=.001;e.fall=0;e.atk=0;const y=e.root.rotation.y,fw=dx*Math.sin(y)+dz*Math.cos(y);e.fdir=fw<0?-1:1;e.pushx=dx*force;e.pushz=dz*force}
}
