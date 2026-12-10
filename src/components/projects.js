import { projects } from '../data/content.js';
import { sectionHead, icons } from './ui.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const typeOf = (p) => (/\(android\)/i.test(p.subtitle) ? 'android' : 'web');

function slides(p, fit) {
  const imgs = p.images && p.images.length ? p.images : [p.image];
  const track = imgs.map((src, i) => `<div class="h-full w-full shrink-0"><img src="${src}" alt="Tampilan ${p.title} ${i + 1}" loading="lazy" draggable="false" class="h-full w-full select-none ${fit}" onerror="this.remove()" /></div>`).join('');
  const dots = imgs.length > 1 ? `<div class="mt-4 flex justify-center gap-2">${imgs.map((_, i) => `<button type="button" data-dot="${i}" aria-label="Layar ${i + 1}" class="h-1.5 rounded-full transition-all ${i === 0 ? 'w-6 bg-accent' : 'w-1.5 bg-fg/25'}"></button>`).join('')}</div>` : '';
  return { n: imgs.length, track, dots };
}

function phone(p) {
  const s = slides(p, 'object-cover object-top');
  return `
  <div data-slider="${s.n}" class="mx-auto w-44 sm:w-48">
    <div class="rounded-[2rem] border-[5px] border-fg/15 bg-bg p-1 shadow-2xl shadow-black/30">
      <div class="relative aspect-[9/19] overflow-hidden rounded-[1.5rem] bg-surface">
        <div class="absolute left-1/2 top-1.5 z-10 h-3 w-14 -translate-x-1/2 rounded-full bg-fg/15"></div>
        <div class="absolute inset-0 grid place-items-center p-4 text-center font-display text-lg font-semibold text-muted/40">${p.title}</div>
        <div data-track class="absolute inset-0 flex touch-pan-y transition-transform duration-500 ease-out">${s.track}</div>
      </div>
    </div>
    ${s.dots}
  </div>`;
}

function browser(p) {
  const s = slides(p, 'object-cover object-top');
  return `
  <div data-slider="${s.n}" class="mx-auto w-full max-w-md">
    <div class="overflow-hidden rounded-xl border border-line bg-bg shadow-2xl shadow-black/30">
      <div class="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span class="h-2.5 w-2.5 rounded-full bg-fg/15"></span><span class="h-2.5 w-2.5 rounded-full bg-fg/15"></span><span class="h-2.5 w-2.5 rounded-full bg-fg/15"></span>
        <span class="ml-3 flex-1 truncate rounded-md bg-bg px-3 py-0.5 font-mono text-[10px] text-muted">${p.title.toLowerCase().replace(/\s+/g, '-')}.app</span>
      </div>
      <div class="relative aspect-[16/10] overflow-hidden bg-surface">
        <div class="absolute inset-0 grid place-items-center p-4 text-center font-display text-xl font-semibold text-muted/40">${p.title}</div>
        <div data-track class="absolute inset-0 flex touch-pan-y transition-transform duration-500 ease-out">${s.track}</div>
      </div>
    </div>
    ${s.dots}
  </div>`;
}

export function projectsSection() {
  const rows = projects.map((p, i) => {
    const t = typeOf(p);
    const links = [
      p.github && `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost !py-2">GitHub ${icons.arrow}</a>`,
      p.demo && `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary !py-2">Demo ${icons.arrow}</a>`,
    ].filter(Boolean).join('');
    return `
    <article data-project data-type="${t}" data-reveal class="grid items-center gap-8 rounded-3xl border border-line bg-surface/60 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14">
      <div data-spot class="spot ${i % 2 ? 'lg:order-2' : ''} min-w-0 rounded-2xl border border-line bg-bg/60 px-4 py-10">${t === 'android' ? phone(p) : browser(p)}</div>
      <div class="min-w-0">
        <div class="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
          <span class="text-accent">${p.no}</span><span class="h-px w-6 bg-line"></span><span class="text-muted">${t === 'android' ? 'Android' : 'Web'}</span>
        </div>
        <h3 class="font-display text-3xl font-semibold tracking-tight sm:text-4xl">${p.title}</h3>
        <p class="mt-1 text-muted">${p.subtitle}</p>
        <ul class="mt-6 flex flex-col gap-3 text-sm leading-relaxed text-muted sm:text-base">${p.points.map((x) => `<li class="flex gap-3"><span class="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent"></span><span>${x}</span></li>`).join('')}</ul>
        <div class="mt-6 flex flex-wrap gap-1.5">${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
        ${links ? `<div class="mt-7 flex flex-wrap gap-3">${links}</div>` : ''}
      </div>
    </article>`;
  }).join('');

  const tab = (k, l, on) => `<button type="button" data-filter="${k}" class="rounded-full border px-4 py-1.5 text-sm transition-colors ${on ? 'border-accent bg-accent text-white' : 'border-line text-muted hover:text-fg'}">${l}</button>`;
  return `
  <section id="proyek" class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Proyek', 'Proyek yang pernah saya bangun')}
    <div class="mb-8 flex flex-wrap gap-2" data-reveal>${tab('all', 'Semua', true)}${tab('android', 'Android')}${tab('web', 'Web')}</div>
    <div id="project-list" class="flex flex-col gap-8">${rows}</div>
  </section>`;
}

function initSliders() {
  document.querySelectorAll('[data-slider]').forEach((root) => {
    const n = +root.dataset.slider;
    if (n < 2) return;
    const track = root.querySelector('[data-track]');
    const dots = root.querySelectorAll('[data-dot]');
    let i = 0, timer, x0 = null;
    const go = (k) => {
      i = (k + n) % n;
      track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, j) => { d.classList.toggle('w-6', j === i); d.classList.toggle('bg-accent', j === i); d.classList.toggle('w-1.5', j !== i); d.classList.toggle('bg-fg/25', j !== i); });
    };
    const play = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 4000); };
    dots.forEach((d) => d.addEventListener('click', () => { go(+d.dataset.dot); play(); }));
    track.addEventListener('pointerdown', (e) => { x0 = e.clientX; clearInterval(timer); });
    window.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 30) go(i + (dx < 0 ? 1 : -1));
      play();
    });
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', play);
    play();
  });
}

export function initProjects() {
  initSliders();
  const btns = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-project]');
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => {
      const on = x === b;
      x.classList.toggle('border-accent', on); x.classList.toggle('bg-accent', on); x.classList.toggle('text-white', on);
      x.classList.toggle('border-line', !on); x.classList.toggle('text-muted', !on);
    });
    const f = b.dataset.filter;
    const shown = [];
    items.forEach((el) => { const ok = f === 'all' || el.dataset.type === f; el.hidden = !ok; el.style.display = ok ? '' : 'none'; if (ok) shown.push(el); });
    gsap.fromTo(shown, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', overwrite: true });
    ScrollTrigger.refresh();
  }));
}
