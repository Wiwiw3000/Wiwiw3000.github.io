export const CK=9,GX=650,GY=300,GW=128,GH=128,SX=2048,SY=1024;
export type Ozd=[string,number,number,number,number];
export type Karta={drz:Ozd[];ozd:Ozd[];voda:string};
export const kx=(i:number,j:number)=>GX+(i-j)*CK,ky=(i:number,j:number)=>GY+(i+j)*CK/2;
export const naK=(x:number,y:number):[number,number]=>{const a=(x-GX)/CK,b=(y-GY)*2/CK;return[Math.round((a+b)/2),Math.round((b-a)/2)]};
export type Misce={i:number;j:number;r:number};
export const OLT={i:0,j:0,r:7};[OLT.i,OLT.j]=naK(566,352);
export type Skelia=[string,number,number,number,number];
export const SKELI:Skelia[]=[['skA',888,725,0,64],['skB',1074,650,0,58],['skE',1012,612,1,22],['skD',1146,700,1,34],['skE',822,752,0,24],['skC',762,722,1,46],['skE',694,744,1,24],['skD',636,730,0,34],['skC',540,712,0,46],['skE',478,706,0,24],['skD',420,668,1,34],['skC',322,622,0,46],['skE',268,596,1,24],['skD',246,350,0,34],['skE',300,322,0,24],['skC',372,262,1,46],['skE',436,236,0,24],['skD',508,206,1,34],['skE',592,186,1,24],['skD',792,196,0,34],['skE',974,268,1,24],['skD',1022,316,0,34],['skC',1066,420,1,44]];
export const BRAMA:[number,number]=[1080,800],B1=[1030,738],B2=[958,646],KRUH=[1,1,1,1.13,1.27,1.4];
const VR=.34;
const vid=(x:number,y:number,a:number[],b:number[])=>{const X=b[0]-a[0],Y=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*X+(y-a[1])*Y)/(X*X+Y*Y)));return Math.hypot(x-a[0]-X*t,y-a[1]-Y*t)};
const prokhid=(x:number,y:number)=>Math.min(vid(x,y,BRAMA,B2),vid(x,y,B2,[890,572]));
export class Pole{
 skeli:Skelia[]=SKELI;
 zakryto=new Uint8Array(GW*GH);rv=1;dil=0;derevo=new Set<string>();voda:string;k:Karta;
 constructor(k:Karta){this.voda=k.voda;const n=(o:Ozd,z:number,p:number)=>SKELI.some(s=>Math.abs(o[1]-s[1])<s[4]+(s[4]>50?16:8)&&o[2]>s[2]-s[4]*VR-z&&o[2]<s[2]+s[4]*VR+z*(s[4]>50?6:3))||prokhid(o[1],o[2])<(o[2]>745&&p>60?112:p);k=this.k={...k,drz:k.drz.filter(o=>!n(o,14,64)),ozd:k.ozd.filter(o=>!n(o,'tmol'.includes(o[0][0])?-2:5,'tkmo'.includes(o[0][0])?0:26))};for(const d of k.drz){const[i,j]=naK(d[1],d[2]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)this.derevo.add((i+a)+','+(j+b))}}
 mokro(x:number,y:number){return x<0||y<0||x>=SX||y>=SY||this.voda[(y>>3)*256+(x>>3)]==='1'}
 naSkeli(x:number,y:number,z=0){return this.skeli.some(s=>((x-s[1])/(s[4]+z))**2+((y-s[2])/(s[4]*VR+z*.6))**2<1)}
 nadvori(x:number,y:number){return Math.hypot(x-BRAMA[0],(y-BRAMA[1])*1.2)<130}
 kriz(x:number,y:number,X:number,Y:number,n=0){const a=this.nadvori(x,y),b=this.nadvori(X,Y),j=(n%3-1)*8;if(a===b)return this.shlyah(x,y,X,Y);const P=[B1[0]+j*.8,B1[1]-j*.6],Q=[B2[0]+j*.8,B2[1]-j*.6];const lu=(x:number,y:number)=>y>770&&x<1000;if(a&&lu(X,Y))return[...P,...this.shlyah(P[0],P[1],X,Y)];if(b&&lu(x,y))return[...this.shlyah(x,y,P[0],P[1]),...P,X,Y];return a?X>950&&X<1075&&Y>650?[...P,X,Y]:[...P,...Q,...this.shlyah(Q[0],Q[1],X,Y)]:x>950&&x<1070&&y>650?[...P,X,Y]:[...this.shlyah(x,y,Q[0],Q[1]),...P,X,Y]}
 rubizh():[number,number]{return[905,832]}
 zovni(r:()=>number):[number,number]{if(this.kr()>1.12){const[x,y]=this.rubizh();return[x-60+r()*130,y-22+r()*30]}for(let n=0;n<80;n++){const t=.05+r()*.95,e=this.kr()*(1.08+r()*.2),x=655+Math.cos(t)*375*e,y=450+Math.sin(t)*255*e;if(x>1230||y>850||this.zakryto[(y/8|0)*128+(x/16|0)]||this.mokro(x,y)||this.naSkeli(x,y,22)||this.nadvori(x,y))continue;return[x,y]}return this.rubizh()}
 vartove(i:number,r:()=>number,x:number,y:number):[number,number]{const A=[0,.5,-.55,1.05,-1.2,1.6,-1.8,2.25,-2.5,2.9],k=this.kr(),g=.82+A[i%10]+(i/10|0)*.27;let b:[number,number]=[x,y],bd=-1e9;for(let n=0;n<40;n++){const t=g+(r()-.5)*(n<28?.62:2.4),e=k*(1.08+r()*.27),X=655+Math.cos(t)*375*e,Y=450+Math.sin(t)*255*e;if(Y<110||Y>940||X<90||this.mokro(X,Y)||this.mokro(X-14,Y)||this.mokro(X+14,Y)||this.naSkeli(X,Y,22)||this.nadvori(X,Y))continue;const L=Math.hypot(X-x,(Y-y)*1.5);let q=0,c=1e9;if(L>260)q-=60;else if(L<40)q-=30;for(const d of this.k.drz){if(Math.abs(d[1]-X)>150||Math.abs(d[2]-Y)>110)continue;c=Math.min(c,L>260?Math.hypot(d[1]-X,(d[2]-Y)*1.6):vid(d[1],d[2]*1.6,[x,y*1.6],[X,Y*1.6]),Math.hypot(d[1]-X,(d[2]-Y)*1.6)*.7)}q+=Math.min(18,c)*3-(n<28?0:25);if(q>bd){bd=q;b=[X,Y]}}return b}
 onovy(bud:Misce[]){this.skeli=SKELI.filter(s=>!bud.some(b=>Math.abs(s[1]-kx(b.i,b.j))+Math.abs(s[2]-ky(b.i,b.j))*2<b.r*CK+s[4]*.95));this.zakryto.fill(0);for(let g=0;g<GH;g++)for(let f=0;f<GW;f++){const x=f*16+8,y=g*8+4;let z=this.mokro(x,y)||this.naSkeli(x,y,2)?1:0;for(const b of bud){const h=b.r*CK*.84;if(Math.abs(x-kx(b.i,b.j))+Math.abs(y-ky(b.i,b.j))*2<h)z=1}this.zakryto[g*GW+f]=z}}
 vilno(m:Misce,bud:Misce[],voda=false){const r=(m.r-1)/2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(!this.klitynka(m.i+a,m.j+b,bud,voda))return false;return true}
 kr(){return KRUH[this.rv]+this.dil*.05}
 mezha(x:number,y:number){const k=this.kr();return((x-655)/(375*k))**2+((y-450)/(255*k))**2<=1&&y>205}
 klitynka(i:number,j:number,bud:Misce[],voda=false){const x=kx(i,j),y=ky(i,j);if(!this.mezha(x,y)||!voda&&this.mokro(x,y)||this.rv<3&&this.derevo.has(i+','+j)||this.naSkeli(x,y,7)||x>870&&prokhid(x,y)<30)return false;for(const b of[...bud,OLT]){const r=(b.r-1)/2+1;if(Math.abs(i-b.i)<=r&&Math.abs(j-b.j)<=r)return false}return true}
 blyzko(x:number,y:number){let f=Math.max(0,Math.min(GW-1,x/16|0)),g=Math.max(0,Math.min(GH-1,y/8|0));if(!this.zakryto[g*GW+f])return g*GW+f;for(let r=1;r<24;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const F=f+a,G=g+b;if(F>=0&&G>=0&&F<GW&&G<GH&&!this.zakryto[G*GW+F])return G*GW+F}return g*GW+f}
 pryamo(x:number,y:number,X:number,Y:number){const n=Math.ceil(Math.hypot(X-x,(Y-y)*2)/6);for(let i=1;i<n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;if(this.zakryto[(b/8|0)*GW+(a/16|0)])return false}return true}
 shlyah(x:number,y:number,X:number,Y:number):number[]{const s=this.blyzko(x,y),e=this.blyzko(X,Y),tam=this.zakryto[Math.max(0,Math.min(GH-1,Y/8|0))*GW+Math.max(0,Math.min(GW-1,X/16|0))]?[e%GW*16+8,(e/GW|0)*8+4]:[X,Y];if(s===e||this.pryamo(x,y,tam[0],tam[1]))return tam;
  const G=new Float32Array(GW*GH).fill(1e9),P=new Int32Array(GW*GH).fill(-1),K:number[][]=[],put=(n:number,f:number)=>{const b=f|0;(K[b]??=[]).push(n)};const h=(n:number)=>Math.hypot(n%GW-e%GW,(n/GW|0)-(e/GW|0));G[s]=0;put(s,h(s));
  for(let b=0;b<K.length;b++){const q=K[b];if(!q)continue;while(q.length){const n=q.pop()!;if(n===e){b=1e9;break}const f=n%GW,g=n/GW|0;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){if(!a&&!c)continue;const F=f+a,H=g+c;if(F<0||H<0||F>=GW||H>=GH)continue;const m=H*GW+F;if(this.zakryto[m]||(a&&c&&(this.zakryto[g*GW+F]||this.zakryto[H*GW+f])))continue;const d=G[n]+(a&&c?1.414:1);if(d<G[m]-.001){G[m]=d;P[m]=n;put(m,Math.max(b,d+h(m)))}}}}
  if(P[e]<0)return[X,Y].map(Math.round);const T:[number,number][]=[[tam[0],tam[1]]];for(let n=P[e];n>=0&&n!==s;n=P[n])T.unshift([n%GW*16+8,(n/GW|0)*8+4]);const o:number[]=[];let cx=x,cy=y,i=0;while(i<T.length){let j=T.length-1;while(j>i&&!this.pryamo(cx,cy,T[j][0],T[j][1]))j--;o.push(...T[j]);[cx,cy]=T[j];i=j+1}return o}
}
