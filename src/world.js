// Scenario: stazione di servizio "Pump & Scream" + interno negozio.
import * as T from 'three';
import {Vox,Buf,voxGeo,voxMat,surface,pixTex,addLight,glow,rnd,pick,hash,OPEN,OPEN_H,newCube,lightCube,G,clamp,DOOR,indoor} from './engine.js';

export const BOXES=[]; // ostacoli {x0,y0,z0,x1,y1,z1}
const solid=(x0,z0,x1,z1,h,y0=0)=>BOXES.push({x0,y0,z0,x1,y1:h,z1});
export const MACHINE={x:0,z:12.6};
export const PL={x0:-15.5,x1:15.5,z0:-22,z1:24.6};

export function lights(){
  for(const x of[-5.5,5.5])for(const z of[4,10])addLight(x,3.9,z,z===4&&x>0?0x9fd8a8:0xd4ffe0,z===4&&x>0?.55:1.25,9.5);
  for(const x of[-6.8,6.8])addLight(x,1.7,12.9,0x46d8ff,1.5,6.5);
  addLight(0,2.4,11,0xff3d9a,1.5,6.5);addLight(0,1.2,10.9,0x40ffd0,.7,4.5);
  addLight(10.3,3.3,1.2,0xff2010,1.4,5.5);addLight(-9.4,2,7,0xffa040,1.3,4.5);
  addLight(0,4.3,-1.6,0xff2a18,1.25,8.5);
  for(const x of[-4.6,4.6])addLight(x,4.6,-10,0xcfe8ff,2.1,10.5);
  addLight(13,6.4,-15.5,0xffb020,2.4,11);addLight(-13.5,5.4,-19,0xff8a30,2,10);
  addLight(-10.2,1.6,-15.6,0xff6a10,2.6,8);addLight(-9.6,1.3,-1.9,0x3a8cff,1.6,5);addLight(9.6,1.3,-1.9,0x4affb0,1.2,4.5);
  // fianchi e retro
  addLight(12.6,3.1,9.1,0xffc070,1.9,7.5);addLight(-13,3.6,6,0x60d8ff,1.5,8);addLight(13.6,3.2,2,0xff4a2a,.9,6);
  addLight(-4,4.4,16.4,0xe8f4ff,2,10);addLight(6.5,4,16.4,0xff4aa0,1.9,9);addLight(12.6,5.6,22.6,0xffa040,2.2,11);addLight(-12.5,5.6,21.5,0x9fd0ff,1.9,11);addLight(2.6,2.6,20.4,0x40ffd0,1.5,7);
}
const nz=(c,k)=>(x,y,z)=>{const h=hash(x>>1,y>>1,z>>1);return h<k?c[1]:c[0]};
const PROD=[0xc8402c,0xe0a42c,0x3f8f58,0x2f6fb0,0xb8b09a,0x8a3f8f,0xd86a2c,0x40a8a0];

function shelf(seed){const v=new Vox(44,29,12);v.box(0,0,0,44,2,12,0x2a3034);v.box(0,0,5,44,29,2,0x3a4248);v.box(0,0,0,1,29,12,0x323a40).box(43,0,0,1,29,12,0x323a40);
  for(let l=0;l<4;l++){const y=2+l*7;v.box(1,y,0,42,1,12,0x4c565c);v.box(1,y,0,42,1,1,0xb8a040).box(1,y,11,42,1,1,0xb8a040);
    for(const s of[0,1]){let x=2;while(x<40){const h=hash(x,l*7+s,seed),w=2+(h*3|0),hh=3+(hash(l,x,seed+s)*3|0),c=PROD[hash(seed+s,x,l)*8|0];if(h>.2&&x+w<43){const z=s?7:2;v.box(x,y+1,z,w,hh,3,c);v.box(x,y+2,s?9:2,w,1,1,0xe8e0c8);if(h>.8)v.box(x,y+1+hh,z+1,1,1,1,0x202020)}x+=w+1}}}
  return v}
function fridge(seed){const v=new Vox(22,33,11);v.box(0,0,0,22,33,11,0x20282c);v.cut(2,4,0,18,24,8);v.box(2,4,8,18,24,1,glow(0x9adfe8,2));v.box(0,29,0,22,3,1,glow(0x2fb8e0,2));
  for(let l=0;l<4;l++){const y=4+l*6;v.box(2,y,1,18,1,7,0x8fa8ac);for(let x=3;x<19;x+=2){const h=hash(x,l,seed);if(h>.15){const c=PROD[h*977%8|0];v.box(x,y+1,3,1,3,2,c);v.set(x,y+4,3,0xe8e8e0);v.box(x,y+1,6,1,3,1,c)}}}
  v.box(10,4,0,1,24,1,0x3a444a);v.box(8,12,0,1,6,1,0xc0c8c8);v.box(12,12,0,1,6,1,0xc0c8c8);return v}
function machine(){const v=new Vox(40,42,17),R=nz([0xa82a20,0x8c2018],.25);v.box(0,0,2,40,42,15,R);v.box(0,0,1,40,3,16,0x23282a);v.box(1,38,0,38,4,17,0xe0d8b8);
  v.box(2,14,1,36,15,2,0x1c2224);v.cut(3,15,0,34,13,3);
  const cs=[0xff2a6a,0x25e0ff,0xffb020,0x50ff60];for(let i=0;i<4;i++){const x=6+i*9;v.box(x-2,30,1,6,7,3,glow(cs[i],2));v.box(x-3,29,1,8,1,3,0xc8c8c0);v.box(x-3,37,1,8,1,3,0xc8c8c0);v.box(x,25,2,2,4,2,0xc0c8c8);v.box(x,18,2,2,7,1,glow(cs[i],3));v.box(x-1,15,1,4,4,3,0xe8e0d0);v.box(x-1,16,1,4,1,3,0xc02020)}
  v.box(2,13,0,36,1,4,0x9aa4a4);v.box(5,5,1,30,6,1,0xd8b030);v.box(6,6,1,28,4,1,0x7a1812);v.box(0,3,2,1,39,1,glow(0xff3020,2)).box(39,3,2,1,39,1,glow(0xff3020,2));return v}
function counter(){const v=new Vox(17,17,72);v.box(0,0,0,17,15,72,nz([0x7a2a20,0x64201a],.3));v.box(0,3,0,17,2,72,0xc8b888);v.box(0,14,0,17,2,72,0xa8a088);
  v.box(4,16,8,9,1,10,0x30383c);return v}
