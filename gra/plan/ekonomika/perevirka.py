import hashlib, json, os, re, sys
from biy import vantazhyty, TUT
from symulator import shansy, sumish_tablytsia, SKLAD

E = vantazhyty()
R = json.load(open(os.path.join(TUT, 'rezultat.json'), encoding='utf-8'))
B = E['budivli']
G = E['golovnyi_krystal']['rivni']
DN = {d['id']: d for d in E['duhy']}
NZ = {**{k: v['nazva'].lower() for k, v in E['resursy'].items()}}
NZ.update(derevo='дерева', kamin='каменю', krystal='кристалів', travy='трав')

def f(x):
    return ('%.2f' % x).rstrip('0').rstrip('.').replace('.', ',') if isinstance(x, float) else str(x)

def mnozhyna(n, a, b, c):
    if isinstance(n, float) and n != int(n): return {'кристал': 'кристала', 'місце': 'місця'}.get(a, b)
    n = int(n)
    if n % 10 == 1 and n % 100 != 11: return a
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14: return b
    return c

def nz(k, v):
    return mnozhyna(v, 'кристал', 'кристали', 'кристалів') if k == 'krystal' else NZ[k]

def cina(c):
    st = [k for k in c if k.startswith('k_')]
    o = ['%s %s' % (v, nz(k, v)) for k, v in c.items() if k not in st]
    if len(st) == 4: o.append('по %d кристали кожної стихії' % c[st[0]] if c[st[0]] > 1 else 'по 1 кристалу кожної стихії')
    return ', '.join(o) or '—'

def tab(h, r):
    return '\n'.join(['| ' + ' | '.join(h) + ' |', '|' + ' --- |' * len(h)] + ['| ' + ' | '.join(str(x) for x in q) + ' |' for q in r])

def hv(x):
    if x is None: return '—'
    return '%d хв' % round(x) if x < 120 else f(round(x / 60, 1)) + ' год'

def chas_rob(rob, n):
    return rob / n ** E['kultysty']['stepin_robotnykiv']

def dohid(riv, pov, n):
    p = E['shahta']['poverhy'][pov]
    m = 1 + E['shahta']['bonus_za_riven_shahty'] * (riv - 1)
    return {k: v * m * n for k, v in p['dae'].items()}

def t_resursy():
    r = [('Дерево', 'Вирубка лісу, герой', 'Будівлі, ремонт, тепло для заручників'), ('Камінь', 'Поверх 1, трохи руїни, герой', 'Будівлі, ремонт'),
         ('Прості кристали', 'Поверхи 2–5', 'Будівлі й усі кристали на вівтарях'), ('Трави', 'Поверх 3', 'Локації 2–3 рівня, їжа заручників, лікування духів'),
         ('4 кристали стихій', 'Вівтарі стихій, рідко шахта', 'Призов, локації 3 рівня, рівень 5'), ('4 кристали емоцій', 'Вівтар емоцій', 'Призов'),
         ('Кристал душі', 'Поверхи 4–5, рідко', 'Точний призов без випадковості'), ('4 емоції (ще не кристали)', 'Села, люди в лісі, заручники', 'Ріст кристала й вівтар емоцій')]
    return tab(['Ресурс', 'Звідки', 'На що йде'], r)

def t_dohid():
    r = []
    for i, p in enumerate(E['shahta']['poverhy']):
        l = []
        for riv in range(1, 6):
            if riv < p['riven']: l.append('—'); continue
            l.append(', '.join('%s %s' % (f(round(v, 1)), nz(k, round(v, 1))) for k, v in dohid(riv, i, p['mist']).items()))
        r.append(['%d. %s' % (i + 1, p['nazva']), p['mist']] + l)
    return tab(['Поверх', 'Місць', 'Шахта 1', 'Шахта 2', 'Шахта 3', 'Шахта 4', 'Шахта 5'], r)

