function tuft(x,y,h,c){for(let k=-1;k<2;k++)ln(x+k,y,x+k*2+(k==0?1:0),y-h-(k==0?1:0),'grass',Math.min(5,c+(k==1?1:0)))}
const mush=(x,y,s=1,r='red')=>{part(limb([x,y,x+.5,y-5*s],1.5*s,1.2*s),'bone',(a,b,p)=>rnde(.5)(p));part(poly([[x-5*s,y-4*s],[x-4*s,y-7*s],[x,y-10*s],[x+4*s,y-7*s],[x+6*s,y-4*s]]),r,(a,b,p)=>.4+p.f*.3);px(x-2*s,y-6*s,'bone',5);px(x+2*s,y-7*s,'bone',5);px(x,y-8*s,'bone',4)};
const cry=(x,y,w,h,r,lean=0)=>{const T=[x+lean,y-h],Lx=x-w,Rx=x+w,m=h*.68;part(poly([[Lx*1+w*.25,y],[Lx+lean*.6,y-m],T,[Rx+lean*.6,y-m],[Rx-w*.25,y]]),r,(a,b,p)=>{const c=.42+(b-y)/h*-.12;return p.f<.36?.8+(hs(a>>1,b>>2,5)-.5)*.12-(y-b<h*.2?.2:0):p.f<.68?c+.14:c-.16},{e:1,rim:.2,low:.1,d:.7,ao:.6});ln(x-w*.4+lean*.6,y-m,T[0],T[1]+1,r,5,1)};
const logTex=(x,y,s)=>(vn(x/9,y*1.1,s)-.5)*.3+(hs(x>>2,y,s)>.86?-.13:0);
const nz=(x,y,s,a)=>(vn(x/4,y/4,s)-.5)*a+(hs(x,y,s)-.5)*a*.35;
const wall=(sd,u,v)=>[sd*u,-u*.5-v];
const wpoly=(sd,u0,v0,u1,v1)=>poly([wall(sd,u0,v0),wall(sd,u1,v0),wall(sd,u1,v1),wall(sd,u0,v1)]);
const wput=(sd,u0,v0,w,h,f)=>{for(let u=0;u<w;u++)for(let v=0;v<h;v++){const c=f(u,v);if(c)px(sd*(u0+u),-Math.floor((u0+u)*.5)-v0-v,c[0],c[1],c[2])}};