function register(){const v=new Vox(12,12,11);v.box(0,0,0,12,4,11,0x3a4044);v.box(1,4,5,10,7,3,0x50585c);v.box(2,6,4,8,4,1,glow(0x50ff80,2));v.box(1,4,0,8,1,4,0xb0b0a0);return v}
function roller(){const v=new Vox(22,13,13);v.box(0,0,0,22,4,13,0x8c9494);v.box(0,4,0,1,8,13,0x707878).box(21,4,0,1,8,13,0x707878).box(0,12,0,22,1,13,0xc02820);v.box(1,11,2,20,1,9,glow(0xffa030,3));for(let z=2;z<12;z+=3)v.box(2,5,z,18,2,2,0x9a4a28);return v}
function pump(){const v=new Vox(20,40,13);v.box(0,0,0,20,3,13,0x50585a);v.box(2,3,1,16,34,11,nz([0xb02c20,0x942218],.3));v.box(1,35,0,18,5,13,0xd8d0b0);v.box(4,23,0,12,9,2,0x14181a);v.box(5,28,0,10,3,1,glow(0xff4030,3));v.box(5,24,0,6,2,1,glow(0x50ffa0,2));v.box(4,9,0,12,11,1,0xd0c8a8);v.box(6,12,0,8,5,1,0xb02c20);
  v.box(18,14,4,2,12,5,0x202628);v.box(19,10,5,1,14,2,0x101414);v.box(4,23,11,12,9,2,0x14181a);v.box(5,28,12,10,3,1,glow(0xff4030,3));return v}
function car(c,burnt){const v=new Vox(58,20,24);const b=nz(burnt?[0x2c2622,0x4a2c1c]:[c,(c>>1)&0x7f7f7f],burnt?.4:.12);v.box(0,5,1,58,7,22,b);v.box(2,4,2,54,1,20,0x181c1e);v.box(14,12,2,30,7,20,b);
  const gl=burnt?-1:0x203038;v.box(16,13,1,12,5,1,-1).box(12,12,3,2,4,18,b);
  for(const z of[2,21]){v.box(16,13,z,12,5,1,gl);v.box(30,13,z,11,5,1,gl)}v.box(14,13,4,1,5,16,gl).box(43,13,4,1,5,16,gl);if(burnt)v.cut(17,13,4,25,5,16);
  for(const x of[6,42])for(const z of[0,20]){v.box(x,0,z,10,9,4,0x121416);v.cut(x,0,z,2,2,4).cut(x+8,0,z,2,2,4).cut(x,7,z,2,2,4).cut(x+8,7,z,2,2,4);v.box(x+3,3,z?23:0,4,3,1,0x8a9090)}
  if(!burnt){v.box(0,8,3,1,3,5,glow(0xffe0a0,4)).box(0,8,16,1,3,5,glow(0xffe0a0,4));v.box(57,8,3,1,3,4,glow(0xff2010,3)).box(57,8,17,1,3,4,glow(0xff2010,3))}else for(let i=0;i<26;i++)v.box(16+hash(i,1,2)*24|0,12,4+hash(i,3,1)*14|0,2,1+hash(i,5,9)*3|0,2,glow(pick([0xff5a10,0xffa020,0xff3008]),7));
  v.box(0,5,2,1,2,20,0xa0a8a8).box(57,5,2,1,2,20,0xa0a8a8);return v}
function vending(c,g){const v=new Vox(20,34,14);v.box(0,0,0,20,34,14,c);v.box(2,12,0,12,19,1,glow(g,2));for(let y=0;y<4;y++)for(let x=0;x<4;x++)v.box(3+x*3,13+y*4+(y>0?0:0),0,2,3,1,glow(PROD[(x*3+y*5)%8],1));v.box(15,16,0,3,8,1,0x181c1e);v.box(2,4,0,12,5,1,0x101214);return v}
function trash(){const v=new Vox(12,17,12);v.cyl(1,6,0,6,5,14,nz([0x3c5048,0x2c3c36],.3));v.cyl(1,6,14,6,5.4,2,0x20282a);v.box(4,16,4,4,1,3,0xb8a890);return v}
function crate(c){const v=new Vox(14,12,14);v.box(0,0,0,14,12,14,nz([c,(c>>1)&0x7f7f7f],.1));for(const y of[0,5,11])v.box(0,y,0,14,1,14,0x5a3c20);v.cut(1,11,1,12,1,12);return v}
function tree(seed){const v=new Vox(26,40,26);const st=[[13,0,13,0,1,0,34,2.2]];while(st.length){let[x,y,z,a,b,c,n,r]=st.pop();for(let i=0;i<n;i++){v.ball(x,y,z,Math.max(.6,r),.8,Math.max(.6,r),0x1c1a1c);x+=a;y+=b;z+=c;r*=.97;if(n>7&&i>8&&hash(i,seed,n)>.72)st.push([x,y,z,(hash(i,seed,1)-.5)*1.6,.5+hash(i,2,seed)*.4,(hash(seed,i,3)-.5)*1.6,n*.45|0,r*.6])}}return v}
function tyres(){const v=new Vox(13,14,13);for(let i=0;i<3;i++){v.cyl(1,6,i*5,6,6,4,0x16181a);v.cyl(1,6,i*5,6,2.5,4,-1)}return v}
function table(){const v=new Vox(20,14,20);v.box(0,12,0,20,2,20,0xb0a488);v.box(9,0,9,2,12,2,0x6a7070);v.box(5,0,5,10,1,10,0x505658);v.box(4,14,5,5,1,7,0xa02820);v.box(12,14,9,3,4,3,0xd8d0b8);return v}
function booth(){const v=new Vox(22,15,9);v.box(0,0,0,22,6,9,nz([0x8a2820,0x701e18],.3));v.box(0,6,6,22,9,3,nz([0x8a2820,0x701e18],.3));v.box(0,13,6,22,1,3,0xc8b888);return v}

