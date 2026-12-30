const $ = (s) => document.querySelector(s);
import { initDemo } from './demo.js';
import { initTree } from './tree.js';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = [
  { id:'turnkey', img:'img/turnkey.jpg', name:'TurnKey Lender', type:'אתר', client:'TurnKey Lender', when:'יולי–אוגוסט 2026', role:'איפיון, עיצוב', url:'https://correctui.co.il/turnkey-lender/', text:'ספקית בינלאומית של פתרונות אוטומציה לתעשיית ההלוואות פנתה אלינו לעיצוב מחדש של האתר הראשי. המטרות: לשפר את חוויית המשתמש וההצגה הכללית, להקל על שיעורי המרה גבוהים יותר ולחזק את תדמית המותג.' },
  { id:'rite', img:'img/rite.jpg', name:'RiteFlow', type:'אתר SaaS', client:'RiteFlow', when:'ינואר 2025', role:'איפיון, עיצוב', url:'https://correctui.co.il/riteflow/', text:'מוצר SaaS של סטארט-אפ לשיפור תהליכים באמצעות אנליטיקה, אוטומציה ושיתוף פעולה בין צוותים. קו נקי ומינימליסטי, טיפוגרפיה גדולה וכרטיסים שמציגים מידע בצורה ברורה.' },
  { id:'victory', img:'img/victory.jpg', name:'Victory Park', type:'אתר', client:'RC Victory Park Residences', when:'ספטמבר–אוקטובר 2025', role:'איפיון, עיצוב', url:'https://correctui.co.il/victory-park/', text:'האתר הרשמי של פרויקט נדל״ן יוקרה במוסקבה: דירות למכירה, עיצוב, מיקומים, תשתיות ושירותים.' },
  { id:'premium', img:'img/natan.jpg', res:'הכנסות ×3 תוך פחות מחודש', name:'Premium', type:'חנות אונליין', client:'פרימיום — מגשי פירות', when:'אפריל–מאי 2025', role:'איפיון, עיצוב', url:'https://correctui.co.il/נתן-סיעוד-מערכת-ניהול-עובדים-זרים/', text:'אתר מכר לשירות משלוחי מגשי וסלסלות פירות מעוצבים. האתגר היה להיכנס לשוק רווי באתרים דומים. תוך פחות מחודש מעליית האתר, החברה שילשה את ההכנסות.' },
  { id:'novo', img:'img/novo.jpg', name:'נובו מטבחים', type:'אתר', client:'נובו מטבחים', when:'ספטמבר–אוקטובר 2025', role:'איפיון, עיצוב', url:'https://correctui.co.il/נובו-מטבחים/', text:'התחלתי בהבנת המותג וקהל היעד, בניתי מבנה עמודים ב-wireframes ועיצבתי שפה נקייה ואלגנטית של יוקרה: תמונות גדולות, טיפוגרפיה מאופקת ופלטה מאופקת. בנוסף: התאמה מלאה למובייל, אופטימיזציה לביצועים ו-SEO.' },
  { id:'arad', img:'img/arad.jpg', name:'תיירות ערד', type:'אתר', client:'עיריית ערד', when:'ינואר–אפריל 2023', role:'איפיון, עיצוב', url:'https://correctui.co.il/תיירות-ערד-חדש/', text:'העירייה חיפשה סוכנות שתגדיל את הפעילות התיירותית ואת מכירת הכרטיסים לאטרקציות. עיצבתי מסע רגשי בהשראת המדבר: תמונות רחבות, צבעי אדמה חמים וניווט מהיר ללינה, מסלולים, בילוי ואירועים.' }
];

