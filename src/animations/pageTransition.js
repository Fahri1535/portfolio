import { gsap } from 'gsap';

const NAMES = { '#top': ['Beranda', '00'], '#tentang': ['Tentang', '01'], '#proyek': ['Proyek', '02'], '#skill': ['Skill', '03'], '#sertifikat': ['Sertifikat', '04'], '#kontak': ['Kontak', '05'] };

// Klik menu navbar = "pindah halaman": 5 bilah tirai naik menutup layar, lompat ke bagian tujuan, tirai terbuka ke atas.
export function initPageTransition(lenis) {
  const el = document.querySelector('[data-curtain]');
  if (!el) return;
  const cols = el.querySelectorAll('[data-curtain-col]');
  const label = el.querySelector('[data-curtain-text]'), no = el.querySelector('[data-curtain-no]');
  let busy = false;

  const go = (hash) => {
    if (busy) return;
    const target = hash === '#top' ? 0 : document.querySelector(hash);
    if (target === null) return;
    busy = true;
    const [name, n] = NAMES[hash] || [hash.slice(1), ''];
    label.textContent = name; no.textContent = n;
    gsap.timeline({ onComplete: () => { busy = false; el.style.visibility = 'hidden'; } })
      .set(el, { visibility: 'visible' })
      .set(cols, { transformOrigin: '50% 100%', scaleY: 0 })
      .to(cols, { scaleY: 1, duration: 0.55, ease: 'power3.inOut', stagger: 0.06 })
      .fromTo(label, { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' }, '-=0.25')
      .fromTo(no, { opacity: 0 }, { opacity: 0.7, duration: 0.3 }, '<')
      .add(() => lenis.scrollTo(target, { immediate: true, force: true, offset: hash === '#top' ? 0 : -64 }), '+=0.12')
      .to(label, { yPercent: -110, duration: 0.35, ease: 'power2.in' }, '+=0.18')
      .to(no, { opacity: 0, duration: 0.2 }, '<')
      .set(cols, { transformOrigin: '50% 0%' })
      .to(cols, { scaleY: 0, duration: 0.55, ease: 'power3.inOut', stagger: 0.06 }, '-=0.15');
  };

  // capture di document: jalan sebelum handler scroll lama di smoothScroll.js
  document.addEventListener('click', (e) => {
    const a = e.target.closest('header a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash !== '#top' && !document.querySelector(hash)) return;
    e.preventDefault(); e.stopPropagation();
    const menu = document.getElementById('menu'), btn = document.getElementById('menu-btn');
    if (menu && !menu.classList.contains('hidden')) { menu.classList.add('hidden'); btn?.setAttribute('aria-expanded', 'false'); }
    go(hash);
  }, true);
}