function dumpster(){const v=new Vox(30,21,18),G2=nz([0x2f6a4a,0x23503a],.3);v.box(0,2,0,30,15,18,G2);v.cut(1,5,1,28,12,16);v.box(0,16,0,30,1,18,0x1c3a2c);v.cut(1,16,1,28,1,16);for(let i=0;i<60;i++)v.box(2+hash(i,1,7)*22|0,5+hash(i,2,7)*9|0,2+hash(i,3,7)*11|0,4,3,4,pick([0x2a2c30,0x8a8270,0xb03828,0x3c4a58,0xc8b890]));v.box(0,17,10,30,2,8,G2);for(const x of[2,24])for(const z of[1,13])v.box(x,0,z,3,2,3,0x14181a);v.box(0,8,0,30,1,1,0x1c3a2c);v.box(10,10,0,10,4,1,0xd8d0a8);return v}
function tank(){const v=new Vox(70,38,28);v.cyl(0,2,22,14,12,66,(x,y,z)=>x%22<2?0x8a9296:(x>20&&x<50&&y>18&&y<27?0xc02a34:(hash(x>>1,y>>1,z>>1)<.2?0xb8bcc0:0xd8dcdc)));for(let x=24;x<48;x+=4)v.box(x,20,1,2,5,1,glow(0xffffff,1)).box(x,20,26,2,5,1,glow(0xffffff,1));for(const x of[8,56])v.box(x,0,5,5,12,18,0x3a4246);v.box(32,33,11,7,4,7,0x50585c);v.box(68,14,12,2,6,5,glow(0x40ffd0,4));v.box(0,19,10,2,6,8,glow(0x40ffd0,3));v.box(66,2,13,2,14,3,0x6a7276);return v}
function van(){const v=new Vox(66,34,28),b=nz([0xd8d4c4,0xc4c0b0],.2);v.box(0,5,1,66,8,26,b);v.box(18,6,0,48,27,28,b);v.box(5,13,2,14,11,24,b);v.box(4,14,4,1,8,20,0x203038).box(7,15,1,8,7,1,0x203038).box(7,15,26,8,7,1,0x203038);v.box(18,14,0,48,5,28,0xc02a34);v.box(30,21,0,14,8,28,0x30b8c8);v.box(32,22,0,10,6,28,0xffffff);v.box(0,7,3,1,3,6,glow(0xffe0a0,2)).box(0,7,19,1,3,6,0x282420);v.box(65,8,3,1,3,4,glow(0xff2010,3)).box(65,8,21,1,3,4,glow(0xff2010,3));
  for(const x of[7,49])for(const z of[0,24]){v.box(x,0,z,11,10,4,0x121416);v.cut(x,0,z,2,2,4).cut(x+9,0,z,2,2,4);v.box(x+4,4,z?27:0,3,3,1,0x8a9090)}return v}
function gen(){const v=new Vox(28,20,16);v.box(0,1,0,28,18,16,nz([0xc89428,0xa87a20],.3));v.box(2,5,0,12,9,1,0x1a1e20);for(let y=6;y<13;y+=2)v.box(3,y,0,10,1,1,0x50585c);v.box(17,9,0,7,5,1,glow(0x50ff90,3));v.box(22,19,4,3,1,3,0x30363a);v.box(0,0,0,28,1,16,0x202628);return v}
function acu(){const v=new Vox(22,16,9);v.box(0,0,0,22,16,9,0xa8aca8);v.cyl(2,8,8,8,6,1,0x23282a);v.cyl(2,8,8,8,2,1,0x70787a);for(let y=3;y<13;y+=2)v.box(16,y,8,5,1,1,0x50585a);return v}
function bigCup(){const v=new Vox(34,56,34);for(let y=0;y<40;y++){const r=10+y*.13;v.cyl(1,17,y,17,r,1,y>12&&y<28?glow(0xe02838,1):glow(0xe8e0cc,1));}v.cyl(1,17,40,17,16.4,3,glow(0xf4f0e0,1));v.cyl(1,20,43,17,1.8,13,(x,y)=>(y>>1)%2?glow(0xff3050,2):glow(0xffffff,1));return v}
function leaf(){const v=new Vox(16,42,3);v.box(0,0,0,16,42,3,nz([0xa83226,0x8c281e],.25));v.box(2,24,0,12,14,3,-1);v.box(2,24,1,12,14,1,glow(0x5a8a90,0));v.box(1,16,0,14,2,3,0xc8ccc8);v.box(0,0,0,16,4,3,0x9aa0a0);v.box(2,8,0,12,5,3,(x,y)=>((x+y)>>1)%2?0xe0b030:0x1c1e20);return v}

export function neon(text,color,w,h,{size=22,font='900 {s}px "Arial Black",Impact,sans-serif',bg=null,power=2.4,border=true,sub=null}={}){
  const H=48,W=Math.round(H*w/h),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
  g.fillStyle=g.strokeStyle=color;g.textAlign='center';g.textBaseline='middle';let s=size;g.font=font.replace('{s}',s);while(g.measureText(text).width>W-10&&s>7){s--;g.font=font.replace('{s}',s)}
  g.fillText(text,W/2,sub?H*.40:H/2+1);if(sub){g.font='bold 10px monospace';g.fillText(sub,W/2,H*.78,W-8)}if(border){g.lineWidth=2;g.strokeRect(2,2,W-4,H-4)}
  const im=g.getImageData(0,0,W,H);for(let i=3;i<im.data.length;i+=4)im.data[i]=im.data[i]>110?255:0;g.putImageData(im,0,0);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;
  const m=new T.MeshBasicMaterial({map:t,alphaTest:bg?0:.4,side:T.DoubleSide});m.color.setScalar(power);const o=new T.Mesh(new T.PlaneGeometry(w,h),m);return o}

