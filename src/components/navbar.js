import { profile } from '../data/content.js';

const links = [['Tentang', '#tentang'], ['Proyek', '#proyek'], ['Skill', '#skill'], ['Sertifikat', '#sertifikat'], ['Kontak', '#kontak']];

export function navbar() {
  const items = links.map(([t, h]) => `<a href="${h}" data-nav class="text-sm text-muted transition-colors hover:text-fg">${t}</a>`).join('');
  const pillItems = links.map(([t, h]) => `<a href="${h}" data-nav class="relative z-10 rounded-full px-4 py-1.5 text-sm text-muted transition-colors duration-300">${t}</a>`).join('');
  return `
  <header class="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
      <a href="#top" class="font-mono text-sm font-medium tracking-tight">fahri<span class="text-accent">.dev</span></a>
      <nav class="nav-pill relative hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 md:flex" aria-label="Utama" data-nav-pill>
        <span class="nav-ind" data-nav-ind aria-hidden="true"></span>${pillItems}
      </nav>
      <div class="flex items-center gap-2">
        <a href="${profile.cvFile}" class="btn btn-ghost hidden !py-1.5 md:inline-flex">CV</a>
        <button id="theme-toggle" type="button" class="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-fg" aria-label="Ganti tema">
          <svg class="i-sun h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.400 11.400 1.400 1.400M2 12h2m16 0h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg>
          <svg class="i-moon h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z"/></svg>
        </button>
        <button id="menu-btn" type="button" class="grid h-9 w-9 place-items-center rounded-full border border-line text-muted md:hidden" aria-label="Buka menu" aria-expanded="false" aria-controls="menu">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <div id="menu" class="hidden border-t border-line bg-bg px-5 py-4 md:hidden">
      <div class="flex flex-col gap-4">${items}<a href="${profile.cvFile}" class="text-sm text-accent">Unduh CV</a></div>
    </div>
    <div id="progress" class="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent"></div>
  </header>`;
}

export function initNavbar() {
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  const close = () => { menu.classList.add('hidden'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

  const pill = document.querySelector('[data-nav-pill]');
  const ind = pill.querySelector('[data-nav-ind]');
  const navLinks = [...pill.querySelectorAll('[data-nav]')];
  const secs = navLinks.map((a) => document.querySelector(a.getAttribute('href')));
  let active = null;

  // Penanda biru geser ke link yang dituju (hover) lalu kembali ke bagian aktif
  const moveTo = (link) => {
    navLinks.forEach((a) => { const on = a === link; a.classList.toggle('text-white', on); a.classList.toggle('text-muted', !on); });
    if (!link) { ind.style.opacity = '0'; return; }
    ind.style.opacity = '1';
    ind.style.width = link.offsetWidth + 'px';
    ind.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  navLinks.forEach((a) => a.addEventListener('mouseenter', () => moveTo(a)));
  navLinks.forEach((a) => a.addEventListener('focus', () => moveTo(a)));
  pill.addEventListener('mouseleave', () => moveTo(active));
  pill.addEventListener('focusout', () => moveTo(active));
  window.addEventListener('resize', () => moveTo(active));

  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    active = navLinks.find((a) => a.getAttribute('href') === '#' + e.target.id) || null;
    if (!pill.matches(':hover')) moveTo(active);
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((el) => el && io.observe(el));
  // Di hero belum ada bagian aktif: penanda disembunyikan
  const hero = document.getElementById('top');
  new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { active = null; if (!pill.matches(':hover')) moveTo(null); } }), { rootMargin: '-45% 0px -50% 0px' }).observe(hero);

  const bar = document.getElementById('progress');
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
