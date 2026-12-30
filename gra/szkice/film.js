const sm=HE,mix=(a,b,t)=>a+(b-a)*t,N1=t=>Math.max(0,Math.min(1,t));let G,DR;
rysujBudynek=()=>{};rysujDomowika=()=>{};
window.setup=async()=>{await document.fonts.load('12px Piksel','Аі');S.budynki=[{typ:'oltarz',i:20,j:20,poz:1,zapas:0,bud:0},{typ:'gaj',i:-90,j:-90,poz:1,zapas:0,bud:0}];G=srodek(S.budynki[0]);
 for(let i=drzewa.length-1;i>=0;i--)if(Math.hypot(drzewa[i].x-G[0],(drzewa[i].y-G[1])*2)<290)drzewa.splice(i,1);
 for(let k=0;k<330;k++){const a=hs(k,201)*TA,r=95+hs(k,202)*330,x=G[0]+Math.cos(a)*r,y=G[1]+Math.sin(a)*r*.55-8,dx=x-G[0],dy=y-G[1];const pas=dy>8&&dy<112&&dx>-30&&dx<235;if(pas||(dy>0&&Math.abs(dx)<80&&dy<62)||(dy<=0&&dy>-26&&Math.abs(dx)<82))continue;if(drzewa.some(d=>Math.hypot(d.x-x,(d.y-y)*1.8)<21))continue;const[i,j]=odIzo(x,y);drzewa.push({n:hs(k,203)<.22?'dead':'fir'+(k%4),x,y,i,j,f:k%2})}
 for(const[dx,dy]of[[128,14],[196,18],[70,112],[150,118],[-20,96]])drzewa.push({n:'fir'+(Math.abs(dx)%4),x:G[0]+dx,y:G[1]+dy,i:0,j:0,f:0});
 ozdoby.length=0;for(const[n,dx,dy]of[['mushrooms',88,26],['mushrooms',-52,36],['stone',62,58],['stone',-20,46],['skull',84,44],['mushrooms',150,70],['stone',176,40]])ozdoby.push({n,x:G[0]+dx,y:G[1]+dy,i:0,j:0});
 zrobJaskinie();cv.width=3200;cv.height=1800;return[graTest.info(),G]};
const AK=(n,x,y,o={})=>lista.push({s:SPR[n],x,y,sy:o.sy??y,o});
const WE=9.4,DOT=17.2;
rysujLeszego=()=>{const t=window.CZAS,X=G[0],Y=G[1]+8;AK('ruina',X,Y,{sy:G[1]+4});
 const pk=[5.9,6.25,6.6];pk.forEach((s,k)=>{const q=Math.max(0,t-s),v=[[X+23+k*3,Y+2-[0,9,17][k]]][0];if(q<.6){AK('deska'+k,v[0]+Math.sin(N1(q/.1)*3.1)*2+q*[24,34,18][k],v[1]+q*q*[46,86,120][k]-q*14,{sy:G[1]+20+k})}else AK('deska'+k,v[0]+[14,20,11][k],v[1]+[8,22,34][k],{sy:G[1]+5})});
 let hx,hy,n,a=1;const P0=[X+214,G[1]+84],P1=[X+80,G[1]+42],P2=[X+28,G[1]+13],L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]);
 if(t<4.7){const q=N1(t/4.7),u=q>.9?1-(1-q)**2/.19:q*(1/.95)*.999,w=Math.min(1,u);hx=mix(P0[0],P1[0],w);hy=mix(P0[1],P1[1],w)+Math.sin(w*7)*2;n='W'+Math.floor(((w*L/16.7)%1)*12)}
 else if(t<7.1){hx=P1[0];hy=P1[1];const q=sm(4.8,5.3,t);n='L'+Math.round(q*4)}
 else{const q=N1((t-7.1)/2.1);hx=mix(P1[0],P2[0],q);hy=mix(P1[1],P2[1],q);n='W'+Math.floor(((q*60/16.7)%1)*12);a=1-sm(8.8,9.2,t)}
 if(a>0)AK('ucz'+n,hx,hy,{f:1,a,sy:Math.max(hy,G[1]+24)});
 if(t>6.2)for(let k=0;k<9;k++){const q=(t-6.2-k*.07)/(1.8+hs(k,4)*.6);if(q>0&&q<1)AK('kazan'+(Math.floor(t*16+k)%2),X+26+q*(60+hs(k,1)*190)*(k%3?1:-.7),Y-16-q*(50+hs(k,2)*70)+Math.sin(q*12+k)*7,{sy:G[1]+60,a:Math.min(1,(1-q)*4)})}};
