import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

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
  { id:'pool', img:'img/pool.jpg', name:'פול האוס', type:'אתר', client:'פול האוס — בדק בית', when:'אפריל–מאי 2025', role:'אפיון, עיצוב ופיתוח', url:'https://correctui.co.il/פול-האוס/', text:'אתר בדק בית שנועד לשדר אמינות, דינמיקה ופתיחות: קווים נקיים, טיפוגרפיה מסודרת, מרחבים אווריריים וניגודים רכים.' },
  { id:'arad', img:'img/arad.jpg', name:'תיירות ערד', type:'אתר', client:'עיריית ערד', when:'ינואר–אפריל 2023', role:'איפיון, עיצוב', url:'https://correctui.co.il/תיירות-ערד-חדש/', text:'העירייה חיפשה סוכנות שתגדיל את הפעילות התיירותית ואת מכירת הכרטיסים לאטרקציות. עיצבתי מסע רגשי בהשראת המדבר: תמונות רחבות, צבעי אדמה חמים וניווט מהיר ללינה, מסלולים, בילוי ואירועים.' },
  { id:'extal', img:'img/extal.jpg', name:'Extal', type:'אתר', client:'אקסטל — פתרונות אלומיניום', when:'אוגוסט–ספטמבר 2025', role:'איפיון, עיצוב', url:'https://correctui.co.il/extal/', text:'אתר תדמית-קטלוג לחברה שמתמחה בייצור פרופילי אלומיניום, שפונה ללקוחות עסקיים, אדריכלים ומהנדסים.' },
  { id:'pet', img:'img/pet.jpg', name:'Pet-Store', type:'חנות אונליין', client:'Pet-Store — חנות בעלי חיים', when:'אפריל–יוני 2024', role:'איפיון, עיצוב', url:'https://correctui.co.il/pet-store/', text:'מיתוג חם בהשראת הקשר בין בעלי חיים לבני אדם: צבעים טבעיים, תמונות גדולות והיררכיה ברורה שפותחת עולם של אפשרויות.' }
];