export function build(scene,low){
  lights();const bufs=[new Buf(150000),new Buf(150000),new Buf(60000),new Buf(90000)];const put=(v,s,x,y,z,ry=0,org)=>v.emit(bufs[z>15?3:indoor(x,z)&&y<5?0:Math.abs(x)>11.3||z<-22?2:1],s,org||[v.w/2,0,v.d/2],{x,y,z,ry,bake:true,skip:y<=.01?f=>f===3:null});
  // --- superfici
  const speck=(g,w,h,n,a,b)=>{for(let i=0;i<n;i++){g.fillStyle=pick([a,b]);g.fillRect(rnd(w)|0,rnd(h)|0,1+rnd(3)|0,1+rnd(2)|0)}};
  const tile=pixTex(128,128,(g,w,h)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#3a4640':'#a39e84';g.fillRect(x*32,y*32,32,32);g.fillStyle='#0004';g.fillRect(x*32,y*32,32,1);g.fillRect(x*32,y*32,1,32)}speck(g,w,h,900,'#0003','#fff1');for(let i=0;i<5;i++){g.fillStyle='#3a100a55';const x=rnd(w),y=rnd(h);for(let k=0;k<30;k++)g.fillRect(x+rnd(-9,9)|0,y+rnd(-7,7)|0,3,2)}});
  const asph=pixTex(128,128,(g,w,h)=>{g.fillStyle='#34383e';g.fillRect(0,0,w,h);speck(g,w,h,3200,'#1c2026','#4b5058');for(let i=0;i<4;i++){let x=rnd(w),y=rnd(h);g.fillStyle='#14171a';for(let k=0;k<60;k++){g.fillRect(x|0,y|0,2,1);x+=rnd(-1.5,2);y+=rnd(-1,1.4)}}});
  const conc=pixTex(64,64,(g,w,h)=>{g.fillStyle='#7c7a70';g.fillRect(0,0,w,h);speck(g,w,h,700,'#66645c','#8c897e');g.fillStyle='#4a4943';g.fillRect(0,0,w,1);g.fillRect(0,0,1,h)});
  const wall=pixTex(128,128,(g,w,h)=>{g.fillStyle='#6d7a68';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<8;x++){const k=rnd(-9,9);g.fillStyle=`rgb(${104+k},${118+k},${98+k})`;g.fillRect(x*16+(y%2)*8,y*8,15,7)}g.fillStyle='#7a251d';g.fillRect(0,88,w,10);g.fillStyle='#c9b98a';g.fillRect(0,86,w,2);speck(g,w,h,500,'#2a302855','#0004');for(let i=0;i<9;i++){g.fillStyle='#1e160f44';g.fillRect(rnd(w)|0,rnd(60)|0,2,rnd(20,60)|0)}});
  const ceil=pixTex(64,64,(g,w,h)=>{g.fillStyle='#565e58';g.fillRect(0,0,w,h);speck(g,w,h,400,'#48504a','#646c66');g.fillStyle='#2c322e';for(const k of[0,32]){g.fillRect(k,0,2,h);g.fillRect(0,k,w,2)}g.fillStyle='#3a2c1c88';g.fillRect(36,8,16,14)});
  const brick=pixTex(64,64,(g,w,h)=>{g.fillStyle='#2c2624';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<5;x++){const k=rnd(-14,14);g.fillStyle=`rgb(${112+k},${74+k},${62+k})`;g.fillRect(x*16-(y%2)*8,y*8,15,7)}});
  const white=pixTex(64,64,(g,w,h)=>{g.fillStyle='#aeb0a8';g.fillRect(0,0,w,h);speck(g,w,h,260,'#9a9c94','#82847c');g.fillStyle='#7c7e78';g.fillRect(0,0,w,1);g.fillRect(0,0,1,h)});
  const V=(...a)=>new T.Vector3(...a),C=(h,k)=>{const c=new T.Color(h);return V(c.r*k,c.g*k,c.b*k)};
  const gi={wet:.35,p:[V(-5.5,4,4),V(5.5,4,10),V(-5.5,4,10),V(0,2.8,12),V(-7,1.6,13.4),V(7,1.6,13.4),V(10.6,3.3,1)],c:[C(0xd4ffe0,.9),C(0xd4ffe0,.9),C(0xd4ffe0,.9),C(0xff3d9a,1.3),C(0x46d8ff,.8),C(0x46d8ff,.8),C(0xff2010,1.2)]};
  const go={wet:1,p:[V(0,4.4,-.4),V(-4.6,4.9,-10),V(4.6,4.9,-10),V(13,6.6,-16),V(-13.5,5.6,-19),V(-10.2,1.5,-16),V(-9.6,1.4,-1),V(4,3.4,-.3)],c:[C(0xff2a18,2.2),C(0xcfe8ff,1.6),C(0xcfe8ff,1.6),C(0xffb020,2.2),C(0xff8a30,1.6),C(0xff6a10,1.8),C(0x3a8cff,1.4),C(0x30e0ff,.7)]};
  const gb={wet:1,p:[V(-4,4.4,15.4),V(6.5,3.6,15.4),V(12.6,5.6,22.6),V(-12.5,5.6,21.5),V(2.6,2,20.4),V(12,2.9,9.1),V(-12,3.2,6),V(12,3,2)],c:[C(0xe8f4ff,1.6),C(0xff4aa0,2),C(0xffa040,2),C(0x9fd0ff,1.6),C(0x40ffd0,1.4),C(0xffc070,1.8),C(0x60d8ff,1.4),C(0xff4a2a,1.2)]};
  const M=(map,gloss)=>voxMat({vox:false,map,gloss});
  const mw=M(wall),mb=M(brick),mc=M(ceil),mw2=M(white),mco=M(conc);
  const add=(...a)=>{const m=surface(...a);scene.add(m);return m};
  add([-11,0,14.8],[22,0,0],[0,0,-15],44,30,11,7.5,M(tile,gi));
  add([-40,-.02,-.2],[80,0,0],[0,0,-45],100,60,26,15,M(asph,go));
  add([-11.5,.03,0],[23,0,0],[0,0,-1.6],46,3,11,1,mco);
  const asB=M(asph,gb);add([-40,-.02,15.2],[28.6,0,0],[0,0,-15.4],30,16,9,5,asB);add([11.4,-.02,15.2],[28.6,0,0],[0,0,-15.4],30,16,9,5,asB);add([-40,-.02,44],[80,0,0],[0,0,-28.8],100,38,26,9.4,asB);
  add([11.5,.03,10.6],[1.5,0,0],[0,0,-3],4,6,1,2,mco);
  add([-11,4.2,0],[22,0,0],[0,0,14.8],30,20,11,7,mc);
  add([-11,0,14.8],[0,0,-14.8],[0,4.2,0],30,9,5,1,mw);
  const D0=DOOR.z0,D1=DOOR.z1,Dh=DOOR.h;add([11,0,D1],[0,0,14.8-D1],[0,4.2,0],10,9,1.6,1,mw);add([11,0,0],[0,0,D0],[0,4.2,0],16,9,2.7,1,mw);add([11,Dh,D0],[0,0,D1-D0],[0,4.2-Dh,0],4,3,.7,.38,mw);
  add([11.5,0,15],[0,0,D1-15],[0,5.6,0],12,11,2.6,3,mb);add([11.5,0,D0],[0,0,-D0-.2],[0,5.6,0],18,11,4.4,3,mb);add([11.5,Dh,D1],[0,0,D0-D1],[0,5.6-Dh,0],5,6,1.05,1.6,mb);
  add([11,0,D0],[.5,0,0],[0,Dh,0],1,5,.2,1.2,mco);add([11.5,0,D1],[-.5,0,0],[0,Dh,0],1,5,.2,1.2,mco);add([11,Dh,D0],[.5,0,0],[0,0,D1-D0],1,4,.2,1,mco);add([10.98,.012,D1],[.54,0,0],[0,0,D0-D1],1,4,.2,1,mco);
  add([-11.5,0,-.2],[0,0,15.2],[0,5.6,0],30,11,8,3,mb);add([-11.5,0,15],[23,0,0],[0,5.6,0],46,11,12,3,mb);add([-11.5,5.6,15],[23,0,0],[0,0,-15.2],4,4,8,6,mco);
  add([11,0,14.8],[-22,0,0],[0,4.2,0],1,1,7,1,mw).visible=false;
  add([11,0,14.7],[-22,0,0],[0,4.2,0],44,9,7,1,mw);
  // facciata: pieni tra le aperture, dentro e fuori
  const segs=[[-11.5,-7.5],[-3.5,-1.6],[1.6,3.5],[7.5,11.5]];
  for(const[a,b]of segs){const w=b-a,n=Math.ceil(w*2);add([a,0,-.2],[0,3,0],[w,0,0],6,n,1.5,w/2,mb);add([b,0,.2],[0,3,0],[-w,0,0],6,n,.7,w/4.2,mw);
    solid(a,-.25,b,.25,4.2)}
  for(const[a,b]of segs){for(const[x,s]of[[a,-1],[b,1]])if(Math.abs(x)<11)add(s<0?[x,0,-.2]:[x,0,.2],[0,0,s<0?.4:-.4],[0,3,0],1,6,.2,1.5,mco)}
  add([-11.5,3,-.2],[0,2.6,0],[23,0,0],5,46,1.3,11,mb);add([11,3,.2],[0,1.2,0],[-22,0,0],3,44,.3,5.5,mw);add([-11.5,3,.2],[23,0,0],[0,0,-.4],40,1,11,.2,mco);
  solid(-11.5,-.2,-11,15,5.6);solid(11,-.2,11.5,D0,5.6);solid(11,D1,11.5,15,5.6);solid(-11.5,14.7,11.5,15,5.6);
  // pensilina
  add([-9,5,-14],[18,0,0],[0,0,8.5],36,17,9,4,mw2);add([-9,5,-5.5],[18,0,0],[0,.9,0],36,2,9,.5,mw2);add([9,5,-14],[-18,0,0],[0,.9,0],36,2,9,.5,mw2);add([-9,5,-14],[0,0,8.5],[0,.9,0],17,2,4,.5,mw2);add([9,5,-5.5],[0,0,-8.5],[0,.9,0],17,2,4,.5,mw2);
  // cordoli e recinzione lontana
  solid(-18,-26,-15.8,28,2);solid(15.8,-26,18,28,2);solid(-18,25.2,18,28,2);
  // --- oggetti a cubetti
  const S=.07;
  for(const[x,z,s]of[[-4.2,3.4,1],[4.2,3.4,2],[-4.2,7.9,3],[4.2,7.9,4]]){put(shelf(s),S,x,0,z,Math.PI/2);solid(x-.45,z-1.55,x+.45,z+1.55,2)}
  for(let i=0;i<4;i++)for(const k of[-1,1]){if(i>2)continue;put(fridge(i*3+k),.08,k*(4.2+i*1.85),0,14.2)}solid(-10.2,13.7,-3.2,14.8,2.7);solid(3.2,13.7,10.2,14.8,2.7);
  put(machine(),S,MACHINE.x,0,MACHINE.z+.55);solid(-1.4,12.5,1.4,14.8,2.9);
  put(counter(),S,-9.2,0,6.8);solid(-9.85,4.2,-8.55,9.4,1.2);put(register(),.055,-9.2,1.12,5.1,-Math.PI/2);put(roller(),.055,-9.2,1.12,7,-Math.PI/2);
  put(table(),S,8.7,0,5.5);put(booth(),.08,8.7,0,4.1,Math.PI);put(booth(),.08,8.7,0,6.9);solid(7.8,3.7,9.6,7.3,1.2);
  put(trash(),S,2.5,0,1);solid(2.1,.6,2.9,1.4,1.1);
  put(crate(0x8a6038),.065,-10.2,0,1.2,.2);put(crate(0x3a6a80),.065,-10.1,.78,1.2,.5);put(crate(0x8a4038),.065,10.2,0,11.6,.1);solid(-10.8,.7,-9.7,1.7,1.5);
  const pp=pump();for(const x of[-4.6,4.6]){for(const z of[-8.6,-11.4]){put(pp,.052,x,.16,z,x<0?Math.PI/2:-Math.PI/2)}
    const isl=new Vox(22,2,72);isl.box(0,0,0,22,2,72,nz([0x8c8c80,0x74746a],.3));isl.box(0,1,0,1,1,72,0xd0a828).box(21,1,0,1,1,72,0xd0a828);put(isl,.08,x,0,-10);
    const col=new Vox(7,62,7);col.box(0,0,0,7,62,7,nz([0xb4b4a8,0x9a9a90],.2));col.box(0,0,0,7,12,7,(i,j,k)=>((i+j+k)>>2)%2?0xd0a828:0x1c1e20);put(col,.08,x,.1,-10);
    solid(x-.55,-12.2,x+.55,-7.8,2.2)}
  put(car(0x2f6f78),.078,7.6,0,-17.6,.5);solid(5.6,-19,9.7,-16.2,1.5);put(car(0,1),.078,-10.2,0,-16.4,-.35);solid(-12.3,-17.6,-8.1,-15.1,1.5);put(car(0xb08a30),.078,-1.5,0,-21,Math.PI-.1);solid(-3.8,-22.2,.9,-19.9,1.5);
  put(vending(0x2850a0,0x80c0ff),.062,-9.6,0,-.75);solid(-10.3,-1.3,-8.9,-.2,2.1);put(vending(0x207050,0x90ffc0),.062,9.6,0,-.75);solid(8.9,-1.3,10.3,-.2,2.1);
  put(tyres(),.07,-12.6,0,-5);put(tyres(),.07,-13.5,0,-5.5,.4);solid(-14,-6,-12.1,-4.5,1);put(trash(),S,2.5,0,-1);solid(2.1,-1.4,2.9,-.6,1.1);put(trash(),S,-7,0,-10);
  for(const[x,z,s]of[[-19,-14,1],[-21,-4,2],[20,-9,3],[22,-22,4],[-24,-26,5],[14,-30,6],[-9,-31,7]])put(tree(s),.2,x,0,z,s);
  // retro e fianchi
  const dp=dumpster();put(dp,.075,-8.2,0,16.4);solid(-9.35,15.7,-7.05,17.1,1.5);put(dp,.075,-5.3,0,16.5,.12);solid(-6.5,15.7,-4.1,17.2,1.5);
  put(tank(),.075,3.4,0,21.2);solid(.8,20.2,6.1,22.2,2.7);put(van(),.085,-8.4,0,21.4,.22);solid(-11.4,19.6,-5.5,23.2,2.8);
  put(gen(),.075,1.6,0,15.9,Math.PI);solid(.5,15.2,2.7,16.6,1.4);put(crate(0x8a6038),.075,9.6,0,16.1,.2);put(crate(0x3a6a80),.075,10.7,0,16.3,-.1);put(crate(0x8a4038),.07,10.1,.9,16.2,.5);solid(9,15.4,11.4,16.9,1.7);
  put(crate(0x6a5a38),.075,10.8,0,22.8,.6);solid(10.1,22.1,11.5,23.5,.9);put(tyres(),.07,-13.9,0,12.4);put(tyres(),.07,-14.6,0,11.5,.6);solid(-15.2,10.9,-13.3,13,1);put(tyres(),.07,13.9,0,23.6,.3);
  put(vending(0x2850a0,0x80c0ff),.062,-12,0,8.6,-Math.PI/2);solid(-12.6,7.9,-11.5,9.3,2.1);put(trash(),S,12.1,0,11.3);solid(11.7,10.9,12.5,11.7,1.1);put(car(0x6a7a3a),.078,13.9,0,-1.4,Math.PI/2+.06);solid(12.9,-3.7,14.9,.9,1.5);
  for(const x of[-9.4,-1.4,4.4])put(acu(),.075,x,3.1,15.35);put(bigCup(),.12,-5.5,5.6,8);put(acu(),.12,4,5.6,11);
  for(const[x,z,s]of[[-20,5,8],[20.5,9,9],[-19,21,10],[-7,29,11],[8,30,12],[21,24,13]])put(tree(s),.2,x,0,z,s);
  // palo insegna e lampione
  const pole=new Vox(5,70,5);pole.box(0,0,0,5,70,5,0x50585c);put(pole,.1,13,0,-16);solid(12.7,-16.3,13.3,-15.7,7);
  const sg=new Vox(44,30,6);sg.box(0,0,0,44,30,6,0x23282c);sg.box(0,0,0,44,1,6,glow(0xff3010,3)).box(0,29,0,44,1,6,glow(0xff3010,3)).box(0,0,0,1,30,6,glow(0xff3010,3)).box(43,0,0,1,30,6,glow(0xff3010,3));put(sg,.1,13,5.6,-16,.35);
  const lamp=new Vox(16,58,4);lamp.box(0,0,0,3,58,3,0x3c4246);lamp.box(0,55,0,16,3,3,0x3c4246);lamp.box(10,54,0,6,1,3,glow(0xffa040,7));put(lamp,.1,-14,0,-19.3,0,[1,0,2]);put(lamp,.1,-14.4,0,21.5,0,[1,0,2]);put(lamp,.1,14.4,0,22.6,Math.PI,[1,0,2]);
  const wl=new Vox(9,4,6);wl.box(0,1,0,9,3,6,0x3c4246);wl.box(1,0,1,7,1,4,glow(0xffd8a0,7));for(const[x,y,z,r]of[[-4,4.3,15.25,0],[6.5,4,15.25,0],[11.75,3.05,9.1,Math.PI/2],[-11.75,3.6,6,-Math.PI/2]])put(wl,.075,x,y,z,r);
  for(let i=0;i<2;i++){const f=new Vox(4,14,300);for(let z=0;z<300;z+=1){if(z%18<2)f.box(1,0,z,2,14,1,0x4a4238);f.set(1,10,z,0x5a5044).set(1,9,z,0x5a5044).set(1,4,z,0x5a5044).set(1,3,z,0x5a5044)}put(f,.12,i?16.6:-16.6,0,-10);put(f,.12,i?16.6:-16.6,0,25.5);if(i)put(f,.12,0,0,25.9,Math.PI/2)}
  const fl=new Vox(26,2,5);fl.box(0,1,0,26,1,5,0x9aa0a0);fl.box(1,0,1,24,1,3,glow(0xd8ffe8,5));const fd=new Vox(26,2,5);fd.box(0,1,0,26,1,5,0x9aa0a0);fd.box(1,0,1,24,1,3,glow(0x90c8a0,1));
  for(const x of[-5.5,5.5])for(const z of[4,10])put(z===4&&x>0?fd:fl,.08,x,4.04,z,Math.PI/2);
  const cl=new Vox(12,1,12);cl.box(0,0,0,12,1,12,glow(0xd8ecff,6));for(const x of[-6.6,-2.6,2.6,6.6])for(const z of[-8,-12])put(cl,.08,x,4.93,z);
  const sm=voxMat({}),quads=bufs.map(b=>b.q).join('+');const stats=[];for(const b of bufs){const stat=new T.Mesh(b.geometry(),sm);stats.push(stat);stat.matrixAutoUpdate=false;scene.add(stat)}
  // --- insegne
  const sign=(t,c,w,h,x,y,z,ry,o)=>{const m=neon(t,c,w,h,o);m.position.set(x,y,z);m.rotation.y=ry||0;m.updateMatrix();m.matrixAutoUpdate=false;scene.add(m);return m};
  const PI=Math.PI,signs={};
  signs.main=sign('PUMP & SCREAM','#ff4028',9.5,1.5,0,4.35,-.32,PI,{size:34,sub:'GAS • SODA • SLURP!',border:false,power:3.2});
  sign('PUMP & SCREAM','#ff5030',7.5,.8,0,5.45,-14.1,PI,{size:30,border:false,power:2.6});sign('PUMP & SCREAM','#ff5030',7.5,.8,0,5.45,-5.4,0,{size:30,border:false,power:2.2});
  sign('SLURP-O-MATIC','#ff5ab0',2.7,.55,0,3.25,12.4,PI,{size:26,power:3});sign('SNACKS','#9fb096',4,1,-10.95,3.15,8.3,PI/2,{size:30,sub:'FOR THE UNDEAD',bg:'#121a18',power:.5});
  sign('OPEN 24H','#30e0ff',1.8,.6,-2.55,2.4,-.24,PI,{size:24,power:2.6});sign('SLURP!','#ff50a0',1.8,.7,2.55,2.3,-.24,PI,{size:26,power:2.6});
  sign('USCITA','#40ff90',1.5,.46,10.94,3,9.1,-PI/2,{size:28,power:2.6});sign('REFILL','#ffb040',2.2,.62,11.56,3.95,9.1,PI/2,{size:30,power:2.8});
  sign('PUMP & SCREAM','#ff4aa0',7,1.15,5.6,4.55,15.06,0,{size:32,border:false,power:2.8});sign('VIETATO MORIRE QUI','#30e0ff',3.6,.62,-6.6,2.75,15.06,0,{size:22,power:2.2});sign('PORTA →','#40ff90',1.9,.55,10,2.7,15.06,0,{size:26,power:2.4});
  sign('SLURP!','#30e0ff',3.4,1.2,-11.56,3.3,3,-PI/2,{size:34,power:2.6});sign('24H','#ff5030',1.5,.8,11.56,2.6,3,PI/2,{size:32,power:2.4});
  sign('EXIT','#ff3018',1,.42,0,3.5,.24,0,{size:26,power:2.6});sign('NIENTE RESTI','#d8c890',2.2,.55,10.95,2.6,12.2,-PI/2,{size:20,bg:'#401410',power:.55});
  sign('FREE REFILL*','#ffc030',3.4,.8,10.95,3.1,5.5,-PI/2,{size:26,sub:'*per sempre',power:1.6});
  for(const k of[-.32,.32]){const a=sign('PUMP&SCREAM','#ffc030',4,1.1,13+Math.sin(.35)*k*1.05,7.75,-16+Math.cos(.35)*k*1.05,k<0?PI+.35:.35,{size:24,border:false,power:2.6});sign('$4.20','#ff3a20',3.4,1.3,a.position.x,6.45,a.position.z,a.rotation.y,{size:34,border:false,power:3})}
  // --- cielo
  const sky=new T.Mesh(new T.SphereGeometry(110,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uFlash:G.uFlash,uT:G.uT},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform float uFlash,uT;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);if(v.y<-.005){gl_FragColor=vec4(.0021,.0033,.0070,1.);return;}vec2 p=v.xz/(y+.18);float c=n(p*1.3+uT*.02)*.6+n(p*3.1+uT*.04)*.4;vec3 col=mix(vec3(.045,.035,.075),vec3(.006,.012,.035),smoothstep(0.,.5,y));col+=vec3(.10,.03,.035)*exp(-y*9.);col+=smoothstep(.45,.9,c)*vec3(.03,.035,.06)*(1.+uFlash*9.);
