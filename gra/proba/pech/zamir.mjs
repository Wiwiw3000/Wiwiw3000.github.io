import{createRequire}from'module';import{pathToFileURL}from'url';import fs from'fs';import path from'path';
const{chromium}=createRequire('/opt/node22/lib/')('playwright');
const V=path.resolve(process.argv[2]),b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(pathToFileURL(V+'/mon_bol.html').href);
const r=await p.evaluate(async()=>{const o={},t=(n,f)=>{const a=performance.now();const r=f();o[n]=+(performance.now()-a).toFixed(1);return r};
await document.fonts.load('12px Piksel','Аі');
t('tlo',zrobTlo);t('drzewa',zrobDrzewa);t('zwierzeta',zrobZwierzeta);t('mgla',zrobMg);t('posadz',()=>posadz(wolne));spritM();wlaczM();
const fr=[];for(const m of'IWA')for(let i=0;i<8;i++)fr.push([m,i]);t('bol24kadry',()=>fr.forEach(([m,i])=>SPR['bol'+m+i]));t('bagT3',()=>SPR.bagT3);t('bagP3',()=>SPR.bagP3);
t('upiecz24',()=>fr.forEach(([m,i])=>upiecz(SPR['bol'+m+i])));
cv=document.getElementById('gra');cv.width=1920;cv.height=1080;g=cv.getContext('2d');
const px=()=>g.getImageData(0,0,1,1);
for(const s of[3,10,15,22]){t('kadr_t'+s+'_pershyi',()=>{klatka(s);px()});const a=[];for(let i=0;i<4;i++){const x=performance.now();klatka(s+.04*i);px();a.push(performance.now()-x)}o['kadr_t'+s]=+(a.reduce((x,y)=>x+y)/4).toFixed(1)}
o.dereva=DRZ.length;o.dribni=OZD.length;o.voda=WODA.length;o.tuman=MGL.length;o.kesh_vitru=Object.keys(CHY).length;return o});
console.log(JSON.stringify(r,null,1));await b.close();
