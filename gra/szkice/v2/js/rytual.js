const RW=320,RH=180,RF=148,AX=180;
const EZ=[['moss','#86d05e'],null,['blue','#4fc4ea'],['cloth','#b07ae0'],['fire','#ff8a2a']],EMC={strah:['cloth','#b07ae0'],smutok:['blue','#4fc4ea'],hniv:['red','#f2603a'],spokij:['bone','#f0e2a0']};
let RT=[],krysz;
function zrobRytual(){
 const P=[];for(let i=0;i<150;i++)P.push([hs(i,470)*350-15,hs(i,471)*200-10,hs(i,472)-.5]);
 for(const k0 of[0,1,2,3,4,6]){const k=k0==6?1:k0,s=sprite('rt'+k0,RW,RH,0,0,()=>{const[c,d,q]=TLO[k];
  for(let y=0;y<RH;y+=HS)for(let x=0;x<RW;x+=HS){let a=1e9,b=1e9,n;for(const p of P){const e=(x-p[0])**2+((y-p[1])*1.15)**2;if(e<a){b=a;a=e;n=p}else if(e<b)b=e}const e=Math.sqrt(b)-Math.sqrt(a),st=10+vn(x/15,k,5)*13+Math.max(0,Math.abs(x-160)-118)**2*.022,kr=Math.max(0,Math.abs(x-160)-148+vn(y/9,k,3)*12);
   if(y<st||kr>0){set(x,y,ink(d=='blue'?'stone':d=='stone'?c:'stone',.12+n[2]*.1+(e<1.2?-.06:0)+(y>st-2&&kr<=0?-.05:0),x,y));continue}
   if(y>=RF){const g=(y-RF)/32;set(x,y,ink(vn(x/18,y/5,33+k)>.62?d:k==0?'dirt':c,.5+(vn(x/15,y/3.2,31)-.5)*.4+(y-RF<2?.2:0)-g*.18+nz(x,y,2,.12),x,y));continue}
   if(k==3){const r=Math.floor(y/10),z=x+(r&1)*9,B=Math.floor(z/18);set(x,y,ink(vn(x/11,y/8,85)>.74?'moss':'stone',.42+(mo(y,10)<1||mo(z,18)<1?-.2:0)+(hs(B,r,86)-.5)*.24+nz(x,y,4,.16),x,y));continue}
   set(x,y,ink(vn(x/10,y/7,85+k)>q?d:c,.42+n[2]*.26+(x-n[0])*.011-(y-n[1])*.017+(e<1.1?-.2:0)+nz(x,y,6,.18),x,y))}
  if(k==0)for(let i=0;i<9;i++){let x=20+i*36,y=12;const l=20+hs(i,7)*46;for(let j=0;j<l;j++){x+=(hs(j,i,4)-.5)*1.8;y+=1;const w=2.4*(1-j/l);for(let q=-w;q<=w;q++)px(x+q,y,'wood',q<0?3:2)}}
  if(k==2)for(let i=0;i<24;i++){const x=20+hs(i,63)*280;for(let j=0;j<8+hs(i,64)*26;j++)px(x+Math.sin(j*.4+i)*1.4,12+j,'moss',j%5==4?5:3)}
  if(k==3)for(const x of[60,100,262,300]){for(let y=10;y<44+x%30;y+=4){box(x,y,2,3,'stone',4);px(x+1,y+3,'stone',2)}}
  if(k==4)for(let i=0;i<12;i++){let x=20+i*26,y=20+hs(i,3)*60;for(let j=0;j<30;j++){x+=(hs(j,i,4)-.5)*2.4;y++;if(y<RF)px(x,y,'fire',j<20?3:2,1)}}
  if(k0==1){for(const[x,w,h,r,l]of[[262,8,50,'blue',3],[280,6,34,'blue',5],[246,5,26,'blue',-4],[270,4,20,'mag',1],[36,6,30,'blue',-3],[48,4,18,'mag',3]])cry(x,RF+3,w,h,r,l);for(const[x,h]of[[90,26],[104,16],[180,30],[194,18],[220,14]])part(poly([[x-4,14],[x+4,14],[x,14+h]]),'blue',(a,b,p)=>.85-p.f*.5,{e:1})}
  for(const x of k==1?[]:[26,296]){part(limb([x,RF+4,x,RF-34],2.4,2),'wood',(a,b,p)=>rnde(.5)(p));part(poly([[x-5,RF-34],[x+5,RF-34],[x+3,RF-28],[x-3,RF-28]]),'stone',()=>.6)}
 },0);RT[k0]=dek(s);RT[k0].em=s.em}
 const mat=k=>k==4?'coat':'stone';
 for(const k of[0,2,3,4])for(let l=1;l<4;l++)sprite('A'+k+l,170,136,85,126,()=>{const m=mat(k),c=EZ[k][0],T=(w,y,h,j)=>part(poly([[-w,y],[w,y],[w-4,y-h],[-w+4,y-h]]),(x,q)=>k==0&&vn(x/6,q/4,j)>.68?'moss':m,(x,q)=>.58+(mo(x+j*7,13)<1?-.22:0)+nz(x,q,j,.2)-(q-y+h)*.012,{rim:.26});
  const slu=(x,h)=>{slup(x,0,h,m,4);part(poly([[x-7,-h],[x+7,-h],[x+5,-h-5],[x-5,-h-5]]),m,()=>.66);for(let y=8;y<h-4;y+=9){box(x-1,-y,2,4,c,5,1);px(x+1,-y,c,4,1)}
   if(k==0){tuft(x-3,-h-4,5,3);tuft(x+3,-h-4,5,3);mush(x,-h-4,.8)}if(k==2){part(ell(x,-h-6,8,3.4),'stone',(a,b,p)=>rnde(.6)(p));part(ell(x,-h-7,6,1.8),'blue',()=>.9,{e:1})}if(k==3){part(ell(x,-h-10,5.4,5.4),'bone',(a,b,p)=>rnde(.6)(p));box(x-3,-h-11,2,3,'cloth',5,1);box(x+1,-h-11,2,3,'cloth',5,1);box(x-2,-h-6,5,2,'bone',2)}if(k==4){part(poly([[x-7,-h-5],[x+7,-h-5],[x+9,-h-12],[x-9,-h-12]]),'coat',()=>.6);box(x-7,-h-13,15,2,'fire',4,1)}light(x,-h-8,40,EZ[k][1],.8)};
  if(l==3){for(const s of[-1,1]){part(limb([s*30,-14,s*74,-60,s*22,-112],7,2.4),k==0?'wood':k==3?'bone':m,(a,b,p)=>rnde(.5)(p)+nz(a,b,3,.24),{rim:.26});for(let i=1;i<8;i++){const q=Q([s*30,-14,s*74,-60,s*22,-112],i/8.6);box(q[0]-1,q[1]-2,3,4,c,5,1);px(q[0]+s*2,q[1],c,4,1)}light(s*48,-60,46,EZ[k][1],.8)}}
  if(l>1){T(l==3?66:56,0,7,1);T(l==3?52:44,-7,6,2)}
  const b0=l>1?-13:0;part(poly([[-26,b0],[26,b0],[20,b0-7],[-20,b0-7]]),(x,q)=>k==0&&vn(x/6,q/4,4)>.6?'moss':m,(x,q)=>.6+nz(x,q,4,.24)+(l==1&&Math.abs(x+q*2-4)<1.4?-.3:0),{rim:.26});part(poly([[-10,b0-7],[10,b0-7],[8,b0-18],[13,b0-23],[-13,b0-23],[-8,b0-18]]),m,(x,y,p)=>.38+p.f*.4+nz(x,y,2,.14));
  if(l>1)for(let i=-3;i<4;i++){box(i*12-1,-5,2,4,c,l>2?5:4,1);px(i*12+1,-4,c,4,1)}
  if(l>1)for(const s of[-1,1])slu(s*(l==3?84-24:46),l==3?30:26);
  if(l==1){for(const s of[-1,1])part(ell(s*32,-2,6,4),m,(x,y,p)=>rnde(.5)(p)+nz(x,y,3,.2));if(k==0){mush(36,-4,1);tuft(-34,-4,6,3)}if(k==2)part(ell(33,-5,4,1.4),'blue',()=>.9,{e:1});if(k==3){part(ell(-34,-7,4.4,4.4),'bone',(x,y,p)=>rnde(.6)(p));box(-36,-8,2,2,'sky',0);box(-33,-8,2,2,'sky',0)}if(k==4){cry(34,-2,3,13,'fire',2)}}
  light(0,b0-34,40+l*22,EZ[k][1],.5+l*.24)});
 const BR=poly([[0,0],[-8,-12],[-9,-27],[-2,-42],[3,-40],[9,-27],[8,-12]]),PEK=[[-3,-40,1,-30],[1,-30,-5,-22],[-5,-22,2,-14],[2,-14,-1,-4],[1,-30,7,-25],[-5,-22,-8,-18],[2,-14,7,-12]];
 krysz=(n,o)=>sprite(n,30,50,15,45,()=>{part(BR,(x,y)=>{if(!o.c)return'stone';return y<-42*(o.f??1)?(o.c=='blue'?'stone':'blue'):o.c},(x,y,p)=>{const v=(x<-4?.62:x<2?.9:x<6?.6:.42)+(y<-28?.08:0);return o.c?(y>=-42*(o.f??1)?v+.06+(o.v||0):v):v*.8+.12},{});for(const p of BR.values()){const q=Math.floor((p.y+OY)*HK)*W+Math.floor((p.x+OX)*HK);if(o.c&&p.y>=-42*(o.f??1))em[q]=1;if(!o.c)if(p.f>.3&&p.f<.72&&p.y<-9&&p.y>-33&&(p.f>.36&&p.f<.66||by(p.x,p.y)<.6))px(p.x,p.y,'stone',by(p.x,p.y)<.4?1:0)}if(o.r){for(const p of ell(0,-21,5.4,12).values())px(p.x,p.y,o.r,Math.hypot(p.u,p.v)<.5?5:Math.hypot(p.u,p.v)+by(p.x,p.y)*.3<.95?4:3,1)}
  if(o.d){for(const p of ell(0,-20,5,8).values())if(by(p.x,p.y)<1.15-Math.hypot(p.u,p.v))px(p.x,p.y,'mag',Math.hypot(p.u,p.v)<.6?5:4,1);box(-3,-23,2,3,'sky',0,1);box(2,-23,2,3,'sky',0,1);box(-1,-17,3,3,'sky',0,1)}
  for(const l of PEK)ln(...l,o.c?o.c:'sky',o.c?5:0,o.c?1:0);if(o.c)light(0,-20,30+34*(o.f??1),o.lc,.9*(o.f??1));if(o.r)light(0,-20,60,o.rc,.8);if(o.d)light(0,-20,44,'#4fffc0',.9)});
 krysz('Kt',{});krysz('Kd',{d:1});for(const k of[0,2,3,4]){for(let i=1;i<9;i++)krysz('K'+k+'f'+i,{c:EZ[k][0],lc:EZ[k][1],f:i/8});for(const e in EMC)krysz('K'+k+e,{c:EZ[k][0],lc:EZ[k][1],r:EMC[e][0],rc:EMC[e][1]})}
 sprite('Kp',36,34,18,30,()=>{cry(-7,0,4,16,'blue',-3);cry(6,0,4,19,'blue',3);cry(0,1,5,25,'blue',0);light(0,-12,30,'#3cc4ff',.7)});sprite('Kpm',14,20,7,17,()=>{cry(0,0,3.4,14,'blue',1);light(0,-7,20,'#3cc4ff',.6)});
 const mas=(n,fn)=>sprite('M'+n,22,26,11,14,()=>{const[r,c]=EMC[n];part(n=='hniv'?poly([[-8,-7],[-10,-12],[-4,-8],[4,-8],[10,-12],[8,-7],[7,4],[0,10],[-7,4]]):ell(0,0,7.4,n=='strah'?10:8.6),r,(x,y,p)=>(n=='smutok'?.66:.9)-(x>3?.16:0)-(y>5?.12:0),{e:1});fn((x,y,w,h)=>box(x,y,w,h,'sky',0,1));light(0,0,30,c,.7)});
 mas('strah',b=>{b(-5,-5,4,5);b(2,-5,4,5);b(-2,2,5,6)});mas('smutok',b=>{b(-5,-2,3,3);b(3,-2,3,3);b(-6,-4,1,1);b(-5,-5,2,1);b(-3,-6,1,1);b(6,-4,1,1);b(4,-5,2,1);b(3,-6,1,1);b(-2,4,5,1);b(-3,5,1,1);b(3,5,1,1);for(const x of[-4,4]){box(x,1,1,6,'blue',2,1);box(x-1,5,2,2,'blue',2,1)}});mas('hniv',b=>{b(-6,-4,2,1);b(-5,-3,4,3);b(4,-4,2,1);b(2,-3,4,3);b(-3,4,7,3);box(-2,4,1,1,'bone',5,1);box(0,4,1,1,'bone',5,1);box(2,4,1,1,'bone',5,1)});mas('spokij',b=>{b(-5,-2,1,1);b(-4,-1,2,1);b(-2,-2,1,1);b(2,-2,1,1);b(3,-1,2,1);b(5,-2,1,1);b(-3,3,1,1);b(-2,4,5,1);b(3,3,1,1)})
}
function rysujRytual(o){
 const{t,el,cv}=o,W=RW,H=RH,N=W*H,IX=new Uint8Array(N),EM=new Uint8Array(N),SP=new Uint8Array(N),LR=new Float32Array(N),LG=new Float32Array(N),LB=new Float32Array(N),B=RT[o.tl??el];
 for(let i=0;i<N;i++){IX[i]=B[i]==255?0:B[i];EM[i]=B.em[i]}
 const LS=[],sw=(x,y,r,c,a)=>a>0&&LS.push([x,y,r,typeof c=='string'?hx(c):c,a]),dx=o.drz?Math.round(Math.sin(t*61)*o.drz):0;
 const wst=(n,x,y,f=0,m={})=>{const s=SPR[n];if(!s)throw n;x=Math.round(x)+dx;y=Math.round(y);const ix=s.ix||dek(s),a0=m.a??1;for(let b=0;b<s.h;b++){const Y=y+b-s.ay;if(Y<0||Y>=H||Y>=(m.po??999))continue;for(let a=0;a<s.w;a++){const i=b*s.w+(f?s.w-1-a:a);let v=ix[i];if(v==255)continue;const X=x+a-(f?s.w-1-s.ax:s.ax);if(X<0||X>=W||(a0<1&&by(X,Y)>a0))continue;const j=Y*W+X;if(m.map){const r=RN[(v/6)|0];if(m.map[r])v=RN.indexOf(m.map[r])*6+v%6}if(m.cien){v=RN.indexOf(m.cien)*6+Math.min(2,v%6)}IX[j]=v;EM[j]=s.em[i]?1:0;SP[j]=1}}for(const q of s.lt)sw(x+(f?-q[0]:q[0]),y+q[1],q[2],q[3],q[4]*a0*(m.sw??1))};
 if(o.tl!=null);else if(el!=1)for(const x of[26,296]){sw(x,RF-40,80,EZ[el][1],.75+.08*Math.sin(t*9+x))}else for(const[x,y,r]of[[262,120,80],[40,130,50],[185,30,50],[95,28,44]])sw(x,y,r,'#3cc4ff',.9);
 const pk=[];o.rob({wst,sw,pt:(x,y,c,a=1)=>pk.push([x+dx,y,c,a])});
 if(el!=1&&o.tl==null)for(const x of[26,296])for(let i=0;i<16;i++){const q=(t*1.3+hs(i,x))%1,r=RP[EZ[el][0]];pk.push([x+(hs(i,2,x)-.5)*9*(1-q),RF-35-q*16,r[q<.4?5:q<.7?4:3],1])}
 for(const[lx,ly,r,c,a]of LS)for(let y=Math.max(0,Math.floor(ly-r));y<=Math.min(H-1,ly+r);y++)for(let x=Math.max(0,Math.floor(lx-r));x<=Math.min(W-1,lx+r);x++){const d=Math.hypot(x-lx,y-ly)/r;if(d>=1)continue;const j=y*W+x,q=(1-d)**1.4*a;LR[j]+=q*c[0]/255;LG[j]+=q*c[1]/255;LB[j]+=q*c[2]/255}
 const im=new ImageData(W,H),D=im.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x,v=IX[j],i=v%6,b=by(x,y),R=RL[(v/6)|0];let c;if(EM[j])c=R[i];else{const l=(LR[j]+LG[j]+LB[j])/2.1,L=(SP[j]?1:.6)*(o.amb??1)+l*.85,q=Math.max(0,Math.min(5,Math.floor((i+.5+(SP[j]?.3:0))*Math.min(1.4,L)+(b-.5)*.8)));c=R[q];const T=v=>Math.floor(Math.min(1.4,v)*7+b)/7*44;c=[c[0]+T(LR[j]),c[1]+T(LG[j]),c[2]+T(LB[j])]}D[j*4]=c[0];D[j*4+1]=c[1];D[j*4+2]=c[2];D[j*4+3]=255}
 for(const[x0,y0,c,a]of pk){const x=Math.round(x0),y=Math.round(y0);if(x<0||y<0||x>=W||y>=H)continue;const j=(y*W+x)*4,q=Math.max(0,Math.min(1,a));for(let k=0;k<3;k++)D[j+k]=D[j+k]*(1-q)+c[k]*q}
 if(o.bl>0){const c=hx(o.blc||'#d8ffe8');for(let j=0;j<N;j++)for(let k=0;k<3;k++)D[j*4+k]+=c[k]*o.bl*Math.max(.25,1-Math.hypot(j%W-AX,(j/W|0)-90)/190)}
 cv.getContext('2d').putImageData(im,0,0)
}