def t_odyn():
    r = []
    for i, p in enumerate(E['shahta']['poverhy']):
        n = p['nebezpeka']
        r.append(['%d. %s' % (i + 1, p['nazva']), ', '.join('%s %s' % (f(v), nz(k, v)) for k, v in p['dae'].items()), n['nazva'] if n else 'Немає', '%s%% за хвилину, поверх стоїть %d хв' % (f(100 * n['shans_za_hv']), n['zakryto_hv']) if n else '—'])
    return tab(['Поверх', '1 культист за хвилину (шахта щойно відкрила цей поверх без бонусу)', 'Небезпека', 'Як часто'], r)

def skl(g, usi=True):
    return E['bazova_mistkist']['sklad'] + (B['sklad']['maks'][g - 1] if usi else 1) * B['sklad']['rivni'][g - 1]['mistkist']

def t_sklad():
    return tab(['Рівень', 'Один склад вміщує', 'Максимум складів', 'Разом із базовими %d' % E['bazova_mistkist']['sklad']], [[g, B['sklad']['rivni'][g - 1]['mistkist'], B['sklad']['maks'][g - 1], skl(g)] for g in range(1, 6)])

def t_maks():
    return tab(['Будівля', 'Клітинки', 'Кр. 1', 'Кр. 2', 'Кр. 3', 'Кр. 4', 'Кр. 5'], [[b['nazva'], '%d×%d' % (b['rozmir'], b['rozmir'])] + [x or '—' for x in b['maks']] for k, b in B.items() if k != 'stara_hata'])

def t_ciny():
    r = []
    for k, b in B.items():
        for i, q in enumerate(b['rivni'], 1):
            if not q or not q['robota']: continue
            e = {'mistkist': 'вміщує %s', 'poperedzhennia': 'тривога за %s хв'}
            d = [v % q[a] for a, v in e.items() if a in q]
            if 'mist' in q: d = ['%d %s' % (q['mist'], mnozhyna(q['mist'], 'місце', 'місця', 'місць'))]
            if 'nish' in q: d = ['%d %s' % (q['nish'], mnozhyna(q['nish'], 'ніша', 'ніші', 'ніш'))]
            if 'chas' in q: d = ['1 кристал за %d хв' % q['chas']]
            if 'emocia' in q: d = ['по %d кожної емоції, готових кристалів по %d' % (q['emocia'] + E['bazova_mistkist']['emocia'], q['krystal_vydu'])]
            if 'mnozhnyk' in q: d = ['сила духа ×%s, відпочинок %d хв' % (f(q['mnozhnyk']), q['vidpochynok'])]
            c = cina(q['cina']) + (', 1 кристал своєї стихії' if q.get('krystal_svoei_stykhii') else '')
            r.append([b['nazva'], i, q['riven_krystala'], c, '%s / %s хв' % (f(round(chas_rob(q['robota'], 1))), f(round(chas_rob(q['robota'], 5)))), '; '.join(d) or '—'])
    return tab(['Будівля', 'Рівень', 'Потрібен кристал', 'Ціна', 'Будує 1 / 5 робітників', 'Що дає'], r)

def t_krystal():
    r = []
    for q in G:
        r.append([q['riven'], cina(q['cina']), ', '.join('%d %s' % (v, EMR[k]) for k, v in q['emocii'].items()) or '—', q['duhiv_u_lokaciah'] or '—', q['shahta_riven'] or '—', q['ohoroncy'], q['budov_odnochasno'], '%d×%d' % (q['zemlia'], q['zemlia'])])
    return tab(['Рівень', 'Ціна', 'Емоції', 'Духів у локаціях', 'Шахта', 'Охоронців', 'Будов разом', 'Землі, клітинок'], r)

EMR = {'strah': 'страху', 'smutok': 'смутку', 'gniv': 'гніву', 'spokiy': 'спокою'}