sprite('hut',110,124,54,112,()=>{
 for(const s of [-1,1]){part(wpoly(s,-1,-3,37,3),'stone',(x,y)=>.36+hs((x+80)>>3,1)*.2+(s>0?.08:0)+(((x+80)%8)==0?-.2:0));
  part(wpoly(s,0,2,36,29),'wood',(x,y)=>{const v=-y-Math.abs(x)*.5,f=((v+40)%5)/5;return .36+(s>0?.1:-.03)+(f<.25?-.2:f>.7?.12:0)+nz(x>>1,v|0,s+2,.25)},{ao:.4});
  for(let i=0;i<5;i++)part(ell(s*36.5,-18-i*5-4,2.4,2.4),'wood',(x,y,p)=>.62-Math.hypot(p.u,p.v)*.25)}
 for(let i=0;i<5;i++)part(ell(0,-4-i*5,2.6,2.4),'wood',(x,y,p)=>.72-Math.hypot(p.u,p.v)*.3);
 const win=(s,u)=>{wput(s,u-1,8,11,12,()=>['wood',1]);wput(s,u,9,9,10,(a,b)=>a==4||b==5?['wood',1,1]:['fire',b>7&&(a<2||a>6)?2:Math.hypot(a-4,b-4)<3?5:Math.hypot(a-4,b-4)<5?4:3,1]);wput(s,u-1,20,11,1,()=>['wood',5]);wput(s,u-2,7,13,1,()=>['wood',4]);wput(s,u-4,9,3,10,(a,b)=>['red',b%4==0?1:2+(a==1)]);wput(s,u+10,9,3,10,(a,b)=>['red',b%4==0?1:2+(a==1)]);light(s*(u+4),-u*.5-14,28,'#ff9a3c',.9);light(s*(u+8),-u*.5+4,26,'#ff9a3c',.7,.5)};
 win(1,13);win(-1,22);
 wput(-1,5,1,12,19,()=>['wood',1]);wput(-1,6,1,10,17,(a,b)=>['fire',b<5?4:Math.abs(a-5)<3?4:3,1]);wput(-1,12,1,5,17,(a,b)=>['wood',b==4||b==13?1:a%2?2:3]);wput(-1,5,19,12,1,()=>['wood',5]);light(-10,3,34,'#ff9a3c',.9,.5);
 part(poly([[-20,-1],[-6,6],[0,3],[-14,-4]]),'stone',(x,y)=>.55+nz(x,y,1,.2));
 OY-=11;part(poly([[12,-92],[22,-92],[22,-56],[12,-56]]),'stone',(x,y)=>{const r=(y+100)>>2;return y%4==0||(x+(r%2)*3)%5==0?.14:.42+(x>17?.14:0)+hs(x>>2,r)*.12});part(poly([[10,-95],[24,-95],[24,-91],[10,-91]]),'stone',()=>.6);ln(13,-96,20,-96,'fire',2,1);
 const hip=crv([0,-13,1,-52,-2,-88]);const LF=[...crv([-47,-37,-20,-50,-9,-87]),...hip.slice().reverse()],RF=[...crv([47,-37,22,-50,6,-90]),...hip.slice().reverse()];
 const th=(s)=>[(x,y)=>vn(x/7,y/5,s+9)+(y<-66?.16:0)+(s<0?.06:0)>.76?'moss':'thatch',(x,y)=>{const e=-13-Math.abs(x)*.5-y+Math.abs(x)*.12,q=e+hs(x,0,s+4)*3,r=Math.floor(q/7),f=q/7-r;return .36+(s>0?.16:-.02)+(hs(x-((y*s*.4)|0),r,s+3)-.5)*.34-(f<.18?.24:0)+(f>.75?.12:0)}];
 let t=th(-1);part(poly(LF),t[0],t[1],{ao:.35,rim:.1});t=th(1);part(poly(RF),t[0],t[1],{ao:.5,rim:.3});
 for(let i=0;i<=46;i+=1)for(const s of [-1,1]){const y=-13-i*.53;ln(s*i,y,s*i,y+1+hs(i,s+3)*5,'thatch',1+(hs(i,s+5)*3|0)+(s>0?1:0))}
 for(let i=0;i<5;i++){ln(-10+i*4,-91,-7+i*4,-85,'wood',4);ln(-7+i*4,-91,-10+i*4,-85,'wood',3)}
 part(limb([-8,-88,-10,-94,-16,-98],1.5,.8),'bone',(x,y,p)=>rnde(.6)(p));part(limb([-6,-88,-4,-95,1,-99],1.5,.8),'bone',(x,y,p)=>rnde(.7)(p));OY+=11;
});
sprite('hutMush',30,20,15,16,()=>{mush(-7,0,.9);mush(0,3,.6,'bone');mush(6,-2,.7)});
sprite('barrel',18,22,9,18,()=>{part(poly([[-6,0],[-7,-6],[-6,-13],[6,-13],[7,-6],[6,0]]),'wood',(x,y,p)=>.34+Math.sin(p.f*3)*.2+p.f*.12+(x%3==0?-.14:0));ln(-6,-3,6,-3,'stone',3);ln(-6,-10,6,-10,'stone',4);part(ell(0,-13,6,2.4),'blue',(x,y,p)=>.25+p.u*.2)});
sprite('logs',36,26,18,20,()=>{for(let r=0;r<3;r++)for(let i=0;i<4-r;i++)part(ell(-11+i*7+r*3.5,-3-r*6,3.4,3.3),'wood',(x,y,p)=>.62-(Math.hypot(p.u,p.v)>.75?.28:0)-(Math.hypot(p.u,p.v)<.35?.12:0))});
const LAN=(n,s)=>sprite(n,14*s,18*s,7*s,2,()=>{ln(0,0,0,3*s,'stone',4);box(-2*s,3*s,4*s+1,1,'wood',5);for(let j=0;j<5*s;j++)for(let i=-2*s;i<=2*s;i++)px(i,4*s+j,Math.abs(i)==2*s?'wood':'fire',Math.abs(i)==2*s?3:Math.abs(i)<s&&j>1?5:4,Math.abs(i)<2*s?1:0);box(-2*s,9*s,4*s+1,1,'wood',4);light(0,6*s,38,'#ff9a3c',.6)});
LAN('lantern',1);

