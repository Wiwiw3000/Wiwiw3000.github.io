export const CK=9,GX=650,GY=300,X0=-1024,Y0=-768,SX=2304,SY=1792,GW=208,GH=320,E2=2.2,E3=3.4,SEK=8;
export type Ozd=[string,number,number,number,number];
export const eo=(x:number,y:number)=>Math.hypot((x-655)/375,(y-450)/255);
export const kutr=(x:number,y:number)=>Math.atan2((y-450)/255,(x-655)/375);
export const sektor=(x:number,y:number)=>(Math.round(kutr(x,y)/(Math.PI/4))+SEK)%SEK;
export const tochka=(e:number,t:number):[number,number]=>[655+Math.cos(t)*375*e,450+Math.sin(t)*255*e];
export const centr=(k:number)=>tochka(2.8,k*Math.PI/4);
export const klit=(x:number,y:number)=>((y-Y0)/8|0)*GW+((x-X0)/16|0);
export const plyta=(i:number,j:number):[number,number,number,number]=>{const z=i<0||i>7||j<0||j>3,f=i<0||i>7?1:0,g=j<0||j>3?1:0;let I=i<0?-1-i:i>7?15-i:i,J=j<0?-1-j:j>3?7-j:j;if(z&&I<2&&(J===1||J===2)){I+=4;J=3}return[I,J,f,g]};
export const MOSTY:[number,number][]=[[1040,204],[1040,-204]];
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
const roslyny=(z:number)=>()=>{z=z+0x6D2B79F5>>>0;let t=Math.imul(z^z>>>15,z|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const prokhid=(x:number,y:number)=>Math.min(vid(x,y,BRAMA,B2),vid(x,y,B2,[890,572]));
export class Pole{
 skeli:Skelia[]=SKELI;
 zakryto=new Uint8Array(GW*GH);rv=1;dil=0;derevo=new Set<string>();voda:string;k:Karta;
 constructor(k:Karta){this.voda=k.voda;k=this.hashchi(k);const n=(o:Ozd,z:number,p:number)=>SKELI.some(s=>Math.abs(o[1]-s[1])<s[4]+(s[4]>50?16:8)&&o[2]>s[2]-s[4]*VR-z&&o[2]<s[2]+s[4]*VR+z*(s[4]>50?6:3))||prokhid(o[1],o[2])<(o[2]>745&&p>60?112:p);k=this.k={...k,drz:k.drz.filter(o=>!n(o,14,64)),ozd:k.ozd.filter(o=>!n(o,'tmol'.includes(o[0][0])?-2:5,'tkmo'.includes(o[0][0])?0:26))};for(const d of k.drz){const[i,j]=naK(d[1],d[2]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)this.derevo.add((i+a)+','+(j+b))}}
 hashchi(k:Karta):Karta{const r=roslyny(77),drz=k.drz.filter(o=>!this.halyava(o[1],o[2])),ozd=[...k.ozd],D=['jod0','jod4','jod1','jod3','jod5','jod2','jod0','jod1','jod4','jod3','brz0','brz2','brz1','brz0','suh1','suh2'],O=['tra1','tra0','tra2','tra3','tra1','tra0','pap0','pap1','mushrooms','kus0','kus2','kus1','kam2','kam0','pen'],put=(L:Ozd[],w:number,h:number,N:string[],e0:number,m:number)=>{for(let y=Y0+h;y<SY;y+=h)for(let x=X0+w;x<SX;x+=w){const X=Math.round(x+(r()-.5)*w*1.3),Y=Math.round(y+(r()-.5)*h*1.3),n=N[r()*N.length|0],f=r()<.5?1:0,q=r();if(X>=0&&X<2048&&Y>=0&&Y<1024||eo(X,Y)>e0||q<.12||this.mokro(X,Y)||this.mokro(X-12,Y)||this.mokro(X+12,Y)||MOSTY.some(b=>Math.abs(b[0]-X)<110&&Math.abs(b[1]-Y)<46)||m&&this.halyava(X,Y))continue;L.push([n,X,Y,f,m?5:n[0]==='k'&&n[1]==='a'?0:2])}};put(drz,45,34,D,4.3,1);put(ozd,52,36,O,3.7,0);return{...k,drz,ozd}}
 halyava(x:number,y:number){for(let i=0;i<SEK;i++){const[a,b]=centr(i);if(Math.hypot(x-a,(y-b-8)*1.7)<104)return true}return MOSTY.some(b=>Math.abs(b[0]-x)<78&&Math.abs(b[1]-y)<30)}
 mokro(x:number,y:number){if(x<X0||y<Y0||x>=SX||y>=SY)return true;const i=Math.floor(x/256),j=Math.floor(y/256),[I,J,f,g]=plyta(i,j);let a=x-i*256,b=y-j*256;if(f)a=255.9-a;if(g)b=255.9-b;if(this.voda[(J*256+b>>3)*256+(I*256+a>>3)]!=='1')return false;return!MOSTY.some(q=>Math.abs(q[0]-x)<60&&Math.abs(q[1]-y)<13)}
 naSkeli(x:number,y:number,z=0){return this.skeli.some(s=>((x-s[1])/(s[4]+z))**2+((y-s[2])/(s[4]*VR+z*.6))**2<1)}
 vilne(x:number,y:number,z=16){return!(this.zakryto[klit(x,y)]||this.mokro(x,y)||this.mokro(x-14,y)||this.mokro(x+14,y)||this.naSkeli(x,y,z))}
 bilia(e:number,t:number):[number,number]{for(let n=0;n<60;n++){const q=t+(n%2?1:-1)*(n>>1)*.025,w=e+(n%5-2)*.03,[x,y]=tochka(w,q);if(this.vilne(x,y,20)&&this.vilne(x-40,y,8)&&this.vilne(x+40,y,8))return[x,y]}return tochka(e,t)}
 zovni(r:()=>number,t?:number):[number,number]{for(let n=0;n<80;n++){const u=t==null?.05+r()*.95:t+(r()-.5)*(.3+n*.01),e=t==null?this.kr()*(1.08+r()*.2):this.kr()+.3+r()*(E2-this.kr()-.5),[x,y]=tochka(e,u);if(this.vilne(x,y,22))return[x,y]}return tochka(this.kr()+.3,t??.8)}
 vartove(i:number,r:()=>number,x:number,y:number,kut=-1):[number,number]{const A=[0,.5,-.55,1.05,-1.2,1.6,-1.8,2.25,-2.5,2.9],k=this.kr(),g=kut>=0?kut*Math.PI/4:.82+A[i%10]+(i/10|0)*.27;let b:[number,number]=[x,y],bd=-1e9;for(let n=0;n<26;n++){const t=g+(r()-.5)*(kut>=0?.62:n<18?.7:2.2),e=kut>=0?2.45+r()*.75:k+.16+r()*(E2-k-.3),[X,Y]=tochka(e,t);if(!this.vilne(X,Y,22))continue;const L=Math.hypot(X-x,(Y-y)*1.5);let q=0,c=1e9;if(L>420)q-=40;else if(L<50)q-=30;for(const d of this.k.drz){if(Math.abs(d[1]-X)>60||Math.abs(d[2]-Y)>40)continue;c=Math.min(c,Math.hypot(d[1]-X,(d[2]-Y)*1.6))}q+=Math.min(26,c)*3-(n<18?0:25);if(q>bd){bd=q;b=[X,Y]}}return b}
 onovy(bud:Misce[]){this.skeli=SKELI.filter(s=>!bud.some(b=>Math.abs(s[1]-kx(b.i,b.j))+Math.abs(s[2]-ky(b.i,b.j))*2<b.r*CK+s[4]*.95));this.zakryto.fill(0);for(let g=0;g<GH;g++)for(let f=0;f<GW;f++){const x=X0+f*16+8,y=Y0+g*8+4;let z=this.mokro(x,y)||this.naSkeli(x,y,2)?1:0;for(const b of bud){const h=b.r*CK*.84;if(Math.abs(x-kx(b.i,b.j))+Math.abs(y-ky(b.i,b.j))*2<h)z=1}this.zakryto[g*GW+f]=z}}
 vilno(m:Misce,bud:Misce[],voda=false,dim=false){const r=(m.r-1)/2;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(!this.klitynka(m.i+a,m.j+b,bud,voda,dim))return false;return true}
 kr(){return KRUH[this.rv]+this.dil*.05}
 mezha(x:number,y:number){const k=this.kr();return((x-655)/(375*k))**2+((y-450)/(255*k))**2<=1&&y>205}
 mezhaD(x:number,y:number){const e=eo(x,y);return e>this.kr()+.12&&e<E2-.08}
 klitynka(i:number,j:number,bud:Misce[],voda=false,dim=false){const x=kx(i,j),y=ky(i,j);if(dim){if(!this.mezhaD(x,y)||this.mokro(x,y))return false}else if(!this.mezha(x,y)||!voda&&this.mokro(x,y)||this.rv<3&&this.derevo.has(i+','+j))return false;if(this.naSkeli(x,y,7)||x>870&&prokhid(x,y)<30)return false;for(const b of[...bud,OLT]){const r=(b.r-1)/2+2;if(Math.abs(i-b.i)<=r&&Math.abs(j-b.j)<=r)return false}return true}
 blyzko(x:number,y:number){let f=Math.max(0,Math.min(GW-1,(x-X0)/16|0)),g=Math.max(0,Math.min(GH-1,(y-Y0)/8|0));if(!this.zakryto[g*GW+f])return g*GW+f;for(let r=1;r<24;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const F=f+a,G=g+b;if(F>=0&&G>=0&&F<GW&&G<GH&&!this.zakryto[G*GW+F])return G*GW+F}return g*GW+f}
 pryamo(x:number,y:number,X:number,Y:number){const n=Math.ceil(Math.hypot(X-x,(Y-y)*2)/6);for(let i=1;i<n;i++){const a=x+(X-x)*i/n,b=y+(Y-y)*i/n;if(this.zakryto[klit(a,b)])return false}return true}
 shlyah(x:number,y:number,X:number,Y:number):number[]{const s=this.blyzko(x,y),e=this.blyzko(X,Y),tam=this.zakryto[Math.max(0,Math.min(GH-1,(Y-Y0)/8|0))*GW+Math.max(0,Math.min(GW-1,(X-X0)/16|0))]?[X0+e%GW*16+8,Y0+(e/GW|0)*8+4]:[X,Y];if(s===e||this.pryamo(x,y,tam[0],tam[1]))return tam;
  const G=new Float32Array(GW*GH).fill(1e9),P=new Int32Array(GW*GH).fill(-1),K:number[][]=[],put=(n:number,f:number)=>{const b=f|0;(K[b]??=[]).push(n)};const h=(n:number)=>Math.hypot(n%GW-e%GW,(n/GW|0)-(e/GW|0));G[s]=0;put(s,h(s));
  for(let b=0;b<K.length;b++){const q=K[b];if(!q)continue;while(q.length){const n=q.pop()!;if(n===e){b=1e9;break}const f=n%GW,g=n/GW|0;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){if(!a&&!c)continue;const F=f+a,H=g+c;if(F<0||H<0||F>=GW||H>=GH)continue;const m=H*GW+F;if(this.zakryto[m]||(a&&c&&(this.zakryto[g*GW+F]||this.zakryto[H*GW+f])))continue;const d=G[n]+(a&&c?1.414:1);if(d<G[m]-.001){G[m]=d;P[m]=n;put(m,Math.max(b,d+h(m)))}}}}
  if(P[e]<0)return[X,Y].map(Math.round);const T:[number,number][]=[[tam[0],tam[1]]];for(let n=P[e];n>=0&&n!==s;n=P[n])T.unshift([X0+n%GW*16+8,Y0+(n/GW|0)*8+4]);const o:number[]=[];let cx=x,cy=y,i=0;while(i<T.length){let j=T.length-1;while(j>i&&!this.pryamo(cx,cy,T[j][0],T[j][1]))j--;o.push(...T[j]);[cx,cy]=T[j];i=j+1}return o}
}
