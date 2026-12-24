// Motore: voxel -> mesh, luce precalcolata, materiali, post-processing.
import * as T from 'three';

export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const pick=a=>a[Math.floor(Math.random()*a.length)];
export const clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const lerp=(a,b,t)=>a+(b-a)*t;
const hash=(x,y,z)=>{let h=(x*374761393+y*668265263+z*2147483647)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
export {hash};
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;LIN[i]=c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}

// ---------- Luci statiche ----------
export const LIGHTS=[];
export const OPEN=[[-7.5,-3.5],[-1.6,1.6],[3.5,7.5]];export const OPEN_H=3;
// Edificio: scatola [-BX,BX] x [0,BZ]; aperture sul davanti (OPEN) e porta laterale a destra (DOOR)
const BX=11.2,BZ=14.9;export const DOOR={z0:8.1,z1:10.1,h:2.6};
export const indoor=(x,z)=>z>0&&z<BZ&&x>-BX&&x<BX;
function walled(ax,ay,az,ai,l){const bi=l.in;if(ai&&bi)return false;const dx=l.x-ax,dy=l.y-ay,dz=l.z-az;let a=0,b=1;
  if(Math.abs(dx)<1e-6){if(ax<-BX||ax>BX)return false}else{let u=(-BX-ax)/dx,v=(BX-ax)/dx;if(u>v){const s=u;u=v;v=s}if(u>a)a=u;if(v<b)b=v}
  if(Math.abs(dz)<1e-6){if(az<0||az>BZ)return false}else{let u=-az/dz,v=(BZ-az)/dz;if(u>v){const s=u;u=v;v=s}if(u>a)a=u;if(v<b)b=v}
  if(a>=b)return false;if(!ai&&!bi)return Math.min(ay+dy*a,ay+dy*b)<5.6;
  const t=ai?b:a,x=ax+dx*t,y=ay+dy*t,z=az+dz*t;if(z<.01){if(y>OPEN_H)return true;for(const q of OPEN)if(x>q[0]&&x<q[1])return false;return true}
  return!(x>BX-.01&&y<DOOR.h&&z>DOOR.z0&&z<DOOR.z1)}
export function addLight(x,y,z,color,int,range){const c=new T.Color(color);LIGHTS.push({x,y,z,r:c.r*int,g:c.g*int,b:c.b*int,range,in:indoor(x,z)})}
export function sampleLight(x,y,z,nx,ny,nz,out,o=0){
  const inside=indoor(x,z);
  const up=.6+.4*ny;let r=(inside?.050:.026)*up,g=(inside?.064:.040)*up,b=(inside?.070:.085)*up;
  for(let i=0;i<LIGHTS.length;i++){const l=LIGHTS[i];let dx=l.x-x,dy=l.y-y,dz=l.z-z;const d2=dx*dx+dy*dy+dz*dz;if(d2>l.range*l.range)continue;
    if(walled(x,y,z,inside,l))continue;
    const d=Math.sqrt(d2)+1e-4,nl=(nx*dx+ny*dy+nz*dz)/d,w=(nl+.22)/1.22;if(w<=0)continue;
    const f=1-d/l.range,a=w*f*f;r+=l.r*a;g+=l.g*a;b+=l.b*a}
  out[o]=r;out[o+1]=g;out[o+2]=b;return out}