vec3 m=normalize(vec3(-.35,.42,-1.));float md=dot(v,m);col+=vec3(.95,1.,.85)*smoothstep(.9975,.998,md)*1.6*(.7+.3*n(v.xy*40.))+vec3(.12,.17,.2)*pow(max(md,0.),60.);gl_FragColor=vec4(col+uFlash*vec3(.12,.16,.25),1.);}`}));sky.renderOrder=-2;scene.add(sky);
  const city=pixTex(512,64,(g,w,h)=>{g.clearRect(0,0,w,h);let x=0;while(x<w){const bw=8+rnd(26)|0,bh=8+rnd(40)|0;g.fillStyle='#0a0c14';g.fillRect(x,h-bh,bw,bh);for(let j=h-bh+3;j<h;j+=4)for(let i=x+2;i<x+bw-2;i+=3)if(Math.random()<.13){g.fillStyle=pick(['#ffb050','#ff7030','#60a0c0']);g.fillRect(i,j,1,2)}x+=bw-1}});city.repeat.set(2,1);city.wrapT=T.ClampToEdgeWrapping;
  const cy=new T.Mesh(new T.CylinderGeometry(85,85,24,32,1,true),new T.MeshBasicMaterial({map:city,side:T.BackSide,alphaTest:.5,fog:false}));cy.position.y=8.5;cy.renderOrder=-1;scene.add(cy);
  // --- coni di luce
  const cg=new T.CylinderGeometry(.35,2.1,4.7,14,1,true);cg.translate(0,-2.35,0);const cm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(.16,.21,.28)}},vertexShader:'varying float a;varying vec3 n,e;void main(){a=1.+position.y/4.7;vec4 m=modelViewMatrix*vec4(position,1.);e=normalize(-m.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}',fragmentShader:'varying float a;varying vec3 n,e;uniform vec3 c;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);gl_FragColor=vec4(c*a*a*f,1.);}'});
  const cones=new T.InstancedMesh(cg,cm,4);cones.frustumCulled=false;{const m=new T.Matrix4();let i=0;for(const x of[-2.6,2.6])for(const z of[-8,-12])cones.setMatrixAt(i++,m.makeTranslation(x,4.9,z))}cm.vertexShader=cm.vertexShader.replaceAll('modelViewMatrix*','modelViewMatrix*instanceMatrix*');scene.add(cones);
  // --- pioggia
  const nR=low?450:1100,rp=new Float32Array(nR*6),rk=new Float32Array(nR*2);for(let i=0;i<nR;i++){const a=[rnd(),rnd(),rnd()];rp.set(a,i*6);rp.set(a,i*6+3);rk[i*2+1]=1}
  const rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(rp,3));rg.setAttribute('k',new T.BufferAttribute(rk,1));
  const rain=new T.LineSegments(rg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uT:G.uT,uFlash:G.uFlash},vertexShader:`attribute float k;uniform float uT;varying float a;void main(){vec3 B=vec3(26.,12.,26.);vec3 s=position*B;s.y-=uT*(15.+position.x*5.);s.x+=uT*1.2;vec3 p=mod(s-cameraPosition,B)-B*.5+cameraPosition;p.y+=k*.42;p.x-=k*.035;a=.22*k+.03;
bool dry=(p.z>-.3&&p.z<15.2&&abs(p.x)<11.6)||(abs(p.x)<9.&&p.z<-5.5&&p.z>-14.&&p.y<5.9);gl_Position=dry||p.y<0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:'varying float a;uniform float uFlash;void main(){gl_FragColor=vec4(vec3(.5,.62,.8)*a*(1.+uFlash*3.),1.);}'}));rain.frustumCulled=false;scene.add(rain);

  // --- assi delle barricate (instanced)
  const pv=new Vox(50,5,2);pv.box(0,0,0,50,5,2,(x,y)=>hash(x>>3,y,5)<.3?0x6a4826:0x8a6034);pv.cut(0,4,0,2,1,2).cut(48,0,0,2,1,2);for(const x of[3,46])pv.box(x,2,0,1,1,1,0xb0b0a8);
  const cube=newCube();lightCube(cube,0,1.5,-.4);const pm=voxMat({kind:'dyn',cube}),planks=new T.InstancedMesh(voxGeo(pv,.088,[25,2,1]),pm,15);planks.frustumCulled=false;scene.add(planks);
  const bars=OPEN.map((q,i)=>({x:(q[0]+q[1])/2,w:q[1]-q[0],n:5,hp:100,i,z:0}));bars.push({x:11.2,z:(DOOR.z0+DOOR.z1)/2,w:DOOR.z1-DOOR.z0,n:5,hp:100,i:3,door:true});const o3=new T.Object3D();
  // porta laterale a due ante: si apre da sola quando passi, i mostri la sfondano, si ripara come le assi
  const dcube=newCube();lightCube(dcube,11.8,1.4,9.1);const dm=voxMat({kind:'dyn',cube:dcube}),lg=voxGeo(leaf(),.0625,[0,0,1.5]),leaves=[0,1].map(i=>{const m=new T.Mesh(lg,dm);m.position.set(11.25,.02,i?DOOR.z1:DOOR.z0);scene.add(m);return m});
  const door={o:0,dir:1,b:bars[3],hit:0},doorTick=(dt,p)=>{const near=Math.abs(p.x-11.2)<2.1&&Math.abs(p.z-door.b.z)<1.7;if(near&&door.o<.02)door.dir=p.x<11.2?1:-1;door.o+=((near?1:0)-door.o)*Math.min(1,dt*9);door.hit=Math.max(0,door.hit-dt*4);const a=door.o*1.75*door.dir+Math.sin(door.hit*30)*door.hit*.06,on=door.b.n>0;leaves[0].rotation.y=-Math.PI/2+a;leaves[1].rotation.y=Math.PI/2-a;leaves[0].visible=leaves[1].visible=on;DYN[0].on=on&&door.o<.4;
    stats[0].visible=!(p.z>15.3&&on);stats[3].visible=!indoor(p.x,p.z)};
  const setPlank=(b,j,k)=>{if(b.door)return;o3.position.set(b.x+(1-k)*.4,.38+j*.52-(1-k)*1.2,-.32-(j%2)*.09-(1-k)*1.4);o3.rotation.set((1-k)*2,0,(j%2?1:-1)*(.03+.05*hash(b.i,j,3))+(1-k));o3.scale.set(b.w/4.1*1.03,1,1).multiplyScalar(k>0?1:.0001);o3.updateMatrix();planks.setMatrixAt(b.i*5+j,o3.matrix);planks.instanceMatrix.needsUpdate=true};
  for(const b of bars)if(!b.door)for(let j=0;j<5;j++)setPlank(b,j,1);
  // --- bombole esplosive
  const bv=new Vox(11,17,11);bv.cyl(1,5,0,5,5,15,nz([0xc03020,0xa02418],.3));bv.cyl(1,5,5,5,5.1,4,0xe0c040);bv.cyl(1,5,15,5,2,2,0x90989a);bv.box(4,6,0,3,2,1,0x181818);
  const bc=newCube();lightCube(bc,5,1,-7);const bm=new T.InstancedMesh(voxGeo(bv,.062,[5.5,0,5.5]),voxMat({kind:'dyn',cube:bc}),10);bm.frustumCulled=false;scene.add(bm);
  const barrels=[[-2.6,-3],[2.6,-6.2],[-7.4,-7],[7.6,-9],[0,-14.5],[10.4,-4],[-2.2,17.8],[8.2,18.6],[13.8,14],[-13,16.6]].map(([x,z],i)=>({x,z,i,on:true}));
  const setBarrel=(b,on)=>{b.on=on;o3.position.set(b.x,0,b.z);o3.rotation.set(0,b.i,0);o3.scale.setScalar(on?1:.0001);o3.updateMatrix();bm.setMatrixAt(b.i,o3.matrix);bm.instanceMatrix.needsUpdate=true};barrels.forEach(b=>setBarrel(b,true));
  return{bars,setPlank,door,doorTick,barrels,setBarrel,signs,quads,cones,rain}}

