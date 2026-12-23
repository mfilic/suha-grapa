// Slika: tla, stavbe, ljudje, živali, vreme, noč in oblački. Vse je narisano s kodo.

const S2 = 2; // gostota sličic
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const temno = (c, t = .3) => mix(c, '#2a1024', t), svetlo = (c, t = .3) => mix(c, '#fff4d8', t);
const seme = n => { let s = (n * 9301 + 49297) % 233280 || 1; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const platno = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const poli = (c, f, ...p) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
const prav = (c, f, x, y, w, h) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const krog = (c, f, x, y, r, r2 = r) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, r2, 0, 0, 7); c.fill(); };
const crta = (c, f, w, ...p) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
const NAPIS = "Sancreek, 'Rockwell', serif", TELO = "'Zilla Slab', 'Rockwell', Georgia, serif";

// ---------- stavbe ----------
function deske(c, x, y, w, h, k, col) { c.strokeStyle = col; c.lineWidth = .7; c.globalAlpha = .45; c.beginPath(); for (let i = y + k; i < y + h - 1; i += k) { c.moveTo(x, i); c.lineTo(x + w, i); } c.stroke(); c.globalAlpha = 1; }
function okno(c, L, x, y, w, h, rob) {
  prav(c, rob, x - 2, y - 2, w + 4, h + 4); prav(c, '#2d4a55', x, y, w, h); poli(c, '#5f8f98', x, y, x + w * .6, y, x, y + h * .7);
  prav(c, rob, x + w / 2 - .6, y, 1.2, h); prav(c, rob, x, y + h / 2 - .6, w, 1.2); prav(c, temno(rob, .35), x - 3, y + h + 1.5, w + 6, 2); L.push([x, y, w, h]);
}
function vrata(c, x, y, w, h, col, rob) { prav(c, rob, x - 2, y - 2, w + 4, h + 2); prav(c, temno(col, .35), x, y, w, h); prav(c, temno(col, .52), x + 2.5, y + 3, w - 5, h * .38); prav(c, temno(col, .52), x + 2.5, y + h * .5, w - 5, h * .4); krog(c, '#f1c75a', x + w - 3.5, y + h * .55, 1.2); }
function napis(c, t, x, y, w, h, bg, fg) {
  prav(c, temno(bg, .4), x - 1.5, y - 1.5, w + 3, h + 4); prav(c, bg, x, y, w, h); c.strokeStyle = fg; c.globalAlpha = .5; c.lineWidth = .8; c.strokeRect(x + 2, y + 2, w - 4, h - 4); c.globalAlpha = 1;
  let f = h * .84; c.font = `${f}px ${NAPIS}`; const m = c.measureText(t).width; if (m > w - 10) { f *= (w - 10) / m; c.font = `${f}px ${NAPIS}`; }
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x + w / 2, y + h / 2 + f * .06);
}
function risiStavbo(c, b, niv, sm, L) {
  const D = STAVBE[b], r = seme(sm * 7 + 3), les = '#a8764a', k = niv === 1 ? .86 : niv === 2 ? 1 : 1.12, w = D.w, W = w / 2, dx = 22, dy = -13;
  let H = D.h * k, col = niv === 1 ? mix(D.barva, les, .6) : D.barva, rob = niv === 1 ? mix(D.rob, '#c89a66', .55) : D.rob;
  if (b === 'hisa' && niv > 1) col = ['#e0a35a','#5d9a96','#c4533a','#e8dcc0','#7f9a66','#d98a78'][Math.floor(r() * 6)];
  const tem = temno(col, .42), sl = D.slog;
  // senca na tleh
  c.globalAlpha = .26; poli(c, '#6b2a18', -W, 3, W, 3, W + 62, -20, W + 40, -34, -W + 20, -34); c.globalAlpha = 1;
  const stran = hs => { poli(c, tem, W, 0, W + dx, dy, W + dx, dy - hs, W, -hs); c.globalAlpha = .4; for (let i = 7; i < hs; i += 7) crta(c, '#1c0a14', .7, W, -i, W + dx, dy - i); c.globalAlpha = 1; };
  const pod = (o = 10) => { poli(c, '#8a5a36', -W - 6, -2, W + 6, -2, W + 12, o, -W - 12, o); for (let x = -W - 4; x < W + 6; x += 9) crta(c, '#5f3a22', .6, x, -2, x * 1.05, o); prav(c, '#5a3520', -W - 12, o, w + 24, 3.5); };
  const nadstresek = (y, col2, o = 15) => { c.globalAlpha = .34; prav(c, '#2a1024', -W, -y + 8, w, 15); c.globalAlpha = 1;
    for (const x of [-W - 7, -W / 3 - 2, W / 3 - 1, W + 4]) { prav(c, temno(rob, .18), x, -y + o - 2, 3.6, y - o + 8); prav(c, svetlo(rob, .4), x, -y + o - 2, 1.2, y - o + 8); }
    poli(c, col2, -W - 3, -y - 4, W + 3, -y - 4, W + 11, -y + o, -W - 11, -y + o); c.globalAlpha = .3; for (let x = -W; x < W; x += 8) crta(c, '#2a1024', .7, x, -y - 4, x * 1.12, -y + o); c.globalAlpha = 1; prav(c, temno(col2, .3), -W - 11, -y + o, w + 22, 3); };
  const zid = (h, st = 7) => { prav(c, col, -W, -h, w, h); deske(c, -W, -h, w, h, st, temno(col, .5)); prav(c, svetlo(col, .35), -W, -h, 2.5, h); prav(c, temno(col, .25), W - 4, -h, 4, h); };
  const sleme = (h, H, col2, o = 9) => { // zatrep in streha
    poli(c, temno(col2, .3), 0, -H, dx, -H + dy, W + o + dx, -h + dy + 5, W + o, -h + 5);
    c.globalAlpha = .28; for (let i = 1; i < 6; i++) { const t = i / 6; crta(c, '#1c0a14', .8, (W + o) * t, -H + (H - h + 5) * t, (W + o) * t + dx, -H + (H - h + 5) * t + dy); } c.globalAlpha = 1;
    poli(c, col, -W, -h, 0, -H + 4, W, -h); crta(c, col2, 6, -W - o, -h + 5, 0, -H, W + o, -h + 5); crta(c, svetlo(col2, .35), 1.6, -W - o, -h + 2.6, 0, -H - 2.4); };
  const strehaB = ['#7a3a2a','#5b4a48','#8a5a32'][Math.floor(r() * 3)];

  if (sl === 'fronta') {
    const hs = H * .7, a = D.dve ? 60 : 54 * Math.min(1, k + .06);
    stran(hs); poli(c, '#5b3b30', W, -hs, W + dx, -hs + dy, -W + dx, -hs + dy, -W, -hs); zid(H);
    if (D.dve || niv === 3) { const q = w * .27; prav(c, col, -q, -H - 15, q * 2, 16); deske(c, -q, -H - 15, q * 2, 16, 7, temno(col, .5)); prav(c, rob, -q - 4, -H - 20, q * 2 + 8, 6); prav(c, temno(rob, .3), -q - 4, -H - 14, q * 2 + 8, 1.8); if (niv === 3) { krog(c, '#f1c75a', 0, -H - 7, 4.5); krog(c, '#fff0b8', -1, -H - 8, 2); } }
    prav(c, rob, -W - 5, -H - 5, w + 10, 7.5); prav(c, temno(rob, .32), -W - 5, -H + 2.5, w + 10, 2); for (let x = -W + 3; x < W - 4; x += 13) prav(c, temno(rob, .15), x, -H + 4, 4, 6);
    if (D.dve) for (const x of [-W + 16, -9, W - 34]) okno(c, L, x, -a - 42, 18, 24, rob);
    if (D.napis) napis(c, D.napis, -w * .42, D.dve ? -H + 12 : -a - 30, w * .84, D.dve ? 23 : 20, niv > 1 ? temno(col, .55) : '#5a3520', niv > 1 ? rob : '#f0d9a0');
    if (b === 'kovacija') { prav(c, '#1f1216', -34, -42, 46, 42); krog(c, '#ff8a2a', -10, -10, 11, 7); krog(c, '#ffd36a', -10, -9, 6, 4); L.push([-32, -36, 42, 34]); prav(c, '#3b3438', 24, -13, 20, 5); prav(c, '#3b3438', 30, -8, 8, 9); }
    else if (b === 'saloon') { okno(c, L, -W + 12, -40, 24, 26, rob); okno(c, L, W - 36, -40, 24, 26, rob); prav(c, '#2a1218', -15, -45, 30, 45); prav(c, '#8c4a26', -15, -34, 14.4, 22); prav(c, '#8c4a26', .6, -34, 14.4, 22); for (let y = -31; y < -14; y += 4) { crta(c, '#5a2a14', 1, -13, y, -2, y); crta(c, '#5a2a14', 1, 2, y, 13, y); } L.push([-13, -44, 26, 9]); }
    else { okno(c, L, -W + 11, -39, w * .21, 25, rob); okno(c, L, W - 11 - w * .21, -39, w * .21, 25, rob); vrata(c, -10, -38, 20, 38, col, rob); }
    nadstresek(a, niv === 1 ? '#94643c' : temno(D.rob === '#3b2a1c' ? D.barva : D.barva, .22), 14); pod();
    if (b === 'brivnica') for (let i = 0; i < 7; i++) poli(c, ['#c8321f','#fff','#2e6f8e'][i % 3], W + 2, -40 + i * 5, W + 9, -43 + i * 5, W + 9, -38 + i * 5, W + 2, -35 + i * 5);
    if (b === 'posta') { prav(c, '#5a3520', W + 14, -H - 24, 4, H + 20); prav(c, '#5a3520', W + 4, -H - 18, 24, 3); for (const x of [6, 15, 24]) krog(c, '#dff0ee', W + x, -H - 20, 2); }
    if (b === 'pekarna') { prav(c, '#8a4434', -W + 8, -H - 26, 13, 22); prav(c, '#a85a44', -W + 6, -H - 29, 17, 5); }
    if (b === 'zdravnik') { krog(c, '#fff', 0, -H - 9, 12); prav(c, '#c33a2a', -2.5, -H - 17, 5, 16); prav(c, '#c33a2a', -8, -H - 11.5, 16, 5); }
    if (b === 'serif') { c.fillStyle = '#f1c75a'; c.beginPath(); for (let i = 0; i < 10; i++) { const q = i * Math.PI / 5 - Math.PI / 2, R = i % 2 ? 6 : 14; c.lineTo(Math.cos(q) * R, -H - 8 + Math.sin(q) * R); } c.fill(); }
    if (b === 'trgovina') { krog(c, '#7a4a28', W - 6, 0, 8, 3); prav(c, '#8d5a34', W - 14, -16, 16, 16); crta(c, '#4a2a1a', 1.5, W - 14, -11, W + 2, -11); crta(c, '#4a2a1a', 1.5, W - 14, -4, W + 2, -4); prav(c, '#b98a5a', -W - 3, -12, 17, 13); crta(c, '#6d4526', 1.2, -W - 3, -12, -W + 14, 1); }
  } else if (sl === 'hisa' || sl === 'sola') {
    const h = H * .66; stran(h); zid(h); sleme(h, H * 1.32, niv > 1 ? strehaB : '#8a5e3a');
    prav(c, '#8a4434', W * .45, -H * 1.36, 10, 24); prav(c, '#a85a44', W * .45 - 1.5, -H * 1.36 - 3, 13, 4);
    okno(c, L, -W + 12, -h + 12, 18, 18, rob); okno(c, L, W - 30, -h + 12, 18, 18, rob); vrata(c, -9, -34, 18, 34, niv > 1 ? '#7a3a2a' : col, rob); krog(c, rob, 0, -H * .92, 6.5); krog(c, '#2d4a55', 0, -H * .92, 4.6); L.push([-4, -H * .92 - 4, 8, 8]);
    if (niv > 1) nadstresek(42, strehaB, 9); pod(6);
    if (niv > 2) for (const x of [-W + 9, W - 33]) { prav(c, '#7a4a28', x, -h + 33, 24, 5); for (let i = 0; i < 5; i++) krog(c, ['#e2504a','#f1c75a','#fff'][i % 3], x + 3 + i * 4.5, -h + 32, 2.6); }
    if (sl === 'sola') { prav(c, rob, -11, -H * 1.32 - 22, 22, 24); prav(c, '#3a1a1c', -7, -H * 1.32 - 18, 14, 14); krog(c, '#f1c75a', 0, -H * 1.32 - 11, 4.5); poli(c, strehaB, -15, -H * 1.32 - 21, 0, -H * 1.32 - 38, 15, -H * 1.32 - 21); napis(c, 'ŠOLA', -26, -h - 6, 52, 15, '#2f4a3c', '#fff0cf'); }
  } else if (sl === 'cerkev') {
    const h = H * .62, st = '#4d6a72'; stran(h); zid(h, 6); sleme(h, H * 1.18, st, 8);
    for (const x of [-W + 10, W - 24]) { okno(c, L, x, -h + 14, 13, 26, rob); krog(c, rob, x + 6.5, -h + 13, 8); krog(c, '#d9843a', x + 6.5, -h + 13, 5.6); L.push([x + 2, -h + 9, 9, 6]); }
    prav(c, svetlo(col, .5), -19, -H * 1.42, 38, H * 1.42); deske(c, -19, -H * 1.42, 38, H * 1.42, 6, temno(col, .4)); prav(c, temno(col, .2), 13, -H * 1.42, 6, H * 1.42); prav(c, rob, -22, -H * 1.42 - 3, 44, 5);
    prav(c, '#3a2a34', -10, -H * 1.42 + 8, 20, 22); krog(c, '#f1c75a', 0, -H * 1.42 + 20, 6.5); prav(c, '#c9963a', -7.5, -H * 1.42 + 22, 15, 3);
    poli(c, st, -23, -H * 1.42 - 2, 0, -H * 1.42 - 52, 23, -H * 1.42 - 2); poli(c, temno(st, .3), 6, -H * 1.42 - 2, 0, -H * 1.42 - 52, 23, -H * 1.42 - 2);
    prav(c, '#fff4d8', -1.6, -H * 1.42 - 74, 3.2, 24); prav(c, '#fff4d8', -8, -H * 1.42 - 67, 16, 3.2); vrata(c, -11, -36, 22, 36, '#8a4a2e', rob); krog(c, rob, 0, -36, 13, 8); krog(c, '#d9843a', 0, -36, 10, 5.5); pod(7);
  } else if (sl === 'hlev') {
    const h = H * .5; stran(h); prav(c, col, -W, -h, w, h); const o = [-W, -h, -W * .72, -H * .82, 0, -H, W * .72, -H * .82, W, -h]; poli(c, col, ...o);
    c.save(); c.beginPath(); c.moveTo(-W, 0); for (let i = 0; i < 10; i += 2) c.lineTo(o[i], o[i + 1]); c.lineTo(W, 0); c.clip(); c.globalAlpha = .4; for (let x = -W; x < W; x += 8) crta(c, temno(col, .6), .8, x, 0, x, -H); c.globalAlpha = 1; c.restore();
    const st = '#5b4a48'; poli(c, temno(st, .15), 0, -H, dx, -H + dy, W * .72 + dx, -H * .82 + dy, W * .72, -H * .82); poli(c, temno(st, .35), W * .72, -H * .82, W * .72 + dx, -H * .82 + dy, W + 6 + dx, -h + dy + 3, W + 6, -h + 3);
    crta(c, st, 5, -W - 5, -h + 3, -W * .72, -H * .82, 0, -H - 1, W * .72, -H * .82, W + 5, -h + 3); crta(c, svetlo(st, .4), 1.4, -W - 5, -h, -W * .72, -H * .82 - 2.5, 0, -H - 3.4);
    prav(c, '#33191a', -30, -50, 60, 50); L.push([-28, -46, 56, 12]); for (const x of [-48, 30]) { prav(c, rob, x - 1, -51, 20, 52); prav(c, col, x + 1.5, -48, 15, 47); crta(c, rob, 2.4, x + 1.5, -48, x + 16.5, -1); crta(c, rob, 2.4, x + 16.5, -48, x + 1.5, -1); }
    prav(c, rob, -11, -H * .88, 22, 20); prav(c, '#33191a', -8, -H * .88 + 3, 16, 14); poli(c, '#e9c25a', -8, -H * .88 + 17, -3, -H * .88 + 8, 3, -H * .88 + 9, 8, -H * .88 + 17); napis(c, D.napis, -36, -h - 16, 72, 17, '#5a3520', '#f3e3c0');
    krog(c, '#e3b84f', W - 4, -5, 13, 9); krog(c, '#f3d27a', W - 7, -7, 7, 5);
  } else if (sl === 'lopa') {
    for (const x of [-W, -W / 3, W / 3, W - 5]) prav(c, '#6d4526', x, -H * .7, 5, H * .7); c.globalAlpha = .35; prav(c, '#2a1024', -W, -H * .7, w, 26); c.globalAlpha = 1;
    poli(c, niv > 1 ? '#8c4030' : '#94643c', -W - 10, -H * .62, W + 10, -H * .62, W + 28, -H, -W + 14, -H); c.globalAlpha = .35; for (let x = -W - 4; x < W + 8; x += 9) crta(c, '#2a1024', .8, x, -H * .62, x + 21, -H); c.globalAlpha = 1; prav(c, '#5a3520', -W - 10, -H * .62, w + 20, 3);
    prav(c, '#7d5532', -34, -16, 68, 6); prav(c, '#5a3520', -30, -10, 4, 12); prav(c, '#5a3520', 26, -10, 4, 12); krog(c, '#cfd6d4', 2, -18, 13); krog(c, '#8d9896', 2, -18, 3.5); prav(c, '#c9945a', -32, -21, 30, 6);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) { krog(c, '#8a5a34', W + 8 + i * 13 + j * 6.5, -5 - j * 10.5, 6.8); krog(c, '#e0b27a', W + 8 + i * 13 + j * 6.5, -5 - j * 10.5, 4.8); } napis(c, 'ŽAGA', -30, -H * .6 + 1, 60, 16, '#5a3520', '#f3e3c0');
  } else if (sl === 'kamen' || sl === 'mestna') {
    const hs = H * .8; stran(hs); prav(c, col, -W, -H, w, H); c.globalAlpha = .35; for (let y = 0, j = 0; y < H; y += 10, j++) { crta(c, temno(col, .55), .7, -W, -y, W, -y); for (let x = -W + (j % 2) * 12; x < W; x += 24) crta(c, temno(col, .55), .7, x, -y, x, -y - 10); } c.globalAlpha = 1; prav(c, svetlo(col, .5), -W, -H, 2.5, H);
    prav(c, rob, -W - 5, -H - 5, w + 10, 8); prav(c, temno(rob, .3), -W - 5, -H + 3, w + 10, 2); poli(c, rob, -W * .62, -H - 5, 0, -H - 27, W * .62, -H - 5); poli(c, temno(col, .12), -W * .46, -H - 7, 0, -H - 22, W * .46, -H - 7);
    if (sl === 'mestna') { const y = -H - 20; prav(c, col, -17, y - 46, 34, 50); prav(c, temno(col, .25), 10, y - 46, 7, 50); prav(c, rob, -20, y - 48, 40, 5); krog(c, '#fff8e6', 0, y - 26, 11); c.strokeStyle = '#5a2a1c'; c.lineWidth = 1.6; c.stroke(); crta(c, '#2a1024', 1.6, 0, y - 33, 0, y - 26, 5, y - 23); poli(c, rob, -21, y - 47, 0, y - 76, 21, y - 47); poli(c, temno(rob, .3), 5, y - 47, 0, y - 76, 21, y - 47); crta(c, '#5a3520', 2, 0, y - 74, 0, y - 102); poli(c, '#d8402a', 1, y - 101, 26, y - 96, 1, y - 87); L.push([-9, y - 35, 18, 18]); }
    napis(c, D.napis, -w * .44, -H + 11, w * .88, 21, temno(rob, .6), '#fff4d8'); for (const x of [-W + 14, W - 34]) okno(c, L, x, -H * .5, 20, H * .32, rob); vrata(c, -12, -44, 24, 44, '#7a3a2a', rob);
    for (const x of [-W + 3, -24, 16, W - 11]) { prav(c, rob, x, -H + 40, 8, H - 40); prav(c, svetlo(rob, .6), x, -H + 40, 2.4, H - 40); prav(c, temno(rob, .25), x + 6, -H + 40, 2, H - 40); prav(c, rob, x - 2, -H + 37, 12, 4); } poli(c, '#d2c4a4', -W, 0, W, 0, W + 10, 9, -W - 10, 9); prav(c, '#9d8f74', -W - 10, 9, w + 20, 3);
  } else if (sl === 'postaja') {
    stran(H * .62); zid(H * .66, 7); poli(c, D.rob, -W - 20, -H * .56, W + 20, -H * .56, W + 6, -H * 1.12, -W + 4, -H * 1.12); poli(c, temno(D.rob, .35), W + 20, -H * .56, W + 6, -H * 1.12, W + 26, -H * .72); c.globalAlpha = .3; for (let y = 0; y < 5; y++) crta(c, '#1c0a14', .8, -W - 18 + y * 4, -H * .56 - y * 9, W + 18 - y * 3, -H * .56 - y * 9); c.globalAlpha = 1; prav(c, '#5a1c16', -W - 20, -H * .56, w + 40, 3.5);
    for (const x of [-W + 12, -W + 42, W - 60, W - 30]) okno(c, L, x, -34, 18, 20, rob === D.rob ? '#fff0cf' : rob); vrata(c, -10, -36, 20, 36, '#4f7d78', '#fff0cf'); for (const x of [-W - 12, -W / 3, W / 3 - 3, W + 9]) prav(c, '#5a3520', x, -H * .54, 4, H * .54 + 8);
    prav(c, '#fff0cf', -15, -H * 1.12 - 25, 30, 30); krog(c, '#fff', 0, -H * 1.12 - 11, 10); c.strokeStyle = '#5a1c16'; c.lineWidth = 2; c.stroke(); crta(c, '#2a1024', 1.6, 0, -H * 1.12 - 18, 0, -H * 1.12 - 11, 6, -H * 1.12 - 9); poli(c, D.rob, -20, -H * 1.12 - 24, 0, -H * 1.12 - 38, 20, -H * 1.12 - 24); L.push([-8, -H * 1.12 - 19, 16, 16]);
    napis(c, 'SUHA GRAPA', -52, -H * .56 + 6, 104, 15, '#2a4a4a', '#fff0cf'); poli(c, '#8a5a36', -W - 40, 0, W + 40, 0, W + 48, 14, -W - 48, 14); prav(c, '#5a3520', -W - 48, 14, w + 96, 5);
  } else if (sl === 'rudnik') {
    c.fillStyle = '#b5532f'; c.beginPath(); c.moveTo(-W - 46, 2); c.bezierCurveTo(-W - 20, -70, -60, -118, -8, -122); c.bezierCurveTo(50, -124, W + 20, -70, W + 56, 2); c.fill(); c.fillStyle = '#8c3a26'; c.beginPath(); c.moveTo(20, 2); c.bezierCurveTo(40, -60, 40, -100, -8, -122); c.bezierCurveTo(50, -124, W + 20, -70, W + 56, 2); c.fill(); crta(c, '#d97a4a', 3, -W - 20, -34, -56, -88, -10, -114);
    prav(c, '#1c0e14', -26, -58, 52, 58); L.push([-24, -50, 48, 30]); prav(c, '#8a5a36', -33, -62, 9, 64); prav(c, '#8a5a36', 24, -62, 9, 64); prav(c, '#a87448', -40, -70, 80, 11); prav(c, '#5a3520', -40, -60, 80, 2); napis(c, 'RUDNIK', -30, -86, 60, 15, '#5a3520', '#f3e3c0'); crta(c, '#6a5a58', 2, -9, 0, -20, 26); crta(c, '#6a5a58', 2, 9, 0, 10, 26); poli(c, '#6b5f66', -22, 4, 14, 4, 10, 20, -18, 20); krog(c, '#e7b04a', -10, 3, 6, 4); krog(c, '#a89a92', 2, 3, 7, 5); krog(c, '#33262e', -12, 21, 4); krog(c, '#33262e', 6, 21, 4);
  } else if (sl === 'mlin') {
    poli(c, col, -W * .8, 0, -W * .48, -H, W * .48, -H, W * .8, 0); poli(c, temno(col, .28), W * .2, 0, W * .12, -H, W * .48, -H, W * .8, 0); c.globalAlpha = .3; for (let y = 9; y < H; y += 9) crta(c, temno(col, .6), .8, -W * (.8 - .32 * y / H), -y, W * (.8 - .32 * y / H), -y); c.globalAlpha = 1; poli(c, rob, -W * .6, -H, 0, -H - 34, W * .6, -H); poli(c, temno(rob, .3), W * .1, -H, 0, -H - 34, W * .6, -H); vrata(c, -9, -32, 18, 32, '#7a4a28', '#c9a877'); okno(c, L, -7, -H * .6, 14, 15, '#c9a877'); krog(c, '#e9d49a', W + 2, -5, 9, 7); krog(c, '#d9bf7a', W + 14, -4, 9, 7);
  } else if (sl === 'stolp') {
    for (const [x, q] of [[-26, -18], [22, 14]]) poli(c, '#6d4526', x, 0, x + 5, 0, q + 5, -H * .52, q, -H * .52); crta(c, '#6d4526', 3, -23, -8, 18, -H * .45); crta(c, '#6d4526', 3, 22, -8, -18, -H * .45); prav(c, '#5a3520', -32, -H * .54, 64, 6);
    prav(c, col, -28, -H * .92, 56, H * .39); prav(c, temno(col, .3), 12, -H * .92, 16, H * .39); prav(c, svetlo(col, .3), -28, -H * .92, 4, H * .39); c.globalAlpha = .4; for (let x = -24; x < 28; x += 8) crta(c, '#2a1024', .8, x, -H * .92, x, -H * .53); c.globalAlpha = 1; for (const y of [.62, .74, .86]) prav(c, '#4a4448', -29, -H * y, 58, 2.4); poli(c, rob, -34, -H * .92, 0, -H * 1.14, 34, -H * .92); poli(c, temno(rob, .3), 8, -H * .92, 0, -H * 1.14, 34, -H * .92); prav(c, '#4f8f92', 30, -H * .6, 20, 4); prav(c, '#4f8f92', 46, -H * .6, 4, 18);
  } else if (sl === 'paviljon') {
    krog(c, '#8a5a36', 0, 0, W + 4, 15); prav(c, '#8a5a36', -W - 4, -9, w + 8, 9); krog(c, '#c9945a', 0, -9, W + 4, 15); for (const x of [-W + 4, -W * .45, W * .4, W - 8]) prav(c, x === -W * .45 || x === W * .4 ? temno(D.barva, .15) : D.barva, x, -62, 4.5, 56); poli(c, rob, -W - 9, -58, -W * .3, -82, W * .3, -82, W + 9, -58, W * .5, -52, -W * .5, -52); poli(c, temno(rob, .3), W * .1, -82, W * .3, -82, W + 9, -58, W * .5, -52); poli(c, rob, -10, -82, 0, -100, 10, -82); prav(c, '#fff4d8', -W - 4, -55, w + 8, 3); crta(c, '#fff4d8', 2, -W + 4, -24, -W * .45, -20); crta(c, '#fff4d8', 2, W * .4, -20, W - 6, -24); L.push([-W + 8, -52, w - 18, 8]);
  } else if (sl === 'spomenik') {
    prav(c, rob, -28, -8, 56, 12); prav(c, svetlo(rob, .3), -20, -46, 40, 39); prav(c, temno(rob, .25), 12, -46, 8, 39); prav(c, rob, -24, -50, 48, 6); const s = '#5f8a80', q = temno(s, .3); prav(c, s, -7, -68, 6, 19); prav(c, q, 2, -68, 6, 19); prav(c, s, -9, -90, 18, 24); prav(c, q, 4, -90, 5, 24); krog(c, s, 0, -97, 6.5); krog(c, s, 0, -101, 13, 3); prav(c, s, -6, -108, 12, 8); crta(c, s, 5, 8, -86, 20, -100, 18, -112); prav(c, q, 11, -118, 15, 7); napis(c, '50', -12, -38, 24, 17, '#5a3520', '#f1c75a');
  }
}
const slicice = new Map();
function slicica(b, niv, sm, mod = 0) {
  const razl = STAN[b] || b === 'nakupovalni' ? sm % 12 : '', kljuc = b + niv + '_' + mod + '_' + razl; let s = slicice.get(kljuc); if (s) return s;
  const D = STAVBE[b], ox = D.w / 2 + 64, oy = visinaStavbe(b, niv, mod), w = D.w + 172, h = oy + 32, cv = platno(w * S2, h * S2), c = cv.getContext('2d'), L = [];
  c.scale(S2, S2); c.translate(ox, oy); c.lineJoin = 'round'; if (D.slog !== 'nic') { if (NOVE[b]) risiNovo(c, b, niv, razl || 0, L); else if (mod && PRENOVA.has(b)) risiModerno(c, b, niv, mod, razl || 0, L); else risiStavbo(c, b, niv, b === 'hisa' ? sm % 12 : 1, L); }
  const nc = platno(w, h), n = nc.getContext('2d'); n.translate(ox, oy); const barva = l => typeof l[4] === 'string' && l[4][0] === '#' ? l[4] : null;
  for (const l of L) { const [x, y, a, z] = l, k = barva(l), [r1, g1, b1] = k ? hex(k) : [255, 196, 92], rr = Math.min(k ? 60 : 46, Math.max(a, z) * (k ? .9 : 1.5) + 6), g = n.createRadialGradient(x + a / 2, y + z / 2, 1, x + a / 2, y + z / 2, rr); g.addColorStop(0, `rgba(${r1},${g1},${b1},${k ? .5 : L.length > 40 ? .22 : .6})`); g.addColorStop(1, `rgba(${r1},${g1},${b1},0)`); n.fillStyle = g; n.fillRect(x + a / 2 - rr, y + z / 2 - rr, rr * 2, rr * 2); }
  for (const l of L) { const k = barva(l); if (l[5]) { n.font = `700 ${l[6] * .82}px ${NOVA_PISAVA}`; n.textAlign = 'center'; n.textBaseline = 'middle'; n.fillStyle = svetlo(k, .55); n.fillText(l[5], l[0] + l[2] / 2, l[1] + l[3] / 2 + 1); } else { n.globalAlpha = k ? .45 : 1; prav(n, k || '#ffd98a', l[0], l[1], l[2], l[3]); n.globalAlpha = 1; } }
  s = { cv, nc, ox, oy, w, h }; slicice.set(kljuc, s); return s;
}

