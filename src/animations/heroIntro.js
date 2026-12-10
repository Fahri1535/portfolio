import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initHeroIntro(lenis) {
  const gate = document.querySelector('[data-gate]');
  const q = (s) => gate.querySelector(s);

  // Keadaan awal: pepohonan menutup layar, foto di-zoom, teks disembunyikan, scroll dikunci
  gsap.set('[data-line]', { yPercent: 110 });
  gsap.set(['[data-hero]', '[data-ticket]'], { opacity: 0 });
  gsap.set('[data-hero-photo]', { scale: 1.25, transformOrigin: '50% 40%' });
  // Navbar disembunyikan selama gerbang, baru turun halus saat daun membuka
  gsap.set('header', { yPercent: -100, opacity: 0 });
  document.documentElement.classList.add('gate-lock');
  window.scrollTo(0, 0);
  lenis && lenis.stop();
  gsap.from(q('[data-gate-hint]'), { opacity: 0, y: 12, duration: 0.8, delay: 0.4, ease: 'power2.out' });

  // Titik putar & layer GPU diatur dari awal supaya tidak ada lompatan saat animasi mulai
  const L = q('[data-gate-left]'), R = q('[data-gate-right]');
  gsap.set(L, { transformOrigin: '0% 100%', force3D: true });
  gsap.set(R, { transformOrigin: '100% 100%', force3D: true });

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    gsap.killTweensOf(q('[data-gate-hint]')); // hentikan animasi muncul supaya tidak melawan animasi memudar
    gate.style.pointerEvents = 'none';
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        gate.remove();
        gsap.set('header', { clearProps: 'transform,opacity' });
        document.documentElement.classList.remove('gate-lock');
        lenis && lenis.start();
        ScrollTrigger.refresh(); // sesudah semua animasi selesai, supaya tidak patah di tengah gerak
      },
    });
    tl.to(q('[data-gate-hint]'), { opacity: 0, y: -10, duration: 0.4, ease: 'power2.out' }, 0)
      // daun membuka pelan, lalu memudar di akhir gerak (tidak menghilang mendadak)
      .to(L, { xPercent: -105, scale: 1.25, duration: 2.4, ease: 'power2.inOut' }, 0.05)
      .to(R, { xPercent: 105, scale: 1.25, duration: 2.4, ease: 'power2.inOut' }, 0.05)
      .to([L, R], { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, 1.5)
      .to(q('[data-gate-vignette]'), { opacity: 0, duration: 2, ease: 'sine.inOut' }, 0.1)
      // foto zoom-out terus melambat setelah daun lewat
      .to('[data-hero-photo]', { scale: 1, duration: 3, ease: 'power3.out' }, 0.05)
      .to('header', { yPercent: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 1.5)
      .to('[data-line]', { yPercent: 0, duration: 1, stagger: 0.14, ease: 'power3.out' }, 1.6)
      .fromTo('[data-hero]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 1.9)
      .fromTo('[data-ticket]', { y: -120, rotate: -8, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.1, ease: 'bounce.out' }, 2.3);
  };
  gate.addEventListener('click', open);
  window.addEventListener('wheel', open, { once: true, passive: true });
  window.addEventListener('touchmove', open, { once: true, passive: true });

  // Parallax: foto + siluet bergerak sama (tetap pas), nama naik lebih cepat dan lewat di belakang orang
  const st = { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('[data-scene]', { scale: 1.08, yPercent: 5, transformOrigin: '50% 40%', ease: 'none', force3D: true, scrollTrigger: st });
  gsap.to('[data-title]', { yPercent: -45, opacity: 0.1, ease: 'none', force3D: true, scrollTrigger: st });
}