sprite('altar',124,76,62,36,()=>{[[58,29,6],[50,25,1],[42,21,-4]].forEach(([a,b,y],k)=>{const M=ell(0,y+4,a,b);for(const p of ell(0,y,a,b).values())M.set(p.x+','+p.y,p);for(let i=-a;i<=a;i++)for(let j=0;j<4;j++)M.set(i+','+(y+j),{x:i,y:y+j});part(M,(x,c)=>vn(x/7,c/5,k+30)>.76?'moss':'stone',(x,c)=>{const u=x/a,q=(c-y)/b,d=Math.hypot(u,q),t=Math.atan2(q,u);return d>1?.2+nz(x,c,k,.2):.42+u*.1+(Math.floor(t*6)!=Math.floor((t+.03)*6)&&d>.84?-.2:0)+(Math.abs(d-.84)<.02?-.18:0)+hs(Math.floor(t*6),k)*.1+nz(x,c,k,.26)},{ao:.4})});
 for(const p of ell(0,-4,34,17).values())mul(p.x,p.y,.42);const ring=(a,i)=>{for(let t=0;t<6.29;t+=.008)px(Math.cos(t)*a,-4+Math.sin(t)*a/2,'mag',i,1)};ring(35,4);ring(32,2);ring(20,2);const S=[0,1,2,3,4].map(i=>[Math.cos(i*2.513-1.57)*32,-4+Math.sin(i*2.513-1.57)*16]);S.forEach((p,i)=>ln(...p,...S[(i+1)%5],'mag',3,1));for(let i=0;i<16;i++)px(Math.cos(i*.3927)*28,-4+Math.sin(i*.3927)*14,'mag',5,1);light(0,-6,82,'#4fffc0',.75,.55)});
sprite('crystal',28,52,14,50,()=>{const H0=-46;part(poly([[0,H0],[8,-31],[7,-20],[0,0],[-7,-19],[-8,-32]]),'mag',(x,y)=>{const u=x,g=y<-31+Math.abs(u)*.3;return g?(u<-2?.9:u<3?.7:.45):(u<-3?.72:u<2?.95:u<5?.55:.32)},{e:1,rim:.2,low:.05});ln(-8,-31,-2,-29,'mag',5,1);ln(-2,-29,8,-31,'mag',4,1);ln(-2,-29,0,-1,'mag',5,1);light(0,-24,70,'#4fffc0',.75)});
sprite('shard',10,14,5,12,()=>cry(0,0,2,8,'mag',0));
[0,1,2].forEach(k=>sprite('mono'+k,26,58,13,52,()=>{const h=[46,40,34][k],l=[2,-2,1][k];part(poly([[-8,0],[-7+l*.4,-h*.6],[-5+l,-h+3],[l,-h-3],[5+l,-h+5],[7+l*.4,-h*.5],[9,0]]),(x,y)=>vn(x/5,y/6,k+3)+(y>-9?.15:0)>.76?'moss':'stone',(x,y,p)=>.34+p.f*.24+nz(x,y,k+7,.34),{rim:.24});const q=[[[-2,0,-2,8],[-2,0,2,3],[2,3,-2,5]],[[-3,8,0,0],[0,0,3,8],[-2,5,2,5]],[[-3,0,2,4],[2,4,-3,8],[2,0,2,8]]][k];q.forEach(z=>{ln(z[0]+l*.5,-h*.7+z[1],z[2]+l*.5,-h*.7+z[3],'mag',4,1);ln(z[0]+l*.5,-h*.7+12+z[1]*.7,z[2]+l*.5,-h*.7+12+z[3]*.7,'mag',3,1)});light(0,-h*.5,20,'#4fffc0',.6)}));
sprite('candle',8,16,4,13,()=>{part(poly([[-2,0],[-2,-8],[2,-8],[3,0]]),'hair',(x,y,p)=>.5+p.f*.35);light(0,-10,18,'#ff9a3c',.8)});
sprite('skull',12,12,6,9,()=>{part(ell(0,-5,4,3.4),'bone',(x,y,p)=>rnde(.62)(p));box(-2,-3,4,3,'bone',3);box(-3,-6,2,2,'bone',0);box(1,-6,2,2,'bone',0);px(0,-1,'bone',1)});

