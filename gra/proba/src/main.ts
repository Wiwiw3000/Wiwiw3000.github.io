import{Malyar,VYD,type Kamera}from'./gl.ts';import{TIK,krok,novyi,type Stan}from'./sym.ts';
type Kadr=[number,number,number,number,number,number,number,[number,number,number,number[],number,number?][]];
type Rich={n:string;x:number;y:number;f:number;m:number;sy:number;z:number};
const par=new URLSearchParams(location.search),ch=(k:string,d:number)=>par.has(k)?+par.get(k)!:d,$=<T extends Element>(s:string)=>document.querySelector<T>(s)!;
const cv=$<HTMLCanvasElement>('#c'),inf=$<HTMLDivElement>('#i'),M=new Malyar(cv),K:Kamera={x:ch('x',640),y:ch('y',452),z:ch('z',2)};
let den=ch('den',0),cil=den,T=0;const SX=2048,SY=1024,st:Stan=novyi(ch('zerno',7),ch('bol',12));
const t0=performance.now(),A=await(await fetch('./dani/atlas.json')).json() as{storinky:unknown[];k:Record<string,Kadr>},KT=await(await fetch('./dani/karta.json')).json() as{drz:[string,number,number,number,number][];ozd:[string,number,number,number,number][]};
await M.tekstury(0,A.storinky.map((_,i)=>'a'+i));await M.tekstury(1,['g0','g1']);const zavant=performance.now()-t0;
const nerukh:Rich[]=[...KT.drz,...KT.ozd].filter(o=>A.k[o[0]]&&Math.hypot((o[1]-300)/120,(o[2]-655)/85)>1).map(([n,x,y,f,m])=>({n,x,y,f,m,sy:n==='lil'?y-20:y,z:0}));
for(const[n,x,y]of[['kop4',650,300],['kult4',455,350],['skl4',850,350],['lab3',585,470],['kry3',745,486],['zak4',915,482],['V02',470,584],['V42',765,592],['V32',888,576]] as const)nerukh.push({n,x,y,f:0,m:0,sy:n[0]==='V'?y-14:y,z:0});
const LX=300,LY=640,L=ch('l',3);nerukh.push({n:'bagT'+L,x:LX,y:LY,f:0,m:0,sy:LY-57,z:0},{n:'bagP'+L,x:LX,y:LY,f:0,m:0,sy:LY+30,z:0});nerukh.sort((a,b)=>a.sy-b.sy);
const hs=(i:number)=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s)},hx=(c:number[]|string)=>Array.isArray(c)?c:[0,0,0];
const TUM=[...Array(ch('tuman',150))].map((_,i)=>({x:hs(i)*SX,y:hs(i+500)*SY,s:80+hs(i+900)*90,f:hs(i+300)*6.28}));
const svit:number[]=[];
function sprait(n:string,x:number,y:number,o:{f?:number;m?:number;a?:number;pid?:number}={}){const k=A.k[n];if(!k)return;const[p,ux,uy,w,h,ax,ay,lt]=k,f=o.f||0,m=o.m||0,g=m?Math.ceil(Math.abs(m))+1:0,v=m?(Math.sin(T*1.25-x*.013+y*.007)*.6+Math.sin(T*3.1+x*.11)*.1)*m:0,X=x-(f?w-1-ax:ax)/2-g/2,Y=y-ay/2+(o.pid||0);M.dodai(X,Y,(w+g*2)/2,h/2,ux-g,uy,w+g*2,h,VYD.sprait,p,o.a??1,f,v,ay,g,o.pid?ay-o.pid*2:h);for(const q of lt)svit.push(x+(f?-q[0]:q[0]),y+q[1]+(o.pid||0),q[2],q[4],...hx(q[3]))}
const tin=(x:number,y:number,a:number,b:number,m:number)=>M.dodai(x-a,y-b,a*2,b*2,0,0,2,2,VYD.tin,0,m,0);
let rahuvaty=false,pokr=0;const vydno=new Array<Rich>();
function maluy(q:number){const W=cv.width/2/K.z,H=cv.height/2/K.z,l=K.x-W,r=K.x+W,t=K.y-H,b=K.y+H;svit.length=0;
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){const x=i*256,y=j*256;if(x+256<l||x>r||y+256<t||y>b)continue;M.dodai(x,y,256,256,(x*2)%2048,y*2,512,512,VYD.zemlya,x*2/2048|0,1,0)}
 vydno.length=0;for(const o of nerukh)if(o.x>l-90&&o.x<r+90&&o.y>t-70&&o.y<b+130)vydno.push(o);
 const ruh:Rich[]=st.duhy.map(d=>{const x=d.px+(d.x-d.px)*q,y=d.py+(d.y-d.py)*q,W=d.stan==='W',i=Math.floor((W?(d.shlyah/28)%1:(T*.3+d.id*.37)%1)*24);return{n:'bol'+d.stan+i,x,y,f:d.livo?1:0,m:0,sy:y,z:0}});
 ruh.push({n:'bolI'+Math.floor(T*.3%1*24),x:LX,y:LY+13,f:0,m:0,sy:LY+13,z:17});ruh.sort((a,b)=>a.sy-b.sy);
 for(const o of vydno){const c=o.n[0];if(c==='j')tin(o.x+3,o.y+1,15,6,.42);else if(c==='d')tin(o.x+3,o.y+1,34,13,.42)}for(const o of ruh)tin(o.x,o.y,42,13,.5);
 let i=0;for(const o of vydno){while(i<ruh.length&&ruh[i].sy<=o.sy){const e=ruh[i++];sprait(e.n,e.x,e.y,{f:e.f,pid:e.z})}sprait(o.n,o.x,o.y,{f:o.f,m:o.m})}while(i<ruh.length){const e=ruh[i++];sprait(e.n,e.x,e.y,{f:e.f,pid:e.z})}
 const sila=.52*(1-den*.72);for(let i=0;i<svit.length;i+=7){const x=svit[i],y=svit[i+1],R=svit[i+2];M.dodai(x-R,y-R,R*2,R*2,0,0,2,2,VYD.syaivo,0,Math.min(1,svit[i+3]*sila),0,svit[i+4]/255,svit[i+5]/255,svit[i+6]/255,R*2)}
 for(const o of TUM){const x=o.x+Math.sin(T*.16+o.f)*16;if(x+o.s<l||x-o.s>r||o.y+o.s*.4<t||o.y-o.s*.4>b)continue;M.dodai(x-o.s,o.y-o.s*.4,o.s*2,o.s*.8,0,0,2,2,VYD.tuman,0,.3,0)}
 if(rahuvaty){pokr=0;const D=M.d;for(let i=0;i<M.n;i++){const j=i*16,a=Math.max(l,D[j]),c=Math.min(r,D[j]+D[j+2]),e=Math.max(t,D[j+1]),f=Math.min(b,D[j+1]+D[j+3]);if(c>a&&f>e)pokr+=(c-a)*(f-e)}pokr/=(r-l)*(b-t)}return M.kadr(K,den)}
