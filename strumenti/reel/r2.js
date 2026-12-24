// DUR=25
begin();const Pi=Math.PI,L=[['pistol','PISTOLA'],['shotgun','DOPPIETTA'],['magnum','MAGNUM DEL CASSIERE'],['smg','MITRA LATTINA'],['sniper','CANNUCCIA D’ACCIAIO'],['flame','PIASTRA ROVENTE'],['pizza','LANCIA PIZZE'],['gran','SPARA GRANITA'],['cannon','CANNONE SLURP'],['mini','FRULLATORE'],['tesla','RAGGIO GAZZOSA'],['hole','BUCO NERO COLA']];
const P0=[[0,-3.6,0,-1],[-1.6,24,0,-1],[0,2.4,Pi,1]];let t=0;
L.forEach(([k,n],i)=>{const d=i===0?1.8:i===11?3.7:1.52,a=t,[px,pz,y,s]=i===11?P0[0]:P0[(i+ (i>5?1:0))%3];
 at(a,()=>{if(i){whoosh(.28);flash(.5)}hitS(.45);clr();place(px,pz,y,0);gun(k,k==='smg'||k==='mini'||k==='pistol'?5:k==='pizza'||k==='cannon'?6:3);const far=k==='flame'||k==='gran'?3.4:k==='shotgun'?3.6:k==='hole'?7.5:5;const T=['a','run','b','fat','c','burg','a','b','c'];const n=k==='hole'?9:7;for(let j=0;j<n;j++){const x=px+(k==='sniper'?((j%2)-.5)*.5:((j%3)-1)*1.25+(j>2?.35:0)),z=pz+s*(far+(k==='sniper'?j*.95:(j/3|0)*1.25));sp(k==='sniper'?'abcabca'[j]:T[j],x,z,k==='gran'?120:k==='flame'?170:k==='hole'?240:k==='cannon'?200:k==='tesla'?150:k==='pizza'?170:110,k==='hole'?.5:1.05)}
  if(k==='hole')look(y,-.015,.4);else auto(true,{part:k==='sniper'||k==='shotgun'||k==='magnum'||k==='pistol'?.9:.2,k:.34})});
 if(k==='hole')at(a+.35,()=>{R.st.cool=0;R.fire()});
 cap(a+(i?.02:0),a+d,i?560:650,i?104:60,`<span class="y">${i+1}</span>`,{z:.9});cap(a+(i?.08:0),a+d,i?668:716,n.length>16?38:n.length>12?44:52,`<span class="bx">${n}</span>`);t+=d});
cap(0,1.75,505,64,'12 ARMI.<br><span class="r">QUALE SCEGLI?</span>');
const F=t;at(F+.3,()=>{clr();place(0,-16.8,Pi,.04);[['a',-1,-11],['b',1,-11.6],['burg',0,-9]].forEach(a=>sp(...a,9999,.5))});
finale(F,'QUALE USI<br>PER PRIMA?','SCRIVI IL NUMERO<br>NEI COMMENTI 👇',CTA3);
