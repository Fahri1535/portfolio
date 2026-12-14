import { projects } from '../data/content.js';
import { sectionHead, icons } from './ui.js';
import { blueprintBg } from './decor.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const imgsOf = (p) => (p.images && p.images.length ? p.images : [p.image]);

const typeOf = (p) => (/\((android|mobile)\)/i.test(p.subtitle) ? 'android' : 'web');

function slides(p, fit, eager = true) {
  const imgs = p.images && p.images.length ? p.images : [p.image];
  const track = imgs.map((src, i) => `<div data-i="${i}" class="h-full w-full shrink-0"><img src="${src}" alt="Tampilan ${p.title} ${i + 1}" loading="${eager && i === 0 ? 'eager' : 'lazy'}" decoding="async" draggable="false" class="h-full w-full select-none ${fit}" onerror="this.parentElement.remove()" /></div>`).join('');
  const dots = imgs.length > 1 ? `<div class="mt-4 flex justify-center gap-2">${imgs.map((_, i) => `<button type="button" data-dot="${i}" aria-label="Layar ${i + 1}" class="h-1.5 rounded-full transition-all ${i === 0 ? 'w-6 bg-accent' : 'w-1.5 bg-fg/25'}"></button>`).join('')}</div>` : '';
  return { n: imgs.length, track, dots };
}

function phone(p, w = 'w-44 sm:w-48', eager = true) {
  const s = slides(p, 'object-cover object-top', eager);
  return `
  <div data-slider="${s.n}" class="mx-auto ${w}">
    <div class="rounded-[2rem] border-[5px] border-fg/15 bg-bg p-1 shadow-lg shadow-black/25">
      <div class="relative aspect-[9/19] overflow-hidden rounded-[1.5rem] bg-surface">
        <div class="absolute left-1/2 top-1.5 z-10 h-[3%] w-1/3 -translate-x-1/2 rounded-full bg-fg/15"></div>
        <div class="absolute inset-0 grid place-items-center p-4 text-center font-display text-lg font-semibold text-muted/40">${p.title}</div>
        <div data-track class="absolute inset-0 flex touch-pan-y transition-transform duration-500 ease-out">${s.track}</div>
      </div>
    </div>
    ${s.dots}
  </div>`;
}

