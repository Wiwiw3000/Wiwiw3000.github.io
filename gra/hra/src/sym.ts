import{Pole,kx,ky,naK,type Karta,type Misce}from'./karta.ts';import{BUD,D,TEMP,type Cina,type Res,type Vyd}from'./dani.ts';
export const TIK=.1,VERSIA=1;
export type Robota='vilnyi'|'derevo'|'kamin'|'pechery';
export type Ahent={x:number;y:number;px:number;py:number;livo:boolean;shl:number[];proy:number;f:string;ch:number};
export type Kult=Ahent&{id:number;rob:Robota;nese:number;stil:number;povno:boolean};
export type Bud={id:number;vyd:Vyd;i:number;j:number;r:number;riven:number;cil:number;zal:number;vsi:number;diry:number;rem:boolean};
export type Lyud=Ahent&{id:number;vyd:number;rol:'grybnyk'|'smoloskyp';kor:number};
export type Duh=Ahent&{ye:boolean;cil:number;pid:number};
export type Podia={t:string;x?:number;y?:number;s?:string;n?:number};
export type Stan={v:number;rnd:number;t:number;res:Record<Res,number>;em:{strah:number;gniv:number;spokiy:number};kz:{zemlia:number;strah:number};riven:number;zaval:number;svit:boolean;pershyi:number;prykhid:number;geroi:Ahent&{cil:string};kult:Kult[];bud:Bud[];dmk:Duh;les:Duh;lyud:Lyud[];grybCherez:number;bulyGryb:number;pryzov:number;duhKr:boolean;liudyCherez:number;liudyBuly:number;kinec:boolean;bach?:string[];poholos?:number;vivt:number;nid:number;zmist:string};
export type Komanda={k:'ity';x:number;y:number}|{k:'zaval'}|{k:'krystal'}|{k:'buduy';vyd:Vyd;i:number;j:number}|{k:'pokr';id:number}|{k:'remont';id:number}|{k:'robota';r:Robota;d:number}|{k:'rosty'}|{k:'zlyty'}|{k:'rozbyty'}|{k:'zliak';id:number}|{k:'korinnia'}|{k:'vivtar'};
const ah=(x:number,y:number):Ahent=>({x,y,px:x,py:y,livo:false,shl:[],proy:0,f:'stoyit',ch:0});
export const HATA:[number,number]=naK(850,347),VHID=[684,322],KUPA=[742,352];
export const novyi=(zerno=1):Stan=>({v:VERSIA,rnd:zerno>>>0||1,t:0,res:{derevo:0,kamin:0,krystal:0},em:{strah:0,gniv:0,spokiy:0},kz:{zemlia:0,strah:0},riven:1,zaval:0,svit:false,pershyi:-1,prykhid:D.prykhid*60,geroi:{...ah(420,560),cil:''},kult:[],bud:[{id:1,vyd:'shahta',i:0,j:0,r:11,riven:0,cil:0,zal:0,vsi:0,diry:0,rem:false},{id:2,vyd:'hata',i:HATA[0],j:HATA[1],r:7,riven:0,cil:0,zal:0,vsi:0,diry:0,rem:false}],dmk:{...ah(kx(...HATA)+18,ky(...HATA)+17),ye:false,cil:0,pid:0},les:{...ah(0,0),ye:false,cil:0,pid:0},lyud:[],grybCherez:-1,bulyGryb:0,pryzov:-1,duhKr:false,liudyCherez:-1,liudyBuly:0,kinec:false,vivt:-1,nid:3,zmist:''});
export class Hra{
 pole:Pole;podii:Podia[]=[];s:Stan;
 constructor(k:Karta,s:Stan){this.s=s;this.pole=new Pole(k);this.onovy()}
 onovy(){this.pole.onovy(this.s.bud)}
 r(){const s=this.s;s.rnd=s.rnd+0x6D2B79F5>>>0;let t=s.rnd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
 pod(t:string,o:Partial<Podia>={}){this.podii.push({t,...o})}
 b(v:Vyd){return this.s.bud.find(b=>b.vyd===v)}
 ye(v:Vyd,n=1){const b=this.b(v);return!!b&&b.riven>=n}
 misc(){const b=this.b('sklad');return b&&b.riven?BUD.sklad.rv[b.riven-1].mistkist!*(b.diry?D.psuie:1)+D.baza:D.baza}
 zhytlo(){const b=this.b('namet');return b&&b.riven?BUD.namet.rv[b.riven-1].mist!:0}
 stane(c:Cina){return(Object.keys(c)as Res[]).every(k=>this.s.res[k]>=c[k]!)}
 platy(c:Cina){for(const k of Object.keys(c)as Res[])this.s.res[k]-=c[k]!}
 dodaj(k:Res,n:number){const m=this.misc(),a=Math.max(0,Math.min(n,m-this.s.res[k]));this.s.res[k]+=a;return a}
 em(k:'strah'|'gniv'|'spokiy',n:number){this.s.em[k]=Math.min(D.bazaEm,this.s.em[k]+n)}
 budova(){return this.s.bud.find(b=>b.zal>0)}
 na(r:Robota){return this.s.kult.filter(k=>k.rob===r).length}
 mozhna(v:Vyd){const s=this.s;if(this.b(v)&&v!=='hata')return'Вже є';if(!s.svit||s.kult.length<1&&this.s.pershyi!==0)return'Спершу розбуди кристал';if(v!=='namet'&&!this.ye('namet'))return'Спершу постав намет';if((v==='vivtar'||v==='hai')&&s.riven<2)return'Потрібен кристал рівня 2';if(v==='hai'&&!s.duhKr&&s.pryzov<0)return'Спершу злий два кристали';if(this.budova())return'Зачекай, будуємо інше';if(!this.stane(BUD[v].rv[0].cina))return'Не вистачає ресурсів';return''}
 vhid(b:Bud):[number,number]{if(b.vyd==='shahta')return[VHID[0],VHID[1]];return[kx(b.i,b.j)-6,ky(b.i,b.j)+b.r*CKP+5]}
 kuda():[number,number]{const b=this.b('sklad');return b&&b.riven?this.vhid(b):[KUPA[0],KUPA[1]]}
 ity(a:Ahent,x:number,y:number){a.shl=this.pole.shlyah(a.x,a.y,x,y)}
 krokom(a:Ahent,v:number){let d=v*TIK;a.px=a.x;a.py=a.y;while(d>0&&a.shl.length){const dx=a.shl[0]-a.x,dy=a.shl[1]-a.y,l=Math.hypot(dx,dy*1.5);if(Math.abs(dx)>.5)a.livo=dx<0;if(l<=d){a.x=a.shl[0];a.y=a.shl[1];a.shl.splice(0,2);d-=l;a.proy+=l}else{a.x+=dx/l*d;a.y+=dy/l*d;a.proy+=d;d=0}}return!a.shl.length}
 kom(c:Komanda):string{const s=this.s,g=s.geroi;switch(c.k){
  case'ity':g.cil='';g.f='ide';g.ch=0;this.ity(g,c.x,c.y);return'';
  case'zaval':if(s.zaval>=1)return'';g.cil='zaval';g.f='ide';this.ity(g,VHID[0]+16,VHID[1]+10);return'';
  case'krystal':if(s.zaval<1)return'Спершу розчисти вхід';if(!s.svit){s.svit=true;s.pershyi=TEMP.pershyiKultystSek;this.pod('svit')}return'';
  case'buduy':{const e=this.mozhna(c.vyd);if(e)return e;const m={i:c.i,j:c.j,r:BUD[c.vyd].r};if(c.vyd==='hata'){const b=this.b('hata')!;if(b.riven)return'Вже є';this.poch(b);return''}if(!this.pole.vilno(m,s.bud))return'Тут не стане';const b:Bud={id:s.nid++,vyd:c.vyd,...m,riven:0,cil:0,zal:0,vsi:0,diry:0,rem:false};s.bud.push(b);this.poch(b);this.onovy();this.vytisny();return''}
  case'pokr':{const b=s.bud.find(b=>b.id===c.id),e=b?this.mozhnaPokr(b):'?';if(!b||e)return e;this.poch(b);return''}
  case'remont':{const b=s.bud.find(b=>b.id===c.id);if(!b||!b.diry)return'';if(this.budova())return'Зачекай, будуємо інше';const q=this.cinaRem(b);if(!this.stane(q))return'Не вистачає ресурсів';this.platy(q);b.rem=true;b.cil=b.riven;b.vsi=b.zal=this.robRem(b);return''}
  case'robota':{if(c.r==='vilnyi')return'';if(c.r==='kamin'&&!this.ye('shahta'))return'';if(c.r==='pechery'&&!this.ye('shahta',2))return'Спершу відкрий печери';if(c.d>0){if(c.r!=='derevo'&&this.na(c.r)>=D.mistP)return'Тут уже повно людей';const k=s.kult.find(k=>k.rob==='vilnyi');if(!k)return'Немає вільних культистів';k.rob=c.r;k.f='novyi';k.nese=0;k.shl=[]}else{const k=s.kult.find(k=>k.rob===c.r);if(k){if(k.nese>0&&k.rob!=='vilnyi')this.dodaj(resR(k.rob),k.nese);k.rob='vilnyi';k.f='novyi';k.nese=0;k.povno=false;k.shl=[]}}return''}
  case'rosty':{if(s.riven>1)return'';if(!this.stane(D.riven2.cina)||s.em.strah<D.riven2.strah)return'Кристал ще голодний';this.platy(D.riven2.cina);s.em.strah-=D.riven2.strah;s.riven=2;const w=D.start.hvylia_rivnia2_nagoroda;this.dodaj('derevo',w.derevo);this.dodaj('kamin',w.kamin);s.liudyCherez=D.start.smoloskypy_pislia_rivnia2_hv*60;this.pod('hvylia');this.chutky(D.poholos.krystal_vyris);return''}
  case'zlyty':if(s.kz.zemlia<1||s.kz.strah<1||s.pryzov>=0||s.duhKr||s.les.ye)return'Потрібні два кристали';s.kz.zemlia--;s.kz.strah--;s.pryzov=D.pryzov*60;this.pod('zlyttia');return'';
  case'rozbyty':{const b=this.b('hai');if(!s.duhKr)return'';if(!b||!b.riven)return'Спершу побудуй гай';s.duhKr=false;const x=kx(b.i,b.j)+22,y=ky(b.i,b.j)+10;Object.assign(s.les,ah(x,y),{ye:true,cil:0,pid:0});s.liudyCherez=Math.min(s.liudyCherez,TEMP.liudyPislyaLisaSek);this.pod('lisovyk',{x,y});return''}
  case'zliak':{const l=s.lyud.find(l=>l.id===c.id);if(!l||!s.dmk.ye)return'';if(l.rol==='smoloskyp')return'Домовик сам не впорається. Поклич Лісовика';if(l.f==='tikaye'||l.f==='krychyt')return'';s.dmk.cil=l.id;s.dmk.f='polyuye';return''}
  case'korinnia':if(!s.les.ye)return'';if(!s.lyud.some(l=>l.rol==='smoloskyp'&&l.f!=='tikaye'))return'Нікого ловити';if(!['stoyit','dodomu','hulyaye'].includes(s.les.f))return'';s.les.f='polyuye';s.les.shl=[];return'';
  case'vivtar':if(!this.ye('vivtar')||s.vivt>=0)return'';{const q=BUD.vivtar.rv[0];if(s.res.krystal<q.krystaliv!)return'Треба '+q.krystaliv+' простих кристалів';s.res.krystal-=q.krystaliv!;s.vivt=q.chas!*60;return''}
 }}
 mozhnaPokr(b:Bud){const q=BUD[b.vyd];if(!b.riven)return'Ще не збудовано';if(b.riven>=q.max)return'Найвищий рівень у цій версії';const n=q.rv[b.riven];if(this.s.riven<n.riven_krystala)return'Потрібен кристал рівня '+n.riven_krystala;if(b.diry)return'Спершу полагодь';if(this.budova())return'Зачекай, будуємо інше';return this.stane(n.cina)?'':'Не вистачає ресурсів'}
 robRem(b:Bud){return Math.max(.5,BUD[b.vyd].rv[b.riven-1].robota*D.remontR)}
 cinaRem(b:Bud):Cina{const o:Cina={};for(let i=0;i<b.riven;i++)for(const k of['derevo','kamin']as const)o[k]=(o[k]||0)+Math.ceil((BUD[b.vyd].rv[i].cina[k]||0)*D.remont);return o}
 poch(b:Bud){const n=BUD[b.vyd].rv[b.riven];this.platy(n.cina);b.cil=b.riven+1;b.vsi=b.zal=n.robota;this.pod('pochatok',{x:kx(b.i,b.j),y:ky(b.i,b.j)})}
 mozheBud(){return Math.min(D.maksBud,this.na('vilnyi'))+1}
 sekund(b:Bud){const n=Math.min(D.maksBud,this.s.kult.filter(k=>k.f==='buduye').length)+(this.s.geroi.f==='buduye'?1:0);return b.zal*60/(n||this.mozheBud())**D.step}
 sekZa(robota:number){return robota*60/this.mozheBud()**D.step}
 vytisny(){const s=this.s;for(const a of[s.geroi,...s.kult,...s.lyud]){if(a.shl.length){const X=a.shl.at(-2)!,Y=a.shl.at(-1)!;this.ity(a,X,Y)}}}
 bud2(b:Bud){b.riven=b.cil;b.zal=0;const x=kx(b.i,b.j),y=ky(b.i,b.j);if(b.rem){b.rem=false;b.diry=0;this.pod('polahodzheno',{x,y,s:b.vyd});return}this.pod('gotovo',{x,y,s:b.vyd,n:b.riven});const s=this.s;if(b.vyd==='hata'){s.dmk.ye=true;s.grybCherez=D.start.gribnyk_pislia_domovyka_hv*60;this.pod('domovyk',{x,y})}if(b.vyd==='shahta'&&b.riven===2){s.kz.zemlia+=D.start.persha_pechera_nagoroda.k_zemlia;s.kz.strah+=D.start.persha_pechera_nagoroda.k_strah;this.pod('pechery')}}
 krok(){const s=this.s;s.t+=TIK;this.geroi();s.kult.forEach(k=>this.kult(k));this.buduvaty();this.pryhid();this.lyudy();this.domovyk();this.lisovyk();
  const hv=TIK/60;if(s.riven>1)this.dodaj('krystal',D.krystalZaHv*hv);if(s.dmk.ye)this.em('spokiy',D.spokiy*hv);if(s.riven>1)this.em('strah',D.strahLis*hv);
  if(s.pryzov>=0&&(s.pryzov-=TIK)<=0){s.pryzov=-1;s.duhKr=true;this.pod('duhKr')}
  if(s.vivt>=0&&(s.vivt-=TIK)<=0){s.vivt=-1;s.kz.zemlia++;this.pod('vivtar')}}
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
 bila(b:Bud,n:number):[number,number]{const a=1.2+n*.95,r=b.r*CKP*2+13;return[kx(b.i,b.j)+Math.cos(a)*r*.86,ky(b.i,b.j)+Math.sin(a)*r*.52]}
 kult(k:Kult){const s=this.s,tut=this.krokom(k,30+(k.id%3)),R=k.rob,r=R==='vilnyi'?0:R==='derevo'?D.rubka:R==='kamin'?D.kamin:D.pech;k.ch+=TIK;
  if(R==='vilnyi'){const b=this.budova();if(b){const i=s.kult.filter(q=>q.rob==='vilnyi').indexOf(k);if(i<D.maksBud){if(k.f!=='idebud'&&k.f!=='buduye'){k.f='idebud';const[x,y]=this.bila(b,i+1);this.ity(k,x,y);return}if(tut){k.f='buduye';k.livo=k.x>kx(b.i,b.j)}return}}
   if(k.f==='idebud'||k.f==='buduye'||k.f==='novyi'||k.f==='pryishov'&&tut){k.f='stoyit';k.ch=this.r()*6;k.shl=[]}
   if(k.f==='stoyit'&&k.ch>9){const n=this.b('namet'),x=n?kx(n.i,n.j):655,y=n?ky(n.i,n.j)+46:400;k.f='hulyaye';k.ch=0;this.ity(k,x+(this.r()-.5)*150,y+this.r()*44)}
   if(k.f==='hulyaye'&&tut){k.f='stoyit';k.ch=this.r()*5}return}
  const n=this.na(R),bon=R==='derevo'?1:1+D.bonus*(this.b('shahta')!.riven-1),sv=r*bon*n**(D.step-1)*TIK/60;
  if(!k.povno&&k.f!=='novyi')k.nese+=sv;
  if(k.f==='novyi'){if(R==='derevo'){const p=this.uzlissia(0);this.ity(k,p[0],p[1])}else this.ity(k,VHID[0],VHID[1]);k.f='tudy';return}
  if(k.f==='tudy'&&tut){k.f=R==='derevo'?'rubaye':'vseredyni';k.ch=0;return}
  if((k.f==='rubaye'||k.f==='vseredyni')&&k.ch>16+k.id%4){k.f='nese';const q=this.kuda();this.ity(k,q[0]+(k.id%3-1)*9,q[1]);return}
  if(k.f==='nese'&&tut){const res=resR(R),a=this.dodaj(res,k.nese);k.nese-=a;if(k.nese>.05){if(!k.povno){k.povno=true;this.pod('povno',{x:k.x,y:k.y,s:res})}return}if(k.povno||a>0)this.pod('dodano',{x:k.x,y:k.y,s:res,n:a});k.povno=false;k.nese=0;k.f='novyi'}}
 buduvaty(){const s=this.s,b=this.budova();if(!b)return;const n=Math.min(D.maksBud,s.kult.filter(k=>k.f==='buduye').length)+(s.geroi.f==='buduye'?1:0);if(!n)return;b.zal-=n**D.step*TIK/60;if(b.zal<=0)this.bud2(b)}
 novKult(){const s=this.s,k:Kult={...ah(400,690),id:s.nid++,rob:'vilnyi',nese:0,stil:s.kult.length%3,povno:false,f:'pryishov'};s.kult.push(k);this.ity(k,650+(s.kult.length%3)*22,390+s.kult.length*7);this.pod('kultyst',{n:s.kult.length})}
 pryhid(){const s=this.s;if(s.pershyi>0&&(s.pershyi-=TIK)<=0){s.pershyi=0;this.novKult()}if(s.kult.length&&s.kult.length<this.zhytlo()){if(s.riven<D.poholos.z_rivnia){if((s.prykhid-=TIK)<=0){s.prykhid=D.prykhid*60;this.novKult()}}else if((s.poholos??0)>=D.poholos.treba){s.poholos=0;this.novKult()}}}
 chutky(n:number){const s=this.s;if(s.riven<D.poholos.z_rivnia)return;s.poholos=Math.min(D.poholos.treba,(s.poholos??0)+n);this.pod('poholos',{n})}
 lyudy(){const s=this.s;
  if(s.grybCherez>0&&(s.grybCherez-=TIK)<=0){const l:Lyud={...ah(1000,690),id:s.nid++,vyd:s.bulyGryb%3,rol:'grybnyk',kor:0,f:'ide'};this.ity(l,905+this.r()*30,535+this.r()*20);s.lyud.push(l);this.pod('grybnyk',{x:l.x,y:l.y,n:s.bulyGryb});s.bulyGryb++}
  if(s.liudyCherez>0&&s.les.ye&&(s.liudyCherez-=TIK)<=0){s.liudyBuly++;for(let i=0;i<D.start.smoloskypy_liudei;i++){const l:Lyud={...ah(560+i*34,806+(i%2)*16),id:s.nid++,vyd:i,rol:'smoloskyp',kor:0,f:'ide'};s.lyud.push(l)}this.cilLyudei();this.pod('tryvoha',{x:590,y:790})}
  for(const l of[...s.lyud]){l.ch+=TIK;const tut=this.krokom(l,l.f==='tikaye'?72:l.rol==='smoloskyp'?13:22);
   if(l.f==='krychyt'&&l.ch>1.3){l.f='tikaye';l.ch=0;this.ity(l,l.rol==='grybnyk'?1040:590,l.rol==='grybnyk'?740:850)}
   else if(l.f==='tikaye'&&tut){s.lyud=s.lyud.filter(q=>q!==l);if(l.rol==='smoloskyp'&&!s.lyud.some(q=>q.rol==='smoloskyp')){this.chutky(D.poholos.vidbyly_napad);if(!s.kinec){s.kinec=true;this.pod('kinec')}}}
   else if(l.f==='tryma'){l.kor=Math.min(1,l.kor+TIK*1.6);if(l.ch>5.5){l.f='krychyt';l.ch=0;l.kor=0;const z=D.zliak;this.em('strah',z.strah);this.em('gniv',z.gniv);this.pod('emocia',{x:l.x,y:l.y-20,s:'strah',n:z.strah});this.pod('emocia',{x:l.x,y:l.y-20,s:'gniv',n:z.gniv})}}
   else if(l.f==='ide'&&tut){if(l.rol==='grybnyk'){l.f='shukaye';l.ch=0}else{l.f='palyt';l.ch=0}}
   else if(l.f==='shukaye'&&l.ch>9){l.ch=0;l.f='ide';this.ity(l,840+this.r()*110,520+this.r()*60)}
   else if(l.f==='palyt'&&l.ch>9){const b=s.bud.filter(b=>b.riven&&!b.diry&&b.vyd!=='shahta').sort((a,c)=>Math.hypot(kx(a.i,a.j)-l.x,ky(a.i,a.j)-l.y)-Math.hypot(kx(c.i,c.j)-l.x,ky(c.i,c.j)-l.y))[0];l.ch=0;if(b&&Math.hypot(kx(b.i,b.j)-l.x,ky(b.i,b.j)-l.y)<b.r*CK2+40){b.diry=1;this.pod('dira',{x:kx(b.i,b.j),y:ky(b.i,b.j),s:b.vyd});this.cilLyudei()}}}}
 cilLyudei(){const s=this.s,L=s.lyud.filter(l=>l.rol==='smoloskyp'&&['ide','palyt'].includes(l.f));if(!L.length)return;const b=s.bud.filter(b=>b.riven&&!b.diry&&!b.zal&&b.vyd!=='shahta').sort((a,c)=>ky(c.i,c.j)-ky(a.i,a.j))[0]??this.b('shahta')!;L.forEach((l,i)=>{const[x,y]=this.vhid(b);l.f='ide';this.ity(l,x-24+i*26,y+7+(i%2)*7)})}
 domovyk(){const s=this.s,d=s.dmk;if(!d.ye)return;d.ch+=TIK;const h=this.b('hata')!,X=kx(h.i,h.j)+18,Y=ky(h.i,h.j)+17,tut=this.krokom(d,d.f==='polyuye'?44:20);
  if(d.f==='polyuye'){const l=s.lyud.find(l=>l.id===d.cil);if(!l){d.f='dodomu';this.ity(d,X,Y);return}if(Math.hypot(l.x-d.x,(l.y-d.y)*1.5)<30){d.f='lyakaye';d.ch=0;d.shl=[];d.livo=l.x<d.x;l.f='krychyt';l.ch=0;l.shl=[];l.livo=d.x<l.x;const p=s.bulyGryb<=1,n=p?D.start.gribnyk_strah:D.zliak.strah;this.em('strah',n);this.pod('emocia',{x:l.x,y:l.y-20,s:'strah',n});if(!p){this.em('gniv',D.zliak.gniv);this.pod('emocia',{x:l.x,y:l.y-20,s:'gniv',n:D.zliak.gniv})}this.pod('nalyakav',{x:l.x,y:l.y});this.chutky(D.poholos.nalyakaly);s.grybCherez=TEMP.vypadkoviSek+this.r()*90;return}if(tut||d.ch>1){d.ch=0;this.ity(d,l.x+(d.x>l.x?22:-22),l.y+1)}return}
  if(d.f==='lyakaye'){if(d.ch>2.2){d.f='dodomu';this.ity(d,X,Y)}return}
  if(d.f==='dodomu'){if(tut){d.f='stoyit';d.ch=0}return}
  if(d.f==='hulyaye'){if(tut){d.f='dodomu';this.ity(d,X,Y)}return}
  if(d.ch>26){d.ch=0;d.f='hulyaye';this.ity(d,X-60+this.r()*90,Y+22+this.r()*30)}}
 lisovyk(){const s=this.s,d=s.les;if(!d.ye)return;d.ch+=TIK;const h=this.b('hai')!,X=kx(h.i,h.j)+22,Y=ky(h.i,h.j)+10,tut=this.krokom(d,d.f==='polyuye'?48:27),L=s.lyud.filter(l=>l.rol==='smoloskyp'&&['ide','palyt'].includes(l.f));
  if(d.f==='polyuye'){if(!L.length){d.f='dodomu';this.ity(d,X,Y);return}const c=L.reduce((a,l)=>[a[0]+l.x/L.length,a[1]+l.y/L.length],[0,0]);if(Math.hypot(c[0]-d.x,(c[1]-d.y)*1.5)<82){d.f='b_ye';d.ch=0;d.shl=[];d.livo=c[0]<d.x;return}if(tut||d.ch>.8){d.ch=0;this.ity(d,c[0]+(d.x>c[0]?58:-58),c[1])}return}
  if(d.f==='b_ye'){if(d.ch>1.9&&d.ch-TIK<=1.9){for(const l of L){l.f='tryma';l.ch=0;l.shl=[];l.kor=0}this.pod('korinnia',{x:d.x,y:d.y})}if(d.ch>8.4){d.f='dodomu';this.ity(d,X,Y)}return}
  if(d.f==='dodomu'||d.f==='hulyaye'){if(tut){if(d.f==='hulyaye'&&this.r()<.5){d.f='dodomu';this.ity(d,X,Y)}else{d.f='stoyit';d.ch=0}}return}
  if(d.ch>16){d.ch=0;d.f='hulyaye';const p=this.uzlissia(0);this.ity(d,p[0],p[1])}}
}
const CKP=4.5,CK2=9;
const resR=(r:Robota):Res=>r==='derevo'?'derevo':r==='kamin'?'kamin':'krystal';
export const navchannia=(h:Hra):number=>{const s=h.s,b=h.b('hata')!;if(s.zaval<=0&&Math.hypot(s.geroi.x-VHID[0],s.geroi.y-VHID[1])>70)return 1;if(s.zaval<1)return 2;if(!s.svit)return 3;if(!s.kult.length)return 30;const n=h.b('namet');if(!n)return 4;if(!n.riven)return 40;if(!b.riven){if(!h.na('kamin')&&s.res.kamin<90)return 5;return b.zal?60:6}if(s.riven<2){if(!s.bulyGryb)return 7;if(s.em.strah<D.riven2.strah)return s.lyud.some(l=>l.rol==='grybnyk')?70:71;return h.stane(D.riven2.cina)?8:80}const m=h.b('shahta')!;if(m.riven<2)return m.zal?90:9;if(!s.les.ye&&!s.duhKr&&s.pryzov<0)return 13;const g=h.b('hai');if(!s.les.ye){if(!g)return h.stane(BUD.hai.rv[0].cina)?14:(!h.na('pechery')?91:92);if(!g.riven)return 140;return s.duhKr?141:142}if(s.lyud.some(l=>l.rol==='smoloskyp'&&['ide','palyt'].includes(l.f)))return 11;if(!s.kinec)return 15;const d=s.bud.find(b=>b.diry);if(d)return 12;if(!h.ye('vivtar'))return 16;return 17};
export type{Misce};
