const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ---------- Kamus bahasa (ID = teks asli di HTML) ---------- */
const T = {
  en: {
    'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.contact': 'Contact',
    'idx.tag': 'Portfolio 2026', 'idx.hello': "Hi, I'm",
    'idx.lead': 'I build web apps, interactive games, and computer-vision-based prototypes, from interface design to application logic.',
    'idx.btnProj': 'View Projects &rarr;', 'idx.btnGh': 'My GitHub',
    'm1t': 'About', 'm1p': "Who I am and the skills I'm building.",
    'm2t': 'Projects', 'm2p': 'Three works with images and GitHub links.',
    'm3t': 'Contact', 'm3p': 'Email and GitHub to collaborate.', 'open': 'Open &rarr;',
    'ab.eyebrow': '// about me', 'ab.title': 'Who I Am',
    'ab.p1': "Hi, I'm Sergio Alvin (林宇佑). I'm enthusiastic about building web apps, interactive games, and computer-vision-based prototypes, as well as programming.",
    'ab.p2': "I'm used to working on projects from interface design to application logic and asset integration. I keep sharpening my skills in software development, interface design, and game development for my portfolio and real-world projects.",
    'ab.btn1': 'View My Projects &rarr;', 'ab.btn2': 'Contact Me',
    'ab.skills': 'SKILLS', 's1': 'WEB DEVELOPMENT', 's2': 'GAME &amp; INTERACTIVE', 's3': 'UI / UX DESIGN', 's4': 'COMPUTER VISION',
    'edu.title': 'EDUCATION', 'edu.text': 'Vocational high school (SMK), Software and Game Development (PPLG)',
    'pj.eyebrow': '// my work', 'pj.title': 'My Projects',
    'pj.sub': 'Click an image to view it in full, or open the full code on GitHub.',
    'pj.all': 'All', 'pj.game': 'Games', 'pj.ai': 'AI / Vision', 'pj.zoom': 'Click to enlarge',
    'p1': "An interactive arcade car racing game with vehicle control mechanics, obstacles on the track, collision detection, and a scoring system that tests the player's reflexes.",
    'p2': 'An interactive rhythm game based on piano keys, with falling-note mechanics, audio response when keys are pressed, and scoring based on input accuracy.',
    'p3': 'A desktop image classification app that loads local images, runs preprocessing, and shows predicted object classes along with a confidence score.',
    'pj.gh': 'View on GitHub &#8599;',
    'lb.hint': 'Click the image for original size &middot; click outside or press Esc to close',
    'ct.eyebrow': '// contact me', 'ct.title': "Let's Connect",
    'ct.p': 'Interested in collaborating or just want to talk about projects? Send a message through the form below or check out my code on GitHub.',
    'ct.btnEmail': '&#9993; Send Email',
    'ct.form': 'SEND A MESSAGE', 'ct.name': 'NAME', 'ct.email': 'EMAIL', 'ct.msg': 'MESSAGE',
    'ct.phName': 'Your name', 'ct.phEmail': 'you@example.com', 'ct.phMsg': 'Write your message here...',
    'ct.send': 'Send Message &#10148;', 'ct.note': 'This button opens your email app with the message pre-filled.'
  },
  zh: {
    'nav.home': '首页', 'nav.about': '关于', 'nav.projects': '项目', 'nav.contact': '联系',
    'idx.tag': '2026 作品集', 'idx.hello': '你好，我是',
    'idx.lead': '我开发网页应用、互动游戏以及基于计算机视觉的原型，从界面设计到应用逻辑都能完成。',
    'idx.btnProj': '查看项目 &rarr;', 'idx.btnGh': '我的 GitHub',
    'm1t': '关于', 'm1p': '我是谁，以及我正在提升的技能。',
    'm2t': '项目', 'm2p': '三个作品，附图片与 GitHub 链接。',
    'm3t': '联系', 'm3p': '通过邮箱和 GitHub 与我合作。', 'open': '打开 &rarr;',
    'ab.eyebrow': '// 关于我', 'ab.title': '我是谁',
    'ab.p1': '你好，我是林宇佑（Sergio Alvin）。我热衷于开发网页应用、互动游戏和基于计算机视觉的原型，也热爱编程。',
    'ab.p2': '我习惯完成从界面设计、应用逻辑到素材整合的整个项目流程，并持续提升软件开发、界面设计和游戏开发能力，用于作品集和实际项目。',
    'ab.btn1': '查看我的项目 &rarr;', 'ab.btn2': '联系我',
    'ab.skills': '技能', 's1': '网页开发', 's2': '游戏与互动应用', 's3': 'UI / UX 设计', 's4': '计算机视觉',
    'edu.title': '教育', 'edu.text': '职业高中（SMK）——软件与游戏开发专业（PPLG）',
    'pj.eyebrow': '// 我的作品', 'pj.title': '我的项目',
    'pj.sub': '点击图片可查看完整图像，或在 GitHub 查看完整代码。',
    'pj.all': '全部', 'pj.game': '游戏', 'pj.ai': 'AI / 视觉', 'pj.zoom': '点击放大',
    'p1': '互动街机赛车游戏，包含车辆操控机制、赛道障碍、碰撞检测，以及考验玩家反应速度的计分系统。',
    'p2': '基于钢琴键的互动节奏游戏，包含下落音符机制、按键时的音频反馈，以及按输入准确度计算的分数。',
    'p3': '桌面图像分类应用，可载入本地图片、进行预处理，并显示预测的物体类别及置信度。',
    'pj.gh': '在 GitHub 查看 &#8599;',
    'lb.hint': '点击图片查看原始尺寸 &middot; 点击空白处或按 Esc 关闭',
    'ct.eyebrow': '// 联系我', 'ct.title': '保持联系',
    'ct.p': '有兴趣合作，或想聊聊项目吗？请通过下方表单留言，或前往 GitHub 查看我的代码。',
    'ct.btnEmail': '&#9993; 发送邮件',
    'ct.form': '发送留言', 'ct.name': '姓名', 'ct.email': '邮箱', 'ct.msg': '留言',
    'ct.phName': '你的姓名', 'ct.phEmail': 'you@example.com', 'ct.phMsg': '在此输入你的留言…',
    'ct.send': '发送留言 &#10148;', 'ct.note': '此按钮会打开你的邮件应用并自动填入内容。'
  }
};