const LIVE = {"turnkey": "https://www.turnkey-lender.com/", "biofor": "https://www.biofor.co.il/", "novo": "https://novok.co.il/", "pool": "https://f-h.team/", "arad": "https://travelarad.co.il/", "extal": "https://extal.com/"};
const DESC = {"turnkey": ["Turnkey Lender היא ספקית בינלאומית של פתרונות אוטומציה לתעשיית ההלוואות. החברה פנתה אלינו בבקשה לעיצוב מחדש של אתר האינטרנט הראשי שלה. מטרות הפרויקט היו לשפר את עיצוב חוויית המשתמש ואת ההצגה הכללית על מנת להקל על שיעורי המרה גבוהים יותר בקרב לקוחות ולחזק את תדמית המותג."], "rite": ["RiteFlow הוא מוצר SaaS של חברת סטארט-אפ, האתר מציג מוצר טכנולוגי שמטרתו לשפר תהליכים באמצעות <strong>אנליטיקה, אוטומציה ושיתוף פעולה בין צוותים</strong>. באתר מוצגים היתרונות המרכזיים של המערכת, דוגמאות לפיצ'רים, והסבר איך המוצר יכול לעזור לארגונים לנתח נתונים, לייעל עבודה ולשפר ביצועים.", "המבנה של האתר כולל גם אזורי הסבר על הפיצ’רים, קריאות לפעולה (CTA) להורדה או יצירת קשר, והדגמה של ממשק המערכת דרך צילומי מסך של הדשבורד.", "מטרת העיצוב היה ללכת על קו נקי ומינימליסטי, שימוש בטיפוגרפיה מודרנית וגדולה ושימוש ב-כרטיסים (Cards) להצגת מידע בצורה ברורה ונקייה."], "victory": ["האתר הוא <strong>האתר הרשמי של פרויקט נדל״ן יוקרה במוסקבה בשם RC Victory Park Residences</strong> — קומפלקס מגורים גבוה איכותי בקרבת פארק “Victory Park” במוסקבה.", "האתר מציג מידע פרסומי על הדירות למכירה, עיצוב, מיקומים, תשתיות ושירותים בפרויקט, כולל מחירים, תמונות ופרטים ליצירת קשר עם סוכני הנדל״ן."], "premium": ["אתר מכר של שירות משלוחי מגשי וסלסלות פירות מעוצבים, מארזי קינוחים וסושי פירות בישראל. האתר מציע רכישה אונליין של מגוון מוצרים טריים ומתוקים שנועדו ככיבוד, מתנות או לאירוח לאירועים שונים.", "<strong>האתגר היה להכנס לשוק מגשי הפירות שרווי באתרים מאותם הסוג, תוך פחות מחודש מהרגע שהאתר עלה חברת פרימיום שילשה את ההכנסות שלה בעקבות חשיפת הלקוחות שלהם לאתר והצליחה להטביע חותם בשוק מגשי הפירות והסושי </strong>"], "pick": ["חברת PickApp הינה חברה שמתעסקת בניהול מערכי הסעות למגוון תחומים כמו מקומות עבודה, אירועים ולשוק הפרטי.", "לפני שהקמנו את האתר ומערכת הניהול החברה התנהלה דרך אפליקציית הווצאפ והכל היה מסורבל ומסובך בלי תיעודים ואפשרות לעקוב אחרי מערכי ההסעות.", "האתגר היה לאפיין ולעצב מערכת ניהול, אפליקציית ios ו Android ואתר אינטרנט ולהעביר את כלל הלקוחות להשתמש בפלטפורמות השונות.", "תוך כמה חודשים החברה הגדילה את הקפי הלקוחות והפכה להיות חברה ריווחית מה שלפני זה פחות הצליח."], "boxcar": ["באתר הזה חקרתי את עולם הרכב כדי להבין איך לגרום למשתמש הרגשה של תנועה, זרימה, דינמיקה אך גם סדר אמינות וביטחון. האתר עוצב כדי להציג רכבים, מפרטים ותמונות בצורה מושכת ומאורגנת, כך שהמשתמש ירגיש שהוא נכנס לתצוגת מכירות מרהיבה עם תחושת חזות מקצועית וברורה. השתדלתי לאזן בין מראה חזיתי מרשים (תמונות גדולות, גלריות, רקעים דינמיים) לבין קריאות וניווט פשוט כך שהלקוח יוכל להגיע בקלות לרכב שמעוניין בו, לראות תמונות, מפרט, ולהתקדם לרכישה או יצירת קשר."], "biofor": ["כמעצב (UI/UX) של אתר Biofor, שאבתי את ההשראה מעולמות הקוסמטיקה המדעית והשקיפות המדעית שהמותג מייצג.", "בממשק ובבחירות העיצוביות נתתי דגשתי על נקיון ואלגנטיות שימוש בפלטת צבעים מזוככת, מרווחים אוויריים, טיפוגרפיה עדינה וקריאות גבוהה כדי לאפשר למבקרים להתרכז בתוכן ובמסר, ולא להיות מוסחים מעודפי עיצובים.", "לביו פור היה אתר מיושן שהיה צריך לעבור מתיחת פנים משמעותית וכתוצאה מזה ההמרה באתר עלתה משמעותית והמכירות גדלו באופן ניכר."], "novo": ["בתהליך העבודה על האתר התחלתי בהבנת המותג, קהל היעד והמסר המרכזי – יצירת חוויית פרימיום שמדגישה איכות, עיצוב והתאמה אישית. לאחר מכן בניתי מבנה עמודים ברור באמצעות wireframes, כדי לייצר ניווט אינטואיטיבי והיררכיית תוכן נכונה. בשלב העיצוב גיבשתי שפה חזותית נקייה ואלגנטית, עם דגש על תמונות גדולות ואיכותיות, טיפוגרפיה מאופקת ופלטת צבעים שמחזקת תחושת יוקרה ואמינות. בהמשך חיברתי את העיצוב לפיתוח תוך התאמה מלאה למובייל, שילוב קריאות לפעולה ברורות וטפסי יצירת קשר, ולבסוף בוצעו אופטימיזציה לביצועים ו-SEO כדי להבטיח אתר מהיר, נגיש וממוקד בהמרות."], "pool": ["באתר של פול האוס – בדק בית שאבתי השראה מהדיוק, החדשנות והמקצועיות שהחברה רצתה לשדר. המטרה הייתה לעצב אתר שישדר אמינות, דינמיקה ופתיחות כך שהמבקר באתר ירגיש שהוא נכנס לעולם שבו מקצועות הצוות משתלבים בהרמוניה. בממשק דגשתי על איזון בין אלגנטיות למודרניות שימוש בקווים נקיים, טיפוגרפיה ברורה ומסודרת, מרחבים אווריריים וריכוך הניגודים בין אלמנטים חזקים לרקע רך כדי ליצור חוויית גלישה שמזכירה את הערכים של פול האוס: מקצועיות, גמישות ושיתוף פעולה."], "arad": ["תיירות ערד הגיעו אלינו אחרי חיפוש נרחב אחרי סוכנות שתדע לתת מענה לדרישה שלהם להגדלת הייקף הפעילות התיירותית בערד, חשיפת האירועים המתקיימים והגדלת מחזור ממכירת כרטיסים לאטרקציות המוצעות בעיר.", "שאבתי השראה מעולם התיירות המדברי, מהמרחבים הפתוחים, מהאור של השקיעה, מהרוגע של הלילות המדבריים והשפע שבטבע כל זאת כדי להעביר את התחושה שמי שמבקר בערד לא נכנס רק לעיר, אלא למסע רגשי. בממשק עיצבתי מראה שקוף, נעים ועדין, עם דגש על חזות חזקה: תמונות רחבות בעיקר בראש הדף, צבעי אדמה חמים, רקעים דהויים להבלטת התוכן, וצבעי ניגוד עדינים שמכוונים לקריאות.", "<strong>הבנת קהל היעד וחזון התוכן</strong> – הבנתי שמטיילים יזדקקו למידע ברור על לינה, מסלולים, אטרקציות, אירועים. חשוב שהם ירגישו שאפשר \"לצאת מהתרגשות\" כבר מהעמוד הראשי.", "<strong>איפיון חוויית המשתמש (UX)</strong> – הגדרתי שעמוד הבית יקשר את המבקר במהירות לקטגוריות “לינה”, “מסלולים”, “בילוי וקולינריה” ו”אירועים”, כדי שאדם יוכל להגיע למידע שרלוונטי אליו בכמה הקלקות בודדות. ניווט פשוט, מיקומים ברורים של כפתורי קריאה לפעולה (CTA) “ראי פרטים”, “קרא עוד”, “הזמן כרטיסים.", "<strong>עיצוב חזותי (UI)</strong> – בחרתי טיפוגרפיה קריאה אך עם אופי, צבעים שמשלבים גווני קרם, חום, זהב ולבן כדי לתת חמימות, אך גם תחושת אווריריות. תמונות גדולות של נופים, קווי חלוקה שקופים, אייקונים עדינים שמסמנים מסלולים, אטרקציות ותקשורת."], "extal": ["<strong>אתר תדמיתי-תעשייתי של חברה אקסטל שמתמחה בייצור פרופילי אלומיניום ומערכות קשורות</strong>, זהו אתר קטלוג שמציג את מגוון האפשרויות שיש לחברה להציע אתר שפונה בעיקר ללקוחות עסקיים, אדריכלים ומהנדסים."], "pet": ["כמעצב UI/UX של Store-pet, שאבתי השראה מהקשר האמיץ שבין בעלי חיים לבני אדם ומהמיתוג החם שמלווה את עולם החיות שילבתי תחושת חיות, אמינות ונגישות בגוונים רגועים אך עזים. בממשק שמרתי על סדר, קריאות ואווריריות, תוך שימוש בתמונות גדולות וברורות של חיות מחמד, שילוב צבעים טבעיים ונקיים, ושימת דגש על היררכיה ברורה של תוכן כך שהמבקר ירגיש שמיד נפתח בפניו עולם של אפשרויות לרווחת החברים הפרוותיים."]};

