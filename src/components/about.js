import { profile, stats, education } from '../data/content.js';
import { icons } from './ui.js';

// Section Tentang: latar garis kontur + potret setengah badan di tengah (nama kiri, ringkasan kanan), lalu deretan angka.
// Aset: public/images/about-orang.webp (potret, latar transparan) dan public/images/kontur.svg (pola garis).
const mask = (v) => `-webkit-mask:${v};mask:${v}`;
// bawah memudar + sisi kiri/kanan sedikit memudar (supaya potongan foto tidak terlihat kaku)
const fade = 'linear-gradient(to bottom,#000 68%,transparent 100%),linear-gradient(to right,transparent,#000 10%,#000 90%,transparent)';
const softEdge = `-webkit-mask-image:${fade};-webkit-mask-composite:source-in;mask-image:${fade};mask-composite:intersect`;

// Foto potret dicari berurutan di public/images/: foto-tentang.png, .webp, .jpg, .jpeg, .JPG. Kalau tidak ada, pakai about-orang.webp.
//  - PNG/WebP berlatar transparan -> tampil sebagai potret yang menyatu dengan latar.
//  - JPG biasa (ada latarnya)     -> otomatis tampil sebagai foto bingkai membulat.
const tryNext = "var c=['.webp','.jpg','.jpeg','.JPG'],n=+this.dataset.n||0;if(n<c.length){this.dataset.n=n+1;this.src=this.dataset.base+'foto-tentang'+c[n]}else{this.onerror=null;this.src=this.dataset.base+'about-orang.webp'}";
const onLoad = "var j=/\\.jpe?g$/i.test(this.src);this.classList.toggle('rounded-3xl',j);this.classList.toggle('aspect-[4/5]',j);this.classList.toggle('object-cover',j);this.classList.toggle('object-contain',!j)";