sprite('mine',150,112,74,92,()=>{const O=[[-68,-8],[-60,-30],[-50,-42],[-44,-58],[-30,-66],[-22,-80],[-6,-84],[4,-78],[18,-80],[28,-64],[42,-56],[50,-38],[62,-26],[68,-6],[52,6],[26,14],[0,14],[-30,10],[-54,2]];const P=[];for(let i=0;i<64;i++)P.push([hs(i,70)*140-70,hs(i,71)*102-86,hs(i,72)-.5]);
 part(poly(O),(x,y)=>vn(x/9,y/6,71)+(y<-52?.16:0)>.74?'moss':'stone',(x,y)=>{let a=1e9,b=1e9,n;for(const p of P){const d=(x-p[0])**2+((y-p[1])*.9)**2;if(d<a){b=a;a=d;n=p}else if(d<b)b=d}const e=Math.sqrt(b)-Math.sqrt(a);return .37+n[2]*.26+(x-n[0])*.016-(y-n[1])*.02+(e<1?-.2:0)+nz(x,y,6,.16)-(y+40)*.0022},{rim:.3});
 const f=(u,v)=>[4+u,12-u*.5-v];
 for(const p of poly([f(0,-2),f(38,-2),f(38,34),f(30,40),f(8,40),f(0,34)]).values()){const d=Math.hypot(p.x-23,(p.y+14)*.8)/22;set(p.x,p.y,RP.blue[d+by(p.x,p.y)*.3<.45?2:d+by(p.x,p.y)*.3<.85?1:0],d<.6?1:0)}light(24,-12,40,'#3cc4ff',1);
 part(poly([f(8,2),f(16,2),f(15,30),f(9,30)]),'blue',()=>.1,{flat:1});cry(17,-4,2,9,'blue',-1);cry(29,-9,2,8,'blue',1);
 for(const u of [-1,37])part(limb([...f(u,-3),...f(u,38)],2.8,2.6),'wood',(x,y,p)=>rnde(.5)(p)+logTex(y,x,3),{ao:.3});
 part(poly([f(-7,36),f(44,36),f(45,43),f(-8,44)]),'wood',(x,y)=>.5+nz(x>>1,(y+x*.5)|0,4,.4),{ao:.3,rim:.25});for(let u=-4;u<43;u+=4){const [x,y]=f(u,35);ln(x,y,x+(hs(u,2)-.5)*2,y+2+hs(u+9,3)*6,'moss',2+(((u+4)/4)%3))}
 const [sx,sy]=f(18,42);for(const s of [-1,1])part(limb([sx+s*3,sy-3,sx+s*13,sy-1-s*2,sx+s*13,sy-13-s*2],1.7,.7),'bone',(x,y,p)=>rnde(.6)(p),{ao:.3});part(poly([[sx-5,sy-5],[sx-3,sy-8],[sx+3,sy-8],[sx+5,sy-5],[sx+3,sy+5],[sx+1,sy+8],[sx-1,sy+8],[sx-3,sy+5]]),'bone',(x,y,p)=>.55+p.f*.3,{ao:.3});box(sx-4,sy-3,3,2,'blue',3,1);box(sx+2,sy-3,3,2,'blue',3,1);light(sx,sy,14,'#3cc4ff',.6)});
