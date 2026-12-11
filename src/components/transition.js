// Pita transisi antar-bagian: satu baris teks besar (solid + outline bergantian) yang menyapu saat di-scroll.
// Warna dibalik dari tema aktif (gelap -> pita terang, terang -> pita gelap).
export function transitionBand(word, label, no) {
  const pair = `<span class="band-word">${word}</span><i class="band-dot"></i><span class="band-word band-word--outline">${word}</span><i class="band-dot"></i>`;
  return `
  <div class="band" data-band aria-hidden="true">
    <div class="band-inner" data-band-inner>
      <div class="band-bg" data-band-bg></div>
      <div class="band-meta"><span>${label}</span><span>${no}</span></div>
      <div class="band-row" data-band-row>${pair.repeat(4)}</div>
    </div>
  </div>`;
}
