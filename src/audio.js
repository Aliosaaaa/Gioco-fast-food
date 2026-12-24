// Audio interamente sintetizzato: nessun file da scaricare.
let A,M,mus,sfx,noise,on=true,inten=0,timer,step=0,next=0,duck=1;
export function initAudio(){if(A){if(A.state!=='running')A.resume();return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;A=new AC();const c=A.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.connect(A.destination);M=A.createGain();M.gain.value=on?.9:0;M.connect(c);mus=A.createGain();mus.gain.value=.34;mus.connect(M);sfx=A.createGain();sfx.connect(M);
  noise=A.createBuffer(1,A.sampleRate*1.5,A.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const r=A.createBufferSource();r.buffer=noise;r.loop=true;const f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.3;const g=A.createGain();g.gain.value=.025;r.connect(f).connect(g).connect(M);r.start();
  next=A.currentTime+.1;timer=setInterval(seq,60);if(A.state!=='running')A.resume()}
export function mute(v){on=!v;if(M)M.gain.setTargetAtTime(on?.9:0,A.currentTime,.05)}
export const muted=()=>!on;
export function sleep(v){if(!A)return;v?A.suspend():A.resume()}
export function intensity(v){inten=v}
export function slowmo(k){duck=k}
const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function out(pan,dst){if(!pan||!A.createStereoPanner)return dst;const p=A.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));p.connect(dst);return p}
function nz(v,d,type,f0,f1,{q=.7,pan=0,t=0,dst=sfx}={}){if(!A)return;const n=A.currentTime+t,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=noise;s.playbackRate.value=duck;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,n);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),n+d);env(g,n,v,.002,d);s.connect(f).connect(g).connect(out(pan,dst));s.start(n,Math.random()*.5);s.stop(n+d+.05)}
function tn(v,d,type,f0,f1,{pan=0,t=0,a=.002,dst=sfx,lp=0}={}){if(!A)return;const n=A.currentTime+t,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0*duck,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1*duck),n+d);env(g,n,v,a,d);let x=o;if(lp){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;f.Q.value=4;x=o.connect(f)}x.connect(g).connect(out(pan,dst));o.start(n);o.stop(n+a+d+.05)}
export const S={
  pistol(){nz(.55,.12,'lowpass',5200,500);tn(.5,.1,'triangle',260,50);nz(.12,.35,'bandpass',1400,300)},
  shotgun(){nz(.95,.28,'lowpass',4200,200);tn(.8,.22,'sine',150,32);nz(.2,.6,'bandpass',900,160);nz(.14,.05,'highpass',3000,2500,{t:.32});nz(.14,.05,'highpass',2000,2600,{t:.46})},
  smg(){nz(.36,.07,'lowpass',6500,900);tn(.28,.06,'square',220,70,{lp:900})},
  cannon(){tn(.8,.35,'sine',90,320);nz(.4,.3,'bandpass',500,2200,{q:2});tn(.3,.25,'sawtooth',400,60,{lp:900})},
  magnum(){nz(.8,.2,'lowpass',4600,260);tn(.8,.18,'triangle',210,38);nz(.2,.5,'bandpass',1100,200)},
  sniper(){nz(.8,.35,'lowpass',7000,300);tn(.6,.3,'sawtooth',900,60,{lp:2600});nz(.25,.9,'bandpass',1600,250)},
  flame(){nz(.26,.16,'bandpass',700,380,{q:.6});nz(.16,.12,'lowpass',300,160)},
  gran(){nz(.2,.12,'bandpass',3600,2200,{q:2});tn(.05,.08,'sine',2400,1700)},
  pizza(){nz(.35,.22,'bandpass',900,2600,{q:3});tn(.3,.14,'triangle',420,820)},
  boing(p){tn(.25,.12,'triangle',620,1240,{pan:p});nz(.2,.08,'bandpass',2600,1200,{pan:p})},
  hole(){tn(.7,.5,'sine',240,40);tn(.3,.5,'sawtooth',120,900,{lp:1200})},
  vortex(p){tn(.45,.9,'sawtooth',70,36,{pan:p,lp:320,a:.1});nz(.3,.8,'bandpass',300,1800,{pan:p,q:5})},
  freeze(p){tn(.16,.25,'sine',3200,1800,{pan:p});nz(.25,.12,'highpass',5000,3500,{pan:p})},
  alarm(p,u){const f=760+u*340;tn(.30,.11,'square',f,f,{pan:p,lp:3200});tn(.30,.14,'square',f*1.335,f*1.335,{pan:p,t:.13,lp:3200})},
  keg(){[392,523,659,784].forEach((f,i)=>tn(.2,.2,'square',f,f,{t:i*.09,lp:2400}));tn(.4,.5,'sine',60,120)},
  lost(){[440,330,220].forEach((f,i)=>tn(.24,.2,'square',f,f*.94,{t:i*.14,lp:1500}))},
  door(){tn(.18,.18,'square',150,90,{lp:600});nz(.2,.2,'bandpass',500,1100,{q:2})},
  dry(){nz(.18,.03,'highpass',3200,2600)},
  reload(){nz(.22,.05,'highpass',1800,1500);nz(.28,.05,'bandpass',900,1200,{t:.3});nz(.3,.06,'highpass',2400,1600,{t:.62})},
  hit(p){nz(.34,.09,'lowpass',1500,240,{pan:p});tn(.1,.05,'square',900,500,{pan:p,lp:2000})},
  head(p){nz(.6,.17,'lowpass',2600,160,{pan:p});tn(.3,.09,'triangle',1500,320,{pan:p});tn(.22,.18,'sine',1980,1980,{t:.02})},
  gib(p){nz(.55,.3,'lowpass',900,90,{pan:p});nz(.25,.14,'bandpass',500,1700,{pan:p,q:3})},
  groan(p,v,k=1){if(!A)return;const n=A.currentTime,d=.7+Math.random()*.6,o=A.createOscillator(),w=A.createOscillator(),wg=A.createGain(),f=A.createBiquadFilter(),f2=A.createBiquadFilter(),g=A.createGain();o.type='sawtooth';const b=(70+Math.random()*38)*k*duck;o.frequency.setValueAtTime(b*1.25,n);o.frequency.linearRampToValueAtTime(b*.75,n+d);w.frequency.value=22+Math.random()*12;wg.gain.value=b*.22;w.connect(wg).connect(o.frequency);f.type='bandpass';f.Q.value=5;f.frequency.setValueAtTime(420,n);f.frequency.linearRampToValueAtTime(780,n+d*.4);f.frequency.linearRampToValueAtTime(330,n+d);f2.type='lowpass';f2.frequency.value=1700;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+.12);g.gain.linearRampToValueAtTime(.0001,n+d);o.connect(f).connect(f2).connect(g).connect(out(p,sfx));o.start(n);w.start(n);o.stop(n+d);w.stop(n+d)},
  shout(){S.groan(-.2,1.5,1.9);S.groan(.2,1.5,1.35);S.groan(0,1.6,.8);nz(.3,1,'bandpass',1300,700,{q:4})},
  boom(p=0){nz(1,.9,'lowpass',2200,50,{pan:p});tn(1,.6,'sine',110,24);nz(.3,1.3,'bandpass',350,90,{pan:p})},
  plank(p){nz(.4,.1,'bandpass',900,320,{pan:p,q:2});tn(.25,.08,'square',190,80,{pan:p,lp:700})},
  nail(){tn(.2,.05,'square',900,600,{lp:2600});nz(.3,.05,'bandpass',1800,900)},
  hurt(){tn(.55,.2,'sine',130,48);nz(.4,.16,'lowpass',800,140)},
  pick(){tn(.22,.09,'square',660,660,{lp:2600});tn(.22,.16,'square',990,990,{t:.08,lp:2600})},
  card(){[523,659,784,1046].forEach((f,i)=>tn(.17,.22,'triangle',f,f,{t:i*.07}))},
  ui(){tn(.14,.06,'square',520,700,{lp:2200})},
  slurp(){nz(.6,.8,'bandpass',400,2800,{q:7});nz(.4,.6,'bandpass',900,300,{q:9,t:.25});tn(.35,.9,'sawtooth',80,480,{lp:1500})},
  wave(){tn(.4,1.1,'sawtooth',55,52,{lp:420,a:.05});tn(.3,1.1,'sawtooth',82,78,{lp:500,a:.05});nz(.3,1,'lowpass',600,60)},
  over(){[220,207,196,130].forEach((f,i)=>tn(.35,.7,'sawtooth',f,f*.98,{t:i*.32,lp:900}))},
  thunder(){nz(.5,2.6,'lowpass',420,45);nz(.3,.5,'lowpass',1300,200)},
  step(){nz(.05,.06,'lowpass',620,200)}
};
const BASS=[0,0,12,0,0,10,0,3,0,0,12,0,-2,0,3,5],ARP=[0,7,12,15,19,15,12,7],ROOT=[41.2,41.2,49,36.7];
function seq(){if(!A||A.state!=='running')return;const bpm=(96+inten*9)*(.55+.45*duck),st=60/bpm/4;if(next<A.currentTime-.3)next=A.currentTime+.05;
  while(next<A.currentTime+.16){const t=next-A.currentTime,s=step%16,bar=(step/16|0)%4,r=ROOT[bar],o={t:Math.max(0,t),dst:mus};
    if(inten>0){tn(.5,st*1.1,'sawtooth',r*Math.pow(2,BASS[s]/12),r*Math.pow(2,BASS[s]/12),{...o,lp:260+inten*170});if(s%4===0){tn(1,.16,'sine',140,40,o)}if(s%8===4)nz(.45,.14,'bandpass',1800,1000,o);if(inten>1&&s%2===0)nz(.12,.03,'highpass',8000,7000,o);if(inten>1){const f=r*8*Math.pow(2,ARP[(step*3)%8]/12);tn(.09,st*1.6,'square',f,f,{...o,lp:1400+inten*300,pan:s%2?.4:-.4})}}
    else{if(s===0)tn(.45,st*15,'sawtooth',r*2,r*2,{...o,a:.4,lp:300});if(s%4===2&&Math.random()<.7){const f=r*8*Math.pow(2,ARP[Math.random()*8|0]/12);tn(.09,1.1,'triangle',f,f,{...o,a:.02})}}
    next+=st;step++}}
