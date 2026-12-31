import{DUH,EK}from'./dani.ts';
const B=EK.biy,FR:Record<string,number>={zahyst:0,ataka:1,kontrol:2,pidtrymka:3,khytrist:4,rozvidka:5};
export type Boiets={k:string;hp:number;mx:number;s:number;v:number;next:number;shch:number;acc:number;used:boolean;got:number;bye:number};
export type Biy={t:number;z:Boiets[];vor:number[];stun:number[];dotT:number[];dotV:number[];us:number;slab:number;mitka:number;fora:number;povil:number;povilDo:number;pos:number;posDo:number;shv:number;shvDo:number;kin:0|1|2;c0:number};
export const kontr=(k:string)=>DUH[k].cd>0;
export const biyNova=(zag:[string,number][],liudei:number,pastky=false,amulet=false,slabki:string[]=[]):Biy=>{const rol=zag.map(z=>DUH[z[0]].rol),kh=rol.includes('khytrist'),rz=rol.includes('rozvidka'),zd=amulet?kh?B.amulet_z_khytristiu:B.amulet_zdibnosti:1;
 const z=zag.map(([k,mn])=>{const d=DUH[k],hp=(B.zhyttia.baza+B.zhyttia.za_ochko*d.ochky.zhyttia)*mn,s=d.ochky.syla===0?0:(B.syla_za_sek.baza+B.syla_za_sek.za_ochko*d.ochky.syla)*mn,m=zd*(slabki.includes(k)?B.slabke_misce_mnozhnyk_zdibnosti:1);return{k,hp,mx:hp,s,v:d.v*m*(['vogon','udar','viter','shchyt','likuie','zavozyt'].includes(d.typ)?mn:1+(mn-1)/2),next:Math.max(1,d.cd*(k==='viy'?.45:.25)),shch:0,acc:0,used:false,got:0,bye:0}as Boiets}).sort((a,b)=>FR[DUH[a.k].rol]-FR[DUH[b.k].rol]);
 let c0=B.liudyna.smilyvist,slab=1,mitka=1,fora=0;for(const x of z){const t=DUH[x.k].typ;if(t==='slabshi_udary')slab*=1-x.v;else if(t==='mitka')mitka+=x.v;else if(t==='fora')fora+=x.v;else if(t==='menshe_smilyvosti')c0*=1-x.v}
 if(pastky){const q=B.pastky_shkoda*(rz?B.pastky_z_rozvidkoiu:1)*(kh?B.pastky_z_khytristiu:1);for(const x of z)x.hp-=q}
 const n=()=>Array<number>(liudei).fill(0);return{t:0,z,vor:n().map(()=>c0),stun:n(),dotT:n(),dotV:n(),us:c0*liudei,slab,mitka,fora,povil:0,povilDo:0,pos:0,posDo:0,shv:0,shvDo:0,kin:0,c0}};
