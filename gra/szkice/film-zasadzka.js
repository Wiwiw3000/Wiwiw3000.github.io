const sm=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,N1=t=>Math.max(0,Math.min(1,t));
let G,H0,TR,drog=[];const st={};
const spl=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let k=0;k<40;k++){const t=k/40,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);let L=0;return o.map((p,i)=>{if(i)L+=Math.hypot(p[0]-o[i-1][0],p[1]-o[i-1][1]);return[...p,L]})};
const na=(S,d)=>{const L=S[S.length-1][2];d=Math.max(0,Math.min(L,d));let i=1;while(i<S.length-1&&S[i][2]<d)i++;const a=S[i-1],b=S[i],q=(d-a[2])/((b[2]-a[2])||1);return[mix(a[0],b[0],q),mix(a[1],b[1],q),b[0]-a[0]]};
const jazda=(t,a,b,L)=>{const u=N1((t-a)/(b-a)),r=.12;const f=x=>x<r?x*x/(2*r):x>1-r?1-r-(1-x)*(1-x)/(2*r):x-r/2;return L*f(u)/(1-r)};
window.setup=async()=>{await document.fonts.load('12px Piksel','Аі');
 const near=(typ,i,j)=>{let n,m=1e9;for(let a=0;a<44;a++)for(let b=0;b<44;b++){const d=(a-i)**2+(b-j)**2;if(d<m&&moznaPostawic(typ,a,b)){m=d;n=[a,b]}}return{typ,i:n[0],j:n[1],poz:2,zapas:0,bud:0}};
 S.budynki[0].poz=2;for(const q of[['kopalnia',13,17],['chata',14,25],['gaj',26,13],['sklad',21,27]])S.budynki.push(near(...q));
 G=srodek(S.budynki.find(b=>b.typ=='gaj'));const[x,y]=G;H0=[x+262,y+66];
 const kolo=[...Array(13).keys()].map(k=>{const q=Math.PI/2-k/12*TA;return[H0[0]+Math.cos(q)*64,H0[1]-30+Math.sin(q)*30]});kolo[12]=[...H0];
 TR=[spl([[x+140,y+34],[x+175,y+46],[x+215,y+44],[x+240,y+60],H0]),spl(kolo),spl([H0,[x+200,y+74],[x+130,y+42],[x+60,y+44],[x,y+16]])];
 for(let i=drzewa.length-1;i>=0;i--){const d=drzewa[i];let z=0;for(const T0 of TR)for(const p of T0){const dx=Math.abs(d.x-p[0]),dy=d.y-p[1];if(dx<15&&Math.abs(dy)<8)z=1;if(dx<20&&dy>0&&dy<42&&hs(i,3)<.62)z=1}
  if(d.x>H0[0]-55&&d.x<H0[0]+170&&d.y>H0[1]-9&&d.y<H0[1]+62)z=1;if(z)drzewa.splice(i,1)}
 cv.width=3200;cv.height=1800;return[graTest.info(),G,H0,TR.map(q=>q[q.length-1][2])]};
