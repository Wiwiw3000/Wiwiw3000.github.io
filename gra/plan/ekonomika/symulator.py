import argparse, collections, hashlib, itertools, json, os, random, statistics, time
from biy import vantazhyty, biy, balans, TUT

SKLAD = ['derevo', 'kamin', 'krystal', 'travy']
EM = ['strah', 'smutok', 'gniv', 'spokiy']
ST = ['zemlia', 'voda', 'vogon', 'tin']

PROFILI = {
    'rozumnyi': dict(nazva='Розумний', sesia=45, krok=1, dii=9, porig=50, shyr=0, ohorona=0.6, zapas=1.0, zabuvaie=0.0),
    'povilnyi': dict(nazva='Неуважний', sesia=25, krok=6, dii=1, porig=100, shyr=0, ohorona=0.2, zapas=1.0, zabuvaie=0.35),
    'efektyvnyi': dict(nazva='Вправний', sesia=45, krok=1, dii=20, porig=60, shyr=1, ohorona=0.6, zapas=0.8, zabuvaie=0.0),
}

def sumish_tablytsia(E):
    return {tuple(sorted(d['sumish'])): d['id'] for d in E['duhy']}

def shansy(E, sumish):
    T = sumish_tablytsia(E)
    st = [x for x in sumish if x[2:] in ST]
    em = [x for x in sumish if x[2:] in EM]
    pr = E['pryzov']
    if 'dusha' in sumish:
        k = tuple(sorted(sumish)) if len(sumish) == 2 else tuple(sorted(x for x in sumish if x != 'dusha'))
        return {T[k]: 1.0}
    if len(sumish) == 2:
        e, m = st[0][2:], em[0][2:]
        i, j = ST.index(e), EM.index(m)
        r = {T[tuple(sorted(sumish))]: pr['para']['svii']}
        par = [(e, EM[(j + 1) % 4]), (e, EM[(j + 2) % 4]), (ST[(i + 1) % 4], m), (ST[(i + 2) % 4], m)]
        for q, (a, b) in zip(pr['para']['susidy'], par):
            r[T[tuple(sorted(('k_' + a, 'k_' + b)))]] = q
        return r
    k = tuple(sorted(sumish))
    pary = [T[tuple(sorted((a, b)))] for a in st for b in em]
    if k in T:
        return {T[k]: pr['try']['svii'], pary[0]: pr['try']['druhyi']}
    return {pary[0]: pr['try']['svii'], pary[1]: pr['try']['druhyi']}

