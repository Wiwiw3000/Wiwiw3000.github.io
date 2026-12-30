const sm=HE,mix=mix2,N1=t=>Math.max(0,Math.min(1,t));let UST,WID=null;
rysujBudynek=()=>{};rysujDomowika=()=>{};
const TYP=['olt','kop','kult','skl','zak'],NAZ={olt:['Вівтар',['коло каміння','кам\'яна плита','коло з рунами','уламок у повітрі','печать відкрита']],kop:['Шахта',['камінь','перші кристали','підйомник','руїни й бури','лава']],kult:['Дім культистів',['намет','землянка','дерев\'яний дім','довгий дім','храм']],skl:['Склад',['навіс','комора','комора з підвалом','кам\'яний склад','сховище']],zak:['Дім заложників',['','','яма','кам\'яні камери','підземелля']]};
const CZ={olt:[0,1,1],kop:[7,1,1],kult:[14,1,1],skl:[21,1,1],zak:[28,3,1]},KRO=1.25,LUD=[2,4,6,9,12];
rysujSprite=d=>{const{s,x,y,o}=d;if(!s)return;let h=s.h;if(o.przyt!=null)h=Math.min(h,Math.round(o.przyt-(y-s.ay))+3);if(h<=0)return;const A=o.a??1,px0=-s.ax;g.save();if(o.od!=null||o.po!=null){g.beginPath();if(o.od!=null)g.rect(x-200,o.od,400,400);else g.rect(x-200,o.po-400,400,400);g.clip()}g.translate(x,y);if(o.f)g.scale(-1,1);g.globalAlpha=A;g.drawImage(s.noc,0,0,s.w,h,px0,-s.ay,s.w,h);g.restore();const m=(o.l??1)*A*(o.od!=null||o.po!=null?.5:1);if(m>0)for(const q of s.lt)swiatla.push([x+(o.f?-q[0]:q[0]),y+q[1],q[2],q[3],q[4]*m,q[5]])};
const AK=(n,x,y,o={})=>lista.push({s:SPR[n],x,y,sy:o.sy??y,o});
const chod=(z,X,Y,rx,ry,f,v,o={})=>{const w=v/(rx*.78),a=T*w+f,x=X+Math.cos(a)*rx,y=Y+Math.sin(a)*ry,d=(T*w+f)*rx*.78;AK('kul'+z+((Math.floor(d/13.3*10)%10)+10)%10,x,y,{f:Math.sin(a)*w>0?1:0,a:o.a})};
const praca=(X,Y,f,fl)=>{const i=((T*1.15+f)%1);AK('kulM'+Math.floor(i*10),X,Y,{f:fl});if(i<.12)for(let k=0;k<4;k++)ISK.push([X+(fl?-15:15)+(hs(k,Math.floor(T+f))-.5)*9*(1+i*8),Y-3-hs(k,3)*8*i*8,'#ffd876'])};
const stoi=(z,X,Y,f,fl)=>AK('kul'+z+Math.floor((T*.8+f)%1*8),X,Y,{f:fl});
let ISK=[];
function poz(typ,l,X,Y,o={}){const cz=o.od!=null||o.po!=null,e=o.od!=null?{od:o.od}:o.po!=null?{po:o.po}:{},B=(n,x,y,q={})=>AK(n,X+x,Y+y,{...q,...e});const sy=Y+6;
 if(typ=='olt'){
  B(['olt1','olt2','altar','altar','olt5'][l-1],0,l==3||l==4?-2:0,{sy:Y-34});
  const M=[[],[[0,-46,-10],[1,46,-10]],[[0,-56,-10],[1,56,-10],[2,-30,-27],[2,30,-27],[1,0,-35]],[[0,-64,2],[1,64,2],[0,-44,-20],[1,44,-20],[2,-17,-33],[2,17,-33]],[[4,-84,4],[4,84,4],[4,-52,-28],[4,52,-28]]][l-1];
  M.forEach(([k,x,y],i)=>B('mono'+k,x,y-(l==4?Math.round(5+Math.sin(T*1.6+i)*2.5):l==5?Math.round(4+Math.sin(T*1.3+i)*2):0),{sy:Y+y-2}));
  const ky=[-7,-6,-16,-28,-36][l-1]+Math.sin(T*1.8)*[.6,1.5,2.5,3.5,4.5][l-1];B(['shard','ulam2','crystal','crystal','crystal'][l-1],0,ky,{sy,l:.6+l*.14});
  for(let k=0;k<[0,0,3,6,9][l-1];k++){const a=T*(1.1+l*.1)+k*TA/[1,1,3,6,9][l-1];B('shard',Math.cos(a)*(17+l*3),ky-16+Math.sin(a)*(6+l),{sy:sy+Math.sin(a)*3})}
  if(l==4)for(let k=0;k<5;k++){const a=-T*.5+k*TA/5;B('sk'+(4+k),Math.cos(a)*50,-34+Math.sin(a)*17+Math.sin(T+k)*3,{sy:Y+Math.sin(a)*20})}
  const S=[[],[[-30,14],[30,14]],[[-46,10],[46,10],[-26,22],[26,22]],[[-48,8],[48,8],[-32,20],[32,20],[-10,27],[10,27]],[[-54,18],[54,18],[-36,29],[36,29],[-13,36],[13,36]]][l-1];S.forEach(([x,y],k)=>{B('candle',x,y);if(!cz)plomien(X+x,Y+y-9,k)});
  if(!cz){[[-74,34,0],[74,36,1],[-36,54,0],[38,55,1]].slice(0,[0,1,2,3,4][l-1]).forEach(([x,y,f],k)=>stoi('K',X+x*(l==5?1.2:1),Y+y+(l==5?8:0),k*.23,f))}
 }
 if(typ=='kop'){B('kop'+l,0,0,{sy:Y+8});if(!cz){
  if(l==1){praca(X+48,Y+30,0,0)}else{praca(X+(l>4?-62:-52),Y+32,.2,1);if(l>2)praca(X-22,Y+34,.6,1);
   const q=(T*.23)%1,z=q<.42?q/.42:q<.5?1:q<.92?1-(q-.5)/.42:0,u=z*z*(3-2*z);if(l<5)AK('wagon'+[1,2,2,3][l-1],X+30+u*44,Y+4+u*22+(z>0&&z<1?Math.round(Math.sin(T*22)*.5):0),{a:N1(u*6+.1),sy:Y+12+u*22});if(l>3){chod('N',X+20,Y+48,46,8,1,17)}}
  if(l==3){AK('kolo'+Math.floor(T*14%6),X-19,Y-112,{sy:Y+9});const w=(Math.sin(T*.9)+1)/2;RZ.push([X-19,Y-102,Y-86+w*36])}
  if(l==4){for(const[x,y]of[[-92,30],[104,18]]){const r=Math.sin(T*47)*.7;AK('wiert'+Math.floor(T*16%4),X+x+r,Y+y);for(let k=0;k<6;k++){const p=(T*1.6+k/6)%1;ISK.push([X+x+(hs(k,4)-.5)*34*p,Y+y-3-Math.sin(p*3.1)*12*hs(k,5),k%2?'#8aa69c':'#a8ffdc'])}}}
  if(l==5){for(let k=0;k<16;k++){const p=(T*(.25+hs(k,1)*.2)+hs(k,2))%1;ISK.push([X+(hs(k,3)-.5)*130+Math.sin(T*2+k)*5,Y-10-p*100,p<.6?'#ffa63c':'#cf6a1e'])}for(const x of[-88,90])plomien(X+x,Y-46,x)}}}
 if(typ=='kult'){B('kult'+l,0,0,{sy:Y+(l>3?14:8)});if(!cz){const n=LUD[l-1];
  if(l==1){lista.push({dym:1,x:X+2,y:Y+18,sy:Y+30,o:{}});ognisko(X+2,Y+30);stoi('I',X-18,Y+34,0,0);stoi('I',X+24,Y+36,.4,1)}
  else{if(l==2)lista.push({dym:1,x:X+22,y:Y-46,sy:Y+9,o:{}});if(l==3)lista.push({dym:1,x:X+20,y:Y-52,sy:Y+9,o:{}});if(l==4)for(const x of[8,38])lista.push({dym:1,x:X+x,y:Y-64-x*.5,sy:Y+15,o:{}});
   const R=l>3?84:62;for(let k=0;k<n;k++){const c=k%4;if(c==0)chod('W',X-4,Y+(l>3?44:34),R+k*2,10+k,k*1.9,15+k%3*3);else if(c==1)chod('N',X,Y+(l>3?50:40),R*.8,8+k,k*2.3+1,-15);else if(c==2)stoi(l==5?'K':'I',X-R*.95+k*R*.17,Y+(l>3?36:30)+(k*7)%22,k*.3,0);else stoi('I',X-R*.95+k*R*.17,Y+(l>3?36:30)+(k*7)%22,k*.3,1)}
   if(l==5)for(const x of[-66,34]){AK('mono2',X+x,Y+46,{});plomien(X+x,Y+4,x);swiatla.push([X+x,Y+2,40,hx('#ff8a2a'),.9,1])}}}}
 if(typ=='skl'){B('skl'+l,0,0,{sy:Y+(l==5?16:8)});if(!cz)for(let k=0;k<[1,1,2,3,3][l-1];k++)chod(k%2?'W':'N',X+8,Y+(l>3?48:38)+k*3,56+k*9,8+k*2,k*2.2,(k%2?-1:1)*16)}
 if(typ=='zak'){B('zak'+l,0,0,{sy:Y+(l==3?-10:8)});if(!cz){chod('W',X,Y+(l==4?46:40),58,7,0,13);if(l>3)stoi('I',X+(l==4?-44:-60),Y+(l==4?24:34),.3,0);if(l==5)for(const x of[-34,34])plomien(X+x,Y-41,x);
  for(let k=0;k<[0,0,2,3,6][l-1];k++){const p=(T*.17+k/[1,1,2,3,6][l-1])%1;EMO.push([X+Math.sin(p*9+k*2)*8+(k%3-1)*16*(l==4?1.3:.7),Y-14-p*74,Math.sin(p*3.14)])}}}
}
let RZ=[],EMO=[];const ognisko=(x,y)=>{for(let k=-1;k<2;k++)plomien(x+k*2,y-1-(k?0:3),k*3);swiatla.push([x,y-4,56,hx('#ff8a2a'),1,.8])};
const stan=(typ,t)=>{if(WID)return WID.typ==typ?[WID.l,null]:null;const[s,l0]=CZ[typ],p=(t-s-1.3)/KRO;if(p<0)return typ=='zak'&&t<s+.1?null:[l0,typ=='zak'?null:null];const l=l0+1+Math.floor(p);if(l>5)return[5,null];const q=(p%1)*KRO/.55;return[l,q<1?q:null]};
window.setup=async()=>{await document.fonts.load('12px Piksel','Аі');await document.fonts.load('12px Piksel','A1');S.budynki=[{typ:'oltarz',i:-90,j:-90,poz:1,zapas:0,bud:0},{typ:'gaj',i:-80,j:-90,poz:1,zapas:0,bud:0}];
 UST={olt:[800,452],kop:[596,404],kult:[1008,398],skl:[668,566],zak:[944,560]};for(let i=drzewa.length-1;i>=0;i--){const d=drzewa[i];if(Object.values(UST).some(u=>Math.abs(d.x-u[0])<118&&d.y-u[1]>-40&&d.y-u[1]<92))drzewa.splice(i,1)}
 for(let i=ozdoby.length-1;i>=0;i--)if(Object.values(UST).some(u=>Math.abs(ozdoby[i].x-u[0])<105&&ozdoby[i].y-u[1]>-60&&ozdoby[i].y-u[1]<58))ozdoby.splice(i,1);
 zrobJaskinie();for(let k=0;k<10;k++)upiecz(SPR["sk"+k]);cv.width=3200;cv.height=1800;return[graTest.info()]};
