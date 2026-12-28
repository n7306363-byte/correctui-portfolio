// CorrectUI — home page behaviour. Built to app.js with `npm run build`.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- glass star: ray-marched logo mark that refracts the headline behind it ---------- */
const HALF = 1.4, TEX = 1.7;
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = `precision highp float;
uniform vec2 R;uniform vec3 A;uniform float I;uniform sampler2D B;
const float H=${HALF.toFixed(2)};
float s2(vec2 p){vec2 q=abs(p);float c=length(q-1.2);return max(abs(c-1.2285)-.2085,max(q.x,q.y)-1.);}
float map(vec3 p){vec2 w=vec2(s2(p.xy)+.13,abs(p.z)-.10);return (min(max(w.x,w.y),0.)+length(max(w,0.))-.13);}
vec3 nrm(vec3 p){vec2 e=vec2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
mat3 rot(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y,0.,-s.y,0.,1.,0.,s.y,0.,c.y)*mat3(1.,0.,0.,0.,c.x,s.x,0.,-s.x,c.x)*mat3(c.z,s.z,0.,-s.z,c.z,0.,0.,0.,1.);}
vec3 env(vec3 d){
 vec3 c=mix(vec3(.34,.24,.55),vec3(.93,.92,.98),smoothstep(-.7,.7,d.y+.35*d.x));
 c+=1.5*smoothstep(.13,.0,abs(d.x+.55-.25*d.y))*smoothstep(-.2,.5,d.y);
 c+=1.1*smoothstep(.09,.0,abs(d.y-.62))*smoothstep(.8,.1,abs(d.x-.2));
 c+=vec3(.0,.5,.52)*smoothstep(.35,.0,length(d.xy-vec2(.72,-.35)));
 c+=vec3(.75,.2,.55)*smoothstep(.45,.0,length(d.xy-vec2(-.6,-.5)));
 return c;}
vec3 bg(vec2 q){return texture2D(B,clamp(q/(H*${TEX.toFixed(2)})*.5+.5,0.,1.)).rgb;}
void main(){
 vec2 p=(gl_FragCoord.xy*2.-R)/R.y*H;float px=2.*H/R.y;
 float sc=mix(.55,1.,I);
 mat3 Q=rot(A);
 vec3 ro=vec3(p/sc,2.2)*Q,rd=vec3(0.,0.,-1.)*Q;
 float t=.6,m=9.;bool hit=false;
 for(int i=0;i<72;i++){float d=map(ro+rd*t);m=min(m,d);if(d<.0012){hit=true;break;}t+=d*.92;if(t>4.2)break;}
 float sh=.30*smoothstep(.22,-.22,s2((p-vec2(-.05,-.13))*mat2(cos(A.z),-sin(A.z),sin(A.z),cos(A.z))/sc))*I;
 vec4 o=vec4(vec3(.20,.07,.42)*sh,sh);
 float al=hit?1.:smoothstep(px*1.2,0.,m);
 if(al>0.){
  vec3 P=ro+rd*t;vec3 n=nrm(P);if(dot(n,rd)>0.)n=normalize(n-rd*dot(n,rd)*1.01);
  float F=.03+.97*pow(1.-clamp(-dot(n,rd),0.,1.),4.);
  vec3 rf=Q*reflect(rd,n);
  vec3 d=refract(rd,n,1./1.38),x=P-n*.012,n2=n;float L=0.;bool out1=false;
  for(int b=0;b<3;b++){
   float u=.01;for(int i=0;i<34;i++){float k=-map(x+d*u);if(k<.0012)break;u+=k*.95;if(u>3.)break;}
   L+=u;x+=d*u;n2=nrm(x);
   if(dot(refract(d,-n2,1.38),refract(d,-n2,1.38))>.1){out1=true;break;}
   d=reflect(d,-n2);x-=n2*.012;
  }
  vec3 w=Q*x*sc,c;
  for(int k=0;k<3;k++){
   float eta=k==0?1.33:(k==1?1.38:1.43);
   vec3 e=refract(d,-n2,eta);if(dot(e,e)<.1)e=d;e=Q*e;
   vec3 s;
   if(e.z<-.12){float g=(-.75-w.z)/e.z;s=bg(w.xy+e.xy*max(g,0.));s=mix(env(e),s,smoothstep(-.12,-.5,e.z));}else s=env(e);
   if(k==0)c.r=s.r;else if(k==1)c.g=s.g;else c.b=s.b;
  }
  vec3 ab=exp(-L*mix(vec3(.18,1.25,.22),vec3(1.35,1.75,.10),smoothstep(-.75,.75,w.y-w.x*.5)));
  c=c*ab;
  c=mix(c,env(rf),clamp(F,0.,1.));
  c+=.9*pow(max(dot(rf,normalize(vec3(-.5,.75,.6))),0.),60.);
  c=min(c,1.);
  o=mix(o,vec4(c,1.),al);
 }
 gl_FragColor=o*smoothstep(0.,.15,I);
}`;

