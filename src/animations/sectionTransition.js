import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Pola: scrub tanpa pin (pin membuat pin-spacer yang sering rusak di mobile / konten dinamis).
export function initSectionTransitions() {
  gsap.utils.toArray('[data-band]').forEach((band) => {
    const inner = band.querySelector('[data-band-inner]');
    const row = band.querySelector('[data-band-row]');

    // Pita melebar dari kartu membulat menjadi selebar layar saat masuk
    gsap.fromTo(
      inner,
      { clipPath: 'inset(0% 6% 0% 6% round 1.5rem)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0rem)',
        ease: 'none',
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 45%', scrub: true },
      }
    );

    // Teks menyapu ke kiri sejauh satu pasang kata (4 salinan => 25%)
    gsap.fromTo(
      row,
      { xPercent: 0 },
      {
        xPercent: -25,
        ease: 'none',
        force3D: true,
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      }
    );
  });
}