sprite('cart',44,44,21,32,()=>{[[-7,-11,2.6,12,'blue',-1],[0,-10,3.4,15,'mag',0],[7,-13,2.6,12,'blue',1],[1,-7,2.4,8,'blue',0]].forEach(q=>cry(...q));part(poly([[-17,-14],[3,-4],[3,7],[-13,-1]]),'wood',(x,y)=>.42+(((y-x*.5+60)|0)%4==0?-.18:0)+nz(x,y,2,.2),{ao:.4});part(poly([[3,-4],[18,-11.5],[15,1],[3,7]]),'wood',(x,y)=>.68+(((y+x*.5+60)|0)%4==0?-.18:0)+nz(x,y,3,.2));for(const d of [0,1]){ln(-17,-14+d,3,-4+d,'stone',5-d);ln(3,-4+d,18,-11+d,'stone',5-d)}ln(3,-3,3,6,'stone',4);for(const q of [[-9,3],[0,8],[8,7],[14,4]])part(ell(q[0],q[1],3,3.2),'stone',(x,y,p)=>.4+(Math.hypot(p.u,p.v)<.4?.4:0));px(-6,-3,'coat',4);px(9,-3,'coat',4);px(11,-5,'coat',3);light(0,-14,28,'#4fd8ff',.7)});
[['cryB','blue','mag'],['cryG','mag','blue']].forEach(([n,a,b])=>sprite(n,34,34,17,28,()=>{cry(-7,1,2.6,10,b,-3);cry(7,1,2.8,13,a,3);cry(0,2,4,22,a,-1);light(0,-8,32,a=='blue'?'#3cc4ff':'#4fffc0',.8)}));

const L=1;const bk=(b,s)=>(x,y,p)=>rnde(b,.4)(p)+(vn(x/1.6,y/5,s)-.5)*.35;
sprite('lesLegs',50,28,25,22,()=>{for(const s of [-1,1]){part(limb([s*6,-19,s*12,-11,s*9,-3],4.6,3.4),'bark',bk(.42,s+4));for(let i=-1;i<2;i++)part(limb([s*9+i*2,-3,s*9+i*4,1+(i==0)],1.7,.8),'bark',bk(.5,i+3));px(s*11,-11,'moss',4);px(s*11+1,-12,'moss',5);px(s*11-1,-11,'moss',3)}});
sprite('lesBody',56,60,28,56,()=>{part(poly([...crv([-18,-33,-19,-16,-8,-5]),...crv([8,-5,19,-16,18,-33]),...crv([18,-33,0,-48,-18,-33])]),'bark',(x,y,p)=>.2+Math.sin(p.f*3.1)*.2+(p.f-.5)*.18+nz(x,y>>2,3,.4),{rim:.28});for(const p of ell(0,-14,6,6).values()){const d=Math.hypot(p.u,p.v);px(p.x,p.y,d<.4?'mag':'moss',d<.4?5:d<.7?4:1,d<.7?1:0)}for(const s of [-1,1])for(let i=0;i<3;i++)ln(s*8,-20+i*5,s*2,-17+i*5,'bark',4);light(0,-14,30,'#8dff6a',.8);
 for(let k=0;k<3;k++)for(let i=-9;i<=9;i++){const a=i/9;if(Math.abs(a)<.3)continue;const y=-37-Math.cos(a*1.4)*5+k*3,l=(19-k*3)*(.6+hs(i,k,5)*.6);part(limb([a*20,y,a*21+hs(i,k)*2-1,y+l],1.7,.5),hs(i,k,8)>.8?'thatch':'moss',(x,q,p)=>.34+k*.1+a*.12+p.u*.2-p.t*.14,{ao:.6})}mush(-15,-41,.8);mush(-10,-43,.6,'bone')});