export const biySek=(b:Biy,ruch:(k:string)=>number=()=>1):{zd:string[];vpav:string[];vtik:number[]}=>{const o={zd:[]as string[],vpav:[]as string[],vtik:[]as number[]};if(b.kin)return o;const buly=b.vor.map(v=>v>0);b.t++;const t=b.t;let TT=b.z.filter(x=>x.hp>0),zh=b.vor.map((_,i)=>i).filter(i=>b.vor[i]>0);const N=b.vor.length;
 const kinets=()=>{b.vor.forEach((v,i)=>{if(buly[i]&&v<=0)o.vtik.push(i)});if(!b.vor.some(v=>v>0))b.kin=1;else if(!b.z.some(x=>x.hp>0)||b.t>=B.maks_sekund)b.kin=2;return o};if(!TT.length)return kinets();
 const has=t<=b.shvDo?1+b.shv:1,mult=b.mitka*(t<=b.posDo?1+b.pos:1);for(const i of zh)if(b.dotT[i]>=t)b.vor[i]-=b.dotV[i]*mult;
 for(const x of TT){zh=zh.filter(i=>b.vor[i]>0);if(!zh.length)break;const d=DUH[x.k],k=d.typ;x.bye=0;if(x.s){let p=x.s*has*mult;if(k==='poliuvannia')p*=1+x.v*(1-zh.length/N);x.acc+=p;if(t%Math.max(1,Math.round(d.pauza))===0){let a=x.acc;x.acc=0;x.bye=1;for(const i of zh){const u=Math.min(a,b.vor[i]);b.vor[i]-=u;a-=u;if(a<=0)break}}}
  if(!d.cd)continue;x.next-=has;if(x.next>0)continue;const m=ruch(x.k);x.got=m?0:x.got+1;if(!m)continue;x.next=d.cd;const v=x.v*m;o.zd.push(x.k);
  if(k==='vogon')for(const i of zh.slice(0,d.cilei)){b.dotT[i]=t+d.tryv;b.dotV[i]=v}
  else if(k==='udar')for(const i of zh.slice(0,d.cilei))b.vor[i]-=v*mult;
  else if(k==='viter')for(const i of zh.slice(0,d.cilei)){b.vor[i]-=v*mult;b.stun[i]=Math.max(b.stun[i],t+d.tryv)}
  else if(k==='zavozyt'){const i=zh.reduce((a,c)=>b.vor[c]>b.vor[a]?c:a);b.vor[i]-=v*mult;b.stun[i]=Math.max(b.stun[i],t+4)}
  else if(k==='skuvaty')for(const i of[...zh].reverse().slice(0,d.cilei))b.stun[i]=Math.max(b.stun[i],t+v);
  else if(k==='povilno'){b.povil=Math.max(Math.min(.8,v),b.povilDo>=t?b.povil:0);b.povilDo=t+d.tryv}
  else if(k==='shchyt')for(const y of TT)y.shch=Math.max(y.shch,v);
  else if(k==='likuie'){const y=TT.reduce((a,c)=>c.hp/c.mx<a.hp/a.mx?c:a);y.hp=Math.min(y.mx,y.hp+v)}
  else if(k==='sylnishi'){b.pos=v;b.posDo=t+d.tryv}else if(k==='shvydshi'){b.shv=v;b.shvDo=t+d.tryv}}
 zh=zh.filter(i=>b.vor[i]>0);if(t<=b.fora)return kinets();let a=zh.filter(i=>b.stun[i]<t).length*B.liudyna.udar_za_sek*b.slab;if(t<=b.povilDo)a*=1-b.povil;TT=b.z.filter(x=>x.hp>0);const fr=TT[0],zah=DUH[fr.k].rol==='zahyst'&&TT.length>1,cf=zah?B.na_zahysnyka:1/TT.length;
 for(const x of TT){let u=a*(x===fr?cf:(1-cf)/Math.max(1,TT.length-1));if(DUH[x.k].rol==='zahyst')u*=B.zahyst_mensha_shkoda;const g=Math.min(x.shch,u);x.shch-=g;x.hp-=u-g;if(x.hp<=0){if(DUH[x.k].typ==='vstaie'&&!x.used){x.used=true;x.hp=x.mx*Math.min(1,x.v)}else{const f=b.z.find(y=>DUH[y.k].typ==='povertaie'&&!y.used&&(y.hp>0||y===x));if(f){f.used=true;x.hp=x.mx*Math.min(1,f.v)}else o.vpav.push(x.k)}}}
 return kinets()};
export const biyVes=(zag:[string,number][],l:number,p=false,a=false):[number,number]=>{const b=biyNova(zag,l,p,a);while(!b.kin)biySek(b);return[1-b.vor.reduce((s,v)=>s+Math.max(0,v),0)/b.us,b.z.reduce((s,x)=>s+Math.max(0,x.hp),0)/b.z.reduce((s,x)=>s+x.mx,0)]};
export const pidkazka=(zag:[string,number][],l:number,p=false,a=false)=>{if(!zag.length)return 0;const[z]=biyVes(zag,l,p,a);return z>=B.rezhym.legko?3:z>=B.rezhym.ryzyk?2:1};
