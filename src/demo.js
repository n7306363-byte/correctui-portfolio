/* LeadPilot product demo: the real screens rebuilt as a live 1512x900 stage, played by a scripted cursor.
   All people, phones and mails in it are invented. */
import { initChat } from './chat.js';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SW = 1512, SH = 900;
const I = {
  grid: '<path d="M3 3h6v6H3zM12 3h6v6h-6zM3 12h6v6H3zM12 12h6v6h-6z"/>',
  coins: '<ellipse cx="8" cy="5" rx="5.5" ry="2.5"/><path d="M2.500 5v7c0 1.400 2.400 2.500 5.500 2.500M13.500 5v3M2.500 8.500c0 1.400 2.400 2.500 5.500 2.500"/><ellipse cx="14" cy="11.500" rx="4.500" ry="2.200"/><path d="M9.500 11.500v4.500c0 1.200 2 2.200 4.500 2.200s4.500-1 4.500-2.200v-4.500"/>',
  clip: '<path d="M5 4h11v14.500H5zM8 2.500h5v3H8zM8 9.500h.500M10.500 9.500h3M8 13h.500M10.500 13h3"/>',
  table: '<path d="M3 3h15v15H3zM3 8h15M10.500 3v15M3 13h15"/>',
  mail: '<path d="M2.500 4.500h16v12h-16zM2.500 5l8 6.500L18.500 5"/>',
  chev: '<path d="M5.500 8l5 5 5-5"/>', left: '<path d="M17 10.500H4.500M9.500 5.500l-5 5 5 5"/>',
  x: '<path d="M4.500 4.500l12 12M16.500 4.500l-12 12"/>', pin: '<path d="M10.500 18.500s6-5.400 6-10a6 6 0 0 0-12 0c0 4.600 6 10 6 10z"/><circle cx="10.500" cy="8.500" r="2.200"/>',
  bld: '<path d="M5 18V4h8v14M13 8h4v10M3 18h16M8 7.500h2M8 11h2M8 14.500h2"/>', warn: '<circle cx="10.500" cy="10.500" r="8"/><path d="M10.500 6v5.500M10.500 14.200v.300"/>', ok: '<path d="M4 11l4.500 4.500L17 6"/>',
};
const ic = (n, s = 21, c = '') => `<svg class="i ${c}" width="${s}" height="${s}" viewBox="0 0 21 21" aria-hidden="true">${I[n]}</svg>`;
const R = [ // name, address, phone, mail, no site / old site, social
  ['ד״ר נועה לביא', 'הדקל 12, באר ש...', '050-0000141', 'noa@example.com', 0, 0],
  ['מרפאת חיוך טוב', 'הרימון 7, באר ש...', '050-0000158', 'smile@example.com', 1, 1],
  ['ד״ר עידו שגיא', 'האלון 21, באר ש...', '050-0000163', 'ido@example.com', 0, 1],
  ['מרפאת הנגב', 'הזית 4, באר שבע', '050-0000177', 'negev@example.com', 0, 1],
  ['ד״ר מיכל ארד', 'התמר 15, באר ש...', '050-0000184', 'michal@example.com', 1, 0],
  ['מרפאת שן ועוד', 'הגפן 9, באר שבע', '050-0000192', 'shen@example.com', 0, 0],
];
const NEW = ['ד״ר יעל רותם', 'הברוש 3, באר ש...', '050-0000205', 'yael@example.com', 0, 0];
const bad = (t) => `${t}${ic('warn', 17, 'bad')}`;
const row = (r, cls = '') => `<div class="dtr ${cls}" data-m="${r[4] ? 'c' : 'a'}${r[5] ? '' : 'b'}"><b>רופא שיניים</b><b>${r[0]}</b><b>${r[1]}</b><b dir="ltr">${r[2]}</b><b dir="ltr">${r[3]}</b><b>${r[4] ? 'קיים אתר ישן' : bad('לא קיים אתר')}</b><b>${r[5] ? 'קיים פרסום' : bad('לא קיים פרסום')}</b><b><span class="tag">ליד חדש${ic('chev', 14)}</span></b></div>`;
const chips = (a, on) => a.map((t) => `<span class="dchip${t === on ? ' on' : ''}" data-t="${t}">${t}</span>`).join('');
const sel = (t, id = '') => `<span class="dsel"${id ? ` data-k="${id}"` : ''}><span>${t}</span>${ic('chev', 18)}</span>`;
const PINS = [[372, 303], [338, 325], [198, 388], [293, 421], [305, 465], [331, 490], [419, 475], [427, 468], [252, 510], [332, 541], [340, 544], [322, 562], [329, 564], [336, 566], [287, 572], [289, 577], [267, 600]];
const cal = () => { let h = ''; for (let d = 1; d <= 31; d++) { const k = d + 5; h += `<i style="grid-column:${k % 7 + (0) || 7}" data-d="${d}">${String(d).padStart(2, '0')}</i>`; } return h; };
const MSG = 'היי ד״ר יעל רותם,\n\nחיפשתי רופא שיניים בבאר שבע בגוגל — אתם לא מופיעים בכלל. כל מי שמחפש עכשיו את השירות שלכם הולך ישר למתחרה שכן שם.\n\nיכול לשלוח לכם בדיקה קצרה של מה בדיוק חסר? לא מחייב כלום.\n\nניר מימון';

