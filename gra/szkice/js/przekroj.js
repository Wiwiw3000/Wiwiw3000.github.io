const MW=400,GR=118,PH0=100,HALY=632,MH=HALY+225,SX0=92,SX1=128;
const pT=k=>142+k*PH0,pF=k=>216+k*PH0;
let MA,MB,MEA,MEB,MR,MZ=[],MP;
const strop=(x,k)=>pT(k)+(vn(x/13,k*7,81)-.5)*11+(x>SX1?Math.max(0,(x-338)/42)**2*40:Math.max(0,(48-x)/28)**2*40);
const dno=(x,k)=>{let f=pF(k);if(k==4&&x>258&&x<346)f+=11*Math.min(1,Math.min(x-258,346-x)/5);return f};
const pokoj=(x,y,k)=>k>=0&&k<5&&((x>=SX1&&x<374+vn(y/9,k,82)*14)||(x<=SX0&&x>18+vn(y/9,k,83)*10))&&y>strop(x,k)&&y<dno(x,k);
const szyb=(x,y)=>x>=SX0&&x<=SX1&&y>=GR-6;
const TLO=[['dirt','stone',.55],['stone','blue',.93],['stone','moss',.5],['stone','moss',.72],['coat','stone',.8]],SKA=[['dirt','stone',.5],['stone','blue',.96],['stone','moss',.6],['stone','moss',.8],['coat','bark',.62]];
function skala(ot,P){for(let y=GR;y<HALY;y++)for(let x=0;x<MW;x++){const k=Math.max(0,Math.min(4,Math.floor((y-132+(vn(x/22,y/30,84)-.5)*18)/PH0))),kk=Math.floor((y-132)/PH0);
  let a=1e9,b=1e9,n;for(const p of P){if(Math.abs(p[1]-y)>34)continue;const d=(x-p[0])**2+((y-p[1])*1.25)**2;if(d<a){b=a;a=d;n=p}else if(d<b)b=d}const e=Math.sqrt(b)-Math.sqrt(a);
  if(szyb(x,y)){const s=Math.sin((x-SX0)/(SX1-SX0)*3.14);set(x,y,ink('stone',.12+s*.2+(y%9<1?-.08:0)+nz(x,y,3,.14)-(e<1?.08:0),x,y));continue}
  if(ot&&pokoj(x,y,kk)){const[c,d,q]=TLO[kk];
   if(kk==3){const r=Math.floor((y-pT(3))/8),z=x+(r&1)*7,B=Math.floor(z/14);set(x,y,ink(vn(x/11,y/8,85)>.72?'moss':'stone',.44+(mo(y-pT(3),8)<1||mo(z,14)<1?-.2:0)+(hs(B,r,86)-.5)*.26+nz(x,y,4,.16),x,y));continue}
   set(x,y,ink(vn(x/10,y/7,85+kk)>q?d:c,.42+n[2]*.26+(x-n[0])*.012-(y-n[1])*.018+(e<1.1?-.2:0)+nz(x,y,6,.18),x,y));continue}
  const[c,d,q]=SKA[k],bl=(i,j)=>szyb(x+i,y+j)||(ot&&pokoj(x+i,y+j,Math.floor((y+j-132)/PH0)));let v=.3+n[2]*.2+(x-n[0])*.012-(y-n[1])*.016+(e<1.2?-.17:0)+nz(x,y,7,.16),r=vn(x/14,y/7,87)>q?d:c;
  if(bl(0,-1)||bl(0,-2)){v=.86;if(kk==2||k==3)r='moss'}else if(bl(0,-3)||bl(0,-4))v=.6;else if(bl(-1,0)||bl(1,0)||bl(-2,0)||bl(2,0))v=.6;else if(bl(0,1)||bl(0,2))v=.14;
  if(y-GR<4){r=y-GR<3?'moss':'dirt';v=.62-(y-GR)*.08}
  set(x,y,ink(r,v,x,y))}}
