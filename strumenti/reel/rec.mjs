// uso: node rec.mjs porta scena.js uscita [secondi-anteprima...]  -> gira un reel nel gioco vero con orologio virtuale
import {spawn} from 'child_process';import fs from 'fs';
const [,,port,scr,out,...prev]=process.argv,D=import.meta.dirname,W=540,H=960,FPS=30,src=fs.readFileSync(scr,'utf8'),DUR=+src.match(/DUR=([\d.]+)/)[1],url=(src.match(/URL=(\S+)/)||[])[1]||'http://localhost:8123/#debug';
const c=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio','--no-first-run',`--remote-debugging-port=${port}`,`--user-data-dir=${D}/p${port}`,'about:blank'],{stdio:'ignore'});
let l;for(let i=0;i<60;i++){try{l=await(await fetch(`http://127.0.0.1:${port}/json`)).json();if(l.find(x=>x.type==='page'))break}catch{}await new Promise(r=>setTimeout(r,150))}
const ws=new WebSocket(l.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const p={};
ws.onmessage=m=>{m=JSON.parse(m.data);if(m.id){p[m.id]?.(m);delete p[m.id];return}if(m.method==='Runtime.exceptionThrown')console.log('EXC',m.params.exceptionDetails.exception?.description?.slice(0,400));if(m.method==='Runtime.consoleAPICalled')console.log('LOG',m.params.args.map(a=>a.value||a.description).join(' ').slice(0,600))};
const s=(method,params={})=>new Promise(r=>{p[++id]=r;ws.send(JSON.stringify({id,method,params}))});
const ev=async e=>{const r=await s('Runtime.evaluate',{expression:`(async()=>{${e}})()`,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)console.log('ERR',r.result.exceptionDetails.exception?.description);return r.result?.result?.value};
await s('Runtime.enable');await s('Page.enable');await s('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:2,mobile:false});
await s('Page.addScriptToEvaluateOnNewDocument',{source:`window.__AUD=${DUR+1.5};`+fs.readFileSync(D+'/v.js','utf8')});await s('Page.navigate',{url});
for(let i=0;i<150;i++){if(url.includes('classic')?i>12:await ev('return document.body?.dataset.ready'))break;await new Promise(r=>setTimeout(r,150))}
await ev(fs.readFileSync(D+'/stage.js','utf8')+'\n'+src);
const pv=prev.map(Number),ff=pv.length?null:spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p',out+'.v.mp4'],{stdio:['pipe','inherit','inherit']});
const n=Math.round(DUR*FPS);let k=0;const t0=Date.now();
for(let f=0;f<n;f++){await ev(`__frame(${f/FPS},${1000/FPS});await new Promise(r=>__V.RR(()=>r()))`);const now=f/FPS;if(ff||(k<pv.length&&now>=pv[k])){const r=await s('Page.captureScreenshot',{format:'jpeg',quality:ff?93:80});const b=Buffer.from(r.result.data,'base64');if(ff){if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r))}else fs.writeFileSync(`${out}_${k++}.jpg`,b)}if(!ff&&k>=pv.length)break}
console.log(out,'fotogrammi',n,'in',Math.round((Date.now()-t0)/1000)+'s',await ev('return JSON.stringify(window.__info?.()||{})'));
if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r));if(!url.includes('classic')){const L=await ev(`const b=await __V.wav(),l=b.getChannelData(0),r=b.getChannelData(1),o=new Int16Array(l.length*2);for(let i=0;i<l.length;i++){o[i*2]=Math.max(-1,Math.min(1,l[i]))*32767;o[i*2+1]=Math.max(-1,Math.min(1,r[i]))*32767}window.__pcm=new Uint8Array(o.buffer);return __pcm.length`);const parts=[];for(let i=0;i<L;i+=600000)parts.push(Buffer.from(await ev(`const u=__pcm.subarray(${i},${i+600000});let s='';for(let j=0;j<u.length;j+=8192)s+=String.fromCharCode(...u.subarray(j,j+8192));return btoa(s)`),'base64'));fs.writeFileSync(out+'.pcm',Buffer.concat(parts))}}
c.kill();process.exit(0)