const rozmir=()=>{const d=ch('dpr',Math.min(2,devicePixelRatio));cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d)};rozmir();addEventListener('resize',rozmir);
const mezhi=()=>{K.z=Math.max(.45,Math.min(7,K.z));K.x=Math.max(0,Math.min(SX,K.x));K.y=Math.max(0,Math.min(SY,K.y))};
cv.addEventListener('wheel',e=>{e.preventDefault();const d=cv.width/innerWidth,a=(e.clientX*d-cv.width/2)/K.z,b=(e.clientY*d-cv.height/2)/K.z,z=K.z;K.z*=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015));mezhi();K.x+=a*(1-z/K.z);K.y+=b*(1-z/K.z);mezhi()},{passive:false});
cv.addEventListener('pointerdown',e=>cv.setPointerCapture(e.pointerId));cv.addEventListener('pointermove',e=>{if(!e.buttons)return;const d=cv.width/innerWidth;K.x-=e.movementX*d/K.z;K.y-=e.movementY*d/K.z;mezhi()});
addEventListener('keydown',e=>{if(e.code==='KeyN')cil=cil?0:1});
let zal=0,ost=performance.now(),kadriv=0,ob=0,mark=ost,js=0;
const p1=new Uint8Array(4);
(window as any).proba={M,K,st,zavant,obiektiv:nerukh.length,kadrDlya(o:{x?:number;y?:number;z?:number;den?:number;t?:number}){if(o.x!=null)K.x=o.x;if(o.y!=null)K.y=o.y;if(o.z!=null)K.z=o.z;if(o.den!=null)den=cil=o.den;T=o.t??10;maluy(1)},
 zamir(n=40){const a:number[]=[],c:number[]=[];let k=0;for(let i=0;i<n;i++){T+=.016;const x=performance.now();krok(st);k=maluy(.5);c.push(performance.now()-x);M.gl.readPixels(0,0,1,1,M.gl.RGBA,M.gl.UNSIGNED_BYTE,p1);a.push(performance.now()-x)}const me=(v:number[],q:number)=>+[...v].sort((x,y)=>x-y)[Math.floor((v.length-1)*q)].toFixed(2);rahuvaty=true;maluy(1);rahuvaty=false;return{shariv:+pokr.toFixed(1),kvadrativ:k,vsogo_med:me(a,.5),vsogo_p95:me(a,.95),js_med:me(c,.5)}}};
if(!par.has('ruchne'))requestAnimationFrame(function k(t){const d=Math.min(.25,(t-ost)/1000);ost=t;T+=d;zal+=d;while(zal>=TIK){krok(st);zal-=TIK}den+=Math.sign(cil-den)*Math.min(Math.abs(cil-den),d/3);const x=performance.now();ob=maluy(zal/TIK);js+=performance.now()-x;kadriv++;if(t-mark>500){inf.textContent=`Кадрів за секунду: ${Math.round(kadriv*1000/(t-mark))}\nПідготовка кадру: ${(js/kadriv).toFixed(1)} мс\nНа екрані: ${ob}\nМасштаб: ${K.z.toFixed(2)}\nТягни мишею, коліщатко: масштаб, N: день/ніч`;mark=t;kadriv=js=0}requestAnimationFrame(k)});
