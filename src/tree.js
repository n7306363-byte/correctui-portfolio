/* "What I do": the logo is the source, three light cables run down from it and switch the three services on.
   Desktop only: phones keep the sliding cards, see updSv in main.js. */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smo = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const AT = [[0, .75], [.4, 1.2], [.85, 1.7]], TEND = 1.8; // seconds: the light runs by itself once you arrive, no scrolling needed
const N = 72, STR = 3;

export function initTree(sv, { REDUCED }) {
  const $ = (s) => sv.querySelector(s), root = $('#tree'), cv = $('#tcv'), g = cv.getContext('2d'), h2 = $('h2'), logo = $('.tlogo');
  const cards = [...sv.querySelectorAll('.sc')], nds = [...sv.querySelectorAll('.tnd')], ps = cards.map((c) => c.querySelector('.scl p'));
  const S = cards.map(() => ({ g: 0, lit: false, sock: 0, boost: 0, pulses: [], next: .3, pts: [], len: 1, rx: 0, ry: 0, trx: 0, try_: 0 }));
  let W = 0, H = 0, dpr = 1, y0 = 0, T = 0, throb = 0, hover = -1, sparks = [], ready = false;

  // soft glow sprite: far cheaper than shadowBlur on every stroke
  const glow = document.createElement('canvas'); glow.width = glow.height = 128; { const c = glow.getContext('2d'), r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,240,255,1)'); r.addColorStop(.12, 'rgba(220,170,255,.75)'); r.addColorStop(.4, 'rgba(150,90,255,.22)'); r.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128); }
  const spot = (x, y, rx, ry, a) => { g.globalAlpha = cl(a); g.drawImage(glow, x - rx, y - ry, rx * 2, ry * 2); };

  // everything fits one screen: title and logo row, short arms, cards, client strip. sizes come from the section, not the window (scrollbar)
  function layout() {
    W = sv.clientWidth; H = sv.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
    const lw = 132, lh = lw * 79 / 222, half = lh * .375, foot = H < 760 ? 66 : 80, L = 50, // the drawing fills the middle 75% of the file, a little low
      max = 620, ly = 38 + Math.max(0, H - foot - max - 112) * .4;
    logo.style.cssText = `width:${lw}px;left:${(W - lw) / 2}px;top:${ly - lh * .589}px`; h2.style.top = `${ly}px`; y0 = ly + half + 7;
    const top = y0 + L, gap = cl(W * .04 - 23, 18, 40), cw = Math.min(440, (W - 2 * cl(W * .05 - 27, 24, 60) - 2 * gap) / 3), ch = Math.min(max, H - foot - top);
    const xs = [W / 2 + cw + gap, W / 2, W / 2 - cw - gap]; cards.forEach((c, i) => { c.style.cssText = `width:${cw}px;height:${ch}px;left:${xs[i] - cw / 2}px;top:${top}px`; });
    ps.forEach((p) => { p.style.minHeight = ''; }); const ph = Math.max(...ps.map((p) => p.offsetHeight)); ps.forEach((p) => { p.style.minHeight = `${ph}px`; }); // buttons line up across the cards
    document.body.classList.toggle('svlow', top < 186 && xs[2] - cw / 2 < 160);
    S.forEach((s, i) => { s.pts = []; const x = xs[i], dx = x - W / 2, ya = y0, h = top - ya;
      for (let k = 0; k <= N; k++) { const u = k / N; let px, py;
        if (!dx) { px = x; py = ya + h * u; }
        else if (u < .62) { const v = u / .62, w = 1 - v, bend = h * .52; px = W / 2 + dx * (3 * w * v * v * 1 + v * v * v + 3 * w * w * v * .42); py = ya + bend * (3 * w * w * v * .3 + 3 * w * v * v * .42 + v * v * v); }
        else { px = x; py = ya + h * .52 + h * .48 * (u - .62) / .38; }
        s.pts.push([px, py]); }
      s.nrm = s.pts.map((p, k) => { const a = s.pts[Math.max(0, k - 1)], b = s.pts[Math.min(N, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
const f = (L - 4) / L; nds[i].style.left = `${x}px`; nds[i].style.top = `${ya + L * f}px`; nds[i].u = dx ? .62 + .38 * (f - .52) / .48 : f; });
    ready = true;
  }
  const at = (s, u) => { const f = cl(u) * N, k = Math.min(N - 1, Math.floor(f)), r = f - k, a = s.pts[k], b = s.pts[k + 1]; return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]; };

  function cable(s, i) {
    const env = (u) => Math.pow(Math.sin(Math.PI * cl(u * .94 + .03)), .55), amp = 1.7 + s.boost * .8, n = Math.floor(s.g * N), ya = s.pts[0][1], yb = s.pts[N][1];
    const line = (j, to) => { g.beginPath(); for (let k = 0; k <= to; k++) { const u = k / N, o = j < 0 ? 0 : env(u) * amp * Math.sin(j * Math.PI * 2 / STR + u * 13 - T * (.7 + s.boost)), x = s.pts[k][0] + s.nrm[k][0] * o, y = s.pts[k][1] + s.nrm[k][1] * o; k ? g.lineTo(x, y) : g.moveTo(x, y); } if (to < N && to) { const p = at(s, s.g); g.lineTo(p[0], p[1]); } g.stroke(); };
    g.lineJoin = 'round'; g.lineCap = 'round'; g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#7a62c9'; g.lineWidth = .8; g.globalAlpha = .4; for (let j = 0; j < STR; j++) line(j, N);
    if (n > 0) { const gr = g.createLinearGradient(0, ya, 0, yb); gr.addColorStop(0, '#8f6bff'); gr.addColorStop(.55, '#a56bff'); gr.addColorStop(1, '#e07bff'); g.strokeStyle = gr; g.globalCompositeOperation = 'lighter';
      g.globalAlpha = .07 + s.boost * .06; g.lineWidth = 8; line(-1, n); g.globalAlpha = .12 + s.boost * .08; g.lineWidth = 4; line(-1, n); g.globalAlpha = .8; g.lineWidth = .9; for (let j = 0; j < STR; j++) line(j, n); }
    g.globalCompositeOperation = 'lighter';
    for (const p of s.pulses) { for (let k = 0; k < 9; k++) { const u = p.u - k * .011; if (u < 0) break; const q = at(s, u); spot(q[0], q[1], 6 - k * .5, 6 - k * .5, (1 - k / 9) * .7); } const q = at(s, p.u); spot(q[0], q[1], 12, 2.5, .95); spot(q[0], q[1], 8, 8, .45); }
    if (s.g > .004 && s.g < 1) { const q = at(s, s.g), f = 1 + Math.sin(T * 11 + i) * .08; spot(q[0], q[1], 18 * f, 18 * f, .9); spot(q[0], q[1], 16, 3, 1); }
    // the socket on top of the card
    const e = s.pts[N], x = e[0], y = e[1] - 4;
    if (s.lit) { g.globalCompositeOperation = 'lighter'; spot(x, y, 80 + s.sock * 70, 14 + s.sock * 20, .55 + s.sock * .45); }
  }

  root.addEventListener('pointerover', (e) => { const c = e.pointerType === 'mouse' && e.target.closest('.sc'); hover = c ? cards.indexOf(c) : -1; });
  root.addEventListener('pointerleave', () => { hover = -1; });
  cards.forEach((c, i) => { c.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const b = c.getBoundingClientRect(); S[i].try_ = ((e.clientX - b.left) / b.width - .5) * 7; S[i].trx = -((e.clientY - b.top) / b.height - .5) * 5; }); c.addEventListener('pointerleave', () => { S[i].trx = S[i].try_ = 0; }); });
  addEventListener('resize', () => { if (ready) layout(); });

  let t = 0;
  return { reset() { t = 0; }, tick(dt, go) {
    if (!ready || W !== sv.clientWidth || H !== sv.clientHeight) layout();
    if (REDUCED) t = TEND; else { T += dt; if (go) t = Math.min(TEND, t + dt); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H);
    S.forEach((s, i) => {
      const b = s.pts[N][1]; s.g = smo(...AT[i], t);
      const lit = s.g > .997; if (lit !== s.lit) { s.lit = lit; cards[i].classList.toggle('lit', lit); if (lit) { s.sock = 1; if (!REDUCED) for (let k = 0; k < 30; k++) { const an = -Math.PI * Math.random(); sparks.push({ x: s.pts[N][0] + (Math.random() - .5) * 36, y: b - 6, vx: Math.cos(an) * (40 + Math.random() * 170), vy: Math.sin(an) * (30 + Math.random() * 130), l: .5 + Math.random() * .7 }); } } }
      nds[i].classList.toggle('on', s.g >= nds[i].u); s.sock *= Math.exp(-dt * 2.6); s.boost += ((hover === i ? 1 : 0) - s.boost) * (1 - Math.exp(-dt * 6));
      if (!REDUCED) { s.next -= dt * (1 + s.boost * 1.8); if (s.next <= 0 && s.g > .08) { s.next = 1.5 + Math.random() * .9; s.pulses.push({ u: 0 }); throb = 1; }
        s.pulses = s.pulses.filter((p) => { p.u += dt * (.42 + p.u * .3) * (1 + s.boost * .7); if (p.u < s.g) return true; if (s.lit) s.sock = Math.max(s.sock, .7); return false; }); }
      const k = 1 - Math.exp(-dt * 8); s.rx += (s.trx - s.rx) * k; s.ry += (s.try_ - s.ry) * k; cards[i].style.transform = REDUCED ? 'none' : `perspective(1300px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`; cards[i].style.setProperty('--b', s.sock.toFixed(3));
      cable(s, i);
    });
    g.globalCompositeOperation = 'lighter'; sparks = sparks.filter((p) => { p.l -= dt; p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.l > 0) spot(p.x, p.y, 4, 4, p.l * 1.6); return p.l > 0; });
    throb *= Math.exp(-dt * 3); const ly = y0; { spot(W / 2, ly - 2, 30 + throb * 14, 9 + throb * 4, .6 + throb * .4); spot(W / 2, ly - 2, 6, 2.5, 1); }
    root.classList.toggle('hv', hover >= 0 && S[hover].lit);
  }, off() { // back to the phone layout: drop every inline style this file set
    if (!ready) return; ready = false; h2.style.top = ''; ps.forEach((p) => { p.style.minHeight = ''; }); hover = -1; root.classList.remove('hv'); document.body.classList.remove('svlow'); cards.forEach((c, i) => { c.removeAttribute('style'); c.classList.remove('lit'); S[i].lit = false; });
  }, get dbg() { return { g: S.map((s) => +s.g.toFixed(2)), lit: S.map((s) => s.lit) }; } };
}
