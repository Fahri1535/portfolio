import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Pita transisi. Di HP: gerak teks pakai CSS scroll-driven (jalan di compositor, tidak lewat JS)
// kalau browser mendukung; clip-path (berat di-repaint) hanya dipakai di perangkat dengan mouse.
export function initSectionTransitions() {
  const css = window.CSS && CSS.supports('animation-timeline: view()');
  const pointer = window.matchMedia('(hover: hover)').matches;

  gsap.utils.toArray('[data-band]').forEach((band) => {
    const inner = band.querySelector('[data-band-inner]');
    const row = band.querySelector('[data-band-row]');

    if (pointer) {
      gsap.fromTo(
        inner,
        { clipPath: 'inset(0% 6% 0% 6% round 1.5rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0rem)',
          ease: 'none',
          scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 45%', scrub: true },
        }
      );
    } else {
      band.classList.add('band-static');
    }

    if (css) {
      band.classList.add('band-css');
    } else {
      gsap.fromTo(
        row,
        { xPercent: 0 },
        {
          xPercent: -25,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: pointer ? 0.6 : true },
        }
      );
    }
  });
}
