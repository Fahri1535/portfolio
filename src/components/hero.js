import { profile } from '../data/content.js';
import { icons } from './ui.js';

// Hero layar penuh: foto sebagai pemandangan, nama berada DI BELAKANG orangnya (lapisan: foto -> nama -> siluet orang -> fade ke background halaman).
// Dua gambar harus dari foto yang sama dan ukuran sama supaya siluetnya pas menimpa foto:
//   public/images/hero-bg.jpg   (foto penuh)
//   public/images/hero-orang.webp (siluet orang, latar transparan)
const POS = '51.6% 45%'; // titik fokus gambar (x, y)


// Bingkai pepohonan di depan (siluet gelap) untuk intro "klik untuk masuk". Dibuat dari bentuk daun acak (seed tetap).
function foliage(seed) {
  let a = seed;
  const rnd = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const cols = ['#04090a', '#07130f', '#0b1f16', '#10291c'];
  const leaf = 'M0 0C22-30 22-72 0-104C-22-72-22-30 0 0Z';
  let out = '';
  const put = (x, y, sMin, sMax) => {
    out += `<path d="${leaf}" fill="${cols[Math.floor(rnd() * cols.length)]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(rnd() * 360).toFixed(0)}) scale(${(sMin + rnd() * (sMax - sMin)).toFixed(2)})"/>`;
  };
  for (let i = 0; i < 70; i++) put(rnd() * 330, 560 + rnd() * 460, 0.7, 1.7);      // semak bawah
  for (let i = 0; i < 40; i++) put(90 + rnd() * 330, 20 + rnd() * 220, 0.6, 1.3);  // daun di dahan atas
  for (let i = 0; i < 18; i++) put(rnd() * 120, 250 + rnd() * 350, 0.6, 1.2);      // daun di batang
  return `<svg viewBox="0 0 600 1000" preserveAspectRatio="xMinYMax slice" class="absolute inset-0 h-full w-full" aria-hidden="true">
    <path d="M0 1000V0H92C132 240 70 470 122 690C150 840 112 940 168 1000Z" fill="#050a0b"/>
    <path d="M70 110C210 150 330 80 470 170L458 205C330 140 210 205 84 205Z" fill="#050a0b"/>
    ${out}</svg>`;
}