function ozdPieter(){
 const bal=(x,k)=>{const y=pF(k),t=Math.max(strop(x-14,k),strop(x+14,k))+3;for(const s of[-1,1])part(limb([x+s*15,y,x+s*15,t],2.6,2.4),'wood',(a,b,p)=>rnde(.5)(p)+logTex(b,a,3),{ao:.4});part(limb([x-20,t,x+20,t],3,3),'wood',(a,b,p)=>rnde(.58)(p)+nz(a>>1,b,4,.3),{ao:.4});for(const s of[-1,1])ln(x+s*13,t+12,x+s*5,t+3,'wood',3)};
 const lat=(x,y)=>{ln(x,y-8,x,y,'stone',3);box(x-3,y,7,1,'stone',4);box(x-2,y+1,5,6,'fire',4,1);box(x-1,y+2,3,4,'fire',5,1);box(x-3,y+7,7,1,'stone',3);light(x,y+4,64,'#ffa63c',1.05)};
 for(const x of[170,246,322])bal(x,0);lat(208,pT(0)+14);lat(286,pT(0)+13);lat(56,pT(0)+16);
 for(let x=SX1;x<372;x+=7)box(x,pF(0)-1,4,2,'wood',3);for(let x=SX1;x<372;x++){px(x,pF(0)-3,'stone',5);px(x,pF(0)-2,'stone',2)}
 kamie(366,pF(0),8);kamie(146,pF(0),6);beczka(40,pF(0));skrz(56,pF(0)-1,7);skrz(74,pF(0)-1,6);klody(44,pF(0)-9,2);
 const k1=pF(1);[[150,8,5,24,'blue',-3],[158,8,3,14,'blue',2],[232,2,6,34,'blue',-4],[244,2,4,22,'mag',3],[224,2,3,14,'blue',-3],[330,4,7,40,'blue',3],[318,4,4,24,'blue',-4],[344,4,4,20,'mag',5],[362,3,3,14,'blue',2],[40,2,5,28,'blue',-3],[52,2,3,16,'mag',3],[32,2,3,13,'blue',-3]].forEach(([x,y,w,h,r,l])=>{cry(x,k1+2,w,h,r,l);light(x,k1-h*.6,20+h,r=='mag'?'#4fffc0':'#3cc4ff',.62)});
 for(const[x,h,r]of[[180,20,'blue'],[190,12,'mag'],[272,26,'blue'],[284,15,'blue'],[262,12,'mag'],[70,18,'blue']]){const y=strop(x,1)-1;part(poly([[x-3,y],[x+3,y],[x+2,y+h*.6],[x,y+h],[x-2,y+h*.6]]),r,(a,b,p)=>.85-p.f*.5,{e:1});light(x,y+h,30,r=='mag'?'#4fffc0':'#3cc4ff',.6)}
 bal(204,1);
 const k2=pF(2);for(let i=0;i<34;i++){const x=150+hs(i,60)*226;part(ell(x,k2-1,3+hs(i,61)*5,2+hs(i,62)*2),'stone',(a,b,p)=>rnde(.45)(p)+nz(a,b,i,.2))}for(let x=136;x<258;x+=22)part(limb([x,k2,x,k2-29],2,1.8),'wood',(a,b,p)=>rnde(.42)(p));part(poly([[130,k2-31],[262,k2-31],[262,k2-27],[130,k2-27]]),'wood',(a,b)=>.6+(mo(a,9)<1?-.25:0)+nz(a>>1,b,3,.2),{ao:.4});for(let i=0;i<5;i++)box(SX1-2+i*0,k2-5-i*6,8,2,'wood',4);lat(178,k2-60);light(334,k2-30,56,'#4fc4ea',.8);light(262,k2-44,50,'#4fffc0',.5);
 for(let i=0;i<26;i++){const x=140+hs(i,63)*230,y=strop(x,2);for(let j=0;j<5+hs(i,64)*20;j++)px(x+Math.sin(j*.4+i)*1.4,y+j,'moss',j%5==4?5:3)}for(const[x,s]of[[352,1.1],[362,.8],[30,1],[42,.7]])mush(x,k2-(x>99?16:0),s,'bone');for(const x of[34,46,58,72])for(let j=0;j<14+hs(x,3)*10;j++)px(x+Math.sin(j*.5+x)*2,k2-j,j>10?'mag':'moss',j>10?4:4,j>10?1:0);light(50,k2-16,40,'#4fffc0',.7);part(ell(356,k2-3,20,13),'stone',(a,b,p)=>rnde(.5)(p)+nz(a,b,2,.2));mush(350,k2-14,1,'bone');light(352,k2-22,36,'#4fffc0',.7);
 const k3=pF(3),kol=(x,h)=>{part(poly([[x-7,k3],[x+7,k3],[x+7,k3-4],[x-7,k3-4]]),'stone',()=>.62);slup(x,k3-3,h,'stone',5);for(let y=8;y<h;y+=7)ln(x-4,k3-y,x+4,k3-y,'stone',2);part(poly([[x-9,k3-h-6],[x+9,k3-h-6],[x+6,k3-h],[x-6,k3-h]]),'stone',()=>.7)};kol(152,54);kol(206,54);kol(302,54);kol(356,24);part(limb([366,k3-3,384,k3-5],5,5),'stone',(a,b,p)=>rnde(.5)(p));
 luk(254,k3,19,46,p=>{const d=Math.hypot(p.x-254,(p.y-k3+26)*.95);px(p.x,p.y,'stone',mo(p.x-254,38)<1||Math.abs(p.x-254)<1?0:hs(p.x>>1,p.y,2)>.7?2:1);if(Math.abs(d-14)<.8||Math.abs(d-9)<.7||(d<9&&Math.abs(Math.sin(Math.atan2(p.y-k3+26,p.x-254)*2.5))<.14))px(p.x,p.y,'mag',4,1)});light(254,k3-26,58,'#4fffc0',1);
 part(ell(254,k3-57,6,5.4),'bone',(x,y,p)=>rnde(.6)(p));box(251,k3-58,2,3,'mag',4,1);box(256,k3-58,2,3,'mag',4,1);
 prz(330,k3,()=>{part(poly([[-12,0],[12,0],[12,-9],[-12,-9]]),'wood',(x,y)=>.5+(mo(x,6)<1?-.2:0));part(poly([[-12,-13],[12,-15],[13,-20],[-10,-20]]),'wood',()=>.6);for(let i=0;i<9;i++)px(-9+i*2.2,-10-hs(i,4)*3,i%3?'fire':'mag',4+i%2,1);light(0,-11,30,'#ffd876',.8)});
 for(const x of[176,184,230,278,286])blit(SPR.candle,x,k3);for(const x of[180,231,282])light(x,k3-10,30,'#ffa63c',.75);
 prz(56,k3,()=>{part(poly([[-14,0],[14,0],[11,-7],[-11,-7]]),'stone',()=>.6);part(poly([[-8,-7],[8,-7],[6,-30],[0,-38],[-6,-30]]),'stone',(x,y,p)=>.34+p.f*.3+nz(x,y,2,.2));part(ell(0,-37,6,6),'bone',(x,y,p)=>rnde(.55)(p));box(-3,-38,2,2,'red',4,1);box(1,-38,2,2,'red',4,1);light(0,-37,28,'#d65a42',.6)});
 const k4=pF(4);[[146,5,22,-3],[154,3,13,3],[362,6,32,3],[374,4,20,4],[352,3,14,-3],[34,5,26,-3],[46,3,15,3],[60,4,20,3]].forEach(([x,w,h,l])=>{cry(x,k4+2,w,h,'fire',l);light(x,k4-h*.6,24+h,'#ff8a2a',.75)});
 for(let k=0;k<9;k++){let x=140+k*27,y=strop(x,4)+4;for(let i=0;i<18+hs(k,9)*24;i++){x+=(hs(i,k,4)-.5)*2;y+=.8;if(pokoj(Math.round(x),Math.round(y),4))px(x,y,'fire',i<12?3:2,1)}}
 part(poly([[254,k4-3],[350,k4-3],[350,k4+1],[254,k4+1]]),'stone',(x,y)=>.55+(mo(x,12)<1?-.25:0)+nz(x,y,2,.2));for(const x of[256,348]){part(limb([x,k4,x,k4-14],2.4,2),'stone',(a,b,p)=>rnde(.55)(p));px(x,k4-15,'fire',5,1)}
 for(let k=0;k<5;k++){const y=pF(k);part(poly([[SX0-3,y],[SX0+3,y],[SX0+3,y+3],[SX0-3,y+3]]),'wood',()=>.6);part(poly([[SX1-3,y],[SX1+3,y],[SX1+3,y+3],[SX1-3,y+3]]),'wood',()=>.6)}
}
const szynyS=(y0,y1)=>{for(const x of[SX0+2,SX1-2]){for(let y=y0;y<y1;y++){px(x,y,'wood',3+(y%11<1?-1:0));px(x+(x<110?1:-1),y,'wood',2)}}for(let y=y0;y<y1;y+=16){ln(SX0+3,y,SX1-3,y+0,'wood',1)}};
function zrobPrzekroj(){
 const P=[];for(let i=0;i<560;i++)P.push([hs(i,270)*430-15,110+hs(i,271)*540,hs(i,272)-.5]);
 const niebo=()=>{for(let y=0;y<GR;y++)for(let x=0;x<MW;x++){const v=.12+y/GR*.5;set(x,y,ink('sky',v,x,y,.9))}for(let i=0;i<60;i++)px(hs(i,1)*MW,hs(i,2)*70,'sky',hs(i,3)>.7?5:4,1);part(ell(330,28,13,13),'bone',(x,y,p)=>.95-(vn(x/4,y/4,3)>.6?.2:0),{flat:1,e:1});for(let r=0;r<2;r++)for(let i=0;i<30;i++){const x=i*15+r*7-10,h=26+hs(i,r,5)*28+(r?0:14);for(let y=0;y<h;y++){const w=(y%9)*.35+y*.16;for(let q=-w;q<=w;q++)px(x+q,GR-h+y,'fir',r?1:0)}}};
 const wierzch=()=>{for(const[x,f]of[[22,'fir'],[384,'fir'],[356,'dead'],[58,'fir']]){const s=SPR[f]||SPR[f+(x%3)];blit(s,x,GR+2)}
  part(poly([[204,GR],[272,GR],[266,GR-5],[210,GR-5]]),'stone',(x,y)=>.55+(mo(x,11)<1?-.2:0)+nz(x,y,3,.2));part(poly([[214,GR-5],[262,GR-5],[257,GR-10],[219,GR-10]]),'stone',(x,y)=>.6+(mo(x+5,11)<1?-.2:0)+nz(x,y,3,.2));for(const x of[196,280])blit(SPR.mono1,x,GR+1);for(const x of[208,268])blit(SPR.candle,x,GR);light(238,GR-24,60,'#4fffc0',1);
  for(const s of[-1,1])part(limb([110+s*28,GR+1,110+s*9,GR-76],2.8,2.2),'wood',(a,b,p)=>rnde(.55)(p)+logTex(b,a,3));for(const y of[20,40,58])ln(110-28+y*.25,GR-y,110+28-y*.25,GR-y,'wood',4);part(poly([[92,GR-76],[128,GR-76],[128,GR-80],[92,GR-80]]),'wood',()=>.6);part(limb([90,GR-80,110,GR-96],2,2),'thatch',()=>.6);part(limb([110,GR-96,130,GR-80],2,2),'thatch',()=>.7)};
 const A=sprite('przekA',MW,HALY,0,0,()=>{niebo();skala(1,P);szynyS(GR,HALY);ozdPieter();wierzch()},0);
 const B=sprite('przekB',MW,HALY,0,0,()=>{niebo();skala(0,P);szynyS(GR,HALY);for(let k=0;k<5;k++)for(const s of[-1,1]){const x=s<0?SX0-4:SX1+4,y=pF(k);for(let i=0;i<9;i++)part(ell(x+s*hs(i,k)*22,y-4-hs(i,k,2)*44,7+hs(i,3)*4,6+hs(i,4)*3),'stone',(a,b,p)=>rnde(.5)(p)+nz(a,b,i,.2));part(limb([x-s*2,y-6,x+s*22,y-44],2,2),'wood',(a,b,p)=>rnde(.6)(p));part(limb([x-s*2,y-44,x+s*22,y-6],2,2),'wood',(a,b,p)=>rnde(.6)(p))}wierzch()},0);
 MA=dek(A);MEA=A.em;MB=dek(B);MEB=B.em;MR=new Uint8Array(MW*HALY);for(let y=0;y<HALY;y++)for(let x=0;x<MW;x++)MR[y*MW+x]=y<GR?2:szyb(x,y)?3:pokoj(x,y,Math.floor((y-132)/PH0))?1:0;
 MP=A.lt.filter(l=>l[1]>0).map(l=>({x:l[0],y:l[1],r:l[2],c:l[3],a:l[4],k:l[1]<GR?-1:Math.floor((l[1]-132)/PH0)}));
 let x=238;for(let y=HALY-1;y>=GR-8;y--){x+=(hs(y,91)-.5)*2.4;x+=(238-x)*.02;MZ.push([Math.round(x),y]);if(y%37==0){let a=x,b=y,s=hs(y,92)>.5?1:-1;for(let i=0;i<14+hs(y,93)*20;i++){a+=s*(.5+hs(i,y)*.8);b-=hs(i,y,3)*1.3;if(b>GR+2)MZ.push([Math.round(a),Math.round(b),y])}}}
 sprite('klatS',40,64,20,60,()=>{part(poly([[-15,-1],[15,-1],[15,3],[-15,3]]),'wood',(x,y)=>.6+(mo(x,6)<1?-.2:0));part(poly([[-15,-50],[15,-50],[15,-53],[-15,-53]]),'wood',()=>.6);for(const s of[-1,1])ln(s*14,-50,s*14,-1,'stone',4);ln(-14,-50,0,-58,'stone',4);ln(14,-50,0,-58,'stone',4)});
 sprite('klatP',40,30,20,26,()=>{ln(-14,-14,14,-14,'stone',5);for(let x=-14;x<=14;x+=7)ln(x,-14,x,-1,'stone',3)});
 sprite('lina',3,16,1,0,()=>{for(let y=0;y<16;y++)px(0,y,'hair',y%3?3:4)},0);
 sprite('kolce',26,18,13,16,()=>{for(let i=-2;i<3;i++)part(poly([[i*5-2,0],[i*5+2,0],[i*5,-13]]),'stone',(x,y,p)=>.5+p.f*.4)});
 sprite('duchP',30,36,15,30,()=>{part(poly([[-8,-2],[-9,-18],[-4,-26],[4,-26],[9,-18],[8,-2],[4,-6],[0,-1],[-4,-6]]),'mag',(x,y,p)=>.42+p.f*.22-(y+26)*.006,{e:1});box(-4,-19,3,4,'sky',0,1);box(2,-19,3,4,'sky',0,1);box(-1,-12,3,3,'sky',0,1)});
 for(const n in SPR)if(/^(kul|ucz|wagon|wiert|klat|lina|kolc|duchP|ulam|kolo\d|shard|skull)/.test(n))dek(SPR[n]);
 sprite('szybH',44,180,22,0,()=>{for(const x of[-16,16])for(let y=0;y<170;y++){px(x,y,'wood',3);px(x+1,y,'wood',2)}for(let y=6;y<168;y+=16)ln(-15,y,15,y,'wood',2);part(poly([[-22,167],[22,167],[22,171],[-22,171]]),'wood',()=>.55)});dek(SPR.szybH);
}
const HALG=plotno(8,8).getContext('2d');
function rysujPrzekroj(o){
 const ky=o.kab,{t,wys,vid=5}=o,y0=Math.max(0,Math.floor(o.y0??0)),y1=Math.min(HALY,Math.ceil(o.y1??HALY)),H=y1-y0,W=MW,cv=o.cv;if(H>0){
 const N=W*H,IX=new Uint8Array(N),EM=new Float32Array(N),SP=new Uint8Array(N),LR=new Float32Array(N),LG=new Float32Array(N),LB=new Float32Array(N);
 const otw=y=>y<GR||Math.floor((y-132)/PH0)<vid;
 for(let y=y0;y<y1;y++){const a=otw(y)?MA:MB,e=otw(y)?MEA:MEB,q=(y-y0)*W;for(let x=0;x<W;x++){const v=a[y*W+x];IX[q+x]=v==255?0:v;EM[q+x]=e[y*W+x]?1:0}}
 for(const z of MZ){if(z[1]<y0||z[1]>=y1)continue;const p=((z[2]??z[1])/90+t*.75)%1,w=Math.max(0,1-Math.abs(p-.5)*4),j=(z[1]-y0)*W+z[0];if(MR[z[1]*W+z[0]]==3)continue;IX[j]=RN.indexOf('mag')*6+Math.min(5,Math.floor(2+w*3+by(z[0],z[1])*.6));EM[j]=1}
 const LS=[];const sw=(x,y,r,c,a,k)=>LS.push({x,y,r,c:typeof c=='string'?hx(c):c,a,k:k??(y<GR?-1:Math.floor((y-132)/PH0))});
 for(const l of MP)if(l.k<vid)LS.push({...l,a:l.a*(l.c[0]>200?1+Math.sin(t*11+l.x)*.05:.85+.2*Math.sin(t*1.7+l.x))});
 const wst=(n,x,y,f=0,m={})=>{const s=SPR[n];x=Math.round(x);y=Math.round(y);if(y-s.ay>y1||y-s.ay+s.h<y0)return;const ix=s.ix||dek(s);for(let b=0;b<s.h;b++){const Y=y+b-s.ay;if(Y<y0||Y>=y1||Y>=(m.po??9999))continue;for(let a=0;a<s.w;a++){const i=b*s.w+(f?s.w-1-a:a),v=ix[i];if(v==255)continue;const X=x+a-(f?s.w-1-s.ax:s.ax);if(X<0||X>=W||(m.a!=null&&by(X,Y)>m.a))continue;const j=(Y-y0)*W+X;IX[j]=v;EM[j]=s.em[i]?1:0;SP[j]=1}}for(const q of s.lt)if((m.a??1)>.5)sw(x+(f?-q[0]:q[0]),y+q[1],q[2],q[3],q[4]*.8)};
 const pk=[];const pt=(x,y,c,a=1)=>pk.push([x,y,c,a]);
 const kop=(x,y,fl,f=0)=>{const i=(t*1.1+f)%1;wst('kulM'+Math.floor(i*10),x,y,fl);if(i<.16)for(let k=0;k<7;k++)pt(x+(fl?-17:17)+(hs(k,Math.floor(t*1.1+f))-.5)*16*i*7,y-4-hs(k,3)*15*Math.sin(i*19),RP.fire[4+k%2])};
 const idz=(z,x0,x1,y,f,v=17)=>{const d=(t*v+f)%((x1-x0)*2),w=d>x1-x0,x=w?2*x1-x0-d:x0+d;wst('kul'+z+Math.floor(d/13.3*10)%10,x,y,w?1:0);return x};
 const stoj=(z,x,y,fl,f=0)=>wst('kul'+z+Math.floor((t*.8+f)%1*8),x,y,fl);
 const wol=(x,y,m)=>{if(m>=1)return;for(let i=0;i<40;i++){const a=i/40*TA+t*.7;if(i%5<3)pt(x+Math.cos(a)*12,y-1+Math.sin(a)*3.4,RP.mag[4],.9*(1-m))}const b=Math.round(Math.abs(Math.sin(t*2.6))*4);for(let r=0;r<5;r++)for(let q=-r;q<=r;q++)pt(x+q,y-16-r-b,RP.mag[r==4||Math.abs(q)==r?3:5],1-m);for(let r=0;r<5;r++)for(let q=-1;q<2;q++)pt(x+q,y-21-r-b,RP.mag[4],1-m);sw(x,y-10,30,'#4fffc0',.6*(1-m))};
 wst('ulam2',238,GR-15+Math.sin(t*1.8)*2);
 if(ky!=null){wst('kolo'+Math.floor(Math.abs(ky*.35))%6,110,GR-66)}
 if(vid>0){const y=pF(0);kop(352,y,0);kop(36+36,y,1,.4);const d=(t*26)%520,w=d>240?Math.max(0,240-(d-260)):d;wst('wagon1',150+Math.min(200,Math.max(0,w*.84)),y-9);idz('N',160,300,y,20);wol(222,y,0)}
 if(vid>1){const y=pF(1);kop(306,y,0,.2);kop(168,y,1,.7);const pr=o.sl??-1;if(pr<0)wol(272,y,0);else{const q=Math.min(1,pr/.7);wol(272,y,q);if(pr<1.1)for(let i=0;i<60;i++){const h=hs(i,5)*60;pt(272+(hs(i,6)-.5)*22,y-h-pr*12,RP.mag[4+i%2],Math.max(0,1-pr))}sw(272,y-18,50,'#4fffc0',Math.max(0,1.3-pr));if(pr>.35)wst(pr<1.2?'kulI0':'kulM'+Math.floor((t*1.1)%1*10),272,y,0,{a:Math.min(1,(pr-.35)*2.2)})}
  for(let i=0;i<5;i++){const x=[150,216,262,300,344][i],q=(t*.5+i*.37)%1,h=pF(1)-strop(x,1);if(q<.6){const u=q/.6;pt(x,strop(x,1)+u*u*h,RP.stone[5]);pt(x+1,strop(x,1)+u*u*h,RP.stone[3]);pt(x,strop(x,1)+u*u*h-1,RP.stone[4])}else for(let j=0;j<6;j++)pt(x+(j-2.5)*(q-.6)*16,y-1-Math.sin((q-.6)*7.8)*5*hs(j,i),RP.stone[4],1-(q-.6)*2.4)}
  for(let i=0;i<26;i++){const w=Math.sin(t*2.2+i*1.7);if(w>.8){const x=140+hs(i,7)*236,yy=strop(x,1)+6+hs(i,8)*58;for(let q=-2;q<3;q++){pt(x+q,yy,RP.blue[Math.abs(q)>1?3:5],(w-.8)*5);pt(x,yy+q,RP.blue[Math.abs(q)>1?3:5],(w-.8)*5)}}}}
 const wl=pF(2)-19+Math.sin(t*.8)*3;
 if(vid>2){const y=pF(2);idz('W',196,236,y-31,0,11);stoj('I',246,y-31,0,.3);wol(160,y-31,0);
  for(let i=0;i<22;i++){const x=270+(i%11)*7+hs(i,3)*4,h=10+hs(i,4)*24;for(let j=0;j<h;j++){const X=x+Math.sin(t*1.5+j*.17+i)*j*.12;pt(X,y-j,j>h-4?RP.mag[4+(j&1)]:RP.moss[3+(j&1)],1)}if(i%4==0)sw(x,y-h,22,'#4fffc0',.5)}
  for(let j=0;j<60;j++)for(let q=0;q<13;q++){const yy=strop(334,2)+j,n=vn(q*.9,(j-t*70)/7,7);if(yy<wl&&n>.26)pt(328+q,yy,q<1||q>11?RP.sky[5]:n>.66?[214,240,234]:n>.46?[132,196,194]:[74,136,142],.9)}for(let i=0;i<22;i++){const q=(t*1.4+hs(i,1))%1;pt(334+(hs(i,2)-.5)*30*q,wl-Math.sin(q*3.14)*12*hs(i,3),[200,236,230],1-q)}
  for(let i=0;i<3;i++){const x=[158,222,300][i],q=(t*.6+i*.4)%1,h=strop(x,2);if(q<.6)pt(x,h+(q/.6)**2*(wl-h),RP.sky[5])}
  for(const x of[28,40,52,66])pt(x+Math.sin(t+x)*5,y-20-((t*7+x*3)%26),RP.mag[4],.8)}
 if(vid>3){const y=pF(3);stoj('K',228,y,0,.1);stoj('K',282,y,1,.6);const u=(t*.55)%1,h=u<.1?u*10:u<.45?1:u<.55?(.55-u)*10:0;if(h>0)wst('kolce',184-4,y+14-h*14,0,{po:y});wol(316-8,y,0);
  const dx=230+Math.sin(t*.5)*78,dy=y-32+Math.sin(t*1.4)*5;wst('duchP',dx,dy,0,{a:.62+.2*Math.sin(t*3)});sw(dx,dy-14,34,'#4fffc0',.7);
  for(let i=0;i<14;i++){const q=(t*.22+hs(i,4))%1;pt(254+Math.sin(i*2+t)*16,y-4-q*50,RP.mag[4],Math.sin(q*3.14))}}
 if(vid>4){const y=pF(4),r=Math.sin(t*47)*.7;wst('wiert'+Math.floor(t*16%4),216+r,y);sw(216,y-22,44,'#ff4a22',.5+.4*Math.sin(t*5));for(let i=0;i<10;i++){const p=(t*1.6+i/10)%1;pt(216+(hs(i,4)-.5)*34*p,y-3-Math.sin(p*3.1)*13*hs(i,5),RP.fire[3+i%3])}for(let i=0;i<20;i++){const p=(t*.5+i/20)%1;pt(216+Math.sin(p*7+i)*5*p+(i%3-1)*3,y-54-p*16,RP.stone[5],(1-p)*.7)}kop(340,y-3,0,.3);idz('N',150,190,y,5,13);wol(290,y-3,0);sw(302,y,120,'#ff7a22',1.1)}
 const kab=(yy)=>{for(let y=GR-66;y<yy-58;y+=16)wst('lina',110,y);wst('klatS',110,yy);if(o.hero!==0){const s=SPR.uczI0,n='uczI'+Math.floor(t*1.2%1*8);wst(n,107,yy-1);const f=SPR[n].fl;sw(107+f[0],yy-1+f[1],96,'#ffa63c',1.35,-9)}wst('klatP',110,yy)};if(ky!=null)kab(ky);
 for(const l of LS){const a0=Math.max(0,Math.floor(l.x-l.r)),a1=Math.min(W-1,Math.ceil(l.x+l.r)),b0=Math.max(y0,Math.floor(l.y-l.r)),b1=Math.min(y1-1,Math.ceil(l.y+l.r));for(let y=b0;y<=b1;y++){const kk=y<GR?-1:Math.floor((y-132)/PH0),in_=l.k==-9||l.k==kk?1:.4;for(let x=a0;x<=a1;x++){const d=Math.hypot(x-l.x,y-l.y)/l.r;if(d>=1)continue;const j=(y-y0)*W+x,m=MR[y*W+x],q=(1-d)**1.4*l.a*(SP[j]?1:m==0?.55:in_);LR[j]+=q*l.c[0]/255;LG[j]+=q*l.c[1]/255;LB[j]+=q*l.c[2]/255}}}
 const im=new ImageData(W,H),D=im.data;
 for(let y=y0;y<y1;y++)for(let x=0;x<W;x++){const j=(y-y0)*W+x,v=IX[j],i=v%6,b=by(x,y),m=MR[y*W+x],R=RL[(v/6)|0];let c;if(EM[j])c=R[i];else{const l=(LR[j]+LG[j]+LB[j])/2.1,L=(SP[j]?.98:m==2?.8:m==0?.7:m==1?.62:.45)+l*.8,q=Math.max(0,Math.min(5,Math.floor((i+.5+(SP[j]?.35:0))*Math.min(1.4,L)+(b-.5)*.8)));c=R[q];const T=v=>Math.floor(Math.min(1.3,v)*7+b)/7*42;c=[c[0]+T(LR[j]),c[1]+T(LG[j]),c[2]+T(LB[j])]}
  if(vid>4&&m==1&&y>pF(4)+1+Math.sin(x*.2+t*2)*.8&&y<pF(4)+12&&x>250){const n=vn(x/9+t*.35,y/3-t*.3,41)*.6+vn(x/4-t*.5,y/2,42)*.4;c=RP.fire[Math.max(1,Math.min(5,Math.floor(n*6.6+(b-.5))))]}
  D[j*4]=c[0];D[j*4+1]=c[1];D[j*4+2]=c[2];D[j*4+3]=255}
 for(const[x0,yy,c,a]of pk){const x=Math.round(x0),y=Math.round(yy);if(x<0||x>=W||y<y0||y>=y1||MR[y*W+x]==0&&y>GR&&c[1]<250&&a==1&&y%PH0>90)continue;const j=((y-y0)*W+x)*4,q=Math.max(0,Math.min(1,a));for(let k=0;k<3;k++)D[j+k]=D[j+k]*(1-q)+c[k]*q}
 if(vid>4)for(let i=0;i<46;i++){const q=(t*(.2+hs(i,1)*.25)+hs(i,2))%1,x=Math.round(262+hs(i,3)*80+Math.sin(t*2+i)*6),y=Math.round(pF(4)-q*66);if(y<y0||y>=y1||!pokoj(x,y,4))continue;const j=((y-y0)*W+x)*4,c=RP.fire[q<.4?4:q<.75?3:2];D[j]=c[0];D[j+1]=c[1];D[j+2]=c[2]}
 if(vid>2&&y1>wl&&y0<pF(2)){const K=D.slice();for(let y=Math.max(y0,Math.floor(wl));y<Math.min(y1,pF(2));y++)for(let x=132;x<392;x++){if(MR[y*W+x]!=1)continue;const d=y-wl,j=((y-y0)*W+x)*4,sx=Math.max(132,Math.min(390,Math.round(x+Math.sin(y*.9+t*3)*(.4+d*.05)))),ry=Math.round(2*wl-y),e=ry>=y0?((ry-y0)*W+sx)*4:j,k=((y-y0)*W+sx)*4,n=d<1.4+Math.sin(x*.3+t*2)*.5;for(let q=0;q<3;q++){const w=[22,92,108][q];D[j+q]=n?[120,190,186][q]:K[k+q]*.74+K[e+q]*.3+w*.3}if(!n&&vn(x/14+t*.6,y/2.2+t*.2,43)>.77){D[j]+=26;D[j+1]+=60;D[j+2]+=56}}
  const ex=300-((t*9)%150),ey=pF(2)-8;if(ex>150){for(let a=-16;a<17;a++)for(let b=-5;b<6;b++){const Y=ey+b,X=Math.round(ex+a);if(Y<y0||Y>=y1||Y>=pF(2)||Y<wl+2||(a/16)**2+(b/5.5)**2>1-by(X,Y)*.25)continue;const j=((Y-y0)*W+X)*4;D[j]*=.35;D[j+1]*=.45;D[j+2]*=.5}if(Math.sin(t*1.3)>-.9)for(const a of[-11,-6])for(const b of[0,1]){const X=Math.round(ex+a),Y=ey-1+b;if(Y<y0||Y>=y1)continue;for(const q of[0,1]){const j=((Y-y0)*W+X+q)*4;D[j]=168;D[j+1]=255;D[j+2]=220}}}}
 cv.getContext('2d').putImageData(im,0,y0)}
 if((o.y1??MH)>HALY){const h=o.hala||{},E=[{s:SPR.szybH,x:110,y:-2}];if(ky!=null&&ky>HALY-10){for(let y=0;y<ky-HALY-58;y+=16)E.push({s:SPR.lina,x:110,y});E.push({s:SPR.klatS,x:110,y:ky-HALY})}for(const[x,y,f,p]of[[168,196,0,.1],[206,212,0,.5],[300,204,1,.3],[330,190,1,.8]])E.push({s:SPR['kulK'+Math.floor((t*.8+p)%1*8)],x,y,f});
  rysujJaskinie(HALG,{t:t+20,moc:.72,pek:1,fala:9,rozlot:1,lift:13,puls:.5+.5*Math.sin(t*2.6),fale:[],aura:{runy:1.6,zyly:.8,mgla:.9,iskry:1.5,blysk:o.blysk},...h,extra:E,hero:ky!=null&&ky>HALY-10&&o.hero!==0?{n:o.hx?'uczW'+Math.floor(o.hx/20*12)%12:'uczI'+Math.floor(t*1.2%1*8),x:107+(o.hx||0),y:ky-HALY-1+(o.hx?Math.min(6,o.hx*.3):0)}:null});cv.getContext('2d').drawImage(JP,0,HALY);const g=cv.getContext('2d');for(let y=0;y<10;y++)for(let x=0;x<MW;x++)if(!(x>SX0&&x<SX1)&&by(x,y)>y/10){g.fillStyle='#0a1015';g.fillRect(x,HALY+y,1,1)}}
}