// ---------- narava in drobnarije ----------
const PROP = {
  bor: [60, 104, c => { prav(c, '#6d4526', -4, -18, 8, 20); for (let i = 0; i < 4; i++) { const y = -14 - i * 20, r = 27 - i * 5.5; poli(c, '#3f7a52', -r, y, 0, y - 34, r, y); poli(c, '#2b5a44', 3, y, 0, y - 34, r, y); poli(c, '#6fa35e', -r, y, 0, y - 34, -r + 8, y); } }],
  topol: [70, 100, c => { prav(c, '#7a5236', -4, -44, 8, 46); krog(c, '#4f8a4a', 6, -60, 27, 25); krog(c, '#6fa84e', -5, -66, 24, 22); krog(c, '#93c25e', -10, -74, 13, 10); }],
  kaktus: [44, 80, c => { const z = '#4c8f5c', t = '#2f6b4c', s = '#86bd70'; c.lineCap = 'round'; for (const [q, w, o] of [[t, 13, 1.5], [z, 11, -.4]]) { crta(c, q, w, o, 0, o, -62); crta(c, q, w * .72, -2 + o, -26, -15 + o, -28, -15 + o, -46); crta(c, q, w * .72, 2 + o, -34, 15 + o, -36, 15 + o, -54); } crta(c, s, 2, -3, -4, -3, -62); crta(c, s, 1.5, -17, -30, -17, -45); krog(c, '#f0668a', 0, -69, 4, 3); }],
  skala: [70, 44, c => { poli(c, '#b5532f', -28, 0, -24, -22, -6, -34, 14, -28, 28, 0); poli(c, '#8c3a26', 4, 0, 6, -30, 14, -28, 28, 0); poli(c, '#dd7f4c', -24, -22, -6, -34, 6, -30, -8, -20); }],
  grm: [40, 26, c => { for (const [x, y, r] of [[-8, -6, 9], [7, -6, 9], [0, -11, 9]]) krog(c, '#8a9a4a', x, y, r, r * .8); krog(c, '#b9c26a', -4, -13, 6, 4); }],
  sotor: [84, 66, c => { c.globalAlpha = .25; poli(c, '#6b2a18', -30, 3, 32, 3, 56, -12, 0, -12); c.globalAlpha = 1; poli(c, '#cbb48a', 0, -46, 16, -54, 46, -10, 32, 2); poli(c, '#f4e8c8', -32, 2, 0, -46, 32, 2); poli(c, '#dcc79c', 4, 2, 0, -46, 32, 2); poli(c, '#5a3520', -9, 2, 0, -32, 9, 2); crta(c, '#7a5236', 2, 0, -50, 0, -42); }],
  vodnjak: [70, 76, c => { krog(c, '#6b2a18', 6, 2, 34, 9); krog(c, '#a89a92', 0, -4, 27, 11); prav(c, '#a89a92', -27, -18, 54, 14); for (let i = 0; i < 7; i++) crta(c, '#7d7078', 1, -24 + i * 8, -18, -24 + i * 8, 2); krog(c, '#cfc4b8', 0, -18, 27, 10); krog(c, '#1f4a55', 0, -18, 20, 7); prav(c, '#7a5236', -25, -58, 5, 42); prav(c, '#7a5236', 20, -58, 5, 42); poli(c, '#a83a28', -36, -52, 0, -74, 36, -52); poli(c, '#7f2820', 4, -52, 0, -74, 36, -52); crta(c, '#5a3520', 1.5, 0, -56, 0, -32); prav(c, '#8a5a36', -5, -34, 10, 9); }],
  voz: [110, 62, c => { prav(c, '#8a5a36', -40, -28, 76, 14); prav(c, '#6d4526', -40, -16, 76, 3); c.fillStyle = '#f4e8c8'; c.beginPath(); c.moveTo(-40, -28); c.bezierCurveTo(-44, -64, 40, -64, 36, -28); c.fill(); c.fillStyle = '#d8c49c'; c.beginPath(); c.moveTo(10, -28); c.bezierCurveTo(14, -52, 34, -56, 36, -28); c.fill(); for (const x of [-26, 22]) { c.strokeStyle = '#5a3520'; c.lineWidth = 3; c.beginPath(); c.arc(x, -9, 11, 0, 7); c.stroke(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; crta(c, '#5a3520', 1.4, x - Math.cos(a) * 10, -9 - Math.sin(a) * 10, x + Math.cos(a) * 10, -9 + Math.sin(a) * 10); } } }],
  ograja: [64, 26, c => { for (const x of [-26, 24]) prav(c, '#7a5236', x, -20, 4, 22); prav(c, '#9a6a42', -28, -16, 60, 3.4); prav(c, '#9a6a42', -28, -8, 60, 3.4); }],
  svetilka: [24, 70, c => { prav(c, '#3a3440', -2, -56, 4, 58); prav(c, '#3a3440', -5, 0, 10, 3); poli(c, '#ffe2a0', -5, -58, 5, -58, 7, -68, -7, -68); poli(c, '#3a3440', -8, -67, 0, -75, 8, -67); }],
  svetilka2: [40, 92, c => { prav(c, '#5a5f66', -1.8, -82, 3.6, 84); prav(c, '#5a5f66', -4, 0, 8, 3); crta(c, '#5a5f66', 2.6, 0, -80, 13, -84); prav(c, '#3a3f46', 7, -86, 14, 4); prav(c, '#fff2c0', 8, -82, 12, 1.8); }],
  prikolica: [92, 50, c => { c.globalAlpha = .25; krog(c, '#5a2a18', 4, 2, 40, 6); c.globalAlpha = 1; krog(c, '#241c26', -8, -4, 6); krog(c, '#c9ccd0', -8, -4, 3); c.fillStyle = '#e9e4d6'; c.beginPath(); c.roundRect(-36, -40, 70, 34, 13); c.fill(); prav(c, '#3f8f8a', -36, -22, 70, 5); prav(c, '#2d4a55', -28, -35, 17, 11); prav(c, '#8fc0c8', -28, -35, 9, 11); prav(c, '#c8543a', 6, -34, 13, 27); prav(c, '#8fc0c8', 8.500, -31, 8, 8); crta(c, '#5a5f66', 2.4, 34, -9, 44, -5); }],
  konj: [70, 56, c => konj(c, '#8a4a2a', 0)], konj2: [70, 56, c => konj(c, '#4a3436', 0)], konj3: [70, 56, c => konj(c, '#d9b98a', 0)],
  ogenj: [40, 20, c => { for (const [x, y] of [[-10, 0], [-5, 4], [4, 4], [10, 1], [6, -4], [-6, -4]]) krog(c, '#8d8088', x, y, 4, 3); crta(c, '#5a3520', 4, -7, 2, 7, -3); crta(c, '#6d4526', 4, -6, -3, 7, 3); }],
};
function konj(c, k, f) { const t = temno(k, .35); c.globalAlpha = .25; krog(c, '#6b2a18', 2, 2, 22, 5); c.globalAlpha = 1; const n = Math.sin(f) * 4; crta(c, t, 4, 10, -16, 10 + n, 0); crta(c, t, 4, -12, -16, -12 - n, 0); crta(c, k, 4.4, 14, -16, 14 - n, 1); crta(c, k, 4.4, -16, -16, -16 + n, 1); krog(c, k, 0, -22, 19, 9.5); poli(c, k, 8, -26, 18, -44, 25, -42, 18, -18); krog(c, k, 26, -42, 8, 4.4); poli(c, t, 8, -28, 16, -47, 20, -46, 13, -28); poli(c, k, 19, -45, 20, -51, 23, -45); crta(c, t, 4, -18, -25, -24, -20, -24, -8); prav(c, '#a83a28', -6, -33, 13, 6); krog(c, '#1c0e14', 26, -43, 1.1); }
const propCache = {};
function prop(n) { if (propCache[n]) return propCache[n]; const [w, h, f] = PROP[n], cv = platno((w + 20) * S2, (h + 24) * S2), c = cv.getContext('2d'); c.scale(S2, S2); c.translate(w / 2 + 10, h + 12); f(c); return propCache[n] = { cv, ox: w / 2 + 10, oy: h + 12, w: w + 20, h: h + 24 }; }
const STALNO = [], JUG = [];
{ const r = seme(77), d = (n, x, y, s = 1) => STALNO.push({ n, x, y, s });
  for (let i = 0; i < 30; i++) d('bor', 30 + r() * 330, 372 + i * 21, .8 + r() * .45);
  for (let i = 0; i < 18; i++) d(['kaktus','skala','grm'][i % 3], 420 + r() * 1760, 338 + r() * 46, .7 + r() * .4);
  for (let i = 0; i < 26; i++) d(['kaktus','grm','skala','grm'][i % 4], 60 + r() * 2480, 1604 + r() * 34, .6 + r() * .45);
  for (let i = 0; i < 8; i++) d(['skala','grm','kaktus'][i % 3], 2240 + r() * 320, 340 + r() * 90, .8 + r() * .7);
  for (let x = 2244; x < 2580; x += 58) { d('ograja', x, 1122); d('ograja', x, 1562); } for (let x = 90; x < 380; x += 58) d('ograja', x, 1204);
  d('vodnjak', TRG.x, TRG.y + 18, 1.1); d('ogenj', 1384, 1212); d('ogenj', 2390, 742); d('voz', 1130, 1206, 1); d('voz', 2524, 886, .95); d('konj', 1040, 926); d('konj2', 900, 930); d('konj3', 1530, 930); d('konj', 1700, 1500, .95); }
{ const r = seme(41); for (let i = 0; i < 98; i++) if (Math.abs(1790 + i * 32 - 3025) > 100) JUG.push({ n: ['kaktus','grm','skala','grm'][i % 4], x: i % 2 ? 24 + r() * 60 : 2540 + r() * 50, y: 1790 + i * 32, s: .7 + r() * .5 }); }
const KRAVE = Array.from({ length: 11 }, (_, i) => ({ x: 2270 + (i * 71) % 270, y: 1160 + (i * 97) % 370, c: 0, sm: i % 2 ? 1 : -1, b: ['#f3ead8','#a8553a','#6d4038','#d9b98a'][i % 4] }));
function krava(c, k) { c.save(); c.translate(k.x, k.y); c.scale(k.sm, 1); c.globalAlpha = .22; krog(c, '#5a2a18', 2, 1, 19, 4); c.globalAlpha = 1; const t = temno(k.b, .35), n = k.hodi ? Math.sin(k.x * .5) * 3 : 0; for (const [x, s] of [[-12, 1], [-8, -1], [8, 1], [12, -1]]) crta(c, s > 0 ? k.b : t, 3.4, x, -9, x + n * s, 0); prav(c, k.b, -16, -22, 31, 14); krog(c, k.b, -14, -15, 5, 7); krog(c, t, -4, -17, 6, 4.5); const g = k.pase ? 9 : 0; krog(c, k.b, 20, -21 + g, 6, 5); krog(c, '#e8b0a0', 24.5, -19.5 + g, 2.6); crta(c, '#fff4d8', 1.8, 17, -25 + g, 14, -29 + g); crta(c, '#fff4d8', 1.8, 21, -26 + g, 24, -30 + g); crta(c, t, 1.6, -17, -20, -20, -8); c.restore(); }