const LIVE = {"turnkey": "https://www.turnkey-lender.com/", "biofor": "https://www.biofor.co.il/", "novo": "https://novok.co.il/", "arad": "https://travelarad.co.il/"};
const DESC = {"turnkey": ["Turnkey Lender היא ספקית בינלאומית של פתרונות אוטומציה לתעשיית ההלוואות. החברה פנתה אלינו בבקשה לעיצוב מחדש של אתר האינטרנט הראשי שלה. מטרות הפרויקט היו לשפר את עיצוב חוויית המשתמש ואת ההצגה הכללית על מנת להקל על שיעורי המרה גבוהים יותר בקרב לקוחות ולחזק את תדמית המותג."], "rite": ["RiteFlow הוא מוצר SaaS של חברת סטארט-אפ, האתר מציג מוצר טכנולוגי שמטרתו לשפר תהליכים באמצעות <strong>אנליטיקה, אוטומציה ושיתוף פעולה בין צוותים</strong>. באתר מוצגים היתרונות המרכזיים של המערכת, דוגמאות לפיצ'רים, והסבר איך המוצר יכול לעזור לארגונים לנתח נתונים, לייעל עבודה ולשפר ביצועים.", "המבנה של האתר כולל גם אזורי הסבר על הפיצ’רים, קריאות לפעולה (CTA) להורדה או יצירת קשר, והדגמה של ממשק המערכת דרך צילומי מסך של הדשבורד.", "מטרת העיצוב היה ללכת על קו נקי ומינימליסטי, שימוש בטיפוגרפיה מודרנית וגדולה ושימוש ב-כרטיסים (Cards) להצגת מידע בצורה ברורה ונקייה."], "victory": ["האתר הוא <strong>האתר הרשמי של פרויקט נדל״ן יוקרה במוסקבה בשם RC Victory Park Residences</strong> — קומפלקס מגורים גבוה איכותי בקרבת פארק “Victory Park” במוסקבה.", "האתר מציג מידע פרסומי על הדירות למכירה, עיצוב, מיקומים, תשתיות ושירותים בפרויקט, כולל מחירים, תמונות ופרטים ליצירת קשר עם סוכני הנדל״ן."], "premium": ["אתר מכר של שירות משלוחי מגשי וסלסלות פירות מעוצבים, מארזי קינוחים וסושי פירות בישראל. האתר מציע רכישה אונליין של מגוון מוצרים טריים ומתוקים שנועדו ככיבוד, מתנות או לאירוח לאירועים שונים.", "<strong>האתגר היה להכנס לשוק מגשי הפירות שרווי באתרים מאותם הסוג, תוך פחות מחודש מהרגע שהאתר עלה חברת פרימיום שילשה את ההכנסות שלה בעקבות חשיפת הלקוחות שלהם לאתר והצליחה להטביע חותם בשוק מגשי הפירות והסושי </strong>"], "pick": ["חברת PickApp הינה חברה שמתעסקת בניהול מערכי הסעות למגוון תחומים כמו מקומות עבודה, אירועים ולשוק הפרטי.", "לפני שהקמנו את האתר ומערכת הניהול החברה התנהלה דרך אפליקציית הווצאפ והכל היה מסורבל ומסובך בלי תיעודים ואפשרות לעקוב אחרי מערכי ההסעות.", "האתגר היה לאפיין ולעצב מערכת ניהול, אפליקציית ios ו Android ואתר אינטרנט ולהעביר את כלל הלקוחות להשתמש בפלטפורמות השונות.", "תוך כמה חודשים החברה הגדילה את הקפי הלקוחות והפכה להיות חברה ריווחית מה שלפני זה פחות הצליח."], "boxcar": ["באתר הזה חקרתי את עולם הרכב כדי להבין איך לגרום למשתמש הרגשה של תנועה, זרימה, דינמיקה אך גם סדר אמינות וביטחון. האתר עוצב כדי להציג רכבים, מפרטים ותמונות בצורה מושכת ומאורגנת, כך שהמשתמש ירגיש שהוא נכנס לתצוגת מכירות מרהיבה עם תחושת חזות מקצועית וברורה. השתדלתי לאזן בין מראה חזיתי מרשים (תמונות גדולות, גלריות, רקעים דינמיים) לבין קריאות וניווט פשוט כך שהלקוח יוכל להגיע בקלות לרכב שמעוניין בו, לראות תמונות, מפרט, ולהתקדם לרכישה או יצירת קשר."], "biofor": ["כמעצב (UI/UX) של אתר Biofor, שאבתי את ההשראה מעולמות הקוסמטיקה המדעית והשקיפות המדעית שהמותג מייצג.", "בממשק ובבחירות העיצוביות נתתי דגשתי על נקיון ואלגנטיות שימוש בפלטת צבעים מזוככת, מרווחים אוויריים, טיפוגרפיה עדינה וקריאות גבוהה כדי לאפשר למבקרים להתרכז בתוכן ובמסר, ולא להיות מוסחים מעודפי עיצובים.", "לביו פור היה אתר מיושן שהיה צריך לעבור מתיחת פנים משמעותית וכתוצאה מזה ההמרה באתר עלתה משמעותית והמכירות גדלו באופן ניכר."], "novo": ["בתהליך העבודה על האתר התחלתי בהבנת המותג, קהל היעד והמסר המרכזי – יצירת חוויית פרימיום שמדגישה איכות, עיצוב והתאמה אישית. לאחר מכן בניתי מבנה עמודים ברור באמצעות wireframes, כדי לייצר ניווט אינטואיטיבי והיררכיית תוכן נכונה. בשלב העיצוב גיבשתי שפה חזותית נקייה ואלגנטית, עם דגש על תמונות גדולות ואיכותיות, טיפוגרפיה מאופקת ופלטת צבעים שמחזקת תחושת יוקרה ואמינות. בהמשך חיברתי את העיצוב לפיתוח תוך התאמה מלאה למובייל, שילוב קריאות לפעולה ברורות וטפסי יצירת קשר, ולבסוף בוצעו אופטימיזציה לביצועים ו-SEO כדי להבטיח אתר מהיר, נגיש וממוקד בהמרות."], "arad": ["תיירות ערד הגיעו אלינו אחרי חיפוש נרחב אחרי סוכנות שתדע לתת מענה לדרישה שלהם להגדלת הייקף הפעילות התיירותית בערד, חשיפת האירועים המתקיימים והגדלת מחזור ממכירת כרטיסים לאטרקציות המוצעות בעיר.", "שאבתי השראה מעולם התיירות המדברי, מהמרחבים הפתוחים, מהאור של השקיעה, מהרוגע של הלילות המדבריים והשפע שבטבע כל זאת כדי להעביר את התחושה שמי שמבקר בערד לא נכנס רק לעיר, אלא למסע רגשי. בממשק עיצבתי מראה שקוף, נעים ועדין, עם דגש על חזות חזקה: תמונות רחבות בעיקר בראש הדף, צבעי אדמה חמים, רקעים דהויים להבלטת התוכן, וצבעי ניגוד עדינים שמכוונים לקריאות.", "<strong>הבנת קהל היעד וחזון התוכן</strong> – הבנתי שמטיילים יזדקקו למידע ברור על לינה, מסלולים, אטרקציות, אירועים. חשוב שהם ירגישו שאפשר \"לצאת מהתרגשות\" כבר מהעמוד הראשי.", "<strong>איפיון חוויית המשתמש (UX)</strong> – הגדרתי שעמוד הבית יקשר את המבקר במהירות לקטגוריות “לינה”, “מסלולים”, “בילוי וקולינריה” ו”אירועים”, כדי שאדם יוכל להגיע למידע שרלוונטי אליו בכמה הקלקות בודדות. ניווט פשוט, מיקומים ברורים של כפתורי קריאה לפעולה (CTA) “ראי פרטים”, “קרא עוד”, “הזמן כרטיסים.", "<strong>עיצוב חזותי (UI)</strong> – בחרתי טיפוגרפיה קריאה אך עם אופי, צבעים שמשלבים גווני קרם, חום, זהב ולבן כדי לתת חמימות, אך גם תחושת אווריריות. תמונות גדולות של נופים, קווי חלוקה שקופים, אייקונים עדינים שמסמנים מסלולים, אטרקציות ותקשורת."]};