export function hero() {
  const base = import.meta.env.BASE_URL;
  const social = (href, label, icon) =>
    `<a href="${href}" target="_blank" rel="noopener" class="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/90 text-muted transition-colors hover:border-accent hover:text-accent" aria-label="${label}">${icon}</a>`;
  const [first, ...rest] = profile.name.split(' ');
  const half = rest.length > 1 ? Math.ceil(rest.length / 2) : rest.length;
  const left = rest.slice(0, half).join(' ');
  const right = rest.slice(half).join(' ');

  return `
  <section id="top" class="relative h-[100svh] min-h-[620px] overflow-hidden">
    <!-- 1. Foto latar -->
    <div data-scene class="hero-layer absolute inset-0">
      <img data-hero-photo src="${base}images/hero-bg.jpg" alt="" class="absolute inset-0 h-full w-full object-cover" style="object-position:${POS}" fetchpriority="high" />
    </div>
    <div class="hero-sky pointer-events-none absolute inset-0"></div>

    <!-- 2. Nama (di belakang orang) -->
    <div data-title class="hero-layer pointer-events-none absolute inset-x-0 top-[33%] -translate-y-1/2 pl-[calc(1.25rem+5vw)] pr-5 text-center">
      <p data-hero class="mb-3 font-mono text-[11px] uppercase tracking-[0.34em] text-white/80 sm:text-sm">${profile.role}</p>
      <h1 class="hero-title font-display font-semibold uppercase leading-[0.92] tracking-tight text-white" style="font-size:clamp(2rem,8.4vw,7.8rem)">
        <span class="block overflow-hidden pb-[0.06em]"><span class="block" data-line>${first}</span></span>
        <!-- Nama belakang dipisah kiri/kanan, celah di tengah untuk badan orang supaya tidak ada huruf yang tertutup -->
        <span class="block overflow-hidden pb-[0.06em]"><span class="flex items-baseline justify-center gap-[22vw] sm:gap-[27vw]" data-line><span>${left}</span>${right ? `<span>${right}</span>` : ''}</span></span>
      </h1>
    </div>

    <!-- 3. Siluet orang (menimpa nama) -->
    <div data-scene class="hero-layer pointer-events-none absolute inset-0">
      <img data-hero-photo src="${base}images/hero-orang.webp" alt="Foto ${profile.name}" class="absolute inset-0 h-full w-full object-cover" style="object-position:${POS}" />
    </div>

    <!-- 4. Lebur ke background halaman -->
    <div class="hero-fade pointer-events-none absolute inset-0"></div>

    <!-- 4b. Gerbang intro: pepohonan membingkai layar, klik untuk membuka -->
    <button type="button" data-gate class="absolute inset-0 z-20 cursor-pointer overflow-hidden" aria-label="Klik untuk masuk ke portofolio">
      <div data-gate-vignette class="absolute inset-0" style="background:radial-gradient(ellipse 70% 65% at 50% 45%, transparent 35%, rgb(2 6 8 / .75) 100%)"></div>
      <div data-gate-left class="absolute inset-y-0 left-0 w-[62%] sm:w-[52%]">${foliage(7)}</div>
      <div data-gate-right class="absolute inset-y-0 right-0 w-[62%] sm:w-[52%]"><div class="h-full w-full" style="transform:scaleX(-1)">${foliage(31)}</div></div>
      <div data-gate-hint class="absolute inset-x-0 top-[58%] flex flex-col items-center gap-4 text-white">
        <span class="gate-ring grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-white/10 backdrop-blur-sm"><span class="h-2 w-2 rounded-full bg-white"></span></span>
        <span class="gate-label text-sm font-medium tracking-[0.12em] sm:text-base">Klik untuk masuk</span>
        <span class="gate-line h-8 w-px bg-white/70" aria-hidden="true"></span>
      </div>
    </button>

    <!-- 5. Info bawah -->
    <div class="absolute inset-x-0 bottom-0">
      <div class="relative mx-auto max-w-5xl px-5 pb-8 text-center sm:pb-10">
        <div data-ticket class="absolute bottom-10 left-5 hidden w-40 rounded-xl border border-line bg-surface shadow-xl shadow-black/25 lg:block">
          <div class="px-3 pb-1.5 pt-2 text-left">
            <p class="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">Nomor antrian</p>
            <p class="font-mono text-2xl font-medium leading-tight text-accent">A-001</p>
          </div>
          <div class="border-t border-dashed border-line px-3 py-1 text-left">
            <p class="font-mono text-[9px] text-muted">Sedang dilayani: portofolio</p>
          </div>
        </div>

        <div data-hero class="flex flex-wrap items-center justify-center gap-3">
          <a href="#proyek" class="btn btn-primary" data-magnetic>Lihat proyek ${icons.arrow}</a>
          <a href="${profile.cvFile}" class="btn btn-ghost hidden bg-surface/90 sm:inline-flex" data-magnetic>Unduh CV ${icons.download}</a>
          ${social(profile.github, 'GitHub', icons.github)}
          ${social(profile.linkedin, 'LinkedIn', icons.linkedin)}
        </div>
        <p data-hero class="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-fg/75 sm:text-base lg:max-w-md">${profile.tagline}</p>

        <div data-hero class="mt-5 flex flex-wrap justify-center gap-2 lg:absolute lg:bottom-10 lg:right-5 lg:mt-0 lg:flex-col lg:items-end">
          <span class="hero-pill">${profile.city}</span>
          <span class="hero-pill">Universitas Pamulang &middot; Sem. 7</span>
          <span class="hero-pill inline-flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Mencari magang / entry-level</span>
        </div>
      </div>
    </div>
  </section>`;
}
