(()=>{const stary=(p,m)=>DUH.bol(p,m);
monstr('bol',{n:'Болотник',z:'українська казка',r:'захист',zh:'у трясовині',sl:'повільний на сухому',pa:'Русалка кличе у багно',ry:'впертий: довше стоїть',kol:'#a8ffb0',roz:ROZM.bol,cien:[42,13],kl:{I:24,W:24,A:40},rys:stary,czesti:[],
 krok:28,v:19,wys:34,hd:['Іде важко, спираючись на руки','За ним лишається багно'],
 ln:'Трясовина',rv:['калюжа з очеретом','чорне болото з корчами','затонулий палац'],vy:['жаб’яче військо','болотний газ'],misce:[[0,8,17],[0,9,17],[0,13,17]],
 sprity(){zrobBolo(1)},lok:bagnoB,aura:auraB,
 slid(x,y,d){POD.push(()=>{for(let i=0;i<d/3;i++){g.globalAlpha=.7;g.fillStyle='#1c1715';rk(x-d+i*3-20+hs(i,5)*30,y+(hs(i,6)-.5)*16,3+hs(i,7)*4,1.5)}g.globalAlpha=1})},
 czas:10,zdib(q,x0,y0){const x=x0-62,y=y0+6,gx=x0+62,uh=4;kam=lot([[0,x0,y0-18,4.2],[4,x0-6,y0-20,4.6],[10,x0+20,y0-14,4.4]],q);rysuj(()=>{const a=sm(uh,uh+1,q);if(a>0)AK('grz',gx,y,{sy:y-48,sk:.25+a*.9});const zA=q>1.6&&q<7;mon('bol',zA?'A':'I',x,y,{p:zA?(q-1.6)/5.6:undefined});auraB(x,y,2,1);ludy([[gx-30,y-8,0],[gx,y+10,1],[gx+30,y-4,2]],q,uh+.2,{po(X,Y,k,i,t){const z=mix(0,15,sm(.2,2,t));L.push({sy:Y,fn:()=>{g.save();g.beginPath();g.rect(X-40,Y-90,80,91);g.clip();rysS({s:SPR['lud'+k+'S'+Math.floor((T*2.4+i*.3)%1*4)],x:X,y:Y+z,o:{f:1,l:.3}});g.restore()}});if(t<2)krzyk(X,Y-32+z)}})});napis('Удар, і земля стає трясовиною','',R1(uh,9.6,q))}})})();
