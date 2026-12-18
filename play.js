/* Play: kontrol keyboard + tombol layar sentuh, kamera, kartu menyala saat didekati */
(() => {
  const world = document.getElementById('world');
  const hero = document.getElementById('hero');
  if (!world || !hero) return;

  const cards = [...world.querySelectorAll('.milestone')];
  const keys = new Set();
  const SPEED = 300, GRAVITY = 1650, JUMP = 650;
  const vw = () => window.innerWidth;
  const vh = () => window.innerHeight;
  const worldW = () => world.offsetWidth || vw() * 4;
  const heroW = () => hero.offsetWidth || 130;
  const heroH = () => hero.offsetHeight || 170;
  const groundY = () => vh() * 0.835;
  const maxX = () => worldW() - heroW() - 20;

  let playerX = vw() * 0.1, feetY = groundY(), velY = 0;
  let grounded = true, facing = 1, last = 0;
  let cardX = [];

  const left = () => keys.has('ArrowLeft') || keys.has('a');
  const right = () => keys.has('ArrowRight') || keys.has('d');
  const jump = () => { if (grounded) { velY = -JUMP; grounded = false; } };
  const measure = () => { cardX = cards.map(c => c.offsetLeft); };

  function render() {
    playerX = Math.max(0, Math.min(maxX(), playerX));
    const cam = Math.max(0, Math.min(worldW() - vw(), playerX - vw() * 0.25));
    world.style.transform = `translateX(${-cam}px)`;
    hero.style.left = `${playerX}px`;
    hero.style.top = `${feetY - heroH()}px`;
    if (left() && !right()) facing = -1; else if (right() && !left()) facing = 1;
    hero.style.transform = facing < 0 ? 'scaleX(-1)' : 'scaleX(1)';
    hero.classList.toggle('running', (left() || right()) && grounded);
    hero.classList.toggle('jumping', !grounded);
    // Kartu menyala begitu karakter mendekat (tetap menyala setelah dilewati)
    const front = playerX + heroW() + vw() * 0.2;
    cards.forEach((c, i) => { if (front >= cardX[i]) c.classList.add('lit'); });
  }

  function frame(now) {
    const dt = Math.min((now - (last || now)) / 1000, 0.035);
    last = now;
    playerX += ((right() ? 1 : 0) - (left() ? 1 : 0)) * SPEED * dt;
    if (!grounded) {
      feetY += velY * dt;
      velY += GRAVITY * dt;
      if (velY >= 0 && feetY >= groundY()) { feetY = groundY(); velY = 0; grounded = true; }
    } else {
      feetY = groundY();
    }
    render();
    requestAnimationFrame(frame);
  }

  /* Keyboard */
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 'd', 'w', ' '].includes(k)) e.preventDefault();
    if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(k)) keys.add(k);
    if (['ArrowUp', 'w', ' '].includes(k)) jump();
  });
  window.addEventListener('keyup', e => {
    keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
  });
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => keys.clear());

  /* Tombol layar sentuh (bisa ditekan bersamaan: jalan + lompat) */
  document.querySelectorAll('.ctl').forEach(btn => {
    const key = btn.dataset.key;
    const press = e => {
      e.preventDefault();
      if (btn.setPointerCapture) btn.setPointerCapture(e.pointerId);
      btn.classList.add('pressed');
      if (key === 'ArrowUp') jump(); else keys.add(key);
    };
    const release = () => { btn.classList.remove('pressed'); if (key !== 'ArrowUp') keys.delete(key); };
    btn.addEventListener('pointerdown', press);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => btn.addEventListener(t, release));
    btn.addEventListener('contextmenu', e => e.preventDefault());
  });

  window.addEventListener('resize', () => { measure(); if (grounded) feetY = groundY(); render(); });
  window.addEventListener('orientationchange', () => setTimeout(() => { measure(); render(); }, 250));
  measure();
  render();
  requestAnimationFrame(frame);
})();
