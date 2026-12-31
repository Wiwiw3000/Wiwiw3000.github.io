import type{Malyunok}from'./malyunok.ts';
type M=Malyunok;const hs=(n:number)=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)},pl=(t:number)=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const pam=new Map<string,number[]>();
export const bol=(k:string,v:number,t:number,T:number)=>{const o=pam.get(k);if(!o||o[2]>t){pam.set(k,[v,-9,t]);return 9}if(v<o[0]-.01)o[1]=T;o[0]=v;o[2]=t;return T-o[1]};
export const takt=(k:string,t:number,T:number)=>{const o=pam.get(k);if(!o||o[0]!==t){pam.set(k,[t,T,t]);return 0}return T-o[1]};
export const ZBR=(i:number)=>[0,1,5,3,4,2,0,5,1,4,3,2][i%12];
const DOV=[36,24,30,24,28,0];
const isky=(m:M,x:number,y:number,e:number,c:number[],n=9)=>{if(e<0||e>.45)return;for(let j=0;j<n;j++){const a=j*.7+x;m.kv(x+Math.cos(a)*e*52-1.1,y+Math.sin(a)*e*34+e*e*60,2.2,2.2,c,1-e/.45)}if(e<.09){m.kv(x-5,y-1,10,2,[255,250,220]);m.kv(x-1,y-5,2,10,[255,250,220])}};
const duha=(m:M,x:number,y:number,s:number,r:number,a:number,b:number,q:number,c:number[])=>{if(q<=0||q>=1)return;for(let j=0;j<16;j++){const u=j/15;if(u>q*1.6)break;const w=a+(b-a)*u,h=1.2+Math.sin(u*3.14)*2.6;for(let z=0;z<2;z++)m.kv(x+s*Math.cos(w)*(r-z*3)-h/2,y+Math.sin(w)*(r-z*3)*.9-h/2,h,h,c,(1-q)*(z?.35:.8)*(.3+u*.7),0)}};
export const vybuh=(m:M,x:number,y:number,e:number,c:number[])=>isky(m,x,y,e,c);
export const bijets=(m:M,o:{id:number;k:number;w:number;x:number;y:number;f:number;hp:number;hm:number;e:number;stun:boolean;vog:boolean;smuha:boolean;cx:number;cy:number;sv?:number})=>{
 const T=m.T,{id,k,w,y}=o,s=o.f?-1:1,Q=2.3+hs(id+3)*1.5,t=((T/Q+hs(id+11))%1)*Q,n='voin'+k+w,R=w===5?0:Math.max(0,Math.min(30,Math.abs(o.cx-o.x)-DOV[w]-6))*(.7+hs(id)*.3);let x=o.x,a='I'+Math.floor(T*5+id)%4,Y=y,go=0;
 if(o.stun){m.tin(x,y,7,2.6,.4);m.sp(m.kadr('lud'+k+'S',T*5+id,4),x+Math.sin(T*24)*.9,y,{f:o.f});for(let j=0;j<3;j++){const q=T*5+j*2.1;m.kv(x+Math.cos(q)*9-1,y-42+Math.sin(q)*3,2.2,2.2,[255,230,130])}}
 else{if(t<.35){go=pl(t/.35);a='W'+Math.floor(t/.35*5)%8}else if(t<1.1){go=1;a='A'+Math.min(9,Math.floor((t-.35)/.075))}else if(t<1.5){go=1-pl((t-1.1)/.4);a='W'+(7-Math.floor((t-1.1)/.4*6)%8)}else x+=Math.sin(T*2.2+id)*2.4;
  x+=s*R*go;if(o.e<.3){a='H'+(o.e<.1?0:1);x-=s*Math.sin(o.e/.3*3.14)*11;Y-=Math.sin(o.e/.3*3.14)*5}
  m.tin(x,y,7.5,2.7,.42);m.sp(n+a,x,Y,{f:o.f,chv:o.e<.1,sv:o.sv||0});const u=t-.76;if(o.e>=.3&&u>-.06&&u<.5){const X=x+s*(DOV[w]),Z=y-(w===1||w===3?12:19);if(w<5){if(w===0||w===4)for(let j=0;j<4;j++)m.kv(X-s*(8+j*7)-(s<0?0:10),Z-4+j*3,10,1.2,[255,245,215],Math.max(0,.7-(u+.06)*4),0);else duha(m,x+s*4,y-20,s,w===2?33:27,-2.2,w===2?1.1:.8,(u+.06)/.3,w===2?[210,240,250]:[255,240,205]);isky(m,X,Z,u,w===4?[255,170,70]:[255,226,150],7)}}
  if(w===5){const p=(t-.69)/.4,L=o.cx-s*8-(x+s*12);if(p>0&&p<1){const X=x+s*12+L*p,Z=y-19+(o.cy-y)*p-Math.sin(p*3.14)*9;m.kv(X-6,Z,12,1.4,[190,150,100],1,0);m.kv(X+(s>0?5:-8),Z-.8,3,3,[200,220,225],1,0);for(let j=1;j<5;j++)m.kv(X-s*(6+j*5),Z+.2,4,1,[255,245,215],.4-j*.08,0)}else if(p>=1)isky(m,o.cx-s*8,o.cy-19,(p-1)*.4,[255,226,150],6)}}
 if(o.vog)m.vohon(x,y-10,.7);isky(m,x+s*5,y-22,o.e,[255,110,80],8);if(o.smuha&&o.hp<o.hm-.01){m.kv(x-9,y-46,18,3,[12,18,24],.9,0);m.kv(x-9,y-46,18*Math.max(0,o.hp)/o.hm,3,[216,121,232],1,0)}};
export const vypad=(u:number)=>u<0||u>.75?0:u<.14?-8*pl(u/.14):u<.28?-8+44*pl((u-.14)/.14):u<.4?36:36*(1-pl((u-.4)/.35));
export const kihti=(m:M,x:number,y:number,s:number,h:number,u:number,c:number[])=>{const q=(u-.2)/.32;if(q<=0||q>=1)return;for(let j=0;j<3;j++)duha(m,x-s*8,y-h*.5+(j-1)*7,s,30+h*.12,-1.25,1.05,q-j*.06,j===1?[255,255,240]:c);m.sv(x+s*24,y-h*.5,40,c,.7*(1-q))};