rysujLeszego=()=>{const t=window.CZAS;ISK=[];RZ=[];EMO=[];for(const k of TYP){const s=stan(k,t);if(!s)continue;const[X,Y]=UST[k],[l,q]=s;if(q!=null){const od=mix(Y+46,Y-150,q*q*(3-2*q));poz(k,l-1,X,Y,{po:od});poz(k,l,X,Y,{od})}else poz(k,l,X,Y)}};
const txt=(g,s,x,y,c,z)=>{g.font=z+'px Piksel';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#070c13';for(const d of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1]])g.fillText(s,x+d[0]*z/8,y+d[1]*z/8);g.fillStyle=c;g.fillText(s,x,y)};
const rk=(x,y,w,h=w)=>g.fillRect(Math.round(x),Math.round(y),w,h);
window.pod=g=>{const t=window.CZAS;for(const k of TYP){const s=stan(k,t);if(!s)continue;const[X,Y]=UST[k],l=s[0];g.fillStyle='#04080c88';g.beginPath();g.ellipse(X+2,Y+6,[58,78,46+l*7,44+l*6,58][TYP.indexOf(k)],[28,34,22+l*4,22+l*3,28][TYP.indexOf(k)],0,0,7);g.fill();
  if(k=='olt'&&l>2){const kol=['#239082','#4fd0a8','#a8ffdc'];for(let r=0;r<l-1;r++){const R=[70,86,102,118][r],n=[60,24,90,30][r];for(let i=0;i<n;i++){const a=i/n*TA+T*(r%2?-.18:.12);const x=X+Math.cos(a)*R,y=Y+6+Math.sin(a)*R*.46,w=.5+.5*Math.sin(T*2.2+a*3+r);g.fillStyle=kol[Math.min(2,Math.floor(w*3))];if(n<40){rk(x,y-3,1,5);rk(x+1,y-2+(i%3),2,1);if(i%2)rk(x-2,y+(i%3)-1,2,1)}else rk(x,y,2,1)}}}}};
window.nad=g=>{const t=window.CZAS;for(const[x,y0,y1]of RZ){g.fillStyle='#b5ac92';rk(x,y0,1,y1-y0);g.fillStyle='#2b231d';rk(x-5,y1,11,8);g.fillStyle='#765230';rk(x-4,y1+1,9,6);g.fillStyle='#4fc4ea';rk(x-3,y1-1,3,3);rk(x+1,y1-2,2,3)}
 for(const[x,y,c]of ISK){g.fillStyle=c;rk(x,y,1)}for(const[x,y,a]of EMO){g.globalAlpha=a*.9;g.drawImage(SPR.iEmo.noc,Math.round(x-8),Math.round(y-9));g.globalAlpha=1}
 for(const k of TYP){const s=stan(k,t);if(!s)continue;const[X,Y]=UST[k],[l,q]=s;
  if(k=='olt'){g.globalCompositeOperation='lighter';const c=[60,235,180];for(let i=0;i<4+l*3;i++){const a=i*2.4+T*(.16+i%3*.05),R=(28+hs(i,1)*(26+l*13));g.globalAlpha=(.09+.035*l)*(.6+.4*Math.sin(T*.9+i));const r=20+hs(i,2)*16;g.drawImage(blask(Math.round(r),c),Math.round(X+Math.cos(a)*R-r*1.5),Math.round(Y+12+Math.sin(a)*R*.42-r*.4),r*3,r*.8)}
   if(l==5){for(let i=0;i<9;i++){const w=2+i*3.2,f=.8+.2*Math.sin(T*9+i);g.globalAlpha=.085*f;g.fillStyle='#4fffc0';rk(X-w/2,Y-330,Math.round(w),322)}g.globalAlpha=1}
   g.globalCompositeOperation='source-over';for(let i=0;i<l*9;i++){const p=(T*(.14+hs(i,5)*.14)+hs(i,6))%1,a=i*2.4+T*1.2,R=(20+l*8)*(1.1-p*.6);g.globalAlpha=Math.sin(p*3.14);g.fillStyle=i%3?'#4fd0a8':'#f4fff9';rk(X+Math.cos(a)*R,Y+6-p*(40+l*16)+Math.sin(a)*R*.4,1,i%4?1:2)}g.globalAlpha=1;
   if(l==5)for(let k2=0;k2<4;k2++){const F=Math.floor(T*10)+k2*5;if(hs(F,k2,3)<.5)continue;let x=X,y=Y-62;const[tx,ty]=[[-84,-72],[84,-72],[-52,-104],[52,-104]][k2],n=8;for(let i=1;i<=n;i++){const u=i/n,nx=X+tx*u+(hs(F,i,k2)-.5)*13*(1-u),ny=Y-62+(ty+62)*u+(hs(F,i,k2+9)-.5)*13*(1-u),L=Math.max(Math.abs(nx-x),Math.abs(ny-y),1);for(let w=0;w<=L;w++){const a=x+(nx-x)*w/L,b=y+(ny-y)*w/L;g.fillStyle='#4fd0a8';rk(a-1,b,3,1);g.fillStyle='#f4fff9';rk(a,b,1)}x=nx;y=ny}}}
  if(q!=null){const y=mix(Y+46,Y-150,q*q*(3-2*q)),R=94;g.globalAlpha=1-q*.6;for(let i=0;i<120;i++){const a=i/120*TA;g.fillStyle=i%3?'#4fd0a8':'#f4fff9';rk(X+Math.cos(a)*R,y+Math.sin(a)*R*.3,2,1)}for(let i=0;i<46;i++){const a=hs(i,7)*TA,r=hs(i,8)*R;g.fillStyle=i%2?'#a8ffdc':'#4fd0a8';rk(X+Math.cos(a)*r,y+Math.sin(a)*r*.3+hs(i,9)*26*(.4+q),1,2)}g.globalAlpha=1}
  if(!WID){const p=(t-CZ[k][0]-1.3)/KRO,pp=(p%1)*KRO;if(p>=0&&p<5-CZ[k][1]&&pp<1)for(let i=0;i<34;i++){const a=hs(i,1)*TA,r=(34+hs(i,2)*62)*(1-Math.exp(-pp*4)),w=1+i%3;g.globalAlpha=(1-pp)*.6;g.fillStyle=['#65563f','#8b946e','#4d4031'][i%3];rk(X+Math.cos(a)*r,Y+20+Math.sin(a)*r*.4-pp*10,w)}g.globalAlpha=1}}};
const napis=(g,s,f=1)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=f;g.font='44px Piksel';const w=g.measureText(s).width+88;g.fillStyle='#070c13';g.fillRect(1600-w/2,1632,w,100);g.fillStyle='#102230';g.fillRect(1600-w/2+6,1638,w-12,88);txt(g,s,1600,1685,'#f0eed4',44);g.globalAlpha=1};
window.klatka=t=>{window.CZAS=t;T=t+5;dzien=0;ludzie=[];stawiam=null;WID=null;
 const O=TYP.map(k=>[CZ[k][0],...UST[k]]);let i=0;while(i<4&&t>=O[i+1][0]-.3)i++;const c=O[i],p=O[Math.max(0,i-1)],q=i?sm(c[0]-.3,c[0]+.8,t):1,e=sm(32.6,35,t),b=Math.sin(N1(q)*Math.PI)*(i?1:0);kam.x=mix(mix(p[1],c[1],q),800,e);kam.y=mix(mix(p[2],c[2],q)-28,462,e);kam.z=mix(8-b*2+Math.sin(t*.7)*.15,4.6,e);rysuj();
 const k=TYP[i];const sl=(stan(k,t)||[3])[0];if(t<33)napis(g,NAZ[k][0]+' '+sl+': '+NAZ[k][1][sl-1]);else napis(g,'Уся база на 5 рівні',N1((t-33)*3))};