/* ---------- chapters & path ---------- */
const CH = [
  { s: 0.00, n: 'פתיחה' }, { s: 0.06, n: 'העבודות' }, { s: 0.55, n: 'מה אני עושה' },
  { s: 0.855, n: 'מערכות חכמות', sy: .34 }, { s: 0.875, n: 'אודות' }, { s: 0.975, n: 'בואו נדבר' }
];
/* The white 'smart systems' sheet is an extra stretch of scroll inserted at SY_P. The page scroll q (0..1) covers everything;
   p, the original journey position, stands still while the sheet is on. */
const SY_P = .855, SY_X = 270, SY_L = 949, SY_T = SY_L + SY_X; // vh
const pOf = (q) => { const v = q * SY_T; return v <= SY_P * SY_L ? v / SY_L : v <= SY_P * SY_L + SY_X ? SY_P : (v - SY_X) / SY_L; };
const syOf = (q) => Math.min(1, Math.max(0, (q * SY_T - SY_P * SY_L) / SY_X));
const qOf = (p) => (p <= SY_P ? p * SY_L : p * SY_L + SY_X) / SY_T;
CH.forEach((c) => { c.q = c.sy ? (SY_P * SY_L + c.sy * SY_X) / SY_T : qOf(c.s); });
const WORK_Z0 = -282, WORK_DZ = -15, HX0 = -.35, HXS = 1.05, HXT = .022; const WORK_END = WORK_Z0 + (P.length - 1) * WORK_DZ - 5;
const WAY = [[0,-238],[0.06,-262],[0.5,WORK_END],[0.84,WORK_END-22],[1,WORK_END-38]];
const zAt = (p) => { for (let i = 1; i < WAY.length; i++) if (p <= WAY[i][0]) { const a = WAY[i-1], b = WAY[i]; return a[1] + (b[1]-a[1]) * ((p-a[0])/(b[0]-a[0])); } return WAY[WAY.length-1][1]; };

/* ---------- renderer ---------- */
const canvas = $('#gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
} catch (e) { $('#nogl').style.display = 'grid'; $('#loader').style.display = 'none'; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050406);
scene.fog = new THREE.FogExp2(0x050406, 0.011);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 700);
const ACC = new THREE.Color(0x9a6bff);
const HOT = (c, k) => c.clone().multiplyScalar(k);

/* ---------- sprite glow texture ---------- */
function glowTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.25,'rgba(255,255,255,.35)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0,0,128,128); const t = new THREE.CanvasTexture(c); return t; }
const GLOW = glowTex();
const DOT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(32, 32, 29, 0, 6.283); x.fill(); return new THREE.CanvasTexture(c); })();

/* ---------- dust ---------- */
const dustN = REDUCED ? 500 : 1300;
const dg = new THREE.BufferGeometry();
const dp = new Float32Array(dustN * 3), dph = new Float32Array(dustN);
for (let i = 0; i < dustN; i++) { const r = 3 + Math.sqrt(Math.random()) * 34, a = Math.random() * 6.283; dp[i*3] = Math.cos(a) * r; dp[i*3+1] = Math.sin(a) * r * 0.7; dp[i*3+2] = 20 - Math.random() * 600; dph[i] = Math.random() * 6.283; }
dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('ph', new THREE.BufferAttribute(dph, 1));
const dustMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { time: { value: 0 }, col: { value: ACC.clone() }, px: { value: renderer.getPixelRatio() } },
  vertexShader: `attribute float ph; uniform float time; uniform float px; varying float a; varying float k;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); float d=-mv.z; k=fract(ph*7.13); a=(0.35+0.65*sin(time*(.6+k)+ph))*smoothstep(260.,20.,d)*smoothstep(.5,3.,d);
    gl_PointSize=(1.2+k*3.4)*px*(60./max(d,1.)); gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 col; varying float a; varying float k; void main(){ float r=length(gl_PointCoord-.5); float m=smoothstep(.5,.36,r); vec3 c=mix(vec3(1.),col,k); gl_FragColor=vec4(c*(.7+k*.9),m*a*.8); }`
});
scene.add(new THREE.Points(dg, dustMat));

/* ---------- core (the user at the center) ---------- */
const core = new THREE.Group(); scene.add(core); core.visible = false;
const hair = new THREE.LineBasicMaterial({ color: HOT(new THREE.Color(0xf2ecff), 1.15), transparent: true, opacity: .9 });
const faint = new THREE.LineBasicMaterial({ color: HOT(ACC, 1.1), transparent: true, opacity: .4 });
{ // arms with a clear gap at the center, like a precision reticle
  const v = []; const g0 = 1.5, g1 = 10; [[1,0],[-1,0],[0,1],[0,-1]].forEach(([x, y]) => v.push(x*g0, y*g0, 0, x*g1, y*g1, 0));
  const ga = new THREE.BufferGeometry(); ga.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); 
  const t = []; for (let k = 3; k <= 9; k++) [[1,0],[-1,0],[0,1],[0,-1]].forEach(([x, y]) => { const px = -y, py = x; t.push(x*k + px*.18, y*k + py*.18, 0, x*k - px*.18, y*k - py*.18, 0); });
  const gt = new THREE.BufferGeometry(); gt.setAttribute('position', new THREE.Float32BufferAttribute(t, 3)); 
  [1.0, 3.2].forEach((r, n) => { const p = []; for (let k = 0; k <= 128; k++) p.push(new THREE.Vector3(Math.cos(k / 128 * 6.2832) * r, Math.sin(k / 128 * 6.2832) * r, 0)); core.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), n ? faint : hair)); });
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
  core.add(new THREE.Points(cg, new THREE.PointsMaterial({ map: DOT, color: 0xffffff, size: 6, sizeAttenuation: false, transparent: true, alphaTest: .4, depthWrite: false })));
}
const halo = { material: { opacity: 0 } }; // (soft glow removed)