function applyLang(lang) {
  document.documentElement.lang = lang === 'zh' ? 'zh' : lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.id === undefined) el.dataset.id = el.innerHTML;
    const k = el.dataset.i18n;
    el.innerHTML = lang === 'id' ? el.dataset.id : (T[lang][k] ?? el.dataset.id);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    if (el.dataset.idPh === undefined) el.dataset.idPh = el.placeholder;
    const k = el.dataset.i18nPh;
    el.placeholder = lang === 'id' ? el.dataset.idPh : (T[lang][k] ?? el.dataset.idPh);
  });
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  store.set('lang', lang);
}

/* ---------- Efek mengetik (beranda) ---------- */
const typed = document.getElementById('typed');
if (typed) {
  const roles = ["Web Developer", "Game & Interactive App Developer", "UI/UX Enthusiast"];
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();
}

/* ---------- Muncul saat scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(n => io.observe(n));

/* ---------- Saklar bahasa di navigasi ---------- */
const nav = document.querySelector('nav');
if (nav) {
  const ul = nav.querySelector('.links');
  const wrap = document.createElement('div');
  wrap.className = 'navr';
  nav.appendChild(wrap);
  wrap.appendChild(ul);
  const sw = document.createElement('div');
  sw.className = 'lang';
  sw.setAttribute('role', 'group');
  sw.setAttribute('aria-label', 'Language');
  [['id', 'ID'], ['en', 'EN'], ['zh', '中文']].forEach(([l, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.l = l; b.textContent = label;
    b.addEventListener('click', () => applyLang(l));
    sw.appendChild(b);
  });
  wrap.appendChild(sw);
}

/* ---------- Lightbox: klik gambar -> utuh; klik lagi -> ukuran asli ---------- */
const shots = document.querySelectorAll('.shot');
if (shots.length) {
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<button class="x" aria-label="Close">&times;</button><div class="stage"><img alt=""></div><div class="hint" data-i18n="lb.hint">Klik gambar untuk ukuran asli &middot; klik di luar gambar atau tekan Esc untuk menutup</div>';
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  const close = () => { lb.classList.remove('on', 'full'); document.body.style.overflow = ''; };
  shots.forEach(s => s.addEventListener('click', () => {
    const im = s.querySelector('img');
    if (!im) return;
    img.src = im.src; img.alt = im.alt;
    lb.classList.remove('full');
    lb.classList.add('on');
    lb.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
  }));
  img.addEventListener('click', e => { e.stopPropagation(); lb.classList.toggle('full'); });
  lb.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ---------- Terapkan bahasa tersimpan ---------- */
const saved = store.get('lang');
applyLang(saved === 'en' || saved === 'zh' ? saved : 'id');

/* ---------- Filter projek ---------- */
const flts = document.querySelectorAll('.flt');
flts.forEach(b => b.addEventListener('click', () => {
  flts.forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f;
  document.querySelectorAll('.grid .card').forEach(c => {
    c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none';
  });
}));

/* ---------- Efek ripple saat tombol ditekan ---------- */
document.addEventListener('click', e => {
  if (reduce || e.detail === 0) return;
  const source = e.target instanceof Element ? e.target : e.target.parentElement;
  const target = source && source.closest('.btn, .flt, .lang button');
  if (!target) return;

  const bounds = target.getBoundingClientRect();
  const diameter = Math.max(bounds.width, bounds.height) * 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.setAttribute('aria-hidden', 'true');
  ripple.style.width = diameter + 'px';
  ripple.style.height = diameter + 'px';
  ripple.style.left = (e.clientX - bounds.left - diameter / 2) + 'px';
  ripple.style.top = (e.clientY - bounds.top - diameter / 2) + 'px';
  target.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
});

/* ---------- Formulir kontak (membuka aplikasi email) ---------- */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const subject = encodeURIComponent('Pesan dari portofolio: ' + f.get('name'));
    const body = encodeURIComponent(f.get('message') + '\n\n— ' + f.get('name') + ' (' + f.get('email') + ')');
    location.href = 'mailto:sergioalvin1234@gmail.com?subject=' + subject + '&body=' + body;
  });
}

