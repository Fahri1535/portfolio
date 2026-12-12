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

// Nomor 08xx -> format internasional 628xx untuk wa.me, dengan pesan awal yang sudah terisi
const waNumber = '62' + profile.phone.replace(/\D/g, '').replace(/^0/, '');
const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Fahri, saya melihat portofolio kamu dan ingin berdiskusi.')}`;
const waIcon = '<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.100.5 4.100 1.600 5.900L0 24l6.400-1.700a11.900 11.900 0 0 0 5.600 1.400c6.600 0 11.900-5.300 11.900-11.900 0-3.200-1.200-6.200-3.400-8.300zM12 21.700c-1.800 0-3.600-.5-5.100-1.400l-.4-.2-3.800 1 1-3.700-.2-.4a9.800 9.800 0 0 1-1.500-5.200C2.100 6.500 6.500 2.100 12 2.100c2.600 0 5.100 1 6.900 2.900a9.700 9.700 0 0 1 2.900 6.900c0 5.400-4.400 9.800-9.800 9.800zm5.400-7.300c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.100l-.9 1.100c-.2.200-.3.200-.6.100-1.700-.8-2.800-1.500-3.900-3.400-.3-.5.300-.5.800-1.500.1-.2 0-.4 0-.5l-.9-2.100c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.600.7.600-.1 1.800-.7 2-1.400.3-.7.300-1.300.2-1.400-.1-.2-.3-.3-.6-.4z"/></svg>';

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
        <a href="${waLink}" target="_blank" rel="noopener" class="btn bg-[#25D366] text-white hover:bg-[#1ebe5b]" data-magnetic>${waIcon} Chat via WhatsApp</a>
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