/* ---------- 01 single orbit ring ---------- */
const shards = new THREE.Group(); shards.position.z = -16; scene.add(shards); shards.visible = false;
shards.add(new THREE.Mesh(new THREE.TorusGeometry(7, 0.012, 6, 220), new THREE.MeshBasicMaterial({ color: HOT(ACC, 1.2), transparent: true, opacity: .55 })));

/* ---------- 02 Think: node graph + traced journey ---------- */
const think = new THREE.Group(); scene.add(think);
const nodes = []; { for (let i = 0; i < 120; i++) nodes.push(new THREE.Vector3((Math.random() - .5) * 46, (Math.random() - .5) * 22, -62 - Math.random() * 92)); }
{
  const pa = new Float32Array(nodes.length * 3); nodes.forEach((n, i) => n.toArray(pa, i * 3));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pa, 3));
  think.add(new THREE.Points(g, new THREE.PointsMaterial({ map: DOT, color: HOT(ACC, 1.25), size: 4, sizeAttenuation: false, transparent: true, alphaTest: .4, depthWrite: false })));
  const lv = []; for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) if (nodes[i].distanceTo(nodes[j]) < 12 && lv.length < 900) lv.push(...nodes[i].toArray(), ...nodes[j].toArray());
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lv, 3));
  think.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: ACC, transparent: true, opacity: .09, blending: THREE.AdditiveBlending, depthWrite: false })));
}
const journey = (() => { // a bright path through the graph, drawn as you fly
  const pts = []; for (let i = 0; i < 9; i++) { const z = -66 - i * 10.5; pts.push(new THREE.Vector3(Math.sin(i * 1.7) * 6.5, Math.cos(i * 1.1) * 3.2, z)); }
  const curve = new THREE.CatmullRomCurve3(pts); const N = 220; const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(N));
  const m = new THREE.LineBasicMaterial({ color: HOT(new THREE.Color(0xeee6ff), 1.6), toneMapped: false });
  const l = new THREE.Line(g, m); l.geometry.setDrawRange(0, 0); l.userData.N = N + 1; think.add(l);
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
  const head = new THREE.Points(hg, new THREE.PointsMaterial({ map: DOT, color: 0xffffff, size: 7, sizeAttenuation: false, transparent: true, alphaTest: .4, depthWrite: false })); think.add(head);
  l.userData.curve = curve; l.userData.head = head; return l;
})();

/* ---------- 03 Design: a clean tunnel of thin frames ---------- */
const design = new THREE.Group(); scene.add(design);
const cards = [];
{
  const FR = 12;
  for (let i = 0; i < FR; i++) {
    const w = 7 + i * .28, h = w * .625; const g = new THREE.Group(); g.position.z = -134 - i * 6.2;
    const pts = [new THREE.Vector3(-w/2,-h/2,0), new THREE.Vector3(w/2,-h/2,0), new THREE.Vector3(w/2,h/2,0), new THREE.Vector3(-w/2,h/2,0)];
    const lm = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: HOT(ACC, 1.2), transparent: true, opacity: .5 }));
    g.add(lm); g.userData = { lm, i }; design.add(g); cards.push(g);
  }
}

/* ---------- 04 Code: falling streams ---------- */
const CODE_N = REDUCED ? 50 : 100;
const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 1, 0.035), new THREE.MeshBasicMaterial({ color: HOT(ACC, 1.3), toneMapped: false, transparent: true, opacity: .5 }), CODE_N);
const rd = []; for (let i = 0; i < CODE_N; i++) { const a = Math.random() * 6.283, r = 2.6 + Math.random() * 15; rd.push({ x: Math.cos(a) * r, y: (Math.random() - .5) * 40, z: -192 - Math.random() * 74, l: .6 + Math.random() * 4.2, v: 2 + Math.random() * 7 }); }
const _v1 = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _p = new THREE.Vector3();
scene.add(rain);

