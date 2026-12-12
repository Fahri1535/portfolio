import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Portal zoom (versi baru): kata PORTFOLIO berupa huruf solid. Huruf muncul naik dari bawah,
// lalu kamera masuk ke pertemuan palang & batang huruf "T". Warna huruf memenuhi layar,
// ditahan sebentar, lalu memudar dan halaman Proyek muncul bertahap.
const TARGET = 3;                 // huruf "T" di PORTFOLIO (P0 O1 R2 T3 F4 O5 L6 I7 O8)
const MAX_ZOOM = 48;              // cukup untuk menutup layar; sisanya ditutup layer "flash"
const FONT = 215, BASE_Y = 560;   // harus sama dengan .portal-text di CSS dan y teks di portal.js
const CAP_TOP = BASE_Y - 0.7 * FONT;      // tinggi huruf kapital Space Grotesk = 0.7em
const JOIN_Y = CAP_TOP + 0.07 * FONT;     // titik tebal: tengah palang "T"

export function initPortalZoom() {
  const root = document.querySelector('[data-portal]');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const text = $('[data-portal-text]'), wrap = $('[data-portal-wrap]'), svg = $('.portal-svg');
  const flash = $('[data-portal-flash]'), meta = $('[data-portal-meta]'), hint = $('[data-portal-hint]');

  // Elemen section Proyek dimunculkan oleh timeline ini, bukan oleh scrollReveal biasa
  const next = root.nextElementSibling;
  next?.setAttribute('data-portal-next', '');
  const items = next ? [...next.querySelectorAll('[data-reveal]')] : [];

  const st = { e: 0, z: 0 };               // e = progres muncul, z = progres zoom
  const o = { x: 640, y: JOIN_Y };          // titik zoom (satuan SVG), x diukur ulang setelah font siap
  const lnMax = Math.log(MAX_ZOOM);
  const render = () => {
    const k = 1 - Math.pow(1 - st.e, 3);              // muncul: cepat lalu halus
    const s = Math.exp(st.z * lnMax);                 // zoom eksponensial
    const sw = 0.88 + 0.12 * k, ty = (1 - k) * 160;
    wrap.setAttribute('transform',
      `translate(0 ${ty}) translate(800 450) scale(${sw}) translate(-800 -450) ` +
      `translate(${o.x} ${o.y}) scale(${s}) translate(${-o.x} ${-o.y})`);
  };
  render();

  // Fase 1: huruf naik dari bawah saat section masuk layar
  gsap.to(st, { e: 1, ease: 'none', onUpdate: render,
    scrollTrigger: { trigger: root, start: 'top 85%', end: 'top 15%', scrub: 0.4 } });

  // Fase 2-4 (di-pin): zoom makin kencang -> layar penuh -> ditahan -> memudar + Proyek masuk
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: render,
    scrollTrigger: { trigger: root, start: 'top top', end: '+=95%', pin: root, scrub: 0.6, anticipatePin: 1 },
  });
  tl.to([meta, hint], { opacity: 0, duration: 0.06 }, 0)
    .to(st, { z: 1, duration: 0.62, ease: 'power2.in' }, 0)       // zoom langsung jalan, makin kencang
    .to(flash, { opacity: 1, duration: 0.12 }, 0.5)               // warna huruf memenuhi layar
    .set(svg, { opacity: 0 }, 0.67)                               // huruf disembunyikan saat layar penuh warna
    .to(flash, { opacity: 0, duration: 0.14, ease: 'power1.out' }, 0.68)
    .fromTo(items, { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.12, stagger: 0.03, ease: 'power3.out' }, 0.7);

  // ukur posisi huruf "T" yang sebenarnya setelah font selesai dimuat
  const measure = () => {
    try {
      const e0 = st.e, z0 = st.z; st.e = 1; st.z = 0; render();
      const b = text.getExtentOfChar(TARGET); o.x = b.x + b.width / 2;
      st.e = e0; st.z = z0; render(); ScrollTrigger.refresh();
    } catch (_) {}
  };
  (document.fonts?.load ? document.fonts.load(`700 ${FONT}px "Space Grotesk"`) : Promise.resolve()).then(measure, measure);
}