const HTML = `
<div class="side"><img class="lp" src="img/sys/logo.webp" alt="">
  ${[['dash', 'grid', 'דשבורד'], ['find', 'coins', 'חיפוש לידים'], ['cust', 'clip', 'ניהול לקוחות'], ['pack', 'table', 'חבילות וקרדיטים'], ['msgs', 'mail', 'הודעות']].map((n, i) => `${i === 1 ? '<em>נתונים אישיים</em>' : ''}<span class="nv" data-k="${n[0]}">${ic(n[1])}${n[2]}</span>`).join('')}</div>
<div class="topb"><span class="av">נמ</span>ישראל</div>
<div class="dpg dash">
  <div class="card hi"><h4>בוקר טוב, ישראל</h4><h5>מה תרצה לחפש היום?</h5><p>תוכל לחפש תחום ספציפי שלגביו תרצה לקבל מידע אם קיים או לא אתר לשדרוג</p><img src="img/sys/owl.webp" alt=""></div>
  <div class="card pick"><h6>בחירת תחום</h6><p>בחרו בתחום אותו תרצו לראות אם קיים לו אתר או רשתות חברתיות</p><div class="chs">${chips(['רופא שיניים', 'עורכי דין', 'רואי חשבון', 'מוסכים', 'קוסמטיקאיות', 'מסעדות'], 'רופא שיניים')}</div>
    <div class="sels">${sel('בלי אתר בכלל')}${sel('בלי פרסום')}${sel('לפי תאריך פרסום', 'date')}<span class="btn">חיפוש ליד${ic('left', 18)}</span></div></div>
  <div class="card stat"><small>מספר הלידים</small><strong><span data-n="tot">0</span> לידים בסך הכל</strong><img src="img/sys/docs.webp" alt="">
    <svg class="don" viewBox="0 0 90 90"><g fill="none" stroke-width="11" stroke-linecap="round" transform="rotate(-90 45 45)"><circle r="39.500" cx="45" cy="45" stroke="#e02493"/><circle r="39.500" cx="45" cy="45" stroke="#4f4bd3"/><circle r="39.500" cx="45" cy="45" stroke="#66bdc5"/></g></svg>
    <ul><li style="--c:#2fc58f">בלי אתר בכלל<b data-n="a">0</b></li><li style="--c:#1f5cff">בלי רשתות חברתיות<b data-n="b">0</b></li><li style="--c:#e02493">אתר שמצריך שידרוג<b data-n="c">0</b></li></ul></div>
  <h3>רשימת הלידים החמים בשבילך</h3><p class="sub">כאן תוכלו לראות את תוצאות החיפוש ללידים שהכי רלוונטים אליכם</p>
  <div class="tbl"><div class="th">${['תחום', 'שם העסק', 'כתובת', 'טלפון', 'מייל', 'קיים אתר', 'רשתות חברתיות', 'סטטוס'].map((t) => `<b>${t}</b>`).join('')}</div><div class="rows"></div></div>
  <div class="cal"><div class="cm"><b>אוגוסט&ensp;2026</b>${ic('chev', 18)}<s></s>${ic('chev', 18, 'r')}${ic('chev', 18, 'l')}</div><div class="cd">${['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'].map((t) => `<u>${t}</u>`).join('')}${cal()}</div></div>
</div>
<div class="dpg find">
  <h3>מצא לידים חדשים</h3><p class="sub">סרוק את Google Maps לעסקים שצריכים אתר.</p>
  <div class="card form"><label>מיקום${ic('pin', 16)}</label><div class="inp" data-k="loc"><span></span></div><div class="chs">${chips(['תל אביב', 'ירושלים', 'חיפה', 'ראשון לציון', 'פתח תקווה', 'נתניה', 'באר שבע'])}</div>
    <div class="sels">${sel('בלי<br>אתר')}${sel('בלי<br>פרסום')}${sel('לפי<br>מיקום')}</div>
    <label>סוג עסק${ic('bld', 16)}</label><div class="inp" data-k="biz"><span></span></div><div class="chs">${chips(['מסעדה', 'מספרה', 'רופא שיניים', 'קפה', 'גן אירועים', 'עורך דין', 'קוסמטיקאית'])}</div>
    <span class="btn go"><q>חיפוש ליד</q>${ic('left', 18)}</span><div class="quo"><span><b data-n="left">10</b> חיפושים נותרו החודש</span><span dir="ltr"><b data-n="used">0</b> / 10</span><i></i></div></div>
  <div class="map"><img src="img/sys/map.webp" alt=""><div class="scan"></div>${PINS.map(([x, y]) => `<span class="pn" style="left:${x - 24}px;top:${y - 80 + 14}px"><svg width="26" height="32" viewBox="0 0 26 32"><path d="M13 31c-2-4.500-11.500-8-11.500-17.500a11.500 11.500 0 0 1 23 0C24.500 23 15 26.500 13 31z" fill="#f5222d" stroke="#fff" stroke-width="1.500"/><path d="M8 12.500 13 8.500l5 4V19H8zM13 11.500v5M10.500 14h5" fill="none" stroke="#fff" stroke-width="1.500"/></svg></span>`).join('')}<div class="found"><b data-n="hit">0</b> לידים חדשים נמצאו</div></div>
</div>
<div class="shade"></div>
<div class="modal"><h6>בחרו את הדרך בה תרצו להעלות את הקובץ</h6>${ic('x', 18, 'mx')}
  <div class="opt drop"><svg class="fic" width="42" height="52" viewBox="0 0 42 52"><path d="M7 1.500h19L40.500 16v28a6 6 0 0 1-6 6H7.500a6 6 0 0 1-6-6V7.500a6 6 0 0 1 6-6zM26 2v10a4 4 0 0 0 4 4h10M21 40V24M14 30.500 21 23.500l7 7"/></svg><p>גרירת קובץ לכאן או העלאה<br>מהמחשב</p><div class="prog"><b><span data-n="up">0</span>%</b><i></i><small>leads.csv</small></div></div>
  <div class="opt"><img src="img/sys/qr.webp" alt=""><p>סריקת הברקוד בעזרת הנייד<br>להעלאת קובץ</p></div></div>
<div class="draw">${ic('x', 18, 'dx')}<div class="dh"><h4>ד״ר יעל רותם</h4><span class="tag">ליד חדש${ic('chev', 14)}</span></div><p class="ty">רופא שיניים</p>
  <div class="dt"><span>טלפון<b dir="ltr">050-0000205</b></span><span>כתובת<b>הברוש 3...</b></span><span>מייל<b dir="ltr">yael@example.com</b></span></div>
  <h5>אנחנו רואים שהתעניינת לגבי העסק הזה.</h5><p class="im">חשוב שתדע את הנתונים הבאים:</p><p class="wr">${ic('warn', 17, 'bad')}לעסק לא קיים אתר</p><p class="wr">${ic('warn', 17, 'bad')}לעסק לא קיים פרסום</p>
  <h6>תוכן הודעת הפנייה</h6><div class="ta"></div><div class="df"><span class="dchip wa">וואטסאפ</span><span class="dchip em">אימייל</span><span class="btn send"><q>שליחת הודעה</q></span></div></div>
<div class="dcur"><i></i><span class="file">leads.csv</span><svg width="30" height="34" viewBox="0 0 30 34"><path d="M4 2.500 25.500 17l-9.800 1.700L10.500 28z" fill="#111018" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg></div>`;