let tla = null, tiri = null, podlaga = '#dc9b52';
function narediTla() {
  const e = E(); tlaE = tlaKljuc(); const y0 = SV.obzorje - 14, H = visinaSveta(), h = H - y0, k = Math.min(1, Math.sqrt(1.15e7 / (SV.w * h))), cv = platno(SV.w * k, h * k), c = cv.getContext('2d'), r = seme(5); c.scale(k, k); c.translate(0, -y0);
  const z = ['#e9b26a','#e6b670','#dcb873','#cfbf7c','#c2c784','#bccb8c','#b6c894','#b4c89c'][e], g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, mix('#f0c387', z, .4)); g.addColorStop(.3, z); g.addColorStop(1, mix('#dc9b52', z, e ? .55 : 0)); c.fillStyle = g; c.fillRect(0, y0, SV.w, h); podlaga = mix('#dc9b52', z, e ? .55 : 0);
  for (let i = 0; i < 90 + (e ? 50 : 0) + (H > 3200 ? 60 : 0); i++) { c.globalAlpha = .1; krog(c, i % 2 ? (e > 2 ? '#7fae5a' : '#c4713a') : '#ffe2a8', r() * SV.w, y0 + r() * h, 50 + r() * 170, 14 + r() * 44); }
  c.globalAlpha = .5; krog(c, e > 1 ? '#8fa85a' : '#a8905a', 190, 690, 240, 370); c.globalAlpha = .55; krog(c, '#b8a95c', 2420, 1330, 230, 290); c.globalAlpha = .35; krog(c, '#93a552', 2430, 1360, 170, 210); c.globalAlpha = 1;
  tlaDobe(c, r, e);
  if (e > 2 && G.stavbe.some(s => s.b === 'letalisce')) { prav(c, '#5b5964', 560, 2806, 1480, 46); for (let x = 600; x < 2000; x += 60) prav(c, '#f4efe4', x, 2827, 34, 4); prav(c, '#5b5964', 1280, 2700, 40, 110); }
  // polja
  for (const [x, y, w, k] of [[64, 1216, 306, 5], [64, 1400, 306, 5]]) { c.fillStyle = '#8c5230'; c.beginPath(); c.roundRect(x, y, w, k * 31, 8); c.fill(); for (let i = 0; i < k; i++) { prav(c, '#6d3c24', x + 6, y + 21 + i * 30, w - 12, 5); for (let q = x + 14; q < x + w - 8; q += 13) { const zz = y + 20 + i * 30; crta(c, y > 1300 ? '#e0b83f' : '#5f9a4a', 2.6, q, zz, q - 3, zz - 11); crta(c, y > 1300 ? '#f3d76a' : '#8cc05c', 2.2, q, zz, q + 4, zz - 13); } } }
  for (let i = 0; i < (e ? 860 : 620); i++) { const x = r() * SV.w, y = y0 + 20 + r() * (h - 30), ul = ULICE.some(u => Math.abs(u - y) < 40) && x > 300 && x < 2320 || e > 1 && x > 380 && x < 2240; if (i % 3 === 0 && !ul) { c.globalAlpha = .75; const q = e > 1 || x < 390 || x > 2215 ? '#8f9a48' : '#b98d42'; for (const d of [-3, 0, 3]) crta(c, q, 1.3, x + d * .4, y, x + d, y - 6 - r() * 3); } else { c.globalAlpha = .35; krog(c, i % 2 ? '#a85f34' : '#ffeabf', x, y, 1 + r() * 2, 1 + r()); } } c.globalAlpha = 1;
  tla = { cv, y0, k, h };
  const t = platno(SV.w, 44), q = t.getContext('2d'); prav(q, '#b98d62', 0, 8, SV.w, 28); for (let x = 4; x < SV.w; x += 17) prav(q, '#6d4526', x, 6, 8, 32); for (const y of [13, 29]) { prav(q, '#4a3a42', 0, y, SV.w, 3.4); prav(q, '#c9c4c4', 0, y, SV.w, 1.2); } tiri = t;
}