const txt=(g,s,x,y,c,z)=>{g.font=z+'px Piksel';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#070c13';for(const d of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1]])g.fillText(s,x+d[0]*z/8,y+d[1]*z/8);g.fillStyle=c;g.fillText(s,x,y)};
const HX=CX-32;
function jask(t){
 const pek=sm(DOT+.3,DOT+2,t),B=DOT+2.6,bud=sm(B,B+.35,t),sen=sm(B+6.6,B+9.4,t),fala=t<DOT+1.4?0:(t-DOT-1.4)*.75;
 const f=(t*(t>B+7?.42:.78))%1,puls=(Math.exp(-((f-.12)**2)/.004)+.65*Math.exp(-((f-.32)**2)/.004))*(t>B?1:0);
 const przed=t>DOT+1.2&&t<B?Math.max(0,Math.sin((t-DOT-1.2)*9))*.16:0;
 let moc=mix(przed,1,bud)*mix(1,.3,sen);let hero;const x0=44,L=HX-x0;
 if(t<15.4){const q=N1((t-WE-.5)/(14.9-WE)),w=q<.94?q*1.03:Math.min(1,.9682+(q-.94)*.53);hero={n:'uczW'+Math.floor(((w*L/16.7)%1)*12),x:x0+w*L,y:CY+7};if(q>=1)hero.n='uczI'+Math.floor(t*6%8)}
 else if(t<16)hero={n:'uczI'+Math.floor(t*6%8),x:HX,y:CY+7};
 else if(t<B)hero={n:'uczT'+Math.round(sm(16,DOT,t)*5),x:HX+Math.round(sm(16,DOT,t)*3),y:CY+7};
 else{const q=sm(B,B+.5,t),p=t-B;hero=p<2.4?{n:'uczS'+Math.floor(t*9%2),x:HX+3-q*38,y:CY+7}:{n:'uczI'+Math.floor(t*6%8),x:HX-35,y:CY+7}}
 const dr=t>B-.5&&t<B+.5?1.6:0,z=mix(mix(8,11,sm(15.2,DOT+.6,t)),8,sm(B-.1,B+.7,t))+sm(B+7,B+10.5,t)*1.2;
 return{t,moc,pek,fala,puls,hero,rozlot:mix(N1((t-B)/.9),.86,sen*0),drz:t>DOT+1.2&&t<B?.7:0,iskra:t>DOT&&t<DOT+1.3?Math.sin(N1((t-DOT)/1.3)*3.14):0,dot:[HX+3+SPR.uczT5.reka[0]+2,CY+7+SPR.uczT5.reka[1]],blysk:t>B?Math.max(0,1-(t-B)/.5)*.42:0,fale:[B,B+.35,B+1.28,B+2.56,B+3.84,B+5.12],zoom:z,kx:mix(mix(200,CX-14,sm(15.2,DOT+.6,t)),208,sm(B-.1,B+.7,t))+Math.sin(t*70)*dr,ky:mix(mix(112,CY-40,sm(15.2,DOT+.6,t)),112,sm(B-.1,B+.7,t))+Math.cos(t*61)*dr}}
window.klatka=(t,wariant)=>{window.CZAS=t;T=t+5;dzien=0;ludzie=[];stawiam=null;window.pod=null;
 if(t<WE){window.nad=g=>{const q=t-5.9;if(q>0&&q<2.4)for(let k=0;k<40;k++){const s=[0,.35,.7][k%3],r=q-s;if(r<=0||r>1.3)continue;const a=hs(k,1)*TA,v=8+hs(k,2)*26,e=1-Math.exp(-r*3);g.globalAlpha=(1-r/1.3)*.7;g.fillStyle=['#65563f','#8b946e','#4d4031'][k%3];const w=1+k%3;g.fillRect(Math.round(G[0]+34+Math.cos(a)*v*e),Math.round(G[1]+8+Math.sin(a)*v*.5*e-r*7),w,w)}g.globalAlpha=1};
  const q=sm(3.6,5.6,t);kam.x=mix(mix(G[0]+150,G[0]+66,sm(0,4.6,t)),G[0]+32,q);kam.y=mix(G[1]+20,G[1]-10,q);kam.z=mix(7,8.6,q)+sm(7.4,9.4,t)*2.4;rysuj()}
 else rysujJaskinie(g,{...jask(t),...(wariant||{})});
 const cz=Math.max(sm(8.7,WE,t)*(t<WE?1:0),t>=WE?1-sm(WE,WE+.8,t):0,1-sm(0,.5,t));g.setTransform(1,0,0,1,0,0);if(cz>0){g.globalAlpha=cz;g.fillStyle='#05080c';g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1}
 if(window.beznap||wariant)return;
 const C=[[0,'Старий ліс. Герой щось шукає'],[4.7,'Завалена шахта'],[WE,'На самому дні'],[13.6,'Тут спить головний кристал'],[DOT,'Один дотик'],[DOT+2.6,'Кристал прокидається!'],[DOT+9.4,'Він слабкий і чекає на емоції']],c=C.filter(q=>q[0]<=t).pop();g.globalAlpha=Math.min(1,(t-c[0])*4+.1)*(1-cz);g.font='40px Piksel';const w=g.measureText(c[1]).width+80;g.fillStyle='#070c13';g.fillRect(1600-w/2,1640,w,92);g.fillStyle='#102230';g.fillRect(1600-w/2+6,1646,w-12,80);txt(g,c[1],1600,1690,'#f0eed4',40);g.globalAlpha=1};
const kl0=klatka;
window.arkusz=()=>{const c=plotno(3200,1800),k=c.getContext('2d');k.imageSmoothingEnabled=false;const V=[['1. Рунна',{runy:1.8,zyly:.15,mgla:0,promienie:0,iskry:.6}],['2. Туманна',{runy:.1,zyly:0,mgla:2.6,iskry:1.4,promienie:0}],['3. Грозова',{runy:.1,zyly:1.2,mgla:0,promienie:0,iskry:.2,blysk:1}]];V.forEach(([n,a],i)=>{const t=23.4+i*.03;kl0(t,{aura:a,moc:.62,puls:.3,fale:i==0?[t-.45,t-.8]:[],zoom:8,hero:null,lat:0});k.drawImage(JP,CX-66,0,133,225,i*1067+(i?4:0),0,1064,1800);txt(k,n,i*1067+532,1690,'#f0eed4',56)});g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0)};