export function about() {
  const B = import.meta.env.BASE_URL;
  const [first, ...rest] = profile.name.split(' ');
  const paras = profile.summary.map((t) => `<p class="text-base leading-relaxed text-muted">${t}</p>`).join('');
  // Kartu angka berbentuk map/folder: dua "kertas" menyembul dari belakang dan naik saat di-hover
  const papers = [
    ['--r:-7deg;--r2:-10deg;--lift:-1.4rem;left:5%', 'w-12 bg-accent/70'],
    ['--r:5deg;--r2:7deg;--lift:-0.6rem;left:23%', 'w-8 bg-accent/40'],
  ];
  const paper = ([st, bar]) => `
      <div class="folder-paper" style="${st}">
        <div class="h-2 rounded-full ${bar}"></div>
        <div class="mt-3 h-1.5 w-full rounded-full bg-line"></div>
        <div class="mt-2 h-1.5 w-4/5 rounded-full bg-line"></div>
        <div class="mt-2 h-1.5 w-3/5 rounded-full bg-line"></div>
      </div>`;
  const statCell = (s, i) => `
    <div class="folder group">
      <div class="folder-tab"></div>
      <div class="folder-back"></div>
      ${papers.map(paper).join('')}
      <div data-spot class="spot folder-front">
        <div class="flex items-start justify-between">
          <p class="font-mono text-[11px] tracking-[0.2em] text-muted">0${i + 1}</p>
          <span class="grid h-7 w-7 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:text-accent">${icons.arrow}</span>
        </div>
        <p class="mt-2 font-display text-5xl font-semibold leading-none text-accent sm:text-6xl"><span data-count="${s.value}">${s.value}</span></p>
        <p class="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted">${s.label}</p>
      </div>
    </div>`;
  const semester = Number((education.status.match(/\d+/) || [0])[0]);
  const segs = Array.from({ length: 8 }, (_, k) => `<span class="h-1.5 flex-1 rounded-full ${k < semester ? 'bg-accent' : 'bg-line'}"></span>`).join('');

  return `
  <section id="tentang" class="relative isolate overflow-hidden pb-8 pt-24 sm:pb-12 sm:pt-32">
    <!-- Latar garis kontur (mengikuti warna tema, memudar di atas & bawah) -->
    <div class="pointer-events-none absolute inset-0 -z-10" style="transform:translateZ(0);${mask('linear-gradient(to bottom,transparent,#000 16%,#000 84%,transparent)')}">
      <div class="absolute inset-0 bg-line" style="${mask(`url(${B}images/kontur.svg) center/cover no-repeat`)}"></div>
    </div>

    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-14 text-center" data-reveal>
        <div class="mb-4 flex items-center justify-center gap-3">
          <span class="h-px w-8 bg-accent"></span>
          <p class="font-mono text-xs uppercase tracking-[0.25em] text-accent">Tentang</p>
          <span class="h-px w-8 bg-accent"></span>
        </div>
        <h2 class="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl" style="text-wrap:balance">Membangun aplikasi yang dipakai banyak peran</h2>
      </div>

      <!-- Nama - potret - ringkasan -->
      <div class="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-12">
        <div class="order-2 text-center lg:order-1 lg:justify-self-end lg:text-right" data-reveal>
          <p class="font-display text-3xl font-semibold text-accent sm:text-4xl">Halo, saya</p>
          <h3 class="mt-2 font-display text-5xl font-semibold leading-[1] tracking-tight sm:text-6xl">${first}<br />${rest.join(' ')}</h3>
          <p class="mt-5 font-mono text-xs uppercase tracking-[0.25em] text-muted">${profile.role}</p>
          <a href="${profile.cvFile}" class="btn btn-ghost mt-7" data-magnetic>Unduh CV ${icons.download}</a>
        </div>

        <div class="relative order-1 mx-auto w-48 sm:w-56 lg:order-2 lg:w-64" data-reveal>
          <div class="pointer-events-none absolute -inset-x-6 bottom-0 top-4" style="background:radial-gradient(closest-side,rgb(var(--accent) / .22),transparent)"></div>
          <div class="pointer-events-none absolute bottom-0 left-1/2 h-px w-[140%] -translate-x-1/2 bg-gradient-to-r from-transparent via-line to-transparent"></div>
          <div class="relative" data-reveal-photo>
            <div class="photo-base">
              <img src="${B}images/foto-tentang.png" data-base="${B}images/" alt="Foto ${profile.name}" loading="eager" decoding="async" fetchpriority="low" onerror="${tryNext}" onload="${onLoad}" class="relative block max-h-[24rem] w-full object-contain object-bottom" style="${softEdge}" />
            </div>
            <img src="${B}images/foto-tentang-spiderman.png" alt="" aria-hidden="true" loading="eager" decoding="async" fetchpriority="low" data-reveal-layer class="photo-layer pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom" />
          </div>
        </div>

        <div class="order-3 flex max-w-md flex-col gap-4 text-center lg:justify-self-start lg:text-left" data-reveal>
          ${paras}
          <div><a href="#proyek" class="btn btn-primary mt-2" data-magnetic>Lihat proyek ${icons.arrow}</a></div>
        </div>
      </div>

      <!-- Angka -->
      <div data-stagger class="mt-20 grid gap-5 sm:grid-cols-3">
        ${stats.slice(0, 3).map(statCell).join('')}
      </div>

      <div class="mt-5 grid gap-5 md:grid-cols-2">
        <div data-spot data-reveal class="spot relative overflow-hidden rounded-2xl border border-line bg-surface/80 p-6 sm:p-8">
          <div class="pointer-events-none absolute -right-14 -top-14 h-56 w-56" style="background:radial-gradient(closest-side,rgb(var(--accent) / .14),transparent)"></div>
          <div class="flex items-center justify-between">
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-accent">Sedang dikerjakan</p>
            <span class="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"><span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span></span>Progres</span>
          </div>
          <p class="mt-4 text-sm leading-relaxed text-muted sm:text-base">${education.thesis}</p>
          <div class="mt-5 flex flex-wrap gap-2"><span class="chip">PIP/KIP</span><span class="chip">SAW</span><span class="chip">WASPAS</span></div>
        </div>
        <div data-spot data-reveal class="spot relative overflow-hidden rounded-2xl border border-line bg-surface/80 p-6 sm:p-8">
          <div class="pointer-events-none absolute -right-14 -top-14 h-56 w-56" style="background:radial-gradient(closest-side,rgb(var(--accent) / .14),transparent)"></div>
          <p class="font-mono text-xs uppercase tracking-[0.2em] text-accent">Basis</p>
          <p class="mt-4 flex items-center gap-3 font-display text-2xl font-medium">
            <span class="relative grid h-9 w-9 place-items-center rounded-full bg-accent/10 text-accent"><span class="absolute inset-0 animate-ping rounded-full bg-accent/20"></span><svg viewBox="0 0 24 24" class="relative h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/></svg></span>
            ${profile.city}
          </p>
          <p class="mt-2 text-sm text-muted">${education.school}, ${education.status}</p>
          ${semester ? `<div class="mt-5 flex gap-1.5" aria-hidden="true">${segs}</div><p class="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Semester ${semester} dari 8</p>` : ''}
        </div>
      </div>
    </div>
  </section>`;
}