def t_kultysty():
    r = []
    for g in range(1, 6):
        d = B['dim_kultystiv']
        r.append([g, d['rivni'][g - 1]['mist'], d['maks'][g - 1], d['maks'][g - 1] * d['rivni'][g - 1]['mist'], sum(p['mist'] for p in E['shahta']['poverhy'] if p['riven'] <= g), E['shahta']['bury']['maks'][g - 1] or '—'])
    return tab(['Рівень', 'В одному домі', 'Домів', 'Усього культистів', 'Місць у шахті', 'Бурів'], r)

def t_dii():
    r = []
    for q in E['sela']['dii'].values():
        r.append([q['nazva'], E['emocii'][q['emocia']] + ' ×' + f(q['mnozhnyk']) if q['emocia'] else 'Плани людей', '%+d' % q['pidozra'], '%+d' % q['vira'] if q['vira'] else '0', q['z_rivnia']])
    return tab(['Дія', 'Що дає', 'Підозра', 'Віра', 'З рівня кристала'], r)

def t_sela():
    return tab(['Село', 'Розмір', 'З рівня кристала', 'Дорога в один бік', 'Емоцій за вилазку'], [[v['nazva'], v['typ'], v['riven_krystala'], '%d хв' % v['doroga'], v['emocii']] for v in E['sela']['spysok']])

def t_emocii():
    L, Z, Q = E['liudy_v_lisi']['zliakaty'], E['zaruchnyky'], E['bez_blokuvannia']
    return tab(['Емоція', 'Головне джерело', 'Ще трохи дає'], [
        ['Страх', 'Налякати село', 'Люди в лісі: по %d з кожного; ліс сам: %s за хвилину' % (L['strah'], f(Q['emocii_lis_strah_za_hv']))],
        ['Спокій', 'Допомогти селу', 'Домовик удома: %s за хвилину; задоволений заручник: %s' % (f(Q['emocii_domovyk_spokiy_za_hv']), f(Z['spokiy_za_hv_pislia_doviry']['za_hv']))],
        ['Смуток', 'Навіяти смуток селу', 'Заручник: %s за хвилину' % f(Z['smutok_za_hv'])],
        ['Гнів', 'Роздратувати село', 'Люди в лісі: по %d з кожного' % L['gniv']]])

