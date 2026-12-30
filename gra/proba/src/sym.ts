export const TIK=0.1;
export type Duh={id:number;x:number;y:number;px:number;py:number;tx:number;ty:number;stan:'I'|'W';chas:number;shlyah:number;livo:boolean};
export type Stan={versiya:1;zerno:number;rnd:number;tik:number;chasDoby:number;duhy:Duh[]};
export function vypadkove(s:Stan):number{s.rnd=(s.rnd+0x6d2b79f5)|0;let t=Math.imul(s.rnd^(s.rnd>>>15),1|s.rnd);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
export function novyi(zerno:number,n:number):Stan{const s:Stan={versiya:1,zerno,rnd:zerno|0,tik:0,chasDoby:0,duhy:[]};for(let i=0;i<n;i++){const x=420+vypadkove(s)*460,y=330+vypadkove(s)*300;s.duhy.push({id:i,x,y,px:x,py:y,tx:x,ty:y,stan:'I',chas:vypadkove(s)*4,shlyah:0,livo:false})}return s}
export function krok(s:Stan):void{s.tik++;s.chasDoby=(s.chasDoby+TIK/60)%1;for(const d of s.duhy){d.px=d.x;d.py=d.y;if(d.stan==='I'){d.chas-=TIK;if(d.chas<=0){d.tx=420+vypadkove(s)*460;d.ty=330+vypadkove(s)*300;d.livo=d.tx<d.x;d.stan='W'}continue}const a=d.tx-d.x,b=d.ty-d.y,l=Math.hypot(a,b),v=19*TIK;if(l<=v){d.x=d.tx;d.y=d.ty;d.stan='I';d.chas=2+vypadkove(s)*5}else{d.x+=a/l*v;d.y+=b/l*v;d.shlyah+=v}}}
