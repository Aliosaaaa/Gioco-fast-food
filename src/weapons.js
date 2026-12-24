// Armi: modelli in prima persona e statistiche.
import * as T from 'three';
import {Vox,voxGeo,voxMat,glow,hash} from './engine.js';
const nz=(a,b,k=.3)=>(x,y,z)=>hash(x>>1,y>>1,z>>1)<k?b:a;
const ST=nz(0x5c666c,0x4a5358),DK=nz(0x24292c,0x1a1e20),WD=nz(0x8a5a2e,0x744a24),GL=nz(0x3a4a30,0x303e28),SK=nz(0x9a7a5c,0x86684c);
function hand(v,x,y,z){v.box(x,y,z,8,8,7,GL);for(let i=0;i<4;i++)v.box(x-1,y+i*2,z-1,3,1,7,SK);v.box(x+1,y-6,z+4,7,8,9,GL);v.box(x+1,y-12,z+9,8,10,9,nz(0x4a5a38,0x3c4a2c))}
const M={
 pistol(){const v=new Vox(14,34,46);hand(v,3,10,28);v.box(5,8,27,5,14,7,DK);v.box(4,21,8,7,3,28,DK);v.box(4,24,6,7,5,31,ST);for(let z=28;z<36;z+=2)v.box(4,25,z,7,3,1,0x30363a);v.box(6,29,8,1,1,2,glow(0x60ff80,2));v.box(5,29,34,1,1,2,glow(0x60ff80,1)).box(9,29,34,1,1,2,glow(0x60ff80,1));v.box(6,25,5,3,3,2,0x0c0e10);v.box(5,16,21,1,5,6,DK);v.box(4,25,12,7,3,9,0xb03020);return[v,[7,24,30],[7,26,3]]},
 shotgun(){const v=new Vox(16,38,92);v.box(5,24,2,3,3,52,ST).box(9,24,2,3,3,52,ST);v.box(5,20,10,7,4,40,DK);v.box(4,19,22,9,6,20,WD);for(let z=24;z<42;z+=3)v.box(4,19,z,9,6,1,0x4a2e14);v.box(4,18,52,9,10,16,ST);v.box(4,14,68,8,11,24,WD);v.box(5,8,66,6,10,7,WD);v.box(7,27,3,2,2,2,glow(0xffa030,6));hand(v,4,8,64);v.box(3,14,26,11,6,12,GL);v.box(12,21,55,2,3,8,0xc02818);return[v,[8,24,62],[8,25,0]]},
 smg(){const v=new Vox(16,40,64);v.box(5,22,14,7,8,38,DK);v.box(6,24,2,4,4,14,ST);v.cyl(2,8,26,4,3.4,6,DK);v.cyl(2,8,14,26,5,9,nz(0xc02418,0xa01c12));v.box(3,16,28,11,2,5,0xe8e0cc);v.cyl(2,8,14,25,5,1,0xb0b8b8);v.box(6,30,20,4,2,16,ST);v.box(5,8,42,5,14,7,DK);v.box(5,24,52,5,4,12,ST);hand(v,4,9,43);v.box(3,8,18,10,8,7,GL);v.box(7,32,18,1,2,1,glow(0x40e0ff,6));return[v,[8,24,46],[8,26,1]]},
 cannon(){const v=new Vox(24,44,78);v.cyl(2,12,26,2,8,52,nz(0xc8342a,0xa82820));v.cyl(2,12,26,0,9,4,0xe8e0cc);v.cyl(2,12,26,0,6,3,0x0a0c0c);v.cyl(2,12,26,24,9,3,0xe8e0cc);v.cyl(2,12,26,46,9,3,0xe8e0cc);v.box(9,34,18,7,5,22,glow(0x40ffd0,4));v.box(8,33,17,9,1,24,ST);v.box(7,20,54,11,12,22,DK);v.box(9,8,52,6,14,7,DK);hand(v,8,8,52);v.box(4,12,22,12,8,10,GL);v.box(10,32,58,4,4,12,glow(0xff40a0,3));return[v,[12,26,54],[12,26,0]]},
 mini(){const v=new Vox(26,42,86);for(let i=0;i<6;i++){const a=i*Math.PI/3;v.cyl(2,13+Math.round(Math.cos(a)*5),25+Math.round(Math.sin(a)*5),0,1.4,44,ST)}for(const z of[3,20,38])v.cyl(2,13,25,z,8,3,nz(0xd8a828,0xb88c1c));v.cyl(2,13,25,44,9,26,DK);v.cyl(2,13,25,50,9.4,4,glow(0xffa020,3));v.box(9,34,46,8,7,18,nz(0xd8a828,0xb88c1c));v.box(11,8,62,6,12,7,DK);hand(v,10,8,62);v.box(6,33,30,14,3,4,ST);v.box(4,34,28,10,6,8,GL);return[v,[13,25,58],[13,25,0]]},
 tesla(){const v=new Vox(26,42,80);v.box(9,20,26,8,12,44,nz(0xd8dce0,0xb8bcc4));for(let i=0;i<5;i++)v.cyl(2,13,26,4+i*6,7-i*.4,2,i%2?0x8090a0:glow(0x50c8ff,6));v.cyl(2,13,26,2,2,28,glow(0xa0e8ff,8));v.ball(13,26,3,4,4,3.5,glow(0xc0f0ff,9));v.box(10,32,34,6,5,20,glow(0x5080ff,5));v.box(9,36,32,8,1,24,DK);v.box(11,8,54,6,13,7,DK);hand(v,10,8,54);v.box(6,13,34,12,8,9,GL);v.box(8,22,60,10,8,12,DK);return[v,[13,25,56],[13,26,0]]}
};
export const WEAP={
 pistol:{name:'Pistola',ico:'🔫',mag:12,res:Infinity,dmg:36,rate:.2,rel:1,spread:.004,kick:.016,pel:1,price:0,desc:'Munizioni infinite'},
 shotgun:{name:'Doppietta',ico:'💥',mag:6,res:30,dmg:20,rate:.72,rel:1.5,spread:.05,kick:.055,pel:9,price:90,desc:'Devasta da vicino'},
 smg:{name:'Mitra Lattina',ico:'🥫',mag:36,res:180,dmg:22,rate:.078,rel:1.35,spread:.018,kick:.007,pel:1,price:220,desc:'Raffica velocissima'},
 cannon:{name:'Cannone Slurp',ico:'🥤',mag:4,res:12,dmg:240,rate:.85,rel:1.9,spread:0,kick:.07,pel:1,gem:4,boom:3.6,desc:'Esplosione ad area'},
 mini:{name:'Frullatore',ico:'🌪️',mag:120,res:360,dmg:27,rate:.045,rel:2.4,spread:.026,kick:.005,pel:1,gem:7,desc:'Mitragliatrice a 6 canne'},
 tesla:{name:'Raggio Gazzosa',ico:'⚡',mag:24,res:96,dmg:95,rate:.24,rel:1.7,spread:0,kick:.012,pel:1,gem:10,chain:5,desc:'Fulmine che salta su 5 mostri'}
};
export const ORDER=['pistol','shotgun','smg','cannon','mini','tesla'];
const S=.0046;
export function buildGuns(cam,cube){const mat=voxMat({kind:'dyn',cube,rim:.5}),g={};for(const k of ORDER){const[v,org,mz]=M[k](),m=new T.Mesh(voxGeo(v,S,org),mat);m.visible=false;m.frustumCulled=false;const h=new T.Object3D();h.position.set((mz[0]-org[0])*S,(mz[1]-org[1])*S,(mz[2]-org[2])*S-.02);m.add(h);m.userData.mz=h;cam.add(m);g[k]=m}return g}
