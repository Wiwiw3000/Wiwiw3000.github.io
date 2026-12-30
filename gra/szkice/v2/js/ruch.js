const mix2=(a,b,t)=>a+(b-a)*t;
const NL=24,TA=Math.PI*2;
const kosc=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];
const ik=(hx,hy,fx,fy,a,b,s)=>{let d=Math.hypot(fx-hx,fy-hy);d=Math.min(d,a+b-.05);const t=Math.atan2(fx-hx,fy-hy),q=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))));return kosc(hx,hy,t+q*s,a)};
const stopa=(ph,R,duty,lift)=>{ph=((ph%1)+1)%1;if(ph<duty)return[R/2-R*ph/duty,0,0];const u=(ph-duty)/(1-duty);return[-R/2+R*(u*u*(3-2*u)),-Math.sin(u*Math.PI)*lift,Math.sin(u*Math.PI)]};
const DL=34;
function lesKlatka(p,ruch){
 const bob=ruch?Math.round(1.6*Math.cos(2*TA*(p-.05))):Math.round(Math.sin(p*TA)*.8),lag=ruch?Math.round(1.6*Math.cos(2*TA*(p-.17))):bob;
 const noga=(ph,dx,dy,v)=>{const f=ruch?stopa(ph,DL*.6,.6,8):[ph?7:-7,0,0];const h=[dx,-23+bob+dy],F=[f[0]+dx,f[1]-3+dy],k=ik(h[0],h[1],F[0],F[1],12,11.6,1);
  part(limb([h[0],h[1],k[0],k[1]],5.2,4),'bark',bk(v,4));part(limb([k[0],k[1],F[0],F[1]],4,3),'bark',bk(v+.05,6));for(let i=0;i<3;i++)part(limb([F[0]-1+i*2,F[1]+1,F[0]+i*3.4+1-f[2]*2,F[1]+2.4+f[2]*2],1.6,.8),'bark',bk(v+.08,i));px(k[0]+1,k[1]-2,'moss',4);px(k[0]+2,k[1]-3,'moss',5);px(k[0]+3,k[1]-2,'moss',3)};
 const reka=(ph,sx,sy,v)=>{const a=ruch?.12+.55*Math.cos(TA*ph):.12,e=kosc(sx,sy,a,17),q=a+.38+(ruch?.18*Math.cos(TA*(ph-.08)):0),d=kosc(e[0],e[1],q,15);
  part(limb([sx,sy,e[0],e[1]],4.6,3),'bark',bk(v,5),{rim:.25});part(limb([e[0],e[1],d[0],d[1]],3.2,2.7),'bark',bk(v+.03,6));part(limb([e[0]-1,e[1],e[0]-6,e[1]-5],1.1,.5),'bark',()=>v+.12);for(let i=0;i<4;i++){const g=kosc(d[0]-2+i*1.4,d[1],q-.3+i*.22,8-(i%2)*2);part(limb([d[0]-2+i*1.4,d[1],g[0],g[1]],1.2,.6),'bark',()=>v+.1);px(g[0],g[1],'bone',4)}};
 reka(ruch?p:.25,12,-41+bob,.24);noga(ruch?p+.5:0,3,-2,.26);
 noga(ruch?p:1,-2,0,.44);
 const Y=bob-3;
 part(poly([...crv([-9,-17+Y,-20,-34+Y,-8,-47+Y]),...crv([-8,-47+Y,6,-56+Y,17,-44+Y]),...crv([17,-44+Y,18,-26+Y,8,-15+Y])]),'bark',(x,y,q)=>.2+Math.sin(q.f*3.1)*.2+(q.f-.4)*.2+nz(x,y>>2,3,.4),{rim:.28});
 for(const q of ell(8,-27+Y,5,6).values()){const d=Math.hypot(q.u,q.v);px(q.x,q.y,d<.4?'mag':'moss',d<.4?5:d<.7?4:1,d<.7?1:0)}for(let i=0;i<3;i++)ln(1,-33+i*5+Y,6,-30+i*5+Y,'bark',4);light(8,-27+Y,30,'#8dff6a',.8);
 for(let k=0;k<3;k++)for(let i=-9;i<=9;i++){const a=i/9;if(a>.12&&a<.62)continue;const x=a*16+1,y=-43-Math.cos((a-.1)*1.5)*7+k*3.4+Y,l=(17-k*3)*(.6+hs(i,k,5)*.6),sw=ruch?Math.sin(TA*(2*p-.2)+i*.5)*1.6-1.2:Math.sin(TA*p+i*.5)*.7;part(limb([x,y,x+hs(i,k)*2-1+sw,y+l],1.7,.5),hs(i,k,8)>.8?'thatch':'moss',(x,q,o)=>.34+k*.1+a*.12+o.u*.2-o.t*.14,{ao:.6})}
 reka(ruch?p+.5:.25,-3,-39+Y,.48);for(let i=0;i<6;i++)part(limb([-8+i*2,-42+Y,-9+i*2.2,-33+Y+hs(i,9)*5],1.7,.5),'moss',(x,q,o)=>.5-o.t*.14+o.u*.2,{ao:.6});mush(-9,-47+Y,.9);mush(-13,-39+Y,.6,'bone');mush(-2,-51+Y,.6);
 const hx=17+(ruch?Math.round(Math.cos(2*TA*(p-.1))*.7):0),hy=-52+lag;OX+=hx;OY+=hy;
 const R=(s,v,dx)=>{const A=(q,a,b)=>part(limb(q.map((w,i)=>i%2?w-3:s*w+dx),a,b),'bone',(x,y,o)=>rnde(v+o.t*.14,.35)(o),{rim:.25});A([2,-3,16,-4,18,-21],1.8,.8);A([12,-7,26,-6,30,-18],1.5,.7);A([17,-12,12,-15,11,-22],1.1,.6);A([24,-9,31,-9,33,-13],1,.6);A([8,-5,9,-10,7,-14],1,.6);for(let i=0;i<4;i++)ln(s*(10+i*4)+dx,-8,s*(10+i*4)+dx+(ruch?Math.round(Math.sin(TA*2*p+i)):0),-5+hs(i,s+3)*5,'moss',3)};
 R(.62,.34,5);R(-.86,.52,-2);
 part(poly([[-7,-5],[-2,-10],[5,-9],[9,-4],[12,5],[15,12],[14,16],[10,17],[6,12],[2,7],[-4,5]]),'bone',(x,y,q)=>.5+q.f*.3+nz(x,y,4,.12),{rim:.2});
 ln(0,6,9,16,'bone',1);box(1,-3,4,5,'bone',0);box(2,-2,2,3,'mag',4,1);px(3,-1,'mag',5,1);px(9,-2,'bone',0);px(9,-1,'mag',4,1);light(3,-1,14,'#a8ff6a',.7);px(13,12,'bone',0);px(12,13,'bone',0);ln(3,-9,6,-4,'bone',1);for(let i=0;i<5;i++)ln(-1+i*2.2,7+i*1.8,-2+i*2.2+(ruch?Math.round(Math.sin(TA*2*p+i)):0),12+i*1.8+hs(i,2)*4,'moss',3+(i%2));
 OX-=hx;OY-=hy;
}
for(let k=0;k<NL;k++)sprite('lesW'+k,112,104,52,96,()=>lesKlatka(k/NL,true));
for(let k=0;k<8;k++)sprite('lesI'+k,112,104,52,96,()=>lesKlatka(k/8,false));
for(let k=0;k<8;k++)sprite('lesU'+k,50,84,10,42,()=>{const q=k/7,a=.55+q*1.5,b=-.05+q*2.75,e=kosc(0,0,a,17),d=kosc(e[0],e[1],b,16);part(limb([0,0,e[0],e[1]],4.6,3),'bark',bk(.46,5),{rim:.25});part(limb([e[0],e[1],d[0],d[1]],3.2,2.6),'bark',bk(.48,6));part(limb([e[0],e[1],...kosc(e[0],e[1],a+.9,7)],1.1,.5),'bark',()=>.6);for(let i=0;i<4;i++){const g=kosc(d[0],d[1],b-.6+i*.4,9-(i%2)*2);part(limb([d[0],d[1],g[0],g[1]],1.3,.6),'bark',()=>.55);px(g[0],g[1],'bone',5)}});
const UB=[['coat','thatch'],['red','bone'],['fir','fir'],['thatch','coat']];
function czlowiek(k,poza,p){
 const [ub,gl]=UB[k],bieg=poza=='R',krok=poza=='W'||bieg,str=poza=='S',C=Math.cos(TA*p);
 const bob=bieg?-Math.round(Math.abs(Math.sin(TA*p+.6))*2):krok?Math.round(.7*Math.cos(2*TA*(p-.05))):str?0:Math.round(Math.sin(TA*p)*.5),lean=bieg?4:krok?1:str?-2:0;
 const noga=(ph,v,dx)=>{const f=krok?stopa(ph,bieg?15:9,bieg?.42:.6,bieg?6:3):[dx*2.4,0,0],h=[dx*.6,-10+bob],F=[f[0],f[1]-1.5],n=ik(h[0],h[1],F[0],F[1],5,5,1);part(limb([h[0],h[1],n[0],n[1]],1.9,1.5),'dirt',()=>v);part(limb([n[0],n[1],F[0],F[1]],1.5,1.2),'dirt',()=>v);box(F[0]-1,F[1],4,2,'wood',v>.5?2:1)};
 const S=[lean,-20+bob];
 const reka=(sx,a,b,v)=>{const e=kosc(sx,S[1]+1,a,5.5),d=kosc(e[0],e[1],b,5);part(limb([sx,S[1]+1,e[0],e[1]],1.7,1.4),ub,()=>v);part(limb([e[0],e[1],d[0],d[1]],1.5,1.2),ub,()=>v+.05);box(d[0]-1,d[1]-1,2,2,'skin',4);return d};
 const sw=bieg?1.1:.5;
 const tyl=str?reka(S[0]+2,2.6,2.9,.3):reka(S[0]+1,sw*(krok?C:.1),sw*(krok?C:.1)+(bieg?1.4:.5),.3);
 noga(p+.5,.42,1);noga(p,.6,-1);
 const l=k==1?-4:-8;part(poly([[S[0]-3.5,S[1]],[S[0]+3,S[1]],[4+(k==1?1.5:0),l+bob],[-4-(k==1?1.5:0)-(bieg?1:0),l+bob]]),ub,(x,y,q)=>.38+q.f*.34+(hs(x,y>>1,k)>.85?-.1:0));
 ln(-4+S[0]*.4,-12+bob,4+S[0]*.4,-12+bob,'wood',1);px(S[0]*.4+2,-12+bob,'fire',4);if(k==1)for(let y=0;y<7;y++)box(2+S[0]*.2,-12+y+bob,2,1,'bone',4);
 const hx=Math.round(S[0]+(bieg?2:krok?1:0)+(poza=='I'?[0,0,1,1,1,0,0,-1][Math.floor(p*8)%8]:0)),hy=Math.round(-24+bob);
 part(ell(hx,hy,3.6,3.7),'skin',(x,y,q)=>rnde(.66)(q));px(hx+1,hy,'skin',0);px(hx+3,hy,'skin',0);if(str){px(hx+1,hy-1,'bone',5);px(hx+3,hy-1,'bone',5);box(hx+1,hy+2,2,2,'skin',0)}
 if(k==0){box(hx-4,hy,2,2,'hair',1);part(poly([[hx-7,hy-2],[hx+7,hy-2],[hx+4,hy-4],[hx+2,hy-7],[hx-3,hy-7],[hx-4,hy-4]]),gl,()=>.72)}
 if(k==1){part(poly([[hx-4,hy+4],[hx-5,hy-2],[hx-2,hy-5],[hx+2,hy-5],[hx+4,hy-3],[hx,hy-2],[hx-1,hy+4]]),gl,(x,y,q)=>.55+q.f*.3);ln(hx-5,hy+3,hx-7-(bieg?2:0),hy+4,gl,3)}
 if(k==2){part(poly([[hx-4,hy+4],[hx-5,hy-2],[hx-3,hy-6],[hx+1,hy-6],[hx+4,hy-3],[hx,hy-2],[hx-1,hy+4]]),gl,(x,y,q)=>.6+q.f*.25);for(let i=0;i<3;i++)px(hx-3-i,hy-6-i,'red',4)}
 if(k==3){part(poly([[hx-1,hy+1],[hx+4,hy+1],[hx+3,hy+7],[hx+1,hy+8]]),'hair',()=>.75);part(poly([[hx-5,hy-2],[hx+4,hy-2],[hx+2,hy-6],[hx-3,hy-6]]),gl,()=>.6)}
 let fl=null;
 if(bieg)reka(S[0]-1,-sw*C,-sw*C+1.5,.55);
 else if(str)reka(S[0]-2,-2.5,-2.9,.55);
 else if(window.WIEZ){const d=reka(S[0]-1,.5,1.5,.55);if(window.WIEZ==1)ln(d[0]-1,d[1],d[0]+1,d[1],'thatch',5);fl=d}
 else if(k%2==0||k==3){const d=reka(S[0]-1,k==3?.9:1,poza=='I'?2.1+Math.sin(TA*p)*.15:1.9,.55),e=kosc(d[0],d[1],2.95,10);ln(d[0]-.5,d[1]+3,e[0],e[1],'wood',4);box(e[0]-1,e[1]-1,3,3,'wood',1);fl=[Math.round(e[0]),Math.round(e[1])-1];light(fl[0],fl[1]-1,50,'#ff8a2a',.95)}
 else{const d=reka(S[0]-1,.5,1.5,.55);ln(d[0],d[1]+11,d[0]+1,d[1]-17,'wood',4);const X=Math.round(d[0]+1),Y=Math.round(d[1]-17);for(const q of[-2,0,2])ln(X+q,Y,X+q,Y-5,'stone',5);ln(X-2,Y,X+2,Y,'stone',4)}
 return fl;
}
for(let k=0;k<4;k++)for(const [z,n] of [['W',12],['R',10],['S',4],['I',8]])for(let i=0;i<n;i++){let f;const s=sprite('lud'+k+z+i,44,58,20,50,()=>{f=czlowiek(k,z,i/n)});s.fl=f}
sprite('zguba',20,10,10,6,()=>{ln(-6,0,4,-1,'wood',4);box(4,-2,3,3,'wood',1);light(6,-3,40,'#ff8a2a',.8)});
for(const n of['lesHead','lesBody']){const s=SPR[n],c={...s,name:n+'C',buf:s.buf.slice(),em:new Uint8Array(s.em.length),lt:[]};for(let i=0;i<s.em.length;i++)if(s.em[i])c.buf.set(n=='lesHead'?RP.bone[0]:RP.bark[1],i*3);SPR[c.name]=c}
