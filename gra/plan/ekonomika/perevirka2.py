import json,random,collections
d=json.load(open('ekonomika.json'));B=d['budivli'];R=d['golovnyi_krystal']['rivni'];bad=[]
def ok(c,t):
    if not c:bad.append(t)
S=B['sklad'];L=B['laboratoria'];P=d['shahta']['poverhy'];bo=d['shahta']['bonus_za_riven_shahty']
print('SHAHTA krystaliv/hv pry povnykh poverhah; kamin; travy')
for l in range(1,6):
    o=collections.Counter()
    for p in P:
        if p['riven']<=l:
            for k,v in p['dae'].items():o[k]+=v*p['mist']*(1+bo*(l-1))
    m=sum(p['mist'] for p in P if p['riven']<=l);k=B['dim_kultystiv']['maks'][l-1]*B['dim_kultystiv']['rivni'][l-1]['mist']
    print(l,{a:round(b,1) for a,b in o.items()},'misc',m,'kult',k)
print('CINA krystala: chy vlazyt, i skilky khvylyn vydobutku')
for l in range(2,6):
    c=R[l-1]['cina'];cap=d['bazova_mistkist']['sklad']+S['maks'][l-2]*S['rivni'][l-2]['mistkist']
    lb=[r['emocia'] for r in L['rivni'] if r['riven_krystala']<=l-1];ec=d['bazova_mistkist']['emocia']+(lb[-1]if lb else 0)
    mc=max(v for k,v in c.items() if not k.startswith('k_'));me=max(R[l-1]['emocii'].values())
    ok(mc<=cap,f'krystal {l}: {mc}>{cap}');ok(me<=ec,f'emocii {l}: {me}>{ec}')
    print(l,'cina',mc,'sklad',cap,'| emocii',me,'mistse',ec)
for n,b in B.items():
    for i,r in enumerate(b['rivni']):
        if not r:continue
        l=r['riven_krystala'];cap=100+S['maks'][l-1]*S['rivni'][l-1]['mistkist'];m=max([v for k,v in r['cina'].items() if not k.startswith('k_')]or[0]);ok(m<=cap,f'{n} {i+1}')
print('DUHY');sums=collections.defaultdict(list)
for q in d['duhy']:sums[tuple(sorted(q['sumish']))].append(q['nazva'])
ok(all(len(v)==1 for v in sums.values()),'odnakovi sumishi %s'%[v for v in sums.values() if len(v)>1]);print(len(d['duhy']),'duhiv,',len(sums),'riznykh sumishei')
for s,v in sorted(sums.items(),key=lambda x:(len(x[0]),x[0])):print('  ',v[0],'=',' + '.join(d['resursy'][x]['nazva'].replace('Кристал ','') for x in s))
pr=d['pryzov'];ok(abs(pr['para']['svii']+sum(pr['para']['susidy'])-1)<1e-9,'shansy pary');ok(abs(sum(pr['try'].values())-1)<1e-9,'shansy 3')
r=random.Random(5);N=200000;t=[]
for _ in range(N):
    for i in range(1,5):
        if i==4 or r.random()<pr['para']['svii']:t.append(i);break
print('sprob z pary, moi pidrakhunok: %.2f'%(sum(t)/N),{i:round(t.count(i)/N*100) for i in(1,2,3,4)})
n=d['napady'];print('NAPADY liudei',n['liudei_za_rivnem_krystala'],'pauza',n['pauza_mizh_napadamy_hv'])
print('shans/hv pry pidozri 40,70,100:',[round(n['shans_za_hv_na_100_pidozry']*x/100,3) for x in(40,70,100)],'vypadkovi',n['vypadkovi_gosti'])
print('BAD',bad)