sprite('lesArm',26,46,8,6,()=>{part(limb([0,0,13,8,11,20],4,2.8),'bark',bk(.46,5),{rim:.25});part(limb([11,19,10,24,12,27],2.9,2.6),'bark',bk(.48,6));part(limb([12,13,16,11,17,7],1.1,.5),'bark',()=>.6);for(let i=0;i<4;i++){part(limb([10+i*1.7,27,9+i*2.4,31,9+i*2,35+(i%2)*2],1.2,.6),'bark',()=>.55);px(9+i*2,36+(i%2)*2,'bone',5)}});
sprite('lesHead',74,46,37,24,()=>{for(const s of [-1,1]){const A=(p,a,b)=>part(limb(p.map((v,i)=>i%2?v:s*v),a,b),'bone',(x,y,q)=>rnde(.5+q.t*.14,.35)(q),{rim:.25});A([4,-4,19,-3,20,-20],1.8,.8);A([14,-7,28,-5,32,-17],1.5,.7);A([19,-12,14,-15,13,-21],1.1,.6);A([26,-8,33,-8,35,-12],1,.6);A([9,-5,10,-10,8,-14],1,.6);for(let i=0;i<4;i++)ln(s*(13+i*4),-6,s*(13+i*4),-3+hs(i,s+3)*5,'moss',3)}
 part(poly([[-7,-4],[-4,-8],[4,-8],[7,-4],[7,2],[4,7],[3,15],[1,18],[-1,18],[-3,15],[-4,7],[-7,2]]),'bone',(x,y,p)=>.52+p.f*.3+nz(x,y,4,.12),{rim:.2});for(const s of [-1,1]){box(s*4-2,-1,4,4,'bone',0);box(s*4-1,0,2,2,'mag',4,1);px(s*4,0,'mag',5,1);light(s*4,1,14,'#a8ff6a',.7)}px(-1,14,'bone',0);px(1,14,'bone',0);ln(1,-8,0,-3,'bone',1);for(const i of [-3,-2,2,3])ln(i*1.6,13-Math.abs(i),i*1.7,18+hs(i+5,1)*4,'moss',3+(i>0))});
sprite('dom',30,36,15,31,()=>{for(const s of [-1,1])part(ell(s*4,-1,4,2.2),'thatch',(x,y,p)=>rnde(.6)(p));part(poly([[-7,-17],[-10,-9],[-9,-2],[9,-2],[10,-9],[7,-17]]),'coat',(x,y,p)=>.34+p.f*.3+nz(x,y,3,.14),{rim:.25});for(let x=-9;x<10;x++)px(x,-3,'red',(x+20)%3?4:1);for(let x=-9;x<10;x++)px(x,-7,'red',(x+20)%3?3:5);box(3,-6,3,3,'cloth',4);part(limb([-8,-15,-11,-10,-9,-6],2.4,2),'coat',(x,y,p)=>rnde(.42)(p));part(limb([8,-15,12,-13,12,-18],2.4,2),'coat',(x,y,p)=>rnde(.55)(p));part(ell(-9,-5,1.8,1.6),'skin',()=>.7);part(ell(12,-20,2,1.8),'skin',()=>.75);
 part(ell(0,-20,7.5,7),'skin',(x,y,p)=>rnde(.52)(p));for(let i=-7;i<=7;i++){ln(i,-19+Math.abs(i)*-.2,i*.75,-7-Math.abs(i)*.8,'hair',2+((i+20)%3)+(i>2?1:0))}for(let i=-7;i<=7;i++)ln(i*.9,-25+Math.abs(i)*.45,i*1.35,-29+Math.abs(i)*.7+hs(i+9,2)*2,'hair',2+((i+20)%2)+(i>2?1:0));ln(-6,-23,-2,-24,'hair',5);ln(2,-24,6,-23,'hair',5);box(-5,-22,3,3,'fire',3,1);box(2,-22,3,3,'fire',3,1);px(-4,-21,'fire',5,1);px(3,-21,'fire',5,1);part(ell(0,-18,1.8,1.6),'skin',()=>.78);ln(12,-21,18,-26,'wood',5)});