// ---------- Buffer crescente ----------
export class Buf{
  constructor(n=4096){this.n=0;this.q=0;this.cap=n;this.p=new Float32Array(n*3);this.nr=new Int8Array(n*4);this.c=new Uint16Array(n*4);this.l=new Uint16Array(n*4);this.k=new Uint8Array(n*4);this.ix=new Uint32Array(n*1.5);this.parts=[]}
  grow(){this.cap*=2;for(const k of['p','nr','c','l','k','ix']){const a=new this[k].constructor(this[k].length*2);a.set(this[k]);this[k]=a}}
  geometry(skinned){const g=new T.BufferGeometry(),n=this.n;
    g.setAttribute('position',new T.BufferAttribute(this.p.slice(0,n*3),3));
    g.setAttribute('normal',new T.BufferAttribute(this.nr.slice(0,n*4),4,true));
    g.setAttribute('color',new T.BufferAttribute(this.c.slice(0,n*4),4,true));
    g.setAttribute('aL',new T.BufferAttribute(this.l.slice(0,n*4),4,true));
    if(skinned){g.setAttribute('skinIndex',new T.BufferAttribute(this.k.slice(0,n*4),4));const w=new Uint8Array(n*4);for(let i=0;i<n;i++)w[i*4]=255;g.setAttribute('skinWeight',new T.BufferAttribute(w,4,true))}
    g.setIndex(new T.BufferAttribute(this.ix.slice(0,this.q*6),1));g.computeBoundingSphere();return g}
}
const AO=[.42,.62,.82,1],tmpL=[0,0,0];
export const glow=(c,g)=>c|(g<<24);
export class Vox{
  constructor(w,h,d){this.w=w;this.h=h;this.d=d;this.a=new Int32Array(w*h*d).fill(-1)}
  i(x,y,z){return x+this.w*(y+this.h*z)}
  has(x,y,z){return x>=0&&y>=0&&z>=0&&x<this.w&&y<this.h&&z<this.d&&this.a[this.i(x,y,z)]>=0}
  set(x,y,z,c){x|=0;y|=0;z|=0;if(x>=0&&y>=0&&z>=0&&x<this.w&&y<this.h&&z<this.d)this.a[this.i(x,y,z)]=c;return this}
  box(x,y,z,w,h,d,c){const f=typeof c==='function';for(let k=z;k<z+d;k++)for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const v=f?c(i,j,k):c;if(v!==undefined)this.set(i,j,k,v)}return this}
  cut(x,y,z,w,h,d){return this.box(x,y,z,w,h,d,-1)}
  // cilindro lungo l'asse 0/1/2
  cyl(ax,cx,cy,cz,r,len,c){const f=typeof c==='function';const R=Math.ceil(r);for(let t=0;t<len;t++)for(let u=-R;u<=R;u++)for(let v=-R;v<=R;v++)if(u*u+v*v<=r*r+.3){const p=ax===1?[cx+u,cy+t,cz+v]:ax===2?[cx+u,cy+v,cz+t]:[cx+t,cy+u,cz+v];this.set(p[0],p[1],p[2],f?c(...p):c)}return this}
  ball(cx,cy,cz,rx,ry,rz,c){const f=typeof c==='function';for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry,e=(z-cz)/rz;if(a*a+b*b+e*e<=1)this.set(x,y,z,f?c(x,y,z):c)}return this}
  // scrive nel buffer; org = pivot in voxel; bake = usa la luce statica
  emit(buf,s,org=[0,0,0],{x=0,y=0,z=0,ry=0,part=0,bake=false,jit=.2,skip=null}={}){
    const {w,h,d,a}=this,dim=[w,h,d],cs=Math.cos(ry),sn=Math.sin(ry),q0=buf.q,P=[0,0,0],N=[0,0,0],C=[0,0,0],ao=[0,0,0,0];
    for(let k=0;k<d;k++)for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=a[i+w*(j+h*k)];if(c<0)continue;
      const jv=1-jit*.55+hash(i,j,k)*jit,cr=LIN[(c>>16)&255]*jv,cg=LIN[(c>>8)&255]*jv,cb=LIN[c&255]*jv,gl=(c>>24)&127;
      for(let f=0;f<6;f++){const ax=f>>1,sg=f&1?-1:1;P[0]=i;P[1]=j;P[2]=k;P[ax]+=sg;if(this.has(P[0],P[1],P[2]))continue;if(skip&&skip(f))continue;
        const u=(ax+1)%3,v=(ax+2)%3;
        if(buf.n+4>buf.cap)buf.grow();
        N[0]=N[1]=N[2]=0;N[ax]=sg;const wnx=N[0]*cs+N[2]*sn,wnz=-N[0]*sn+N[2]*cs;
        let L=null;if(bake){const lx=(i+.5-org[0]+N[0]*.5)*s,ly=(j+.5-org[1]+N[1]*.5)*s,lz=(k+.5-org[2]+N[2]*.5)*s;L=sampleLight(x+lx*cs+lz*sn+wnx*.03,y+ly+N[1]*.03,z-lx*sn+lz*cs+wnz*.03,wnx,N[1],wnz,tmpL)}
        const b=buf.n;
        for(let t=0;t<4;t++){let du=t===1||t===2?1:0,dv=t>1?1:0;if(sg<0){const e=du;du=dv;dv=e}
          C[0]=P[0];C[1]=P[1];C[2]=P[2];C[u]+=du*2-1;const s1=this.has(C[0],C[1],C[2])?1:0;C[v]+=dv*2-1;const s3=this.has(C[0],C[1],C[2])?1:0;C[u]=P[u];const s2=this.has(C[0],C[1],C[2])?1:0;
          const o=ao[t]=s1&&s2?0:3-s1-s2-s3,A=gl?1:AO[o];
          C[0]=i;C[1]=j;C[2]=k;C[ax]+=sg>0?1:0;C[u]+=du;C[v]+=dv;
          const lx=(C[0]-org[0])*s,ly=(C[1]-org[1])*s,lz=(C[2]-org[2])*s,n=buf.n++;
          buf.p[n*3]=x+lx*cs+lz*sn;buf.p[n*3+1]=y+ly;buf.p[n*3+2]=z-lx*sn+lz*cs;
          buf.nr[n*4]=wnx*127;buf.nr[n*4+1]=N[1]*127;buf.nr[n*4+2]=wnz*127;
          buf.c[n*4]=Math.min(1,cr*A)*65535;buf.c[n*4+1]=Math.min(1,cg*A)*65535;buf.c[n*4+2]=Math.min(1,cb*A)*65535;buf.c[n*4+3]=65535;
          if(L)for(let e=0;e<3;e++)buf.l[n*4+e]=Math.min(1,L[e]/8)*65535;
          buf.l[n*4+3]=Math.min(1,gl/16)*65535;buf.k[n*4]=part}
        const q=buf.q++*6,X=buf.ix;if(ao[0]+ao[2]>=ao[1]+ao[3]){X[q]=b;X[q+1]=b+1;X[q+2]=b+2;X[q+3]=b;X[q+4]=b+2;X[q+5]=b+3}else{X[q]=b+1;X[q+1]=b+2;X[q+2]=b+3;X[q+3]=b+1;X[q+4]=b+3;X[q+5]=b}
      }}
    buf.parts[part]={start:q0*6,count:(buf.q-q0)*6,min:new T.Vector3(-org[0]*s,-org[1]*s,-org[2]*s),max:new T.Vector3((w-org[0])*s,(h-org[1])*s,(d-org[2])*s)};
    return buf}
}
export const voxGeo=(v,s,org,o)=>v.emit(new Buf(),s,org,o).geometry();

