const HK=2,HS=1/HK,FL=v=>Math.floor(v*HK)*HS,RO=v=>Math.round(v*HK)*HS;let W=640,H=400;
const hx=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));
const RP={wood:'0e0b10 1f1618 35241d 513625 765230 a07b48',thatch:'0b1014 151d20 242e2b 3a4438 5a644c 8b946e',stone:'0a1015 131e25 20303a 334850 527072 8aa69c',moss:'0a1512 11261d 1c3b29 2e5636 4c7a45 86b05e',bark:'0a0c0e 151716 24241f 393529 565039 827a5c',bone:'1b1c1c 3a3a33 65624f 948f74 c4bf9f f0eed4',cloth:'0b0811 17101f 271a35 3c2a4e 5a406e 86699a',skin:'1d1210 3b221a 5f3a28 8a5a3a b27e52 dcae7c',hair:'1a1a1c 34332f 5a554a 87806d b5ac92 e2dbc0',mag:'0c2a32 14545a 239082 4fd0a8 a8ffdc f4fff9',blue:'0c2340 14497a 1f83b8 4fc4ea aef0ff ffffff',fire:'4a1c0f 8a3614 cf6a1e ffa63c ffd876 fff6cf',coat:'140c0d 271517 451f1e 6a3029 8f4a34 b8724a',grass:'070d0e 0c1615 13221d 1d3228 2c4736 456349',fir:'070d12 0c1a1f 12292b 1b3b37 2a5247 4a7862',dirt:'100d0d 1c1715 2b231d 3b3026 4d4031 65563f',sky:'070c13 0b1520 102230 183240 27505a 4b7c7e',red:'22090c 45121a 761f24 a83430 d65a42 f29a72'};
for(const k in RP)RP[k]=RP[k].split(' ').map(s=>hx('#'+s));
const PAL=Object.values(RP).flat();
let buf=new Float32Array(W*H*3),em=new Uint8Array(W*H),al=new Uint8Array(W*H);
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(x,y)=>(BY[(((y*HK)&3)<<2)+((x*HK)&3)]+.5)/16;
const hs=(x,y=0,s=0)=>{let n=(x*374761393+y*668265263+s*974634777)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,y,s=0)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hs(a,b,s)*(1-u)+hs(a+1,b,s)*u)*(1-v)+(hs(a,b+1,s)*(1-u)+hs(a+1,b+1,s)*u)*v};
let sd=5;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+rnd()*(b-a);
let OX=0,OY=0,CW=W,CH=H,DY=0;
const set1=(x,y,c,e)=>{const X=Math.floor((x+OX)*HK),Y=Math.floor((y+OY)*HK);if(X<0||Y<0||X>=W||Y>=H)return;const i=Y*W+X;buf[i*3]=c[0];buf[i*3+1]=c[1];buf[i*3+2]=c[2];em[i]=e;al[i]=1};
const set=(x,y,c,e=0)=>{x=FL(x);y=FL(y);for(let b=0;b<HK;b++)for(let a=0;a<HK;a++)set1(x+a*HS,y+b*HS,c,e)};
const mul=(x,y,k)=>{const X=Math.floor((x+OX)*HK),Y=Math.floor((y+OY)*HK);if(X<0||Y<0||X>=W||Y>=H)return;const i=Y*W+X;if(em[i]||!al[i])return;for(let j=0;j<3;j++)buf[i*3+j]*=k};
const ink=(r,v,x,y,d=.45)=>RP[r][Math.max(0,Math.min(5,Math.floor(v*6+(by(x,y)-.5)*d)))];
const px=(x,y,r,i,e)=>set(RO(x),RO(y),RP[r][i],e);
const ln=(x0,y0,x1,y1,r,i,e)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1)*HK;for(let k=0;k<=n;k++)px(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r,i,e)};
const box=(x,y,w,h,r,i,e)=>{for(let b=0;b<h;b++)for(let a=0;a<w;a++)px(x+a,y+b,r,i,e)};
function part(M,r,val,o={}){const K=(x,y)=>x+','+y;const has=(x,y)=>M.has(K(x,y));const L=[...M.values()];
 if(!o.flat)for(const p of L)for(const [a,b] of [[-1,0],[0,1],[-1,1],[1,0],[0,-1]])if(!has(p.x+a*HS,p.y+b*HS))mul(p.x+a*HS,p.y+b*HS,o.ao??.55);
 for(const p of L){let v=val(p.x,p.y,p);if(!o.flat){if(!has(p.x+HS,p.y)||!has(p.x,p.y-HS))v+=(o.rim??.17)*1.15;else if(!has(p.x+1,p.y)||!has(p.x,p.y-1))v+=(o.rim??.17)*.6;if(!has(p.x-HS,p.y)||!has(p.x,p.y+HS))v-=(o.low??.17)*1.15;else if(!has(p.x-1,p.y)||!has(p.x,p.y+1))v-=(o.low??.17)*.55}set1(p.x,p.y,ink(typeof r=='function'?r(p.x,p.y,p):r,v,p.x,p.y,o.d),o.e||0)}}