const AK=(n,x,y,o={})=>lista.push({s:SPR[n],x,y,sy:o.sy??y,o});
const CZ=[[-.5,3.6],[15.4,24.2],[25.8,33.6]],RYK=12;
function lesStan(t){for(let k=0;k<4;k++){if(k==3||t<CZ[k][0]){const T0=TR[Math.max(0,k-1)],p=T0[T0.length-1];return{x:p[0],y:p[1],stoi:1,k,od:k?CZ[k-1][1]:0}}const[a,b]=CZ[k];if(t<b){const d=jazda(t,a,b,TR[k][TR[k].length-1][2]),p=na(TR[k],d);return{x:p[0],y:p[1],f:p[2]<0,d,k}}}}
const ciemC=t=>t>=RYK?0:Math.max(0,Math.min(1,sm(4.5,6.6,t)+(t>4.5&&t<6.6?(Math.sin(t*31)>.55?.35:0):0))),ciemO=t=>ciemC(t)*(1-sm(11,11.25,t));
const LU=[0,1,2,3].map(k=>({k,dx:[36,60,84,108][k],dy:[8,20,-3,12][k],f:k*.27}));
let les;const plo=(x,y,k,sy)=>lista.push({plomien:k,x:Math.round(x),y:Math.round(y),sy,o:{}});
rysujLeszego=()=>{const t=window.CZAS;les=lesStan(t);let{x,y}=les;
 const z=Math.round(sm(33.8,35.4,t)*50);
 if(!les.stoi){const f=((Math.floor(les.d/DL*NL)%NL)+NL)%NL;AK('lesW'+f,x,y,{f:les.f?1:0})}
 else{const drz=les.k==1?sm(4.6,6.2,t):0,q=t-RYK,ry=les.k==1&&q>-.35&&q<2.2;let u=drz*5,dy=0,r=0;
  if(les.k==1&&q>-.35){const e=sm(-.35,-.05,q),w=sm(0,.18,q),k=sm(1.9,2.8,q);u=mix(mix(5,0,e),mix(0,6.6,w),w)*(1-k);dy=4*e*(1-w)-5*Math.sin(N1(q/.4)*3.14);r=q>0&&q<1.5?Math.sin(t*46)*1.2*(1-q/1.5):0}
  const br=Math.sin(t*2)*(drz&&q<-.35?0:1),U='lesU'+Math.round(u),c={sy:y,przyt:z?y:null},pat=les.k==1&&t<4.6?Math.round(sm(3.8,4.1,t)*4):r,CC=ciemC(t),CO=ciemO(t),l=q>0&&q<1.6?2.2:1;
  AK('lesLegs',x,y+z,c);AK(U,x+15+r,y-31+br+dy+z,c);AK(U,x-15+r,y-31+br+dy+z,{...c,f:1});AK('lesBody',x+r*.5,y-13+br*.6+dy+z,{...c,l:l*(1-CC)*(1-Math.min(1,z/40))});if(CC)AK('lesBodyC',x+r*.5,y-13+br*.6+dy+z,{...c,a:CC});AK('lesHead',x+pat,y-51+br*1.2+dy*1.3+z,{...c,l:l*(1-CO)*(CC>.5?2.4:1)});if(CO)AK('lesHeadC',x+pat,y-51+br*1.2+dy*1.3+z,{...c,a:CO})}
 if(t>4.4&&t<17)for(const c of LU){const K=c.k,ex=H0[0]+c.dx,ey=H0[1]+c.dy,v=19,kon=9.9+c.f*.6,dl=v*(kon-4.4),s=t-RYK-.12-c.f*.25;let n,X=ex,Y=ey,f=1,a=1;const per=15;
  if(t<kon){const d=v*(t-4.4);X=ex+dl-d;Y=ey+Math.sin((dl-d)/26+K)*3;n='W'+(Math.floor((d/per+c.f)*12)%12);a=N1((t-4.6)/1.6)}
  else if(s<0){n='I'+Math.floor(((t-kon)*.8+c.f)*8)%8}
  else if(s<.55){n='S'+Math.floor(s*14)%4;Y-=Math.sin(N1(s/.3)*3.14)*7;X+=s*6}
  else{const d=(s-.55)*62;X=ex+3+d;Y=ey+Math.sin(d/40+K)*4;f=0;n='R'+(Math.floor((d/(15/.42)+c.f)*10)%10);a=1-N1((d-95)/70)}
  if(a<=0)continue;const sp=SPR['lud'+K+n];AK('lud'+K+n,X,Y,{f,a,sy:ey});if(sp.fl&&a>.5)plo(X+(f?-sp.fl[0]:sp.fl[0]),Y+sp.fl[1],K,ey+.1);
  if(s>=0&&K!=1){const q=N1(s/.5),gx=ex-9-q*5,gy=ey-26*(1-q*q)+3;const g2=1-N1((s-2.2)/1);AK('zguba',gx,gy,{a:g2,sy:gy});if(g2>.4)plo(gx+5,gy-3,K,gy+.1)}}
};

