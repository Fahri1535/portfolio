import { profile } from '../data/content.js';

export function footer() {
  return `
  <footer class="border-t border-line">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted">
      <p>&copy; ${new Date().getFullYear()} ${profile.name}</p>
      <a href="#top" class="hover:text-accent">Kembali ke atas &uarr;</a>
    </div>
  </footer>`;
}
