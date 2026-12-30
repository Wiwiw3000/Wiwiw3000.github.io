import{createRequire}from'module';import{pathToFileURL}from'url';import fs from'fs';import path from'path';
const{chromium}=createRequire('/opt/node22/lib/')('playwright');
const V=path.resolve(process.argv[2]),b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(pathToFileURL(V+'/i2.html').href);
const r=await p.evaluate(async()=>{const t0=performance.now();await setup();const t=performance.now()-t0,G={};let N=0,S=0,U=new Set();
for(const n of Object.keys(SPR)){const s=SPR[n];if(!s||!s.al)continue;let a=1e9,b=1e9,c=-1,d=-1,on=0;for(let i=0;i<s.al.length;i++)if(s.al[i]){on++;const x=i%s.w,y=i/s.w|0;if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}
const w=c<0?0:c-a+1,h=c<0?0:d-b+1,k=n.replace(/\d+$/,'');const q=G[k]??={n:0,px:0,box:0,w:0,h:0,zr:0};q.n++;q.px+=w*h;q.box+=s.w*s.h;q.w=Math.max(q.w,w);q.h=Math.max(q.h,h);if(s.zr)q.zr=s.zr;N++;S+=w*h}
return{sek:+(t/1000).toFixed(1),N,Mpx:+(S/1e6).toFixed(1),G}});
fs.writeFileSync('dani/spys.json',JSON.stringify(r));console.log(r.sek,r.N,r.Mpx);
console.log(Object.entries(r.G).sort((a,b)=>b[1].px-a[1].px).map(([k,q])=>`${k}:${q.n}x${q.w}x${q.h}=${(q.px/1e6).toFixed(2)}${q.zr?'zr'+q.zr:''}`).join(' '));await b.close();
