// DUR=23.6
begin();const Pi=Math.PI;
at(0,()=>{hitS(1);place(0,5.4,Pi,0);R.st.ref=26;refMin=14;gun('shotgun',2);for(const[k,x,z]of[['a',-.9,11.3],['b',.9,11.2],['burg',0,10.4]]){const e=sp(k,x,z,130,1);e.machine=true;e.cd=.1}look(Pi,0,.3)});
at(1.7,()=>auto(true,{part:.7}));at(3.0,()=>{R.st.ref=14;R.st.wave=4});
cap(0,2.95,590,56,'SE LO <span class="c">SLURP</span><br>FINISCE,<br><span class="bx bxr">HAI PERSO</span>');
at(3.05,()=>{auto(false);R.kegSpawn(100,[-1.8,18.2]);R.st.keg.t=R.st.keg.T=8.6;path([[2.6,5.65],[6.3,5.65],[6.9,8.3],[9.8,9.1],[13,9.2],[13.2,16.6],[11.6,18.2],[-1.6,18.3]]);[['run',14.6,21],['a',6,24],['b',-3.6,24]].forEach(a=>sp(...a,200))});
cap(3.1,5.2,590,58,'BOTTE DI REFILL!<br><span class="y">+100%</span>');cap(5.3,7.2,590,74,'CORRI 🏃');
cap(7.25,9.8,590,54,'STA PER<br><span class="r">SPARIRE</span>');
const wait=()=>{if(R.st.keg){at(__V.now()+.05,wait);return}window.__got=__V.now();refMin=0;clr();[['a',-4.4,21.5],['b',-3,23.4],['run',.2,24],['c',-1.6,24.2],['fat',-4.8,23.6],['run',-3.8,24.4],['burg',-2,22.8]].forEach(a=>sp(...a,420));gun('tesla',2);look(Pi+.2,0,.22)};
at(8.2,wait);cap(9.92,11.05,590,62,'<span class="g">SALVO.</span><br>SLURP AL 100%');
at(10.6,()=>auto(true,{part:.7,k:.25}));cap(11.1,13.2,590,54,'E ADESSO<br>ARRIVANO <span class="r">TUTTI</span>');
at(13.3,()=>{whoosh();flash(.7);clr();place(0,-19.2,Pi,.03);R.st.wave=5;gun('pizza',6);const e=sp('boss',0,-9.5,17000,1);R.st.boss=e;e.shout=30;[['run',-2.6,-8],['run',2.6,-8.4],['a',-1.4,-7.4],['b',1.6,-7],['c',0,-6.4],['fat',-2.8,-10.4],['burg',2.7,-11]].forEach(a=>sp(...a,420));look(Pi,.1,.3)});
at(14.4,()=>auto(true,{part:.6}));
cap(13.4,15.6,590,60,'ONDATA 5<br><span class="bx bxr">IL DIRETTORE</span>');cap(15.7,18.4,590,58,'QUANTO<br>RESISTI?');
at(16.9,()=>{gun('mini',5)});
finale(18.6,'CHI MUORE<br>PRIMA?','TAGGA L’AMICO CHE<br>NON SUPERA L’ONDATA 1 💀',CTA3);
window.__info=()=>({presa_botte:window.__got,ref:R.st.ref,monete:R.st.coins});
