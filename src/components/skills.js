import { skills, levels } from '../data/content.js';
import { sectionHead } from './ui.js';
import { wavesBg } from './decor.js';

const dots = (lv) => {
  const n = levels.indexOf(lv) + 1;
  return `<span class="flex gap-0.5" aria-hidden="true">${levels.map((_, i) => `<span class="h-1.5 w-1.5 rounded-full ${i < n ? 'bg-accent' : 'bg-line'}"></span>`).join('')}</span>`;
};

export function skillsSection() {
  const span = ['md:col-span-3 lg:col-span-2','md:col-span-3 lg:col-span-2','md:col-span-3 lg:col-span-2','md:col-span-3 lg:col-span-3','md:col-span-6 lg:col-span-3'];
  const groups = skills.map((g, n) => `
    <div data-spot class="spot ${span[n] || ''} rounded-2xl border border-line bg-surface p-6">
      <h3 class="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">${g.group}</h3>
      <ul class="flex flex-col gap-3">
        ${g.items.map((i) => `<li class="flex items-center justify-between gap-3 text-sm"><span>${i.name}</span><span class="flex items-center gap-2 text-xs text-muted" title="${i.level}">${dots(i.level)}<span class="hidden sm:inline">${i.level}</span></span></li>`).join('')}
      </ul>
    </div>`).join('');
  return `
  <section id="skill" class="relative isolate overflow-hidden">
    ${wavesBg()}
    <div class="mx-auto max-w-6xl px-5 py-14 sm:py-16">
    ${sectionHead('Skill', 'Teknologi yang saya pakai')}
    <div class="grid gap-5 md:grid-cols-6" data-stagger>${groups}</div>
    <p class="mt-5 font-mono text-xs text-muted" data-reveal>Level: ${levels.join(' / ')}</p>
    </div>
  </section>`;
}
