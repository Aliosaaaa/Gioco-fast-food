(()=>{const RT=window.setTimeout.bind(window),RI=window.setInterval.bind(window),RR=window.requestAnimationFrame.bind(window),PN=performance.now.bind(performance);let on=false,vt=0,id=1e6,raf=[],tm=[];
performance.now=()=>on?vt:PN();
window.requestAnimationFrame=f=>{if(on){raf.push(f);return 1}return RR(t=>on?raf.push(f):f(t))};
window.setTimeout=(f,ms=0,...a)=>{if(!on)return RT(f,ms,...a);tm.push({id:++id,t:vt+ms,f,a});return id};
window.setInterval=(f,ms=0)=>{if(!on)return RI(f,ms);tm.push({id:++id,t:vt+ms,f,a:[],r:Math.max(4,ms)});return id};
const CT=window.clearTimeout.bind(window);window.clearTimeout=window.clearInterval=i=>{tm=tm.filter(x=>x.id!==i);if(i<1e6)CT(i)};
const V=window.__V={RT,RR,start(sec=0){vt=PN();on=true;V.t0=vt;V.sec=sec},now:()=>(vt-V.t0)/1000,step(ms){vt+=ms;for(;;){let b=null;for(const x of tm)if(x.t<=vt&&(!b||x.t<b.t))b=x;if(!b)break;if(b.r)b.t+=b.r;else tm.splice(tm.indexOf(b),1);b.f(...b.a)}const q=raf;raf=[];for(const f of q)f(vt)}};
if(window.__AUD){const N=window.__AUD;window.AudioContext=window.webkitAudioContext=function(){const c=new OfflineAudioContext(2,N*48000,48000);Object.defineProperty(c,'currentTime',{get:()=>V.now()});Object.defineProperty(c,'state',{get:()=>'running'});c.resume=c.suspend=()=>Promise.resolve();const sr=OfflineAudioContext.prototype.startRendering;V.ctx=c;V.wav=async()=>{delete c.currentTime;const b=await sr.call(c);return b};return c}}
})();