function star() {
  const cv = $('#star'), h1 = $('#h1'), img = $('#star-img');
  const fallback = () => { cv.hidden = true; img.hidden = false; };
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return fallback();
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return fallback();
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const uR = gl.getUniformLocation(pr, 'R'), uA = gl.getUniformLocation(pr, 'A'), uI = gl.getUniformLocation(pr, 'I');
  const T = document.createElement('canvas'), t0 = performance.now(), ptr = [0, 0], pos = [0, 0];
  let raf = 0, vis = true, lost = false, q = 1, fc = 0, ft = 0;

  // Paint the headline into a texture exactly where the DOM shows it.
  function paint() {
    const w = cv.offsetWidth; if (!w || lost) return;
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    const n = Math.round(Math.min(1100, w * Math.max(1.6, d)) * q); if (cv.width !== n) cv.width = cv.height = n;
    const sz = Math.min(2048, Math.round(w * TEX * d)), k = sz / (w * TEX), off = w * (TEX - 1) / 2;
    T.width = T.height = sz;
    const c = T.getContext('2d');
    c.fillStyle = '#F2F2F5'; c.fillRect(0, 0, sz, sz); c.fillStyle = '#0E0D12'; c.scale(k, k);
    c.textBaseline = 'alphabetic'; c.textAlign = 'right'; c.direction = 'rtl';
    $$('[data-l]', h1).forEach((el) => {
      const s = getComputedStyle(el), b = el.getBoundingClientRect();
      c.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; if ('letterSpacing' in c) c.letterSpacing = s.letterSpacing;
      const m = c.measureText(el.textContent), up = m.fontBoundingBoxAscent, dn = m.fontBoundingBoxDescent;
      c.fillText(el.textContent, b.right - r.left + off, b.top - r.top + off + (b.height - up - dn) / 2 + up);
    });
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, T);
  }
  const kick = () => { if (!raf && !lost) raf = requestAnimationFrame(frame); };
  function frame(now) {
    raf = 0; if (lost) return;
    const still = calm.matches, s = Math.max(0, now - t0) / 1000, x = still ? 1 : Math.min(1, s / 1.9), I = 1 - Math.pow(1 - x, 4), t = still ? 0 : s;
    if (!still) { pos[0] += (ptr[0] - pos[0]) * .06; pos[1] += (ptr[1] - pos[1]) * .06; }
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uR, cv.width, cv.height);
    gl.uniform3f(uA, .3 + .12 * Math.sin(t * .5) + pos[1] * .5, -.46 + .2 * Math.sin(t * .37) + pos[0] * .7 - (1 - I) * 4.2, .1 + .06 * Math.sin(t * .29));
    gl.uniform1f(uI, I); gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Drop resolution on slow GPUs until frames are cheap enough.
    fc++; if (fc === 40) ft = now;
    if (fc === 70 && q > .4) { if ((now - ft) / 30 > 24) { q *= .7; paint(); } fc = 20; }
    if (!still && vis) kick();
  }
  addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect(), f = (v) => Math.max(-1, Math.min(1, v / (r.width * 1.2)));
    ptr[0] = f(e.clientX - r.left - r.width / 2); ptr[1] = f(e.clientY - r.top - r.height / 2);
  }, { passive: true });
  cv.addEventListener('webglcontextlost', () => { lost = true; fallback(); });
  new IntersectionObserver((es) => { vis = es[es.length - 1].isIntersecting; if (vis) { fc = 0; kick(); } }).observe(cv);
  new ResizeObserver(() => { paint(); kick(); }).observe(h1);
  calm.addEventListener('change', kick);
  if (document.fonts) document.fonts.ready.then(() => { paint(); kick(); });
  paint(); kick();
}

/* ---------- before / after ---------- */
function fixer() {
  const inp = $('#fix'), demo = $('#demo'), mc = $('#m-c'), mh = $('#m-h'), mb = $('#m-b');
  const from = [201, 198, 210], to = [30, 28, 38];
  const lum = (c) => { const f = c.map((v) => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const set = (v) => {
    const t = v / 100, ink = from.map((x, i) => Math.round(x + (to[i] - x) * t));
    inp.value = v; demo.style.setProperty('--t', t); demo.style.setProperty('--ti', `rgb(${ink})`);
    mc.textContent = (1.05 / (lum(ink) + .05)).toFixed(1) + ':1'; mh.textContent = Math.round(30 + 30 * t); mb.textContent = t < .34 ? 4 : t < .6 ? 3 : t < .85 ? 2 : 1;
  };
  let mine = false;
  inp.addEventListener('input', () => { mine = true; set(+inp.value); });
  if (calm.matches) return set(100);
  set(0);
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    const t0 = performance.now() + 700;
    requestAnimationFrame(function step(now) {
      if (mine) return;
      const x = Math.max(0, Math.min(1, (now - t0) / 2600));
      set(Math.round((x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2) * 100));
      if (x < 1) requestAnimationFrame(step);
    });
  }, { threshold: .35 });
  io.observe(demo);
}

