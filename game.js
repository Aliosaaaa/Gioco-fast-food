var xd=0,Jh=1,_d=2;var oo=1,vd=2,fi=3,Li=0,Ye=1,pn=2,Ii=0,Us=1,Di=2,Kh=3,Qh=4,yd=5,es=100,Md=101,bd=102,Sd=103,wd=104,Td=200,Ad=201,Ed=202,Rd=203,Pc=204,Ic=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Ud=211,Nd=212,Fd=213,Od=214,Lc=0,Dc=1,Uc=2,Bs=3,Nc=4,Fc=5,Oc=6,Bc=7,Xl=0,Bd=1,zd=2,$n=0,kd=1,Vd=2,Hd=3,Gd=4,Wd=5,Xd=6,qd=7,jh="attached",Yd="detached",cf=300,zs=301,ks=302,zc=303,kc=304,co=306,Sr=1e3,pi=1001,Vc=1002,Ee=1003,Zd=1004;var Kr=1005;var mn=1006,Zo=1007;var zn=1008;var gi=1009,lf=1010,hf=1011,wr=1012,ql=1013,ss=1014,kn=1015,cs=1016,Yl=1017,Zl=1018,Vs=1020,uf=35902,ff=1021,df=1022,Ln=1023,pf=1024,mf=1025,Ns=1026,Hs=1027,$l=1028,Jl=1029,gf=1030,Kl=1031;var Ql=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,Hc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,$c=37808,Jc=37809,Kc=37810,Qc=37811,jc=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,cl=37821,Ea=36492,ll=36494,hl=36495,xf=36283,ul=36284,fl=36285,dl=36286;var Ca=2300,pl=2301,$o=2302,tu=2400,eu=2401,nu=2402;var $d=3200,Jd=3201;var _f=0,Kd=1,Ci="",ke="srgb",ti="srgb-linear",jl="display-p3",lo="display-p3-linear",Pa="linear",_e="srgb",Ia="rec709",La="p3";var _s=7680;var iu=519,Qd=512,jd=513,tp=514,vf=515,ep=516,np=517,ip=518,sp=519,su=35044,th=35048;var ru="300 es",mi=2e3,Da=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,Ua=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function dn(n,t,e){return Math.max(t,Math.min(e,n))}function rp(n,t){return(n%t+t)%t}function Ko(n,t,e){return(1-e)*n+e*t}function ur(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],T=s[1],S=s[4],w=s[7],L=s[2],A=s[5],C=s[8];return r[0]=a*x+o*T+l*L,r[3]=a*p+o*S+l*A,r[6]=a*m+o*w+l*C,r[1]=c*x+h*T+u*L,r[4]=c*p+h*S+u*A,r[7]=c*m+h*w+u*C,r[2]=d*x+f*T+g*L,r[5]=d*p+f*S+g*A,r[8]=d*m+f*w+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new Zt;function yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=Na("canvas");return n.style.display="block",n}var au={};function Ra(n){n in au||(au[n]=!0,console.warn(n))}function op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function cp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ou=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cu=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[ti]:{transfer:Pa,primaries:Ia,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ke]:{transfer:_e,primaries:Ia,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[lo]:{transfer:Pa,primaries:La,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(cu),fromReference:n=>n.applyMatrix3(ou)},[jl]:{transfer:_e,primaries:La,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(cu),fromReference:n=>n.applyMatrix3(ou).convertLinearToSRGB()}},hp=new Set([ti,lo]),le={enabled:!0,_workingColorSpace:ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!hp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=fr[t].toReference,s=fr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return fr[n].primaries},getTransfer:function(n){return n===Ci?Pa:fr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(fr[t].luminanceCoefficients)}};function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vs,ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=Na("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fs(e[i]/255)*255):e[i]=Fs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,Fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function tc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fp=0,gn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,r=mn,a=zn,o=Ln,l=gi,c=n.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=qs(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=cf;gn.DEFAULT_ANISOTROPY=1;var ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(f+1)/2,L=(m+1)/2,A=(h+d)/4,C=(u+x)/4,N=(g+p)/4;return S>w&&S>L?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=C/i):w>L?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=A/s,r=N/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=N/r),this.set(i,s,r,e),this}let T=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oa=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-o,m=l*d+c*f+h*g+u*x,T=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let L=Math.sqrt(S),A=Math.atan2(L,m*T);p=Math.sin(p*A)/L,o=Math.sin(o*A)/L}let w=o*T;if(l=l*p+d*w,c=c*p+f*w,h=h*p+g*w,u=u*p+x*w,p===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(dn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new D,lu=new Jn,Kn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),jr.subVectors(this.max,dr),ys.subVectors(t.a,dr),Ms.subVectors(t.b,dr),bs.subVectors(t.c,dr),Si.subVectors(Ms,ys),wi.subVectors(bs,Ms),Zi.subVectors(ys,bs);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Zi.z,Zi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Zi.z,0,-Zi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Zi.y,Zi.x,0];return!nc(e,ys,Ms,bs,jr)||(e=[1,0,0,0,1,0,0,0,1],!nc(e,ys,Ms,bs,jr))?!1:(ta.crossVectors(Si,wi),e=[ta.x,ta.y,ta.z],nc(e,ys,Ms,bs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new D,new D,new D,new D,new D,new D,new D,new D],Fn=new D,Qr=new Kn,ys=new D,Ms=new D,bs=new D,Si=new D,wi=new D,Zi=new D,dr=new D,jr=new D,ta=new D,$i=new D;function nc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dp=new Kn,pr=new D,ic=new D,xn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(ic)),this.expandByPoint(pr.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new D,sc=new D,ea=new D,Ti=new D,rc=new D,na=new D,ac=new D,Tr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=Ti.dot(this.direction),l=-Ti.dot(ea),c=Ti.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sc).addScaledVector(ea,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){rc.subVectors(e,t),na.subVectors(i,t),ac.crossVectors(rc,na);let a=this.direction.dot(ac),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);let l=o*this.direction.dot(na.crossVectors(Ti,na));if(l<0)return null;let c=o*this.direction.dot(rc.cross(Ti));if(c<0||l+c>a)return null;let h=-o*Ti.dot(ac);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ai.crossVectors(i,An),Ai.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ai.crossVectors(i,An)),Ai.normalize(),ia.crossVectors(An,Ai),s[0]=Ai.x,s[4]=ia.x,s[8]=An.x,s[1]=Ai.y,s[5]=ia.y,s[9]=An.y,s[2]=Ai.z,s[6]=ia.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],T=i[3],S=i[7],w=i[11],L=i[15],A=s[0],C=s[4],N=s[8],J=s[12],v=s[1],M=s[5],B=s[9],V=s[13],q=s[2],K=s[6],W=s[10],et=s[14],k=s[3],lt=s[7],ht=s[11],ut=s[15];return r[0]=a*A+o*v+l*q+c*k,r[4]=a*C+o*M+l*K+c*lt,r[8]=a*N+o*B+l*W+c*ht,r[12]=a*J+o*V+l*et+c*ut,r[1]=h*A+u*v+d*q+f*k,r[5]=h*C+u*M+d*K+f*lt,r[9]=h*N+u*B+d*W+f*ht,r[13]=h*J+u*V+d*et+f*ut,r[2]=g*A+x*v+p*q+m*k,r[6]=g*C+x*M+p*K+m*lt,r[10]=g*N+x*B+p*W+m*ht,r[14]=g*J+x*V+p*et+m*ut,r[3]=T*A+S*v+w*q+L*k,r[7]=T*C+S*M+w*K+L*lt,r[11]=T*N+S*B+w*W+L*ht,r[15]=T*J+S*V+w*et+L*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+p*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+m*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],T=u*p*c-x*d*c+x*l*f-o*p*f-u*l*m+o*d*m,S=g*d*c-h*p*c-g*l*f+a*p*f+h*l*m-a*d*m,w=h*x*c-g*u*c+g*o*f-a*x*f-h*o*m+a*u*m,L=g*u*l-h*x*l-g*o*d+a*x*d+h*o*p-a*u*p,A=e*T+i*S+s*w+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=T*C,t[1]=(x*d*r-u*p*r-x*s*f+i*p*f+u*s*m-i*d*m)*C,t[2]=(o*p*r-x*l*r+x*s*c-i*p*c-o*s*m+i*l*m)*C,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*C,t[4]=S*C,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*C,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*m-e*l*m)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*C,t[8]=w*C,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*m-e*u*m)*C,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*m+e*o*m)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*C,t[12]=L*C,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*p+e*u*p)*C,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*p-e*o*p)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,p=a*u,m=o*u,T=l*c,S=l*h,w=l*u,L=i.x,A=i.y,C=i.z;return s[0]=(1-(x+m))*L,s[1]=(f+w)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(f-w)*A,s[5]=(1-(d+m))*A,s[6]=(p+T)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(p-T)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,h=1/a,u=1/o;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===mi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Da)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=mi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===mi)g=(a+r)*u,x=-2*u;else if(o===Da)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new D,On=new Ht,pp=new D(0,0,0),mp=new D(1,1,1),Ai=new D,ia=new D,An=new D,hu=new Ht,uu=new Jn,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,fu=new D,ws=new Jn,li=new Ht,sa=new D,mr=new D,xp=new D,_p=new Jn,du=new D(1,0,0),pu=new D(0,1,0),mu=new D(0,0,1),gu={type:"added"},vp={type:"removed"},Ts={type:"childadded",child:null},oc={type:"childremoved",child:null},ve=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Qn,i=new Jn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Zt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(mr,sa,this.up):li.lookAt(sa,mr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(li),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ve.DEFAULT_UP=new D(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new D,hi=new D,cc=new D,ui=new D,As=new D,Es=new D,xu=new D,lc=new D,hc=new D,uc=new D,fc=new ie,dc=new ie,pc=new ie,ns=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),hi.subVectors(i,e),cc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(hi),l=Bn.dot(cc),c=hi.dot(hi),h=hi.dot(cc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,i),pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fc,r.x),a.addScaledVector(dc,r.y),a.addScaledVector(pc,r.z),a}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,i),Es.subVectors(r,i),lc.subVectors(t,i);let l=As.dot(lc),c=Es.dot(lc);if(l<=0&&c<=0)return e.copy(i);hc.subVectors(t,s);let h=As.dot(hc),u=Es.dot(hc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(As,a);uc.subVectors(t,r);let f=As.dot(uc),g=Es.dot(uc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Es,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return xu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(xu,o);let m=1/(p+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(As,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ra={h:0,s:0,l:0};function mc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=rp(t,1),e=dn(e,0,1),i=dn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return le.fromWorkingColorSpace(je.copy(this),t),Math.round(dn(je.r*255,0,255))*65536+Math.round(dn(je.g*255,0,255))*256+Math.round(dn(je.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ke){le.fromWorkingColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ra);let i=Ko(Ei.h,ra.h,e),s=Ko(Ei.s,ra.s,e),r=Ko(Ei.l,ra.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Bt;Bt.NAMES=Mf;var yp=0,Ni=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Us,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new D,aa=new jt,he=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ur(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==su&&(t.usage=this.usage),t}};var za=class extends he{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ka=class extends he{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ze=class extends he{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mp=0,In=new Ht,gc=new ve,Rs=new D,En=new Kn,gr=new Kn,ze=new D,Ve=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?ka:za)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ze(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(En.min,gr.min),En.expandByPoint(ze),ze.addVectors(En.max,gr.max),En.expandByPoint(ze)):(En.expandByPoint(gr.min),En.expandByPoint(gr.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ze.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),ze.add(Rs)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new D,l[N]=new D;let c=new D,h=new D,u=new D,d=new jt,f=new jt,g=new jt,x=new D,p=new D;function m(N,J,v){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,J),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,J),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(M),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(M),o[N].add(x),o[J].add(x),o[v].add(x),l[N].add(p),l[J].add(p),l[v].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,J=T.length;N<J;++N){let v=T[N],M=v.start,B=v.count;for(let V=M,q=M+B;V<q;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new D,w=new D,L=new D,A=new D;function C(N){L.fromBufferAttribute(s,N),A.copy(L);let J=o[N];S.copy(J),S.sub(L.multiplyScalar(L.dot(J))).normalize(),w.crossVectors(A,J);let M=w.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,M)}for(let N=0,J=T.length;N<J;++N){let v=T[N],M=v.start,B=v.count;for(let V=M,q=M+B;V<q;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new he(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_u=new Ht,Ji=new Tr,oa=new xn,vu=new D,ca=new D,la=new D,ha=new D,xc=new D,ua=new D,yu=new D,fa=new D,se=class extends ve{constructor(t=new Ve,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(xc.fromBufferAttribute(u,t),a?ua.addScaledVector(xc,h):ua.addScaledVector(xc.sub(e),h))}e.add(ua)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(oa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(oa,vu)===null||Ji.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(_u),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],T=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=T,L=S;w<L;w+=3){let A=o.getX(w),C=o.getX(w+1),N=o.getX(w+2);s=da(this,m,t,i,c,h,u,A,C,N),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let T=o.getX(p),S=o.getX(p+1),w=o.getX(p+2);s=da(this,a,t,i,c,h,u,T,S,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],T=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=T,L=S;w<L;w+=3){let A=w,C=w+1,N=w+2;s=da(this,m,t,i,c,h,u,A,C,N),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let T=p,S=p+1,w=p+2;s=da(this,a,t,i,c,h,u,T,S,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function bp(n,t,e,i,s,r,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;fa.copy(o),fa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:n}}function da(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ca),n.getVertexPosition(l,la),n.getVertexPosition(c,ha);let h=bp(n,t,e,i,ca,la,ha,yu);if(h){let u=new D;ns.getBarycoord(yu,ca,la,ha,u),s&&(h.uv=ns.getInterpolatedAttribute(s,o,l,c,u,new jt)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,l,c,u,new jt)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};ns.getNormal(ca,la,ha,d.normal),h.face=d,h.barycoord=u}return h}var Fi=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function g(x,p,m,T,S,w,L,A,C,N,J){let v=w/C,M=L/N,B=w/2,V=L/2,q=A/2,K=C+1,W=N+1,et=0,k=0,lt=new D;for(let ht=0;ht<W;ht++){let ut=ht*M-V;for(let kt=0;kt<K;kt++){let Xt=kt*v-B;lt[x]=Xt*T,lt[p]=ut*S,lt[m]=q,c.push(lt.x,lt.y,lt.z),lt[x]=0,lt[p]=0,lt[m]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(kt/C),u.push(1-ht/N),et+=1}}for(let ht=0;ht<N;ht++)for(let ut=0;ut<C;ut++){let kt=d+ut+K*ht,Xt=d+ut+K*(ht+1),G=d+(ut+1)+K*(ht+1),j=d+(ut+1)+K*ht;l.push(kt,Xt,j),l.push(Xt,G,j),k+=6}o.addGroup(f,k,J),f+=k,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function Sp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var wp={clone:Gs,merge:nn},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Va=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new D,Mu=new jt,bu=new jt,qe=class extends Va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,bu),e.subVectors(bu,Mu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Ps=1,_l=class extends ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Cs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new qe(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new qe(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new qe(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let l=new qe(Cs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new qe(Cs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ha=class extends gn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vl=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ha(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Fi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:Ii});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=mn),new _l(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},_c=new D,Ep=new D,Rp=new Zt,di=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_c.subVectors(i,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(_c).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new xn,pa=new D,rs=class{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],T=s[13],S=s[14],w=s[15];if(i[0].setComponents(l-r,d-c,p-f,w-m).normalize(),i[1].setComponents(l+r,d+c,p+f,w+m).normalize(),i[2].setComponents(l+a,d+h,p+g,w+T).normalize(),i[3].setComponents(l-a,d-h,p-g,w-T).normalize(),i[4].setComponents(l-o,d-u,p-x,w-S).normalize(),e===mi)i[5].setComponents(l+o,d+u,p+x,w+S).normalize();else if(e===Da)i[5].setComponents(o,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sf(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Cp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Dn=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let T=m*d-a;for(let S=0;S<c;S++){let w=S*u-r;g.push(w,-T,0),x.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let S=T+c*m,w=T+c*(m+1),L=T+1+c*(m+1),A=T+1+c*m;f.push(S,w,A),f.push(w,L,A)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,em=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,p0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,B0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Z0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,og=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Pp,alphahash_pars_fragment:Ip,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Up,alphatest_pars_fragment:Np,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Vp,bsdfs:Hp,iridescence_fragment:Gp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:$p,color_pars_fragment:Jp,color_pars_vertex:Kp,color_vertex:Qp,common:jp,cube_uv_reflection_fragment:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:cm,envmap_common_pars_fragment:lm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:Sm,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Am,lights_physical_fragment:Em,lights_physical_pars_fragment:Rm,lights_fragment_begin:Cm,lights_fragment_maps:Pm,lights_fragment_end:Im,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Nm,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Hm,morphcolor_vertex:Gm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:Zm,normal_pars_fragment:$m,normal_pars_vertex:Jm,normal_vertex:Km,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:A0,uv_vertex:E0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:V0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:Z0,meshnormal_vert:$0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:Q0,meshphysical_vert:j0,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:cg},ft={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Zn={basic:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:nn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:nn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:nn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:nn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:nn([ft.points,ft.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:nn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:nn([ft.common,ft.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:nn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:nn([ft.sprite,ft.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:nn([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:nn([ft.lights,ft.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Zn.physical={uniforms:nn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ma={r:0,b:0,g:0},Qi=new Qn,lg=new Ht;function hg(n,t,e,i,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function x(T){let S=!1,w=g(T);w===null?m(o,l):w&&w.isColor&&(m(w,1),S=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(T,S){let w=g(S);w&&(w.isCubeTexture||w.mapping===co)?(h===void 0&&(h=new se(new Fi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Gs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(S.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Qi)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==_e,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new se(new Dn(2,2),new tn({name:"BackgroundMaterial",uniforms:Gs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==_e,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,S){T.getRGB(ma,bf(n)),i.buffers.color.setClear(ma.r,ma.g,ma.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:x,addToRenderList:p}}function ug(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(v,M,B,V,q){let K=!1,W=u(V,B,M);r!==W&&(r=W,c(r.object)),K=f(v,V,B,q),K&&g(v,V,B,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(v,M,B,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,M,B){let V=B.wireframe===!0,q=i[v.id];q===void 0&&(q={},i[v.id]=q);let K=q[M.id];K===void 0&&(K={},q[M.id]=K);let W=K[V];return W===void 0&&(W=d(l()),K[V]=W),W}function d(v){let M=[],B=[],V=[];for(let q=0;q<e;q++)M[q]=0,B[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:B,attributeDivisors:V,object:v,attributes:{},index:null}}function f(v,M,B,V){let q=r.attributes,K=M.attributes,W=0,et=B.getAttributes();for(let k in et)if(et[k].location>=0){let ht=q[k],ut=K[k];if(ut===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor)),ht===void 0||ht.attribute!==ut||ut&&ht.data!==ut.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(v,M,B,V){let q={},K=M.attributes,W=0,et=B.getAttributes();for(let k in et)if(et[k].location>=0){let ht=K[k];ht===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor));let ut={};ut.attribute=ht,ht&&ht.data&&(ut.data=ht.data),q[k]=ut,W++}r.attributes=q,r.attributesNum=W,r.index=V}function x(){let v=r.newAttributes;for(let M=0,B=v.length;M<B;M++)v[M]=0}function p(v){m(v,0)}function m(v,M){let B=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;B[v]=1,V[v]===0&&(n.enableVertexAttribArray(v),V[v]=1),q[v]!==M&&(n.vertexAttribDivisor(v,M),q[v]=M)}function T(){let v=r.newAttributes,M=r.enabledAttributes;for(let B=0,V=M.length;B<V;B++)M[B]!==v[B]&&(n.disableVertexAttribArray(B),M[B]=0)}function S(v,M,B,V,q,K,W){W===!0?n.vertexAttribIPointer(v,M,B,q,K):n.vertexAttribPointer(v,M,B,V,q,K)}function w(v,M,B,V){x();let q=V.attributes,K=B.getAttributes(),W=M.defaultAttributeValues;for(let et in K){let k=K[et];if(k.location>=0){let lt=q[et];if(lt===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){let ht=lt.normalized,ut=lt.itemSize,kt=t.get(lt);if(kt===void 0)continue;let Xt=kt.buffer,G=kt.type,j=kt.bytesPerElement,st=G===n.INT||G===n.UNSIGNED_INT||lt.gpuType===ql;if(lt.isInterleavedBufferAttribute){let at=lt.data,St=at.stride,Mt=lt.offset;if(at.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)m(k.location+Lt,at.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)p(k.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Lt=0;Lt<k.locationSize;Lt++)S(k.location+Lt,ut/k.locationSize,G,ht,St*j,(Mt+ut/k.locationSize*Lt)*j,st)}else{if(lt.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)m(k.location+at,lt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let at=0;at<k.locationSize;at++)p(k.location+at);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let at=0;at<k.locationSize;at++)S(k.location+at,ut/k.locationSize,G,ht,ut*j,ut/k.locationSize*at*j,st)}}else if(W!==void 0){let ht=W[et];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(k.location,ht);break;case 3:n.vertexAttrib3fv(k.location,ht);break;case 4:n.vertexAttrib4fv(k.location,ht);break;default:n.vertexAttrib1fv(k.location,ht)}}}}T()}function L(){N();for(let v in i){let M=i[v];for(let B in M){let V=M[B];for(let q in V)h(V[q].object),delete V[q];delete M[B]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let M=i[v.id];for(let B in M){let V=M[B];for(let q in V)h(V[q].object),delete V[q];delete M[B]}delete i[v.id]}function C(v){for(let M in i){let B=i[M];if(B[v.id]===void 0)continue;let V=B[v.id];for(let q in V)h(V[q].object),delete V[q];delete B[v.id]}}function N(){J(),a=!0,r!==s&&(r=s,c(r.object))}function J(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:J,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:T}}function fg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];for(let x=0;x<d.length;x++)e.update(g,i,d[x])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ln&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let N=C===cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==kn&&!N)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:L,maxSamples:A}}function pg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new di,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let T=r?0:i,S=T*4,w=m.clippingState||null;l.value=w,w=h(g,d,S,f);for(let L=0;L!==S;++L)w[L]=e[L];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,w=f;S!==x;++S,w+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function mg(n){let t=new WeakMap;function e(a,o){return o===zc?a.mapping=zs:o===kc&&(a.mapping=ks),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===zc||o===kc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new vl(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ar=class extends Va{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,Su=[.125,.215,.35,.446,.526,.582],is=20,vc=new Ar,wu=new Bt,yc=null,Mc=0,bc=0,Sc=!1,ts=(1+Math.sqrt(5))/2,Is=1/ts,Tu=[new D(-ts,Is,0),new D(ts,Is,0),new D(-Is,0,ts),new D(Is,0,ts),new D(0,ts,-Is),new D(0,ts,Is),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yc,Mc,bc),this._renderer.xr.enabled=Sc,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:cs,format:Ln,colorSpace:ti,depthBuffer:!1},s=Au(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=xg(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,i,s){let o=new qe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wu),h.toneMapping=$n,h.autoClear=!1;let f=new rn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new se(new Fi,f),x=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(wu),x=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let S=this._cubeSize;ga(s,T*S,m>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ga(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,vc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(s-r-1)%Tu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new se(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):is;p>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${is}`);let m=[],T=0;for(let C=0;C<is;++C){let N=C/x,J=Math.exp(-N*N/2);m.push(J),C===0?T+=J:C<p&&(T+=2*J)}for(let C=0;C<m.length;C++)m[C]=m[C]/T;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let w=this._sizeLods[s],L=3*w*(s>S-Ds?s-S+Ds:0),A=4*(this._cubeSize-w);ga(e,L,A,3*w,2*w),l.setRenderTarget(e),l.render(u,vc)}};function gg(n){let t=[],e=[],i=[],s=n,r=n-Ds+1+Su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ds?l=Su[a-n+Ds-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,T=new Float32Array(x*g*f),S=new Float32Array(p*g*f),w=new Float32Array(m*g*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,N=A>2?0:-1,J=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];T.set(J,x*g*A),S.set(d,p*g*A);let v=[A,A,A,A,A,A];w.set(v,m*g*A)}let L=new Ve;L.setAttribute("position",new he(T,x)),L.setAttribute("uv",new he(S,p)),L.setAttribute("faceIndex",new he(w,m)),t.push(L),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Au(n,t,e){let i=new sn(n,t,e);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ga(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xg(n,t,e){let i=new Float32Array(is),s=new D(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Eu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ru(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _g(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===zc||l===kc,h=l===zs||l===ks;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ga(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ga(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let S=0,w=T.length;S<w;S+=3){let L=T[S+0],A=T[S+1],C=T[S+2];d.push(L,A,A,C,C,L)}}else if(g!==void 0){let T=g.array;x=g.version;for(let S=0,w=T.length/3-1;S<w;S+=3){let L=S+0,A=S+1,C=S+2;d.push(L,A,A,C,C,L)}}else return;let p=new(yf(d)?ka:za)(d,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Mg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function u(d,f,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let m=0;for(let T=0;T<g;T++)m+=f[T];for(let T=0;T<x.length;T++)e.update(m,i,x[T])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sg(n,t,e){let i=new WeakMap,s=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let J=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",J)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let w=o.attributes.position.count*S,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*L*4*u),C=new Oa(A,w,L,u);C.type=kn,C.needsUpdate=!0;let N=S*4;for(let v=0;v<u;v++){let M=p[v],B=m[v],V=T[v],q=w*L*4*v;for(let K=0;K<M.count;K++){let W=K*N;f===!0&&(s.fromBufferAttribute(M,K),A[q+W+0]=s.x,A[q+W+1]=s.y,A[q+W+2]=s.z,A[q+W+3]=0),g===!0&&(s.fromBufferAttribute(B,K),A[q+W+4]=s.x,A[q+W+5]=s.y,A[q+W+6]=s.z,A[q+W+7]=0),x===!0&&(s.fromBufferAttribute(V,K),A[q+W+8]=s.x,A[q+W+9]=s.y,A[q+W+10]=s.z,A[q+W+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new jt(w,L)},i.set(o,d),o.addEventListener("dispose",J)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function wg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Wa=class extends gn{constructor(t,e,i,s,r,a,o,l,c,h=Ns){if(h!==Ns&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ns&&(i=ss),i===void 0&&h===Hs&&(i=Vs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ee,this.minFilter=l!==void 0?l:Ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wf=new gn,Cu=new Wa(1,1),Tf=new Oa,Af=new xl,Ef=new Ha,Pu=[],Iu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Uu=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ho(n,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function Cg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),Be(e,i)}}function Pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Du.set(i),n.uniformMatrix3fv(this.addr,!1,Du),Be(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Lu.set(i),n.uniformMatrix4fv(this.addr,!1,Lu),Be(e,i)}}function Lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cu.compareFunction=vf,r=Cu):r=wf,e.setTexture2D(t||r,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Af,s)}function Hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ef,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tf,s)}function Wg(n){switch(n){case 5126:return Tg;case 35664:return Ag;case 35665:return Eg;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Xg(n,t){n.uniform1fv(this.addr,t)}function qg(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function Yg(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function Zg(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function $g(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jg(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kg(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qg(n,t){n.uniform1iv(this.addr,t)}function jg(n,t){n.uniform2iv(this.addr,t)}function tx(n,t){n.uniform3iv(this.addr,t)}function ex(n,t){n.uniform4iv(this.addr,t)}function nx(n,t){n.uniform1uiv(this.addr,t)}function ix(n,t){n.uniform2uiv(this.addr,t)}function sx(n,t){n.uniform3uiv(this.addr,t)}function rx(n,t){n.uniform4uiv(this.addr,t)}function ax(n,t,e){let i=this.cache,s=t.length,r=ho(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wf,r[a])}function ox(n,t,e){let i=this.cache,s=t.length,r=ho(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Af,r[a])}function cx(n,t,e){let i=this.cache,s=t.length,r=ho(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ef,r[a])}function lx(n,t,e){let i=this.cache,s=t.length,r=ho(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tf,r[a])}function hx(n){switch(n){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return $g;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return Qg;case 35667:case 35671:return jg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return lx}}var yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},Ml=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hx(e.type)}},bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Nu(n,t){n.seq.push(t),n.map[t.id]=t}function ux(n,t,e){let i=n.name,s=i.length;for(wc.lastIndex=0;;){let r=wc.exec(i),a=wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nu(e,c===void 0?new yl(o,n,t):new Ml(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new bl(o),Nu(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ux(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fx=37297,dx=0;function px(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function mx(n){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(n),i;switch(t===e?i="":t===La&&e===Ia?i="LinearDisplayP3ToLinearSRGB":t===Ia&&e===La&&(i="LinearSRGBToLinearDisplayP3"),n){case ti:case lo:return[i,"LinearTransferOETF"];case ke:case jl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ou(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+px(n.getShaderSource(t),a)}else return s}function gx(n,t){let e=mx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xx(n,t){let e;switch(t){case kd:e="Linear";break;case Vd:e="Reinhard";break;case Hd:e="Cineon";break;case Gd:e="ACESFilmic";break;case Xd:e="AgX";break;case qd:e="Neutral";break;case Wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new D;function _x(){le.getLuminanceCoefficients(xa);let n=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function yx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Mr(n){return n!==""}function Bu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(n){return n.replace(bx,wx)}var Sx=new Map;function wx(n,t){let e=Yt[t];if(e===void 0){let i=Sx.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(n){return n.replace(Tx,Ax)}function Ax(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ex(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===oo?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Rx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Px(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case zd:t="ENVMAP_BLENDING_ADD";break}return t}function Ix(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Lx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ex(e),c=Rx(e),h=Cx(e),u=Px(e),d=Ix(e),f=vx(e),g=yx(r),x=s.createProgram(),p,m,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Yt.tonemapping_pars_fragment:"",e.toneMapping!==$n?xx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,gx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),a=Sl(a),a=Bu(a,e),a=zu(a,e),o=Sl(o),o=Bu(o,e),o=zu(o,e),a=ku(a),o=ku(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=T+p+a,w=T+m+o,L=Fu(s,s.VERTEX_SHADER,S),A=Fu(s,s.FRAGMENT_SHADER,w);s.attachShader(x,L),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(M){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(L).trim(),q=s.getShaderInfoLog(A).trim(),K=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,L,A);else{let et=Ou(s,L,"vertex"),k=Ou(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+B+`
`+et+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||q==="")&&(W=!1);W&&(M.diagnostics={runnable:K,programLog:B,vertexShader:{log:V,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(L),s.deleteShader(A),N=new Os(s,x),J=Mx(s,x)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let J;this.getAttributes=function(){return J===void 0&&C(this),J};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,fx)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=A,this}var Dx=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tl(t),e.set(t,i)),i}},Tl=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Ux(n,t,e,i,s,r,a){let o=new Ba,l=new wl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,B,V,q){let K=V.fog,W=q.geometry,et=v.isMeshStandardMaterial?V.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||et),lt=k&&k.mapping===co?k.image.height:null,ht=x[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,kt=ut!==void 0?ut.length:0,Xt=0;W.morphAttributes.position!==void 0&&(Xt=1),W.morphAttributes.normal!==void 0&&(Xt=2),W.morphAttributes.color!==void 0&&(Xt=3);let G,j,st,at;if(ht){let un=Zn[ht];G=un.vertexShader,j=un.fragmentShader}else G=v.vertexShader,j=v.fragmentShader,l.update(v),st=l.getVertexShaderID(v),at=l.getFragmentShaderID(v);let St=n.getRenderTarget(),Mt=q.isInstancedMesh===!0,Lt=q.isBatchedMesh===!0,$t=!!v.map,qt=!!v.matcap,I=!!k,We=!!v.aoMap,zt=!!v.lightMap,Jt=!!v.bumpMap,Tt=!!v.normalMap,re=!!v.displacementMap,_t=!!v.emissiveMap,E=!!v.metalnessMap,y=!!v.roughnessMap,z=v.anisotropy>0,Q=v.clearcoat>0,R=v.dispersion>0,P=v.iridescence>0,Y=v.sheen>0,$=v.transmission>0,it=z&&!!v.anisotropyMap,At=Q&&!!v.clearcoatMap,nt=Q&&!!v.clearcoatNormalMap,dt=Q&&!!v.clearcoatRoughnessMap,Ut=P&&!!v.iridescenceMap,It=P&&!!v.iridescenceThicknessMap,yt=Y&&!!v.sheenColorMap,ee=Y&&!!v.sheenRoughnessMap,Vt=!!v.specularMap,me=!!v.specularColorMap,U=!!v.specularIntensityMap,gt=$&&!!v.transmissionMap,Z=$&&!!v.thicknessMap,tt=!!v.gradientMap,pt=!!v.alphaMap,xt=v.alphaTest>0,ne=!!v.alphaHash,Le=!!v.extensions,hn=$n;v.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(hn=n.toneMapping);let ae={shaderID:ht,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:j,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:at,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Lt,batchingColor:Lt&&q._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&q.instanceColor!==null,instancingMorph:Mt&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:ti,alphaToCoverage:!!v.alphaToCoverage,map:$t,matcap:qt,envMap:I,envMapMode:I&&k.mapping,envMapCubeUVHeight:lt,aoMap:We,lightMap:zt,bumpMap:Jt,normalMap:Tt,displacementMap:f&&re,emissiveMap:_t,normalMapObjectSpace:Tt&&v.normalMapType===Kd,normalMapTangentSpace:Tt&&v.normalMapType===_f,metalnessMap:E,roughnessMap:y,anisotropy:z,anisotropyMap:it,clearcoat:Q,clearcoatMap:At,clearcoatNormalMap:nt,clearcoatRoughnessMap:dt,dispersion:R,iridescence:P,iridescenceMap:Ut,iridescenceThicknessMap:It,sheen:Y,sheenColorMap:yt,sheenRoughnessMap:ee,specularMap:Vt,specularColorMap:me,specularIntensityMap:U,transmission:$,transmissionMap:gt,thicknessMap:Z,gradientMap:tt,opaque:v.transparent===!1&&v.blending===Us&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:ne,combine:v.combine,mapUv:$t&&p(v.map.channel),aoMapUv:We&&p(v.aoMap.channel),lightMapUv:zt&&p(v.lightMap.channel),bumpMapUv:Jt&&p(v.bumpMap.channel),normalMapUv:Tt&&p(v.normalMap.channel),displacementMapUv:re&&p(v.displacementMap.channel),emissiveMapUv:_t&&p(v.emissiveMap.channel),metalnessMapUv:E&&p(v.metalnessMap.channel),roughnessMapUv:y&&p(v.roughnessMap.channel),anisotropyMapUv:it&&p(v.anisotropyMap.channel),clearcoatMapUv:At&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:nt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:It&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:Vt&&p(v.specularMap.channel),specularColorMapUv:me&&p(v.specularColorMap.channel),specularIntensityMapUv:U&&p(v.specularIntensityMap.channel),transmissionMapUv:gt&&p(v.transmissionMap.channel),thicknessMapUv:Z&&p(v.thicknessMap.channel),alphaMapUv:pt&&p(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Tt||z),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!W.attributes.uv&&($t||pt),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:q.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:Xt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:hn,decodeVideoTexture:$t&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pn,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function T(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)M.push(B),M.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(S(M,v),w(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function S(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function w(v,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),v.push(o.mask)}function L(v){let M=x[v.type],B;if(M){let V=Zn[M];B=wp.clone(V.uniforms)}else B=v.uniforms;return B}function A(v,M){let B;for(let V=0,q=h.length;V<q;V++){let K=h[V];if(K.cacheKey===M){B=K,++B.usedTimes;break}}return B===void 0&&(B=new Lx(n,M,v,r),h.push(B)),B}function C(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function N(v){l.remove(v)}function J(){l.dispose()}return{getParameters:m,getProgramCacheKey:T,getUniforms:L,acquireProgram:A,releaseProgram:C,releaseShaderCache:N,programs:h,dispose:J}}function Nx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Fx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function o(u,d,f,g,x,p){let m=a(u,d,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,g,x,p){let m=a(u,d,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Fx),i.length>1&&i.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ox(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Gu,n.set(i,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function zx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kx=0;function Vx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hx(n){let t=new Bx,e=zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Ht,a=new Ht;function o(c){let h=0,u=0,d=0;for(let J=0;J<9;J++)i.probe[J].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,T=0,S=0,w=0,L=0,A=0,C=0;c.sort(Vx);for(let J=0,v=c.length;J<v;J++){let M=c[J],B=M.color,V=M.intensity,q=M.distance,K=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=B.r*V,u+=B.g*V,d+=B.b*V;else if(M.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(M.sh.coefficients[W],V);C++}else if(M.isDirectionalLight){let W=t.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let et=M.shadow,k=e.get(M);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=M.shadow.matrix,T++}i.directional[f]=W,f++}else if(M.isSpotLight){let W=t.get(M);W.position.setFromMatrixPosition(M.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=q,W.coneCos=Math.cos(M.angle),W.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),W.decay=M.decay,i.spot[x]=W;let et=M.shadow;if(M.map&&(i.spotLightMap[L]=M.map,L++,et.updateMatrices(M),M.castShadow&&A++),i.spotLightMatrix[x]=et.matrix,M.castShadow){let k=e.get(M);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=K,w++}x++}else if(M.isRectAreaLight){let W=t.get(M);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(M.width*.5,0,0),W.halfHeight.set(0,M.height*.5,0),i.rectArea[p]=W,p++}else if(M.isPointLight){let W=t.get(M);if(W.color.copy(M.color).multiplyScalar(M.intensity),W.distance=M.distance,W.decay=M.decay,M.castShadow){let et=M.shadow,k=e.get(M);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=M.shadow.matrix,S++}i.point[g]=W,g++}else if(M.isHemisphereLight){let W=t.get(M);W.skyColor.copy(M.color).multiplyScalar(V),W.groundColor.copy(M.groundColor).multiplyScalar(V),i.hemi[m]=W,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==p||N.hemiLength!==m||N.numDirectionalShadows!==T||N.numPointShadows!==S||N.numSpotShadows!==w||N.numSpotMaps!==L||N.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=w+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,N.directionalLength=f,N.pointLength=g,N.spotLength=x,N.rectAreaLength=p,N.hemiLength=m,N.numDirectionalShadows=T,N.numPointShadows=S,N.numSpotShadows=w,N.numSpotMaps=L,N.numLightProbes=C,i.version=kx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let S=c[m];if(S.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function Wu(n){let t=new Hx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Gx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wu(n),t.set(s,[o])):r>=a.length?(o=new Wu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Al=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qx(n,t,e){let i=new rs,s=new jt,r=new jt,a=new ie,o=new Al({depthPacking:Jd}),l=new El,c={},h=e.maxTextureSize,u={[Li]:Ye,[Ye]:Li,[pn]:pn},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(A,C,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let J=n.getRenderTarget(),v=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ii),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=m!==fi&&this.type===fi,q=m===fi&&this.type!==fi;for(let K=0,W=A.length;K<W;K++){let et=A[K],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let lt=k.getFrameExtents();if(s.multiply(lt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,k.mapSize.y=r.y)),k.map===null||V===!0||q===!0){let ut=this.type!==fi?{minFilter:Ee,magFilter:Ee}:{};k.map!==null&&k.map.dispose(),k.map=new sn(s.x,s.y,ut),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let ht=k.getViewportCount();for(let ut=0;ut<ht;ut++){let kt=k.getViewport(ut);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),B.viewport(a),k.updateMatrices(et,ut),i=k.getFrustum(),w(C,N,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===fi&&T(k,N),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(J,v,M)};function T(A,C){let N=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new sn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,N,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,N,f,x,null)}function S(A,C,N,J){let v=null,M=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(M!==void 0)v=M;else if(v=N.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=v.uuid,V=C.uuid,q=c[B];q===void 0&&(q={},c[B]=q);let K=q[V];K===void 0&&(K=v.clone(),q[V]=K,C.addEventListener("dispose",L)),v=K}if(v.visible=C.visible,v.wireframe=C.wireframe,J===fi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=n.properties.get(v);B.light=N}return v}function w(A,C,N,J,v){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let V=t.update(A),q=A.material;if(Array.isArray(q)){let K=V.groups;for(let W=0,et=K.length;W<et;W++){let k=K[W],lt=q[k.materialIndex];if(lt&&lt.visible){let ht=S(A,lt,J,v);A.onBeforeShadow(n,A,C,N,V,ht,k),n.renderBufferDirect(N,null,V,ht,A,k),A.onAfterShadow(n,A,C,N,V,ht,k)}}}else if(q.visible){let K=S(A,q,J,v);A.onBeforeShadow(n,A,C,N,V,K,null),n.renderBufferDirect(N,null,V,K,A,null),A.onAfterShadow(n,A,C,N,V,K,null)}}let B=A.children;for(let V=0,q=B.length;V<q;V++)w(B[V],C,N,J,v)}function L(A){A.target.removeEventListener("dispose",L);for(let N in c){let J=c[N],v=A.target.uuid;v in J&&(J[v].dispose(),delete J[v])}}}var Yx={[Lc]:Dc,[Uc]:Oc,[Nc]:Bc,[Bs]:Fc,[Dc]:Lc,[Oc]:Uc,[Bc]:Nc,[Fc]:Bs};function Zx(n){function t(){let U=!1,gt=new ie,Z=null,tt=new ie(0,0,0,0);return{setMask:function(pt){Z!==pt&&!U&&(n.colorMask(pt,pt,pt,pt),Z=pt)},setLocked:function(pt){U=pt},setClear:function(pt,xt,ne,Le,hn){hn===!0&&(pt*=Le,xt*=Le,ne*=Le),gt.set(pt,xt,ne,Le),tt.equals(gt)===!1&&(n.clearColor(pt,xt,ne,Le),tt.copy(gt))},reset:function(){U=!1,Z=null,tt.set(-1,0,0,0)}}}function e(){let U=!1,gt=!1,Z=null,tt=null,pt=null;return{setReversed:function(xt){gt=xt},setTest:function(xt){xt?st(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(xt){Z!==xt&&!U&&(n.depthMask(xt),Z=xt)},setFunc:function(xt){if(gt&&(xt=Yx[xt]),tt!==xt){switch(xt){case Lc:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case Uc:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Fc:n.depthFunc(n.GEQUAL);break;case Oc:n.depthFunc(n.GREATER);break;case Bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=xt}},setLocked:function(xt){U=xt},setClear:function(xt){pt!==xt&&(n.clearDepth(xt),pt=xt)},reset:function(){U=!1,Z=null,tt=null,pt=null}}}function i(){let U=!1,gt=null,Z=null,tt=null,pt=null,xt=null,ne=null,Le=null,hn=null;return{setTest:function(ae){U||(ae?st(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!U&&(n.stencilMask(ae),gt=ae)},setFunc:function(ae,un,ai){(Z!==ae||tt!==un||pt!==ai)&&(n.stencilFunc(ae,un,ai),Z=ae,tt=un,pt=ai)},setOp:function(ae,un,ai){(xt!==ae||ne!==un||Le!==ai)&&(n.stencilOp(ae,un,ai),xt=ae,ne=un,Le=ai)},setLocked:function(ae){U=ae},setClear:function(ae){hn!==ae&&(n.clearStencil(ae),hn=ae)},reset:function(){U=!1,gt=null,Z=null,tt=null,pt=null,xt=null,ne=null,Le=null,hn=null}}}let s=new t,r=new e,a=new i,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,T=null,S=null,w=null,L=null,A=new Bt(0,0,0),C=0,N=!1,J=null,v=null,M=null,B=null,V=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,W=0,et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(et)[1]),K=W>=1):et.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),K=W>=2);let k=null,lt={},ht=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),kt=new ie().fromArray(ht),Xt=new ie().fromArray(ut);function G(U,gt,Z,tt){let pt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(U,xt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<Z;ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(gt+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return xt}let j={};j[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),st(n.DEPTH_TEST),r.setFunc(Bs),zt(!1),Jt(Jh),st(n.CULL_FACE),I(Ii);function st(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function at(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function St(U,gt){return h[U]!==gt?(n.bindFramebuffer(U,gt),h[U]=gt,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=gt),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Mt(U,gt){let Z=d,tt=!1;if(U){Z=u.get(gt),Z===void 0&&(Z=[],u.set(gt,Z));let pt=U.textures;if(Z.length!==pt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,ne=pt.length;xt<ne;xt++)Z[xt]=n.COLOR_ATTACHMENT0+xt;Z.length=pt.length,tt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Z)}function Lt(U){return f!==U?(n.useProgram(U),f=U,!0):!1}let $t={[es]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};$t[Sd]=n.MIN,$t[wd]=n.MAX;let qt={[Td]:n.ZERO,[Ad]:n.ONE,[Ed]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Id]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Nd]:n.ONE_MINUS_CONSTANT_COLOR,[Fd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function I(U,gt,Z,tt,pt,xt,ne,Le,hn,ae){if(U===Ii){g===!0&&(at(n.BLEND),g=!1);return}if(g===!1&&(st(n.BLEND),g=!0),U!==yd){if(U!==x||ae!==N){if((p!==es||S!==es)&&(n.blendEquation(n.FUNC_ADD),p=es,S=es),ae)switch(U){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,T=null,w=null,L=null,A.set(0,0,0),C=0,x=U,N=ae}return}pt=pt||gt,xt=xt||Z,ne=ne||tt,(gt!==p||pt!==S)&&(n.blendEquationSeparate($t[gt],$t[pt]),p=gt,S=pt),(Z!==m||tt!==T||xt!==w||ne!==L)&&(n.blendFuncSeparate(qt[Z],qt[tt],qt[xt],qt[ne]),m=Z,T=tt,w=xt,L=ne),(Le.equals(A)===!1||hn!==C)&&(n.blendColor(Le.r,Le.g,Le.b,hn),A.copy(Le),C=hn),x=U,N=!1}function We(U,gt){U.side===pn?at(n.CULL_FACE):st(n.CULL_FACE);let Z=U.side===Ye;gt&&(Z=!Z),zt(Z),U.blending===Us&&U.transparent===!1?I(Ii):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);let tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(U){J!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),J=U)}function Jt(U){U!==xd?(st(n.CULL_FACE),U!==v&&(U===Jh?n.cullFace(n.BACK):U===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),v=U}function Tt(U){U!==M&&(K&&n.lineWidth(U),M=U)}function re(U,gt,Z){U?(st(n.POLYGON_OFFSET_FILL),(B!==gt||V!==Z)&&(n.polygonOffset(gt,Z),B=gt,V=Z)):at(n.POLYGON_OFFSET_FILL)}function _t(U){U?st(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function E(U){U===void 0&&(U=n.TEXTURE0+q-1),k!==U&&(n.activeTexture(U),k=U)}function y(U,gt,Z){Z===void 0&&(k===null?Z=n.TEXTURE0+q-1:Z=k);let tt=lt[Z];tt===void 0&&(tt={type:void 0,texture:void 0},lt[Z]=tt),(tt.type!==U||tt.texture!==gt)&&(k!==Z&&(n.activeTexture(Z),k=Z),n.bindTexture(U,gt||j[U]),tt.type=U,tt.texture=gt)}function z(){let U=lt[k];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function R(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function P(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){kt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function yt(U){Xt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Xt.copy(U))}function ee(U,gt){let Z=l.get(gt);Z===void 0&&(Z=new WeakMap,l.set(gt,Z));let tt=Z.get(U);tt===void 0&&(tt=n.getUniformBlockIndex(gt,U.name),Z.set(U,tt))}function Vt(U,gt){let tt=l.get(gt).get(U);o.get(gt)!==tt&&(n.uniformBlockBinding(gt,tt,U.__bindingPointIndex),o.set(gt,tt))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},k=null,lt={},h={},u=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,T=null,S=null,w=null,L=null,A=new Bt(0,0,0),C=0,N=!1,J=null,v=null,M=null,B=null,V=null,kt.set(0,0,n.canvas.width,n.canvas.height),Xt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:st,disable:at,bindFramebuffer:St,drawBuffers:Mt,useProgram:Lt,setBlending:I,setMaterial:We,setFlipSided:zt,setCullFace:Jt,setLineWidth:Tt,setPolygonOffset:re,setScissorTest:_t,activeTexture:E,bindTexture:y,unbindTexture:z,compressedTexImage2D:Q,compressedTexImage3D:R,texImage2D:dt,texImage3D:Ut,updateUBOMapping:ee,uniformBlockBinding:Vt,texStorage2D:At,texStorage3D:nt,texSubImage2D:P,texSubImage3D:Y,compressedTexSubImage2D:$,compressedTexSubImage3D:it,scissor:It,viewport:yt,reset:me}}function Xu(n,t,e,i){let s=$x(i);switch(e){case ff:return n*t;case pf:return n*t;case mf:return n*t*2;case $l:return n*t/s.components*s.byteLength;case Jl:return n*t/s.components*s.byteLength;case gf:return n*t*2/s.components*s.byteLength;case Kl:return n*t*2/s.components*s.byteLength;case df:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Xc:return Math.max(n,16)*Math.max(t,8)/4;case Hc:case Wc:return Math.max(n,8)*Math.max(t,8)/2;case qc:case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ea:case ll:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xf:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fl:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $x(n){switch(n){case gi:case lf:return{byteLength:1,components:1};case wr:case hf:case cs:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case ss:case ql:case kn:return{byteLength:4,components:1};case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Jx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):Na("canvas")}function x(E,y,z){let Q=1,R=_t(E);if((R.width>z||R.height>z)&&(Q=z/Math.max(R.width,R.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let P=Math.floor(Q*R.width),Y=Math.floor(Q*R.height);u===void 0&&(u=g(P,Y));let $=y?g(P,Y):u;return $.width=P,$.height=Y,$.getContext("2d").drawImage(E,0,0,P,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+P+"x"+Y+")."),$}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),E;return E}function p(E){return E.generateMipmaps&&E.minFilter!==Ee&&E.minFilter!==mn}function m(E){n.generateMipmap(E)}function T(E,y,z,Q,R=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let P=y;if(y===n.RED&&(z===n.FLOAT&&(P=n.R32F),z===n.HALF_FLOAT&&(P=n.R16F),z===n.UNSIGNED_BYTE&&(P=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.R8UI),z===n.UNSIGNED_SHORT&&(P=n.R16UI),z===n.UNSIGNED_INT&&(P=n.R32UI),z===n.BYTE&&(P=n.R8I),z===n.SHORT&&(P=n.R16I),z===n.INT&&(P=n.R32I)),y===n.RG&&(z===n.FLOAT&&(P=n.RG32F),z===n.HALF_FLOAT&&(P=n.RG16F),z===n.UNSIGNED_BYTE&&(P=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.RG8UI),z===n.UNSIGNED_SHORT&&(P=n.RG16UI),z===n.UNSIGNED_INT&&(P=n.RG32UI),z===n.BYTE&&(P=n.RG8I),z===n.SHORT&&(P=n.RG16I),z===n.INT&&(P=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.RGB8UI),z===n.UNSIGNED_SHORT&&(P=n.RGB16UI),z===n.UNSIGNED_INT&&(P=n.RGB32UI),z===n.BYTE&&(P=n.RGB8I),z===n.SHORT&&(P=n.RGB16I),z===n.INT&&(P=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),z===n.UNSIGNED_INT&&(P=n.RGBA32UI),z===n.BYTE&&(P=n.RGBA8I),z===n.SHORT&&(P=n.RGBA16I),z===n.INT&&(P=n.RGBA32I)),y===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),y===n.RGBA){let Y=R?Pa:le.getTransfer(Q);z===n.FLOAT&&(P=n.RGBA32F),z===n.HALF_FLOAT&&(P=n.RGBA16F),z===n.UNSIGNED_BYTE&&(P=Y===_e?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return(P===n.R16F||P===n.R32F||P===n.RG16F||P===n.RG32F||P===n.RGBA16F||P===n.RGBA32F)&&t.get("EXT_color_buffer_float"),P}function S(E,y){let z;return E?y===null||y===ss||y===Vs?z=n.DEPTH24_STENCIL8:y===kn?z=n.DEPTH32F_STENCIL8:y===wr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ss||y===Vs?z=n.DEPTH_COMPONENT24:y===kn?z=n.DEPTH_COMPONENT32F:y===wr&&(z=n.DEPTH_COMPONENT16),z}function w(E,y){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ee&&E.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function L(E){let y=E.target;y.removeEventListener("dispose",L),C(y),y.isVideoTexture&&h.delete(y)}function A(E){let y=E.target;y.removeEventListener("dispose",A),J(y)}function C(E){let y=i.get(E);if(y.__webglInit===void 0)return;let z=E.source,Q=d.get(z);if(Q){let R=Q[y.__cacheKey];R.usedTimes--,R.usedTimes===0&&N(E),Object.keys(Q).length===0&&d.delete(z)}i.remove(E)}function N(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let z=E.source,Q=d.get(z);delete Q[y.__cacheKey],a.memory.textures--}function J(E){let y=i.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let R=0;R<y.__webglFramebuffer[Q].length;R++)n.deleteFramebuffer(y.__webglFramebuffer[Q][R]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=E.textures;for(let Q=0,R=z.length;Q<R;Q++){let P=i.get(z[Q]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),a.memory.textures--),i.remove(z[Q])}i.remove(E)}let v=0;function M(){v=0}function B(){let E=v;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),v+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function q(E,y){let z=i.get(E);if(E.isVideoTexture&&Tt(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(z,E,y);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function K(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Xt(z,E,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function W(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Xt(z,E,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function et(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){G(z,E,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let k={[Sr]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[Vc]:n.MIRRORED_REPEAT},lt={[Ee]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},ht={[Qd]:n.NEVER,[sp]:n.ALWAYS,[jd]:n.LESS,[vf]:n.LEQUAL,[tp]:n.EQUAL,[ip]:n.GEQUAL,[ep]:n.GREATER,[np]:n.NOTEQUAL};function ut(E,y){if(y.type===kn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Zo||y.magFilter===Kr||y.magFilter===zn||y.minFilter===mn||y.minFilter===Zo||y.minFilter===Kr||y.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,k[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,k[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,k[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,lt[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,lt[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ee||y.minFilter!==Kr&&y.minFilter!==zn||y.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function kt(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",L));let Q=y.source,R=d.get(Q);R===void 0&&(R={},d.set(Q,R));let P=V(y);if(P!==E.__cacheKey){R[P]===void 0&&(R[P]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),R[P].usedTimes++;let Y=R[E.__cacheKey];Y!==void 0&&(R[E.__cacheKey].usedTimes--,Y.usedTimes===0&&N(y)),E.__cacheKey=P,E.__webglTexture=R[P].texture}return z}function Xt(E,y,z){let Q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=n.TEXTURE_3D);let R=kt(E,y),P=y.source;e.bindTexture(Q,E.__webglTexture,n.TEXTURE0+z);let Y=i.get(P);if(P.version!==Y.__version||R===!0){e.activeTexture(n.TEXTURE0+z);let $=le.getPrimaries(le.workingColorSpace),it=y.colorSpace===Ci?null:le.getPrimaries(y.colorSpace),At=y.colorSpace===Ci||$===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let nt=x(y.image,!1,s.maxTextureSize);nt=re(y,nt);let dt=r.convert(y.format,y.colorSpace),Ut=r.convert(y.type),It=T(y.internalFormat,dt,Ut,y.colorSpace,y.isVideoTexture);ut(Q,y);let yt,ee=y.mipmaps,Vt=y.isVideoTexture!==!0,me=Y.__version===void 0||R===!0,U=P.dataReady,gt=w(y,nt);if(y.isDepthTexture)It=S(y.format===Hs,y.type),me&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,It,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,It,nt.width,nt.height,0,dt,Ut,null));else if(y.isDataTexture)if(ee.length>0){Vt&&me&&e.texStorage2D(n.TEXTURE_2D,gt,It,ee[0].width,ee[0].height);for(let Z=0,tt=ee.length;Z<tt;Z++)yt=ee[Z],Vt?U&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt.width,yt.height,dt,Ut,yt.data):e.texImage2D(n.TEXTURE_2D,Z,It,yt.width,yt.height,0,dt,Ut,yt.data);y.generateMipmaps=!1}else Vt?(me&&e.texStorage2D(n.TEXTURE_2D,gt,It,nt.width,nt.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,dt,Ut,nt.data)):e.texImage2D(n.TEXTURE_2D,0,It,nt.width,nt.height,0,dt,Ut,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Vt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,It,ee[0].width,ee[0].height,nt.depth);for(let Z=0,tt=ee.length;Z<tt;Z++)if(yt=ee[Z],y.format!==Ln)if(dt!==null)if(Vt){if(U)if(y.layerUpdates.size>0){let pt=Xu(yt.width,yt.height,y.format,y.type);for(let xt of y.layerUpdates){let ne=yt.data.subarray(xt*pt/yt.data.BYTES_PER_ELEMENT,(xt+1)*pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,xt,yt.width,yt.height,1,dt,ne,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,nt.depth,dt,yt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,It,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,nt.depth,dt,Ut,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,It,yt.width,yt.height,nt.depth,0,dt,Ut,yt.data)}else{Vt&&me&&e.texStorage2D(n.TEXTURE_2D,gt,It,ee[0].width,ee[0].height);for(let Z=0,tt=ee.length;Z<tt;Z++)yt=ee[Z],y.format!==Ln?dt!==null?Vt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,yt.width,yt.height,dt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,It,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt.width,yt.height,dt,Ut,yt.data):e.texImage2D(n.TEXTURE_2D,Z,It,yt.width,yt.height,0,dt,Ut,yt.data)}else if(y.isDataArrayTexture)if(Vt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,It,nt.width,nt.height,nt.depth),U)if(y.layerUpdates.size>0){let Z=Xu(nt.width,nt.height,y.format,y.type);for(let tt of y.layerUpdates){let pt=nt.data.subarray(tt*Z/nt.data.BYTES_PER_ELEMENT,(tt+1)*Z/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,dt,Ut,pt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,Ut,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,nt.width,nt.height,nt.depth,0,dt,Ut,nt.data);else if(y.isData3DTexture)Vt?(me&&e.texStorage3D(n.TEXTURE_3D,gt,It,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,Ut,nt.data)):e.texImage3D(n.TEXTURE_3D,0,It,nt.width,nt.height,nt.depth,0,dt,Ut,nt.data);else if(y.isFramebufferTexture){if(me)if(Vt)e.texStorage2D(n.TEXTURE_2D,gt,It,nt.width,nt.height);else{let Z=nt.width,tt=nt.height;for(let pt=0;pt<gt;pt++)e.texImage2D(n.TEXTURE_2D,pt,It,Z,tt,0,dt,Ut,null),Z>>=1,tt>>=1}}else if(ee.length>0){if(Vt&&me){let Z=_t(ee[0]);e.texStorage2D(n.TEXTURE_2D,gt,It,Z.width,Z.height)}for(let Z=0,tt=ee.length;Z<tt;Z++)yt=ee[Z],Vt?U&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,dt,Ut,yt):e.texImage2D(n.TEXTURE_2D,Z,It,dt,Ut,yt);y.generateMipmaps=!1}else if(Vt){if(me){let Z=_t(nt);e.texStorage2D(n.TEXTURE_2D,gt,It,Z.width,Z.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ut,nt)}else e.texImage2D(n.TEXTURE_2D,0,It,dt,Ut,nt);p(y)&&m(Q),Y.__version=P.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function G(E,y,z){if(y.image.length!==6)return;let Q=kt(E,y),R=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let P=i.get(R);if(R.version!==P.__version||Q===!0){e.activeTexture(n.TEXTURE0+z);let Y=le.getPrimaries(le.workingColorSpace),$=y.colorSpace===Ci?null:le.getPrimaries(y.colorSpace),it=y.colorSpace===Ci||Y===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let At=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let tt=0;tt<6;tt++)!At&&!nt?dt[tt]=x(y.image[tt],!0,s.maxCubemapSize):dt[tt]=nt?y.image[tt].image:y.image[tt],dt[tt]=re(y,dt[tt]);let Ut=dt[0],It=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),ee=T(y.internalFormat,It,yt,y.colorSpace),Vt=y.isVideoTexture!==!0,me=P.__version===void 0||Q===!0,U=R.dataReady,gt=w(y,Ut);ut(n.TEXTURE_CUBE_MAP,y);let Z;if(At){Vt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ee,Ut.width,Ut.height);for(let tt=0;tt<6;tt++){Z=dt[tt].mipmaps;for(let pt=0;pt<Z.length;pt++){let xt=Z[pt];y.format!==Ln?It!==null?Vt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,0,0,xt.width,xt.height,It,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,ee,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,0,0,xt.width,xt.height,It,yt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt,ee,xt.width,xt.height,0,It,yt,xt.data)}}}else{if(Z=y.mipmaps,Vt&&me){Z.length>0&&gt++;let tt=_t(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ee,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){Vt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,dt[tt].width,dt[tt].height,It,yt,dt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,dt[tt].width,dt[tt].height,0,It,yt,dt[tt].data);for(let pt=0;pt<Z.length;pt++){let ne=Z[pt].image[tt].image;Vt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,0,0,ne.width,ne.height,It,yt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,ee,ne.width,ne.height,0,It,yt,ne.data)}}else{Vt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It,yt,dt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,It,yt,dt[tt]);for(let pt=0;pt<Z.length;pt++){let xt=Z[pt];Vt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,0,0,It,yt,xt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,pt+1,ee,It,yt,xt.image[tt])}}}p(y)&&m(n.TEXTURE_CUBE_MAP),P.__version=R.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function j(E,y,z,Q,R,P){let Y=r.convert(z.format,z.colorSpace),$=r.convert(z.type),it=T(z.internalFormat,Y,$,z.colorSpace);if(!i.get(y).__hasExternalTextures){let nt=Math.max(1,y.width>>P),dt=Math.max(1,y.height>>P);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?e.texImage3D(R,P,it,nt,dt,y.depth,0,Y,$,null):e.texImage2D(R,P,it,nt,dt,0,Y,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Jt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,R,i.get(z).__webglTexture,0,zt(y)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,R,i.get(z).__webglTexture,P),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(E,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let Q=y.depthTexture,R=Q&&Q.isDepthTexture?Q.type:null,P=S(y.stencilBuffer,R),Y=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=zt(y);Jt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,P,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,P,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,E)}else{let Q=y.textures;for(let R=0;R<Q.length;R++){let P=Q[R],Y=r.convert(P.format,P.colorSpace),$=r.convert(P.type),it=T(P.internalFormat,Y,$,P.colorSpace),At=zt(y);z&&Jt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,it,y.width,y.height):Jt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,it,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,it,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let Q=i.get(y.depthTexture).__webglTexture,R=zt(y);if(y.depthTexture.format===Ns)Jt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Hs)Jt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function St(E){let y=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let R=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",R)};Q.addEventListener("dispose",R),y.__depthDisposeCallback=R}y.__boundDepthTexture=Q}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");at(y.__webglFramebuffer,E)}else if(z){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=n.createRenderbuffer(),st(y.__webglDepthbuffer[Q],E,!1);else{let R=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=y.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,P)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),st(y.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,R)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(E,y,z){let Q=i.get(E);y!==void 0&&j(Q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&St(E)}function Lt(E){let y=E.texture,z=i.get(E),Q=i.get(y);E.addEventListener("dispose",A);let R=E.textures,P=E.isWebGLCubeRenderTarget===!0,Y=R.length>1;if(Y||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=y.version,a.memory.textures++),P){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let it=0;it<y.mipmaps.length;it++)z.__webglFramebuffer[$][it]=n.createFramebuffer()}else z.__webglFramebuffer[$]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)z.__webglFramebuffer[$]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Y)for(let $=0,it=R.length;$<it;$++){let At=i.get(R[$]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Jt(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<R.length;$++){let it=R[$];z.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let At=r.convert(it.format,it.colorSpace),nt=r.convert(it.type),dt=T(it.internalFormat,At,nt,it.colorSpace,E.isXRRenderTarget===!0),Ut=zt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,dt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,z.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),st(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(P){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ut(n.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)j(z.__webglFramebuffer[$][it],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else j(z.__webglFramebuffer[$],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);p(y)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let $=0,it=R.length;$<it;$++){let At=R[$],nt=i.get(At);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),ut(n.TEXTURE_2D,At),j(z.__webglFramebuffer,E,At,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,0),p(At)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,Q.__webglTexture),ut($,y),y.mipmaps&&y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)j(z.__webglFramebuffer[it],E,y,n.COLOR_ATTACHMENT0,$,it);else j(z.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,$,0);p(y)&&m($),e.unbindTexture()}E.depthBuffer&&St(E)}function $t(E){let y=E.textures;for(let z=0,Q=y.length;z<Q;z++){let R=y[z];if(p(R)){let P=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Y=i.get(R).__webglTexture;e.bindTexture(P,Y),m(P),e.unbindTexture()}}}let qt=[],I=[];function We(E){if(E.samples>0){if(Jt(E)===!1){let y=E.textures,z=E.width,Q=E.height,R=n.COLOR_BUFFER_BIT,P=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=i.get(E),$=y.length>1;if($)for(let it=0;it<y.length;it++)e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let it=0;it<y.length;it++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let At=i.get(y[it]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,z,Q,0,0,z,Q,R,n.NEAREST),l===!0&&(qt.length=0,I.length=0,qt.push(n.COLOR_ATTACHMENT0+it),E.depthBuffer&&E.resolveDepthBuffer===!1&&(qt.push(P),I.push(P),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let it=0;it<y.length;it++){e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let At=i.get(y[it]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function zt(E){return Math.min(s.maxSamples,E.samples)}function Jt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Tt(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function re(E,y){let z=E.colorSpace,Q=E.format,R=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ti&&z!==Ci&&(le.getTransfer(z)===_e?(Q!==Ln||R!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function _t(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=M,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=W,this.setTextureCube=et,this.rebindTextures=Mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Jt}function Kx(n,t){function e(i,s=Ci){let r,a=le.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lf)return n.BYTE;if(i===hf)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===cs)return n.HALF_FLOAT;if(i===ff)return n.ALPHA;if(i===df)return n.RGB;if(i===Ln)return n.RGBA;if(i===pf)return n.LUMINANCE;if(i===mf)return n.LUMINANCE_ALPHA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===gf)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Aa)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Gc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Yc||i===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qc||i===Yc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$c||i===Jc||i===Kc||i===Qc||i===jc||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$c)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ea||i===ll||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ea)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xf||i===ul||i===fl||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Rl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pi=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:jx,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends Ui{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Cl,p=e.getContextAttributes(),m=null,T=null,S=[],w=[],L=new jt,A=null,C=new qe;C.layers.enable(1),C.viewport=new ie;let N=new qe;N.layers.enable(2),N.viewport=new ie;let J=[C,N],v=new Rl;v.layers.enable(1),v.layers.enable(2);let M=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=S[G];return j===void 0&&(j=new br,S[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=S[G];return j===void 0&&(j=new br,S[G]=j),j.getGripSpace()},this.getHand=function(G){let j=S[G];return j===void 0&&(j=new br,S[G]=j),j.getHandSpace()};function V(G){let j=w.indexOf(G.inputSource);if(j===-1)return;let st=S[j];st!==void 0&&(st.update(G.inputSource,G.frame,c||a),st.dispatchEvent({type:G.type,data:G.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",K);for(let G=0;G<S.length;G++){let j=w[G];j!==null&&(w[G]=null,S[G].disconnect(j))}M=null,B=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,T=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,st=null,at=null;p.depth&&(at=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Hs:Ns,st=p.stencil?Vs:ss);let St={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new sn(d.textureWidth,d.textureHeight,{format:Ln,type:gi,depthTexture:new Wa(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(G){for(let j=0;j<G.removed.length;j++){let st=G.removed[j],at=w.indexOf(st);at>=0&&(w[at]=null,S[at].disconnect(st))}for(let j=0;j<G.added.length;j++){let st=G.added[j],at=w.indexOf(st);if(at===-1){for(let Mt=0;Mt<S.length;Mt++)if(Mt>=w.length){w.push(st),at=Mt;break}else if(w[Mt]===null){w[Mt]=st,at=Mt;break}if(at===-1)break}let St=S[at];St&&St.connect(st)}}let W=new D,et=new D;function k(G,j,st){W.setFromMatrixPosition(j.matrixWorld),et.setFromMatrixPosition(st.matrixWorld);let at=W.distanceTo(et),St=j.projectionMatrix.elements,Mt=st.projectionMatrix.elements,Lt=St[14]/(St[10]-1),$t=St[14]/(St[10]+1),qt=(St[9]+1)/St[5],I=(St[9]-1)/St[5],We=(St[8]-1)/St[0],zt=(Mt[8]+1)/Mt[0],Jt=Lt*We,Tt=Lt*zt,re=at/(-We+zt),_t=re*-We;if(j.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(_t),G.translateZ(re),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),St[10]===-1)G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let E=Lt+re,y=$t+re,z=Jt-_t,Q=Tt+(at-_t),R=qt*$t/y*E,P=I*$t/y*E;G.projectionMatrix.makePerspective(z,Q,R,P,E,y),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function lt(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,st=G.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(st=x.depthFar)),v.near=N.near=C.near=j,v.far=N.far=C.far=st,(M!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,B=v.far);let at=G.parent,St=v.cameras;lt(v,at);for(let Mt=0;Mt<St.length;Mt++)lt(St[Mt],at);St.length===2?k(v,C,N):v.projectionMatrix.copy(C.projectionMatrix),ht(G,v,at)};function ht(G,j,st){st===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(st.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ua*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ut=null;function kt(G,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let at=!1;st.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let Mt=0;Mt<st.length;Mt++){let Lt=st[Mt],$t=null;if(f!==null)$t=f.getViewport(Lt);else{let I=u.getViewSubImage(d,Lt);$t=I.viewport,Mt===0&&(t.setRenderTargetTextures(T,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(T))}let qt=J[Mt];qt===void 0&&(qt=new qe,qt.layers.enable(Mt),qt.viewport=new ie,J[Mt]=qt),qt.matrix.fromArray(Lt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Lt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set($t.x,$t.y,$t.width,$t.height),Mt===0&&(v.matrix.copy(qt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(qt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Mt=u.getDepthInformation(st[0]);Mt&&Mt.isValid&&Mt.texture&&x.init(t,Mt,s.renderState)}}for(let st=0;st<S.length;st++){let at=w[st],St=S[st];at!==null&&St!==void 0&&St.update(at,j,c||a)}ut&&ut(G,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Xt=new Sf;Xt.setAnimationLoop(kt),this.setAnimationLoop=function(G){ut=G},this.dispose=function(){}}},ji=new Qn,e_=new Ht;function n_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,bf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,S,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,T,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=t.get(m),S=T.envMap,w=T.envMapRotation;S&&(p.envMap.value=S,ji.copy(w),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),p.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(ji)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,T,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,T){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let T=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function i_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let w=S.program;i.uniformBlockBinding(T,w)}function c(T,S){let w=s[T.id];w===void 0&&(g(T),w=h(T),s[T.id]=w,T.addEventListener("dispose",p));let L=S.program;i.updateUBOMapping(T,L);let A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){let S=u();T.__bindingPointIndex=S;let w=n.createBuffer(),L=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,L,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,w),w}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=s[T.id],w=T.uniforms,L=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,C=w.length;A<C;A++){let N=Array.isArray(w[A])?w[A]:[w[A]];for(let J=0,v=N.length;J<v;J++){let M=N[J];if(f(M,A,J,L)===!0){let B=M.__offset,V=Array.isArray(M.value)?M.value:[M.value],q=0;for(let K=0;K<V.length;K++){let W=V[K],et=x(W);typeof W=="number"||typeof W=="boolean"?(M.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,B+q,M.__data)):W.isMatrix3?(M.__data[0]=W.elements[0],M.__data[1]=W.elements[1],M.__data[2]=W.elements[2],M.__data[3]=0,M.__data[4]=W.elements[3],M.__data[5]=W.elements[4],M.__data[6]=W.elements[5],M.__data[7]=0,M.__data[8]=W.elements[6],M.__data[9]=W.elements[7],M.__data[10]=W.elements[8],M.__data[11]=0):(W.toArray(M.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,S,w,L){let A=T.value,C=S+"_"+w;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{let N=L[C];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return L[C]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(T){let S=T.uniforms,w=0,L=16;for(let C=0,N=S.length;C<N;C++){let J=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,M=J.length;v<M;v++){let B=J[v],V=Array.isArray(B.value)?B.value:[B.value];for(let q=0,K=V.length;q<K;q++){let W=V[q],et=x(W),k=w%L,lt=k%et.boundary,ht=k+lt;w+=lt,ht!==0&&L-ht<et.storage&&(w+=L-ht),B.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=et.storage}}}let A=w%L;return A>0&&(w+=L-A),T.__size=w,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function p(T){let S=T.target;S.removeEventListener("dispose",p);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Xa=class{constructor(t={}){let{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=$n,this.toneMappingExposure=1;let S=this,w=!1,L=0,A=0,C=null,N=-1,J=null,v=new ie,M=new ie,B=null,V=new Bt(0),q=0,K=e.width,W=e.height,et=1,k=null,lt=null,ht=new ie(0,0,K,W),ut=new ie(0,0,K,W),kt=!1,Xt=new rs,G=!1,j=!1,st=new Ht,at=new Ht,St=new D,Mt=new ie,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function qt(){return C===null?et:1}let I=i;function We(b,F){return e.getContext(b,F)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){let F="webgl2";if(I=We(F,b),I===null)throw We(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let zt,Jt,Tt,re,_t,E,y,z,Q,R,P,Y,$,it,At,nt,dt,Ut,It,yt,ee,Vt,me,U;function gt(){zt=new vg(I),zt.init(),Vt=new Kx(I,zt),Jt=new dg(I,zt,t,Vt),Tt=new Zx(I),Jt.reverseDepthBuffer&&Tt.buffers.depth.setReversed(!0),re=new bg(I),_t=new Nx,E=new Jx(I,zt,Tt,_t,Jt,Vt,re),y=new mg(S),z=new _g(S),Q=new Cp(I),me=new ug(I,Q),R=new yg(I,Q,re,me),P=new wg(I,R,Q,re),It=new Sg(I,Jt,E),nt=new pg(_t),Y=new Ux(S,y,z,zt,Jt,me,nt),$=new n_(S,_t),it=new Ox,At=new Gx(zt),Ut=new hg(S,y,z,Tt,P,d,l),dt=new qx(S,P,Jt),U=new i_(I,re,Jt,Tt),yt=new fg(I,zt,re),ee=new Mg(I,zt,re),re.programs=Y.programs,S.capabilities=Jt,S.extensions=zt,S.properties=_t,S.renderLists=it,S.shadowMap=dt,S.state=Tt,S.info=re}gt();let Z=new Pl(S,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(b){b!==void 0&&(et=b,this.setSize(K,W,!1))},this.getSize=function(b){return b.set(K,W)},this.setSize=function(b,F,H=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,W=F,e.width=Math.floor(b*et),e.height=Math.floor(F*et),H===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(K*et,W*et).floor()},this.setDrawingBufferSize=function(b,F,H){K=b,W=F,et=H,e.width=Math.floor(b*H),e.height=Math.floor(F*H),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(ht)},this.setViewport=function(b,F,H,X){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,F,H,X),Tt.viewport(v.copy(ht).multiplyScalar(et).round())},this.getScissor=function(b){return b.copy(ut)},this.setScissor=function(b,F,H,X){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,F,H,X),Tt.scissor(M.copy(ut).multiplyScalar(et).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(b){Tt.setScissorTest(kt=b)},this.setOpaqueSort=function(b){k=b},this.setTransparentSort=function(b){lt=b},this.getClearColor=function(b){return b.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(b=!0,F=!0,H=!0){let X=0;if(b){let O=!1;if(C!==null){let ot=C.texture.format;O=ot===Ql||ot===Kl||ot===Jl}if(O){let ot=C.texture.type,mt=ot===gi||ot===ss||ot===wr||ot===Vs||ot===Yl||ot===Zl,bt=Ut.getClearColor(),wt=Ut.getClearAlpha(),Nt=bt.r,Ft=bt.g,Rt=bt.b;mt?(f[0]=Nt,f[1]=Ft,f[2]=Rt,f[3]=wt,I.clearBufferuiv(I.COLOR,0,f)):(g[0]=Nt,g[1]=Ft,g[2]=Rt,g[3]=wt,I.clearBufferiv(I.COLOR,0,g))}else X|=I.COLOR_BUFFER_BIT}F&&(X|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),it.dispose(),At.dispose(),_t.dispose(),y.dispose(),z.dispose(),P.dispose(),me.dispose(),U.dispose(),Y.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Hh),Z.removeEventListener("sessionend",Gh),Yi.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=re.autoReset,F=dt.enabled,H=dt.autoUpdate,X=dt.needsUpdate,O=dt.type;gt(),re.autoReset=b,dt.enabled=F,dt.autoUpdate=H,dt.needsUpdate=X,dt.type=O}function xt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){let F=b.target;F.removeEventListener("dispose",ne),Le(F)}function Le(b){hn(b),_t.remove(b)}function hn(b){let F=_t.get(b).programs;F!==void 0&&(F.forEach(function(H){Y.releaseProgram(H)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,H,X,O,ot){F===null&&(F=Lt);let mt=O.isMesh&&O.matrixWorld.determinant()<0,bt=dd(b,F,H,X,O);Tt.setMaterial(X,mt);let wt=H.index,Nt=1;if(X.wireframe===!0){if(wt=R.getWireframeAttribute(H),wt===void 0)return;Nt=2}let Ft=H.drawRange,Rt=H.attributes.position,fe=Ft.start*Nt,xe=(Ft.start+Ft.count)*Nt;ot!==null&&(fe=Math.max(fe,ot.start*Nt),xe=Math.min(xe,(ot.start+ot.count)*Nt)),wt!==null?(fe=Math.max(fe,0),xe=Math.min(xe,wt.count)):Rt!=null&&(fe=Math.max(fe,0),xe=Math.min(xe,Rt.count));let Ae=xe-fe;if(Ae<0||Ae===1/0)return;me.setup(O,X,bt,H,wt);let wn,oe=yt;if(wt!==null&&(wn=Q.get(wt),oe=ee,oe.setIndex(wn)),O.isMesh)X.wireframe===!0?(Tt.setLineWidth(X.wireframeLinewidth*qt()),oe.setMode(I.LINES)):oe.setMode(I.TRIANGLES);else if(O.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Tt.setLineWidth(Ct*qt()),O.isLineSegments?oe.setMode(I.LINES):O.isLineLoop?oe.setMode(I.LINE_LOOP):oe.setMode(I.LINE_STRIP)}else O.isPoints?oe.setMode(I.POINTS):O.isSprite&&oe.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ct=O._multiDrawStarts,Xe=O._multiDrawCounts,ce=O._multiDrawCount,Nn=wt?Q.get(wt).bytesPerElement:1,xs=_t.get(X).currentProgram.getUniforms();for(let Tn=0;Tn<ce;Tn++)xs.setValue(I,"_gl_DrawID",Tn),oe.render(Ct[Tn]/Nn,Xe[Tn])}else if(O.isInstancedMesh)oe.renderInstances(fe,Ae,O.count);else if(H.isInstancedBufferGeometry){let Ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xe=Math.min(H.instanceCount,Ct);oe.renderInstances(fe,Ae,Xe)}else oe.render(fe,Ae)};function ae(b,F,H){b.transparent===!0&&b.side===pn&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,Jr(b,F,H),b.side=Li,b.needsUpdate=!0,Jr(b,F,H),b.side=pn):Jr(b,F,H)}this.compile=function(b,F,H=null){H===null&&(H=b),p=At.get(H),p.init(F),T.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ot=O.material;if(ot)if(Array.isArray(ot))for(let mt=0;mt<ot.length;mt++){let bt=ot[mt];ae(bt,H,O),X.add(bt)}else ae(ot,H,O),X.add(ot)}),T.pop(),p=null,X},this.compileAsync=function(b,F,H=null){let X=this.compile(b,F,H);return new Promise(O=>{function ot(){if(X.forEach(function(mt){_t.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){O(b);return}setTimeout(ot,10)}zt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let un=null;function ai(b){un&&un(b)}function Hh(){Yi.stop()}function Gh(){Yi.start()}let Yi=new Sf;Yi.setAnimationLoop(ai),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(b){un=b,Z.setAnimationLoop(b),b===null?Yi.stop():Yi.start()},Z.addEventListener("sessionstart",Hh),Z.addEventListener("sessionend",Gh),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,F,C),p=At.get(b,T.length),p.init(F),T.push(p),at.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xt.setFromProjectionMatrix(at),j=this.localClippingEnabled,G=nt.init(this.clippingPlanes,j),x=it.get(b,m.length),x.init(),m.push(x),Z.enabled===!0&&Z.isPresenting===!0){let ot=S.xr.getDepthSensingMesh();ot!==null&&Wo(ot,F,-1/0,S.sortObjects)}Wo(b,F,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(k,lt),$t=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,$t&&Ut.addToRenderList(x,b),this.info.render.frame++,G===!0&&nt.beginShadows();let H=p.state.shadowsArray;dt.render(H,b,F),G===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=x.opaque,O=x.transmissive;if(p.setupLights(),F.isArrayCamera){let ot=F.cameras;if(O.length>0)for(let mt=0,bt=ot.length;mt<bt;mt++){let wt=ot[mt];Xh(X,O,b,wt)}$t&&Ut.render(b);for(let mt=0,bt=ot.length;mt<bt;mt++){let wt=ot[mt];Wh(x,b,wt,wt.viewport)}}else O.length>0&&Xh(X,O,b,F),$t&&Ut.render(b),Wh(x,b,F);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(S,b,F),me.resetDefaultState(),N=-1,J=null,T.pop(),T.length>0?(p=T[T.length-1],G===!0&&nt.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Wo(b,F,H,X){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xt.intersectsSprite(b)){X&&Mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(at);let mt=P.update(b),bt=b.material;bt.visible&&x.push(b,mt,bt,H,Mt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xt.intersectsObject(b))){let mt=P.update(b),bt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Mt.copy(b.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Mt.copy(mt.boundingSphere.center)),Mt.applyMatrix4(b.matrixWorld).applyMatrix4(at)),Array.isArray(bt)){let wt=mt.groups;for(let Nt=0,Ft=wt.length;Nt<Ft;Nt++){let Rt=wt[Nt],fe=bt[Rt.materialIndex];fe&&fe.visible&&x.push(b,mt,fe,H,Mt.z,Rt)}}else bt.visible&&x.push(b,mt,bt,H,Mt.z,null)}}let ot=b.children;for(let mt=0,bt=ot.length;mt<bt;mt++)Wo(ot[mt],F,H,X)}function Wh(b,F,H,X){let O=b.opaque,ot=b.transmissive,mt=b.transparent;p.setupLightsView(H),G===!0&&nt.setGlobalState(S.clippingPlanes,H),X&&Tt.viewport(v.copy(X)),O.length>0&&$r(O,F,H),ot.length>0&&$r(ot,F,H),mt.length>0&&$r(mt,F,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Xh(b,F,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new sn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?cs:gi,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ot=p.state.transmissionRenderTarget[X.id],mt=X.viewport||v;ot.setSize(mt.z,mt.w);let bt=S.getRenderTarget();S.setRenderTarget(ot),S.getClearColor(V),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),$t&&Ut.render(H);let wt=S.toneMapping;S.toneMapping=$n;let Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),G===!0&&nt.setGlobalState(S.clippingPlanes,X),$r(b,H,X),E.updateMultisampleRenderTarget(ot),E.updateRenderTargetMipmap(ot),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Rt=0,fe=F.length;Rt<fe;Rt++){let xe=F[Rt],Ae=xe.object,wn=xe.geometry,oe=xe.material,Ct=xe.group;if(oe.side===pn&&Ae.layers.test(X.layers)){let Xe=oe.side;oe.side=Ye,oe.needsUpdate=!0,qh(Ae,H,X,wn,oe,Ct),oe.side=Xe,oe.needsUpdate=!0,Ft=!0}}Ft===!0&&(E.updateMultisampleRenderTarget(ot),E.updateRenderTargetMipmap(ot))}S.setRenderTarget(bt),S.setClearColor(V,q),Nt!==void 0&&(X.viewport=Nt),S.toneMapping=wt}function $r(b,F,H){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ot=b.length;O<ot;O++){let mt=b[O],bt=mt.object,wt=mt.geometry,Nt=X===null?mt.material:X,Ft=mt.group;bt.layers.test(H.layers)&&qh(bt,F,H,wt,Nt,Ft)}}function qh(b,F,H,X,O,ot){b.onBeforeRender(S,F,H,X,O,ot),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(S,F,H,X,b,ot),O.transparent===!0&&O.side===pn&&O.forceSinglePass===!1?(O.side=Ye,O.needsUpdate=!0,S.renderBufferDirect(H,F,X,O,b,ot),O.side=Li,O.needsUpdate=!0,S.renderBufferDirect(H,F,X,O,b,ot),O.side=pn):S.renderBufferDirect(H,F,X,O,b,ot),b.onAfterRender(S,F,H,X,O,ot)}function Jr(b,F,H){F.isScene!==!0&&(F=Lt);let X=_t.get(b),O=p.state.lights,ot=p.state.shadowsArray,mt=O.state.version,bt=Y.getParameters(b,O.state,ot,F,H),wt=Y.getProgramCacheKey(bt),Nt=X.programs;X.environment=b.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(b.isMeshStandardMaterial?z:y).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",ne),Nt=new Map,X.programs=Nt);let Ft=Nt.get(wt);if(Ft!==void 0){if(X.currentProgram===Ft&&X.lightsStateVersion===mt)return Zh(b,bt),Ft}else bt.uniforms=Y.getUniforms(b),b.onBeforeCompile(bt,S),Ft=Y.acquireProgram(bt,wt),Nt.set(wt,Ft),X.uniforms=bt.uniforms;let Rt=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=nt.uniform),Zh(b,bt),X.needsLights=md(b),X.lightsStateVersion=mt,X.needsLights&&(Rt.ambientLightColor.value=O.state.ambient,Rt.lightProbe.value=O.state.probe,Rt.directionalLights.value=O.state.directional,Rt.directionalLightShadows.value=O.state.directionalShadow,Rt.spotLights.value=O.state.spot,Rt.spotLightShadows.value=O.state.spotShadow,Rt.rectAreaLights.value=O.state.rectArea,Rt.ltc_1.value=O.state.rectAreaLTC1,Rt.ltc_2.value=O.state.rectAreaLTC2,Rt.pointLights.value=O.state.point,Rt.pointLightShadows.value=O.state.pointShadow,Rt.hemisphereLights.value=O.state.hemi,Rt.directionalShadowMap.value=O.state.directionalShadowMap,Rt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Rt.spotShadowMap.value=O.state.spotShadowMap,Rt.spotLightMatrix.value=O.state.spotLightMatrix,Rt.spotLightMap.value=O.state.spotLightMap,Rt.pointShadowMap.value=O.state.pointShadowMap,Rt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Ft,X.uniformsList=null,Ft}function Yh(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Os.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Zh(b,F){let H=_t.get(b);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function dd(b,F,H,X,O){F.isScene!==!0&&(F=Lt),E.resetTextureUnits();let ot=F.fog,mt=X.isMeshStandardMaterial?F.environment:null,bt=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ti,wt=(X.isMeshStandardMaterial?z:y).get(X.envMap||mt),Nt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ft=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Rt=!!H.morphAttributes.position,fe=!!H.morphAttributes.normal,xe=!!H.morphAttributes.color,Ae=$n;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=S.toneMapping);let wn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=wn!==void 0?wn.length:0,Ct=_t.get(X),Xe=p.state.lights;if(G===!0&&(j===!0||b!==J)){let Pn=b===J&&X.id===N;nt.setState(X,b,Pn)}let ce=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Xe.state.version||Ct.outputColorSpace!==bt||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==wt||X.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Nt||Ct.vertexTangents!==Ft||Ct.morphTargets!==Rt||Ct.morphNormals!==fe||Ct.morphColors!==xe||Ct.toneMapping!==Ae||Ct.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Ct.__version=X.version);let Nn=Ct.currentProgram;ce===!0&&(Nn=Jr(X,F,O));let xs=!1,Tn=!1,Xo=!1,Pe=Nn.getUniforms(),bi=Ct.uniforms;if(Tt.useProgram(Nn.program)&&(xs=!0,Tn=!0,Xo=!0),X.id!==N&&(N=X.id,Tn=!0),xs||J!==b){Jt.reverseDepthBuffer?(st.copy(b.projectionMatrix),cp(st),lp(st),Pe.setValue(I,"projectionMatrix",st)):Pe.setValue(I,"projectionMatrix",b.projectionMatrix),Pe.setValue(I,"viewMatrix",b.matrixWorldInverse);let Pn=Pe.map.cameraPosition;Pn!==void 0&&Pn.setValue(I,St.setFromMatrixPosition(b.matrixWorld)),Jt.logarithmicDepthBuffer&&Pe.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pe.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,Tn=!0,Xo=!0)}if(O.isSkinnedMesh){Pe.setOptional(I,O,"bindMatrix"),Pe.setOptional(I,O,"bindMatrixInverse");let Pn=O.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Pe.setValue(I,"boneTexture",Pn.boneTexture,E))}O.isBatchedMesh&&(Pe.setOptional(I,O,"batchingTexture"),Pe.setValue(I,"batchingTexture",O._matricesTexture,E),Pe.setOptional(I,O,"batchingIdTexture"),Pe.setValue(I,"batchingIdTexture",O._indirectTexture,E),Pe.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Pe.setValue(I,"batchingColorTexture",O._colorsTexture,E));let qo=H.morphAttributes;if((qo.position!==void 0||qo.normal!==void 0||qo.color!==void 0)&&It.update(O,H,Nn),(Tn||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,Pe.setValue(I,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(bi.envMap.value=wt,bi.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(bi.envMapIntensity.value=F.environmentIntensity),Tn&&(Pe.setValue(I,"toneMappingExposure",S.toneMappingExposure),Ct.needsLights&&pd(bi,Xo),ot&&X.fog===!0&&$.refreshFogUniforms(bi,ot),$.refreshMaterialUniforms(bi,X,et,W,p.state.transmissionRenderTarget[b.id]),Os.upload(I,Yh(Ct),bi,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Os.upload(I,Yh(Ct),bi,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pe.setValue(I,"center",O.center),Pe.setValue(I,"modelViewMatrix",O.modelViewMatrix),Pe.setValue(I,"normalMatrix",O.normalMatrix),Pe.setValue(I,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Pn=X.uniformsGroups;for(let Yo=0,gd=Pn.length;Yo<gd;Yo++){let $h=Pn[Yo];U.update($h,Nn),U.bind($h,Nn)}}return Nn}function pd(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function md(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,F,H){_t.get(b.texture).__webglTexture=F,_t.get(b.depthTexture).__webglTexture=H;let X=_t.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=H===void 0,X.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){let H=_t.get(b);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,H=0){C=b,L=F,A=H;let X=!0,O=null,ot=!1,mt=!1;if(b){let wt=_t.get(b);if(wt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(wt.__hasExternalTextures)E.rebindTextures(b,_t.get(b.texture).__webglTexture,_t.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Rt=b.depthTexture;if(wt.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(b.width!==Rt.image.width||b.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let Nt=b.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(mt=!0);let Ft=_t.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?O=Ft[F][H]:O=Ft[F],ot=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?O=_t.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?O=Ft[H]:O=Ft,v.copy(b.viewport),M.copy(b.scissor),B=b.scissorTest}else v.copy(ht).multiplyScalar(et).floor(),M.copy(ut).multiplyScalar(et).floor(),B=kt;if(Tt.bindFramebuffer(I.FRAMEBUFFER,O)&&X&&Tt.drawBuffers(b,O),Tt.viewport(v),Tt.scissor(M),Tt.setScissorTest(B),ot){let wt=_t.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,H)}else if(mt){let wt=_t.get(b.texture),Nt=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.__webglTexture,H||0,Nt)}N=-1},this.readRenderTargetPixels=function(b,F,H,X,O,ot,mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=_t.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){Tt.bindFramebuffer(I.FRAMEBUFFER,bt);try{let wt=b.texture,Nt=wt.format,Ft=wt.type;if(!Jt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-X&&H>=0&&H<=b.height-O&&I.readPixels(F,H,X,O,Vt.convert(Nt),Vt.convert(Ft),ot)}finally{let wt=C!==null?_t.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(I.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(b,F,H,X,O,ot,mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=_t.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){let wt=b.texture,Nt=wt.format,Ft=wt.type;if(!Jt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-X&&H>=0&&H<=b.height-O){Tt.bindFramebuffer(I.FRAMEBUFFER,bt);let Rt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(F,H,X,O,Vt.convert(Nt),Vt.convert(Ft),0);let fe=C!==null?_t.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(I.FRAMEBUFFER,fe);let xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await op(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(Rt),I.deleteSync(xe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,H=0){b.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);let X=Math.pow(2,-H),O=Math.floor(b.image.width*X),ot=Math.floor(b.image.height*X),mt=F!==null?F.x:0,bt=F!==null?F.y:0;E.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,mt,bt,O,ot),Tt.unbindTexture()},this.copyTextureToTexture=function(b,F,H=null,X=null,O=0){b.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],F=arguments[2],O=arguments[3]||0,H=null);let ot,mt,bt,wt,Nt,Ft;H!==null?(ot=H.max.x-H.min.x,mt=H.max.y-H.min.y,bt=H.min.x,wt=H.min.y):(ot=b.image.width,mt=b.image.height,bt=0,wt=0),X!==null?(Nt=X.x,Ft=X.y):(Nt=0,Ft=0);let Rt=Vt.convert(F.format),fe=Vt.convert(F.type);E.setTexture2D(F,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let xe=I.getParameter(I.UNPACK_ROW_LENGTH),Ae=I.getParameter(I.UNPACK_IMAGE_HEIGHT),wn=I.getParameter(I.UNPACK_SKIP_PIXELS),oe=I.getParameter(I.UNPACK_SKIP_ROWS),Ct=I.getParameter(I.UNPACK_SKIP_IMAGES),Xe=b.isCompressedTexture?b.mipmaps[O]:b.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Xe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,wt),b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Nt,Ft,ot,mt,Rt,fe,Xe.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Nt,Ft,Xe.width,Xe.height,Rt,Xe.data):I.texSubImage2D(I.TEXTURE_2D,O,Nt,Ft,ot,mt,Rt,fe,Xe),I.pixelStorei(I.UNPACK_ROW_LENGTH,xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae),I.pixelStorei(I.UNPACK_SKIP_PIXELS,wn),I.pixelStorei(I.UNPACK_SKIP_ROWS,oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct),O===0&&F.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Tt.unbindTexture()},this.copyTextureToTexture3D=function(b,F,H=null,X=null,O=0){b.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,X=arguments[1]||null,b=arguments[2],F=arguments[3],O=arguments[4]||0);let ot,mt,bt,wt,Nt,Ft,Rt,fe,xe,Ae=b.isCompressedTexture?b.mipmaps[O]:b.image;H!==null?(ot=H.max.x-H.min.x,mt=H.max.y-H.min.y,bt=H.max.z-H.min.z,wt=H.min.x,Nt=H.min.y,Ft=H.min.z):(ot=Ae.width,mt=Ae.height,bt=Ae.depth,wt=0,Nt=0,Ft=0),X!==null?(Rt=X.x,fe=X.y,xe=X.z):(Rt=0,fe=0,xe=0);let wn=Vt.convert(F.format),oe=Vt.convert(F.type),Ct;if(F.isData3DTexture)E.setTexture3D(F,0),Ct=I.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)E.setTexture2DArray(F,0),Ct=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Xe=I.getParameter(I.UNPACK_ROW_LENGTH),ce=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Nn=I.getParameter(I.UNPACK_SKIP_PIXELS),xs=I.getParameter(I.UNPACK_SKIP_ROWS),Tn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,wt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ft),b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Ct,O,Rt,fe,xe,ot,mt,bt,wn,oe,Ae.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,O,Rt,fe,xe,ot,mt,bt,wn,Ae.data):I.texSubImage3D(Ct,O,Rt,fe,xe,ot,mt,bt,wn,oe,Ae),I.pixelStorei(I.UNPACK_ROW_LENGTH,Xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nn),I.pixelStorei(I.UNPACK_SKIP_ROWS,xs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tn),O===0&&F.generateMipmaps&&I.generateMipmap(Ct),Tt.unbindTexture()},this.initRenderTarget=function(b){_t.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Tt.unbindTexture()},this.resetState=function(){L=0,A=0,C=null,Tt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===jl?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===lo?"display-p3":"srgb"}},qa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qu=new D,Yu=new ie,Zu=new ie,s_=new D,$u=new Ht,_a=new D,Tc=new xn,Ju=new Ht,Ac=new Tr,Ya=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_a),this.boundingSphere.expandByPoint(_a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(s),t.ray.intersectsSphere(Tc)!==!1&&(Ju.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(Ju),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ac)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Yu.fromBufferAttribute(s.attributes.skinIndex,t),Zu.fromBufferAttribute(s.attributes.skinWeight,t),qu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Zu.getComponent(r);if(a!==0){let o=Yu.getComponent(r);$u.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(s_.copy(qu).applyMatrix4($u),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Er=class extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Za=class extends gn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ee,h=Ee,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ku=new Ht,r_=new Ht,$a=class n{constructor(t=[],e=[]){this.uuid=qs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ht;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:r_;Ku.multiplyMatrices(o,e[r]),Ku.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Za(e,t,t,Ln,kn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Ja=class extends he{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Ht,Qu=new Ht,va=[],ju=new Kn,a_=new Ht,xr=new se,_r=new xn,Vn=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ja(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,a_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),ju.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),_r.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Qu.multiplyMatrices(i,Ls),xr.matrixWorld=Qu,xr.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let l=va[a];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,$l,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Il=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ka=new D,Qa=new D,tf=new Ht,vr=new Tr,ya=new xn,Ec=new D,ef=new D,Ll=class extends ve{constructor(t=new Ve,e=new Il){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ka.fromBufferAttribute(e,s-1),Qa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ka.distanceTo(Qa);t.setAttribute("lineDistance",new Ze(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;tf.copy(s).invert(),vr.copy(t.ray).applyMatrix4(tf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){let m=h.getX(x),T=h.getX(x+1),S=Ma(this,t,vr,l,m,T);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(f),m=Ma(this,t,vr,l,x,p);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){let m=Ma(this,t,vr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Ma(this,t,vr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ma(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ka.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ka,Qa,Ec,ef)>i)return;Ec.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ec);if(!(l<t.near||l>t.far))return{distance:l,point:ef.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var nf=new D,sf=new D,ja=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)nf.fromBufferAttribute(e,s),sf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+nf.distanceTo(sf);t.setAttribute("lineDistance",new Ze(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jn=class extends gn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rr=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=i/2,m=0;T(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function T(){let w=new D,L=new D,A=0,C=(e-t)/i;for(let N=0;N<=r;N++){let J=[],v=N/r,M=v*(e-t)+t;for(let B=0;B<=s;B++){let V=B/s,q=V*l+o,K=Math.sin(q),W=Math.cos(q);L.x=M*K,L.y=-v*i+p,L.z=M*W,u.push(L.x,L.y,L.z),w.set(K,C,W).normalize(),d.push(w.x,w.y,w.z),f.push(V,1-v),J.push(g++)}x.push(J)}for(let N=0;N<s;N++)for(let J=0;J<r;J++){let v=x[J][N],M=x[J+1][N],B=x[J+1][N+1],V=x[J][N+1];t>0&&(h.push(v,M,V),A+=3),e>0&&(h.push(M,B,V),A+=3)}c.addGroup(m,A,0),m+=A}function S(w){let L=g,A=new jt,C=new D,N=0,J=w===!0?t:e,v=w===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;let M=g;for(let B=0;B<=s;B++){let q=B/s*l+o,K=Math.cos(q),W=Math.sin(q);C.x=J*W,C.y=p*v,C.z=J*K,u.push(C.x,C.y,C.z),d.push(0,v,0),A.x=K*.5+.5,A.y=W*.5*v+.5,f.push(A.x,A.y),g++}for(let B=0;B<s;B++){let V=L+B,q=M+B;w===!0?h.push(q,q+1,V):h.push(q+1,q,V),N+=3}c.addGroup(m,N,w===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var to=class n extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let T=[],S=m/i,w=0;m===0&&a===0?w=.5/e:m===i&&l===Math.PI&&(w=-.5/e);for(let L=0;L<=e;L++){let A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(A+w,1-S),T.push(c++)}h.push(T)}for(let m=0;m<i;m++)for(let T=0;T<e;T++){let S=h[m][T+1],w=h[m][T],L=h[m+1][T],A=h[m+1][T+1];(m!==0||a>0)&&f.push(S,w,A),(m!==i-1||l<Math.PI)&&f.push(w,L,A)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var eo=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_f,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ba(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function o_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=t,o=2*e-i;break;case nu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eu:a=t,l=2*i-e;break;case nu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,T=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*x+.5*g,w=f*p-f*x;for(let L=0;L!==o;++L)r[L]=m*a[h+L]+T*a[c+L]+S*a[l+L]+w*a[u+L];return r}},Ul=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Nl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ba(e,this.TimeBufferType),this.values=ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ba(t.times,Array),values:ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&o_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=pl;var as=class extends Hn{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ca;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Hn{};Fl.prototype.ValueTypeName="color";var Ol=class extends Hn{};Ol.prototype.ValueTypeName="number";var Bl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends Hn{InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Hn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ca;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Hn{};zl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},c_=new kl,Vl=class{constructor(t){this.manager=t!==void 0?t:c_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Rc=new Ht,rf=new D,af=new D,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hl=class extends so{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=Ua*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ro=class extends io{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},of=new Ht,yr=new D,Cc=new D,Gl=class extends so{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(yr),Cc.copy(i.position),Cc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Cc),i.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),of.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},ao=class extends io{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var nh="\\[\\]\\.:\\/",l_=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",h_="[^"+nh.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",ih),f_=/(WCOD+)?/.source.replace("WCOD",h_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),m_=new RegExp("^"+u_+f_+d_+p_+"$"),g_=["material","materials","bones","map"],Wl=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(t){let e=m_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Wl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var rt=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),en=n=>n[Math.floor(Math.random()*n.length)],ge=(n,t,e)=>n<t?t:n>e?e:n,Ue=(n,t,e)=>n+(t-n)*e,Te=(n,t,e)=>{let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};var fo=new Float32Array(256);for(let n=0;n<256;n++){let t=n/255;fo[n]=t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}var sh=[],rh=[[-7.5,-3.5],[-1.6,1.6],[3.5,7.5]],x_=3;function _n(n,t,e,i,s,r){let a=new Bt(i);sh.push({x:n,y:t,z:e,r:a.r*s,g:a.g*s,b:a.b*s,range:r})}function Pr(n,t,e,i,s,r,a,o=0){let l=e>0&&Math.abs(n)<11.2,c=.6+.4*s,h=(l?.05:.026)*c,u=(l?.064:.04)*c,d=(l?.07:.085)*c;for(let f=0;f<sh.length;f++){let g=sh[f],x=g.x-n,p=g.y-t,m=g.z-e,T=x*x+p*p+m*m;if(T>g.range*g.range)continue;if(g.z*e<0){let N=e/(e-g.z),J=n+x*N;if(t+p*N>x_)continue;let M=!1;for(let B of rh)J>B[0]&&J<B[1]&&(M=!0);if(!M)continue}let S=Math.sqrt(T)+1e-4,w=(i*x+s*p+r*m)/S,L=(w+.22)/1.22;if(L<=0)continue;let A=1-S/g.range,C=L*A*A;h+=g.r*C,u+=g.g*C,d+=g.b*C}return a[o]=h,a[o+1]=u,a[o+2]=d,a}var xi=class{constructor(t=4096){this.n=0,this.q=0,this.cap=t,this.p=new Float32Array(t*3),this.nr=new Int8Array(t*4),this.c=new Uint16Array(t*4),this.l=new Uint16Array(t*4),this.k=new Uint8Array(t*4),this.ix=new Uint32Array(t*1.5),this.parts=[]}grow(){this.cap*=2;for(let t of["p","nr","c","l","k","ix"]){let e=new this[t].constructor(this[t].length*2);e.set(this[t]),this[t]=e}}geometry(t){let e=new Ve,i=this.n;if(e.setAttribute("position",new he(this.p.slice(0,i*3),3)),e.setAttribute("normal",new he(this.nr.slice(0,i*4),4,!0)),e.setAttribute("color",new he(this.c.slice(0,i*4),4,!0)),e.setAttribute("aL",new he(this.l.slice(0,i*4),4,!0)),t){e.setAttribute("skinIndex",new he(this.k.slice(0,i*4),4));let s=new Uint8Array(i*4);for(let r=0;r<i;r++)s[r*4]=255;e.setAttribute("skinWeight",new he(s,4,!0))}return e.setIndex(new he(this.ix.slice(0,this.q*6),1)),e.computeBoundingSphere(),e}},__=[.42,.62,.82,1],v_=[0,0,0],Et=(n,t)=>n|t<<24,Pt=class{constructor(t,e,i){this.w=t,this.h=e,this.d=i,this.a=new Int32Array(t*e*i).fill(-1)}i(t,e,i){return t+this.w*(e+this.h*i)}has(t,e,i){return t>=0&&e>=0&&i>=0&&t<this.w&&e<this.h&&i<this.d&&this.a[this.i(t,e,i)]>=0}set(t,e,i,s){return t|=0,e|=0,i|=0,t>=0&&e>=0&&i>=0&&t<this.w&&e<this.h&&i<this.d&&(this.a[this.i(t,e,i)]=s),this}box(t,e,i,s,r,a,o){let l=typeof o=="function";for(let c=i;c<i+a;c++)for(let h=e;h<e+r;h++)for(let u=t;u<t+s;u++){let d=l?o(u,h,c):o;d!==void 0&&this.set(u,h,c,d)}return this}cut(t,e,i,s,r,a){return this.box(t,e,i,s,r,a,-1)}cyl(t,e,i,s,r,a,o){let l=typeof o=="function",c=Math.ceil(r);for(let h=0;h<a;h++)for(let u=-c;u<=c;u++)for(let d=-c;d<=c;d++)if(u*u+d*d<=r*r+.3){let f=t===1?[e+u,i+h,s+d]:t===2?[e+u,i+d,s+h]:[e+h,i+u,s+d];this.set(f[0],f[1],f[2],l?o(...f):o)}return this}ball(t,e,i,s,r,a,o){let l=typeof o=="function";for(let c=Math.floor(i-a);c<=i+a;c++)for(let h=Math.floor(e-r);h<=e+r;h++)for(let u=Math.floor(t-s);u<=t+s;u++){let d=(u-t)/s,f=(h-e)/r,g=(c-i)/a;d*d+f*f+g*g<=1&&this.set(u,h,c,l?o(u,h,c):o)}return this}emit(t,e,i=[0,0,0],{x:s=0,y:r=0,z:a=0,ry:o=0,part:l=0,bake:c=!1,jit:h=.2,skip:u=null}={}){let{w:d,h:f,d:g,a:x}=this,p=[d,f,g],m=Math.cos(o),T=Math.sin(o),S=t.q,w=[0,0,0],L=[0,0,0],A=[0,0,0],C=[0,0,0,0];for(let N=0;N<g;N++)for(let J=0;J<f;J++)for(let v=0;v<d;v++){let M=x[v+d*(J+f*N)];if(M<0)continue;let B=1-h*.55+Te(v,J,N)*h,V=fo[M>>16&255]*B,q=fo[M>>8&255]*B,K=fo[M&255]*B,W=M>>24&127;for(let et=0;et<6;et++){let k=et>>1,lt=et&1?-1:1;if(w[0]=v,w[1]=J,w[2]=N,w[k]+=lt,this.has(w[0],w[1],w[2])||u&&u(et))continue;let ht=(k+1)%3,ut=(k+2)%3;t.n+4>t.cap&&t.grow(),L[0]=L[1]=L[2]=0,L[k]=lt;let kt=L[0]*m+L[2]*T,Xt=-L[0]*T+L[2]*m,G=null;if(c){let St=(v+.5-i[0]+L[0]*.5)*e,Mt=(J+.5-i[1]+L[1]*.5)*e,Lt=(N+.5-i[2]+L[2]*.5)*e;G=Pr(s+St*m+Lt*T+kt*.03,r+Mt+L[1]*.03,a-St*T+Lt*m+Xt*.03,kt,L[1],Xt,v_)}let j=t.n;for(let St=0;St<4;St++){let Mt=St===1||St===2?1:0,Lt=St>1?1:0;if(lt<0){let E=Mt;Mt=Lt,Lt=E}A[0]=w[0],A[1]=w[1],A[2]=w[2],A[ht]+=Mt*2-1;let $t=this.has(A[0],A[1],A[2])?1:0;A[ut]+=Lt*2-1;let qt=this.has(A[0],A[1],A[2])?1:0;A[ht]=w[ht];let I=this.has(A[0],A[1],A[2])?1:0,We=C[St]=$t&&I?0:3-$t-I-qt,zt=W?1:__[We];A[0]=v,A[1]=J,A[2]=N,A[k]+=lt>0?1:0,A[ht]+=Mt,A[ut]+=Lt;let Jt=(A[0]-i[0])*e,Tt=(A[1]-i[1])*e,re=(A[2]-i[2])*e,_t=t.n++;if(t.p[_t*3]=s+Jt*m+re*T,t.p[_t*3+1]=r+Tt,t.p[_t*3+2]=a-Jt*T+re*m,t.nr[_t*4]=kt*127,t.nr[_t*4+1]=L[1]*127,t.nr[_t*4+2]=Xt*127,t.c[_t*4]=Math.min(1,V*zt)*65535,t.c[_t*4+1]=Math.min(1,q*zt)*65535,t.c[_t*4+2]=Math.min(1,K*zt)*65535,t.c[_t*4+3]=65535,G)for(let E=0;E<3;E++)t.l[_t*4+E]=Math.min(1,G[E]/8)*65535;t.l[_t*4+3]=Math.min(1,W/16)*65535,t.k[_t*4]=l}let st=t.q++*6,at=t.ix;C[0]+C[2]>=C[1]+C[3]?(at[st]=j,at[st+1]=j+1,at[st+2]=j+2,at[st+3]=j,at[st+4]=j+2,at[st+5]=j+3):(at[st]=j+1,at[st+1]=j+2,at[st+2]=j+3,at[st+3]=j+1,at[st+4]=j+3,at[st+5]=j)}}return t.parts[l]={start:S*6,count:(t.q-S)*6,min:new D(-i[0]*e,-i[1]*e,-i[2]*e),max:new D((d-i[0])*e,(f-i[1])*e,(g-i[2])*e)},t}},ei=(n,t,e,i)=>n.emit(new xi,t,e,i).geometry(),an={uFlash:{value:0},uMood:{value:new Bt(1,1,1)},uT:{value:0},uRim:{value:new Bt(.045,.075,.11)}},Oi=()=>{let n=[];for(let t=0;t<6;t++)n.push(new D(.1,.1,.1));return n},uo=[0,0,0],y_=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function _i(n,t,e,i,s=1){for(let r=0;r<6;r++){let a=y_[r];Pr(t,e,i,a[0],a[1],a[2],uo);let o=n[r];o.x+=(uo[0]-o.x)*s,o.y+=(uo[1]-o.y)*s,o.z+=(uo[2]-o.z)*s}}function vn({kind:n="static",vox:t=!0,holes:e=!1,gloss:i=null,map:s=null,cube:r=null,rim:a=0,scale:o=.036}={}){let l=new eo({vertexColors:!0,map:s});e&&(l.side=pn);let c=l.userData.u={uFlash:an.uFlash,uMood:an.uMood,uT:an.uT,uRim:an.uRim,uHit:{value:0},uCube:{value:r||Oi()}};e&&(c.uHole={value:Array.from({length:8},()=>new ie(0,0,0,0))},c.uHP={value:new Float32Array(8).fill(-1)},c.uS={value:o}),i&&(c.uRP={value:i.p},c.uRC={value:i.c},c.uWet={value:i.wet});let h=i?i.p.length:0;return l.onBeforeCompile=u=>{Object.assign(u.uniforms,c),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aL;varying vec3 vB;varying float vG;varying vec2 vC;uniform float uFlash;uniform vec3 uMood;
${n==="dyn"?"uniform vec3 uCube[6];":""}
${e?"varying vec3 vLoc;varying float vPart;":""}
${i?"varying vec3 vW;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{int ci=gl_VertexID&3;vC=vec2((ci==1||ci==2)?1.:0.,ci>1?1.:0.);
vec4 wp=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;wn=mat3(instanceMatrix)*wn;
#endif
wp=modelMatrix*wp;wn=normalize(mat3(modelMatrix)*wn);
${n==="dyn"?"vec3 n2=wn*wn;vB=n2.x*(wn.x>0.?uCube[0]:uCube[1])+n2.y*(wn.y>0.?uCube[2]:uCube[3])+n2.z*(wn.z>0.?uCube[4]:uCube[5]);":"vB=aL.rgb*8.;"}
vB*=uMood;if(wp.z<.0)vB+=uFlash*vec3(.55,.7,1.)*(.35+.65*max(0.,wn.y));
vG=aL.a*16.;
${e?"vLoc=position-normal.xyz*.004;vPart=skinIndex.x;":""}${i?"vW=wp.xyz;":""}}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;varying float vG;varying vec2 vC;uniform float uHit;uniform vec3 uRim;uniform float uT;
${e?"varying vec3 vLoc;varying float vPart;uniform vec4 uHole[8];uniform float uHP[8];uniform float uS;":""}
${i?`varying vec3 vW;uniform vec3 uRP[${h}];uniform vec3 uRC[${h}];uniform float uWet;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}`:""}`).replace("#include <color_fragment>",`#include <color_fragment>
float gg=vG;
${e?`{vec3 q=(floor(vLoc/uS)+.5)*uS;float rag=fract(sin(dot(q,vec3(91.7,37.3,57.1)))*4375.5);float near=9.;
if(uHP[0]>-.5)for(int i=0;i<8;i++){if(abs(uHP[i]-vPart)<.1){float r=uHole[i].w;float d=length(q-uHole[i].xyz)-r*(.75+.5*rag);if(d<0.)discard;near=min(near,d);}}
if(!gl_FrontFacing){diffuseColor.rgb=mix(vec3(.16,.012,.01),vec3(.42,.04,.03),rag);gg=.12;}
else if(near<uS*1.6){diffuseColor.rgb=mix(vec3(.22,.015,.012),vec3(.45,.05,.03),rag);gg=0.;}}`:""}
${t?"{vec2 e=abs(vC-.5)*2.;float m=max(e.x,e.y),w=fwidth(m);diffuseColor.rgb*=1.-.42*smoothstep(.80-w,.86+w,m)*clamp(1.25-w*2.2,0.,1.);}":""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(vB+gg);
${n==="dyn"?`{vec3 V=normalize(vViewPosition);float f=pow(1.-clamp(abs(dot(normal,V)),0.,1.),3.);totalEmissiveRadiance+=uRim*f*${a.toFixed(2)}+vec3(1.,.25,.15)*uHit*(.25+f);}`:""}
${i?`{vec3 V=normalize(vW-cameraPosition);float n=vn(vW.xz*.55)*.65+vn(vW.xz*1.7)*.35;float pud=smoothstep(.42,.62,n)*uWet+.10+.12*uWet;
vec3 N=normalize(vec3((vn(vW.xz*9.+uT*.6)-.5)*.05,1.,(vn(vW.zx*9.-uT*.5)-.5)*.05));vec3 R=reflect(V,N);float fr=.25+.75*pow(1.-max(0.,-V.y),2.5);vec3 a=vec3(0.);
for(int i=0;i<${h};i++){vec3 L=uRP[i]-vW;float t=max(dot(L,R),0.);vec3 dd=L-R*t;dd.y*=.38;float k=dot(dd,dd)/(.10+t*t*.004);a+=uRC[i]/(1.+k*k*3.5);}
totalEmissiveRadiance+=a*pud*fr;}`:""}`)},l.customProgramCacheKey=()=>[n,t,e,h,a,!!s].join(),l}function vi(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d");e(r,n,t);let a=new jn(s);return a.colorSpace=ke,a.magFilter=Ee,a.minFilter=zn,a.anisotropy=4,a.wrapS=a.wrapT=Sr,a}function Rf(n,t,e,i,s,r,a,o){let l=(i+1)*(s+1),c=new Float32Array(l*3),h=new Float32Array(l*2),u=new Uint16Array(l*4),d=new Uint16Array(l*4).fill(65535),f=new Int8Array(l*4),g=[],x=new D().crossVectors(new D(...t),new D(...e)).normalize(),p=0,m=[0,0,0];for(let w=0;w<=s;w++)for(let L=0;L<=i;L++,p++){let A=L/i,C=w/s,N=n[0]+t[0]*A+e[0]*C,J=n[1]+t[1]*A+e[1]*C,v=n[2]+t[2]*A+e[2]*C;c.set([N,J,v],p*3),h.set([A*r,C*a],p*2),Pr(N+x.x*.06,J+x.y*.06,v+x.z*.06,x.x,x.y,x.z,m);for(let M=0;M<3;M++)u[p*4+M]=Math.min(1,m[M]/8)*65535;if(f.set([x.x*127,x.y*127,x.z*127,0],p*4),L<i&&w<s){let M=p,B=i+1;g.push(M,M+1,M+B+1,M,M+B+1,M+B)}}let T=new Ve;T.setAttribute("position",new he(c,3)),T.setAttribute("uv",new he(h,2)),T.setAttribute("normal",new he(f,4,!0)),T.setAttribute("color",new he(d,4,!0)),T.setAttribute("aL",new he(u,4,!0)),T.setIndex(g);let S=new se(T,o);return S.matrixAutoUpdate=!1,S}var po=class{constructor(t,e){this.r=t;let i={type:cs,minFilter:mn,magFilter:mn,depthBuffer:!1,generateMipmaps:!1};this.main=new sn(4,4,{...i,depthBuffer:!0,samples:e}),this.a=new sn(4,4,i),this.b=new sn(4,4,i),this.c=new sn(4,4,i),this.d=new sn(4,4,i),this.cam=new Ar(-1,1,1,-1,0,1),this.sc=new Ws;let s=new Ve;s.setAttribute("position",new he(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.q=new se(s),this.q.frustumCulled=!1,this.sc.add(this.q);let r="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",a=(o,l)=>new tn({vertexShader:r,fragmentShader:"varying vec2 v;"+o,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=a("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.);vec3 s=min(texture2D(t,v+o*p).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(.65,1.7,l)/(1.+l*.12);}gl_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new jt}}),this.blur=a("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+p*1.385).rgb+texture2D(t,v-p*1.385).rgb)*.316;c+=(texture2D(t,v+p*3.23).rgb+texture2D(t,v-p*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},p:{value:new jt}}),this.fin=a(`uniform sampler2D t,b1,b2;uniform float uT,dmg,rush,ab,fade;uniform vec2 px;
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
gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},uT:{value:0},dmg:{value:0},rush:{value:0},ab:{value:0},fade:{value:1},px:{value:new jt}})}size(t,e){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),t===this.w&&e===this.h)return;this.w=t,this.h=e,this.main.setSize(t,e),this.fin.uniforms.px.value.set(1/t,1/e);let i=(s,r)=>s.setSize(Math.max(2,t/r|0),Math.max(2,e/r|0));i(this.a,4),i(this.b,4),i(this.c,10),i(this.d,10)}pass(t,e,i,s,r){this.q.material=t,t.uniforms.t.value=e.texture,s!==void 0&&t.uniforms.p.value.set(s,r),this.r.setRenderTarget(i),this.r.render(this.sc,this.cam)}render(t,e){let i=this.r;i.setRenderTarget(this.main),i.render(t,e);let{a:s,b:r,c:a,d:o}=this,l=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,this.pass(this.bright,this.main,s,1/this.w,1/this.h),this.pass(this.blur,s,r,1/s.width,0),this.pass(this.blur,r,s,0,1/s.height),this.pass(this.blur,s,o,1/a.width,0),this.pass(this.blur,o,a,0,1/a.height),this.pass(this.blur,a,o,2/a.width,0),this.pass(this.blur,o,a,0,2/a.height),this.fin.uniforms.b1.value=s.texture,this.fin.uniforms.b2.value=a.texture,this.pass(this.fin,this.main,null),i.shadowMap.autoUpdate=l}};var mo=[],Ne=(n,t,e,i,s,r=0)=>mo.push({x0:n,y0:r,z0:t,x1:e,y1:s,z1:i}),$s={x:0,z:12.6},Ir={x0:-15.5,x1:15.5,z0:-22,z1:14.4};function M_(){for(let n of[-5.5,5.5])for(let t of[4,10])_n(n,3.9,t,t===4&&n>0?10475688:13959136,t===4&&n>0?.55:1.25,9.5);for(let n of[-6.8,6.8])_n(n,1.7,12.9,4643071,1.5,6.5);_n(0,2.4,11,16727450,1.5,6.5),_n(0,1.2,10.9,4259792,.7,4.5),_n(10.3,3.3,1.2,16719888,1.4,5.5),_n(-9.4,2,7,16752704,1.3,4.5),_n(0,4.3,-1.6,16722456,1.25,8.5);for(let n of[-4.6,4.6])_n(n,4.6,-10,13625599,2.1,10.5);_n(13,6.4,-15.5,16756768,2.4,11),_n(-13.5,5.4,-19,16747056,2,10),_n(-10.2,1.6,-15.6,16738832,2.6,8),_n(-9.6,1.3,-1.9,3837183,1.6,5),_n(9.6,1.3,-1.9,4915120,1.2,4.5)}var Wn=(n,t)=>(e,i,s)=>Te(e>>1,i>>1,s>>1)<t?n[1]:n[0],lh=[13123628,14722092,4165464,3108784,12103834,9060239,14182956,4237472];function b_(n){let t=new Pt(44,29,12);t.box(0,0,0,44,2,12,2764852),t.box(0,0,5,44,29,2,3818056),t.box(0,0,0,1,29,12,3291712).box(43,0,0,1,29,12,3291712);for(let e=0;e<4;e++){let i=2+e*7;t.box(1,i,0,42,1,12,5002844),t.box(1,i,0,42,1,1,12099648).box(1,i,11,42,1,1,12099648);for(let s of[0,1]){let r=2;for(;r<40;){let a=Te(r,e*7+s,n),o=2+(a*3|0),l=3+(Te(e,r,n+s)*3|0),c=lh[Te(n+s,r,e)*8|0];if(a>.2&&r+o<43){let h=s?7:2;t.box(r,i+1,h,o,l,3,c),t.box(r,i+2,s?9:2,o,1,1,15261896),a>.8&&t.box(r,i+1+l,h+1,1,1,1,2105376)}r+=o+1}}}return t}function S_(n){let t=new Pt(22,33,11);t.box(0,0,0,22,33,11,2107436),t.cut(2,4,0,18,24,8),t.box(2,4,8,18,24,1,Et(10149864,2)),t.box(0,29,0,22,3,1,Et(3127520,2));for(let e=0;e<4;e++){let i=4+e*6;t.box(2,i,1,18,1,7,9414828);for(let s=3;s<19;s+=2){let r=Te(s,e,n);if(r>.15){let a=lh[r*977%8|0];t.box(s,i+1,3,1,3,2,a),t.set(s,i+4,3,15263968),t.box(s,i+1,6,1,3,1,a)}}}return t.box(10,4,0,1,24,1,3818570),t.box(8,12,0,1,6,1,12634312),t.box(12,12,0,1,6,1,12634312),t}function w_(){let n=new Pt(40,42,17),t=Wn([11020832,9183256],.25);n.box(0,0,2,40,42,15,t),n.box(0,0,1,40,3,16,2304042),n.box(1,38,0,38,4,17,14735544),n.box(2,14,1,36,15,2,1843748),n.cut(3,15,0,34,13,3);let e=[16722538,2482431,16756768,5308256];for(let i=0;i<4;i++){let s=6+i*9;n.box(s-2,30,1,6,7,3,Et(e[i],2)),n.box(s-3,29,1,8,1,3,13158592),n.box(s-3,37,1,8,1,3,13158592),n.box(s,25,2,2,4,2,12634312),n.box(s,18,2,2,7,1,Et(e[i],3)),n.box(s-1,15,1,4,4,3,15261904),n.box(s-1,16,1,4,1,3,12591136)}return n.box(2,13,0,36,1,4,10134692),n.box(5,5,1,30,6,1,14200880),n.box(6,6,1,28,4,1,8001554),n.box(0,3,2,1,39,1,Et(16724e3,2)).box(39,3,2,1,39,1,Et(16724e3,2)),n}function T_(){let n=new Pt(17,17,72);return n.box(0,0,0,17,15,72,Wn([8006176,6561818],.3)),n.box(0,3,0,17,2,72,13154440),n.box(0,14,0,17,2,72,11051144),n.box(4,16,8,9,1,10,3160124),n}function A_(){let n=new Pt(12,12,11);return n.box(0,0,0,12,4,11,3817540),n.box(1,4,5,10,7,3,5265500),n.box(2,6,4,8,4,1,Et(5308288,2)),n.box(1,4,0,8,1,4,11579552),n}function E_(){let n=new Pt(22,13,13);n.box(0,0,0,22,4,13,9213076),n.box(0,4,0,1,8,13,7370872).box(21,4,0,1,8,13,7370872).box(0,12,0,22,1,13,12593184),n.box(1,11,2,20,1,9,Et(16752688,3));for(let t=2;t<12;t+=3)n.box(2,5,t,18,2,2,10111528);return n}function R_(){let n=new Pt(20,40,13);return n.box(0,0,0,20,3,13,5265498),n.box(2,3,1,16,34,11,Wn([11545632,9708056],.3)),n.box(1,35,0,18,5,13,14209200),n.box(4,23,0,12,9,2,1316890),n.box(5,28,0,10,3,1,Et(16728112,3)),n.box(5,24,0,6,2,1,Et(5308320,2)),n.box(4,9,0,12,11,1,13682856),n.box(6,12,0,8,5,1,11545632),n.box(18,14,4,2,12,5,2106920),n.box(19,10,5,1,14,2,1053716),n.box(4,23,11,12,9,2,1316890),n.box(5,28,12,10,3,1,Et(16728112,3)),n}function ah(n,t){let e=new Pt(58,20,24),i=Wn(t?[2893346,4860956]:[n,n>>1&8355711],t?.4:.12);e.box(0,5,1,58,7,22,i),e.box(2,4,2,54,1,20,1580062),e.box(14,12,2,30,7,20,i);let s=t?-1:2109496;e.box(16,13,1,12,5,1,-1).box(12,12,3,2,4,18,i);for(let r of[2,21])e.box(16,13,r,12,5,1,s),e.box(30,13,r,11,5,1,s);e.box(14,13,4,1,5,16,s).box(43,13,4,1,5,16,s),t&&e.cut(17,13,4,25,5,16);for(let r of[6,42])for(let a of[0,20])e.box(r,0,a,10,9,4,1184790),e.cut(r,0,a,2,2,4).cut(r+8,0,a,2,2,4).cut(r,7,a,2,2,4).cut(r+8,7,a,2,2,4),e.box(r+3,3,a?23:0,4,3,1,9080976);if(!t)e.box(0,8,3,1,3,5,Et(16769184,4)).box(0,8,16,1,3,5,Et(16769184,4)),e.box(57,8,3,1,3,4,Et(16719888,3)).box(57,8,17,1,3,4,Et(16719888,3));else for(let r=0;r<26;r++)e.box(16+Te(r,1,2)*24|0,12,4+Te(r,3,1)*14|0,2,1+Te(r,5,9)*3|0,2,Et(en([16734736,16752672,16723976]),7));return e.box(0,5,2,1,2,20,10528936).box(57,5,2,1,2,20,10528936),e}function Cf(n,t){let e=new Pt(20,34,14);e.box(0,0,0,20,34,14,n),e.box(2,12,0,12,19,1,Et(t,2));for(let i=0;i<4;i++)for(let s=0;s<4;s++)e.box(3+s*3,13+i*4+(i>0,0),0,2,3,1,Et(lh[(s*3+i*5)%8],1));return e.box(15,16,0,3,8,1,1580062),e.box(2,4,0,12,5,1,1053204),e}function oh(){let n=new Pt(12,17,12);return n.cyl(1,6,0,6,5,14,Wn([3952712,2898998],.3)),n.cyl(1,6,14,6,5.4,2,2107434),n.box(4,16,4,4,1,3,12101776),n}function ch(n){let t=new Pt(14,12,14);t.box(0,0,0,14,12,14,Wn([n,n>>1&8355711],.1));for(let e of[0,5,11])t.box(0,e,0,14,1,14,5913632);return t.cut(1,11,1,12,1,12),t}function C_(n){let t=new Pt(26,40,26),e=[[13,0,13,0,1,0,34,2.2]];for(;e.length;){let[i,s,r,a,o,l,c,h]=e.pop();for(let u=0;u<c;u++)t.ball(i,s,r,Math.max(.6,h),.8,Math.max(.6,h),1841692),i+=a,s+=o,r+=l,h*=.97,c>7&&u>8&&Te(u,n,c)>.72&&e.push([i,s,r,(Te(u,n,1)-.5)*1.6,.5+Te(u,2,n)*.4,(Te(n,u,3)-.5)*1.6,c*.45|0,h*.6])}return t}function Pf(){let n=new Pt(13,14,13);for(let t=0;t<3;t++)n.cyl(1,6,t*5,6,6,4,1447962),n.cyl(1,6,t*5,6,2.5,4,-1);return n}function P_(){let n=new Pt(20,14,20);return n.box(0,12,0,20,2,20,11576456),n.box(9,0,9,2,12,2,6975600),n.box(5,0,5,10,1,10,5264984),n.box(4,14,5,5,1,7,10496032),n.box(12,14,9,3,4,3,14209208),n}function If(){let n=new Pt(22,15,9);return n.box(0,0,0,22,6,9,Wn([9054240,7347736],.3)),n.box(0,6,6,22,9,3,Wn([9054240,7347736],.3)),n.box(0,13,6,22,1,3,13154440),n}function I_(n,t,e,i,{size:s=22,font:r='900 {s}px "Arial Black",Impact,sans-serif',bg:a=null,power:o=2.4,border:l=!0,sub:c=null}={}){let u=Math.round(48*e/i),d=document.createElement("canvas");d.width=u,d.height=48;let f=d.getContext("2d");a&&(f.fillStyle=a,f.fillRect(0,0,u,48)),f.fillStyle=f.strokeStyle=t,f.textAlign="center",f.textBaseline="middle";let g=s;for(f.font=r.replace("{s}",g);f.measureText(n).width>u-10&&g>7;)g--,f.font=r.replace("{s}",g);f.fillText(n,u/2,c?48*.4:48/2+1),c&&(f.font="bold 10px monospace",f.fillText(c,u/2,48*.78,u-8)),l&&(f.lineWidth=2,f.strokeRect(2,2,u-4,44));let x=f.getImageData(0,0,u,48);for(let S=3;S<x.data.length;S+=4)x.data[S]=x.data[S]>110?255:0;f.putImageData(x,0,0);let p=new jn(d);p.colorSpace=ke,p.magFilter=Ee,p.minFilter=zn,p.anisotropy=4;let m=new rn({map:p,alphaTest:a?0:.4,side:pn});return m.color.setScalar(o),new se(new Dn(e,i),m)}function Lf(n,t){M_();let e=[new xi(15e4),new xi(15e4),new xi(6e4)],i=(R,P,Y,$,it,At=0,nt)=>R.emit(e[it>0?0:Math.abs(Y)>14.5||it<-22?2:1],P,nt||[R.w/2,0,R.d/2],{x:Y,y:$,z:it,ry:At,bake:!0,skip:$<=.01?dt=>dt===3:null}),s=(R,P,Y,$,it,At)=>{for(let nt=0;nt<$;nt++)R.fillStyle=en([it,At]),R.fillRect(rt(P)|0,rt(Y)|0,1+rt(3)|0,1+rt(2)|0)},r=vi(128,128,(R,P,Y)=>{for(let $=0;$<4;$++)for(let it=0;it<4;it++)R.fillStyle=(it+$)%2?"#3a4640":"#a39e84",R.fillRect(it*32,$*32,32,32),R.fillStyle="#0004",R.fillRect(it*32,$*32,32,1),R.fillRect(it*32,$*32,1,32);s(R,P,Y,900,"#0003","#fff1");for(let $=0;$<5;$++){R.fillStyle="#3a100a55";let it=rt(P),At=rt(Y);for(let nt=0;nt<30;nt++)R.fillRect(it+rt(-9,9)|0,At+rt(-7,7)|0,3,2)}}),a=vi(128,128,(R,P,Y)=>{R.fillStyle="#34383e",R.fillRect(0,0,P,Y),s(R,P,Y,3200,"#1c2026","#4b5058");for(let $=0;$<4;$++){let it=rt(P),At=rt(Y);R.fillStyle="#14171a";for(let nt=0;nt<60;nt++)R.fillRect(it|0,At|0,2,1),it+=rt(-1.5,2),At+=rt(-1,1.4)}}),o=vi(64,64,(R,P,Y)=>{R.fillStyle="#7c7a70",R.fillRect(0,0,P,Y),s(R,P,Y,700,"#66645c","#8c897e"),R.fillStyle="#4a4943",R.fillRect(0,0,P,1),R.fillRect(0,0,1,Y)}),l=vi(128,128,(R,P,Y)=>{R.fillStyle="#6d7a68",R.fillRect(0,0,P,Y);for(let $=0;$<16;$++)for(let it=0;it<8;it++){let At=rt(-9,9);R.fillStyle=`rgb(${104+At},${118+At},${98+At})`,R.fillRect(it*16+$%2*8,$*8,15,7)}R.fillStyle="#7a251d",R.fillRect(0,88,P,10),R.fillStyle="#c9b98a",R.fillRect(0,86,P,2),s(R,P,Y,500,"#2a302855","#0004");for(let $=0;$<9;$++)R.fillStyle="#1e160f44",R.fillRect(rt(P)|0,rt(60)|0,2,rt(20,60)|0)}),c=vi(64,64,(R,P,Y)=>{R.fillStyle="#565e58",R.fillRect(0,0,P,Y),s(R,P,Y,400,"#48504a","#646c66"),R.fillStyle="#2c322e";for(let $ of[0,32])R.fillRect($,0,2,Y),R.fillRect(0,$,P,2);R.fillStyle="#3a2c1c88",R.fillRect(36,8,16,14)}),h=vi(64,64,(R,P,Y)=>{R.fillStyle="#2c2624",R.fillRect(0,0,P,Y);for(let $=0;$<8;$++)for(let it=0;it<5;it++){let At=rt(-14,14);R.fillStyle=`rgb(${112+At},${74+At},${62+At})`,R.fillRect(it*16-$%2*8,$*8,15,7)}}),u=vi(64,64,(R,P,Y)=>{R.fillStyle="#aeb0a8",R.fillRect(0,0,P,Y),s(R,P,Y,260,"#9a9c94","#82847c"),R.fillStyle="#7c7e78",R.fillRect(0,0,P,1),R.fillRect(0,0,1,Y)}),d=(...R)=>new D(...R),f=(R,P)=>{let Y=new Bt(R);return d(Y.r*P,Y.g*P,Y.b*P)},g={wet:.35,p:[d(-5.5,4,4),d(5.5,4,10),d(-5.5,4,10),d(0,2.8,12),d(-7,1.6,13.4),d(7,1.6,13.4),d(10.6,3.3,1)],c:[f(13959136,.9),f(13959136,.9),f(13959136,.9),f(16727450,1.3),f(4643071,.8),f(4643071,.8),f(16719888,1.2)]},x={wet:1,p:[d(0,4.4,-.4),d(-4.6,4.9,-10),d(4.6,4.9,-10),d(13,6.6,-16),d(-13.5,5.6,-19),d(-10.2,1.5,-16),d(-9.6,1.4,-1),d(4,3.4,-.3)],c:[f(16722456,2.2),f(13625599,1.6),f(13625599,1.6),f(16756768,2.2),f(16747056,1.6),f(16738832,1.8),f(3837183,1.4),f(3203327,.7)]},p=(R,P)=>vn({vox:!1,map:R,gloss:P}),m=p(l),T=p(h),S=p(c),w=p(u),L=p(o),A=(...R)=>{let P=Rf(...R);return n.add(P),P};A([-11,0,14.8],[22,0,0],[0,0,-15],44,30,11,7.5,p(r,g)),A([-40,-.02,-.2],[80,0,0],[0,0,-45],100,60,26,15,p(a,x)),A([-11.5,.03,0],[23,0,0],[0,0,-1.6],46,3,11,1,L),A([-11,4.2,0],[22,0,0],[0,0,14.8],30,20,11,7,S),A([-11,0,0],[0,0,14.8],[0,4.2,0],30,9,5,1,m).name="",A([11,0,14.8],[0,0,-14.8],[0,4.2,0],30,9,5,1,m),A([11,0,14.8],[-22,0,0],[0,4.2,0],1,1,7,1,m).visible=!1,A([11,0,14.7],[-22,0,0],[0,4.2,0],44,9,7,1,m);let C=[[-11.5,-7.5],[-3.5,-1.6],[1.6,3.5],[7.5,11.5]];for(let[R,P]of C){let Y=P-R,$=Math.ceil(Y*2);A([R,0,-.2],[0,3,0],[Y,0,0],6,$,1.5,Y/2,T),A([P,0,.2],[0,3,0],[-Y,0,0],6,$,.7,Y/4.2,m),Ne(R,-.25,P,.25,4.2)}for(let[R,P]of C)for(let[Y,$]of[[R,-1],[P,1]])Math.abs(Y)<11&&A($<0?[Y,0,-.2]:[Y,0,.2],[0,0,$<0?.4:-.4],[0,3,0],1,6,.2,1.5,L);A([-11.5,3,-.2],[0,2.6,0],[23,0,0],5,46,1.3,11,T),A([11,3,.2],[0,1.2,0],[-22,0,0],3,44,.3,5.5,m),A([-11.5,3,.2],[23,0,0],[0,0,-.4],40,1,11,.2,L);for(let R of[-1,1])A(R<0?[-11.5,0,15]:[11.5,0,-.2],[0,0,R<0?-15.2:15.2],[0,5.6,0],12,5,8,3,T);A([-9,5,-14],[18,0,0],[0,0,8.5],36,17,9,4,w),A([-9,5,-5.5],[18,0,0],[0,.9,0],36,2,9,.5,w),A([9,5,-14],[-18,0,0],[0,.9,0],36,2,9,.5,w),A([-9,5,-14],[0,0,8.5],[0,.9,0],17,2,4,.5,w),A([9,5,-5.5],[0,0,-8.5],[0,.9,0],17,2,4,.5,w),Ne(-18,-26,-15.8,15,2),Ne(15.8,-26,18,15,2);let N=.07;for(let[R,P,Y]of[[-4.2,3.4,1],[4.2,3.4,2],[-4.2,7.9,3],[4.2,7.9,4]])i(b_(Y),N,R,0,P,Math.PI/2),Ne(R-.45,P-1.55,R+.45,P+1.55,2);for(let R=0;R<4;R++)for(let P of[-1,1])R>2||i(S_(R*3+P),.08,P*(4.2+R*1.85),0,14.2);Ne(-10.2,13.7,-3.2,14.8,2.7),Ne(3.2,13.7,10.2,14.8,2.7),i(w_(),N,$s.x,0,$s.z+.55),Ne(-1.4,12.5,1.4,14.8,2.9),i(T_(),N,-9.2,0,6.8),Ne(-9.85,4.2,-8.55,9.4,1.2),i(A_(),.055,-9.2,1.12,5.1,-Math.PI/2),i(E_(),.055,-9.2,1.12,7,-Math.PI/2),i(P_(),N,8.7,0,5.5),i(If(),.08,8.7,0,4.1,Math.PI),i(If(),.08,8.7,0,6.9),Ne(7.8,3.7,9.6,7.3,1.2),i(oh(),N,2.5,0,1),Ne(2.1,.6,2.9,1.4,1.1),i(ch(9068600),.065,-10.2,0,1.2,.2),i(ch(3828352),.065,-10.1,.78,1.2,.5),i(ch(9060408),.065,10,0,10.6,.1),Ne(-10.8,.7,-9.7,1.7,1.5);let J=R_();for(let R of[-4.6,4.6]){for(let $ of[-8.6,-11.4])i(J,.052,R,.16,$,R<0?Math.PI/2:-Math.PI/2);let P=new Pt(22,2,72);P.box(0,0,0,22,2,72,Wn([9211008,7631978],.3)),P.box(0,1,0,1,1,72,13674536).box(21,1,0,1,1,72,13674536),i(P,.08,R,0,-10);let Y=new Pt(7,62,7);Y.box(0,0,0,7,62,7,Wn([11842728,10132112],.2)),Y.box(0,0,0,7,12,7,($,it,At)=>($+it+At>>2)%2?13674536:1842720),i(Y,.08,R,.1,-10),Ne(R-.55,-12.2,R+.55,-7.8,2.2)}i(ah(3108728),.078,7.6,0,-17.6,.5),Ne(5.6,-19,9.7,-16.2,1.5),i(ah(0,1),.078,-10.2,0,-16.4,-.35),Ne(-12.3,-17.6,-8.1,-15.1,1.5),i(ah(11569712),.078,-1.5,0,-21,Math.PI-.1),Ne(-3.8,-22.2,.9,-19.9,1.5),i(Cf(2642080,8438015),.062,-9.6,0,-.75),Ne(-10.3,-1.3,-8.9,-.2,2.1),i(Cf(2125904,9502656),.062,9.6,0,-.75),Ne(8.9,-1.3,10.3,-.2,2.1),i(Pf(),.07,-12.6,0,-5),i(Pf(),.07,-13.5,0,-5.5,.4),Ne(-14,-6,-12.1,-4.5,1),i(oh(),N,2.5,0,-1),Ne(2.1,-1.4,2.9,-.6,1.1),i(oh(),N,-7,0,-10);for(let[R,P,Y]of[[-19,-14,1],[-21,-4,2],[20,-9,3],[22,-22,4],[-24,-26,5],[14,-30,6],[-9,-31,7]])i(C_(Y),.2,R,0,P,Y);let v=new Pt(5,70,5);v.box(0,0,0,5,70,5,5265500),i(v,.1,13,0,-16),Ne(12.7,-16.3,13.3,-15.7,7);let M=new Pt(44,30,6);M.box(0,0,0,44,30,6,2304044),M.box(0,0,0,44,1,6,Et(16723984,3)).box(0,29,0,44,1,6,Et(16723984,3)).box(0,0,0,1,30,6,Et(16723984,3)).box(43,0,0,1,30,6,Et(16723984,3)),i(M,.1,13,5.6,-16,.35);let B=new Pt(16,58,4);B.box(0,0,0,3,58,3,3949126),B.box(0,55,0,16,3,3,3949126),B.box(10,54,0,6,1,3,Et(16752704,7)),i(B,.1,-14,0,-19.3,0,[1,0,2]);for(let R=0;R<2;R++){let P=new Pt(4,14,300);for(let Y=0;Y<300;Y+=1)Y%18<2&&P.box(1,0,Y,2,14,1,4866616),P.set(1,10,Y,5918788).set(1,9,Y,5918788).set(1,4,Y,5918788).set(1,3,Y,5918788);i(P,.12,R?16.6:-16.6,0,-10)}let V=new Pt(26,2,5);V.box(0,1,0,26,1,5,10133664),V.box(1,0,1,24,1,3,Et(14221288,5));let q=new Pt(26,2,5);q.box(0,1,0,26,1,5,10133664),q.box(1,0,1,24,1,3,Et(9488544,1));for(let R of[-5.5,5.5])for(let P of[4,10])i(P===4&&R>0?q:V,.08,R,4.04,P,Math.PI/2);let K=new Pt(12,1,12);K.box(0,0,0,12,1,12,Et(14216447,6));for(let R of[-6.6,-2.6,2.6,6.6])for(let P of[-8,-12])i(K,.08,R,4.93,P);let W=vn({}),et=e.map(R=>R.q).join("+");for(let R of e){let P=new se(R.geometry(),W);P.matrixAutoUpdate=!1,n.add(P)}let k=(R,P,Y,$,it,At,nt,dt,Ut)=>{let It=I_(R,P,Y,$,Ut);return It.position.set(it,At,nt),It.rotation.y=dt||0,It.updateMatrix(),It.matrixAutoUpdate=!1,n.add(It),It},lt=Math.PI,ht={};ht.main=k("PUMP & SCREAM","#ff4028",9.5,1.5,0,4.35,-.32,lt,{size:34,sub:"GAS \u2022 SODA \u2022 SLURP!",border:!1,power:3.2}),k("PUMP & SCREAM","#ff5030",7.5,.8,0,5.45,-14.1,lt,{size:30,border:!1,power:2.6}),k("PUMP & SCREAM","#ff5030",7.5,.8,0,5.45,-5.4,0,{size:30,border:!1,power:2.2}),k("SLURP-O-MATIC","#ff5ab0",2.7,.55,0,3.25,12.4,lt,{size:26,power:3}),k("SNACKS","#9fb096",4,1,-10.95,3.15,8.3,lt/2,{size:30,sub:"FOR THE UNDEAD",bg:"#121a18",power:.5}),k("OPEN 24H","#30e0ff",1.8,.6,-2.55,2.4,-.24,lt,{size:24,power:2.6}),k("SLURP!","#ff50a0",1.8,.7,2.55,2.3,-.24,lt,{size:26,power:2.6}),k("EXIT","#ff3018",1,.42,0,3.5,.24,0,{size:26,power:2.6}),k("NIENTE RESTI","#d8c890",2.2,.55,10.95,2.6,9.6,-lt/2,{size:20,bg:"#401410",power:.55}),k("FREE REFILL*","#ffc030",3.4,.8,10.95,3.1,5.5,-lt/2,{size:26,sub:"*per sempre",power:1.6});for(let R of[-.32,.32]){let P=k("PUMP&SCREAM","#ffc030",4,1.1,13+Math.sin(.35)*R*1.05,7.75,-16+Math.cos(.35)*R*1.05,R<0?lt+.35:.35,{size:24,border:!1,power:2.6});k("$4.20","#ff3a20",3.4,1.3,P.position.x,6.45,P.position.z,P.rotation.y,{size:34,border:!1,power:3})}let ut=new se(new to(110,24,12),new tn({side:Ye,depthWrite:!1,uniforms:{uFlash:an.uFlash,uT:an.uT},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uFlash,uT;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);if(v.y<-.005){gl_FragColor=vec4(.0021,.0033,.0070,1.);return;}vec2 p=v.xz/(y+.18);float c=n(p*1.3+uT*.02)*.6+n(p*3.1+uT*.04)*.4;vec3 col=mix(vec3(.045,.035,.075),vec3(.006,.012,.035),smoothstep(0.,.5,y));col+=vec3(.10,.03,.035)*exp(-y*9.);col+=smoothstep(.45,.9,c)*vec3(.03,.035,.06)*(1.+uFlash*9.);
vec3 m=normalize(vec3(-.35,.42,-1.));float md=dot(v,m);col+=vec3(.95,1.,.85)*smoothstep(.9975,.998,md)*1.6*(.7+.3*n(v.xy*40.))+vec3(.12,.17,.2)*pow(max(md,0.),60.);gl_FragColor=vec4(col+uFlash*vec3(.12,.16,.25),1.);}`}));ut.renderOrder=-2,n.add(ut);let kt=vi(512,64,(R,P,Y)=>{R.clearRect(0,0,P,Y);let $=0;for(;$<P;){let it=8+rt(26)|0,At=8+rt(40)|0;R.fillStyle="#0a0c14",R.fillRect($,Y-At,it,At);for(let nt=Y-At+3;nt<Y;nt+=4)for(let dt=$+2;dt<$+it-2;dt+=3)Math.random()<.13&&(R.fillStyle=en(["#ffb050","#ff7030","#60a0c0"]),R.fillRect(dt,nt,1,2));$+=it-1}});kt.repeat.set(2,1),kt.wrapT=pi;let Xt=new se(new Rr(85,85,24,32,1,!0),new rn({map:kt,side:Ye,alphaTest:.5,fog:!1}));Xt.position.y=8.5,Xt.renderOrder=-1,n.add(Xt);let G=new Rr(.35,2.1,4.7,14,1,!0);G.translate(0,-2.35,0);let j=new tn({transparent:!0,depthWrite:!1,side:pn,blending:Di,uniforms:{c:{value:new Bt(.16,.21,.28)}},vertexShader:"varying float a;varying vec3 n,e;void main(){a=1.+position.y/4.7;vec4 m=modelViewMatrix*vec4(position,1.);e=normalize(-m.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 n,e;uniform vec3 c;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);gl_FragColor=vec4(c*a*a*f,1.);}"}),st=new Vn(G,j,4);st.frustumCulled=!1;{let R=new Ht,P=0;for(let Y of[-2.6,2.6])for(let $ of[-8,-12])st.setMatrixAt(P++,R.makeTranslation(Y,4.9,$))}j.vertexShader=j.vertexShader.replaceAll("modelViewMatrix*","modelViewMatrix*instanceMatrix*"),n.add(st);let at=t?450:1100,St=new Float32Array(at*6),Mt=new Float32Array(at*2);for(let R=0;R<at;R++){let P=[rt(),rt(),rt()];St.set(P,R*6),St.set(P,R*6+3),Mt[R*2+1]=1}let Lt=new Ve;Lt.setAttribute("position",new he(St,3)),Lt.setAttribute("k",new he(Mt,1));let $t=new ja(Lt,new tn({transparent:!0,depthWrite:!1,blending:Di,uniforms:{uT:an.uT,uFlash:an.uFlash},vertexShader:`attribute float k;uniform float uT;varying float a;void main(){vec3 B=vec3(26.,12.,26.);vec3 s=position*B;s.y-=uT*(15.+position.x*5.);s.x+=uT*1.2;vec3 p=mod(s-cameraPosition,B)-B*.5+cameraPosition;p.y+=k*.42;p.x-=k*.035;a=.22*k+.03;
bool dry=(p.z>-.3&&p.z<15.2&&abs(p.x)<11.6)||(abs(p.x)<9.&&p.z<-5.5&&p.z>-14.&&p.y<5.9);gl_Position=dry||p.y<0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying float a;uniform float uFlash;void main(){gl_FragColor=vec4(vec3(.5,.62,.8)*a*(1.+uFlash*3.),1.);}"}));$t.frustumCulled=!1,n.add($t);let qt=new Pt(50,5,2);qt.box(0,0,0,50,5,2,(R,P)=>Te(R>>3,P,5)<.3?6965286:9068596),qt.cut(0,4,0,2,1,2).cut(48,0,0,2,1,2);for(let R of[3,46])qt.box(R,2,0,1,1,1,11579560);let I=Oi();_i(I,0,1.5,-.4);let We=vn({kind:"dyn",cube:I}),zt=new Vn(ei(qt,.088,[25,2,1]),We,15);zt.frustumCulled=!1,n.add(zt);let Jt=rh.map((R,P)=>({x:(R[0]+R[1])/2,w:R[1]-R[0],n:5,hp:100,i:P,anim:[1,1,1,1,1]})),Tt=new ve,re=(R,P,Y)=>{Tt.position.set(R.x+(1-Y)*.4,.38+P*.52-(1-Y)*1.2,-.32-P%2*.09-(1-Y)*1.4),Tt.rotation.set((1-Y)*2,0,(P%2?1:-1)*(.03+.05*Te(R.i,P,3))+(1-Y)),Tt.scale.set(R.w/4.1*1.03,1,1).multiplyScalar(Y>0?1:1e-4),Tt.updateMatrix(),zt.setMatrixAt(R.i*5+P,Tt.matrix),zt.instanceMatrix.needsUpdate=!0};for(let R of Jt)for(let P=0;P<5;P++)re(R,P,1);let _t=new Pt(11,17,11);_t.cyl(1,5,0,5,5,15,Wn([12595232,10495e3],.3)),_t.cyl(1,5,5,5,5.1,4,14729280),_t.cyl(1,5,15,5,2,2,9476250),_t.box(4,6,0,3,2,1,1579032);let E=Oi();_i(E,5,1,-7);let y=new Vn(ei(_t,.062,[5.5,0,5.5]),vn({kind:"dyn",cube:E}),6);y.frustumCulled=!1,n.add(y);let z=[[-2.6,-3],[2.6,-6.2],[-7.4,-7],[7.6,-9],[0,-14.5],[10.4,-4]].map(([R,P],Y)=>({x:R,z:P,i:Y,on:!0})),Q=(R,P)=>{R.on=P,Tt.position.set(R.x,0,R.z),Tt.rotation.set(0,R.i,0),Tt.scale.setScalar(P?1:1e-4),Tt.updateMatrix(),y.setMatrixAt(R.i,Tt.matrix),y.instanceMatrix.needsUpdate=!0};return z.forEach(R=>Q(R,!0)),{bars:Jt,setPlank:re,barrels:z,setBarrel:Q,signs:ht,quads:et,cones:st,rain:$t}}var Js=.5,pe=64,Lr=78,hh=-16,uh=-24.5,Ks=pe*Lr,Gn=new Uint8Array(Ks),go=(n,t)=>{let e=ge((n-hh)/Js|0,0,pe-1),i=ge((t-uh)/Js|0,0,Lr-1);return e+i*pe};function Df(){for(let n=0;n<Lr;n++)for(let t=0;t<pe;t++){let e=hh+(t+.5)*Js,i=uh+(n+.5)*Js,s=.32,r=t===0||t===pe-1||i>14.2||i>.3&&Math.abs(e)>10.7;for(let a of mo)a.y0<1&&e>a.x0-s&&e<a.x1+s&&i>a.z0-s&&i<a.z1+s&&(r=!0);Gn[t+n*pe]=r?1:0}}var Zs=new Int32Array(Ks);function xo(n,t,e){n.fill(9999);let i=0,s=0,r=go(t,e);if(Gn[r]){let a=r,o=1e9,l=r%pe,c=r/pe|0;for(let h=-3;h<4;h++)for(let u=-3;u<4;u++){let d=l+u,f=c+h;if(d<0||f<0||d>=pe||f>=Lr)continue;let g=d+f*pe;!Gn[g]&&u*u+h*h<o&&(o=u*u+h*h,a=g)}r=a}for(n[r]=0,Zs[s++]=r;i<s;){let a=Zs[i++],o=n[a]+1,l=a%pe;l>0&&!Gn[a-1]&&n[a-1]>o&&(n[a-1]=o,Zs[s++]=a-1),l<pe-1&&!Gn[a+1]&&n[a+1]>o&&(n[a+1]=o,Zs[s++]=a+1),a>=pe&&!Gn[a-pe]&&n[a-pe]>o&&(n[a-pe]=o,Zs[s++]=a-pe),a<Ks-pe&&!Gn[a+pe]&&n[a+pe]>o&&(n[a+pe]=o,Zs[s++]=a+pe)}}function fh(n,t,e,i){let s=go(t,e),r=s%pe,a=s/pe|0,o=n[s],l=0,c=0;Gn[s]&&(o=99999);for(let f=-1;f<2;f++)for(let g=-1;g<2;g++){if(!g&&!f)continue;let x=r+g,p=a+f;if(x<0||p<0||x>=pe||p>=Lr)continue;let m=x+p*pe;if(Gn[m]||g&&f&&(Gn[r+g+a*pe]||Gn[r+p*pe]))continue;let T=n[m]+(g&&f?.4:0);T<o&&(o=T,l=g,c=f)}if(!l&&!c)return!1;let h=hh+(r+l+.5)*Js-t,u=uh+(a+c+.5)*Js-e,d=Math.hypot(h,u)||1;return i.x=h/d,i.z=u/d,!0}function Qs(n,t){for(let e of mo){if(e.y0>1.2)continue;let i=ge(n.x,e.x0,e.x1),s=ge(n.z,e.z0,e.z1),r=n.x-i,a=n.z-s,o=r*r+a*a;if(!(o>=t*t))if(o>1e-8){let l=Math.sqrt(o),c=(t-l)/l;n.x+=r*c,n.z+=a*c}else{let l=n.x-e.x0,c=e.x1-n.x,h=n.z-e.z0,u=e.z1-n.z,d=Math.min(l,c,h,u);d===l?n.x=e.x0-t:d===c?n.x=e.x1+t:d===h?n.z=e.z0-t:n.z=e.z1+t}}}function ls(n,t,e){let i=e;t.y<0&&(i=Math.min(i,-n.y/t.y));let s=r=>{let a=0,o=i;for(let l of["x","y","z"]){let c=r[l+"0"],h=r[l+"1"],u=t[l],d=n[l];if(Math.abs(u)<1e-7){if(d<c||d>h)return}else{let f=(c-d)/u,g=(h-d)/u;if(f>g){let x=f;f=g,g=x}if(f>a&&(a=f),g<o&&(o=g),a>o)return}}a>0&&(i=a)};for(let r of mo)s(r);for(let r of L_)s(r);return i}var L_=[{x0:-11.5,x1:11.5,y0:3,y1:5.6,z0:-.2,z1:.2},{x0:-11.5,x1:-11,y0:0,y1:5,z0:0,z1:15},{x0:11,x1:11.5,y0:0,y1:5,z0:0,z1:15},{x0:-11.5,x1:11.5,y0:0,y1:5,z0:14.7,z1:15.2},{x0:-11,x1:11,y0:4.2,y1:4.6,z0:0,z1:15},{x0:-9,x1:9,y0:5,y1:5.9,z0:-14,z1:-5.5}];var Fe=.036,D_=[[8227938,7043668,9214576,5793610],[9080936,7765080,10265212,6186056],[6586458,5533772,7770216,4479038]],yn=(n,t)=>(e,i,s)=>n[Te(e+t,i*3+t,s+7)*n.length|0],_o=[5903376,3935242,7216148];function U_(n){let t=yn(D_[n.skin||0],n.seed),e=yn(n.shirt,3),i=yn(n.pants,5),s=new xi(24e3),r=n.wide||0,a=(f,g,x)=>Te(f+n.seed,g,x),o=(f,g)=>(x,p,m)=>a(x>>1,p>>1,m>>1)<g?a(x,p,m)<.35?en(_o):t(x,p,m):f(x,p,m),l=17+r*2,c=9+r*2,h=new Pt(l,18,c);if(h.box(1,0,1,l-2,3,c-2,i),h.box(0,3,0,l,14,c,o(e,n.rag)),h.box(5+r,17,2+r,7,1,5,t),n.rag>.1)for(let f=0;f<l;f++)for(let g of[0,c-1])a(f,1,g)<.55&&h.box(f,3,g,1,1+(a(f,2,g)*3|0),1,-1);for(let f=0;f<4;f++)h.set(6+r+f,15-f,c-1,t(f,1,1)).set(10+r-f,15-f,c-1,t(f,2,1));if(n.gut){h.cut(3,6,c-2,6,5,2),h.box(3,6,c-3,6,5,1,yn(_o,1));for(let f of[6,8,10])h.box(3,f,c-2,5,1,1,13156512)}if(n.belly&&h.ball(l/2-.5,8,c/2+.5,l/2+1.4,8.5,c/2+1,(f,g,x)=>a(f>>1,g>>1,x>>1)<.35?Et(10157888,3):t(f,g,x)),n.apron&&(h.box(3,3,c-1,l-6,11,1,yn([14210240,12893864],2)),h.box(5,6,c-1,3,2,1,9052184)),n.badge&&h.box(l-6,12,c-1,4,2,1,15261888),n.collar&&h.box(4+r,15,c-1,9,2,1,n.collar),h.emit(s,Fe,[l/2,0,c/2],{part:0}),n.burger){let f=new Pt(21,18,19),g=yn([13141052,12088368,14193736],3);f.ball(10,9,9,10.4,9,9.6,(x,p,m)=>p>9?p>13&&a(x,p,m)<.1?15787200:g(x,p,m):void 0),f.box(1,8,1,19,2,17,yn([5937720,4884528],1)),f.box(0,7,2,21,1,15,15773736),f.box(1,4,1,19,3,17,yn([5909530,4726804],2)),f.box(2,0,2,17,4,15,g),f.box(4,11,16,4,4,3,1578e3).box(13,11,16,4,4,3,1578e3),f.box(5,12,18,2,2,1,Et(16767040,9)).box(14,12,18,2,2,1,Et(16767040,9));for(let x=3;x<18;x+=2)f.box(x,6,18,1,2,1,15261896);f.box(3,5,18,15,1,1,6950928),f.emit(s,Fe*1.12,[10.5,0,9.5],{part:1})}else{let f=new Pt(15,19,16),g=1,x=1;f.box(g,0,x,13,14,12,t),f.cut(g,0,x,2,1,12).cut(g+11,0,x,2,1,12),f.box(0,6,6,1,4,3,t),a(1,2,3)<.6&&f.box(14,6,6,1,4,3,t);for(let p of[g+2,g+8])f.box(p,7,x+10,3,4,1,1316366),f.cut(p,7,x+11,3,4,1),f.box(p-1,11,x+11,5,1,2,t),f.box(p+(p>5?0:1),8,x+10,2,2,1,Et(n.eye,9));f.box(g+6,5,x+11,1,3,2,t),f.cut(g+5,5,x+11,1,1,1).cut(g+7,5,x+11,1,1,1),f.box(g+2,1,x+10,9,4,2,1837576),f.cut(g+2,1,x+11,9,4,1);for(let p=0;p<9;p++)a(p,9,1)<.62&&f.set(g+2+p,4,x+11,13946020),a(p,9,2)<.5&&f.set(g+2+p,1,x+11,13156504);if(f.box(g+2,0,x+11,9,1,1,t),n.drool)for(let p of[4,7,8])f.box(g+p,-0,x+12,1,3+(p&1),1,yn([3935242,5903376],p));for(let p=0;p<16;p++){let m=g+a(p,5,5)*13|0,T=2+a(p,6,5)*12|0,S=x+a(p,7,5)*12|0;a(p,1,8)<.5?f.set(m,T,x+11,en(_o)):f.set(m,13,S,4864048)}if(n.hair)for(let p=0;p<13;p++)for(let m=0;m<11;m++)a(p>>1,3,m>>1)<.75&&f.box(g+p,14,x+m,1,1+(a(p,8,m)*2|0),1,yn([n.hair,n.hair>>1&8355711],1));n.cap&&(f.box(g-1,11,x-1,15,5,13,yn([n.cap,(n.cap>>1&8355711)+1052688],2)),f.cut(g,11,x+11,13,1,1),f.box(g-1,11,x+11,15,2,4,yn([n.cap,1054760],4)),f.box(g+1,16,x+1,11,1,9,n.cap)),f.emit(s,Fe,[7.5,0,7],{part:1})}for(let f of[0,1]){let g=new Pt(6+r,10,6+r);g.box(0,0,0,6+r,10,6+r,t),g.box(0,n.sleeve||4,0,6+r,10-(n.sleeve||4),6+r,o(e,n.rag*.8)),g.emit(s,Fe,[3+r/2,9,3+r/2],{part:2+f*2});let x=f===1&&(n.cup||n.horn),p=new Pt(x?26:9,x?26:15,x?26:11),m=x?9:2,T=x?10:2,S=x?5:0;p.box(m,S+4,T,5+r,11,5+r,o(t,0));for(let w=0;w<7;w++)p.set(m+(a(w,f,1)*5|0),S+5+(a(w,f,2)*8|0),T+4+r,en(_o));p.box(m-0,S+2,T,5+r,2,5+r,t);for(let w=0;w<3+(r>1?1:0);w++)p.box(m+w*2,S,T+3,1,3,2+r,t);if(f===1&&n.cup&&(p.cyl(2,11,6,14,4,11,(w,L,A)=>A>=23?15262928:A===17||A===19?15261900:yn([12068892,10493460],2)(w,L,A)),p.box(11,7,24,1,1,2,16777215),p.box(12,2,24,2,4,1,3806216)),f===1&&n.horn){p.box(10,3,12,4,5,5,11543576);for(let w=0;w<8;w++)p.cyl(2,12,6,17+w,2+w*.75,1,w===7?15789280:14210244);p.cyl(2,12,6,24,5,1,2763820),p.cyl(2,12,6,24,2,1,14736588)}p.emit(s,Fe,[m+2.5+r/2,S+14,T+2.5+r/2],{part:3+f*2})}for(let f of[0,1]){let g=new Pt(7+r,10,7+r);g.box(0,0,0,7+r,10,7+r,o(i,n.rag*.5)),g.emit(s,Fe,[3.5+r/2,9.5,3.5+r/2],{part:6+f*2});let x=new Pt(7+r,13,11+r);x.box(0,3,0,7+r,10,7+r,(p,m,T)=>a(p>>1,m>>1,f)<n.rag+.1||m<5?t(p,m,T):i(p,m,T)),x.box(0,0,0,7+r,3,10+r,n.shoe?yn([n.shoe,n.shoe>>1&8355711],1):t),x.emit(s,Fe,[3.5+r/2,12.5,3.5+r/2],{part:7+f*2})}let u=s.geometry(!0);u.boundingSphere=new xn(new D,1e4);let d=s.parts.map(f=>{let g=new Ve;for(let x in u.attributes)x.startsWith("skin")||g.setAttribute(x,u.attributes[x]);return g.setIndex(u.index),g.setDrawRange(f.start,f.count),g.boundingSphere=new xn(new D,1),g});return{geo:u,parts:s.parts,gibs:d,w:r,o:n}}var vo={a:{n:5,hp:1,sp:1.15,val:1,col:13134368,o:{seed:1,skin:1,shirt:[14184476,12607512,14711848],pants:[2902642,2374750,3561090],rag:.13,eye:16771216,cup:1,shoe:3814448}},b:{n:5,hp:1,sp:1.2,val:1,col:2783864,o:{seed:9,skin:0,shirt:[2783864,2254436,14205024],pants:[5918784,4866612],rag:.12,eye:16767072,hair:3811352,shoe:2104348,gut:1}},c:{n:4,hp:1.1,sp:1.1,val:1,col:13157552,o:{seed:17,skin:2,shirt:[11545640,10101792,14209208],pants:[2632756,2106412],rag:.1,eye:16752704,hair:6969928,apron:1,shoe:1053204}},run:{n:6,hp:.62,sp:3.1,val:1.4,col:6978128,o:{seed:23,skin:2,shirt:[6969932,5909026,8022618],pants:[4860452,3940894],rag:.34,eye:5308208,drool:1,gut:1}},fat:{n:3,hp:1.7,sp:.95,val:2,col:10157888,boom:1,scale:1.12,o:{seed:31,skin:0,shirt:[13153368,11575368],pants:[4869738,3948634],rag:.16,eye:10551104,wide:2,belly:1,shoe:2105376}},burg:{n:3,hp:4,sp:1,val:4,col:13141052,scale:1.22,o:{seed:41,skin:1,shirt:[14168096,12593176,14725168],pants:[14725168,13146660],rag:.05,eye:16767040,burger:1,wide:2,sleeve:1,shoe:11542552}},boss:{n:1,hp:26,sp:1.35,val:25,col:2375786,scale:1.72,boss:1,o:{seed:53,skin:0,shirt:[2506598,1979220,3033718],pants:[1977928,1582652],rag:.05,eye:16762928,cap:2243166,horn:1,wide:1,sleeve:3,badge:1,collar:1715272,shoe:1579032}}},Ur=()=>new D,dh=new Ht,Bi=Ur(),hs=Ur(),Dr=Ur(),ph={x:0,z:0},Uf=new Ht,yo=class{constructor(t,e){this.scene=t,this.ctx=e,this.all=[],this.live=[],this.gibs=[];for(let i in vo){let s=vo[i];s.m=U_(s.o),s.k=i;for(let r=0;r<s.n;r++)this.all.push(this.make(s))}for(let i=0;i<(e.low?12:22);i++){let s=new se(this.all[0].t.m.gibs[1],vn({kind:"dyn",rim:.6}));s.visible=!1,t.add(s),this.gibs.push({m:s,v:Ur(),w:Ur(),life:0})}}make(t){let e=[],i=(h,u,d,f)=>{let g=new Er;return g.position.set(u,d,f),h&&h.add(g),e.push(g),g},s=new ve,r=new ve,a=t.o.wide||0;s.rotation.order="YXZ",s.scale.setScalar(t.scale||1),s.add(r),r.position.y=22*Fe;let o=i(r,0,0,0);i(o,0,18*Fe,.02);for(let h of[-1,1]){let u=i(o,h*(11.2+a*1.4)*Fe,16*Fe,0);i(u,0,-8.5*Fe,0)}for(let h of[-1,1]){let u=i(r,h*(4.4+a*.6)*Fe,0,0);i(u,0,-9.5*Fe,0)}let l=vn({kind:"dyn",holes:!0,rim:1,scale:Fe}),c=new Ya(t.m.geo,l);if(c.frustumCulled=!1,c.castShadow=!0,c.matrixAutoUpdate=!1,c.bind(new $a(e,e.map(()=>Uf.clone())),Uf),s.visible=c.visible=!1,this.scene.add(c,s),t.boss){let h=(u,d,f,g,x,p,m,T,S,w)=>{let L=document.createElement("canvas");L.width=128,L.height=d>f*5?20:32;let A=L.getContext("2d");A.fillStyle=g,A.fillRect(0,0,128,40),A.fillStyle=x,A.font=`900 ${w}px monospace`,A.textAlign="center",A.textBaseline="middle",A.fillText(u,64,L.height/2+1,124);let C=new jn(L);C.magFilter=Ee,C.colorSpace=ke;let N=new se(new Dn(d,f),new rn({map:C,color:10132122}));N.position.set(m,T,S),p.add(N),N.castShadow=!1};h("SHIFT MANAGER",.46,.085,"#1c304e","#f0e8d0",e[1],0,14.2*Fe,6.12*Fe+.001,15),h("BRAAAAD",.2,.06,"#e8e0c8","#1a1a1a",e[0],-.16,13.2*Fe,5.6*Fe,26)}return{t,root:s,hip:r,mesh:c,B:e,mat:l,u:l.userData.u,on:!1,hole:0,sev:new Uint8Array(10),php:new Float32Array(10),pos:s.position,vis:!0}}spawn(t,e,i,s,r=1){let a=this.all.find(c=>!c.on&&c.t.k===t)||this.all.find(c=>!c.on&&!c.t.boss);if(!a)return null;let o=a.t;Object.assign(a,{on:!0,dead:0,ph:rt(6),st:0,atk:0,cd:0,stag:0,crawl:!1,slow:0,burn:0,spd:o.sp*rt(1.05,1.35)*(1+Math.min(.5,s*.022)),machine:!o.boss&&Math.random()<.38,sy:0,vx:0,vz:0,fall:0,talk:rt(1,6),lt:0,shout:o.boss?5:0,charge:0,hole:0,rise:1,arc:0,tilt:rt(-.16,.16)}),a.max=a.hp=62*o.hp*(1+.12*(s-1))*r,a.u.uHP.value.fill(-1),a.u.uHit.value=0,a.sev.fill(0);for(let c of a.B)c.scale.setScalar(1);let l=a.max;return a.php.set([l*9,l,l*.34,l*.26,l*.34,l*.26,l*.42,l*.34,l*.42,l*.34]),o.boss&&a.php.fill(l*9),a.root.position.set(e,0,i),a.root.rotation.set(0,0,0),a.root.visible=a.mesh.visible=!0,_i(a.u.uCube.value,e,1.2,i,1),this.live.push(a),a}free(t){t.on=!1,t.root.visible=t.mesh.visible=!1;let e=this.live.indexOf(t);e>=0&&this.live.splice(e,1)}clear(){for(let t of[...this.live])this.free(t);for(let t of this.gibs)t.life=0,t.m.visible=!1}ray(t,e,i,s){let r=null,a=i;for(let o of this.live){if(o.dead||o===s||s&&s.has&&s.has(o))continue;let l=o.t.scale||1;Dr.set(o.pos.x-t.x,1.05*l-t.y,o.pos.z-t.z);let c=Dr.dot(e),h=1.5*l;if(!(c<-h||c-h>a||Dr.lengthSq()-c*c>h*h))for(let u=0;u<10;u++){if(o.sev[u])continue;dh.copy(o.B[u].matrixWorld).invert(),Bi.copy(t).applyMatrix4(dh);let d=dh.elements;hs.set(d[0]*e.x+d[4]*e.y+d[8]*e.z,d[1]*e.x+d[5]*e.y+d[9]*e.z,d[2]*e.x+d[6]*e.y+d[10]*e.z);let f=o.t.m.parts[u],g=0,x=a,p=u===5&&(o.t.o.cup||o.t.o.horn)?Math.max(f.min.x,-.12):f.min.x;for(let m of["x","y","z"]){let T=m==="x"?p:f.min[m],S=f.max[m];if(Math.abs(hs[m])<1e-7){if(Bi[m]<T||Bi[m]>S){g=1e9;break}}else{let w=(T-Bi[m])/hs[m],L=(S-Bi[m])/hs[m];if(w>L){let A=w;w=L,L=A}w>g&&(g=w),L<x&&(x=L)}}g<=x&&g<a&&(a=g,r=r||{},r.e=o,r.i=u,r.t=g,r.lx=Bi.x+hs.x*(g+.03),r.ly=Bi.y+hs.y*(g+.03),r.lz=Bi.z+hs.z*(g+.03))}}return r}wound(t,e,i,s,r,a){let o=t.hole++%8;t.u.uHole.value[o].set(i,s,r,a),t.u.uHP.value[o]=e}gib(t,e,i,s,r){let a=this.gibs.find(h=>h.life<=0)||this.gibs.reduce((h,u)=>h.life<u.life?h:u),o=t.B[e];a.m.geometry=t.t.m.gibs[e],o.updateWorldMatrix(!0,!1),o.matrixWorld.decompose(a.m.position,a.m.quaternion,a.m.scale),a.v.set(i+rt(-1.4,1.4),s+rt(1.5,4),r+rt(-1.4,1.4)),a.w.set(rt(-9,9),rt(-9,9),rt(-9,9)),a.life=rt(4,6),a.m.visible=!0;let l=t.u.uCube.value,c=a.m.material.userData.u.uCube.value;for(let h=0;h<6;h++)c[h].copy(l[h])}sever(t,e,i,s,r){if(t.sev[e])return;this.gib(t,e,i,s,r);let a=e>=2&&e%2===0?e+1:-1;a>0&&!t.sev[a]&&(this.gib(t,a,i,s,r),t.sev[a]=1),t.sev[e]=1,t.B[e].scale.setScalar(1e-4),e>=6&&!t.dead&&!t.crawl&&(t.crawl=!0,t.spd*=.62)}posOf(t,e,i){return i.setFromMatrixPosition(t.B[e].matrixWorld)}update(t,e,i,s,r){let a=this.ctx,o=this.live;for(let l=o.length-1;l>=0;l--){let c=o[l],h=c.t,u=c.pos,d=h.scale||1,f=c.B;if(c.u.uHit.value=Math.max(0,c.u.uHit.value-t*7),(c.lt-=t)<0&&(c.lt=.12,_i(c.u.uCube.value,u.x,1.2,u.z,.5)),Dr.set(u.x,1.1,u.z),c.sph=c.sph||new xn,c.sph.center.copy(Dr),c.sph.radius=1.7*d,c.mesh.visible=r.intersectsSphere(c.sph),c.dead){c.dead+=t,c.fall=Math.min(1,c.fall+t*2.6);let G=c.fall*c.fall;c.root.rotation.x=c.fdir*G*1.5,u.y=(c.crawl?0:.13*d*G)-(c.dead>3?(c.dead-3)*.35:0),c.pushx*=.93,c.pushz*=.93,u.x+=c.pushx*t,u.z+=c.pushz*t;let j=1-G;for(let st=2;st<6;st+=2)f[st].rotation.x=Ue(f[st].rotation.x,-2.6+st*.2,t*5);f[6].rotation.x=-.25*G,f[8].rotation.x=.12*G,f[7].rotation.x=.4*j+.2,c.dead>4.6&&this.free(c);continue}let g=e.x-u.x,x=e.z-u.z,p=Math.hypot(g,x),m=0,T=0,S=!0,w=null,L=1.05+.35*d;c.cd-=t,c.stag=Math.max(0,c.stag-t),(c.talk-=t)<0&&(c.talk=rt(3,8),a.groan(c,p));let A=a.machine,C=Math.hypot(u.x-A.x,u.z-A.z),N=c.machine&&p>3.2&&!h.boss,J=null;for(let G of a.bars)if(G.n>0&&Math.abs(u.x-G.x)<G.w/2+.3&&u.z<.25&&u.z>-1.15){J=G;break}let v=e.z>0==u.z>-.3;if(c.atk>0){S=!1;let G=c.atk;c.atk-=t*(h.k==="run"?1.6:1.05),G>.45&&c.atk<=.45&&(c.tgt==="p"?p<L+.45&&(v||!J)&&a.hurt((h.boss?30:h.k==="burg"?20:h.k==="run"?8:11)*(c.crawl?.6:1),u):c.tgt==="m"?a.hitMachine(h.boss?9:3.2):c.bar&&c.bar.n>0&&a.hitBar(c.bar,c)),w=c.tgt==="p"?[g,x]:c.tgt==="m"?[A.x-u.x,A.z-u.z]:[0,1]}else if(p<L&&c.cd<0&&(v||!J)){if(h.boom){a.explodeZ(c);continue}c.atk=1,c.cd=.35,c.tgt="p"}else J&&u.z<0&&!(p<L)?(c.cd<0&&(c.atk=1,c.cd=h.boss?0:.5,c.tgt="b",c.bar=J),S=u.z<-.95,w=[0,1]):N&&C<1.75&&(c.cd<0&&(c.atk=1,c.cd=.6,c.tgt="m"),S=!1,w=[A.x-u.x,A.z-u.z]);h.boss&&!c.atk&&(c.shout-=t,c.shout<0&&c.shout>-1.5?(c.did||(c.did=1,a.bossShout(c)),S=!1,w=[g,x]):c.shout<-1.5&&(c.shout=rt(9,12),c.did=0,c.charge=2.6),c.charge=Math.max(0,c.charge-t));let M=h.boss&&c.shout<0;if(S){let G=N?s:i;!N&&p<2.2&&v?(m=g/p,T=x/p):fh(G,u.x,u.z,ph)?(m=ph.x,T=ph.z):p>.1&&(m=g/p,T=x/p),p<L*.8&&!N&&(m=T=0);for(let j of o)if(j!==c&&!j.dead){let st=u.x-j.pos.x,at=u.z-j.pos.z,St=st*st+at*at,Mt=.42*(d+(j.t.scale||1));if(St<Mt*Mt&&St>1e-5){let Lt=Math.sqrt(St),$t=(Mt-Lt)/Mt*1.6;m+=st/Lt*$t,T+=at/Lt*$t}}}let B=c.spd*(c.stag>0?.15:1)*(c.slow>0?.4:1)*(c.charge>0?2.5:1)*a.zspeed;c.slow=Math.max(0,c.slow-t);let V=Math.min(1,t*7);c.vx+=(m*B-c.vx)*V,c.vz+=(T*B-c.vz)*V,u.x+=c.vx*t,u.z+=c.vz*t,u.z>-23.5&&Math.abs(u.x)<15.6&&Qs(u,.3*Math.min(d,1.3));let q=Math.hypot(c.vx,c.vz);if(!w&&q>.1&&(w=[c.vx,c.vz]),w){let G=Math.atan2(w[0],w[1])-c.root.rotation.y;G=Math.atan2(Math.sin(G),Math.cos(G)),c.root.rotation.y+=G*Math.min(1,t*7)}c.ph+=t*(1.2+q*(c.crawl?5:3.9)/d);let K=Math.sin(c.ph),W=Math.cos(c.ph),et=h.k==="run"||c.charge>0?1:0,k=Math.min(1,q/.8),lt=c.stag>0?c.stag*2.4:0,ht=0;if(c.atk>0){let G=1-c.atk;ht=G<.5?-G*1.6:G<.68?-.8+(G-.5)*11:1.18*(1-(G-.68)/.32)}c.sy+=((c.crawl?1:0)-c.sy)*Math.min(1,t*6);let ut=c.sy;c.hip.position.y=Ue(22*Fe+Math.abs(W)*.035*k-et*.05,.17,ut),c.hip.position.x=K*.035*k,f[0].rotation.set(Ue(.16+et*.32+ht*.28-lt*.8,1.38,ut),K*.1*k+ht*.12,c.tilt*.5+K*.07*k),f[1].rotation.set(Ue(-.12-et*.25+lt*.7+(M?-.25:0),-1.05,ut),Math.sin(c.ph*.37)*.22,c.tilt*1.4+W*.09);let kt=et?-.9:-1.32;f[2].rotation.set(Ue(kt+K*(et?.75:.14)-ht*1,-2.7+K*.55,ut),0,.1),f[4].rotation.set(Ue((h.o.cup?-.7:M?-1.5:kt)-K*(et?.75:.14)-ht*1.15,-2.7-K*.55,ut),M?.35:0,-.1),f[3].rotation.x=Ue(-.28-et*.5,-.2-K*.2,ut),f[5].rotation.x=Ue(h.o.cup?-.55:M?-.75:-.28-et*.5,-.2+K*.2,ut);let Xt=.5+et*.35;f[6].rotation.set(Ue(-K*Xt*k,.1+K*.2,ut),0,.02),f[8].rotation.set(Ue(K*Xt*k,.1-K*.2,ut),0,-.02),f[7].rotation.x=Ue(Math.max(0,W)*.95*k+.06,.15,ut),f[9].rotation.x=Ue(Math.max(0,-W)*.95*k+.06,.15,ut)}for(let l of this.gibs)if(l.life>0){l.life-=t;let c=l.m.position;l.v.y-=13*t,c.addScaledVector(l.v,t),c.y<.1&&(c.y=.1,l.v.y<-1.2&&a.splat(c.x,c.z,.5),l.v.y*=-.32,l.v.x*=.6,l.v.z*=.6,l.w.multiplyScalar(.5)),(c.z>.3||c.z<-.3)&&c.z<14&&c.z>.3&&(c.x=ge(c.x,-10.7,10.7)),l.m.rotation.x+=l.w.x*t,l.m.rotation.y+=l.w.y*t,l.m.rotation.z+=l.w.z*t,l.life<.6&&l.m.scale.multiplyScalar(1-t*4),l.life<=0&&(l.m.visible=!1)}}kill(t,e,i,s){t.dead=.001,t.fall=0,t.atk=0;let r=t.root.rotation.y,a=e*Math.sin(r)+i*Math.cos(r);t.fdir=a<0?-1:1,t.pushx=e*s,t.pushz=i*s}};var Xn=(n,t,e=.3)=>(i,s,r)=>Te(i>>1,s>>1,r>>1)<e?t:n,ni=Xn(6055532,4871e3),Mn=Xn(2369836,1711648),mh=Xn(9067054,7621156),us=Xn(3820080,3161640),N_=Xn(10123868,8808524);function js(n,t,e,i){n.box(t,e,i,8,8,7,us);for(let s=0;s<4;s++)n.box(t-1,e+s*2,i-1,3,1,7,N_);n.box(t+1,e-6,i+4,7,8,9,us),n.box(t+1,e-12,i+9,8,10,9,Xn(4872760,3951148))}var F_={pistol(){let n=new Pt(14,34,46);js(n,3,10,28),n.box(5,8,27,5,14,7,Mn),n.box(4,21,8,7,3,28,Mn),n.box(4,24,6,7,5,31,ni);for(let t=28;t<36;t+=2)n.box(4,25,t,7,3,1,3159610);return n.box(6,29,8,1,1,2,Et(6356864,2)),n.box(5,29,34,1,1,2,Et(6356864,1)).box(9,29,34,1,1,2,Et(6356864,1)),n.box(6,25,5,3,3,2,790032),n.box(5,16,21,1,5,6,Mn),n.box(4,25,12,7,3,9,11546656),[n,[7,24,30],[7,26,3]]},shotgun(){let n=new Pt(16,38,92);n.box(5,24,2,3,3,52,ni).box(9,24,2,3,3,52,ni),n.box(5,20,10,7,4,40,Mn),n.box(4,19,22,9,6,20,mh);for(let t=24;t<42;t+=3)n.box(4,19,t,9,6,1,4861460);return n.box(4,18,52,9,10,16,ni),n.box(4,14,68,8,11,24,mh),n.box(5,8,66,6,10,7,mh),n.box(7,27,3,2,2,2,Et(16752688,6)),js(n,4,8,64),n.box(3,14,26,11,6,12,us),n.box(12,21,55,2,3,8,12593176),[n,[8,24,62],[8,25,0]]},smg(){let n=new Pt(16,40,64);return n.box(5,22,14,7,8,38,Mn),n.box(6,24,2,4,4,14,ni),n.cyl(2,8,26,4,3.4,6,Mn),n.cyl(2,8,14,26,5,9,Xn(12592152,10492946)),n.box(3,16,28,11,2,5,15261900),n.cyl(2,8,14,25,5,1,11581624),n.box(6,30,20,4,2,16,ni),n.box(5,8,42,5,14,7,Mn),n.box(5,24,52,5,4,12,ni),js(n,4,9,43),n.box(3,8,18,10,8,7,us),n.box(7,32,18,1,2,1,Et(4251903,6)),[n,[8,24,46],[8,26,1]]},cannon(){let n=new Pt(24,44,78);return n.cyl(2,12,26,2,8,52,Xn(13120554,11020320)),n.cyl(2,12,26,0,9,4,15261900),n.cyl(2,12,26,0,6,3,658444),n.cyl(2,12,26,24,9,3,15261900),n.cyl(2,12,26,46,9,3,15261900),n.box(9,34,18,7,5,22,Et(4259792,4)),n.box(8,33,17,9,1,24,ni),n.box(7,20,54,11,12,22,Mn),n.box(9,8,52,6,14,7,Mn),js(n,8,8,52),n.box(4,12,22,12,8,10,us),n.box(10,32,58,4,4,12,Et(16728224,3)),[n,[12,26,54],[12,26,0]]},mini(){let n=new Pt(26,42,86);for(let t=0;t<6;t++){let e=t*Math.PI/3;n.cyl(2,13+Math.round(Math.cos(e)*5),25+Math.round(Math.sin(e)*5),0,1.4,44,ni)}for(let t of[3,20,38])n.cyl(2,13,25,t,8,3,Xn(14198824,12094492));return n.cyl(2,13,25,44,9,26,Mn),n.cyl(2,13,25,50,9.4,4,Et(16752672,3)),n.box(9,34,46,8,7,18,Xn(14198824,12094492)),n.box(11,8,62,6,12,7,Mn),js(n,10,8,62),n.box(6,33,30,14,3,4,ni),n.box(4,34,28,10,6,8,us),[n,[13,25,58],[13,25,0]]},tesla(){let n=new Pt(26,42,80);n.box(9,20,26,8,12,44,Xn(14212320,12106948));for(let t=0;t<5;t++)n.cyl(2,13,26,4+t*6,7-t*.4,2,t%2?8425632:Et(5294335,6));return n.cyl(2,13,26,2,2,28,Et(10545407,8)),n.ball(13,26,3,4,4,3.5,Et(12644607,9)),n.box(10,32,34,6,5,20,Et(5275903,5)),n.box(9,36,32,8,1,24,Mn),n.box(11,8,54,6,13,7,Mn),js(n,10,8,54),n.box(6,13,34,12,8,9,us),n.box(8,22,60,10,8,12,Mn),[n,[13,25,56],[13,26,0]]}},Ie={pistol:{name:"Pistola",ico:"\u{1F52B}",mag:12,res:1/0,dmg:36,rate:.2,rel:1,spread:.004,kick:.016,pel:1,price:0,desc:"Munizioni infinite"},shotgun:{name:"Doppietta",ico:"\u{1F4A5}",mag:6,res:30,dmg:20,rate:.72,rel:1.5,spread:.05,kick:.055,pel:9,price:90,desc:"Devasta da vicino"},smg:{name:"Mitra Lattina",ico:"\u{1F96B}",mag:36,res:180,dmg:22,rate:.078,rel:1.35,spread:.018,kick:.007,pel:1,price:220,desc:"Raffica velocissima"},cannon:{name:"Cannone Slurp",ico:"\u{1F964}",mag:4,res:12,dmg:240,rate:.85,rel:1.9,spread:0,kick:.07,pel:1,gem:4,boom:3.6,desc:"Esplosione ad area"},mini:{name:"Frullatore",ico:"\u{1F32A}\uFE0F",mag:120,res:360,dmg:27,rate:.045,rel:2.4,spread:.026,kick:.005,pel:1,gem:7,desc:"Mitragliatrice a 6 canne"},tesla:{name:"Raggio Gazzosa",ico:"\u26A1",mag:24,res:96,dmg:95,rate:.24,rel:1.7,spread:0,kick:.012,pel:1,gem:10,chain:5,desc:"Fulmine che salta su 5 mostri"}},ii=["pistol","shotgun","smg","cannon","mini","tesla"],Mo=.0046;function Nf(n,t){let e=vn({kind:"dyn",cube:t,rim:.5}),i={};for(let s of ii){let[r,a,o]=F_[s](),l=new se(ei(r,Mo,a),e);l.visible=!1,l.frustumCulled=!1;let c=new ve;c.position.set((o[0]-a[0])*Mo,(o[1]-a[1])*Mo,(o[2]-a[2])*Mo-.02),l.add(c),l.userData.mz=c,n.add(l),i[s]=l}return i}var Dt,zi,So,Nr,wo,To=!0,fs=0,O_,bo=0,tr=0,er=1;function Bf(){if(Dt){Dt.state!=="running"&&Dt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Dt=new n;let t=Dt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.connect(Dt.destination),zi=Dt.createGain(),zi.gain.value=To?.9:0,zi.connect(t),So=Dt.createGain(),So.gain.value=.34,So.connect(zi),Nr=Dt.createGain(),Nr.connect(zi),wo=Dt.createBuffer(1,Dt.sampleRate*1.5,Dt.sampleRate);let e=wo.getChannelData(0);for(let a=0;a<e.length;a++)e[a]=Math.random()*2-1;let i=Dt.createBufferSource();i.buffer=wo,i.loop=!0;let s=Dt.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=.3;let r=Dt.createGain();r.gain.value=.025,i.connect(s).connect(r).connect(zi),i.start(),tr=Dt.currentTime+.1,O_=setInterval(z_,60),Dt.state!=="running"&&Dt.resume()}function zf(n){To=!n,zi&&zi.gain.setTargetAtTime(To?.9:0,Dt.currentTime,.05)}var gh=()=>!To;function Ao(n){Dt&&(n?Dt.suspend():Dt.resume())}function Eo(n){fs=n}function xh(n){er=n}var kf=(n,t,e,i,s)=>{n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(e,t+i),n.gain.exponentialRampToValueAtTime(1e-4,t+i+s)};function _h(n,t){if(!n||!Dt.createStereoPanner)return t;let e=Dt.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,n)),e.connect(t),e}function ue(n,t,e,i,s,{q:r=.7,pan:a=0,t:o=0,dst:l=Nr}={}){if(!Dt)return;let c=Dt.currentTime+o,h=Dt.createBufferSource(),u=Dt.createBiquadFilter(),d=Dt.createGain();h.buffer=wo,h.playbackRate.value=er,u.type=e,u.Q.value=r,u.frequency.setValueAtTime(i,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+t),kf(d,c,n,.002,t),h.connect(u).connect(d).connect(_h(a,l)),h.start(c,Math.random()*.5),h.stop(c+t+.05)}function ye(n,t,e,i,s,{pan:r=0,t:a=0,a:o=.002,dst:l=Nr,lp:c=0}={}){if(!Dt)return;let h=Dt.currentTime+a,u=Dt.createOscillator(),d=Dt.createGain();u.type=e,u.frequency.setValueAtTime(i*er,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,s*er),h+t),kf(d,h,n,o,t);let f=u;if(c){let g=Dt.createBiquadFilter();g.type="lowpass",g.frequency.value=c,g.Q.value=4,f=u.connect(g)}f.connect(d).connect(_h(r,l)),u.start(h),u.stop(h+o+t+.05)}var Gt={pistol(){ue(.55,.12,"lowpass",5200,500),ye(.5,.1,"triangle",260,50),ue(.12,.35,"bandpass",1400,300)},shotgun(){ue(.95,.28,"lowpass",4200,200),ye(.8,.22,"sine",150,32),ue(.2,.6,"bandpass",900,160),ue(.14,.05,"highpass",3e3,2500,{t:.32}),ue(.14,.05,"highpass",2e3,2600,{t:.46})},smg(){ue(.36,.07,"lowpass",6500,900),ye(.28,.06,"square",220,70,{lp:900})},cannon(){ye(.8,.35,"sine",90,320),ue(.4,.3,"bandpass",500,2200,{q:2}),ye(.3,.25,"sawtooth",400,60,{lp:900})},dry(){ue(.18,.03,"highpass",3200,2600)},reload(){ue(.22,.05,"highpass",1800,1500),ue(.28,.05,"bandpass",900,1200,{t:.3}),ue(.3,.06,"highpass",2400,1600,{t:.62})},hit(n){ue(.34,.09,"lowpass",1500,240,{pan:n}),ye(.1,.05,"square",900,500,{pan:n,lp:2e3})},head(n){ue(.6,.17,"lowpass",2600,160,{pan:n}),ye(.3,.09,"triangle",1500,320,{pan:n}),ye(.22,.18,"sine",1980,1980,{t:.02})},gib(n){ue(.55,.3,"lowpass",900,90,{pan:n}),ue(.25,.14,"bandpass",500,1700,{pan:n,q:3})},groan(n,t,e=1){if(!Dt)return;let i=Dt.currentTime,s=.7+Math.random()*.6,r=Dt.createOscillator(),a=Dt.createOscillator(),o=Dt.createGain(),l=Dt.createBiquadFilter(),c=Dt.createBiquadFilter(),h=Dt.createGain();r.type="sawtooth";let u=(70+Math.random()*38)*e*er;r.frequency.setValueAtTime(u*1.25,i),r.frequency.linearRampToValueAtTime(u*.75,i+s),a.frequency.value=22+Math.random()*12,o.gain.value=u*.22,a.connect(o).connect(r.frequency),l.type="bandpass",l.Q.value=5,l.frequency.setValueAtTime(420,i),l.frequency.linearRampToValueAtTime(780,i+s*.4),l.frequency.linearRampToValueAtTime(330,i+s),c.type="lowpass",c.frequency.value=1700,h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(t,i+.12),h.gain.linearRampToValueAtTime(1e-4,i+s),r.connect(l).connect(c).connect(h).connect(_h(n,Nr)),r.start(i),a.start(i),r.stop(i+s),a.stop(i+s)},shout(){Gt.groan(-.2,1.5,1.9),Gt.groan(.2,1.5,1.35),Gt.groan(0,1.6,.8),ue(.3,1,"bandpass",1300,700,{q:4})},boom(n=0){ue(1,.9,"lowpass",2200,50,{pan:n}),ye(1,.6,"sine",110,24),ue(.3,1.3,"bandpass",350,90,{pan:n})},plank(n){ue(.4,.1,"bandpass",900,320,{pan:n,q:2}),ye(.25,.08,"square",190,80,{pan:n,lp:700})},nail(){ye(.2,.05,"square",900,600,{lp:2600}),ue(.3,.05,"bandpass",1800,900)},hurt(){ye(.55,.2,"sine",130,48),ue(.4,.16,"lowpass",800,140)},pick(){ye(.22,.09,"square",660,660,{lp:2600}),ye(.22,.16,"square",990,990,{t:.08,lp:2600})},card(){[523,659,784,1046].forEach((n,t)=>ye(.17,.22,"triangle",n,n,{t:t*.07}))},ui(){ye(.14,.06,"square",520,700,{lp:2200})},slurp(){ue(.6,.8,"bandpass",400,2800,{q:7}),ue(.4,.6,"bandpass",900,300,{q:9,t:.25}),ye(.35,.9,"sawtooth",80,480,{lp:1500})},wave(){ye(.4,1.1,"sawtooth",55,52,{lp:420,a:.05}),ye(.3,1.1,"sawtooth",82,78,{lp:500,a:.05}),ue(.3,1,"lowpass",600,60)},over(){[220,207,196,130].forEach((n,t)=>ye(.35,.7,"sawtooth",n,n*.98,{t:t*.32,lp:900}))},thunder(){ue(.5,2.6,"lowpass",420,45),ue(.3,.5,"lowpass",1300,200)},step(){ue(.05,.06,"lowpass",620,200)}},Ff=[0,0,12,0,0,10,0,3,0,0,12,0,-2,0,3,5],Of=[0,7,12,15,19,15,12,7],B_=[41.2,41.2,49,36.7];function z_(){if(!Dt||Dt.state!=="running")return;let n=(96+fs*9)*(.55+.45*er),t=60/n/4;for(tr<Dt.currentTime-.3&&(tr=Dt.currentTime+.05);tr<Dt.currentTime+.16;){let e=tr-Dt.currentTime,i=bo%16,s=(bo/16|0)%4,r=B_[s],a={t:Math.max(0,e),dst:So};if(fs>0){if(ye(.5,t*1.1,"sawtooth",r*Math.pow(2,Ff[i]/12),r*Math.pow(2,Ff[i]/12),{...a,lp:260+fs*170}),i%4===0&&ye(1,.16,"sine",140,40,a),i%8===4&&ue(.45,.14,"bandpass",1800,1e3,a),fs>1&&i%2===0&&ue(.12,.03,"highpass",8e3,7e3,a),fs>1){let o=r*8*Math.pow(2,Of[bo*3%8]/12);ye(.09,t*1.6,"square",o,o,{...a,lp:1400+fs*300,pan:i%2?.4:-.4})}}else if(i===0&&ye(.45,t*15,"sawtooth",r*2,r*2,{...a,a:.4,lp:300}),i%4===2&&Math.random()<.7){let o=r*8*Math.pow(2,Of[Math.random()*8|0]/12);ye(.09,1.1,"triangle",o,o,{...a,a:.02})}tr+=t,bo++}}var Ot=n=>document.getElementById(n),we=matchMedia("(pointer:coarse)").matches,Vf=new URLSearchParams(location.search),Xr=location.hash.includes("debug"),Rn={get(n,t){try{return JSON.parse(localStorage.getItem("rotd6_"+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("rotd6_"+n,JSON.stringify(t))}catch{}}},ln=n=>Math.round(n).toLocaleString("it-IT"),or={},be=(n,t)=>{or[n]!==t&&(or[n]=t,Ot(n).textContent=t)},nr=(n,t,e)=>{let i=n+t;or[i]!==e&&(or[i]=e,Ot(n).style[t]=e)},ki=(n,t,e)=>{let i=n+"."+t;or[i]!==e&&(or[i]=e,Ot(n).classList.toggle(t,e))},Re=Object.assign({sens:1,auto:we,q:"auto",name:""},Rn.get("opt",{})),Un;try{Un=new Xa({canvas:Ot("c"),antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:!1})}catch(n){throw Ot("load").innerHTML='<h2>Questo browser non attiva la grafica 3D</h2><p>Aprilo in Safari o Chrome (non dentro Instagram o Facebook).</p><a href="classic/">Gioca la versione classica</a>',n}Un.outputColorSpace=ti;Un.toneMapping=$n;Un.shadowMap.enabled=!0;Un.shadowMap.type=oo;Un.info.autoReset=!1;var Ke=new Ws;Ke.fog=new qa(461588,.03);var Kt=new qe(70,1,.04,160);Kt.rotation.order="YXZ";Ke.add(Kt);var Vr=new po(Un,0),Wt={scale:we?.8:1,min:we?.42:.5,max:1,cap:2,shadow:!we,lock:!1,hist:[],n:0,sum:0,ms:16};function Yf(){Re.q==="low"?(Wt.scale=.55,Wt.shadow=!1):Re.q==="high"?(Wt.scale=1,Wt.shadow=!0):(Wt.scale=we?.8:1,Wt.shadow=!we,Wt.lock=!1),Cn.castShadow=Wt.shadow,sr()}var Vi=1,ds=1;function sr(){Vi=innerWidth,ds=innerHeight;let n=Math.min(devicePixelRatio||1,Wt.cap);Un.setPixelRatio(n),Un.setSize(Vi,ds,!1),Vr.size(Vi*n*Wt.scale,ds*n*Wt.scale),Kt.aspect=Vi/ds,wh=Vi>ds?68:82,Kt.fov=wh,Kt.updateProjectionMatrix()}var wh=70,vh=new Float32Array(48);function k_(n){if(Re.q!=="auto"||Wt.lock||n>120||vt.t<2||(vh[Wt.n]=n,++Wt.n<48))return;Wt.n=0,vh.sort();let t=0;for(let e=6;e<40;e++)t+=vh[e];if(t/=34,Wt.ms=t,t>18.2){let e=Wt.hist[Wt.hist.length-1];if(Wt.hist.length>=2&&e&&t>e*.95&&t>28){Wt.lock=!0,Wt.scale=Math.max(Wt.scale,.62),sr();return}Wt.hist.push(t),Wt.shadow&&t>22&&(Wt.shadow=!1,Cn.castShadow=!1),Wt.scale>Wt.min&&(Wt.scale=Math.max(Wt.min,Wt.scale*(t>26?.8:.9)),sr()),Wt.up=0}else t<17.2&&Wt.scale<Wt.max&&!Wt.hist.length&&++Wt.up>6&&(Wt.scale=Math.min(Wt.max,Wt.scale+.1),Wt.up=0,sr())}var Cn=new ro(16773332,11,36,.5,.8,.72);Cn.position.set(.22,-.12,-.25);Cn.target.position.set(0,0,-10);Kt.add(Cn,Cn.target);Cn.castShadow=Wt.shadow;Cn.shadow.mapSize.set(1024,1024);Cn.shadow.camera.near=.4;Cn.shadow.camera.far=26;Cn.shadow.bias=-.0025;var gs=new ao(16752704,0,13,1.6);Ke.add(gs);var ps=0,Ge,Qt,cr,Zf=!1,$f=Oi(),te={n:we?260:520,i:0};{let n=te.n;te.p=new Float32Array(n*3),te.v=new Float32Array(n*3),te.s=new Float32Array(n),te.l=new Float32Array(n),te.g=new Float32Array(n),te.c=new Float32Array(n*3),te.m=new Vn(new Fi(1,1,1),new rn,n),te.m.frustumCulled=!1,te.m.instanceMatrix.setUsage(th),te.m.setColorAt(0,new Bt),te.m.instanceColor.setUsage(th),te.m.count=0,Ke.add(te.m)}var Ro=new Bt,Co=[0,0,0];function Io(n,t,e,i,s,r,a,o,l,c=1,h=11){let u=te.i;te.i=(u+1)%te.n,te.p[u*3]=n,te.p[u*3+1]=t,te.p[u*3+2]=e,te.v[u*3]=i,te.v[u*3+1]=s,te.v[u*3+2]=r,te.s[u]=a,te.l[u]=o,te.g[u]=h,Ro.setHex(l);let d=1,f=1,g=1;c===1?(Pr(n,t,e,0,1,0,Co),d=Co[0]+.12,f=Co[1]+.12,g=Co[2]+.12):d=f=g=c;let x=rt(.75,1.2);te.c[u*3]=Ro.r*d*x,te.c[u*3+1]=Ro.g*f*x,te.c[u*3+2]=Ro.b*g*x}function Yn(n,t,e,i,s,r,a=.05,o=1,l=2,c=.9){we&&(i=Math.ceil(i*.6));for(let h=0;h<i;h++)Io(n,t,e,rt(-r,r),rt(-r*.4,r)+l,rt(-r,r),rt(a*.5,a*1.4),rt(c*.5,c*1.4),Array.isArray(s)?en(s):s,o)}function V_(n){let t=0,e=te.m.instanceMatrix.array,i=te.m.instanceColor.array,{p:s,v:r,s:a,l:o,g:l,c}=te;for(let h=0;h<te.n;h++){if(o[h]<=0)continue;o[h]-=n;let u=h*3;r[u+1]-=l[h]*n,s[u]+=r[u]*n,s[u+1]+=r[u+1]*n,s[u+2]+=r[u+2]*n,s[u+1]<.03&&r[u+1]<0&&(s[u+1]=.03,r[u+1]*=-.35,r[u]*=.55,r[u+2]*=.55);let d=a[h]*Math.min(1,o[h]*4),f=t*16;e[f]=e[f+5]=e[f+10]=d,e[f+1]=e[f+2]=e[f+3]=e[f+4]=e[f+6]=e[f+7]=e[f+8]=e[f+9]=e[f+11]=0,e[f+12]=s[u],e[f+13]=s[u+1],e[f+14]=s[u+2],e[f+15]=1,i[t*3]=c[u],i[t*3+1]=c[u+1],i[t*3+2]=c[u+2],t++}if(te.m.count=t,t){let h=te.m.instanceMatrix,u=te.m.instanceColor;h.clearUpdateRanges(),h.addUpdateRange(0,t*16),h.needsUpdate=!0,u.clearUpdateRanges(),u.addUpdateRange(0,t*3),u.needsUpdate=!0}}var cn=new ve;function Ih(n){let t=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d");n(e);let i=new jn(t);return i.magFilter=Ee,i.colorSpace=ke,i}var Th=we?50:110,ms=new Vn(new Dn(1,1).rotateX(-Math.PI/2),new rn({map:Ih(n=>{for(let t=0;t<190;t++){let e=rt(6.28),i=Math.pow(rt(),1.6)*15;n.fillStyle=en(["#4a0c0a","#360807","#5a1410"]);let s=i>9?1:3;n.fillRect(16+Math.cos(e)*i|0,16+Math.sin(e)*i|0,s,s)}}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,color:7829367}),Th);ms.frustumCulled=!1;ms.count=0;var Fr=0;Ke.add(ms);function Ah(n,t,e=1){cn.position.set(n,.045+Fr%9*.0015,t),cn.rotation.set(0,rt(6.28),0),cn.scale.set(e*rt(.8,1.3),1,e*rt(.8,1.3)),cn.updateMatrix(),ms.setMatrixAt(Fr%Th,cn.matrix),Fr++,ms.count=Math.min(Fr,Th),ms.instanceMatrix.needsUpdate=!0}var Br=new Vn(new Dn(1,1).rotateX(-Math.PI/2),new rn({map:Ih(n=>{let t=n.createRadialGradient(16,16,1,16,16,15);t.addColorStop(0,"rgba(0,0,0,.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,32,32)}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),28);Br.frustumCulled=!1;Ke.add(Br);var H_=new Fi(1,1,1).translate(0,0,.5),Lh=[];for(let n=0;n<14;n++){let t=new se(H_,new rn({transparent:!0,blending:Di,depthWrite:!1}));t.visible=!1,t.frustumCulled=!1,Ke.add(t),Lh.push({m:t,l:0})}var G_=0;function Dh(n,t,e=16760928,i=.012,s=.06){let r=Lh[G_++%14];r.m.position.copy(n),r.m.lookAt(t),r.m.scale.set(i,i,n.distanceTo(t)),r.m.material.color.setHex(e).multiplyScalar(2.6),r.l=r.L=s,r.m.visible=!0}var ri=new se(new Dn(.42,.42),new rn({map:Ih(n=>{for(let t=0;t<60;t++){let e=t%8*.785+rt(-.12,.12),i=rt(15);n.fillStyle=i<6?"#fffbe0":i<10?"#ffc040":"#ff7010",n.fillRect(15+Math.cos(e)*i|0,15+Math.sin(e)*i|0,3,3)}n.fillStyle="#fffff0",n.fillRect(11,11,10,10)}),transparent:!0,blending:Di,depthWrite:!1}));ri.material.color.setScalar(3);ri.visible=!1;Ke.add(ri);var Fo=[];{let n=new Pt(9,13,9);n.cyl(1,4,0,4,4,12,(i,s)=>s===4||s===7?15261900:Et(16724032,2)),n.box(4,12,4,1,1,1,16777215);let t=ei(n,.022,[4.5,6,4.5]),e=vn({kind:"dyn"});for(let i=0;i<5;i++){let s=new se(t,e);s.visible=!1,Ke.add(s),Fo.push({m:s,v:new D,l:0})}}var Po={},Mi=[];{let n=(a,o,l,c)=>{let h=Oi();h.forEach(d=>d.setScalar(.75));let u=new Vn(ei(o,l,c,{jit:.12}),vn({kind:"dyn",cube:h,rim:.8}),24);u.frustumCulled=!1,u.count=0,Ke.add(u),Po[a]=u},t=new Pt(11,11,3);t.cyl(2,5,5,0,5,3,Et(16760864,1)),t.cyl(2,5,5,0,3.4,1,14192656),t.cyl(2,5,5,2,3.4,1,14192656),t.box(5,3,0,1,5,3,Et(16771200,2)),n("coin",t,.026,[5.5,0,1.5]);let e=new Pt(20,10,3);e.box(0,0,0,20,10,3,Et(4169808,1)),e.box(1,1,0,18,8,3,Et(6865008,1)),e.box(8,2,0,4,6,3,14740680),e.box(0,3,0,3,4,3,15259792),n("bill",e,.024,[10,0,1.5]);let i=new Pt(13,14,13);for(let a=0;a<14;a++){let o=a<9?a*.72:6.4-(a-9)*.9;i.box(0,a,0,13,1,13,(l,c,h)=>Math.abs(l-6)+Math.abs(h-6)<=o*1.25&&Math.max(Math.abs(l-6),Math.abs(h-6))<=o?Et((l+a+h)%3?4249855:12646655,3):void 0)}n("gem",i,.03,[6.5,0,6.5]);let s=new Pt(14,10,10);s.box(0,0,0,14,10,10,4872752),s.box(0,4,0,14,2,10,Et(16756768,2)),n("ammo",s,.03,[7,0,5]);let r=new Pt(10,14,10);r.cyl(1,5,0,5,4,12,(a,o)=>o>3&&o<9?Et(16724032,2):15788760),r.box(5,12,5,1,2,1,16777215),n("hp",r,.032,[5.5,0,5.5])}function si(n,t,e,i=1){for(let s=0;s<i;s++)Mi.length>70&&Mi.shift(),Mi.push({k:n,x:t,y:.9,z:e,vx:rt(-2,2),vy:rt(2.5,4.5),vz:rt(-2,2),l:n==="gem"?60:24,r:rt(6)})}var vt={mode:"menu",paused:!1,t:0},_={},Je={gems:Rn.get("gems",0),own:Rn.get("own",[]),best:Rn.get("best",0)},ct={x:0,y:1.65,z:7,vx:0,vz:0,yaw:0,pitch:0,bob:0},Ce={},Sn={x:0,y:0,fire:!1},Hr=new Uint16Array(Ks),lr=new Uint16Array(Ks),W_=[{id:"dmg",i:"\u{1F336}\uFE0F",n:"Salsa Extra Piccante",d:"+25% danni con tutte le armi",f:()=>_.dmg*=1.25},{id:"rate",i:"\u2615",n:"Caff\xE8 Quadruplo",d:"+20% velocit\xE0 di fuoco",f:()=>_.rate*=.82},{id:"mag",i:"\u{1F9C3}",n:"Formato Maxi",d:"+40% colpi nel caricatore",f:()=>_.mag*=1.4},{id:"rel",i:"\u{1F9E4}",n:"Mani Unte",d:"Ricarica 35% pi\xF9 rapida",f:()=>_.rel*=.65},{id:"hp",i:"\u{1F354}",n:"Triplo Bacon",d:"+40 vita massima e cura completa",f:()=>{_.maxhp+=40,_.hp=_.maxhp}},{id:"spd",i:"\u{1F6FC}",n:"Pattini da Cameriere",d:"+15% velocit\xE0",f:()=>_.spd*=1.15},{id:"leech",i:"\u{1FA78}",n:"Refill di Sangue",d:"Ogni eliminazione cura 3 vita",f:()=>_.leech+=3},{id:"bh",i:"\u{1F92F}",n:"Testa Gassata",d:"I colpi alla testa letali esplodono",f:()=>_.bh++},{id:"crit",i:"\u{1F3AF}",n:"Occhio di Cassa",d:"+15% colpi critici (danno \xD72,5)",f:()=>_.crit+=.15},{id:"coin",i:"\u{1F911}",n:"Mancia Generosa",d:"+60% denaro e calamita pi\xF9 larga",f:()=>{_.coinK*=1.6,_.mag2+=2}},{id:"tur",i:"\u{1F35F}",n:"Friggitrice Armata",d:"Torretta automatica vicino al distributore",f:()=>{_.tur++,qn.visible=!0}},{id:"ice",i:"\u{1F9CA}",n:"Ghiaccio Tritato",d:"I colpi rallentano i mostri",f:()=>_.ice=1},{id:"pierce",i:"\u{1F362}",n:"Spiedino",d:"I proiettili trapassano un mostro in pi\xF9",f:()=>_.pierce++},{id:"rush",i:"\u{1F300}",n:"Zuccheri a Mille",d:"La Furia Slurp si carica il 50% pi\xF9 in fretta",f:()=>_.rushK*=1.5}],qn=new Pi;{let n=new Pt(20,16,18);n.box(0,0,0,20,16,18,(a,o,l)=>Te(a>>1,o>>1,l>>1)<.3?9081494:10792112),n.box(0,10,0,20,2,18,12593184),n.box(3,15,3,14,1,12,Et(16756784,4));let t=new Pt(12,10,22);t.box(2,0,8,8,8,14,12593184),t.box(4,3,0,4,3,9,3160124),t.box(4,8,10,1,2,8,Et(16764992,3)).box(7,8,10,1,2,8,Et(16764992,3));let e=Oi();qn.userData.cube=e;let i=vn({kind:"dyn",cube:e}),s=new se(ei(n,.045,[10,0,9]),i),r=new se(ei(t,.045,[6,0,14]),i);r.position.y=.78,qn.add(s,r),qn.position.set(2.6,0,10.6),qn.userData.head=r,qn.visible=!1,Ke.add(qn)}function Uh(){_={hp:100,maxhp:100,ref:100,wave:0,score:0,kills:0,heads:0,coins:0,gemsRun:0,dmg:1,rate:1,mag:1,rel:1,spd:1,leech:0,bh:0,crit:.05,coinK:1,mag2:0,tur:0,ice:0,pierce:0,rushK:1,rush:0,rushT:0,combo:0,comboT:0,bestCombo:0,ammo:{},res:{},lvl:{},own:new Set(["pistol",...Je.own]),w:"pistol",cool:0,reload:0,last:0,left:0,spawnT:0,breakT:0,shake:0,rec:0,hurtT:9,tt:0,slow:0,perks:{},startT:performance.now()};for(let n of ii)_.ammo[n]=Ie[n].mag,_.res[n]=Ie[n].res,_.lvl[n]=0;Object.assign(ct,{x:0,z:7,yaw:0,pitch:0,vx:0,vz:0}),Qt.clear(),Mi.length=0,ms.count=Fr=0,qn.visible=!1;for(let n of Ge.bars){n.n=5,n.hp=100;for(let t=0;t<5;t++)Ge.setPlank(n,t,1)}Ge.barrels.forEach(n=>Ge.setBarrel(n,!0)),an.uMood.value.setRGB(1,1,1),hr("pistol",!0),Vo()}function Nh(){Bf(),Cn.intensity=11,Re.name=Ot("nick").value.trim().slice(0,16),Rn.set("opt",Re),Uh(),vt.mode="play",vt.paused=!1,Xi(null),document.body.classList.add("play");for(let n in Ce)Ce[n]=!1;we?(document.documentElement.requestFullscreen?.({navigationUI:"hide"})||Promise.reject()).then?.(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch?.(()=>{}):Oo(),Fh()}var Oo=()=>{if(!we&&!Xr)try{Ot("c").requestPointerLock()?.catch?.(()=>{})}catch{}};function Xi(n){for(let t of["menu","cards","shop","over","pause"])ki(t,"on",t===n)}var Eh=0;function Wi(n,t="",e=2.2){Ot("msg").innerHTML="";let i=document.createElement("b");i.textContent=n;let s=document.createElement("i");s.textContent=t,Ot("msg").append(i,s),Ot("msg").className="",Ot("msg").offsetWidth,Ot("msg").className="on",Eh=e}var X_=[...Array(6)].map(()=>{let n=document.createElement("div");return n.className="pop",Ot("hud").append(n),n}),q_=0;function Or(n,t=""){let e=X_[q_++%6];e.textContent=n,e.className="pop",e.offsetWidth,e.className="pop fly "+t,e.style.left=50+rt(-7,9)+"%"}function Fh(){_.wave++;let n=_.wave,t=n%5===0;_.left=Math.min(44,5+n*3+(n>6?n:0)),_.max=Math.min(we?10:14,5+n),_.spawnT=.5,_.boss=null,_.bossIn=t?2.5:0,vt.sub="fight",Eo(t?3:n<3?1:2),Gt.wave(),Ge.barrels.forEach(e=>!e.on&&Ge.setBarrel(e,!0)),an.uMood.value.setRGB(t?1.25:1,t?.5:1,t?.45:1),Wi(t?"IL DIRETTORE":"ONDATA "+n,t?"\xABNiente refill senza scontrino!\xBB":n===1?"Difendi il distributore di Slurp":n===2?"Attento: arrivano quelli che corrono":n===3?"Il Bibitone esplode: colpiscilo da lontano":n===4?"\xC8 arrivata la mascotte\u2026":en(["Hanno ancora sete","Il turno \xE8 lungo","Nessuno ha pagato","Doppio straordinario"]))}function Y_(){let n=_.wave,t=Math.random();return n>=4&&t<.07+n*.004?"burg":n>=3&&t<.18?"fat":n>=2&&t<.18+Math.min(.3,n*.045)?"run":en(["a","b","c"])}function Jf(n){for(let t=0;t<14;t++){let e=Math.random(),i,s;if(_.wave===1&&Qt.live.length<4&&_.kills<4?(i=rt(-8,8),s=rt(-7.5,-4.5)):e<.4?(i=rt(-14,14),s=_.wave<3?-15.5:-23):(i=(e<.7?-1:1)*14.8,s=rt(-14,-3)),!(Math.hypot(i-ct.x,s-ct.z)<9||lr[go(i,s)]>9e3))return Qt.spawn(n,i,s,_.wave)}return Qt.spawn(n,rt(-12,12),-23,_.wave)}function Z_(n){if(vt.sub==="fight")_.bossIn>0&&(_.bossIn-=n)<=0&&(_.boss=Qt.spawn("boss",0,-22.5,_.wave,1+(_.wave/5-1)*.7),Gt.shout()),_.left>0&&(_.spawnT-=n)<0&&Qt.live.length<_.max&&(Jf(Y_()),_.left--,_.spawnT=Math.max(.32,1.5-_.wave*.09)*rt(.6,1.3)),_.left<=0&&!(_.bossIn>0)&&!Qt.live.some(t=>!t.dead)&&(vt.sub="break",_.breakT=2.6,_.slow=.9,Eo(1),Wi("TURNO SUPERATO","+"+ln(_.wave*150)+" punti",2.4),_.score+=_.wave*150,_.coins+=10+_.wave*5,Gt.card(),an.uMood.value.setRGB(1,1,1));else if(vt.sub==="break"&&(_.breakT-=n)<=0){for(let t of _.own)Ie[t].res!==1/0&&(_.res[t]=Math.min(Ie[t].res*1.5,_.res[t]+Math.ceil(Ie[t].res*.3)));_.hp=Math.min(_.maxhp,_.hp+25),_.ref=Math.min(100,_.ref+12),Kf()}}function Oh(){for(let n in Ce)Ce[n]=!1;Sn.x=Sn.y=0,Sn.fire=!1,Ho(null),document.pointerLockElement&&document.exitPointerLock()}function Kf(){vt.mode="cards",Oh();let n=[...W_].filter(e=>!(e.id==="ice"&&_.ice)&&!(e.id==="tur"&&_.tur>2)).sort(()=>Math.random()-.5).slice(0,3),t=Ot("cardbox");t.replaceChildren(),n.forEach((e,i)=>{let s=document.createElement("button");s.className="card",s.style.animationDelay=i*.08+"s";for(let[r,a]of[["span",e.i],["b",e.n],["small",e.d]]){let o=document.createElement(r);o.textContent=a,s.append(o)}s.onclick=()=>{vt.mode==="cards"&&(e.f(),_.perks[e.id]=(_.perks[e.id]||0)+1,Gt.card(),jf())},t.append(s)}),Xi("cards")}var Qf=n=>Math.round((Ie[n].gem?120:60)*Math.pow(1.6,_.lvl[n])/10)*10;function jf(){vt.mode="shop",Xi("shop"),Bo()}function Bo(){be("shopCoins",ln(_.coins)),be("shopGems",ln(Je.gems));let n=Ot("shopbox");n.replaceChildren();for(let i of ii){let s=Ie[i],r=_.own.has(i),a=document.createElement("div");a.className="item"+(s.gem?" gem":"")+(r?" own":"");let o=_.lvl[i],l=o>=6,c=r?Qf(i):s.gem||s.price,h=r?!l&&_.coins>=c:s.gem?Je.gems>=c:_.coins>=c,u=document.createElement("span");u.textContent=s.ico;let d=document.createElement("div"),f=document.createElement("b");f.textContent=s.name;let g=document.createElement("small");g.textContent=r?"Livello "+(o+1)+" \xB7 danno "+Math.round(s.dmg*(1+.32*o))+(s.pel>1?"\xD7"+s.pel:""):s.desc,d.append(f,g);let x=document.createElement("button");x.disabled=!h,x.textContent=r?l?"MAX":"POTENZIA \u{1F4B0}"+c:(s.gem?"\u{1F48E} ":"\u{1F4B0} ")+c,x.onclick=()=>$_(i),a.append(u,d,x),n.append(a)}let t=Ot("buyHp");t.disabled=_.coins<40||_.hp>=_.maxhp;let e=Ot("buyRef");e.disabled=_.coins<50||_.ref>=100}function $_(n){let t=Ie[n];if(_.own.has(n)){let e=Qf(n);if(_.coins<e||_.lvl[n]>=6)return;_.coins-=e,_.lvl[n]++}else if(t.gem){if(Je.gems<t.gem)return;Je.gems-=t.gem,Je.own.push(n),Rn.set("gems",Je.gems),Rn.set("own",Je.own),_.own.add(n),_.w=n}else{if(_.coins<t.price)return;_.coins-=t.price,_.own.add(n),_.w=n}_.ammo[n]=qr(n),_.res[n]=Math.max(_.res[n],t.res),Gt.card(),Bo(),Vo()}function td(){vt.mode="play",Xi(null),hr(_.w,!0),Vo(),Oo(),Fh()}var qr=n=>Math.round(Ie[n].mag*_.mag),qi=()=>new D,on=qi(),$e=qi(),de=qi(),He=qi(),Me=qi(),yi=qi(),Av=qi(),Ev=new Jn;function hr(n,t){if(!(!_.own.has(n)||n===_.w&&!t)){_.w=n,_.reload=0,_.draw=.28;for(let e of ii)cr[e].visible=e===n;Gt.dry(),Vo()}}function ed(n){let t=ii.filter(e=>_.own.has(e));hr(t[(t.indexOf(_.w)+n+t.length)%t.length])}function Bh(){let n=_.w,t=Ie[n];_.reload>0||_.ammo[n]>=qr(n)||_.res[n]<=0||(_.reload=_.rl=t.rel*_.rel,Gt.reload())}var nd=()=>{on.set(ct.x,Kt.position.y,ct.z),$e.set(0,0,-1).applyQuaternion(Kt.quaternion)};function id(){let n=null,t=we?.085:0;if(!t)return null;for(let e of Qt.live){if(e.dead)continue;Qt.posOf(e,e.t.k==="burg"?0:1,Me),Me.y+=.18;let i=!0;for(let s of[0,-.55]){de.copy(Me),de.y+=s*(e.t.scale||1),de.sub(on);let r=de.length();if(r>26)continue;let a=de.multiplyScalar(1/r).angleTo($e);a<t*(r<5?1.7:1)&&ls(on,de,r)>r-.3&&(t=a,n=n||qi(),n.copy(de))}}return n}function sd(){let n=_.w,t=Ie[n];if(_.cool>0||_.reload>0||_.draw>0)return;if(_.ammo[n]<=0){if(_.res[n]>0)Bh();else{Gt.dry(),_.cool=.3;let s=ii.filter(r=>_.own.has(r)&&(_.ammo[r]>0||_.res[r]>0)).pop();s&&hr(s)}return}_.rushT>0||_.ammo[n]--,_.cool=t.rate*_.rate*(_.rushT>0?.7:1),_.last=0,Gt[n==="mini"||n==="tesla"?"smg":n](),n==="tesla"&&Gt.head(0),nd();let e=id();e&&$e.lerp(e,.92).normalize(),cr[n].userData.mz.getWorldPosition(yi),ri.visible=!0,ri.position.copy(yi),ri.quaternion.copy(Kt.quaternion),ri.rotateZ(rt(6)),ri.scale.setScalar(n==="shotgun"||n==="cannon"?.72:n==="mini"||n==="smg"?.38:.46),ri.material.color.set(n==="tesla"?6340863:16765072).multiplyScalar(1.5),_.fl=.04,gs.color.set(n==="tesla"?6336767:16756832),gs.position.copy(yi).addScaledVector($e,1.1),ps=Math.max(ps,n==="shotgun"||n==="cannon"?17:8),_.rec=Math.min(.16,_.rec+t.kick*(we?.55:1)),_.kb=Math.min(1,(_.kb||0)+(t.kick>.03?1:.45)),_.shake=Math.max(_.shake,t.kick*3.2),t.kick>.03&&navigator.vibrate&&navigator.vibrate(18),t.gem||Io(yi.x-$e.x*.25,yi.y,yi.z-$e.z*.25,-$e.z*1.8*-1+rt(-.4,.4),rt(1.6,2.6),$e.x*1.8+rt(-.4,.4),.009,.9,n==="shotgun"?13641752:14721072,.8);let i=t.dmg*(1+.32*_.lvl[n])*_.dmg*(_.rushT>0?2:1);if(t.boom){let s=Fo.find(r=>r.l<=0);s&&(s.m.position.copy(yi),s.v.copy($e).multiplyScalar(24),s.v.y+=2.2,s.l=3,s.D=i,s.m.visible=!0);return}if(t.chain){let s=Qt.ray(on,$e,45),r=ls(on,$e,s?s.t:45);if(He.copy(on).addScaledVector($e,s&&r>=s.t?s.t:r),Hf(yi,He),s&&r>=s.t){let a=s.e,o=new Set;Gf(s,i,$e),o.add(a);let l=He.clone();for(let c=0;c<t.chain+_.lvl[n];c++){let h=null,u=5.5;for(let d of Qt.live)if(!d.dead&&!o.has(d)){let f=Math.hypot(d.pos.x-l.x,d.pos.z-l.z);f<u&&(u=f,h=d)}if(!h)break;o.add(h),Qt.posOf(h,1,Me),Hf(l,Me),l.copy(Me),zo(h,0,i*.7,$e,Me.x,Me.y,Me.z)}}else Yn(He.x,He.y,He.z,6,8442111,2,.03,3);return}for(let s=0;s<t.pel;s++){let r=t.spread*(we&&t.pel===1?.6:1);de.copy($e),de.x+=rt(-r,r),de.y+=rt(-r,r),de.z+=rt(-r,r),de.normalize();let a=ls(on,de,60),o=1+_.pierce,l=null,c=a,h=1e9,u=null;for(let d of Ge.barrels)if(d.on){let f=d.x-on.x,g=.5-on.y,x=d.z-on.z,p=f*de.x+g*de.y+x*de.z;p>0&&p<a&&f*f+g*g+x*x-p*p<.2&&p<h&&(h=p,u=d)}for(;o-- >0;){let d=Qt.ray(on,de,Math.min(a,h),l);if(!d||(Gf(d,i*(t.pel>1?Math.max(.35,1-d.t/22):1),de),c=d.t,o<=0))break;(l=l||new Set).add(d.e),c=a}c>=h&&(c=h,ad(u)),He.copy(on).addScaledVector(de,c),c===a&&a<59&&(Yn(He.x,He.y,He.z,t.pel>1?2:4,[11577488,8419432],1.4,.03,1,.8,.5),s<3&&Io(He.x,He.y,He.z,rt(-2,2),rt(1,3),rt(-2,2),.018,.3,16760912,4)),s<4&&Dh(yi,He,16758864,t.pel>1?.007:.011)}}function Hf(n,t){let e=n.clone(),i=5;for(let s=1;s<=i;s++){let r=n.clone().lerp(t,s/i);s<i&&(r.x+=rt(-.22,.22),r.y+=rt(-.22,.22),r.z+=rt(-.22,.22)),Dh(e,r,6340863,.028,.13),e=r}Yn(t.x,t.y,t.z,5,10543359,2.4,.03,4,1,.4)}function Gf(n,t,e){He.copy(on).addScaledVector(e,n.t),Qt.wound(n.e,n.i,n.lx,n.ly,n.lz,Ie[_.w].pel>1?.075:.062),zo(n.e,n.i,t,e,He.x,He.y,He.z)}var Rh=0;function zo(n,t,e,i,s,r,a,o){if(n.dead)return;let l=t===1,c=Math.random()<_.crit,h=l?n.t.k==="burg"?1.4:n.t.boss?1.7:2.6:t>1?.72:1;c&&(h*=2.5),e*=h,n.hp-=e,n.php[t]-=e,n.u.uHit.value=.7,n.stag=n.t.boss?0:Math.max(n.stag,.14),_.ice&&(n.slow=1.6);let u=n.t.boom?[9109312,6340640]:[8000528,5901834,9052184];Yn(s,r,a,l?9:5,u,1.9,.045,n.t.boom?1.6:1,1.2);let d=Math.sin(Math.atan2(n.pos.x-ct.x,-(n.pos.z-ct.z))+ct.yaw)*.6;Rh<=0&&((l?Gt.head:Gt.hit)(d),Rh=.045),_.hit=.12,_.hitH=l;let f=i.x*3,g=i.z*3;if(n.t.boom&&n.hp<=0){od(n,l);return}n.php[t]<=0&&t>1&&!n.sev[t]&&(Qt.sever(n,t,f,1,g),Gt.gib(d),Yn(s,r,a,8,u,2.4,.05)),n.hp<=0&&rd(n,l,i,d,u,o)}function rd(n,t,e,i,s,r){if(n.dead)return;let a=Ie[_.w].pel>1||r==="boom";Qt.kill(n,e.x,e.z,a?3.6:1.7),Qt.posOf(n,1,Me);let o=Me.x,l=Me.y+.2,c=Me.z;if((t||a&&Math.random()<.4)&&(Math.random()<.55||r==="boom"?Qt.sever(n,1,e.x*3,2,e.z*3):(n.sev[1]=1,n.B[1].scale.setScalar(1e-4),Yn(o,l,c,24,n.t.k==="burg"?[13141052,5937720,15773736,6951952]:[8227938,7043668,8000528,13156504,5901834],3.6,.075,1,2.5,1.3)),Gt.gib(i)),r==="boom")for(let d of[2,4,6,8])Math.random()<.55&&Qt.sever(n,d,e.x*4,3,e.z*4);Ah(n.pos.x+e.x*.4,n.pos.z+e.z*.4,1.5*(n.t.scale||1)),we||Ah(n.pos.x+e.x*1.1,n.pos.z+e.z*1.1,.9),_.kills++,t&&_.heads++,_.combo=_.comboT>0?_.combo+1:1,_.comboT=3.2,_.bestCombo=Math.max(_.bestCombo,_.combo);let h=Math.min(5,1+Math.floor(_.combo/4)*.5),u=Math.round(100*n.t.val*h*(t?1.5:1)/10)*10;if(_.score+=u,Or((t?"TESTA! ":"")+"+"+u,t?"h":""),_.combo>=8&&_.combo%8===0&&Wi(en(["STRAGE!","SENZA RESTO!","MEN\xD9 COMPLETO!","DOPPIO FORMATO!"]),"Combo \xD7"+_.combo,1.2),!(_.rushT>0)){let d=_.rush;_.rush=Math.min(100,_.rush+5.5*_.rushK*(t?1.4:1)),d<100&&_.rush>=100&&(Wi("FURIA PRONTA",we?"Tocca \u{1F964}":"Premi Q",1.5),Gt.pick())}_.leech&&(_.hp=Math.min(_.maxhp,_.hp+_.leech)),J_(n),_.bh&&t&&r!=="boom"&&Yr(o,l-.4,c,2.1,55*_.bh*_.dmg,.55),n===_.boss&&(_.slow=1.4,_.shake=.5,Wi("LICENZIATO!","Il direttore \xE8 a terra",2.5),Gt.boom())}function J_(n){let t=n.pos.x,e=n.pos.z,i=n.t.val,s=Math.random();if(n.t.boss){si("gem",t,e,3+(_.wave>5?1:0)),si("bill",t,e,6),si("coin",t,e,8),si("hp",t,e,1);return}s<.42?si("coin",t,e,1+(Math.random()*2.4|0)):s<.55+i*.015&&si("bill",t,e,1),Math.random()<(n.t.k==="burg"?.35:n.t.k==="fat"?.16:.05)&&si("gem",t,e,1),Math.random()<.07&&si("ammo",t,e,1),Math.random()<(_.hp<45?.11:.035)&&si("hp",t,e,1)}function K_(n){let t=n.k;if(t==="coin")_.coins+=Math.round(5*_.coinK),Gt.pick();else if(t==="bill"){let e=Math.round(20*_.coinK);_.coins+=e,Gt.pick(),Or("+"+e+" \u{1F4B0}","m")}else if(t==="gem")Je.gems++,_.gemsRun++,Rn.set("gems",Je.gems),Gt.card(),Or("\u{1F48E} DIAMANTE!","g");else if(t==="hp")_.hp=Math.min(_.maxhp,_.hp+30),Gt.slurp(),Or("+30 VITA","v");else{for(let e of _.own)Ie[e].res!==1/0&&(_.res[e]=Math.min(Ie[e].res*1.5,_.res[e]+Math.ceil(Ie[e].res*.35)));Gt.reload(),Or("MUNIZIONI","m")}}function Yr(n,t,e,i,s,r=1){gs.position.set(n,t+.6,e),gs.color.set(16748592),ps=220*r,_.shake=Math.max(_.shake,ge(1.2-Math.hypot(n-ct.x,e-ct.z)/14,0,1)*.42*r),Gt.boom(0),navigator.vibrate&&navigator.vibrate(40),Yn(n,t,e,30*r,[16765024,16744480,16728080],5.5,.11,3.5,3,.55),Yn(n,t,e,16*r,[4208688,2630688],4,.13,1,3.5,1.3);for(let a of[...Qt.live]){if(a.dead)continue;let o=a.pos.x-n,l=a.pos.z-e,c=Math.hypot(o,l);if(c<i+.4){let h=c||1;de.set(o/h,.4,l/h),zo(a,0,s*(1-.55*c/(i+.4))/1,de.clone(),a.pos.x,1,a.pos.z,"boom")}}for(let a of Ge.barrels)a.on&&Math.hypot(a.x-n,a.z-e)<i&&setTimeout(()=>ad(a),130)}function ad(n){if(!n||!n.on)return;Ge.setBarrel(n,!1),Yr(n.x,.6,n.z,4.4,260+_.wave*22);let t=Math.hypot(n.x-ct.x,n.z-ct.z);t<3.4&&zh(26*(1-t/4),n)}function od(n,t){if(n.dead)return;let{x:e,z:i}=n.pos;de.set(0,1,0),rd(n,t,de.clone(),0,[9109312],"boom");for(let r=0;r<6;r++)n.sev[r]||Qt.sever(n,r,rt(-3,3),3,rt(-3,3));Qt.free(n),Yn(e,1.1,i,40,[10157888,6340640,13696912],5,.1,2.2,3,1.1);let s=Math.hypot(e-ct.x,i-ct.z);s<2.7&&zh(24*(1-s/3.6),{x:e,z:i}),Yr(e,1,i,3.1,130+_.wave*12,.6)}function zh(n,t){if(vt.mode!=="play"||_.rushT>0&&(n*=.4,!1))return;_.hp-=n,_.hurtT=0,_.dmgV=Math.min(1,(_.dmgV||0)+.35+n*.015),_.shake=Math.max(_.shake,.12+n*.005),Gt.hurt(),navigator.vibrate&&navigator.vibrate(50);let e=Math.atan2(t.x-ct.x,-(t.z-ct.z))+ct.yaw;Ot("dir").style.transform=`translate(-50%,-50%) rotate(${e}rad)`,_.dirT=.7,_.hp<=0&&ko("Ti hanno bevuto.")}function kh(){_.rush<100||_.rushT>0||vt.mode!=="play"||(_.rush=0,_.rushT=7,Gt.slurp(),Wi("FURIA SLURP!","Danni doppi, colpi infiniti",1.6),_.ammo[_.w]=qr(_.w),_.reload=0)}var bn=null,Ch=!1;function ko(n){if(vt.mode==="over")return;vt.mode="over",Ch=!0,_.hp=Math.max(0,_.hp),Gt.over(),Eo(0),xh(1),document.body.classList.remove("play"),Oh();let t=_.score>Je.best;t&&(Je.best=_.score,Rn.set("best",_.score));let e=Rn.get("runs",[]);e.push({n:Re.name||"Anonimo",s:_.score,w:_.wave}),e.sort((s,r)=>r.s-s.s),Rn.set("runs",e.slice(0,10)),be("ovWhy",n),be("ovScore",ln(_.score));let i=t?"NUOVO RECORD!":"Record: "+ln(Je.best);Hi.s&&(i=_.score>Hi.s?"HAI BATTUTO "+(Hi.n||"LA SFIDA")+"!":"Ti mancano "+ln(Hi.s-_.score)+" punti per battere "+(Hi.n||"la sfida")),be("ovRec",i),be("ovWave",_.wave),be("ovKills",_.kills),be("ovHeads",_.heads),be("ovCombo","\xD7"+_.bestCombo),be("ovGems","+"+_.gemsRun+" \u{1F48E}"),setTimeout(()=>{vt.mode==="over"&&Xi("over")},900)}function cd(){let n=document.createElement("canvas"),t=1080,e=1350;n.width=t,n.height=e;let i=n.getContext("2d");if(i.fillStyle="#070a0c",i.fillRect(0,0,t,e),bn){let a=Math.max(t/bn.width,820/bn.height);i.drawImage(bn,(t-bn.width*a)/2,(820-bn.height*a)/2,bn.width*a,bn.height*a)}let s=i.createLinearGradient(0,420,0,860);s.addColorStop(0,"#070a0c00"),s.addColorStop(1,"#070a0c"),i.fillStyle=s,i.fillRect(0,420,t,500),i.textAlign="center";let r=(a,o,l,c,h)=>{i.font=`900 ${l}px Impact,"Arial Black",sans-serif`,h&&(i.fillStyle=h,i.fillText(a,t/2+6,o+7)),i.fillStyle=c,i.fillText(a,t/2,o,t-90)};return r("REFILL OF THE DEAD",150,104,"#f2be32","#7a1c14"),r(ln(_.score),900,210,"#ffffff","#7a1c14"),r("PUNTI",960,44,"#f2be32"),r(`ONDATA ${_.wave}   \xB7   ${_.kills} MOSTRI   \xB7   ${_.heads} TESTE`,1050,50,"#d8d2b8"),r("RIESCI A BATTERMI?",1190,96,"#ff5038"),r(location.host+location.pathname.replace(/\/$/,""),1275,34,"#a8a490"),n}async function Q_(){let n=new URL(location.origin+location.pathname);n.searchParams.set("s",_.score),Re.name&&n.searchParams.set("n",Re.name);let t=`Ho fatto ${ln(_.score)} punti a REFILL OF THE DEAD, ondata ${_.wave}. Riesci a battermi?`,e=await new Promise(r=>cd().toBlob(r,"image/jpeg",.9)),i=new File([e],"refill-of-the-dead.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[i]})){await navigator.share({files:[i],text:t+" "+n});return}if(navigator.share){await navigator.share({text:t,url:n.href});return}}catch(r){if(r.name==="AbortError")return}let s=document.createElement("a");s.href=URL.createObjectURL(e),s.download="refill-of-the-dead.jpg",s.click();try{await navigator.clipboard.writeText(t+" "+n),be("btShare","LINK COPIATO \u2713")}catch{}}var Hi={s:ge(parseInt(Vf.get("s"))||0,0,1e8),n:(Vf.get("n")||"").slice(0,16)};function Vo(){let n=ii.filter(e=>_.own.has(e));Ot("slots").replaceChildren(...n.map((e,i)=>{let s=document.createElement("span");return s.textContent=(we?"":i+1+" ")+Ie[e].ico,s.className=e===_.w?"on":"",s})),be("wname",Ie[_.w].name+(_.lvl[_.w]?" +"+_.lvl[_.w]:""))}var Wf=0,Xf=0,Gi=0,zr=0;var kr=new rs,Lo=new Ht;function j_(n){let t=(Ce.w||Ce.arrowup?1:0)-(Ce.s||Ce.arrowdown?1:0)-Sn.y,e=(Ce.d?1:0)-(Ce.a?1:0)+Sn.x,i=Math.hypot(t,e);i>1&&(t/=i,e/=i);let s=Ce.shift||we&&-Sn.y>.9,r=4.3*_.spd*(s&&t>0?1.38:1)*(_.rushT>0?1.25:1);Ce.arrowleft&&(ct.yaw+=n*2.2),Ce.arrowright&&(ct.yaw-=n*2.2);let a=Math.sin(ct.yaw),o=Math.cos(ct.yaw),l=(-a*t+o*e)*r,c=(-o*t-a*e)*r,h=Math.min(1,n*13);ct.vx+=(l-ct.vx)*h,ct.vz+=(c-ct.vz)*h,ct.x+=ct.vx*n,ct.z+=ct.vz*n,Qs(ct,.34);for(let f of Qt.live)if(!f.dead){let g=ct.x-f.pos.x,x=ct.z-f.pos.z,p=g*g+x*x,m=.62*(f.t.scale||1);if(p<m*m&&p>1e-5){let T=Math.sqrt(p);ct.x+=g/T*(m-T)*.6,ct.z+=x/T*(m-T)*.6}}ct.x=ge(ct.x,Ir.x0,Ir.x1),ct.z=ge(ct.z,Ir.z0,Ir.z1),ct.z>.2&&(ct.x=ge(ct.x,-10.6,10.6));let u=Math.hypot(ct.vx,ct.vz),d=Math.floor(ct.bob/Math.PI);ct.bob+=u*n*2.05,Math.floor(ct.bob/Math.PI)!==d&&u>1&&Gt.step(),ct.v=u}function tv(n){Kt.position.set(ct.x,1.65+Math.abs(Math.sin(ct.bob))*.05*Math.min(1,ct.v/4)-.02,ct.z),_.rec*=Math.pow(6e-4,n),_.shake*=Math.pow(.004,n);let t=_.shake;ct.pitch=ge(ct.pitch,-1.35,1.35),Kt.rotation.set(ct.pitch+_.rec+rt(-t,t)*.12,ct.yaw+rt(-t,t)*.12,rt(-t,t)*.08-(ct.vx*Math.cos(ct.yaw)-ct.vz*Math.sin(ct.yaw))*.0028);let e=wh+(_.rushT>0?8:0)+(ct.v>5?3:0);Math.abs(Kt.fov-e)>.1&&(Kt.fov=Ue(Kt.fov,e,Math.min(1,n*6)),Kt.updateProjectionMatrix());let i=cr[_.w];Gi=Ue(Gi,0,Math.min(1,n*9)),zr=Ue(zr,0,Math.min(1,n*9)),_.kb=(_.kb||0)*Math.pow(2e-4,n),_.draw=Math.max(0,(_.draw||0)-n);let s=Math.min(1,ct.v/4),r=_.reload>0?Math.sin(Math.min(1,1-_.reload/_.rl)*Math.PI):0,a=Vi<ds;i.position.set((a?.075:.135)+Math.cos(ct.bob)*.007*s+Gi,-.125-Math.abs(Math.sin(ct.bob))*.008*s-r*.09-_.draw*.55+zr,-.27+_.kb*.05),i.rotation.set(_.kb*.13-r*.55-_.draw*1.6,.05+Gi*2,r*.5),_.w==="mini"&&_.cool>0&&(i.rotation.z+=rt(-.012,.012))}var Vh={low:we,machine:$s,get bars(){return Ge.bars},zspeed:1,groan(n,t){t<17&&vt.mode==="play"&&Gt.groan(ge((n.pos.x-ct.x)*Math.cos(ct.yaw)/8,-.8,.8),ge(.5-t*.028,.05,.5),n.t.boss?.6:n.t.k==="run"?1.6:1)},hurt:zh,explodeZ:n=>od(n,!1),splat:Ah,hitMachine(n){vt.mode==="play"&&(_.ref-=n,_.mT=.5,Gt.plank(0),Yn(rt(-1,1),1.4,12.2,6,[16722538,2482431,5308256],2,.05,2),_.ref<=0?(_.ref=0,ko("Il distributore \xE8 a secco.")):_.ref<35&&!(_.warn>0)&&(_.warn=8,Wi("IL DISTRIBUTORE!","Lo stanno prosciugando",1.6)))},hitBar(n,t){for(n.hp-=t.t.boss?250:t.t.k==="burg"?90:34,Gt.plank(ge((n.x-ct.x)/8,-.7,.7));n.hp<=0&&n.n>0;)n.n--,n.hp+=100,Ge.setPlank(n,n.n,0),Yn(n.x,.5+n.n*.5,.1,10,[9068596,6965286],2.6,.07);n.hp=Math.max(n.hp,1)},bossShout(n){if(vt.mode==="play"){Gt.shout(),_.shake=.3,Wi(en(["\xABBRAAAAD!\xBB","\xABSTRAORDINARIO!\xBB","\xABTUTTI IN CASSA!\xBB","\xABSEI LICENZIATO!\xBB"]),"Il direttore chiama i rinforzi",1.5);for(let t=0;t<3;t++)Jf("run")}}};function ev(n,t){if(_.tt+=n,_.cool-=t,_.last+=t,Rh-=t,_.warn>0&&(_.warn-=t),_.reload>0&&(_.reload-=t)<=0){let s=_.w,r=Math.min(qr(s)-_.ammo[s],_.res[s]);_.ammo[s]+=r,_.res[s]-=r}(_.comboT-=n)<=0&&(_.combo=0),_.rushT>0&&(_.rushT-=t)<=0&&Gt.dry(),Vh.zspeed=1,_.hurtT+=n,_.hurtT>5&&_.hp<_.maxhp*.6&&(_.hp+=n*4),j_(t),tv(t),Kt.updateMatrixWorld(!0),nd(),_.drink=0,_.hp<_.maxhp&&_.ref>8&&Math.hypot(ct.x,ct.z-$s.z)<2.1&&ct.z<12.6&&(_.hp=Math.min(_.maxhp,_.hp+n*11),_.ref-=n*2.2,_.drink=1,(_.dk=(_.dk||0)-n)<0&&(_.dk=1.1,Gt.slurp())),_.rep=0;for(let s of Ge.bars)if(s.n<5&&Math.abs(ct.x-s.x)<s.w/2+.4&&Math.abs(ct.z-.3)<1.7){_.rep=1,s.rt=(s.rt||0)+n,s.rt>.7&&(s.rt=0,s.hp=100,s.n++,s.an=0,Gt.nail(),_.score+=10);break}for(let s of Ge.bars)s.an!==void 0&&s.an<1&&(s.an=Math.min(1,s.an+n*4),s.n>0&&Ge.setPlank(s,s.n-1,s.an));let e=Ce.fire||Ce[" "]||Sn.fire;if(!e&&Re.auto&&_.cool<=0&&!(_.reload>0)){let s=Ie[_.w];if((Xf=(Xf+1)%2)===0||_.af){let r=Qt.ray(on,$e,_.w==="shotgun"?11:28);_.af=!!(r&&ls(on,$e,r.t)>=r.t-.01||!r&&id())}e=_.af}if(e&&sd(),(Wf-=n)<0&&(Wf=.3,xo(Hr,ct.x,ct.z)),Lo.multiplyMatrices(Kt.projectionMatrix,Kt.matrixWorldInverse),kr.setFromProjectionMatrix(Lo),Z_(n),vt.mode!=="play")return;if(Qt.update(n,ct,Hr,lr,kr),_.tur&&(_.turT=(_.turT||0)-n)<0){let s=null,r=13,a=qn.position;for(let o of Qt.live)if(!o.dead){let l=Math.hypot(o.pos.x-a.x,o.pos.z-a.z);l<r&&(Me.set(o.pos.x-a.x,0,o.pos.z-a.z).normalize(),de.set(a.x,1.1,a.z),ls(de,Me,l)>l-.6&&(r=l,s=o))}if(s){_.turT=.42/_.tur;let o=qn.userData.head;o.rotation.y=Math.atan2(-(s.pos.x-a.x),-(s.pos.z-a.z)),de.set(a.x,1,a.z),Qt.posOf(s,0,Me),Me.y+=.3;let l=Me.clone().sub(de).normalize();de.addScaledVector(l,.6),Dh(de,Me,16760880,.03,.09),Gt.nail(),zo(s,0,(26+_.wave*3)*_.dmg,l,Me.x,Me.y,Me.z)}else _.turT=.2}for(let s of Fo)if(s.l>0){s.l-=n;let r=s.m.position,a=s.v.length();Me.copy(s.v).multiplyScalar(1/a);let o=a*n,l=Qt.ray(r,Me,o+.15),c=ls(r,Me,o+.1);l||c<o+.09||s.l<=0?(s.l=0,s.m.visible=!1,Yr(r.x,Math.max(.4,r.y),r.z,Ie.cannon.boom+_.lvl.cannon*.2,s.D)):(r.addScaledVector(s.v,n),s.v.y-=9*n,s.m.rotation.x+=n*9,Io(r.x,r.y,r.z,rt(-.5,.5),rt(.5),rt(-.5,.5),.05,.4,en([16724064,4259792]),3,2))}let i=2.3+_.mag2;for(let s=Mi.length-1;s>=0;s--){let r=Mi[s];r.l-=n,r.r+=n*3;let a=ct.x-r.x,o=ct.z-r.z,l=Math.hypot(a,o);if(l<i||vt.sub==="break"){let c=vt.sub==="break"?Math.max(16,l*2.2):9;if(r.x+=a/(l||1)*c*n,r.z+=o/(l||1)*c*n,r.y=Ue(r.y,.9,n*5),r.vy=0,l<.65||vt.sub==="break"&&_.breakT<.15){Mi.splice(s,1),K_(r);continue}}else(r.y>.12||r.vy>0)&&(r.vy-=12*n,r.y+=r.vy*n,r.x+=r.vx*n,r.z+=r.vz*n,r.y<.12&&(r.y=.12,r.vy=0,Qs(r,.3)));r.l<=0&&Mi.splice(s,1)}}function nv(){for(let n in Po)Po[n].count=0;for(let n of Mi){let t=Po[n.k];t.count>=24||n.l<4&&Math.sin(n.l*18)<0||(cn.position.set(n.x,n.y+.12+Math.sin(n.r*1.3)*.06,n.z),cn.rotation.set(0,n.r,0),cn.scale.setScalar(n.k==="gem"?1.15:1),cn.updateMatrix(),t.setMatrixAt(t.count++,cn.matrix),t.instanceMatrix.needsUpdate=!0)}}var yh=8,ir=0;function iv(n,t){if(an.uT.value=t%1e3,yh-=n,yh<0&&(yh=rt(11,26),ir=.55,vt.mode!=="menu"&&setTimeout(()=>Gt.thunder(),rt(300,1200))),ir=Math.max(0,ir-n),an.uFlash.value=ir>0?(Math.sin(ir*46)>0?.5:.1)*ir*1.7:0,Ge){let e=Ge.signs.main;e&&e.material.color.setScalar(Math.sin(t*2.1)+Math.sin(t*7.7)>1.72?.6:3.2)}}function sv(n){let t=_.hp<35;be("hp",Math.max(0,Math.ceil(_.hp))),nr("hpb","transform",`scaleX(${ge(Math.round(_.hp/_.maxhp*100)/100,0,1)})`),ki("hpw","low",t),be("ref",Math.max(0,Math.ceil(_.ref))),nr("refb","transform",`scaleX(${ge(Math.round(_.ref)/100,0,1)})`),ki("refw","low",(_.mT=(_.mT||0)-n)>0||_.ref<25),be("wave","ONDATA "+_.wave),be("left",_.left+Qt.live.reduce((s,r)=>s+(r.dead?0:1),0)+" mostri"),be("score",ln(_.score)),be("coins",ln(_.coins)),be("gems",ln(Je.gems));let e=_.w;be("ammo",_.reload>0?"\xB7\xB7\xB7":String(_.ammo[e])),be("res",_.res[e]===1/0?"\u221E":String(Math.round(_.res[e]))),ki("ammow","low",_.ammo[e]<=qr(e)*.25),be("combo",_.combo>2?"\xD7"+_.combo:""),nr("combob","transform",`scaleX(${_.combo>2?ge(Math.round(_.comboT/3.2*50)/50,0,1):0})`),nr("rushb","transform",`scaleY(${_.rushT>0?Math.round(_.rushT/7*50)/50:Math.round(_.rush)/100})`),ki("bRush","ready",_.rush>=100||_.rushT>0),_.hit=(_.hit||0)-n,ki("x","hit",_.hit>0),ki("x","head",_.hit>0&&!!_.hitH),_.dirT=(_.dirT||0)-n,nr("dir","opacity",_.dirT>0?"1":"0"),be("tip",_.reload>0?"RICARICA":_.drink?"SLUUURP\u2026 +VITA":_.rep?"RIPARO LE ASSI\u2026":"");let i=_.boss&&!_.boss.dead&&_.boss.on;ki("boss","on",!!i),i&&nr("bossb","transform",`scaleX(${ge(Math.round(_.boss.hp/_.boss.max*200)/200,0,1)})`),Eh>0&&(Eh-=n)<=0&&(Ot("msg").className="")}var Do=0,Mh=0,bh={x:.9,y:1.25,z:-9.6};function ld(){Qt.clear();let n=(t,e,i)=>{let s=Qt.spawn(t,e,i,1);return s&&(s.shout=t==="boss"?-.7:9,s.did=1,s.root.rotation.y=Math.atan2(.4-e,-8.7-i)),s};n("a",.25,-6.1),n("boss",-1.35,-4.3),n("run",-2.35,-6.2),n("burg",2.1,-2.4),n("b",-4.4,-3.2)}function hd(n){requestAnimationFrame(hd);let t=n-Do;if(Do=n,!Zf||document.hidden)return;let e=Math.min(.05,t/1e3||.016);if(vt.paused||vt.mode==="cards"||vt.mode==="shop")return;k_(t);let i=1;vt.mode==="play"?_.slow>0?(_.slow-=e,i=.28):_.rushT>0&&(i=.5):vt.mode==="over"&&(i=.35),xh(i<1?.62:1);let s=e*i;if(vt.t+=s,iv(s,vt.t),vt.mode==="play")ev(s,e);else if(vt.mode==="menu"){Mh+=e,Cn.intensity=5;let o=Vi<ds;for(let l of ii)cr[l].visible=!1;Kt.fov=o?74:52,Kt.position.set(bh.x+Math.sin(Mh*.23)*.35+(o?-1.9:0),bh.y+Math.sin(Mh*.31)*.08,bh.z-(o?1.2:0)),Kt.lookAt(o?-1.1:.55,o?.55:1.62,-4.2),Kt.updateProjectionMatrix(),Kt.updateMatrixWorld(!0),Lo.multiplyMatrices(Kt.projectionMatrix,Kt.matrixWorldInverse),kr.setFromProjectionMatrix(Lo),Vh.zspeed=0;for(let l of Qt.live)l.t.boss&&(l.shout=-.7,l.did=1);Qt.update(e,{x:.4,z:-9.2},Hr,lr,kr)}else vt.mode==="over"&&(Kt.position.y=Math.max(.35,Kt.position.y-e*1.1),Kt.rotation.z=Ue(Kt.rotation.z,.7,e*2),Kt.updateMatrixWorld(!0),cr[_.w].visible=!1,Qt.update(s,ct,Hr,lr,kr));vt.mode!=="menu"&&_i($f,ct.x,1.5,ct.z,Math.min(1,e*8)),V_(s),nv();for(let o of Lh)o.l>0&&(o.l-=e,o.l<=0&&(o.m.visible=!1));(_.fl-=e)<0&&(ri.visible=!1),ps*=Math.pow(ps>60?9e-4:1e-5,e),gs.intensity=ps>.4?ps:0;let r=0;for(let o of Qt.live){if(!o.mesh.visible||r>=28)continue;let l=(o.t.scale||1)*(o.crawl?1.5:1.15)*(o.dead?Math.max(0,1-o.dead*.3):1);cn.position.set(o.pos.x,.06,o.pos.z),cn.rotation.set(0,0,0),cn.scale.setScalar(l),cn.updateMatrix(),Br.setMatrixAt(r++,cn.matrix)}Br.count=r,Br.instanceMatrix.needsUpdate=!0;let a=Vr.fin.uniforms;if(_.dmgV=(_.dmgV||0)*Math.pow(.08,e),a.uT.value=n%997,a.dmg.value=(_.dmgV||0)+(vt.mode==="play"&&_.hp<35?.25+.15*Math.sin(n*.008):0),a.rush.value=Ue(a.rush.value,vt.mode==="play"&&_.rushT>0?1:0,Math.min(1,e*6)),a.ab.value=(_.shake||0)*.02+(_.dmgV||0)*.012,Xr&&vt.freeze&&vt.freeze(),Un.info.reset(),Vr.render(Ke,Kt),Ch){Ch=!1,bn=document.createElement("canvas");let o=Un.domElement,l=Math.min(1,1280/o.width);bn.width=o.width*l,bn.height=o.height*l,bn.getContext("2d").drawImage(o,0,0,bn.width,bn.height)}(vt.mode==="play"||vt.mode==="over")&&sv(e)}var Ph=()=>Re.sens;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let t=n.key.toLowerCase();if(vt.mode==="play"&&[" ","arrowup","arrowdown","arrowleft","arrowright","tab"].includes(t)&&n.preventDefault(),t==="p"||t==="escape"){n.repeat||Zr();return}if(!(vt.mode!=="play"||vt.paused)&&(Ce[t]=!0,!n.repeat&&(t==="r"&&Bh(),t==="q"&&kh(),t>="1"&&t<="6"))){let e=ii.filter(i=>_.own.has(i));e[t-1]&&hr(e[t-1])}});addEventListener("keyup",n=>{Ce[n.key.toLowerCase()]=!1});document.addEventListener("mousemove",n=>{if(document.pointerLockElement&&vt.mode==="play"&&!vt.paused){let t=ge(n.movementX,-220,220),e=ge(n.movementY,-220,220);ct.yaw-=t*.0021*Ph(),ct.pitch-=e*.0021*Ph(),Gi=ge(Gi-t*12e-5,-.03,.03),zr=ge(zr+e*12e-5,-.03,.03)}});document.addEventListener("mousedown",n=>{we||vt.mode!=="play"||vt.paused||n.target.closest("button")||!document.pointerLockElement&&(Oo(),!Xr)||(n.button===0?Ce.fire=!0:n.button===2&&kh())});document.addEventListener("mouseup",()=>Ce.fire=!1);addEventListener("wheel",n=>{if(vt.mode==="play"&&!vt.paused){let t=performance.now();t-(_.wh||0)>160&&(_.wh=t,ed(n.deltaY>0?1:-1))}},{passive:!0});addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&vt.mode==="play"&&!we&&!Xr&&!vt.paused&&Zr()});var Uo=Ot("pad"),No=Ot("stick"),qf=Ot("knob"),Gr=null,rr=0,ar=0,Wr=new Map;function Ho(n){if(!n){Gr=null,Sn.x=Sn.y=0,No.classList.remove("on"),qf.style.transform="";return}let t=n.x-rr,e=n.y-ar,i=Math.hypot(t,e),s=52;i>s&&(rr+=t/i*(i-s),ar+=e/i*(i-s),t=t/i*s,e=e/i*s,No.style.transform=`translate(${rr}px,${ar}px)`);let r=Math.hypot(t,e)/s;Sn.x=r<.14?0:t/s,Sn.y=r<.14?0:e/s,qf.style.transform=`translate(${t}px,${e}px)`}Uo.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"||vt.mode!=="play")){n.preventDefault();try{Uo.setPointerCapture(n.pointerId)}catch{}n.clientX<Vi*.42&&Gr===null?(Gr=n.pointerId,rr=n.clientX,ar=n.clientY,No.style.transform=`translate(${rr}px,${ar}px)`,No.classList.add("on"),Ho({x:rr,y:ar})):Wr.set(n.pointerId,{x:n.clientX,y:n.clientY})}});var ud=n=>{let t=Wr.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;t.x=n.clientX,t.y=n.clientY;let s=1+Math.min(1.1,Math.hypot(e,i)*.035),r=.0044*Ph()*s*(_.af?.72:1);ct.yaw-=e*r,ct.pitch-=i*r*.85,Gi=ge(Gi-e*3e-4,-.03,.03)};Uo.addEventListener("pointermove",n=>{n.pointerId===Gr?Ho({x:n.clientX,y:n.clientY}):ud(n)});var rv=n=>{n.pointerId===Gr&&Ho(null),Wr.delete(n.pointerId)};for(let n of["pointerup","pointercancel","lostpointercapture"])Uo.addEventListener(n,rv);var Go=(n,t,e)=>{let i=Ot(n);i.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),t(s),i.classList.add("dn")});for(let s of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(s,r=>{i.classList.remove("dn"),e&&e(r)})};Go("bFire",n=>{try{Ot("bFire").setPointerCapture(n.pointerId)}catch{}Sn.fire=!0,Wr.set(n.pointerId,{x:n.clientX,y:n.clientY})},n=>{Sn.fire=!1,Wr.delete(n.pointerId)});Ot("bFire").addEventListener("pointermove",ud);Go("bRel",()=>Bh());Go("bSwap",()=>ed(1));Go("bRush",()=>kh());for(let n of["touchmove","gesturestart","dblclick"])document.addEventListener(n,t=>{(vt.mode==="play"&&!vt.paused||n!=="touchmove")&&t.preventDefault()},{passive:!1});function Zr(n){vt.mode!=="play"||n&&vt.paused||(vt.paused=!vt.paused,Xi(vt.paused?"pause":null),vt.paused?(Oh(),Ao(!0)):(Ao(!1),Do=performance.now(),Oo()))}document.addEventListener("visibilitychange",()=>{document.hidden&&Zr(!0)});addEventListener("blur",()=>{for(let n in Ce)Ce[n]=!1});addEventListener("resize",sr);Ot("c").addEventListener("webglcontextlost",n=>{n.preventDefault(),Ot("load").className="on",Ot("load").innerHTML='<h2>La grafica si \xE8 interrotta</h2><button onclick="location.reload()">RICARICA</button>'});Ot("btPlay").onclick=Nh;Ot("btAgain").onclick=Nh;Ot("btHome").onclick=()=>{Uh(),vt.mode="menu",ld(),fd(),Xi("menu")};Ot("btShare").onclick=Q_;Ot("btNext").onclick=td;Ot("btRes").onclick=()=>Zr();Ot("btPause").onclick=()=>Zr();Ot("btQuit").onclick=()=>{vt.paused=!1,Ao(!1),ko("Hai timbrato il cartellino.")};Ot("buyHp").onclick=()=>{_.coins>=40&&_.hp<_.maxhp&&(_.coins-=40,_.hp=_.maxhp,Gt.slurp(),Bo())};Ot("buyRef").onclick=()=>{_.coins>=50&&_.ref<100&&(_.coins-=50,_.ref=Math.min(100,_.ref+50),Gt.slurp(),Bo())};for(let n of document.querySelectorAll("[data-o]")){let t=()=>{let e=n.dataset.o;n.textContent=e==="snd"?gh()?"\u{1F507} Audio spento":"\u{1F50A} Audio acceso":e==="auto"?Re.auto?"\u{1F3AF} Fuoco automatico":"\u{1F3AF} Fuoco manuale":e==="q"?"\u{1F5A5}\uFE0F Grafica: "+{auto:"auto",low:"veloce",high:"massima"}[Re.q]:"\u{1F5B1}\uFE0F Sensibilit\xE0: "+Re.sens};t(),n.addEventListener("click",()=>{let e=n.dataset.o;e==="snd"?zf(!gh()):e==="auto"?Re.auto=!Re.auto:e==="q"?(Re.q={auto:"low",low:"high",high:"auto"}[Re.q],Yf()):Re.sens={"0.6":.8,"0.8":1,1:1.3,"1.3":1.7,"1.7":.6}[Re.sens]||1,Rn.set("opt",Re),document.querySelectorAll("[data-o]").forEach(i=>i.paint())}),n.paint=t}function fd(){Ot("nick").value=Re.name||"",be("mBest",ln(Je.best)),be("mGems",ln(Je.gems));let n=Ot("chal");Hi.s&&(n.hidden=!1,n.textContent=(Hi.n||"Un amico")+" ti sfida: batti "+ln(Hi.s)+" punti!");let t=Rn.get("runs",[]);Ot("runs").replaceChildren(...t.slice(0,3).map((i,s)=>{let r=document.createElement("li");return r.textContent=`${s+1}. ${i.n} \u2014 ${ln(i.s)} \xB7 ondata ${i.w}`,r}))}var Sh=()=>new Promise(n=>setTimeout(n,20));(async()=>{let n=t=>Ot("loadb").style.transform=`scaleX(${t})`;try{sr(),await Sh(),Ge=Lf(Ke,we),Df(),xo(lr,$s.x,11.6),xo(Hr,0,7),_i(qn.userData.cube,2.6,1,10.6),n(.45),await Sh(),Qt=new yo(Ke,Vh),n(.75),await Sh(),cr=Nf(Kt,$f),Fo[0].m.material.userData.u.uCube.value.forEach(i=>i.setScalar(.5)),Uh(),Yf();let e=[];Ke.traverse(i=>{(i.isMesh||i.isLineSegments)&&(e.push([i,i.visible]),i.visible=!0)}),gs.intensity=1,Kt.position.set(0,1.6,-9),Kt.lookAt(0,1,3),Kt.updateMatrixWorld(!0),Vr.render(Ke,Kt);for(let[i,s]of e)i.visible=s;n(1),ld(),fd(),Zf=!0,Do=performance.now(),requestAnimationFrame(hd),Xi("menu"),Ot("load").className="",document.body.dataset.ready="1"}catch(t){console.error(t),Ot("load").innerHTML='<h2>Avvio non riuscito</h2><p></p><button onclick="location.reload()">RIPROVA</button> <a href="classic/">Versione classica</a>',Ot("load").querySelector("p").textContent=t.message||String(t)}})();Xr&&(window.__R={g:vt,get st(){return _},player:ct,horde:()=>Qt,world:()=>Ge,R:Un,Q:Wt,post:Vr,start:Nh,nextWave:Fh,over:ko,drop:si,shop:jf,cards:Kf,explode:Yr,key:Ce,touch:Sn,switchTo:hr,save:Je,card:cd,TYPES:vo,cam:Kt,opt:Re,resume:td,fire:sd,scene:Ke,fM:lr});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