window.arkusz=k=>{const n=k=='zak'?[3,4,5]:[1,2,3,4,5],PW=960,PH=1300,c=plotno(PW*n.length,PH),q=c.getContext('2d');q.imageSmoothingEnabled=false;n.forEach((l,i)=>{
  if(k=='kry'){const P=[{moc:.3,pek:0,rozlot:0,aura:{runy:0,zyly:0,mgla:2,iskry:.2,promienie:0}},{moc:.36,pek:.62,rozlot:0,ile:6,aura:{runy:.1,zyly:.2,mgla:2.2,iskry:.7,promienie:0}},{moc:.56,pek:1,rozlot:1,ile:0,aura:{runy:1.8,zyly:.3,mgla:.8,promienie:0}},{moc:.72,pek:1,rozlot:1,lift:13,aura:{runy:1.6,zyly:.7,mgla:.8,iskry:1.4}},{moc:.95,pek:1,rozlot:1,lift:20,aura:{runy:1.5,zyly:1.2,mgla:1,iskry:2,blysk:1}}][l-1];rysujJaskinie(g,{t:23.4+l*.07,fala:l>1?9:0,puls:.3,fale:[],zoom:8,hero:null,lat:l==1?0:0,...P});q.drawImage(JP,CX-60,42,120,162.5,i*PW,0,PW,PH)}
  else{cv.width=PW;cv.height=PH;WID={typ:k,l};window.CZAS=12+l;T=17.35+l*.37;dzien=0;stawiam=null;ludzie=[];const[X,Y]=UST[k];const z0=k=='olt'?4.8:k=='kop'?4:k=='kult'?4.6:5.2;kam.x=X;kam.y=Y-34;kam.z=z0;rysuj();q.drawImage(cv,i*PW,0);WID=null}
  q.fillStyle='#070c13';if(i)q.fillRect(i*PW-5,0,10,PH);q.fillRect(i*PW,PH-150,PW,150);txt(q,'Рівень '+l,i*PW+PW/2,PH-104,'#a8ffdc',38);const s=k=='kry'?['спить у камені','камінь тріснув','горять руни','висить у повітрі','печать відкрита'][l-1]:NAZ[k][1][l-1];txt(q,s,i*PW+PW/2,PH-46,'#f0eed4',38)});cv.width=3200;cv.height=1800;return c.toDataURL().split(',')[1]};