const poly=P=>{const M=new Map();const ys=P.map(p=>p[1]);for(let y=FL(Math.min(...ys));y<=Math.max(...ys);y+=HS){const X=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if((a[1]<=y+HS/2)!=(b[1]<=y+HS/2))X.push(a[0]+(y+HS/2-a[1])/(b[1]-a[1])*(b[0]-a[0]))}X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2)for(let x=RO(X[i]);x<X[i+1];x+=HS)M.set(x+','+y,{x,y,f:(x-X[i])/(X[i+1]-X[i])})}return M};
const ell=(cx,cy,a,b)=>{const M=new Map();for(let y=FL(cy-b);y<=cy+b;y+=HS)for(let x=FL(cx-a);x<=cx+a;x+=HS){const u=(x-cx)/(a+.15),v=(y-cy)/(b+.15);if(u*u+v*v<=1)M.set(x+','+y,{x,y,u,v})}return M};
const Q=(p,t)=>{const s=1-t;return[s*s*p[0]+2*s*t*p[2]+t*t*p[4],s*s*p[1]+2*s*t*p[3]+t*t*p[5]]};
const crv=(p,n=14)=>{const o=[];for(let i=0;i<=n;i++)o.push(Q(p,i/n));return o};
const limb=(p,r0,r1)=>{if(p.length==4)p=[p[0],p[1],(p[0]+p[2])/2,(p[1]+p[3])/2,p[2],p[3]];const M=new Map(),n=Math.ceil(Math.hypot(p[4]-p[0],p[5]-p[1])*1.6+Math.hypot(p[2]-p[0],p[3]-p[1])*.6)+2;for(let i=0;i<=n;i++){const t=i/n,[cx,cy]=Q(p,t),r=r0+(r1-r0)*t;for(let y=FL(cy-r);y<=cy+r;y+=HS)for(let x=FL(cx-r);x<=cx+r;x+=HS){const u=(x-cx)/(r+.1),v=(y-cy)/(r+.1),d=u*u+v*v;if(d>1)continue;const k=x+','+y,q=M.get(k);if(!q||d<q.d)M.set(k,{x,y,u,v,d,t})}}return M};
const rnde=(b,k=.3)=>p=>b+k*(p.u*.6-p.v*.75);
let LT=[];const light=(x,y,r,c,a,sy=1)=>LT.push([x+OX,y+OY,r,hx(c),a,sy]);

const SPR={};
const sprite=(name,w,h,ax,ay,fn,out=1)=>{const o=[W,H,buf,em,al,CW,CH,LT];w=Math.round(w*HK);h=Math.round(h*HK);W=w;H=h;CW=CH=1e9;buf=new Float32Array(w*h*3);em=new Uint8Array(w*h);al=new Uint8Array(w*h);LT=[];OX=ax;OY=ay;fn();
 if(out){const a0=al.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!a0[i]&&((x&&a0[i-1])||(x<w-1&&a0[i+1])||(y&&a0[i-w])||(y<h-1&&a0[i+w]))){al[i]=1;buf.set(RP.sky[0],i*3)}}}
 const s={name,w,h,ax:ax*HK,ay:ay*HK,buf,em,al,lt:LT.map(l=>[l[0]-ax,l[1]-ay,...l.slice(2)])};[W,H,buf,em,al,CW,CH,LT]=o;OX=OY=0;return SPR[name]=s};
const wkl=(s,x,y,o={})=>{x=RO(x);y=RO(y);for(let b=0;b<s.h;b++)for(let a=0;a<s.w;a++){const i=b*s.w+(o.flip?s.w-1-a:a);if(!s.al[i])continue;set1(x+(a-(o.flip?s.w-1-s.ax:s.ax))*HS,y+(b-s.ay)*HS,[s.buf[i*3],s.buf[i*3+1],s.buf[i*3+2]],s.em[i])}for(const l of s.lt)light(x+(o.flip?-l[0]:l[0]),y+l[1],l[2],'#000000',l[4],l[5]),LT[LT.length-1][3]=l[3]},blit=wkl;
const pobierz=(s,x,y)=>{const a=Math.round(x*HK)+s.ax,b=Math.round(y*HK)+s.ay;if(a<0||b<0||a>=s.w||b>=s.h)return null;const i=b*s.w+a;return s.al[i]?[s.buf[i*3],s.buf[i*3+1],s.buf[i*3+2],s.em[i]]:null};
