import { gsap } from 'gsap';

// Kursor pengikut: titik kecil + cincin yang membesar saat di atas elemen interaktif.
// Kursor asli tetap tampil (hanya tambahan), dan hanya aktif di perangkat dengan hover.
export function initCursor() {
  const ring = document.createElement('div');
  const dot = document.createElement('div');
  ring.className = 'cursor-ring';
  dot.className = 'cursor-dot';
  ring.setAttribute('aria-hidden', 'true');
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(ring, dot);

  gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'none' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'none' });

  let shown = false;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!shown) { shown = true; gsap.set([ring, dot], { x: e.clientX, y: e.clientY }); gsap.to([ring, dot], { opacity: 1, duration: 0.3 }); }
    rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { shown = false; gsap.to([ring, dot], { opacity: 0, duration: 0.2 }); });

  const hot = 'a, button, [data-card], [data-magnetic], input, textarea';
  document.addEventListener('pointerover', (e) => {
    const on = !!e.target.closest(hot);
    gsap.to(ring, { scale: on ? 1.9 : 1, duration: 0.3, ease: 'power3.out' });
    ring.classList.toggle('is-hot', on);
    gsap.to(dot, { scale: on ? 0.4 : 1, duration: 0.2 });
  });
  window.addEventListener('pointerdown', () => gsap.to(ring, { scale: 0.8, duration: 0.15 }));
  window.addEventListener('pointerup', () => gsap.to(ring, { scale: ring.classList.contains('is-hot') ? 1.9 : 1, duration: 0.25 }));
}