function browser(p, eager = true) {
  const s = slides(p, 'object-cover object-top', eager);
  return `
  <div data-slider="${s.n}" class="mx-auto w-full max-w-md">
    <div class="overflow-hidden rounded-xl border border-line bg-bg shadow-lg shadow-black/25">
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

function folder(key, label, list, on) {
  const n = Math.min(list.length, 3);
  const papers = list.slice(0, 3).map((p, i) => `<img src="${imgsOf(p)[0]}" alt="" loading="eager" decoding="async" class="folder-paper" style="--x:${(i - (n - 1) / 2) * 26}px;--r:${(i - (n - 1) / 2) * 7}deg" onerror="this.style.visibility='hidden'" />`).join('');
  return `
  <button type="button" data-filter="${key}" aria-pressed="${on}" class="folder ${on ? 'is-active' : ''}">
    <span class="folder-back"></span>${papers}
    <span class="folder-front">
      <span><span class="block font-display text-4xl font-semibold leading-none">${list.length}</span><span class="mt-1 block text-sm text-muted">${label}</span></span>
      <span class="folder-dot"></span>
    </span>
  </button>`;
}

function card(p, i, eager) {
  const t = typeOf(p);
  return `
  <article data-project data-type="${t}" class="proj-card flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:w-[22rem]">
    <div data-spot class="spot border-b border-line bg-bg/60 px-5 py-6">${t === 'android' ? phone(p, 'w-[6.5rem]', eager) : browser(p, eager)}</div>
    <div class="flex flex-1 flex-col p-5">
      <p class="font-mono text-xs text-accent">${p.no} <span class="text-muted">/ ${t === 'android' ? 'Android' : 'Web'}</span></p>
      <h3 class="mt-2 font-display text-2xl font-semibold tracking-tight">${p.title}</h3>
      <p class="mt-1 text-sm text-muted">${p.subtitle}</p>
      <div class="mt-4 flex flex-wrap gap-1.5">${p.stack.map((x) => `<span class="chip">${x}</span>`).join('')}</div>
      <div class="mt-auto flex flex-wrap gap-2 pt-6">
        <button type="button" data-open="${i}" class="btn btn-primary !py-2">Lihat detail</button>
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-ghost !py-2">Demo ${icons.arrow}</a>` : ''}
        ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost !py-2">${icons.github} GitHub</a>` : ''}
      </div>
    </div>
  </article>`;
}

const arrow = (dir) => `<button type="button" data-rail-${dir} aria-label="${dir === 'prev' ? 'Proyek sebelumnya' : 'Proyek berikutnya'}" class="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-30"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${dir === 'prev' ? 'M15 18 9 12l6-6' : 'm9 18 6-6-6-6'}"/></svg></button>`;

const SEP = ['border-t', 'border-line', 'pt-12'];

const group = (key, title, note, list, cls) => `
    <div data-group="${key}" class="mt-12 ${cls}">
      <div class="flex items-end justify-between gap-4" data-reveal>
        <div data-head-all>
          <h3 class="font-display text-2xl font-semibold tracking-tight sm:text-3xl">${title} <span class="ml-1 font-mono text-base text-accent">${String(list.length).padStart(2, '0')}</span></h3>
          <p class="mt-1 text-sm text-muted">${note}</p>
        </div>
        <p data-head-one class="text-sm text-muted" hidden>Geser untuk melihat proyek lain, atau buka detailnya.</p>
        <div class="flex shrink-0 gap-2">${arrow('prev')}${arrow('next')}</div>
      </div>
      <div data-rail class="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4" data-reveal>${list.map((p, i) => card(p, projects.indexOf(p), i < 2)).join('')}</div>
    </div>`;

export function projectsSection() {
  const android = projects.filter((p) => typeOf(p) === 'android');
  const web = projects.filter((p) => typeOf(p) === 'web');
  return `
  <section id="proyek" class="relative isolate overflow-hidden">
    ${blueprintBg()}
    <div class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Proyek', 'Proyek yang pernah saya bangun')}
    <div class="grid grid-cols-3 gap-3 sm:gap-6" data-reveal>
      ${folder('all', 'Semua proyek', projects, true)}${folder('android', 'Aplikasi Android', android)}${folder('web', 'Aplikasi web', web)}
    </div>
    <div id="project-groups">
      ${group('android', 'Aplikasi Mobile', 'Android native dan game 2D mobile', android, '')}
      ${group('web', 'Aplikasi Web', 'Aplikasi web dan REST API', web, SEP.join(' '))}
    </div>
    <dialog id="project-modal" data-lenis-prevent class="project-modal"></dialog>
    </div>
  </section>`;
}

function initSlider(root) {
  const track = root.querySelector('[data-track]');
  const dots = [...root.querySelectorAll('[data-dot]')];
  if (!track || track.children.length < 2) return () => {};
  let timer, x0 = null, busy = false, seen = true, hover = false;
  const every = 4000 + Math.random() * 1200; // tiap kartu beda ritme, tidak serempak
  const count = () => track.children.length;
  const paint = (el) => {
    const cur = +el.dataset.i;
    const have = [...track.children].map((c) => +c.dataset.i);
    dots.forEach((d) => {
      const k = +d.dataset.dot, on = k === cur;
      d.hidden = !have.includes(k);
      d.classList.toggle('w-6', on); d.classList.toggle('bg-accent', on);
      d.classList.toggle('w-1.5', !on); d.classList.toggle('bg-fg/25', !on);
    });
  };
  // Loop tanpa putus: slide yang sudah lewat dipindah ke ujung lain, jadi tidak pernah "mundur" ke awal
  const move = (dir) => {
    if (busy || count() < 2) return;
    busy = true;
    if (dir > 0) {
      paint(track.children[1]);
      track.style.transition = '';
      track.style.transform = 'translateX(-100%)';
      setTimeout(() => {
        track.style.transition = 'none';
        track.appendChild(track.firstElementChild);
        track.style.transform = 'translateX(0)';
        void track.offsetWidth;
        track.style.transition = '';
        busy = false;
      }, 520);
    } else {
      paint(track.lastElementChild);
      track.style.transition = 'none';
      track.prepend(track.lastElementChild);
      track.style.transform = 'translateX(-100%)';
      void track.offsetWidth;
      track.style.transition = '';
      track.style.transform = 'translateX(0)';
      setTimeout(() => { busy = false; }, 520);
    }
  };
  const goTo = (k) => {
    const target = [...track.children].find((c) => +c.dataset.i === k);
    if (!target || target === track.firstElementChild) return;
    track.style.transition = 'none';
    while (track.children[1] !== target) track.appendChild(track.children[1]);
    void track.offsetWidth;
    track.style.transition = '';
    move(1);
  };
  const stop = () => clearInterval(timer);
  const play = () => { stop(); if (seen && !hover && !document.hidden) timer = setInterval(() => move(1), every); };
  const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; play(); }, { threshold: 0.2 });
  io.observe(root);
  const vis = () => play();
  document.addEventListener('visibilitychange', vis);
  dots.forEach((d) => d.addEventListener('click', () => { goTo(+d.dataset.dot); play(); }));
  track.addEventListener('pointerdown', (e) => { x0 = e.clientX; stop(); });
  const up = (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 30) move(dx < 0 ? 1 : -1);
    play();
  };
  window.addEventListener('pointerup', up);
  root.addEventListener('mouseenter', () => { hover = true; stop(); });
  root.addEventListener('mouseleave', () => { hover = false; play(); });
  paint(track.firstElementChild);
  return () => { stop(); io.disconnect(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pointerup', up); };
}

function initModal() {
  const dlg = document.getElementById('project-modal');
  let stop = () => {}, opener = null;
  const close = () => dlg.open && dlg.close();
  dlg.addEventListener('close', () => { stop(); document.documentElement.style.overflow = ''; opener?.focus(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const p = projects[+b.dataset.open], t = typeOf(p);
    opener = b;
    const links = [
      p.github && `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-ghost">${icons.github} Kode di GitHub</a>`,
      p.demo && `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary">Buka demo ${icons.arrow}</a>`,
    ].filter(Boolean).join('');
    dlg.innerHTML = `
    <div class="modal-panel" role="document">
      <button type="button" data-close aria-label="Tutup" class="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted hover:text-fg"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      <div class="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div class="rounded-2xl border border-line bg-bg/60 px-4 py-8">${t === 'android' ? phone(p) : browser(p).replace('max-w-md', 'max-w-xl')}</div>
        <div>
          <p class="font-mono text-xs text-accent">${p.no} <span class="text-muted">/ ${t === 'android' ? 'Android' : 'Web'}</span></p>
          <h3 class="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">${p.title}</h3>
          <p class="mt-1 text-muted">${p.subtitle}</p>
          <ul class="mt-6 flex flex-col gap-3 text-sm leading-relaxed text-muted sm:text-base">${p.points.map((x) => `<li class="flex gap-3"><span class="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent"></span><span>${x}</span></li>`).join('')}</ul>
          <div class="mt-6 flex flex-wrap gap-1.5">${p.stack.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
          ${links ? `<div class="mt-7 flex flex-wrap gap-3">${links}</div>` : ''}
        </div>
      </div>
    </div>`;
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    stop = initSlider(dlg.querySelector('[data-slider]'));
  }));
}

function initRails() {
  return [...document.querySelectorAll('[data-group]')].map((g) => {
    const rail = g.querySelector('[data-rail]');
    const prev = g.querySelector('[data-rail-prev]');
    const next = g.querySelector('[data-rail-next]');
    const step = () => (rail.querySelector('[data-project]')?.offsetWidth || 300) + 20;
    const sync = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
    prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
    return sync;
  });
}

export function initProjects() {
  const sec = document.getElementById('proyek');
  if (sec) new IntersectionObserver(([en]) => sec.classList.toggle('is-live', en.isIntersecting), { rootMargin: '80px' }).observe(sec);
  document.querySelectorAll('#project-groups [data-slider]').forEach(initSlider);
  initModal();
  const syncs = initRails();
  const groups = document.querySelectorAll('[data-group]');
  const btns = document.querySelectorAll('[data-filter]');
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
    const f = b.dataset.filter, all = f === 'all';
    const shown = [];
    groups.forEach((g) => {
      const on = all || g.dataset.group === f;
      g.hidden = !on; g.style.display = on ? '' : 'none';
      g.querySelector('[data-head-all]').hidden = !all;
      g.querySelector('[data-head-one]').hidden = all;
      if (g.dataset.group === 'web') SEP.forEach((c) => g.classList.toggle(c, all));
      g.querySelector('[data-rail]').scrollLeft = 0;
      if (on) shown.push(...g.querySelectorAll('[data-project]'));
    });
    syncs.forEach((sync) => sync());
    gsap.fromTo(shown, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', overwrite: true });
    ScrollTrigger.refresh();
  }));
}
