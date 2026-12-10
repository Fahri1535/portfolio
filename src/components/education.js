import { education as e, projects } from '../data/content.js';
import { sectionHead } from './ui.js';
import { arcsRightBg } from './decor.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Timeline dua kolom: Pendidikan (kiri) dan Jejak proyek (kanan, diambil otomatis dari daftar proyek).
// Garis terisi mengikuti scroll, node menyala satu per satu.
const typeOf = (p) => (/\(android\)/i.test(p.subtitle) ? 'Android' : 'Web');

const item = ({ title, meta, body, tag, current }) => `
  <li data-tl-item data-reveal class="relative pb-8 last:pb-0">
    <span data-tl-node class="tl-node absolute -left-[2.625rem] top-5 grid h-5 w-5 place-items-center rounded-full border border-line bg-bg">
      ${current ? '<span class="absolute inset-0 animate-ping rounded-full bg-accent/30"></span>' : ''}
      <span class="relative h-2 w-2 rounded-full bg-line transition-colors"></span>
    </span>
    <div data-spot class="spot rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/50">
      <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 class="font-display text-lg font-semibold leading-snug">${title}</h4>
        ${tag ? `<span class="font-mono text-xs text-accent">${tag}</span>` : ''}
      </div>
      ${meta ? `<p class="mt-1 text-sm text-muted">${meta}</p>` : ''}
      ${body ? `<p class="mt-3 text-sm leading-relaxed text-muted">${body}</p>` : ''}
    </div>
  </li>`;

const column = (label, items) => `
  <div data-timeline>
    <h3 class="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent"><span class="h-px w-6 bg-accent"></span>${label}</h3>
    <ol class="relative pl-8">
      <span class="absolute bottom-2 left-0 top-6 w-px bg-line"></span>
      <span data-tl-fill class="absolute bottom-2 left-0 top-6 w-px origin-top bg-accent" style="transform:scaleY(0)"></span>
      ${items.map(item).join('')}
    </ol>
  </div>`;

export function educationSection() {
  const edu = [
    { title: e.school, meta: `${e.major}${e.gpa ? ` | IPK ${e.gpa}` : ''}`, tag: e.status, current: true },
    { title: 'Mata kuliah relevan', body: e.course },
    { title: 'Skripsi', body: e.thesis, tag: 'Dalam pengerjaan' },
  ];
  const work = projects.map((p) => ({ title: p.title, meta: p.subtitle, tag: `${p.no} · ${typeOf(p)}` }));
  return `
  <section id="pendidikan" class="relative isolate overflow-hidden">
    ${arcsRightBg()}
    <div class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Pendidikan', 'Latar belakang akademik')}
    <div class="grid gap-12 md:grid-cols-2 md:gap-10">
      ${column('Pendidikan', edu)}
      ${column('Jejak proyek', work)}
    </div>
    </div>
  </section>`;
}

export function initTimeline(reduce) {
  document.querySelectorAll('[data-timeline]').forEach((col) => {
    const fill = col.querySelector('[data-tl-fill]');
    const nodes = col.querySelectorAll('[data-tl-node]');
    if (reduce) {
      gsap.set(fill, { scaleY: 1 });
      nodes.forEach((n) => n.classList.add('is-on'));
      return;
    }
    gsap.to(fill, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: col.querySelector('ol'), start: 'top 65%', end: 'bottom 65%', scrub: true } });
    col.querySelectorAll('[data-tl-item]').forEach((li) => {
      ScrollTrigger.create({ trigger: li, start: 'top 65%', toggleClass: { targets: li.querySelector('[data-tl-node]'), className: 'is-on' } });
    });
  });
}
