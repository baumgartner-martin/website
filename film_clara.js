// Film "Clara Home". Braucht film_kern.js. Aufbau wie film.js.
{
  /* ===== DREHBUCH: hier Texte, Dauer und Reihenfolge ändern ===== */
  const SZENEN = [
    { id: 'zettel',    sek: 6,  text: [[.12, 'Zu Hause gibt es viel zu merken.']] },
    { id: 'sammeln',   sek: 5,  text: [[.06, 'Und wenn das eine App könnte?']] },
    { id: 'bausteine', sek: 12, text: [[.02, 'Einkaufen.'], [.345, 'Lüften.'], [.68, 'Saugen. Ohne fremde Server.']] },
    { id: 'fehlt',     sek: 11, text: [[.02, 'Etwas fehlt?'], [.17, 'Beschreib es.'], [.7, 'Schon ist es da.']], wunsch: 'Sag mir, welche Pflanze Wasser braucht.' },
    { id: 'ideen',     voll: true, sek: 10, text: [[.52, 'Was würdest du bauen?']] },
    { id: 'schluss',   sek: 7,  text: [] }
  ];
  const ZETTEL = [['Milch!', 'einkauf'], ['Lüften?', 'luft'], ['Wer giesst?', 'pflanze'], ['Altpapier Montag', 'abfall'], ['Was kochen?', 'essen'], ['Velo Service', 'velo'], ['Filter tauschen', 'robbi'], ['Vertrag kündigen', 'vertrag'], ['Geschenk kaufen', 'geschenk'], ['Bohrer zurück', 'verliehen']];
  const LILA = '#b7a2e0';
  // Bausteine: [Name, Farbe, Linien (Fläche 100 x 100 um die Mitte), Kreise [x, y, Radius]]
  const TEIL = {
    einkauf: ['Einkaufen', WARM, 'M-34-26h12l9 38h34l9-27h-46', [[-8, 27, 4], [17, 27, 4]]],
    luft: ['Raumluft', BLUE, 'M-34-10h42a11 11 0 1 0-11-11M-34 5h56a12 12 0 1 1-12 12M-34 20h24', []],
    robbi: ['Saugroboter', GREEN, 'M-18 14h36', [[0, 0, 32], [0, -12, 7]]],
    pflanze: ['Pflanzen', GREEN, 'M0 34V-4M0 6C-26 6-30-14-30-22C-10-22 0-12 0 6M0-4C0-22 12-32 30-32C30-12 18-4 0-4', []],
    essen: ['Essensplan', RED, 'M-18-32v64M-30-32v16a12 12 0 0 0 24 0v-16M20 32v-64c-15 6-15 30 0 36', []],
    aemtli: ['Ämtliplan', LILA, 'M-28-6a29 29 0 0 1 52-12M26-34v16h-16M28 6a29 29 0 0 1-52 12M-26 34v-16h16', []],
    vorrat: ['Vorräte', WARM, 'M-20-33h40M-15-33v8c-10 4-13 10-13 16v30a10 10 0 0 0 10 10h36a10 10 0 0 0 10-10v-30c0-6-3-12-13-16v-8M-28 4h56', []],
    vertrag: ['Verträge', BLUE, 'M-24-34h32l16 16v52h-48zM-11-6h22M-11 8h22M-11 22h11', []],
    velo: ['Velo', RED, 'M-24 14l13-27h22l13 27M-11-13l12 27h-25M1 14l10-27M11-13l-4-11h10M-17-19h12', [[-24, 14, 14], [24, 14, 14]]],
    verliehen: ['Verliehen', LILA, 'M-32-12h56M12-26l14 14l-14 14M32 16h-56M-12 2l-14 14l14 14', []],
    abfall: ['Altpapier', BLUE, 'M-28-22h56M-10-22v-10h20v10M-22-22l4 54h36l4-54M-6-8v26M6-8v26', []],
    geschenk: ['Geschenke', RED, 'M-28-8h56v40h-56zM0-8v40M0-8C-26-8-24-32-12-32S0-8 0-8S0-32 12-32S26-8 0-8', []],
    wecker: ['Erinnern', WARM, 'M0-12v14l11 7M-30-24l10-9M30-24l-10-9', [[0, 3, 28]]],
    buch: ['Rezepte', GREEN, 'M0-18c-10-8-22-9-33-7v44c11-2 23-1 33 7c10-8 22-9 33-7v-44c-11-2-23-1-33 7v44', []],
    tier: ['Haustier', LILA, 'M0-2c-12 0-22 14-20 24c2 8 12 6 20 4c8 2 18 4 20-4c2-10-8-24-20-24z', [[-26, -8, 6], [-10, -24, 6], [10, -24, 6], [26, -8, 6]]]
  };
  const NAMEN = Object.keys(TEIL), LINIE = {}; NAMEN.forEach(n => LINIE[n] = new Path2D(TEIL[n][2]));
  function baustein(n, x, y, size, a = 1, rot = 0, name = false, sx = 1) {
    const T = TEIL[n]; at(x, y, size / 100, rot, a, () => { g.scale(sx, 1); box(-50, -50, 100, 100, 21, T[1]); box(-50, -50, 100, 100, 21, null, 'rgba(255,255,255,.35)', 2);
      g.save(); if (name) { g.translate(0, -10); g.scale(.78, .78); } else g.scale(.92, .92); g.strokeStyle = '#15171b'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.stroke(LINIE[n]); T[3].forEach(c => { g.beginPath(); g.arc(c[0], c[1], c[2], 0, 7); g.stroke(); }); g.restore();
      if (name) type(T[0], 0, 34, passend(T[0], 14, 88), '#15171b', 700, 'center'); });
  }
  function loch(x, y, size, a = 1, farbe = 'rgba(255,255,255,.4)') { at(x, y, size / 100, 0, a, () => { g.setLineDash([9, 8]); box(-48, -48, 96, 96, 20, 'rgba(255,255,255,.04)', farbe, 3); g.setLineDash([]); g.strokeStyle = farbe; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-13, 0); g.lineTo(13, 0); g.moveTo(0, -13); g.lineTo(0, 13); g.stroke(); }); }
  const PAPIER = ['#ffe08a', '#ffc4b0', '#bfe3d3', '#c9dcf2'], HAND = '"Bradley Hand","Segoe Print","Comic Sans MS",cursive';
  function zettel(i, x, y, size, rot, a = 1, sx = 1) { at(x, y, size / 100, rot, a, () => { g.scale(sx, 1); g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 10; g.shadowOffsetY = 5; box(-50, -50, 100, 100, 3, PAPIER[i % 4]); g.restore(); const w = ZETTEL[i][0].split(' '); w.forEach((v, n) => type(v, 0, (n - (w.length - 1) / 2) * 25 + 5, passend(v, 25, 86, 700), '#2b2a33', 700, 'center', HAND)); dot(0, -41, 6, [RED, '#4c7ea6', '#2f6350'][i % 3]); }); }
  // Kühlschranktür und Platz der Zettel darauf
  const tuer = () => ({ w: tall ? W * .84 : Math.min(W * .74, H * 1.25), h: H * (tall ? .54 : .6), x: W / 2, y: H * (tall ? .32 : .36) });
  function platz(i) { const T = tuer(), c = tall ? 3 : 5, r = Math.ceil(10 / c), w = T.w * .84; return { x: T.x - T.w * .5 + T.w * .04 + w * ((i % c + .5 + (tall && i === 9 ? 1 : 0)) / c) + (rnd(i) - .5) * w * .04, y: T.y - T.h / 2 + T.h * ((Math.floor(i / c) + .5) / r) + (rnd(i + 5) - .5) * T.h * .05, z: Math.min(w / c * .8, T.h / r * .8), rot: (rnd(i + 9) - .5) * .28 }; }
  function kuehlschrank(a) { const T = tuer(); g.save(); g.globalAlpha *= a; glow(T.x, T.y, T.w * .8, '150,175,200', .2); const q = g.createLinearGradient(T.x - T.w / 2, 0, T.x + T.w / 2, 0); q.addColorStop(0, '#c9ced2'); q.addColorStop(.5, '#e4e7e8'); q.addColorStop(1, '#b7bdc2'); box(T.x - T.w / 2, T.y - T.h / 2, T.w, T.h, U * 3, q); box(T.x + T.w * .44, T.y - T.h * .3, T.w * .022, T.h * .5, U, '#8b9298'); g.restore(); }
  // Raster im Handy: 3 Spalten, 4 Reihen
  const feld = (i, x, y, h) => { const w = h * .478, z = w * .27; return { x: x + (i % 3 - 1) * w * .31, y: y - h * .5 + h * .2 + Math.floor(i / 3) * w * .33, z }; };
  const kopf = (x, y, w, h) => type('Clara Home', x + w * .06, y + h * .07, w * .085, INK, 750);
  const haken = (x, y, r, e) => { if (e > 0) at(x, y, e * r, 0, 1, () => { dot(0, 0, 1, GREEN); g.strokeStyle = '#10231c'; g.lineWidth = .26; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-.42, 0); g.lineTo(-.1, .34); g.lineTo(.46, -.34); g.stroke(); }); };
  // Topfpflanze, v = 0 schlapp bis 1 aufrecht
  function topf(x, y, h, v) {
    [[-.62, .72], [-.3, .95], [.04, 1.05], [.36, .92], [.66, .68]].forEach(([d, l], i) => { const wi = Math.sin(s * .9 + i) * .02, r = d < .1 ? -1 : 1, tx = mix(r * (.5 + Math.abs(d) * .3), (d + wi) * .75, v), ty = mix(.12 + i % 2 * .1, l, v), my = mix(.72, l * .75, v);
      g.fillStyle = `rgb(${mix(142, i % 2 ? 79 : 59, v)},${mix(132, i % 2 ? 138 : 113, v)},${mix(78, i % 2 ? 104 : 86, v)})`; g.beginPath(); g.moveTo(x, y - h * .3); g.quadraticCurveTo(x + mix(tx * .55, (d - .22) * .5, v) * h, y - h * my, x + tx * h, y - h * ty); g.quadraticCurveTo(x + mix(tx * .35, (d + .26) * .5, v) * h, y - h * mix(.55, l * .55, v), x, y - h * .3); g.fill(); });
    g.fillStyle = '#c47a55'; g.beginPath(); g.moveTo(x - h * .2, y - h * .36); g.lineTo(x + h * .2, y - h * .36); g.lineTo(x + h * .15, y); g.lineTo(x - h * .15, y); g.fill(); g.fillStyle = '#d98f68'; g.fillRect(x - h * .22, y - h * .38, h * .44, h * .07);
  }

  /* ===== SZENEN ===== */
  const bild = {
    zettel() {
      const z = 1 + p * .05; g.translate(W / 2, H * .37); g.scale(z, z); g.translate(-W / 2, -H * .37); kuehlschrank(1);
      ZETTEL.forEach((_, i) => { const a = .04 + .7 * Math.pow(i / 10, .75), e = k(a, a + .05), P = platz(i), f = i === 7 ? k(.82, 1) : 0; if (e) zettel(i, P.x + f * U * 6, P.y + f * f * H * .75, P.z * mix(1.5, 1, out(e)), P.rot + f * 1.6 + Math.sin(s * 3 + i) * .012, e * (1 - clamp(f * 1.7 - .5))); });
    },
    sammeln() {
      kuehlschrank(1 - io(k(0, .3))); const h = H * (tall ? .54 : .66), x = cx(), y = H * (tall ? .32 : .37), e = out(k(.02, .28));
      g.save(); g.globalAlpha = e; glow(x, y, h * .8, '127,196,169', .2); handy(x, y + (1 - e) * H * .3, h, kopf); g.restore();
      ZETTEL.forEach((v, i) => { const q = io(k(.16 + i * .035, .46 + i * .035)), P = platz(i), F = feld(i, x, y, h), an = back(k(.46 + i * .035, .54 + i * .035)), px = mix(P.x, F.x, q), py = mix(P.y, F.y, q) - Math.sin(q * 3.14) * H * .1, z = mix(P.z, F.z, q), sx = Math.max(.03, Math.abs(Math.cos(q * 3.14)));
        if (i === 7 && q < .02) return; if (q < .5) zettel(i, px, py, z, P.rot * (1 - q), i === 7 ? k(.4, .5) : 1, sx); else baustein(v[1], px, py, z * (an && an < 1 ? .85 + .15 * an : 1), 1, 0, false, sx); });
    },
    bausteine() {
      const j = Math.min(2, Math.floor(p * 3)), q = p * 3 - j, kk = (a, b) => clamp((q - a) / (b - a)), pw = tall ? W * .84 : Math.min(W * .56, H * .98), ph = tall ? Math.min(H * .46, W * .95) : H * .55, x = cx(), y = H * (tall ? .38 : .385), l = x - pw / 2, o = y - ph / 2, a = Math.min(1, kk(.02, .12)) * (1 - kk(.94, 1)), n = ['einkauf', 'luft', 'robbi'][j];
      glow(x, y, pw * .85, ['255,180,94', '127,182,221', '127,196,169'][j], .16 * a);
      g.save(); g.globalAlpha = a; g.translate(0, (1 - out(kk(.02, .14))) * U * 6); box(l, o, pw, ph, U * 3.4, '#17191e', 'rgba(255,255,255,.16)', 1.5); g.save(); g.beginPath(); g.roundRect(l, o, pw, ph, U * 3.4); g.clip();
      if (j === 0) ['Milch', 'Brot', 'Äpfel', 'Kaffee'].forEach((v, i) => { const rh = ph * .19, ry = o + ph * .2 + i * rh * 1.08, f = ph * .085, h = back(kk(.3 + i * .14, .36 + i * .14)); box(l + pw * .2, ry - rh * .42, pw * .73, rh * .84, rh * .2, h > 0 ? '#1b2c27' : '#22252b'); g.beginPath(); g.arc(l + pw * .28, ry, f * .55, 0, 7); g.strokeStyle = '#6a6e76'; g.lineWidth = f * .1; g.stroke(); haken(l + pw * .28, ry, f * .56, h); type(v, l + pw * .36, ry, f, h > 0 ? '#7d8a85' : INK, 650); });
      if (j === 1) { const auf = io(kk(.36, .56)), gut = io(kk(.5, .82)), fx = x - pw * .02, fw = pw * .34, fh = ph * .6, fo = o + ph * .13;
        g.fillStyle = `rgba(${mix(200, 95, gut)},${mix(110, 170, gut)},${mix(70, 140, gut)},.2)`; g.fillRect(l, o, pw, ph); const sk = g.createLinearGradient(0, fo, 0, fo + fh); sk.addColorStop(0, '#7db4da'); sk.addColorStop(1, '#d7ebf2'); box(fx - fw / 2, fo, fw, fh, 4, sk); at(fx + fw * .1, fo + fh * .3, fw / 260, 0, .9, () => { g.fillStyle = '#fff'; g.beginPath(); g.arc(-26, 6, 18, 0, 7); g.arc(0, -4, 26, 0, 7); g.arc(28, 6, 18, 0, 7); g.fill(); });
        g.strokeStyle = '#ece6da'; g.lineWidth = pw * .016; g.strokeRect(fx - fw / 2, fo, fw, fh); [-1, 1].forEach(d => { const kante = fx + d * fw / 2, bw = mix(fw / 2, -fw * .3, auf), vz = auf * fh * .07; g.beginPath(); g.moveTo(kante, fo); g.lineTo(kante - d * bw, fo + vz); g.lineTo(kante - d * bw, fo + fh + vz); g.lineTo(kante, fo + fh); g.closePath(); g.fillStyle = 'rgba(210,232,242,.28)'; g.fill(); g.stroke(); });
        for (let i = 0; i < 34; i++) { const weg = rnd(i) > .35 ? io(clamp((q - .46 - rnd(i + 2) * .2) / .22)) : 0, sx = l + pw * (.05 + rnd(i + 4) * .9), sy = o + ph * (.08 + rnd(i + 6) * .84); dot(mix(sx + Math.sin(s + i) * U, fx, weg), mix(sy + Math.cos(s * .8 + i) * U, fo + fh * .4, weg), U * .7 * (1 - weg), `rgba(${mix(232, 127, gut)},${mix(140, 196, gut)},${mix(80, 169, gut)},.75)`); }
        const f = ph * .08, tx = gut > .5 ? 'Luft ist gut' : 'Jetzt lüften'; g.font = `700 ${f}px ${FONT}`; const tw = g.measureText(tx).width; box(x - tw / 2 - f, o + ph * .81, tw + 2 * f, f * 1.8, f, gut > .5 ? GREEN : WARM); type(tx, x, o + ph * .81 + f * .93, f, '#15171b', 700, 'center'); }
      if (j === 2) { const m = ph * .07, rx = l + m, ry = o + m, rw = pw - 2 * m, rh = ph - 2 * m; box(rx, ry, rw, rh, U, '#5b4a3a'); const b = 6, bh = rh / b, w = io(kk(.14, .92)) * b, zeile = Math.min(b - 1, Math.floor(w)), rest = Math.min(1, w - zeile), links = rx + bh * .5, rechts = rx + rw - bh * .5, bahn = i => i % 2 ? [rechts, links] : [links, rechts];
        g.strokeStyle = '#a98a66'; g.lineWidth = bh * 1.02; g.lineCap = g.lineJoin = 'round'; g.beginPath(); let hx = links, hy = ry + bh * .5; g.moveTo(hx, hy); for (let i = 0; i <= zeile; i++) { const [u, v] = bahn(i); hy = ry + bh * (i + .5); g.lineTo(u, hy); hx = i < zeile ? v : mix(u, v, rest); g.lineTo(hx, hy); } g.stroke();
        for (let i = 0; i < 40; i++) { const dx = rx + rw * rnd(i), dy = ry + rh * rnd(i + 50), r = Math.min(b - 1, Math.floor((dy - ry) / bh)), [u, v] = bahn(r), da = r < zeile || r === zeile && (dx - u) * Math.sign(v - u) < rest * Math.abs(v - u); if (!da) dot(dx, dy, U * .45, '#2f251c'); }
        at(hx, hy, bh * .62, 0, 1, () => { g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 12; dot(0, 0, 1, '#eef0f1'); g.shadowBlur = 0; g.strokeStyle = '#aab0b5'; g.lineWidth = .07; g.beginPath(); g.arc(0, 0, .82, 0, 7); g.stroke(); dot(0, -.15, .26, '#33373e'); dot(0, .5, .09, GREEN); }); }
      g.restore(); const e = back(kk(.05, .17)), z = Math.min(ph * .3, pw * .24); baustein(n, l + z * .12, o + z * .12, z * e, 1, (1 - Math.min(1, e)) * -.5); g.restore();
    },
    fehlt() {
      const z = tall ? W * .19 : H * .16, gx = tall ? cx() : W * .33, gy = H * (tall ? .2 : .31), d = z * 1.1, da = io(k(.5, .62)), an = back(k(.6, .67)), froh = back(k(.72, .9)), pxx = tall ? cx() : W * .7, pyy = H * (tall ? .555 : .52), ph = H * (tall ? .15 : .32);
      glow(gx, gy, d * 3, '127,196,169', .14 + .1 * k(.6, .7)); const R = ['einkauf', 'luft', 'robbi', 'essen', null, 'wecker', 'vertrag', 'buch', 'abfall'];
      R.forEach((n, i) => { const x = gx + (i % 3 - 1) * d, y = gy + (Math.floor(i / 3) - 1) * d, e = back(k(.01 + i * .008, .06 + i * .008)); if (n) baustein(n, x, y, z * e, 1); else if (an < .05) loch(x, y, z * (1 + Math.sin(s * 4) * .03), k(.06, .1), WARM); });
      topf(pxx, pyy, ph, clamp(froh) + Math.sin(s * 5) * .015 * k(.72, .9)); if (froh > 0) glow(pxx, pyy - ph * .5, ph * 1.3, '127,196,169', .16 * clamp(froh));
      for (let i = 0; i < 7; i++) { const q = k(.67 + i * .018, .74 + i * .018); if (q > 0 && q < 1) { const tx = pxx + (rnd(i) - .5) * ph * .9, ty = pyy - ph * 1.35 + q * q * ph * 1; at(tx, ty, ph * .035, 0, 1 - q * q, () => { g.fillStyle = BLUE; g.beginPath(); g.moveTo(0, -1.8); g.quadraticCurveTo(1.3, 0, 0, 1); g.quadraticCurveTo(-1.3, 0, 0, -1.8); g.fill(); }); } }
      const w = Math.min(W * .88, U * 100), f = passend(S.wunsch, U * (tall ? 4.6 : 4), w - U * 20, 500), y = H * (tall ? .645 : flach ? .62 : .645), h = Math.max(f * 2.3, U * 8), a = k(.14, .18) * (1 - k(.52, .56)), txt = S.wunsch.slice(0, Math.floor(S.wunsch.length * k(.19, .44)));
      if (a > 0) { g.save(); g.globalAlpha = a; box(cx() - w / 2, y - h / 2, w, h, h * .3, '#1d1f25', 'rgba(255,255,255,.22)', 1.5); type(txt, cx() - w / 2 + U * 4, y, f, INK, 500); const e = g.measureText(txt).width; if (txt.length < S.wunsch.length) { g.fillStyle = GREEN; g.fillRect(cx() - w / 2 + U * 4.6 + e, y - f * .55, f * .08, f * 1.1); } dot(cx() + w / 2 - h * .55, y, h * .32 * (1 - .2 * k(.46, .475) * (1 - k(.475, .49))), k(.44, .45) ? GREEN : '#3a3d45'); g.strokeStyle = '#10231c'; g.lineWidth = h * .055; g.lineCap = g.lineJoin = 'round'; const ax = cx() + w / 2 - h * .55, r = h * .32; g.beginPath(); g.moveTo(ax, y + r * .45); g.lineTo(ax, y - r * .45); g.moveTo(ax - r * .38, y - r * .08); g.lineTo(ax, y - r * .45); g.lineTo(ax + r * .38, y - r * .08); g.stroke(); g.restore(); }
      if (da > 0) { const x = mix(cx(), gx, da), yy = mix(y, gy, da) - Math.sin(da * 3.14) * H * .05; if (an <= 0 || an > 0) { if (da < 1) glow(x, yy, z * 1.4, '127,196,169', .6); baustein('pflanze', x, yy, z * (an > 0 ? mix(1.25, 1, an) : mix(.3, 1.25, da)), k(.5, .53), (1 - da) * 1.2); } }
    },
    ideen() {
      const n = tall ? 7 : 13, m = tall ? 13 : 9, N = n * m, L = []; for (let i = 0; i < N; i++) { const c = i % n - (n - 1) / 2, r = Math.floor(i / n) - (m - 1) / 2; L.push([c, r, Math.hypot(c, r * (tall ? .6 : 1.3)) + rnd(i) * .5, i]); } L.sort((a, b) => a[2] - b[2]);
      const klein = Math.max(W / n, H / m) * 1.02, gr = Math.min(W * .3, H * .3), z = gr * Math.pow(klein / gr, io(k(.12, .8))), mx = cx(), my = H * mix(tall ? .42 : .43, .5, io(k(.4, .8))); glow(mx, my, Math.max(W, H) * .6, '255,170,90', .16);
      L.forEach(([c, r, , i], j) => { const a = .01 + .74 * Math.pow(j / N, .42), e = k(a, a + .045); if (!e) return; const x = mx + c * z, y = my + r * z; if (x < -z || x > W + z || y < -z || y > H + z) return; const nm = NAMEN[j < 15 ? [4, 5, 9, 6, 8, 7, 14, 11, 3, 0, 1, 2, 12, 13, 10][j] : Math.floor(rnd(i + 60) * 15)]; baustein(nm, x, y - (1 - out(e)) * z * .8, z * .9 * mix(1.5, 1, out(e)), e, (1 - out(e)) * (rnd(i) - .5), true); });
      const d = io(k(.46, .56)); if (d) { const q = g.createLinearGradient(0, H * (tall ? .5 : .48), 0, H * .7); q.addColorStop(0, 'rgba(10,11,14,0)'); q.addColorStop(1, `rgba(10,11,14,${.95 * d})`); g.fillStyle = q; g.fillRect(0, H * .45, W, H * .55); }
    },
    schluss() {
      const h = H * (tall ? .43 : .68), by = H * (tall ? .5 : .82), x = W * (tall ? .32 : .17), y = by - h / 2 - h * .013, pw = W * (tall ? .4 : .19), e = io(k(0, .12)); glow(W * (tall ? .5 : .28), by, Math.max(W, H) * .6, '255,160,70', .3 * e);
      g.save(); g.globalAlpha = e; regal(W * (tall ? .5 : .28), by, W * (tall ? 1.1 : .56)); pc(W * (tall ? .75 : .385), by - pw * .1175, pw, 1, .3 + Math.sin(s * 1.6) * .3); handy(x, y, h, kopf); g.restore();
      ['einkauf', 'luft', 'robbi', 'pflanze', 'essen', 'aemtli', 'vorrat', 'vertrag', 'velo', 'verliehen', 'wecker'].forEach((n, i) => { const F = feld(i, x, y, h), q = io(k(.02 + i * .02, .2 + i * .02)), an = rnd(i) * 6.28; baustein(n, mix(W / 2 + Math.cos(an) * W * .6, F.x, q), mix(H / 2 + Math.sin(an) * H * .6, F.y, q), mix(U * 22, F.z, q), Math.min(1, q * 3), (1 - q) * 2); });
      const F = feld(11, x, y, h); loch(F.x, F.y, F.z * (1 + Math.sin(s * 3.2) * .05), k(.42, .5), WARM);
    }
  };
  film(document.getElementById('film-clara'), SZENEN, bild);
}
