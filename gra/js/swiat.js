const HW = 18, HH = 9, SRODEK = 22, POLANA = 14;
const SW = 1600, SH = 900, OX0 = SW / 2, OY0 = SH / 2 - SRODEK * 2 * HH;
const izo = (i, j) => [OX0 + (i - j) * HW, OY0 + (i + j) * HH];
const odIzo = (x, y) => { const a = (x - OX0) / HW, b = (y - OY0) / HH; return [(a + b) / 2, (b - a) / 2]; };
let ZIARNO = 1, KRAINA = 0, jeziora = [];
const KRAINY = ['Jodłowy bór', 'Martwy las', 'Grzybowa kotlina', 'Kraina jezior'];
const los = (q, n) => hs(q, n, ZIARNO);
const szum = (x, y, n) => vn(x + ZIARNO % 991, y + ZIARNO % 787, n);
const odSrodka = (i, j) => Math.hypot(i - SRODEK, j - SRODEK) + (szum(i / 8, j / 8, 76) - .5) * 9 + (szum(i / 2.6, j / 2.6, 77) - .5) * 3;
const woda = (i, j) => { let m = 9; for (const o of jeziora) m = Math.min(m, Math.hypot(i - o.i, j - o.j) / o.r + (szum(i / 1.8, j / 1.8, 78) - .5) * .5); return m; };
const naDzien = c => { const m = (c[0] + c[1] + c[2]) / 3; return [(c[0] * .8 + m * .2) * 1.55 + 30, (c[1] * .8 + m * .2) * 1.6 + 37, (c[2] * .8 + m * .2) * 1.45 + 33]; };

function plotno(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

function upiecz(s) {
  const noc = plotno(s.w, s.h), dzien = plotno(s.w, s.h);
  const a = new ImageData(s.w, s.h), b = new ImageData(s.w, s.h);
  for (let i = 0; i < s.w * s.h; i++) {
    if (!s.al[i]) continue;
    const c = [s.buf[i * 3], s.buf[i * 3 + 1], s.buf[i * 3 + 2]];
    a.data.set([c[0], c[1], c[2], 255], i * 4);
    const d = s.em[i] ? c : naDzien(c);
    b.data.set([d[0], d[1], d[2], 255], i * 4);
  }
  noc.getContext('2d').putImageData(a, 0, 0);
  dzien.getContext('2d').putImageData(b, 0, 0);
  s.noc = noc; s.dzien = dzien;
}

const blaski = {};
function blask(r, c) {
  const k = r + '|' + c;
  if (blaski[k]) return blaski[k];
  const R = Math.ceil(r), p = plotno(R * 2, R * 2), im = new ImageData(R * 2, R * 2);
  for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) {
    const d = Math.hypot(x - R, y - R) / R;
    if (d >= 1) continue;
    im.data.set([c[0], c[1], c[2], Math.floor((1 - d) ** 2 * 8 + by(x, y)) / 8 * 255], (y * R * 2 + x) * 4);
  }
  p.getContext('2d').putImageData(im, 0, 0);
  return blaski[k] = p;
}

const mgly = [];
function zrobMgly() {
  const noc = [[24, 50, 64], [39, 80, 90], [60, 104, 108]], dz = [[134, 150, 143], [163, 177, 167], [190, 201, 189]];
  for (let k = 0; k < 5; k++) {
    const w = 170, h = 66, A = plotno(w, h), B = plotno(w, h), a = new ImageData(w, h), b = new ImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const e = 1 - Math.hypot((x - w / 2) / (w / 2), (y - h / 2) / (h / 2));
      if (e <= 0) continue;
      const n = vn(x / 24, y / 9, k * 7 + 2) * .65 + vn(x / 10, y / 4, k * 7 + 3) * .35;
      const g = Math.min(1, e * 1.7) * Math.max(0, n * 1.9 - .42);
      const al = Math.floor(Math.min(.9, g) * 6 + by(x, y)) / 6;
      if (al <= 0) continue;
      const t = Math.min(2, Math.floor(n * 2.6 + by(x, y) * .7));
      a.data.set([...noc[t], al * 255], (y * w + x) * 4);
      b.data.set([...dz[t], al * 255], (y * w + x) * 4);
    }
    A.getContext('2d').putImageData(a, 0, 0); B.getContext('2d').putImageData(b, 0, 0);
    mgly.push({ noc: A, dzien: B, w, h });
  }
}

