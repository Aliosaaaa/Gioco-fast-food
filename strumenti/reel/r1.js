// DUR=21
begin();const Pi=Math.PI;
at(0,()=>{place(0,-18,Pi)});
at(2.35,()=>{flash(1);hitS(1);whoosh(.5);clr();place(0,-16.8,Pi,.04);gun('shotgun',2);R.st.score=0;[['a',-1.4,-9],['b',.9,-9.6],['run',2.3,-7],['c',-2.6,-7.2],['burg',0,-6.5],['fat',2.6,-9.8],['a',-.4,-7.6]].forEach(a=>sp(...a,60));auto(false)});
at(3.1,()=>auto(true,{part:.8}));
cap(2.45,4.9,590,72,'QUESTO È<br><span class="bx">ADESSO</span>');
at(5,()=>{whoosh();flash(.6);clr();place(-1.2,23.8,0);gun('smg',5);const b=R.world().barrels[6];[['a',-3,17.2],['b',-1.4,18.4],['c',-2.6,19],['run',-.6,17.4],['fat',-3.6,18.2],['a',-1.8,16.6],['b',-.2,19.2]].forEach(a=>sp(...a,150,.7));auto(true,{part:.2,k:.3})});
at(6.6,()=>{const b=R.world().barrels[6];R.explode(b.x,.6,b.z,4.6,900);R.world().setBarrel(b,false)});
cap(5.1,7.7,590,60,'L’HO RIFATTO<br>CON <span class="c">L’INTELLIGENZA<br>ARTIFICIALE</span>');
at(7.8,()=>{whoosh();flash(.6);clr();place(0,-15.6,Pi,.06);R.G;gun('mini',5);const e=sp('boss',0,-7.5,5200,1.5);R.st.boss=e;e.shout=.3;[['run',-2.4,-6],['run',2.6,-6.4],['a',-1.6,-5],['b',1.5,-4.8]].forEach(a=>sp(...a,90));look(Pi,.1,.3)});
at(8.9,()=>auto(true,{part:.7}));
cap(7.9,10.7,590,58,'MOSTRI CHE<br>VOGLIONO IL <span class="r">REFILL</span>');
at(10.8,()=>{whoosh();flash(.6);R.st.boss=null;clr();place(0,2.6,Pi);gun('flame',2);[['a',-1.4,7],['b',.8,7.6],['c',0,9],['run',1.8,8.6],['fat',-1.9,9.4],['burg',.2,10.6],['a',-.8,8.2]].forEach(a=>sp(...a,260,.9));auto(true,{part:.2,max:12})});
cap(10.9,13.1,590,66,'<span class="y">12 ARMI</span><br>ASSURDE');
at(13.2,()=>{whoosh();flash(.6);clr();place(0,-3.4,0,-.02);gun('hole',5);[['a',-2.4,-9.5],['b',2.3,-10],['c',-1,-11.5],['run',1.2,-8.8],['fat',-3,-12],['a',3,-12.2],['b',.3,-13],['c',-2,-8.6],['run',2.2,-13.4]].forEach(a=>sp(...a,220,.8));look(0,-.015,.4)});
at(13.7,()=>{R.st.cool=0;R.fire()});
cap(13.3,16.7,590,62,'…PURE UN<br><span style="color:#d58bff">BUCO NERO</span>');
at(17.6,()=>{clr();place(0,-16.8,Pi,.04);gun('pistol',0);[['a',-1,-11],['b',1,-11.6],['burg',0,-9]].forEach(a=>sp(...a,9999,.5))});
finale(17.3,'TU QUANTI<br>PUNTI FAI?','SCRIVI IL TUO RECORD<br>NEI COMMENTI 👇',CTA3);