window.klatka=t=>{window.CZAS=t;T=t+5;dzien=0;ludzie=[];stawiam=null;
 const zazn=sm(24.6,24.8,t)*(1-sm(26,26.6,t)),cel=sm(25.2,25.4,t)*(1-sm(32.4,33.2,t)),E=[G[0],G[1]+16];
 window.pod=g=>{if(zazn>0){g.globalAlpha=zazn;g.strokeStyle='#a8ffdc';g.lineWidth=1.5;g.beginPath();g.ellipse(H0[0],H0[1],27+Math.sin(t*6)*1.5,12,0,0,7);g.stroke();g.globalAlpha=1}
  const sl=sm(15.6,16.4,t)*(1-sm(24.4,25.2,t));if(sl>0){const L0=lesStan(t),d=L0.k==1&&!L0.stoi?L0.d:t>20?1e9:0;g.fillStyle='#86b05e';for(const T0=TR[1],q={d:6,i:0};q.d<Math.min(d-8,T0[T0.length-1][2]);q.d+=11,q.i++){const p=na(T0,q.d);g.globalAlpha=sl*.6;g.fillRect(Math.round(p[0])-3,Math.round(p[1])+(q.i%2?3:-2),5,2)}g.globalAlpha=1}};
 const txt=(g,s,x,y,c,z)=>{g.font=z+'px Piksel';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#070c13';for(const d of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1]])g.fillText(s,x+d[0]*z/8,y+d[1]*z/8);g.fillStyle=c;g.fillText(s,x,y)};
 window.nad=g=>{
  if(cel>0){g.globalAlpha=cel;g.strokeStyle='#4fd0a8';g.lineWidth=1.2;g.setLineDash([4,3]);g.lineDashOffset=-t*8;g.beginPath();g.ellipse(E[0],E[1],24,11,0,0,7);g.stroke();g.setLineDash([]);const y=Math.round(E[1]-16-Math.abs(Math.sin(t*4))*5);for(let i=0;i<6;i++){g.fillStyle='#070c13';g.fillRect(Math.round(E[0])-7+i,y+i*1-1,15-i*2,3)}for(let i=0;i<6;i++){g.fillStyle='#a8ffdc';g.fillRect(Math.round(E[0])-5+i,y+i,11-i*2,1)}g.globalAlpha=1}
  for(const[a,x,y]of[[24.6,H0[0],H0[1]-28],[25.2,E[0],E[1]]]){const q=(t-a)/.6;if(q>0&&q<1){g.globalAlpha=1-q;g.strokeStyle='#f4fff9';g.lineWidth=2;g.beginPath();g.arc(x,y,4+q*20,0,7);g.stroke();g.globalAlpha=1}}
  const r=t-RYK;if(r>0&&r<2.6){for(let k=0;k<3;k++){const q=r/.9-k*.22;if(q<=0||q>=1)continue;g.globalAlpha=(1-q)*.8;g.strokeStyle='#b8ff7a';g.lineWidth=2;g.setLineDash([7,5]);g.beginPath();g.ellipse(H0[0],H0[1]-6,q*120,q*58,0,0,7);g.stroke();g.setLineDash([])}
   for(let k=0;k<46;k++){const a=hs(k,1)*6.28,v=30+hs(k,2)*75,q=r/(1.2+hs(k,3)*1.2);if(q>=1)continue;const d=v*(1-Math.exp(-r*2.4));g.globalAlpha=1-q;g.fillStyle=['#4c7a45','#86b05e','#a07b48','#2e5636'][k%4];const w=1+(k%3>0);g.fillRect(Math.round(H0[0]+Math.cos(a)*d+Math.sin(t*5+k)*3),Math.round(H0[1]-34+Math.sin(a)*d*.6+r*r*16),w+1,w)}g.globalAlpha=1;
   for(const c of LU){const s=r-.12-c.f*.25;if(s>0&&s<1.1)txt(g,'!',H0[0]+c.dx+s*6,H0[1]+c.dy-42-Math.sin(N1(s/.3)*3.14)*7,'#ffd876',9);const q=(s-.5)/1.6;if(q>0&&q<1){const x=mix(H0[0]+c.dx+10,H0[0],q*q),y=mix(H0[1]+c.dy-28,H0[1]-26,q*q)-Math.sin(q*3.14)*22,i=SPR.iEmo;g.globalAlpha=Math.min(1,(1-q)*4);g.drawImage(i.noc,x-8,y-9);g.globalAlpha=1}}}
  if(t>3.7&&t<4.7){const q=t-3.7;g.globalAlpha=Math.min(1,(1-q)*3);txt(g,'?',H0[0]+4,H0[1]-98,'#a8ffdc',10);g.globalAlpha=1}
  if(r>=0&&r<.3){g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=(1-r/.3)*.4;const R=g.createRadialGradient(1300,900,50,1300,900,1300);R.addColorStop(0,'#b8ff7a');R.addColorStop(1,'#b8ff7a00');g.fillStyle=R;g.fillRect(0,0,3200,1800);g.restore()}
  const C=[[0,'Лісовик гуляє лісом'],[3.7,'Чує людей і затихає'],[6.8,'Світло згасло, він не рухається'],[RYK,'Різко лякає!'],[15.2,'І гуляє далі по колу'],[24.4,'Спокійно? Відправляєш його до гаю'],[33.7,'Лісовик удома']],c=C.filter(q=>q[0]<=t).pop(),f=Math.min(1,(t-c[0])*4+.1);
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=f;g.font='40px Piksel';const w=g.measureText(c[1]).width+80;g.fillStyle='#070c13';g.fillRect(1600-w/2,1640,w,92);g.fillStyle='#102230';g.fillRect(1600-w/2+6,1646,w-12,80);txt(g,c[1],1600,1690,'#f0eed4',40);g.restore();g.globalAlpha=1};
 const l=lesStan(t),c=sm(15.2,17.4,t),d=sm(24.3,25.6,t),e=sm(27.5,31.5,t),w=t-RYK,ud=w>0?Math.exp(-w*5):0,cz=sm(5,11.6,t)*(1-sm(RYK,RYK+.12,t));
 const s0=sm(1.5,4.4,t);let kx=mix(l.x+18,H0[0]+34,s0),ky=mix(l.y-30,H0[1]-26,s0),lz=Math.log(9.5)+cz*.24+ud*.1;
 kx=mix(kx,H0[0],c);ky=mix(ky,H0[1]-48,c);lz=mix(lz,Math.log(8.2),c);
 kx=mix(kx,(G[0]+H0[0])/2,d);ky=mix(ky,(G[1]+H0[1])/2-12,d);lz=mix(lz,Math.log(5.4),d);
 kx=mix(kx,G[0]+24,e);ky=mix(ky,G[1]-6,e);lz=mix(lz,Math.log(7.6),e);
 kam.x=kx+Math.sin(t*71)*ud*3;kam.y=ky+Math.cos(t*63)*ud*3;kam.z=Math.exp(lz);rysuj()};