const ziemia = {};
function zrobZiemie() {
  const st = [W, H, buf, em, al, CW, CH];
  W = SW; H = SH; CW = W; CH = H; OX = OY = 0;
  buf = new Float32Array(W * H * 3); em = new Uint8Array(W * H); al = new Uint8Array(W * H).fill(1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const [i, j] = odIzo(x, y), d = odSrodka(i, j) - POLANA, jz = woda(i, j), n = szum(x / 11, y / 6, 3) - .5;
    const wn = d < 0 ? 1 : Math.max(0, 1 - d / 2.4);
    const lata = szum(x / 34, y / 17, 12);
    let r = 'grass', v = .22 + wn * .19 + n * .3 + (hs(x, y) - .5) * .13;
    if (lata > .7) { r = 'moss'; v = .2 + wn * .1 + n * .3 + (hs(x, y) - .5) * .16; }
    if (lata < .16 && d < 0) { r = 'dirt'; v = .36 + n * .34 + (hs(x >> 1, y) - .5) * .2; }
    if (jz < 1.14) { r = 'dirt'; v = .3 + n * .3 + (hs(x, y) - .5) * .16; }
    if (jz < 1) { r = 'sky'; v = .72 - Math.min(.3, (1 - jz) * .7) + (vn(x / 13, y / 1.6, 9) > .74 ? .16 : 0); }
    set(x, y, ink(r, v, x, y));
  }
  for (let q = 0; q < 3600; q++) {
    const x = hs(q, 1) * W, y = hs(q, 2) * H, [i, j] = odIzo(x, y), d = odSrodka(i, j) - POLANA, c = (d < 0 ? 3 : 1) + (hs(q, 3) > .6 ? 1 : 0);
    if (woda(i, j) < 1.05) continue;
    ln(x, y, x + 1, y - 2 - hs(q, 4) * 2, 'grass', c); px(x + 2, y - 1, 'grass', c);
  }
  for (let q = 0; q < 150; q++) {
    const x = hs(q, 11) * W, y = hs(q, 12) * H;
    if (odSrodka(...odIzo(x, y)) < POLANA && woda(...odIzo(x, y)) > 1.1) px(x, y, ['bone', 'mag', 'red'][q % 3], q % 3 == 1 ? 3 : 4);
  }
  const s = { w: W, h: H, buf, em, al }; upiecz(s); ziemia.noc = s.noc; ziemia.dzien = s.dzien;
  [W, H, buf, em, al, CW, CH] = st;
}

const drzewa = [], klebyMgly = [], ozdoby = [];
function zrobLas() {
  const siatka = new Map(), kl = (x, y) => (x / 26 | 0) + ',' + (y / 15 | 0);
  for (let q = 0; q < 9000 && drzewa.length < 760; q++) {
    const x = los(q, 21) * SW, y = los(q, 22) * (SH + 40), [i, j] = odIzo(x, y), d = odSrodka(i, j);
    if (d < POLANA + .7 || woda(i, j) < 1.2) continue;
    if (d < 21 && los(q, 28) > .62) continue;
    const gx = x / 26 | 0, gy = y / 15 | 0; let wolne = true;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const o of siatka.get((gx + a) + ',' + (gy + b)) || []) if (Math.hypot(o.x - x, (o.y - y) * 1.8) < 17) wolne = false;
    if (!wolne) continue;
    const o = { x, y, i, j, n: los(q, 23) < [.06, .5, .08, .12][KRAINA] ? 'dead' : 'fir' + (los(q, 24) * 4 | 0), f: los(q, 25) > .5 };
    drzewa.push(o); const k = kl(x, y); siatka.has(k) ? siatka.get(k).push(o) : siatka.set(k, [o]);
  }
  for (let q = 0; q < 430; q++) {
    const x = los(q, 31) * SW, y = los(q, 32) * SH, d = odSrodka(...odIzo(x, y));
    if (d < POLANA + .4) continue;
    klebyMgly.push({ x, y, k: q % 5, f: los(q, 33) * 6.28, s: 8 + los(q, 34) * 18, g: Math.min(1, (d - POLANA + 1) / 5) * (.6 + los(q, 35) * .4) });
  }
  const ile = KRAINA == 2 ? 34 : 12;
  for (let q = 0, m = 0; q < 400 && m < ile; q++) {
    const i = SRODEK + (los(q, 51) - .5) * 30, j = SRODEK + (los(q, 52) - .5) * 30;
    if (odSrodka(i, j) > POLANA - .5 || Math.hypot(i - SRODEK, j - SRODEK) < 5 || woda(i, j) < 1.2) continue;
    const [x, y] = izo(i, j); ozdoby.push({ n: los(q, 53) < (KRAINA == 2 ? .12 : .5) ? 'stone' : 'mushrooms', x, y, i, j }); m++;
  }
}

function zrobSwiat(ziarno) {
  ZIARNO = ziarno; KRAINA = Math.floor(los(1, 90) * 4); jeziora = []; drzewa.length = klebyMgly.length = ozdoby.length = 0;
  const ile = KRAINA == 3 ? 4 : Math.floor(los(2, 90) * 3);
  for (let q = 0; q < 60 && jeziora.length < ile; q++) {
    const a = los(q, 91) * 6.283, o = 11 + los(q, 92) * 8, r = 2 + los(q, 93) * 2.2, i = SRODEK + Math.cos(a) * o, j = SRODEK + Math.sin(a) * o;
    if (o - r > 7 && !jeziora.some(p => Math.hypot(p.i - i, p.j - j) < p.r + r + 4)) jeziora.push({ i, j, r });
  }
  zrobZiemie(); zrobLas();
}
