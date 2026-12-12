// Efek mengetik (hanya di beranda)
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

// Muncul saat scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(n => io.observe(n));

// Lightbox: klik gambar projek -> tampil utuh; klik gambar lagi -> ukuran asli
const shots = document.querySelectorAll('.shot');
if (shots.length) {
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<button class="x" aria-label="Tutup">&times;</button><div class="stage"><img alt=""></div><div class="hint">Klik gambar untuk ukuran asli &middot; klik di luar gambar atau tekan Esc untuk menutup</div>';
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