// the stats card, lifted off the dashboard: tilts to the pointer, and each slice / row can be picked
const SEG = [['a', 'בלי אתר בכלל', '#2fc58f'], ['b', 'בלי רשתות חברתיות', '#1f5cff'], ['c', 'אתר שמצריך שידרוג', '#e02493']];
const CARD = `<div class="fc-top"><small>מספר הלידים</small><strong><span data-f="tot">0</span> לידים בסך הכל</strong><img src="img/sys/docs2.webp" alt="" width="108" height="86"></div>
<div class="fc-bot"><div class="fc-don"><svg viewBox="0 0 90 90" aria-hidden="true"><g fill="none" stroke-width="13" stroke-linecap="round" transform="rotate(-90 45 45)"><circle data-s="c" r="38" cx="45" cy="45" stroke="#e02493"/><circle data-s="b" r="38" cx="45" cy="45" stroke="#4f4bd3"/><circle data-s="a" r="38" cx="45" cy="45" stroke="#66bdc5"/></g></svg><b aria-hidden="true"></b></div>
<div class="fc-leg">${SEG.map(([s, t, c]) => `<button type="button" data-s="${s}" aria-pressed="false" style="--c:${c}">${t}<b data-f="${s}">0</b></button>`).join('')}</div></div>`;

