// Gemeinsamer Teil aller Filme: Stil, Werkzeug, Requisiten, Ablauf. Die Szenen stehen in film.js und film_clara.js.
/* ===== STIL ===== */
const BG = '#0a0b0e', WARM = '#ffb45e', GREEN = '#7fc4a9', INK = '#f4f1ea', MUTE = '#a5a29b', BLUE = '#7fb6dd', RED = '#e8705f';
const FILME = [];
const FONT = 'system-ui,-apple-system,"Segoe UI",sans-serif';

/* ===== WERKZEUG ===== */
// Zustand des Films, der gerade zeichnet (wird vor jedem Bild gesetzt)
let g, W = 0, H = 0, tall = false, flach = false, U = 1;
let S, p = 0, s = 0;                       // laufende Szene, Anteil 0 bis 1, Sekunden seit Szenenbeginn
const clamp = v => Math.min(1, Math.max(0, v));
const k = (a, b) => clamp((p - a) / (b - a));  // Fortschritt zwischen zwei Anteilen der Szene
const out = x => 1 - Math.pow(1 - x, 3), io = x => x * x * (3 - 2 * x);
const back = x => { const c = 1.6, y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };
const mix = (a, b, x) => a + (b - a) * x;
const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const at = (x, y, sc, rot, a, f) => { if (a <= 0 || sc === 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(sc, sc); f(); g.restore(); };
function box(x, y, w, h, r, fill, stroke, lw = 1) {
  g.beginPath(); g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
const dot = (x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
function glow(x, y, r, rgb, a) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function type(txt, x, y, size, color, weight = 600, align = 'left', fam = FONT) { g.font = `${weight} ${size}px ${fam}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(txt, x, y); }
// Grosser Text, Wort für Wort. x = Mitte, max = grösste Breite
function title(lines, a, b, x, y, size, max = W * .88) {
  if (p < a || p > b) return;
  g.save(); g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = `750 ${size}px ${FONT}`;
  const wide = Math.max(...lines.map(l => g.measureText(l).width)); if (wide > max) { size *= max / wide; g.font = `750 ${size}px ${FONT}`; }
  const sec = (p - a) * S.sek, rest = (b - p) * S.sek, gone = b >= 1 ? 1 : clamp(rest / .2); let n = 0;
  lines.forEach((l, i) => {
    let px = x - g.measureText(l).width / 2; const py = y + (i - (lines.length - 1) / 2) * size * 1.12;
    l.split(' ').forEach(w => { const e = out(clamp((sec - n++ * .09) / .45)); g.globalAlpha = e * gone; g.fillStyle = INK; g.fillText(w, px, py + (1 - e) * size * .4); px += g.measureText(w + ' ').width; });
  });
  g.restore();
}

// Bricht Text auf die Breite um
function umbruch(txt, size, max) { if (txt.length < 17) return [txt]; if (/[.] /.test(txt)) return txt.split(/(?<=[.]) /); g.font = `750 ${size}px ${FONT}`; const rows = ['']; txt.split(' ').forEach(w => { const n = rows.length - 1, c = rows[n] ? rows[n] + ' ' + w : w; if (rows[n] && g.measureText(c).width > max) rows.push(w); else rows[n] = c; }); return rows; }
function passend(txt, size, max, weight = 700) { g.font = `${weight} ${size}px ${FONT}`; const m = g.measureText(txt).width; return m > max ? size * max / m : size; }

/* ===== REQUISITEN ===== */
const shots = ['start', 'listen', 'wetter', 'robbi'].map(n => { const im = new Image(); im.onload = () => FILME.forEach(f => f()); im.src = `bilder/clara/clara_${n}.jpg`; return im; });
const shot = (i, x, y, w, h) => { const im = shots[i]; if (im.complete && im.naturalWidth) g.drawImage(im, x, y, w, h); };
const LOOK = [['#ffcf8a', '#e8705f', '#6b3a55'], ['#bfe3f2', '#5fa3c7', '#1f5573'], ['#dfeccb', '#8fbf8a', '#2f6350'], ['#3b3566', '#8a5a8f', '#17152e'], ['#fbe3d6', '#f0a48f', '#a8483f']];
// Foto 100 x 100 um die Mitte, i bestimmt Motiv und Farben
function photo(i) {
  const [a, b, c] = LOOK[i % 5], q = g.createLinearGradient(0, -50, 0, 50); q.addColorStop(0, a); q.addColorStop(1, b);
  g.save(); box(-50, -50, 100, 100, 9, q); g.clip(); dot(i % 2 ? -20 : 20, -18, i % 5 === 3 ? 8 : 11, '#fff3d8'); g.fillStyle = c; g.beginPath();
  if (i % 5 === 1) { g.fillRect(-50, 14, 100, 40); g.fillStyle = '#f4f1ea'; g.moveTo(-4, 8); g.lineTo(-4, -26); g.lineTo(20, 8); g.fill(); g.fillRect(-18, 11, 40, 6); }
  else if (i % 5 === 2) { [-34, -8, 22, 44].forEach((x, n) => { g.moveTo(x - 17, 50); g.lineTo(x, -14 + n % 2 * 14); g.lineTo(x + 17, 50); }); g.fill(); }
  else if (i % 5 === 3) { [[-50, 6, 22], [-26, -12, 18], [-6, 14, 24], [20, -4, 16], [38, 12, 14]].forEach(([x, y, w]) => g.fillRect(x, y, w, 60)); g.fillStyle = WARM; [[-42, 16], [-20, 0], [-20, 18], [2, 26], [26, 8], [26, 24]].forEach(([x, y]) => g.fillRect(x, y, 5, 6)); }
  else if (i % 5 === 4) { for (let n = 0; n < 6; n++) { const w = n / 6 * 6.283; g.moveTo(0, 8); g.arc(Math.cos(w) * 17, 8 + Math.sin(w) * 17, 12, 0, 7); } g.fill(); dot(0, 8, 9, WARM); }
  else { g.moveTo(-60, 50); g.lineTo(-18, -6); g.lineTo(14, 34); g.lineTo(30, 14); g.lineTo(64, 50); g.fill(); }
  g.restore();
}
function kalender(mark = 1) {
  box(-50, -50, 100, 100, 10, '#f4f1ea'); g.save(); g.clip(); g.fillStyle = '#d9574a'; g.fillRect(-50, -50, 100, 25); g.restore();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) box(-37 + c * 20, -13 + r * 19, 13, 12, 3, r === 1 && c === 2 && mark ? '#d9574a' : '#cfcbc2');
}
function brief() { box(-38, -50, 76, 100, 5, '#e9eef3'); box(-28, -38, 32, 6, 2, '#4c7ea6'); for (let r = 0; r < 6; r++) box(-28, -22 + r * 11, r === 5 ? 30 : 55, 4.5, 2, '#b3bfca'); }
function kachel(i, x, y, size, rot = 0, a = 1) { at(x, y, size / 100, rot, a, () => i % 3 === 0 ? photo(i / 3) : i % 3 === 1 ? kalender() : brief()); }
function wolke(x, y, size, a = 1) { at(x, y, size / 100, 0, a, () => { g.fillStyle = '#39404d'; g.beginPath(); g.arc(-34, 6, 24, 0, 7); g.arc(-6, -12, 34, 0, 7); g.arc(32, 2, 27, 0, 7); g.fill(); box(-57, 2, 116, 29, 14, '#39404d'); }); }
function pc(x, y, w, on = 1, pulse = 0) {
  const h = w * .235; if (on) glow(x, y, w * (1.05 + pulse * .15), '255,170,80', (.2 + pulse * .14) * on);
  g.save(); g.translate(x, y); const q = g.createLinearGradient(0, -h / 2, 0, h / 2); q.addColorStop(0, '#464a54'); q.addColorStop(.12, '#2a2d34'); q.addColorStop(1, '#17181c');
  box(-w / 2, -h / 2, w, h, w * .022, q, 'rgba(255,255,255,.16)');
  for (let i = 0; i < 9; i++) box(-w * .44 + i * w * .026, -h * .24, w * .011, h * .48, w * .005, '#0b0c0e');
  box(-w * .13, -h * .1, w * .075, h * .2, 3, '#08090a', '#50545d'); box(-w * .02, -h * .1, w * .075, h * .2, 3, '#08090a', '#50545d'); dot(w * .15, 0, h * .07, '#08090a');
  g.beginPath(); g.arc(w * .4, 0, h * .15, 0, 7); g.strokeStyle = '#565a63'; g.lineWidth = Math.max(1, w * .003); g.stroke();
  g.shadowColor = WARM; g.shadowBlur = on * (18 + pulse * 20); dot(w * .4, 0, h * .065, on > .5 ? WARM : '#33353b'); g.restore();
}
function regal(x, y, w) { const q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); q.addColorStop(0, 'rgba(150,104,62,0)'); q.addColorStop(.2, '#96683e'); q.addColorStop(.8, '#96683e'); q.addColorStop(1, 'rgba(150,104,62,0)'); g.fillStyle = q; g.fillRect(x - w / 2, y, w, Math.max(5, U * .9)); }
function handy(x, y, h, screen) {
  const w = h * .478, r = h * .05, b = h * .013; g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.shadowOffsetY = 16; box(x - w / 2 - b, y - h / 2 - b, w + 2 * b, h + 2 * b, r + b, '#2b2d33'); g.restore();
  box(x - w / 2 - b, y - h / 2 - b, w + 2 * b, h + 2 * b, r + b, null, 'rgba(255,255,255,.25)');
  g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, r); g.clip(); g.fillStyle = '#121316'; g.fillRect(x - w / 2, y - h / 2, w, h); screen(x - w / 2, y - h / 2, w, h); g.restore();
}
function laptop(x, y, w, screen) {
  const h = w * .62; box(x - w / 2, y - h / 2, w, h, w * .025, '#2b2d33', 'rgba(255,255,255,.22)'); const m = w * .025;
  g.save(); g.beginPath(); g.roundRect(x - w / 2 + m, y - h / 2 + m, w - 2 * m, h - 2 * m, w * .01); g.clip(); g.fillStyle = '#1a2530'; g.fillRect(x - w / 2, y - h / 2, w, h); screen(x - w / 2 + m, y - h / 2 + m, w - 2 * m, h - 2 * m); g.restore();
  box(x - w * .6, y + h / 2, w * 1.2, w * .035, w * .015, '#4a4d56');
}
function pflanze(x, y, h) { // steht auf y
  [[-.62, .72], [-.3, .95], [.04, 1.05], [.36, .92], [.66, .68]].forEach(([d, l], i) => { const w = Math.sin(s * .9 + i) * .02; g.fillStyle = i % 2 ? '#4f8a68' : '#3b7156'; g.beginPath(); g.moveTo(x, y - h * .3); g.quadraticCurveTo(x + (d - .22) * h * .5, y - h * (l * .75), x + (d + w) * h * .75, y - h * l); g.quadraticCurveTo(x + (d + .26) * h * .5, y - h * (l * .55), x, y - h * .3); g.fill(); });
  g.fillStyle = '#c47a55'; g.beginPath(); g.moveTo(x - h * .2, y - h * .36); g.lineTo(x + h * .2, y - h * .36); g.lineTo(x + h * .15, y); g.lineTo(x - h * .15, y); g.fill(); g.fillStyle = '#d98f68'; g.fillRect(x - h * .22, y - h * .38, h * .44, h * .07);
}
function tasse(x, y, h) { g.strokeStyle = '#e8e3d9'; g.lineWidth = h * .13; g.beginPath(); g.arc(x + h * .5, y - h * .48, h * .24, -1.4, 1.4); g.stroke(); box(x - h * .48, y - h, h * .96, h, h * .16, '#e8e3d9'); g.lineCap = 'round'; g.lineWidth = h * .07; for (let i = 0; i < 2; i++) { const a = s * 1.4 + i * 2; g.strokeStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(x - h * .16 + i * h * .32, y - h * 1.2); g.bezierCurveTo(x - h * .3 + i * h * .32 + Math.sin(a) * h * .1, y - h * 1.5, x + i * h * .32 + Math.sin(a + 1) * h * .1, y - h * 1.65, x - h * .16 + i * h * .32, y - h * 1.95); g.stroke(); } }
function lupe(x, y, r) { g.strokeStyle = '#17181c'; g.lineCap = 'round'; g.lineWidth = r * .2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = 'rgba(255,255,255,.25)'; g.fill(); g.stroke(); g.lineWidth = r * .32; g.beginPath(); g.moveTo(x + r * .75, y + r * .75); g.lineTo(x + r * 1.65, y + r * 1.65); g.stroke(); }
function schild(x, y, r) { g.save(); g.translate(x, y); g.scale(r, r); g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(.45, -.72, .85, -.7); g.quadraticCurveTo(.9, .55, 0, 1.05); g.quadraticCurveTo(-.9, .55, -.85, -.7); g.quadraticCurveTo(-.45, -.72, 0, -1); g.fillStyle = GREEN; g.fill(); g.strokeStyle = '#123127'; g.lineWidth = .2; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-.36, .02); g.lineTo(-.08, .32); g.lineTo(.4, -.28); g.stroke(); g.restore(); }

const cx = () => W / 2, vy = () => H * (tall ? .39 : .4), gross = () => tall ? W * .135 : Math.min(W * .07, H * (flach ? .105 : .125));

/* ===== ABLAUF =====
   wurzel = Element mit canvas, .end und .bar; die letzte Szene ist das Schlussbild. */
function film(wurzel, SZENEN, bild) {
  if (!wurzel) return;
  const q = a => wurzel.querySelector(a), cv = q('canvas'), stift = cv.getContext('2d'), schluss = q('.end'), pos = q('.track i'), [knopf, weiter] = wurzel.querySelectorAll('.bar button');
  let DUR = 0, t = 0, playing = false, wartet = true, prev = 0, B = 0, HH = 0; SZENEN.forEach(z => { z.ab = DUR; DUR += z.sek; });
  const letzte = SZENEN[SZENEN.length - 1], ende = letzte.ab;
  function draw() {
    g = stift; W = B; H = HH; if (!W || !H) return; tall = H > W; flach = !tall && H < 480; U = Math.min(W, H * (tall ? .56 : .92)) / 100;
    g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); g.globalAlpha = 1; g.fillStyle = BG; g.fillRect(0, 0, W, H);
    S = SZENEN.find(z => t < z.ab + z.sek) || letzte; s = t - S.ab; p = clamp(s / S.sek);
    const f = Math.min(1, s / .3, S === letzte ? 1 : (S.sek - s) / .25);
    g.save(); if (flach && S.text.length && !S.seite && !S.voll) { g.translate(W / 2, 0); g.scale(.84, .84); g.translate(-W / 2, H * .02); } bild[S.id](); g.restore();
    const side = S.seite && !tall;
    let ty = H * (tall ? .77 : flach ? (S.name ? .69 : .73) : .785), size = tall ? Math.min(gross() * .92, H * .07) : gross(), max = side ? W * .42 : W * .88;
    const zeilen = S.text.map(z => tall || side ? umbruch(z[1], size, max) : [z[1]]);
    if (tall && S.name) ty = Math.min(ty, H - 84 - size * (Math.max(...zeilen.map(z => z.length)) * .56 + .42)); // kleine Zeile bleibt über den Knöpfen
    S.text.forEach((z, i) => title(zeilen[i], z[0], S.text[i + 1] ? S.text[i + 1][0] : 1, side ? W * .29 : cx(), side ? H * .46 : ty, size, max));
    if (S.name) { g.save(); g.globalAlpha = k(S.nameAb || .08, (S.nameAb || .08) + .08); type(S.name, cx(), ty + size * (Math.max(...zeilen.map(z => z.length)) * .56 + (tall ? .42 : .27)), Math.max(15, U * 2.7), WARM, 600, 'center'); g.restore(); }
    if (f < 1) { g.fillStyle = `rgba(10,11,14,${1 - Math.max(0, f)})`; g.fillRect(0, 0, W, H); }
  }
  function ui() { pos.style.transform = `scaleX(${t / DUR})`; schluss.classList.toggle('on', t >= ende + .8); weiter.hidden = t >= ende; knopf.textContent = t >= DUR ? 'Nochmals' : playing ? 'Pause' : 'Abspielen'; }
  function loop(now) { if (!playing) return; t = Math.min(DUR, t + Math.min(.1, (now - prev) / 1000)); prev = now; if (t >= DUR) playing = false; draw(); ui(); if (playing) requestAnimationFrame(loop); }
  function play() { if (playing) return; if (t >= DUR) t = 0; playing = true; prev = performance.now(); ui(); requestAnimationFrame(loop); }
  function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); B = r.width; HH = r.height; wurzel.classList.toggle('hoch', HH > B); cv.width = Math.round(B * d); cv.height = Math.round(HH * d); draw(); }
  knopf.onclick = () => { wartet = false; if (playing) { playing = false; ui(); } else play(); };
  weiter.onclick = () => { wartet = false; t = DUR; playing = false; draw(); ui(); };
  addEventListener('resize', size); FILME.push(draw); size(); ui();
  // Standbild zum Prüfen: #szene=rechner@0.6 (Name aus der Szenenliste, dann Anteil der Szene)
  const still = /^#szene=(\w+)@([\d.]+)$/.exec(location.hash);
  if (still) { const z = SZENEN.find(v => v.id === still[1]); if (z) { t = Math.min(z.ab + z.sek * +still[2], z.ab + z.sek - .001); schluss.style.transition = 'none'; draw(); ui(); } }
  // Läuft los, sobald der Film zu sehen ist, und pausiert beim Wegscrollen. Auch bei „Bewegung reduzieren“: Pause-Knopf ist immer da.
  else if ('IntersectionObserver' in window) new IntersectionObserver(l => { const e = l[l.length - 1]; if (!e.isIntersecting && playing) { playing = false; wartet = true; ui(); } else if (e.isIntersecting && wartet) { wartet = false; play(); } }, { threshold: .35 }).observe(wurzel);
  else play();
}
