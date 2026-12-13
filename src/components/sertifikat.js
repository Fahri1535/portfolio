import { certificates } from '../data/content.js';
import { sectionHead, icons } from './ui.js';
import { certBg } from './decor.js';

// Bagian Sertifikat: kartu "kertas sertifikat" yang terangkat saat di-hover, klik untuk memperbesar (dialog) + tautan PDF asli.
// Data ada di data/content.js (certificates). Tata letak: 2 kartu besar di baris pertama, 3 kartu di baris kedua.
const card = (c, i) => `
  <button type="button" data-cert="${i}" class="cert group text-left ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}" aria-label="Perbesar sertifikat: ${c.title.replace(/"/g, '&quot;')}">
    <div data-spot class="spot cert-frame relative overflow-hidden rounded-2xl border border-line bg-surface p-2.5">
      <img src="${c.image}" alt="" loading="lazy" decoding="async" class="aspect-[842/596] w-full rounded-lg object-cover object-top" />
      <span class="cert-badge">Perbesar <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
    </div>
    <p class="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">${c.type} <span class="text-muted">/ ${c.date}</span></p>
    <h3 class="mt-1.5 font-display text-base font-semibold leading-snug sm:text-lg" style="text-wrap:balance">${c.title}</h3>
    <p class="mt-1 text-sm text-muted">${c.org}</p>
  </button>`;

export function certificatesSection() {
  return `
  <section id="sertifikat" class="relative isolate overflow-hidden">
    ${certBg()}
    <div class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Sertifikat', 'Seminar dan kegiatan yang saya ikuti')}
    <div data-stagger class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">${certificates.map(card).join('')}</div>
    <p class="mt-10 font-mono text-xs text-muted" data-reveal>${certificates.length} sertifikat &middot; klik kartu untuk memperbesar</p>
    <dialog id="cert-modal" data-lenis-prevent class="project-modal"></dialog>
    </div>
  </section>`;
}

export function initCertificates() {
  const dlg = document.getElementById('cert-modal');
  if (!dlg) return;
  const sec = document.getElementById('sertifikat');
  if (sec) new IntersectionObserver(([en]) => sec.classList.toggle('is-live', en.isIntersecting), { rootMargin: '80px' }).observe(sec);
  let opener = null;
  const close = () => dlg.open && dlg.close();
  dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; opener?.focus(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
  document.querySelectorAll('[data-cert]').forEach((b) => b.addEventListener('click', () => {
    const c = certificates[+b.dataset.cert];
    opener = b;
    dlg.innerHTML = `
    <div class="modal-panel" role="document" style="max-width:72rem">
      <button type="button" data-close aria-label="Tutup" class="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted hover:text-fg"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      <div class="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-center">
        <img src="${c.image}" alt="Sertifikat ${c.title.replace(/"/g, '&quot;')}" class="w-full rounded-xl border border-line bg-bg/60" />
        <div>
          <p class="font-mono text-xs uppercase tracking-[0.18em] text-accent">${c.type} <span class="text-muted">/ ${c.date}</span></p>
          <h3 class="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl" style="text-wrap:balance">${c.title}</h3>
          <p class="mt-2 text-muted">${c.org}</p>
          <p class="mt-5 text-sm leading-relaxed text-muted sm:text-base">${c.note}</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="${c.pdf}" target="_blank" rel="noopener" class="btn btn-primary">Buka PDF asli ${icons.arrow}</a>
            <button type="button" data-close class="btn btn-ghost">Tutup</button>
          </div>
        </div>
      </div>
    </div>`;
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
  }));
}
