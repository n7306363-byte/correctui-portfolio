/* Floating customer-service chat beside the dashboard. Scripted: it plays by itself until a visitor takes over. */
const OWL = 'img/sys/owl.webp';
export function initChat(box, { REDUCED, left }) {
  const el = document.createElement('div'); el.className = 'cht'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'הדגמה של צ׳אט שירות לקוחות');
  el.innerHTML = `<div class="cht-w"><div class="cht-h"><span class="cht-a"><img src="${OWL}" alt=""></span><p><b>שירות הלקוחות</b><small>זמינים עכשיו</small></p><button type="button" class="cht-x" aria-label="מזעור הצ׳אט"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10"/></svg></button></div>
<div class="cht-l" role="log" aria-live="off"></div><div class="cht-q"></div>
<form class="cht-f"><input type="text" maxlength="120" autocomplete="off" aria-label="כתיבת הודעה בהדגמה" placeholder="כתבו הודעה"><button type="submit" aria-label="שליחה"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4.500M9 5.500 4.500 10 9 14.500"/></svg></button></form></div>
<button type="button" class="cht-b" aria-label="פתיחת צ׳אט שירות הלקוחות"><img src="${OWL}" alt=""><i>1</i></button>`;
  box.appendChild(el);
  const $ = (s) => el.querySelector(s), log = $('.cht-l'), qs = $('.cht-q'), inp = $('input');
  const QA = [
    ['איך מעלים רשימת לקוחות?', () => ['נכנסים ל״ניהול לקוחות״ וגוררים את הקובץ לחלון. המערכת מסדרת את הכול לבד.']],
    ['כמה חיפושים נשארו לי?', () => [`נשארו לך ${left()} חיפושים מתוך 10 החודש.`]],
    ['מה קורה אחרי ששלחתי הודעה?', () => ['הליד עובר לסטטוס ״בטיפול״. אם אין תשובה תוך יומיים, נזכיר לך לחזור אליו.']],
    ['אפשר לדבר עם נציג?', () => ['בטח, מחבר אותך עכשיו.', '*דנה מהשירות הצטרפה לשיחה', 'היי, כאן דנה. ראיתי את השיחה, במה אפשר לעזור?']],
  ];
  let q = [], used = new Set(), engaged = false, busy = false, open = null, bob = 0, ox = 0, oy = 0, inside = false, amp = 1, hx = 0, hy = 0, S = 1;
  const later = (ms, fn) => q.push({ t: ms / 1000, fn });
  const add = (cls, txt) => { const d = document.createElement('div'); d.className = `cht-m ${cls}`; d.textContent = txt; log.appendChild(d); log.scrollTo({ top: 1e6, behavior: REDUCED ? 'auto' : 'smooth' }); return d; };
  const chips = () => { qs.innerHTML = ''; const rest = QA.map((_, i) => i).filter((i) => !used.has(i)); (rest.length ? rest : QA.map((_, i) => i)).slice(0, 2).forEach((i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = QA[i][0]; b.dataset.i = i; qs.appendChild(b); }); };
  const say = (list, done) => { if (!list.length) { busy = false; chips(); if (done) done(); return; } const [t, ...rest] = list; if (t[0] === '*') { add('sys', t.slice(1)); return later(700, () => say(rest, done)); }
    const d = add('bot typ', ''); d.innerHTML = '<i></i><i></i><i></i>'; later(REDUCED ? 10 : 700 + t.length * 13, () => { d.classList.remove('typ'); d.textContent = t; log.scrollTo({ top: 1e6, behavior: REDUCED ? 'auto' : 'smooth' }); if (!open) el.classList.add('new'); later(rest.length ? 500 : 60, () => say(rest, done)); }); };
  const ask = (i, done) => { if (busy) return; if (used.size === QA.length) used.clear(); busy = true; used.add(i); add('me', QA[i][0]); qs.innerHTML = ''; later(420, () => say(QA[i][1](), done)); };
  const take = () => { if (engaged) return; engaged = true; log.setAttribute('aria-live', 'polite'); };
  function start() { q = []; used.clear(); engaged = busy = false; log.setAttribute('aria-live', 'off'); log.innerHTML = ''; qs.innerHTML = ''; inp.value = '';
    if (REDUCED) { add('bot', 'היי ישראל, איך אפשר לעזור?'); return chips(); }
    busy = true; later(900, () => say(['היי ישראל, איך אפשר לעזור?'], () => auto(0))); }
  const auto = (i, ms = i ? 5200 : 2600) => later(ms, () => { if (engaged || busy) return; if (inside) return auto(i, 900); // a visitor is reading: wait
    if (i === QA.length) return start(); const b = qs.querySelector(`[data-i="${i}"]`); if (b) b.classList.add('tap'); later(260, () => { if (!engaged) ask(i, () => { if (!engaged) auto(i + 1); }); }); });
  const setOpen = (v) => { open = v; el.classList.toggle('min', !v); if (v) el.classList.remove('new'); $('.cht-w').inert = !v; $('.cht-b').inert = v; };
  qs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || busy) return; take(); ask(+b.dataset.i); });
  el.addEventListener('focusin', (e) => { if (e.target === inp) take(); });
  $('.cht-x').addEventListener('click', () => { setOpen(false); $('.cht-b').focus({ preventScroll: true }); }); $('.cht-b').addEventListener('click', () => { setOpen(true); $('.cht-x').focus({ preventScroll: true }); });
  $('form').addEventListener('submit', (e) => { e.preventDefault(); const t = inp.value.trim(); if (!t || busy) return; take(); busy = true; inp.value = ''; add('me', t); qs.innerHTML = ''; later(420, () => say(['זו הדגמה, אז אני עונה כאן רק על השאלות המוכנות. רוצים צ׳אט כזה בעסק שלכם? כתבו לנו ב״בואו נדבר״.'])); });
  el.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; inside = true; const b = el.getBoundingClientRect(); hy = ((e.clientX - b.left) / b.width - .5) * 5; hx = -((e.clientY - b.top) / b.height - .5) * 4; });
  el.addEventListener('pointerleave', () => { hx = hy = 0; inside = false; });
  let lw = -1;
  function tick(dt, fr, mob, paused) {
    if (open === null) { setOpen(!mob); start(); }
    if (!paused || engaged) { for (const j of q.slice()) { j.t -= dt; if (j.t <= 0) { q.splice(q.indexOf(j), 1); j.fn(); } } }
    const w = fr.offsetWidth, h = fr.offsetHeight, key = w * 1e4 + h + innerWidth / 1e4; if (key !== lw) { lw = key; S = mob ? Math.min(1, (w - 24) / 340, (h - 24) / 470) : Math.max(.76, Math.min(1.1, w / 1290)); const side = (innerWidth - w) / 2;
      const over = mob ? -12 : Math.min(side - 20, 340 * S * .42); el.style.left = `${fr.offsetLeft + w + over - 340}px`; el.style.top = `${fr.offsetTop + h - 470 + (mob ? -12 : 14)}px`; }
    if (!REDUCED) { bob += dt; const e = 1 - Math.exp(-dt * 7); amp += ((inside ? 0 : 1) - amp) * e; ox += (hx - ox) * e; oy += (hy - oy) * e; }
    el.style.transform = `translateY(${(REDUCED || mob ? 0 : Math.sin(bob * 1.05 + 2) * 5 * amp).toFixed(2)}px) scale(${S.toFixed(3)}) perspective(1100px) rotateX(${ox.toFixed(2)}deg) rotateY(${oy.toFixed(2)}deg)`;
  }
  return { tick, start, get dbg() { return { engaged, open, n: log.children.length, last: log.lastElementChild && log.lastElementChild.textContent }; } };
}
