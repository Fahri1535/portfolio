// Portal zoom: kata besar berupa huruf solid, kamera masuk ke huruf "T" sampai warnanya memenuhi layar,
// lalu halaman Proyek terbuka. Semua dikendalikan scroll (lihat animations/portalZoom.js).
export function portalZoom(word = 'Portfolio', label = 'Selanjutnya — Proyek', no = '01') {
  return `
  <section class="portal" data-portal aria-hidden="true">
    <div class="portal-stage" data-portal-stage>
      <svg class="portal-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" focusable="false">
        <g data-portal-wrap><text data-portal-text class="portal-text" x="800" y="560" text-anchor="middle">${word.toUpperCase()}</text></g>
      </svg>
      <div class="portal-flash" data-portal-flash></div>
      <div class="portal-meta" data-portal-meta><span>${label}</span><span>${no}</span></div>
      <div class="portal-hint" data-portal-hint><i></i><span>Scroll untuk masuk</span></div>
    </div>
  </section>`;
}

// Tirai transisi pindah halaman (5 bilah vertikal + nama tujuan)
export function curtain() {
  return `
  <div class="curtain" data-curtain aria-hidden="true">
    ${'<div class="curtain-col" data-curtain-col></div>'.repeat(5)}
    <div class="curtain-label"><div class="curtain-clip"><span data-curtain-text></span></div><small data-curtain-no></small></div>
  </div>`;
}