/* ---------- chapters & path ---------- */
const CH = [
  { s: 0.00, n: 'פתיחה' }, { s: 0.06, n: 'העבודות' }, { s: 0.55, n: 'מה אני עושה' },
  { s: 0.855, n: 'מערכות חכמות', sy: .34 }, { s: 0.878, n: 'אודות' }, { s: 0.975, n: 'בואו נדבר' }
];
/* The white 'smart systems' sheet is an extra stretch of scroll inserted at SY_A. The page scroll q (0..1) covers everything;
   p, the original journey position, stands still while the sheet is on. */
// On desktop the three service cards share one screen, so the sheet comes in right after them (at SY_A) and p jumps to SY_R behind it, unseen.
// Phones slide the cards sideways first, so there the sheet comes in later.
// The about page already lies under the sheet when it lifts off, so p goes on from SY_R behind it.
const SY_R = .875, SY_X = 270, SY_L = 949; let SY_A = .815, SY_T = 0; // vh
// the works stretch (p .06-.47) was tuned for 9 projects; keep the same scroll per project whatever their number
const WS0 = .06, WS1 = .47, WSK = P.length / 9, WSC = (WS1 - WS0) * SY_L * (1 - WSK);
const vOf = (p) => p * SY_L - (Math.min(WS1, Math.max(WS0, p)) - WS0) * SY_L * (1 - WSK);
const pV = (v) => v <= WS0 * SY_L ? v / SY_L : v < WS1 * SY_L - WSC ? WS0 + (v / SY_L - WS0) / WSK : (v + WSC) / SY_L;
const pOf = (q) => { const v = q * SY_T, o = v - vOf(SY_A); return o <= 0 ? pV(v) : o < SY_X ? (o < SY_X / 2 ? SY_A : SY_R) : SY_R + (o - SY_X) / SY_L; };
const syOf = (q) => Math.min(1, Math.max(0, (q * SY_T - vOf(SY_A)) / SY_X));
const qSy = (y) => (vOf(SY_A) + y * SY_X) / SY_T;
const qOf = (p) => (p <= SY_A ? vOf(p) : p < SY_R ? vOf(SY_A) : vOf(SY_A) + SY_X + (p - SY_R) * SY_L) / SY_T;
function setTrack() {
  const a = innerWidth > 820 ? .572 : .815; if (a === SY_A && SY_T) return false;
  SY_A = a; SY_T = vOf(a) + SY_X + (1 - SY_R) * SY_L; $('#scroller').style.height = `${(SY_T + 101).toFixed(2)}vh`; CH.forEach((c) => { c.q = c.sy ? qSy(c.sy) : qOf(c.s); }); return true;
}
setTrack();

