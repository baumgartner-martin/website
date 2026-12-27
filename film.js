// Film "Hol deine Daten nach Hause". Braucht film_kern.js.
{
  /* ===== DREHBUCH: hier Texte, Dauer und Reihenfolge ändern =====
     sek  = Dauer der Szene. Alles danach rutscht von selbst nach.
     text = [Beginn (0 bis 1, Anteil der Szene), Text]. Jeder Text bleibt bis zum nächsten, Umbruch automatisch.
     name = kleine Zeile darunter (Programm), nameAb = ab wann sie erscheint. seite = Text links neben dem Bild. */
  const SZENEN = [
    { id: 'problem',   sek: 7,  text: [], meldungen: ['Speicher voll.', 'Abo verlängern?', 'Neue Nutzungsbedingungen.', 'Preis steigt ab Januar.', 'Bitte neu anmelden.', 'Jetzt upgraden!'] },
    { id: 'wolken',    sek: 5,  text: [[.05, 'Deine Daten.'], [.42, 'Bei allen, nur nicht bei dir.']] },
    { id: 'rechner',   sek: 6,  text: [[.3, 'Hol sie nach Hause.']] },
    { id: 'immich',    sek: 6,  text: [[.04, 'Deine Fotos.'], [.48, 'Automatisch gesichert.']], name: 'Das Programm dafür heisst Immich.' },
    { id: 'nextcloud', sek: 5,  text: [[.04, 'Dateien und Kalender.'], [.5, 'Überall gleich.']], name: 'Das Programm dafür heisst Nextcloud.' },
    { id: 'paperless', sek: 5,  text: [[.06, 'Nie mehr Ordner wälzen.']], name: 'Das Programm dafür heisst Paperless.', suche: 'Garantie' },
    { id: 'pihole',    sek: 4,  text: [[.04, 'Werbung?'], [.45, 'Weg.']], name: 'Das Programm dafür heisst Pi-hole.', nameAb: .5 },
    { id: 'robbi',     sek: 8,  text: [[.03, 'Dein Saugroboter'], [.28, 'kennt jeden Raum.'], [.64, 'Die Karte bleibt hier.']], name: 'Ohne Server des Herstellers.', nameAb: .66 },
    { id: 'app',       seite: true, sek: 18, text: [[.63, 'Eine Liste. Zwei Handys.'], [.84, 'Deine eigene App.']], auftakt: 'Und was es nicht gibt, baust du dir.', wunsch: 'Ich will eine Einkaufsliste für uns beide.', bau: ['Liste anlegen', 'Mengen erkennen: 2 Milch', 'Nach Regal sortieren', 'Auf beiden Handys zeigen'], einkauf: ['Milch', 'Brot', 'Eier', 'Äpfel', 'Kaffee', 'Tomaten'] },
    { id: 'tunnel',    sek: 5,  text: [[.05, 'Unterwegs dabei.'], [.5, 'Für Fremde unsichtbar.']] },
    { id: 'weg',       sek: 12, text: [], stufen: [['Ein kleiner Computer', 'gebraucht reicht völlig'], ['Such dir etwas aus', 'Fotos, Kalender, Saugroboter'], ['Gut absichern', 'Kopie und privater Zugang'], ['Deine eigene App', 'du beschreibst, KI hilft bauen']] },
    { id: 'schluss',   sek: 6,  text: [] }
  ];

  /* ===== SZENEN: je eine Funktion, unabhängig voneinander ===== */
  const bild = {
    problem() {
      const h = tall ? H * .6 : H * .8, x = cx(), y = H * .47, w = h * .478, n = 22, z = 1 + p * .06;
      g.save(); g.translate(x, y); g.scale(z, z); g.rotate(Math.sin(s * 26) * .012 * k(.45, .9)); g.translate(-x, -y); glow(x, y, h * .8, '90,120,170', .22);
      handy(x, y, h, (a, b, c, d) => { const q = g.createLinearGradient(0, b, 0, b + d); q.addColorStop(0, '#26344a'); q.addColorStop(1, '#141820'); g.fillStyle = q; g.fillRect(a, b, c, d); type('07:42', x, b + d * .13, c * .2, INK, 300, 'center'); });
      for (let i = 0; i < n; i++) {
        const a = .08 + .8 * Math.sqrt(i / n), e = back(clamp((p - a) * S.sek / .28)); if (p < a) continue; const inside = i < 5;
        const cw = inside ? w * .92 : Math.min(W * .74, U * mix(46, 62, rnd(i))), ch = cw * .215;
        const mx = inside ? x : W * mix(.14, .86, i * .7548 % 1), my = inside ? y - h * .27 + i * ch * 1.14 : H * mix(.1, .84, (i * .5698 + .3) % 1);
        at(mx, my, e, inside ? 0 : (rnd(i + 60) - .5) * .16, 1, () => { g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 18; box(-cw / 2, -ch / 2, cw, ch, ch * .26, '#eceae5'); g.restore(); const c = [RED, WARM, BLUE, '#a08bd0'][i % 4]; box(-cw / 2 + ch * .2, -ch * .3, ch * .6, ch * .6, ch * .15, c); type('!', -cw / 2 + ch * .5, 0, ch * .42, '#fff', 800, 'center');
          const m = S.meldungen[i % S.meldungen.length]; let f = ch * .34; g.font = `650 ${f}px ${FONT}`; const mw = g.measureText(m).width, free = cw - ch * 1.25; if (mw > free) f *= free / mw; type(m, -cw / 2 + ch, 0, f, '#1d1d1f', 650); });
      }
      g.restore(); g.fillStyle = `rgba(10,11,14,${k(.95, 1)})`; g.fillRect(0, 0, W, H);
    },
    wolken() {
      const x = cx(), y = H * (tall ? .52 : .53), ph = U * (tall ? 46 : 38), cl = tall ? [[.22, .2, 34], [.52, .11, 40], [.8, .22, 34]] : [[.2, .24, 32], [.5, .14, 38], [.8, .25, 33]], dark = 1 - k(.9, 1);
      g.save(); g.globalAlpha = dark; handy(x, y, ph, (a, b, c, d) => { g.fillStyle = '#1b212b'; g.fillRect(a, b, c, d); for (let i = 0; i < 12; i++) if (p < .05 + i * .05) kachel(i, a + c * (.2 + i % 3 * .3), b + d * (.2 + Math.floor(i / 3) * .2), c * .24); });
      for (let i = 0; i < 30; i++) { const a = .05 + i * .022, q = k(a, a + .34); if (q <= 0 || q >= 1) continue; const c = cl[i % 3], e = io(q); kachel(i, mix(x + (rnd(i) - .5) * ph * .3, c[0] * W, e) + Math.sin(q * 3.1) * (rnd(i + 5) - .5) * U * 34, mix(y - ph * .1, c[1] * H, Math.pow(q, .8)), U * mix(6, 11, Math.sin(q * 3.1)), (rnd(i + 9) - .5) * 2 * q, 1 - k(a + .29, a + .34)); }
      cl.forEach(([a, b, c], i) => wolke(a * W + Math.sin(s * .8 + i * 2) * U, b * H, U * c * (1 + .12 * k(.1, .8)))); g.restore();
    },
    rechner() {
      const x = cx(), y = H * (tall ? .47 : .52), w = Math.min(W * .62, U * 66), on = k(.14, .17), n = 24, floor = y + w * .1175; let pulse = Math.exp(-Math.max(0, p - .15) * 14) * on, hop = 0;
      for (let i = 0; i < n; i++) { const hit = .46 + i * .018; if (p > hit) { const e = Math.exp(-(p - hit) * 26); pulse = Math.max(pulse, e); hop = Math.max(hop, e); } }
      const z = mix(1.12, 1, out(k(0, .9))); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); // Kamera fährt langsam zurück
      glow(x, H * .7, Math.max(W, H) * .7, '255,150,60', .24 * io(k(.15, .8))); regal(x, floor, W * 1.2);
      const licht = mix(.12, 1, io(k(.15, .4))); g.save(); g.globalAlpha = licht; pflanze(x - w * .5 - U * 11, floor, U * 20); tasse(x + w * .5 + U * 10, floor, U * 7); g.restore();
      const r = k(.15, .36); if (r > 0 && r < 1) { g.save(); g.globalAlpha = (1 - r) * .7; g.strokeStyle = WARM; g.lineWidth = U * .7 * (1 - r) + .5; g.beginPath(); g.arc(x + w * .4, y, out(r) * U * 60, 0, 7); g.stroke(); g.restore(); }
      pc(x, y + hop * U * .35, w, on, pulse);
      for (let i = 0; i < n; i++) { const b = .46 + i * .018, d = i % 2 ? 1 : -1, q = k(b - .22, b);
        if (q > 0 && q < 1) { const e = io(q); kachel(i, mix(x + d * W * (.12 + rnd(i) * .42), x, e), mix(-U * 8, y - w * .1, q * q), U * mix(17, 4, e), d * (1 - e) * .7, 1 - k(b - .025, b)); }
        const f = k(b, b + .09); if (f > 0 && f < 1) for (let j = 0; j < 4; j++) { const an = Math.PI * (1.12 + (j + rnd(i * 4 + j)) * .19), l = out(f) * U * 13; at(x + Math.cos(an) * l, y - w * .115 + Math.sin(an) * l, 1, 0, 1 - f, () => dot(0, 0, U * .45, WARM)); } }
      for (let i = 0; i < 26; i++) { const f = (rnd(i) + s * .05) % 1; at(W * rnd(i + 40) + Math.sin(s + i) * U, H * (1 - f), 1, 0, .4 * Math.sin(f * 3.14) * k(.2, .5), () => dot(0, 0, U * (.15 + rnd(i + 9) * .25), WARM)); }
    },
    immich() {
      const m = io(k(.42, .58)), sz = U * (tall ? 19 : 15), gw = sz * 4.5, x0 = mix(cx(), tall ? cx() : W * .32, m), y0 = mix(vy(), tall ? H * .22 : vy(), m), sc = mix(1, tall ? .78 : .92, m); glow(x0, y0, gw * .8, '255,160,110', .16);
      at(x0, y0, sc, 0, 1, () => { for (let i = 0; i < 12; i++) { const a = i * .026, q = k(a, a + .1), e = back(q); if (!q) continue; at((i % 4 - 1.5) * sz * 1.1, (Math.floor(i / 4) - 1) * sz * 1.1 - (1 - q) * H * .5, sz / 100, (1 - e) * (rnd(i) - .5) * 2, 1, () => { photo(i * 3 + Math.floor(i / 4)); }); if (p > a + .16) { const q2 = k(a + .16, a + .2), hx = (i % 4 - 1.5) * sz * 1.1 + sz * .34, hy = (Math.floor(i / 4) - 1) * sz * 1.1 + sz * .34; at(hx, hy, q2, 0, 1, () => { dot(0, 0, sz * .11, GREEN); g.strokeStyle = '#123127'; g.lineWidth = sz * .03; g.beginPath(); g.moveTo(-sz * .045, 0); g.lineTo(-sz * .01, sz * .04); g.lineTo(sz * .05, -sz * .04); g.stroke(); }); } } });
      if (m) { const w = U * (tall ? 66 : 54), h = U * (tall ? 42 : 47), x = tall ? cx() : W * .7, y = tall ? H * .49 : vy(); at(x + (1 - m) * W * .4, y, 1, 0, m, () => { g.save(); box(-w / 2, -h / 2, w, h, U * 2, '#cfe0d2'); g.clip(); g.fillStyle = '#8fc0d8'; g.beginPath(); g.moveTo(-w / 2, h * .1); g.bezierCurveTo(-w * .2, -h * .15, -w * .1, h * .4, w * .15, h * .15); g.bezierCurveTo(w * .3, 0, w * .3, h * .5, w / 2, h * .3); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = U * .7; g.beginPath(); g.moveTo(-w / 2, -h * .3); g.quadraticCurveTo(0, 0, w * .1, -h / 2); g.moveTo(-w * .1, -h * .17); g.lineTo(w / 2, -h * .05); g.stroke(); g.restore();
          [[-.3, -.12, 0], [.06, -.2, 2], [.32, .02, 4], [-.05, .24, 1]].forEach(([a, b, i], n) => { const e = back(k(.58 + n * .05, .66 + n * .05)); at(a * w, b * h, e, 0, 1, () => { const r = U * 5; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-r * .4, r * .8); g.lineTo(0, r * 1.7); g.lineTo(r * .4, r * .8); g.fill(); box(-r, -r, 2 * r, 2 * r, r * .3, '#fff'); at(0, 0, r * 1.75 / 100, 0, 1, () => photo(i)); }); }); }); }
    },
    nextcloud() {
      const lx = tall ? cx() : W * .36, ly = tall ? H * .22 : H * .37, lw = U * (tall ? 66 : 68), hx = tall ? cx() : W * .74, hy = tall ? H * .52 : H * .4, hh = U * (tall ? 44 : 56), q = io(k(.12, .4)), da = k(.38, .42), e1 = back(k(.55, .64)), e2 = back(k(.62, .71)); glow(W / 2, vy(), U * 70, '127,182,221', .16);
      const ordner = r => { box(-r, -r * .8, r * .9, r * .5, r * .12, '#4d87b0'); box(-r, -r * .58, r * 2, r * 1.35, r * .14, BLUE); };
      const termin = (x, y, w, e) => at(x, y, e, 0, 1, () => { box(-w / 2, -w * .13, w, w * .26, w * .05, '#f4f1ea'); box(-w / 2, -w * .13, w * .045, w * .26, w * .02, RED); type('Sa, 14 Uhr', -w * .4, -w * .05, w * .08, '#77736b', 600); type('Grillen im Garten', -w * .4, w * .055, passend('Grillen im Garten', w * .095, w * .84), '#1d1d1f', 700); });
      const sx = lx - lw * .14, sy = ly - lw * .04, zx = hx, zy = hy - hh * .2;
      laptop(lx, ly, lw, (x, y, w, h) => { for (let i = 0; i < 3; i++) at(x + w * (.13 + i * .15), y + h * .18, U * 3.4, 0, 1, () => ordner(1)); termin(x + w * .7, y + h * .68, w * .48, e1); kachel(0, sx, sy + lw * .06, lw * .19); });
      handy(hx, hy, hh, (x, y, w, h) => { g.fillStyle = '#1a2530'; g.fillRect(x, y, w, h); for (let i = 0; i < 2; i++) at(x + w * (.28 + i * .44), y + h * .11, w * .12, 0, 1, () => ordner(1)); kachel(0, zx, zy + hh * .06, w * .5, 0, da); termin(hx, y + h * .75, w * .88, e2); });
      if (q > 0 && q < 1) { g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 25; kachel(0, mix(sx, zx, q), mix(sy + lw * .06, zy + hh * .06, q) - Math.sin(q * 3.1416) * U * 14, U * mix(13, 14, q) * (1 + Math.sin(q * 3.1416) * .4), Math.sin(q * 6.28) * .12); g.restore(); }
    },
    paperless() {
      const dh = U * (tall ? 74 : 60), dw = dh * .74, dx = cx(), dy = tall ? H * .37 : H * .375, sx = tall ? W * .2 : W * .22, sy = tall ? H * .6 : H * .5; glow(dx, dy, dh, '150,190,220', .15);
      for (let i = 0; i < 14; i++) { const fly = io(k(.04 + i * .02, .2 + i * .02)), j = 13 - i; if (fly >= 1) continue; const px = mix(sx + (rnd(j) - .5) * U * 5, dx, fly), py = mix(sy - j * U * 1.5, dy, fly); at(px, py, U * mix(.3, .5, fly), mix((rnd(j + 5) - .5) * .5, 0, fly), 1 - k(.17 + i * .02, .2 + i * .02), brief); }
      at(dx, dy, 1, 0, k(.1, .2), () => { g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; box(-dw / 2, -dh / 2, dw, dh, U, '#f3f5f7'); g.restore(); box(-dw * .4, -dh * .42, dw * .4, dh * .035, 3, '#4c7ea6'); for (let r = 0; r < 11; r++) if (r !== 6) box(-dw * .4, -dh * .32 + r * dh * .065, dw * (r % 4 === 3 ? .5 : .8 - r % 3 * .05), dh * .02, 2, '#b3bfca');
        const y = -dh * .32 + 6 * dh * .065 + dh * .01, f = dh * .045; g.font = `700 ${f}px ${FONT}`; const w = g.measureText(S.suche).width, h = k(.72, .78); g.fillStyle = 'rgba(255,180,94,.85)'; g.fillRect(-dw * .41, y - f * .72, (w + dw * .02) * h, f * 1.44); type(S.suche, -dw * .4, y, f, '#1d1d1f', 700); box(-dw * .4 + w + dw * .05, y - dh * .01, dw * .25, dh * .02, 2, '#b3bfca');
        const sc = k(.24, .46); if (sc > 0 && sc < 1) { const yy = mix(-dh / 2, dh / 2, sc), q = g.createLinearGradient(0, yy - dh * .16, 0, yy); q.addColorStop(0, 'rgba(127,196,169,0)'); q.addColorStop(1, 'rgba(127,196,169,.5)'); g.fillStyle = q; g.fillRect(-dw / 2, yy - dh * .16, dw, dh * .16); g.fillStyle = GREEN; g.fillRect(-dw * .53, yy, dw * 1.06, U * .5); }
        const m = io(k(.48, .7)); if (m) lupe(mix(dw * .55, -dw * .4 + w + dh * .1, m) + Math.sin(m * 6.28) * dw * .12, mix(-dh * .5, y + dh * .03, m), dh * .085); });
    },
    pihole() {
      const w = U * (tall ? 86 : 92), h = U * (tall ? 92 : 58), x = cx(), y = tall ? H * .38 : H * .39, L = x - w / 2, T = y - h / 2; glow(x, y, w * .7, '232,112,95', .16 * (1 - k(.45, .7)));
      box(L, T, w, h, U * 1.8, '#f4f1ea'); g.save(); g.clip(); g.fillStyle = '#d8d4cb'; g.fillRect(L, T, w, U * 5.5); g.restore(); [RED, WARM, GREEN].forEach((c, i) => dot(L + U * (3 + i * 2.6), T + U * 2.75, U * .85, c)); box(L + U * 13, T + U * 1.2, w - U * 17, U * 3.1, U * 1.5, '#f4f1ea');
      box(L + w * .06, T + h * .17, w * .5, h * .06, 4, '#3a3a3f'); at(L + w * .06 + U * 11, T + h * .3 + U * 11, U * .22, 0, 1, () => photo(2)); const lines = Math.floor(h * .6 / (U * 4)); for (let r = 0; r < lines; r++) box(L + w * .06 + (r < 6 ? U * 25 : 0), T + h * .3 + r * U * 4, (r < 6 ? w * .88 - U * 25 : w * .88) * (r % 4 === 3 ? .6 : 1), U * 1.4, 2, '#b9b4aa');
      [[.62, .13, .35, .2], [.5, .42, .46, .3], [.04, .72, .56, .22], [.2, .3, .28, .26]].forEach(([a, b, c, d], n) => { const e = back(k(.02 + n * .06, .1 + n * .06)), q = k(.44 + n * .07, .62 + n * .07), bw = w * c, bh = h * d, bx = L + w * (a + c / 2), by = T + h * (b + d / 2);
        if (!q) at(bx, by, e * (1 + Math.sin(s * 9 + n) * .015), 0, 1, () => { box(-bw / 2, -bh / 2, bw, bh, 6, n % 2 ? '#7a5bd0' : RED); g.font = `800 10px ${FONT}`; const f = Math.min(bh * .4, bw * .82 / g.measureText('WERBUNG').width * 10); type('WERBUNG', 0, 0, f, '#fff', 800, 'center'); });
        else if (q < 1) for (let i = 0; i < 16; i++) { const cxx = (i % 4 - 1.5) / 4 * bw, cyy = (Math.floor(i / 4) - 1.5) / 4 * bh, f = 1 + out(q) * 1.8; at(bx + cxx * f, by + cyy * f + q * q * U * 14, 1, (rnd(i + n) - .5) * 5 * q, 1 - q, () => { g.fillStyle = n % 2 ? '#7a5bd0' : RED; g.fillRect(-bw / 9, -bh / 9, bw / 4.5, bh / 4.5); }); } });
    },
    robbi() {
      const w = U * (tall ? 84 : 94), h = U * (tall ? 66 : 44), x = cx(), y = H * (tall ? .4 : .445), L = x - w / 2, T = y - h / 2, zu = io(k(.62, .72)), X = a => L + w * a, Y = b => T + h * b;
      glow(x, y, w * .75, '127,196,169', .1 + .14 * zu); box(L, T, w, h, U * 1.5, '#1c1e24', zu ? GREEN : '#6a6d78', U * mix(.8, 1.2, zu));
      // Grundriss: Wand mit Tür, Sofa, Bett
      g.fillStyle = '#6a6d78'; g.fillRect(X(.55), T, U * .8, h * .42); g.fillRect(X(.55), Y(.64), U * .8, h * .36); box(X(.06), Y(.68), w * .36, h * .22, U * 1.6, '#343741'); box(X(.68), Y(.07), w * .26, h * .3, U * 1.6, '#343741'); box(X(.7), Y(.1), w * .22, h * .08, U, '#4a4e5a');
      // Der Roboter fährt und zeichnet dabei die Karte
      const weg = [[.08, .13], [.48, .13], [.48, .3], [.08, .3], [.08, .48], [.48, .48], [.48, .53], [.92, .53], [.92, .7], [.65, .7], [.65, .86], [.92, .86]].map(([a, b]) => [X(a), Y(b)]);
      const len = weg.slice(1).map((v, i) => Math.hypot(v[0] - weg[i][0], v[1] - weg[i][1])); let rest = len.reduce((a, b) => a + b, 0) * k(.03, .92), rx = weg[0][0], ry = weg[0][1];
      g.beginPath(); g.moveTo(rx, ry); for (let i = 0; i < len.length && rest > 0; i++) { const f = Math.min(1, rest / len[i]); rx = mix(weg[i][0], weg[i + 1][0], f); ry = mix(weg[i][1], weg[i + 1][1], f); g.lineTo(rx, ry); rest -= len[i]; }
      g.lineJoin = g.lineCap = 'round'; g.strokeStyle = 'rgba(127,196,169,.32)'; g.lineWidth = U * 4.6; g.stroke(); dot(rx, ry, U * 3.4, '#f4f1ea'); dot(rx, ry, U * 2.7, '#d8d4cb'); dot(rx, ry, U * 1, GREEN);
      // Die Karte will in eine fremde Wolke, dann ist Schluss damit
      const wx = x, wy = T - U * (tall ? 13 : 10), da = out(k(.24, .32)) * (1 - zu); wolke(wx, wy, U * (tall ? 30 : 22), da);
      if (p > .3 && p < .64) for (let i = 0; i < 7; i++) { const f = (s * .55 + i / 7) % 1; g.save(); g.globalAlpha = da * Math.sin(f * 3.14); dot(mix(rx, wx, f), mix(ry, wy, f), U * .9, RED); g.restore(); }
      if (zu) at(wx, wy, back(k(.64, .76)), 0, 1, () => schild(0, 0, U * (tall ? 8 : 6.5)));
    },
    app() {
      title(S.auftakt.split(/(?<=,) /), .01, .15, cx(), H * .46, gross());
      // Der Wunsch wird getippt und abgeschickt
      if (p > .15 && p < .345) {
        const weg = io(k(.315, .345)), a = Math.min(k(.15, .17), 1 - weg), w = Math.min(W * .88, U * 105), y = H * .45, txt = S.wunsch.slice(0, Math.floor(S.wunsch.length * k(.17, .285))), f = U * (tall ? 6.4 : 5), h = U * 10 + (tall ? 3 : 2) * f * 1.35;
        g.save(); g.globalAlpha = a; g.translate(W / 2, y - weg * U * 14); g.scale(1 - weg * .25, 1 - weg * .25); g.translate(-W / 2, -y); g.font = `500 ${f}px ${FONT}`; const rows = ['']; txt.split(' ').forEach(v => { const n = rows.length - 1, c = rows[n] ? rows[n] + ' ' + v : v; if (g.measureText(c).width > w - U * 22) rows.push(v); else rows[n] = c; });
        glow(W / 2, y, w * .6, '127,196,169', .2); box(W / 2 - w / 2, y - h / 2, w, h, U * 4, '#1d1f25', 'rgba(255,255,255,.22)', 1.5);
        rows.forEach((r, i) => { const yy = y - h / 2 + U * 5 + f * (.67 + i * 1.35); type(r, W / 2 - w / 2 + U * 5, yy, f, INK, 500); if (i === rows.length - 1 && (txt.length < S.wunsch.length || Math.floor(s * 2.5) % 2 === 0)) { const e = g.measureText(r).width; g.fillStyle = GREEN; g.fillRect(W / 2 - w / 2 + U * 5.6 + e, yy - f * .55, f * .08, f * 1.1); } });
        const an = k(.285, .295), druck = k(.3, .31) - k(.31, .32), r = U * 4.6 * (1 - druck * .18), ax = W / 2 + w / 2 - U * 8, ay = y + h / 2 - U * 8, ri = k(.305, .34); if (ri) at(ax, ay, 1, 0, (1 - ri) * .6, () => { g.strokeStyle = GREEN; g.lineWidth = U * .6; g.beginPath(); g.arc(0, 0, U * (4.6 + out(ri) * 9), 0, 7); g.stroke(); });
        dot(ax, ay, r, an ? GREEN : '#3a3d45'); g.strokeStyle = '#10231c'; g.lineWidth = U * .9; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(ax, ay + r * .45); g.lineTo(ax, ay - r * .45); g.moveTo(ax - r * .38, ay - r * .08); g.lineTo(ax, ay - r * .45); g.lineTo(ax + r * .38, ay - r * .08); g.stroke(); g.restore();
      }
      if (p < .335) return;
      const zwei = io(k(.62, .67)) * (1 - io(k(.815, .85))), ph = mix(tall ? H * .56 : H * .78, tall ? Math.min(H * .43, W * .9) : H * .66, zwei), pw = ph * .478, px = mix(tall ? cx() : W * .7, W * (tall ? .27 : .615), zwei), py = tall ? H * .37 : H * .46, px2 = W * (tall ? .73 : .855);
      const fertig = io(k(.58, .61)), bau = 1 - k(.565, .59), zeig = io(k(.835, .86)); glow(px, py, ph * .75, '127,196,169', .1 + .16 * fertig);
      // Bauteile im Handy: je Schritt ein Teil
      const teile = [[.05, .06, .9, .13], [.05, .22, .9, .2], [.05, .45, .9, .2], [.05, .68, .9, .2]], ab = i => .37 + i * .048;
      const haken = [[0, .69, 0], [1, .728, 1], [2, .766, 0]]; // Zeile, Zeitpunkt, auf welchem Handy getippt
      const liste = (nr, x, y, w, h) => { const f = w * .078; type('Wocheneinkauf', x + w * .07, y + h * .1, f * 1.2, INK, 750); S.einkauf.forEach((l, i) => { const yy = y + h * (.2 + i * .105), hk = haken.find(v => v[0] === i), t0 = hk ? hk[1] + (hk[2] === nr ? 0 : .01) : 9, e = back(k(t0, t0 + .012)), ist = p > t0; box(x + w * .05, yy - h * .043, w * .9, h * .086, w * .04, ist ? '#1b2c27' : '#1f2226');
          const bx = x + w * .15; g.beginPath(); g.arc(bx, yy, f * .55, 0, 7); g.strokeStyle = ist ? GREEN : '#6a6e76'; g.lineWidth = f * .1; g.stroke(); if (ist) at(bx, yy, e, 0, 1, () => { dot(0, 0, f * .55, GREEN); g.strokeStyle = '#10231c'; g.lineWidth = f * .15; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-f * .24, 0); g.lineTo(-f * .06, f * .2); g.lineTo(f * .26, -f * .2); g.stroke(); }); type(l, x + w * .27, yy, f, ist ? '#7d8a85' : INK, 600); if (ist) { const m = g.measureText(l).width; g.fillStyle = '#7d8a85'; g.fillRect(x + w * .27, yy, m * k(t0, t0 + .015), Math.max(1, f * .08)); }
          if (hk && hk[2] === nr) { const tp = k(t0 - .012, t0 + .02); if (tp > 0 && tp < 1) at(bx, yy, 1, 0, Math.sin(tp * 3.14) * .5, () => dot(0, 0, f * (.7 + tp), '#fff')); } }); };
      const pos = [.89, .935].reduce((a, b) => a + io(k(b, b + .025)), 0), rein = out(k(.335, .37));
      handy(px, py + (1 - rein) * H * .6, ph, (x, y, w, h) => {
        if (bau) teile.forEach(([a, b, c, d], i) => { const e = back(k(ab(i) + .04, ab(i) + .055)); at(x + w * (a + c / 2), y + h * (b + d / 2), e, 0, bau, () => { box(-w * c / 2, -h * d / 2, w * c, h * d, w * .04, '#1f2a28', GREEN, 1.5); box(-w * c * .42, -h * .02, w * c * .4, h * .014, 3, '#5f8d7d'); box(-w * c * .42, h * .015, w * c * .65, h * .012, 3, '#3a4643'); }); });
        g.save(); g.globalAlpha *= fertig * (1 - zeig); if (fertig && zeig < 1) liste(0, x, y, w, h); g.restore();
        if (zeig) { g.save(); g.globalAlpha *= zeig; [0, 2, 3].forEach((im, i) => { if (Math.abs(i - pos) < 1) shot(im, x + (i - pos) * w, y, w, h); }); g.restore(); }
      });
      if (zwei > .01) { const xx = px2 + (1 - zwei) * W * .4; g.save(); g.globalAlpha = Math.min(1, zwei * 1.5); handy(xx, py, ph, (x, y, w, h) => liste(1, x, y, w, h)); g.restore();
        haken.forEach(([i, t0, von]) => { const q = k(t0, t0 + .012); if (q > 0 && q < 1) { const a = von ? px2 : px, b = von ? px : px2; glow(mix(a, b, q), py - ph * .5 + ph * (.2 + i * .105), U * 6, '127,196,169', .9); } }); }
      // Bauschritte: abhaken, dann fliegt das Teil ins Handy
      if (bau) { const n = S.bau.length, f = tall ? U * 5.6 : U * 4.4, L = tall ? W * .17 : W * .12, T = tall ? H * .725 : H * .46 - (n - 1) * f * 1.1;
        S.bau.forEach((l, i) => { const a0 = ab(i), e = out(k(a0, a0 + .02)), h = back(k(a0 + .018, a0 + .03)), y = T + i * f * (tall ? 1.6 : 2.2); g.save(); g.globalAlpha = e * bau; g.beginPath(); g.arc(L, y, f * .55, 0, 7); g.strokeStyle = GREEN; g.lineWidth = f * .08; g.stroke(); if (h) at(L, y, h, 0, 1, () => { dot(0, 0, f * .55, GREEN); g.strokeStyle = '#10231c'; g.lineWidth = f * .14; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-f * .24, 0); g.lineTo(-f * .06, f * .2); g.lineTo(f * .26, -f * .2); g.stroke(); }); type(l, L + f * 1.1, y, passend(l, f, tall ? W * .7 : W * .36, 600), INK, 600); g.restore();
          const q = io(k(a0 + .02, a0 + .045)); if (q > 0 && q < 1) { const zy = py - ph / 2 + ph * (teile[i][1] + teile[i][3] / 2), fx = mix(L + f * 3, px, q), fy = mix(y, zy, q) - Math.sin(q * 3.14) * U * 6; glow(fx, fy, U * 9, '127,196,169', .5); box(fx - pw * .3 * q - U * 3, fy - U * 1.6, pw * .6 * q + U * 6, U * 3.2, U, '#2a4a40', GREEN, 1.5); } }); }
      // Fertig: kleiner Freudenmoment
      const ko = k(.585, .69); if (ko > 0 && ko < 1) for (let i = 0; i < 34; i++) { const an = rnd(i) * 6.28, l = out(ko) * U * (24 + rnd(i + 7) * 38); at(px + Math.cos(an) * l, py + Math.sin(an) * l + ko * ko * U * 26, 1, rnd(i + 3) * 6 + ko * 5, 1 - k(.65, .69), () => { g.fillStyle = [WARM, GREEN, RED, BLUE, INK][i % 5]; g.fillRect(-U * .8, -U * .45, U * 1.6, U * .9); }); }
    },
    tunnel() {
      const hx = tall ? cx() : W * .28, hy = tall ? H * .2 : H * .4, fx = tall ? cx() : W * .76, fy = tall ? H * .55 : H * .4, z = U * (tall ? 34 : 38), R = z * .92, ring = out(k(.46, .6)); glow(hx, hy, z * 1.4, '255,170,80', .26);
      const q = out(k(.08, .3)), x0 = tall ? hx : hx + z * .5, y0 = tall ? hy + z * .45 : hy, x1 = tall ? fx : fx - U * 9, y1 = tall ? fy - U * 18 : fy; g.lineCap = 'round'; g.strokeStyle = 'rgba(127,196,169,.25)'; g.lineWidth = U * 5; g.beginPath(); g.moveTo(x1, y1); g.lineTo(mix(x1, x0, q), mix(y1, y0, q)); g.stroke();
      if (q === 1) for (let i = 0; i < 8; i++) { const f = (s * .4 + i / 8) % 1, d = i % 2 ? f : 1 - f; dot(mix(x0, x1, d), mix(y0, y1, d), U * .9, i % 2 ? WARM : GREEN); }
      g.fillStyle = '#23252b'; g.strokeStyle = WARM; g.lineWidth = U * .6; g.lineJoin = 'round'; g.beginPath(); [[-.5, -.08], [0, -.52], [.5, -.08], [.4, -.08], [.4, .42], [-.4, .42], [-.4, -.08]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](hx + a * z, hy + b * z)); g.closePath(); g.fill(); g.stroke(); pc(hx, hy + z * .2, z * .56, 1, .3);
      handy(fx, fy, U * (tall ? 34 : 38), (x, y, w, h) => shot(0, x, y, w, h));
      if (ring) { g.save(); g.globalAlpha = ring; g.strokeStyle = GREEN; g.lineWidth = U * .5; g.setLineDash([U * 1.6, U * 1.4]); g.lineDashOffset = -s * U * 2; g.beginPath(); g.arc(hx, hy, R * mix(1.3, 1, ring), 0, 7); g.stroke(); g.restore();
        for (let i = 0; i < 16; i++) { const a = .5 + rnd(i) * .38, f = k(a, a + .16); if (f <= 0 || f >= 1) continue; const an = (tall ? .75 : .3) * Math.PI + i / 15 * (tall ? 1.5 : 1.4) * Math.PI, hit = clamp((f - .65) / .35), r = f < .65 ? mix(R * 1.9, R * 1.05, f / .65) : R * mix(1.05, 1.3, hit); at(hx + Math.cos(an) * r, hy + Math.sin(an) * r, 1, 0, 1 - hit, () => dot(0, 0, U * (1.2 + hit * 1.5), RED)); } }
    },
    weg() {
      const icon = [(r) => pc(0, 0, r * 2.3), r => { [-1, 0, 1].forEach(i => at(i * r * .5, Math.abs(i) * r * .1, r * 1.05 / 100, i * .16, 1, () => i ? i > 0 ? brief() : photo(1) : kalender())); }, r => schild(0, 0, r * .8), r => handy(0, 0, r * 2.1, (x, y, w, h) => shot(1, x, y, w, h))];
      S.stufen.forEach(([a, b], i) => { const from = .03 + i * .2, e = out(k(from, from + .06)), q = back(k(from + .02, from + .09)), now = p >= from && (p < from + .2 || i === 3); if (!e) return; const lit = now ? 1 : .55;
        if (tall) { const h = H * .185, y = H * .13 + i * h * 1.02, r = U * 9.5; g.save(); g.globalAlpha = e; if (i) { g.fillStyle = 'rgba(255,180,94,.4)'; g.fillRect(W * .19 - 1, y - h * .56, 2, h * .1); } glow(W * .19, y, r * 2.2, '255,170,80', now ? .22 : .06); at(W * .19, y, q, 0, 1, () => icon[i](r)); type(String(i + 1), W * .37, y - U * (b ? 7.5 : 5.5), U * 4.4, WARM, 800); const f = Math.min(...S.stufen.map(v => passend(v[0], U * 6.6, W * .58))); g.globalAlpha = e * mix(.6, 1, lit); type(a, W * .37, y + U * (b ? -.5 : 1.5), f, INK, 700); if (b) type(b, W * .37, y + U * 6.3, passend(b, U * 4.3, W * .58, 500), MUTE, 500); g.restore(); }
        else { const w = W * .205, x = W * .14 + i * W * .24, top = H * (.66 - i * .095), base = H * .86; g.save(); g.globalAlpha = e; glow(x, top - U * 14, U * 28, '255,170,80', now ? .24 : .06); const g2 = g.createLinearGradient(0, top, 0, base); g2.addColorStop(0, now ? '#4a3620' : '#26282e'); g2.addColorStop(1, 'rgba(20,21,25,0)'); g.fillStyle = g2; g.fillRect(x - w / 2, mix(base, top, e), w, base - mix(base, top, e)); g.fillStyle = now ? WARM : '#6b5a44'; g.fillRect(x - w / 2, mix(base, top, e), w, U * .5); at(x, top - U * 12.5, q, 0, 1, () => icon[i](U * 9.5)); type(String(i + 1), x - w * .44, top + U * 5.4, U * 4.6, WARM, 800); const f = Math.min(...S.stufen.map(v => passend(v[0], U * 3.5, w * .9))); type(a, x - w * .44, top + U * 11, f, INK, 700); if (b) type(b, x - w * .44, top + U * 15.5, passend(b, U * 2.7, w * .92, 500), MUTE, 500); g.restore(); } });
    },
    schluss() { const x = cx(), y = H * (tall ? .2 : .17), w = Math.min(W * .5, U * 44), e = io(k(0, .3)); glow(x, H * 1.05, Math.max(W, H) * .8, '255,160,70', .34 * e); g.save(); g.globalAlpha = e; if (!flach) { regal(x, y + w * .1175, W * .8); pflanze(x - w * .5 - U * 8, y + w * .1175, U * 13); tasse(x + w * .5 + U * 7, y + w * .1175, U * 4.6); pc(x, y, w, 1, .3 + Math.sin(s * 1.6) * .3); } g.restore(); }
  };

  film(document.getElementById('film'), SZENEN, bild);
}