class Gra:
    def __init__(s, E, prof, zerno):
        s.E, s.P, s.r = E, PROFILI[prof], random.Random(zerno)
        st = E['start']
        s.t, s.tick, s.gk = st['pochatok_hv'], st['pochatok_hv'], 1
        s.res = collections.defaultdict(float, derevo=st['derevo'], kamin=st['kamin'])
        s.em = dict.fromkeys(EM, 0.0)
        s.bud = [dict(typ='shahta', riv=1, sh=0)]
        s.bm, s.kult, s.prybuv = [], 0, 0
        s.duhy, s.pidval, s.exp = {}, [], []
        s.sprob, s.dub, s.dubl_pidriad = collections.Counter(), collections.Counter(), 0
        s.sela = {v['id']: dict(p=E['sela']['pochatkova_pidozra'], v=0, last=-99) for v in E['sela']['spysok']}
        s.zar, s.nap_t, s.gr, s.smol = [], -99, None, None
        s.zakr = collections.Counter()
        s.zn = collections.Counter()
        s.vihy, s.dii_t, s.pry_t = {}, [s.t], [s.t]
        s.vyr, s.vyt = collections.Counter(), collections.Counter()
        s.povnyi = collections.Counter()
        s.nap = collections.Counter()
        s.zhurnal, s.krad, s.zagyblo, s.pered = [], 0, 0, None
        s.pryz, s.bur, s.rahunok_tyk, s.dohid = 0, 0, 0, {}
        s.ostan = {}
        s.zaviaz = collections.Counter()
        s.shl, s.berez = {}, False

    def viha(s, k):
        if k not in s.vihy: s.vihy[k] = s.t

    def riv(s, typ):
        return max([b['riv'] for b in s.bud if b['typ'] == typ], default=0)

    def zapys(s, typ, riv):
        return s.E['budivli'][typ]['rivni'][riv - 1]

    def cap(s, q):
        if q in SKLAD:
            m = 1.3 if s.riv('sklad') >= 3 else 1
            return s.E['bazova_mistkist']['sklad'] + sum((s.zapys('sklad', b['riv'])['mistkist']) * (m if b['riv'] >= 3 else 1) for b in s.bud if b['typ'] == 'sklad')
        l = s.riv('laboratoria')
        return (s.zapys('laboratoria', l) if l else s.E['bazova_mistkist'])['krystal_vydu']

    def capem(s):
        l = s.riv('laboratoria')
        return s.E['bazova_mistkist']['emocia'] + (s.zapys('laboratoria', l)['emocia'] if l else 0)

    def dai(s, q, n):
        c = s.cap(q)
        d = max(0, min(n, c - s.res[q]))
        s.res[q] += d
        s.vyr[q] += d

    def daiem(s, q, n):
        d = max(0, min(n, s.capem() - s.em[q]))
        s.em[q] += d
        s.vyr[q] += d
        return d

    def mozhe(s, c, zal=None):
        return all(s.res[k] - (zal or {}).get(k, 0) >= v for k, v in c.items())

    def plata(s, c):
        for k, v in c.items():
            s.res[k] -= v
            s.vyt[k] += v

    def dub_zn(s, c, did):
        if s.dub[did] <= 0: return c
        z = 1 - s.E['pryzov']['dublikat_znyzhka_lokacii']
        return {k: (v if k.startswith('k_') else round(v * z)) for k, v in c.items()}

    def misc_maks(s, typ):
        return s.E['budivli'][typ]['maks'][s.gk - 1]

    def je(s, typ):
        return sum(b['typ'] == typ for b in s.bud) + sum(b['typ'] == typ and b['novyi'] for b in s.bm)

    def lokaciy(s):
        return sum(1 for d in s.duhy.values()) + sum(b['typ'] in ('lokacia', 'stara_hata') and b['novyi'] for b in s.bm)

    def budyty(s, typ, novyi, riv, cina, robota, **x):
        s.plata(cina)
        s.bm.append(dict(typ=typ, novyi=novyi, riv=riv, rob=robota, **x))
        s.diia()

    def diia(s):
        s.dii_t.append(s.t)

    def zhelannia(s):
        g = s.gk
        st = [b['el'] for b in s.bud if b['typ'] == 'vivtar_stykhii']
        o = []
        for d in s.E['duhy']:
            if d['id'] in s.duhy or d['id'] in s.pidval: continue
            su = d['sumish']
            if len(su) > s.E['golovnyi_krystal']['rivni'][g - 1]['krystaliv_u_sumishi']: continue
            if all(x[2:] in st or x[2:] in EM or (x == 'dusha' and s.res['dusha'] >= 1) for x in su):
                o.append(d)
        roli = collections.Counter(q['rol'] for q in s.E['duhy'] if q['id'] in s.duhy)
        o.sort(key=lambda d: (len(d['sumish']), roli[d['rol']]))
        return o

    def spysok_budov(s):
        E, B, g = s.E, s.E['budivli'], s.gk
        L = []
        def nova(typ, pr, **x):
            z = B[typ]['rivni']
            f = B[typ].get('pershyi_riven', 1)
            q = z[f - 1]
            if s.je(typ) < s.misc_maks(typ) and q['riven_krystala'] <= g:
                L.append((pr, typ, True, f, q['cina'], q['robota'], x))
        def pidn(typ, pr):
            zaniati = [id(b['obj']) for b in s.bm if not b['novyi']]
            c = [b for b in s.bud if b['typ'] == typ and id(b) not in zaniati and b['riv'] < len(B[typ]['rivni'])]
            if not c: return
            b = min(c, key=lambda b: b['riv'])
            q = B[typ]['rivni'][b['riv']]
            if q['riven_krystala'] <= g:
                L.append((pr, typ, False, b['riv'] + 1, q['cina'], q['robota'], dict(obj=b)))
        nova('dim_kultystiv', 1 if s.je('dim_kultystiv') == 0 else 6.5)
        if s.kult >= 1 and 'domovyk' not in s.duhy and not any(b['typ'] == 'stara_hata' for b in s.bm):
            q = B['stara_hata']['rivni'][0]
            L.append((2, 'stara_hata', True, 1, q['cina'], q['robota'], dict(duh='domovyk')))
        if 'domovyk' in s.duhy:
            nova('sklad', 4 if s.je('sklad') == 0 else 12)
        if g >= 2:
            pidn('shahta', 5)
            pidn('dim_kultystiv', 5.5)
            pidn('sklad', 6)
            nova('laboratoria', 7)
            pidn('laboratoria', 8)
            nova('pidval_duhiv', 9)
            el = [b['el'] for b in s.bud + s.bm if b['typ'] == 'vivtar_stykhii' and 'el' in b]
            vil = [e for e in ST if e not in el]
            if vil: nova('vivtar_stykhii', 8, el=vil[0])
            nova('vivtar_emocii', 8.5 if s.je('vivtar_emocii') == 0 else 15)
            for d in s.pidval:
                if any(b.get('duh') == d and b['novyi'] for b in s.bm): continue
                if s.lokaciy() < s.misc_maks('lokacia'):
                    q = B['lokacia']['rivni'][0]
                    L.append((3, 'lokacia', True, 1, s.dub_zn(q['cina'], d), q['robota'], dict(duh=d)))
            nova('vezha', 14)
            nova('dim_zaruchnykiv', 11)
            pidn('vivtar_stykhii', 15); pidn('vivtar_emocii', 16); pidn('vezha', 19); pidn('dim_zaruchnykiv', 18)
            if len(s.pidval) >= max(1, s.nish() - 1): pidn('pidval_duhiv', 7.5)
            else: pidn('pidval_duhiv', 20)
            up = [d for d, v in s.duhy.items() if v['lok'] < 3 and not any(b.get('duh') == d for b in s.bm)]
            up.sort(key=lambda d: s.duhy[d]['lok'])
            for d in up[:3 if g < 5 else 9]:
                n = s.duhy[d]['lok'] + 1
                q = B['lokacia']['rivni'][n - 1]
                if q['riven_krystala'] <= g:
                    c = dict(q['cina'])
                    if n == 3:
                        su = next(x for x in s.E['duhy'] if x['id'] == d)['sumish']
                        c[su[0]] = 1
                    L.append((17 if s.gk < 5 or len(s.duhy) < 24 else 10, 'lokacia', False, n, s.dub_zn(c, d), q['robota'], dict(duh=d, obj=dict(typ='lokacia'))))
        L.sort(key=lambda q: q[0])
        return L

    def nish(s):
        l = s.riv('pidval_duhiv')
        return s.zapys('pidval_duhiv', l)['nish'] if l else 1

    def potreba_em(s):
        n = dict.fromkeys(EM, 0.0)
        if s.gk < 5:
            for k, v in s.E['golovnyi_krystal']['rivni'][s.gk]['emocii'].items(): n[k] += v
        if s.riv('vivtar_emocii'):
            for d in s.zhelannia()[:3]:
                for x in d['sumish']:
                    if x[2:] in EM and s.res[x] < 1: n[x[2:]] += s.zapys('vivtar_emocii', 1)['emocii']
        return n

    def rishennia(s):
        E, P = s.E, s.P
        lim = P['dii']
        g = s.gk
        if s.pered is None and s.gk >= 2 and s.nav_pryz(): return
        zal = collections.Counter()
        for b in s.bud:
            if b['sh'] and not any(x.get('rem') is b for x in s.bm) and lim > 0:
                q = s.zapys(b['typ'], b['riv'])
                k = E['napady']['remont_chastka_ciny'][b['sh'] - 1]
                c = {r: round(v * k) for r, v in q['cina'].items() if r in ('derevo', 'kamin')}
                if s.mozhe(c):
                    s.plata(c)
                    s.vyt['remont'] += sum(c.values())
                    s.bm.insert(0, dict(typ=b['typ'], novyi=False, riv=b['riv'], rob=q['robota'] * E['napady']['remont_chastka_roboty'], rem=b, obj=b))
                    s.diia(); lim -= 1
        if g < 5 and lim > 0:
            n = E['golovnyi_krystal']['rivni'][g]
            um = len(s.duhy) >= n['duhiv_u_lokaciah'] and s.riv('shahta') >= n['shahta_riven']
            if um and s.mozhe(n['cina']) and all(s.em[k] >= v for k, v in n['emocii'].items()):
                s.plata(n['cina'])
                for k, v in n['emocii'].items(): s.em[k] -= v; s.vyt[k] += v
                s.gk += 1
                s.viha('kr%d' % s.gk)
                s.pry_t.append(s.t); s.diia(); lim -= 1
                if s.gk == 2:
                    s.smol = s.tick + E['start']['smoloskypy_pislia_rivnia2_hv']
                    for k, v in E['start']['hvylia_rivnia2_nagoroda'].items(): s.dai(k, v)
                return
            s.berez = um and P['dii'] > 1 and all(s.capem() >= v for v in n['emocii'].values()) and all(s.em[k] >= v * 0.7 for k, v in n['emocii'].items())
            if s.berez: zal.update(n['cina'])
        else: s.berez = False
        vb = 0
        for pr, typ, nov, riv, c, rob, x in s.spysok_budov():
            if lim <= 0: break
            vb = sum(1 for b in s.bm if 'rem' not in b)
            if vb >= E['golovnyi_krystal']['rivni'][g - 1]['budov_odnochasno']: break
            z = zal if pr > 7.6 else {}
            if any(v > s.cap(k) for k, v in c.items()): continue
            if s.mozhe(c, z):
                s.budyty(typ, nov, riv, c, rob, **x); lim -= 1
            elif pr <= 17:
                for k, v in c.items(): zal[k] += v * P['zapas']
            if len(zal) and sum(1 for k in ('derevo', 'kamin', 'krystal') if zal[k] > s.res[k]) == 3: break
        s.shl = dict(zal)
        if s.riv('shahta') >= 4 and s.bur < E['shahta']['bury']['maks'][s.riv('shahta') - 1] and s.mozhe(E['shahta']['bury']['cina'], zal) and lim > 0:
            s.plata(E['shahta']['bury']['cina']); s.bur += 1; s.diia(); lim -= 1
        while lim > 0 and s.pryzov(): lim -= 1
        s.posylaty(lim)

    def nav_pryz(s):
        if s.res['k_zemlia'] >= 1 and s.res['k_strah'] >= 1:
            for k in ('k_zemlia', 'k_strah'): s.res[k] -= 1
            s.pered = True
            s.pidval.append(s.E['pryzov']['pershyi_navchalnyi'])
            s.viha('pryzov1'); s.pryz += 1; s.diia(); s.pry_t.append(s.t)
            return True

    def vypav(s, su):
        T = shansy(s.E, su)
        k = tuple(sorted(su))
        svii = max(T, key=T.get)
        maie = set(s.duhy) | set(s.pidval)
        s.sprob[k] += 1
        x = s.r.random()
        for d, p in T.items():
            x -= p
            if x <= 0: break
        novi = [q for q in T if q not in maie]
        if s.sprob[k] >= s.E['pryzov']['garantia_svogo_na_sprobi']: d = svii
        elif d in maie and s.dubl_pidriad >= 2 and novi: d = max(novi, key=T.get)
        if d == svii: s.sprob[k] = 0
        s.dubl_pidriad = s.dubl_pidriad + 1 if d in maie else 0
        return d, d in maie

    def pryzov(s):
        if len(s.pidval) >= s.nish(): return False
        for d in s.zhelannia():
            if all(s.res[x] >= 1 for x in d['sumish']):
                for x in d['sumish']: s.res[x] -= 1; s.vyt[x] += 1
                q, du = s.vypav(d['sumish'])
                s.pryz += 1
                if du: s.dub[q] += 1
                else: s.pidval.append(q); s.pry_t.append(s.t)
                s.diia()
                return True
        return False

    def vilni(s):
        return [d for d, v in s.duhy.items() if v['zai'] <= s.tick]

    def posylaty(s, lim):
        if 'domovyk' not in s.duhy or s.gk < 2: return
        S = s.E['sela']
        rv = s.E['golovnyi_krystal']['rivni'][s.gk - 1]
        lyshyt = max(1, round(rv['ohoroncy'] * s.P['ohorona'])) if len(s.duhy) > 2 else 0
        vil = sorted(s.vilni(), key=lambda d: (d != 'domovyk', s.duhy[d]['lok']))
        while lim > 0 and len(vil) > lyshyt:
            if s.r.random() < s.P['zabuvaie']: return
            d = vil.pop(0)
            po = s.potreba_em()
            v = {k: po[k] - s.em[k] - sum(x['n'] for x in s.exp if x['e'] == k) for k in EM}
            cel = max(v, key=v.get)
            for k in EM: v[k] = min(po[k], s.capem()) - s.em[k] - sum(x['n'] for x in s.exp if x['e'] == k)
            cel = max(v, key=v.get)
            if v[cel] <= 0: cel = None
            ds = {q['emocia']: (n, q) for n, q in S['dii'].items() if q['emocia']}
            zai = [x['s'] for x in s.exp]
            c = [w for w in S['spysok'] if w['riven_krystala'] <= s.gk and w['id'] not in zai]
            if not c: return
            def oc(w, e):
                m = ds[e][1]['mnozhnyk'] * (S['bez_vidpochynku_mnozhnyk'] if s.tick - s.sela[w['id']]['last'] < S['vidpochynok_sela_hv'] else 1)
                return w['emocii'] * m * (1 + s.sela[w['id']]['v'] / 100 * S['vira_bonus_na_100']) / (2 * w['doroga'] + 2)
            nl = [w for w in c if s.sela[w['id']]['p'] >= s.P['porig'] - 8]
            if cel and cel != 'spokiy':
                kk = [w for w in c if s.sela[w['id']]['p'] + ds[cel][1]['pidozra'] < s.P['porig']]
                if kk: w = max(kk, key=lambda w: oc(w, cel)); e = cel
                else: w = max(c, key=lambda w: s.sela[w['id']]['p']); e = 'spokiy'
            elif cel == 'spokiy' or nl:
                w = max(nl or c, key=lambda w: oc(w, 'spokiy')); e = 'spokiy'
            else: return
            n = oc(w, e) * (2 * w['doroga'] + 2)
            tr = max(3, round(2 * w['doroga'] / s.shv(d) + S['sprava_hv']))
            s.duhy[d]['zai'] = s.tick + tr
            s.exp.append(dict(d=d, s=w['id'], e=e, n=n, do=s.tick + tr, q=ds[e][1]))
            s.diia(); lim -= 1

    def shv(s, d):
        b = s.E['biy']['shvydkist_dorogy']
        return b['baza'] + b['za_ochko'] * next(x for x in s.E['duhy'] if x['id'] == d)['ochky']['shvydkist']

    def napad(s, n, navch=False):
        E, N = s.E, s.E['napady']
        g = s.gk
        vil = [d for d in s.duhy if s.duhy[d]['zai'] <= s.tick]
        v = s.riv('vezha')
        por = s.zapys('vezha', v)['poperedzhennia'] if v else 1
        for x in list(s.exp):
            if x['do'] <= s.tick + por: vil.append(x['d'])
        DD = {q['id']: q for q in E['duhy']}
        vil.sort(key=lambda d: (d == 'domovyk', -s.duhy[d]['lok']))
        vil = vil[:E['golovnyi_krystal']['rivni'][g - 1]['ohoroncy'] if not navch else 9]
        z = biy(E, [(DD[d], s.zapys('lokacia', s.duhy[d]['lok'])['mnozhnyk']) for d in vil], n)[0] if vil else 0
        s.nap_t = s.tick
        if z >= N['zahyst']['peremoga']: r = 'peremoga'
        elif z >= N['zahyst']['chastkovo'] or navch: r = 'chastkovo'
        else: r = 'porazka'
        s.nap[r] += 1
        L = E['liudy_v_lisi']['zliakaty']
        s.daiem('strah', L['strah'] * n * z); s.daiem('gniv', L['gniv'] * n * z)
        if r != 'peremoga':
            c = [b for b in s.bud if b['typ'] != 'shahta' and b['sh'] < 3 and b['typ'] in E['budivli']]
            s.r.shuffle(c)
            for b in c[:N['poshkodzheni_budivli'][r]]: b['sh'] = min(3, b['sh'] + (1 if r == 'chastkovo' else 2))
        if r == 'porazka':
            for k in SKLAD:
                u = max(0, s.res[k] - N['nedotorkane_na_skladi']) * N['kradut_chastka']
                s.res[k] -= u; s.krad += u
            if s.kult > E['kultysty']['nikoly_menshe'] and s.r.random() < 0.5: s.kult -= 1; s.zagyblo += 1
        elif s.riv('dim_zaruchnykiv') and len(s.zar) < s.zapys('dim_zaruchnykiv', s.riv('dim_zaruchnykiv'))['mist']:
            s.zar.append([0.0, 0])
        for q in s.sela.values(): q['p'] = max(0, q['p'] + (N['pidozra_pislia_napadu'] if q['p'] >= N['porig_pidozry'] else 0))
        s.viha('napad1')

    def hvylyna(s, akt):
        E = s.E
        s.tick += 1
        if akt: s.t += 1
        g, K = s.gk, E['kultysty']
        dim = sum(s.zapys('dim_kultystiv', b['riv'])['mist'] for b in s.bud if b['typ'] == 'dim_kultystiv')
        if s.kult == 0 and s.t >= E['start']['pershyi_kultyst_hv']: s.kult = 1; s.prybuv = s.tick; s.viha('kultyst1')
        elif s.kult < dim and s.tick - s.prybuv >= K['prykhid_kozhni_hv']: s.kult += 1; s.prybuv = s.tick
        vil = s.kult
        akb = s.bm[:E['golovnyi_krystal']['rivni'][g - 1]['budov_odnochasno'] + 1]
        for i, b in enumerate(akb):
            n = min(K['maks_na_budovi'], max(0, (s.kult + 1) // 2 // len(akb) + (i == 0 and len(akb) > 1 and s.kult % 2)), vil)
            vil -= n
            n += 1 if akt and i == 0 else 0
            b['rob'] -= n ** K['stepin_robotnykiv'] if n else 0
            if 'dim_kultystiv' in s.shliakh(): b['rob'] -= 0.15 * n
        for b in [b for b in akb if b['rob'] <= 0]: s.gotovo(b)
        for b in s.bud:
            if b['typ'] not in ('vivtar_stykhii', 'vivtar_emocii'): continue
            q = s.zapys(b['typ'], b['riv'])
            if b.get('chas', 0) <= 0: s.start_vivtar(b, q)
            if b.get('chas', 0) > 0 and vil > 0:
                vil -= 1
                b['chas'] -= 0.5 if b['sh'] else 1
                if b['chas'] <= 0:
                    k = 'k_' + b['vyd']
                    s.dai(k, 1); s.viha(b['typ'] + '_1'); s.zaviaz[k] -= 1; b['chas'] = 0
        s.robota(vil, akt)
        Z = E['bez_blokuvannia']
        if g >= 2: s.dai('krystal', Z['krystal_za_hv_z_rivnia2'])
        if 'domovyk' in s.duhy:
            s.daiem('spokiy', Z['emocii_domovyk_spokiy_za_hv']); s.daiem('strah', Z['emocii_lis_strah_za_hv'])
        s.zaruch()
        for x in [x for x in s.exp if x['do'] <= s.tick]:
            s.exp.remove(x)
            q = s.sela[x['s']]
            s.daiem(x['e'], x['n']); s.viha('selo1')
            pr = q['p']
            q['p'] = min(100, max(0, q['p'] + x['q']['pidozra'])); q['v'] = min(100, max(0, q['v'] + x['q']['vira'])); q['last'] = s.tick
            if pr >= E['sela']['poranennia']['vid_pidozry'] and x['e'] != 'spokiy' and s.r.random() < E['sela']['poranennia']['shans']:
                l = E['likuvannia']['travy']
                if s.res['travy'] >= l: s.plata({'travy': l})
                else: s.duhy[x['d']]['zai'] = s.tick + s.zapys('lokacia', s.duhy[x['d']]['lok'])['vidpochynok']
        for q in s.sela.values(): q['p'] = max(0, min(100, q['p'] - E['sela']['pidozra_spad_za_hv'] + s.bur * E['shahta']['bury']['pidozra_za_hv']))
        if s.gr and s.tick >= s.gr:
            s.gr = None; s.daiem('strah', E['start']['gribnyk_strah']); s.viha('emocia1'); s.pry_t.append(s.t)
        if akt:
            if s.smol and s.tick >= s.smol:
                s.smol = None; s.napad(E['start']['smoloskypy_liudei'], True)
            elif g >= 2 and s.smol is None and s.tick - s.nap_t >= E['napady']['pauza_mizh_napadamy_hv']:
                m = max(q['p'] for q in s.sela.values())
                go = E['napady']['vypadkovi_gosti']
                if m >= E['napady']['porig_pidozry'] and s.r.random() < E['napady']['shans_za_hv_na_100_pidozry'] * m / 100:
                    s.napad(E['napady']['liudei_za_rivnem_krystala'][g - 1] + int((m - E['napady']['porig_pidozry']) // E['napady']['dodatkova_liudyna_na_kozhni_pidozry_ponad_porig']))
                elif s.r.random() < go['shans_za_hv']:
                    s.napad(max(2, round(E['napady']['liudei_za_rivnem_krystala'][g - 1] * go['chastka_liudei'])))
            if s.t % s.P['krok'] == 0: s.rishennia()
        s.rahunok_tyk += 1
        for k in SKLAD:
            if (k != 'travy' or s.riv('shahta') >= 3) and (k != 'krystal' or g >= 2) and s.res[k] >= s.cap(k) - 0.01: s.povnyi[k] += 1

    def shliakh(s):
        return {'dim_kultystiv'} if s.riv('dim_kultystiv') >= 3 else set()

    def start_vivtar(s, b, q):
        zh = s.zhelannia()
        if s.res['krystal'] < q['krystaliv'] + (s.E['golovnyi_krystal']['rivni'][s.gk]['cina']['krystal'] if s.berez and s.gk < 5 and s.gk > 1 else 0): return
        if b['typ'] == 'vivtar_stykhii':
            k = 'k_' + b['el']
            n = sum(k in d['sumish'] for d in zh[:4]) + (1 if s.gk >= 4 else 0)
            if s.gk < 5: n = max(n, s.E['golovnyi_krystal']['rivni'][s.gk]['cina'].get(k, 0) + (1 if s.gk >= 4 else 0))
            if s.res[k] + s.zaviaz[k] >= min(n, s.cap(k)): return
            b['vyd'] = b['el']
        else:
            c = collections.Counter(x for d in zh[:4] for x in d['sumish'] if x[2:] in EM)
            o = [k for k in c if s.res[k] + s.zaviaz[k] < min(c[k], s.cap(k)) and s.em[k[2:]] >= q['emocii']]
            if not o: return
            k = o[0]; b['vyd'] = k[2:]
            s.em[k[2:]] -= q['emocii']; s.vyt[k[2:]] += q['emocii']
        s.plata({'krystal': q['krystaliv']})
        s.vyt['krystal_vivtari'] += q['krystaliv']
        s.zaviaz[k] += 1
        b['chas'] = q['chas']

    def robota(s, vil, akt):
        E, M = s.E, s.E['shahta']
        mr = s.riv('shahta')
        mn = 1 + M['bonus_za_riven_shahty'] * (mr - 1)
        shyr = s.P['shyr'] if mr >= 3 else 0
        F = [p for p in M['poverhy'] if p['riven'] <= mr and s.zakr[p['id']] < s.tick]
        mist = {p['id']: p['mist'] + shyr for p in F}
        cil = {'derevo': 0, 'kamin': 0, 'krystal': 0, 'travy': 0}
        n = E['golovnyi_krystal']['rivni'][s.gk]['cina'] if s.gk < 5 else {}
        for k in cil:
            cil[k] = min(s.cap(k), max(s.shl.get(k, 0), n.get(k, 0)) + 0.25 * s.cap(k))
        if s.gk >= 2: cil['krystal'] = min(s.cap('krystal'), cil['krystal'] + 100 * sum(b['typ'] == 'vivtar_stykhii' for b in s.bud))
        pot = dict(s.res)
        for k in cil: pot.setdefault(k, 0)
        dod = collections.Counter()
        def pracia(p, x):
            for r, q in p['dae'].items(): dod[r] += q * mn * x
            zn = M['znahidky']
            for a, z in zn.items():
                if p['id'] in z['poverhy']:
                    s.zn[a] += x
                    if s.r.random() < z['shans_za_liudyno_hv'] * x or s.zn[a] >= z['garantia_liudyno_hv']:
                        s.zn[a] = 0
                        k = 'dusha' if a == 'dusha' else 'k_' + s.r.choice(ST)
                        s.dai(k, 1); s.viha('znah_' + a)
        bl = s.bur
        for p in reversed(F):
            while bl and mist[p['id']] > 0 and p['id'] != 'kamin' and s.res['krystal'] < s.cap('krystal'):
                mist[p['id']] -= 1; bl -= 1; pracia(p, M['bury']['zamist_kultystiv'])
        geroi = 1 if akt and not s.bm else 0
        zai = collections.Counter()
        for i in range(vil + geroi):
            ger = i >= vil
            v = {k: (cil[k] - s.res[k] - 3 * dod[k]) / max(1, cil[k]) for k in cil}
            best = None
            for k in sorted(v, key=v.get, reverse=True):
                if s.res[k] + dod[k] >= s.cap(k): continue
                if ger:
                    if k in E['geroi']['zbyraie_za_hv']: dod[k] += E['geroi']['zbyraie_za_hv'][k]; best = 1; break
                    continue
                if k == 'derevo': dod[k] += K_RUB(E); best = 1; break
                c = [p for p in F if mist[p['id']] > 0 and k in p['dae']]
                if c:
                    p = max(c, key=lambda p: p['dae'][k]); mist[p['id']] -= 1; zai[p['id']] += 1; pracia(p, 1); best = 1; break
            if not best and not ger: s.povnyi['bez_roboty'] += 1
        for p in F:
            if zai[p['id']] and p['nebezpeka'] and s.r.random() < p['nebezpeka']['shans_za_hv']:
                s.zakr[p['id']] = s.tick + p['nebezpeka']['zakryto_hv']; s.nap['avarii'] += 1
        for k, q in dod.items(): s.dai(k, q)

    def zaruch(s):
        Z = s.E['zaruchnyky']
        muz = any(q['rol'] == 'pidtrymka' and q['id'] in s.duhy and s.duhy[q['id']]['zai'] <= s.tick for q in s.E['duhy'])
        for z in list(s.zar):
            z[1] += 1
            s.daiem('smutok', Z['smutok_za_hv'])
            for k, r, c in (('yizha', 'travy', Z['yizha_travy_za_hv']), ('teplo', 'derevo', Z['teplo_derevo_za_hv'])):
                if s.res[r] >= c: s.res[r] -= c; s.vyt[r] += c; z[0] += Z['dovira_za_hv'][k]
            if muz: z[0] += Z['dovira_za_hv']['muzyka']
            if z[0] >= 50: s.daiem('spokiy', Z['spokiy_za_hv_pislia_doviry']['za_hv'])
            dim = sum(s.zapys('dim_kultystiv', b['riv'])['mist'] for b in s.bud if b['typ'] == 'dim_kultystiv')
            if z[0] >= Z['dovira_do_kultysta']:
                s.zar.remove(z); s.nap['zaruchnyk_zostavsia'] += 1
                if s.kult < dim: s.kult += 1
            elif z[1] > Z['ne_spodobalos_vidpuskaiemo_hv']: s.zar.remove(z); s.nap['zaruchnyk_pishov'] += 1

    def gotovo(s, b):
        s.bm.remove(b); s.pry_t.append(s.t)
        if 'rem' in b: b['rem']['sh'] = 0; return
        if b['typ'] in ('lokacia', 'stara_hata'):
            d = b['duh']
            if b['novyi']:
                s.duhy[d] = dict(lok=1, zai=s.tick)
                if d in s.pidval: s.pidval.remove(d)
                if d == 'domovyk': s.viha('lokacia1'); s.gr = s.tick + s.E['start']['gribnyk_pislia_domovyka_hv']
                else: s.viha('lokacia_%d' % len(s.duhy))
                if len(s.duhy) in (3, 7, 12, 24): s.viha('duhiv_%d' % len(s.duhy))
            else:
                s.duhy[d]['lok'] = b['riv']; s.viha('lok_riv%d' % b['riv'])
                if s.dub[d] > 0: s.dub[d] -= 1
            return
        if b['novyi']:
            z = dict(typ=b['typ'], riv=b['riv'], sh=0)
            if 'el' in b: z['el'] = b['el']
            s.bud.append(z)
        else: b['obj']['riv'] = b['riv']
        s.viha('%s_%d' % (b['typ'], b['riv']))
        if b['typ'] == 'shahta' and b['riv'] == 2:
            for k, v in s.E['start']['persha_pechera_nagoroda'].items(): s.dai(k, v)

    def graty(s, godyn, do_24=True):
        n = 0
        while s.t < godyn * 60:
            s.hvylyna(True)
            n += 1
            if s.gk == 5 and 'dohid5' not in s.dohid:
                s.dohid['dohid5'] = (dict(s.vyr), dict(s.vyt), dict(s.povnyi), s.rahunok_tyk)
            if n >= s.P['sesia']:
                n = 0
                for _ in range(s.E['chas']['oflain_ekvivalent_hv']): s.hvylyna(False)
            if s.gk == 5 and (not do_24 or (len(s.duhy) == 24 and all(d['lok'] == 3 for d in s.duhy.values()))): s.viha('vse3'); break
        return s

    def pauzy(s, spysok, do=10 ** 9, vid=0):
        q = [x for x in spysok if vid <= x <= do]
        return max([b - a for a, b in zip(q, q[1:])], default=0)

def K_RUB(E):
    return E['kultysty']['rubka_dereva_za_hv']

def gm(x):
    return '—' if x is None else ('%d хв' % x if x < 120 else '%.1f год' % (x / 60))

VIHY = [('kultyst1', 'Перший культист'), ('dim_kultystiv_1', 'Намет стоїть'), ('lokacia1', 'Хата Домовика (перша локація)'), ('emocia1', 'Перші емоції'), ('kr2', 'Головний кристал рівень 2'),
        ('shahta_2', 'Шахта рівень 2, перші кристали'), ('pryzov1', 'Перший призов'), ('lokacia_2', 'Гай Лісовика'), ('napad1', 'Люди з факелами'), ('selo1', 'Перша вилазка в село'),
        ('vivtar_stykhii_1', 'Вівтар стихії збудовано'), ('vivtar_stykhii_1_1', None), ('duhiv_3', '3 духи в локаціях'), ('kr3', 'Головний кристал рівень 3'), ('shahta_3', 'Шахта рівень 3'), ('dim_zaruchnykiv_3', 'Дім заручників'),
        ('duhiv_7', '7 духів'), ('kr4', 'Головний кристал рівень 4'), ('shahta_4', 'Шахта рівень 4, руїни й бури'), ('znah_dusha', 'Перший кристал душі'), ('lok_riv3', 'Перша локація рівня 3'), ('duhiv_12', '12 духів'), ('kr5', 'Головний кристал рівень 5'), ('duhiv_24', 'Усі 24 духи'), ('vse3', 'Усі локації рівня 3')]

def med(v):
    v = [x for x in v if x is not None]
    return statistics.median(v) if v else None

def prognaty(E, zeren):
    R = {}
    for p in PROFILI:
        GG = [Gra(E, p, 100 + i).graty(70) for i in range(zeren)]
        R[p] = GG
    return R

def najgirshyi(E, zerno=1):
    s = Gra(E, 'rozumnyi', zerno)
    while s.gk < 3: s.hvylyna(True)
    s.res = collections.defaultdict(float); s.em = dict.fromkeys(EM, 0.0)
    s.kult, s.bm, s.exp = 0, [], []
    for b in s.bud:
        if b['typ'] != 'shahta': b['sh'] = 3
    t0 = s.t
    s.dii_t, s.pry_t = [t0], [t0]
    tr = None
    while s.t < t0 + 1200 and s.gk < 4:
        s.hvylyna(True)
        if tr is None and not any(b['sh'] for b in s.bud): tr = s.t - t0
    return dict(remont=tr, riven4=s.t - t0 if s.gk >= 4 else None, pauza=s.pauzy(s.dii_t + [s.t]))

def bez_shturmu(E):
    s = Gra(E, 'rozumnyi', 5)
    s.posylaty = lambda lim: None
    s.graty(120, False)
    return dict(riven=s.gk, chas=s.t, vihy={k: v for k, v in s.vihy.items() if k.startswith('kr')})

def zvit(E, zeren, tyho=False):
    out = {'zeren': zeren, 'vihy': {}, 'pokaznyky': {}, 'ekonomika': {}}
    P = (lambda *a: None) if tyho else print
    R = prognaty(E, zeren)
    P('ЧАС ПОДІЙ, медіана за', zeren, 'ігор (активний час; між сесіями офлайн =', E['chas']['oflain_ekvivalent_hv'], 'хв виробництва)')
    P('%-34s %10s %10s %10s' % ('', *[PROFILI[p]['nazva'] for p in R]))
    for k, n in VIHY:
        if not n: continue
        r = {p: med([g.vihy.get(k) for g in G]) for p, G in R.items()}
        out['vihy'][k] = dict(nazva=n, **r)
        P('%-34s %10s %10s %10s' % (n, *[gm(r[p]) for p in R]))
    P()
    def ryad(id, n, f, fm='%s'):
        r = {p: f(p, G) for p, G in R.items()}
        out['pokaznyky'][id] = dict(nazva=n, **r)
        P('%-50s %10s %10s %10s' % (n, *[fm % r[p] for p in R]))
    ryad('kr5_naigirshyi', 'Рівень 5: найдовша гра, год', lambda p, G: round(max(g.vihy.get('kr5', 9999) for g in G) / 60, 1))
    ryad('dniv', 'Рівень 5: ігрових днів, 2 сесії на день', lambda p, G: round((med([g.vihy.get('kr5') for g in G]) or 9999) / PROFILI[p]['sesia'] / 2, 1))
    ryad('ne_dijshly', 'Ігор, що не дійшли до рівня 5', lambda p, G: sum('kr5' not in g.vihy for g in G))
    ryad('ne_24', 'Ігор без усіх 24 духів за 70 год', lambda p, G: sum(len(g.duhy) < 24 for g in G))
    ryad('pauza_1h', 'Найдовше без жодної дії, перша година, хв', lambda p, G: max(g.pauzy(g.dii_t, 60) for g in G))
    ryad('pauza_1h_pry', 'Найдовше без нового, перша година, хв', lambda p, G: max(g.pauzy(g.pry_t, 60) for g in G))
    ryad('pauza_dali', 'Найдовше без дії до рівня 5, хв', lambda p, G: max(g.pauzy(g.dii_t, g.vihy.get('kr5', 9999), 60) for g in G))
    ryad('pauza_dali_pry', 'Найдовше без нового до рівня 5, хв', lambda p, G: max(g.pauzy(g.pry_t, g.vihy.get('kr5', 9999), 60) for g in G))
    ryad('napadiv', 'Нападів за гру (медіана)', lambda p, G: med([sum(g.nap[k] for k in ('peremoga', 'chastkovo', 'porazka')) for g in G]))
    ryad('peremog', '  відбито повністю, %', lambda p, G: round(100 * sum(g.nap['peremoga'] for g in G) / max(1, sum(sum(g.nap[k] for k in ('peremoga', 'chastkovo', 'porazka')) for g in G))))
    ryad('porazok', '  поразка, %', lambda p, G: round(100 * sum(g.nap['porazka'] for g in G) / max(1, sum(sum(g.nap[k] for k in ('peremoga', 'chastkovo', 'porazka')) for g in G))))
    ryad('zagynulo', 'Культистів загинуло (медіана)', lambda p, G: med([g.zagyblo for g in G]))
    ryad('pryzoviv', 'Призовів за гру (медіана)', lambda p, G: med([g.pryz for g in G]))
    ryad('zaruchnykiv', 'Заручників стало культистами (медіана)', lambda p, G: med([g.nap['zaruchnyk_zostavsia'] for g in G]))
    P()
    P('ДОХОДИ Й ВИТРАТИ до рівня 5 (медіана)')
    P('%-12s' % '' + ''.join('%28s' % PROFILI[p]['nazva'] for p in R))
    P('%-12s' % '' + '%10s%10s%8s' % ('дохід', 'витрати', 'повно%') * 3)
    for k in SKLAD + EM:
        l = ''
        for p, G in R.items():
            GG = [g for g in G if 'dohid5' in g.dohid] or [g for g in G if not g.dohid.update(dohid5=(dict(g.vyr), dict(g.vyt), dict(g.povnyi), g.rahunok_tyk))]
            a = med([g.dohid['dohid5'][0].get(k, 0) for g in GG]); b = med([g.dohid['dohid5'][1].get(k, 0) for g in GG]); c = med([100 * g.dohid['dohid5'][2].get(k, 0) / g.dohid['dohid5'][3] for g in GG])
            out['ekonomika'].setdefault(k, {})[p] = [round(a), round(b), round(c)]
            l += '%10d%10d%8d' % (a, b, c)
        P('%-12s%s' % (k, l))
    out['kinets'] = {k: {p: [round(med([g.vyr[k] for g in G])), round(med([g.vyt[k] for g in G]))] for p, G in R.items()} for k in SKLAD}
    P('До самого кінця (дохід, витрати):', '; '.join(k + ' ' + '/'.join('%d-%d' % tuple(v) for v in out['kinets'][k].values()) for k in SKLAD))
    P()
    ng = [najgirshyi(E, i) for i in range(5)]
    out['najgirshyi'] = dict(remont=max(x['remont'] or 9999 for x in ng), riven4=max(x['riven4'] or 9999 for x in ng), pauza=max(x['pauza'] for x in ng))
    P('НАЙГІРШИЙ ВИПАДОК: рівень 3, 0 ресурсів, 0 емоцій, 0 культистів, усе в руїнах')
    P('  усе відремонтовано за', gm(out['najgirshyi']['remont']) + ', рівень 4 за', gm(out['najgirshyi']['riven4']) + ', найдовше без дії', out['najgirshyi']['pauza'], 'хв')
    b = bez_shturmu(E)
    out['bez_vylazok'] = b
    P('ГРАВЕЦЬ НІКОЛИ НЕ ХОДИТЬ У СЕЛА: рівень', b['riven'], 'через', gm(b['chas']), {k: gm(v) for k, v in b['vihy'].items()})
    P()
    return out

def zvit_biy(E, tyho=False):
    P = (lambda *a: None) if tyho else print
    B = balans(E, 130, 2026)
    W = balans(E, 45, 11, True)
    N = balans(E, 45, 11)
    m = {k: sum(v) / len(v) for k, v in B.items()}
    s = sum(m.values()) / len(m)
    dop = E['biy']['dopustyme_vidhylennia']
    P('БІЙ: внесок духа в мішану команду з 3 (100 = середній), рівень локації 1')
    P('%-14s %-11s %5s %5s  %s' % ('дух', 'роль', 'внес.', 'слабк', ' / '.join(q['nazva'] for q in E['biy']['perevirky'])))
    out, ok = {}, True
    ps = [sum(B[k][i] for k in B) / 24 for i in range(4)]
    for d in E['duhy']:
        v = 100 * m[d['id']] / s
        w = 100 * sum(W[d['id']]) / sum(N[d['id']])
        r = [round(100 * B[d['id']][i] / ps[i]) for i in range(4)]
        out[d['id']] = dict(vnesok=round(v), slabke=round(w), po_misiiah=r)
        ok &= abs(v - 100) <= 100 * dop
        P('%-14s %-11s %5.0f %5.0f  %s' % (d['nazva'], E['roli'][d['rol']], v, w, r))
    vs = [x['vnesok'] for x in out.values()]
    P('найменший', min(vs), 'найбільший', max(vs), 'дозволено 100 +-', round(100 * dop), '->', 'ДОБРЕ' if ok else 'НЕ ДОБРЕ')
    def oc(tr): return sum(0.7 * z + 0.3 * h for q in E['biy']['perevirky'] for z, h, _ in [biy(E, [(d, 1.0) for d in tr], q['liudei'], q['pastky'], q['amulet'])]) / 4
    ro = collections.defaultdict(list)
    for d in E['duhy']: ro[d['rol']].append(d)
    odn = {k: round(100 * statistics.mean(oc(t) for t in itertools.combinations(v, 3))) for k, v in ro.items()}
    rn = random.Random(5)
    zm = []
    for _ in range(900):
        t = [rn.choice(ro[k]) for k in rn.sample(sorted(ro), 3)]
        zm.append((oc(t), t))
    zm.sort(key=lambda x: -x[0])
    top = collections.Counter(d['id'] for _, t in zm[:90] for d in t)
    chast = {d['id']: round(100 * top[d['id']] / 90) for d in E['duhy']}
    zmr = round(100 * statistics.mean(x[0] for x in zm))
    P('оцінка команди зі 100: три різні ролі', zmr, '| три однакові:', ', '.join('%s %d' % (E['roli'][k], v) for k, v in odn.items()))
    P('частка в найкращих 10% мішаних команд, %:', ', '.join('%s %d' % (d['nazva'], chast[d['id']]) for d in E['duhy']))
    solo = {}
    for d in E['duhy']:
        n = 0
        while n < 12 and biy(E, [(d, 1.0)], n + 1)[0] >= 0.9: n += 1
        solo[d['id']] = n
    P('сам відбиває людей на рівні 1:', ', '.join('%s %d' % (d['nazva'], solo[d['id']]) for d in E['duhy']))
    trio = {}
    for r, l in enumerate(E['budivli']['lokacia']['rivni'], 1):
        q = []
        for _, t in zm[::30]:
            n = 0
            while n < 60 and biy(E, [(d, l['mnozhnyk']) for d in t], n + 1)[0] >= 0.9: n += 1
            q.append(n)
        trio[str(r)] = round(statistics.median(q))
    P('троє різних відбивають людей (медіана) за рівнем локацій:', trio)
    return dict(trio=trio, odnakovi=odn, zmishani=zmr, u_top10=chast, duhy=out, ok=ok, solo=solo, min=min(vs), max=max(vs))

def zvit_pryzov(E, tyho=False):
    import copy
    r = random.Random(3)
    a = []
    for d in E['duhy']:
        q = []
        for _ in range(400):
            g = Gra(E, 'rozumnyi', r.random()); n = 0
            while True:
                n += 1
                x, _d = g.vypav(d['sumish'])
                if x == d['id']: break
                if x not in g.pidval: g.pidval.append(x)
            q.append(n)
        a.append((d['id'], len(d['sumish']), statistics.mean(q), max(q)))
    o = {}
    for n, f in (('para', lambda x: x[1] == 2 and not dus(E, x[0])), ('tryika', lambda x: x[1] == 3), ('dusha', lambda x: dus(E, x[0]))):
        l = [x for x in a if f(x)]
        o[n] = dict(serednie=round(statistics.mean(x[2] for x in l), 2), naigirshe=max(x[3] for x in l))
    if not tyho: print('ПРИЗОВ: спроб до потрібного духа:', o)
    return o

def dus(E, i):
    return 'dusha' in next(d for d in E['duhy'] if d['id'] == i)['sumish']

if __name__ == '__main__':
    a = argparse.ArgumentParser()
    a.add_argument('--igor', type=int, default=15)
    n = a.parse_args()
    t = time.time()
    E = vantazhyty()
    o = zvit(E, n.igor)
    o['biy'] = zvit_biy(E)
    o['pryzov'] = zvit_pryzov(E)
    o['vidbytok'] = hashlib.sha256(open(os.path.join(TUT, 'ekonomika.json'), 'rb').read()).hexdigest()
    with open(os.path.join(TUT, 'rezultat.json'), 'w', encoding='utf-8') as f: json.dump(o, f, ensure_ascii=False, indent=1)
    print('\nпрацювало %.0f с' % (time.time() - t))
