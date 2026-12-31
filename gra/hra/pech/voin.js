const ZB=['vyla','sokyra','kosa','dubyna','vogon','luk'];
function voin(k,w,st,p){const[ub,gl]=UB[k],s1=Math.sin(p*TA),c1=Math.cos(p*TA);let le=0,b=0,A=1.1,wA=0,ext=0,fr=5,bk=-6,hz=0,two=1;
 const E=(a,b,x)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return x===2?t*t:t*t*(3-2*t)};
 if(st==='I'){b=s1*.7;le=1+c1*.5;A=[1.45,2.3,2,2.5,1.9,1.5][w]+s1*.07;wA=[.1,.35,.5,.35,.6,1.57][w];fr=5.5;bk=-5.5}
 if(st==='W'){b=-Math.abs(s1)*1.1;le=1.5;A=[1.9,2.5,2.45,2.5,2,1.2][w]+s1*.08;wA=[.5,.5,.55,.4,.6,1.8][w];fr=6*c1;bk=-6*c1;hz=1}
 if(st==='H'){le=-6-p*2;b=1+p*2;A=2.5+p*.5;wA=.7;fr=4;bk=-7}
 if(st==='A'){const u=E(0,.42),v=E(.42,.56,2),r=E(.72,1);
  if(w===0){le=mix(mix(1,-3.5,u),7,v)*(1-r)+r;A=mix(mix(1.45,1.25,u),1.5,v);wA=.06;ext=mix(mix(0,-6,u),9,v)*(1-r);b=mix(mix(0,1.5,u),2.4,v)*(1-r)}
  else if(w===1||w===3){A=mix(mix(2.3,3.9,u),.75,v);A=mix(A,2.3,r);le=mix(mix(1,-4,u),6,v)*(1-r)+r;wA=mix(mix(.35,.5,u),.05,v)+r*.3;b=mix(mix(0,-1.6,u),3,v)*(1-r)}
  else if(w===2){A=mix(mix(2,2.75,u),1,v);A=mix(A,2,r);le=mix(mix(1,-3,u),5,v)*(1-r)+r;wA=mix(mix(.5,1,u),-.35,v)+r*.85;b=mix(mix(0,1,u),2.6,v)*(1-r);ext=v*(1-r)*3}
  else if(w===4){A=mix(mix(1.9,2.6,u),1.4,v);A=mix(A,1.9,r);le=mix(mix(1,-3,u),7,v)*(1-r)+r;wA=mix(mix(.6,1,u),.1,v)+r*.5;ext=mix(0,4,v)*(1-r)}
  else{A=1.5;wA=1.57;le=mix(1,-2.4,u)*(1-r)+r;ext=u*(1-(p>.44?1:0))}
  fr=5+(w===5?0:mix(0,5,v)*(1-r));bk=-6-(w===5?1:0)}
 const S=[le,-20+b],leg=(fx,hx,v,up)=>{const n=ik(hx,-10+b,fx,-1.5-up,5,5,1);part(limb([hx,-10+b,...n],1.9,1.5),'dirt',()=>v);part(limb([...n,fx,-1.5-up],1.5,1.2),'dirt',()=>v);box(fx-1,-1.5-up,4,2,'wood',v>.5?2:1)};
 const arm=(o,a,v,z=10)=>{const e=kosc(S[0]+o,S[1]+1,a-.3,5.2),d=kosc(...e,a+.15,z-5);part(limb([S[0]+o,S[1]+1,...e],1.7,1.4),ub,()=>v);part(limb([...e,...d],1.5,1.2),ub,()=>v+.05);box(d[0]-1,d[1]-1,2,2,'skin',4);return d};
 leg(bk,-1+le*.3,.42,hz?Math.max(0,s1)*3:0);const d0=w===5?null:arm(2,A-.14,.3,9);leg(fr,1+le*.3,.6,hz?Math.max(0,-s1)*3:0);
 part(poly([[S[0]-3.6,S[1]],[S[0]+3.1,S[1]],[4+le*.25,-8+b],[-4+le*.25,-8+b]]),ub,(x,y,q)=>.38+q.f*.34);if(k!==2)part(poly([[S[0]+.4,S[1]+3],[S[0]+3,S[1]+3],[4+le*.25,-9+b],[1+le*.25,-9+b]]),ub,()=>.82);ln(-3+le*.4,-12+b,4+le*.4,-12+b,'wood',1);
 const hx=Math.round(S[0]+1+(st==='H'?-1:0)),hy=Math.round(-24+b),kr=st==='A'&&p>.4&&p<.75||st==='H';part(ell(hx,hy,3.6,3.7),'skin',(x,y,q)=>rnde(.66)(q));px(hx+1,hy,'skin',0);px(hx+3,hy,'skin',0);kr?box(hx+1,hy+1.5,2,2,'skin',0):box(hx+1,hy+2,2,1,'skin',0);
 if(k==0)part(poly([[hx-7,hy-2],[hx+7,hy-2],[hx+4,hy-4],[hx+2,hy-7],[hx-3,hy-7],[hx-4,hy-4]]),gl,()=>.72);else if(k==1)part(poly([[hx-4,hy+4],[hx-5,hy-2],[hx-2,hy-5],[hx+2,hy-5],[hx+4,hy-3],[hx,hy-2],[hx-1,hy+4]]),gl,(x,y,q)=>.55+q.f*.3);else if(k==2)part(poly([[hx-4,hy+4],[hx-5,hy-2],[hx-3,hy-6],[hx+1,hy-6],[hx+4,hy-3],[hx,hy-2],[hx-1,hy+4]]),gl,(x,y,q)=>.6+q.f*.25);else{part(poly([[hx-1,hy+1],[hx+4,hy+1],[hx+3,hy+7],[hx+1,hy+8]]),'hair',()=>.75);part(poly([[hx-5,hy-2],[hx+4,hy-2],[hx+2,hy-6],[hx-3,hy-6]]),gl,()=>.6)}
 if(w===5){const t=st==='A'?ext:0,d=arm(1,1.5,.5,11),N=[[d[0]-2,d[1]-10],[d[0]+1.6,d[1]-5],[d[0]+2.4,d[1]],[d[0]+1.6,d[1]+5],[d[0]-2,d[1]+10]];for(let i=0;i<4;i++)part(limb([...N[i],...N[i+1]],1,1),'wood',()=>.68);const tx=d[0]-2-t*7;ln(d[0]-2,d[1]-10,tx,d[1],'bone',4);ln(tx,d[1],d[0]-2,d[1]+10,'bone',4);const q=ik(S[0]-1,S[1]+1,tx,d[1],5.2,5.2,-1);part(limb([S[0]-1,S[1]+1,...q],1.6,1.4),ub,()=>.6);part(limb([...q,tx,d[1]],1.4,1.2),ub,()=>.65);box(tx-1,d[1]-1,2,2,'skin',4);if(st!=='A'||p<.44||p>.86){ln(tx,d[1],tx+13,d[1],'wood',5);box(tx+12,d[1]-1,3,2,'stone',5)}part(limb([S[0]-5,S[1]+1,S[0]-3,S[1]+9],1.8,1.6),'wood',()=>.4);for(let i=0;i<3;i++)px(S[0]-6+i,S[1]-1-(i&1),'bone',5);return}
 const d=arm(-1,A,.55),W=A+wA,P=z=>kosc(d[0],d[1],W,z+ext),L=[19,12,17,12,11][w],e=P(L),a0=P([-11,-4,-9,-3,-3][w]);part(limb([...a0,...e],w===3?1.1:.9,w===3?2.9:.9),'wood',(x,y,q)=>w===3?rnde(.55)(q):.62);
 const ux=(e[0]-a0[0]),uy=(e[1]-a0[1]),ul=Math.hypot(ux,uy),X=ux/ul,Y=uy/ul,at=(f,o)=>[e[0]+X*f-Y*o,e[1]+Y*f+X*o];
 if(w===0){part(limb([...at(0,-3),...at(0,3)],1,1),'stone',()=>.55);for(const o of[-3,0,3])part(limb([...at(0,o),...at(7,o*.9)],.9,.5),'stone',()=>.85)}
 if(w===1)part(poly([at(-3,0),at(2,0),at(4,6),at(0,7.6),at(-5,6)]),'stone',(x,y,q)=>.6+q.f*.35,{rim:.3});
 if(w===2)part(poly([at(-1,-1),at(2,0),at(3,6),at(0,13),at(-5,17),at(-2,11),at(-1.4,5)]),'stone',(x,y,q)=>.66+q.f*.3,{rim:.4});
 if(w===3)for(const[f,o]of[[-1,2.4],[-4,-2.4],[-2,-2.6],[-6,2],[1.6,0]])box(...at(f,o),1.4,1.4,'stone',5);
 if(w===4){const h=at(1,0);part(ell(h[0],h[1],2.3,2.6),'wood',()=>.25);for(let i=0;i<4;i++){const f=Math.sin(p*TA*2+i*1.7)*1.6;part(poly([[h[0]-3.2+i*.5,h[1]+1],[h[0]+3.2-i*.5,h[1]+1],[h[0]+f-(st==='A'&&p>.42&&p<.7?4:1),h[1]-10+i*2]]),'fire',()=>.5+i*.14,{e:1,flat:1})}light(h[0],h[1]-3,50,'#ff8a2a',.95)}}
function zrobVoin(){for(let k=0;k<4;k++)for(let w=0;w<6;w++)for(const[s,n]of[['I',4],['W',8],['A',10],['H',2]])for(let i=0;i<n;i++)sprite('voin'+k+w+s+i,96,96,46,74,()=>voin(k,w,s,i/n))}
