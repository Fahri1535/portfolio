import { profile } from '../data/content.js';
import { sectionHead, icons } from './ui.js';
import { signalBg } from './decor.js';

const mini = (label, value, copy) => `
  <div class="flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg/50 px-4 py-3">
    <div class="min-w-0">
      <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">${label}</p>
      <p class="mt-1 truncate text-sm font-medium">${value}</p>
    </div>
    <button type="button" data-copy="${copy}" class="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-muted hover:border-accent hover:text-accent">Salin</button>
  </div>`;

export function contact() {
  return `
  <section id="kontak" class="relative isolate overflow-hidden">
    ${signalBg()}
    <div class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Kontak', 'Terbuka untuk magang dan posisi entry-level')}
    <div class="rounded-3xl border border-line bg-surface/60 p-6 sm:p-10" data-reveal>
      <p class="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Kirim email ke</p>
      <a href="mailto:${profile.email}" class="mt-3 block break-all font-display text-2xl font-semibold tracking-tight text-accent hover:underline sm:text-4xl">${profile.email}</a>
      <div class="mt-8 grid gap-3 sm:grid-cols-2">
        ${mini('Email', profile.email, profile.email)}
        ${mini('WhatsApp / HP', profile.phone, profile.phone)}
      </div>
      <div class="mt-6 flex flex-wrap items-center gap-3">
        <a href="${profile.cvFile}" class="btn btn-primary" data-magnetic>Unduh CV ${icons.download}</a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener" class="btn btn-ghost">${icons.linkedin} LinkedIn</a>
        <a href="${profile.github}" target="_blank" rel="noopener" class="btn btn-ghost">${icons.github} GitHub</a>
        <span class="ml-auto text-sm text-muted">${profile.city}</span>
      </div>
    </div>
    </div>
  </section>`;
}

export function initContact() {
  document.querySelectorAll('[data-copy]').forEach((b) => {
    b.addEventListener('click', async () => {
      const text = b.dataset.copy;
      try { await navigator.clipboard.writeText(text); }
      catch (_) {
        const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (__) {}
        t.remove();
      }
      const old = b.textContent; b.textContent = 'Tersalin';
      setTimeout(() => (b.textContent = old), 1500);
    });
  });
}