sprite('cat',22,16,10,13,()=>{part(ell(0,-4,5,4),'cloth',(x,y,p)=>rnde(.35)(p),{rim:.35});part(ell(-4,-8,3.4,3),'cloth',()=>.4,{rim:.3});px(-7,-12,'cloth',4);px(-6,-11,'cloth',3);px(-2,-12,'cloth',4);px(-2,-11,'cloth',3);px(-6,-9,'mag',4,1);px(-3,-9,'mag',4,1);part(limb([5,-3,10,-3,9,-9],1.1,.8),'cloth',()=>.5)});
[0,1].forEach(k=>sprite('cult'+k,20,26,10,23,()=>{part(poly([[-6,0],[-4,-12],[0,-20],[4,-12],[6,0]]),'cloth',(x,y,p)=>.4+p.f*.34+(x%3==0&&y>-9?-.14:0),{rim:.3});part(ell(0,-13,2.6,3),'cloth',()=>.05,{flat:1});px(-1,-13,'fire',4,1);px(1,-13,'fire',4,1);box(-1,-8,3,1,'fire',3);px(k?-3:3,1,'wood',2);px(k?-2:2,1,'wood',2)}));
sprite('plank',28,10,14,5,()=>{part(poly([[-12,-2],[12,-2],[12,2],[-12,2]]),'wood',(x,y)=>.6+nz(x>>2,y,2,.3))});
['coat','fir','thatch','red'].forEach((c,k)=>sprite('man'+k,24,36,11,28,()=>{box(-3,-5,2,5,'dirt',1);box(1,-5,2,5,'dirt',1);part(poly([[-5,-4],[-4,-14],[4,-14],[5,-4]]),c,(x,y,p)=>.45+p.f*.35);part(ell(0,-17,3.2,3.2),'skin',(x,y,p)=>rnde(.65)(p));px(-1,-17,'skin',0);px(2,-17,'skin',0);part(poly([[-6,-19],[6,-19],[3,-22],[-3,-22]]),'thatch',()=>.7);if(k%2==0){ln(5,-9,8,-18,'wood',4);light(8,-21,46,'#ff8a2a',.95)}else{ln(-7,1,-7,-20,'wood',4);for(const d of [-2,0,2])ln(-7+d,-21,-7+d,-24,'stone',5);ln(-9,-20,-5,-20,'stone',4)}}));