/* ---------- 05 Work: floating project screens ---------- */
const planeGeo = new THREE.PlaneGeometry(5.6, 5.6 * 490 / 690);
const planeMats = [], planes = [];
const loader = new THREE.TextureLoader();
let loaded = 0; const total = P.length;
let ldReal = 0, ldShow = 0, ldReady = false; const ldT0 = performance.now();
const setPct = (n) => { ldReal = Math.max(ldReal, n); };
(function ldTick() {
  const tgt = Math.min(ldReal, (performance.now() - ldT0) / 1800 * 100);
  ldShow += (tgt - ldShow) * .1; if (tgt - ldShow < .35) ldShow = tgt;
  $('#lfill').style.transform = `scaleX(${(ldShow / 100).toFixed(4)})`; const pc = $('#pct'); pc.style.right = ldShow.toFixed(2) + '%'; pc.textContent = String(Math.round(ldShow)).padStart(3, '0');
  $('#loader').setAttribute('aria-valuenow', Math.round(ldShow));
  if (ldShow >= 100 && ldReady) { setTimeout(() => $('#enter').click(), 450); return; }
  requestAnimationFrame(ldTick);
})();
const mkMat = (tex) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { map: { value: tex }, hover: { value: 0 }, focus: { value: 0 }, acc: { value: ACC.clone() } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; uniform float hover; uniform float focus; uniform vec3 acc; varying vec2 vUv; varying float vD;
    float rr(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
    void main(){ vec2 p=(vUv-.5)*vec2(5.6,3.977); float d=rr(p,vec2(2.8,1.9885),.16); float m=1.-smoothstep(-.012,.012,d);
      vec3 c=texture2D(map,vUv).rgb; float br=.5+.22*focus+.16*hover; c=min(c*br,vec3(.72));
      float rim=smoothstep(-.06,0.,d)*m; c+=acc*rim*(.55+.9*hover+.5*focus);
      float a=m*smoothstep(150.,55.,vD)*smoothstep(.6,3.,vD);
      c=mix(vec3(.02,.012,.012),c,smoothstep(190.,40.,vD)); gl_FragColor=vec4(c,a); }`
});
P.forEach((pr, i) => {
  loader.load(pr.img, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = mkMat(tex); planeMats[i] = mat;
    const m = new THREE.Mesh(planeGeo, mat); const side = i % 2 ? 1 : -1;
    const th = HX0 + i * HXS; m.scale.setScalar(1.3); m.position.set(Math.cos(th) * 6, Math.sin(th) * 6, WORK_Z0 + i * WORK_DZ);
    m.userData = { i, th, sd: Math.cos(th) >= 0 ? 'l' : 'r', y: 0, ph: i * 1.7 }; scene.add(m); planes[i] = m;
    loaded++; setPct(loaded / total * 100);
    if (loaded === total) ready();
  }, undefined, () => { loaded++; setPct(loaded / total * 100); if (loaded === total) ready(); });
});

/* ---------- helix tunnel strands ---------- */
const HX_N = 420, HX_STEP = .6, strands = [];
for (let k = 0; k < 3; k++) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(HX_N * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(HX_N * 3), 3));
  const l = new THREE.Line(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  l.frustumCulled = false; l.userData = { ph: k * 2.0944, r: k ? 1.6 : 1.2, b: k ? .3 : .8 }; scene.add(l); strands.push(l);
}
const HC = new THREE.Color(0xb08cff);
const rk = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: DOT, color: 0xc9b2ff, size: .09, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
{ const n = 900, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const t = Math.random() * 6.283, r = 7.5 + Math.random() * 9; a[i * 3] = Math.cos(t) * r; a[i * 3 + 1] = Math.sin(t) * r; a[i * 3 + 2] = -250 - Math.random() * 260; } rk.geometry.setAttribute('position', new THREE.BufferAttribute(a, 3)); }
rk.frustumCulled = false; scene.add(rk);

/* ---------- horizon avenue (work chapter) ---------- */
const FLOOR_Y = -3.4;
const floorMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, extensions: { derivatives: true },
  uniforms: { op: { value: 0 }, col: { value: ACC.clone() }, cz: { value: 0 } },
  vertexShader: `varying vec3 w; void main(){ vec4 wp=modelMatrix*vec4(position,1.); w=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }`,
  fragmentShader: `uniform float op; uniform vec3 col; uniform float cz; varying vec3 w;
    float g(float v,float s){ float f=abs(fract(v/s-.5)-.5)/max(fwidth(v/s),1e-4); return 1.-min(f,1.); }
    void main(){ float d=cz-w.z; float fade=smoothstep(190.,12.,d)*smoothstep(-8.,6.,d);
      float a=g(w.x,4.)*.55+g(w.z,4.)*.55+(g(w.x,20.)+g(w.z,20.))*.5; float edge=smoothstep(70.,6.,abs(w.x));
      gl_FragColor=vec4(col*1.15,clamp(a,0.,1.)*fade*edge*op*.5); }`
});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 800), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR_Y, -300); floor.frustumCulled = false; scene.add(floor);
const railMat = new THREE.MeshBasicMaterial({ color: HOT(new THREE.Color(0xeee6ff), 1.5), transparent: true, opacity: 0 });
const rails = [-2.6, 2.6].map((x) => { const r = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 800), railMat); r.position.set(x, FLOOR_Y + .02, -300); r.frustumCulled = false; scene.add(r); return r; });
const orbs = []; for (let i = 0; i < 18; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOT, color: 0xffffff, transparent: true, depthWrite: false, opacity: 0 })); sp.scale.set(.16, .16, 1); sp.userData = { x: i % 2 ? 2.6 : -2.6, o: Math.random() * 800, v: 8 + Math.random() * 10 }; scene.add(sp); orbs.push(sp); }
const horizon = new THREE.Mesh(new THREE.PlaneGeometry(320, 60), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { op: { value: 0 }, col: { value: ACC.clone() } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float op; uniform vec3 col; varying vec2 vUv; void main(){ float y=abs(vUv.y-.5)*2.; float x=abs(vUv.x-.5)*2.; float a=(exp(-y*y*900.)*.9+exp(-y*y*60.)*.12)*smoothstep(1.,.05,x); gl_FragColor=vec4(mix(col,vec3(1.),.5),a*op*.7); }` }));
horizon.frustumCulled = false; scene.add(horizon);

/* ---------- contact portal ---------- */
const portal = new THREE.Group(); portal.position.z = WORK_END - 38 - 14; scene.add(portal); portal.visible = false;
for (let i = 0; i < 3; i++) {
  const r = new THREE.Mesh(new THREE.TorusGeometry(6 - i * 1.3, .035, 8, 140), new THREE.MeshBasicMaterial({ color: HOT(new THREE.Color(0xeee6ff), 1.5 - i * .25), toneMapped: false }));
  r.userData.s = (i + 1) * .12; portal.add(r);
}