/* ---------- projects ---------- */
function work() {
  const sec = $('#work'), stage = $('#stage'), names = $$('.name'), shots = $$('.shot'), cases = $$('.case');
  let cur = 0;
  const show = (i) => {
    if (i === cur) return;
    shots.forEach((s, k) => { s.classList.toggle('was', k === cur); s.classList.toggle('on', k === i); });
    cases.forEach((c, k) => c.classList.toggle('on', k === i));
    names.forEach((n, k) => n.setAttribute('aria-pressed', k === i));
    sec.style.backgroundColor = names[i].dataset.color; cur = i;
  };
  names.forEach((n, i) => {
    n.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(i); });
    n.addEventListener('click', () => {
      show(i);
      if (stage.getBoundingClientRect().top > innerHeight * .6) stage.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
    });
  });
  $$('[data-next]').forEach((b) => b.addEventListener('click', () => { show((cur + 1) % names.length); $('[data-next]', cases[cur]).focus({ preventScroll: true }); }));

  const dlg = $('#full'), im = $('.sc img', dlg);
  if (!dlg.showModal) return; // the link then simply opens the image
  $$('[data-full]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    $('#full-t').textContent = a.dataset.name; im.width = a.dataset.w; im.height = a.dataset.h; im.src = a.getAttribute('href'); im.alt = 'צילום מלא של עמוד האתר של ' + a.dataset.name;
    dlg.showModal(); $('.sc', dlg).scrollTop = 0; document.documentElement.style.overflow = 'hidden';
  }));
  $('#full-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; im.removeAttribute('src'); });
}

/* ---------- contact form (web3forms, same account as before) ---------- */
const KEY = 'c7138851-c16c-450c-a30a-16ee63c821d1';
function contact() {
  const f = $('#form'), ok = $('#ok'), fail = $('#fail'), btn = $('[type=submit]', f);
  const el = f.elements, val = (n) => el[n].value.trim();
  const mark = (id, err, msg) => { const i = $('#f-' + id); i.setAttribute('aria-invalid', err); $('#e-' + id).textContent = err ? msg : ''; return err ? i : null; };
  const check = () => [
    mark('name', !val('name'), 'חסר שם'),
    mark('tel', val('phone').replace(/\D/g, '').length < 9, 'חסר מספר טלפון תקין'),
    mark('mail', !!val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')), 'כתובת האימייל לא תקינה')
  ].find(Boolean);
  let tried = false;
  f.addEventListener('input', () => { if (tried) check(); });
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); tried = true; fail.textContent = '';
    const bad = check(); if (bad) return bad.focus();
    const topics = $$('[name=t]:checked', f).map((x) => x.value).join(', ');
    const data = { access_key: KEY, subject: `פנייה חדשה מהאתר: ${val('name')}`, from_name: 'CorrectUI — טופס האתר', Name: val('name'), Phone: val('phone'), Email: val('email') || '-', Topic: topics || '-', Message: val('msg') || '-', 'Marketing consent': el.consent.checked ? 'Yes - approved marketing emails' : 'No', botcheck: el.botcheck.checked ? '1' : '' };
    if (val('email')) data.replyto = val('email');
    btn.disabled = true; btn.textContent = 'שולח...';
    try {
      const body = new FormData(); Object.entries(data).forEach(([k, v]) => body.append(k, v));
      const r = await fetch(f.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) throw new Error(j.message || 'HTTP ' + r.status);
      f.reset(); tried = false; f.hidden = true; ok.hidden = false; ok.focus();
    } catch (err) {
      console.warn('form send failed:', err && err.message);
      const text = ['היי ניר, הגעתי מהאתר של CorrectUI.', `שם: ${val('name')}`, `טלפון: ${val('phone')}`, val('email') && `אימייל: ${val('email')}`, topics && `על מה נדבר: ${topics}`, val('msg')].filter(Boolean).join('\n');
      const a = document.createElement('a'); a.href = 'https://wa.me/972527306363?text=' + encodeURIComponent(text); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'לשלוח את הפרטים בוואטסאפ';
      fail.append('השליחה לא הצליחה. אפשר ', a, '.');
    } finally { btn.disabled = false; btn.textContent = 'שליחה'; }
  });
  $('#again').addEventListener('click', () => { ok.hidden = true; f.hidden = false; $('#f-name').focus(); });
}

[fixer, work, contact, star].forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
