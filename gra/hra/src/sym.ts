import{Pole,kx,ky,naK,BRAMA,type Karta,type Misce}from'./karta.ts';import{BUD,D,TEMP,KRV,POV,KRI,SHL,SHLV,EK,type Cina,type Diia,type Emo,type Kri,type Res,type St,type Vyd}from'./dani.ts';import{Dukhy,type Dukh,type Napad,type Pohid,type Selos,type Vyp,type Zar}from'./dukhy.ts';
export const TIK=.1,VERSIA=1;
export type Robota='vilnyi'|'derevo'|'kamin'|'pechery'|'zatop'|'ruiny'|'lava'|'vivtar'|'budivnyk'|'lis';
const VAZH=['grybnyk','vdoma','gotovo','novyidukh','duhKr','vivtar','znahidka','vypadok','naslidok','ranok','tykho','hvylia','selo','popered','tryvoha','kupa'];
export const POVR:Robota[]=['kamin','pechery','zatop','ruiny','lava'];
export type Ahent={x:number;y:number;px:number;py:number;livo:boolean;shl:number[];proy:number;f:string;ch:number};
export type Kult=Ahent&{id:number;rob:Robota;nese:number;stil:number;povno:boolean;bid?:number;bula?:Robota};
export type Bud={id:number;vyd:Vyd;i:number;j:number;r:number;riven:number;cil:number;zal:number;vsi:number;diry:number;rem:boolean;d?:string;chas?:number;e?:Emo;shl?:string};
export type Lyud=Ahent&{id:number;vyd:number;rol:'grybnyk'|'smoloskyp';kor:number;diia?:string};
export type Duh=Ahent&{ye:boolean;cil:number;pid:number};
export type Nakaz=''|'zliakaty'|'zaplutaty'|'zlovyty'|'vbyty';
export const temno=(t:number)=>{const q=t%720;return q<468||q>=691};
export type Kin='vidkryty'|'zakryty'|'vartovyi';
export const ROZ:{cina:Cina;t:number}[]=[{cina:{derevo:60,kamin:30},t:120},{cina:{derevo:250,kamin:200,krystal:80},t:480},{cina:{derevo:900,kamin:700,krystal:500},t:1200}];
export const KINC:Record<Kin,{em:Partial<Record<Emo,number>>;kz?:Partial<Record<Kri,number>>}>={vidkryty:{em:{strah:800,gniv:800}},zakryty:{em:{spokiy:800,smutok:800}},vartovyi:{em:{strah:400,gniv:400,spokiy:400,smutok:400},kz:{dusha:2}}};
const ROZM=[0,1,2,3,3];
export type Lut={id:number;x:number;y:number;k:'derevo'|'kamin'|'iskra';t:number;n?:number};
export type Podia={t:string;x?:number;y?:number;s?:string;n?:number};
export type Stan={v:number;rnd:number;t:number;res:Record<Res,number>;em:Record<Emo,number>;kz:Record<Kri,number>;duhy:Dukh[];skh:string[];dubl:Record<string,number>;pidr:number;sprob:Record<string,number>;knyha:Record<string,string[]>;vyk:{m:Kri[];t:number}|null;sela:Record<string,Selos>;poh:Pohid[];zar:Zar[];zum:{yizha:boolean;teplo:boolean;muzyka:boolean};zn:{st:number;dusha:number};zakr:number[];bury:number;napt:number;nap:Napad|null;dod:number;bachyv:string[];nakaz:Nakaz;lut:Lut[];lutT:number;vyp:Vyp|'';vypT:number;vypB:Vyp[];znN:number;ost:number;kup:boolean;dil:number;roz:{zal:number;vsi:number}|null;kin:Kin|'';riven:number;zaval:number;svit:boolean;pershyi:number;prykhid:number;geroi:Ahent&{cil:string};kult:Kult[];bud:Bud[];dmk:Duh;les:Duh;lyud:Lyud[];grybCherez:number;bulyGryb:number;pryzov:number;duhKr:boolean;liudyCherez:number;liudyBuly:number;kinec:boolean;bach?:string[];poholos?:number;vivt:number;nid:number;zmist:string};
export type Komanda={k:'ity';x:number;y:number}|{k:'zaval'}|{k:'krystal'}|{k:'buduy';vyd:Vyd;i:number;j:number}|{k:'pokr';id:number}|{k:'remont';id:number}|{k:'robota';r:Robota;d:number}|{k:'rosty'}|{k:'zlyty'}|{k:'rozbyty'}|{k:'zliak';id:number}|{k:'korinnia'}|{k:'vivtar';id?:number;e?:Emo}|{k:'buduy2';vyd:Vyd;i:number;j:number;d:string}|{k:'vyklyk';m:Kri[]}|{k:'vypustyty';id:number}|{k:'shliakh';id:number;a:string}|{k:'bur'}|{k:'pohid';selo:string;d:string[];diia:Diia}|{k:'nazad';id:number}|{k:'zdib';d:string;id:number}|{k:'vidstup';id:number}|{k:'hist';id:number;d:string;diia:string}|{k:'zum';a:'yizha'|'teplo'|'muzyka'}|{k:'likuy';d:string}|{k:'dodomu'}|{k:'lut';id:number}|{k:'nakaz';n:Nakaz}|{k:'varta';d:string;v:boolean}|{k:'vybir';a:number}|{k:'perenes';id:number;i:number;j:number}|{k:'znesty';id:number}|{k:'roz'}|{k:'kin';a:Kin};
export const ah=(x:number,y:number):Ahent=>({x,y,px:x,py:y,livo:false,shl:[],proy:0,f:'stoyit',ch:0});
export const HATA:[number,number]=naK(850,347),VHID=[684,322],KUPA=[742,352];
const nove=()=>({em:{strah:0,gniv:0,spokiy:0,smutok:0},kz:Object.fromEntries(KRI.map(k=>[k,0]))as Record<Kri,number>,duhy:[]as Dukh[],skh:[]as string[],dubl:{},pidr:0,sprob:{},knyha:{},vyk:null,sela:{},poh:[]as Pohid[],zar:[]as Zar[],zum:{yizha:true,teplo:true,muzyka:true},zn:{st:0,dusha:0},zakr:[0,0,0,0,0],bury:0,napt:0,nap:null,dod:0,bachyv:[]as string[],nakaz:''as Nakaz,lut:[]as Lut[],lutT:4,vyp:''as Vyp|'',vypT:100,vypB:[]as Vyp[],znN:0,ost:0,kup:false,dil:0,roz:null as{zal:number;vsi:number}|null,kin:''as Kin|''});
export const dopovny=(s:Stan)=>{const n=nove()as unknown as Record<string,unknown>,q=s as unknown as Record<string,unknown>;for(const k in n)if(q[k]===undefined)q[k]=n[k];else if(k==='em'||k==='kz')q[k]={...n[k]as object,...q[k]as object};s.res.travy??=0;if(s.vivt>=0){const b=s.bud.find(b=>b.vyd==='vivtar');if(b)b.chas=s.vivt;s.vivt=-1}for(const b of s.bud)if(b.vyd==='vivtar')b.d??='zemlia';return s};
export const novyi=(zerno=1):Stan=>({v:VERSIA,rnd:zerno>>>0||1,t:0,res:{derevo:0,kamin:0,krystal:0,travy:0},...nove(),riven:1,zaval:0,svit:false,pershyi:-1,prykhid:D.prykhid*60,geroi:{...ah(420,560),cil:''},kult:[],bud:[{id:1,vyd:'shahta',i:0,j:0,r:11,riven:0,cil:0,zal:0,vsi:0,diry:0,rem:false},{id:2,vyd:'hata',i:HATA[0],j:HATA[1],r:7,riven:0,cil:0,zal:0,vsi:0,diry:0,rem:false}],dmk:{...ah(kx(...HATA)+18,ky(...HATA)+17),ye:false,cil:0,pid:0},les:{...ah(0,0),ye:false,cil:0,pid:0},lyud:[],grybCherez:-1,bulyGryb:0,pryzov:-1,duhKr:false,liudyCherez:-1,liudyBuly:0,kinec:false,vivt:-1,nid:3,zmist:''});
export class Hra{
 pole:Pole;podii:Podia[]=[];s:Stan;du:Dukhy;
 constructor(k:Karta,s:Stan){this.s=dopovny(s);this.pole=new Pole(k);this.onovy();this.du=new Dukhy(this)}
 onovy(){this.pole.rv=this.s.riven;this.pole.dil=this.s.dil;this.pole.onovy(this.s.bud)}
 r(){const s=this.s;s.rnd=s.rnd+0x6D2B79F5>>>0;let t=s.rnd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
 pod(t:string,o:Partial<Podia>={}){if(VAZH.includes(t))this.s.ost=this.s.t;this.podii.push({t,...o})}
 b(v:Vyd){return this.s.bud.find(b=>b.vyd===v)}
 ye(v:Vyd,n=1){const b=this.b(v);return!!b&&b.riven>=n}
 bs(v:Vyd){return this.s.bud.filter(b=>b.vyd===v&&b.riven>0)}
 rv(b:Bud){return BUD[b.vyd].rv[b.riven-1]}
 misc(){let m=D.baza;for(const b of this.bs('sklad'))m+=this.rv(b).mistkist!*(b.diry?D.psuie:1)*(b.shl==='velykyi'?1.3:1);return Math.round(m)}
 miscEm(){const b=this.bs('lab')[0];return D.bazaEm+(b?this.rv(b).emocia!:0)}
 miscKr(){const b=this.bs('lab')[0];return b?this.rv(b).krystal_vydu!:D.bazaKr}
 nish(){const b=this.bs('pidval')[0];return b?this.rv(b).nish!:1}
 zhytlo(){return this.bs('namet').reduce((a,b)=>a+this.rv(b).mist!,0)}
 maie(k:string){return k.startsWith('k_')?this.s.kz[k.slice(2)as Kri]:this.s.res[k as Res]}
 stane(c:Cina){return Object.entries(c).every(([k,v])=>this.maie(k)>=v!)}
 platy(c:Cina){for(const[k,v]of Object.entries(c))if(k.startsWith('k_'))this.s.kz[k.slice(2)as Kri]-=v!;else this.s.res[k as Res]-=v!}
 dodaj(k:Res,n:number){const m=this.misc(),a=Math.max(0,Math.min(n,m-this.s.res[k]));this.s.res[k]+=a;return a}
 em(k:Emo,n:number){const m=this.miscEm();if(k==='strah'&&this.s.kin==='vidkryty'&&n>0)n*=2;this.s.em[k]=Math.max(this.s.em[k],Math.min(m,this.s.em[k]+n))}
 dajKr(k:Kri){if(this.s.kz[k]>=this.miscKr())return false;this.s.kz[k]++;return true}
 budovy(){return this.s.bud.filter(b=>b.zal>0)}
 odnoch(){return KRV[this.s.riven-1].budov_odnochasno}
 zainiato(){return this.budovy().length>=this.odnoch()?this.odnoch()>1?'Усі будівничі зайняті':'Зачекай, будуємо інше':''}
 lokatsii(){return this.s.bud.filter(b=>['hata','hai','lok'].includes(b.vyd)).length}
 budova(){return this.s.bud.find(b=>b.zal>0)}
 na(r:Robota){return this.s.kult.filter(k=>k.rob===r).length}
 mozhna(v:Vyd,d=''):string{const s=this.s,q=BUD[v],n=s.bud.filter(b=>b.vyd===v),mk=v==='lok'?this.maksLok():q.maks[s.riven-1];if(v==='hata'&&n[0].riven||v==='hai'&&n.length)return'Вже є';if(!s.svit||s.kult.length<1&&this.s.pershyi!==0)return'Спершу розбуди кристал';if(v!=='namet'&&!this.ye('namet'))return'Спершу постав дім культистів';if(v==='hai'&&s.riven<2)return'Потрібен кристал рівня 2';if(v==='hai'&&!s.duhKr&&s.pryzov<0)return'Спершу з\'єднай два кристали';
  if(v==='lok'){if(!s.skh.includes(d))return'Спершу виклич духа';if(this.lokatsii()>=mk)return this.mozhnaRoz()===''||this.mozhnaRoz()==='Не вистачає ресурсів'?'Немає місця: розчисть ліс':'Більше місць: на рівні кристала '+(s.riven+1)}else if(!['hata','hai'].includes(v)&&n.length>=mk){const i=q.maks.findIndex(m=>m>n.length);return i<0?'Більше не треба':(n.length?'Ще один: ':'Буде ')+'на рівні кристала '+(i+1)}
  if(v==='vivtar'&&d&&n.some(b=>b.d===d))return'Такий уже є';const z=this.zainiato();if(z)return z;if(!this.stane(this.cinaB(v,0,d)))return'Не вистачає ресурсів';return''}
 cinaB(v:Vyd,l:number,d=''):Cina{const q=BUD[v].rv[l],c:Cina={...q.cina},k=v==='hata'?'dmk':v==='hai'?'les':v==='lok'?d:'';if(k&&this.s.dubl[k]>0)for(const x in c)c[x as Res]=Math.ceil(c[x as Res]!*(1-EK.pryzov.dublikat_znyzhka_lokacii));if(k&&q.krystal_svoei_stykhii)(c as Record<string,number>)['k_'+this.du.stykhia(k)]=1;return c}
 vhid(b:Bud):[number,number]{if(b.vyd==='shahta')return[VHID[0],VHID[1]];return[kx(b.i,b.j)-6,ky(b.i,b.j)+b.r*CKP+5]}
 kuda():[number,number]{const b=this.b('sklad');return b&&b.riven?this.vhid(b):[KUPA[0],KUPA[1]]}
 ity(a:Ahent,x:number,y:number){a.shl='rol'in a?this.pole.kriz(a.x,a.y,x,y,(a as Lyud).id):this.pole.shlyah(a.x,a.y,x,y)}
 krokom(a:Ahent,v:number){let d=v*TIK;a.px=a.x;a.py=a.y;while(d>0&&a.shl.length){const dx=a.shl[0]-a.x,dy=a.shl[1]-a.y,l=Math.hypot(dx,dy*1.5);if(Math.abs(dx)>.5)a.livo=dx<0;if(l<=d){a.x=a.shl[0];a.y=a.shl[1];a.shl.splice(0,2);d-=l;a.proy+=l}else{a.x+=dx/l*d;a.y+=dy/l*d;a.proy+=d;d=0}}return!a.shl.length}
 kom(c:Komanda):string{const s=this.s,g=s.geroi;switch(c.k){
  case'ity':g.cil='';g.f='ide';g.ch=0;this.ity(g,c.x,c.y);return'';
  case'zaval':if(s.zaval>=1)return'';g.cil='zaval';g.f='ide';this.ity(g,VHID[0]+16,VHID[1]+10);return'';
  case'krystal':if(s.zaval<1)return'Спершу розчисти вхід';if(!s.svit){s.svit=true;s.pershyi=TEMP.pershyiKultystSek;this.pod('svit')}return'';
  case'buduy':case'buduy2':{const d=c.k==='buduy2'?c.d:c.vyd==='vivtar'?'zemlia':undefined,e=this.mozhna(c.vyd,d);if(e)return e;const m={i:c.i,j:c.j,r:BUD[c.vyd].r};if(c.vyd==='hata'){const b=this.b('hata')!;if(b.riven)return'Вже є';this.poch(b);return''}if(!this.pole.vilno(m,s.bud,c.vyd==='vivtar'&&d==='voda'))return'Тут не стане';const b:Bud={id:s.nid++,vyd:c.vyd,...m,riven:0,cil:0,zal:0,vsi:0,diry:0,rem:false,...(d?{d}:{})};s.bud.push(b);this.poch(b);this.onovy();this.vytisny();return''}
  case'pokr':{const b=s.bud.find(b=>b.id===c.id),e=b?this.mozhnaPokr(b):'?';if(!b||e)return e;this.poch(b);return''}
  case'remont':{const b=s.bud.find(b=>b.id===c.id);if(!b||!b.diry)return'';if(b.zal>0)return'Уже лагодимо';const z=this.zainiato();if(z)return z;const q=this.cinaRem(b);if(!this.stane(q))return'Не вистачає ресурсів';this.platy(q);b.rem=true;b.cil=b.riven;b.vsi=b.zal=this.robRem(b);return''}
  case'robota':{const p=POVR.indexOf(c.r);if(c.r==='vilnyi'||c.r==='vivtar'||c.r==='lis')return'';if(p>=0&&!this.ye('shahta',p+1))return'Спершу відкрий цей поверх';if(c.d>0){if(p>=0&&this.na(c.r)>=this.mistP(p))return'Тут уже повно людей';const k=s.kult.find(k=>k.rob==='vilnyi');if(!k)return'Немає вільних культистів';k.rob=c.r;k.f='novyi';k.nese=0;k.shl=[]}else{const k=s.kult.find(k=>k.rob===c.r&&k.f!=='buduye')??s.kult.find(k=>k.rob===c.r);if(k){if(k.nese>0)this.zdaty(k);k.rob='vilnyi';k.f='novyi';k.nese=0;k.povno=false;k.shl=[]}}return''}
  case'rosty':{const e=this.mozhnaRosty();if(e)return e;const q=KRV[s.riven];this.platy(q.cina);for(const k in q.emocii)s.em[k as Emo]-=q.emocii[k as Emo]!;s.riven++;if(s.riven===2){s.liudyCherez=D.start.smoloskypy_pislia_rivnia2_hv*60}{const w=D.start.hvylia_rivnia2_nagoroda,z=[0,1,3,8,20][s.riven-1];this.dodaj('derevo',w.derevo*z);this.dodaj('kamin',w.kamin*z)}this.onovy();this.pod('hvylia',{n:s.riven});this.chutky(D.poholos.krystal_vyris);return''}
  case'zlyty':if(s.kz.zemlia<1||s.kz.strah<1||s.pryzov>=0||s.duhKr||s.les.ye)return'Потрібні два кристали';s.kz.zemlia--;s.kz.strah--;s.pryzov=D.pryzov*60;this.pod('zlyttia');return'';
  case'rozbyty':{const b=this.b('hai');if(!s.duhKr)return'';if(!b||!b.riven)return'Спершу побудуй гай';s.duhKr=false;const x=kx(b.i,b.j)+22,y=ky(b.i,b.j)+10;Object.assign(s.les,ah(x,y),{ye:true,cil:0,pid:0});s.liudyCherez=Math.min(s.liudyCherez,TEMP.liudyPislyaLisaSek);this.pod('lisovyk',{x,y});return''}
  case'zliak':{if(s.kinec)return this.du.kom({k:'hist',id:c.id,d:'dmk',diia:'zliakaty'});const l=s.lyud.find(l=>l.id===c.id);if(!l||!s.dmk.ye)return'';if(l.rol==='smoloskyp')return'Домовик сам не впорається. Поклич Лісовика';if(l.f==='tikaye'||l.f==='krychyt')return'';s.dmk.cil=l.id;s.dmk.f='polyuye';return''}
  case'korinnia':if(!s.les.ye)return'';if(!s.lyud.some(l=>l.rol==='smoloskyp'&&l.f!=='tikaye'))return'Нікого ловити';if(!['stoyit','dodomu','hulyaye'].includes(s.les.f))return'';s.les.f='polyuye';s.les.shl=[];return'';
  case'vivtar':{const b=c.id?s.bud.find(b=>b.id===c.id):this.bs('vivtar')[0];return b?this.pochVivt(b,c.e):''}
  case'shliakh':{const b=s.bud.find(b=>b.id===c.id),q=b&&SHLV[b.vyd];if(!b||!q||b.shl||b.riven+BUD[b.vyd].z<3||!SHL[q][c.a])return'';b.shl=c.a;return''}
  case'bur':{const q=EK.shahta.bury,m=q.maks[this.b('shahta')!.riven-1];if(!m)return'Потрібна шахта рівня 4';if(s.bury>=m)return'Більше бурів не влізе';if(!this.stane(q.cina))return'Не вистачає ресурсів';this.platy(q.cina);s.bury++;return''}
  case'lut':{const o=s.lut.find(o=>o.id===c.id);if(!o)return'';s.lut=s.lut.filter(q=>q!==o);if(o.k==='iskra'){const b=this.budova();if(b){b.zal=Math.max(.001,b.zal-Math.min(b.vsi*.12,.35));this.pod('zbir',{x:o.x,y:o.y,s:'iskra',n:0})}}return''}
  case'perenes':{const b=s.bud.find(b=>b.id===c.id),e=b?this.mozhnaPer(b):'?';if(!b||e)return e;const R=s.bud.filter(q=>q!==b);if(!this.pole.vilno({i:c.i,j:c.j,r:b.r},R,b.vyd==='vivtar'&&b.d==='voda'))return'Тут не стане';b.i=c.i;b.j=c.j;this.pislia(b.id);this.onovy();this.vytisny();const k=b.vyd==='hai'?'les':b.vyd==='lok'?b.d:'',d=k&&s.duhy.find(d=>d.k===k);if(d&&d.stan==='dim'&&['stoyit','spyt','hulyaye'].includes(d.f)){d.f='dodomu';this.ity(d,...this.du.mis(k))}this.pod('pochatok',{x:kx(b.i,b.j),y:ky(b.i,b.j)});return''}
  case'znesty':{const b=s.bud.find(b=>b.id===c.id),e=b?this.mozhnaZn(b):'?';if(!b||e)return e;const q=this.povern(b);s.bud=s.bud.filter(q=>q!==b);for(const k in q)this.dodaj(k as Res,q[k as Res]!);this.pislia(b.id);this.onovy();this.vytisny();this.pod('zneseno',{x:kx(b.i,b.j),y:ky(b.i,b.j),s:b.vyd});return''}
  case'roz':{const e=this.mozhnaRoz();if(e)return e;const q=ROZ[s.dil];this.platy(q.cina);s.roz={zal:q.t,vsi:q.t};this.rozch();return''}
  case'kin':{const e=this.mozhnaKin(c.a);if(e)return e;const q=KINC[c.a];for(const k in q.em)s.em[k as Emo]-=q.em[k as Emo]!;for(const k in q.kz)s.kz[k as Kri]-=q.kz[k as Kri]!;s.kin=c.a;this.pod('kin',{s:c.a});return''}
  case'nakaz':if(c.n==='zlovyty'&&!this.bs('zar').length)return'Потрібен дім гостей';s.nakaz=c.n;return'';
  case'varta':{const d=s.duhy.find(d=>d.k===c.d);if(d)d.varta=c.v;return''}
  default:return this.du.kom(c)
 }}
 maksLok(){return BUD.lok.maks[this.s.riven-1]+this.s.dil}
 pislia(id:number){for(const k of this.s.kult)if(k.bid===id&&['idebud','buduye','tudy','obriad'].includes(k.f)){k.f='novyi';k.shl=[]}}
 zaiz(b:Bud){return b.zal>0?'Спершу добудуй':b.chas!>0?'Спершу закінчи обряд':this.s.nap?'Спершу відбий напад':''}
 mozhnaPer(b:Bud){return['shahta','hata'].includes(b.vyd)||!b.riven?'Це не переносять':this.zaiz(b)}
 mozhnaZn(b:Bud):string{const s=this.s;if(['shahta','hata','hai','lok'].includes(b.vyd)||!b.riven)return'Це не зносять';const z=this.zaiz(b);if(z)return z;if(b.vyd==='namet'&&(this.bs('namet').length<2||s.kult.length>this.zhytlo()-this.rv(b).mist!))return'Культистам ніде буде жити';if(b.vyd==='pidval'&&s.skh.length>1)return'Там чекають духи';if(b.vyd==='zar'&&s.zar.length)return'Там живуть гості';return''}
 povern(b:Bud):Partial<Record<Res,number>>{const o:Partial<Record<Res,number>>={};for(let i=0;i<b.riven;i++){const c=BUD[b.vyd].rv[i].cina;for(const k of['derevo','kamin','krystal','travy']as const)if(c[k])o[k]=(o[k]??0)+c[k]!/2}for(const k in o)o[k as Res]=Math.floor(o[k as Res]!);return o}
 mozhnaRoz():string{const s=this.s;if(s.roz)return'Уже розчищають';if(!s.kinec)return'Спершу захисти ліс';if(s.dil>=ROZM[s.riven-1])return s.riven<4?'Далі: на рівні кристала '+(s.riven+1):'Більше нікуди';if(!s.kult.length)return'Потрібен культист';return this.stane(ROZ[s.dil].cina)?'':'Не вистачає ресурсів'}
 mozhnaKin(a:Kin):string{const s=this.s,q=KINC[a];if(s.riven<5)return'Печать ще міцна';if(s.kin)return'Ти вже вибрав';return Object.entries(q.em).some(([k,v])=>s.em[k as Emo]<v!)||Object.entries(q.kz??{}).some(([k,v])=>s.kz[k as Kri]<v!)?'Ще не вистачає':''}
 povernut(w:Kult){const B=w.bula,p=B?(['kamin','pechery','zatop','ruiny','lava']as string[]).indexOf(B):-1;w.rob=B&&(p<0||this.na(B)<this.mistP(p))?B:'vilnyi';w.bula=undefined;w.f='novyi';w.shl=[]}
 rozch(){const s=this.s,z=s.roz;if(!z)return;const w=s.kult.find(k=>k.rob==='lis');if(!w){const v=this.vilnyiAbo();if(v){v.rob='lis';v.f='novyi';v.shl=[]}return}if(w.f!=='rubaye')return;z.zal-=TIK;if(z.zal>0)return;s.roz=null;s.dil++;this.povernut(w);this.onovy();this.pod('rozch',{x:w.x,y:w.y,n:s.dil})}
 mistP(p:number){return POV[p].mist+(this.b('shahta')!.shl==='shyrshe'?1:0)}
 mozhnaRosty():string{const s=this.s,q=KRV[s.riven];if(!q)return'Найвищий рівень';if(this.ye('shahta',1)&&!this.ye('shahta',q.shahta_riven))return'Потрібна шахта рівня '+q.shahta_riven;if(s.riven>1&&s.duhy.length<q.duhiv_u_lokaciah)return`Потрібно духів: ${s.duhy.length}/${q.duhiv_u_lokaciah}`;if(this.miscEm()<Math.max(...Object.values(q.emocii)))return(this.b('lab')?'Покращ':'Постав')+' лабораторію: емоціям бракує місця';if(Object.entries(q.cina).some(([k,v])=>!k.startsWith('k_')&&v>this.misc()))return'Замалий склад';if(!this.stane(q.cina)||Object.entries(q.emocii).some(([k,v])=>s.em[k as Emo]<v!))return'Кристал ще голодний';return''}
 chasVivt(b:Bud){return this.rv(b).chas!*60*(b.vyd==='vivtar'&&this.bilia(b)?EK.budivli.vivtar_stykhii.bilia_dzherela_mnozhnyk_chasu:1)}
 bilia(b:Bud){const x=kx(b.i,b.j),y=ky(b.i,b.j);if(b.d==='voda'){for(let a=0;a<12;a++)if(this.pole.mokro(x+Math.cos(a*.52)*100,y+Math.sin(a*.52)*56))return true;return false}if(b.d==='tin')return this.pole.k.drz.some(d=>Math.hypot(d[1]-x,(d[2]-y)*1.7)<100);if(b.d==='vogon')return this.s.bud.some(q=>q.vyd==='shahta'&&Math.hypot(kx(q.i,q.j)-x,(ky(q.i,q.j)-y)*1.7)<150);return Math.hypot(x-655,(y-450)*1.5)<110}
 vilnyiAbo():Kult|undefined{const s=this.s,v=s.kult.find(k=>k.rob==='vilnyi'&&k.f!=='buduye')??s.kult.find(k=>k.rob==='vilnyi');if(v){v.bula=undefined;return v}const R=(this.budovy().length?undefined:s.kult.find(k=>k.rob==='budivnyk'))??s.kult.filter(k=>k.rob!=='vivtar'&&k.rob!=='lis').sort((a,b)=>this.na(b.rob)-this.na(a.rob))[0];if(R){R.bula=R.rob;R.nese=0}return R}
 pochVivt(b:Bud,e?:Emo):string{const s=this.s,q=this.rv(b);if(!b.riven||b.zal>0)return'';if((b.chas??0)>0)return'Вівтар уже працює';const k=(b.vyd==='emo'?e:b.d)as Kri;if(!k)return'';if(s.kz[k]>=this.miscKr())return'Для такого кристала немає місця';if(s.res.krystal<q.krystaliv!)return'Треба '+q.krystaliv+' простих кристалів';if(e&&s.em[e]<q.emocii!)return'Замало емоції';const w=this.vilnyiAbo();if(!w)return'Потрібен культист';s.res.krystal-=q.krystaliv!;if(e){s.em[e]-=q.emocii!;b.e=e}b.chas=this.chasVivt(b);w.rob='vivtar';w.bid=b.id;w.f='novyi';w.shl=[];return''}
 mozhnaPokr(b:Bud){const q=BUD[b.vyd];if(!b.riven)return'Ще не збудовано';if(b.zal>0)return'Ще будуємо';if(b.riven>=q.max)return'Найвищий рівень';const n=q.rv[b.riven];if(this.s.riven<n.riven_krystala)return'Потрібен кристал рівня '+n.riven_krystala;if(b.diry)return'Спершу полагодь';const z=this.zainiato();if(z)return z;const c=this.cinaB(b.vyd,b.riven,b.d);if(Object.entries(c).some(([k,v])=>!k.startsWith('k_')&&v!>this.misc()))return'Замалий склад';return this.stane(c)?'':'Не вистачає ресурсів'}
 robRem(b:Bud){return Math.max(.5,BUD[b.vyd].rv[b.riven-1].robota*D.remontR)}
 cinaRem(b:Bud):Cina{const o:Cina={};for(let i=0;i<b.riven;i++)for(const k of['derevo','kamin']as const)o[k]=(o[k]||0)+Math.ceil((BUD[b.vyd].rv[i].cina[k]||0)*D.remont[Math.max(0,b.diry-1)]);return o}
 poch(b:Bud){const n=BUD[b.vyd].rv[b.riven],k=b.vyd==='hata'?'dmk':b.vyd==='hai'?'les':b.vyd==='lok'?b.d!:'';this.platy(this.cinaB(b.vyd,b.riven,b.d));if(k&&this.s.dubl[k]>0)this.s.dubl[k]--;b.cil=b.riven+1;b.vsi=b.zal=n.robota;this.pod('pochatok',{x:kx(b.i,b.j),y:ky(b.i,b.j)})}
 budivnyky(){const K=this.s.kult;return[...K.filter(k=>k.rob==='budivnyk'),...K.filter(k=>k.rob==='vilnyi')]}
 mozheBud(){return Math.min(D.maksBud,this.budivnyky().length)+1}
 budut(b:Bud){return Math.min(D.maksBud,this.s.kult.filter(k=>k.f==='buduye'&&k.bid===b.id).length)+(this.s.geroi.f==='buduye'&&this.s.geroi.cil==='bud'+b.id?1:0)}
 shvBud(){return this.bs('namet').some(b=>b.shl==='robitnyky')?1.15:1}
 sekund(b:Bud){const n=this.budut(b);return b.zal*60/((n||this.mozheBud())**D.step*this.shvBud())}
 sekZa(robota:number){return robota*60/this.mozheBud()**D.step}
 vytisny(){const s=this.s;for(const a of[s.geroi,...s.kult,...s.lyud]){if(a.shl.length){const X=a.shl.at(-2)!,Y=a.shl.at(-1)!;this.ity(a,X,Y)}}}
 bud2(b:Bud){b.riven=b.cil;b.zal=0;if(b.vyd==='lab'||b.vyd==='pidval'||b.vyd==='lok')this.s.bachyv.includes(b.vyd)||this.s.bachyv.push(b.vyd);const x=kx(b.i,b.j),y=ky(b.i,b.j);if(b.rem){b.rem=false;b.diry=0;this.pod('polahodzheno',{x,y,s:b.vyd});return}this.pod('gotovo',{x,y,s:b.vyd,n:b.riven});const s=this.s;if(b.vyd==='hata'&&b.riven===1){s.dmk.ye=true;s.grybCherez=D.start.gribnyk_pislia_domovyka_hv*60;this.pod('domovyk',{x,y})}if(b.vyd==='shahta'&&b.riven===2){s.kz.zemlia+=D.start.persha_pechera_nagoroda.k_zemlia;s.kz.strah+=D.start.persha_pechera_nagoroda.k_strah;this.pod('pechery')}}
 krok(){const s=this.s;s.t+=TIK;this.geroi();s.kult.forEach(k=>this.kult(k));this.buduvaty();this.pryhid();this.lyudy();this.domovyk();this.lisovyk();
  const hv=TIK/60;if(s.riven>1)this.dodaj('krystal',D.krystalZaHv*hv);if(s.dmk.ye)this.em('spokiy',D.spokiy*hv);if(s.riven>1)this.em('strah',D.strahLis*hv);this.lutok();this.vivtari();this.rozch();this.shahtaR();this.du.krok();
  if(s.pryzov>=0&&(s.pryzov-=TIK)<=0){s.pryzov=-1;s.duhKr=true;this.pod('duhKr')}}
 lutok(){const s=this.s;for(const o of s.lut)o.t-=TIK;s.lut=s.lut.filter(o=>o.t>0&&o.k==='iskra'&&this.budova());if(!s.svit||(s.lutT-=TIK)>0)return;s.lutT=7+this.r()*6;this.lutNova()}
 lutNova(){const s=this.s,b=this.budova();if(!b||b.vyd==='shahta'||s.lut.length>=3)return;for(let i=0;i<12;i++){const x=kx(b.i,b.j)+(this.r()-.5)*110,y=ky(b.i,b.j)+30+this.r()*26;if(this.pole.zakryto[(y/8|0)*128+(x/16|0)]||s.bud.some(b=>Math.abs(x-kx(b.i,b.j))+Math.abs(y-ky(b.i,b.j))*2<b.r*9+6))continue;s.lut.push({id:s.nid++,x,y,k:'iskra',t:14});return}}
 vivtari(){const s=this.s;for(const b of s.bud){if(!(b.chas!>0))continue;const w=s.kult.find(k=>k.rob==='vivtar'&&k.bid===b.id);if(!w){const v=this.vilnyiAbo();if(v){v.rob='vivtar';v.bid=b.id;v.f='novyi';v.shl=[]}continue}if(w.f!=='obriad')continue;b.chas=b.chas!-TIK*(b.diry?.5:1);if(b.chas<=0){b.chas=0;this.povernut(w);const k=(b.vyd==='emo'?b.e:b.d)as Kri;this.s.kz[k]++;this.pod('vivtar',{x:kx(b.i,b.j),y:ky(b.i,b.j),s:k})}}}
 shahtaR(){const s=this.s,m=this.b('shahta')!;for(let p=1;p<m.riven;p++){if(s.zakr[p]>0){s.zakr[p]=Math.max(0,s.zakr[p]-TIK);if(!s.zakr[p])this.pod('poverh',{n:p});continue}const n=this.lud(p);if(!n)continue;const hv=TIK/60,q=POV[p].nebezpeka,g=m.shl==='glybshe';if(q&&this.r()<q.shans_za_hv*(g?1.5:1)*hv){s.zakr[p]=q.zakryto_hv*60;this.pod('obval',{n:p,s:q.nazva})}
   const Z=EK.shahta.znahidky,mz=g?1.75:1;for(const[k,z]of[['st',Z.stykhiinyi],['dusha',Z.dusha]]as const){if(!z.poverhy.includes(POV[p].id))continue;s.zn[k]+=n*hv*mz;if(s.zn[k]>=(k==='st'?Math.min(z.garantia_liudyno_hv,25*2**(s.znN??0)):z.garantia_liudyno_hv)||this.r()<z.shans_za_liudyno_hv*n*hv*mz){const w=k==='dusha'?'dusha':(L=>L[this.r()*L.length|0])((s.znN?['zemlia','voda','tin','vogon']:['voda','tin','vogon'])as Kri[]);if(this.dajKr(w)){s.zn[k]=0;if(k==='st')s.znN=(s.znN??0)+1;this.pod('znahidka',{s:w})}}}}}
 lud(p:number){const m=this.b('shahta')!.riven;return this.s.kult.filter(k=>k.rob===POVR[p]&&!k.povno).length+(p===m-1?this.s.bury*2:0)}
 shvyd(p:number){const n=this.lud(p);return n&&!(this.s.zakr[p]>0)?(1+D.bonus*(this.b('shahta')!.riven-1))*n**D.step:0}
 dohid(){const s=this.s,o:Record<string,number>={derevo:0,kamin:0,krystal:0,travy:0,strah:0,smutok:0,gniv:0,spokiy:0},m=this.misc(),d=s.kult.filter(k=>k.rob==='derevo'&&!k.povno).length;if(d)o.derevo+=this.rubka()*d**D.step;for(let p=0;p<5;p++){const v=this.shvyd(p);if(v)for(const k in POV[p].dae)o[k]+=POV[p].dae[k as Res]!*v}if(s.geroi.cil==='zbir'){o.derevo+=D.geroi.derevo;o.kamin+=D.geroi.kamin}if(s.riven>1){o.krystal+=D.krystalZaHv;o.strah+=D.strahLis}if(s.dmk.ye)o.spokiy+=D.spokiy;this.du.dohid(o);for(const k in o)o[k]=(k in s.res?s.res[k as Res]>=m-.01&&o[k]>0:s.em[k as Emo]>=this.miscEm())?0:o[k]/60;return o}
 geroi(){const s=this.s,g=s.geroi,tut=this.krokom(g,62),b=this.budova();
  if(g.cil==='zaval'){if(!tut)return;g.f='kopaye';g.livo=true;s.zaval=Math.min(1,s.zaval+TIK/TEMP.zavalSek);if(s.zaval>=1){const h=this.b('shahta')!;h.riven=1;s.res.derevo+=D.start.derevo;s.res.kamin+=D.start.kamin;g.cil='';g.f='stoyit';g.ch=0;this.pod('vhid',{x:VHID[0],y:VHID[1]})}return}
  if(!tut){return}
  if(g.f==='ide'&&!g.cil){g.f='stoyit';g.ch=0}
  g.ch+=TIK;if(!s.svit)return;
  if(b&&g.cil!=='bud'+b.id){if(g.f==='stoyit'&&g.ch<2.5&&!g.cil)return;g.cil='bud'+b.id;const[x,y]=this.bila(b,0);this.ity(g,x,y);g.f='idebud';return}
  if(b){g.f='buduye';g.livo=g.x>kx(b.i,b.j);return}
  if(g.cil.startsWith('bud')){g.cil='';g.f='stoyit';g.ch=0;return}
  if(g.f==='stoyit'&&g.ch>5&&!g.cil){const p=this.uzlissia(g.ch);g.cil='zbir';g.f='idezbir';this.ity(g,p[0],p[1]);g.ch=0;return}
  if(g.cil==='zbir'){g.f='zbyraye';this.dodaj('derevo',D.geroi.derevo*TIK/60*(12/9));this.dodaj('kamin',D.geroi.kamin*TIK/60*(12/9));if(g.ch>24){const p=this.uzlissia(0);g.ch=0;g.f='idezbir';this.ity(g,p[0],p[1])}}}
 uzlissia(_:number):[number,number]{const d=this.pole.k.drz.filter(d=>{const e=((d[1]-650)/330)**2+((d[2]-450)/215)**2;return e>1&&e<1.32&&d[2]>300&&!this.pole.mokro(d[1]+14,d[2]+4)&&!'k'.includes(d[0][0])});const q=d[this.r()*d.length|0];return q?[q[1]+(q[1]>650?-15:15),q[2]+4]:[500,600]}
 rubka(){return D.rubka*(1+.25*Math.max(0,this.s.riven-2))}
 dae(R:Robota):Partial<Record<Res,number>>{return R==='derevo'?{derevo:this.rubka()}:POV[POVR.indexOf(R)].dae}
 zdaty(k:Kult):[Res,number]{const d=this.dae(k.rob);let z=1,r:Res='derevo',n=0;for(const q in d){const w=k.nese*d[q as Res]!,a=this.dodaj(q as Res,w);z=Math.min(z,w>0?(w-a)/w:0);if(a>n){n=a;r=q as Res}}k.nese*=z;return[n?r:Object.keys(d)[0]as Res,n]}
 bila(b:Bud,n:number):[number,number]{const a=1.2+n*.95,r=b.r*CKP*2+13;return[kx(b.i,b.j)+Math.cos(a)*r*.86,ky(b.i,b.j)+Math.sin(a)*r*.52]}
 kult(k:Kult){const s=this.s,tut=this.krokom(k,30+(k.id%3)),R=k.rob;k.ch+=TIK;
  if(R==='vivtar'){const b=s.bud.find(b=>b.id===k.bid);if(!b||!(b.chas!>0)){k.rob=k.bula==='budivnyk'?k.bula:'vilnyi';k.bula=undefined;k.f='novyi';return}if(k.f==='novyi'){const x=kx(b.i,b.j),y=ky(b.i,b.j);this.ity(k,x-44,y+26);k.f='tudy'}else if(k.f==='tudy'&&tut){k.f='obriad';k.livo=false}return}
  if(R==='lis'){if(!s.roz){this.povernut(k);return}if(k.f==='novyi'){const p=this.uzlissia(0);this.ity(k,p[0],p[1]);k.f='tudy'}else if(k.f==='tudy'&&tut){k.f='rubaye';k.ch=0}return}
  if(R==='vilnyi'||R==='budivnyk'){const Bs=this.budovy();if(Bs.length){const i=this.budivnyky().indexOf(k);if(i<D.maksBud*Bs.length){const b=Bs[i%Bs.length];if(k.f!=='idebud'&&k.f!=='buduye'||k.bid!==b.id){k.bid=b.id;k.f='idebud';const[x,y]=this.bila(b,(i/Bs.length|0)+1);this.ity(k,x,y);return}if(tut){k.f='buduye';k.livo=k.x>kx(b.i,b.j)}return}}
   if(k.f==='idebud'||k.f==='buduye'||k.f==='novyi'||k.f==='pryishov'&&tut){k.f='stoyit';k.ch=this.r()*6;k.shl=[]}
   if(k.f==='stoyit'&&k.ch>9){const N=this.bs('namet'),n=N[k.id%Math.max(1,N.length)]??this.b('namet'),x=n?kx(n.i,n.j):655,y=n?ky(n.i,n.j)+46:400;k.f='hulyaye';k.ch=0;this.ity(k,x+(this.r()-.5)*150,y+this.r()*44)}
   if(k.f==='hulyaye'&&tut){k.f='stoyit';k.ch=this.r()*5}return}
  const p=POVR.indexOf(R),n=p<0?this.na(R):this.lud(p),bon=p<0?1:1+D.bonus*(this.b('shahta')!.riven-1);
  if(!k.povno&&k.f!=='novyi'&&!(s.zakr[p]>0))k.nese+=(p<0?1:bon*n/Math.max(1,this.lud(p)-(p===this.b('shahta')!.riven-1?s.bury*2:0)))*Math.max(1,n)**(D.step-1)*TIK/60;
  if(k.f==='novyi'){if(p<0){const p=this.uzlissia(0);this.ity(k,p[0],p[1])}else this.ity(k,VHID[0],VHID[1]);k.f='tudy';return}
  if(k.f==='tudy'&&tut){k.f=p<0?'rubaye':'vseredyni';k.ch=0;return}
  if((k.f==='rubaye'||k.f==='vseredyni')&&k.ch>16+k.id%4+Math.max(0,p-1)*2){k.f='nese';const q=this.kuda();this.ity(k,q[0]+(k.id%3-1)*9,q[1]);return}
  if(k.f==='nese'&&tut){const[res,a]=this.zdaty(k);if(k.nese>.012){if(!k.povno){k.povno=true;this.pod('povno',{x:k.x,y:k.y,s:res})}return}if(k.povno||a>0)this.pod('dodano',{x:k.x,y:k.y,s:res,n:a});k.povno=false;k.nese=0;k.f='novyi'}}
 buduvaty(){for(const b of this.budovy()){const n=this.budut(b);if(!n)continue;b.zal-=n**D.step*this.shvBud()*TIK/60;if(b.zal<=0)this.bud2(b)}}
 novKult(){const s=this.s,k:Kult={...ah(...BRAMA),id:s.nid++,rob:'vilnyi',nese:0,stil:s.kult.length%3,povno:false,f:'pryishov'};s.kult.push(k);k.shl=this.pole.kriz(k.x,k.y,650+(s.kult.length%3)*22,390+s.kult.length*7,k.id);this.pod('kultyst',{n:s.kult.length})}
 pryhid(){const s=this.s;if(s.pershyi>0&&(s.pershyi-=TIK)<=0){this.novKult();s.pershyi=s.kult.length<D.naStarti?TEMP.shcheKultystSek:0}if(s.kult.length&&s.kult.length<this.zhytlo()){if(s.riven<D.poholos.z_rivnia){if((s.prykhid-=TIK)<=0){s.prykhid=D.prykhid*60;this.novKult()}}else if((s.poholos??0)>=D.poholos.treba){s.poholos=0;this.novKult()}}}
 chutky(n:number){const s=this.s;if(s.riven<D.poholos.z_rivnia)return;s.poholos=Math.min(D.poholos.treba,(s.poholos??0)+n);this.pod('poholos',{n})}
 lyudy(){const s=this.s;
  if(s.grybCherez>0&&(s.grybCherez-=TIK)<=0){const l:Lyud={...ah(BRAMA[0]-10+this.r()*20,BRAMA[1]),id:s.nid++,vyd:s.bulyGryb%3,rol:'grybnyk',kor:0,f:'ide'};this.ity(l,...this.pole.zovni(()=>this.r()));s.lyud.push(l);this.pod('grybnyk',{x:l.x,y:l.y,n:s.bulyGryb});s.bulyGryb++}
  if(s.liudyCherez>0&&s.les.ye&&(s.liudyCherez-=TIK)<=0){s.liudyBuly++;for(let i=0;i<D.start.smoloskypy_liudei;i++){const l:Lyud={...ah(BRAMA[0]-34+i*34,BRAMA[1]+(i%2)*16),id:s.nid++,vyd:i,rol:'smoloskyp',kor:0,f:'ide'};s.lyud.push(l)}this.cilLyudei();this.pod('tryvoha',{x:1010,y:740})}
  for(const l of[...s.lyud]){l.ch+=TIK;if(l.f==='biy'){if(this.krokom(l,34)){const v=s.duhy.find(d=>d.f==='biy'||d.f==='b_ye');if(v)l.livo=v.x<l.x}continue}const tut=this.krokom(l,l.f==='tikaye'?72:l.rol==='smoloskyp'?13:22);
   if(l.f==='krychyt'&&l.ch>1.3){l.f='tikaye';l.ch=0;if(l.rol==='smoloskyp'&&s.nap)this.ity(l,...s.nap.zv);else this.ity(l,...BRAMA)}
   else if(l.f==='tikaye'&&tut){s.lyud=s.lyud.filter(q=>q!==l);if(l.rol==='smoloskyp'&&!s.nap&&!s.lyud.some(q=>q.rol==='smoloskyp')){this.chutky(D.poholos.vidbyly_napad);if(!s.kinec){s.kinec=true;this.dodaj('derevo',40);this.dodaj('kamin',40);this.dodaj('krystal',100);this.pod('kinec')}}}
   else if(l.f==='tryma'){l.kor=Math.min(1,l.kor+TIK*1.6);if(l.ch>5.5){l.f='krychyt';l.ch=0;l.kor=0;const z=D.zliak;this.em('strah',z.strah);this.em('gniv',z.gniv);this.pod('emocia',{x:l.x,y:l.y-20,s:'strah',n:z.strah});this.pod('emocia',{x:l.x,y:l.y-20,s:'gniv',n:z.gniv})}}
   else if(l.f==='ide'&&tut&&!(l.rol==='smoloskyp'&&s.nap?.faza==='idut'&&s.nap.hto.length)){if(l.rol==='grybnyk'){l.f='shukaye';l.ch=0}else{l.f='palyt';l.ch=0}}
   else if(l.f==='shukaye'&&l.ch>9){l.ch=0;l.f='ide';this.ity(l,...this.pole.zovni(()=>this.r()))}
   else if(l.f==='palyt'&&l.ch>9){const b=s.bud.filter(b=>b.riven&&!b.diry&&b.vyd!=='shahta').sort((a,c)=>Math.hypot(kx(a.i,a.j)-l.x,ky(a.i,a.j)-l.y)-Math.hypot(kx(c.i,c.j)-l.x,ky(c.i,c.j)-l.y))[0];l.ch=0;if(b&&Math.hypot(kx(b.i,b.j)-l.x,ky(b.i,b.j)-l.y)<b.r*CK2+40){b.diry=Math.min(3,b.diry+1);if(s.nap)s.nap.sh--;this.pod('dira',{x:kx(b.i,b.j),y:ky(b.i,b.j),s:b.vyd});this.cilLyudei()}}}}
 cilLyudei(){const s=this.s,L=s.lyud.filter(l=>l.rol==='smoloskyp'&&['ide','palyt'].includes(l.f));if(!L.length)return;const b=s.bud.filter(b=>b.riven&&!b.diry&&!b.zal&&b.vyd!=='shahta').sort((a,c)=>ky(c.i,c.j)-ky(a.i,a.j))[0]??this.b('shahta')!;L.forEach((l,i)=>{const[x,y]=this.vhid(b);l.f='ide';this.ity(l,x-24+i*26,y+7+(i%2)*7)})}
 domovyk(){const s=this.s,d=s.dmk;if(!d.ye||s.kinec)return;d.ch+=TIK;const h=this.b('hata')!,X=kx(h.i,h.j)+18,Y=ky(h.i,h.j)+17,tut=this.krokom(d,d.f==='polyuye'?44:20);
  if(d.f==='polyuye'){const l=s.lyud.find(l=>l.id===d.cil);if(!l){d.f='dodomu';this.ity(d,X,Y);return}if(Math.hypot(l.x-d.x,(l.y-d.y)*1.5)<30){d.f='lyakaye';d.ch=0;d.shl=[];d.livo=l.x<d.x;l.f='krychyt';l.ch=0;l.shl=[];l.livo=d.x<l.x;const p=s.bulyGryb<=1,n=p?D.start.gribnyk_strah:D.zliak.strah;this.em('strah',n);this.pod('emocia',{x:l.x,y:l.y-20,s:'strah',n});if(!p){this.em('gniv',D.zliak.gniv);this.pod('emocia',{x:l.x,y:l.y-20,s:'gniv',n:D.zliak.gniv})}this.pod('nalyakav',{x:l.x,y:l.y});this.chutky(D.poholos.nalyakaly);s.grybCherez=TEMP.vypadkoviSek+this.r()*60;return}if(tut||d.ch>1){d.ch=0;this.ity(d,l.x+(d.x>l.x?22:-22),l.y+1)}return}
  if(d.f==='lyakaye'){if(d.ch>2.2){d.f='dodomu';this.ity(d,X,Y)}return}
  if(d.f==='dodomu'){if(tut){d.f='stoyit';d.ch=0}return}
  if(d.f==='hulyaye'){if(tut){d.f='dodomu';this.ity(d,X,Y)}return}
  if(d.ch>26){d.ch=0;d.f='hulyaye';this.ity(d,X-60+this.r()*90,Y+22+this.r()*30)}}
 lisovyk(){const s=this.s,d=s.les;if(!d.ye||s.kinec)return;d.ch+=TIK;const h=this.b('hai')!,X=kx(h.i,h.j)+22,Y=ky(h.i,h.j)+10,tut=this.krokom(d,d.f==='polyuye'?48:27),L=s.lyud.filter(l=>l.rol==='smoloskyp'&&['ide','palyt'].includes(l.f));
  if(d.f==='polyuye'){if(!L.length){d.f='dodomu';this.ity(d,X,Y);return}const c=L.reduce((a,l)=>[a[0]+l.x/L.length,a[1]+l.y/L.length],[0,0]);if(Math.hypot(c[0]-d.x,(c[1]-d.y)*1.5)<82){d.f='b_ye';d.ch=0;d.shl=[];d.livo=c[0]<d.x;return}if(tut||d.ch>.8){d.ch=0;this.ity(d,c[0]+(d.x>c[0]?58:-58),c[1])}return}
  if(d.f==='b_ye'){if(d.ch>1.9&&d.ch-TIK<=1.9){for(const l of L){l.f='tryma';l.ch=0;l.shl=[];l.kor=0}this.pod('korinnia',{x:d.x,y:d.y})}if(d.ch>8.4){d.f='dodomu';this.ity(d,X,Y)}return}
  if(d.f==='dodomu'||d.f==='hulyaye'){if(tut){if(d.f==='hulyaye'&&this.r()<.5){d.f='dodomu';this.ity(d,X,Y)}else{d.f='stoyit';d.ch=0}}return}
  if(d.ch>16&&temno(s.t)){d.ch=0;d.f='hulyaye';const p=this.uzlissia(0);this.ity(d,p[0],p[1])}}
}
const CKP=4.5,CK2=9;
export const navchannia=(h:Hra):number=>{const s=h.s,b=h.b('hata')!;if(s.zaval<=0&&Math.hypot(s.geroi.x-VHID[0],s.geroi.y-VHID[1])>70)return 1;if(s.zaval<1)return 2;if(!s.svit)return 3;if(!s.kult.length)return 30;const n=h.b('namet');if(!n)return 4;if(!n.riven)return 40;if(!b.riven){if(!h.na('kamin')&&s.res.kamin<90)return 5;return b.zal?60:6}if(s.riven<2){if(!s.bulyGryb)return 7;if(s.em.strah<D.riven2.strah)return s.lyud.some(l=>l.rol==='grybnyk')?70:71;return h.stane(D.riven2.cina)?8:80}const m=h.b('shahta')!;if(m.riven<2)return m.zal?90:9;if(!s.les.ye&&!s.duhKr&&s.pryzov<0)return 13;const g=h.b('hai');if(!s.les.ye){if(!g)return h.stane(BUD.hai.rv[0].cina)?14:(!h.na('pechery')?91:92);if(!g.riven)return 140;return s.duhKr?141:142}if(s.lyud.some(l=>l.rol==='smoloskyp'&&['ide','palyt'].includes(l.f))&&!['polyuye','b_ye'].includes(s.les.f)&&!s.kinec)return 11;if(s.nap&&s.nap.faza!=='popered')return 210;if(s.lyud.some(l=>l.rol==='smoloskyp')&&s.les.f==='b_ye'||s.lyud.some(l=>['tryma','krychyt','tikaye'].includes(l.f)&&l.rol==='smoloskyp'))return 18;if(!s.kinec)return 15;if(!s.nap&&!h.zainiato()&&s.bud.some(b=>b.diry&&!(b.zal>0)))return 12;const N=h.b('namet')!;if(s.kult.length>=h.zhytlo()&&s.kult.length<4){if(N.zal>0)return h.du.dali();if(h.stane(h.cinaB('namet',1)))return 170}const V=h.b('vivtar');if(!V)return h.budova()?h.du.dali():h.stane(BUD.vivtar.rv[0].cina)?16:160;if(s.lyud.some(l=>l.rol==='smoloskyp')&&!s.nap)return 18;return h.du.dali()};
export type{Misce};