// ---------- nebo ----------
const NEBO = [[0, '#101a3e', '#2b3566'], [4.6, '#1b2450', '#4a3f70'], [5.8, '#4f6fa0', '#f7a868'], [7.5, '#4fb0c4', '#fbe0ae'], [12, '#2f9fbf', '#cfeadd'], [16.5, '#3a9db8', '#f6dfa6'], [18.6, '#6a5f96', '#ff9a56'], [19.8, '#3a3570', '#d8646a'], [21, '#161f49', '#3c3a70'], [24, '#101a3e', '#2b3566']];
const med2 = (T, u) => { let i = 1; while (T[i][0] < u) i++; const a = T[i - 1], b = T[i], t = (u - a[0]) / (b[0] - a[0]); return [mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
const nocnost = u => u < 4.4 || u > 21 ? 1 : u < 6.4 ? 1 - (u - 4.4) / 2 : u > 18.6 ? (u - 18.6) / 2.4 : 0;
const ZVEZDE = (() => { const r = seme(9); return Array.from({ length: 90 }, () => [r() * SV.w, r() * 210, .6 + r() * 1.3]); })();
const GORE = (() => { const r = seme(21), m = (n, y, h, s) => { const p = [0, 330]; let x = -40; while (x < SV.w) { const w = s * (.6 + r()), q = h * (.45 + r() * .55); p.push(x, y, x + w * .1, y - q * .55, x + w * .16, y - q, x + w * .62, y - q * (.94 + r() * .08), x + w * .7, y - q * .5, x + w * .9, y); x += w * (.9 + r() * .5); } p.push(SV.w, 330); return p; }; return [m(0, 262, 96, 270), m(1, 284, 124, 400), m(2, 304, 70, 330)]; })();
const OBLAKI = Array.from({ length: 7 }, (_, i) => ({ x: i * 390 + 60, y: 40 + (i * 53) % 110, s: .7 + (i * 37 % 10) / 14 }));
function risiNebo(c, u, n) {
  const [a, b] = med2(NEBO, u), g = c.createLinearGradient(0, 0, 0, 290); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-20, -400, SV.w + 40, 720); prav(c, a, -20, -400, SV.w + 40, 401);
  if (n > .3) { c.fillStyle = '#fff8e0'; for (const [x, y, r] of ZVEZDE) { c.globalAlpha = (n - .3) * (.5 + .5 * Math.sin(G.t / 9 + x)); c.fillRect(x, y, r * 1.6, r * 1.6); } c.globalAlpha = 1; }
  if (u > 5 && u < 20) { const t = (u - 5) / 15, x = 480 + t * 1640, y = 270 - Math.sin(t * Math.PI) * 225; krog(c, 'rgba(255,238,180,.28)', x, y, 58); krog(c, '#fff2c0', x, y, 32); } else { const t = ((u + 4) % 24) / 9, x = 600 + t * 1400, y = 220 - Math.sin(t * Math.PI) * 160; krog(c, '#f6efd8', x, y, 22); krog(c, a, x + 9, y - 4, 19); }
  c.globalAlpha = .75 - n * .55; for (const o of OBLAKI) { const x = (o.x + G.t * .25 * o.s) % (SV.w + 300) - 150; c.fillStyle = '#fff6e2'; c.beginPath(); c.ellipse(x, o.y, 74 * o.s, 11 * o.s, 0, 0, 7); c.ellipse(x + 26 * o.s, o.y - 10 * o.s, 38 * o.s, 14 * o.s, 0, 0, 7); c.ellipse(x - 24 * o.s, o.y - 7 * o.s, 30 * o.s, 10 * o.s, 0, 0, 7); c.fill(); } c.globalAlpha = 1;
  ['#d98f7a', '#c4603f', '#a8452f'].forEach((q, i) => { const k = mix(q, b, .42 - i * .2); poli(c, k, ...GORE[i]); if (i) { c.save(); c.beginPath(); for (let j = 0; j < GORE[i].length; j += 2) c.lineTo(GORE[i][j], GORE[i][j + 1]); c.clip(); c.globalAlpha = .22; for (const y of [196, 214, 226, 248, 262]) prav(c, i === 1 ? '#7a2f2c' : '#5f2226', 0, y + i * 14, SV.w, 5); c.globalAlpha = 1; c.restore(); } });
}

// ---------- ljudje ----------
const KOZA = ['#f0c39a','#e3ac80','#c98d62','#a56a45','#f3cfae'], LASJE = ['#3b2420','#6b3d22','#a8602c','#d9a04a','#1f181c','#8c4a2a'], SRAJCE = ['#c8432e','#2f8580','#e8b23c','#4f6fa0','#f0e4c8','#8f3f5c','#7f9a50','#d97a3c'], HLACE = ['#4a4a66','#6d4a34','#3b3a44','#7a5a3c'], KLOBUKI = ['#7a4a2a','#3b2a2a','#c9a06a','#e9dcc0','#5a3a34','#8c5a34'];
const VIDEZ = LJUDJE.map((z, i) => { const r = seme(i * 13 + 7), n = a => a[Math.floor(r() * a.length)], f = z[2] === 'f', st = z[3] > 57; return { koza: n(KOZA), lasje: st ? '#d8d2c8' : n(LASJE), srajca: SRAJCE[(i * 3 + (i >> 3)) % 8], hlace: n(HLACE), klobuk: n(KLOBUKI), pokr: f ? ['klobuk','avba','figa','kita','klobuk'][i % 5] : 'klobuk', krilo: f && i % 3 !== 0, telovnik: !f && i % 2 ? n(['#5a3a34','#3b3a44','#7a4a2a']) : null, brada: !f && ['brki', 0, 'brada', 'brki', 0][i % 5], ruta: n(SRAJCE) }; });
Object.assign(VIDEZ[6], { srajca: '#2e2a34', telovnik: null, brada: 0 }); Object.assign(VIDEZ[15], { brada: 'brki', lasje: '#1f181c' }); Object.assign(VIDEZ[13], { brada: 'brada' });
// Videz za vse: ustanovitelji iz seznama, prišleki in otroci pa po semenu (otroci podedujejo kožo in lase)
const videzi = {};
function videz(p) {
  if (p.id < VIDEZ.length) return VIDEZ[p.id]; const k = p.id + (p.otrok ? 'o' : ''); if (videzi[k]) return videzi[k];
  const r = seme(p.id * 13 + 7), n = a => a[Math.floor(r() * a.length)], f = p.spol === 'f', st = p.starsi && p.starsi.map(i => videz(G.vsi[i])), siv = '#d8d2c8';
  const v = { koza: st ? st[p.id % 2].koza : n(KOZA), lasje: st ? (st[(p.id >> 1) % 2].lasje === siv ? '#6b3d22' : st[(p.id >> 1) % 2].lasje) : n(LASJE), srajca: SRAJCE[(p.id * 3 + (p.id >> 3)) % 8], hlace: n(HLACE), klobuk: n(KLOBUKI), ruta: n(SRAJCE), telovnik: !f && !p.otrok && p.id % 2 ? '#5a3a34' : null, krilo: f && p.id % 3 !== 0, brada: !f && !p.otrok && ['brki', 0, 'brada', 0][p.id % 4], pokr: p.otrok ? (f ? 'kita' : 'gola') : f ? ['klobuk','avba','figa','kita'][p.id % 4] : 'klobuk' };
  return videzi[k] = v;
}
// V novih dobah obleka sledi času: manj klobukov, več gologlavih in pričesk
const videziE = {};
function videzZdaj(p) {
  const e = E(), v = videz(p); if (e < 2 || p.otrok) return v; const k = p.id + '_' + Math.min(e, 4); if (videziE[k]) return videziE[k]; const r = seme(p.id * 31 + e * 7), q = { ...v };
  if (r() < (e > 2 ? .84 : .5)) q.pokr = p.spol === 'f' ? nak(['kita', 'figa']) : 'gola'; if (q.pokr === 'avba') q.pokr = 'figa'; if (e > 2) { q.telovnik = null; if (r() < .6) q.krilo = false; if (r() < .5) q.brada = 0; }
  q.srajca = (e > 3 ? ['#f1f3ee','#3fa7a0','#ff8a5a','#5a78c8','#f0c84a','#8fb86a'] : SRAJCE)[Math.floor(r() * (e > 3 ? 6 : 8))]; if (e > 2) q.hlace = ['#3f5a86','#33323e','#5a5a66','#8a7a66'][Math.floor(r() * 4)]; return videziE[k] = q;
}
function glava(c, v, p) { // središče glave v (0,-31)
  if (v.pokr === 'kita') crta(c, v.lasje, 3.6, -4, -32, -7, -24, -6, -18); if (v.pokr === 'figa') krog(c, v.lasje, -5.5, -36, 3.6); if (p.spol === 'f' && v.pokr === 'klobuk') { krog(c, v.lasje, -3, -28, 5, 6); }
  krog(c, v.koza, 0, -31, 5.6, 6); c.fillStyle = v.lasje; c.beginPath(); c.arc(-.6, -32.4, 6, Math.PI * .85, Math.PI * 1.9); c.fill(); krog(c, '#2a1418', 2.7, -31.4, .85); poli(c, temno(v.koza, .18), 5, -31, 7, -29.4, 5, -29);
  if (v.brada === 'brada') { c.fillStyle = v.lasje; c.beginPath(); c.moveTo(-4, -29.5); c.quadraticCurveTo(1, -19, 5.6, -28.6); c.quadraticCurveTo(2, -27, -4, -29.5); c.fill(); } if (v.brada === 'brki') crta(c, v.lasje, 1.7, .8, -27.6, 3.4, -28.6, 6, -27.4);
  if (v.pokr === 'klobuk') { krog(c, temno(v.klobuk, .25), .5, -35, 11, 2.6); krog(c, v.klobuk, .5, -35.7, 11, 2.4); poli(c, v.klobuk, -5.6, -36, -4.4, -43, -.5, -41.6, 4, -43.2, 6, -36); poli(c, temno(v.klobuk, .3), 2.6, -36, 2.4, -42.4, 4, -43.2, 6, -36); prav(c, v.ruta, -5.6, -37.8, 11.6, 1.7); }
  if (v.pokr === 'avba') { c.fillStyle = '#fbf0d8'; c.beginPath(); c.arc(-1, -32.4, 7.4, Math.PI * .7, Math.PI * 1.95); c.fill(); crta(c, v.ruta, 1.4, -1, -39.6, 5.6, -35); }
}
function clovek(c, p, m = 1) {
  const v = videzZdaj(p), a = p.akt, stoji = !p.hodi, f = p.faza * 3.6, k = a && !p.pot.length && !p.govor ? a.k : '', t = G.t; c.save(); c.translate(p.x, p.y); c.scale(m, m);
  c.globalAlpha = .27; krog(c, '#5a2418', 4, 0, 11, 3.6); c.globalAlpha = 1; const sm = p.sm || 1; c.scale(sm, 1);
  let dy = 0; if (k === 'ples') dy = -Math.abs(Math.sin(t * .9 + p.id)) * 5; else if (p.hodi) dy = -Math.abs(Math.sin(f)) * 1.4; c.translate(0, dy); c.lineCap = 'round';
  const n = p.hodi ? Math.sin(f) * 5 : k === 'ples' ? Math.sin(t * .9 + p.id) * 4 : 1.6; const cv = '#4a2a20';
  if (v.krilo) { crta(c, cv, 3, -1.6, -5, -1.6 + n * .5, 0); crta(c, cv, 3, 1.6, -5, 1.6 - n * .5, 0); poli(c, v.srajca, -4.4, -17, 4.4, -17, 8.4 + n * .25, -2.4, -8.4 + n * .25, -2.4); poli(c, temno(v.srajca, .25), 1.6, -17, 4.4, -17, 8.4 + n * .25, -2.4, 3.6, -2.4); prav(c, svetlo(v.srajca, .55), -5.4, -15.6, 7, 11.4); }
  else { crta(c, temno(v.hlace, .25), 4, 1, -12, 1.4 - n, -2); crta(c, cv, 4, 1.4 - n, -2, 2.8 - n, -1); crta(c, v.hlace, 4.2, -1.2, -12, -1 + n, -2); crta(c, cv, 4.2, -1 + n, -2, .4 + n, -1); }
  const roka = (x1, y1, x2, y2, q) => { crta(c, q, 3.6, x1, y1, (x1 + x2) / 2 + 1, (y1 + y2) / 2 + 1, x2, y2); krog(c, v.koza, x2, y2, 1.9); };
  const zam = Math.sin(t * (k === 'gasi' ? 1 : .75) + p.id), w = a && a.w;
  roka(3, -23, p.hodi ? 3 + n * .7 : 5, p.hodi ? -14 : -13.5, temno(v.srajca, .28));
  c.fillStyle = v.srajca; c.beginPath(); c.roundRect(-5.2, -25.5, 10.4, 14, 3); c.fill(); prav(c, temno(v.srajca, .22), 2.6, -24.5, 2.6, 12.5); if (v.telovnik) { prav(c, v.telovnik, -5.2, -24.5, 3.8, 12.6); prav(c, temno(v.telovnik, .2), 2, -24.5, 3.2, 12.6); } if (!v.krilo) prav(c, '#3a2420', -5.2, -13, 10.4, 2);
  if (p.id === 6) prav(c, '#fff', -1, -26, 5, 2.2); else poli(c, v.ruta, -3, -26, 5, -26, 2, -21.5); if (p.delo === 'serif') krog(c, '#f1c75a', -1.6, -20.5, 2.1); if (['pek','tocaj','trgovec','hotelir'].includes(p.delo)) prav(c, '#fbf3e0', -4.4, -19, 8, v.krilo ? 14 : 8);
  glava(c, v, p);
  const orodje = (glavaO, kot) => { c.save(); c.translate(2, -20); c.rotate(kot); crta(c, v.srajca, 3.8, -3, -1, 6, 1); krog(c, v.koza, 7, 1, 2); crta(c, '#8a5a36', 2, 6, 5, 9, -13); if (glavaO === 'kladivo') prav(c, '#5f5a64', 4, -17, 10, 5); if (glavaO === 'sekira') poli(c, '#cfd6d4', 8, -16, 16, -18, 16, -9, 8, -11); if (glavaO === 'kramp') crta(c, '#6a646c', 2.6, 1, -10, 9, -15, 17, -11); if (glavaO === 'motika') prav(c, '#6a646c', 8, -15, 8, 3); c.restore(); };
  if (k === 'gradi' || (k === 'dela' && w === 'gradbenik') || (k === 'dela' && w === 'kovac')) orodje('kladivo', zam * .75 + .2);
  else if (k === 'dela' && w === 'drvar') orodje('sekira', zam * .9 + .2); else if (k === 'dela' && w === 'rudar') orodje('kramp', zam * .9 + .2); else if (k === 'dela' && ['kmet','kravar','mlinar'].includes(w)) orodje('motika', zam * .5 + .9);
  else if (a && a.k === 'gasi') { roka(-3, -23, 6, -17 + zam * 5, v.srajca); poli(c, '#8d9aa0', 3, -15 + zam * 5, 11, -15 + zam * 5, 10, -7 + zam * 5, 4, -7 + zam * 5); if (k === 'gasi' && zam > .3) for (let i = 0; i < 4; i++) krog(c, '#8fd0dc', 13 + i * 5, -20 - Math.sin(i / 3 * 3) * 9, 1.8); }
  else if (p.govor) { const g = Math.sin(performance.now() / 260 + p.id), govori = p.govori; roka(-3, -23, govori ? 7 + g * 2 : 2, govori ? -21 + g * 3 : -13, v.srajca); }
  else if (k === 'ples') roka(-3, -23, 6, -31 + zam * 4, v.srajca); else if (k === 'knjiznica' || k === 'sola') { roka(-3, -23, 6, -17, v.srajca); poli(c, '#fff4d8', 4, -20, 12, -22, 12, -15, 4, -13); }
  else roka(-3, -23, p.hodi ? -3 - n * .8 : -4, p.hodi ? -14 : -13, v.srajca);
  if (a && (a.k === 'odhod' || a.k === 'prihod') && !p.otrok) { prav(c, '#7a4a2a', -11, -13, 11, 9); prav(c, '#c9945a', -11, -10, 11, 1.4); crta(c, '#5a3520', 1.4, -8, -13, -7, -15.5, -4, -15.5, -3, -13); }
  c.restore();
}
function portret(p, s = 44) { const d = Math.min(3, devicePixelRatio || 1), cv = platno(s * d, s * d), c = cv.getContext('2d'), v = videzZdaj(p); c.scale(d, d); prav(c, ['#e9b26a','#5fb0ac','#d98a5c','#f0d08c'][p.id % 4], 0, 0, s, s); c.translate(s / 2 - 1, s * 1.72); c.scale(s / 27, s / 27); c.fillStyle = v.srajca; c.beginPath(); c.roundRect(-9, -25.5, 18, 20, 5); c.fill(); if (v.telovnik) { prav(c, v.telovnik, -9, -25, 6, 20); prav(c, temno(v.telovnik, .2), 4, -25, 5, 20); } poli(c, v.ruta, -4, -26, 6, -26, 1.5, -20); if (p.delo === 'serif') krog(c, '#f1c75a', -5, -20, 2); glava(c, v, p); cv.style.width = cv.style.height = s + 'px'; cv.setAttribute('aria-hidden', 'true'); return cv; }

// ---------- prizor ----------
const kam = { x: 1300, y: 760, z: .8, sledi: null };
let vw = 0, vh = 0, dpr = 1, spodaj = 0, izbran = null, izbS = null;
const vidna = () => vh - spodaj;
function omeji() { const HH = visinaSveta(), mz = Math.max(vw / SV.w, E() ? .16 : .26); kam.z = mej(kam.z, mz, 2.6); const hw = vw / 2 / kam.z, hh = vidna() / 2 / kam.z; kam.x = hw * 2 > SV.w ? SV.w / 2 : mej(kam.x, hw, SV.w - hw); kam.y = hh * 2 > HH + 60 ? HH / 2 : mej(kam.y, hh - 60, HH + 80 - hh); }
const vX = x => (x - kam.x) * kam.z + vw / 2, vY = y => (y - kam.y) * kam.z + vidna() / 2;
const izX = x => (x - vw / 2) / kam.z + kam.x, izY = y => (y - vidna() / 2) / kam.z + kam.y;

function risiGradbisce(c, s) {
  const D = STAVBE[s.b], W = D.w / 2, n = s.obn != null ? slicica(s.b, s.niv, s.id, s.obn) : slicica(s.b, s.niv + 1, s.id, s.mod), Hh = n.oy - 44, vis = Math.min(Hh * .82, NOVE[s.b] || s.mod || s.obn ? 999 : D.h * .85); if (D.slog === 'nic') return;
  if (s.niv) { const st = slicica(s.b, s.niv, s.id, s.mod); c.drawImage(st.cv, s.x - st.ox, s.y - st.oy, st.w, st.h); }
  else { c.save(); c.translate(s.x, s.y); poli(c, '#b98550', -W - 8, -26, W + 8, -26, W + 14, 8, -W - 14, 8); poli(c, '#8d5c36', -W - 14, 8, W + 14, 8, W + 14, 12, -W - 14, 12); c.globalAlpha = Math.min(1, .35 + s.p * 4); const h = vis * .94 * Math.min(1, .25 + s.p * 2.4); for (let i = 0; i <= 4; i++) { const x = -W + 4 + i * (D.w - 8) / 4; prav(c, '#c9945a', x - 2.5, -h, 5, h); prav(c, '#8d5c36', x + 1.4, -h, 1.4, h); } for (let y = 26; y < h; y += 30) prav(c, '#b27f49', -W, -y, D.w, 4); if (h > 40) crta(c, '#a87442', 3, -W + 4, 0, W - 4, -h); c.globalAlpha = 1; c.restore(); }
  const v = Hh * mej((s.p - .12) / .88, 0, 1) * .8 + (s.p > .12 ? 26 : 0); if (s.p > .12) { c.save(); c.beginPath(); c.rect(s.x - n.ox, s.y - v + 20, n.w, v + 20); c.clip(); c.drawImage(n.cv, s.x - n.ox, s.y - n.oy, n.w, n.h); c.restore(); }
  if (E() > 1) risiZerjav(c, s.x + W + 34, s.y + 6, vis + 60, s.id); c.save(); c.translate(s.x, s.y); const h = vis; for (const x of [-W - 10, W + 6]) prav(c, '#7a5236', x, -h, 3.4, h + 10); for (const y of [.4, .8]) { prav(c, '#d9ab6c', -W - 14, -h * y, D.w + 26, 4); prav(c, '#8d5c36', -W - 14, -h * y + 4, D.w + 26, 1.4); } crta(c, '#7a5236', 2, W - 14, 10, W - 4, -h * .8); crta(c, '#7a5236', 2, W - 6, 10, W + 4, -h * .8); for (let i = 1; i < 9; i++) crta(c, '#7a5236', 1.6, W - 13 + i * 1.1, 10 - i * h * .09, W - 5 + i * 1.1, 10 - i * h * .09);
  for (let i = 0; i < 3; i++) prav(c, ['#d9ab6c','#c9945a','#b27f49'][i], -W - 34 + i * 2, 8 - i * 5, 30, 4); c.restore();
}
function plamen(c, x, y, s, t) { for (const [q, k] of [['#e8452a', 1], ['#ff9a2e', .7], ['#ffe27a', .4]]) { const n = Math.sin(t * 9 + x) * 3; c.fillStyle = q; c.beginPath(); c.moveTo(x - 9 * s * k, y); c.quadraticCurveTo(x - 10 * s * k, y - 14 * s * k, x + n * s, y - (30 + n * 2) * s * k); c.quadraticCurveTo(x + 11 * s * k, y - 13 * s * k, x + 9 * s * k, y); c.fill(); } }
const dim = [];
function risi(c, cas2, ms) {
  const u = uraDneva(), n = nocnost(u), z = kam.z, sek = cas2 / 1000; omeji();
  c.setTransform(dpr, 0, 0, dpr, 0, 0); if (tlaE !== tlaKljuc()) { const p = tlaE; narediTla(); if (p && p[0] !== tlaE[0]) slicice.clear(); } c.fillStyle = podlaga; c.fillRect(0, 0, vw, vh); c.setTransform(dpr * z, 0, 0, dpr * z, dpr * (vw / 2 - kam.x * z), dpr * (vidna() / 2 - kam.y * z));
  const x1 = izX(0) - 90, x2 = izX(vw) + 90, y1 = izY(0) - 40, y2 = izY(vh) + 40;
  if (y1 < 340) risiNebo(c, u, n);
  { const sx = Math.max(0, x1), sy = Math.max(0, y1 - tla.y0), w = Math.min(SV.w - sx, x2 - x1), h = Math.min(tla.h - sy, y2 - tla.y0 - sy), k = tla.k; if (h > 0) c.drawImage(tla.cv, sx * k, sy * k, w * k, h * k, sx, sy + tla.y0, w, h); }
  const post = G.stavbe.find(s => s.b === 'postaja'); if (post) { c.globalAlpha = Math.min(1, post.niv ? 1 : post.p * 2); c.drawImage(tiri, 0, TIRI); c.globalAlpha = 1; }
  // zbiranje po globini
  const D = []; for (const q of STALNO) if (q.x > x1 && q.x < x2 && q.y > y1 && q.y - 130 < y2) { if (q.n === 'voz' && q.x > 1000 && q.x < 1300 && G.stavbe.some(s => s.b === 'paviljon')) continue; if (E() > 1 && /^(konj|voz|ogenj)/.test(q.n)) continue; D.push([q.y, 0, q]); }
  if (E()) for (const q of JUG) if (q.y < visinaSveta() && q.x > x1 && q.x < x2 && q.y > y1 && q.y - 130 < y2) D.push([q.y, 0, q]);
  for (const t of sotori()) D.push([t.y, 0, { n: E() > 1 ? 'prikolica' : 'sotor', x: t.x, y: t.y, s: 1 }]);
  for (const s of G.stavbe) if (s.x > x1 - 160 && s.x < x2 + 160) D.push([s.y, 1, s]);
  const sv = G.stavbe.find(s => s.b === 'svetilke'), dr = G.stavbe.find(s => s.b === 'drevored'), LUCI = [];
  if (sv) { const k = Math.floor((sv.niv ? 1 : sv.p) * 40); let i = 0; for (const y of E() && sv.niv ? ulice().map((_, i) => i) : [1, 0, 2, 3]) for (let q = 0; q < 10; q++) if (i++ < (E() && sv.niv ? 999 : k)) { const x = 440 + q * 190, yy = ULICE[y] + 38, m = E() > 1; D.push([yy, 0, { n: m ? 'svetilka2' : 'svetilka', x, y: yy, s: 1 }]); LUCI.push([x + (m ? 13 : 0), yy - (m ? 78 : 62)]); } }
  if (dr) { const k = Math.floor((dr.niv ? 1 : dr.p) * 16); for (let i = 0; i < k; i++) { const x = 520 + i * 104 + (i > 7 ? 30 : 0), yy = ULICE[2] - 30; if (Math.abs(x - 1300) > 60) D.push([yy, 0, { n: 'topol', x, y: yy, s: .62 }]); } }
  for (const k of KRAVE) D.push([k.y, 3, k]);
  for (const p of tukaj()) { if (!p.notri && p.x > x1 && p.x < x2 && p.y > y1 && p.y - 50 < y2) D.push([p.y, p.vozi && p.avto ? 6 : 2, p]); if (p.avto && !p.vozi && p.avto.x > x1 && p.avto.x < x2 && p.avto.y > y1 && p.avto.y - 50 < y2) D.push([p.avto.y, 5, p]); }
  if (E() > 1) { promet(D, sek); zivaReka(c, D, sek); }
  if (G.rop) { const t = (G.t - G.rop.od) / 26; for (let i = 0; i < 3; i++) { const x = 250 + t * 2200 - i * (E() > 1 ? 96 : 74); if (x > 200 && x < 2400) D.push([ULICE[1] + 8 + i * 8, 4, { x, y: ULICE[1] + 8 + i * 8, i }]); } }
  D.sort((a, b) => a[0] - b[0]);
  for (const [, t, o] of D) {
    if (t === 0) { const q = prop(o.n), s = o.s; c.drawImage(q.cv, o.x - q.ox * s, o.y - q.oy * s, q.w * s, q.h * s); }
    else if (t === 5) risiAvto(c, o.avto.x, o.avto.y, o.avto.m, o.avto.b, o.id % 2 ? 1 : -1, 0);
    else if (t === 6) { if (o.id === izbran) { c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.ellipse(o.x, o.y, 34, 9, 0, 0, 7); c.stroke(); } risiAvto(c, o.x, o.y, o.avto.m, o.avto.b, o.dx || 0, o.dy || 0); }
    else if (t === 7) o.f(c, o);
    else if (t === 1) {
      if (izbS === o.id) { c.globalAlpha = .5; krog(c, '#fff4d8', o.x, o.y + 6, STAVBE[o.b].w * .66, 20); c.globalAlpha = 1; }
      if (o.p < 1) risiGradbisce(c, o); else if (STAVBE[o.b].slog !== 'nic') { const q = slicica(o.b, o.niv, o.id, o.mod); c.drawImage(q.cv, o.x - q.ox, o.y - q.oy, q.w, q.h); if (ZIVO[o.b]) ZIVO[o.b](c, o, sek); if (o.b === 'vesolje') { const t = G.raketa ? (G.t - G.raketa.od) / 14 : -1; if (t < 0 || t > 3) risiRaketo(c, o.x - 30, o.y - 8, 0, sek); } }
      if (o.b === 'mlin' && o.niv) { const y = o.y - STAVBE.mlin.h * (o.niv === 1 ? .86 : o.niv === 2 ? 1 : 1.12) - 4; for (let i = 0; i < 4; i++) { c.save(); c.translate(o.x - 4, y); c.rotate(sek * .7 + i * Math.PI / 2); prav(c, '#6d4526', -1.6, 0, 3.2, 62); prav(c, '#f4e8c8', 1.6, 14, 13, 46); c.globalAlpha = .5; for (let k = 20; k < 60; k += 9) prav(c, '#8d5c36', 1.6, k, 13, 1.2); c.restore(); } krog(c, '#5a3520', o.x - 4, y, 4.5); }
    } else if (t === 2) { if (o.id === izbran) { c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.ellipse(o.x, o.y, 16, 6, 0, 0, 7); c.stroke(); } clovek(c, o, o.otrok ? .43 + .027 * starost(o) : 1); }
    else if (t === 3) krava(c, o);
    else if (E() > 1) risiAvto(c, o.x, o.y, E(), 6, 1, 0, 1.05);
    else { c.save(); c.translate(o.x, o.y); konj(c, ['#3b2a2a','#6d3a24','#1f181c'][o.i], sek * 16 + o.i); c.translate(0, -24); krog(c, '#2a1c22', 0, -12, 6, 10); krog(c, '#e3ac80', 1, -25, 5); krog(c, '#1c1418', 1, -29, 11, 2.4); prav(c, '#1c1418', -5, -37, 11, 8); prav(c, '#c8321f', -4, -24, 10, 5); c.restore(); }
  }
  if (G.vlak && post) E() > 1 ? risiVlakN(c, sek) : risiVlak(c, sek);
  if (E() > 2) nebo2(c, sek, x1, x2);
  // dim iz dimnikov
  if (ms && verj(.12 * Math.min(3, ms / 16))) { const s = nak(G.stavbe.filter(s => s.niv && s.p >= 1 && (s.mod || 0) < 2 && ['hisa','kovacija','pekarna','saloon'].includes(s.b))); if (s) dim.push([s.x + (s.b === 'pekarna' ? -44 : 24), s.y - STAVBE[s.b].h * (s.b === 'hisa' ? 1.25 : .95), 0]); }
  for (let i = dim.length - 1; i >= 0; i--) { const d = dim[i]; d[2] += ms / 2600; if (d[2] > 1) { dim.splice(i, 1); continue; } c.globalAlpha = .34 * (1 - d[2]); krog(c, '#fff4e0', d[0] + d[2] * 26, d[1] - d[2] * 64, 4 + d[2] * 13); } c.globalAlpha = 1;
  // jutro, večer, noč
  const zar = Math.max(0, 1 - Math.abs(u - 19) / 1.5, 1 - Math.abs(u - 6) / 1.3); if (zar > 0) { c.fillStyle = `rgba(255,110,60,${zar * .17})`; c.fillRect(x1, y1, x2 - x1, y2 - y1); }
  if (n > 0) { c.globalCompositeOperation = 'multiply'; c.fillStyle = mix('#ffffff', '#4a56a6', n); c.fillRect(x1, y1, x2 - x1, y2 - y1); c.globalCompositeOperation = 'source-over'; c.fillStyle = `rgba(14,18,60,${n * .2})`; c.fillRect(x1, y1, x2 - x1, y2 - y1);
    c.globalAlpha = Math.min(1, n * 1.3); for (const s of G.stavbe) if (s.niv && s.p >= 1 && STAVBE[s.b].slog !== 'nic' && (u < 23.6 && u > 4 || s.b === 'saloon')) { const q = slicica(s.b, s.niv, s.id, s.mod); c.drawImage(q.nc, s.x - q.ox, s.y - q.oy, q.w, q.h); }
    for (const [x, y] of LUCI) sij(c, x, y, 74, .8); if (E() < 2) for (const [x, y] of [[1384, 1206], [2390, 736]]) sij(c, x, y, 130, .9 + Math.sin(sek * 7) * .08); if (E() > 0) for (const p of G.ljudje) if (p.vozi && p.avto && p.x > x1 && p.x < x2 && p.y > y1 && p.y < y2) sij(c, p.x + (Math.abs(p.dx || 0) >= Math.abs(p.dy || 0) ? (p.dx > 0 ? 40 : -40) : 0), p.y - 8 + (Math.abs(p.dy || 0) > Math.abs(p.dx || 0) && p.dy > 0 ? 14 : 0), 44, .75); c.globalAlpha = 1; }
  if (E() < 2 && (n > .1 || u < 7)) for (const [x, y] of [[1384, 1210], [2390, 740]]) plamen(c, x, y, .62, sek);
  if (G.pozar) { const s = G.stavbe.find(s => s.id === G.pozar.s), W = STAVBE[s.b].w / 2, m = .5 + G.pozar.moc / 60; sij(c, s.x, s.y - 50, 220, .8); for (let i = 0; i < 7; i++) plamen(c, s.x - W + 10 + i * W * .3, s.y - 24 - (i * 37 % 60), m * (.8 + (i % 3) * .25), sek + i); }
  if (G.praznik && G.t >= G.praznik.od && G.t < G.praznik.do) { for (let i = 0; i < 26; i++) { const t = i / 25, x = TRG.x - 190 + t * 380, y = TRG.y - 66 + Math.sin(t * Math.PI) * 34; krog(c, ['#ffd36a','#ff7a5a','#8fe0d4'][i % 3], x, y, 3.6); sij(c, x, y, 26, .5); } c.font = `22px ${TELO}`; c.fillStyle = '#fff4d8'; for (let i = 0; i < 5; i++) { const q = (sek * .4 + i / 5) % 1; c.globalAlpha = 1 - q; c.fillText(i % 2 ? '♪' : '♫', TRG.x - 80 + i * 36 + Math.sin(sek + i) * 9, TRG.y - 20 - q * 70); } c.globalAlpha = 1; }
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (G.vreme === 'dez') { c.fillStyle = 'rgba(50,80,110,.22)'; c.fillRect(0, 0, vw, vh); c.strokeStyle = 'rgba(214,236,244,.55)'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 90; i++) { const x = (i * 97.3 + sek * 120) % (vw + 40) - 20, y = (i * 61.7 + sek * 760) % (vh + 30) - 20; c.moveTo(x, y); c.lineTo(x - 3, y + 15); } c.stroke(); }
  if (G.vreme === 'vihar') { c.fillStyle = 'rgba(214,140,66,.52)'; c.fillRect(0, 0, vw, vh); c.strokeStyle = 'rgba(255,226,170,.4)'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 60; i++) { const x = (i * 131 + sek * 900) % (vw + 200) - 100, y = (i * 47.7 + Math.sin(sek + i) * 20) % vh; c.moveTo(x, y); c.lineTo(x + 60, y - 5); } c.stroke(); }
  risiOblacke(c);
}
let sijCv = null; function sij(c, x, y, r, a) { if (!sijCv) { sijCv = platno(128, 128); const q = sijCv.getContext('2d'), g = q.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,206,110,.75)'); g.addColorStop(.4, 'rgba(255,170,70,.28)'); g.addColorStop(1, 'rgba(255,150,50,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); } const o = c.globalAlpha; c.globalAlpha = o * a; c.drawImage(sijCv, x - r, y - r, r * 2, r * 2); c.globalAlpha = o; }
function risiVlak(c, sek) {
  const t = G.t - G.vlak.od, x0 = t < 30 ? -200 + (1 - Math.pow(1 - t / 30, 2)) * 1700 : t < 58 ? 1500 : 1500 + Math.pow((t - 58) / 30, 2) * 1900, y = TIRI + 32;
  for (let i = 3; i > 0; i--) { const x = x0 - 40 - i * 112; prav(c, i === 3 ? '#a83a28' : '#2f7a76', x, y - 46, 102, 36); prav(c, '#f3cf6b', x, y - 22, 102, 3); prav(c, '#3a2a34', x - 4, y - 51, 110, 7); for (let k = 0; k < 4; k++) prav(c, '#ffe6a8', x + 10 + k * 23, y - 40, 13, 13); for (const q of [18, 84]) { krog(c, '#2a1c26', x + q, y - 6, 8); krog(c, '#8d8088', x + q, y - 6, 3); } }
  prav(c, '#33262e', x0 - 34, y - 60, 40, 48); prav(c, '#c8321f', x0 - 38, y - 66, 48, 7); prav(c, '#ffe6a8', x0 - 26, y - 52, 16, 15); prav(c, '#3f3540', x0 + 4, y - 44, 62, 30); krog(c, '#5f5564', x0 + 66, y - 29, 8, 15); prav(c, '#33262e', x0 + 46, y - 66, 11, 24); poli(c, '#33262e', x0 + 41, y - 70, x0 + 62, y - 70, x0 + 56, y - 60, x0 + 47, y - 60); krog(c, '#f3cf6b', x0 + 22, y - 48, 7); krog(c, '#ffe27a', x0 + 74, y - 38, 4); poli(c, '#c8321f', x0 + 68, y - 14, x0 + 94, y, x0 + 68, y);
  for (const [q, r] of [[-20, 12], [8, 12], [36, 8], [56, 8]]) { krog(c, '#1f141c', x0 + q, y - r + 1, r); krog(c, '#c8321f', x0 + q, y - r + 1, r * .4); }
  for (let i = 0; i < 6; i++) { const q = (sek * .8 + i / 6) % 1; c.globalAlpha = .5 * (1 - q); krog(c, '#fff4e8', x0 + 50 - q * 90, y - 76 - q * 60, 8 + q * 22); } c.globalAlpha = 1;
}
// Oblački: besedilo je vedno berljivo, ne glede na povečavo
function prelom(c, t, w) { const v = []; let l = ''; for (const b of t.split(' ')) { const n = l ? l + ' ' + b : b; if (c.measureText(n).width > w && l) { v.push(l); l = b; } else l = n; } if (l) v.push(l); return v; }
function risiOblacke(c) {
  const R = [], kan = [], mali = []; for (const p of tukaj()) p.govori = false;
  for (const p of G.pogovori) { const l = p.v[p.i], q = G.vsi[l.kdo ? p.b : p.a]; q.govori = true; kan.push([q, l.t, p.a === izbran || p.b === izbran ? -1e6 : 0, p.ai]); }
  if (G.zbor && G.zbor.govorec != null && G.zbor.faza === 1) kan.push([G.vsi[G.zbor.govorec], G.zbor.rece, -2e6]);
  const cx = vw / 2, cy = vidna() / 2, v = kan.map(([q, t, w, ai]) => ({ q, t, ai, x: vX(q.x), y: vY(q.y - 46), w })).filter(o => o.x > -10 && o.x < vw + 10 && o.y > 20 && o.y < vidna() + 40); for (const o of v) o.w += Math.hypot(o.x - cx, (o.y - cy) * 1.3); v.sort((a, b) => a.w - b.w);
  const naj = prehitro ? 0 : vw < 640 ? 3 : 6, zg = zgoraj + 6; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; let st = 0;
  for (const o of v) {
    let ris = false;
    if (st < naj && kam.z > .42) {
      c.font = `500 14px ${TELO}`; const vr = prelom(c, o.t, Math.min(210, vw * .52)); let w = Math.max(...vr.map(t => c.measureText(t).width)); c.font = `700 13px ${TELO}`; w = Math.max(w, c.measureText(o.q.ime).width) + 20; const h = vr.length * 17 + 28, bx = mej(o.x - w / 2, 6, vw - w - 6), by = Math.max(zg, o.y - h - 9);
      if (by + h < vidna() - 4 && !R.some(r => bx < r[0] + r[2] + 4 && bx + w + 4 > r[0] && by < r[1] + r[3] + 4 && by + h + 4 > r[1])) {
        R.push([bx, by, w, h]); st++; ris = true; c.fillStyle = 'rgba(60,20,20,.28)'; c.beginPath(); c.roundRect(bx + 2, by + 3, w, h, 10); c.fill(); c.fillStyle = '#fffaf0'; c.beginPath(); c.roundRect(bx, by, w, h, 10); c.fill(); const tx = mej(o.x, bx + 14, bx + w - 14); if (o.y > by + h) poli(c, '#fffaf0', tx - 7, by + h - 1, tx + 7, by + h - 1, mej(o.x, tx - 12, tx + 12), by + h + 9);
        c.fillStyle = '#c42f1c'; c.fillText(o.q.ime, bx + 10, by + 17); if (o.ai) { const m = c.measureText(o.q.ime).width; c.fillStyle = '#0f6a6c'; c.fillText('Claude', bx + w - 10 - c.measureText('Claude').width > bx + 16 + m ? bx + w - 10 - c.measureText('Claude').width : -999, by + 17); } c.font = `500 14px ${TELO}`; c.fillStyle = '#26130f'; vr.forEach((t, i) => c.fillText(t, bx + 10, by + 34 + i * 17));
      }
    }
    if (!ris) mali.push(o);
  }
  for (const o of mali) {
    if (o.y > zg + 10 && kam.z > .3 && !R.some(r => o.x + 12 > r[0] && o.x - 12 < r[0] + r[2] && o.y + 2 > r[1] && o.y - 13 < r[1] + r[3])) { c.fillStyle = '#fffaf0'; c.beginPath(); c.roundRect(o.x - 11, o.y - 12, 22, 13, 6); c.fill(); const k = Math.floor(performance.now() / 300) % 3; for (let i = 0; i < 3; i++) krog(c, i === k ? '#c42f1c' : '#a89080', o.x - 5.5 + i * 5.5, o.y - 5.5, 1.7); }
  }
  if (izbran != null && !G.vsi[izbran].odsel) { const p = G.vsi[izbran], x = vX(p.x), y = vY(p.y); if (!p.govori) { c.font = `700 14px ${TELO}`; const w = c.measureText(p.ime).width + 16; const yy = p.notri ? y - 60 : y - 48 * kam.z - 22; c.fillStyle = '#0d4245'; c.beginPath(); c.roundRect(x - w / 2, yy, w, 21, 6); c.fill(); c.fillStyle = '#fff'; c.fillText(p.ime, x - w / 2 + 8, yy + 15); } }
}
let zgoraj = 84, prehitro = false; // pri 32× so oblački prehitri za branje, ostanejo le pikice
function korakZivali(dt) { for (const k of KRAVE) { k.c -= dt; if (k.c < 0) { k.c = med(6, 30); k.hodi = verj(.4); k.pase = !k.hodi && verj(.7); k.vx = med(-2.4, 2.4); k.vy = med(-1.2, 1.2); if (k.hodi) k.sm = k.vx > 0 ? 1 : -1; } if (k.hodi) { k.x = mej(k.x + k.vx * dt, 2254, 2560); k.y = mej(k.y + k.vy * dt, 1150, 1545); } } }