/* ---------- loader: the project screenshots ---------- */
let loaded = 0; const total = P.length;
let ldReal = 0, ldShow = 0, ldReady = false; const ldT0 = performance.now();
const setPct = (n) => { ldReal = Math.max(ldReal, n); };
(function ldTick() {
  const tgt = Math.min(ldReal, (performance.now() - ldT0) / 1500 * 100);
  ldShow += (tgt - ldShow) * .1; if (tgt - ldShow < .35) ldShow = tgt;
  $('#lfill').style.transform = `scaleX(${(ldShow / 100).toFixed(4)})`; const pc = $('#pct'); pc.style.right = ldShow.toFixed(2) + '%'; pc.textContent = String(Math.round(ldShow)).padStart(3, '0');
  $('#loader').setAttribute('aria-valuenow', Math.round(ldShow));
  if (ldShow >= 100 && ldReady) { setTimeout(() => $('#enter').click(), 350); return; }
  requestAnimationFrame(ldTick);
})();
P.forEach((p) => { const im = new Image(); im.onload = im.onerror = () => { loaded++; setPct(loaded / total * 100); if (loaded === total) ready(); }; im.src = `img/full/${p.id}.webp`; });

/* ---------- state, input ---------- */
let target = 0, qS = 0, pS = 0, chap = -1, entered = false;
const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const readScroll = () => { target = Math.min(1, Math.max(0, scrollY / maxScroll())); };
addEventListener('scroll', readScroll, { passive: true });
addEventListener('pointermove', (e) => { curT.x = e.clientX; curT.y = e.clientY; cur.style.opacity = e.pointerType === 'mouse' ? 1 : 0; });
const cur = $('#cur'), curT = { x: -50, y: -50 }, curP = { x: -50, y: -50 };
addEventListener('resize', () => {
  const p0 = pS, y0 = syOf(qS); if (setTrack() && entered) { qS = y0 > 0 && y0 < 1 ? qSy(y0) : qOf(p0); scrollTo({ top: qS * maxScroll(), behavior: 'instant' }); } // the page got longer or shorter: stay in the same place
  readScroll();
}); dispatchEvent(new Event('resize'));