/* ---------- Kartu 3D tilt + kilau ---------- */
if (fine && !reduce) {
  document.querySelectorAll('.card, .menu a, .portrait-shot').forEach(el => {
    el.addEventListener('mousemove', e => {
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      el.style.setProperty('--mx', (x * 100) + '%');
      el.style.setProperty('--my', (y * 100) + '%');
      el.style.transition = 'transform .08s linear, box-shadow .3s, opacity .8s';
      el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 9}deg) rotateY(${(x - .5) * 11}deg) translateY(-8px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform .5s ease, box-shadow .3s, opacity .8s';
      el.style.transform = '';
    });
  });
}

/* ---------- Kursor neon ---------- */
if (fine && !reduce) {
  const cur = document.createElement('div');
  cur.className = 'cursor';
  document.body.appendChild(cur);
  let tx = 0, ty = 0, x = 0, y = 0;
  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); });
  document.addEventListener('mouseleave', () => cur.classList.remove('on'));
  document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.shot,input,textarea')));
  (function loop() {
    x += (tx - x) * .18; y += (ty - y) * .18;
    cur.style.transform = `translate(${x}px,${y}px)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- Progress scroll ---------- */
const bar = document.createElement('div');
bar.className = 'progress';
document.body.appendChild(bar);
const prog = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
};
addEventListener('scroll', prog, { passive: true });
prog();

/* ---------- Transisi antar halaman ---------- */
if (!reduce) {
  const pt = document.createElement('div');
  pt.className = 'pt';
  document.body.appendChild(pt);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.href, location.href);
    if (!/^(https?|file):$/.test(u.protocol) || u.host !== location.host || u.pathname === location.pathname) return;
    e.preventDefault();
    pt.classList.add('go');
    setTimeout(() => { location.href = a.href; }, 380);
  });
  addEventListener('pageshow', e => { if (e.persisted) pt.classList.remove('go'); });
}

/* ---------- Latar partikel neon ---------- */
(function particles() {
  const cv = document.createElement('canvas');
  cv.id = 'fx';
  cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const ctx = cv.getContext('2d');
  let W, H, pts = [], meteors = [];
  const mouse = { x: -999, y: -999 };
  function createMeteor(initial = false) {
    const angle = (Math.PI / 180) * (205 + Math.random() * 12);
    const speed = 5 + Math.random() * 5;
    return {
      x: Math.random() * (W + 300) - 150,
      y: initial ? Math.random() * H : -Math.random() * H * .35 - 40,
      vx: Math.cos(angle) * speed,
      vy: -Math.sin(angle) * speed,
      length: 110 + Math.random() * 100,
      width: 1 + Math.random() * 1.2,
      blue: Math.random() > .35
    };
  }
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.floor(W * H / 16000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      c: Math.random() < .5 ? '168,85,247' : '56,189,248'
    }));
    meteors = Array.from({ length: Math.min(7, Math.max(4, Math.floor(W / 260))) }, () => createMeteor(true));
  }
  function draw(move) {
    ctx.clearRect(0, 0, W, H);
    for (const m of meteors) {
      if (move) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < -m.length || m.y > H + m.length) Object.assign(m, createMeteor(false));
      }

      const speed = Math.hypot(m.vx, m.vy) || 1;
      const tailX = m.x - (m.vx / speed) * m.length;
      const tailY = m.y - (m.vy / speed) * m.length;
      const color = m.blue ? '56,189,248' : '168,85,247';
      const trail = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
      trail.addColorStop(0, `rgba(${color},0)`);
      trail.addColorStop(.7, `rgba(${color},.18)`);
      trail.addColorStop(1, `rgba(${color},.95)`);
      ctx.strokeStyle = trail;
      ctx.lineWidth = m.width;
      ctx.shadowColor = `rgba(${color},.9)`;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(m.x, m.y);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (move) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      ctx.fillStyle = `rgba(${p.c},.85)`;
      ctx.shadowColor = `rgba(${p.c},.9)`; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.2832); ctx.fill();
      ctx.shadowBlur = 0;
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(${p.c},${(1 - d / 130) * .28})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 170) {
        ctx.strokeStyle = `rgba(56,189,248,${(1 - dm / 170) * .55})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
  }
  size();
  addEventListener('resize', () => { size(); if (reduce) draw(false); });
  addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('mouseout', () => { mouse.x = mouse.y = -999; });
  if (reduce) { draw(false); return; }
  (function loop() { draw(true); requestAnimationFrame(loop); })();
})();