// ---------- Navigazione (campo di flusso) ----------
const CX=.5,NX=64,NZ=101,OX=-16,OZ=-24.5;export const N=NX*NZ;
const block=new Uint8Array(N);
export const cell=(x,z)=>{const i=clamp((x-OX)/CX|0,0,NX-1),j=clamp((z-OZ)/CX|0,0,NZ-1);return i+j*NX};
export function navInit(){for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=OX+(i+.5)*CX,z=OZ+(j+.5)*CX,r=.32;let b=i===0||i===NX-1;for(const q of BOXES)if(q.y0<1&&x>q.x0-r&&x<q.x1+r&&z>q.z0-r&&z<q.z1+r)b=true;block[i+j*NX]=b?1:0}}
const Q=new Int32Array(N);
export function flow(f,x,z){f.fill(9999);let h=0,t=0,s=cell(x,z);if(block[s]){let best=s,bd=1e9;const si=s%NX,sj=s/NX|0;for(let dj=-3;dj<4;dj++)for(let di=-3;di<4;di++){const i=si+di,j=sj+dj;if(i<0||j<0||i>=NX||j>=NZ)continue;const c=i+j*NX;if(!block[c]&&di*di+dj*dj<bd){bd=di*di+dj*dj;best=c}}s=best}
  f[s]=0;Q[t++]=s;while(h<t){const c=Q[h++],d=f[c]+1,i=c%NX;if(i>0&&!block[c-1]&&f[c-1]>d){f[c-1]=d;Q[t++]=c-1}if(i<NX-1&&!block[c+1]&&f[c+1]>d){f[c+1]=d;Q[t++]=c+1}if(c>=NX&&!block[c-NX]&&f[c-NX]>d){f[c-NX]=d;Q[t++]=c-NX}if(c<N-NX&&!block[c+NX]&&f[c+NX]>d){f[c+NX]=d;Q[t++]=c+NX}}}
