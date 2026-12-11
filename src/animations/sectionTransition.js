import { gsap } from 'gsap';

// Pita transisi: hanya transform (compositor), tanpa clip-path/repaint.
// Browser yang mendukung CSS scroll-driven animation memakainya (tanpa JS); sisanya pakai GSAP scrub.
export function initSectionTransitions() {
  const css = window.CSS && CSS.supports('animation-timeline: view()');
  gsap.utils.toArray('[data-band]').forEach((band) => {
    if (css) { band.classList.add('band-css'); return; }
    const bg = band.querySelector('[data-band-bg]');
    const row = band.querySelector('[data-band-row]');
    gsap.fromTo(bg, { scaleX: 0.9 }, { scaleX: 1, ease: 'none', force3D: true,
      scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 50%', scrub: true } });
    gsap.fromTo(row, { xPercent: 0 }, { xPercent: -25, ease: 'none', force3D: true,
      scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
