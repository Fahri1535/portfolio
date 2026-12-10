import { profile } from '../data/content.js';
import { sectionHead, icons } from './ui.js';

const ic = {
  mail: '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.400.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700.1.2 1.800 2.800 4.400 3.900 1.600.7 2.300.8 3.100.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200l-.5-.3z"/></svg>',
  send: '<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/></svg>',
};

const waNumber = () => profile.phone.replace(/\D/g, '').replace(/^0/, '62');

const link = (icon, title, sub, href, copy) => `
  <div data-spot class="spot relative flex items-center gap-4 rounded-2xl border border-line bg-bg/50 px-4 py-3">
    <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">${icon}</span>
    <a href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="min-w-0 flex-1 after:absolute after:inset-0"><span class="block font-medium">${title}</span><span class="block truncate text-sm text-muted">${sub}</span></a>
    ${copy ? `<button type="button" data-copy="${copy}" class="relative z-10 shrink-0 rounded-full border border-line px-3 py-1 text-xs text-muted hover:border-accent hover:text-accent">Salin</button>` : `<span class="text-muted">${icons.arrow}</span>`}
  </div>`;

const field = 'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none';

export function contact() {
  return `
  <section id="kontak" class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Kontak', 'Terbuka untuk magang dan posisi entry-level')}
    <div class="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      <form data-contact-form class="rounded-3xl border border-line bg-surface/60 p-6 sm:p-8" data-reveal novalidate>
        <h3 class="font-display text-2xl font-semibold tracking-tight">Kirim pesan</h3>
        <p class="mt-1 text-sm text-muted">Tulis pesannya di sini, lalu pilih mau dikirim lewat WhatsApp atau email.</p>
        <div class="mt-6 flex flex-col gap-4">
          <label class="flex flex-col gap-2 text-sm"><span>Nama</span><input name="nama" required autocomplete="name" placeholder="Nama kamu" class="${field}" /></label>
          <label class="flex flex-col gap-2 text-sm"><span>Pesan</span><textarea name="pesan" required rows="5" placeholder="Halo Fahri, saya ingin mengajak..." class="${field} resize-none"></textarea></label>
          <p data-form-error class="hidden text-sm text-red-500">Isi nama dan pesan dulu, ya.</p>
          <div class="flex flex-wrap gap-3">
            <button type="submit" value="wa" class="btn btn-primary">${ic.send} Kirim lewat WhatsApp</button>
            <button type="submit" value="mail" class="btn btn-ghost">${ic.mail} Kirim lewat email</button>
          </div>
        </div>
      </form>
      <div class="flex flex-col gap-6" data-reveal>
        <div class="rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
          <h3 class="font-display text-2xl font-semibold tracking-tight">Temukan saya</h3>
          <div class="mt-5 flex flex-col gap-3">
            ${link(icons.linkedin, 'LinkedIn', 'Mohamad Fahri Akbar', profile.linkedin)}
            ${link(icons.github, 'GitHub', profile.github.replace('https://', ''), profile.github)}
            ${link(ic.mail, 'Email', profile.email, `mailto:${profile.email}`, profile.email)}
            ${link(ic.wa, 'WhatsApp', profile.phone, `https://wa.me/${waNumber()}`, profile.phone)}
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-accent/10 p-6">
          <div><p class="font-medium">Curriculum vitae</p><p class="text-sm text-muted">${profile.city}</p></div>
          <a href="${profile.cvFile}" class="btn btn-primary" data-magnetic>Unduh CV ${icons.download}</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function initContact() {
  const form = document.querySelector('[data-contact-form]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = form.nama.value.trim(), pesan = form.pesan.value.trim();
    const err = form.querySelector('[data-form-error]');
    err.classList.toggle('hidden', !!(nama && pesan));
    if (!nama || !pesan) { (nama ? form.pesan : form.nama).focus(); return; }
    const text = `Halo, saya ${nama}.\n\n${pesan}`;
    const url = e.submitter?.value === 'mail'
      ? `mailto:${profile.email}?subject=${encodeURIComponent('Pesan dari portfolio - ' + nama)}&body=${encodeURIComponent(text)}`
      : `https://wa.me/${waNumber()}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  });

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
