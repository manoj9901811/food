/* KUSHUP: complete script */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navigation');
  const header = document.querySelector('.site-header');
  const layer = document.querySelector('.confetti-layer');

  // Mobile navigation
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    if (e.target.closest('.navigation a') || !e.target.closest('.site-header')) setMenu(false);
  });

  // Footer year and header shadow
  document.getElementById('year').textContent = new Date().getFullYear();
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Underline the section in view
  const links = nav.querySelectorAll('a[href^="#"]');
  const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((a) => a.classList.toggle('active', a.hash === `#${entry.target.id}`));
    }
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));

  // Sprinkles
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#f36b18', '#79a92b', '#f4bd52', '#0b6842', '#ff8fab'];

  for (let i = 0; i < 18; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${(i * 41 + 7) % 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${14 + (i % 8) * 1.8}s`;
    piece.style.animationDelay = `${-((i * 2.3) % 24)}s`;
    piece.style.setProperty('--drift', `${((i % 7) - 3) * 24}px`);
    layer.appendChild(piece);
  }

  const burst = (x, y) => {
    for (let i = 0; i < 26; i += 1) {
      const p = document.createElement('span');
      p.className = 'sprinkle';
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.background = colors[i % colors.length];
      layer.appendChild(p);
      const angle = Math.random() * Math.PI * 2;
      const power = 70 + Math.random() * 180;
      p.animate([
        { transform: 'translate(0, 0)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * power}px, ${Math.sin(angle) * power + 180}px) rotate(360deg)`, opacity: 0 }
      ], { duration: 1600, easing: 'ease-out' }).onfinish = () => p.remove();
    }
  };

  // Grand-launch pop from both sides when the page opens
  setTimeout(() => {
    burst(window.innerWidth * 0.12, window.innerHeight * 0.7);
    burst(window.innerWidth * 0.88, window.innerHeight * 0.7);
  }, 500);

  document.addEventListener('click', (e) => {
    const target = e.target.closest('.button, .nav-cta, .dish');
    if (!target) return;
    const box = target.getBoundingClientRect();
    burst(e.clientX || box.left + box.width / 2, e.clientY || box.top + box.height / 2);
  });
})();