// ---------- Materiali ----------
export const G={uFlash:{value:0},uMood:{value:new T.Color(1,1,1)},uT:{value:0},uRim:{value:new T.Color(.045,.075,.11)}};
export const newCube=()=>{const a=[];for(let i=0;i<6;i++)a.push(new T.Vector3(.1,.1,.1));return a};
const tc=[0,0,0],AX=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
export function lightCube(cube,x,y,z,k=1){for(let i=0;i<6;i++){const n=AX[i];sampleLight(x,y,z,n[0],n[1],n[2],tc);const c=cube[i];c.x+=(tc[0]-c.x)*k;c.y+=(tc[1]-c.y)*k;c.z+=(tc[2]-c.z)*k}}
/* kind: 'static' (luce nel vertice) | 'dyn' (cubo ambiente); vox: bordi dei cubetti; holes: ferite; gloss: riflessi bagnati */
export function voxMat({kind='static',vox=true,holes=false,gloss=null,map=null,cube=null,rim=0,scale=.036}={}){
  const m=new T.MeshLambertMaterial({vertexColors:true,map});if(holes)m.side=T.DoubleSide;
  const u=m.userData.u={uFlash:G.uFlash,uMood:G.uMood,uT:G.uT,uRim:G.uRim,uHit:{value:0},uIce:{value:0},uCube:{value:cube||newCube()}};
  if(holes){u.uHole={value:Array.from({length:8},()=>new T.Vector4(0,0,0,0))};u.uHP={value:new Float32Array(8).fill(-1)};u.uS={value:scale}}
  if(gloss){u.uRP={value:gloss.p};u.uRC={value:gloss.c};u.uWet={value:gloss.wet}}
  const NR=gloss?gloss.p.length:0;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aL;varying vec3 vB;varying float vG;varying vec2 vC;uniform float uFlash;uniform vec3 uMood;
${kind==='dyn'?'uniform vec3 uCube[6];':''}
${holes?'varying vec3 vLoc;varying float vPart;':''}
${gloss?'varying vec3 vW;':''}`).replace('#include <project_vertex>',`#include <project_vertex>
{int ci=gl_VertexID&3;vC=vec2((ci==1||ci==2)?1.:0.,ci>1?1.:0.);
vec4 wp=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;wn=mat3(instanceMatrix)*wn;
#endif
wp=modelMatrix*wp;wn=normalize(mat3(modelMatrix)*wn);
${kind==='dyn'?`vec3 n2=wn*wn;vB=n2.x*(wn.x>0.?uCube[0]:uCube[1])+n2.y*(wn.y>0.?uCube[2]:uCube[3])+n2.z*(wn.z>0.?uCube[4]:uCube[5]);`:'vB=aL.rgb*8.;'}
vB*=uMood;if(wp.z<.0||wp.z>14.9||abs(wp.x)>11.3)vB+=uFlash*vec3(.55,.7,1.)*(.35+.65*max(0.,wn.y));
vG=aL.a*16.;
${holes?'vLoc=position-normal.xyz*.004;vPart=skinIndex.x;':''}${gloss?'vW=wp.xyz;':''}}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vB;varying float vG;varying vec2 vC;uniform float uHit,uIce;uniform vec3 uRim;uniform float uT;
${holes?'varying vec3 vLoc;varying float vPart;uniform vec4 uHole[8];uniform float uHP[8];uniform float uS;':''}
${gloss?`varying vec3 vW;uniform vec3 uRP[${NR}];uniform vec3 uRC[${NR}];uniform float uWet;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}`:''}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
float gg=vG;
${holes?`{vec3 q=(floor(vLoc/uS)+.5)*uS;float rag=fract(sin(dot(q,vec3(91.7,37.3,57.1)))*4375.5);float near=9.;
if(uHP[0]>-.5)for(int i=0;i<8;i++){if(abs(uHP[i]-vPart)<.1){float r=uHole[i].w;float d=length(q-uHole[i].xyz)-r*(.75+.5*rag);if(d<0.)discard;near=min(near,d);}}
if(!gl_FrontFacing){diffuseColor.rgb=mix(vec3(.16,.012,.01),vec3(.42,.04,.03),rag);gg=.12;}
else if(near<uS*1.6){diffuseColor.rgb=mix(vec3(.22,.015,.012),vec3(.45,.05,.03),rag);gg=0.;}}`:''}
${vox?`{vec2 e=abs(vC-.5)*2.;float m=max(e.x,e.y),w=fwidth(m);diffuseColor.rgb*=1.-.42*smoothstep(.80-w,.86+w,m)*clamp(1.25-w*2.2,0.,1.);}`:''}`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vB+gg);
${kind==='dyn'?`{vec3 V=normalize(vViewPosition);float f=pow(1.-clamp(abs(dot(normal,V)),0.,1.),3.);totalEmissiveRadiance+=uRim*f*${rim.toFixed(2)}+vec3(1.,.25,.15)*uHit*(.25+f)+vec3(.12,.55,1.)*uIce*(.32+f);}`:''}
${gloss?`{vec3 V=normalize(vW-cameraPosition);float n=vn(vW.xz*.55)*.65+vn(vW.xz*1.7)*.35;float pud=smoothstep(.42,.62,n)*uWet+.10+.12*uWet;
vec3 N=normalize(vec3((vn(vW.xz*9.+uT*.6)-.5)*.05,1.,(vn(vW.zx*9.-uT*.5)-.5)*.05));vec3 R=reflect(V,N);float fr=.25+.75*pow(1.-max(0.,-V.y),2.5);vec3 a=vec3(0.);
for(int i=0;i<${NR};i++){vec3 L=uRP[i]-vW;float t=max(dot(L,R),0.);vec3 dd=L-R*t;dd.y*=.38;float k=dot(dd,dd)/(.10+t*t*.004);a+=uRC[i]/(1.+k*k*3.5);}
totalEmissiveRadiance+=a*pud*fr;}`:''}`)};
  m.customProgramCacheKey=()=>[kind,vox,holes,NR,rim,!!map].join();return m}

