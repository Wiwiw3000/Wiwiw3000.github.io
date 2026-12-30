const JW=400,JH=225,CX=238,CY=176;
const KOL=new Map();{const R=Object.keys(RP);R.forEach((r,a)=>RP[r].forEach((c,i)=>{const k=c.join();if(!KOL.has(k))KOL.set(k,a*6+i)}))}
const RL=Object.values(RP),RN=Object.keys(RP);
const dek=s=>{const o=new Uint8Array(s.w*s.h).fill(255);for(let i=0;i<o.length;i++)if(s.al[i])o[i]=KOL.get([s.buf[i*3],s.buf[i*3+1],s.buf[i*3+2]].join())??0;return s.ix=o};
let JT,JF,JK=[],JZ=[],JRU=[],JP,JOD=[];
function zrobJaskinie(){
 const P=[];for(let i=0;i<190;i++)P.push([hs(i,170)*430-15,hs(i,171)*200-10,hs(i,172)-.5]);
 const s=sprite('jaskinia',JW,JH,0,0,()=>{
  for(let y=0;y<JH;y++)for(let x=0;x<JW;x++){const kr=163+(vn(x/16,2,5)-.5)*7;
   if(y<kr){let a=1e9,b=1e9,n;for(const p of P){const d=(x-p[0])**2+((y-p[1])*1.15)**2;if(d<a){b=a;a=d;n=p}else if(d<b)b=d}const e=Math.sqrt(b)-Math.sqrt(a),v=.5+n[2]*.3+(x-n[0])*.013-(y-n[1])*.02+(e<1.1?-.27:e<2.2?-.08:0)+nz(x,y,6,.2);set(x,y,ink(vn(x/12,y/8,71)>.73?'moss':'stone',v,x,y))}
   else{const g=(y-kr)/60,v=.5+(vn(x/16,y/3.4,31)-.5)*.42+(hs(x,y,3)-.5)*.1-(y-kr<3?.18:0)+g*.08;set(x,y,ink(vn(x/20,y/6,33)>.66?'moss':vn(x/26,y/7,34)>.55?'stone':'dirt',v+(vn(x/26,y/7,34)>.55?-.05:.16),x,y))}}
  const T=poly([[14,168],[16,112],[26,94],[44,86],[62,94],[72,112],[74,168]]);for(const p of T.values()){const d=Math.hypot(p.x-44,(p.y-140)*.6)/34;set(p.x,p.y,RP.sky[d+by(p.x,p.y)*.3>.8?1:0])}
  part(limb([15,170,18,98],4,3.6),'wood',(x,y,p)=>rnde(.55)(p)+logTex(y,x,3),{ao:.4});part(limb([73,170,70,98],4,3.6),'wood',(x,y,p)=>rnde(.55)(p)+logTex(y,x,5),{ao:.4});part(poly([[6,92],[82,86],[82,95],[6,101]]),'wood',(x,y)=>.55+nz(x>>1,y,4,.4),{ao:.4,rim:.25});part(limb([20,116,34,99],2,2),'wood',(x,y,p)=>rnde(.5)(p));part(limb([68,116,56,97],2,2),'wood',(x,y,p)=>rnde(.5)(p));
  for(let k=0;k<30;k++){const x=k*14+hs(k,5)*12-6,h=12+hs(k,6)**2*52*(Math.abs(x-CX)<34?.35:1),w=4+h*.13;part(poly([[x-w,-1],[x+w,-1],[x+1,h],[x-1,h]]),(a,b)=>hs(a>>2,b>>2,8)>.9?'moss':'stone',(a,b,p)=>.3+p.f*.36+nz(a,b,k,.24),{rim:.22})}
  for(const[x,h,w]of[[112,20,7],[124,12,5],[306,26,9],[320,15,6],[352,30,10],[340,12,5]])part(poly([[x-w,170],[x+w,170],[x+2,170-h],[x-1,170-h]]),'stone',(a,b,p)=>.32+p.f*.36+nz(a,b,x,.24),{rim:.22});
  for(const[x,y,a,b]of[[96,176,9,5],[104,181,6,4],[296,184,10,6],[284,190,6,3],[140,206,8,4],[366,196,13,7],[176,170,5,3],[330,214,8,4]])part(ell(x,y,a,b),(q,w)=>hs(q>>1,w>>1,2)>.88?'moss':'stone',(q,w,p)=>rnde(.48)(p)+nz(q,w,3,.25));
  part(poly([[98,170],[99,166],[128,164],[129,168]]),'wood',(x,y)=>.45+nz(x,y,2,.3));part(ell(150,176,4,3.4),'bone',(x,y,p)=>rnde(.6)(p));box(147,175,2,2,'bone',0);box(151,175,2,2,'bone',0);
  const pod=[[52,15,0],[45,12.5,-4]];pod.forEach(([a,b,y],k)=>{const M=new Map();for(const p of ell(CX,CY+3+y,a,b).values())for(let j=0;j<4;j++)M.set(p.x+','+(p.y+j),{x:p.x,y:p.y+j,u:p.u,v:p.v});part(M,(x,q)=>vn(x/7,q/5,k+30)>.76?'moss':'stone',(x,q)=>{const u=(x-CX)/a,w=(q-CY-3-y)/b,d=Math.hypot(u,w),t=Math.atan2(w,u);return d>1?.26+nz(x,q,k,.2):.48+u*.1+(Math.floor(t*6)!=Math.floor((t+.03)*6)&&d>.84?-.2:0)+(Math.abs(d-.84)<.02?-.18:0)+nz(x,q,k,.24)},{ao:.45})})
 },0);JT=dek(s);
 const ruP=(x,y,d,a)=>JRU.push([Math.round(x),Math.round(y),d,a]);
 for(let q=0;q<TA;q+=.012){ruP(CX+Math.cos(q)*40,CY-1+Math.sin(q)*10.6,0,q);ruP(CX+Math.cos(q)*70,CY+4+Math.sin(q)*21,1,q);if(Math.floor(q*20)%5<3)ruP(CX+Math.cos(q)*88,CY+6+Math.sin(q)*28,2,q)}
 const GL=[[[0,0,0,4],[0,0,3,2],[3,2,0,3]],[[-2,0,2,4],[2,0,-2,4]],[[0,0,0,4],[0,1,3,0],[0,3,3,2]],[[-2,4,0,0],[0,0,2,4],[-1,2,1,2]],[[0,0,0,4],[-2,1,2,1]]];
 for(let k=0;k<18;k++){const q=k/18*TA+.1,x=CX+Math.cos(q)*79,y=CY+3+Math.sin(q)*24.5;for(const l of GL[k%5]){const n=6;for(let i=0;i<=n;i++)ruP(x+l[0]+(l[2]-l[0])*i/n,y+l[1]+(l[3]-l[1])*i/n-2,1.5,q)}}
 const usta=new Set();JRU=JRU.filter(p=>{const k=p[0]+','+p[1];if(usta.has(k)||p[0]<0||p[0]>=JW||p[1]>=JH)return 0;usta.add(k);const i=p[1]*JW+p[0],v=JT[i];if(v%6>0)JT[i]=v-1-(v%6>1?1:0);return 1});
 for(let b=0;b<13;b++){let a=-Math.PI*(b/12)*1.16+.25,x=CX+Math.cos(a)*16,y=CY-46+Math.sin(a)*30,d=0;const go=(x,y,a,d,n)=>{for(let i=0;i<n;i++){a+=(hs(i,b*31+n)-.5)*.75;x+=Math.cos(a);y+=Math.sin(a);d++;if(x<2||x>JW-3||y<2||y>161)return;JZ.push([Math.round(x),Math.round(y),d]);if(d%27==20&&n>30)go(x,y,a+(hs(d,b)>.5?.9:-.9),d,n*.38)}};go(x,y,a,0,90+hs(b,9)*80)}
 for(const z of JZ){const i=z[1]*JW+z[0];if(JT[i]%6>0)JT[i]--}
 const KP=poly([[2,-98],[17,-68],[16,-34],[9,0],[-9,0],[-16,-36],[-17,-66]]);
 const PK=[];const pk=(x,y,a,n,d)=>{for(let i=0;i<n;i++){a+=(hs(i,n+d)-.5)*.9;x+=Math.cos(a);y+=Math.sin(a);d++;PK.push([Math.round(x),Math.round(y),d]);if(i%11==7&&n>14)pk(x,y,a+(hs(d,3)>.5?1:-1),n*.5|0,d)}};
 pk(-15,-28,-.7,40,0);pk(-15,-28,-1.4,52,0);pk(-15,-28,.35,24,0);pk(4,-60,-1.2,34,42);
 const pm=new Map(PK.map(p=>[p[0]+','+p[1],p[2]]));
 for(const p of KP.values()){const u=p.x-(p.y<-50?1:0),y=p.y,gora=y<-67+Math.abs(u)*.35;let v=gora?(u<-5?.92:u<5?.72:.44):(u<-7?.7:u<3?.95:u<10?.56:.32);if(!gora&&Math.abs(y+67-Math.abs(u)*.35)<1.2)v=1;if(Math.abs(u+7)<.8||Math.abs(u-3)<.8)v=Math.min(1,v+.16);v+=(vn(p.x/3,y/9,12)-.5)*.16;JK.push([CX+p.x,CY-4+y,v,pm.get(p.x+','+p.y)??-1,Math.hypot(p.x+15,y+28)])}
 const SK=[[-19,-8,15,13],[17,-6,16,14],[-2,-3,17,10],[-20,-30,9,14],[20,-29,9,13],[4,-22,12,11],[-10,-52,8,9],[14,-54,8,10],[1,-88,9,8],[-14,-72,6,7]];
 JOD=SK.map(([x,y,a,b],k)=>{const n=sprite('sk'+k,a*2+6,b*2+6,a+3,b+3,()=>{const L=[];for(let i=0;i<8;i++){const q=i/8*TA,r=.78+hs(i,k,7)*.26;L.push([Math.cos(q)*a*r,Math.sin(q)*b*r])}part(poly(L),(p,q)=>hs(p>>1,q>>1,k)>.87?'moss':'stone',(p,q,o)=>.5+p/a*.16-q/b*.2+(Math.abs(p*.7+q-(hs(k,2)-.5)*9)<.7?-.2:0)+nz(p,q,k,.24),{rim:.22})});dek(n);return{x,y,n,k}});
 const F=sprite('przod',JW,JH,0,0,()=>{const L=[[[-1,-1],[62,-1],[40,14],[26,40],[17,30],[10,72],[6,60],[-1,120]],[[401,-1],[330,-1],[352,12],[366,46],[374,28],[386,82],[392,66],[401,140]],[[-1,226],[-1,196],[18,203],[40,214],[70,226]],[[401,226],[401,186],[386,196],[366,212],[330,226]]];for(const l of L)part(poly(l),'stone',(x,y,p)=>.1+nz(x,y,3,.12),{rim:.12})},0);JF=dek(F);
 for(const k in SPR)if(k.startsWith('ucz'))dek(SPR[k]);
 JP=plotno(JW,JH)
}
const HE=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
function rysujJaskinie(g,o){
 const{t,moc,pek,fala,rozlot,hero,aura={}}=o,W=JW,H=JH,im=new ImageData(W,H),D=im.data,IX=new Uint8Array(JT),EM=new Float32Array(W*H),EC=new Uint8Array(W*H);
 const puls=o.puls,Mg=RP.mag,CYK=CY-52;
 const wst=(s,x,y,f)=>{x=Math.round(x);y=Math.round(y);for(let b=0;b<s.h;b++)for(let a=0;a<s.w;a++){const i=b*s.w+(f?s.w-1-a:a),v=(s.ix||dek(s))[i];if(v==255)continue;const X=x+a-(f?s.w-1-s.ax:s.ax),Y=y+b-s.ay;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;IX[j]=v;EM[j]=s.em[i]?1:0;EC[j]=0}};
 for(const z of JZ){const f=fala-z[2]*.011;if(f<=0)continue;const q=Math.max(0,1-Math.abs(f-.12)*3)*1.1+moc*.62*(aura.zyly??1)*(.65+.35*Math.sin(t*3.2-z[2]*.09));if(q>.05){const j=z[1]*W+z[0];EM[j]=q;EC[j]=1}}
 for(const r of JRU){const f=fala*1.25-.25-r[2]*.28-((r[3]+1.57+TA)%TA)/TA*.35;if(f<=0)continue;const w=r[2]==1.5?.55+.45*Math.sin(t*2+r[3]*3):.75+.25*Math.sin(t*2.4-r[2]*2);const q=Math.min(1,f*5)*Math.max(moc*w*(aura.runy??1),.16*(moc>0));const j=r[1]*W+r[0];EM[j]=Math.max(EM[j],q);EC[j]=1}
 const kaw=[];for(const s of JOD){if(s.k>=(o.ile??99))continue;const k=s.k,a=k/10*TA+t*.38,h=HE(0,1,rozlot),R=62+(k%3)*13,ox=Math.cos(a)*R,oy=Math.sin(a)*R*.27-46+((k*37)%60-30)*.9+Math.sin(t*1.7+k)*3,wy=Math.sin(Math.min(1,rozlot*1.2)*Math.PI)*-10;kaw.push({s:s.n,x:CX+s.x+(ox-s.x)*h+(o.drz?Math.sin(t*50+k)*o.drz:0),y:CY-4+s.y+(oy-s.y)*h+wy*(h<1?1:0),z:h>.3&&Math.sin(a)<0?0:1})}
 kaw.filter(q=>!q.z).forEach(q=>wst(q.s,q.x,q.y));
 const wid=HE(0,1,moc*1.6);
 for(const c0 of JK){const c=o.lift?[c0[0],c0[1]-Math.round(o.lift),c0[2],c0[3],c0[4]]:c0;const j=Math.round(c[1])*W+c[0];let v=c[2]*(.26+.52*wid)*(1+.16*puls*wid),e=wid*(.55+.45*wid);if(c[3]>=0){const f=pek*100-c[3];if(f>0){v=mix2(1,Math.min(1,v+.13),wid);e=1}else if(!wid)v*=.5}else if(pek>0){const f=pek*100-c[4];if(f>0){v=Math.max(v,c[2]*(.3+.3*Math.min(1,f/40)));e=Math.max(e,.45)}}
  const fl=(c[0]*.6+c[1]-t*46)%90;if(wid>.5&&((fl+90)%90)<5)v+=.22;IX[j]=RN.indexOf('mag')*6+Math.max(0,Math.min(5,Math.floor(v*6+(by(c[0],Math.round(c[1]))-.5)*.7)));EM[j]=e>0?e:0;EC[j]=2}
 kaw.filter(q=>q.z).forEach(q=>wst(q.s,q.x,q.y));
 for(const e of o.extra||[])wst(e.s,e.x,e.y,e.f);let lx=-999,ly=0;if(hero){const s=SPR[hero.n];wst(s,hero.x,hero.y,hero.f);lx=Math.round(hero.x)+(hero.f?-1:1)*s.fl[0];ly=Math.round(hero.y)+s.fl[1]}
 for(const e of o.extra2||[])wst(e.s,e.x,e.y,e.f);for(let i=0;i<W*H;i++)if(JF[i]!=255){IX[i]=JF[i];EM[i]=0;EC[i]=3}
 const mig=1+Math.sin(t*13)*.035+Math.sin(t*7.3)*.04,Ik=moc*(1.05+puls*.45)+pek*.16*(1-wid),Rk=70+moc*235+puls*26,FA=[255,150,60],TE=[60,235,180];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x,v=IX[j],i=v%6,b=by(x,y);let c;
  const dl=Math.hypot(x-lx,(y-ly)*1.12)/(112*mig),dk=Math.hypot((x-CX)*.9,y-CYK)/Rk,A=dl<1?(1-dl)**1.5*1.25*(o.lat??1):0,K=dk<1?(1-dk)**1.35*Ik:0,fr=EC[j]==3?.35:1;
  if(EC[j]==2&&EM[j]>=.4){c=RL[(v/6)|0][i]}
  else{const L=(.2+(A+K)*1.02)*fr,q=Math.max(0,Math.min(5,Math.floor((i+.5)*Math.min(1.35,L)+(b-.5)*.8)));c=RL[(v/6)|0][q];const qa=Math.floor(A*fr*5+b)/5*.17,qk=Math.floor(K*fr*5+b)/5*.15;c=[c[0]+FA[0]*qa+TE[0]*qk,c[1]+FA[1]*qa+TE[1]*qk,c[2]+FA[2]*qa+TE[2]*qk]}
  if(EM[j]>0&&EC[j]==0)c=RL[(v/6)|0][i];
  if(EC[j]==1&&EM[j]>.04){const q=Math.max(1,Math.min(5,Math.floor(EM[j]*4.4+b*.8+.6))),m=Mg[q],w=Math.min(1,EM[j]*2.4);c=[c[0]*(1-w)+m[0]*w,c[1]*(1-w)+m[1]*w,c[2]*(1-w)+m[2]*w]}
  if(moc>.02&&EC[j]!=3){const dx=x-CX,dy=y-CYK,d=Math.hypot(dx,dy*.72);let h=d<92?(1-d/92)**2*.5*moc*(1+puls*.5):0;if(aura.promienie!==0&&d<170){const an=Math.atan2(dy,dx),r=vn(an*5+20+t*.22,t*.35,91);if(r>.56)h+=(r-.56)*1.15*(1-d/170)*moc}
   const m0=aura.mgla??.55;if(m0&&y>128){const n=vn(x/26+t*.5,y/8-t*.2,61)*.65+vn(x/9-t*.7,y/4,62)*.35;h+=Math.max(0,n-.46)*1.5*Math.min(1,(y-128)/34)*moc*m0*Math.max(0,1-Math.abs(dx)/190)}
   if(h>0){if(EC[j]==2)h*=.1;const q=Math.floor(h*9+b)/9;c=[c[0]+70*q,c[1]+255*q,c[2]+200*q]}}
  D[j*4]=c[0];D[j*4+1]=c[1];D[j*4+2]=c[2];D[j*4+3]=255}
 const pt=(x,y,c,a=1)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H||EC[y*W+x]==3)return;const j=(y*W+x)*4;for(let q=0;q<3;q++)D[j+q]=D[j+q]*(1-a)+c[q]*a};
 for(let k=0;k<70;k++){const x=(hs(k,40)*W+t*(1+hs(k,41)*3)+Math.sin(t*.6+k)*6)%W,y=(hs(k,42)*190+Math.sin(t*.4+k*2)*8+190)%190,d=Math.hypot(x-lx,y-ly)/110;if(d<1)pt(x,y,RP.fire[4],(1-d)*.75);else if(moc>.2)pt(x,y,Mg[3],moc*.35)}
 for(const f of o.fale||[]){const q=(t-f)/1.35;if(q<=0||q>=1)continue;const R=20+q*210;for(let a=0;a<TA;a+=.5/R*1.6){const x=CX+Math.cos(a)*R,y=CY-2+Math.sin(a)*R*.3;if(y>160&&by(Math.round(x),Math.round(y))<1.1-q)pt(x,y,Mg[q<.4?5:4],.85*(1-q));const Y=CYK+Math.sin(a)*R*.8;if(by(Math.round(x),Math.round(Y))<.55*(1-q))pt(x,Y,Mg[4],.7*(1-q))}}
 if(moc>.05){const ni=aura.iskry??1;for(let k=0;k<110*ni;k++){const c=.16+hs(k,50)*.16,q=(t*c+hs(k,51))%1,a=k*2.4+t*(1.4+hs(k,52)),R=(52-q*34)*(.6+hs(k,53)*.7),x=CX+Math.cos(a)*R,y=CY-q*118+Math.sin(a)*R*.24;if(Math.sin(a)<0&&Math.abs(x-CX)<13&&q<.8)continue;const w=Math.sin(q*Math.PI)*moc;pt(x,y,Mg[k%3?4:5],w);if(k%4==0){pt(x,y+1,Mg[3],w*.6);pt(x,y+2,Mg[2],w*.4)}}}
 if(aura.blysk){for(let k=0;k<7;k++){const f=Math.floor(t*11)+k*7;if(hs(f,k,3)<.2)continue;let x=CX+(hs(f,1)-.5)*18,y=CYK+(hs(f,2)-.5)*50;const q=kaw[(f*3+k)%10],X=q.x,Y=q.y,n=9;for(let i=1;i<=n;i++){const u=i/n,nx=CX+(X-CX)*u+(hs(f,i,k)-.5)*16*(1-u*.6),ny=y+(Y-y)*(i==n?1:.22)+(hs(f,i,k+9)-.5)*10,l=Math.max(Math.abs(nx-x),Math.abs(ny-y),1);for(let w=0;w<=l;w++){const e=x+(nx-x)*w/l,h=y+(ny-y)*w/l;pt(e,h,Mg[5],1);pt(e+1,h,Mg[5],1);pt(e+2,h,Mg[3],.7);pt(e-1,h,Mg[3],.7);pt(e,h+1,Mg[4],.8)}x=nx;y=ny}}}
 for(let k=0;k<4;k++){const x=[96,160,318,276][k],q=((t*.42+k*.29)%1),y0=[24,20,30,26][k];if(q<.5){const y=y0+(q/.5)**2*(186-y0);pt(x,y,RP.sky[5],.9);pt(x,y-1,RP.sky[4],.7)}else if(q<.62){const r=(q-.5)*60;for(let a=0;a<TA;a+=.3)pt(x+Math.cos(a)*r,187+Math.sin(a)*r*.35,RP.sky[5],.6*(1-(q-.5)/.12))}}
 if(o.iskra>0){const[x,y]=o.dot;for(let a=-4;a<5;a++)for(let b=-4;b<5;b++){const d=Math.hypot(a,b);if(d<1+o.iskra*3)pt(x+a,y+b,Mg[d<1.5?5:4],o.iskra*(1-d/6))}}
 if(o.blysk>0)for(let j=0;j<W*H*4;j+=4){D[j]+=110*o.blysk;D[j+1]+=210*o.blysk;D[j+2]+=180*o.blysk}
 JP.getContext('2d').putImageData(im,0,0);const z=o.zoom??8,cw=g.canvas.width,ch=g.canvas.height;let X=cw/2-(o.kx??200)*z,Y=ch/2-(o.ky??112.5)*z;X=Math.min(0,Math.max(cw-W*z,X));Y=Math.min(0,Math.max(ch-H*z,Y));g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(JP,Math.round(X),Math.round(Y),W*z,H*z);
}
