function uczony(poza,p){
 const krok=poza=='W',C=Math.cos(TA*p),S0=Math.sin(TA*p);
 const bob=krok?Math.round(.8*Math.cos(2*TA*(p-.05))):poza=='S'?1:Math.round(S0*.5),lean=krok?1:poza=='S'?-4:poza=='T'?Math.round(p*3):0;
 const noga=(ph,v,dx)=>{const f=krok?stopa(ph,10,.6,3):poza=='S'?[dx*4-1,0]:poza=='T'?[dx*3+p*2,0]:[dx*2.2,0],h=[dx*.6,-11+bob],F=[f[0],f[1]-1.5],n=ik(h[0],h[1],F[0],F[1],5.6,5.6,1);part(limb([h[0],h[1],n[0],n[1]],2,1.6),'dirt',()=>v);part(limb([n[0],n[1],F[0],F[1]],1.6,1.3),'dirt',()=>v);box(F[0]-1,F[1],5,2,'wood',v>.5?2:1)};
 const S=[lean,-22+bob];
 const reka=(sx,a,b,v)=>{const e=kosc(sx,S[1]+1,a,6),d=kosc(e[0],e[1],b,6);part(limb([sx,S[1]+1,e[0],e[1]],1.9,1.6),'hair',()=>v);part(limb([e[0],e[1],d[0],d[1]],1.7,1.4),'hair',()=>v+.04);box(d[0]-1,d[1]-1,3,2,'coat',2);return d};
 const latarnia=d=>{const x=Math.round(d[0]),y=Math.round(d[1]);ln(x,y,x,y+2,'stone',4);box(x-2,y+3,5,1,'stone',4);box(x-2,y+4,5,5,'fire',4,1);box(x-1,y+5,3,3,'fire',5,1);px(x-2,y+4,'stone',2);px(x+2,y+4,'stone',2);box(x-2,y+9,5,1,'stone',3);light(x,y+6,64,'#ffa63c',1);return[x,y+6]};
 let fl;
 if(poza=='S')fl=latarnia(reka(S[0]-1,-.7,-.5,.3));else if(poza=='T')fl=latarnia(reka(S[0]-1,-.2,.15,.3));else reka(S[0]-1,-.4*(krok?C:.2),-.4*(krok?C:.2)+.4,.3);
 noga(p*(krok?1:0)+(krok?.5:0),.36,1);noga(krok?p:0,.55,-1);
 box(S[0]-9,-19+bob,5,8,'coat',2);box(S[0]-9,-19+bob,5,2,'coat',4);px(S[0]-7,-15+bob,'fire',4);
 const og=krok?Math.sin(TA*(p*2-.2))*1.4:S0*.6,wi=poza=='S'?4:0;
 part(poly([[S[0]-4,S[1]],[S[0]+3,S[1]],[S[0]+4,-14+bob],[4-wi*.5,-5+bob],[-5-wi-og,-4+bob],[S[0]-5,-14+bob]]),'hair',(x,y,q)=>.34+q.f*.34+(hs(x>>1,y>>1,4)>.88?-.12:0)-(y>-7?.08:0),{rim:.2});
 part(poly([[S[0]+1,S[1]],[S[0]+3,S[1]],[S[0]+4,-9+bob],[S[0]+2,-9+bob]]),'coat',()=>.4,{flat:1});ln(S[0]-4,-13+bob,S[0]+4,-13+bob,'wood',2);px(S[0]+2,-13+bob,'fire',4);px(S[0]-2,-9+bob,'moss',3);px(S[0]-3,-8+bob,'moss',2);
 const hx=Math.round(S[0]+(krok?1:poza=='T'?1:0)),hy=-27+bob;
 part(ell(hx,hy,3.8,4),'skin',(x,y,q)=>rnde(.68)(q));px(hx+5,hy+1,'skin',4);ln(hx+1,hy+3,hx+3,hy+3,'skin',1);
 const w=poza=='S'?-4:krok?-Math.round(S0):Math.round(S0*.5);
 for(const[a,b,c,d]of[[-3,1,-7,3],[-4,-1,-9,0],[-4,-3,-8,-5],[-2,-4,-5,-9],[0,-4,-1,-9],[2,-4,3,-8]])part(limb([hx+a,hy+b,hx+c+w,hy+d],1.7,.5),'bone',(x,y,q)=>.72-q.t*.12+q.u*.15,{ao:.7});
 ln(hx-3,hy-1,hx+4,hy-1,'coat',1);box(hx+1,hy-2,4,3,'fire',2);box(hx+2,hy-2,2,2,poza=='S'?'mag':'fire',4,1);px(hx+3,hy-2,'fire',5,1);
 if(poza=='W')fl=latarnia(reka(S[0]+1,.75,1.5,.55));
 else if(poza=='L'){fl=latarnia(reka(S[0]+1,.8+p*1.2,1.6+p*.9,.55))}
 else if(poza=='I')fl=latarnia(reka(S[0]+1,.6,1.35,.55));
 else if(poza=='T'){const a=.3+p*1.35,e=reka(S[0]+1,a,a+.12,.6);uczony.d=e}
 else if(poza=='S')reka(S[0]+1,2,3,.6);
 return fl;
}
for(const[z,n]of[['W',12],['I',8],['L',5],['T',6],['S',2]])for(let i=0;i<n;i++){let f;const s=sprite('ucz'+z+i,56,60,26,52,()=>{f=uczony(z,z=='L'||z=='T'?i/(n-1):i/n)});s.fl=f;if(z=='T')s.reka=uczony.d}
sprite('ruina',150,112,74,92,()=>{const O=[[-68,-8],[-60,-30],[-50,-42],[-44,-58],[-30,-66],[-22,-80],[-6,-84],[4,-78],[18,-80],[28,-64],[42,-56],[50,-38],[62,-26],[68,-6],[52,6],[26,14],[0,14],[-30,10],[-54,2]];const P=[];for(let i=0;i<64;i++)P.push([hs(i,70)*140-70,hs(i,71)*102-86,hs(i,72)-.5]);
 part(poly(O),(x,y)=>vn(x/9,y/6,71)+(y<-46?.2:.04)>.68?'moss':'stone',(x,y)=>{let a=1e9,b=1e9,n;for(const p of P){const d=(x-p[0])**2+((y-p[1])*.9)**2;if(d<a){b=a;a=d;n=p}else if(d<b)b=d}const e=Math.sqrt(b)-Math.sqrt(a);return .33+n[2]*.26+(x-n[0])*.016-(y-n[1])*.02+(e<1?-.2:0)+nz(x,y,6,.16)-(y+40)*.0022},{rim:.3});
 const f=(u,v)=>[4+u,12-u*.5-v];
 const D=poly([f(1,-2),f(37,-2),f(39,20),f(33,35),f(22,40),f(9,37),f(0,24)]);for(const p of D.values()){const d=Math.hypot(p.x-25,(p.y+12)*.8)/22;set(p.x,p.y,RP.sky[d+by(p.x,p.y)*.3>.95?1:0])}
 part(limb([...f(-1,-3),...f(3,36)],2.8,2.4),'wood',(x,y,p)=>rnde(.38)(p)+logTex(y,x,3),{ao:.3});part(limb([...f(38,-3),...f(36,17)],2.8,2),'wood',(x,y,p)=>rnde(.36)(p)+logTex(y,x,5),{ao:.3});ln(...f(36,18),...f(34,22),'wood',4);ln(...f(37,18),...f(38,21),'wood',3);
 part(poly([f(-7,37),f(20,43),f(33,30),f(34,35),f(21,49),f(-7,43)]),'wood',(x,y)=>.36+nz(x>>1,(y+x*.5)|0,4,.4),{ao:.3,rim:.22});
 for(let u=-6;u<34;u+=2){const y0=u<20?37+(u+7)*.22:43-(u-20),[x,y]=f(u,y0);ln(x,y,x+(hs(u,2)-.5)*3,y+3+hs(u+9,3)*11,'moss',1+(((u+6)/2)%4))}
 for(const[u,v,l]of[[8,34,13],[27,30,9],[15,38,8]]){const[x,y]=f(u,v);part(limb([x,y,x+3,y+l*.5,x-1,y+l],1.1,.4),'bark',()=>.45)}
 for(const[x,y,a,b]of[[-6,13,8,5],[4,17,6,4],[46,-3,8,6],[54,3,6,4],[40,4,5,3],[-18,12,6,4],[14,16,4,3]])part(ell(x,y,a,b),(q,w)=>hs(q>>1,w>>1,2)>.86?'moss':'stone',(q,w,p)=>rnde(.42)(p)+nz(q,w,3,.25));
 for(const[x,y]of[[-34,8],[-46,3],[58,2],[-24,11]]){tuft(x,y,5,3)}mush(-40,6,.8);mush(-34,8,.5,'bone')});
[[-4,10,42,6],[-3,19,43,24],[-5,31,40,27]].forEach(([a,b,c,d],k)=>{const f=(u,v)=>[u-19,-(u-19)*.5-v];sprite('deska'+k,64,48,32,30,()=>{const A=f(a,b-20),B=f(c,d-20);part(limb([...A,...B],2.7,2.4),'wood',(x,y,p)=>rnde(.52)(p)+nz(x>>1,y,k+3,.4),{ao:.35,rim:.25});px(A[0]+4,A[1],'stone',5);px(B[0]-4,B[1],'stone',5)})});
[0,1].forEach(k=>sprite('kazan'+k,16,12,8,6,()=>{box(-1,-1,3,3,'cloth',1);px(-1,-2,'cloth',1);px(1,-2,'cloth',1);px(0,-1,'red',4,1);for(const s of[-1,1]){ln(s*2,0,s*4,k?2:-3,'cloth',2);ln(s*4,k?2:-3,s*6,k?1:-1,'cloth',1);ln(s*2,1,s*5,k?2:-1,'cloth',1)}}));
