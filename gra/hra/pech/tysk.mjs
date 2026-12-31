import{createRequire}from'module';import http from'http';import fs from'fs';import path from'path';const{chromium}=createRequire('/opt/node22/lib/')('playwright');
const dir=process.argv[2],T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=dir+(u==='/'?'/index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'text/plain'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1000,height:640}});
await p.goto(`http://localhost:${srv.address().port}/?bezist&ruchne`);await p.waitForFunction(()=>window.hra&&!document.querySelector('#zavant'));
await p.evaluate(()=>{hra.ui.diya=()=>{window.K++}});
let ok=0,n=24;for(let i=0;i<n;i++){await p.evaluate(()=>{document.querySelector('#nove').hidden=true;document.querySelector('#panel').hidden=false;window.K=0;hra.ui.put('#panel','<button data-d="zz" style="width:200px;height:60px">А'+Math.random()+'</button>')});const q=await p.locator('#panel button').boundingBox();await p.mouse.move(q.x+50,q.y+20);await p.mouse.down();await p.evaluate(()=>hra.ui.put('#panel','<button data-d="zz" style="width:200px;height:60px">Б'+Math.random()+'</button>'));await p.mouse.up();ok+=await p.evaluate(()=>window.K);await p.waitForTimeout(80)}
console.log(dir,'кліків спрацювало',ok,'з',n);await b.close();srv.close();
