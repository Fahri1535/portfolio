// Latar garis dekoratif (sepasang dengan kontur di bagian Tentang): warna mengikuti tema lewat bg-line,
// memudar di atas & bawah. Dua variasi saja: gelombang (Skill) dan lingkaran kontur (Kontak).
const mask = (v) => `-webkit-mask:${v};mask:${v}`;
const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const fade = 'linear-gradient(to bottom,transparent,#000 22%,#000 78%,transparent)';

const wavesSvg = () => {
  const p = [];
  for (let k = 0; k < 13; k++) {
    const y = 30 + k * 42, a = 26 + Math.sin(k * 0.8) * 16, s = (k % 2 ? 1 : -1);
    p.push(`<path d="M-20 ${y} C 220 ${y + s * a}, 420 ${y - s * a}, 640 ${y} S 1040 ${y + s * a}, 1220 ${y - s * a * 0.4}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none" stroke="#000" stroke-width="1.3">${p.join('')}</svg>`;
};

const ringsSvg = () => {
  const e = [];
  for (let k = 0; k < 13; k++) {
    e.push(`<ellipse cx="1020" cy="470" rx="${60 + k * 58}" ry="${38 + k * 40}" transform="rotate(${-14 + k * 2.4} 1020 470)"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="#000" stroke-width="1.3">${e.join('')}</svg>`;
};

const layer = (svg, size, pos = 'center', flip = false) => `
  <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true" style="${mask(fade)}${flip ? ';transform:scaleX(-1)' : ''}">
    <div class="absolute inset-0 bg-line" style="${mask(`${uri(svg)} ${pos}/${size} no-repeat`)}"></div>
  </div>`;

const arcsSvg = () => {
  const e = [];
  for (let k = 0; k < 12; k++) e.push(`<ellipse cx="0" cy="40" rx="${90 + k * 70}" ry="${70 + k * 52}" transform="rotate(${8 + k * 1.6} 0 40)"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="xMinYMin slice" fill="none" stroke="#000" stroke-width="1.3">${e.join('')}</svg>`;
};

export const wavesBg = () => layer(wavesSvg(), '100% 100%');
export const ringsBg = () => layer(ringsSvg(), 'cover');
export const arcsBg = () => layer(arcsSvg(), 'cover', 'left top');
export const arcsRightBg = () => layer(arcsSvg(), 'cover', 'left top', true);
