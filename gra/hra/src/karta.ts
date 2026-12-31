export const CK=9,GX=650,GY=300,GW=128,GH=128,SX=2048,SY=1024;
export type Ozd=[string,number,number,number,number];
export type Karta={drz:Ozd[];ozd:Ozd[];voda:string};
export const kx=(i:number,j:number)=>GX+(i-j)*CK,ky=(i:number,j:number)=>GY+(i+j)*CK/2;
export const naK=(x:number,y:number):[number,number]=>{const a=(x-GX)/CK,b=(y-GY)*2/CK;return[Math.round((a+b)/2),Math.round((b-a)/2)]};
export type Misce={i:number;j:number;r:number};
export const OLT={i:0,j:0,r:7};[OLT.i,OLT.j]=naK(566,352);
export class Pole{
 zakryto=new Uint8Array(GW*GH);rv=1;derevo=new Set<string>();voda:string;k:Karta;
 constructor(k:Karta){this.k=k;this.voda=k.voda;for(const d of k.drz){const[i,j]=naK(d[1],d[2]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)this.derevo.add((i+a)+','+(j+b))}}
 mokro(x:number,y:number){return x<0||y<0||x>=SX||y>=SY||this.voda[(y>>3)*256+(x>>3)]==='1'}
 onovy(bud:Misce[]){this.zakryto.fill(0);for(let g=0;g<GH;g++)for(let f=0;f<GW;f++){const x=f*16+8,y=g*8+4;let z=this.mokro(x,y)?1:0;for(const b of bud){const h=b.r*CK*.84;if(Math.abs(x-kx(b.i,b.j))+Math.abs(y-ky(b.i,b.j))*2<h)z=1}this.zakryto[g*GW+f]=z}}
 vilno(m:Misce,bud:Misce[],voda=false){const r=(m.r-1)/2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(!this.klitynka(m.i+a,m.j+b,bud,voda))return false;return true}
 mezha(x:number,y:number){const k=[1,1,1,1.13,1.27,1.4][this.rv];return((x-655)/(375*k))**2+((y-450)/(255*k))**2<=1&&y>205}
 klitynka(i:number,j:number,bud:Misce[],voda=false){const x=kx(i,j),y=ky(i,j);if(!this.mezha(x,y)||!voda&&this.mokro(x,y)||this.rv<3&&this.derevo.has(i+','+j))return false;for(const b of[...bud,OLT]){const r=(b.r-1)/2+1;if(Math.abs(i-b.i)<=r&&Math.abs(j-b.j)<=r)return false}return true}
 blyzko(x:number,y:number){let f=Math.max(0,Math.min(GW-1,x/16|0)),g=Math.max(0,Math.min(GH-1,y/8|0));if(!this.zakryto[g*GW+f])return g*GW+f;for(let r=1;r<24;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const F=f+a,G=g+b;if(F>=0&&G>=0&&F<GW&&G<GH&&!this.zakryto[G*GW+F])return G*GW+F}return g*GW+f}
 pryamo(x:number,y:number,X:number,Y:number){const n=Math.ceil(Math.hypot(X-x,(Y-y)*2)/6);for(let i=1;i<n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;if(this.zakryto[(b/8|0)*GW+(a/16|0)])return false}return true}
 shlyah(x:number,y:number,X:number,Y:number):number[]{const s=this.blyzko(x,y),e=this.blyzko(X,Y),tam=this.zakryto[Math.max(0,Math.min(GH-1,Y/8|0))*GW+Math.max(0,Math.min(GW-1,X/16|0))]?[e%GW*16+8,(e/GW|0)*8+4]:[X,Y];if(s===e||this.pryamo(x,y,tam[0],tam[1]))return tam;
  const G=new Float32Array(GW*GH).fill(1e9),P=new Int32Array(GW*GH).fill(-1),K:number[][]=[],put=(n:number,f:number)=>{const b=f|0;(K[b]??=[]).push(n)};const h=(n:number)=>Math.hypot(n%GW-e%GW,(n/GW|0)-(e/GW|0));G[s]=0;put(s,h(s));
  for(let b=0;b<K.length;b++){const q=K[b];if(!q)continue;while(q.length){const n=q.pop()!;if(n===e){b=1e9;break}const f=n%GW,g=n/GW|0;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){if(!a&&!c)continue;const F=f+a,H=g+c;if(F<0||H<0||F>=GW||H>=GH)continue;const m=H*GW+F;if(this.zakryto[m]||(a&&c&&(this.zakryto[g*GW+F]||this.zakryto[H*GW+f])))continue;const d=G[n]+(a&&c?1.414:1);if(d<G[m]-.001){G[m]=d;P[m]=n;put(m,Math.max(b,d+h(m)))}}}}
  if(P[e]<0)return[X,Y].map(Math.round);const T:[number,number][]=[[tam[0],tam[1]]];for(let n=P[e];n>=0&&n!==s;n=P[n])T.unshift([n%GW*16+8,(n/GW|0)*8+4]);const o:number[]=[];let cx=x,cy=y,i=0;while(i<T.length){let j=T.length-1;while(j>i&&!this.pryamo(cx,cy,T[j][0],T[j][1]))j--;o.push(...T[j]);[cx,cy]=T[j];i=j+1}return o}
}