for(let k=0;k<4;k++){const h=[52,62,72,46][k];sprite('fir'+k,46,h+10,23,h+3,()=>{box(-1,-6,3,7,'dirt',2);box(1,-6,1,6,'dirt',3);for(let j=0;j<h-4;j++){const f=(j%9)/9,w=(j*.235+1)*(.55+.55*f);for(let x=-Math.ceil(w);x<=w;x++){if(Math.abs(x)>w-hs(x,j,k)*1.8)continue;const v=.32+x/(w+1)*.2+(f<.25?-.16:f*.16)+(hs(x+30,j>>1,k)-.5)*.24+(x>w-2.5?.22:0);px(x,-h+j,'fir',Math.max(0,Math.min(5,Math.floor(v*6))))}}})}
sprite('dead',64,72,32,66,()=>{const b=(x,y,a,l,w,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;part(limb([x,y,X,Y],w,w*.6),'bark',(p,q,o)=>rnde(.5)(o),{rim:.25});if(d)for(let i=0;i<2;i++)b(X,Y,a+(i?.55:-.6)+(hs(d,l|0,i)-.5)*.5,l*.68,w*.62,d-1)};b(0,0,-1.5,24,3.6,4)});
sprite('site',96,76,48,50,()=>{part(poly([[-42,0],[0,-21],[42,0],[0,21]]),'dirt',(x,y)=>.45+nz(x,y,4,.4));for(const s of [-1,1])for(let i=0;i<2;i++)part(poly([[s*42,-i*4-1],[0,21-i*4-1],[0,21-i*4-5],[s*42,-i*4-5]]),'wood',(x,y)=>.42+(s>0?.14:0)+nz(x>>1,y,i,.3));for(const q of [[-40,-4],[0,-24],[40,-4]])part(limb([q[0],q[1],q[0],q[1]-24],1.8,1.6),'wood',(x,y,p)=>rnde(.55)(p));part(limb([-40,-28,0,-48],1.4,1.4),'wood',(x,y,p)=>rnde(.55)(p));part(limb([0,-48,40,-28],1.4,1.4),'wood',(x,y,p)=>rnde(.6)(p));part(limb([0,13,0,-12],1.8,1.6),'wood',(x,y,p)=>rnde(.6)(p));part(limb([-40,-28,0,-10],1.3,1.3),'wood',(x,y,p)=>rnde(.6)(p));for(let i=0;i<5;i++)part(poly([[-14+i,-1-i*2],[8+i,8-i*2],[10+i,6-i*2],[-12+i,-3-i*2]]),'wood',()=>.5+i*.06)});
sprite('mushrooms',30,20,14,15,()=>{mush(-5,0,1);mush(4,2,.8);mush(9,-1,.6,'bone')});
sprite('stone',20,14,10,10,()=>part(ell(0,-3,7,4.4),'stone',(x,y,p)=>rnde(.44)(p)+nz(x,y,3,.2)));
sprite('totem',34,58,17,50,()=>{
 part(limb([-1,0,1,-20,0,-36],2.4,1.8),'wood',(x,y,p)=>rnde(.5)(p)+logTex(y,x,3));
 part(limb([0,-33,8,-38,10,-31],1.4,1),'wood',(x,y,p)=>rnde(.55)(p));
 part(ell(0,-40,5,4.4),'bone',(x,y,p)=>rnde(.6)(p));box(-3,-41,2,3,'mag',3,1);box(2,-41,2,3,'mag',3,1);px(0,-37,'bone',0);
 for(const s of [-1,1])part(limb([s*3,-43,s*9,-45,s*9,-50],1.2,.6),'bone',(x,y,p)=>rnde(.6)(p));
 ln(10,-31,10,-27,'hair',3);cry(10,-18,2.4,9,'mag');
 for(let i=0;i<4;i++)ln(-5+i*3,-12,-5+i*3+(i-1),-7+hs(i,3)*3,'red',2+i%3);ln(-3,-13,4,-12,'hair',4);
 for(let i=0;i<5;i++)part(ell(-8+i*4,1+(i%2)*2,3,2.4),'stone',(x,y,p)=>rnde(.45)(p));
 light(10,-22,40,'#4fffc0',.8);
});
sprite('iWood',18,14,9,7,()=>{for(const q of [[-3,2],[3,2],[0,-3]])part(ell(q[0],q[1],3,3),'wood',(x,y,p)=>.95-Math.hypot(p.u,p.v)*.4)});
sprite('iCry',14,16,7,13,()=>cry(0,0,3,11,'blue',0));
sprite('iEmo',16,18,8,9,()=>{part(poly([[-5,5],[-6,-2],[-3,-6],[3,-6],[6,-2],[5,5],[2,3],[0,6],[-2,3]]),'cloth',(x,y,p)=>.75+p.f*.3);box(-3,-3,2,3,'sky',0);box(2,-3,2,3,'sky',0);box(-1,1,3,2,'sky',0)});
sprite('iMoon',16,16,8,8,()=>{const M=ell(0,0,6,6);for(const [k,p] of M)if(Math.hypot(p.x-3,p.y+2)<5)M.delete(k);part(M,'bone',()=>.85)});
sprite('iSun',18,18,9,9,()=>{part(ell(0,0,4,4),'fire',()=>.75);for(let i=0;i<8;i++){const a=i*.785;ln(Math.cos(a)*6,Math.sin(a)*6,Math.cos(a)*7.4,Math.sin(a)*7.4,'fire',4)}});
