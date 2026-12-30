{
const $ = id => document.getElementById(id);
const TAU = Math.PI * 2, DZIEN = 60, NOC = 60, MAX = 3;
const cv = $('gra'), g = cv.getContext('2d');
const TYPY = {
  oltarz: { nazwa: 'Ołtarz', opis: 'Serce bazy. Jego poziom otwiera ulepszenia reszty.', r: 4, wys: 78, czas: 12, limit: () => 1 },
  sklad: { nazwa: 'Skład drewna', opis: 'Kultyści znoszą drewno z lasu.', r: 2, wys: 30, czas: 4, koszt: [30, 0, 0], daje: ['drewno', .5], limit: l => 1 + l },
  kopalnia: { nazwa: 'Kopalnia', opis: 'Wydobywa kryształy.', r: 4, wys: 82, czas: 8, koszt: [50, 0, 0], daje: ['krysztaly', .34], limit: l => l > 2 ? 2 : 1 },
  chata: { nazwa: 'Chata Domowika', opis: 'Domowik zbiera emocje i podpowiada, skąd przyjdą ludzie.', r: 3, wys: 104, czas: 8, koszt: [60, 20, 0], daje: ['emocje', .16], limit: () => 1 },
  gaj: { nazwa: 'Gaj Leszego', opis: 'Leszy nocą wychodzi i straszy ludzi.', r: 4, wys: 64, czas: 10, koszt: [40, 30, 15], limit: () => 1 },
  mgla: { nazwa: 'Kryształ mgły', opis: 'Stoi w lesie. Ludzie krążą w jego mgle.', r: 1, wys: 50, czas: 4, koszt: [0, 25, 5], las: true, limit: l => l * 2 },
  grzyby: { nazwa: 'Grzyby', opis: 'Ozdoba polany.', r: 1, wys: 14, czas: 1, koszt: [5, 0, 0], ozdoba: true, limit: () => 12 }
};
const ZAS = ['drewno', 'krysztaly', 'emocje'], IK = ['iWood', 'iCry', 'iEmo'];
const nowyStan = () => ({ drewno: 160, krysztaly: 40, emocje: 0, podejrzenie: 0, doba: 1, czas: 0, kier: Math.random() * TAU, ziarno: 1 + Math.floor(Math.random() * 1e6), budynki: [{ typ: 'oltarz', i: 20, j: 20, poz: 1, zapas: 0, bud: 0 }] });
let S = nowyStan(), ludzie = [], duch = null, wybrany = null, stawiam = null, plywaki = [], T = 0, dzien = 1, kam = { x: SW / 2, y: SH / 2, z: 3 }, dpr = 1, kolejka = 0, nastepny = 0;

const oltarz = () => S.budynki.find(b => b.typ == 'oltarz');
const srodek = b => izo(b.i + TYPY[b.typ].r / 2, b.j + TYPY[b.typ].r / 2);
const kosztUlepszenia = b => b.typ == 'oltarz' ? [120 * b.poz, 60 * b.poz, 25 * b.poz] : TYPY[b.typ].koszt.map(k => Math.round(k * 1.6 * b.poz));
const stac = k => ZAS.every((z, n) => S[z] >= k[n]);
const zaplac = k => ZAS.forEach((z, n) => S[z] -= k[n]);
const zmienPodejrzenie = v => S.podejrzenie = Math.max(0, Math.min(100, S.podejrzenie + v));
const zasieg = b => 3.6 + b.poz * .9;
const STRONY = ['ze wschodu', 'z południowego wschodu', 'z południa', 'z południowego zachodu', 'z zachodu', 'z północnego zachodu', 'z północy', 'z północnego wschodu'];
const maDomowika = () => S.budynki.some(b => b.typ == 'chata' && b.poz && !(b.bud > 0 && !b.cel));
const skad = () => STRONY[Math.round(S.kier / TAU * 8) % 8];
const jestNoc = () => S.czas >= DZIEN;

function komunikat(t, zle) {
  const p = document.createElement('p'); p.textContent = t; if (zle) p.className = 'zle';
  $('komunikaty').append(p); while ($('komunikaty').children.length > 2) $('komunikaty').firstChild.remove();
  setTimeout(() => p.remove(), 3600);
}

function moznaPostawic(typ, i, j, bez) {
  const r = TYPY[typ].r;
  for (let a = 0; a < r; a++) for (let b = 0; b < r; b++) {
    const d = odSrodka(i + a + .5, j + b + .5), [x, y] = izo(i + a + .5, j + b + .5);
    if (woda(i + a + .5, j + b + .5) < 1.15) return false;
    if (TYPY[typ].las ? d < POLANA + 1 || d > 25 || x < 40 || x > SW - 40 || y < 50 || y > SH - 20 : d > POLANA - .4) return false;
  }
  return !S.budynki.some(o => o != bez && i < o.i + TYPY[o.typ].r && o.i < i + r && j < o.j + TYPY[o.typ].r && o.j < j + r);
}

function zapisz() { try { localStorage.setItem('mglisty-las-1', JSON.stringify(S)); } catch (e) {} }
function wczytaj(d) {
  let o = d;
  if (!o) try { o = JSON.parse(localStorage.getItem('mglisty-las-1')); } catch (e) {}
  if (o && Array.isArray(o.budynki) && o.budynki.some(b => b.typ == 'oltarz')) S = Object.assign(nowyStan(), o);
}

const wsp = (k, f = 0) => Math.sin(T * k + f);
let lista = [], swiatla = [];
const widac = (x, y, m) => x > kam.l - m && x < kam.p + m && y > kam.g - m && y < kam.d + m + 40;
function dodaj(n, x, y, o = {}) { if (widac(x, y, 90)) lista.push({ s: SPR[n], x: Math.round(x), y: Math.round(y), sy: o.sy ?? y, o }); }
function plomien(x, y, k) { lista.push({ plomien: k, x: Math.round(x), y: Math.round(y), sy: y + 14, o: {} }); }

function rysujBudynek(b, X, Y, duchowo) {
  const o = duchowo ? { a: .75 } : {}, p = b.poz, t = b.typ;
  if (b.bud > 0 && !duchowo) {
    const r = TYPY[t].r;
    if (r > 2) dodaj('site', X, Y, { sy: Y - 6 }); else dodaj('plank', X, Y);
    const n = r > 2 ? 3 : 1;
    for (let k = 0; k < n; k++) { const a = k * 2.1 + 1, u = wsp(6, k * 2) > 0 ? 1 : 0; dodaj('cult' + (k % 2), X + Math.cos(a) * r * 13, Y + Math.sin(a) * r * 6 + 4 - u, { sy: Y + Math.sin(a) * r * 6 + 4 }); }
    return;
  }
  if (t == 'oltarz') {
    dodaj('altar', X, Y, { ...o, sy: Y - 30 });
    const K = [['mono0', -50, -14], ['mono1', 50, -14], ['mono2', -24, -29], ['mono2', 24, -29]].slice(p == 1 ? 2 : 0);
    K.forEach(q => dodaj(q[0], X + q[1], Y + q[2], o));
    dodaj('crystal', X, Y - 14 + wsp(2) * 3, { ...o, sy: Y + 1, l: .8 + p * .12 });
    for (let k = 0; k < p * 2 - 1; k++) { const a = T + k * TAU / (p * 2 - 1); dodaj('shard', X + Math.cos(a) * 21, Y - 30 + Math.sin(a) * 9, { ...o, sy: Y + 1 + Math.sin(a) * 3 }); }
    [[-46, 8], [46, 8], [-30, 20], [30, 20], [-8, 28], [10, 28]].slice(0, p * 2).forEach((q, k) => { dodaj('candle', X + q[0], Y + q[1], o); plomien(X + q[0], Y + q[1] - 9, k); });
    if (p > 1) dodaj('skull', X - 19, Y + 30, o); if (p > 2) dodaj('skull', X + 21, Y + 30, o);
  }
  if (t == 'chata') {
    const y = Y + 18; dodaj('hut', X, y, { ...o, sy: Y + 10 });
    if (p > 1) { dodaj('lantern', X + wsp(3) * 1.2, y - 24, { ...o, sy: Y + 11, l: .9 + wsp(8) * .1 }); dodaj('barrel', X + 44, Y + 4, o); }
    if (p > 2) { dodaj('hutMush', X - 27, y - 58, { ...o, sy: Y + 11 }); dodaj('logs', X - 40, Y + 12, o); }
    if (!duchowo) lista.push({ dym: 1, x: X + 17, y: y - 109, sy: Y + 12, o: {} });
  }
  if (t == 'kopalnia') {
    dodaj('mine', X, Y + 8, { ...o, sy: Y + 4 });
    if (p > 1) { dodaj('cart', X + 46 + wsp(.9) * 5, Y + 20 + wsp(.9) * 2.5, { ...o, sy: Y + 22 }); dodaj('cryB', X - 34, Y + 22, o); }
    if (p > 2) { dodaj('cryG', X - 56, Y + 8, o); dodaj('cryB', X + 66, Y + 4, o); }
  }
  if (t == 'gaj') {
    [[-52, -4, 0], [50, -6, 1], [-22, -24, 2], [26, -22, 3]].forEach(q => dodaj('fir' + q[2], X + q[0], Y + q[1], o));
    if (p > 1) { dodaj('mushrooms', X - 34, Y + 16, o); dodaj('mushrooms', X + 36, Y + 14, { ...o, f: 1 }); }
    if (p > 2) { dodaj('cryG', X - 50, Y + 10, o); dodaj('skull', X + 14, Y + 27, o); }
    if (duchowo) dodaj('lesHead', X, Y - 4, o);
  }
  if (t == 'sklad') {
    dodaj('logs', X - 8, Y, o); if (p > 1) dodaj('logs', X + 14, Y + 6, o); if (p > 2) dodaj('barrel', X + 4, Y - 8, o);
    if (!duchowo) { const q = (T / 9 + b.i * .3) % 1, z = q < .5 ? q * 2 : 2 - q * 2, x = X - 26 - z * 30, y = Y + 6 + z * 12; dodaj('cult' + ((T * 5 | 0) % 2), x, y); if (q > .5) dodaj('plank', x, y - 14, { sy: y + 1 }); }
  }
  if (t == 'mgla') {
    dodaj('totem', X, Y + 2, o);
    for (let k = 0; k < p; k++) { const a = -T * 1.3 + k * TAU / p; dodaj('shard', X + Math.cos(a) * 15, Y - 22 + Math.sin(a) * 6, { ...o, sy: Y + 2 + Math.sin(a) * 3 }); }
  }
  if (t == 'grzyby') dodaj('mushrooms', X, Y + 2, o);
}

function rysujLeszego() {
  const b = S.budynki.find(q => q.typ == 'gaj' && !(q.bud > 0)); if (!b) { duch = null; return; }
  const [hx0, hy0] = srodek(b);
  if (!duch) duch = { x: hx0, y: hy0 + 14, krok: 0 };
  const z = Math.round(dzien * 49), x = duch.x, y = duch.y, w = wsp(duch.idzie ? 7 : 2), c = { sy: y, przyt: y };
  if (z < 30) dodaj('lesLegs', x, y + z, c);
  dodaj('lesArm', x + 15, y - 31 + w + z, c); dodaj('lesArm', x - 15, y - 31 - w * .5 + z, { ...c, f: 1 });
  dodaj('lesBody', x, y - 13 + w * .6 + z, { ...c, l: 1 - dzien });
  dodaj('lesHead', x + wsp(1) * 1.4, y - 51 + w * 1.2 + z, { ...c, l: 1 - dzien });
}

function rysujDomowika() {
  const b = S.budynki.find(q => q.typ == 'chata' && !(q.bud > 0)); if (!b || dzien > .97) return;
  const [X, Y] = srodek(b), a = (.5 + wsp(.5) * .5) * (1 - dzien), x = X - 8 + a * 44, y = Y + 26 + Math.sin(a * 3) * 8, f = Math.cos(T * .5) < 0, u = Math.abs(wsp(9));
  dodaj('dom', x, y - u, { sy: y + 4, f, a: Math.min(1, (1 - dzien) * 5) });
  dodaj('lantern', x + (f ? -18 : 18), y - 26 - u, { sy: y + 5, a: Math.min(1, (1 - dzien) * 5) });
}

function rysujSprite(d) {
  const { s, x, y, o } = d;
  if (!s) return;
  let h = s.h; if (o.przyt != null) h = Math.min(h, Math.round(o.przyt - (y - s.ay)) + 3);
  if (h <= 0) return;
  const X = o.f ? -(s.w - s.ax) : -s.ax;
  g.save(); g.translate(x, y); if (o.f) { g.scale(-1, 1); g.translate(0, 0); }
  const px0 = o.f ? -s.ax : X, A = o.a ?? 1;
  if (dzien < 1) { g.globalAlpha = A; g.drawImage(s.noc, 0, 0, s.w, h, px0, -s.ay, s.w, h); }
  if (dzien > 0) { g.globalAlpha = A * dzien; g.drawImage(s.dzien, 0, 0, s.w, h, px0, -s.ay, s.w, h); }
  g.restore();
  const m = (o.l ?? 1) * A; if (m > 0) for (const q of s.lt) swiatla.push([x + (o.f ? -q[0] : q[0]), y + q[1], q[2], q[3], q[4] * m, q[5]]);
}

function kafelek(i, j, c) { const [x, y] = izo(i, j); g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x + HW, y + HH); g.lineTo(x, y + HH * 2); g.lineTo(x - HW, y + HH); g.fill(); }
function krag(b, c) { const [x, y] = srodek(b), r = zasieg(b); g.strokeStyle = c; g.lineWidth = 1; g.setLineDash([4, 3]); g.beginPath(); g.ellipse(x, y, r * HW * 1.414, r * HH * 1.414, 0, 0, TAU); g.stroke(); g.setLineDash([]); }