/* ---------- HUD ---------- */
const idx = $('#index');
CH.slice(1).forEach((c, k) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span>0${k + 1}</span>${c.n}`; b.addEventListener('click', () => goTo(c.q)); idx.appendChild(b); });
const idxB = [...idx.children];
function goTo(p) { scrollTo({ top: p * maxScroll() + 2, behavior: REDUCED ? 'auto' : 'smooth' }); }
function setChap(i) {
  if (i === chap) return; chap = i;
  $('#cn').textContent = '0' + i; idxB.forEach((b, k) => b.classList.toggle('on', k === i - 1));
}
let lastFocus = null;
let casePan = 0;
function openCase(i) {
  const p = P[i]; lastFocus = document.activeElement; const im = $('#ci'); im.src = `img/full/${p.id}.webp`; im.alt = `צילום מסך של ${p.name}`;
  $('#cname').textContent = p.name; $('#cp').innerHTML = (DESC[p.id] || [p.text]).map((t) => `<p>${t}</p>`).join(''); $('#cp').scrollTop = 0;
  $('#cd').innerHTML = `<span><b>תהליך:</b> ${p.role}</span><span><b>זמן עבודה:</b> ${p.when.replace(/\s*[–-]\s*/g, ' - ')}</span>`;
  const cu = $('#cu'); if (LIVE[p.id]) { cu.href = LIVE[p.id]; cu.hidden = false; } else { cu.removeAttribute('href'); cu.hidden = true; } const c = $('#case'); c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); c.scrollTop = 0; $('#cx').focus();
  const fig = $('#cfig'); fig.scrollTop = 0; cancelAnimationFrame(casePan);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let stop = false, t0 = 0, y = 0; const halt = () => { stop = true; };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) => fig.addEventListener(ev, halt, { once: true, passive: true }));
  const step = (t) => { if (stop || !c.classList.contains('on')) return; if (!t0) t0 = t; const dt = t - t0; t0 = t;
    if (!fig.matches(':hover') || matchMedia('(hover: none)').matches) { y += dt * 0.045; fig.scrollTop = y; if (y >= fig.scrollHeight - fig.clientHeight) return; } casePan = requestAnimationFrame(step); };
  setTimeout(() => { if (!stop) casePan = requestAnimationFrame(step); }, 1400);
}
const closeCase = () => { $('#case').classList.remove('on'); if (lastFocus) lastFocus.focus(); };
$('#cx').addEventListener('click', closeCase);
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCase(); } });
$('#brand').addEventListener('click', (e) => { e.preventDefault(); goTo(0); });

/* ---------- project reveal card ---------- */
const sv = $('#sv'), tr = $('#tr'), svCards = [...tr.children], svDots = [...$('#sprog').children];
const smo = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
document.querySelectorAll('#sv [data-go],#ab [data-go],#hero [data-go]').forEach((b) => b.addEventListener('click', () => goTo(CH[+b.dataset.go].q)));
let svOn = false;
const stgs = [...document.querySelectorAll('.stg')];
function fitStg() { stgs.forEach((s) => { const r = s.parentElement; if (r.clientWidth) s.style.setProperty('--k', Math.min(r.clientWidth / 1090, r.clientHeight / 560)); }); }
const scls = [...document.querySelectorAll('#sv .scl')];
function fitScl() { scls.forEach((c) => { if (!c.clientHeight) return; c.classList.remove('c1', 'c2', 'c3', 'c4');
  for (const k of ['c1', 'c2', 'c3', 'c4']) { if (c.scrollHeight <= c.clientHeight + 1) break; c.classList.add(k); } }); }
addEventListener('resize', () => { fitStg(); fitScl(); }); document.fonts && document.fonts.ready.then(() => fitScl());
const tree = initTree(sv, { REDUCED });
function updSv(p, dt, cover) { // cover: how much of the screen the white sheet already took; once it is full the cards behind it are switched off
  // the one dark section: a sheet that rises over the works and is then covered by the white one
  const inn = REDUCED ? (p > .5 ? 1 : 0) : smo(.475, .53, p), y = 1 - inn, on = cover < 1 && inn > .001;
  document.body.classList.toggle('insv', on && y < .08 && cover < .9); document.body.classList.toggle('svtr', on && y > .02 && y < .98);
  sv.style.visibility = on ? 'visible' : 'hidden'; sv.style.pointerEvents = on && inn > .6 ? 'auto' : 'none';
  if (inn < .02) tree.reset(); if (!on) return; const r = Math.min(1, y * 6) * 40; sv.style.transform = y > .0001 ? `translate3d(0,${(y * 100).toFixed(3)}%,0)` : 'none'; sv.style.borderRadius = `${r}px ${r}px 0 0`;
  fitStg(); if (!scls.fitted) { fitScl(); scls.fitted = 1; }
  if (innerWidth > 820) return tree.tick(dt, inn > .8);
  tree.off(); const t = Math.min(1, Math.max(0, (p - .545) / (.8 - .545))), f = t * (svCards.length - 1);
  tr.style.transform = `translate3d(${f * (svCards[0].offsetWidth + 40)}px,0,0)`;
  svDots.forEach((d, i) => d.classList.toggle('on', i === Math.round(f)));
}
/* ---------- works: asymmetric drag gallery ---------- */
// One endless strip. Scroll and drag move it; a card's size depends only on how far it is from the middle of the screen.
const wk = $('#wk'), wstage = $('#wstage'), wcnt = $('#wcnt'); const WN = P.length, wC = [];
const W0 = .06, W1 = .47;
// per project: [width, vertical shift in % of screen height, colour behind an inset screenshot]
const WG = [[344, 0], [272, 5], [304, -4], [336, 1], [264, -8], [280, 6]];
const W_GAP = 14, W_MIN = .24;
let wLen = 0; const wMid = WG.map(([w]) => { const m = wLen + w / 2; wLen += w + W_GAP; return m; });
let wG = 1, wVW = 0, wVH = 0, wMob = false, wTab = []; const WSTEP = 4;
const wLayout = () => {
  wVW = innerWidth; wVH = innerHeight; wMob = wVW <= 820;
  wG = Math.min(wVH * (wMob ? .56 : .64) / 1.25, wVW * (wMob ? .7 : .34)) / 344;
  // strip distance -> screen distance: near the middle 1:1, towards the edges compressed, so neighbours never overlap
  const R = wMob ? wVW * 2 : wVW; let u = 0; wTab = [0];
  for (let x = 0; x < wVW; x += WSTEP) { u += WSTEP / (W_MIN + (1 - W_MIN) * (1 - smo(.1 * R, .52 * R, x + WSTEP / 2))); wTab.push(u); }
  wC.forEach((w) => { const W = w.g[0] * wG, H = W * 1.25; w.W = W; w.H = H; w.dev.style.cssText = `width:${W.toFixed(1)}px;height:${H.toFixed(1)}px;margin:${(-H / 2).toFixed(1)}px 0 0 ${(-W / 2).toFixed(1)}px;${w.g[2] ? `background:${w.g[2]}` : ''}`; });
  wC.forEach((w) => { const sw = w.scr.clientWidth, sh = w.scr.clientHeight, ih = w.img.naturalWidth ? sw * w.img.naturalHeight / w.img.naturalWidth : sh * 2;
    w.scr.style.setProperty('--sh', sh + 'px'); w.scr.style.setProperty('--sd', Math.max(1.6, Math.min(9, (ih - sh) / 240)).toFixed(1) + 's'); });
};
const wX = (u) => { const m = Math.abs(u), n = wTab.length - 1; let x; if (m >= wTab[n]) x = n * WSTEP + (m - wTab[n]) * W_MIN; else { let lo = 0, hi = n; while (hi - lo > 1) { const k = (lo + hi) >> 1; if (wTab[k] <= m) lo = k; else hi = k; } x = (lo + (m - wTab[lo]) / (wTab[hi] - wTab[lo])) * WSTEP; } return u < 0 ? -x : x; };
let wPos = null, wOff = 0, wT = 0, wOn = -1, wDrag = null, wMoved = false, wFast = 0;
// three copies of the set keep the strip endless on very wide screens
const WK = 3;
for (let k = 0; k < WK; k++) P.forEach((p, i) => {
  const c = document.createElement('div'); c.className = 'wc' + (WG[i][2] ? ' ins' : ''); if (k) c.setAttribute('aria-hidden', 'true');
  c.innerHTML = `<button class="dev" type="button"${k ? ' tabindex="-1"' : ''} aria-label="${p.name}: לפתיחת סיפור הפרויקט"><span class="scr"><img src="img/full/${p.id}.webp" alt="" draggable="false" decoding="async"></span></button><div class="wcap">${p.name}<i aria-hidden="true">↖</i></div>`;
  const w = { c, i, k, g: WG[i], dev: c.querySelector('.dev'), scr: c.querySelector('.scr'), img: c.querySelector('img'), cap: c.querySelector('.wcap'), s: 0, d: 0 };
  w.dev.addEventListener('click', () => { if (wMoved) return; if (w.s > .5) openCase(i); else { wOff += w.d; wFast = 0; } });
  w.dev.addEventListener('focus', () => { if (w.dev.matches(':focus-visible') && w.s < .8) wOff += w.d; });
  if (!k) w.img.addEventListener('load', wLayout); wstage.appendChild(c); wC.push(w);
});
wLayout(); addEventListener('resize', wLayout);
wk.addEventListener('pointerdown', (e) => { if (e.button) return; wMoved = false; wDrag = { id: e.pointerId, x0: e.clientX, x: e.clientX, t: performance.now(), v: 0 }; });
addEventListener('pointermove', (e) => {
  if (!wDrag || e.pointerId !== wDrag.id) return;
  if (!wMoved) { if (Math.abs(e.clientX - wDrag.x0) < 7) return; wMoved = true; wk.classList.add('drag'); wDrag.x = e.clientX; }
  const now = performance.now(), du = (e.clientX - wDrag.x) / wG; wOff += du; wFast = 1;
  wDrag.v = wDrag.v * .6 + (du / Math.max(4, now - wDrag.t)) * .4; wDrag.x = e.clientX; wDrag.t = now;
});
const wDrop = (e) => { if (!wDrag || e.pointerId !== wDrag.id) return; if (wMoved && performance.now() - wDrag.t < 90) wOff += Math.max(-520, Math.min(520, wDrag.v * 260)); wDrag = null; wk.classList.remove('drag'); };
addEventListener('pointerup', wDrop); addEventListener('pointercancel', wDrop);
wk.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); wOff -= e.deltaX / wG; wFast = 1; }, { passive: false });
function updWk(p) {
  const a = p < .53 ? smo(.008, .036, p) : 0;
  document.body.classList.toggle('inwk', a > .02 && p < .5); wk.style.opacity = a; wk.style.visibility = a > .01 ? 'visible' : 'hidden'; wk.style.pointerEvents = a > .6 ? 'auto' : 'none';
  if (a <= .01) { wPos = null; return; }
  const t = Math.min(1, Math.max(0, (p - W0) / (W1 - W0))), goal = wMid[0] + t * (wMid[WN - 1] - wMid[0]) + wOff;
  const now = performance.now(), dt = Math.min(.1, (now - (wT || now)) / 1000); wT = now;
  if (wPos === null || REDUCED) wPos = goal; else wPos += (goal - wPos) * (1 - Math.exp(-dt * (wDrag && wMoved ? 16 : wFast ? 5 : 3)));
  if (wFast && !wDrag && Math.abs(goal - wPos) < 1) wFast = 0;
  const L2 = wLen * WK, cy = wVH * (wMob ? .44 : .45); let on = 0, best = 1e9;
  for (const w of wC) {
    let d = (wMid[w.i] + w.k * wLen - wPos) % L2; if (d > L2 / 2) d -= L2; else if (d < -L2 / 2) d += L2; w.d = d;
    if (Math.abs(d) < best) { best = Math.abs(d); on = w.i; }
    const c = d * wG, l = wX(c - w.W / 2), r = wX(c + w.W / 2), x = wVW / 2 - (l + r) / 2, s = (r - l) / w.W; w.s = s;
    const vis = x + (r - l) / 2 > -20 && x - (r - l) / 2 < wVW + 20; if (vis !== w.vis) { w.vis = vis; w.c.style.visibility = vis ? 'visible' : 'hidden'; }
    if (!vis) continue;
    w.c.style.transform = `translate3d(${x.toFixed(1)}px,${(cy + w.g[1] * wVH / 100).toFixed(1)}px,0)`;
    w.dev.style.transform = `scale(${s.toFixed(4)})`;
    w.cap.style.transform = `translate3d(0,${(w.H * s / 2 + 16).toFixed(1)}px,0)`; w.cap.style.opacity = smo(.6, .8, s).toFixed(2);
    w.c.classList.toggle('big', s > .5);
  }
  if (on !== wOn) { wOn = on; const n2 = (n) => String(n).padStart(2, '0'); wcnt.innerHTML = `<b>${n2(on + 1)}</b> / ${n2(WN)}`; }
}
const ct = $('#ct');
function updCt(p) {
  const a = smo(.947, .968, p);
  ct.style.opacity = a; ct.style.visibility = a > .01 ? 'visible' : 'hidden'; ct.style.pointerEvents = a > .6 ? 'auto' : 'none';
  ct.style.setProperty('--t', (1 - a).toFixed(3)); document.body.classList.toggle('inct', a > .3);
}
const W3F_KEY = 'c7138851-c16c-450c-a30a-16ee63c821d1'; // Web3Forms public access key (delivers to the site owner's inbox)
$('#cform').addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target, err = $('#cferr'); const name = f.name.value.trim(), phone = f.phone.value.trim(), email = f.email.value.trim();
  f.name.classList.toggle('bad', !name); const okPhone = phone.replace(/[^0-9]/g, '').length >= 9; f.phone.classList.toggle('bad', !okPhone);
  const okMail = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); f.email.classList.toggle('bad', !okMail);
  if (!name || !okPhone || !okMail) { err.textContent = !name ? 'נא למלא שם.' : !okPhone ? 'נא למלא מספר טלפון תקין.' : 'כתובת האימייל לא תקינה.'; (!name ? f.name : !okPhone ? f.phone : f.email).focus(); return; }
  err.textContent = '';
  const types = [...f.querySelectorAll('input[name=t]:checked')].map((x) => x.value);
  const data = { access_key: W3F_KEY, subject: `פנייה חדשה מהאתר: ${name}`, from_name: 'CorrectUI — טופס האתר',
    Name: name, Phone: phone, Email: email || '-', Topic: types.join(', ') || '-', Message: f.msg.value.trim() || '-', 'Marketing consent': f.consent.checked ? 'Yes - approved marketing emails' : 'No', botcheck: '' };
  if (email) data.replyto = email;
  const btn = f.querySelector('.sub'), lbl = btn.querySelector('.sl'); btn.disabled = true; lbl.textContent = 'שולח...';
  const W3F_URL = 'https://api.web3forms.com/submit';
  try {
    // FormData keeps this a "simple" CORS request (no preflight)
    const fd = new FormData(); Object.entries(data).forEach(([k, v]) => fd.append(k, v));
    let r;
    try { r = await fetch(W3F_URL, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }); }
    catch (netErr) {
      // the browser blocked or lost the background request: fall back to a classic form post in a new tab
      console.warn('form fetch failed, using classic post:', netErr && netErr.message);
      const nf = document.createElement('form'); nf.method = 'POST'; nf.action = W3F_URL; nf.target = '_blank'; nf.style.display = 'none';
      Object.entries(data).forEach(([k, v]) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = v; nf.appendChild(i); });
      document.body.appendChild(nf); nf.submit(); nf.remove();
      f.classList.add('sent'); $('#cok').hidden = false; f.reset(); return;
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.success) { const er = new Error(String(j.message || r.status)); er.srv = String(j.message || ('HTTP ' + r.status)); throw er; }
    f.classList.add('sent'); $('#cok').hidden = false; f.reset();
  } catch (x) {
    console.warn('form send failed:', x && x.message);
    const lines = ['היי ניר, הגעתי מהאתר של CorrectUI.', `שם: ${name}`, `טלפון: ${phone}`]; if (email) lines.push(`אימייל: ${email}`); if (types.length) lines.push(`על מה נדבר: ${types.join(', ')}`); if (f.msg.value.trim()) lines.push('', f.msg.value.trim());
    err.innerHTML = (x && x.srv ? 'השירות החזיר: ' + x.srv.replace(/[<>&"]/g, '') + '. ' : '') + 'השליחה לא הצליחה. אפשר <a href="https://wa.me/972527306363?text=' + encodeURIComponent(lines.join('\n')) + '" target="_blank" rel="noopener">לשלוח את הפרטים בוואטסאפ</a>.';
  } finally { btn.disabled = false; lbl.textContent = 'שליחה'; }
});
$('#cagain').addEventListener('click', () => { const f = $('#cform'); f.classList.remove('sent'); $('#cok').hidden = true; });
/* ---------- smart systems: the sheet rises, holds, and lifts off ---------- */
const sy = $('#sy'), demo = initDemo(sy);
function updSy(t, dt) {
  const inn = REDUCED ? (t > .1 ? 1 : 0) : smo(0, .24, t), out = REDUCED ? (t > .9 ? 1 : 0) : smo(.8, 1, t), y = (1 - inn) - out, on = Math.abs(y) < .999;
  sy.style.visibility = on ? 'visible' : 'hidden'; document.body.classList.toggle('insy', on && y < .06 && y > -.93); document.body.classList.toggle('sytr', on && Math.abs(y) > .02 && Math.abs(y) < .98);
  if (!on) return;
  sy.style.transform = `translate3d(0,${(y * 100).toFixed(3)}%,0)`; const r = Math.min(1, Math.abs(y) * 6) * 40; sy.style.borderRadius = y > 0 ? `${r}px ${r}px 0 0` : `0 0 ${r}px ${r}px`;
  if (inn > .75 && out < .6) demo.tick(dt);
}
const ab = $('#ab');
function updAb(p, t) { // t: the sheet above it; the page is uncovered as the sheet lifts, then fades into the contact page
  const out = REDUCED ? (t > .9 ? 1 : 0) : smo(.8, 1, t), a = t > .5 ? 1 - smo(.935, .955, p) : 0;
  ab.style.opacity = a; ab.style.visibility = a > .01 ? 'visible' : 'hidden'; ab.style.pointerEvents = a > .6 && out > .5 ? 'auto' : 'none';
  ab.style.setProperty('--t', (1 - a * out).toFixed(3)); document.body.classList.toggle('inab', a > .5 && out > .3);
}
/* ---------- hero: client logos take turns, one slot at a time ---------- */
const hcl = $('#hcl');
if (hcl && !REDUCED) {
  const slots = [...hcl.children], all = [5, 7, 3, 4, 1, 8, 2, 6, 9], on = all.slice(0, slots.length), wait = all.slice(slots.length); let i = 0, busy = false;
  setInterval(() => {
    if (busy || document.hidden || !document.body.classList.contains('inhero') || !hero.classList.contains('go') || hcl.matches(':hover')) return;
    const vis = slots.filter((x) => x.offsetParent), k = slots.indexOf(vis[i++ % vis.length]), old = slots[k].firstElementChild, im = new Image();
    const n = wait.shift(); wait.push(on[k]); on[k] = n; busy = true;
    im.alt = ''; im.width = 180; im.height = 55; im.className = 'hof'; im.src = `img/cl/${n}.png`;
    im.decode().catch(() => {}).then(() => { slots[k].appendChild(im); im.offsetWidth; old.classList.add('hof'); im.classList.remove('hof'); setTimeout(() => { old.remove(); busy = false; }, 900); });
  }, 1900);
}
/* ---------- hero lens ---------- */
const hero = $('#hero'); let hmx = 0, hmy = 0, shx = 0, shy = 0;
addEventListener('pointermove', (e) => { hmx = e.clientX / innerWidth - .5; hmy = e.clientY / innerHeight - .5; });
$('#enter').addEventListener('click', () => setTimeout(() => hero.classList.add('go'), 350));
function updHero(p, t, dt) {
  const u = smo(0, .05, p), on = u < .999; 
  document.body.classList.toggle('inhero', u < .93); hero.style.visibility = on ? 'visible' : 'hidden'; hero.style.pointerEvents = u < .5 ? 'auto' : 'none';
  if (!on) return;
  const k = 1 - Math.exp(-dt * 4); shx += (hmx - shx) * k; shy += (hmy - shy) * k;
  hero.style.setProperty('--mx', shx.toFixed(4)); hero.style.setProperty('--my', shy.toFixed(4));
  const r = (Math.min(1, u * 6) * 40).toFixed(1); hero.style.transform = `translate3d(0,${(-u * 100).toFixed(3)}%,0)`; hero.style.borderRadius = `0 0 ${r}px ${r}px`;
}
/* ---------- loop ---------- */
let T = 0, fT = 0;
function ready() {
  setPct(100); ldReady = true; $('#enter').classList.add('on');
}
$('#enter').addEventListener('click', () => {
  entered = true; document.body.classList.remove('lock'); $('#loader').classList.add('out'); readScroll(); qS = target; pS = pOf(qS);
});

function frame(now) {
  const dt = Math.min((now - (fT || now)) / 1000, .05); fT = now; T += dt;
  qS += (target - qS) * (REDUCED ? 1 : 1 - Math.exp(-dt * 3.2)); pS = pOf(qS); const syS = syOf(qS);
  let c = 0; for (let i = 0; i < CH.length; i++) if (qS >= CH[i].q - (CH[i].sy ? .04 : .003)) c = i; setChap(c);
  $('#rp').style.height = (qS * 100) + '%';
  updWk(pS); updSv(pS, dt, REDUCED ? (syS > .1 ? 1 : 0) : smo(0, .24, syS)); updSy(syS, dt); updAb(pS, syS); updCt(pS); updHero(pS, T, dt);
  curP.x += (curT.x - curP.x) * .22; curP.y += (curT.y - curP.y) * .22; cur.style.transform = `translate(${curP.x}px,${curP.y}px)`;
  requestAnimationFrame(frame);
}
setChap(0); requestAnimationFrame(frame);
if (!total) ready();
window.__j = { tree, get p() { return pS; }, get q() { return qS; }, qOf, sy: qSy, demo, set: (q) => { target = q; qS = q; pS = pOf(q); } };

ct.addEventListener('scroll', () => document.body.classList.toggle('ctsc', ct.scrollTop > 24), { passive: true });