/* ---------- post ---------- */
const composer = new EffectComposer(renderer);
composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.28, 0.4, 0.92); composer.addPass(bloom);
composer.addPass(new OutputPass());
const fin = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, vel: { value: 0 }, fade: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time; uniform float vel; uniform float fade; varying vec2 vUv;
    float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 c=vUv-.5; float d=length(c); float v=clamp(vel,0.,1.);
      vec2 dir=normalize(c+1e-5); float ca=.0009+v*.012; vec2 o=dir*d*ca*3.;
      vec3 col=vec3(0.); float w=0.;
      for(int i=0;i<6;i++){ float t=float(i)/5.; vec2 uv=vUv-c*t*v*.07; col.r+=texture2D(tDiffuse,uv+o).r; col.g+=texture2D(tDiffuse,uv).g; col.b+=texture2D(tDiffuse,uv-o).b; w+=1.; }
      col/=w; col*=smoothstep(1.08,.28,d*1.3);
      col+=(rnd(vUv*vec2(1733.,977.)+fract(time))-.5)*.05; gl_FragColor=vec4(col*fade,1.); }`
}); composer.addPass(fin);

/* ---------- state, input ---------- */
let target = 0, qS = 0, pS = 0, prevP = 0, vel = 0, chap = -1, intro = 0, entered = false, mx = 0, my = 0, smx = 0, smy = 0, hov = -1, near = -1;
const mouse = new THREE.Vector2(9, 9), ray = new THREE.Raycaster();
const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const readScroll = () => { target = Math.min(1, Math.max(0, scrollY / maxScroll())); };
addEventListener('scroll', readScroll, { passive: true });
addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; mouse.set(mx, -my); curT.x = e.clientX; curT.y = e.clientY; cur.style.opacity = e.pointerType === 'mouse' ? 1 : 0; });
const cur = $('#cur'), curT = { x: -50, y: -50 }, curP = { x: -50, y: -50 };
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight, false); composer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 0.8 ? 72 : camera.aspect < 1.2 ? 62 : 55; camera.updateProjectionMatrix(); readScroll();
}); dispatchEvent(new Event('resize'));

/* ---------- HUD ---------- */
const idx = $('#index');
CH.slice(1).forEach((c, k) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span>0${k + 1}</span>${c.n}`; b.addEventListener('click', () => goTo(c.q)); idx.appendChild(b); });
const idxB = [...idx.children];
function goTo(p) { scrollTo({ top: p * maxScroll() + 2, behavior: REDUCED ? 'auto' : 'smooth' }); }
function setChap(i) {
  if (i === chap) return; chap = i;
  document.querySelectorAll('.c').forEach((el) => el.classList.toggle('on', +el.dataset.c === i));
  $('#cn').textContent = '0' + i; idxB.forEach((b, k) => b.classList.toggle('on', k === i - 1));
}
const list = $('#lr');
P.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'r'; b.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${p.name}</span><span class="m">${p.type} · ${p.when}</span>`; b.addEventListener('click', () => { closeList(); openCase(i); }); list.appendChild(b); });
const openList = () => { $('#list').classList.add('on'); $('#lx').focus(); }; const closeList = () => { $('#list').classList.remove('on'); };
$('#openlist').addEventListener('click', openList); $('#lx').addEventListener('click', closeList);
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
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCase(); closeList(); } });
addEventListener('click', (e) => { if (entered && hov >= 0 && !e.target.closest('.hud,#case,#list,button,a')) openCase(hov); });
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
const SV0 = .545, SV1 = .81, tree = initTree(sv, { REDUCED, goTo: (p) => goTo(qOf(p)), P0: SV0, P1: SV1 });
function updSv(p, dt) {
  const a = smo(.5, .535, p) * (1 - smo(.83, .855, p));
  document.body.classList.toggle('insv', a > .02); sv.style.opacity = a; sv.style.visibility = a > .01 ? 'visible' : 'hidden'; sv.style.pointerEvents = a > .6 ? 'auto' : 'none';
  if (a <= .01) return; fitStg(); if (!scls.fitted) { fitScl(); scls.fitted = 1; }
  if (innerWidth > 820) return tree.tick((p - SV0) / (SV1 - SV0), dt);
  tree.off(); const t = Math.min(1, Math.max(0, (p - .545) / (.8 - .545))), f = t * (svCards.length - 1);
  tr.style.transform = `translate3d(${f * (svCards[0].offsetWidth + 40)}px,0,0)`;
  svDots.forEach((d, i) => d.classList.toggle('on', i === Math.round(f)));
}
/* ---------- works: asymmetric drag gallery ---------- */
// One endless strip. Scroll and drag move it; a card's size depends only on how far it is from the middle of the screen.
const wk = $('#wk'), wstage = $('#wstage'), wcnt = $('#wcnt'); const WN = P.length, wC = [];
const W0 = .06, W1 = .47;
// per project: [width, vertical shift in % of screen height, colour behind an inset screenshot]
const WG = [[344, 0], [272, 5, 'linear-gradient(160deg,#7c4dff,#4a1fb8)'], [304, -4], [336, 1], [264, -8], [320, 2, '#12495a'], [280, 6], [308, -5, '#f0b429'], [330, 1]];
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
// two copies of the set keep the strip endless on very wide screens
for (let k = 0; k < 2; k++) P.forEach((p, i) => {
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
  const a = smo(.035, .06, p) * (1 - smo(.485, .515, p));
  document.body.classList.toggle('inwk', a > .02); wk.style.opacity = a; wk.style.visibility = a > .01 ? 'visible' : 'hidden'; wk.style.pointerEvents = a > .6 ? 'auto' : 'none';
  if (a <= .01) { wPos = null; return; }
  const t = Math.min(1, Math.max(0, (p - W0) / (W1 - W0))), goal = wMid[0] + t * (wMid[WN - 1] - wMid[0]) + wOff;
  const now = performance.now(), dt = Math.min(.1, (now - (wT || now)) / 1000); wT = now;
  if (wPos === null || REDUCED) wPos = goal; else wPos += (goal - wPos) * (1 - Math.exp(-dt * (wDrag && wMoved ? 16 : wFast ? 5 : 3)));
  if (wFast && !wDrag && Math.abs(goal - wPos) < 1) wFast = 0;
  const L2 = wLen * 2, cy = wVH * (wMob ? .44 : .45); let on = 0, best = 1e9;
  for (const w of wC) {
    let d = (wMid[w.i] + w.k * wLen - wPos) % L2; if (d > wLen) d -= L2; else if (d < -wLen) d += L2; w.d = d;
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
  const a = smo(.945, .975, p);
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
const sy = $('#sy'), demo = initDemo(sy); let syFull = false;
function updSy(t, dt) {
  const inn = REDUCED ? (t > .1 ? 1 : 0) : smo(0, .24, t), out = REDUCED ? (t > .9 ? 1 : 0) : smo(.8, 1, t), y = (1 - inn) - out, on = Math.abs(y) < .999;
  sy.style.visibility = on ? 'visible' : 'hidden'; syFull = Math.abs(y) < .0005; document.body.classList.toggle('insy', on && y < .06 && y > -.93); document.body.classList.toggle('sytr', on && Math.abs(y) > .02 && Math.abs(y) < .98);
  if (!on) return;
  sy.style.transform = `translate3d(0,${(y * 100).toFixed(3)}%,0)`; const r = Math.min(1, Math.abs(y) * 6) * 40; sy.style.borderRadius = y > 0 ? `${r}px ${r}px 0 0` : `0 0 ${r}px ${r}px`;
  if (inn > .75 && out < .6) demo.tick(dt);
}
const ab = $('#ab');
function updAb(p) {
  const a = smo(.855, .88, p) * (1 - smo(.935, .955, p));
  ab.style.opacity = a; ab.style.visibility = a > .01 ? 'visible' : 'hidden'; ab.style.pointerEvents = a > .6 ? 'auto' : 'none';
  ab.style.setProperty('--t', (1 - a).toFixed(3)); document.body.classList.toggle('inab', a > .5);
}
/* ---------- hero lens ---------- */
const hero = $('#hero'); let hmx = 0, hmy = 0, shx = 0, shy = 0;
addEventListener('pointermove', (e) => { hmx = e.clientX / innerWidth - .5; hmy = e.clientY / innerHeight - .5; });
$('#enter').addEventListener('click', () => setTimeout(() => hero.classList.add('go'), 350));
function updHero(p, t, dt) {
  const a = 1 - smo(.0, .05, p);
  hero.style.opacity = a; document.body.classList.toggle('inhero', a > .5); hero.style.visibility = a > .01 ? 'visible' : 'hidden'; hero.style.pointerEvents = a > .5 ? 'auto' : 'none';
  if (a <= .01) return;
  const k = 1 - Math.exp(-dt * 4); shx += (hmx - shx) * k; shy += (hmy - shy) * k;
  hero.style.setProperty('--mx', shx.toFixed(4)); hero.style.setProperty('--my', shy.toFixed(4));
  hero.style.transform = `translate3d(0,${(-smo(0, .05, p) * 40).toFixed(1)}px,0)`;
}
const pc = $('#pc'); let cardIdx = -2; const c1 = document.querySelector('.c[data-c="1"]');
function showCard(i) {
  if (i === cardIdx) return; cardIdx = i;
  const c5 = document.querySelector('.c[data-c="1"]'); c5.classList.toggle('off', i >= 0);
  pc.classList.remove('on');
  if (i < 0) return;
  const p = P[i], side = planes[i] ? planes[i].userData.sd : 'r';
  setTimeout(() => {
    if (cardIdx !== i) return;
    $('#pnum').textContent = String(i + 1).padStart(2, '0'); $('#pk').textContent = `${String(i + 1).padStart(2, '0')} / ${P.length} · ${p.type}`; $('#pn').textContent = p.name; $('#pd').textContent = p.text;
    $('#pch').innerHTML = `<span>${p.when}</span>${p.res ? `<span class="hl">${p.res}</span>` : `<span>${p.role}</span>`}`;
    pc.className = side; pc.offsetWidth; pc.classList.add('on'); $('#po').onclick = () => openCase(i);
  }, 60);
}

/* ---------- loop ---------- */
const clock = new THREE.Clock(); let T = 0;
function ready() {
  setPct(100); ldReady = true; $('#enter').classList.add('on');
}
$('#enter').addEventListener('click', () => {
  entered = true; document.body.classList.remove('lock'); $('#loader').classList.add('out'); intro = REDUCED ? 1 : 0; readScroll(); qS = target; pS = pOf(qS);
});

function frame() {
  const dt = Math.min(clock.getDelta(), 0.05); T += dt;
  if (entered && intro < 1) intro = Math.min(1, intro + dt / 3.2);
  const ie = 1 - Math.pow(1 - intro, 3);
  const k = REDUCED ? 1 : 1 - Math.exp(-dt * 3.2);
  qS += (target - qS) * k; pS = pOf(qS); const syS = syOf(qS); vel += ((Math.abs(pS - prevP) / Math.max(dt, 1e-3)) * 9 - vel) * (1 - Math.exp(-dt * 6)); prevP = pS;
  const z = zAt(pS) + (1 - ie) * 18;
  smx += (mx - smx) * (1 - Math.exp(-dt * 3)); smy += (my - smy) * (1 - Math.exp(-dt * 3));
  const sm0 = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const wb = 1 - sm0(.94, .99, pS);
  const tun = sm0(.045, .085, pS) * (1 - sm0(.48, .53, pS));
  const sway = Math.sin(z * .045) * .55 * (1 - wb) * (1 - tun);
  const yb = (-smy * .55 + Math.cos(z * .03) * .25) * (1 - wb * .6) - 1.0 * wb;
  camera.position.set(sway + smx * .9 * (1 - wb * .5), yb, z);
  camera.lookAt(sway * .4 + smx * 1.2, -smy * .5 * (1 - wb) - 0.9 * wb - (camera.aspect < .9 ? 3.3 * tun : 0), z - 12); camera.rotation.z += Math.sin(z * .02) * .03 * (1 - tun) + Math.sin(z * .011) * .075 * tun - smx * .02;

  // chapter
  let c = 0; for (let i = 0; i < CH.length; i++) if (qS >= CH[i].q - (CH[i].sy ? .04 : .003)) c = i; setChap(c);
  $('#rp').style.height = (qS * 100) + '%'; $('#scrollhint').style.opacity = pS < 0.02 && entered ? 1 : 0;

  // core stays ahead of the viewer
  core.position.set(camera.position.x * .5, camera.position.y * .5, z - 17); core.rotation.z = Math.sin(T * .2) * .03 + pS * .35;
  halo.material.opacity = .3 + Math.sin(T * 1.3) * .05; const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }; const cs = 1 - .7 + sm(.9, .97, pS) * .7; core.scale.setScalar(cs);
  dustMat.uniforms.time.value = T;

  updWk(pS, smx, smy); updSv(pS, dt); updSy(syS, dt); updAb(pS); updCt(pS); updHero(pS, T, dt);
  // ring
  shards.rotation.z = T * .08; shards.rotation.x = Math.sin(T * .15) * .25; shards.rotation.y = Math.cos(T * .12) * .25;
  // think
  const tp = Math.min(1, Math.max(0, (pS - .13) / .2)); const n = Math.floor(tp * journey.userData.N); journey.geometry.setDrawRange(0, n);
  const hp = journey.userData.curve.getPoint(Math.min(1, tp)); journey.userData.head.position.copy(hp); journey.userData.head.visible = tp > 0 && tp < 1;
  // design: frames brighten as you pass them
  cards.forEach((g) => { const d = Math.abs(g.position.z - z + 4); g.userData.lm.material.opacity = .12 + Math.max(0, 1 - d / 22) * .6; });
  // code
  for (let i = 0; i < CODE_N; i++) { const r = rd[i]; r.y -= r.v * dt; if (r.y < -20) r.y = 20; _p.set(r.x, r.y, r.z); _s.set(1, r.l, 1); _m.compose(_p, _q, _s); rain.setMatrixAt(i, _m); } rain.instanceMatrix.needsUpdate = true;
  // work
  ray.setFromCamera(mouse, camera); let h = -1;
  if (false) { const hits = ray.intersectObjects(planes.filter(Boolean), false); if (hits.length) h = hits[0].object.userData.i; }
  hov = h; let nz = 1e9, ni = -1; const focusIdx = near;
  const mob = camera.aspect < .9, R = mob ? 3.7 : 6.3, SC = mob ? .68 : 1.18;
  planes.forEach((m) => { if (!m) return; m.visible = false; return; const u = m.userData; const a = z - m.position.z;
    const f = sm0(44, 19, a) * sm0(6, 14, a); const fe = f * f * (3 - 2 * f);
    let th = u.th + a * HXT; const tg = mob ? Math.PI / 2 : (u.sd === 'l' ? 0 : Math.PI);
    let dth = tg - th; dth = Math.atan2(Math.sin(dth), Math.cos(dth)); th += dth * fe * .92;
    const r = R - (mob ? -.3 : 1.9) * fe + Math.sin(T * .5 + u.ph) * .12;
    m.position.x = Math.cos(th) * r; m.position.y = Math.sin(th) * r * (mob ? 1 : .82);
    _v1.set(0, m.position.y * .2, m.position.z + 30); m.lookAt(_v1); _q1.copy(m.quaternion); m.lookAt(camera.position); m.quaternion.slerpQuaternions(_q1, m.quaternion, Math.min(1, .25 + fe));
    m.scale.setScalar(SC * (1 + .08 * fe));
    const d = Math.abs(a - 6); if (d < nz) { nz = d; ni = u.i; }
    const mat = planeMats[u.i]; mat.uniforms.hover.value += ((u.i === h ? 1 : 0) - mat.uniforms.hover.value) * .12; mat.uniforms.focus.value += ((u.i === focusIdx ? 1 : 0) - mat.uniforms.focus.value) * .1; });
  // reveal card for the next screen ahead
  let ai = -1, ad = 1e9; planes.forEach((m) => { if (!m) return; const a = z - m.position.z; if (a > 10 && a < ad) { ad = a; ai = m.userData.i; } });
  near = -1; showCard(near); c1.classList.toggle('gone', pS > .3);
  for (const l of strands) { const u = l.userData, ps = l.geometry.attributes.position.array, cl = l.geometry.attributes.color.array;
    for (let k = 0; k < HX_N; k++) { const zw = z - 2 - k * HX_STEP, a = z - zw, th = HX0 + ((zw - WORK_Z0) / WORK_DZ) * HXS + a * HXT + u.ph, rr = R * u.r;
      ps[k * 3] = Math.cos(th) * rr; ps[k * 3 + 1] = Math.sin(th) * rr * (mob ? 1 : .82); ps[k * 3 + 2] = zw;
      const w = tun * u.b * sm0(0, 14, a) * (1 - sm0(60, 245, a)) * .9; cl[k * 3] = HC.r * w; cl[k * 3 + 1] = HC.g * w; cl[k * 3 + 2] = HC.b * w; }
    l.geometry.attributes.position.needsUpdate = true; l.geometry.attributes.color.needsUpdate = true; l.visible = false; }
  rk.material.opacity = 0; rk.visible = false; rk.rotation.z = (pS - .06) * 1.6;
  portal.children.forEach((r) => { r.rotation.z += dt * r.userData.s; });
  const fl = wb * (1 - tun); floorMat.uniforms.op.value = fl; floorMat.uniforms.cz.value = z; railMat.opacity = fl * .8; horizon.material.uniforms.op.value = wb * (1 - tun * .6);
  horizon.position.set(0, FLOOR_Y + 3.2, z - 190);
  orbs.forEach((o) => { const u = o.userData; const t = ((u.o + T * u.v) % 380); o.position.set(u.x, FLOOR_Y + .25, z - 6 - t); o.material.opacity = fl * (1 - t / 380); });
  // cursor
  curP.x += (curT.x - curP.x) * .22; curP.y += (curT.y - curP.y) * .22; cur.style.transform = `translate(${curP.x}px,${curP.y}px)`; cur.classList.toggle('big', h >= 0);
  document.body.style.cursor = h >= 0 ? 'pointer' : '';
  fin.uniforms.time.value = T; fin.uniforms.vel.value = REDUCED ? 0 : Math.min(1, vel * 0.5); fin.uniforms.fade.value = entered ? Math.min(1, intro * 2.2) : 0;
  if (!syFull) composer.render(dt); requestAnimationFrame(frame); // nothing to draw behind the opaque white sheet
}
setChap(0); requestAnimationFrame(frame);
if (!total) ready();
window.__j = { tree, get p() { return pS; }, get q() { return qS; }, qOf, sy: (y) => (SY_P * SY_L + y * SY_X) / SY_T, demo, set: (q) => { target = q; qS = q; pS = pOf(q); } };
