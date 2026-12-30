import json, os, random, itertools

TUT = os.path.dirname(os.path.abspath(__file__))

def vantazhyty():
    with open(os.path.join(TUT, 'ekonomika.json'), encoding='utf-8') as f:
        return json.load(f)

ROLI_FRONT = {'zahyst': 0, 'ataka': 1, 'kontrol': 2, 'pidtrymka': 3, 'khytrist': 4, 'rozvidka': 5}

def staty(E, d, mn=1.0):
    b, o = E['biy'], d['ochky']
    hp = (b['zhyttia']['baza'] + b['zhyttia']['za_ochko'] * o['zhyttia']) * mn
    s = 0.0 if o['syla'] == 0 else (b['syla_za_sek']['baza'] + b['syla_za_sek']['za_ochko'] * o['syla']) * mn
    return hp, s

def biy(E, zagin, liudei, pastky=False, amulet=False, slabki=()):
    b = E['biy']
    kh = any(d['rol'] == 'khytrist' for d, _ in zagin)
    rz = any(d['rol'] == 'rozvidka' for d, _ in zagin)
    zd = (b['amulet_z_khytristiu'] if kh else b['amulet_zdibnosti']) if amulet else 1.0
    T = []
    for d, mn in zagin:
        hp, s = staty(E, d, mn)
        m = zd * (b['slabke_misce_mnozhnyk_zdibnosti'] if d['id'] in slabki else 1.0)
        T.append(dict(d=d, t=d['typ'], hp=hp, mx=hp, s=s, v=d['znachennia'] * m * (mn if d['typ'] in ('vogon', 'udar', 'viter', 'shchyt', 'likuie', 'zavozyt') else 1 + (mn - 1) / 2),
                      cd=d['perezariadka'], n=d['cilei'], tr=d['tryvalist'], next=max(1, d['perezariadka'] * (0.45 if d['id'] == 'viy' else 0.25)), shch=0.0, acc=0.0, used=False))
    T.sort(key=lambda x: ROLI_FRONT[x['d']['rol']])
    c0 = b['liudyna']['smilyvist']
    slab, mitka, fora = 1.0, 1.0, 0.0
    for x in T:
        if x['t'] == 'slabshi_udary': slab *= 1 - x['v']
        elif x['t'] == 'mitka': mitka += x['v']
        elif x['t'] == 'fora': fora += x['v']
        elif x['t'] == 'menshe_smilyvosti': c0 *= 1 - x['v']
    vor = [c0] * liudei
    stun = [0.0] * liudei
    dot = [(0, 0.0)] * liudei
    if pastky:
        q = b['pastky_shkoda']
        if rz: q *= b['pastky_z_rozvidkoiu']
        if kh: q *= b['pastky_z_khytristiu']
        for x in T: x['hp'] -= q
    povil, povil_do, pos, pos_do, shv, shv_do = 0.0, 0, 0.0, 0, 0.0, 0
    us = c0 * liudei
    zhyvi = list(range(liudei))
    t = 0
    while zhyvi and t < b['maks_sekund']:
        t += 1
        TT = [x for x in T if x['hp'] > 0]
        if not TT: break
        haste = 1 + shv if t <= shv_do else 1.0
        mult = mitka * (1 + pos if t <= pos_do else 1.0)
        for i in zhyvi:
            if dot[i][0] >= t: vor[i] -= dot[i][1] * mult
        for x in TT:
            zhyvi = [i for i in zhyvi if vor[i] > 0]
            if not zhyvi: break
            k = x['t']
            if x['s']:
                p = x['s'] * haste * mult
                if k == 'poliuvannia': p *= 1 + x['v'] * (1 - len(zhyvi) / liudei)
                x['acc'] += p
                if t % max(1, round(x['d']['pauza_udaru'])) == 0:
                    a = x['acc']; x['acc'] = 0.0
                    for i in zhyvi:
                        u = min(a, vor[i]); vor[i] -= u; a -= u
                        if a <= 0: break
            if x['cd'] == 0: continue
            x['next'] -= haste
            if x['next'] > 0: continue
            x['next'] = x['cd']
            v = x['v']
            if k == 'vogon':
                for i in zhyvi[:x['n']]: dot[i] = (t + x['tr'], v)
            elif k == 'udar':
                for i in zhyvi[:x['n']]: vor[i] -= v * mult
            elif k == 'viter':
                for i in zhyvi[:x['n']]: vor[i] -= v * mult; stun[i] = max(stun[i], t + x['tr'])
            elif k == 'zavozyt':
                i = max(zhyvi, key=lambda j: vor[j]); vor[i] -= v * mult; stun[i] = max(stun[i], t + 4)
            elif k == 'skuvaty':
                for i in zhyvi[::-1][:x['n']]: stun[i] = max(stun[i], t + v)
            elif k == 'povilno': povil, povil_do = max(v, povil if povil_do >= t else 0), t + x['tr']
            elif k == 'shchyt':
                for y in TT: y['shch'] = max(y['shch'], v)
            elif k == 'likuie':
                y = min(TT, key=lambda q: q['hp'] / q['mx']); y['hp'] = min(y['mx'], y['hp'] + v)
            elif k == 'sylnishi': pos, pos_do = v, t + x['tr']
            elif k == 'shvydshi': shv, shv_do = v, t + x['tr']
        zhyvi = [i for i in zhyvi if vor[i] > 0]
        if t <= fora: continue
        a = sum(1 for i in zhyvi if stun[i] < t) * b['liudyna']['udar_za_sek'] * slab
        if t <= povil_do: a *= 1 - povil
        TT = [x for x in T if x['hp'] > 0]
        fr = TT[0]
        chf = b['na_zahysnyka'] if fr['d']['rol'] == 'zahyst' and len(TT) > 1 else 1 / len(TT)
        for x in TT:
            u = a * (chf if x is fr else (1 - chf) / max(1, len(TT) - 1))
            if x['d']['rol'] == 'zahyst': u *= b['zahyst_mensha_shkoda']
            g = min(x['shch'], u); x['shch'] -= g; x['hp'] -= u - g
            if x['hp'] <= 0:
                if x['t'] == 'vstaie' and not x['used']: x['used'] = True; x['hp'] = x['mx'] * min(1, x['v'])
                else:
                    f = next((y for y in T if y['t'] == 'povertaie' and not y['used'] and (y['hp'] > 0 or y is x)), None)
                    if f: f['used'] = True; x['hp'] = x['mx'] * min(1, f['v'])
    znyk = 1 - sum(max(0, q) for q in vor) / us
    hp = sum(max(0, x['hp']) for x in T) / sum(x['mx'] for x in T)
    return znyk, hp, t

def balans(E, par=45, zerno=7, slabki=False):
    r = random.Random(zerno)
    D = E['duhy']
    P = [(a, b) for a, b in itertools.combinations(D, 2) if a['rol'] != b['rol']]
    out = {}
    for d in D:
        pp = r.sample([p for p in P if d['rol'] not in (p[0]['rol'], p[1]['rol'])], par)
        o = []
        for q in E['biy']['perevirky']:
            s = 0
            for a, b in pp:
                z, h, _ = biy(E, [(d, 1.0), (a, 1.0), (b, 1.0)], q['liudei'], q['pastky'], q['amulet'], (d['id'],) if slabki else ())
                s += 0.7 * z + 0.3 * h
            o.append(s / par)
        out[d['id']] = o
    return out
