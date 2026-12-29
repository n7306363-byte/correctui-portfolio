/* "What I do": the logo is the source, three light cables run down from it and switch the three services on.
   Desktop only: phones keep the sliding cards, see updSv in main.js. */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smo = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const N = 72, STR = 6;

export function initTree(sv, { REDUCED, goTo, P0, P1 }) {
  const $ = (s) => sv.querySelector(s), root = $('#tree'), tw = $('#tw'), cv = $('#tcv'), g = cv.getContext('2d'), h2 = $('h2'), logo = $('.tlogo'), lg = $('.lgm');
  const cards = [...sv.querySelectorAll('.sc')], nds = [...sv.querySelectorAll('.tnd')];
  const S = cards.map(() => ({ g: 0, lit: false, sock: 0, boost: 0, pulses: [], next: .3, pts: [], len: 1, rx: 0, ry: 0, trx: 0, try_: 0 }));
  let W = 0, H = 0, dpr = 1, y0 = 0, tops = [], total = 0, T1 = 0, T = 0, throb = 0, hover = -1, sparks = [], ready = false;

  // soft glow sprite: far cheaper than shadowBlur on every stroke
  const glow = document.createElement('canvas'); glow.width = glow.height = 128; { const c = glow.getContext('2d'), r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,240,255,1)'); r.addColorStop(.12, 'rgba(220,170,255,.75)'); r.addColorStop(.4, 'rgba(150,90,255,.22)'); r.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128); }
  const spot = (x, y, rx, ry, a) => { g.globalAlpha = cl(a); g.drawImage(glow, x - rx, y - ry, rx * 2, ry * 2); };

  function layout() {
    W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
    const lw = cl(W * .3, 300, 520), lh = lw * 213 / 1345, ly = H * .37;
    h2.style.top = `${H * .15}px`; logo.style.cssText = `width:${lw}px;left:${(W - lw) / 2}px;top:${ly - lh / 2}px`; y0 = ly + lh / 2 + 26;
    const L = Math.max(H * .52, 360), top = y0 + L;
    const gap = cl(W * .024, 20, 44); cw = Math.min(420, (W - 2 * cl(W * .045, 28, 90) - 2 * gap) / 3), ch = Math.min(640, H - 96 - cl(H * .15, 96, 170)); T1 = Math.max(cl(H * .15, 96, 170), (H - 96 - ch) * .8);
    const xs = [W / 2 + cw + gap, W / 2, W / 2 - cw - gap]; tops = [top, top, top]; cards.forEach((c, i) => { c.style.cssText = `width:${cw}px;height:${ch}px;left:${xs[i] - cw / 2}px;top:${top}px`; }); total = top - T1;
    S.forEach((s, i) => { s.pts = []; const x = xs[i], dx = x - W / 2, ya = y0, h = top - ya;
      for (let k = 0; k <= N; k++) { const u = k / N; let px, py;
        if (!dx) { px = x; py = ya + h * u; }
        else if (u < .62) { const v = u / .62, w = 1 - v, bend = h * .52; px = W / 2 + dx * (3 * w * v * v * 1 + v * v * v + 3 * w * w * v * .42); py = ya + bend * (3 * w * w * v * .3 + 3 * w * v * v * .42 + v * v * v); }
        else { px = x; py = ya + h * .52 + h * .48 * (u - .62) / .38; }
        s.pts.push([px, py]); }
      s.nrm = s.pts.map((p, k) => { const a = s.pts[Math.max(0, k - 1)], b = s.pts[Math.min(N, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
      const k = Math.round(N * .76); nds[i].style.left = `${s.pts[k][0]}px`; nds[i].style.top = `${s.pts[k][1]}px`; nds[i].u = k / N; });
    ready = true;
  }
  const at = (s, u) => { const f = cl(u) * N, k = Math.min(N - 1, Math.floor(f)), r = f - k, a = s.pts[k], b = s.pts[k + 1]; return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]; };

  function cable(s, i, pan) {
    const env = (u) => Math.pow(Math.sin(Math.PI * cl(u * .94 + .03)), .55), amp = 8 + s.boost * 3, n = Math.floor(s.g * N), ya = s.pts[0][1] - pan, yb = s.pts[N][1] - pan;
    if (yb < -40 || ya > H + 40) return;
    const line = (j, to) => { g.beginPath(); for (let k = 0; k <= to; k++) { const u = k / N, o = j < 0 ? 0 : env(u) * amp * Math.sin(j * Math.PI * 2 / STR + u * 15 - T * (.7 + s.boost)), x = s.pts[k][0] + s.nrm[k][0] * o, y = s.pts[k][1] + s.nrm[k][1] * o - pan; k ? g.lineTo(x, y) : g.moveTo(x, y); } if (to < N && to) { const p = at(s, s.g); g.lineTo(p[0], p[1] - pan); } g.stroke(); };
    g.lineJoin = 'round'; g.lineCap = 'round'; g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#7a62c9'; g.lineWidth = 1; g.globalAlpha = .3; for (let j = 0; j < STR; j++) line(j, N);
    if (n > 0) { const gr = g.createLinearGradient(0, ya, 0, yb); gr.addColorStop(0, '#8f6bff'); gr.addColorStop(.55, '#a56bff'); gr.addColorStop(1, '#e07bff'); g.strokeStyle = gr; g.globalCompositeOperation = 'lighter';
      g.globalAlpha = .07 + s.boost * .06; g.lineWidth = 34; line(-1, n); g.globalAlpha = .12 + s.boost * .08; g.lineWidth = 16; line(-1, n); g.globalAlpha = .8; g.lineWidth = 1.5; for (let j = 0; j < STR; j++) line(j, n); }
    g.globalCompositeOperation = 'lighter';
    for (const p of s.pulses) { for (let k = 0; k < 9; k++) { const u = p.u - k * .011; if (u < 0) break; const q = at(s, u); spot(q[0], q[1] - pan, 12 - k, 12 - k, (1 - k / 9) * .7); } const q = at(s, p.u); spot(q[0], q[1] - pan, 44, 6, .95); spot(q[0], q[1] - pan, 26, 26, .35); }
    if (s.g > .004 && s.g < 1) { const q = at(s, s.g), f = 1 + Math.sin(T * 11 + i) * .08; spot(q[0], q[1] - pan, 70 * f, 70 * f, .8); spot(q[0], q[1] - pan, 62, 7, 1); }
    // the socket on top of the card
    const e = s.pts[N], x = e[0], y = e[1] - pan - 5, w = 36 + s.sock * 6; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = s.lit ? '#b98cff' : '#3a3352'; g.beginPath(); g.roundRect(x - w, y - 4, w * 2, 8, 4); g.fill();
    if (s.lit) { g.globalCompositeOperation = 'lighter'; spot(x, y, 120 + s.sock * 90, 22 + s.sock * 26, .55 + s.sock * .45); }
  }

  root.addEventListener('pointerover', (e) => { const c = e.pointerType === 'mouse' && e.target.closest('.sc'); hover = c ? cards.indexOf(c) : -1; });
  root.addEventListener('pointerleave', () => { hover = -1; });
  cards.forEach((c, i) => { c.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const b = c.getBoundingClientRect(); S[i].try_ = ((e.clientX - b.left) / b.width - .5) * 7; S[i].trx = -((e.clientY - b.top) / b.height - .5) * 5; }); c.addEventListener('pointerleave', () => { S[i].trx = S[i].try_ = 0; });
    c.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && !S[i].seen) goTo(P0 + (P1 - P0) * .72); }); });
  addEventListener('resize', () => { if (ready) layout(); });

  return { tick(t, dt) {
    if (!ready || W !== innerWidth || H !== innerHeight) layout();
    if (!REDUCED) T += dt;
    const pan = total * smo(.05, .5, t); tw.style.transform = `translate3d(0,${-pan.toFixed(2)}px,0)`;
    document.body.classList.toggle('svlogo', y0 - pan > 30); document.body.classList.toggle('svdeep', pan > total * .35);
    lg.style.opacity = smo(.42, .56, t); lg.style.visibility = lg.style.opacity > .01 ? 'inherit' : 'hidden';
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H);
    S.forEach((s, i) => {
      const b = s.pts[N][1]; s.g = .16 * smo(-.12, .02, t) + .84 * smo(.02, .43 + i * .055, t);
      const lit = s.g > .997; if (lit !== s.lit) { s.lit = lit; cards[i].classList.toggle('lit', lit); if (lit) { s.sock = 1; if (!REDUCED) for (let k = 0; k < 30; k++) { const an = -Math.PI * Math.random(); sparks.push({ x: s.pts[N][0] + (Math.random() - .5) * 60, y: b - 6, vx: Math.cos(an) * (60 + Math.random() * 240), vy: Math.sin(an) * (40 + Math.random() * 200), l: .5 + Math.random() * .7 }); } } }
      nds[i].classList.toggle('on', s.g >= nds[i].u); s.sock *= Math.exp(-dt * 2.6); s.boost += ((hover === i ? 1 : 0) - s.boost) * (1 - Math.exp(-dt * 6));
      const vy = tops[i] - pan; s.seen = vy > -60 && vy < H * .7;
      if (!REDUCED) { s.next -= dt * (1 + s.boost * 1.8); if (s.next <= 0 && s.g > .08) { s.next = 1.5 + Math.random() * .9; s.pulses.push({ u: 0 }); throb = 1; }
        s.pulses = s.pulses.filter((p) => { p.u += dt * (.42 + p.u * .3) * (1 + s.boost * .7); if (p.u < s.g) return true; if (s.lit) s.sock = Math.max(s.sock, .7); return false; }); }
      const k = 1 - Math.exp(-dt * 8); s.rx += (s.trx - s.rx) * k; s.ry += (s.try_ - s.ry) * k; cards[i].style.transform = REDUCED ? 'none' : `translateY(${((1 - s.g) * 36).toFixed(1)}px) perspective(1300px) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`; cards[i].style.setProperty('--b', s.sock.toFixed(3));
      cable(s, i, pan);
    });
    g.globalCompositeOperation = 'lighter'; sparks = sparks.filter((p) => { p.l -= dt; p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.l > 0) spot(p.x, p.y - pan, 5, 5, p.l * 1.6); return p.l > 0; });
    throb *= Math.exp(-dt * 3); const ly = y0 - pan; if (ly > -60) { spot(W / 2, ly - 2, 90 + throb * 40, 26 + throb * 12, .6 + throb * .4); spot(W / 2, ly - 2, 16, 5, 1); }
    root.classList.toggle('hv', hover >= 0 && S[hover].lit);
  }, off() { // back to the phone layout: drop every inline style this file set
    if (!ready) return; ready = false; tw.style.transform = ''; lg.style.cssText = ''; h2.style.top = ''; hover = -1; root.classList.remove('hv'); document.body.classList.remove('svlogo', 'svdeep'); cards.forEach((c, i) => { c.removeAttribute('style'); c.classList.remove('lit'); S[i].lit = false; });
  }, get dbg() { return { total: Math.round(total), g: S.map((s) => +s.g.toFixed(2)), lit: S.map((s) => s.lit) }; } };
}
