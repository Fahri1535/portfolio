import { gsap } from 'gsap';

// Pita transisi: hanya transform (tanpa clip-path / repaint), dikendalikan GSAP ScrollTrigger.
export function initSectionTransitions() {
  gsap.utils.toArray('[data-band]').forEach((band) => {
    const bg = band.querySelector('[data-band-bg]');
    const row = band.querySelector('[data-band-row]');
    // latar melebar dari kartu membulat ke selebar layar
    gsap.fromTo(bg, { scaleX: 0.9 }, { scaleX: 1, ease: 'none', force3D: true,
      scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 45%', scrub: true } });
    // teks menyapu ke kiri (4 salinan => 25%)
    gsap.fromTo(row, { xPercent: 0 }, { xPercent: -25, ease: 'none', force3D: true,
      scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
