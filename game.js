var Bd=0,du=1,kd=2;var Aa=1,Vd=2,Si=3,Hi=0,on=1,rn=2,Vi=0,Zs=1,Qn=2,pu=3,mu=4,Hd=5,us=100,Gd=101,Wd=102,Xd=103,qd=104,Yd=200,Zd=201,$d=202,Kd=203,$c=204,Kc=205,Jd=206,Qd=207,jd=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,Jc=0,Qc=1,jc=2,Qs=3,tl=4,el=5,nl=6,il=7,hh=0,op=1,ap=2,ri=0,cp=1,lp=2,hp=3,up=4,fp=5,dp=6,pp=7,gu="attached",mp="detached",Tf=300,js=301,tr=302,sl=303,rl=304,Ea=306,Br=1e3,Ti=1001,ol=1002,De=1003,gp=1004;var go=1005;var yn=1006,dc=1007;var Kn=1008;var Ei=1009,Af=1010,Ef=1011,kr=1012,uh=1013,ps=1014,Jn=1015,vs=1016,fh=1017,dh=1018,er=1020,Rf=35902,Cf=1021,Pf=1022,kn=1023,If=1024,Lf=1025,$s=1026,nr=1027,ph=1028,mh=1029,Df=1030,gh=1031;var xh=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,al=35840,cl=35841,ll=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,bl=37816,Sl=37817,wl=37818,Tl=37819,Al=37820,El=37821,qo=36492,Rl=36494,Cl=36495,Uf=36283,Pl=36284,Il=36285,Ll=36286;var Zo=2300,Dl=2301,pc=2302,xu=2400,_u=2401,vu=2402;var xp=3200,_p=3201;var Nf=0,vp=1,ki="",Qe="srgb",hi="srgb-linear",_h="display-p3",Ra="display-p3-linear",$o="linear",Se="srgb",Ko="rec709",Jo="p3";var Ls=7680;var yu=519,yp=512,Mp=513,bp=514,Ff=515,Sp=516,wp=517,Tp=518,Ap=519,Mu=35044,vh=35048;var bu="300 es",Ai=2e3,Qo=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,jo=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function vn(n,t,e){return Math.max(t,Math.min(e,n))}function Ep(n,t){return(n%t+t)%t}function gc(n,t,e){return(1-e)*n+e*t}function Er(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],A=s[1],S=s[4],T=s[7],I=s[2],R=s[5],C=s[8];return r[0]=o*_+a*A+l*I,r[3]=o*p+a*S+l*R,r[6]=o*m+a*T+l*C,r[1]=c*_+h*A+u*I,r[4]=c*p+h*S+u*R,r[7]=c*m+h*T+u*C,r[2]=d*_+f*A+g*I,r[5]=d*p+f*S+g*R,r[8]=d*m+f*T+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xc.makeScale(t,e)),this}rotate(t){return this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Qt;function Of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rp(){let n=ta("canvas");return n.style.display="block",n}var Su={};function Yo(n){n in Su||(Su[n]=!0,console.warn(n))}function Cp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Pp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ip(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var wu=new Qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Tu=new Qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rr={[hi]:{transfer:$o,primaries:Ko,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Qe]:{transfer:Se,primaries:Ko,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ra]:{transfer:$o,primaries:Jo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Tu),fromReference:n=>n.applyMatrix3(wu)},[_h]:{transfer:Se,primaries:Jo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Tu),fromReference:n=>n.applyMatrix3(wu).convertLinearToSRGB()}},Lp=new Set([hi,Ra]),pe={enabled:!0,_workingColorSpace:hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Lp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Rr[t].toReference,s=Rr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Rr[n].primaries},getTransfer:function(n){return n===ki?$o:Rr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Rr[t].luminanceCoefficients)}};function Ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _c(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,Ul=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ds===void 0&&(Ds=ta("canvas")),Ds.width=t.width,Ds.height=t.height;let i=Ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ks(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ks(e[i]/255)*255):e[i]=Ks(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vc(s[o].image)):r.push(vc(s[o]))}else r=vc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,Mn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=yn,o=Kn,a=kn,l=Ei,c=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ar(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Tf;Mn.DEFAULT_ANISOTROPY=1;var le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,T=(f+1)/2,I=(m+1)/2,R=(h+d)/4,C=(u+_)/4,F=(g+p)/4;return S>T&&S>I?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=R/i,r=C/i):T>I?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=R/s,r=F/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=F/r),this.set(i,s,r,e),this}let A=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(u-_)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Gi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Nl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},na=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*_,A=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let I=Math.sqrt(S),R=Math.atan2(I,m*A);p=Math.sin(p*R)/I,a=Math.sin(a*R)/I}let T=a*A;if(l=l*p+d*T,c=c*p+f*T,h=h*p+g*T,u=u*p+_*T,p===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new U,Au=new oi,ai=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),_o.subVectors(this.max,Cr),Us.subVectors(t.a,Cr),Ns.subVectors(t.b,Cr),Fs.subVectors(t.c,Cr),Ui.subVectors(Ns,Us),Ni.subVectors(Fs,Ns),ss.subVectors(Us,Fs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-ss.z,ss.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,ss.z,0,-ss.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-ss.y,ss.x,0];return!Mc(e,Us,Ns,Fs,_o)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,Us,Ns,Fs,_o))?!1:(vo.crossVectors(Ui,Ni),e=[vo.x,vo.y,vo.z],Mc(e,Us,Ns,Fs,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,xo=new ai,Us=new U,Ns=new U,Fs=new U,Ui=new U,Ni=new U,ss=new U,Cr=new U,_o=new U,vo=new U,rs=new U;function Mc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rs.fromArray(n,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Np=new ai,Pr=new U,bc=new U,bn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(bc)),this.expandByPoint(Pr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new U,Sc=new U,yo=new U,Fi=new U,wc=new U,Mo=new U,Tc=new U,Vr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sc.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=Fi.dot(this.direction),l=-Fi.dot(yo),c=Fi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sc).addScaledVector(yo,d),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){wc.subVectors(e,t),Mo.subVectors(i,t),Tc.crossVectors(wc,Mo);let o=this.direction.dot(Tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(Fi,Mo));if(l<0)return null;let c=a*this.direction.dot(wc.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(Tc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,p)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,i){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Oi.crossVectors(i,Cn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Oi.crossVectors(i,Cn)),Oi.normalize(),bo.crossVectors(Cn,Oi),s[0]=Oi.x,s[4]=bo.x,s[8]=Cn.x,s[1]=Oi.y,s[5]=bo.y,s[9]=Cn.y,s[2]=Oi.z,s[6]=bo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],A=i[3],S=i[7],T=i[11],I=i[15],R=s[0],C=s[4],F=s[8],Y=s[12],v=s[1],b=s[5],V=s[9],B=s[13],q=s[2],nt=s[6],G=s[10],j=s[14],X=s[3],ht=s[7],ut=s[11],gt=s[15];return r[0]=o*R+a*v+l*q+c*X,r[4]=o*C+a*b+l*nt+c*ht,r[8]=o*F+a*V+l*G+c*ut,r[12]=o*Y+a*B+l*j+c*gt,r[1]=h*R+u*v+d*q+f*X,r[5]=h*C+u*b+d*nt+f*ht,r[9]=h*F+u*V+d*G+f*ut,r[13]=h*Y+u*B+d*j+f*gt,r[2]=g*R+_*v+p*q+m*X,r[6]=g*C+_*b+p*nt+m*ht,r[10]=g*F+_*V+p*G+m*ut,r[14]=g*Y+_*B+p*j+m*gt,r[3]=A*R+S*v+T*q+I*X,r[7]=A*C+S*b+T*nt+I*ht,r[11]=A*F+S*V+T*G+I*ut,r[15]=A*Y+S*B+T*j+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],A=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,S=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,T=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,I=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,R=e*A+i*S+s*T+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=A*C,t[1]=(_*d*r-u*p*r-_*s*f+i*p*f+u*s*m-i*d*m)*C,t[2]=(a*p*r-_*l*r+_*s*c-i*p*c-a*s*m+i*l*m)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,t[4]=S*C,t[5]=(h*p*r-g*d*r+g*s*f-e*p*f-h*s*m+e*d*m)*C,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=T*C,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*m-e*u*m)*C,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=I*C,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*p+e*u*p)*C,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*p-e*a*p)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,A=l*c,S=l*h,T=l*u,I=i.x,R=i.y,C=i.z;return s[0]=(1-(_+m))*I,s[1]=(f+T)*I,s[2]=(g-S)*I,s[3]=0,s[4]=(f-T)*R,s[5]=(1-(d+m))*R,s[6]=(p+A)*R,s[7]=0,s[8]=(g+S)*C,s[9]=(p-A)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ai){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ai){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,_;if(a===Ai)g=(o+r)*u,_=-2*u;else if(a===Qo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Os=new U,Zn=new Yt,Fp=new U(0,0,0),Op=new U(1,1,1),Oi=new U,bo=new U,Cn=new U,Eu=new Yt,Ru=new oi,ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Cu=new U,zs=new oi,yi=new Yt,So=new U,Ir=new U,Bp=new U,kp=new oi,Pu=new U(1,0,0),Iu=new U(0,1,0),Lu=new U(0,0,1),Du={type:"added"},Vp={type:"removed"},Bs={type:"childadded",child:null},Ac={type:"childremoved",child:null},we=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new ci,i=new oi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Qt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?So.copy(t):So.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ir,So,this.up):yi.lookAt(So,Ir,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(yi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new U(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new U,Mi=new U,Ec=new U,bi=new U,ks=new U,Vs=new U,Uu=new U,Rc=new U,Cc=new U,Pc=new U,Ic=new le,Lc=new le,Dc=new le,fs=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Mi.subVectors(i,e),Ec.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Mi),l=$n.dot(Ec),c=Mi.dot(Mi),h=Mi.dot(Ec),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,i),Dc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Mi.subVectors(t,e),$n.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),$n.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,i),Vs.subVectors(r,i),Rc.subVectors(t,i);let l=ks.dot(Rc),c=Vs.dot(Rc);if(l<=0&&c<=0)return e.copy(i);Cc.subVectors(t,s);let h=ks.dot(Cc),u=Vs.dot(Cc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ks,o);Pc.subVectors(t,r);let f=ks.dot(Pc),g=Vs.dot(Pc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Vs,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Uu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Uu,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Uc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Ep(t,1),e=vn(e,0,1),i=vn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uc(o,r,t+1/3),this.g=Uc(o,r,t),this.b=Uc(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}copyLinearToSRGB(t){return this.r=_c(t.r),this.g=_c(t.g),this.b=_c(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return pe.fromWorkingColorSpace(ln.copy(this),t),Math.round(vn(ln.r*255,0,255))*65536+Math.round(vn(ln.g*255,0,255))*256+Math.round(vn(ln.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Qe){pe.fromWorkingColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(wo);let i=gc(zi.h,wo.h,e),s=gc(zi.s,wo.s,e),r=gc(zi.l,wo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new kt;kt.NAMES=zf;var Hp=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Zs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Kc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$c&&(i.blendSrc=this.blendSrc),this.blendDst!==Kc&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},je=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new U,To=new oe,me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Er(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Er(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Er(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Er(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mu&&(t.usage=this.usage),t}};var sa=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gp=0,Bn=new Yt,Nc=new we,Hs=new U,Pn=new ai,Lr=new ai,Je=new U,Xe=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?ra:sa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Pn.min,Lr.min),Pn.expandByPoint(Je),Je.addVectors(Pn.max,Lr.max),Pn.expandByPoint(Je)):(Pn.expandByPoint(Lr.min),Pn.expandByPoint(Lr.max))}Pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(t,c),Je.add(Hs)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new U,l[F]=new U;let c=new U,h=new U,u=new U,d=new oe,f=new oe,g=new oe,_=new U,p=new U;function m(F,Y,v){c.fromBufferAttribute(i,F),h.fromBufferAttribute(i,Y),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,F),f.fromBufferAttribute(r,Y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),a[F].add(_),a[Y].add(_),a[v].add(_),l[F].add(p),l[Y].add(p),l[v].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let F=0,Y=A.length;F<Y;++F){let v=A[F],b=v.start,V=v.count;for(let B=b,q=b+V;B<q;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new U,T=new U,I=new U,R=new U;function C(F){I.fromBufferAttribute(s,F),R.copy(I);let Y=a[F];S.copy(Y),S.sub(I.multiplyScalar(I.dot(Y))).normalize(),T.crossVectors(R,Y);let b=T.dot(l[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,b)}for(let F=0,Y=A.length;F<Y;++F){let v=A[F],b=v.start,V=v.count;for(let B=b,q=b+V;B<q;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new Yt,os=new Vr,Ao=new bn,Fu=new U,Eo=new U,Ro=new U,Co=new U,Fc=new U,Po=new U,Ou=new U,Io=new U,ne=class extends we{constructor(t=new Xe,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fc.fromBufferAttribute(u,t),o?Po.addScaledVector(Fc,h):Po.addScaledVector(Fc.sub(e),h))}e.add(Po)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Ao.containsPoint(os.origin)===!1&&(os.intersectSphere(Ao,Fu)===null||os.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),os.copy(t.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],A=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=A,I=S;T<I;T+=3){let R=a.getX(T),C=a.getX(T+1),F=a.getX(T+2);s=Lo(this,m,t,i,c,h,u,R,C,F),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let A=a.getX(p),S=a.getX(p+1),T=a.getX(p+2);s=Lo(this,o,t,i,c,h,u,A,S,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],A=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let T=A,I=S;T<I;T+=3){let R=T,C=T+1,F=T+2;s=Lo(this,m,t,i,c,h,u,R,C,F),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let A=p,S=p+1,T=p+2;s=Lo(this,o,t,i,c,h,u,A,S,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wp(n,t,e,i,s,r,o,a){let l;if(t.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Hi,a),l===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:n}}function Lo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Eo),n.getVertexPosition(l,Ro),n.getVertexPosition(c,Co);let h=Wp(n,t,e,i,Eo,Ro,Co,Ou);if(h){let u=new U;fs.getBarycoord(Ou,Eo,Ro,Co,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,u,new oe)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new oe)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};fs.getNormal(Eo,Ro,Co,d.normal),h.face=d,h.barycoord=u}return h}var Xi=class n extends Xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(_,p,m,A,S,T,I,R,C,F,Y){let v=T/C,b=I/F,V=T/2,B=I/2,q=R/2,nt=C+1,G=F+1,j=0,X=0,ht=new U;for(let ut=0;ut<G;ut++){let gt=ut*b-B;for(let Wt=0;Wt<nt;Wt++){let Ot=Wt*v-V;ht[_]=Ot*A,ht[p]=gt*S,ht[m]=q,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[p]=0,ht[m]=R>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Wt/C),u.push(1-ut/F),j+=1}}for(let ut=0;ut<F;ut++)for(let gt=0;gt<C;gt++){let Wt=d+gt+nt*ut,Ot=d+gt+nt*(ut+1),K=d+(gt+1)+nt*(ut+1),et=d+(gt+1)+nt*ut;l.push(Wt,Ot,et),l.push(Ot,K,et),X+=6}a.addGroup(f,X,Y),f+=X,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=ir(n[e]);for(let s in i)t[s]=i[s]}return t}function Xp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var qp={clone:ir,merge:dn},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},oa=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new U,zu=new oe,Bu=new oe,sn=class extends oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,zu,Bu),e.subVectors(Bu,zu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Ws=1,Ol=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Gs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new sn(Gs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new sn(Gs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new sn(Gs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new sn(Gs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new sn(Gs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},aa=class extends Mn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Vi});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=yn),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Oc=new U,$p=new U,Kp=new Qt,wi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oc.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new bn,Do=new U,ms=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],A=s[13],S=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,p-f,T-m).normalize(),i[1].setComponents(l+r,d+c,p+f,T+m).normalize(),i[2].setComponents(l+o,d+h,p+g,T+A).normalize(),i[3].setComponents(l-o,d-h,p-g,T-A).normalize(),i[4].setComponents(l-a,d-u,p-_,T-S).normalize(),e===Ai)i[5].setComponents(l+a,d+u,p+_,T+S).normalize();else if(e===Qo)i[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Jp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var In=class n extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let A=m*d-o;for(let S=0;S<c;S++){let T=S*u-r;g.push(T,-A,0),_.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<a;A++){let S=A+c*m,T=A+c*(m+1),I=A+1+c*(m+1),R=A+1+c*m;f.push(S,T,R),f.push(T,I,R)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`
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
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Qp,alphahash_pars_fragment:jp,alphamap_fragment:tm,alphamap_pars_fragment:em,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:cm,beginnormal_vertex:lm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:fm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:xm,color_pars_fragment:_m,color_pars_vertex:vm,color_vertex:ym,common:Mm,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:wm,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Em,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:zm,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:km,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Gm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Zm,lights_physical_fragment:$m,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:jm,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:l0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:_0,normal_vertex:v0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:w0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:E0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:z0,skinning_vertex:B0,skinnormal_vertex:k0,specularmap_fragment:V0,specularmap_pars_fragment:H0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Y0,uv_pars_vertex:Z0,uv_vertex:$0,worldpos_vertex:K0,background_vert:J0,background_frag:Q0,backgroundCube_vert:j0,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:cg,linedashed_vert:lg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:_g,meshphong_vert:vg,meshphong_frag:yg,meshphysical_vert:Mg,meshphysical_frag:bg,meshtoon_vert:Sg,meshtoon_frag:wg,points_vert:Tg,points_frag:Ag,shadow_vert:Eg,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ii={basic:{uniforms:dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:dn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:dn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:dn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:dn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:dn([ft.points,ft.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:dn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:dn([ft.common,ft.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:dn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:dn([ft.sprite,ft.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:dn([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:dn([ft.lights,ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ii.physical={uniforms:dn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Uo={r:0,b:0,g:0},cs=new ci,Ig=new Yt;function Lg(n,t,e,i,s,r,o){let a=new kt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function _(A){let S=!1,T=g(A);T===null?m(a,l):T&&T.isColor&&(m(T,1),S=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(A,S){let T=g(S);T&&(T.isCubeTexture||T.mapping===Ea)?(h===void 0&&(h=new ne(new Xi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ir(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cs.copy(S.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(cs)),h.material.toneMapped=pe.getTransfer(T.colorSpace)!==Se,(u!==T||d!==T.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ne(new In(2,2),new tn({name:"BackgroundMaterial",uniforms:ir(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=pe.getTransfer(T.colorSpace)!==Se,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,S){A.getRGB(Uo,Bf(n)),i.buffers.color.setClear(Uo.r,Uo.g,Uo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(a,l)},render:_,addToRenderList:p}}function Dg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,b,V,B,q){let nt=!1,G=u(B,V,b);r!==G&&(r=G,c(r.object)),nt=f(v,B,V,q),nt&&g(v,B,V,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,T(v,b,V,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,b,V){let B=V.wireframe===!0,q=i[v.id];q===void 0&&(q={},i[v.id]=q);let nt=q[b.id];nt===void 0&&(nt={},q[b.id]=nt);let G=nt[B];return G===void 0&&(G=d(l()),nt[B]=G),G}function d(v){let b=[],V=[],B=[];for(let q=0;q<e;q++)b[q]=0,V[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:V,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,b,V,B){let q=r.attributes,nt=b.attributes,G=0,j=V.getAttributes();for(let X in j)if(j[X].location>=0){let ut=q[X],gt=nt[X];if(gt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),ut===void 0||ut.attribute!==gt||gt&&ut.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function g(v,b,V,B){let q={},nt=b.attributes,G=0,j=V.getAttributes();for(let X in j)if(j[X].location>=0){let ut=nt[X];ut===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor));let gt={};gt.attribute=ut,ut&&ut.data&&(gt.data=ut.data),q[X]=gt,G++}r.attributes=q,r.attributesNum=G,r.index=B}function _(){let v=r.newAttributes;for(let b=0,V=v.length;b<V;b++)v[b]=0}function p(v){m(v,0)}function m(v,b){let V=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;V[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),q[v]!==b&&(n.vertexAttribDivisor(v,b),q[v]=b)}function A(){let v=r.newAttributes,b=r.enabledAttributes;for(let V=0,B=b.length;V<B;V++)b[V]!==v[V]&&(n.disableVertexAttribArray(V),b[V]=0)}function S(v,b,V,B,q,nt,G){G===!0?n.vertexAttribIPointer(v,b,V,q,nt):n.vertexAttribPointer(v,b,V,B,q,nt)}function T(v,b,V,B){_();let q=B.attributes,nt=V.getAttributes(),G=b.defaultAttributeValues;for(let j in nt){let X=nt[j];if(X.location>=0){let ht=q[j];if(ht===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),ht!==void 0){let ut=ht.normalized,gt=ht.itemSize,Wt=t.get(ht);if(Wt===void 0)continue;let Ot=Wt.buffer,K=Wt.type,et=Wt.bytesPerElement,Z=K===n.INT||K===n.UNSIGNED_INT||ht.gpuType===uh;if(ht.isInterleavedBufferAttribute){let rt=ht.data,yt=rt.stride,wt=ht.offset;if(rt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)p(X.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let Dt=0;Dt<X.locationSize;Dt++)S(X.location+Dt,gt/X.locationSize,K,ut,yt*et,(wt+gt/X.locationSize*Dt)*et,Z)}else{if(ht.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let rt=0;rt<X.locationSize;rt++)p(X.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let rt=0;rt<X.locationSize;rt++)S(X.location+rt,gt/X.locationSize,K,ut,gt*et,gt/X.locationSize*rt*et,Z)}}else if(G!==void 0){let ut=G[j];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(X.location,ut);break;case 3:n.vertexAttrib3fv(X.location,ut);break;case 4:n.vertexAttrib4fv(X.location,ut);break;default:n.vertexAttrib1fv(X.location,ut)}}}}A()}function I(){F();for(let v in i){let b=i[v];for(let V in b){let B=b[V];for(let q in B)h(B[q].object),delete B[q];delete b[V]}delete i[v]}}function R(v){if(i[v.id]===void 0)return;let b=i[v.id];for(let V in b){let B=b[V];for(let q in B)h(B[q].object),delete B[q];delete b[V]}delete i[v.id]}function C(v){for(let b in i){let V=i[b];if(V[v.id]===void 0)continue;let B=V[v.id];for(let q in B)h(B[q].object),delete B[q];delete V[v.id]}}function F(){Y(),o=!0,r!==s&&(r=s,c(r.object))}function Y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:Y,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:A}}function Ug(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)e.update(g,i,d[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ng(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let F=C===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ei&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Jn&&!F)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:I,maxSamples:R}}function Fg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new wi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let A=r?0:i,S=A*4,T=m.clippingState||null;l.value=T,T=h(g,d,S,f);for(let I=0;I!==S;++I)T[I]=e[I];m.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,T=f;S!==_;++S,T+=4)o.copy(u[S]).applyMatrix4(A,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Og(n){let t=new WeakMap;function e(o,a){return a===sl?o.mapping=js:a===rl&&(o.mapping=tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===sl||a===rl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Hr=class extends oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ys=4,ku=[.125,.215,.35,.446,.526,.582],ds=20,zc=new Hr,Vu=new kt,Bc=null,kc=0,Vc=0,Hc=!1,hs=(1+Math.sqrt(5))/2,Xs=1/hs,Hu=[new U(-hs,Xs,0),new U(hs,Xs,0),new U(-Xs,0,hs),new U(Xs,0,hs),new U(0,hs,-Xs),new U(0,hs,Xs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bc,kc,Vc),this._renderer.xr.enabled=Hc,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:vs,format:kn,colorSpace:hi,depthBuffer:!1},s=Gu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,i,s){let a=new sn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Vu),h.toneMapping=ri,h.autoClear=!1;let f=new je({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new ne(new Xi,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(Vu),_=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):A===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let S=this._cubeSize;No(s,A*S,m>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===js||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,zc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hu[(s-r-1)%Hu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ds-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ds;p>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);let m=[],A=0;for(let C=0;C<ds;++C){let F=C/_,Y=Math.exp(-F*F/2);m.push(Y),C===0?A+=Y:C<p&&(A+=2*Y)}for(let C=0;C<m.length;C++)m[C]=m[C]/A;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let T=this._sizeLods[s],I=3*T*(s>S-Ys?s-S+Ys:0),R=4*(this._cubeSize-T);No(e,I,R,3*T,2*T),l.setRenderTarget(e),l.render(u,zc)}};function zg(n){let t=[],e=[],i=[],s=n,r=n-Ys+1+ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ys?l=ku[o-n+Ys-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,A=new Float32Array(_*g*f),S=new Float32Array(p*g*f),T=new Float32Array(m*g*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,F=R>2?0:-1,Y=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];A.set(Y,_*g*R),S.set(d,p*g*R);let v=[R,R,R,R,R,R];T.set(v,m*g*R)}let I=new Xe;I.setAttribute("position",new me(A,_)),I.setAttribute("uv",new me(S,p)),I.setAttribute("faceIndex",new me(T,m)),t.push(I),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gu(n,t,e){let i=new pn(n,t,e);return i.texture.mapping=Ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bg(n,t,e){let i=new Float32Array(ds),s=new U(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Wu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Xu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function kg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===sl||l===rl,h=l===js||l===tr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ca(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ca(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hg(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let A=f.array;_=f.version;for(let S=0,T=A.length;S<T;S+=3){let I=A[S+0],R=A[S+1],C=A[S+2];d.push(I,R,R,C,C,I)}}else if(g!==void 0){let A=g.array;_=g.version;for(let S=0,T=A.length/3-1;S<T;S+=3){let I=S+0,R=S+1,C=S+2;d.push(I,R,R,C,C,I)}}else return;let p=new(Of(d)?ra:sa)(d,1);p.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gg(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function u(d,f,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let A=0;A<g;A++)m+=f[A];for(let A=0;A<_.length;A++)e.update(m,i,_[A])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xg(n,t,e){let i=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let Y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",Y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let T=a.attributes.position.count*S,I=1;T>t.maxTextureSize&&(I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let R=new Float32Array(T*I*4*u),C=new na(R,T,I,u);C.type=Jn,C.needsUpdate=!0;let F=S*4;for(let v=0;v<u;v++){let b=p[v],V=m[v],B=A[v],q=T*I*4*v;for(let nt=0;nt<b.count;nt++){let G=nt*F;f===!0&&(s.fromBufferAttribute(b,nt),R[q+G+0]=s.x,R[q+G+1]=s.y,R[q+G+2]=s.z,R[q+G+3]=0),g===!0&&(s.fromBufferAttribute(V,nt),R[q+G+4]=s.x,R[q+G+5]=s.y,R[q+G+6]=s.z,R[q+G+7]=0),_===!0&&(s.fromBufferAttribute(B,nt),R[q+G+8]=s.x,R[q+G+9]=s.y,R[q+G+10]=s.z,R[q+G+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new oe(T,I)},i.set(a,d),a.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function qg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var la=class extends Mn{constructor(t,e,i,s,r,o,a,l,c,h=$s){if(h!==$s&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=ps),i===void 0&&h===nr&&(i=er),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:De,this.minFilter=l!==void 0?l:De,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vf=new Mn,qu=new la(1,1),Hf=new na,Gf=new Fl,Wf=new aa,Yu=[],Zu=[],$u=new Float32Array(16),Ku=new Float32Array(9),Ju=new Float32Array(4);function cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ca(n,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Ju.set(i),n.uniformMatrix2fv(this.addr,!1,Ju),Ye(e,i)}}function Qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Ku.set(i),n.uniformMatrix3fv(this.addr,!1,Ku),Ye(e,i)}}function jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;$u.set(i),n.uniformMatrix4fv(this.addr,!1,$u),Ye(e,i)}}function tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qu.compareFunction=Ff,r=qu):r=Vf,e.setTexture2D(t||r,s)}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gf,s)}function hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wf,s)}function ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hf,s)}function fx(n){switch(n){case 5126:return Yg;case 35664:return Zg;case 35665:return $g;case 35666:return Kg;case 35674:return Jg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(n,t){n.uniform1fv(this.addr,t)}function px(n,t){let e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function mx(n,t){let e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function gx(n,t){let e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function xx(n,t){let e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _x(n,t){let e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vx(n,t){let e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yx(n,t){n.uniform1iv(this.addr,t)}function Mx(n,t){n.uniform2iv(this.addr,t)}function bx(n,t){n.uniform3iv(this.addr,t)}function Sx(n,t){n.uniform4iv(this.addr,t)}function wx(n,t){n.uniform1uiv(this.addr,t)}function Tx(n,t){n.uniform2uiv(this.addr,t)}function Ax(n,t){n.uniform3uiv(this.addr,t)}function Ex(n,t){n.uniform4uiv(this.addr,t)}function Rx(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vf,r[o])}function Cx(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gf,r[o])}function Px(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wf,r[o])}function Ix(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hf,r[o])}function Lx(n){switch(n){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}var Bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function Qu(n,t){n.seq.push(t),n.map[t.id]=t}function Dx(n,t,e){let i=n.name,s=i.length;for(Gc.lastIndex=0;;){let r=Gc.exec(i),o=Gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qu(e,c===void 0?new Bl(a,n,t):new kl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Vl(a),Qu(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ux=37297,Nx=0;function Fx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Ox(n){let t=pe.getPrimaries(pe.workingColorSpace),e=pe.getPrimaries(n),i;switch(t===e?i="":t===Jo&&e===Ko?i="LinearDisplayP3ToLinearSRGB":t===Ko&&e===Jo&&(i="LinearSRGBToLinearDisplayP3"),n){case hi:case Ra:return[i,"LinearTransferOETF"];case Qe:case _h:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function tf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fx(n.getShaderSource(t),o)}else return s}function zx(n,t){let e=Ox(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Bx(n,t){let e;switch(t){case cp:e="Linear";break;case lp:e="Reinhard";break;case hp:e="Cineon";break;case up:e="ACESFilmic";break;case dp:e="AgX";break;case pp:e="Neutral";break;case fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new U;function kx(){pe.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Hx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Or(n){return n!==""}function ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(n){return n.replace(Wx,qx)}var Xx=new Map;function qx(n,t){let e=Jt[t];if(e===void 0){let i=Xx.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(Yx,Zx)}function Zx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $x(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Aa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function Kx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case tr:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Qx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hh:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case ap:t="ENVMAP_BLENDING_ADD";break}return t}function jx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function t1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$x(e),c=Kx(e),h=Jx(e),u=Qx(e),d=jx(e),f=Vx(e),g=Hx(r),_=s.createProgram(),p,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`)):(p=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ri?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,zx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=Hl(o),o=ef(o,e),o=nf(o,e),a=Hl(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=A+p+o,T=A+m+a,I=ju(s,s.VERTEX_SHADER,S),R=ju(s,s.FRAGMENT_SHADER,T);s.attachShader(_,I),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(b){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(I).trim(),q=s.getShaderInfoLog(R).trim(),nt=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(nt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,R);else{let j=tf(s,I,"vertex"),X=tf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+j+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||q==="")&&(G=!1);G&&(b.diagnostics={runnable:nt,programLog:V,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(I),s.deleteShader(R),F=new Js(s,_),Y=Gx(s,_)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let Y;this.getAttributes=function(){return Y===void 0&&C(this),Y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Ux)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=R,this}var e1=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wl(t),e.set(t,i)),i}},Wl=class{constructor(t){this.id=e1++,this.code=t,this.usedTimes=0}};function n1(n,t,e,i,s,r,o){let a=new ia,l=new Gl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,V,B,q){let nt=B.fog,G=q.geometry,j=v.isMeshStandardMaterial?B.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||j),ht=X&&X.mapping===Ea?X.image.height:null,ut=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Wt=gt!==void 0?gt.length:0,Ot=0;G.morphAttributes.position!==void 0&&(Ot=1),G.morphAttributes.normal!==void 0&&(Ot=2),G.morphAttributes.color!==void 0&&(Ot=3);let K,et,Z,rt;if(ut){let xn=ii[ut];K=xn.vertexShader,et=xn.fragmentShader}else K=v.vertexShader,et=v.fragmentShader,l.update(v),Z=l.getVertexShaderID(v),rt=l.getFragmentShaderID(v);let yt=n.getRenderTarget(),wt=q.isInstancedMesh===!0,Dt=q.isBatchedMesh===!0,Kt=!!v.map,Xt=!!v.matcap,L=!!X,Be=!!v.aoMap,qt=!!v.lightMap,te=!!v.bumpMap,It=!!v.normalMap,he=!!v.displacementMap,bt=!!v.emissiveMap,E=!!v.metalnessMap,M=!!v.roughnessMap,k=v.anisotropy>0,J=v.clearcoat>0,ot=v.dispersion>0,$=v.iridescence>0,Tt=v.sheen>0,dt=v.transmission>0,_t=k&&!!v.anisotropyMap,re=J&&!!v.clearcoatMap,st=J&&!!v.clearcoatNormalMap,Mt=J&&!!v.clearcoatRoughnessMap,Nt=$&&!!v.iridescenceMap,Pt=$&&!!v.iridescenceThicknessMap,vt=Tt&&!!v.sheenColorMap,ee=Tt&&!!v.sheenRoughnessMap,Gt=!!v.specularMap,ge=!!v.specularColorMap,y=!!v.specularIntensityMap,D=dt&&!!v.transmissionMap,P=dt&&!!v.thicknessMap,z=!!v.gradientMap,tt=!!v.alphaMap,at=v.alphaTest>0,Lt=!!v.alphaHash,_e=!!v.extensions,an=ri;v.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(an=n.toneMapping);let se={shaderID:ut,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:et,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Dt,batchingColor:Dt&&q._colorsTexture!==null,instancing:wt,instancingColor:wt&&q.instanceColor!==null,instancingMorph:wt&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:hi,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:Xt,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:ht,aoMap:Be,lightMap:qt,bumpMap:te,normalMap:It,displacementMap:f&&he,emissiveMap:bt,normalMapObjectSpace:It&&v.normalMapType===vp,normalMapTangentSpace:It&&v.normalMapType===Nf,metalnessMap:E,roughnessMap:M,anisotropy:k,anisotropyMap:_t,clearcoat:J,clearcoatMap:re,clearcoatNormalMap:st,clearcoatRoughnessMap:Mt,dispersion:ot,iridescence:$,iridescenceMap:Nt,iridescenceThicknessMap:Pt,sheen:Tt,sheenColorMap:vt,sheenRoughnessMap:ee,specularMap:Gt,specularColorMap:ge,specularIntensityMap:y,transmission:dt,transmissionMap:D,thicknessMap:P,gradientMap:z,opaque:v.transparent===!1&&v.blending===Zs&&v.alphaToCoverage===!1,alphaMap:tt,alphaTest:at,alphaHash:Lt,combine:v.combine,mapUv:Kt&&p(v.map.channel),aoMapUv:Be&&p(v.aoMap.channel),lightMapUv:qt&&p(v.lightMap.channel),bumpMapUv:te&&p(v.bumpMap.channel),normalMapUv:It&&p(v.normalMap.channel),displacementMapUv:he&&p(v.displacementMap.channel),emissiveMapUv:bt&&p(v.emissiveMap.channel),metalnessMapUv:E&&p(v.metalnessMap.channel),roughnessMapUv:M&&p(v.roughnessMap.channel),anisotropyMapUv:_t&&p(v.anisotropyMap.channel),clearcoatMapUv:re&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:Gt&&p(v.specularMap.channel),specularColorMapUv:ge&&p(v.specularColorMap.channel),specularIntensityMapUv:y&&p(v.specularIntensityMap.channel),transmissionMapUv:D&&p(v.transmissionMap.channel),thicknessMapUv:P&&p(v.thicknessMap.channel),alphaMapUv:tt&&p(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(It||k),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(Kt||tt),fog:!!nt,useFog:v.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:q.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:Ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:an,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===rn,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_e&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&v.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function A(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let V in v.defines)b.push(V),b.push(v.defines[V]);return v.isRawShaderMaterial===!1&&(S(b,v),T(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function T(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),v.push(a.mask)}function I(v){let b=_[v.type],V;if(b){let B=ii[b];V=qp.clone(B.uniforms)}else V=v.uniforms;return V}function R(v,b){let V;for(let B=0,q=h.length;B<q;B++){let nt=h[B];if(nt.cacheKey===b){V=nt,++V.usedTimes;break}}return V===void 0&&(V=new t1(n,b,v,r),h.push(V)),V}function C(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function F(v){l.remove(v)}function Y(){l.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:I,acquireProgram:R,releaseProgram:C,releaseShaderCache:F,programs:h,dispose:Y}}function i1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function of(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function af(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||s1),i.length>1&&i.sort(d||of),s.length>1&&s.sort(d||of)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function r1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new af,n.set(i,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function o1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new kt};break;case"SpotLight":e={position:new U,direction:new U,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function a1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var c1=0;function l1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h1(n){let t=new o1,e=a1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Yt,o=new Yt;function a(c){let h=0,u=0,d=0;for(let Y=0;Y<9;Y++)i.probe[Y].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,A=0,S=0,T=0,I=0,R=0,C=0;c.sort(l1);for(let Y=0,v=c.length;Y<v;Y++){let b=c[Y],V=b.color,B=b.intensity,q=b.distance,nt=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=V.r*B,u+=V.g*B,d+=V.b*B;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],B);C++}else if(b.isDirectionalLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let j=b.shadow,X=e.get(b);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=nt,i.directionalShadowMatrix[f]=b.shadow.matrix,A++}i.directional[f]=G,f++}else if(b.isSpotLight){let G=t.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(V).multiplyScalar(B),G.distance=q,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[_]=G;let j=b.shadow;if(b.map&&(i.spotLightMap[I]=b.map,I++,j.updateMatrices(b),b.castShadow&&R++),i.spotLightMatrix[_]=j.matrix,b.castShadow){let X=e.get(b);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=nt,T++}_++}else if(b.isRectAreaLight){let G=t.get(b);G.color.copy(V).multiplyScalar(B),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=G,p++}else if(b.isPointLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let j=b.shadow,X=e.get(b);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=b.shadow.matrix,S++}i.point[g]=G,g++}else if(b.isHemisphereLight){let G=t.get(b);G.skyColor.copy(b.color).multiplyScalar(B),G.groundColor.copy(b.groundColor).multiplyScalar(B),i.hemi[m]=G,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==f||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==p||F.hemiLength!==m||F.numDirectionalShadows!==A||F.numPointShadows!==S||F.numSpotShadows!==T||F.numSpotMaps!==I||F.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+I-R,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,F.directionalLength=f,F.pointLength=g,F.spotLength=_,F.rectAreaLength=p,F.hemiLength=m,F.numDirectionalShadows=A,F.numPointShadows=S,F.numSpotShadows=T,F.numSpotMaps=I,F.numLightProbes=C,i.version=c1++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){let S=c[m];if(S.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(S.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let T=i.rectArea[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function cf(n){let t=new h1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function u1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cf(n),t.set(s,[a])):r>=o.length?(a=new cf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xl=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d1=`uniform sampler2D shadow_pass;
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
}`;function p1(n,t,e){let i=new ms,s=new oe,r=new oe,o=new le,a=new Xl({depthPacking:_p}),l=new ql,c={},h=e.maxTextureSize,u={[Hi]:on,[on]:Hi,[rn]:rn},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:f1,fragmentShader:d1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let m=this.type;this.render=function(R,C,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let Y=n.getRenderTarget(),v=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Vi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=m!==Si&&this.type===Si,q=m===Si&&this.type!==Si;for(let nt=0,G=R.length;nt<G;nt++){let j=R[nt],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ht=X.getFrameExtents();if(s.multiply(ht),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,X.mapSize.y=r.y)),X.map===null||B===!0||q===!0){let gt=this.type!==Si?{minFilter:De,magFilter:De}:{};X.map!==null&&X.map.dispose(),X.map=new pn(s.x,s.y,gt),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ut=X.getViewportCount();for(let gt=0;gt<ut;gt++){let Wt=X.getViewport(gt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),V.viewport(o),X.updateMatrices(j,gt),i=X.getFrustum(),T(C,F,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Si&&A(X,F),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(Y,v,b)};function A(R,C){let F=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,F,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,F,f,_,null)}function S(R,C,F,Y){let v=null,b=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)v=b;else if(v=F.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let V=v.uuid,B=C.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let nt=q[B];nt===void 0&&(nt=v.clone(),q[B]=nt,C.addEventListener("dispose",I)),v=nt}if(v.visible=C.visible,v.wireframe=C.wireframe,Y===Si?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let V=n.properties.get(v);V.light=F}return v}function T(R,C,F,Y,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Si)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let B=t.update(R),q=R.material;if(Array.isArray(q)){let nt=B.groups;for(let G=0,j=nt.length;G<j;G++){let X=nt[G],ht=q[X.materialIndex];if(ht&&ht.visible){let ut=S(R,ht,Y,v);R.onBeforeShadow(n,R,C,F,B,ut,X),n.renderBufferDirect(F,null,B,ut,R,X),R.onAfterShadow(n,R,C,F,B,ut,X)}}}else if(q.visible){let nt=S(R,q,Y,v);R.onBeforeShadow(n,R,C,F,B,nt,null),n.renderBufferDirect(F,null,B,nt,R,null),R.onAfterShadow(n,R,C,F,B,nt,null)}}let V=R.children;for(let B=0,q=V.length;B<q;B++)T(V[B],C,F,Y,v)}function I(R){R.target.removeEventListener("dispose",I);for(let F in c){let Y=c[F],v=R.target.uuid;v in Y&&(Y[v].dispose(),delete Y[v])}}}var m1={[Jc]:Qc,[jc]:nl,[tl]:il,[Qs]:el,[Qc]:Jc,[nl]:jc,[il]:tl,[el]:Qs};function g1(n){function t(){let y=!1,D=new le,P=null,z=new le(0,0,0,0);return{setMask:function(tt){P!==tt&&!y&&(n.colorMask(tt,tt,tt,tt),P=tt)},setLocked:function(tt){y=tt},setClear:function(tt,at,Lt,_e,an){an===!0&&(tt*=_e,at*=_e,Lt*=_e),D.set(tt,at,Lt,_e),z.equals(D)===!1&&(n.clearColor(tt,at,Lt,_e),z.copy(D))},reset:function(){y=!1,P=null,z.set(-1,0,0,0)}}}function e(){let y=!1,D=!1,P=null,z=null,tt=null;return{setReversed:function(at){D=at},setTest:function(at){at?Z(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(at){P!==at&&!y&&(n.depthMask(at),P=at)},setFunc:function(at){if(D&&(at=m1[at]),z!==at){switch(at){case Jc:n.depthFunc(n.NEVER);break;case Qc:n.depthFunc(n.ALWAYS);break;case jc:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case tl:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}z=at}},setLocked:function(at){y=at},setClear:function(at){tt!==at&&(n.clearDepth(at),tt=at)},reset:function(){y=!1,P=null,z=null,tt=null}}}function i(){let y=!1,D=null,P=null,z=null,tt=null,at=null,Lt=null,_e=null,an=null;return{setTest:function(se){y||(se?Z(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(se){D!==se&&!y&&(n.stencilMask(se),D=se)},setFunc:function(se,xn,xi){(P!==se||z!==xn||tt!==xi)&&(n.stencilFunc(se,xn,xi),P=se,z=xn,tt=xi)},setOp:function(se,xn,xi){(at!==se||Lt!==xn||_e!==xi)&&(n.stencilOp(se,xn,xi),at=se,Lt=xn,_e=xi)},setLocked:function(se){y=se},setClear:function(se){an!==se&&(n.clearStencil(se),an=se)},reset:function(){y=!1,D=null,P=null,z=null,tt=null,at=null,Lt=null,_e=null,an=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,p=null,m=null,A=null,S=null,T=null,I=null,R=new kt(0,0,0),C=0,F=!1,Y=null,v=null,b=null,V=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,G=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),nt=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),nt=G>=2);let X=null,ht={},ut=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),Wt=new le().fromArray(ut),Ot=new le().fromArray(gt);function K(y,D,P,z){let tt=new Uint8Array(4),at=n.createTexture();n.bindTexture(y,at),n.texParameteri(y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<P;Lt++)y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY?n.texImage3D(D,0,n.RGBA,1,1,z,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(D+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return at}let et={};et[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),r.setFunc(Qs),qt(!1),te(du),Z(n.CULL_FACE),L(Vi);function Z(y){c[y]!==!0&&(n.enable(y),c[y]=!0)}function rt(y){c[y]!==!1&&(n.disable(y),c[y]=!1)}function yt(y,D){return h[y]!==D?(n.bindFramebuffer(y,D),h[y]=D,y===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=D),y===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=D),!0):!1}function wt(y,D){let P=d,z=!1;if(y){P=u.get(D),P===void 0&&(P=[],u.set(D,P));let tt=y.textures;if(P.length!==tt.length||P[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Lt=tt.length;at<Lt;at++)P[at]=n.COLOR_ATTACHMENT0+at;P.length=tt.length,z=!0}}else P[0]!==n.BACK&&(P[0]=n.BACK,z=!0);z&&n.drawBuffers(P)}function Dt(y){return f!==y?(n.useProgram(y),f=y,!0):!1}let Kt={[us]:n.FUNC_ADD,[Gd]:n.FUNC_SUBTRACT,[Wd]:n.FUNC_REVERSE_SUBTRACT};Kt[Xd]=n.MIN,Kt[qd]=n.MAX;let Xt={[Yd]:n.ZERO,[Zd]:n.ONE,[$d]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Jd]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[Kc]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[Qd]:n.ONE_MINUS_DST_ALPHA,[np]:n.CONSTANT_COLOR,[ip]:n.ONE_MINUS_CONSTANT_COLOR,[sp]:n.CONSTANT_ALPHA,[rp]:n.ONE_MINUS_CONSTANT_ALPHA};function L(y,D,P,z,tt,at,Lt,_e,an,se){if(y===Vi){g===!0&&(rt(n.BLEND),g=!1);return}if(g===!1&&(Z(n.BLEND),g=!0),y!==Hd){if(y!==_||se!==F){if((p!==us||S!==us)&&(n.blendEquation(n.FUNC_ADD),p=us,S=us),se)switch(y){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}m=null,A=null,T=null,I=null,R.set(0,0,0),C=0,_=y,F=se}return}tt=tt||D,at=at||P,Lt=Lt||z,(D!==p||tt!==S)&&(n.blendEquationSeparate(Kt[D],Kt[tt]),p=D,S=tt),(P!==m||z!==A||at!==T||Lt!==I)&&(n.blendFuncSeparate(Xt[P],Xt[z],Xt[at],Xt[Lt]),m=P,A=z,T=at,I=Lt),(_e.equals(R)===!1||an!==C)&&(n.blendColor(_e.r,_e.g,_e.b,an),R.copy(_e),C=an),_=y,F=!1}function Be(y,D){y.side===rn?rt(n.CULL_FACE):Z(n.CULL_FACE);let P=y.side===on;D&&(P=!P),qt(P),y.blending===Zs&&y.transparent===!1?L(Vi):L(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),r.setFunc(y.depthFunc),r.setTest(y.depthTest),r.setMask(y.depthWrite),s.setMask(y.colorWrite);let z=y.stencilWrite;o.setTest(z),z&&(o.setMask(y.stencilWriteMask),o.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),o.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),he(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(y){Y!==y&&(y?n.frontFace(n.CW):n.frontFace(n.CCW),Y=y)}function te(y){y!==Bd?(Z(n.CULL_FACE),y!==v&&(y===du?n.cullFace(n.BACK):y===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),v=y}function It(y){y!==b&&(nt&&n.lineWidth(y),b=y)}function he(y,D,P){y?(Z(n.POLYGON_OFFSET_FILL),(V!==D||B!==P)&&(n.polygonOffset(D,P),V=D,B=P)):rt(n.POLYGON_OFFSET_FILL)}function bt(y){y?Z(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function E(y){y===void 0&&(y=n.TEXTURE0+q-1),X!==y&&(n.activeTexture(y),X=y)}function M(y,D,P){P===void 0&&(X===null?P=n.TEXTURE0+q-1:P=X);let z=ht[P];z===void 0&&(z={type:void 0,texture:void 0},ht[P]=z),(z.type!==y||z.texture!==D)&&(X!==P&&(n.activeTexture(P),X=P),n.bindTexture(y,D||et[y]),z.type=y,z.texture=D)}function k(){let y=ht[X];y!==void 0&&y.type!==void 0&&(n.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function re(){try{n.texStorage2D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function st(){try{n.texStorage3D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Nt(){try{n.texImage3D.apply(n,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function Pt(y){Wt.equals(y)===!1&&(n.scissor(y.x,y.y,y.z,y.w),Wt.copy(y))}function vt(y){Ot.equals(y)===!1&&(n.viewport(y.x,y.y,y.z,y.w),Ot.copy(y))}function ee(y,D){let P=l.get(D);P===void 0&&(P=new WeakMap,l.set(D,P));let z=P.get(y);z===void 0&&(z=n.getUniformBlockIndex(D,y.name),P.set(y,z))}function Gt(y,D){let z=l.get(D).get(y);a.get(D)!==z&&(n.uniformBlockBinding(D,z,y.__bindingPointIndex),a.set(D,z))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},X=null,ht={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,p=null,m=null,A=null,S=null,T=null,I=null,R=new kt(0,0,0),C=0,F=!1,Y=null,v=null,b=null,V=null,B=null,Wt.set(0,0,n.canvas.width,n.canvas.height),Ot.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Z,disable:rt,bindFramebuffer:yt,drawBuffers:wt,useProgram:Dt,setBlending:L,setMaterial:Be,setFlipSided:qt,setCullFace:te,setLineWidth:It,setPolygonOffset:he,setScissorTest:bt,activeTexture:E,bindTexture:M,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:ot,texImage2D:Mt,texImage3D:Nt,updateUBOMapping:ee,uniformBlockBinding:Gt,texStorage2D:re,texStorage3D:st,texSubImage2D:$,texSubImage3D:Tt,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Pt,viewport:vt,reset:ge}}function lf(n,t,e,i){let s=x1(i);switch(e){case Cf:return n*t;case If:return n*t;case Lf:return n*t*2;case ph:return n*t/s.components*s.byteLength;case mh:return n*t/s.components*s.byteLength;case Df:return n*t*2/s.components*s.byteLength;case gh:return n*t*2/s.components*s.byteLength;case Pf:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case xh:return n*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:case hl:return Math.max(n,16)*Math.max(t,8)/4;case al:case ll:return Math.max(n,8)*Math.max(t,8)/2;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qo:case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Uf:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Il:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x1(n){switch(n){case Ei:case Af:return{byteLength:1,components:1};case kr:case Ef:case vs:return{byteLength:2,components:1};case fh:case dh:return{byteLength:2,components:4};case ps:case uh:case Jn:return{byteLength:4,components:1};case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function _1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return f?new OffscreenCanvas(E,M):ta("canvas")}function _(E,M,k){let J=1,ot=bt(E);if((ot.width>k||ot.height>k)&&(J=k/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let $=Math.floor(J*ot.width),Tt=Math.floor(J*ot.height);u===void 0&&(u=g($,Tt));let dt=M?g($,Tt):u;return dt.width=$,dt.height=Tt,dt.getContext("2d").drawImage(E,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+$+"x"+Tt+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),E;return E}function p(E){return E.generateMipmaps&&E.minFilter!==De&&E.minFilter!==yn}function m(E){n.generateMipmap(E)}function A(E,M,k,J,ot=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=M;if(M===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),M===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),M===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),M===n.RGBA){let Tt=ot?$o:pe.getTransfer(J);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Tt===Se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function S(E,M){let k;return E?M===null||M===ps||M===er?k=n.DEPTH24_STENCIL8:M===Jn?k=n.DEPTH32F_STENCIL8:M===kr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ps||M===er?k=n.DEPTH_COMPONENT24:M===Jn?k=n.DEPTH_COMPONENT32F:M===kr&&(k=n.DEPTH_COMPONENT16),k}function T(E,M){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==De&&E.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function I(E){let M=E.target;M.removeEventListener("dispose",I),C(M),M.isVideoTexture&&h.delete(M)}function R(E){let M=E.target;M.removeEventListener("dispose",R),Y(M)}function C(E){let M=i.get(E);if(M.__webglInit===void 0)return;let k=E.source,J=d.get(k);if(J){let ot=J[M.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&F(E),Object.keys(J).length===0&&d.delete(k)}i.remove(E)}function F(E){let M=i.get(E);n.deleteTexture(M.__webglTexture);let k=E.source,J=d.get(k);delete J[M.__cacheKey],o.memory.textures--}function Y(E){let M=i.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ot=0;ot<M.__webglFramebuffer[J].length;ot++)n.deleteFramebuffer(M.__webglFramebuffer[J][ot]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=E.textures;for(let J=0,ot=k.length;J<ot;J++){let $=i.get(k[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(k[J])}i.remove(E)}let v=0;function b(){v=0}function V(){let E=v;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),v+=1,E}function B(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function q(E,M){let k=i.get(E);if(E.isVideoTexture&&It(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(k,E,M);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function nt(E,M){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Ot(k,E,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function G(E,M){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Ot(k,E,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function j(E,M){let k=i.get(E);if(E.version>0&&k.__version!==E.version){K(k,E,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let X={[Br]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},ht={[De]:n.NEAREST,[gp]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},ut={[yp]:n.NEVER,[Ap]:n.ALWAYS,[Mp]:n.LESS,[Ff]:n.LEQUAL,[bp]:n.EQUAL,[Tp]:n.GEQUAL,[Sp]:n.GREATER,[wp]:n.NOTEQUAL};function gt(E,M){if(M.type===Jn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===dc||M.magFilter===go||M.magFilter===Kn||M.minFilter===yn||M.minFilter===dc||M.minFilter===go||M.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,X[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,X[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,X[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ht[M.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===De||M.minFilter!==go&&M.minFilter!==Kn||M.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Wt(E,M){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",I));let J=M.source,ot=d.get(J);ot===void 0&&(ot={},d.set(J,ot));let $=B(M);if($!==E.__cacheKey){ot[$]===void 0&&(ot[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ot[$].usedTimes++;let Tt=ot[E.__cacheKey];Tt!==void 0&&(ot[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&F(M)),E.__cacheKey=$,E.__webglTexture=ot[$].texture}return k}function Ot(E,M,k){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let ot=Wt(E,M),$=M.source;e.bindTexture(J,E.__webglTexture,n.TEXTURE0+k);let Tt=i.get($);if($.version!==Tt.__version||ot===!0){e.activeTexture(n.TEXTURE0+k);let dt=pe.getPrimaries(pe.workingColorSpace),_t=M.colorSpace===ki?null:pe.getPrimaries(M.colorSpace),re=M.colorSpace===ki||dt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let st=_(M.image,!1,s.maxTextureSize);st=he(M,st);let Mt=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type),Pt=A(M.internalFormat,Mt,Nt,M.colorSpace,M.isVideoTexture);gt(J,M);let vt,ee=M.mipmaps,Gt=M.isVideoTexture!==!0,ge=Tt.__version===void 0||ot===!0,y=$.dataReady,D=T(M,st);if(M.isDepthTexture)Pt=S(M.format===nr,M.type),ge&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Pt,st.width,st.height,0,Mt,Nt,null));else if(M.isDataTexture)if(ee.length>0){Gt&&ge&&e.texStorage2D(n.TEXTURE_2D,D,Pt,ee[0].width,ee[0].height);for(let P=0,z=ee.length;P<z;P++)vt=ee[P],Gt?y&&e.texSubImage2D(n.TEXTURE_2D,P,0,0,vt.width,vt.height,Mt,Nt,vt.data):e.texImage2D(n.TEXTURE_2D,P,Pt,vt.width,vt.height,0,Mt,Nt,vt.data);M.generateMipmaps=!1}else Gt?(ge&&e.texStorage2D(n.TEXTURE_2D,D,Pt,st.width,st.height),y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,Mt,Nt,st.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,st.width,st.height,0,Mt,Nt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Gt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,D,Pt,ee[0].width,ee[0].height,st.depth);for(let P=0,z=ee.length;P<z;P++)if(vt=ee[P],M.format!==kn)if(Mt!==null)if(Gt){if(y)if(M.layerUpdates.size>0){let tt=lf(vt.width,vt.height,M.format,M.type);for(let at of M.layerUpdates){let Lt=vt.data.subarray(at*tt/vt.data.BYTES_PER_ELEMENT,(at+1)*tt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,at,vt.width,vt.height,1,Mt,Lt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,vt.width,vt.height,st.depth,Mt,vt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,P,Pt,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,P,0,0,0,vt.width,vt.height,st.depth,Mt,Nt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,P,Pt,vt.width,vt.height,st.depth,0,Mt,Nt,vt.data)}else{Gt&&ge&&e.texStorage2D(n.TEXTURE_2D,D,Pt,ee[0].width,ee[0].height);for(let P=0,z=ee.length;P<z;P++)vt=ee[P],M.format!==kn?Mt!==null?Gt?y&&e.compressedTexSubImage2D(n.TEXTURE_2D,P,0,0,vt.width,vt.height,Mt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,P,Pt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?y&&e.texSubImage2D(n.TEXTURE_2D,P,0,0,vt.width,vt.height,Mt,Nt,vt.data):e.texImage2D(n.TEXTURE_2D,P,Pt,vt.width,vt.height,0,Mt,Nt,vt.data)}else if(M.isDataArrayTexture)if(Gt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,D,Pt,st.width,st.height,st.depth),y)if(M.layerUpdates.size>0){let P=lf(st.width,st.height,M.format,M.type);for(let z of M.layerUpdates){let tt=st.data.subarray(z*P/st.data.BYTES_PER_ELEMENT,(z+1)*P/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,z,st.width,st.height,1,Mt,Nt,tt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Nt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,Mt,Nt,st.data);else if(M.isData3DTexture)Gt?(ge&&e.texStorage3D(n.TEXTURE_3D,D,Pt,st.width,st.height,st.depth),y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Nt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,Mt,Nt,st.data);else if(M.isFramebufferTexture){if(ge)if(Gt)e.texStorage2D(n.TEXTURE_2D,D,Pt,st.width,st.height);else{let P=st.width,z=st.height;for(let tt=0;tt<D;tt++)e.texImage2D(n.TEXTURE_2D,tt,Pt,P,z,0,Mt,Nt,null),P>>=1,z>>=1}}else if(ee.length>0){if(Gt&&ge){let P=bt(ee[0]);e.texStorage2D(n.TEXTURE_2D,D,Pt,P.width,P.height)}for(let P=0,z=ee.length;P<z;P++)vt=ee[P],Gt?y&&e.texSubImage2D(n.TEXTURE_2D,P,0,0,Mt,Nt,vt):e.texImage2D(n.TEXTURE_2D,P,Pt,Mt,Nt,vt);M.generateMipmaps=!1}else if(Gt){if(ge){let P=bt(st);e.texStorage2D(n.TEXTURE_2D,D,Pt,P.width,P.height)}y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Nt,st)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Mt,Nt,st);p(M)&&m(J),Tt.__version=$.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function K(E,M,k){if(M.image.length!==6)return;let J=Wt(E,M),ot=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let $=i.get(ot);if(ot.version!==$.__version||J===!0){e.activeTexture(n.TEXTURE0+k);let Tt=pe.getPrimaries(pe.workingColorSpace),dt=M.colorSpace===ki?null:pe.getPrimaries(M.colorSpace),_t=M.colorSpace===ki||Tt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let re=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let z=0;z<6;z++)!re&&!st?Mt[z]=_(M.image[z],!0,s.maxCubemapSize):Mt[z]=st?M.image[z].image:M.image[z],Mt[z]=he(M,Mt[z]);let Nt=Mt[0],Pt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),ee=A(M.internalFormat,Pt,vt,M.colorSpace),Gt=M.isVideoTexture!==!0,ge=$.__version===void 0||J===!0,y=ot.dataReady,D=T(M,Nt);gt(n.TEXTURE_CUBE_MAP,M);let P;if(re){Gt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,D,ee,Nt.width,Nt.height);for(let z=0;z<6;z++){P=Mt[z].mipmaps;for(let tt=0;tt<P.length;tt++){let at=P[tt];M.format!==kn?Pt!==null?Gt?y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt,0,0,at.width,at.height,Pt,at.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt,ee,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt,0,0,at.width,at.height,Pt,vt,at.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt,ee,at.width,at.height,0,Pt,vt,at.data)}}}else{if(P=M.mipmaps,Gt&&ge){P.length>0&&D++;let z=bt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,D,ee,z.width,z.height)}for(let z=0;z<6;z++)if(st){Gt?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Mt[z].width,Mt[z].height,Pt,vt,Mt[z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ee,Mt[z].width,Mt[z].height,0,Pt,vt,Mt[z].data);for(let tt=0;tt<P.length;tt++){let Lt=P[tt].image[z].image;Gt?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt+1,0,0,Lt.width,Lt.height,Pt,vt,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt+1,ee,Lt.width,Lt.height,0,Pt,vt,Lt.data)}}else{Gt?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Pt,vt,Mt[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ee,Pt,vt,Mt[z]);for(let tt=0;tt<P.length;tt++){let at=P[tt];Gt?y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt+1,0,0,Pt,vt,at.image[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,tt+1,ee,Pt,vt,at.image[z])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),$.__version=ot.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function et(E,M,k,J,ot,$){let Tt=r.convert(k.format,k.colorSpace),dt=r.convert(k.type),_t=A(k.internalFormat,Tt,dt,k.colorSpace);if(!i.get(M).__hasExternalTextures){let st=Math.max(1,M.width>>$),Mt=Math.max(1,M.height>>$);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,$,_t,st,Mt,M.depth,0,Tt,dt,null):e.texImage2D(ot,$,_t,st,Mt,0,Tt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),te(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ot,i.get(k).__webglTexture,0,qt(M)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ot,i.get(k).__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(E,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){let J=M.depthTexture,ot=J&&J.isDepthTexture?J.type:null,$=S(M.stencilBuffer,ot),Tt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=qt(M);te(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,$,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,E)}else{let J=M.textures;for(let ot=0;ot<J.length;ot++){let $=J[ot],Tt=r.convert($.format,$.colorSpace),dt=r.convert($.type),_t=A($.internalFormat,Tt,dt,$.colorSpace),re=qt(M);k&&te(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,_t,M.width,M.height):te(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,_t,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_t,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let J=i.get(M.depthTexture).__webglTexture,ot=qt(M);if(M.depthTexture.format===$s)te(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(M.depthTexture.format===nr)te(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function yt(E){let M=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let ot=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),M.__depthDisposeCallback=ot}M.__boundDepthTexture=J}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");rt(M.__webglFramebuffer,E)}else if(k){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),Z(M.__webglDepthbuffer[J],E,!1);else{let ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Z(M.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(E,M,k){let J=i.get(E);M!==void 0&&et(J.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&yt(E)}function Dt(E){let M=E.texture,k=i.get(E),J=i.get(M);E.addEventListener("dispose",R);let ot=E.textures,$=E.isWebGLCubeRenderTarget===!0,Tt=ot.length>1;if(Tt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[dt]=[];for(let _t=0;_t<M.mipmaps.length;_t++)k.__webglFramebuffer[dt][_t]=n.createFramebuffer()}else k.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)k.__webglFramebuffer[dt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let dt=0,_t=ot.length;dt<_t;dt++){let re=i.get(ot[dt]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&te(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){let _t=ot[dt];k.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[dt]);let re=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),Mt=A(_t.internalFormat,re,st,_t.colorSpace,E.isXRRenderTarget===!0),Nt=qt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Mt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,k.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),gt(n.TEXTURE_CUBE_MAP,M);for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)et(k.__webglFramebuffer[dt][_t],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else et(k.__webglFramebuffer[dt],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);p(M)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let dt=0,_t=ot.length;dt<_t;dt++){let re=ot[dt],st=i.get(re);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),gt(n.TEXTURE_2D,re),et(k.__webglFramebuffer,E,re,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),p(re)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),gt(dt,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)et(k.__webglFramebuffer[_t],E,M,n.COLOR_ATTACHMENT0,dt,_t);else et(k.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,dt,0);p(M)&&m(dt),e.unbindTexture()}E.depthBuffer&&yt(E)}function Kt(E){let M=E.textures;for(let k=0,J=M.length;k<J;k++){let ot=M[k];if(p(ot)){let $=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Tt=i.get(ot).__webglTexture;e.bindTexture($,Tt),m($),e.unbindTexture()}}}let Xt=[],L=[];function Be(E){if(E.samples>0){if(te(E)===!1){let M=E.textures,k=E.width,J=E.height,ot=n.COLOR_BUFFER_BIT,$=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(E),dt=M.length>1;if(dt)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);let re=i.get(M[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,k,J,0,0,k,J,ot,n.NEAREST),l===!0&&(Xt.length=0,L.length=0,Xt.push(n.COLOR_ATTACHMENT0+_t),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Xt.push($),L.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);let re=i.get(M[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,re,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function qt(E){return Math.min(s.maxSamples,E.samples)}function te(E){let M=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function he(E,M){let k=E.colorSpace,J=E.format,ot=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==hi&&k!==ki&&(pe.getTransfer(k)===Se?(J!==kn||ot!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=b,this.setTexture2D=q,this.setTexture2DArray=nt,this.setTexture3D=G,this.setTextureCube=j,this.rebindTextures=wt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=te}function v1(n,t){function e(i,s=ki){let r,o=pe.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.BYTE;if(i===Ef)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===uh)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Pf)return n.RGB;if(i===kn)return n.RGBA;if(i===If)return n.LUMINANCE;if(i===Lf)return n.LUMINANCE_ALPHA;if(i===$s)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===ph)return n.RED;if(i===mh)return n.RED_INTEGER;if(i===Df)return n.RG;if(i===gh)return n.RG_INTEGER;if(i===xh)return n.RGBA_INTEGER;if(i===Ho||i===Go||i===Wo||i===Xo)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===cl||i===ll||i===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===fl||i===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===fl)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===Al||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qo||i===Rl||i===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qo)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uf||i===Pl||i===Il||i===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},si=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},y1={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},M1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:M1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Zl,p=e.getContextAttributes(),m=null,A=null,S=[],T=[],I=new oe,R=null,C=new sn;C.layers.enable(1),C.viewport=new le;let F=new sn;F.layers.enable(2),F.viewport=new le;let Y=[C,F],v=new Yl;v.layers.enable(1),v.layers.enable(2);let b=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=S[K];return et===void 0&&(et=new zr,S[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=S[K];return et===void 0&&(et=new zr,S[K]=et),et.getGripSpace()},this.getHand=function(K){let et=S[K];return et===void 0&&(et=new zr,S[K]=et),et.getHandSpace()};function B(K){let et=T.indexOf(K.inputSource);if(et===-1)return;let Z=S[et];Z!==void 0&&(Z.update(K.inputSource,K.frame,c||o),Z.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",nt);for(let K=0;K<S.length;K++){let et=T[K];et!==null&&(T[K]=null,S[K].disconnect(et))}b=null,V=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,A=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",q),s.addEventListener("inputsourceschange",nt),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new pn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,Z=null,rt=null;p.depth&&(rt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?nr:$s,Z=p.stencil?er:ps);let yt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new pn(d.textureWidth,d.textureHeight,{format:kn,type:Ei,depthTexture:new la(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function nt(K){for(let et=0;et<K.removed.length;et++){let Z=K.removed[et],rt=T.indexOf(Z);rt>=0&&(T[rt]=null,S[rt].disconnect(Z))}for(let et=0;et<K.added.length;et++){let Z=K.added[et],rt=T.indexOf(Z);if(rt===-1){for(let wt=0;wt<S.length;wt++)if(wt>=T.length){T.push(Z),rt=wt;break}else if(T[wt]===null){T[wt]=Z,rt=wt;break}if(rt===-1)break}let yt=S[rt];yt&&yt.connect(Z)}}let G=new U,j=new U;function X(K,et,Z){G.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(Z.matrixWorld);let rt=G.distanceTo(j),yt=et.projectionMatrix.elements,wt=Z.projectionMatrix.elements,Dt=yt[14]/(yt[10]-1),Kt=yt[14]/(yt[10]+1),Xt=(yt[9]+1)/yt[5],L=(yt[9]-1)/yt[5],Be=(yt[8]-1)/yt[0],qt=(wt[8]+1)/wt[0],te=Dt*Be,It=Dt*qt,he=rt/(-Be+qt),bt=he*-Be;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(bt),K.translateZ(he),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let E=Dt+he,M=Kt+he,k=te-bt,J=It+(rt-bt),ot=Xt*Kt/M*E,$=L*Kt/M*E;K.projectionMatrix.makePerspective(k,J,ot,$,E,M),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,Z=K.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(Z=_.depthFar)),v.near=F.near=C.near=et,v.far=F.far=C.far=Z,(b!==v.near||V!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,V=v.far);let rt=K.parent,yt=v.cameras;ht(v,rt);for(let wt=0;wt<yt.length;wt++)ht(yt[wt],rt);yt.length===2?X(v,C,F):v.projectionMatrix.copy(C.projectionMatrix),ut(K,v,rt)};function ut(K,et,Z){Z===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(Z.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=jo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let gt=null;function Wt(K,et){if(h=et.getViewerPose(c||o),g=et,h!==null){let Z=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let rt=!1;Z.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let wt=0;wt<Z.length;wt++){let Dt=Z[wt],Kt=null;if(f!==null)Kt=f.getViewport(Dt);else{let L=u.getViewSubImage(d,Dt);Kt=L.viewport,wt===0&&(t.setRenderTargetTextures(A,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(A))}let Xt=Y[wt];Xt===void 0&&(Xt=new sn,Xt.layers.enable(wt),Xt.viewport=new le,Y[wt]=Xt),Xt.matrix.fromArray(Dt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Dt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),wt===0&&(v.matrix.copy(Xt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(Xt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let wt=u.getDepthInformation(Z[0]);wt&&wt.isValid&&wt.texture&&_.init(t,wt,s.renderState)}}for(let Z=0;Z<S.length;Z++){let rt=T[Z],yt=S[Z];rt!==null&&yt!==void 0&&yt.update(rt,et,c||o)}gt&&gt(K,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let Ot=new kf;Ot.setAnimationLoop(Wt),this.setAnimationLoop=function(K){gt=K},this.dispose=function(){}}},ls=new ci,S1=new Yt;function w1(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Bf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,A,S,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,A,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let A=t.get(m),S=A.envMap,T=A.envMapRotation;S&&(p.envMap.value=S,ls.copy(T),ls.x*=-1,ls.y*=-1,ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),p.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(ls)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,A,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*A,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,A){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let A=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,S){let T=S.program;i.uniformBlockBinding(A,T)}function c(A,S){let T=s[A.id];T===void 0&&(g(A),T=h(A),s[A.id]=T,A.addEventListener("dispose",p));let I=S.program;i.updateUBOMapping(A,I);let R=t.render.frame;r[A.id]!==R&&(d(A),r[A.id]=R)}function h(A){let S=u();A.__bindingPointIndex=S;let T=n.createBuffer(),I=A.__size,R=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,I,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,T),T}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let S=s[A.id],T=A.uniforms,I=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,C=T.length;R<C;R++){let F=Array.isArray(T[R])?T[R]:[T[R]];for(let Y=0,v=F.length;Y<v;Y++){let b=F[Y];if(f(b,R,Y,I)===!0){let V=b.__offset,B=Array.isArray(b.value)?b.value:[b.value],q=0;for(let nt=0;nt<B.length;nt++){let G=B[nt],j=_(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,V+q,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(A,S,T,I){let R=A.value,C=S+"_"+T;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{let F=I[C];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return I[C]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(A){let S=A.uniforms,T=0,I=16;for(let C=0,F=S.length;C<F;C++){let Y=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,b=Y.length;v<b;v++){let V=Y[v],B=Array.isArray(V.value)?V.value:[V.value];for(let q=0,nt=B.length;q<nt;q++){let G=B[q],j=_(G),X=T%I,ht=X%j.boundary,ut=X+ht;T+=ht,ut!==0&&I-ut<j.storage&&(T+=I-ut),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=j.storage}}}let R=T%I;return R>0&&(T+=I-R),A.__size=T,A.__cache={},this}function _(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function p(A){let S=A.target;S.removeEventListener("dispose",p);let T=o.indexOf(S.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ha=class{constructor(t={}){let{canvas:e=Rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=ri,this.toneMappingExposure=1;let S=this,T=!1,I=0,R=0,C=null,F=-1,Y=null,v=new le,b=new le,V=null,B=new kt(0),q=0,nt=e.width,G=e.height,j=1,X=null,ht=null,ut=new le(0,0,nt,G),gt=new le(0,0,nt,G),Wt=!1,Ot=new ms,K=!1,et=!1,Z=new Yt,rt=new Yt,yt=new U,wt=new le,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Xt(){return C===null?j:1}let L=i;function Be(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){let N="webgl2";if(L=Be(N,w),L===null)throw Be(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,te,It,he,bt,E,M,k,J,ot,$,Tt,dt,_t,re,st,Mt,Nt,Pt,vt,ee,Gt,ge,y;function D(){qt=new Vg(L),qt.init(),Gt=new v1(L,qt),te=new Ng(L,qt,t,Gt),It=new g1(L),te.reverseDepthBuffer&&It.buffers.depth.setReversed(!0),he=new Wg(L),bt=new i1,E=new _1(L,qt,It,bt,te,Gt,he),M=new Og(S),k=new kg(S),J=new Jp(L),ge=new Dg(L,J),ot=new Hg(L,J,he,ge),$=new qg(L,ot,J,he),Pt=new Xg(L,te,E),st=new Fg(bt),Tt=new n1(S,M,k,qt,te,ge,st),dt=new w1(S,bt),_t=new r1,re=new u1(qt),Nt=new Lg(S,M,k,It,$,d,l),Mt=new p1(S,$,te),y=new T1(L,he,te,It),vt=new Ug(L,qt,he),ee=new Gg(L,qt,he),he.programs=Tt.programs,S.capabilities=te,S.extensions=qt,S.properties=bt,S.renderLists=_t,S.shadowMap=Mt,S.state=It,S.info=he}D();let P=new $l(S,L);this.xr=P,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(nt,G,!1))},this.getSize=function(w){return w.set(nt,G)},this.setSize=function(w,N,H=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=w,G=N,e.width=Math.floor(w*j),e.height=Math.floor(N*j),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(nt*j,G*j).floor()},this.setDrawingBufferSize=function(w,N,H){nt=w,G=N,j=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(v)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,N,H,W){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,N,H,W),It.viewport(v.copy(ut).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,N,H,W){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,N,H,W),It.scissor(b.copy(gt).multiplyScalar(j).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){It.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(w=!0,N=!0,H=!0){let W=0;if(w){let O=!1;if(C!==null){let lt=C.texture.format;O=lt===xh||lt===gh||lt===mh}if(O){let lt=C.texture.type,mt=lt===Ei||lt===ps||lt===kr||lt===er||lt===fh||lt===dh,St=Nt.getClearColor(),At=Nt.getClearAlpha(),zt=St.r,Bt=St.g,Et=St.b;mt?(f[0]=zt,f[1]=Bt,f[2]=Et,f[3]=At,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=zt,g[1]=Bt,g[2]=Et,g[3]=At,L.clearBufferiv(L.COLOR,0,g))}else W|=L.COLOR_BUFFER_BIT}N&&(W|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),_t.dispose(),re.dispose(),bt.dispose(),M.dispose(),k.dispose(),$.dispose(),ge.dispose(),y.dispose(),Tt.dispose(),P.dispose(),P.removeEventListener("sessionstart",ru),P.removeEventListener("sessionend",ou),is.stop()};function z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=he.autoReset,N=Mt.enabled,H=Mt.autoUpdate,W=Mt.needsUpdate,O=Mt.type;D(),he.autoReset=w,Mt.enabled=N,Mt.autoUpdate=H,Mt.needsUpdate=W,Mt.type=O}function at(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Lt(w){let N=w.target;N.removeEventListener("dispose",Lt),_e(N)}function _e(w){an(w),bt.remove(w)}function an(w){let N=bt.get(w).programs;N!==void 0&&(N.forEach(function(H){Tt.releaseProgram(H)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,W,O,lt){N===null&&(N=Dt);let mt=O.isMesh&&O.matrixWorld.determinant()<0,St=Nd(w,N,H,W,O);It.setMaterial(W,mt);let At=H.index,zt=1;if(W.wireframe===!0){if(At=ot.getWireframeAttribute(H),At===void 0)return;zt=2}let Bt=H.drawRange,Et=H.attributes.position,xe=Bt.start*zt,be=(Bt.start+Bt.count)*zt;lt!==null&&(xe=Math.max(xe,lt.start*zt),be=Math.min(be,(lt.start+lt.count)*zt)),At!==null?(xe=Math.max(xe,0),be=Math.min(be,At.count)):Et!=null&&(xe=Math.max(xe,0),be=Math.min(be,Et.count));let Le=be-xe;if(Le<0||Le===1/0)return;ge.setup(O,W,St,H,At);let En,fe=vt;if(At!==null&&(En=J.get(At),fe=ee,fe.setIndex(En)),O.isMesh)W.wireframe===!0?(It.setLineWidth(W.wireframeLinewidth*Xt()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(O.isLine){let Rt=W.linewidth;Rt===void 0&&(Rt=1),It.setLineWidth(Rt*Xt()),O.isLineSegments?fe.setMode(L.LINES):O.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else O.isPoints?fe.setMode(L.POINTS):O.isSprite&&fe.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))fe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Rt=O._multiDrawStarts,nn=O._multiDrawCounts,de=O._multiDrawCount,qn=At?J.get(At).bytesPerElement:1,Is=bt.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<de;Rn++)Is.setValue(L,"_gl_DrawID",Rn),fe.render(Rt[Rn]/qn,nn[Rn])}else if(O.isInstancedMesh)fe.renderInstances(xe,Le,O.count);else if(H.isInstancedBufferGeometry){let Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,nn=Math.min(H.instanceCount,Rt);fe.renderInstances(xe,Le,nn)}else fe.render(xe,Le)};function se(w,N,H){w.transparent===!0&&w.side===rn&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,mo(w,N,H),w.side=Hi,w.needsUpdate=!0,mo(w,N,H),w.side=rn):mo(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),p=re.get(H),p.init(N),A.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let St=lt[mt];se(St,H,O),W.add(St)}else se(lt,H,O),W.add(lt)}),A.pop(),p=null,W},this.compileAsync=function(w,N,H=null){let W=this.compile(w,N,H);return new Promise(O=>{function lt(){if(W.forEach(function(mt){bt.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){O(w);return}setTimeout(lt,10)}qt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let xn=null;function xi(w){xn&&xn(w)}function ru(){is.stop()}function ou(){is.start()}let is=new kf;is.setAnimationLoop(xi),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(w){xn=w,P.setAnimationLoop(w),w===null?is.stop():is.start()},P.addEventListener("sessionstart",ru),P.addEventListener("sessionend",ou),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(P.cameraAutoUpdate===!0&&P.updateCamera(N),N=P.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,N,C),p=re.get(w,A.length),p.init(N),A.push(p),rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ot.setFromProjectionMatrix(rt),et=this.localClippingEnabled,K=st.init(this.clippingPlanes,et),_=_t.get(w,m.length),_.init(),m.push(_),P.enabled===!0&&P.isPresenting===!0){let lt=S.xr.getDepthSensingMesh();lt!==null&&lc(lt,N,-1/0,S.sortObjects)}lc(w,N,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(X,ht),Kt=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,Kt&&Nt.addToRenderList(_,w),this.info.render.frame++,K===!0&&st.beginShadows();let H=p.state.shadowsArray;Mt.render(H,w,N),K===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=_.opaque,O=_.transmissive;if(p.setupLights(),N.isArrayCamera){let lt=N.cameras;if(O.length>0)for(let mt=0,St=lt.length;mt<St;mt++){let At=lt[mt];cu(W,O,w,At)}Kt&&Nt.render(w);for(let mt=0,St=lt.length;mt<St;mt++){let At=lt[mt];au(_,w,At,At.viewport)}}else O.length>0&&cu(W,O,w,N),Kt&&Nt.render(w),au(_,w,N);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(S,w,N),ge.resetDefaultState(),F=-1,Y=null,A.pop(),A.length>0?(p=A[A.length-1],K===!0&&st.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function lc(w,N,H,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ot.intersectsSprite(w)){W&&wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);let mt=$.update(w),St=w.material;St.visible&&_.push(w,mt,St,H,wt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ot.intersectsObject(w))){let mt=$.update(w),St=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),wt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),wt.copy(mt.boundingSphere.center)),wt.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(St)){let At=mt.groups;for(let zt=0,Bt=At.length;zt<Bt;zt++){let Et=At[zt],xe=St[Et.materialIndex];xe&&xe.visible&&_.push(w,mt,xe,H,wt.z,Et)}}else St.visible&&_.push(w,mt,St,H,wt.z,null)}}let lt=w.children;for(let mt=0,St=lt.length;mt<St;mt++)lc(lt[mt],N,H,W)}function au(w,N,H,W){let O=w.opaque,lt=w.transmissive,mt=w.transparent;p.setupLightsView(H),K===!0&&st.setGlobalState(S.clippingPlanes,H),W&&It.viewport(v.copy(W)),O.length>0&&po(O,N,H),lt.length>0&&po(lt,N,H),mt.length>0&&po(mt,N,H),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function cu(w,N,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new pn(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?vs:Ei,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],mt=W.viewport||v;lt.setSize(mt.z,mt.w);let St=S.getRenderTarget();S.setRenderTarget(lt),S.getClearColor(B),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),Kt&&Nt.render(H);let At=S.toneMapping;S.toneMapping=ri;let zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),K===!0&&st.setGlobalState(S.clippingPlanes,W),po(w,H,W),E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Et=0,xe=N.length;Et<xe;Et++){let be=N[Et],Le=be.object,En=be.geometry,fe=be.material,Rt=be.group;if(fe.side===rn&&Le.layers.test(W.layers)){let nn=fe.side;fe.side=on,fe.needsUpdate=!0,lu(Le,H,W,En,fe,Rt),fe.side=nn,fe.needsUpdate=!0,Bt=!0}}Bt===!0&&(E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt))}S.setRenderTarget(St),S.setClearColor(B,q),zt!==void 0&&(W.viewport=zt),S.toneMapping=At}function po(w,N,H){let W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,lt=w.length;O<lt;O++){let mt=w[O],St=mt.object,At=mt.geometry,zt=W===null?mt.material:W,Bt=mt.group;St.layers.test(H.layers)&&lu(St,N,H,At,zt,Bt)}}function lu(w,N,H,W,O,lt){w.onBeforeRender(S,N,H,W,O,lt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(S,N,H,W,w,lt),O.transparent===!0&&O.side===rn&&O.forceSinglePass===!1?(O.side=on,O.needsUpdate=!0,S.renderBufferDirect(H,N,W,O,w,lt),O.side=Hi,O.needsUpdate=!0,S.renderBufferDirect(H,N,W,O,w,lt),O.side=rn):S.renderBufferDirect(H,N,W,O,w,lt),w.onAfterRender(S,N,H,W,O,lt)}function mo(w,N,H){N.isScene!==!0&&(N=Dt);let W=bt.get(w),O=p.state.lights,lt=p.state.shadowsArray,mt=O.state.version,St=Tt.getParameters(w,O.state,lt,N,H),At=Tt.getProgramCacheKey(St),zt=W.programs;W.environment=w.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(w.isMeshStandardMaterial?k:M).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Lt),zt=new Map,W.programs=zt);let Bt=zt.get(At);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===mt)return uu(w,St),Bt}else St.uniforms=Tt.getUniforms(w),w.onBeforeCompile(St,S),Bt=Tt.acquireProgram(St,At),zt.set(At,Bt),W.uniforms=St.uniforms;let Et=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=st.uniform),uu(w,St),W.needsLights=Od(w),W.lightsStateVersion=mt,W.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function hu(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Js.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function uu(w,N){let H=bt.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Nd(w,N,H,W,O){N.isScene!==!0&&(N=Dt),E.resetTextureUnits();let lt=N.fog,mt=W.isMeshStandardMaterial?N.environment:null,St=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hi,At=(W.isMeshStandardMaterial?k:M).get(W.envMap||mt),zt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!H.morphAttributes.position,xe=!!H.morphAttributes.normal,be=!!H.morphAttributes.color,Le=ri;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Le=S.toneMapping);let En=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fe=En!==void 0?En.length:0,Rt=bt.get(W),nn=p.state.lights;if(K===!0&&(et===!0||w!==Y)){let zn=w===Y&&W.id===F;st.setState(W,w,zn)}let de=!1;W.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==nn.state.version||Rt.outputColorSpace!==St||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==At||W.fog===!0&&Rt.fog!==lt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==zt||Rt.vertexTangents!==Bt||Rt.morphTargets!==Et||Rt.morphNormals!==xe||Rt.morphColors!==be||Rt.toneMapping!==Le||Rt.morphTargetsCount!==fe)&&(de=!0):(de=!0,Rt.__version=W.version);let qn=Rt.currentProgram;de===!0&&(qn=mo(W,N,O));let Is=!1,Rn=!1,hc=!1,ze=qn.getUniforms(),Di=Rt.uniforms;if(It.useProgram(qn.program)&&(Is=!0,Rn=!0,hc=!0),W.id!==F&&(F=W.id,Rn=!0),Is||Y!==w){te.reverseDepthBuffer?(Z.copy(w.projectionMatrix),Pp(Z),Ip(Z),ze.setValue(L,"projectionMatrix",Z)):ze.setValue(L,"projectionMatrix",w.projectionMatrix),ze.setValue(L,"viewMatrix",w.matrixWorldInverse);let zn=ze.map.cameraPosition;zn!==void 0&&zn.setValue(L,yt.setFromMatrixPosition(w.matrixWorld)),te.logarithmicDepthBuffer&&ze.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ze.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,Rn=!0,hc=!0)}if(O.isSkinnedMesh){ze.setOptional(L,O,"bindMatrix"),ze.setOptional(L,O,"bindMatrixInverse");let zn=O.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),ze.setValue(L,"boneTexture",zn.boneTexture,E))}O.isBatchedMesh&&(ze.setOptional(L,O,"batchingTexture"),ze.setValue(L,"batchingTexture",O._matricesTexture,E),ze.setOptional(L,O,"batchingIdTexture"),ze.setValue(L,"batchingIdTexture",O._indirectTexture,E),ze.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ze.setValue(L,"batchingColorTexture",O._colorsTexture,E));let uc=H.morphAttributes;if((uc.position!==void 0||uc.normal!==void 0||uc.color!==void 0)&&Pt.update(O,H,qn),(Rn||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,ze.setValue(L,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Di.envMap.value=At,Di.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Di.envMapIntensity.value=N.environmentIntensity),Rn&&(ze.setValue(L,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&Fd(Di,hc),lt&&W.fog===!0&&dt.refreshFogUniforms(Di,lt),dt.refreshMaterialUniforms(Di,W,j,G,p.state.transmissionRenderTarget[w.id]),Js.upload(L,hu(Rt),Di,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Js.upload(L,hu(Rt),Di,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ze.setValue(L,"center",O.center),ze.setValue(L,"modelViewMatrix",O.modelViewMatrix),ze.setValue(L,"normalMatrix",O.normalMatrix),ze.setValue(L,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let zn=W.uniformsGroups;for(let fc=0,zd=zn.length;fc<zd;fc++){let fu=zn[fc];y.update(fu,qn),y.bind(fu,qn)}}return qn}function Fd(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Od(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,H){bt.get(w.texture).__webglTexture=N,bt.get(w.depthTexture).__webglTexture=H;let W=bt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let H=bt.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){C=w,I=N,R=H;let W=!0,O=null,lt=!1,mt=!1;if(w){let At=bt.get(w);if(At.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(At.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(At.__hasExternalTextures)E.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Et=w.depthTexture;if(At.__boundDepthTexture!==Et){if(Et!==null&&bt.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);let Bt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?O=Bt[N][H]:O=Bt[N],lt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?O=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[H]:O=Bt,v.copy(w.viewport),b.copy(w.scissor),V=w.scissorTest}else v.copy(ut).multiplyScalar(j).floor(),b.copy(gt).multiplyScalar(j).floor(),V=Wt;if(It.bindFramebuffer(L.FRAMEBUFFER,O)&&W&&It.drawBuffers(w,O),It.viewport(v),It.scissor(b),It.setScissorTest(V),lt){let At=bt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,At.__webglTexture,H)}else if(mt){let At=bt.get(w.texture),zt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.__webglTexture,H||0,zt)}F=-1},this.readRenderTargetPixels=function(w,N,H,W,O,lt,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){It.bindFramebuffer(L.FRAMEBUFFER,St);try{let At=w.texture,zt=At.format,Bt=At.type;if(!te.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&H>=0&&H<=w.height-O&&L.readPixels(N,H,W,O,Gt.convert(zt),Gt.convert(Bt),lt)}finally{let At=C!==null?bt.get(C).__webglFramebuffer:null;It.bindFramebuffer(L.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,W,O,lt,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){let At=w.texture,zt=At.format,Bt=At.type;if(!te.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-W&&H>=0&&H<=w.height-O){It.bindFramebuffer(L.FRAMEBUFFER,St);let Et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Et),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),L.readPixels(N,H,W,O,Gt.convert(zt),Gt.convert(Bt),0);let xe=C!==null?bt.get(C).__webglFramebuffer:null;It.bindFramebuffer(L.FRAMEBUFFER,xe);let be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cp(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.deleteBuffer(Et),L.deleteSync(be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,H=0){w.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let W=Math.pow(2,-H),O=Math.floor(w.image.width*W),lt=Math.floor(w.image.height*W),mt=N!==null?N.x:0,St=N!==null?N.y:0;E.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,mt,St,O,lt),It.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,W=null,O=0){w.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],N=arguments[2],O=arguments[3]||0,H=null);let lt,mt,St,At,zt,Bt;H!==null?(lt=H.max.x-H.min.x,mt=H.max.y-H.min.y,St=H.min.x,At=H.min.y):(lt=w.image.width,mt=w.image.height,St=0,At=0),W!==null?(zt=W.x,Bt=W.y):(zt=0,Bt=0);let Et=Gt.convert(N.format),xe=Gt.convert(N.type);E.setTexture2D(N,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let be=L.getParameter(L.UNPACK_ROW_LENGTH),Le=L.getParameter(L.UNPACK_IMAGE_HEIGHT),En=L.getParameter(L.UNPACK_SKIP_PIXELS),fe=L.getParameter(L.UNPACK_SKIP_ROWS),Rt=L.getParameter(L.UNPACK_SKIP_IMAGES),nn=w.isCompressedTexture?w.mipmaps[O]:w.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,nn.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nn.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,St),L.pixelStorei(L.UNPACK_SKIP_ROWS,At),w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,zt,Bt,lt,mt,Et,xe,nn.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,zt,Bt,nn.width,nn.height,Et,nn.data):L.texSubImage2D(L.TEXTURE_2D,O,zt,Bt,lt,mt,Et,xe,nn),L.pixelStorei(L.UNPACK_ROW_LENGTH,be),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Le),L.pixelStorei(L.UNPACK_SKIP_PIXELS,En),L.pixelStorei(L.UNPACK_SKIP_ROWS,fe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rt),O===0&&N.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(w,N,H=null,W=null,O=0){w.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0);let lt,mt,St,At,zt,Bt,Et,xe,be,Le=w.isCompressedTexture?w.mipmaps[O]:w.image;H!==null?(lt=H.max.x-H.min.x,mt=H.max.y-H.min.y,St=H.max.z-H.min.z,At=H.min.x,zt=H.min.y,Bt=H.min.z):(lt=Le.width,mt=Le.height,St=Le.depth,At=0,zt=0,Bt=0),W!==null?(Et=W.x,xe=W.y,be=W.z):(Et=0,xe=0,be=0);let En=Gt.convert(N.format),fe=Gt.convert(N.type),Rt;if(N.isData3DTexture)E.setTexture3D(N,0),Rt=L.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)E.setTexture2DArray(N,0),Rt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=L.getParameter(L.UNPACK_ROW_LENGTH),de=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qn=L.getParameter(L.UNPACK_SKIP_PIXELS),Is=L.getParameter(L.UNPACK_SKIP_ROWS),Rn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Le.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Le.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,At),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt),w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Rt,O,Et,xe,be,lt,mt,St,En,fe,Le.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,O,Et,xe,be,lt,mt,St,En,Le.data):L.texSubImage3D(Rt,O,Et,xe,be,lt,mt,St,En,fe,Le),L.pixelStorei(L.UNPACK_ROW_LENGTH,nn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Is),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rn),O===0&&N.generateMipmaps&&L.generateMipmap(Rt),It.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){I=0,R=0,C=null,It.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===_h?"display-p3":"srgb",e.unpackColorSpace=pe.workingColorSpace===Ra?"display-p3":"srgb"}},ua=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sr=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hf=new U,uf=new le,ff=new le,A1=new U,df=new Yt,Oo=new U,Wc=new bn,pf=new Yt,Xc=new Vr,fa=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Oo),this.boundingSphere.expandByPoint(Oo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wc.copy(this.boundingSphere),Wc.applyMatrix4(s),t.ray.intersectsSphere(Wc)!==!1&&(pf.copy(s).invert(),Xc.copy(t.ray).applyMatrix4(pf),!(this.boundingBox!==null&&Xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;uf.fromBufferAttribute(s.attributes.skinIndex,t),ff.fromBufferAttribute(s.attributes.skinWeight,t),hf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ff.getComponent(r);if(o!==0){let a=uf.getComponent(r);df.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(A1.copy(hf).applyMatrix4(df),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},da=class extends Mn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=De,h=De,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mf=new Yt,E1=new Yt,pa=class n{constructor(t=[],e=[]){this.uuid=ar(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Yt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:E1;mf.multiplyMatrices(a,e[r]),mf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new da(e,t,t,kn,Jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Gr),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},ma=class extends me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Yt,gf=new Yt,zo=[],xf=new ai,R1=new Yt,Dr=new ne,Ur=new bn,jn=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,R1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),xf.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Ur.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),gf.multiplyMatrices(i,qs),Dr.matrixWorld=gf,Dr.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){let l=zo[o];l.instanceId=r,l.object=this,e.push(l)}zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,ph,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Kl=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ga=new U,xa=new U,_f=new Yt,Nr=new Vr,Bo=new bn,qc=new U,vf=new U,Jl=class extends we{constructor(t=new Xe,e=new Kl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ga.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ga.distanceTo(xa);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;_f.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(_f);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),A=h.getX(_+1),S=ko(this,t,Nr,l,m,A);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=ko(this,t,Nr,l,_,p);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=ko(this,t,Nr,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=ko(this,t,Nr,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ko(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ga.fromBufferAttribute(o,s),xa.fromBufferAttribute(o,r),e.distanceSqToSegment(ga,xa,qc,vf)>i)return;qc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(qc);if(!(l<t.near||l>t.far))return{distance:l,point:vf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var yf=new U,Mf=new U,_a=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)yf.fromBufferAttribute(e,s),Mf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yf.distanceTo(Mf);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var li=class extends Mn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class n extends Xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;A(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function A(){let T=new U,I=new U,R=0,C=(e-t)/i;for(let F=0;F<=r;F++){let Y=[],v=F/r,b=v*(e-t)+t;for(let V=0;V<=s;V++){let B=V/s,q=B*l+a,nt=Math.sin(q),G=Math.cos(q);I.x=b*nt,I.y=-v*i+p,I.z=b*G,u.push(I.x,I.y,I.z),T.set(nt,C,G).normalize(),d.push(T.x,T.y,T.z),f.push(B,1-v),Y.push(g++)}_.push(Y)}for(let F=0;F<s;F++)for(let Y=0;Y<r;Y++){let v=_[Y][F],b=_[Y+1][F],V=_[Y+1][F+1],B=_[Y][F+1];t>0&&(h.push(v,b,B),R+=3),e>0&&(h.push(b,V,B),R+=3)}c.addGroup(m,R,0),m+=R}function S(T){let I=g,R=new oe,C=new U,F=0,Y=T===!0?t:e,v=T===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;let b=g;for(let V=0;V<=s;V++){let q=V/s*l+a,nt=Math.cos(q),G=Math.sin(q);C.x=Y*G,C.y=p*v,C.z=Y*nt,u.push(C.x,C.y,C.z),d.push(0,v,0),R.x=nt*.5+.5,R.y=G*.5*v+.5,f.push(R.x,R.y),g++}for(let V=0;V<s;V++){let B=I+V,q=b+V;T===!0?h.push(q,q+1,B):h.push(q+1,q,B),F+=3}c.addGroup(m,F,T===!0?1:2),m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var va=class n extends Xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new U,g=new oe;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let p=_*(i+1);for(let m=0;m<i;m++){let A=m+p,S=A,T=A+i+1,I=A+i+2,R=A+1;a.push(S,T,R),a.push(T,I,R)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rr=class n extends Xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let A=[],S=m/i,T=0;m===0&&o===0?T=.5/e:m===i&&l===Math.PI&&(T=-.5/e);for(let I=0;I<=e;I++){let R=I/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(R+T,1-S),A.push(c++)}h.push(A)}for(let m=0;m<i;m++)for(let A=0;A<e;A++){let S=h[m][A+1],T=h[m][A],I=h[m+1][A],R=h[m+1][A+1];(m!==0||o>0)&&f.push(S,T,R),(m!==i-1||l<Math.PI)&&f.push(T,I,R)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ya=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Vo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function C1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-i;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,l=2*i-e;break;case vu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,A=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*_+.5*g,T=f*p-f*_;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+A*o[c+I]+S*o[l+I]+T*o[u+I];return r}},jl=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},th=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&C1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Dl;var xs=class extends ti{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Zo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends ti{};eh.prototype.ValueTypeName="color";var nh=class extends ti{};nh.prototype.ValueTypeName="number";var ih=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends ti{InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ti{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Zo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends ti{};sh.prototype.ValueTypeName="vector";var rh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},P1=new rh,oh=class{constructor(t){this.manager=t!==void 0?t:P1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Yc=new Yt,bf=new U,Sf=new U,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ah=class extends Sa{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=jo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},wa=class extends ba{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wf=new Yt,Fr=new U,Zc=new U,ch=class extends Sa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Fr),Zc.copy(i.position),Zc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Zc),i.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),wf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf)}},Ta=class extends ba{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Mh="\\[\\]\\.:\\/",I1=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",L1="[^"+Mh.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",bh),U1=/(WCOD+)?/.source.replace("WCOD",L1),N1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),O1=new RegExp("^"+D1+U1+N1+F1+"$"),z1=["material","materials","bones","map"],lh=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(t){let e=O1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=lh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Q=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),Ce=n=>n[Math.floor(Math.random()*n.length)],ve=(n,t,e)=>n<t?t:n>e?e:n,Ue=(n,t,e)=>n+(t-n)*e,ue=(n,t,e)=>{let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};var Ia=new Float32Array(256);for(let n=0;n<256;n++){let t=n/255;Ia[n]=t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}var Sh=[],Th=[[-7.5,-3.5],[-1.6,1.6],[3.5,7.5]],B1=3,ys=11.2,wh=14.9,Ln={z0:8.1,z1:10.1,h:2.6},qi=(n,t)=>t>0&&t<wh&&n>-ys&&n<ys;function k1(n,t,e,i,s){let r=s.in;if(i&&r)return!1;let o=s.x-n,a=s.y-t,l=s.z-e,c=0,h=1;if(Math.abs(o)<1e-6){if(n<-ys||n>ys)return!1}else{let _=(-ys-n)/o,p=(ys-n)/o;if(_>p){let m=_;_=p,p=m}_>c&&(c=_),p<h&&(h=p)}if(Math.abs(l)<1e-6){if(e<0||e>wh)return!1}else{let _=-e/l,p=(wh-e)/l;if(_>p){let m=_;_=p,p=m}_>c&&(c=_),p<h&&(h=p)}if(c>=h)return!1;if(!i&&!r)return Math.min(t+a*c,t+a*h)<5.6;let u=i?h:c,d=n+o*u,f=t+a*u,g=e+l*u;if(g<.01){if(f>B1)return!0;for(let _ of Th)if(d>_[0]&&d<_[1])return!1;return!0}return!(d>ys-.01&&f<Ln.h&&g>Ln.z0&&g<Ln.z1)}function Ne(n,t,e,i,s,r){let o=new kt(i);Sh.push({x:n,y:t,z:e,r:o.r*s,g:o.g*s,b:o.b*s,range:r,in:qi(n,e)})}function Xr(n,t,e,i,s,r,o,a=0){let l=qi(n,e),c=.6+.4*s,h=(l?.05:.026)*c,u=(l?.064:.04)*c,d=(l?.07:.085)*c;for(let f=0;f<Sh.length;f++){let g=Sh[f],_=g.x-n,p=g.y-t,m=g.z-e,A=_*_+p*p+m*m;if(A>g.range*g.range||k1(n,t,e,l,g))continue;let S=Math.sqrt(A)+1e-4,T=(i*_+s*p+r*m)/S,I=(T+.22)/1.22;if(I<=0)continue;let R=1-S/g.range,C=I*R*R;h+=g.r*C,u+=g.g*C,d+=g.b*C}return o[a]=h,o[a+1]=u,o[a+2]=d,o}var ui=class{constructor(t=4096){this.n=0,this.q=0,this.cap=t,this.p=new Float32Array(t*3),this.nr=new Int8Array(t*4),this.c=new Uint16Array(t*4),this.l=new Uint16Array(t*4),this.k=new Uint8Array(t*4),this.ix=new Uint32Array(t*1.5),this.parts=[]}grow(){this.cap*=2;for(let t of["p","nr","c","l","k","ix"]){let e=new this[t].constructor(this[t].length*2);e.set(this[t]),this[t]=e}}geometry(t){let e=new Xe,i=this.n;if(e.setAttribute("position",new me(this.p.slice(0,i*3),3)),e.setAttribute("normal",new me(this.nr.slice(0,i*4),4,!0)),e.setAttribute("color",new me(this.c.slice(0,i*4),4,!0)),e.setAttribute("aL",new me(this.l.slice(0,i*4),4,!0)),t){e.setAttribute("skinIndex",new me(this.k.slice(0,i*4),4));let s=new Uint8Array(i*4);for(let r=0;r<i;r++)s[r*4]=255;e.setAttribute("skinWeight",new me(s,4,!0))}return e.setIndex(new me(this.ix.slice(0,this.q*6),1)),e.computeBoundingSphere(),e}},V1=[.42,.62,.82,1],H1=[0,0,0],ct=(n,t)=>n|t<<24,pt=class{constructor(t,e,i){this.w=t,this.h=e,this.d=i,this.a=new Int32Array(t*e*i).fill(-1)}i(t,e,i){return t+this.w*(e+this.h*i)}has(t,e,i){return t>=0&&e>=0&&i>=0&&t<this.w&&e<this.h&&i<this.d&&this.a[this.i(t,e,i)]>=0}set(t,e,i,s){return t|=0,e|=0,i|=0,t>=0&&e>=0&&i>=0&&t<this.w&&e<this.h&&i<this.d&&(this.a[this.i(t,e,i)]=s),this}box(t,e,i,s,r,o,a){let l=typeof a=="function";for(let c=i;c<i+o;c++)for(let h=e;h<e+r;h++)for(let u=t;u<t+s;u++){let d=l?a(u,h,c):a;d!==void 0&&this.set(u,h,c,d)}return this}cut(t,e,i,s,r,o){return this.box(t,e,i,s,r,o,-1)}cyl(t,e,i,s,r,o,a){let l=typeof a=="function",c=Math.ceil(r);for(let h=0;h<o;h++)for(let u=-c;u<=c;u++)for(let d=-c;d<=c;d++)if(u*u+d*d<=r*r+.3){let f=t===1?[e+u,i+h,s+d]:t===2?[e+u,i+d,s+h]:[e+h,i+u,s+d];this.set(f[0],f[1],f[2],l?a(...f):a)}return this}ball(t,e,i,s,r,o,a){let l=typeof a=="function";for(let c=Math.floor(i-o);c<=i+o;c++)for(let h=Math.floor(e-r);h<=e+r;h++)for(let u=Math.floor(t-s);u<=t+s;u++){let d=(u-t)/s,f=(h-e)/r,g=(c-i)/o;d*d+f*f+g*g<=1&&this.set(u,h,c,l?a(u,h,c):a)}return this}emit(t,e,i=[0,0,0],{x:s=0,y:r=0,z:o=0,ry:a=0,part:l=0,bake:c=!1,jit:h=.2,skip:u=null}={}){let{w:d,h:f,d:g,a:_}=this,p=[d,f,g],m=Math.cos(a),A=Math.sin(a),S=t.q,T=[0,0,0],I=[0,0,0],R=[0,0,0],C=[0,0,0,0];for(let F=0;F<g;F++)for(let Y=0;Y<f;Y++)for(let v=0;v<d;v++){let b=_[v+d*(Y+f*F)];if(b<0)continue;let V=1-h*.55+ue(v,Y,F)*h,B=Ia[b>>16&255]*V,q=Ia[b>>8&255]*V,nt=Ia[b&255]*V,G=b>>24&127;for(let j=0;j<6;j++){let X=j>>1,ht=j&1?-1:1;if(T[0]=v,T[1]=Y,T[2]=F,T[X]+=ht,this.has(T[0],T[1],T[2])||u&&u(j))continue;let ut=(X+1)%3,gt=(X+2)%3;t.n+4>t.cap&&t.grow(),I[0]=I[1]=I[2]=0,I[X]=ht;let Wt=I[0]*m+I[2]*A,Ot=-I[0]*A+I[2]*m,K=null;if(c){let yt=(v+.5-i[0]+I[0]*.5)*e,wt=(Y+.5-i[1]+I[1]*.5)*e,Dt=(F+.5-i[2]+I[2]*.5)*e;K=Xr(s+yt*m+Dt*A+Wt*.03,r+wt+I[1]*.03,o-yt*A+Dt*m+Ot*.03,Wt,I[1],Ot,H1)}let et=t.n;for(let yt=0;yt<4;yt++){let wt=yt===1||yt===2?1:0,Dt=yt>1?1:0;if(ht<0){let E=wt;wt=Dt,Dt=E}R[0]=T[0],R[1]=T[1],R[2]=T[2],R[ut]+=wt*2-1;let Kt=this.has(R[0],R[1],R[2])?1:0;R[gt]+=Dt*2-1;let Xt=this.has(R[0],R[1],R[2])?1:0;R[ut]=T[ut];let L=this.has(R[0],R[1],R[2])?1:0,Be=C[yt]=Kt&&L?0:3-Kt-L-Xt,qt=G?1:V1[Be];R[0]=v,R[1]=Y,R[2]=F,R[X]+=ht>0?1:0,R[ut]+=wt,R[gt]+=Dt;let te=(R[0]-i[0])*e,It=(R[1]-i[1])*e,he=(R[2]-i[2])*e,bt=t.n++;if(t.p[bt*3]=s+te*m+he*A,t.p[bt*3+1]=r+It,t.p[bt*3+2]=o-te*A+he*m,t.nr[bt*4]=Wt*127,t.nr[bt*4+1]=I[1]*127,t.nr[bt*4+2]=Ot*127,t.c[bt*4]=Math.min(1,B*qt)*65535,t.c[bt*4+1]=Math.min(1,q*qt)*65535,t.c[bt*4+2]=Math.min(1,nt*qt)*65535,t.c[bt*4+3]=65535,K)for(let E=0;E<3;E++)t.l[bt*4+E]=Math.min(1,K[E]/8)*65535;t.l[bt*4+3]=Math.min(1,G/16)*65535,t.k[bt*4]=l}let Z=t.q++*6,rt=t.ix;C[0]+C[2]>=C[1]+C[3]?(rt[Z]=et,rt[Z+1]=et+1,rt[Z+2]=et+2,rt[Z+3]=et,rt[Z+4]=et+2,rt[Z+5]=et+3):(rt[Z]=et+1,rt[Z+1]=et+2,rt[Z+2]=et+3,rt[Z+3]=et+1,rt[Z+4]=et+3,rt[Z+5]=et)}}return t.parts[l]={start:S*6,count:(t.q-S)*6,min:new U(-i[0]*e,-i[1]*e,-i[2]*e),max:new U((d-i[0])*e,(f-i[1])*e,(g-i[2])*e)},t}},Vn=(n,t,e,i)=>n.emit(new ui,t,e,i).geometry(),hn={uFlash:{value:0},uMood:{value:new kt(1,1,1)},uT:{value:0},uRim:{value:new kt(.045,.075,.11)}},Ri=()=>{let n=[];for(let t=0;t<6;t++)n.push(new U(.1,.1,.1));return n},Pa=[0,0,0],G1=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function fi(n,t,e,i,s=1){for(let r=0;r<6;r++){let o=G1[r];Xr(t,e,i,o[0],o[1],o[2],Pa);let a=n[r];a.x+=(Pa[0]-a.x)*s,a.y+=(Pa[1]-a.y)*s,a.z+=(Pa[2]-a.z)*s}}function un({kind:n="static",vox:t=!0,holes:e=!1,gloss:i=null,map:s=null,cube:r=null,rim:o=0,scale:a=.036}={}){let l=new ya({vertexColors:!0,map:s});e&&(l.side=rn);let c=l.userData.u={uFlash:hn.uFlash,uMood:hn.uMood,uT:hn.uT,uRim:hn.uRim,uHit:{value:0},uIce:{value:0},uCube:{value:r||Ri()}};e&&(c.uHole={value:Array.from({length:8},()=>new le(0,0,0,0))},c.uHP={value:new Float32Array(8).fill(-1)},c.uS={value:a}),i&&(c.uRP={value:i.p},c.uRC={value:i.c},c.uWet={value:i.wet});let h=i?i.p.length:0;return l.onBeforeCompile=u=>{Object.assign(u.uniforms,c),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
vB*=uMood;if(wp.z<.0||wp.z>14.9||abs(wp.x)>11.3)vB+=uFlash*vec3(.55,.7,1.)*(.35+.65*max(0.,wn.y));
vG=aL.a*16.;
${e?"vLoc=position-normal.xyz*.004;vPart=skinIndex.x;":""}${i?"vW=wp.xyz;":""}}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;varying float vG;varying vec2 vC;uniform float uHit,uIce;uniform vec3 uRim;uniform float uT;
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
${n==="dyn"?`{vec3 V=normalize(vViewPosition);float f=pow(1.-clamp(abs(dot(normal,V)),0.,1.),3.);totalEmissiveRadiance+=uRim*f*${o.toFixed(2)}+vec3(1.,.25,.15)*uHit*(.25+f)+vec3(.12,.55,1.)*uIce*(.32+f);}`:""}
${i?`{vec3 V=normalize(vW-cameraPosition);float n=vn(vW.xz*.55)*.65+vn(vW.xz*1.7)*.35;float pud=smoothstep(.42,.62,n)*uWet+.10+.12*uWet;
vec3 N=normalize(vec3((vn(vW.xz*9.+uT*.6)-.5)*.05,1.,(vn(vW.zx*9.-uT*.5)-.5)*.05));vec3 R=reflect(V,N);float fr=.25+.75*pow(1.-max(0.,-V.y),2.5);vec3 a=vec3(0.);
for(int i=0;i<${h};i++){vec3 L=uRP[i]-vW;float t=max(dot(L,R),0.);vec3 dd=L-R*t;dd.y*=.38;float k=dot(dd,dd)/(.10+t*t*.004);a+=uRC[i]/(1.+k*k*3.5);}
totalEmissiveRadiance+=a*pud*fr;}`:""}`)},l.customProgramCacheKey=()=>[n,t,e,h,o,!!s].join(),l}function Ci(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d");e(r,n,t);let o=new li(s);return o.colorSpace=Qe,o.magFilter=De,o.minFilter=Kn,o.anisotropy=4,o.wrapS=o.wrapT=Br,o}function Xf(n,t,e,i,s,r,o,a){let l=(i+1)*(s+1),c=new Float32Array(l*3),h=new Float32Array(l*2),u=new Uint16Array(l*4),d=new Uint16Array(l*4).fill(65535),f=new Int8Array(l*4),g=[],_=new U().crossVectors(new U(...t),new U(...e)).normalize(),p=0,m=[0,0,0];for(let T=0;T<=s;T++)for(let I=0;I<=i;I++,p++){let R=I/i,C=T/s,F=n[0]+t[0]*R+e[0]*C,Y=n[1]+t[1]*R+e[1]*C,v=n[2]+t[2]*R+e[2]*C;c.set([F,Y,v],p*3),h.set([R*r,C*o],p*2),Xr(F+_.x*.06,Y+_.y*.06,v+_.z*.06,_.x,_.y,_.z,m);for(let b=0;b<3;b++)u[p*4+b]=Math.min(1,m[b]/8)*65535;if(f.set([_.x*127,_.y*127,_.z*127,0],p*4),I<i&&T<s){let b=p,V=i+1;g.push(b,b+1,b+V+1,b,b+V+1,b+V)}}let A=new Xe;A.setAttribute("position",new me(c,3)),A.setAttribute("uv",new me(h,2)),A.setAttribute("normal",new me(f,4,!0)),A.setAttribute("color",new me(d,4,!0)),A.setAttribute("aL",new me(u,4,!0)),A.setIndex(g);let S=new ne(A,a);return S.matrixAutoUpdate=!1,S}var La=class{constructor(t,e){this.r=t;let i={type:vs,minFilter:yn,magFilter:yn,depthBuffer:!1,generateMipmaps:!1};this.main=new pn(4,4,{...i,depthBuffer:!0,samples:e}),this.a=new pn(4,4,i),this.b=new pn(4,4,i),this.c=new pn(4,4,i),this.d=new pn(4,4,i),this.cam=new Hr(-1,1,1,-1,0,1),this.sc=new sr;let s=new Xe;s.setAttribute("position",new me(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.q=new ne(s),this.q.frustumCulled=!1,this.sc.add(this.q);let r="varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",o=(a,l)=>new tn({vertexShader:r,fragmentShader:"varying vec2 v;"+a,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bright=o("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.);vec3 s=min(texture2D(t,v+o*p).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(.65,1.7,l)/(1.+l*.12);}gl_FragColor=vec4(c*.25,1.);}",{t:{value:null},p:{value:new oe}}),this.blur=o("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+p*1.385).rgb+texture2D(t,v-p*1.385).rgb)*.316;c+=(texture2D(t,v+p*3.23).rgb+texture2D(t,v-p*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},p:{value:new oe}}),this.fin=o(`uniform sampler2D t,b1,b2;uniform float uT,dmg,rush,ab,fade;uniform vec2 px;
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
gl_FragColor=vec4(c*fade,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},uT:{value:0},dmg:{value:0},rush:{value:0},ab:{value:0},fade:{value:1},px:{value:new oe}})}size(t,e){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),t===this.w&&e===this.h)return;this.w=t,this.h=e,this.main.setSize(t,e),this.fin.uniforms.px.value.set(1/t,1/e);let i=(s,r)=>s.setSize(Math.max(2,t/r|0),Math.max(2,e/r|0));i(this.a,4),i(this.b,4),i(this.c,10),i(this.d,10)}pass(t,e,i,s,r){this.q.material=t,t.uniforms.t.value=e.texture,s!==void 0&&t.uniforms.p.value.set(s,r),this.r.setRenderTarget(i),this.r.render(this.sc,this.cam)}render(t,e){let i=this.r;i.setRenderTarget(this.main),i.render(t,e);let{a:s,b:r,c:o,d:a}=this,l=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,this.pass(this.bright,this.main,s,1/this.w,1/this.h),this.pass(this.blur,s,r,1/s.width,0),this.pass(this.blur,r,s,0,1/s.height),this.pass(this.blur,s,a,1/o.width,0),this.pass(this.blur,a,o,0,1/o.height),this.pass(this.blur,o,a,2/o.width,0),this.pass(this.blur,a,o,0,2/o.height),this.fin.uniforms.b1.value=s.texture,this.fin.uniforms.b2.value=o.texture,this.pass(this.fin,this.main,null),i.shadowMap.autoUpdate=l}};var Na=[],ae=(n,t,e,i,s,r=0)=>Na.push({x0:n,y0:r,z0:t,x1:e,y1:s,z1:i}),hr={x:0,z:12.6},Yr={x0:-15.5,x1:15.5,z0:-22,z1:24.6};function W1(){for(let n of[-5.5,5.5])for(let t of[4,10])Ne(n,3.9,t,t===4&&n>0?10475688:13959136,t===4&&n>0?.55:1.25,9.5);for(let n of[-6.8,6.8])Ne(n,1.7,12.9,4643071,1.5,6.5);Ne(0,2.4,11,16727450,1.5,6.5),Ne(0,1.2,10.9,4259792,.7,4.5),Ne(10.3,3.3,1.2,16719888,1.4,5.5),Ne(-9.4,2,7,16752704,1.3,4.5),Ne(0,4.3,-1.6,16722456,1.25,8.5);for(let n of[-4.6,4.6])Ne(n,4.6,-10,13625599,2.1,10.5);Ne(13,6.4,-15.5,16756768,2.4,11),Ne(-13.5,5.4,-19,16747056,2,10),Ne(-10.2,1.6,-15.6,16738832,2.6,8),Ne(-9.6,1.3,-1.9,3837183,1.6,5),Ne(9.6,1.3,-1.9,4915120,1.2,4.5),Ne(12.6,3.1,9.1,16760944,1.9,7.5),Ne(-13,3.6,6,6347007,1.5,8),Ne(13.6,3.2,2,16730666,.9,6),Ne(-4,4.4,16.4,15267071,2,10),Ne(6.5,4,16.4,16730784,1.9,9),Ne(12.6,5.6,22.6,16752704,2.2,11),Ne(-12.5,5.6,21.5,10473727,1.9,11),Ne(2.6,2.6,20.4,4259792,1.5,7)}var mn=(n,t)=>(e,i,s)=>ue(e>>1,i>>1,s>>1)<t?n[1]:n[0],Rh=[13123628,14722092,4165464,3108784,12103834,9060239,14182956,4237472];function X1(n){let t=new pt(44,29,12);t.box(0,0,0,44,2,12,2764852),t.box(0,0,5,44,29,2,3818056),t.box(0,0,0,1,29,12,3291712).box(43,0,0,1,29,12,3291712);for(let e=0;e<4;e++){let i=2+e*7;t.box(1,i,0,42,1,12,5002844),t.box(1,i,0,42,1,1,12099648).box(1,i,11,42,1,1,12099648);for(let s of[0,1]){let r=2;for(;r<40;){let o=ue(r,e*7+s,n),a=2+(o*3|0),l=3+(ue(e,r,n+s)*3|0),c=Rh[ue(n+s,r,e)*8|0];if(o>.2&&r+a<43){let h=s?7:2;t.box(r,i+1,h,a,l,3,c),t.box(r,i+2,s?9:2,a,1,1,15261896),o>.8&&t.box(r,i+1+l,h+1,1,1,1,2105376)}r+=a+1}}}return t}function q1(n){let t=new pt(22,33,11);t.box(0,0,0,22,33,11,2107436),t.cut(2,4,0,18,24,8),t.box(2,4,8,18,24,1,ct(10149864,2)),t.box(0,29,0,22,3,1,ct(3127520,2));for(let e=0;e<4;e++){let i=4+e*6;t.box(2,i,1,18,1,7,9414828);for(let s=3;s<19;s+=2){let r=ue(s,e,n);if(r>.15){let o=Rh[r*977%8|0];t.box(s,i+1,3,1,3,2,o),t.set(s,i+4,3,15263968),t.box(s,i+1,6,1,3,1,o)}}}return t.box(10,4,0,1,24,1,3818570),t.box(8,12,0,1,6,1,12634312),t.box(12,12,0,1,6,1,12634312),t}function Y1(){let n=new pt(40,42,17),t=mn([11020832,9183256],.25);n.box(0,0,2,40,42,15,t),n.box(0,0,1,40,3,16,2304042),n.box(1,38,0,38,4,17,14735544),n.box(2,14,1,36,15,2,1843748),n.cut(3,15,0,34,13,3);let e=[16722538,2482431,16756768,5308256];for(let i=0;i<4;i++){let s=6+i*9;n.box(s-2,30,1,6,7,3,ct(e[i],2)),n.box(s-3,29,1,8,1,3,13158592),n.box(s-3,37,1,8,1,3,13158592),n.box(s,25,2,2,4,2,12634312),n.box(s,18,2,2,7,1,ct(e[i],3)),n.box(s-1,15,1,4,4,3,15261904),n.box(s-1,16,1,4,1,3,12591136)}return n.box(2,13,0,36,1,4,10134692),n.box(5,5,1,30,6,1,14200880),n.box(6,6,1,28,4,1,8001554),n.box(0,3,2,1,39,1,ct(16724e3,2)).box(39,3,2,1,39,1,ct(16724e3,2)),n}function Z1(){let n=new pt(17,17,72);return n.box(0,0,0,17,15,72,mn([8006176,6561818],.3)),n.box(0,3,0,17,2,72,13154440),n.box(0,14,0,17,2,72,11051144),n.box(4,16,8,9,1,10,3160124),n}function $1(){let n=new pt(12,12,11);return n.box(0,0,0,12,4,11,3817540),n.box(1,4,5,10,7,3,5265500),n.box(2,6,4,8,4,1,ct(5308288,2)),n.box(1,4,0,8,1,4,11579552),n}function K1(){let n=new pt(22,13,13);n.box(0,0,0,22,4,13,9213076),n.box(0,4,0,1,8,13,7370872).box(21,4,0,1,8,13,7370872).box(0,12,0,22,1,13,12593184),n.box(1,11,2,20,1,9,ct(16752688,3));for(let t=2;t<12;t+=3)n.box(2,5,t,18,2,2,10111528);return n}function J1(){let n=new pt(20,40,13);return n.box(0,0,0,20,3,13,5265498),n.box(2,3,1,16,34,11,mn([11545632,9708056],.3)),n.box(1,35,0,18,5,13,14209200),n.box(4,23,0,12,9,2,1316890),n.box(5,28,0,10,3,1,ct(16728112,3)),n.box(5,24,0,6,2,1,ct(5308320,2)),n.box(4,9,0,12,11,1,13682856),n.box(6,12,0,8,5,1,11545632),n.box(18,14,4,2,12,5,2106920),n.box(19,10,5,1,14,2,1053716),n.box(4,23,11,12,9,2,1316890),n.box(5,28,12,10,3,1,ct(16728112,3)),n}function Da(n,t){let e=new pt(58,20,24),i=mn(t?[2893346,4860956]:[n,n>>1&8355711],t?.4:.12);e.box(0,5,1,58,7,22,i),e.box(2,4,2,54,1,20,1580062),e.box(14,12,2,30,7,20,i);let s=t?-1:2109496;e.box(16,13,1,12,5,1,-1).box(12,12,3,2,4,18,i);for(let r of[2,21])e.box(16,13,r,12,5,1,s),e.box(30,13,r,11,5,1,s);e.box(14,13,4,1,5,16,s).box(43,13,4,1,5,16,s),t&&e.cut(17,13,4,25,5,16);for(let r of[6,42])for(let o of[0,20])e.box(r,0,o,10,9,4,1184790),e.cut(r,0,o,2,2,4).cut(r+8,0,o,2,2,4).cut(r,7,o,2,2,4).cut(r+8,7,o,2,2,4),e.box(r+3,3,o?23:0,4,3,1,9080976);if(!t)e.box(0,8,3,1,3,5,ct(16769184,4)).box(0,8,16,1,3,5,ct(16769184,4)),e.box(57,8,3,1,3,4,ct(16719888,3)).box(57,8,17,1,3,4,ct(16719888,3));else for(let r=0;r<26;r++)e.box(16+ue(r,1,2)*24|0,12,4+ue(r,3,1)*14|0,2,1+ue(r,5,9)*3|0,2,ct(Ce([16734736,16752672,16723976]),7));return e.box(0,5,2,1,2,20,10528936).box(57,5,2,1,2,20,10528936),e}function Ah(n,t){let e=new pt(20,34,14);e.box(0,0,0,20,34,14,n),e.box(2,12,0,12,19,1,ct(t,2));for(let i=0;i<4;i++)for(let s=0;s<4;s++)e.box(3+s*3,13+i*4+(i>0,0),0,2,3,1,ct(Rh[(s*3+i*5)%8],1));return e.box(15,16,0,3,8,1,1580062),e.box(2,4,0,12,5,1,1053204),e}function Ua(){let n=new pt(12,17,12);return n.cyl(1,6,0,6,5,14,mn([3952712,2898998],.3)),n.cyl(1,6,14,6,5.4,2,2107434),n.box(4,16,4,4,1,3,12101776),n}function Ms(n){let t=new pt(14,12,14);t.box(0,0,0,14,12,14,mn([n,n>>1&8355711],.1));for(let e of[0,5,11])t.box(0,e,0,14,1,14,5913632);return t.cut(1,11,1,12,1,12),t}function qf(n){let t=new pt(26,40,26),e=[[13,0,13,0,1,0,34,2.2]];for(;e.length;){let[i,s,r,o,a,l,c,h]=e.pop();for(let u=0;u<c;u++)t.ball(i,s,r,Math.max(.6,h),.8,Math.max(.6,h),1841692),i+=o,s+=a,r+=l,h*=.97,c>7&&u>8&&ue(u,n,c)>.72&&e.push([i,s,r,(ue(u,n,1)-.5)*1.6,.5+ue(u,2,n)*.4,(ue(n,u,3)-.5)*1.6,c*.45|0,h*.6])}return t}function qr(){let n=new pt(13,14,13);for(let t=0;t<3;t++)n.cyl(1,6,t*5,6,6,4,1447962),n.cyl(1,6,t*5,6,2.5,4,-1);return n}function Q1(){let n=new pt(20,14,20);return n.box(0,12,0,20,2,20,11576456),n.box(9,0,9,2,12,2,6975600),n.box(5,0,5,10,1,10,5264984),n.box(4,14,5,5,1,7,10496032),n.box(12,14,9,3,4,3,14209208),n}function Yf(){let n=new pt(22,15,9);return n.box(0,0,0,22,6,9,mn([9054240,7347736],.3)),n.box(0,6,6,22,9,3,mn([9054240,7347736],.3)),n.box(0,13,6,22,1,3,13154440),n}function j1(){let n=new pt(30,21,18),t=mn([3107402,2314298],.3);n.box(0,2,0,30,15,18,t),n.cut(1,5,1,28,12,16),n.box(0,16,0,30,1,18,1849900),n.cut(1,16,1,28,1,16);for(let e=0;e<60;e++)n.box(2+ue(e,1,7)*22|0,5+ue(e,2,7)*9|0,2+ue(e,3,7)*11|0,4,3,4,Ce([2763824,9077360,11548712,3951192,13154448]));n.box(0,17,10,30,2,8,t);for(let e of[2,24])for(let i of[1,13])n.box(e,0,i,3,2,3,1316890);return n.box(0,8,0,30,1,1,1849900),n.box(10,10,0,10,4,1,14209192),n}function t_(){let n=new pt(70,38,28);n.cyl(0,2,22,14,12,66,(t,e,i)=>t%22<2?9081494:t>20&&t<50&&e>18&&e<27?12593716:ue(t>>1,e>>1,i>>1)<.2?12106944:14212316);for(let t=24;t<48;t+=4)n.box(t,20,1,2,5,1,ct(16777215,1)).box(t,20,26,2,5,1,ct(16777215,1));for(let t of[8,56])n.box(t,0,5,5,12,18,3818054);return n.box(32,33,11,7,4,7,5265500),n.box(68,14,12,2,6,5,ct(4259792,4)),n.box(0,19,10,2,6,8,ct(4259792,3)),n.box(66,2,13,2,14,3,6976118),n}function e_(){let n=new pt(66,34,28),t=mn([14210244,12894384],.2);n.box(0,5,1,66,8,26,t),n.box(18,6,0,48,27,28,t),n.box(5,13,2,14,11,24,t),n.box(4,14,4,1,8,20,2109496).box(7,15,1,8,7,1,2109496).box(7,15,26,8,7,1,2109496),n.box(18,14,0,48,5,28,12593716),n.box(30,21,0,14,8,28,3193032),n.box(32,22,0,10,6,28,16777215),n.box(0,7,3,1,3,6,ct(16769184,2)).box(0,7,19,1,3,6,2630688),n.box(65,8,3,1,3,4,ct(16719888,3)).box(65,8,21,1,3,4,ct(16719888,3));for(let e of[7,49])for(let i of[0,24])n.box(e,0,i,11,10,4,1184790),n.cut(e,0,i,2,2,4).cut(e+9,0,i,2,2,4),n.box(e+4,4,i?27:0,3,3,1,9080976);return n}function n_(){let n=new pt(28,20,16);n.box(0,1,0,28,18,16,mn([13145128,11041312],.3)),n.box(2,5,0,12,9,1,1711648);for(let t=6;t<13;t+=2)n.box(3,t,0,10,1,1,5265500);return n.box(17,9,0,7,5,1,ct(5308304,3)),n.box(22,19,4,3,1,3,3159610),n.box(0,0,0,28,1,16,2106920),n}function Zf(){let n=new pt(22,16,9);n.box(0,0,0,22,16,9,11054248),n.cyl(2,8,8,8,6,1,2304042),n.cyl(2,8,8,8,2,1,7370874);for(let t=3;t<13;t+=2)n.box(16,t,8,5,1,1,5265498);return n}function i_(){let n=new pt(34,56,34);for(let t=0;t<40;t++){let e=10+t*.13;n.cyl(1,17,t,17,e,1,t>12&&t<28?ct(14690360,1):ct(15261900,1))}return n.cyl(1,17,40,17,16.4,3,ct(16052448,1)),n.cyl(1,20,43,17,1.8,13,(t,e)=>(e>>1)%2?ct(16724048,2):ct(16777215,1)),n}function s_(){let n=new pt(16,42,3);return n.box(0,0,0,16,42,3,mn([11022886,9185310],.25)),n.box(2,24,0,12,14,3,-1),n.box(2,24,1,12,14,1,ct(5933712,0)),n.box(1,16,0,14,2,3,13159624),n.box(0,0,0,16,4,3,10133664),n.box(2,8,0,12,5,3,(t,e)=>(t+e>>1)%2?14725168:1842720),n}function r_(n,t,e,i,{size:s=22,font:r='900 {s}px "Arial Black",Impact,sans-serif',bg:o=null,power:a=2.4,border:l=!0,sub:c=null}={}){let u=Math.round(48*e/i),d=document.createElement("canvas");d.width=u,d.height=48;let f=d.getContext("2d");o&&(f.fillStyle=o,f.fillRect(0,0,u,48)),f.fillStyle=f.strokeStyle=t,f.textAlign="center",f.textBaseline="middle";let g=s;for(f.font=r.replace("{s}",g);f.measureText(n).width>u-10&&g>7;)g--,f.font=r.replace("{s}",g);f.fillText(n,u/2,c?48*.4:48/2+1),c&&(f.font="bold 10px monospace",f.fillText(c,u/2,48*.78,u-8)),l&&(f.lineWidth=2,f.strokeRect(2,2,u-4,44));let _=f.getImageData(0,0,u,48);for(let S=3;S<_.data.length;S+=4)_.data[S]=_.data[S]>110?255:0;f.putImageData(_,0,0);let p=new li(d);p.colorSpace=Qe,p.magFilter=De,p.minFilter=Kn,p.anisotropy=4;let m=new je({map:p,alphaTest:o?0:.4,side:rn});return m.color.setScalar(a),new ne(new In(e,i),m)}function $f(n,t){W1();let e=[new ui(15e4),new ui(15e4),new ui(6e4),new ui(9e4)],i=(y,D,P,z,tt,at=0,Lt)=>y.emit(e[tt>15?3:qi(P,tt)&&z<5?0:Math.abs(P)>11.3||tt<-22?2:1],D,Lt||[y.w/2,0,y.d/2],{x:P,y:z,z:tt,ry:at,bake:!0,skip:z<=.01?_e=>_e===3:null}),s=(y,D,P,z,tt,at)=>{for(let Lt=0;Lt<z;Lt++)y.fillStyle=Ce([tt,at]),y.fillRect(Q(D)|0,Q(P)|0,1+Q(3)|0,1+Q(2)|0)},r=Ci(128,128,(y,D,P)=>{for(let z=0;z<4;z++)for(let tt=0;tt<4;tt++)y.fillStyle=(tt+z)%2?"#3a4640":"#a39e84",y.fillRect(tt*32,z*32,32,32),y.fillStyle="#0004",y.fillRect(tt*32,z*32,32,1),y.fillRect(tt*32,z*32,1,32);s(y,D,P,900,"#0003","#fff1");for(let z=0;z<5;z++){y.fillStyle="#3a100a55";let tt=Q(D),at=Q(P);for(let Lt=0;Lt<30;Lt++)y.fillRect(tt+Q(-9,9)|0,at+Q(-7,7)|0,3,2)}}),o=Ci(128,128,(y,D,P)=>{y.fillStyle="#34383e",y.fillRect(0,0,D,P),s(y,D,P,3200,"#1c2026","#4b5058");for(let z=0;z<4;z++){let tt=Q(D),at=Q(P);y.fillStyle="#14171a";for(let Lt=0;Lt<60;Lt++)y.fillRect(tt|0,at|0,2,1),tt+=Q(-1.5,2),at+=Q(-1,1.4)}}),a=Ci(64,64,(y,D,P)=>{y.fillStyle="#7c7a70",y.fillRect(0,0,D,P),s(y,D,P,700,"#66645c","#8c897e"),y.fillStyle="#4a4943",y.fillRect(0,0,D,1),y.fillRect(0,0,1,P)}),l=Ci(128,128,(y,D,P)=>{y.fillStyle="#6d7a68",y.fillRect(0,0,D,P);for(let z=0;z<16;z++)for(let tt=0;tt<8;tt++){let at=Q(-9,9);y.fillStyle=`rgb(${104+at},${118+at},${98+at})`,y.fillRect(tt*16+z%2*8,z*8,15,7)}y.fillStyle="#7a251d",y.fillRect(0,88,D,10),y.fillStyle="#c9b98a",y.fillRect(0,86,D,2),s(y,D,P,500,"#2a302855","#0004");for(let z=0;z<9;z++)y.fillStyle="#1e160f44",y.fillRect(Q(D)|0,Q(60)|0,2,Q(20,60)|0)}),c=Ci(64,64,(y,D,P)=>{y.fillStyle="#565e58",y.fillRect(0,0,D,P),s(y,D,P,400,"#48504a","#646c66"),y.fillStyle="#2c322e";for(let z of[0,32])y.fillRect(z,0,2,P),y.fillRect(0,z,D,2);y.fillStyle="#3a2c1c88",y.fillRect(36,8,16,14)}),h=Ci(64,64,(y,D,P)=>{y.fillStyle="#2c2624",y.fillRect(0,0,D,P);for(let z=0;z<8;z++)for(let tt=0;tt<5;tt++){let at=Q(-14,14);y.fillStyle=`rgb(${112+at},${74+at},${62+at})`,y.fillRect(tt*16-z%2*8,z*8,15,7)}}),u=Ci(64,64,(y,D,P)=>{y.fillStyle="#aeb0a8",y.fillRect(0,0,D,P),s(y,D,P,260,"#9a9c94","#82847c"),y.fillStyle="#7c7e78",y.fillRect(0,0,D,1),y.fillRect(0,0,1,P)}),d=(...y)=>new U(...y),f=(y,D)=>{let P=new kt(y);return d(P.r*D,P.g*D,P.b*D)},g={wet:.35,p:[d(-5.5,4,4),d(5.5,4,10),d(-5.5,4,10),d(0,2.8,12),d(-7,1.6,13.4),d(7,1.6,13.4),d(10.6,3.3,1)],c:[f(13959136,.9),f(13959136,.9),f(13959136,.9),f(16727450,1.3),f(4643071,.8),f(4643071,.8),f(16719888,1.2)]},_={wet:1,p:[d(0,4.4,-.4),d(-4.6,4.9,-10),d(4.6,4.9,-10),d(13,6.6,-16),d(-13.5,5.6,-19),d(-10.2,1.5,-16),d(-9.6,1.4,-1),d(4,3.4,-.3)],c:[f(16722456,2.2),f(13625599,1.6),f(13625599,1.6),f(16756768,2.2),f(16747056,1.6),f(16738832,1.8),f(3837183,1.4),f(3203327,.7)]},p={wet:1,p:[d(-4,4.4,15.4),d(6.5,3.6,15.4),d(12.6,5.6,22.6),d(-12.5,5.6,21.5),d(2.6,2,20.4),d(12,2.9,9.1),d(-12,3.2,6),d(12,3,2)],c:[f(15267071,1.6),f(16730784,2),f(16752704,2),f(10473727,1.6),f(4259792,1.4),f(16760944,1.8),f(6347007,1.4),f(16730666,1.2)]},m=(y,D)=>un({vox:!1,map:y,gloss:D}),A=m(l),S=m(h),T=m(c),I=m(u),R=m(a),C=(...y)=>{let D=Xf(...y);return n.add(D),D};C([-11,0,14.8],[22,0,0],[0,0,-15],44,30,11,7.5,m(r,g)),C([-40,-.02,-.2],[80,0,0],[0,0,-45],100,60,26,15,m(o,_)),C([-11.5,.03,0],[23,0,0],[0,0,-1.6],46,3,11,1,R);let F=m(o,p);C([-40,-.02,15.2],[28.6,0,0],[0,0,-15.4],30,16,9,5,F),C([11.4,-.02,15.2],[28.6,0,0],[0,0,-15.4],30,16,9,5,F),C([-40,-.02,44],[80,0,0],[0,0,-28.8],100,38,26,9.4,F),C([11.5,.03,10.6],[1.5,0,0],[0,0,-3],4,6,1,2,R),C([-11,4.2,0],[22,0,0],[0,0,14.8],30,20,11,7,T),C([-11,0,14.8],[0,0,-14.8],[0,4.2,0],30,9,5,1,A);let Y=Ln.z0,v=Ln.z1,b=Ln.h;C([11,0,v],[0,0,14.8-v],[0,4.2,0],10,9,1.6,1,A),C([11,0,0],[0,0,Y],[0,4.2,0],16,9,2.7,1,A),C([11,b,Y],[0,0,v-Y],[0,4.2-b,0],4,3,.7,.38,A),C([11.5,0,15],[0,0,v-15],[0,5.6,0],12,11,2.6,3,S),C([11.5,0,Y],[0,0,-Y-.2],[0,5.6,0],18,11,4.4,3,S),C([11.5,b,v],[0,0,Y-v],[0,5.6-b,0],5,6,1.05,1.6,S),C([11,0,Y],[.5,0,0],[0,b,0],1,5,.2,1.2,R),C([11.5,0,v],[-.5,0,0],[0,b,0],1,5,.2,1.2,R),C([11,b,Y],[.5,0,0],[0,0,v-Y],1,4,.2,1,R),C([10.98,.012,v],[.54,0,0],[0,0,Y-v],1,4,.2,1,R),C([-11.5,0,-.2],[0,0,15.2],[0,5.6,0],30,11,8,3,S),C([-11.5,0,15],[23,0,0],[0,5.6,0],46,11,12,3,S),C([-11.5,5.6,15],[23,0,0],[0,0,-15.2],4,4,8,6,R),C([11,0,14.8],[-22,0,0],[0,4.2,0],1,1,7,1,A).visible=!1,C([11,0,14.7],[-22,0,0],[0,4.2,0],44,9,7,1,A);let V=[[-11.5,-7.5],[-3.5,-1.6],[1.6,3.5],[7.5,11.5]];for(let[y,D]of V){let P=D-y,z=Math.ceil(P*2);C([y,0,-.2],[0,3,0],[P,0,0],6,z,1.5,P/2,S),C([D,0,.2],[0,3,0],[-P,0,0],6,z,.7,P/4.2,A),ae(y,-.25,D,.25,4.2)}for(let[y,D]of V)for(let[P,z]of[[y,-1],[D,1]])Math.abs(P)<11&&C(z<0?[P,0,-.2]:[P,0,.2],[0,0,z<0?.4:-.4],[0,3,0],1,6,.2,1.5,R);C([-11.5,3,-.2],[0,2.6,0],[23,0,0],5,46,1.3,11,S),C([11,3,.2],[0,1.2,0],[-22,0,0],3,44,.3,5.5,A),C([-11.5,3,.2],[23,0,0],[0,0,-.4],40,1,11,.2,R),ae(-11.5,-.2,-11,15,5.6),ae(11,-.2,11.5,Y,5.6),ae(11,v,11.5,15,5.6),ae(-11.5,14.7,11.5,15,5.6),C([-9,5,-14],[18,0,0],[0,0,8.5],36,17,9,4,I),C([-9,5,-5.5],[18,0,0],[0,.9,0],36,2,9,.5,I),C([9,5,-14],[-18,0,0],[0,.9,0],36,2,9,.5,I),C([-9,5,-14],[0,0,8.5],[0,.9,0],17,2,4,.5,I),C([9,5,-5.5],[0,0,-8.5],[0,.9,0],17,2,4,.5,I),ae(-18,-26,-15.8,28,2),ae(15.8,-26,18,28,2),ae(-18,25.2,18,28,2);let B=.07;for(let[y,D,P]of[[-4.2,3.4,1],[4.2,3.4,2],[-4.2,7.9,3],[4.2,7.9,4]])i(X1(P),B,y,0,D,Math.PI/2),ae(y-.45,D-1.55,y+.45,D+1.55,2);for(let y=0;y<4;y++)for(let D of[-1,1])y>2||i(q1(y*3+D),.08,D*(4.2+y*1.85),0,14.2);ae(-10.2,13.7,-3.2,14.8,2.7),ae(3.2,13.7,10.2,14.8,2.7),i(Y1(),B,hr.x,0,hr.z+.55),ae(-1.4,12.5,1.4,14.8,2.9),i(Z1(),B,-9.2,0,6.8),ae(-9.85,4.2,-8.55,9.4,1.2),i($1(),.055,-9.2,1.12,5.1,-Math.PI/2),i(K1(),.055,-9.2,1.12,7,-Math.PI/2),i(Q1(),B,8.7,0,5.5),i(Yf(),.08,8.7,0,4.1,Math.PI),i(Yf(),.08,8.7,0,6.9),ae(7.8,3.7,9.6,7.3,1.2),i(Ua(),B,2.5,0,1),ae(2.1,.6,2.9,1.4,1.1),i(Ms(9068600),.065,-10.2,0,1.2,.2),i(Ms(3828352),.065,-10.1,.78,1.2,.5),i(Ms(9060408),.065,10.2,0,11.6,.1),ae(-10.8,.7,-9.7,1.7,1.5);let q=J1();for(let y of[-4.6,4.6]){for(let z of[-8.6,-11.4])i(q,.052,y,.16,z,y<0?Math.PI/2:-Math.PI/2);let D=new pt(22,2,72);D.box(0,0,0,22,2,72,mn([9211008,7631978],.3)),D.box(0,1,0,1,1,72,13674536).box(21,1,0,1,1,72,13674536),i(D,.08,y,0,-10);let P=new pt(7,62,7);P.box(0,0,0,7,62,7,mn([11842728,10132112],.2)),P.box(0,0,0,7,12,7,(z,tt,at)=>(z+tt+at>>2)%2?13674536:1842720),i(P,.08,y,.1,-10),ae(y-.55,-12.2,y+.55,-7.8,2.2)}i(Da(3108728),.078,7.6,0,-17.6,.5),ae(5.6,-19,9.7,-16.2,1.5),i(Da(0,1),.078,-10.2,0,-16.4,-.35),ae(-12.3,-17.6,-8.1,-15.1,1.5),i(Da(11569712),.078,-1.5,0,-21,Math.PI-.1),ae(-3.8,-22.2,.9,-19.9,1.5),i(Ah(2642080,8438015),.062,-9.6,0,-.75),ae(-10.3,-1.3,-8.9,-.2,2.1),i(Ah(2125904,9502656),.062,9.6,0,-.75),ae(8.9,-1.3,10.3,-.2,2.1),i(qr(),.07,-12.6,0,-5),i(qr(),.07,-13.5,0,-5.5,.4),ae(-14,-6,-12.1,-4.5,1),i(Ua(),B,2.5,0,-1),ae(2.1,-1.4,2.9,-.6,1.1),i(Ua(),B,-7,0,-10);for(let[y,D,P]of[[-19,-14,1],[-21,-4,2],[20,-9,3],[22,-22,4],[-24,-26,5],[14,-30,6],[-9,-31,7]])i(qf(P),.2,y,0,D,P);let nt=j1();i(nt,.075,-8.2,0,16.4),ae(-9.35,15.7,-7.05,17.1,1.5),i(nt,.075,-5.3,0,16.5,.12),ae(-6.5,15.7,-4.1,17.2,1.5),i(t_(),.075,3.4,0,21.2),ae(.8,20.2,6.1,22.2,2.7),i(e_(),.085,-8.4,0,21.4,.22),ae(-11.4,19.6,-5.5,23.2,2.8),i(n_(),.075,1.6,0,15.9,Math.PI),ae(.5,15.2,2.7,16.6,1.4),i(Ms(9068600),.075,9.6,0,16.1,.2),i(Ms(3828352),.075,10.7,0,16.3,-.1),i(Ms(9060408),.07,10.1,.9,16.2,.5),ae(9,15.4,11.4,16.9,1.7),i(Ms(6969912),.075,10.8,0,22.8,.6),ae(10.1,22.1,11.5,23.5,.9),i(qr(),.07,-13.9,0,12.4),i(qr(),.07,-14.6,0,11.5,.6),ae(-15.2,10.9,-13.3,13,1),i(qr(),.07,13.9,0,23.6,.3),i(Ah(2642080,8438015),.062,-12,0,8.6,-Math.PI/2),ae(-12.6,7.9,-11.5,9.3,2.1),i(Ua(),B,12.1,0,11.3),ae(11.7,10.9,12.5,11.7,1.1),i(Da(6978106),.078,13.9,0,-1.4,Math.PI/2+.06),ae(12.9,-3.7,14.9,.9,1.5);for(let y of[-9.4,-1.4,4.4])i(Zf(),.075,y,3.1,15.35);i(i_(),.12,-5.5,5.6,8),i(Zf(),.12,4,5.6,11);for(let[y,D,P]of[[-20,5,8],[20.5,9,9],[-19,21,10],[-7,29,11],[8,30,12],[21,24,13]])i(qf(P),.2,y,0,D,P);let G=new pt(5,70,5);G.box(0,0,0,5,70,5,5265500),i(G,.1,13,0,-16),ae(12.7,-16.3,13.3,-15.7,7);let j=new pt(44,30,6);j.box(0,0,0,44,30,6,2304044),j.box(0,0,0,44,1,6,ct(16723984,3)).box(0,29,0,44,1,6,ct(16723984,3)).box(0,0,0,1,30,6,ct(16723984,3)).box(43,0,0,1,30,6,ct(16723984,3)),i(j,.1,13,5.6,-16,.35);let X=new pt(16,58,4);X.box(0,0,0,3,58,3,3949126),X.box(0,55,0,16,3,3,3949126),X.box(10,54,0,6,1,3,ct(16752704,7)),i(X,.1,-14,0,-19.3,0,[1,0,2]),i(X,.1,-14.4,0,21.5,0,[1,0,2]),i(X,.1,14.4,0,22.6,Math.PI,[1,0,2]);let ht=new pt(9,4,6);ht.box(0,1,0,9,3,6,3949126),ht.box(1,0,1,7,1,4,ct(16767136,7));for(let[y,D,P,z]of[[-4,4.3,15.25,0],[6.5,4,15.25,0],[11.75,3.05,9.1,Math.PI/2],[-11.75,3.6,6,-Math.PI/2]])i(ht,.075,y,D,P,z);for(let y=0;y<2;y++){let D=new pt(4,14,300);for(let P=0;P<300;P+=1)P%18<2&&D.box(1,0,P,2,14,1,4866616),D.set(1,10,P,5918788).set(1,9,P,5918788).set(1,4,P,5918788).set(1,3,P,5918788);i(D,.12,y?16.6:-16.6,0,-10),i(D,.12,y?16.6:-16.6,0,25.5),y&&i(D,.12,0,0,25.9,Math.PI/2)}let ut=new pt(26,2,5);ut.box(0,1,0,26,1,5,10133664),ut.box(1,0,1,24,1,3,ct(14221288,5));let gt=new pt(26,2,5);gt.box(0,1,0,26,1,5,10133664),gt.box(1,0,1,24,1,3,ct(9488544,1));for(let y of[-5.5,5.5])for(let D of[4,10])i(D===4&&y>0?gt:ut,.08,y,4.04,D,Math.PI/2);let Wt=new pt(12,1,12);Wt.box(0,0,0,12,1,12,ct(14216447,6));for(let y of[-6.6,-2.6,2.6,6.6])for(let D of[-8,-12])i(Wt,.08,y,4.93,D);let Ot=un({}),K=e.map(y=>y.q).join("+"),et=[];for(let y of e){let D=new ne(y.geometry(),Ot);et.push(D),D.matrixAutoUpdate=!1,n.add(D)}let Z=(y,D,P,z,tt,at,Lt,_e,an)=>{let se=r_(y,D,P,z,an);return se.position.set(tt,at,Lt),se.rotation.y=_e||0,se.updateMatrix(),se.matrixAutoUpdate=!1,n.add(se),se},rt=Math.PI,yt={};yt.main=Z("PUMP & SCREAM","#ff4028",9.5,1.5,0,4.35,-.32,rt,{size:34,sub:"GAS \u2022 SODA \u2022 SLURP!",border:!1,power:3.2}),Z("PUMP & SCREAM","#ff5030",7.5,.8,0,5.45,-14.1,rt,{size:30,border:!1,power:2.6}),Z("PUMP & SCREAM","#ff5030",7.5,.8,0,5.45,-5.4,0,{size:30,border:!1,power:2.2}),Z("SLURP-O-MATIC","#ff5ab0",2.7,.55,0,3.25,12.4,rt,{size:26,power:3}),Z("SNACKS","#9fb096",4,1,-10.95,3.15,8.3,rt/2,{size:30,sub:"FOR THE UNDEAD",bg:"#121a18",power:.5}),Z("OPEN 24H","#30e0ff",1.8,.6,-2.55,2.4,-.24,rt,{size:24,power:2.6}),Z("SLURP!","#ff50a0",1.8,.7,2.55,2.3,-.24,rt,{size:26,power:2.6}),Z("USCITA","#40ff90",1.5,.46,10.94,3,9.1,-rt/2,{size:28,power:2.6}),Z("REFILL","#ffb040",2.2,.62,11.56,3.95,9.1,rt/2,{size:30,power:2.8}),Z("PUMP & SCREAM","#ff4aa0",7,1.15,5.6,4.55,15.06,0,{size:32,border:!1,power:2.8}),Z("VIETATO MORIRE QUI","#30e0ff",3.6,.62,-6.6,2.75,15.06,0,{size:22,power:2.2}),Z("PORTA \u2192","#40ff90",1.9,.55,10,2.7,15.06,0,{size:26,power:2.4}),Z("SLURP!","#30e0ff",3.4,1.2,-11.56,3.3,3,-rt/2,{size:34,power:2.6}),Z("24H","#ff5030",1.5,.8,11.56,2.6,3,rt/2,{size:32,power:2.4}),Z("EXIT","#ff3018",1,.42,0,3.5,.24,0,{size:26,power:2.6}),Z("NIENTE RESTI","#d8c890",2.2,.55,10.95,2.6,12.2,-rt/2,{size:20,bg:"#401410",power:.55}),Z("FREE REFILL*","#ffc030",3.4,.8,10.95,3.1,5.5,-rt/2,{size:26,sub:"*per sempre",power:1.6});for(let y of[-.32,.32]){let D=Z("PUMP&SCREAM","#ffc030",4,1.1,13+Math.sin(.35)*y*1.05,7.75,-16+Math.cos(.35)*y*1.05,y<0?rt+.35:.35,{size:24,border:!1,power:2.6});Z("$4.20","#ff3a20",3.4,1.3,D.position.x,6.45,D.position.z,D.rotation.y,{size:34,border:!1,power:3})}let wt=new ne(new rr(110,24,12),new tn({side:on,depthWrite:!1,uniforms:{uFlash:hn.uFlash,uT:hn.uT},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float uFlash,uT;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);if(v.y<-.005){gl_FragColor=vec4(.0021,.0033,.0070,1.);return;}vec2 p=v.xz/(y+.18);float c=n(p*1.3+uT*.02)*.6+n(p*3.1+uT*.04)*.4;vec3 col=mix(vec3(.045,.035,.075),vec3(.006,.012,.035),smoothstep(0.,.5,y));col+=vec3(.10,.03,.035)*exp(-y*9.);col+=smoothstep(.45,.9,c)*vec3(.03,.035,.06)*(1.+uFlash*9.);
vec3 m=normalize(vec3(-.35,.42,-1.));float md=dot(v,m);col+=vec3(.95,1.,.85)*smoothstep(.9975,.998,md)*1.6*(.7+.3*n(v.xy*40.))+vec3(.12,.17,.2)*pow(max(md,0.),60.);gl_FragColor=vec4(col+uFlash*vec3(.12,.16,.25),1.);}`}));wt.renderOrder=-2,n.add(wt);let Dt=Ci(512,64,(y,D,P)=>{y.clearRect(0,0,D,P);let z=0;for(;z<D;){let tt=8+Q(26)|0,at=8+Q(40)|0;y.fillStyle="#0a0c14",y.fillRect(z,P-at,tt,at);for(let Lt=P-at+3;Lt<P;Lt+=4)for(let _e=z+2;_e<z+tt-2;_e+=3)Math.random()<.13&&(y.fillStyle=Ce(["#ffb050","#ff7030","#60a0c0"]),y.fillRect(_e,Lt,1,2));z+=tt-1}});Dt.repeat.set(2,1),Dt.wrapT=Ti;let Kt=new ne(new gs(85,85,24,32,1,!0),new je({map:Dt,side:on,alphaTest:.5,fog:!1}));Kt.position.y=8.5,Kt.renderOrder=-1,n.add(Kt);let Xt=new gs(.35,2.1,4.7,14,1,!0);Xt.translate(0,-2.35,0);let L=new tn({transparent:!0,depthWrite:!1,side:rn,blending:Qn,uniforms:{c:{value:new kt(.16,.21,.28)}},vertexShader:"varying float a;varying vec3 n,e;void main(){a=1.+position.y/4.7;vec4 m=modelViewMatrix*vec4(position,1.);e=normalize(-m.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 n,e;uniform vec3 c;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);gl_FragColor=vec4(c*a*a*f,1.);}"}),Be=new jn(Xt,L,4);Be.frustumCulled=!1;{let y=new Yt,D=0;for(let P of[-2.6,2.6])for(let z of[-8,-12])Be.setMatrixAt(D++,y.makeTranslation(P,4.9,z))}L.vertexShader=L.vertexShader.replaceAll("modelViewMatrix*","modelViewMatrix*instanceMatrix*"),n.add(Be);let qt=t?450:1100,te=new Float32Array(qt*6),It=new Float32Array(qt*2);for(let y=0;y<qt;y++){let D=[Q(),Q(),Q()];te.set(D,y*6),te.set(D,y*6+3),It[y*2+1]=1}let he=new Xe;he.setAttribute("position",new me(te,3)),he.setAttribute("k",new me(It,1));let bt=new _a(he,new tn({transparent:!0,depthWrite:!1,blending:Qn,uniforms:{uT:hn.uT,uFlash:hn.uFlash},vertexShader:`attribute float k;uniform float uT;varying float a;void main(){vec3 B=vec3(26.,12.,26.);vec3 s=position*B;s.y-=uT*(15.+position.x*5.);s.x+=uT*1.2;vec3 p=mod(s-cameraPosition,B)-B*.5+cameraPosition;p.y+=k*.42;p.x-=k*.035;a=.22*k+.03;
bool dry=(p.z>-.3&&p.z<15.2&&abs(p.x)<11.6)||(abs(p.x)<9.&&p.z<-5.5&&p.z>-14.&&p.y<5.9);gl_Position=dry||p.y<0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying float a;uniform float uFlash;void main(){gl_FragColor=vec4(vec3(.5,.62,.8)*a*(1.+uFlash*3.),1.);}"}));bt.frustumCulled=!1,n.add(bt);let E=new pt(50,5,2);E.box(0,0,0,50,5,2,(y,D)=>ue(y>>3,D,5)<.3?6965286:9068596),E.cut(0,4,0,2,1,2).cut(48,0,0,2,1,2);for(let y of[3,46])E.box(y,2,0,1,1,1,11579560);let M=Ri();fi(M,0,1.5,-.4);let k=un({kind:"dyn",cube:M}),J=new jn(Vn(E,.088,[25,2,1]),k,15);J.frustumCulled=!1,n.add(J);let ot=Th.map((y,D)=>({x:(y[0]+y[1])/2,w:y[1]-y[0],n:5,hp:100,i:D,z:0}));ot.push({x:11.2,z:(Ln.z0+Ln.z1)/2,w:Ln.z1-Ln.z0,n:5,hp:100,i:3,door:!0});let $=new we,Tt=Ri();fi(Tt,11.8,1.4,9.1);let dt=un({kind:"dyn",cube:Tt}),_t=Vn(s_(),.0625,[0,0,1.5]),re=[0,1].map(y=>{let D=new ne(_t,dt);return D.position.set(11.25,.02,y?Ln.z1:Ln.z0),n.add(D),D}),st={o:0,dir:1,b:ot[3],hit:0},Mt=(y,D)=>{let P=Math.abs(D.x-11.2)<2.1&&Math.abs(D.z-st.b.z)<1.7;P&&st.o<.02&&(st.dir=D.x<11.2?1:-1),st.o+=((P?1:0)-st.o)*Math.min(1,y*9),st.hit=Math.max(0,st.hit-y*4);let z=st.o*1.75*st.dir+Math.sin(st.hit*30)*st.hit*.06,tt=st.b.n>0;re[0].rotation.y=-Math.PI/2+z,re[1].rotation.y=Math.PI/2-z,re[0].visible=re[1].visible=tt,Eh[0].on=tt&&st.o<.4,et[0].visible=!(D.z>15.3&&tt),et[3].visible=!qi(D.x,D.z)},Nt=(y,D,P)=>{y.door||($.position.set(y.x+(1-P)*.4,.38+D*.52-(1-P)*1.2,-.32-D%2*.09-(1-P)*1.4),$.rotation.set((1-P)*2,0,(D%2?1:-1)*(.03+.05*ue(y.i,D,3))+(1-P)),$.scale.set(y.w/4.1*1.03,1,1).multiplyScalar(P>0?1:1e-4),$.updateMatrix(),J.setMatrixAt(y.i*5+D,$.matrix),J.instanceMatrix.needsUpdate=!0)};for(let y of ot)if(!y.door)for(let D=0;D<5;D++)Nt(y,D,1);let Pt=new pt(11,17,11);Pt.cyl(1,5,0,5,5,15,mn([12595232,10495e3],.3)),Pt.cyl(1,5,5,5,5.1,4,14729280),Pt.cyl(1,5,15,5,2,2,9476250),Pt.box(4,6,0,3,2,1,1579032);let vt=Ri();fi(vt,5,1,-7);let ee=new jn(Vn(Pt,.062,[5.5,0,5.5]),un({kind:"dyn",cube:vt}),10);ee.frustumCulled=!1,n.add(ee);let Gt=[[-2.6,-3],[2.6,-6.2],[-7.4,-7],[7.6,-9],[0,-14.5],[10.4,-4],[-2.2,17.8],[8.2,18.6],[13.8,14],[-13,16.6]].map(([y,D],P)=>({x:y,z:D,i:P,on:!0})),ge=(y,D)=>{y.on=D,$.position.set(y.x,0,y.z),$.rotation.set(0,y.i,0),$.scale.setScalar(D?1:1e-4),$.updateMatrix(),ee.setMatrixAt(y.i,$.matrix),ee.instanceMatrix.needsUpdate=!0};return Gt.forEach(y=>ge(y,!0)),{bars:ot,setPlank:Nt,door:st,doorTick:Mt,barrels:Gt,setBarrel:ge,signs:yt,quads:K,cones:Be,rain:bt}}var ur=.5,ye=64,Zr=101,Ch=-16,Ph=-24.5,fr=ye*Zr,Hn=new Uint8Array(fr),bs=(n,t)=>{let e=ve((n-Ch)/ur|0,0,ye-1),i=ve((t-Ph)/ur|0,0,Zr-1);return e+i*ye};function Kf(){for(let n=0;n<Zr;n++)for(let t=0;t<ye;t++){let e=Ch+(t+.5)*ur,i=Ph+(n+.5)*ur,s=.32,r=t===0||t===ye-1;for(let o of Na)o.y0<1&&e>o.x0-s&&e<o.x1+s&&i>o.z0-s&&i<o.z1+s&&(r=!0);Hn[t+n*ye]=r?1:0}}var lr=new Int32Array(fr);function Fa(n,t,e){n.fill(9999);let i=0,s=0,r=bs(t,e);if(Hn[r]){let o=r,a=1e9,l=r%ye,c=r/ye|0;for(let h=-3;h<4;h++)for(let u=-3;u<4;u++){let d=l+u,f=c+h;if(d<0||f<0||d>=ye||f>=Zr)continue;let g=d+f*ye;!Hn[g]&&u*u+h*h<a&&(a=u*u+h*h,o=g)}r=o}for(n[r]=0,lr[s++]=r;i<s;){let o=lr[i++],a=n[o]+1,l=o%ye;l>0&&!Hn[o-1]&&n[o-1]>a&&(n[o-1]=a,lr[s++]=o-1),l<ye-1&&!Hn[o+1]&&n[o+1]>a&&(n[o+1]=a,lr[s++]=o+1),o>=ye&&!Hn[o-ye]&&n[o-ye]>a&&(n[o-ye]=a,lr[s++]=o-ye),o<fr-ye&&!Hn[o+ye]&&n[o+ye]>a&&(n[o+ye]=a,lr[s++]=o+ye)}}function Ih(n,t,e,i){let s=bs(t,e),r=s%ye,o=s/ye|0,a=n[s],l=0,c=0;Hn[s]&&(a=99999);for(let f=-1;f<2;f++)for(let g=-1;g<2;g++){if(!g&&!f)continue;let _=r+g,p=o+f;if(_<0||p<0||_>=ye||p>=Zr)continue;let m=_+p*ye;if(Hn[m]||g&&f&&(Hn[r+g+o*ye]||Hn[r+p*ye]))continue;let A=n[m]+(g&&f?.4:0);A<a&&(a=A,l=g,c=f)}if(!l&&!c)return!1;let h=Ch+(r+l+.5)*ur-t,u=Ph+(o+c+.5)*ur-e,d=Math.hypot(h,u)||1;return i.x=h/d,i.z=u/d,!0}function dr(n,t){for(let e of Na){if(e.y0>1.2)continue;let i=ve(n.x,e.x0,e.x1),s=ve(n.z,e.z0,e.z1),r=n.x-i,o=n.z-s,a=r*r+o*o;if(!(a>=t*t))if(a>1e-8){let l=Math.sqrt(a),c=(t-l)/l;n.x+=r*c,n.z+=o*c}else{let l=n.x-e.x0,c=e.x1-n.x,h=n.z-e.z0,u=e.z1-n.z,d=Math.min(l,c,h,u);d===l?n.x=e.x0-t:d===c?n.x=e.x1+t:d===h?n.z=e.z0-t:n.z=e.z1+t}}}function di(n,t,e){let i=e;t.y<0&&(i=Math.min(i,-n.y/t.y));let s=r=>{let o=0,a=i;for(let l of["x","y","z"]){let c=r[l+"0"],h=r[l+"1"],u=t[l],d=n[l];if(Math.abs(u)<1e-7){if(d<c||d>h)return}else{let f=(c-d)/u,g=(h-d)/u;if(f>g){let _=f;f=g,g=_}if(f>o&&(o=f),g<a&&(a=g),o>a)return}}o>0&&(i=o)};for(let r of Na)s(r);for(let r of o_)s(r);return Eh[0].on&&s(Eh[0]),i}var Eh=[{on:!0,x0:11.15,x1:11.35,y0:0,y1:2.6,z0:8.1,z1:10.1}],pr=(n,t)=>!Hn[bs(n,t)],o_=[{x0:-11.5,x1:11.5,y0:3,y1:5.6,z0:-.2,z1:.2},{x0:11,x1:11.5,y0:2.6,y1:5.6,z0:8.1,z1:10.1},{x0:-11,x1:11,y0:4.2,y1:4.6,z0:0,z1:15},{x0:-9,x1:9,y0:5,y1:5.9,z0:-14,z1:-5.5}];var He=.036,a_=[[8227938,7043668,9214576,5793610],[9080936,7765080,10265212,6186056],[6586458,5533772,7770216,4479038]],Sn=(n,t)=>(e,i,s)=>n[ue(e+t,i*3+t,s+7)*n.length|0],Oa=[5903376,3935242,7216148];function c_(n){let t=Sn(a_[n.skin||0],n.seed),e=Sn(n.shirt,3),i=Sn(n.pants,5),s=new ui(24e3),r=n.wide||0,o=(f,g,_)=>ue(f+n.seed,g,_),a=(f,g)=>(_,p,m)=>o(_>>1,p>>1,m>>1)<g?o(_,p,m)<.35?Ce(Oa):t(_,p,m):f(_,p,m),l=17+r*2,c=9+r*2,h=new pt(l,18,c);if(h.box(1,0,1,l-2,3,c-2,i),h.box(0,3,0,l,14,c,a(e,n.rag)),h.box(5+r,17,2+r,7,1,5,t),n.rag>.1)for(let f=0;f<l;f++)for(let g of[0,c-1])o(f,1,g)<.55&&h.box(f,3,g,1,1+(o(f,2,g)*3|0),1,-1);for(let f=0;f<4;f++)h.set(6+r+f,15-f,c-1,t(f,1,1)).set(10+r-f,15-f,c-1,t(f,2,1));if(n.gut){h.cut(3,6,c-2,6,5,2),h.box(3,6,c-3,6,5,1,Sn(Oa,1));for(let f of[6,8,10])h.box(3,f,c-2,5,1,1,13156512)}if(n.belly&&h.ball(l/2-.5,8,c/2+.5,l/2+1.4,8.5,c/2+1,(f,g,_)=>o(f>>1,g>>1,_>>1)<.35?ct(10157888,3):t(f,g,_)),n.apron&&(h.box(3,3,c-1,l-6,11,1,Sn([14210240,12893864],2)),h.box(5,6,c-1,3,2,1,9052184)),n.badge&&h.box(l-6,12,c-1,4,2,1,15261888),n.collar&&h.box(4+r,15,c-1,9,2,1,n.collar),h.emit(s,He,[l/2,0,c/2],{part:0}),n.burger){let f=new pt(21,18,19),g=Sn([13141052,12088368,14193736],3);f.ball(10,9,9,10.4,9,9.6,(_,p,m)=>p>9?p>13&&o(_,p,m)<.1?15787200:g(_,p,m):void 0),f.box(1,8,1,19,2,17,Sn([5937720,4884528],1)),f.box(0,7,2,21,1,15,15773736),f.box(1,4,1,19,3,17,Sn([5909530,4726804],2)),f.box(2,0,2,17,4,15,g),f.box(4,11,16,4,4,3,1578e3).box(13,11,16,4,4,3,1578e3),f.box(5,12,18,2,2,1,ct(16767040,9)).box(14,12,18,2,2,1,ct(16767040,9));for(let _=3;_<18;_+=2)f.box(_,6,18,1,2,1,15261896);f.box(3,5,18,15,1,1,6950928),f.emit(s,He*1.12,[10.5,0,9.5],{part:1})}else{let f=new pt(15,19,16),g=1,_=1;f.box(g,0,_,13,14,12,t),f.cut(g,0,_,2,1,12).cut(g+11,0,_,2,1,12),f.box(0,6,6,1,4,3,t),o(1,2,3)<.6&&f.box(14,6,6,1,4,3,t);for(let p of[g+2,g+8])f.box(p,7,_+10,3,4,1,1316366),f.cut(p,7,_+11,3,4,1),f.box(p-1,11,_+11,5,1,2,t),f.box(p+(p>5?0:1),8,_+10,2,2,1,ct(n.eye,9));f.box(g+6,5,_+11,1,3,2,t),f.cut(g+5,5,_+11,1,1,1).cut(g+7,5,_+11,1,1,1),f.box(g+2,1,_+10,9,4,2,1837576),f.cut(g+2,1,_+11,9,4,1);for(let p=0;p<9;p++)o(p,9,1)<.62&&f.set(g+2+p,4,_+11,13946020),o(p,9,2)<.5&&f.set(g+2+p,1,_+11,13156504);if(f.box(g+2,0,_+11,9,1,1,t),n.drool)for(let p of[4,7,8])f.box(g+p,-0,_+12,1,3+(p&1),1,Sn([3935242,5903376],p));for(let p=0;p<16;p++){let m=g+o(p,5,5)*13|0,A=2+o(p,6,5)*12|0,S=_+o(p,7,5)*12|0;o(p,1,8)<.5?f.set(m,A,_+11,Ce(Oa)):f.set(m,13,S,4864048)}if(n.hair)for(let p=0;p<13;p++)for(let m=0;m<11;m++)o(p>>1,3,m>>1)<.75&&f.box(g+p,14,_+m,1,1+(o(p,8,m)*2|0),1,Sn([n.hair,n.hair>>1&8355711],1));n.cap&&(f.box(g-1,11,_-1,15,5,13,Sn([n.cap,(n.cap>>1&8355711)+1052688],2)),f.cut(g,11,_+11,13,1,1),f.box(g-1,11,_+11,15,2,4,Sn([n.cap,1054760],4)),f.box(g+1,16,_+1,11,1,9,n.cap)),f.emit(s,He,[7.5,0,7],{part:1})}for(let f of[0,1]){let g=new pt(6+r,10,6+r);g.box(0,0,0,6+r,10,6+r,t),g.box(0,n.sleeve||4,0,6+r,10-(n.sleeve||4),6+r,a(e,n.rag*.8)),g.emit(s,He,[3+r/2,9,3+r/2],{part:2+f*2});let _=f===1&&(n.cup||n.horn),p=new pt(_?26:9,_?26:15,_?26:11),m=_?9:2,A=_?10:2,S=_?5:0;p.box(m,S+4,A,5+r,11,5+r,a(t,0));for(let T=0;T<7;T++)p.set(m+(o(T,f,1)*5|0),S+5+(o(T,f,2)*8|0),A+4+r,Ce(Oa));p.box(m-0,S+2,A,5+r,2,5+r,t);for(let T=0;T<3+(r>1?1:0);T++)p.box(m+T*2,S,A+3,1,3,2+r,t);if(f===1&&n.cup&&(p.cyl(2,11,6,14,4,11,(T,I,R)=>R>=23?15262928:R===17||R===19?15261900:Sn([12068892,10493460],2)(T,I,R)),p.box(11,7,24,1,1,2,16777215),p.box(12,2,24,2,4,1,3806216)),f===1&&n.horn){p.box(10,3,12,4,5,5,11543576);for(let T=0;T<8;T++)p.cyl(2,12,6,17+T,2+T*.75,1,T===7?15789280:14210244);p.cyl(2,12,6,24,5,1,2763820),p.cyl(2,12,6,24,2,1,14736588)}p.emit(s,He,[m+2.5+r/2,S+14,A+2.5+r/2],{part:3+f*2})}for(let f of[0,1]){let g=new pt(7+r,10,7+r);g.box(0,0,0,7+r,10,7+r,a(i,n.rag*.5)),g.emit(s,He,[3.5+r/2,9.5,3.5+r/2],{part:6+f*2});let _=new pt(7+r,13,11+r);_.box(0,3,0,7+r,10,7+r,(p,m,A)=>o(p>>1,m>>1,f)<n.rag+.1||m<5?t(p,m,A):i(p,m,A)),_.box(0,0,0,7+r,3,10+r,n.shoe?Sn([n.shoe,n.shoe>>1&8355711],1):t),_.emit(s,He,[3.5+r/2,12.5,3.5+r/2],{part:7+f*2})}let u=s.geometry(!0);u.boundingSphere=new bn(new U,1e4);let d=s.parts.map(f=>{let g=new Xe;for(let _ in u.attributes)_.startsWith("skin")||g.setAttribute(_,u.attributes[_]);return g.setIndex(u.index),g.setDrawRange(f.start,f.count),g.boundingSphere=new bn(new U,1),g});return{geo:u,parts:s.parts,gibs:d,w:r,o:n}}var za={a:{n:5,hp:1,sp:1.15,val:1,col:13134368,o:{seed:1,skin:1,shirt:[14184476,12607512,14711848],pants:[2902642,2374750,3561090],rag:.13,eye:16771216,cup:1,shoe:3814448}},b:{n:5,hp:1,sp:1.2,val:1,col:2783864,o:{seed:9,skin:0,shirt:[2783864,2254436,14205024],pants:[5918784,4866612],rag:.12,eye:16767072,hair:3811352,shoe:2104348,gut:1}},c:{n:4,hp:1.1,sp:1.1,val:1,col:13157552,o:{seed:17,skin:2,shirt:[11545640,10101792,14209208],pants:[2632756,2106412],rag:.1,eye:16752704,hair:6969928,apron:1,shoe:1053204}},run:{n:6,hp:.62,sp:3.1,val:1.4,col:6978128,o:{seed:23,skin:2,shirt:[6969932,5909026,8022618],pants:[4860452,3940894],rag:.34,eye:5308208,drool:1,gut:1}},fat:{n:3,hp:1.7,sp:.95,val:2,col:10157888,boom:1,scale:1.12,o:{seed:31,skin:0,shirt:[13153368,11575368],pants:[4869738,3948634],rag:.16,eye:10551104,wide:2,belly:1,shoe:2105376}},burg:{n:3,hp:4,sp:1,val:4,col:13141052,scale:1.22,o:{seed:41,skin:1,shirt:[14168096,12593176,14725168],pants:[14725168,13146660],rag:.05,eye:16767040,burger:1,wide:2,sleeve:1,shoe:11542552}},boss:{n:1,hp:26,sp:1.35,val:25,col:2375786,scale:1.72,boss:1,o:{seed:53,skin:0,shirt:[2506598,1979220,3033718],pants:[1977928,1582652],rag:.05,eye:16762928,cap:2243166,horn:1,wide:1,sleeve:3,badge:1,collar:1715272,shoe:1579032}}},Kr=()=>new U,Lh=new Yt,Yi=Kr(),Ss=Kr(),$r=Kr(),Dh={x:0,z:0},Jf=new Yt,Ba=class{constructor(t,e){this.scene=t,this.ctx=e,this.all=[],this.live=[],this.gibs=[];for(let i in za){let s=za[i];s.m=c_(s.o),s.k=i;for(let r=0;r<s.n;r++)this.all.push(this.make(s))}for(let i=0;i<(e.low?12:22);i++){let s=new ne(this.all[0].t.m.gibs[1],un({kind:"dyn",rim:.6}));s.visible=!1,t.add(s),this.gibs.push({m:s,v:Kr(),w:Kr(),life:0})}}make(t){let e=[],i=(h,u,d,f)=>{let g=new Gr;return g.position.set(u,d,f),h&&h.add(g),e.push(g),g},s=new we,r=new we,o=t.o.wide||0;s.rotation.order="YXZ",s.scale.setScalar(t.scale||1),s.add(r),r.position.y=22*He;let a=i(r,0,0,0);i(a,0,18*He,.02);for(let h of[-1,1]){let u=i(a,h*(11.2+o*1.4)*He,16*He,0);i(u,0,-8.5*He,0)}for(let h of[-1,1]){let u=i(r,h*(4.4+o*.6)*He,0,0);i(u,0,-9.5*He,0)}let l=un({kind:"dyn",holes:!0,rim:1,scale:He}),c=new fa(t.m.geo,l);if(c.frustumCulled=!1,c.castShadow=!0,c.matrixAutoUpdate=!1,c.bind(new pa(e,e.map(()=>Jf.clone())),Jf),s.visible=c.visible=!1,this.scene.add(c,s),t.boss){let h=(u,d,f,g,_,p,m,A,S,T)=>{let I=document.createElement("canvas");I.width=128,I.height=d>f*5?20:32;let R=I.getContext("2d");R.fillStyle=g,R.fillRect(0,0,128,40),R.fillStyle=_,R.font=`900 ${T}px monospace`,R.textAlign="center",R.textBaseline="middle",R.fillText(u,64,I.height/2+1,124);let C=new li(I);C.magFilter=De,C.colorSpace=Qe;let F=new ne(new In(d,f),new je({map:C,color:10132122}));F.position.set(m,A,S),p.add(F),F.castShadow=!1};h("SHIFT MANAGER",.46,.085,"#1c304e","#f0e8d0",e[1],0,14.2*He,6.12*He+.001,15),h("BRAAAAD",.2,.06,"#e8e0c8","#1a1a1a",e[0],-.16,13.2*He,5.6*He,26)}return{t,root:s,hip:r,mesh:c,B:e,mat:l,u:l.userData.u,on:!1,hole:0,sev:new Uint8Array(10),php:new Float32Array(10),pos:s.position,vis:!0}}spawn(t,e,i,s,r=1){let o=this.all.find(c=>!c.on&&c.t.k===t)||this.all.find(c=>!c.on&&!c.t.boss);if(!o)return null;let a=o.t;Object.assign(o,{on:!0,dead:0,ph:Q(6),st:0,atk:0,cd:0,stag:0,crawl:!1,slow:0,burn:0,spd:a.sp*Q(1.05,1.35)*(1+Math.min(.5,s*.022)),machine:!a.boss&&Math.random()<.38,sy:0,vx:0,vz:0,fall:0,talk:Q(1,6),lt:0,shout:a.boss?5:0,frz:0,cold:0,pow:1+Math.min(1.2,.06*(s-1)),burnT:0,charge:0,hole:0,rise:1,arc:0,tilt:Q(-.16,.16)}),o.max=o.hp=62*a.hp*(1+.12*(s-1)+.03*(s-1)**2)*r,o.u.uHP.value.fill(-1),o.u.uHit.value=0,o.u.uIce.value=0,o.sev.fill(0);for(let c of o.B)c.scale.setScalar(1);let l=o.max;return o.php.set([l*9,l,l*.34,l*.26,l*.34,l*.26,l*.42,l*.34,l*.42,l*.34]),a.boss&&o.php.fill(l*9),o.root.position.set(e,0,i),o.root.rotation.set(0,0,0),o.root.visible=o.mesh.visible=!0,fi(o.u.uCube.value,e,1.2,i,1),this.live.push(o),o}free(t){t.on=!1,t.root.visible=t.mesh.visible=!1;let e=this.live.indexOf(t);e>=0&&this.live.splice(e,1)}clear(){for(let t of[...this.live])this.free(t);for(let t of this.gibs)t.life=0,t.m.visible=!1}ray(t,e,i,s){let r=null,o=i;for(let a of this.live){if(a.dead||a===s||s&&s.has&&s.has(a))continue;let l=a.t.scale||1;$r.set(a.pos.x-t.x,1.05*l-t.y,a.pos.z-t.z);let c=$r.dot(e),h=1.5*l;if(!(c<-h||c-h>o||$r.lengthSq()-c*c>h*h))for(let u=0;u<10;u++){if(a.sev[u])continue;Lh.copy(a.B[u].matrixWorld).invert(),Yi.copy(t).applyMatrix4(Lh);let d=Lh.elements;Ss.set(d[0]*e.x+d[4]*e.y+d[8]*e.z,d[1]*e.x+d[5]*e.y+d[9]*e.z,d[2]*e.x+d[6]*e.y+d[10]*e.z);let f=a.t.m.parts[u],g=0,_=o,p=u===5&&(a.t.o.cup||a.t.o.horn)?Math.max(f.min.x,-.12):f.min.x;for(let m of["x","y","z"]){let A=m==="x"?p:f.min[m],S=f.max[m];if(Math.abs(Ss[m])<1e-7){if(Yi[m]<A||Yi[m]>S){g=1e9;break}}else{let T=(A-Yi[m])/Ss[m],I=(S-Yi[m])/Ss[m];if(T>I){let R=T;T=I,I=R}T>g&&(g=T),I<_&&(_=I)}}g<=_&&g<o&&(o=g,r=r||{},r.e=a,r.i=u,r.t=g,r.lx=Yi.x+Ss.x*(g+.03),r.ly=Yi.y+Ss.y*(g+.03),r.lz=Yi.z+Ss.z*(g+.03))}}return r}wound(t,e,i,s,r,o){let a=t.hole++%8;t.u.uHole.value[a].set(i,s,r,o),t.u.uHP.value[a]=e}gib(t,e,i,s,r){let o=this.gibs.find(h=>h.life<=0)||this.gibs.reduce((h,u)=>h.life<u.life?h:u),a=t.B[e];o.m.geometry=t.t.m.gibs[e],a.updateWorldMatrix(!0,!1),a.matrixWorld.decompose(o.m.position,o.m.quaternion,o.m.scale),o.v.set(i+Q(-1.4,1.4),s+Q(1.5,4),r+Q(-1.4,1.4)),o.w.set(Q(-9,9),Q(-9,9),Q(-9,9)),o.life=Q(4,6),o.m.visible=!0;let l=t.u.uCube.value,c=o.m.material.userData.u.uCube.value;for(let h=0;h<6;h++)c[h].copy(l[h])}sever(t,e,i,s,r){if(t.sev[e])return;this.gib(t,e,i,s,r);let o=e>=2&&e%2===0?e+1:-1;o>0&&!t.sev[o]&&(this.gib(t,o,i,s,r),t.sev[o]=1),t.sev[e]=1,t.B[e].scale.setScalar(1e-4),e>=6&&!t.dead&&!t.crawl&&(t.crawl=!0,t.spd*=.62)}posOf(t,e,i){return i.setFromMatrixPosition(t.B[e].matrixWorld)}update(t,e,i,s,r){let o=this.ctx,a=this.live;for(let l=a.length-1;l>=0;l--){let c=a[l],h=c.t,u=c.pos,d=h.scale||1,f=c.B;if(c.u.uHit.value=Math.max(0,c.u.uHit.value-t*7),(c.lt-=t)<0&&(c.lt=.12,fi(c.u.uCube.value,u.x,1.2,u.z,.5)),$r.set(u.x,1.1,u.z),c.sph=c.sph||new bn,c.sph.center.copy($r),c.sph.radius=1.7*d,c.mesh.visible=r.intersectsSphere(c.sph),c.dead){c.dead+=t,c.fall=Math.min(1,c.fall+t*2.6);let Z=c.fall*c.fall;c.root.rotation.x=c.fdir*Z*1.5,u.y=(c.crawl?0:.13*d*Z)-(c.dead>3?(c.dead-3)*.35:0),c.pushx*=.93,c.pushz*=.93,u.x+=c.pushx*t,u.z+=c.pushz*t;let rt=1-Z;for(let yt=2;yt<6;yt+=2)f[yt].rotation.x=Ue(f[yt].rotation.x,-2.6+yt*.2,t*5);f[6].rotation.x=-.25*Z,f[8].rotation.x=.12*Z,f[7].rotation.x=.4*rt+.2,c.dead>4.6&&this.free(c);continue}if(c.cold=Math.max(0,c.cold-t*.35),c.u.uIce.value+=((c.frz>0?1:Math.min(.6,c.cold*.6))-c.u.uIce.value)*Math.min(1,t*10),c.frz>0){c.frz-=t,c.vx=c.vz=0,c.atk=0;continue}let g=e.x-u.x,_=e.z-u.z,p=Math.hypot(g,_),m=0,A=0,S=!0,T=null,I=1.05+.35*d;c.cd-=t,c.stag=Math.max(0,c.stag-t),(c.talk-=t)<0&&(c.talk=Q(3,8),o.groan(c,p));let R=o.machine,C=Math.hypot(u.x-R.x,u.z-R.z),F=c.machine&&p>3.2&&!h.boss,Y=null;for(let Z of o.bars)if(Z.n>0&&(Z.door?Math.abs(u.z-Z.z)<Z.w/2+.3&&u.x>11.1&&u.x<12.6:Math.abs(u.x-Z.x)<Z.w/2+.3&&u.z<.25&&u.z>-1.15)){Y=Z;break}let v=qi(e.x,e.z)===qi(u.x,u.z),b=p<I+.45&&(v||!Y)&&o.los(u,g,_,p),V=Z=>Z.door?[-1,0]:[0,1];if(c.atk>0){S=!1;let Z=c.atk;c.atk-=t*(h.k==="run"?1.6:1.05),Z>.45&&c.atk<=.45&&(c.tgt==="p"?b&&o.hurt((h.boss?30:h.k==="burg"?20:h.k==="run"?8:11)*(c.crawl?.6:1)*c.pow,u,c):c.tgt==="m"?o.hitMachine((h.boss?9:3.2)*c.pow):c.bar&&c.bar.n>0&&o.hitBar(c.bar,c)),T=c.tgt==="p"?[g,_]:c.tgt==="m"?[R.x-u.x,R.z-u.z]:V(c.bar)}else if(p<I&&c.cd<0&&b){if(h.boom){o.explodeZ(c);continue}c.atk=1,c.cd=.35,c.tgt="p"}else Y&&(Y.door?u.x>11.2:u.z<0)&&!(p<I&&b)?(c.cd<0&&(c.atk=1,c.cd=h.boss?0:.5,c.tgt="b",c.bar=Y),S=Y.door?u.x>12.15:u.z<-.95,T=V(Y)):F&&C<1.75&&(c.cd<0&&(c.atk=1,c.cd=.6,c.tgt="m"),S=!1,T=[R.x-u.x,R.z-u.z]);h.boss&&!c.atk&&(c.shout-=t,c.shout<0&&c.shout>-1.5?(c.did||(c.did=1,o.bossShout(c)),S=!1,T=[g,_]):c.shout<-1.5&&(c.shout=Q(9,12),c.did=0,c.charge=2.6),c.charge=Math.max(0,c.charge-t));let B=h.boss&&c.shout<0;if(S){let Z=F?s:i;!F&&p<2.2&&v?(m=g/p,A=_/p):Ih(Z,u.x,u.z,Dh)?(m=Dh.x,A=Dh.z):p>.1&&(m=g/p,A=_/p),p<I*.8&&!F&&(m=A=0);for(let rt of a)if(rt!==c&&!rt.dead){let yt=u.x-rt.pos.x,wt=u.z-rt.pos.z,Dt=yt*yt+wt*wt,Kt=.42*(d+(rt.t.scale||1));if(Dt<Kt*Kt&&Dt>1e-5){let Xt=Math.sqrt(Dt),L=(Kt-Xt)/Kt*1.6;m+=yt/Xt*L,A+=wt/Xt*L}}}let q=c.spd*(c.stag>0?.15:1)*(c.slow>0?.4:1)*(c.charge>0?2.5:1)*o.zspeed;c.slow=Math.max(0,c.slow-t);let nt=Math.min(1,t*7);c.vx+=(m*q-c.vx)*nt,c.vz+=(A*q-c.vz)*nt,u.x+=c.vx*t,u.z+=c.vz*t,u.z>-23.5&&Math.abs(u.x)<15.6&&dr(u,.3*Math.min(d,1.3));let G=Math.hypot(c.vx,c.vz);if(!T&&G>.1&&(T=[c.vx,c.vz]),T){let Z=Math.atan2(T[0],T[1])-c.root.rotation.y;Z=Math.atan2(Math.sin(Z),Math.cos(Z)),c.root.rotation.y+=Z*Math.min(1,t*7)}c.ph+=t*(1.2+G*(c.crawl?5:3.9)/d);let j=Math.sin(c.ph),X=Math.cos(c.ph),ht=h.k==="run"||c.charge>0?1:0,ut=Math.min(1,G/.8),gt=c.stag>0?c.stag*2.4:0,Wt=0;if(c.atk>0){let Z=1-c.atk;Wt=Z<.5?-Z*1.6:Z<.68?-.8+(Z-.5)*11:1.18*(1-(Z-.68)/.32)}c.sy+=((c.crawl?1:0)-c.sy)*Math.min(1,t*6);let Ot=c.sy;c.hip.position.y=Ue(22*He+Math.abs(X)*.035*ut-ht*.05,.17,Ot),c.hip.position.x=j*.035*ut,f[0].rotation.set(Ue(.16+ht*.32+Wt*.28-gt*.8,1.38,Ot),j*.1*ut+Wt*.12,c.tilt*.5+j*.07*ut),f[1].rotation.set(Ue(-.12-ht*.25+gt*.7+(B?-.25:0),-1.05,Ot),Math.sin(c.ph*.37)*.22,c.tilt*1.4+X*.09);let K=ht?-.9:-1.32;f[2].rotation.set(Ue(K+j*(ht?.75:.14)-Wt*1,-2.7+j*.55,Ot),0,.1),f[4].rotation.set(Ue((h.o.cup?-.7:B?-1.5:K)-j*(ht?.75:.14)-Wt*1.15,-2.7-j*.55,Ot),B?.35:0,-.1),f[3].rotation.x=Ue(-.28-ht*.5,-.2-j*.2,Ot),f[5].rotation.x=Ue(h.o.cup?-.55:B?-.75:-.28-ht*.5,-.2+j*.2,Ot);let et=.5+ht*.35;f[6].rotation.set(Ue(-j*et*ut,.1+j*.2,Ot),0,.02),f[8].rotation.set(Ue(j*et*ut,.1-j*.2,Ot),0,-.02),f[7].rotation.x=Ue(Math.max(0,X)*.95*ut+.06,.15,Ot),f[9].rotation.x=Ue(Math.max(0,-X)*.95*ut+.06,.15,Ot)}for(let l of this.gibs)if(l.life>0){l.life-=t;let c=l.m.position;l.v.y-=13*t,c.addScaledVector(l.v,t),c.y<.1&&(c.y=.1,l.v.y<-1.2&&o.splat(c.x,c.z,.5),l.v.y*=-.32,l.v.x*=.6,l.v.z*=.6,l.w.multiplyScalar(.5)),l.m.rotation.x+=l.w.x*t,l.m.rotation.y+=l.w.y*t,l.m.rotation.z+=l.w.z*t,l.life<.6&&l.m.scale.multiplyScalar(1-t*4),l.life<=0&&(l.m.visible=!1)}}kill(t,e,i,s){t.dead=.001,t.fall=0,t.atk=0;let r=t.root.rotation.y,o=e*Math.sin(r)+i*Math.cos(r);t.fdir=o<0?-1:1,t.pushx=e*s,t.pushz=i*s}};var Ze=(n,t,e=.3)=>(i,s,r)=>ue(i>>1,s>>1,r>>1)<e?t:n,Dn=Ze(6055532,4871e3),Re=Ze(2369836,1711648),ws=Ze(9067054,7621156),ei=Ze(3820080,3161640),l_=Ze(10123868,8808524);function Gn(n,t,e,i){n.box(t,e,i,8,8,7,ei);for(let s=0;s<4;s++)n.box(t-1,e+s*2,i-1,3,1,7,l_);n.box(t+1,e-6,i+4,7,8,9,ei),n.box(t+1,e-12,i+9,8,10,9,Ze(4872760,3951148))}var h_={pistol(){let n=new pt(14,34,46);Gn(n,3,10,28),n.box(5,8,27,5,14,7,Re),n.box(4,21,8,7,3,28,Re),n.box(4,24,6,7,5,31,Dn);for(let t=28;t<36;t+=2)n.box(4,25,t,7,3,1,3159610);return n.box(6,29,8,1,1,2,ct(6356864,2)),n.box(5,29,34,1,1,2,ct(6356864,1)).box(9,29,34,1,1,2,ct(6356864,1)),n.box(6,25,5,3,3,2,790032),n.box(5,16,21,1,5,6,Re),n.box(4,25,12,7,3,9,11546656),[n,[7,24,30],[7,26,3]]},shotgun(){let n=new pt(16,38,92);n.box(5,24,2,3,3,52,Dn).box(9,24,2,3,3,52,Dn),n.box(5,20,10,7,4,40,Re),n.box(4,19,22,9,6,20,ws);for(let t=24;t<42;t+=3)n.box(4,19,t,9,6,1,4861460);return n.box(4,18,52,9,10,16,Dn),n.box(4,14,68,8,11,24,ws),n.box(5,8,66,6,10,7,ws),n.box(7,27,3,2,2,2,ct(16752688,6)),Gn(n,4,8,64),n.box(3,14,26,11,6,12,ei),n.box(12,21,55,2,3,8,12593176),[n,[8,24,62],[8,25,0]]},smg(){let n=new pt(16,40,64);return n.box(5,22,14,7,8,38,Re),n.box(6,24,2,4,4,14,Dn),n.cyl(2,8,26,4,3.4,6,Re),n.cyl(2,8,14,26,5,9,Ze(12592152,10492946)),n.box(3,16,28,11,2,5,15261900),n.cyl(2,8,14,25,5,1,11581624),n.box(6,30,20,4,2,16,Dn),n.box(5,8,42,5,14,7,Re),n.box(5,24,52,5,4,12,Dn),Gn(n,4,9,43),n.box(3,8,18,10,8,7,ei),n.box(7,32,18,1,2,1,ct(4251903,6)),[n,[8,24,46],[8,26,1]]},cannon(){let n=new pt(24,44,78);return n.cyl(2,12,26,2,8,52,Ze(13120554,11020320)),n.cyl(2,12,26,0,9,4,15261900),n.cyl(2,12,26,0,6,3,658444),n.cyl(2,12,26,24,9,3,15261900),n.cyl(2,12,26,46,9,3,15261900),n.box(9,34,18,7,5,22,ct(4259792,4)),n.box(8,33,17,9,1,24,Dn),n.box(7,20,54,11,12,22,Re),n.box(9,8,52,6,14,7,Re),Gn(n,8,8,52),n.box(4,12,22,12,8,10,ei),n.box(10,32,58,4,4,12,ct(16728224,3)),[n,[12,26,54],[12,26,0]]},mini(){let n=new pt(26,42,86);for(let t=0;t<6;t++){let e=t*Math.PI/3;n.cyl(2,13+Math.round(Math.cos(e)*5),25+Math.round(Math.sin(e)*5),0,1.4,44,Dn)}for(let t of[3,20,38])n.cyl(2,13,25,t,8,3,Ze(14198824,12094492));return n.cyl(2,13,25,44,9,26,Re),n.cyl(2,13,25,50,9.4,4,ct(16752672,3)),n.box(9,34,46,8,7,18,Ze(14198824,12094492)),n.box(11,8,62,6,12,7,Re),Gn(n,10,8,62),n.box(6,33,30,14,3,4,Dn),n.box(4,34,28,10,6,8,ei),[n,[13,25,58],[13,25,0]]},tesla(){let n=new pt(26,42,80);n.box(9,20,26,8,12,44,Ze(14212320,12106948));for(let t=0;t<5;t++)n.cyl(2,13,26,4+t*6,7-t*.4,2,t%2?8425632:ct(5294335,6));return n.cyl(2,13,26,2,2,28,ct(10545407,8)),n.ball(13,26,3,4,4,3.5,ct(12644607,9)),n.box(10,32,34,6,5,20,ct(5275903,5)),n.box(9,36,32,8,1,24,Re),n.box(11,8,54,6,13,7,Re),Gn(n,10,8,54),n.box(6,13,34,12,8,9,ei),n.box(8,22,60,10,8,12,Re),[n,[13,25,56],[13,26,0]]},magnum(){let n=new pt(16,38,54),t=Ze(12634316,10528944);Gn(n,4,9,34),n.box(6,8,34,5,15,8,ws),n.box(5,21,18,7,8,22,t),n.box(6,24,2,5,5,20,t),n.box(7,20,3,3,3,16,t);for(let e=4;e<18;e+=3)n.box(6,29,e,5,1,1,5265500);n.cyl(2,8,23,22,5,9,Ze(9081496,7370878));for(let e=0;e<3;e++)n.box(3+e*4,27,24,1,1,5,3159610);return n.box(8,29,2,1,3,2,ct(16728112,6)),n.box(7,28,38,3,4,3,Re),[n,[8,24,36],[8,26,0]]},sniper(){let n=new pt(16,42,112);return n.cyl(2,8,25,0,2,66,(t,e,i)=>(i>>2)%2?15220800:15789280),n.box(5,21,58,7,8,26,Dn),n.box(4,16,84,8,11,26,ws),n.box(5,8,78,6,12,7,ws),n.cyl(2,8,34,56,3.4,24,Re),n.cyl(2,8,34,55,3.4,1,ct(4247807,6)),n.cyl(2,8,34,80,2.6,1,ct(16732256,4)),n.box(7,29,62,3,3,10,Re),Gn(n,4,8,78),n.box(3,14,40,11,8,11,ei),[n,[8,24,74],[8,25,0]]},flame(){let n=new pt(22,42,76);n.box(4,20,4,14,10,20,Ze(3817540,2896438));for(let t=5;t<17;t+=3)n.box(t,30,4,1,1,18,ct(16734736,7));return n.box(5,22,2,12,6,3,ct(16747040,8)),n.box(7,20,24,8,9,26,Dn),n.cyl(2,11,14,20,5,26,Ze(13647904,11546648)),n.cyl(2,11,14,28,5.3,3,14729280),n.box(8,8,50,6,14,7,Re),n.box(8,22,50,6,6,18,Re),Gn(n,7,8,50),n.box(4,12,30,13,7,9,ei),[n,[11,24,50],[11,25,0]]},pizza(){let n=new pt(34,40,62);return n.box(3,22,6,28,3,30,Dn),n.box(5,25,8,24,2,26,(t,e,i)=>{let s=t-17,r=i-21,o=s*s+r*r;return o<140?o>108?13142592:ue(t>>1,1,i>>1)<.22?11544600:15779920:void 0}),n.box(3,25,6,1,4,30,Re).box(30,25,6,1,4,30,Re),n.box(3,29,6,28,1,4,12593184),n.box(13,18,30,8,8,24,ws),n.box(14,8,44,6,12,7,Re),Gn(n,13,8,44),n.box(16,29,34,2,3,2,ct(6356864,4)),[n,[17,24,44],[17,26,2]]},gran(){let n=new pt(24,48,72);return n.cyl(2,12,25,0,4,30,Ze(14215408,12112092)),n.cyl(2,12,25,0,2.4,2,ct(8448255,8)),n.box(7,20,28,10,10,30,Ze(3178672,2649240)),n.cyl(1,12,30,42,6,14,(t,e,i)=>ue(t,e,i)<.4?ct(10547455,3):ct(4241648,2)),n.cyl(1,12,44,42,6.4,2,15263968),n.box(9,8,50,6,13,7,Re),Gn(n,8,8,50),n.box(5,14,22,13,7,9,ei),[n,[12,25,50],[12,25,0]]},hole(){let n=new pt(30,46,74);n.ball(15,26,10,10,10,10,525836),n.box(3,25,9,24,2,2,ct(11550975,8)),n.box(14,14,9,2,24,2,ct(11550975,7));for(let t of[3,25])n.box(t,22,10,3,8,26,Ze(6965904,5519992));n.box(8,19,28,14,13,30,Ze(3420220,2630702));for(let t=32;t<54;t+=5)n.box(7,24,t,16,3,2,ct(16728256,4));return n.box(12,8,52,6,13,7,Re),Gn(n,11,8,52),n.box(8,12,24,13,8,9,ei),[n,[15,25,54],[15,26,0]]}},Pe={pistol:{name:"Pistola",ico:"\u{1F52B}",mag:12,res:1/0,dmg:36,rate:.2,rel:1,spread:.004,kick:.016,pel:1,price:0,desc:"Munizioni infinite",evo:"spara due colpi alla volta"},shotgun:{name:"Doppietta",ico:"\u{1F4A5}",mag:6,res:30,dmg:20,rate:.72,rel:1.5,spread:.05,kick:.055,pel:9,price:90,desc:"Devasta da vicino",evo:"+7 pallini per colpo"},magnum:{name:"Magnum del Cassiere",ico:"\u{1F920}",mag:6,res:42,dmg:125,rate:.4,rel:1.35,spread:.002,kick:.05,pel:1,pierce:1,price:140,desc:"Botta secca, trapassa",evo:"ogni colpo esplode"},smg:{name:"Mitra Lattina",ico:"\u{1F96B}",mag:36,res:180,dmg:22,rate:.078,rel:1.35,spread:.018,kick:.007,pel:1,price:220,desc:"Raffica velocissima",evo:"trapassa altri 2 mostri"},sniper:{name:"Cannuccia d\u2019Acciaio",ico:"\u{1F3AF}",mag:5,res:30,dmg:330,rate:.85,rel:1.7,spread:0,kick:.06,pel:1,pierce:4,price:300,desc:"Infilza 5 mostri in fila",evo:"danno doppio e trapassa tutti"},flame:{name:"Piastra Rovente",ico:"\u{1F525}",mag:90,res:270,dmg:13,rate:.06,rel:1.8,spread:0,kick:.002,pel:1,cone:.3,range:6.5,price:380,desc:"Lanciafiamme: brucia i gruppi",evo:"fiammata lunga il 50% in pi\xF9"},pizza:{name:"Lancia Pizze",ico:"\u{1F355}",mag:8,res:48,dmg:135,rate:.42,rel:1.5,spread:0,kick:.025,pel:1,gem:2,bounce:4,desc:"Rimbalza da un mostro all\u2019altro",evo:"lancia 3 pizze insieme"},gran:{name:"Spara Granita",ico:"\u{1F9CA}",mag:70,res:210,dmg:11,rate:.075,rel:1.7,spread:0,kick:.002,pel:1,cone:.28,range:8,gem:3,desc:"Congela i mostri sul posto",evo:"i congelati uccisi esplodono"},cannon:{name:"Cannone Slurp",ico:"\u{1F964}",mag:4,res:16,dmg:240,rate:.85,rel:1.9,spread:0,kick:.07,pel:1,gem:4,boom:3.6,desc:"Esplosione ad area",evo:"spara 3 bicchieri"},mini:{name:"Frullatore",ico:"\u{1F32A}\uFE0F",mag:120,res:360,dmg:27,rate:.045,rel:2.4,spread:.026,kick:.005,pel:1,gem:5,desc:"Mitragliatrice a 6 canne",evo:"un colpo su 8 esplode"},tesla:{name:"Raggio Gazzosa",ico:"\u26A1",mag:24,res:96,dmg:95,rate:.24,rel:1.7,spread:0,kick:.012,pel:1,gem:6,chain:5,desc:"Fulmine che salta su 5 mostri",evo:"salta su altri 6 mostri"},hole:{name:"Buco Nero Cola",ico:"\u{1F573}\uFE0F",mag:2,res:8,dmg:650,rate:1.1,rel:2.3,spread:0,kick:.06,pel:1,gem:8,vortex:5.5,desc:"Risucchia tutti, poi esplode",evo:"risucchio largo il 50% in pi\xF9"}},Un=Object.keys(Pe),Qf=[["Canna rinforzata","+35% danni"],["Caricatore maxi","+50% colpi"],["Grilletto caldo","+25% cadenza"],["Mani veloci","ricarica \u221235%"],["Carica doppia","+50% danni"],["EVOLUZIONE",""]];function jf(n,t,e){let i=Pe[n];return{dmg:i.dmg*(t>0?1.35:1)*(t>4?1.5:1)*(t>5&&n==="sniper"?2:1)*e.dmg,mag:Math.max(1,Math.round(i.mag*(t>1?1.5:1)*e.mag)),rate:i.rate/(t>2?1.25:1)*e.rate,rel:i.rel*(t>3?.65:1)*e.rel,evo:t>5}}var ka=.0046;function td(n,t){let e=un({kind:"dyn",cube:t,rim:.5}),i={};for(let s of Un){let[r,o,a]=h_[s](),l=new ne(Vn(r,ka,o),e);l.visible=!1,l.frustumCulled=!1;let c=new we;c.position.set((a[0]-o[0])*ka,(a[1]-o[1])*ka,(a[2]-o[2])*ka-.02),l.add(c),l.userData.mz=c,n.add(l),i[s]=l}return i}var Ft,Zi,Ha,Jr,Ga,Wa=!0,Ts=0,u_,Va=0,mr=0,gr=1;function id(){if(Ft){Ft.state!=="running"&&Ft.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ft=new n;let t=Ft.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.connect(Ft.destination),Zi=Ft.createGain(),Zi.gain.value=Wa?.9:0,Zi.connect(t),Ha=Ft.createGain(),Ha.gain.value=.34,Ha.connect(Zi),Jr=Ft.createGain(),Jr.connect(Zi),Ga=Ft.createBuffer(1,Ft.sampleRate*1.5,Ft.sampleRate);let e=Ga.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let i=Ft.createBufferSource();i.buffer=Ga,i.loop=!0;let s=Ft.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=.3;let r=Ft.createGain();r.gain.value=.025,i.connect(s).connect(r).connect(Zi),i.start(),mr=Ft.currentTime+.1,u_=setInterval(d_,60),Ft.state!=="running"&&Ft.resume()}function sd(n){Wa=!n,Zi&&Zi.gain.setTargetAtTime(Wa?.9:0,Ft.currentTime,.05)}var Uh=()=>!Wa;function Xa(n){Ft&&(n?Ft.suspend():Ft.resume())}function Qr(n){Ts=n}function Nh(n){gr=n}var rd=(n,t,e,i,s)=>{n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(e,t+i),n.gain.exponentialRampToValueAtTime(1e-4,t+i+s)};function Fh(n,t){if(!n||!Ft.createStereoPanner)return t;let e=Ft.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,n)),e.connect(t),e}function Zt(n,t,e,i,s,{q:r=.7,pan:o=0,t:a=0,dst:l=Jr}={}){if(!Ft)return;let c=Ft.currentTime+a,h=Ft.createBufferSource(),u=Ft.createBiquadFilter(),d=Ft.createGain();h.buffer=Ga,h.playbackRate.value=gr,u.type=e,u.Q.value=r,u.frequency.setValueAtTime(i,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+t),rd(d,c,n,.002,t),h.connect(u).connect(d).connect(Fh(o,l)),h.start(c,Math.random()*.5),h.stop(c+t+.05)}function jt(n,t,e,i,s,{pan:r=0,t:o=0,a=.002,dst:l=Jr,lp:c=0}={}){if(!Ft)return;let h=Ft.currentTime+o,u=Ft.createOscillator(),d=Ft.createGain();u.type=e,u.frequency.setValueAtTime(i*gr,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,s*gr),h+t),rd(d,h,n,a,t);let f=u;if(c){let g=Ft.createBiquadFilter();g.type="lowpass",g.frequency.value=c,g.Q.value=4,f=u.connect(g)}f.connect(d).connect(Fh(r,l)),u.start(h),u.stop(h+a+t+.05)}var Ct={pistol(){Zt(.55,.12,"lowpass",5200,500),jt(.5,.1,"triangle",260,50),Zt(.12,.35,"bandpass",1400,300)},shotgun(){Zt(.95,.28,"lowpass",4200,200),jt(.8,.22,"sine",150,32),Zt(.2,.6,"bandpass",900,160),Zt(.14,.05,"highpass",3e3,2500,{t:.32}),Zt(.14,.05,"highpass",2e3,2600,{t:.46})},smg(){Zt(.36,.07,"lowpass",6500,900),jt(.28,.06,"square",220,70,{lp:900})},cannon(){jt(.8,.35,"sine",90,320),Zt(.4,.3,"bandpass",500,2200,{q:2}),jt(.3,.25,"sawtooth",400,60,{lp:900})},magnum(){Zt(.8,.2,"lowpass",4600,260),jt(.8,.18,"triangle",210,38),Zt(.2,.5,"bandpass",1100,200)},sniper(){Zt(.8,.35,"lowpass",7e3,300),jt(.6,.3,"sawtooth",900,60,{lp:2600}),Zt(.25,.9,"bandpass",1600,250)},flame(){Zt(.26,.16,"bandpass",700,380,{q:.6}),Zt(.16,.12,"lowpass",300,160)},gran(){Zt(.2,.12,"bandpass",3600,2200,{q:2}),jt(.05,.08,"sine",2400,1700)},pizza(){Zt(.35,.22,"bandpass",900,2600,{q:3}),jt(.3,.14,"triangle",420,820)},boing(n){jt(.25,.12,"triangle",620,1240,{pan:n}),Zt(.2,.08,"bandpass",2600,1200,{pan:n})},hole(){jt(.7,.5,"sine",240,40),jt(.3,.5,"sawtooth",120,900,{lp:1200})},vortex(n){jt(.45,.9,"sawtooth",70,36,{pan:n,lp:320,a:.1}),Zt(.3,.8,"bandpass",300,1800,{pan:n,q:5})},freeze(n){jt(.16,.25,"sine",3200,1800,{pan:n}),Zt(.25,.12,"highpass",5e3,3500,{pan:n})},alarm(n,t){let e=760+t*340;jt(.3,.11,"square",e,e,{pan:n,lp:3200}),jt(.3,.14,"square",e*1.335,e*1.335,{pan:n,t:.13,lp:3200})},keg(){[392,523,659,784].forEach((n,t)=>jt(.2,.2,"square",n,n,{t:t*.09,lp:2400})),jt(.4,.5,"sine",60,120)},lost(){[440,330,220].forEach((n,t)=>jt(.24,.2,"square",n,n*.94,{t:t*.14,lp:1500}))},door(){jt(.18,.18,"square",150,90,{lp:600}),Zt(.2,.2,"bandpass",500,1100,{q:2})},dry(){Zt(.18,.03,"highpass",3200,2600)},reload(){Zt(.22,.05,"highpass",1800,1500),Zt(.28,.05,"bandpass",900,1200,{t:.3}),Zt(.3,.06,"highpass",2400,1600,{t:.62})},hit(n){Zt(.34,.09,"lowpass",1500,240,{pan:n}),jt(.1,.05,"square",900,500,{pan:n,lp:2e3})},head(n){Zt(.6,.17,"lowpass",2600,160,{pan:n}),jt(.3,.09,"triangle",1500,320,{pan:n}),jt(.22,.18,"sine",1980,1980,{t:.02})},gib(n){Zt(.55,.3,"lowpass",900,90,{pan:n}),Zt(.25,.14,"bandpass",500,1700,{pan:n,q:3})},groan(n,t,e=1){if(!Ft)return;let i=Ft.currentTime,s=.7+Math.random()*.6,r=Ft.createOscillator(),o=Ft.createOscillator(),a=Ft.createGain(),l=Ft.createBiquadFilter(),c=Ft.createBiquadFilter(),h=Ft.createGain();r.type="sawtooth";let u=(70+Math.random()*38)*e*gr;r.frequency.setValueAtTime(u*1.25,i),r.frequency.linearRampToValueAtTime(u*.75,i+s),o.frequency.value=22+Math.random()*12,a.gain.value=u*.22,o.connect(a).connect(r.frequency),l.type="bandpass",l.Q.value=5,l.frequency.setValueAtTime(420,i),l.frequency.linearRampToValueAtTime(780,i+s*.4),l.frequency.linearRampToValueAtTime(330,i+s),c.type="lowpass",c.frequency.value=1700,h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(t,i+.12),h.gain.linearRampToValueAtTime(1e-4,i+s),r.connect(l).connect(c).connect(h).connect(Fh(n,Jr)),r.start(i),o.start(i),r.stop(i+s),o.stop(i+s)},shout(){Ct.groan(-.2,1.5,1.9),Ct.groan(.2,1.5,1.35),Ct.groan(0,1.6,.8),Zt(.3,1,"bandpass",1300,700,{q:4})},boom(n=0){Zt(1,.9,"lowpass",2200,50,{pan:n}),jt(1,.6,"sine",110,24),Zt(.3,1.3,"bandpass",350,90,{pan:n})},plank(n){Zt(.4,.1,"bandpass",900,320,{pan:n,q:2}),jt(.25,.08,"square",190,80,{pan:n,lp:700})},nail(){jt(.2,.05,"square",900,600,{lp:2600}),Zt(.3,.05,"bandpass",1800,900)},hurt(){jt(.55,.2,"sine",130,48),Zt(.4,.16,"lowpass",800,140)},pick(){jt(.22,.09,"square",660,660,{lp:2600}),jt(.22,.16,"square",990,990,{t:.08,lp:2600})},card(){[523,659,784,1046].forEach((n,t)=>jt(.17,.22,"triangle",n,n,{t:t*.07}))},ui(){jt(.14,.06,"square",520,700,{lp:2200})},slurp(){Zt(.6,.8,"bandpass",400,2800,{q:7}),Zt(.4,.6,"bandpass",900,300,{q:9,t:.25}),jt(.35,.9,"sawtooth",80,480,{lp:1500})},wave(){jt(.4,1.1,"sawtooth",55,52,{lp:420,a:.05}),jt(.3,1.1,"sawtooth",82,78,{lp:500,a:.05}),Zt(.3,1,"lowpass",600,60)},over(){[220,207,196,130].forEach((n,t)=>jt(.35,.7,"sawtooth",n,n*.98,{t:t*.32,lp:900}))},thunder(){Zt(.5,2.6,"lowpass",420,45),Zt(.3,.5,"lowpass",1300,200)},step(){Zt(.05,.06,"lowpass",620,200)}},ed=[0,0,12,0,0,10,0,3,0,0,12,0,-2,0,3,5],nd=[0,7,12,15,19,15,12,7],f_=[41.2,41.2,49,36.7];function d_(){if(!Ft||Ft.state!=="running")return;let n=(96+Ts*9)*(.55+.45*gr),t=60/n/4;for(mr<Ft.currentTime-.3&&(mr=Ft.currentTime+.05);mr<Ft.currentTime+.16;){let e=mr-Ft.currentTime,i=Va%16,s=(Va/16|0)%4,r=f_[s],o={t:Math.max(0,e),dst:Ha};if(Ts>0){if(jt(.5,t*1.1,"sawtooth",r*Math.pow(2,ed[i]/12),r*Math.pow(2,ed[i]/12),{...o,lp:260+Ts*170}),i%4===0&&jt(1,.16,"sine",140,40,o),i%8===4&&Zt(.45,.14,"bandpass",1800,1e3,o),Ts>1&&i%2===0&&Zt(.12,.03,"highpass",8e3,7e3,o),Ts>1){let a=r*8*Math.pow(2,nd[Va*3%8]/12);jt(.09,t*1.6,"square",a,a,{...o,lp:1400+Ts*300,pan:i%2?.4:-.4})}}else if(i===0&&jt(.45,t*15,"sawtooth",r*2,r*2,{...o,a:.4,lp:300}),i%4===2&&Math.random()<.7){let a=r*8*Math.pow(2,nd[Math.random()*8|0]/12);jt(.09,1.1,"triangle",a,a,{...o,a:.02})}mr+=t,Va++}}var Ut=n=>document.getElementById(n),Ae=matchMedia("(pointer:coarse)").matches,od=new URLSearchParams(location.search),co=location.hash.includes("debug"),Ii={get(n,t){try{return JSON.parse(localStorage.getItem("rotd6_"+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("rotd6_"+n,JSON.stringify(t))}catch{}}},An=n=>Math.round(n).toLocaleString("it-IT"),Sr={},Me=(n,t)=>{Sr[n]!==t&&(Sr[n]=t,Ut(n).textContent=t)},As=(n,t,e)=>{let i=n+t;Sr[i]!==e&&(Sr[i]=e,Ut(n).style[t]=e)},fn=(n,t,e)=>{let i=n+"."+t;Sr[i]!==e&&(Sr[i]=e,Ut(n).classList.toggle(t,e))},Fe=Object.assign({sens:1,auto:Ae,q:"auto",name:""},Ii.get("opt",{})),Xn;try{Xn=new ha({canvas:Ut("c"),antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,preserveDrawingBuffer:!1})}catch(n){throw Ut("load").innerHTML='<h2>Questo browser non attiva la grafica 3D</h2><p>Aprilo in Safari o Chrome (non dentro Instagram o Facebook).</p><a href="classic/">Gioca la versione classica</a>',n}Xn.outputColorSpace=hi;Xn.toneMapping=ri;Xn.shadowMap.enabled=!0;Xn.shadowMap.type=Aa;Xn.info.autoReset=!1;var Ke=new sr;Ke.fog=new ua(461588,.03);var ie=new sn(70,1,.04,160);ie.rotation.order="YXZ";Ke.add(ie);var ro=new La(Xn,0),$t={scale:Ae?.8:1,min:Ae?.42:.5,max:1,cap:2,shadow:!Ae,lock:!1,hist:[],n:0,sum:0,ms:16};function dd(){Fe.q==="low"?($t.scale=.55,$t.shadow=!1):Fe.q==="high"?($t.scale=1,$t.shadow=!0):($t.scale=Ae?.8:1,$t.shadow=!Ae,$t.lock=!1),On.castShadow=$t.shadow,vr()}var Pi=1,$i=1;function vr(){Pi=innerWidth,$i=innerHeight;let n=Math.min(devicePixelRatio||1,$t.cap);Xn.setPixelRatio(n),Xn.setSize(Pi,$i,!1),ro.size(Pi*n*$t.scale,$i*n*$t.scale),ie.aspect=Pi/$i,Gh=Pi>$i?68:82,ie.fov=Gh,ie.updateProjectionMatrix()}var Gh=70,Oh=new Float32Array(48);function p_(n){if(Fe.q!=="auto"||$t.lock||n>120||xt.t<2||(Oh[$t.n]=n,++$t.n<48))return;$t.n=0,Oh.sort();let t=0;for(let e=6;e<40;e++)t+=Oh[e];if(t/=34,$t.ms=t,t>18.2){let e=$t.hist[$t.hist.length-1];if($t.hist.length>=2&&e&&t>e*.95&&t>28){$t.lock=!0,$t.scale=Math.max($t.scale,.62),vr();return}$t.hist.push(t),$t.shadow&&t>22&&($t.shadow=!1,On.castShadow=!1),$t.scale>$t.min&&($t.scale=Math.max($t.min,$t.scale*(t>26?.8:.9)),vr()),$t.up=0}else t<17.2&&$t.scale<$t.max&&!$t.hist.length&&++$t.up>6&&($t.scale=Math.min($t.max,$t.scale+.1),$t.up=0,vr())}var On=new wa(16773332,11,36,.5,.8,.72);On.position.set(.22,-.12,-.25);On.target.position.set(0,0,-10);ie.add(On,On.target);On.castShadow=$t.shadow;On.shadow.mapSize.set(1024,1024);On.shadow.camera.near=.4;On.shadow.camera.far=26;On.shadow.bias=-.0025;var Cs=new Ta(16752704,0,13,1.6);Ke.add(Cs);var Es=0,Ie,Ht,wr,pd=!1,md=Ri(),ce={n:Ae?260:520,i:0};{let n=ce.n;ce.p=new Float32Array(n*3),ce.v=new Float32Array(n*3),ce.s=new Float32Array(n),ce.l=new Float32Array(n),ce.g=new Float32Array(n),ce.c=new Float32Array(n*3),ce.m=new jn(new Xi(1,1,1),new je,n),ce.m.frustumCulled=!1,ce.m.instanceMatrix.setUsage(vh),ce.m.setColorAt(0,new kt),ce.m.instanceColor.setUsage(vh),ce.m.count=0,Ke.add(ce.m)}var qa=new kt,Ya=[0,0,0];function Ji(n,t,e,i,s,r,o,a,l,c=1,h=11){let u=ce.i;ce.i=(u+1)%ce.n,ce.p[u*3]=n,ce.p[u*3+1]=t,ce.p[u*3+2]=e,ce.v[u*3]=i,ce.v[u*3+1]=s,ce.v[u*3+2]=r,ce.s[u]=o,ce.l[u]=a,ce.g[u]=h,qa.setHex(l);let d=1,f=1,g=1;c===1?(Xr(n,t,e,0,1,0,Ya),d=Ya[0]+.12,f=Ya[1]+.12,g=Ya[2]+.12):d=f=g=c;let _=Q(.75,1.2);ce.c[u*3]=qa.r*d*_,ce.c[u*3+1]=qa.g*f*_,ce.c[u*3+2]=qa.b*g*_}function en(n,t,e,i,s,r,o=.05,a=1,l=2,c=.9){Ae&&(i=Math.ceil(i*.6));for(let h=0;h<i;h++)Ji(n,t,e,Q(-r,r),Q(-r*.4,r)+l,Q(-r,r),Q(o*.5,o*1.4),Q(c*.5,c*1.4),Array.isArray(s)?Ce(s):s,a)}function m_(n){let t=0,e=ce.m.instanceMatrix.array,i=ce.m.instanceColor.array,{p:s,v:r,s:o,l:a,g:l,c}=ce;for(let h=0;h<ce.n;h++){if(a[h]<=0)continue;a[h]-=n;let u=h*3;r[u+1]-=l[h]*n,s[u]+=r[u]*n,s[u+1]+=r[u+1]*n,s[u+2]+=r[u+2]*n,s[u+1]<.03&&r[u+1]<0&&(s[u+1]=.03,r[u+1]*=-.35,r[u]*=.55,r[u+2]*=.55);let d=o[h]*Math.min(1,a[h]*4),f=t*16;e[f]=e[f+5]=e[f+10]=d,e[f+1]=e[f+2]=e[f+3]=e[f+4]=e[f+6]=e[f+7]=e[f+8]=e[f+9]=e[f+11]=0,e[f+12]=s[u],e[f+13]=s[u+1],e[f+14]=s[u+2],e[f+15]=1,i[t*3]=c[u],i[t*3+1]=c[u+1],i[t*3+2]=c[u+2],t++}if(ce.m.count=t,t){let h=ce.m.instanceMatrix,u=ce.m.instanceColor;h.clearUpdateRanges(),h.addUpdateRange(0,t*16),h.needsUpdate=!0,u.clearUpdateRanges(),u.addUpdateRange(0,t*3),u.needsUpdate=!0}}var gn=new we;function ja(n){let t=document.createElement("canvas");t.width=t.height=32;let e=t.getContext("2d");n(e);let i=new li(t);return i.magFilter=De,i.colorSpace=Qe,i}var Wh=Ae?50:110,Rs=new jn(new In(1,1).rotateX(-Math.PI/2),new je({map:ja(n=>{for(let t=0;t<190;t++){let e=Q(6.28),i=Math.pow(Q(),1.6)*15;n.fillStyle=Ce(["#4a0c0a","#360807","#5a1410"]);let s=i>9?1:3;n.fillRect(16+Math.cos(e)*i|0,16+Math.sin(e)*i|0,s,s)}}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,color:7829367}),Wh);Rs.frustumCulled=!1;Rs.count=0;var jr=0;Ke.add(Rs);function Xh(n,t,e=1){gn.position.set(n,.045+jr%9*.0015,t),gn.rotation.set(0,Q(6.28),0),gn.scale.set(e*Q(.8,1.3),1,e*Q(.8,1.3)),gn.updateMatrix(),Rs.setMatrixAt(jr%Wh,gn.matrix),jr++,Rs.count=Math.min(jr,Wh),Rs.instanceMatrix.needsUpdate=!0}var to=new jn(new In(1,1).rotateX(-Math.PI/2),new je({map:ja(n=>{let t=n.createRadialGradient(16,16,1,16,16,15);t.addColorStop(0,"rgba(0,0,0,.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=t,n.fillRect(0,0,32,32)}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),28);to.frustumCulled=!1;Ke.add(to);var g_=new Xi(1,1,1).translate(0,0,.5),Qh=[];for(let n=0;n<14;n++){let t=new ne(g_,new je({transparent:!0,blending:Qn,depthWrite:!1}));t.visible=!1,t.frustumCulled=!1,Ke.add(t),Qh.push({m:t,l:0})}var x_=0;function jh(n,t,e=16760928,i=.012,s=.06){let r=Qh[x_++%14];r.m.position.copy(n),r.m.lookAt(t),r.m.scale.set(i,i,n.distanceTo(t)),r.m.material.color.setHex(e).multiplyScalar(2.6),r.l=r.L=s,r.m.visible=!0}var mi=new ne(new In(.42,.42),new je({map:ja(n=>{for(let t=0;t<60;t++){let e=t%8*.785+Q(-.12,.12),i=Q(15);n.fillStyle=i<6?"#fffbe0":i<10?"#ffc040":"#ff7010",n.fillRect(15+Math.cos(e)*i|0,15+Math.sin(e)*i|0,3,3)}n.fillStyle="#fffff0",n.fillRect(11,11,10,10)}),transparent:!0,blending:Qn,depthWrite:!1}));mi.material.color.setScalar(3);mi.visible=!1;Ke.add(mi);var lo=[];{let n=(e,i,s,r,o)=>{let a=Vn(s,r,o),l=un({kind:"dyn"});l.userData.u.uCube.value.forEach(c=>c.setScalar(.6));for(let c=0;c<i;c++){let h=new ne(a,l);h.visible=!1,h.frustumCulled=!1,Ke.add(h),lo.push({k:e,m:h,v:new U,l:0})}},t=new pt(9,13,9);t.cyl(1,4,0,4,4,12,(e,i)=>i===4||i===7?15261900:ct(16724032,2)),t.box(4,12,4,1,1,1,16777215),n("cannon",9,t,.022,[4.5,6,4.5]),t=new pt(23,3,23),t.cyl(1,11,0,11,11,2,(e,i,s)=>(e-11)**2+(s-11)**2>88?13142592:ue(e>>1,1,s>>1)<.24?ct(13641752,1):ct(15777856,1)),n("pizza",8,t,.026,[11.5,1,11.5]),t=new pt(9,9,9),t.ball(4,4,4,4,4,4,(e,i,s)=>ue(e,i,s)<.35?ct(11550975,8):1050648),n("hole",3,t,.03,[4.5,4.5,4.5])}var eo=[...Array(3)].map(()=>{let n=new si,t=new ne(new rr(.55,18,12),new je({color:0,fog:!1})),e=new ne(new In(3.4,3.4),new je({map:ja(i=>{for(let s=0;s<420;s++){let r=Q(),o=r*9+s%3*2.09,a=4.5+r*11;i.fillStyle=Ce(["#c050ff","#ff50d0","#7040ff","#fff0ff"]),i.globalAlpha=1-r*.8,i.fillRect(16+Math.cos(o)*a|0,16+Math.sin(o)*a|0,1,1)}}),transparent:!0,blending:Qn,depthWrite:!1,side:rn}));return e.material.color.setScalar(2.4),n.add(t,e),n.visible=!1,Ke.add(n),{m:n,d:e,l:0,x:0,z:0}}),yr=[5832552,3199231,16760872],__=["#6cff7a","#4fd8ff","#ffc83a"],v_=[10,15,20,25,30,40,50,60,75,100],y_=n=>n<30?0:n<60?1:2,Nn=new si,gd=yr.map(n=>{let t=new pt(17,24,17);t.cyl(1,8,0,8,7,24,(i,s)=>s%8<2?12107972:s>9&&s<15?ct(16777215,3):ct(n,2)),t.cyl(1,8,1,8,7.8,3,9081494).cyl(1,8,20,8,7.8,3,9081494);let e=new ne(Vn(t,.052,[8.5,0,8.5]),un({kind:"dyn",rim:1}));return e.material.userData.u.uCube.value.forEach(i=>i.setScalar(.8)),Nn.add(e),e}),tu=new tn({transparent:!0,depthWrite:!1,side:rn,blending:Qn,uniforms:{c:{value:new kt},k:{value:1},t:hn.uT},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float k,t;void main(){float s=.6+.4*sin(u.y*60.-t*9.);gl_FragColor=vec4(c*k*s*pow(1.-u.y,1.6),1.);}"});{let n=new ne(new gs(.62,.62,26,12,1,!0).translate(0,13,0),tu);n.frustumCulled=!1;let t=new ne(new va(.75,1.15,24).rotateX(-Math.PI/2),new je({transparent:!0,blending:Qn,depthWrite:!1}));t.position.y=.07,Nn.add(n,t),Nn.userData={b:n,r:t},Nn.visible=!1,Ke.add(Nn)}function xd(n,t){let e=null;if(t)e=t;else for(let l=0;l<90;l++){let c=Q(-14.8,14.8),h=Q(-20,23.8),u=bs(c,h),d=Math.hypot(c-it.x,h-it.z);if(!(!pr(c,h)||!pr(c+.5,h)||!pr(c-.5,h)||!pr(c,h+.5)||!pr(c,h-.5)||ji[u]>92||Ps[u]>9e3||d<7)){e=[c,h];break}}if(!e)return!1;let[i,s]=e,r=n||Ce(v_),o=ve(8+ji[bs(i,s)]*.5/3.4,14,25)*x.kegLong,a=y_(r);return x.keg={x:i,z:s,p:r,k:a,t:o,T:o,y:15,al:0},gd.forEach((l,c)=>l.visible=c===a),tu.uniforms.c.value.setHex(yr[a]),Nn.userData.r.material.color.setHex(yr[a]),Nn.position.set(i,15,s),Nn.visible=!0,Ut("keg").style.color=Ut("kmk").style.color=__[a],Me("kegt","BOTTE REFILL +"+r+"%"),fn("keg","on",!0),fn("kmk","on",!0),!0}function ad(){x.keg=null,Nn.visible=!1,fn("keg","on",!1),fn("kmk","on",!1),x.kegT=Q(20,32)*x.kegK}function M_(n){let t=x.keg;if(!t){xt.sub==="fight"&&(x.kegT-=n)<0&&!xd()&&(x.kegT=1);return}t.y>0&&(t.y=Math.max(0,t.y-n*24),t.y||(Ct.boom(ve((t.x-it.x)/12,-.7,.7)),en(t.x,.3,t.z,16,[16777215,yr[t.k]],3.4,.06,2,2.2,.8),Fn("BOTTE DI REFILL!","+"+t.p+"% \xB7 corri, prima che sparisca",1.7))),xt.sub==="fight"&&(t.t-=n);let e=t.t/t.T,i=Math.hypot(it.x-t.x,it.z-t.z);if((t.al-=n)<0&&xt.sub==="fight"){t.al=Ue(.34,1.5,e);let r=Math.atan2(t.x-it.x,-(t.z-it.z))+it.yaw;Ct.alarm(Math.sin(r)*.7,1-e)}Nn.position.y=t.y;for(let r of gd)r.rotation.y+=n*1.6;let s=.5+.5*Math.sin(x.tt*Ue(22,7,e));if(tu.uniforms.k.value=.2+.35*s,Nn.userData.r.scale.setScalar(.9+.5*s),Nn.userData.r.material.opacity=1-.6*s,i<1.25&&t.y<1){let r=x.ref+t.p,o=Math.max(0,Math.round(r-100));x.ref=Math.min(100,r),x.coins+=o,x.score+=200,x.kegs++,Ct.keg(),en(t.x,.8,t.z,34,[yr[t.k],16777215],4,.07,3,3,1),Fn("REFILL +"+t.p+"%",o?"Distributore pieno: "+o+"% in pi\xF9 = +"+o+" \u{1F4B0}":"Slurp al "+Math.round(x.ref)+"%",1.9),ad()}else t.t<=0&&(Ct.lost(),en(t.x,.8,t.z,14,[6318192,yr[t.k]],2.4,.06,1,2,.8),_r("Botte sparita","v"),ad())}var Za={},gi=[];{let n=(o,a,l,c)=>{let h=Ri();h.forEach(d=>d.setScalar(.75));let u=new jn(Vn(a,l,c,{jit:.12}),un({kind:"dyn",cube:h,rim:.8}),24);u.frustumCulled=!1,u.count=0,Ke.add(u),Za[o]=u},t=new pt(11,11,3);t.cyl(2,5,5,0,5,3,ct(16760864,1)),t.cyl(2,5,5,0,3.4,1,14192656),t.cyl(2,5,5,2,3.4,1,14192656),t.box(5,3,0,1,5,3,ct(16771200,2)),n("coin",t,.026,[5.5,0,1.5]);let e=new pt(20,10,3);e.box(0,0,0,20,10,3,ct(4169808,1)),e.box(1,1,0,18,8,3,ct(6865008,1)),e.box(8,2,0,4,6,3,14740680),e.box(0,3,0,3,4,3,15259792),n("bill",e,.024,[10,0,1.5]);let i=new pt(13,14,13);for(let o=0;o<14;o++){let a=o<9?o*.72:6.4-(o-9)*.9;i.box(0,o,0,13,1,13,(l,c,h)=>Math.abs(l-6)+Math.abs(h-6)<=a*1.25&&Math.max(Math.abs(l-6),Math.abs(h-6))<=a?ct((l+o+h)%3?4249855:12646655,3):void 0)}n("gem",i,.03,[6.5,0,6.5]);let s=new pt(14,10,10);s.box(0,0,0,14,10,10,4872752),s.box(0,4,0,14,2,10,ct(16756768,2)),n("ammo",s,.03,[7,0,5]);let r=new pt(10,14,10);r.cyl(1,5,0,5,4,12,(o,a)=>a>3&&a<9?ct(16724032,2):15788760),r.box(5,12,5,1,2,1,16777215),n("hp",r,.032,[5.5,0,5.5])}function pi(n,t,e,i=1){for(let s=0;s<i;s++)gi.length>70&&gi.shift(),gi.push({k:n,x:t,y:.9,z:e,vx:Q(-2,2),vy:Q(2.5,4.5),vz:Q(-2,2),l:n==="gem"?60:24,r:Q(6)})}var xt={mode:"menu",paused:!1,t:0},x={},no={best:Ii.get("best",0)},it={x:0,y:1.65,z:7,vx:0,vz:0,yaw:0,pitch:0,bob:0},Oe={},Tn={x:0,y:0,fire:!1},ji=new Uint16Array(fr),Ps=new Uint16Array(fr),qh=[{id:"dmg",i:"\u{1F336}\uFE0F",n:"Salsa Extra Piccante",d:"+25% danni con tutte le armi",f:()=>x.dmg*=1.25},{id:"rate",i:"\u2615",n:"Caff\xE8 Quadruplo",d:"+25% velocit\xE0 di fuoco",f:()=>x.rate*=.8},{id:"mag",i:"\u{1F9C3}",n:"Formato Maxi",d:"+40% colpi nel caricatore",f:()=>{x.mag*=1.4;for(let n of Un)x.ammo[n]=Tr(n)}},{id:"rel",i:"\u{1F9E4}",n:"Mani Unte",d:"Ricarica 35% pi\xF9 rapida",f:()=>x.rel*=.65},{id:"hp",i:"\u{1F354}",n:"Triplo Bacon",d:"+40 vita massima e cura completa",f:()=>{x.maxhp+=40,x.hp=x.maxhp}},{id:"spd",i:"\u{1F6FC}",n:"Pattini da Cameriere",d:"+15% velocit\xE0",f:()=>x.spd*=1.15},{id:"leech",i:"\u{1FA78}",n:"Refill di Sangue",d:"Ogni eliminazione cura 3 vita",f:()=>x.leech+=3},{id:"bh",i:"\u{1F92F}",n:"Testa Gassata",d:"I colpi alla testa letali esplodono",f:()=>x.bh++},{id:"crit",i:"\u{1F3AF}",n:"Occhio di Cassa",d:"+15% colpi critici (danno \xD72,5)",f:()=>x.crit+=.15},{id:"coin",i:"\u{1F911}",n:"Mancia Generosa",d:"+60% denaro e calamita pi\xF9 larga",f:()=>{x.coinK*=1.6,x.mag2+=2}},{id:"tur",i:"\u{1F35F}",n:"Friggitrice Armata",d:"Torretta automatica vicino al distributore",f:()=>{x.tur++,ni.visible=!0}},{id:"ice",i:"\u{1F9CA}",n:"Ghiaccio Tritato",d:"I colpi rallentano i mostri",f:()=>x.ice=1},{id:"pierce",i:"\u{1F362}",n:"Spiedino",d:"I proiettili trapassano un mostro in pi\xF9",f:()=>x.pierce++},{id:"rush",i:"\u{1F300}",n:"Zuccheri a Mille",d:"La Furia Slurp si carica il 50% pi\xF9 in fretta",f:()=>x.rushK*=1.5},{id:"armor",i:"\u{1F373}",n:"Grembiule di Ghisa",d:"Subisci il 30% di danni in meno",f:()=>x.armor=.7},{id:"thorn",i:"\u{1F335}",n:"Salsa al Cactus",d:"Chi ti colpisce si prende 120 danni",f:()=>x.thorn=120},{id:"plank",i:"\u{1FAB5}",n:"Assi di Ferro",d:"Barricate e porta resistono il doppio",f:()=>x.plankK=.5},{id:"fix",i:"\u{1F528}",n:"Martello Turbo",d:"Ripari le barricate 2,5 volte pi\xF9 in fretta",f:()=>x.fixK=2.5},{id:"drink",i:"\u{1F9CB}",n:"Cannuccia Larga",d:"Al distributore ti curi 2 volte pi\xF9 in fretta",f:()=>x.drinkK=2},{id:"mach",i:"\u{1F6E1}\uFE0F",n:"Distributore Blindato",d:"I mostri bevono il 40% in meno",f:()=>x.machK=.6},{id:"gem",i:"\u{1F48E}",n:"Fiuto per i Diamanti",d:"Diamanti due volte pi\xF9 frequenti",f:()=>x.gemK=2},{id:"keg",i:"\u{1F6E2}\uFE0F",n:"Fornitore di Fiducia",d:"Botti di refill pi\xF9 frequenti e 40% pi\xF9 lunghe",f:()=>{x.kegK=.55,x.kegLong=1.4,x.keg||(x.kegT*=.55)}},{id:"combo",i:"\u23F1\uFE0F",n:"Cassa Veloce",d:"La combo dura il doppio",f:()=>x.comboK=2},{id:"rushd",i:"\u{1F964}",n:"Bicchiere XXL",d:"La Furia Slurp dura 4 secondi in pi\xF9",f:()=>x.rushD+=4},{id:"boom",i:"\u{1F9E8}",n:"Bollicine Instabili",d:"Esplosioni +35% raggio e danno",f:()=>x.boomK=1.35},{id:"ammo",i:"\u{1F392}",n:"Zaino del Fattorino",d:"+60% munizioni di riserva",f:()=>{x.resK=1.6;for(let n of Un)x.res[n]=Math.round(x.res[n]*1.6)}},{id:"life",i:"\u{1F47C}",n:"Ultima Goccia",d:"Una volta sola: invece di morire torni a 60 vita",f:()=>x.life=1}],ni=new si;{let n=new pt(20,16,18);n.box(0,0,0,20,16,18,(o,a,l)=>ue(o>>1,a>>1,l>>1)<.3?9081494:10792112),n.box(0,10,0,20,2,18,12593184),n.box(3,15,3,14,1,12,ct(16756784,4));let t=new pt(12,10,22);t.box(2,0,8,8,8,14,12593184),t.box(4,3,0,4,3,9,3160124),t.box(4,8,10,1,2,8,ct(16764992,3)).box(7,8,10,1,2,8,ct(16764992,3));let e=Ri();ni.userData.cube=e;let i=un({kind:"dyn",cube:e}),s=new ne(Vn(n,.045,[10,0,9]),i),r=new ne(Vn(t,.045,[6,0,14]),i);r.position.y=.78,ni.add(s,r),ni.position.set(2.6,0,10.6),ni.userData.head=r,ni.visible=!1,Ke.add(ni)}function eu(){x={hp:100,maxhp:100,ref:100,wave:0,score:0,kills:0,heads:0,coins:0,gemsRun:0,dmg:1,rate:1,mag:1,rel:1,spd:1,leech:0,bh:0,crit:.05,coinK:1,mag2:0,tur:0,ice:0,pierce:0,rushK:1,armor:1,thorn:0,plankK:1,fixK:1,drinkK:1,machK:1,gemK:1,kegK:1,kegLong:1,comboK:1,rushD:7,boomK:1,resK:1,life:0,gems:0,kegs:0,keg:null,kegT:9,seen:{},rush:0,rushT:0,combo:0,comboT:0,bestCombo:0,ammo:{},res:{},lvl:{},own:new Set(["pistol"]),w:"pistol",cool:0,reload:0,last:0,left:0,spawnT:0,breakT:0,shake:0,rec:0,hurtT:9,tt:0,slow:0,perks:{},startT:performance.now()};for(let n of Un)x.ammo[n]=Pe[n].mag,x.res[n]=Pe[n].res,x.lvl[n]=0;Object.assign(it,{x:0,z:7,yaw:0,pitch:0,vx:0,vz:0}),Ht.clear(),gi.length=0,Rs.count=jr=0,Nn.visible=!1,fn("keg","on",!1),fn("kmk","on",!1);for(let n of lo)n.l=0,n.m.visible=!1;for(let n of eo)n.l=0,n.m.visible=!1;ni.visible=!1;for(let n of Ie.bars){n.n=5,n.hp=100;for(let t=0;t<5;t++)Ie.setPlank(n,t,1)}Ie.barrels.forEach(n=>Ie.setBarrel(n,!0)),hn.uMood.value.setRGB(1,1,1),Ar("pistol",!0),uo()}function nu(){id(),On.intensity=11,Fe.name=Ut("nick").value.trim().slice(0,16),Ii.set("opt",Fe),eu(),xt.mode="play",xt.paused=!1,es(null),document.body.classList.add("play");for(let n in Oe)Oe[n]=!1;Ae?(document.documentElement.requestFullscreen?.({navigationUI:"hide"})||Promise.reject()).then?.(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch?.(()=>{}):tc(),iu()}var tc=()=>{if(!Ae&&!co)try{Ut("c").requestPointerLock()?.catch?.(()=>{})}catch{}};function es(n){for(let t of["menu","cards","shop","over","pause"])fn(t,"on",t===n)}var Yh=0;function Fn(n,t="",e=2.2){Ut("msg").innerHTML="";let i=document.createElement("b");i.textContent=n;let s=document.createElement("i");s.textContent=t,Ut("msg").append(i,s),Ut("msg").className="",Ut("msg").offsetWidth,Ut("msg").className="on",Yh=e}var b_=[...Array(6)].map(()=>{let n=document.createElement("div");return n.className="pop",Ut("hud").append(n),n}),S_=0;function _r(n,t=""){let e=b_[S_++%6];e.textContent=n,e.className="pop",e.offsetWidth,e.className="pop fly "+t,e.style.left=50+Q(-7,9)+"%"}function iu(){x.wave++;let n=x.wave,t=n%5===0;x.left=Math.min(56,5+n*3+(n>5?(n-5)*2:0)),x.max=Math.min(Ae?11:15,5+n),x.spawnT=.5,x.boss=null,x.bossIn=t?2.5:0,xt.sub="fight",Qr(t?3:n<3?1:2),Ct.wave(),Ie.barrels.forEach(e=>!e.on&&Ie.setBarrel(e,!0)),hn.uMood.value.setRGB(t?1.25:1,t?.5:1,t?.45:1),Fn(t?"IL DIRETTORE":"ONDATA "+n,t?"\xABNiente refill senza scontrino!\xBB":n===1?"Difendi il distributore di Slurp":n===2?"Attento al retro: c\u2019\xE8 la porta laterale":n===3?"Il Bibitone esplode: colpiscilo da lontano":n===4?"\xC8 arrivata la mascotte\u2026":Ce(["Hanno ancora sete","Il turno \xE8 lungo","Nessuno ha pagato","Doppio straordinario"]))}function w_(){let n=x.wave,t=Math.random();return n>=4&&t<.07+n*.004?"burg":n>=3&&t<.18?"fat":n>=2&&t<.18+Math.min(.3,n*.045)?"run":Ce(["a","b","c"])}function _d(n){let t=x.wave,e=t===1&&Ht.live.length<4&&x.kills<4;for(let i=0;i<16;i++){let s=Math.random(),r,o;if(e?(r=Q(-8,8),o=Q(-7.5,-4.5)):t>1&&s<.2?(r=Q(-14,14),o=24.2):t>1&&s<.3?(r=(s<.25?-1:1)*14.8,o=Q(4,20)):s<.6?(r=Q(-14,14),o=t<3?-15.5:-23):(r=(s<.8?-1:1)*14.8,o=Q(-14,-4)),!(Math.hypot(r-it.x,o-it.z)<9||Ps[bs(r,o)]>9e3))return Ht.spawn(n,r,o,t)}return Ht.spawn(n,Q(-12,12),-23,t)}var vd=n=>Pe[n].res*1.5*x.resK;function T_(n){if(xt.sub==="fight")x.bossIn>0&&(x.bossIn-=n)<=0&&(x.boss=Ht.spawn("boss",0,-22.5,x.wave,1+(x.wave/5-1)*.7),Ct.shout()),x.left>0&&(x.spawnT-=n)<0&&Ht.live.length<x.max&&(_d(w_()),x.left--,x.spawnT=Math.max(.32,1.5-x.wave*.09)*Q(.6,1.3)),x.left<=0&&!(x.bossIn>0)&&!Ht.live.some(t=>!t.dead)&&(xt.sub="break",x.breakT=2.6,x.slow=.9,Qr(1),Fn("TURNO SUPERATO","+"+An(x.wave*150)+" punti",2.4),x.score+=x.wave*150,x.coins+=10+x.wave*5,Ct.card(),hn.uMood.value.setRGB(1,1,1));else if(xt.sub==="break"&&(x.breakT-=n)<=0){for(let t of x.own)Pe[t].res!==1/0&&(x.res[t]=Math.min(vd(t),x.res[t]+Math.ceil(Pe[t].res*.3*x.resK)));x.hp=Math.min(x.maxhp,x.hp+25),x.ref=Math.min(100,x.ref+12),yd()}}function su(){for(let n in Oe)Oe[n]=!1;Tn.x=Tn.y=0,Tn.fire=!1,ac(null),document.pointerLockElement&&document.exitPointerLock()}function yd(){su();let n=new Map(qh.map(i=>[i,(x.seen[i.id]||0)+Math.random()*.9])),t=qh.filter(i=>!x.perks[i.id]).sort((i,s)=>n.get(i)-n.get(s)).slice(0,3);if(!t.length){x.coins+=150,Zh();return}xt.mode="cards";for(let i of t)x.seen[i.id]=(x.seen[i.id]||0)+1;let e=Ut("cardbox");e.replaceChildren(),t.forEach((i,s)=>{let r=document.createElement("button");r.className="card",r.style.animationDelay=s*.08+"s";for(let[o,a]of[["span",i.i],["b",i.n],["small",i.d]]){let l=document.createElement(o);l.textContent=a,r.append(l)}r.onclick=()=>{xt.mode==="cards"&&(x.perks[i.id]=1,i.f(),Ct.card(),Zh())},e.append(r)}),es("cards")}var Md=n=>Math.round((Pe[n].gem?90:n==="pistol"?40:60)*Math.pow(1.6,x.lvl[n])/10)*10;function Zh(){xt.mode="shop",es("shop"),ec()}function ec(){Me("shopCoins",An(x.coins)),Me("shopGems",An(x.gems));let n=Ut("shopbox");n.replaceChildren();for(let i of Un){let s=Pe[i],r=x.own.has(i),o=document.createElement("div");o.className="item"+(s.gem?" gem":"")+(r?" own":"");let a=x.lvl[i],l=a>=6,c=r?Md(i):s.gem||s.price,h=r?!l&&x.coins>=c:s.gem?x.gems>=c:x.coins>=c,u=document.createElement("span");u.textContent=s.ico;let d=document.createElement("div"),f=document.createElement("b");f.textContent=s.name;let g=document.createElement("small"),_=Qf[a];g.textContent=r?(l?"Al massimo \xB7 ":"Liv. "+(a+1)+"/7 \xB7 ")+(l?s.evo:_[0]+": "+(_[1]||s.evo)):s.desc,d.append(f,g);let p=document.createElement("button");p.disabled=!h,p.textContent=r?l?"MAX":"\u2B06 \u{1F4B0} "+c:(s.gem?"\u{1F48E} ":"\u{1F4B0} ")+c,p.onclick=()=>A_(i),o.append(u,d,p),n.append(o)}let t=Ut("buyHp");t.disabled=x.coins<40||x.hp>=x.maxhp;let e=Ut("buyRef");e.disabled=x.coins<50||x.ref>=100}function A_(n){let t=Pe[n];if(x.own.has(n)){let e=Md(n);if(x.coins<e||x.lvl[n]>=6)return;x.coins-=e,x.lvl[n]++}else if(t.gem){if(x.gems<t.gem)return;x.gems-=t.gem,x.own.add(n),x.w=n}else{if(x.coins<t.price)return;x.coins-=t.price,x.own.add(n),x.w=n}x.ammo[n]=Tr(n),x.res[n]=Math.max(x.res[n],t.res*x.resK),Ct.card(),ec(),uo()}function bd(){xt.mode="play",es(null),Ar(x.w,!0),uo(),tc(),iu()}var ho=n=>jf(n,x.lvl[n],x),Tr=n=>ho(n).mag,ns=()=>new U,Ge=ns(),Te=ns(),$e=ns(),We=ns(),Vt=ns(),Wn=ns(),ov=ns(),av=new oi;function Ar(n,t){if(!(!x.own.has(n)||n===x.w&&!t)){x.w=n,x.reload=0,x.draw=.28;for(let e of Un)wr[e].visible=e===n;Ct.dry(),uo()}}function Sd(n){let t=Un.filter(e=>x.own.has(e));Ar(t[(t.indexOf(x.w)+n+t.length)%t.length])}function nc(){let n=x.w,t=Pe[n];x.reload>0||x.ammo[n]>=Tr(n)||x.res[n]<=0||(x.reload=x.rl=ho(n).rel,Ct.reload())}var wd=()=>{Ge.set(it.x,ie.position.y,it.z),Te.set(0,0,-1).applyQuaternion(ie.quaternion)};function Td(){let n=null,t=Ae?.085:0;if(!t)return null;for(let e of Ht.live){if(e.dead)continue;Ht.posOf(e,e.t.k==="burg"?0:1,Vt),Vt.y+=.18;let i=!0;for(let s of[0,-.55]){$e.copy(Vt),$e.y+=s*(e.t.scale||1),$e.sub(Ge);let r=$e.length();if(r>26)continue;let o=$e.multiplyScalar(1/r).angleTo(Te);o<t*(r<5?1.7:1)&&di(Ge,$e,r)>r-.3&&(t=o,n=n||ns(),n.copy($e))}}return n}function Ad(){let n=x.w,t=Pe[n];if(x.cool>0||x.reload>0||x.draw>0)return;if(x.ammo[n]<=0){if(x.res[n]>0)nc();else{Ct.dry(),x.cool=.3;let l=Un.filter(c=>x.own.has(c)&&(x.ammo[c]>0||x.res[c]>0)).pop();l&&Ar(l)}return}let e=ho(n),i=e.dmg*(x.rushT>0?2:1),s=t.kick>.03;x.rushT>0||x.ammo[n]--,x.cool=Math.max(x.cool,-(x.rdt||0))+e.rate*(x.rushT>0?.7:1),x.last=0,x.shots=(x.shots||0)+1,(!t.cone||x.shots%2)&&Ct[n==="mini"||n==="tesla"?"smg":n](),n==="tesla"&&Ct.head(0),wd();let r=Td();if(r&&Te.lerp(r,.92).normalize(),wr[n].userData.mz.getWorldPosition(Wn),t.cone||(mi.visible=!0,mi.position.copy(Wn),mi.quaternion.copy(ie.quaternion),mi.rotateZ(Q(6)),mi.scale.setScalar(s?.72:n==="mini"||n==="smg"?.38:.46),mi.material.color.set(n==="tesla"?6340863:n==="hole"?12607743:16765072).multiplyScalar(1.5),x.fl=.04),Cs.color.set(n==="tesla"||n==="gran"?6336767:n==="hole"?11555071:n==="flame"?16740384:16756832),Cs.position.copy(Wn).addScaledVector(Te,t.cone?2.2:1.1),Es=Math.max(Es,s?17:t.cone?13:8),x.rec=Math.min(.16,x.rec+t.kick*(Ae?.55:1)),x.kb=Math.min(1,(x.kb||0)+(s?1:t.cone?.12:.45)),x.shake=Math.max(x.shake,t.kick*3.2),s&&navigator.vibrate&&navigator.vibrate(18),!t.gem&&!t.cone&&Ji(Wn.x-Te.x*.25,Wn.y,Wn.z-Te.z*.25,Te.z*1.8+Q(-.4,.4),Q(1.6,2.6),Te.x*1.8+Q(-.4,.4),.009,.9,n==="shotgun"?13641752:14721072,.8),t.cone){let l=t.range*(e.evo&&n==="flame"?1.5:1),c=n==="gran";for(let h=0;h<(Ae?2:4);h++){let u=l*Q(1.5,2.1);Ji(Wn.x,Wn.y,Wn.z,Te.x*u+Q(-1.3,1.3),Te.y*u+Q(-.8,1),Te.z*u+Q(-1.3,1.3),Q(.05,.15),Q(.35,.55),Ce(c?[10547455,6342911,16777215]:[16764992,16744472,16728072]),c?1.6:4,c?3:-3)}for(let h of[...Ht.live]){if(h.dead)continue;Ht.posOf(h,0,Vt),Vt.y+=.2,$e.copy(Vt).sub(Ge);let u=$e.length();if(u>l||u<.01||($e.multiplyScalar(1/u),$e.angleTo(Te)>t.cone+(u<2.2?.45:0)||di(Ge,$e,u)<u-.3))continue;let d=$e.clone();c?(h.slow=2.2,!h.t.boss&&!(h.frz>0)&&(h.cold+=.15)>=1&&(h.cold=0,h.frz=3,Ct.freeze(0),en(Vt.x,Vt.y,Vt.z,10,[10547455,16777215],2,.05,2))):(h.burn=2.6,h.burnD=e.dmg*1.6),ts(h,0,i,d,Vt.x,Vt.y,Vt.z,c?"ice":"burn")}return}if(t.boom||t.bounce||t.vortex){let l=e.evo&&!t.vortex?3:1;for(let c=0;c<l;c++){let h=lo.find(d=>d.k===n&&d.l<=0);if(!h)break;let u=(c-(l-1)/2)*.16;h.m.position.copy(Wn),h.v.set(Te.x*Math.cos(u)-Te.z*Math.sin(u),Te.y,Te.x*Math.sin(u)+Te.z*Math.cos(u)).multiplyScalar(t.bounce?21:t.vortex?17:24),t.bounce||(h.v.y+=2.2),h.l=t.bounce?2.6:3,h.D=i,h.evo=e.evo,h.left=(t.bounce||0)+x.pierce,h.seen=new Set,h.m.rotation.set(0,0,0),h.m.visible=!0}return}if(t.chain){let l=Ht.ray(Ge,Te,45),c=di(Ge,Te,l?l.t:45);if(We.copy(Ge).addScaledVector(Te,l&&c>=l.t?l.t:c),cd(Wn,We),l&&c>=l.t){let h=l.e,u=new Set;ld(l,i,Te),u.add(h);let d=We.clone();for(let f=0;f<t.chain+x.pierce+(e.evo?6:0);f++){let g=null,_=5.5;for(let p of Ht.live)if(!p.dead&&!u.has(p)){let m=Math.hypot(p.pos.x-d.x,p.pos.z-d.z);m<_&&(_=m,g=p)}if(!g)break;u.add(g),Ht.posOf(g,1,Vt),cd(d,Vt),d.copy(Vt),ts(g,0,i*.7,Te,Vt.x,Vt.y,Vt.z)}}else en(We.x,We.y,We.z,6,8442111,2,.03,3);return}let o=t.pel+(e.evo?n==="shotgun"?7:n==="pistol"?1:0:0),a=new U;for(let l=0;l<o;l++){let c=(t.spread+(o>1&&t.pel===1?.012:0))*(Ae&&t.pel===1?.6:1);a.copy(Te),a.x+=Q(-c,c),a.y+=Q(-c,c),a.z+=Q(-c,c),a.normalize();let h=di(Ge,a,60),u=1+x.pierce+(t.pierce||0)+(e.evo?n==="smg"?2:n==="sniper"?30:0:0),d=null,f=h,g=1e9,_=null;for(let m of Ie.barrels)if(m.on){let A=m.x-Ge.x,S=.5-Ge.y,T=m.z-Ge.z,I=A*a.x+S*a.y+T*a.z;I>0&&I<h&&A*A+S*S+T*T-I*I<.2&&I<g&&(g=I,_=m)}let p=0;for(;u-- >0;){let m=Ht.ray(Ge,a,Math.min(h,g),d);if(!m)break;ld(m,i*(t.pel>1?Math.max(.35,1-m.t/22):1),a),p=f=m.t,(d=d||new Set).add(m.e),u>0&&(f=h)}if(f>=g&&(f=g,Rd(_)),We.copy(Ge).addScaledVector(a,f),f===h&&h<59&&(en(We.x,We.y,We.z,t.pel>1?2:4,[11577488,8419432],1.4,.03,1,.8,.5),l<3&&Ji(We.x,We.y,We.z,Q(-2,2),Q(1,3),Q(-2,2),.018,.3,16760912,4)),l<4&&jh(Wn,We,n==="sniper"?6347007:16758864,t.pel>1?.007:n==="sniper"?.03:n==="magnum"?.018:.011,n==="sniper"?.16:.06),e.evo&&(n==="magnum"||n==="mini"&&x.shots%8===0)){let m=p||f;Li(Ge.x+a.x*m,Math.max(.3,Ge.y+a.y*m),Ge.z+a.z*m,n==="mini"?2.1:1.9,i*(n==="mini"?3:.6),.4)}}}function zh(n,t,e){let i=null,s=e;for(let r of Ht.live)if(!r.dead&&!t.has(r)){let o=Math.hypot(r.pos.x-n.x,r.pos.z-n.z);if(o<s&&o>.05){Vt.set(r.pos.x-n.x,1.15-n.y,r.pos.z-n.z);let a=Vt.length();Vt.multiplyScalar(1/a),di(n,Vt,a)>a-.3&&(s=o,i=r)}}return i}function E_(n){let t=new U;for(let e of lo)if(e.l>0){e.l-=n;let i=e.m.position,s=e.v.length();t.copy(e.v).multiplyScalar(1/s);let r=s*n,o=Ht.ray(i,t,r+.2,e.k==="pizza"?e.seen:null),a=di(i,t,r+.1),l=a<r+.09;if(e.k==="pizza"){if(e.m.rotation.y+=n*22,o&&o.t<=a){let c=o.e,h=i.x+t.x*o.t,u=i.y+t.y*o.t,d=i.z+t.z*o.t;if(e.seen.add(c),i.set(h,u,d),Ht.wound(c,o.i,o.lx,o.ly,o.lz,.08),o.i>1&&Ht.sever(c,o.i,t.x*3,1.5,t.z*3),ts(c,o.i,e.D,t,h,u,d),Ct.boing(0),e.left--<=0)e.l=0;else{let f=zh(i,e.seen,11);f||(e.seen=new Set([c]),f=zh(i,e.seen,11)),f&&e.v.set(f.pos.x-i.x,1.2-i.y,f.pos.z-i.z).normalize().multiplyScalar(21),e.l=Math.max(e.l,1)}}else if(l)if(Ct.boing(0),en(i.x,i.y,i.z,4,[15777856,13142592],1.6,.04),e.left--<=0)e.l=0;else{let c=zh(i,e.seen,14);c?e.v.set(c.pos.x-i.x,1.2-i.y,c.pos.z-i.z).normalize().multiplyScalar(21):(e.v.multiplyScalar(-1),e.v.y=0,e.v.applyAxisAngle(Vt.set(0,1,0),Q(-.8,.8)))}else i.addScaledVector(e.v,n);e.l<=0?e.m.visible=!1:Ji(i.x,i.y,i.z,Q(-.4,.4),Q(.3),Q(-.4,.4),.035,.35,Ce([15777856,13641752]),2,3);continue}if(o||l||e.l<=0)if(e.l=0,e.m.visible=!1,e.k==="hole"){let c=eo.find(h=>h.l<=0)||eo[0];c.x=i.x-t.x*.5,c.z=i.z-t.z*.5,c.l=c.T=2.4,c.R=Pe.hole.vortex*(e.evo?1.5:1),c.D=e.D,c.m.visible=!0,Ct.vortex(0),x.shake=Math.max(x.shake,.15)}else Li(i.x,Math.max(.4,i.y),i.z,Pe.cannon.boom,e.D);else i.addScaledVector(e.v,n),e.v.y-=9*n,e.m.rotation.x+=n*9,Ji(i.x,i.y,i.z,Q(-.5,.5),Q(.5),Q(-.5,.5),.05,.4,Ce(e.k==="hole"?[11550975,16728256]:[16724064,4259792]),3,2)}for(let e of eo)if(e.l>0){e.l-=n,e.s=(e.s||0)-n,e.s<0&&(e.s=.7,Ct.vortex(ve((e.x-it.x)/10,-.6,.6)));let i=Math.min(1,(e.T-e.l)*4)*(e.l<.25?e.l*4:1);e.m.position.set(e.x,1.25,e.z),e.m.scale.setScalar(Math.max(.01,i)*(e.R/5.5)),e.d.quaternion.copy(ie.quaternion),e.d.rotateZ(-e.l*9);for(let s=0;s<2;s++){let r=Q(6.28),o=Q(2,e.R*.8);Ji(e.x+Math.cos(r)*o,Q(.2,2.4),e.z+Math.sin(r)*o,-Math.cos(r)*o*2.4-Math.sin(r)*3,Q(-.3,.3),-Math.sin(r)*o*2.4+Math.cos(r)*3,.05,.38,Ce([12607743,16736464,16777215]),3,0)}for(let s of Ht.live)if(!s.dead){let r=e.x-s.pos.x,o=e.z-s.pos.z,a=Math.hypot(r,o);if(a<e.R&&a>.25){let l=(s.t.boss?1.6:7.5)*(1.15-a/e.R)*n/a;s.pos.x+=r*Math.min(l,.9),s.pos.z+=o*Math.min(l,.9),s.stag=.2,s.vx*=.6,s.vz*=.6,s.t.boss||(s.atk=0)}}e.l<=0&&(e.m.visible=!1,Li(e.x,1.1,e.z,e.R*.72,e.D,1.2))}for(let e of[...Ht.live])if(!e.dead&&e.burn>0&&(e.burn-=n,(e.burnT-=n)<0)){e.burnT=.28,Ht.posOf(e,0,Vt);let i=Vt.x,s=Vt.y,r=Vt.z;for(let o=0;o<3;o++)Ji(i+Q(-.25,.25),s+Q(-.5,.5),r+Q(-.25,.25),0,Q(1,2),0,Q(.05,.1),.45,Ce([16760880,16736272]),4,-2);t.set(0,0,0),ts(e,0,e.burnD,t.clone(),i,s,r,"burn")}}function cd(n,t){let e=n.clone(),i=5;for(let s=1;s<=i;s++){let r=n.clone().lerp(t,s/i);s<i&&(r.x+=Q(-.22,.22),r.y+=Q(-.22,.22),r.z+=Q(-.22,.22)),jh(e,r,6340863,.028,.13),e=r}en(t.x,t.y,t.z,5,10543359,2.4,.03,4,1,.4)}function ld(n,t,e){We.copy(Ge).addScaledVector(e,n.t),Ht.wound(n.e,n.i,n.lx,n.ly,n.lz,Pe[x.w].pel>1?.075:.062),ts(n.e,n.i,t,e,We.x,We.y,We.z)}var $h=0;function ts(n,t,e,i,s,r,o,a){if(n.dead)return;let l=t===1,c=Math.random()<x.crit,h=l?n.t.k==="burg"?1.4:n.t.boss?1.7:2.6:t>1?.72:1;c&&(h*=2.5),e*=h,n.hp-=e,n.php[t]-=e,n.u.uHit.value=.7,n.stag=n.t.boss?0:Math.max(n.stag,.14),x.ice&&!a&&(n.slow=1.6);let u=a==="burn"||a==="ice",d=n.t.boom?[9109312,6340640]:[8000528,5901834,9052184];u||en(s,r,o,l?9:5,d,1.9,.045,n.t.boom?1.6:1,1.2);let f=Math.sin(Math.atan2(n.pos.x-it.x,-(n.pos.z-it.z))+it.yaw)*.6;$h<=0&&!u&&((l?Ct.head:Ct.hit)(f),$h=.045),x.hit=.12,x.hitH=l;let g=i.x*3,_=i.z*3;if(n.t.boom&&n.hp<=0){Cd(n,l);return}n.php[t]<=0&&t>1&&!n.sev[t]&&(Ht.sever(n,t,g,1,_),Ct.gib(f),en(s,r,o,8,d,2.4,.05)),n.hp<=0&&Ed(n,l,i,f,d,a)}function Ed(n,t,e,i,s,r){if(n.dead)return;let o=n.frz>0,a=Pe[x.w].pel>1||r==="boom";Ht.kill(n,e.x,e.z,a?3.6:1.7),Ht.posOf(n,1,Vt);let l=Vt.x,c=Vt.y+.2,h=Vt.z;if((t||a&&Math.random()<.4)&&(Math.random()<.55||r==="boom"?Ht.sever(n,1,e.x*3,2,e.z*3):(n.sev[1]=1,n.B[1].scale.setScalar(1e-4),en(l,c,h,24,n.t.k==="burg"?[13141052,5937720,15773736,6951952]:[8227938,7043668,8000528,13156504,5901834],3.6,.075,1,2.5,1.3)),Ct.gib(i)),o){n.frz=0,en(l,1,h,22,[10547455,6342911,16777215],3.4,.08,2,2,1),Ct.freeze(i);for(let f of[2,4,6,8])Ht.sever(n,f,Q(-3,3),2,Q(-3,3))}if(r==="boom")for(let f of[2,4,6,8])Math.random()<.55&&Ht.sever(n,f,e.x*4,3,e.z*4);Xh(n.pos.x+e.x*.4,n.pos.z+e.z*.4,1.5*(n.t.scale||1)),Ae||Xh(n.pos.x+e.x*1.1,n.pos.z+e.z*1.1,.9),x.kills++,t&&x.heads++,x.combo=x.comboT>0?x.combo+1:1,x.comboT=3.2*x.comboK,x.bestCombo=Math.max(x.bestCombo,x.combo);let u=Math.min(5,1+Math.floor(x.combo/4)*.5),d=Math.round(100*n.t.val*u*(t?1.5:1)/10)*10;if(x.score+=d,_r((t?"TESTA! ":"")+"+"+d,t?"h":""),x.combo>=8&&x.combo%8===0&&Fn(Ce(["STRAGE!","SENZA RESTO!","MEN\xD9 COMPLETO!","DOPPIO FORMATO!"]),"Combo \xD7"+x.combo,1.2),!(x.rushT>0)){let f=x.rush;x.rush=Math.min(100,x.rush+5.5*x.rushK*(t?1.4:1)),f<100&&x.rush>=100&&(Fn("FURIA PRONTA",Ae?"Tocca \u{1F964}":"Premi Q",1.5),Ct.pick())}x.leech&&(x.hp=Math.min(x.maxhp,x.hp+x.leech)),R_(n),x.bh&&t&&r!=="boom"&&Li(l,c-.4,h,2.1,75*x.dmg,.55),o&&r!=="boom"&&x.lvl.gran>5&&Li(l,1,h,2.6,140*x.dmg,.45),n===x.boss&&(x.slow=1.4,x.shake=.5,Fn("LICENZIATO!","Il direttore \xE8 a terra",2.5),Ct.boom())}function R_(n){let t=n.pos.x,e=n.pos.z,i=n.t.val,s=Math.random();if(n.t.boss){pi("gem",t,e,3+(x.wave>5?1:0)),pi("bill",t,e,6),pi("coin",t,e,8),pi("hp",t,e,1);return}s<.42?pi("coin",t,e,1+(Math.random()*2.4|0)):s<.55+i*.015&&pi("bill",t,e,1),Math.random()<(n.t.k==="burg"?.4:n.t.k==="fat"?.2:.065)*x.gemK&&pi("gem",t,e,1),Math.random()<.07&&pi("ammo",t,e,1),Math.random()<(x.hp<45?.11:.035)&&pi("hp",t,e,1)}function C_(n){let t=n.k;if(t==="coin")x.coins+=Math.round(5*x.coinK),Ct.pick();else if(t==="bill"){let e=Math.round(20*x.coinK);x.coins+=e,Ct.pick(),_r("+"+e+" \u{1F4B0}","m")}else if(t==="gem")x.gems++,x.gemsRun++,Ct.card(),_r("\u{1F48E} DIAMANTE!","g");else if(t==="hp")x.hp=Math.min(x.maxhp,x.hp+30),Ct.slurp(),_r("+30 VITA","v");else{for(let e of x.own)Pe[e].res!==1/0&&(x.res[e]=Math.min(vd(e),x.res[e]+Math.ceil(Pe[e].res*.35*x.resK)));Ct.reload(),_r("MUNIZIONI","m")}}function Li(n,t,e,i,s,r=1){i*=x.boomK,s*=x.boomK;let o=new U;Cs.position.set(n,t+.6,e),Cs.color.set(16748592),Es=220*r,x.shake=Math.max(x.shake,ve(1.2-Math.hypot(n-it.x,e-it.z)/14,0,1)*.42*r),Ct.boom(0),navigator.vibrate&&navigator.vibrate(40),en(n,t,e,30*r,[16765024,16744480,16728080],5.5,.11,3.5,3,.55),en(n,t,e,16*r,[4208688,2630688],4,.13,1,3.5,1.3);for(let a of[...Ht.live]){if(a.dead)continue;let l=a.pos.x-n,c=a.pos.z-e,h=Math.hypot(l,c);if(h<i+.4){let u=h||1;o.set(l/u,.4,c/u),ts(a,0,s*(1-.55*h/(i+.4)),o.clone(),a.pos.x,1,a.pos.z,"boom")}}for(let a of Ie.barrels)a.on&&Math.hypot(a.x-n,a.z-e)<i&&setTimeout(()=>Rd(a),130)}function Rd(n){if(!n||!n.on)return;Ie.setBarrel(n,!1),Li(n.x,.6,n.z,4.4,260+x.wave*22);let t=Math.hypot(n.x-it.x,n.z-it.z);t<3.4&&ic(26*(1-t/4),n)}function Cd(n,t){if(n.dead)return;let{x:e,z:i}=n.pos;Ed(n,t,new U(0,1,0),0,[9109312],"boom");for(let r=0;r<6;r++)n.sev[r]||Ht.sever(n,r,Q(-3,3),3,Q(-3,3));Ht.free(n),en(e,1.1,i,40,[10157888,6340640,13696912],5,.1,2.2,3,1.1);let s=Math.hypot(e-it.x,i-it.z);s<2.7&&ic(24*(1-s/3.6),{x:e,z:i}),Li(e,1,i,3.1,130+x.wave*12,.6)}function ic(n,t,e){if(xt.mode!=="play")return;if(n*=x.armor*(x.rushT>0?.4:1),x.hp-=n,x.thorn&&e&&!e.dead){let s=Math.hypot(e.pos.x-it.x,e.pos.z-it.z)||1;ts(e,0,x.thorn,new U((e.pos.x-it.x)/s,.2,(e.pos.z-it.z)/s),e.pos.x,1.2,e.pos.z,"thorn")}x.hurtT=0,x.dmgV=Math.min(1,(x.dmgV||0)+.35+n*.015),x.shake=Math.max(x.shake,.12+n*.005),Ct.hurt(),navigator.vibrate&&navigator.vibrate(50);let i=Math.atan2(t.x-it.x,-(t.z-it.z))+it.yaw;Ut("dir").style.transform=`translate(-50%,-50%) rotate(${i}rad)`,x.dirT=.7,x.hp<=0&&(x.life?(x.life=0,x.hp=60,Fn("ULTIMA GOCCIA","Sei tornato in piedi",1.8),Ct.slurp(),Li(it.x,1,it.z,4,220,.8)):rc("Ti hanno bevuto."))}function sc(){x.rush<100||x.rushT>0||xt.mode!=="play"||(x.rush=0,x.rushT=x.rushD,Ct.slurp(),Fn("FURIA SLURP!","Danni doppi, colpi infiniti",1.6),x.ammo[x.w]=Tr(x.w),x.reload=0)}var wn=null,Kh=!1;function rc(n){if(xt.mode==="over")return;xt.mode="over",Kh=!0,x.hp=Math.max(0,x.hp),Ct.over(),Qr(0),Nh(1),document.body.classList.remove("play"),su();let t=x.score>no.best;t&&(no.best=x.score,Ii.set("best",x.score));let e=Ii.get("runs",[]);e.push({n:Fe.name||"Anonimo",s:x.score,w:x.wave}),e.sort((s,r)=>r.s-s.s),Ii.set("runs",e.slice(0,10)),Me("ovWhy",n),Me("ovScore",An(x.score));let i=t?"NUOVO RECORD!":"Record: "+An(no.best);Ki.s&&(i=x.score>Ki.s?"HAI BATTUTO "+(Ki.n||"LA SFIDA")+"!":"Ti mancano "+An(Ki.s-x.score)+" punti per battere "+(Ki.n||"la sfida")),Me("ovRec",i),Me("ovWave",x.wave),Me("ovKills",x.kills),Me("ovHeads",x.heads),Me("ovCombo","\xD7"+x.bestCombo),Me("ovGems","+"+x.gemsRun+" \u{1F48E}"),setTimeout(()=>{xt.mode==="over"&&es("over")},900)}function Pd(){let n=document.createElement("canvas"),t=1080,e=1350;n.width=t,n.height=e;let i=n.getContext("2d");if(i.fillStyle="#070a0c",i.fillRect(0,0,t,e),wn){let o=Math.max(t/wn.width,820/wn.height);i.drawImage(wn,(t-wn.width*o)/2,(820-wn.height*o)/2,wn.width*o,wn.height*o)}let s=i.createLinearGradient(0,420,0,860);s.addColorStop(0,"#070a0c00"),s.addColorStop(1,"#070a0c"),i.fillStyle=s,i.fillRect(0,420,t,500),i.textAlign="center";let r=(o,a,l,c,h)=>{i.font=`900 ${l}px Impact,"Arial Black",sans-serif`,h&&(i.fillStyle=h,i.fillText(o,t/2+6,a+7)),i.fillStyle=c,i.fillText(o,t/2,a,t-90)};return r("REFILL OF THE DEAD",150,104,"#f2be32","#7a1c14"),r(An(x.score),900,210,"#ffffff","#7a1c14"),r("PUNTI",960,44,"#f2be32"),r(`ONDATA ${x.wave}   \xB7   ${x.kills} MOSTRI   \xB7   ${x.heads} TESTE`,1050,50,"#d8d2b8"),r("RIESCI A BATTERMI?",1190,96,"#ff5038"),r(location.host+location.pathname.replace(/\/$/,""),1275,34,"#a8a490"),n}async function P_(){let n=new URL(location.origin+location.pathname);n.searchParams.set("s",x.score),Fe.name&&n.searchParams.set("n",Fe.name);let t=`Ho fatto ${An(x.score)} punti a REFILL OF THE DEAD, ondata ${x.wave}. Riesci a battermi?`,e=await new Promise(r=>Pd().toBlob(r,"image/jpeg",.9)),i=new File([e],"refill-of-the-dead.jpg",{type:"image/jpeg"});try{if(navigator.canShare?.({files:[i]})){await navigator.share({files:[i],text:t+" "+n});return}if(navigator.share){await navigator.share({text:t,url:n.href});return}}catch(r){if(r.name==="AbortError")return}let s=document.createElement("a");s.href=URL.createObjectURL(e),s.download="refill-of-the-dead.jpg",s.click();try{await navigator.clipboard.writeText(t+" "+n),Me("btShare","LINK COPIATO \u2713")}catch{}}var Ki={s:ve(parseInt(od.get("s"))||0,0,1e8),n:(od.get("n")||"").slice(0,16)};function uo(){let n=Un.filter(e=>x.own.has(e));Ut("slots").replaceChildren(...n.map((e,i)=>{let s=document.createElement("span");return s.textContent=(Ae?"":i+1+" ")+Pe[e].ico,s.className=e===x.w?"on":"",s})),Me("wname",Pe[x.w].name+(x.lvl[x.w]?" +"+x.lvl[x.w]:""))}var hd=0,ud=0,Qi=0,io=0;var so=new ms,$a=new Yt;function I_(n){let t=(Oe.w||Oe.arrowup?1:0)-(Oe.s||Oe.arrowdown?1:0)-Tn.y,e=(Oe.d?1:0)-(Oe.a?1:0)+Tn.x,i=Math.hypot(t,e);i>1&&(t/=i,e/=i);let s=Oe.shift||Ae&&-Tn.y>.9,r=4.3*x.spd*(s&&t>0?1.38:1)*(x.rushT>0?1.25:1);Oe.arrowleft&&(it.yaw+=n*2.2),Oe.arrowright&&(it.yaw-=n*2.2);let o=Math.sin(it.yaw),a=Math.cos(it.yaw),l=(-o*t+a*e)*r,c=(-a*t-o*e)*r,h=Math.min(1,n*13);it.vx+=(l-it.vx)*h,it.vz+=(c-it.vz)*h,it.x+=it.vx*n,it.z+=it.vz*n,dr(it,.34);for(let f of Ht.live)if(!f.dead){let g=it.x-f.pos.x,_=it.z-f.pos.z,p=g*g+_*_,m=.62*(f.t.scale||1);if(p<m*m&&p>1e-5){let A=Math.sqrt(p);it.x+=g/A*(m-A)*.6,it.z+=_/A*(m-A)*.6}}it.x=ve(it.x,Yr.x0,Yr.x1),it.z=ve(it.z,Yr.z0,Yr.z1);let u=Math.hypot(it.vx,it.vz),d=Math.floor(it.bob/Math.PI);it.bob+=u*n*2.05,Math.floor(it.bob/Math.PI)!==d&&u>1&&Ct.step(),it.v=u}function L_(n){ie.position.set(it.x,1.65+Math.abs(Math.sin(it.bob))*.05*Math.min(1,it.v/4)-.02,it.z),x.rec*=Math.pow(6e-4,n),x.shake*=Math.pow(.004,n);let t=x.shake;it.pitch=ve(it.pitch,-1.35,1.35),ie.rotation.set(it.pitch+x.rec+Q(-t,t)*.12,it.yaw+Q(-t,t)*.12,Q(-t,t)*.08-(it.vx*Math.cos(it.yaw)-it.vz*Math.sin(it.yaw))*.0028);let e=Gh+(x.rushT>0?8:0)+(it.v>5?3:0);Math.abs(ie.fov-e)>.1&&(ie.fov=Ue(ie.fov,e,Math.min(1,n*6)),ie.updateProjectionMatrix());let i=wr[x.w];Qi=Ue(Qi,0,Math.min(1,n*9)),io=Ue(io,0,Math.min(1,n*9)),x.kb=(x.kb||0)*Math.pow(2e-4,n),x.draw=Math.max(0,(x.draw||0)-n);let s=Math.min(1,it.v/4),r=x.reload>0?Math.sin(Math.min(1,1-x.reload/x.rl)*Math.PI):0,o=Pi<$i;i.position.set((o?.075:.135)+Math.cos(it.bob)*.007*s+Qi,-.125-Math.abs(Math.sin(it.bob))*.008*s-r*.09-x.draw*.55+io,-.27+x.kb*.05),i.rotation.set(x.kb*.13-r*.55-x.draw*1.6,.05+Qi*2,r*.5),x.w==="mini"&&x.cool>0&&(i.rotation.z+=Q(-.012,.012))}var oc={low:Ae,machine:hr,get bars(){return Ie.bars},zspeed:1,groan(n,t){t<17&&xt.mode==="play"&&Ct.groan(ve((n.pos.x-it.x)*Math.cos(it.yaw)/8,-.8,.8),ve(.5-t*.028,.05,.5),n.t.boss?.6:n.t.k==="run"?1.6:1)},hurt:ic,los(n,t,e,i){return i<.4?!0:(Vt.set(t/i,0,e/i),We.set(n.x,1.35,n.z),di(We,Vt,i)>i-.12)},explodeZ:n=>Cd(n,!1),splat:Xh,hitMachine(n){xt.mode==="play"&&(x.ref-=n*x.machK,x.mT=.5,Ct.plank(0),en(Q(-1,1),1.4,12.2,6,[16722538,2482431,5308256],2,.05,2),x.ref<=0?(x.ref=0,rc("Il distributore \xE8 a secco.")):x.ref<35&&!(x.warn>0)&&(x.warn=8,Fn("IL DISTRIBUTORE!","Lo stanno prosciugando",1.6)))},hitBar(n,t){for(n.hp-=(t.t.boss?250:t.t.k==="burg"?90:34)*x.plankK*t.pow,n.door&&(Ie.door.hit=1),Ct.plank(ve((n.x-it.x)/8,-.7,.7));n.hp<=0&&n.n>0;)n.n--,n.hp+=100,Ie.setPlank(n,n.n,0),en(n.x,.5+n.n*.5,n.z+.1,10,n.door?[11022886,13159624]:[9068596,6965286],2.6,.07),n.door&&!n.n&&(Ct.boom(.3),en(n.x,1.3,n.z,26,[11022886,9185310,13159624],3.6,.12),Fn("PORTA SFONDATA","Riparala restandole vicino",1.6));n.hp=Math.max(n.hp,1)},bossShout(n){if(xt.mode==="play"){Ct.shout(),x.shake=.3,Fn(Ce(["\xABBRAAAAD!\xBB","\xABSTRAORDINARIO!\xBB","\xABTUTTI IN CASSA!\xBB","\xABSEI LICENZIATO!\xBB"]),"Il direttore chiama i rinforzi",1.5);for(let t=0;t<3;t++)_d("run")}}};function D_(n,t){if(x.tt+=n,x.rdt=t,x.cool-=t,x.last+=t,$h-=t,x.warn>0&&(x.warn-=t),x.reload>0&&(x.reload-=t)<=0){let s=x.w,r=Math.min(Tr(s)-x.ammo[s],x.res[s]);x.ammo[s]+=r,x.res[s]-=r}(x.comboT-=n)<=0&&(x.combo=0),x.rushT>0&&(x.rushT-=t)<=0&&Ct.dry(),oc.zspeed=1,x.hurtT+=n,x.hurtT>5&&x.hp<x.maxhp*.6&&(x.hp+=n*4),I_(t);{let s=Ie.door,r=s.o;Ie.doorTick(t,it),r<.05&&s.o>=.05&&s.b.n&&Ct.door()}L_(t),ie.updateMatrixWorld(!0),wd(),x.drink=0,x.hp<x.maxhp&&x.ref>8&&Math.hypot(it.x,it.z-hr.z)<2.1&&it.z<12.6&&(x.hp=Math.min(x.maxhp,x.hp+n*11*x.drinkK),x.ref-=n*2.2,x.drink=1,(x.dk=(x.dk||0)-n)<0&&(x.dk=1.1,Ct.slurp())),x.rep=0;for(let s of Ie.bars)if(s.n<5&&(s.door?Math.abs(it.z-s.z)<s.w/2+.5&&Math.abs(it.x-10.9)<1.8:Math.abs(it.x-s.x)<s.w/2+.4&&Math.abs(it.z-.3)<1.7)){x.rep=1,s.rt=(s.rt||0)+n,s.rt>.7/x.fixK&&(s.rt=0,s.hp=100,s.n++,s.an=0,Ct.nail(),x.score+=10);break}for(let s of Ie.bars)s.an!==void 0&&s.an<1&&(s.an=Math.min(1,s.an+n*4),s.n>0&&Ie.setPlank(s,s.n-1,s.an));let e=Oe.fire||Oe[" "]||Tn.fire;if(!e&&Fe.auto&&x.cool<=0&&!(x.reload>0)){let s=Pe[x.w];if((ud=(ud+1)%2)===0||x.af){let r=Ht.ray(Ge,Te,s.cone?ho(x.w).evo&&x.w==="flame"?9:s.range-.5:x.w==="shotgun"?11:28);x.af=!!(r&&di(Ge,Te,r.t)>=r.t-.01||!r&&Td())}e=x.af}if(e){let s=0;do Ad();while(x.cool<=0&&++s<3)}if((hd-=n)<0&&(hd=.3,Fa(ji,it.x,it.z)),$a.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),so.setFromProjectionMatrix($a),T_(n),xt.mode!=="play")return;if(Ht.update(n,it,ji,Ps,so),x.tur&&(x.turT=(x.turT||0)-n)<0){let s=null,r=13,o=ni.position;for(let a of Ht.live)if(!a.dead){let l=Math.hypot(a.pos.x-o.x,a.pos.z-o.z);l<r&&(Vt.set(a.pos.x-o.x,0,a.pos.z-o.z).normalize(),$e.set(o.x,1.1,o.z),di($e,Vt,l)>l-.6&&(r=l,s=a))}if(s){x.turT=.42;let a=ni.userData.head;a.rotation.y=Math.atan2(-(s.pos.x-o.x),-(s.pos.z-o.z)),$e.set(o.x,1,o.z),Ht.posOf(s,0,Vt),Vt.y+=.3;let l=Vt.clone().sub($e).normalize();$e.addScaledVector(l,.6),jh($e,Vt,16760880,.03,.09),Ct.nail(),ts(s,0,(34+x.wave*5)*x.dmg,l,Vt.x,Vt.y,Vt.z)}else x.turT=.2}E_(n),M_(t);let i=2.3+x.mag2;for(let s=gi.length-1;s>=0;s--){let r=gi[s];r.l-=n,r.r+=n*3;let o=it.x-r.x,a=it.z-r.z,l=Math.hypot(o,a);if(l<i||xt.sub==="break"){let c=xt.sub==="break"?Math.max(16,l*2.2):9;if(r.x+=o/(l||1)*c*n,r.z+=a/(l||1)*c*n,r.y=Ue(r.y,.9,n*5),r.vy=0,l<.65||xt.sub==="break"&&x.breakT<.15){gi.splice(s,1),C_(r);continue}}else(r.y>.12||r.vy>0)&&(r.vy-=12*n,r.y+=r.vy*n,r.x+=r.vx*n,r.z+=r.vz*n,r.y<.12&&(r.y=.12,r.vy=0,dr(r,.3)));r.l<=0&&gi.splice(s,1)}}function U_(){for(let n in Za)Za[n].count=0;for(let n of gi){let t=Za[n.k];t.count>=24||n.l<4&&Math.sin(n.l*18)<0||(gn.position.set(n.x,n.y+.12+Math.sin(n.r*1.3)*.06,n.z),gn.rotation.set(0,n.r,0),gn.scale.setScalar(n.k==="gem"?1.15:1),gn.updateMatrix(),t.setMatrixAt(t.count++,gn.matrix),t.instanceMatrix.needsUpdate=!0)}}var Bh=8,xr=0;function N_(n,t){if(hn.uT.value=t%1e3,Bh-=n,Bh<0&&(Bh=Q(11,26),xr=.55,xt.mode!=="menu"&&setTimeout(()=>Ct.thunder(),Q(300,1200))),xr=Math.max(0,xr-n),hn.uFlash.value=xr>0?(Math.sin(xr*46)>0?.5:.1)*xr*1.7:0,Ie){let e=Ie.signs.main;e&&e.material.color.setScalar(Math.sin(t*2.1)+Math.sin(t*7.7)>1.72?.6:3.2)}}function F_(n){let t=x.hp<35;Me("hp",Math.max(0,Math.ceil(x.hp))),As("hpb","transform",`scaleX(${ve(Math.round(x.hp/x.maxhp*100)/100,0,1)})`),fn("hpw","low",t),Me("ref",Math.max(0,Math.ceil(x.ref))),As("refb","transform",`scaleX(${ve(Math.round(x.ref)/100,0,1)})`),fn("refw","low",(x.mT=(x.mT||0)-n)>0||x.ref<25),Me("wave","ONDATA "+x.wave),Me("left",x.left+Ht.live.reduce((r,o)=>r+(o.dead?0:1),0)+" mostri"),Me("score",An(x.score)),Me("coins",An(x.coins)),Me("gems",An(x.gems));let e=x.w;Me("ammo",x.reload>0?"\xB7\xB7\xB7":String(x.ammo[e])),Me("res",x.res[e]===1/0?"\u221E":String(Math.round(x.res[e]))),fn("ammow","low",x.ammo[e]<=Tr(e)*.25),Me("combo",x.combo>2?"\xD7"+x.combo:""),As("combob","transform",`scaleX(${x.combo>2?ve(Math.round(x.comboT/3.2/x.comboK*50)/50,0,1):0})`),As("rushb","transform",`scaleY(${x.rushT>0?Math.round(x.rushT/x.rushD*50)/50:Math.round(x.rush)/100})`),fn("bRush","ready",x.rush>=100||x.rushT>0),x.hit=(x.hit||0)-n,fn("x","hit",x.hit>0),fn("x","head",x.hit>0&&!!x.hitH),x.dirT=(x.dirT||0)-n,As("dir","opacity",x.dirT>0?"1":"0"),Me("tip",x.reload>0?"RICARICA":x.drink?"SLUUURP\u2026 +VITA":x.rep?"RIPARO\u2026":"");let i=x.boss&&!x.boss.dead&&x.boss.on;fn("boss","on",!!i),i&&As("bossb","transform",`scaleX(${ve(Math.round(x.boss.hp/x.boss.max*200)/200,0,1)})`),Yh>0&&(Yh-=n)<=0&&(Ut("msg").className="");let s=x.keg;if(s){As("kegb","transform",`scaleX(${ve(Math.round(s.t/s.T*200)/200,0,1)})`),fn("keg","hot",s.t<s.T*.35),Vt.set(s.x,1.5,s.z).project(ie);let r=Vt.x,o=Vt.y;Vt.z>1&&(r=-r,o=-1);let a=Math.max(Math.abs(r)/.88,Math.abs(o)/.62,1);r/=a,o/=a,Ut("kmk").style.transform=`translate(${((r*.5+.5)*Pi).toFixed(1)}px,${((.5-o*.5)*$i).toFixed(1)}px)`,Me("kmd",Math.round(Math.hypot(s.x-it.x,s.z-it.z))+" m")}}var Ka=0,kh=0,Vh={x:.9,y:1.25,z:-9.6};function Id(){Ht.clear();let n=(t,e,i)=>{let s=Ht.spawn(t,e,i,1);return s&&(s.shout=t==="boss"?-.7:9,s.did=1,s.root.rotation.y=Math.atan2(.4-e,-8.7-i)),s};n("a",.25,-6.1),n("boss",-1.35,-4.3),n("run",-2.35,-6.2),n("burg",2.1,-2.4),n("b",-4.4,-3.2)}function Ld(n){requestAnimationFrame(Ld);let t=n-Ka;if(Ka=n,!pd||document.hidden)return;let e=ve(t/1e3||.016,0,.05);if(xt.paused||xt.mode==="cards"||xt.mode==="shop")return;p_(t);let i=1;xt.mode==="play"?x.slow>0?(x.slow-=e,i=.28):x.rushT>0&&(i=.5):xt.mode==="over"&&(i=.35),Nh(i<1?.62:1);let s=e*i;if(xt.t+=s,N_(s,xt.t),xt.mode==="play")D_(s,e);else if(xt.mode==="menu"){kh+=e,On.intensity=5;let a=Pi<$i;for(let l of Un)wr[l].visible=!1;ie.fov=a?74:52,ie.position.set(Vh.x+Math.sin(kh*.23)*.35+(a?-1.9:0),Vh.y+Math.sin(kh*.31)*.08,Vh.z-(a?1.2:0)),ie.lookAt(a?-1.1:.55,a?.55:1.62,-4.2),ie.updateProjectionMatrix(),ie.updateMatrixWorld(!0),$a.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),so.setFromProjectionMatrix($a),oc.zspeed=0;for(let l of Ht.live)l.t.boss&&(l.shout=-.7,l.did=1);Ht.update(e,{x:.4,z:-9.2},ji,Ps,so)}else xt.mode==="over"&&(ie.position.y=Math.max(.35,ie.position.y-e*1.1),ie.rotation.z=Ue(ie.rotation.z,.7,e*2),ie.updateMatrixWorld(!0),wr[x.w].visible=!1,Ht.update(s,it,ji,Ps,so));xt.mode!=="menu"&&fi(md,it.x,1.5,it.z,Math.min(1,e*8)),m_(s),U_();for(let a of Qh)a.l>0&&(a.l-=e,a.l<=0&&(a.m.visible=!1));(x.fl-=e)<0&&(mi.visible=!1),Es*=Math.pow(Es>60?9e-4:1e-5,e),Cs.intensity=Es>.4?Es:0;let r=0;for(let a of Ht.live){if(!a.mesh.visible||r>=28)continue;let l=(a.t.scale||1)*(a.crawl?1.5:1.15)*(a.dead?Math.max(0,1-a.dead*.3):1);gn.position.set(a.pos.x,.06,a.pos.z),gn.rotation.set(0,0,0),gn.scale.setScalar(l),gn.updateMatrix(),to.setMatrixAt(r++,gn.matrix)}to.count=r,to.instanceMatrix.needsUpdate=!0;let o=ro.fin.uniforms;if(x.dmgV=(x.dmgV||0)*Math.pow(.08,e),o.uT.value=n%997,o.dmg.value=(x.dmgV||0)+(xt.mode==="play"&&x.hp<35?.25+.15*Math.sin(n*.008):0),o.rush.value=Ue(o.rush.value,xt.mode==="play"&&x.rushT>0?1:0,Math.min(1,e*6)),o.ab.value=(x.shake||0)*.02+(x.dmgV||0)*.012,co&&xt.freeze&&xt.freeze(),Xn.info.reset(),ro.render(Ke,ie),Kh){Kh=!1,wn=document.createElement("canvas");let a=Xn.domElement,l=Math.min(1,1280/a.width);wn.width=a.width*l,wn.height=a.height*l,wn.getContext("2d").drawImage(a,0,0,wn.width,wn.height)}(xt.mode==="play"||xt.mode==="over")&&F_(e)}var Jh=()=>Fe.sens;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let t=n.key.toLowerCase();if(xt.mode==="play"&&[" ","arrowup","arrowdown","arrowleft","arrowright","tab"].includes(t)&&n.preventDefault(),t==="p"||t==="escape"){n.repeat||fo();return}if(!(xt.mode!=="play"||xt.paused)&&(Oe[t]=!0,!n.repeat&&(t==="r"&&nc(),t==="q"&&sc(),t>="0"&&t<="9"))){let e=Un.filter(s=>x.own.has(s)),i=e[t==="0"?9:t-1];i&&Ar(i)}});addEventListener("keyup",n=>{Oe[n.key.toLowerCase()]=!1});document.addEventListener("mousemove",n=>{if(document.pointerLockElement&&xt.mode==="play"&&!xt.paused){let t=ve(n.movementX,-220,220),e=ve(n.movementY,-220,220);it.yaw-=t*.0021*Jh(),it.pitch-=e*.0021*Jh(),Qi=ve(Qi-t*12e-5,-.03,.03),io=ve(io+e*12e-5,-.03,.03)}});document.addEventListener("mousedown",n=>{Ae||xt.mode!=="play"||xt.paused||n.target.closest("button")||!document.pointerLockElement&&(tc(),!co)||(n.button===0?Oe.fire=!0:n.button===2&&sc())});document.addEventListener("mouseup",()=>Oe.fire=!1);addEventListener("wheel",n=>{if(xt.mode==="play"&&!xt.paused){let t=performance.now();t-(x.wh||0)>160&&(x.wh=t,Sd(n.deltaY>0?1:-1))}},{passive:!0});addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&xt.mode==="play"&&!Ae&&!co&&!xt.paused&&fo()});var Ja=Ut("pad"),Qa=Ut("stick"),fd=Ut("knob"),oo=null,Mr=0,br=0,ao=new Map;function ac(n){if(!n){oo=null,Tn.x=Tn.y=0,Qa.classList.remove("on"),fd.style.transform="";return}let t=n.x-Mr,e=n.y-br,i=Math.hypot(t,e),s=52;i>s&&(Mr+=t/i*(i-s),br+=e/i*(i-s),t=t/i*s,e=e/i*s,Qa.style.transform=`translate(${Mr}px,${br}px)`);let r=Math.hypot(t,e)/s;Tn.x=r<.14?0:t/s,Tn.y=r<.14?0:e/s,fd.style.transform=`translate(${t}px,${e}px)`}Ja.addEventListener("pointerdown",n=>{if(!(n.pointerType==="mouse"||xt.mode!=="play")){n.preventDefault();try{Ja.setPointerCapture(n.pointerId)}catch{}n.clientX<Pi*.42&&oo===null?(oo=n.pointerId,Mr=n.clientX,br=n.clientY,Qa.style.transform=`translate(${Mr}px,${br}px)`,Qa.classList.add("on"),ac({x:Mr,y:br})):ao.set(n.pointerId,{x:n.clientX,y:n.clientY})}});var Dd=n=>{let t=ao.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;t.x=n.clientX,t.y=n.clientY;let s=1+Math.min(1.1,Math.hypot(e,i)*.035),r=.0044*Jh()*s*(x.af?.72:1);it.yaw-=e*r,it.pitch-=i*r*.85,Qi=ve(Qi-e*3e-4,-.03,.03)};Ja.addEventListener("pointermove",n=>{n.pointerId===oo?ac({x:n.clientX,y:n.clientY}):Dd(n)});var O_=n=>{n.pointerId===oo&&ac(null),ao.delete(n.pointerId)};for(let n of["pointerup","pointercancel","lostpointercapture"])Ja.addEventListener(n,O_);var cc=(n,t,e)=>{let i=Ut(n);i.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),t(s),i.classList.add("dn")});for(let s of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(s,r=>{i.classList.remove("dn"),e&&e(r)})};cc("bFire",n=>{try{Ut("bFire").setPointerCapture(n.pointerId)}catch{}Tn.fire=!0,ao.set(n.pointerId,{x:n.clientX,y:n.clientY})},n=>{Tn.fire=!1,ao.delete(n.pointerId)});Ut("bFire").addEventListener("pointermove",Dd);cc("bRel",()=>nc());cc("bSwap",()=>Sd(1));cc("bRush",()=>sc());for(let n of["touchmove","gesturestart","dblclick"])document.addEventListener(n,t=>{(xt.mode==="play"&&!xt.paused||n!=="touchmove")&&t.preventDefault()},{passive:!1});function fo(n){xt.mode!=="play"||n&&xt.paused||(xt.paused=!xt.paused,es(xt.paused?"pause":null),xt.paused?(su(),Xa(!0)):(Xa(!1),Ka=performance.now(),tc()))}document.addEventListener("visibilitychange",()=>{document.hidden&&fo(!0)});addEventListener("blur",()=>{for(let n in Oe)Oe[n]=!1});addEventListener("resize",vr);Ut("c").addEventListener("webglcontextlost",n=>{n.preventDefault(),Ut("load").className="on",Ut("load").innerHTML='<h2>La grafica si \xE8 interrotta</h2><button onclick="location.reload()">RICARICA</button>'});Ut("btPlay").onclick=nu;Ut("btAgain").onclick=nu;Ut("btHome").onclick=()=>{eu(),xt.mode="menu",Id(),Ud(),es("menu")};Ut("btShare").onclick=P_;Ut("btNext").onclick=bd;Ut("btRes").onclick=()=>fo();Ut("btPause").onclick=()=>fo();Ut("btQuit").onclick=()=>{xt.paused=!1,Xa(!1),rc("Hai timbrato il cartellino.")};Ut("buyHp").onclick=()=>{x.coins>=40&&x.hp<x.maxhp&&(x.coins-=40,x.hp=x.maxhp,Ct.slurp(),ec())};Ut("buyRef").onclick=()=>{x.coins>=50&&x.ref<100&&(x.coins-=50,x.ref=Math.min(100,x.ref+50),Ct.slurp(),ec())};for(let n of document.querySelectorAll("[data-o]")){let t=()=>{let e=n.dataset.o;n.textContent=e==="snd"?Uh()?"\u{1F507} Audio spento":"\u{1F50A} Audio acceso":e==="auto"?Fe.auto?"\u{1F3AF} Fuoco automatico":"\u{1F3AF} Fuoco manuale":e==="q"?"\u{1F5A5}\uFE0F Grafica: "+{auto:"auto",low:"veloce",high:"massima"}[Fe.q]:"\u{1F5B1}\uFE0F Sensibilit\xE0: "+Fe.sens};t(),n.addEventListener("click",()=>{let e=n.dataset.o;e==="snd"?sd(!Uh()):e==="auto"?Fe.auto=!Fe.auto:e==="q"?(Fe.q={auto:"low",low:"high",high:"auto"}[Fe.q],dd()):Fe.sens={"0.6":.8,"0.8":1,1:1.3,"1.3":1.7,"1.7":.6}[Fe.sens]||1,Ii.set("opt",Fe),document.querySelectorAll("[data-o]").forEach(i=>i.paint())}),n.paint=t}function Ud(){Ut("nick").value=Fe.name||"",Me("mBest",An(no.best)),Me("mGems",Math.max(0,...Ii.get("runs",[]).map(i=>i.w||0)));let n=Ut("chal");Ki.s&&(n.hidden=!1,n.textContent=(Ki.n||"Un amico")+" ti sfida: batti "+An(Ki.s)+" punti!");let t=Ii.get("runs",[]);Ut("runs").replaceChildren(...t.slice(0,3).map((i,s)=>{let r=document.createElement("li");return r.textContent=`${s+1}. ${i.n} \u2014 ${An(i.s)} \xB7 ondata ${i.w}`,r}))}var Hh=()=>new Promise(n=>setTimeout(n,20));(async()=>{let n=t=>Ut("loadb").style.transform=`scaleX(${t})`;try{vr(),await Hh(),Ie=$f(Ke,Ae),Kf(),Fa(Ps,hr.x,11.6),Fa(ji,0,7),fi(ni.userData.cube,2.6,1,10.6),n(.45),await Hh(),Ht=new Ba(Ke,oc),n(.75),await Hh(),wr=td(ie,md),Ie.doorTick(0,it),eu(),dd();let t=[];Ke.traverse(e=>{(e.isMesh||e.isLineSegments)&&(t.push([e,e.visible]),e.visible=!0)}),Cs.intensity=1,ie.position.set(0,1.6,-9),ie.lookAt(0,1,3),ie.updateMatrixWorld(!0),ro.render(Ke,ie);for(let[e,i]of t)e.visible=i;n(1),Id(),Ud(),fn("kmk","on",!1),pd=!0,Ka=performance.now(),requestAnimationFrame(Ld),es("menu"),Ut("load").className="",document.body.dataset.ready="1"}catch(t){console.error(t),Ut("load").innerHTML='<h2>Avvio non riuscito</h2><p></p><button onclick="location.reload()">RIPROVA</button> <a href="classic/">Versione classica</a>',Ut("load").querySelector("p").textContent=t.message||String(t)}})();co&&(window.__R={g:xt,intensity:Qr,get st(){return x},player:it,horde:()=>Ht,world:()=>Ie,R:Xn,Q:$t,post:ro,start:nu,nextWave:iu,over:rc,drop:pi,shop:Zh,cards:yd,explode:Li,key:Oe,touch:Tn,switchTo:Ar,save:no,card:Pd,TYPES:za,cam:ie,opt:Fe,resume:bd,fire:Ad,scene:Ke,fM:Ps,fP:ji,PERKS:qh,WEAP:Pe,ORDER:Un,kegSpawn:xd,hurt:ic,stOf:ho,world_:()=>Ie,hudWeapons:uo,reload:nc,rush:sc,holes:eo,shells:lo,drops:gi,ctx:oc,say:Fn});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