def t_napady():
    N = E['napady']
    r = []
    for g in range(1, 6):
        n = N['liudei_za_rivnem_krystala'][g - 1]
        r.append([g, max(2, round(n * N['vypadkovi_gosti']['chastka_liudei'])), n, n + (100 - N['porig_pidozry']) // N['dodatkova_liudyna_na_kozhni_pidozry_ponad_porig'], G[g - 1]['ohoroncy']])
    return tab(['Рівень кристала', 'Випадкові гості', 'Напад, підозра %d' % N['porig_pidozry'], 'Напад, підозра 100', 'Твоїх охоронців'], r)

def t_hid():
    return tab(['Подія', 'Розумний гравець', 'Неуважний', 'Вправний'], [[v['nazva']] + [hv(v[p]) for p in ('rozumnyi', 'povilnyi', 'efektyvnyi')] for v in sorted(R['vihy'].values(), key=lambda v: v['rozumnyi'])])

def t_pokaz():
    return tab(['Що міряли', 'Розумний', 'Неуважний', 'Вправний'], [[v['nazva'].strip()] + [f(v[p]) for p in ('rozumnyi', 'povilnyi', 'efektyvnyi')] for v in R['pokaznyky'].values()])

def t_balans_res():
    return tab(['Ресурс', 'Дохід', 'Витрати', 'Склад повний, % часу'], [[(E['resursy'].get(k) or {'nazva': E['emocii'].get(k)})['nazva']] + v['rozumnyi'] for k, v in R['ekonomika'].items()])

def t_duhy():
    r = []
    b = E['biy']
    for d in E['duhy']:
        o = d['ochky']
        r.append([d['nazva'], E['roli'][d['rol']], d['zdibnist'], '%d / %d / %d / %d' % (o['zhyttia'], o['syla'], o['shvydkist'], o['zdibnist']), round(b['zhyttia']['baza'] + b['zhyttia']['za_ochko'] * o['zhyttia']),
                  f(round(b['syla_za_sek']['baza'] + b['syla_za_sek']['za_ochko'] * o['syla'], 1)) if o['syla'] else 'не б’є', '%d с' % d['perezariadka'] if d['perezariadka'] else 'діє завжди', R['biy']['duhy'][d['id']]['vnesok'], R['biy']['solo'][d['id']]])
    return tab(['Дух', 'Роль', 'Здібність', 'Очки: життя / сила / швидкість / здібність', 'Життя', 'Удар за секунду', 'Перезарядка', 'Користь у команді', 'Людей сам'], r)

def t_pryklady():
    r = []
    for su in (['k_zemlia', 'k_strah'], ['k_zemlia', 'k_gniv'], ['k_zemlia', 'k_voda', 'k_gniv'], ['k_zemlia', 'k_gniv', 'dusha'], ['k_tin', 'dusha']):
        r.append([' + '.join(({**E['stykhii'], **E['emocii'], 'sha': 'Душа'}[x[2:]]) for x in su), ', '.join('%s %d%%' % (DN[k]['nazva'], round(100 * v)) for k, v in shansy(E, su).items())])
    return tab(['Суміш', 'Хто виходить'], r)

def t_shliakhy():
    S = E['shliakhy_riven3']
    o = {'znahidky_mnozhnyk': 'знахідки ×%s', 'nebezpeka_mnozhnyk': 'небезпека ×%s', 'mist_na_poversi': '+%s місце на кожному поверсі', 'robota_mnozhnyk': 'будують ×%s', 'pidozra_za_hv': 'підозра %s за хвилину', 'mistkist_mnozhnyk': 'місткість ×%s', 'kradut_mnozhnyk': 'крадуть ×%s', 'emocii_mnozhnyk': 'смуток ×%s', 'dovira_mnozhnyk': 'довіра росте ×%s'}
    op = lambda q: '**%s:** ' % q['nazva'] + ', '.join(o[k] % (('+' if k == 'pidozra_za_hv' and v > 0 else '') + f(v)) for k, v in q.items() if k != 'nazva')
    return tab(['Будівля', 'Шлях 1', 'Шлях 2'], [[B[k]['nazva']] + [op(x) for x in v.values()] for k, v in S.items()])

def t_navch():
    return tab(['Крок', 'Коли з’являється', 'Текст на екрані', 'Що підсвічено', 'Нагорода'], [[n['krok'], n['tryger'], n['tekst'], n['pidsvitka'], n['nagoroda']] for n in E['navchannia']])

def render(n):
    s = open(os.path.join(TUT, 'shablony', n), encoding='utf-8').read()
    return re.sub(r'\{\{(.+?)\}\}', lambda m: f(eval(m.group(1), globals())), s)

POM = []
KILK = [0]
def ok(u, t):
    KILK[0] += 1
    if not u: POM.append(t)

def perevir():
    ok(R['vidbytok'] == hashlib.sha256(open(os.path.join(TUT, 'ekonomika.json'), 'rb').read()).hexdigest(), 'rezultat.json зроблено не з цього ekonomika.json, запусти symulator.py')
    ok(len(E['duhy']) == 24, 'духів не 24')
    for r in E['roli']: ok(sum(d['rol'] == r for d in E['duhy']) == 4, 'роль ' + r)
    ok(len(sumish_tablytsia(E)) == 24, 'суміші повторюються')
    for d in E['duhy']:
        ok(sum(d['ochky'].values()) == E['biy']['biudzhet_ochok'], 'бюджет ' + d['id'])
        T = shansy(E, d['sumish'])
        ok(abs(sum(T.values()) - 1) < 1e-9, 'шанси ' + d['id'])
        ok(max(T, key=T.get) == d['id'], 'головний дух суміші ' + d['id'])
    ok(R['biy']['ok'], 'баланс духів')
    ok(max(R['biy']['u_top10'].values()) <= 40, 'дух надто часто в найкращих командах')
    ok([x['mist'] for x in B['dim_kultystiv']['rivni']] == [2, 4, 6, 9, 12], 'місткість дому культистів')
    ok(all(x['krystaliv'] == 100 for x in B['vivtar_stykhii']['rivni']), 'вівтар бере 100')
    for k, b in B.items():
        ok(len(b['maks']) == 5 and b['maks'] == sorted(b['maks']), 'максимум ' + k)
        for i, q in enumerate(b['rivni']):
            if not q: continue
            g = q['riven_krystala']
            m = skl(g - 1 if k == 'sklad' and g > 1 else g) if k != 'sklad' or g > 1 else E['bazova_mistkist']['sklad']
            if g == 1: m = E['bazova_mistkist']['sklad']
            ok(all(v <= m for r, v in q['cina'].items() if r in SKLAD), 'ціна не влазить на склад: %s %d' % (k, i + 1))
        z = [sum(q['cina'].values()) for q in b['rivni'] if q]
        ok(z == sorted(z), 'ціни не ростуть ' + k)
    for i in range(1, 5):
        m, l = skl(i) if i > 1 else E['bazova_mistkist']['sklad'], (B['laboratoria']['rivni'][min(i, 4) - 2]['emocia'] if i > 1 else 0) + E['bazova_mistkist']['emocia']
        ok(all(v <= m for r, v in G[i]['cina'].items() if r in SKLAD), 'кристал %d не влазить на склад' % (i + 1))
        ok(all(v <= l for v in G[i]['emocii'].values()), 'емоції кристала %d не влазять' % (i + 1))
        ok(G[i]['duhiv_u_lokaciah'] <= B['lokacia']['maks'][i - 1], 'замало локацій для кристала %d' % (i + 1))
    for g in range(1, 6):
        z = sum(b['rozmir'] ** 2 * b['maks'][g - 1] for k, b in B.items() if k != 'stara_hata')
        ok(z <= 0.5 * G[g - 1]['zemlia'] ** 2, 'мало землі на рівні %d: %d з %d' % (g, z, G[g - 1]['zemlia'] ** 2))
    for n in E['navchannia']: ok(len(n['tekst']) <= 60, 'довгий текст кроку %d' % n['krok'])
    for v in R['pokaznyky']['ne_dijshly'], R['pokaznyky']['ne_24']: ok(not any(v[p] for p in ('rozumnyi', 'povilnyi', 'efektyvnyi')), v['nazva'])
    ok(R['vihy']['lokacia1']['rozumnyi'] <= 30 and R['vihy']['emocia1']['rozumnyi'] <= 30, 'перша сесія')
    ok(R['pokaznyky']['pauza_1h']['rozumnyi'] <= 20, 'стіна очікування в першу годину')

if __name__ == '__main__':
    for n in ('ekonomika.md', 'gaid.md'):
        t = render(n)
        p = os.path.join(TUT, n)
        if '--zapysaty' in sys.argv: open(p, 'w', encoding='utf-8').write(t)
        ok(os.path.exists(p) and open(p, encoding='utf-8').read() == t, n + ' не збігається з json')
        for l in open(os.path.join(TUT, 'shablony', n), encoding='utf-8').read().split('\n'):
            if re.search(r'\d', re.sub(r'\{\{.+?\}\}|^\d+\. |рівн\w+ \d|\d рівн\w*|поверх\w* \d', '', l)): print('число вручну у', n + ':', l[:110])
    perevir()
    print('перевірок:', KILK[0], '| помилок:', len(POM))
    for p in POM: print(' -', p)
    sys.exit(bool(POM))