export function initDemo(root) {
  const fr = root.querySelector('.sfr'), st = root.querySelector('.stg2'); st.innerHTML = HTML;
  const q = (s) => st.querySelector(s), qa = (s) => [...st.querySelectorAll(s)];
  const cur = q('.dcur'), rows = q('.rows'), arcs = qa('.don circle'), pinsE = qa('.pn');
  const C = 2 * Math.PI * 39.5, C2 = 2 * Math.PI * 38; let run = 0, paused = false, live = false, jobs = [], k = 1, mob = false, fw = 0, fh = 0;
  const fc = document.createElement('div'); fc.className = 'ldc'; fc.setAttribute('role', 'group'); fc.setAttribute('aria-label', 'סיכום הלידים, אפשר לבחור פלח'); fc.innerHTML = CARD; root.querySelector('.sbx').appendChild(fc);
  const fq = (s) => fc.querySelector(s), fa = (s) => [...fc.querySelectorAll(s)], fArcs = ['c', 'b', 'a'].map((s) => fq(`circle[data-s="${s}"]`)), fTxt = ['tot', 'a', 'b', 'c'].map((n) => [fq(`[data-f="${n}"]`), q(`[data-n="${n}"]`)]), stat = q('.stat');
  const F = { want: 0, l: 0, v: 0, hold: false, seg: '', user: false, t: 0, bob: 0, rx: 0, ry: 0, trx: 0, try_: 0, timer: 0 };
  const chat = initChat(root.querySelector('.sbx'), { REDUCED, left: () => q('[data-n="left"]').textContent });
  const pos = { x: 700, y: 980 }, cam = { x: SW / 2, y: SH / 2, z: 1 }, want = { x: SW / 2, y: SH / 2, z: 1, follow: true };
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), out = (t) => 1 - Math.pow(1 - t, 3);

  // every wait / tween runs on this clock, so pausing or leaving the section freezes the story in place
  const tw = (ms, fn, e = (t) => t) => { const id = run; return new Promise((res) => { jobs.push({ id, t: 0, ms, fn, e, res }); }); };
  const wait = (ms) => tw(ms);
  const num = (key, a, b, ms) => { const el = q(`[data-n="${key}"]`); return tw(ms, (t) => { el.textContent = Math.round(a + (b - a) * t); }, out); };
  const donut = (a, b, c) => { const T = a + b + c, g = 11.5, v = [c, b, a]; let o = 0; arcs.forEach((el, i) => { const L = v[i] / T * C; el.style.strokeDasharray = `${Math.max(.01, L - g)} ${C}`; el.style.strokeDashoffset = -(o + g / 2) + ''; o += L; });
    o = 0; const g2 = 15; fArcs.forEach((el, i) => { const L = v[i] / T * C2; el.style.strokeDasharray = `${Math.max(.01, L - g2)} ${C2}`; el.style.strokeDashoffset = -(o + g2 / 2) + ''; o += L; }); };
  const lift = (on) => { if (on && !F.want) F.t = 0; F.want = on ? 1 : 0; };
  const pick = (s, user) => { if (F.seg === s && F.user === user) return; F.seg = s; F.user = user; fc.classList.toggle('pkd', !!s); fa('[data-s]').forEach((e) => { const on = e.dataset.s === s; e.classList.toggle('on', on); if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', on && user); });
    [...rows.children].forEach((e) => e.classList.toggle('faded', user && !!s && !e.dataset.m.includes(s))); };
  const hold = (on, ms = 0) => { clearTimeout(F.timer); if (on) { F.hold = true; if (ms) F.timer = setTimeout(() => hold(false), ms); } else F.timer = setTimeout(() => { F.hold = false; F.t = 0; F.trx = F.try_ = 0; pick('', false); }, 220); };
  fc.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; hold(true); const b = fc.getBoundingClientRect(); F.try_ = ((e.clientX - b.left) / b.width - .5) * 2; F.trx = ((e.clientY - b.top) / b.height - .5) * 2; });
  fc.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hold(false); });
  fc.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const h = e.target.closest('[data-s]'); pick(h ? h.dataset.s : '', true); });
  fc.addEventListener('click', (e) => { const h = e.target.closest('[data-s]'); if (!h) return; pick(h.dataset.s, true); hold(true, matchMedia('(hover: hover)').matches ? 0 : 4200); });
  fc.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && e.target.dataset.s) { hold(true); pick(e.target.dataset.s, true); } });
  fc.addEventListener('focusout', () => hold(false));
  function card(dt, s, X, Y) { // X,Y,s: where the stage is right now, so the card stays tied to its slot
    const cx = X + 220.5 * s, cy = Y + 237 * s, w = Math.max(fw * .31, mob ? 262 : 270), h = w * .894, seen = !mob || cx > fw * .22;
    if (REDUCED) F.l = F.want; else { F.v += ((seen ? F.want : 0) - F.l) * dt * 130 - F.v * dt * 17; F.l = Math.max(0, F.l + F.v * dt); if (!F.want && F.l < .004) F.l = F.v = 0; }
    const l = F.l, on = l > .003; fc.style.visibility = on ? 'inherit' : 'hidden'; fc.style.pointerEvents = l > .6 && F.want ? 'auto' : 'none'; stat.classList.toggle('up', on);
    if (!on) return;
    fTxt.forEach(([a, b]) => { if (a.textContent !== b.textContent) a.textContent = b.textContent; });
    if (!F.user && !paused) { F.t += dt; const n = Math.floor((F.t - 2.3) / 1.05); pick(F.t > 2.3 && n < 3 ? 'abc'[n] : '', false); }
    const vals = [1, 2, 3].map((i) => +fTxt[i][1].textContent), sum = vals[0] + vals[1] + vals[2] || 1; if (F.seg) fq('.fc-don b').textContent = Math.round(vals['abc'.indexOf(F.seg)] / sum * 100) + '%';
    if (!REDUCED) { F.bob += dt; const e = 1 - Math.exp(-dt * 7); F.rx += ((F.hold ? -F.trx * 7 : Math.sin(F.bob * .9) * 1.6) - F.rx) * e; F.ry += ((F.hold ? F.try_ * 9 : Math.cos(F.bob * .7) * 2.4) - F.ry) * e; }
    let tx = mob ? Math.max(w / 2 - 8, Math.min(fw - w / 2 + 8, cx)) : Math.min(cx - fw * .045, X + 436 * s - w / 2), ty = Math.max(h / 2 + 12, cy) + (REDUCED || F.hold ? 0 : Math.sin(F.bob * 1.25) * 5);
    const S = (377 * s + (w - 377 * s) * l) / 463; tx = cx + (tx - cx) * l; ty = cy + (ty - cy) * l;
    fc.style.transform = `translate3d(${(fr.offsetLeft + tx).toFixed(2)}px,${(fr.offsetTop + ty).toFixed(2)}px,0) translate(-50%,-50%) perspective(1100px) rotateX(${(F.rx * l).toFixed(2)}deg) rotateY(${(F.ry * l).toFixed(2)}deg) scale(${S.toFixed(4)})`;
    fc.style.setProperty('--l', Math.min(1, l).toFixed(3)); fc.style.setProperty('--px', (F.ry * l).toFixed(2)); fc.style.setProperty('--py', (-F.rx * l).toFixed(2));
  }
  const at = (el, fx = .5, fy = .5) => { const r = el.getBoundingClientRect(), s = st.getBoundingClientRect(), z = s.width / SW; return { x: (r.left - s.left + r.width * fx) / z, y: (r.top - s.top + r.height * fy) / z }; };
  const move = (el, ms = 850, fx = .5, fy = .55) => { const a = { ...pos }, b = el.nodeType ? at(el, fx, fy) : el, dx = b.x - a.x, dy = b.y - a.y, bow = Math.min(60, Math.hypot(dx, dy) * .12);
    return tw(ms, (t) => { const s = Math.sin(t * Math.PI) * bow, d = Math.hypot(dx, dy) || 1; pos.x = a.x + dx * t - dy / d * s; pos.y = a.y + dy * t + dx / d * s; }, ease); };
  const click = async (el) => { cur.classList.remove('hit'); void cur.offsetWidth; cur.classList.add('hit'); if (el) el.classList.add('press'); await wait(170); if (el) el.classList.remove('press'); };
  const type = async (el, text, ms) => { for (let i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await wait(ms); } };
  const view = (z, x, y, m) => { want.z = mob ? 1 : z; want.fx = x; want.fy = y; want.m = m; }; // m: where a phone looks; without it the phone follows the cursor
  const page = (n) => { q('.dash').classList.toggle('on', n === 'dash'); q('.find').classList.toggle('on', n === 'find'); qa('.nv').forEach((e) => e.classList.toggle('on', e.dataset.k === n)); };

  function reset() {
    run++; jobs = []; F.want = F.l = F.v = 0; F.hold = false; clearTimeout(F.timer); pick('', false); page('dash'); st.classList.remove('dim'); ['.modal', '.draw', '.cal', '.found'].forEach((s) => q(s).classList.remove('on')); q('.cal').style.opacity = '';
    rows.innerHTML = R.map((r) => row(r)).join(''); qa('[data-n]').forEach((e) => { e.textContent = e.dataset.n === 'left' ? '10' : '0'; });
    qa('.inp').forEach((e) => { e.classList.remove('foc'); e.firstElementChild.textContent = ''; }); qa('.find .dchip,.df .dchip,.cd i').forEach((e) => e.classList.remove('on'));
    q('[data-k="date"] span').textContent = 'לפי תאריך פרסום'; q('[data-k="date"]').classList.remove('foc'); pinsE.forEach((e) => e.classList.remove('on')); q('.map').classList.remove('scanning');
    q('.go q').textContent = 'חיפוש ליד'; q('.quo i').style.width = '0'; q('.ta').textContent = ''; q('.send').classList.remove('done'); q('.send q').textContent = 'שליחת הודעה'; q('.drop').className = 'opt drop'; cur.classList.remove('carry');
    qa('.draw .tag').forEach((e) => { e.classList.remove('ok'); }); donut(.01, .01, .01); Object.assign(pos, { x: 640, y: 700 }); view(1);
  }
  function still() { // reduced motion: one complete, quiet screen
    reset(); [['tot', 255], ['a', 170], ['b', 47], ['c', 38]].forEach(([n, v]) => { q(`[data-n="${n}"]`).textContent = v; }); donut(170, 47, 38); cur.style.display = 'none'; F.want = 1;
  }
  const stats = (f, t, ms) => Promise.all([num('tot', f[0], t[0], ms), num('a', f[1], t[1], ms), num('b', f[2], t[2], ms), num('c', f[3], t[3], ms), tw(ms, (u) => donut(...[1, 2, 3].map((i) => Math.max(.01, f[i] + (t[i] - f[i]) * u))), out)]);

  async function story() {
    // 1. dashboard wakes up
    [...rows.children].forEach((r, i) => { r.classList.add('pre'); wait(450 + i * 110).then(() => r.classList.remove('pre')); });
    arcs.forEach((a) => { a.style.opacity = 0; }); wait(120).then(() => arcs.forEach((a) => { a.style.opacity = 1; }));
    view(1, 480, 250, 330); stats([0, 0, 0, 0], [255, 170, 47, 38], 1900); await wait(500); lift(true); await wait(5200);
    // 2. publishing date through the calendar
    const date = q('[data-k="date"]'); await move(date); view(1.25, 700, 480); await click(date); date.classList.add('foc'); q('.cal').classList.add('on'); await wait(550);
    const d15 = q('[data-d="15"]'); await move(q('[data-d="4"]'), 500); await move(d15, 520); await click(d15); d15.classList.add('on'); await wait(380); date.firstElementChild.textContent = '15.08.2026'; date.classList.remove('foc'); q('.cal').classList.remove('on'); await wait(500);
    // 3. new search on the map
    view(1); await wait(500); lift(false); const nf = q('[data-k="find"]'); await move(nf, 950, .6); await click(nf); page('find'); view(1.18, 1010, 400, 1070); await wait(650);
    const loc = q('[data-k="loc"]'); await move(loc, 650, .6); await click(loc); loc.classList.add('foc'); await type(loc.firstElementChild, 'באר שבע', 85); q('.find [data-t="באר שבע"]').classList.add('on'); await wait(300);
    const ch = q('.find [data-t="רופא שיניים"]'); await move(ch, 750); await click(ch); loc.classList.remove('foc'); ch.classList.add('on'); q('[data-k="biz"] span').textContent = 'רופא שיניים'; await wait(320);
    const go = q('.go'); await move(go, 700); await click(go); q('.go q').textContent = 'סורק...'; view(1, 330, 480, 330); q('.map').classList.add('scanning'); await wait(650); q('.found').classList.add('on');
    tw(500, (t) => { q('.quo i').style.width = t * 10 + '%'; }, out); num('used', 0, 1, 300); num('left', 10, 9, 300); num('hit', 0, 17, 2100);
    for (const i of [2, 0, 9, 4, 16, 1, 7, 12, 3, 8, 14, 5, 10, 6, 11, 15, 13]) { pinsE[i].classList.add('on'); await wait(118); }
    q('.map').classList.remove('scanning'); q('.go q').textContent = 'חיפוש ליד'; await wait(900);
    // 4. import a customer file
    const cu = q('[data-k="cust"]'); view(1); await move(cu, 900, .6); await click(cu); st.classList.add('dim'); q('.modal').classList.add('on'); view(1.15, 800, 450, 756); await wait(500);
    await move({ x: 1190, y: 760 }, 600); cur.classList.add('carry'); await wait(260); const dr = q('.drop'); dr.classList.add('over'); await move(dr, 950, .5, .45); await click(); cur.classList.remove('carry'); dr.classList.remove('over'); dr.classList.add('up');
    await num('up', 0, 100, 1500); dr.classList.add('fin'); await wait(650); q('.modal').classList.remove('on'); st.classList.remove('dim'); await wait(350);
    // 5. the leads are in: numbers grow, open one and write to it
    const ds = q('[data-k="dash"]'); view(1); await move(ds, 700, .6); await click(ds); page('dash'); view(1, 480, 300, 330); await wait(350);
    rows.insertAdjacentHTML('afterbegin', row(NEW, 'pre new')); const nr = rows.firstElementChild; void nr.offsetWidth; nr.classList.remove('pre'); stats([255, 170, 47, 38], [272, 181, 52, 39], 1500); lift(true); await wait(5200); lift(false); view(1, 480, 300);
    await move(nr, 850, .55); nr.classList.add('hov'); await click(nr); st.classList.add('dim'); q('.draw').classList.add('on'); view(1.18, 200, 340, 300); await wait(700);
    const ta = q('.ta'); move({ x: 330, y: 470 }, 700); for (let i = 3; i <= MSG.length + 2; i += 3) { ta.textContent = MSG.slice(0, i); await wait(34); } await wait(350);
    const wa = q('.wa'); await move(wa, 550); await click(wa); wa.classList.add('on'); await wait(200); const sd = q('.send'); await move(sd, 700); await click(sd); sd.classList.add('done'); q('.send q').textContent = 'ההודעה נשלחה'; q('.draw .tag').classList.add('ok'); q('.draw .tag').firstChild.textContent = 'בטיפול'; await wait(1100);
    q('.draw').classList.remove('on'); st.classList.remove('dim'); nr.classList.remove('hov'); view(1, 400, 640, 330); const tg = nr.querySelector('.tag'); tg.firstChild.textContent = 'בטיפול'; tg.classList.add('ok'); lift(true); await move({ x: 700, y: 760 }, 900); await wait(2600); lift(false); await wait(450);
    q('.draw .tag').firstChild.textContent = 'ליד חדש'; start();
  }
  function start() { q('.draw .tag').firstChild.textContent = 'ליד חדש'; if (REDUCED) return still(); reset(); story(); }

  function fit() { const w = fr.clientWidth, h = fr.clientHeight; if (w === fw && h === fh) return; fw = w; fh = h; mob = innerWidth <= 820; k = mob ? Math.max(w / 640, h / SH) : w / SW; }
  function tick(dt) {
    if (!live) { live = true; start(); }
    fit();
    if (!paused && !F.hold) { const ms = dt * 1000; for (const j of jobs.slice()) { if (j.id !== run) continue; j.t += ms; const u = Math.min(1, j.t / j.ms); if (j.fn) j.fn(j.e(u)); if (u >= 1) { jobs.splice(jobs.indexOf(j), 1); j.res(); } }
      cur.style.transform = `translate(${pos.x.toFixed(1)}px,${pos.y.toFixed(1)}px)`; }
    // camera: gentle push-in on desktop; on phones it follows the action so the text stays readable
    const z = want.z, vw = fw / (k * z), vh = fh / (k * z); let tx = want.fx ?? pos.x, ty = want.fy ?? pos.y; if (mob) tx = want.m ?? pos.x;
    tx = Math.max(vw / 2, Math.min(SW - vw / 2, tx)); ty = vh >= SH ? SH / 2 : Math.max(vh / 2, Math.min(SH - vh / 2, ty));
    const e = 1 - Math.exp(-dt * 2.6); cam.x += (tx - cam.x) * e; cam.y += (ty - cam.y) * e; cam.z += (z - cam.z) * e;
    const s = k * cam.z, X = Math.min(0, Math.max(fw - SW * s, fw / 2 - cam.x * s)), Y = Math.min(0, Math.max(fh - SH * s, fh / 2 - cam.y * s)); st.style.transform = `translate(${X.toFixed(2)}px,${Y.toFixed(2)}px) scale(${s.toFixed(4)})`; card(Math.min(dt, .04), s, X, Y); chat.tick(dt, fr, mob, paused);
  }
  const pb = root.querySelector('.spz'), rb = root.querySelector('.srs');
  if (REDUCED) root.querySelector('.sct').hidden = true;
  const setP = (v) => { paused = v; st.classList.toggle('paused', v); pb.setAttribute('aria-pressed', v); pb.querySelector('span').textContent = v ? 'המשך הדגמה' : 'השהיית ההדגמה'; };
  pb.addEventListener('click', () => setP(!paused)); rb.addEventListener('click', () => { setP(false); start(); chat.start(); });
  return { tick, get dbg() { return { chat: chat.dbg, lift: +F.l.toFixed(2), seg: F.seg, hold: F.hold, paused, jobs: jobs.length, pos, page: q('.find').classList.contains('on') ? 'find' : 'dash', modal: q('.modal').classList.contains('on'), draw: q('.draw').classList.contains('on'), tot: q('[data-n="tot"]').textContent }; } };
}