export function flowDir(f,x,z,out){const c=cell(x,z),i=c%NX,j=c/NX|0;let b=f[c],bx=0,bz=0;if(block[c])b=99999;for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){if(!di&&!dj)continue;const a=i+di,e=j+dj;if(a<0||e<0||a>=NX||e>=NZ)continue;const k=a+e*NX;if(block[k])continue;if(di&&dj&&(block[i+di+j*NX]||block[i+e*NX]))continue;const v=f[k]+(di&&dj?.4:0);if(v<b){b=v;bx=di;bz=dj}}
  if(!bx&&!bz)return false;const tx=OX+(i+bx+.5)*CX-x,tz=OZ+(j+bz+.5)*CX-z,l=Math.hypot(tx,tz)||1;out.x=tx/l;out.z=tz/l;return true}
export function slide(p,r){for(const q of BOXES){if(q.y0>1.2)continue;const cx=clamp(p.x,q.x0,q.x1),cz=clamp(p.z,q.z0,q.z1),dx=p.x-cx,dz=p.z-cz,d=dx*dx+dz*dz;if(d>=r*r)continue;if(d>1e-8){const l=Math.sqrt(d),k=(r-l)/l;p.x+=dx*k;p.z+=dz*k}else{const a=p.x-q.x0,b=q.x1-p.x,c=p.z-q.z0,e=q.z1-p.z,m=Math.min(a,b,c,e);if(m===a)p.x=q.x0-r;else if(m===b)p.x=q.x1+r;else if(m===c)p.z=q.z0-r;else p.z=q.z1+r}}}
export function rayWorld(o,d,max){let t=max;if(d.y<0)t=Math.min(t,-o.y/d.y);const slab=(q)=>{let a=0,b=t;for(const k of['x','y','z']){const lo=q[k+'0'],hi=q[k+'1'],D=d[k],O=o[k];if(Math.abs(D)<1e-7){if(O<lo||O>hi)return}else{let u=(lo-O)/D,v=(hi-O)/D;if(u>v){const s=u;u=v;v=s}if(u>a)a=u;if(v<b)b=v;if(a>b)return}}if(a>0)t=a};for(const q of BOXES)slab(q);for(const q of STR)slab(q);if(DYN[0].on)slab(DYN[0]);return t}
export const DYN=[{on:true,x0:11.15,x1:11.35,y0:0,y1:2.6,z0:8.1,z1:10.1}];
export const freeCell=(x,z)=>!block[cell(x,z)];
const STR=[{x0:-11.5,x1:11.5,y0:3,y1:5.6,z0:-.2,z1:.2},{x0:11,x1:11.5,y0:2.6,y1:5.6,z0:8.1,z1:10.1},{x0:-11,x1:11,y0:4.2,y1:4.6,z0:0,z1:15},{x0:-9,x1:9,y0:5,y1:5.9,z0:-14,z1:-5.5}];