function rysuj() {
  const w = cv.width, h = cv.height, z = kam.z;
  const mx = w / 2 / z, my = h / 2 / z;
  kam.x = mx * 2 > SW ? SW / 2 : Math.max(mx, Math.min(SW - mx, kam.x)); kam.y = my * 2 > SH ? SH / 2 : Math.max(my, Math.min(SH - my, kam.y));
  kam.l = kam.x - mx; kam.p = kam.x + mx; kam.g = kam.y - my; kam.d = kam.y + my;
  const tx = Math.round(w / 2 - kam.x * z), ty = Math.round(h / 2 - kam.y * z);
  g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.fillStyle = '#0c1615'; g.fillRect(0, 0, w, h);
  g.setTransform(z, 0, 0, z, tx, ty);
  if (dzien < 1) g.drawImage(ziemia.noc, 0, 0); if (dzien > 0) { g.globalAlpha = dzien; g.drawImage(ziemia.dzien, 0, 0); g.globalAlpha = 1; }
  lista = []; swiatla = []; window.pod?.(g);
  const zajete = (i, j, m) => S.budynki.some(b => { const r = TYPY[b.typ].r; return i > b.i - m && i < b.i + r + m && j > b.j - m && j < b.j + r + m; });
  g.fillStyle = '#04080c66';
  for (const b of S.budynki) { const [x, y] = srodek(b), r = TYPY[b.typ].r; if (stawiam?.b != b) { g.beginPath(); g.ellipse(x, y + 4, r * HW * .92, r * HH * .92, 0, 0, TAU); g.fill(); } }
  for (const d of drzewa) if (widac(d.x, d.y, 70) && !zajete(d.i, d.j, .6) && !(stawiam && TYPY[stawiam.typ].las && Math.abs(d.i - stawiam.i - .5) < 1.2 && Math.abs(d.j - stawiam.j - .5) < 1.2)) {
    g.beginPath(); g.ellipse(d.x, d.y, 11, 5, 0, 0, TAU); g.fill(); dodaj(d.n, d.x, d.y, { f: d.f });
  }
  for (const d of ozdoby) if (!zajete(d.i, d.j, .4)) dodaj(d.n, d.x, d.y);
  if (stawiam) { const r = TYPY[stawiam.typ].r, ok = moznaPostawic(stawiam.typ, stawiam.i, stawiam.j, stawiam.b); for (let a = 0; a < r; a++) for (let b = 0; b < r; b++) 0;  if (stawiam.typ == 'mgla') krag({ ...stawiam, poz: stawiam.b?.poz || 1 }, '#a8ffdc'); }
  if (wybrany) { const r = TYPY[wybrany.typ].r, A = izo(wybrany.i, wybrany.j), B = izo(wybrany.i + r, wybrany.j), C = izo(wybrany.i + r, wybrany.j + r), D = izo(wybrany.i, wybrany.j + r); g.strokeStyle = '#a8ffdc'; g.lineWidth = 1; g.beginPath(); [A, B, C, D].forEach((q, n) => n ? g.lineTo(...q) : g.moveTo(...q)); g.closePath(); g.stroke(); if (wybrany.typ == 'mgla') krag(wybrany, '#a8ffdc'); }
  for (const b of S.budynki) if (stawiam?.b != b) rysujBudynek(b, ...srodek(b));
  if (stawiam) rysujBudynek({ typ: stawiam.typ, poz: stawiam.b?.poz || 1, i: stawiam.i, j: stawiam.j }, ...srodek(stawiam), true);
  if (S.budynki.some(b => b.typ == 'gaj')) rysujLeszego(); if (!(stawiam?.b?.typ == 'chata')) rysujDomowika();
  const [ax, ay] = srodek(oltarz());
  for (let k = 0; k < oltarz().poz + 1; k++) { const a = T * .12 + k * 2.4, x = ax + Math.cos(a) * (92 + k * 12), y = ay + Math.sin(a) * (50 + k * 6); dodaj('cult' + ((T * 5 + k | 0) % 2), x, y - ((T * 5 + k | 0) % 2)); }
  for (const c of ludzie) { const k = (T * 6 + c.f | 0) % 2; dodaj('man' + c.k, c.x, c.y - k, { a: Math.min(1, c.a) }); if (c.k % 2 == 0) plomien(c.x + 8, c.y - 21 - k, c.f); }
  lista.sort((a, b) => a.sy - b.sy);
  for (const d of lista) {
    if (d.plomien != null) { const hh = 3 + Math.round(Math.abs(Math.sin(T * 9 + d.plomien * 2)) * 2); g.fillStyle = '#ffa63c'; g.fillRect(d.x - 1, d.y - 1, 3, 2); g.fillRect(d.x, d.y - hh, 1, hh); g.fillStyle = '#fff6cf'; g.fillRect(d.x, d.y - 1, 1, 2); }
    else if (d.dym) { for (let k = 0; k < 8; k++) { const q = (T / 4 + k / 8) % 1; g.globalAlpha = (1 - q) * .55; g.fillStyle = dzien > .5 ? '#bec9bd' : '#4b7c7e'; const r = Math.round(1 + q * 4); g.beginPath(); g.arc(Math.round(d.x + Math.sin(q * 5 + k) * 3 * q + q * 12), Math.round(d.y - q * 44), r, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    else rysujSprite(d);
  }
  g.globalCompositeOperation = 'lighter';
  const moc = .5 * (1 - dzien * .78);
  for (const [x, y, r, c, a, sy] of swiatla) if (a > 0 && widac(x, y, r)) { g.globalAlpha = Math.min(1, a * moc); g.drawImage(blask(Math.round(r), c), Math.round(x - r), Math.round(y - r * sy), Math.round(r * 2), Math.round(r * 2 * sy)); }
  g.globalCompositeOperation = 'source-over';
  const mg = (x, y, k, a) => { const m = mgly[k]; if (!widac(x, y, 100) || a <= 0) return; if (dzien < 1) { g.globalAlpha = Math.min(1, a) * (1 - dzien) * .55; g.drawImage(m.noc, Math.round(x - m.w / 2), Math.round(y - m.h / 2)); } if (dzien > 0) { g.globalAlpha = Math.min(1, a) * dzien * .95; g.drawImage(m.dzien, Math.round(x - m.w / 2), Math.round(y - m.h / 2)); } };
  for (const m of klebyMgly) mg(m.x + Math.sin(T * .13 + m.f) * m.s, m.y + Math.sin(T * .09 + m.f * 2) * 4, m.k, m.g);
  for (const b of S.budynki) if (b.typ == 'mgla' && !(b.bud > 0)) { const [x, y] = srodek(b), r = zasieg(b); for (let k = 0; k < 9; k++) { const a = T * .35 * (k % 2 ? 1 : .7) + k * .7, q = r * HW * (k % 3 ? 1.05 : .5); mg(x + Math.cos(a) * q, y + Math.sin(a) * q * .5, k % 5, 1.3); } }
  g.globalAlpha = 1;
  if (dzien < .6) for (let k = 0; k < 90; k++) { const x = hs(k, 61) * SW + wsp(.5, k) * 9, y = hs(k, 62) * SH + wsp(.4, k * 2) * 6; if (Math.sin(T * 1.5 + k * 1.7) > 0) { g.fillStyle = '#86b05e'; g.fillRect(Math.round(x), Math.round(y), 1, 1); } }
  for (const b of S.budynki) {
    const [x, y] = srodek(b), t = TYPY[b.typ];
    if (b.bud > 0) { const q = 1 - b.bud / (t.czas * (b.cel || 1)); g.fillStyle = '#070c13'; g.fillRect(x - 20, y - 44, 40, 6); g.fillStyle = '#4fd0a8'; g.fillRect(x - 19, y - 43, 38 * q, 4); }
    else if (false) { const yy = y - t.wys * .72 - 18 + Math.round(wsp(3, b.i) * 1.5), s = SPR[IK[ZAS.indexOf(t.daje[0])]]; g.fillStyle = '#070c13'; g.fillRect(x - 13, yy - 12, 26, 24); g.fillStyle = b.zapas >= 30 * b.poz ? '#d65a42' : '#527072'; g.fillRect(x - 12, yy - 11, 24, 22); g.fillStyle = '#102230'; g.fillRect(x - 11, yy - 10, 22, 20); g.drawImage(s.noc, Math.round(x - s.w / 2), Math.round(yy - s.h / 2)); }
  }
  window.nad?.(g); if (false && (!jestNoc() || kolejka > 0)) {
    const a = S.kier, px1 = SW / 2 + Math.cos(a) * (400 - wsp(4) * 5), py1 = SH / 2 + Math.sin(a) * (222 - wsp(4) * 3), k = Math.atan2(-Math.sin(a) * .55, -Math.cos(a));
    g.save(); g.translate(Math.round(px1), Math.round(py1)); g.rotate(k); g.fillStyle = '#070c13'; g.beginPath(); g.moveTo(16, 0); g.lineTo(-10, -13); g.lineTo(-4, 0); g.lineTo(-10, 13); g.fill(); g.fillStyle = '#d65a42'; g.beginPath(); g.moveTo(12, 0); g.lineTo(-6, -9); g.lineTo(-1, 0); g.lineTo(-6, 9); g.fill(); g.restore();
  }
  g.textAlign = 'center'; g.font = '8px Piksel';
  for (const p of plywaki) { g.globalAlpha = Math.min(1, p.t); g.fillStyle = '#070c13'; g.fillText(p.n, Math.round(p.x) + 1, Math.round(p.y) + 1); g.fillStyle = p.c; g.fillText(p.n, Math.round(p.x), Math.round(p.y)); }
  g.globalAlpha = 1;
}

const plyw = (x, y, n, c = '#a8ffdc') => plywaki.push({ x, y, n, c, t: 1.8 });

function nowyCzlowiek() {
  const a = S.kier + (Math.random() - .5) * .5, x = SW / 2 + Math.cos(a) * 690, y = SH / 2 + Math.sin(a) * 385;
  ludzie.push({ x, y, k: Math.random() * 4 | 0, f: Math.random() * 9, odwaga: 3 + S.doba * .3 + S.podejrzenie / 40, a: 0, stan: 'idzie', kat: Math.random() * TAU });
}

function ucieka(c, nagroda) {
  if (c.stan == 'ucieka') return;
  c.stan = 'ucieka';
  if (nagroda) { S.emocje += 3; zmienPodejrzenie(1); plyw(c.x, c.y - 34, '+3', '#c8a8e0'); }
}

function ruchLudzi(dt) {
  const [ox, oy] = srodek(oltarz()), mgla = S.budynki.filter(b => b.typ == 'mgla' && !(b.bud > 0));
  for (const c of ludzie) {
    c.a = Math.min(1, c.a + dt); let vx, vy, v = 17;
    if (c.stan == 'ucieka') { vx = c.x - SW / 2; vy = (c.y - SH / 2) * 2; v = 40; }
    else {
      const m = mgla.find(b => { const [x, y] = srodek(b); return Math.hypot((c.x - x) / HW, (c.y - y) / HH) < zasieg(b) * 1.414; });
      if (m) {
        const [x, y] = srodek(m), r = zasieg(m) * .8; c.kat += dt * 1.1;
        vx = x + Math.cos(c.kat) * r * HW - c.x; vy = (y + Math.sin(c.kat) * r * HH - c.y) * 2; v = 26;
        c.odwaga -= dt * (.35 + m.poz * .2);
      } else { vx = ox - c.x; vy = (oy + 30 - c.y) * 2; }
      if (duch && jestNoc()) { const d = Math.hypot(c.x - duch.x, (c.y - duch.y) * 2); if (d < 62) { const g2 = S.budynki.find(b => b.typ == 'gaj'); c.odwaga -= dt * (1.6 + (g2?.poz || 1) * .7); } }
      if (c.odwaga <= 0) ucieka(c, true);
      else if (!m && Math.hypot(c.x - ox, (c.y - oy) * 2) < 84) { const n = Math.min(12, Math.floor(S.krysztaly)); S.krysztaly -= n; zmienPodejrzenie(5); plyw(c.x, c.y - 34, '-' + n, '#f29a72'); komunikat('Człowiek ukradł kryształy: ' + n, true); ucieka(c, false); }
      if (dzien > .8 && c.stan != 'ucieka') c.stan = 'ucieka';
    }
    for (const o of jeziora) { const [x, y] = izo(o.i, o.j), ax = c.x - x, ay = (c.y - y) * 2, q = Math.hypot(ax, ay), R = o.r * HW * 1.414 + 14; if (q < R) { const s = ax * vy - ay * vx > 0 ? 1 : -1, V = Math.hypot(vx, vy); vx = (ax * .5 - ay * s) / q * V; vy = (ay * .5 + ax * s) / q * V; } }
    const L = Math.hypot(vx, vy) || 1; c.x += vx / L * v * dt; c.y += vy / L * v * dt / 2;
  }
  ludzie = ludzie.filter(c => c.x > -20 && c.x < SW + 20 && c.y > -10 && c.y < SH + 40);
}

function ruchLeszego(dt) {
  const b = S.budynki.find(q => q.typ == 'gaj' && !(q.bud > 0)); if (!b || !duch) return;
  const [hx1, hy1] = srodek(b); let cx = hx1, cy = hy1 + 14; duch.idzie = false;
  if (jestNoc()) { let m = 330 + b.poz * 60; for (const c of ludzie) if (c.stan == 'idzie') { const d = Math.hypot(c.x - hx1, (c.y - hy1) * 2); if (d < m) { m = d; cx = c.x; cy = c.y - 8; } } }
  const dx = cx - duch.x, dy = (cy - duch.y) * 2, L = Math.hypot(dx, dy), v = (dzien > .3 ? 130 : 30 + b.poz * 5) * dt;
  if (L > 22 || (cx == hx1 && L > 1)) { duch.x += dx / L * Math.min(v, L); duch.y += dy / L * Math.min(v, L) / 2; duch.idzie = true; }
}

function krok(dt) {
  T += dt; S.drewno += dt * .1; const przed = jestNoc(); S.czas += dt;
  if (S.czas >= DZIEN + NOC) { S.czas = 0; S.doba++; S.kier = Math.random() * TAU; if (S.budynki.some(b => b.typ == 'chata' && !(b.bud > 0))) zmienPodejrzenie(-6); komunikat('Dzień ' + S.doba + ': duchy zasypiają'); if (maDomowika()) komunikat('Domowik: w nocy przyjdą ' + skad()); zapisz(); }
  if (!przed && jestNoc()) { kolejka = Math.min(16, 1 + S.doba + Math.floor(S.podejrzenie / 12)); nastepny = 3; komunikat('Noc ' + S.doba + ': idą ludzie (' + kolejka + ')', true); }
  dzien += ((jestNoc() ? 0 : 1) - dzien) * Math.min(1, dt * 1.4); if (dzien > .995) dzien = 1; if (dzien < .005) dzien = 0;
  if (jestNoc() && kolejka > 0 && (nastepny -= dt) <= 0) { nowyCzlowiek(); kolejka--; nastepny = 24 / (kolejka + 4); }
  for (const b of S.budynki) {
    if (b.bud > 0) { b.bud -= dt; if (b.bud <= 0) { b.bud = 0; if (b.cel) { b.poz = b.cel; b.cel = 0; } const [x, y] = srodek(b); plyw(x, y - 50, TYPY[b.typ].ozdoba ? 'Gotowe' : 'Poziom ' + b.poz); if (wybrany == b) pokazPanel(b); if (b.typ == 'chata' && b.poz == 1 && !jestNoc()) komunikat('Domowik: w nocy przyjdą ' + skad()); zapisz(); } }
    else if (TYPY[b.typ].daje) b.zapas = Math.min(30 * b.poz, b.zapas + TYPY[b.typ].daje[1] * b.poz * dt);
  }
  ruchLudzi(dt); ruchLeszego(dt);
  for (const p of plywaki) { p.t -= dt; p.y -= dt * 12; } plywaki = plywaki.filter(p => p.t > 0);
}

function ikona(n, s = 2, dz) { const q = SPR[n], c = plotno(q.w, q.h); c.getContext('2d').drawImage(dz ? q.dzien : q.noc, 0, 0); c.style.width = q.w * s + 'px'; c.style.height = q.h * s + 'px'; c.setAttribute('aria-hidden', 'true'); return c; }
function kosztEl(k) { const d = document.createElement('div'); d.className = 'koszt'; k.forEach((v, n) => { if (!v) return; const s = document.createElement('span'); s.append(ikona(IK[n], 1), String(v)); if (S[ZAS[n]] < v) s.className = 'brak'; d.append(s); }); return d; }

function pokazPanel(b) {
  wybrany = b; const p = $('panel'); p.replaceChildren(); $('dol').hidden = !!b; $('cel').hidden = !!b; p.hidden = !b; if (!b) return;
  const t = TYPY[b.typ], n = document.createElement('div'); n.className = 'naglowek';
  const h = document.createElement('h2'); h.textContent = t.nazwa + (t.ozdoba ? '' : ', poziom ' + b.poz);
  const x = document.createElement('button'); x.textContent = 'x'; x.setAttribute('aria-label', 'Zamknij'); x.onclick = () => pokazPanel(null); n.append(h, x);
  const o = document.createElement('p'); o.textContent = b.bud > 0 ? 'Kultyści budują…' : t.opis;
  const a = document.createElement('div'); a.className = 'akcje';
  if (!t.ozdoba && !(b.bud > 0)) {
    const u = document.createElement('button'); u.className = 'glowny'; u.id = 'ulepsz';
    const blok = b.typ != 'oltarz' && b.poz >= oltarz().poz;
    if (b.poz >= MAX) { u.textContent = 'Najwyższy poziom'; u.disabled = true; }
    else if (blok) { u.textContent = 'Najpierw ulepsz ołtarz'; u.disabled = true; }
    else { const k = kosztUlepszenia(b); u.append('Ulepsz', kosztEl(k)); u.disabled = !stac(k); u.onclick = () => { if (!stac(k)) return; zaplac(k); b.cel = b.poz + 1; b.bud = t.czas * b.cel; pokazPanel(null); zapisz(); }; }
    a.append(u);
  }
  if (!(b.bud > 0)) { const m = document.createElement('button'); m.id = 'przenies'; m.textContent = 'Przenieś'; m.onclick = () => { pokazPanel(null); zacznijStawiac(b.typ, b); }; a.append(m); }
  p.append(n, o, a);
}

const OBRAZ = { sklad: 'logs', kopalnia: 'mine', chata: 'hut', gaj: 'lesHead', mgla: 'totem', grzyby: 'mushrooms' };
function pokazSklep() {
  pokazPanel(null); const K = $('karty'); K.replaceChildren();
  for (const [typ, t] of Object.entries(TYPY)) {
    if (typ == 'oltarz') continue;
    const ile = S.budynki.filter(b => b.typ == typ).length, lim = t.limit(oltarz().poz), c = document.createElement('button'); c.className = 'karta'; c.dataset.typ = typ;
    const i = document.createElement('i'), q = SPR[OBRAZ[typ]]; i.append(ikona(OBRAZ[typ], Math.min(2, 82 / q.h, 138 / q.w)));
    const n = document.createElement('span'); n.textContent = t.nazwa + ' ' + ile + '/' + lim;
    const o = document.createElement('small'); o.textContent = ile >= lim ? (typ == 'sklad' || typ == 'mgla' || typ == 'kopalnia' ? 'Limit. Ulepsz ołtarz.' : 'Już stoi.') : t.opis;
    c.append(i, n, o, kosztEl(t.koszt)); c.disabled = ile >= lim || !stac(t.koszt); c.onclick = () => { $('sklep').hidden = true; zacznijStawiac(typ); }; K.append(c);
  }
  $('sklep').hidden = false; $('dol').hidden = true; $('cel').hidden = true;
}

function zacznijStawiac(typ, b) {
  const r = TYPY[typ].r; let [i, j] = b ? [b.i, b.j] : odIzo(kam.x, kam.y).map(v => Math.round(v - r / 2));
  if (!b) { let n = null, m = 1e9; for (let a = 0; a < 44; a++) for (let c = 0; c < 44; c++) { const d = (a - i) ** 2 + (c - j) ** 2; if (d < m && moznaPostawic(typ, a, c)) { m = d; n = [a, c]; } } if (n) [i, j] = n; }
  stawiam = { typ, i, j, b }; if (!b) [kam.x, kam.y] = srodek(stawiam);
  $('stawianie').hidden = false; $('dol').hidden = true; $('cel').hidden = true;
}
function koniecStawiania() { stawiam = null; $('stawianie').hidden = true; $('dol').hidden = false; $('cel').hidden = false; }
$('ok').onclick = () => {
  if (!stawiam || !moznaPostawic(stawiam.typ, stawiam.i, stawiam.j, stawiam.b)) return;
  const { typ, i, j, b } = stawiam;
  if (b) { b.i = i; b.j = j; if (typ == 'gaj') duch = null; } else { if (!stac(TYPY[typ].koszt)) return; zaplac(TYPY[typ].koszt); S.budynki.push({ typ, i, j, poz: 1, zapas: 0, bud: TYPY[typ].czas, cel: 0 }); }
  koniecStawiania(); zapisz();
};
$('anuluj').onclick = koniecStawiania;
$('buduj').onclick = pokazSklep;
$('zamknijSklep').onclick = () => { $('sklep').hidden = true; $('dol').hidden = false; $('cel').hidden = false; };
let pewny = 0;
$('odNowa').onclick = () => { if (!pewny) { pewny = 1; $('odNowa').textContent = 'Na pewno? Kliknij jeszcze raz'; setTimeout(() => { pewny = 0; $('odNowa').textContent = 'Nowa gra, nowa mapa'; }, 3000); return; } S = nowyStan(); zrobSwiat(S.ziarno); komunikat(KRAINY[KRAINA]); dzien = 1; [kam.x, kam.y] = srodek(oltarz()); ludzie = []; duch = null; kolejka = 0; zapisz(); $('zamknijSklep').click(); };
$('pora').onclick = () => { S.czas = jestNoc() ? DZIEN + NOC : DZIEN - .01; };
const przybliz = (k, x = cv.width / 2, y = cv.height / 2) => { const z = Math.max(minZ(), Math.min(10, kam.z + k)); if (z == kam.z) return; kam.x += (x - cv.width / 2) * (1 / kam.z - 1 / z); kam.y += (y - cv.height / 2) * (1 / kam.z - 1 / z); kam.z = z; };
const minZ = () => Math.max(1, Math.ceil(Math.min(cv.width / SW, cv.height / SH)));
$('wiecej').onclick = () => przybliz(1); $('mniej').onclick = () => przybliz(-1);

const naSwiat = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr / kam.z + kam.x - cv.width / 2 / kam.z, (e.clientY - r.top) * dpr / kam.z + kam.y - cv.height / 2 / kam.z]; };
const palce = new Map(); let ruch = 0, chwyt = null, szczypta = 0;
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); palce.set(e.pointerId, [e.clientX, e.clientY]); ruch = 0; chwyt = null; szczypta = 0;
  if (stawiam && palce.size == 1) { const [x, y] = naSwiat(e), [sx, sy] = srodek(stawiam), t = TYPY[stawiam.typ]; if (Math.abs(x - sx) < Math.max(24, t.r * HW) && y < sy + Math.max(18, t.r * HH) && y > sy - t.wys) { const [i, j] = odIzo(x, y); chwyt = [i - stawiam.i, j - stawiam.j]; } }
});
cv.addEventListener('pointermove', e => {
  if (!palce.has(e.pointerId)) return;
  const p = palce.get(e.pointerId), dx = e.clientX - p[0], dy = e.clientY - p[1]; palce.set(e.pointerId, [e.clientX, e.clientY]);
  if (palce.size == 2) { const [a, b] = [...palce.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = cv.getBoundingClientRect(); ruch = 99; if (!szczypta) szczypta = d; const q = d / szczypta; if (q > 1.22 || q < .82) { przybliz(q > 1 ? 1 : -1, ((a[0] + b[0]) / 2 - r.left) * dpr, ((a[1] + b[1]) / 2 - r.top) * dpr); szczypta = d; } return; }
  ruch += Math.hypot(dx, dy);
  if (chwyt) { const [i, j] = odIzo(...naSwiat(e)); stawiam.i = Math.round(i - chwyt[0]); stawiam.j = Math.round(j - chwyt[1]); }
  else { kam.x -= dx * dpr / kam.z; kam.y -= dy * dpr / kam.z; }
});
const pusc = e => { if (!palce.delete(e.pointerId)) return; if (e.type == 'pointerup' && ruch < 8 && !stawiam) klik(...naSwiat(e)); if (!palce.size) chwyt = null; szczypta = 0; };
cv.addEventListener('pointerup', pusc); cv.addEventListener('pointercancel', pusc);
let kolo = 0; cv.addEventListener('wheel', e => { e.preventDefault(); kolo += e.deltaY; if (Math.abs(kolo) > 60) { const r = cv.getBoundingClientRect(); przybliz(kolo > 0 ? -1 : 1, (e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr); kolo = 0; } }, { passive: false });
addEventListener('keydown', e => { if (e.key == 'Escape') { if (stawiam) koniecStawiania(); else { $('sklep').hidden = true; $('dol').hidden = false; $('cel').hidden = false; pokazPanel(null); } } });

function klik(x, y) {
  if (!$('sklep').hidden) { $('zamknijSklep').click(); return; }
  for (const b of S.budynki) { const t = TYPY[b.typ]; if (!t.daje || b.bud > 0 || b.zapas < 5) continue; const [sx, sy] = srodek(b), yy = sy - t.wys * .72 - 18; if (Math.abs(x - sx) < 18 && Math.abs(y - yy) < 18) { const n = Math.floor(b.zapas); S[t.daje[0]] += n; b.zapas -= n; plyw(sx, yy - 14, '+' + n); zapisz(); return; } }
  const t = [...S.budynki].sort((a, b) => srodek(b)[1] - srodek(a)[1]).find(b => { const [sx, sy] = srodek(b), q = TYPY[b.typ], w = q.r * HW * .82; return Math.abs(x - sx) < Math.max(14, w) && y > sy - q.wys && y < sy + q.r * HH * (1 - Math.abs(x - sx) / (q.r * HW + 1)) + 6; });
  pokazPanel(t || null);
}

function cel() {
  const ma = t => S.budynki.some(b => b.typ == t), o = oltarz();
  if (!ma('sklad')) return 'Cel: postaw skład drewna';
  if (!ma('kopalnia')) return 'Cel: postaw kopalnię';
  if (!ma('chata')) return 'Cel: zbuduj chatę Domowika';
  if (!ma('gaj')) return 'Cel: przyzwij Leszego, zbuduj gaj';
  if (!ma('mgla')) return 'Cel: postaw w lesie kryształ mgły';
  if (o.poz < MAX) return 'Cel: ulepsz ołtarz do poziomu ' + (o.poz + 1);
  return 'Ukrywaj las przed ludźmi';
}
let ostTekst = '';
function interfejs() {
  ZAS.forEach(z => $(z).textContent = Math.floor(S[z])); $('pasekPodejrzen').style.width = S.podejrzenie + '%';
  const n = jestNoc(), r = Math.max(0, Math.ceil((n ? DZIEN + NOC : DZIEN) - S.czas));
  $('poraNazwa').textContent = (n ? 'Noc ' : 'Dzień ') + S.doba; $('poraCzas').textContent = 'Pomiń ' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0');
  if ($('poraIkona').dataset.n != String(n)) { $('poraIkona').dataset.n = n; $('poraIkona').replaceChildren(ikona(n ? 'iMoon' : 'iSun')); }
  const c = cel(); if (c != ostTekst) $('cel').textContent = ostTekst = c;
  const u = $('ulepsz'); if (u && wybrany && wybrany.poz < MAX && (wybrany.typ == 'oltarz' || wybrany.poz < oltarz().poz)) { const ok = stac(kosztUlepszenia(wybrany)); if (u.disabled == ok) pokazPanel(wybrany); }
}

function rozmiar() { dpr = Math.min(3, devicePixelRatio || 1); cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); kam.z = Math.max(minZ(), kam.z); }
let ost = 0, licz = 0;
function petla(t) { const dt = Math.min(.1, (t - ost) / 1000 || 0); ost = t; krok(dt); rysuj(); if (++licz % 6 == 0) interfejs(); if (licz % 600 == 0) zapisz(); 0; }

async function start(d) {
  await Promise.race([document.fonts.load('12px Piksel', 'Aą'), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
  await new Promise(r => setTimeout(r, 30));
  Object.values(SPR).forEach(upiecz); zrobMgly(); S.ziarno = window.ZIAR; zrobSwiat(S.ziarno);
  dzien = jestNoc() ? 0 : 1; rozmiar(); kam.z = Math.max(minZ(), Math.round((innerWidth < 620 ? 1.35 : Math.min(2.4, innerWidth / 640)) * dpr)); [kam.x, kam.y] = srodek(oltarz());
  document.querySelectorAll('[data-ikona]').forEach(e => e.append(ikona(e.dataset.ikona)));
  addEventListener('resize', rozmiar); interfejs(); $('start').remove(); 0;
}
window.claude?.hot?.snapshot(() => S);
window.graTest = { set(o) { if ('T' in o) T = o.T; if ('dzien' in o) dzien = o.dzien; if ('ludzie' in o) ludzie = o.ludzie; if ('duch' in o) duch = o.duch; if ('stawiam' in o) stawiam = o.stawiam; }, srodek, cv, stan: () => S, swiat: zrobSwiat, mozna: moznaPostawic, info: () => [KRAINY[KRAINA], jeziora.length, drzewa.length], krok, rysuj, ludzie: () => ludzie, kam, naEkran: (i, j) => { const [x, y] = izo(i, j); return [((x - kam.x) * kam.z + cv.width / 2) / dpr, ((y - kam.y) * kam.z + cv.height / 2) / dpr]; } };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