// ---------- Superfici piane texturizzate con luce nei vertici ----------
export function pixTex(w,h,paint,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');paint(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
export function surface(o,U,V,nu,nv,ur,vr,mat){ // o origine, U e V vettori completi
  const n=(nu+1)*(nv+1),p=new Float32Array(n*3),uv=new Float32Array(n*2),l=new Uint16Array(n*4),c=new Uint16Array(n*4).fill(65535),nr=new Int8Array(n*4),ix=[];
  const N=new T.Vector3().crossVectors(new T.Vector3(...U),new T.Vector3(...V)).normalize();let k=0;const t=[0,0,0];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++,k++){const a=i/nu,b=j/nv,x=o[0]+U[0]*a+V[0]*b,y=o[1]+U[1]*a+V[1]*b,z=o[2]+U[2]*a+V[2]*b;p.set([x,y,z],k*3);uv.set([a*ur,b*vr],k*2);sampleLight(x+N.x*.06,y+N.y*.06,z+N.z*.06,N.x,N.y,N.z,t);for(let e=0;e<3;e++)l[k*4+e]=Math.min(1,t[e]/8)*65535;nr.set([N.x*127,N.y*127,N.z*127,0],k*4);
    if(i<nu&&j<nv){const q=k,r=nu+1;ix.push(q,q+1,q+r+1,q,q+r+1,q+r)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('normal',new T.BufferAttribute(nr,4,true));g.setAttribute('color',new T.BufferAttribute(c,4,true));g.setAttribute('aL',new T.BufferAttribute(l,4,true));g.setIndex(ix);
  const m=new T.Mesh(g,mat);m.matrixAutoUpdate=false;return m}

// ---------- Post-processing leggero ----------
export class Post{
  constructor(r,samples){this.r=r;const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,generateMipmaps:false};
    this.main=new T.WebGLRenderTarget(4,4,{...o,depthBuffer:true,samples});this.a=new T.WebGLRenderTarget(4,4,o);this.b=new T.WebGLRenderTarget(4,4,o);this.c=new T.WebGLRenderTarget(4,4,o);this.d=new T.WebGLRenderTarget(4,4,o);
    this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new T.Scene();const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.q=new T.Mesh(g);this.q.frustumCulled=false;this.sc.add(this.q);
    const vs='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',M=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;'+fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
    this.bright=M('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.);vec3 s=min(texture2D(t,v+o*p).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(.65,1.7,l)/(1.+l*.12);}gl_FragColor=vec4(c*.25,1.);}',{t:{value:null},p:{value:new T.Vector2()}});
    this.blur=M('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+p*1.385).rgb+texture2D(t,v-p*1.385).rgb)*.316;c+=(texture2D(t,v+p*3.23).rgb+texture2D(t,v-p*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new T.Vector2()}});
    this.fin=M(`uniform sampler2D t,b1,b2;uniform float uT,dmg,rush,ab,fade;uniform vec2 px;
float lm(vec3 c){float l=dot(c,vec3(.3,.59,.11));return l/(1.+l);}
vec3 aa(vec2 p){vec3 m=texture2D(t,p).rgb;float M=lm(m),a=lm(texture2D(t,p+vec2(-px.x,-px.y)).rgb),b=lm(texture2D(t,p+vec2(px.x,-px.y)).rgb),c=lm(texture2D(t,p+vec2(-px.x,px.y)).rgb),d=lm(texture2D(t,p+px).rgb);float lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));if(hi-lo<max(.02,hi*.10))return m;vec2 g=vec2((c+d)-(a+b),(a+c)-(b+d));g.y=-g.y;g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03,.004),k=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*k,-6.,6.)*px;vec3 A=.5*(texture2D(t,p-g*.1667).rgb+texture2D(t,p+g*.1667).rgb),B=A*.5+.25*(texture2D(t,p-g*.5).rgb+texture2D(t,p+g*.5).rgb);float lB=lm(B);return lB<lo||lB>hi?A:B;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=v-.5;float r2=dot(q,q);vec2 o=q*(ab+r2*.006+rush*.008*r2*4.);
vec3 c=aa(v);if(ab+rush>.001){c.r=texture2D(t,v+o).r;c.b=texture2D(t,v-o).b;}
c+=texture2D(b1,v).rgb*.55+texture2D(b2,v).rgb*.75;
c*=1.35;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.12);
c=mix(c,vec3(l)*vec3(.35,1.25,1.15)+c*.55,rush*.55);
c=aces(c);c=mix(c*vec3(.93,1.,1.06),c*vec3(1.05,1.,.94),smoothstep(.1,.8,l));
c*=1.-smoothstep(.12,.62,r2)*.75;c=mix(c,vec3(.55,.01,.0),clamp(dmg*smoothstep(.05,.45,r2),0.,.8));
c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(v*vec2(913.,717.)+uT,vec2(12.9898,78.233)))*43758.5453)-.5)*.035;
gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},uT:{value:0},dmg:{value:0},rush:{value:0},ab:{value:0},fade:{value:1},px:{value:new T.Vector2()}});}
  size(w,h){w=Math.max(2,Math.round(w));h=Math.max(2,Math.round(h));if(w===this.w&&h===this.h)return;this.w=w;this.h=h;this.main.setSize(w,h);this.fin.uniforms.px.value.set(1/w,1/h);const s=(k,d)=>k.setSize(Math.max(2,w/d|0),Math.max(2,h/d|0));s(this.a,4);s(this.b,4);s(this.c,10);s(this.d,10)}
  pass(m,src,dst,px,py){this.q.material=m;m.uniforms.t.value=src.texture;if(px!==undefined)m.uniforms.p.value.set(px,py);this.r.setRenderTarget(dst);this.r.render(this.sc,this.cam)}
  render(scene,cam){const r=this.r;r.setRenderTarget(this.main);r.render(scene,cam);const {a,b,c,d}=this;const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
    this.pass(this.bright,this.main,a,1/this.w,1/this.h);this.pass(this.blur,a,b,1/a.width,0);this.pass(this.blur,b,a,0,1/a.height);
    this.pass(this.blur,a,d,1/c.width,0);this.pass(this.blur,d,c,0,1/c.height);this.pass(this.blur,c,d,2/c.width,0);this.pass(this.blur,d,c,0,2/c.height);
    this.fin.uniforms.b1.value=a.texture;this.fin.uniforms.b2.value=c.texture;this.pass(this.fin,this.main,null);r.shadowMap.autoUpdate=sh}
}
