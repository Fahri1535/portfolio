import { gsap } from 'gsap';

export function initCardHover() {
  document.querySelectorAll('[data-card]').forEach((card) => {
    const media = card.querySelector('[data-card-media]');
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(media, { x: px * 16, y: py * 10, scale: 1.06, duration: 0.5, ease: 'power2.out' });
      gsap.to(card, { y: -4, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(media, { x: 0, y: 0, scale: 1.02, duration: 0.6, ease: 'power3.out' });
      gsap.to(card, { y: 0, duration: 0.4, ease: 'power3.out' });
    });
  });

  document.querySelectorAll('[data-spot]').forEach((el) => {
    let raf = 0, ev;
    el.addEventListener('mousemove', (e) => {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${ev.clientX - r.left}px`);
        el.style.setProperty('--my', `${ev.clientY - r.top}px`);
      });
    }, { passive: true });
  });

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' }));
  });
}
