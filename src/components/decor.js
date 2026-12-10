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

// Latar "blueprint" untuk bagian Proyek: kisi gambar-teknik + jalur sirkuit dengan simpul aksen
// + penanda bidik. Semua gaya ada di style.css (.bp-*) supaya tidak bergantung pada kelas Tailwind.
const L = 'stroke:rgb(var(--accent) / .38);stroke-width:1.5';
const N = 'fill:rgb(var(--bg));stroke:rgb(var(--accent));stroke-width:2';
const D = 'fill:rgb(var(--accent));stroke:none';

const traceL = `<svg viewBox="0 0 520 900" fill="none" stroke-linejoin="round">
  <g style="${L}"><path d="M0 110H190L230 150V390L270 430H520"/><path d="M0 250H96L136 290V560L176 600H520"/><path d="M0 660H150L190 700V820H520"/></g>
  <path class="bp-flow" pathLength="100" d="M0 110H190L230 150V390L270 430H520" style="stroke:rgb(var(--accent));stroke-width:2.4"/>
  <g style="${N}"><circle cx="190" cy="110" r="6"/><circle cx="230" cy="390" r="6"/><circle cx="136" cy="560" r="6"/><circle cx="190" cy="820" r="6"/></g>
  <g style="${D}"><circle cx="2" cy="110" r="4"/><circle cx="2" cy="250" r="4"/><circle cx="2" cy="660" r="4"/></g>
</svg>`;

const traceR = `<svg viewBox="0 0 520 900" fill="none" stroke-linejoin="round">
  <g style="${L}"><path d="M0 190H210L250 230V470L290 510H520"/><path d="M0 330H120L160 370V700L200 740H520"/><path d="M0 80H260L300 120H520"/></g>
  <g style="${N}"><circle cx="210" cy="190" r="6"/><circle cx="250" cy="470" r="6"/><circle cx="160" cy="700" r="6"/></g>
  <g style="${D}"><circle cx="2" cy="190" r="4"/><circle cx="2" cy="330" r="4"/></g>
</svg>`;

const reticle = `<svg viewBox="0 0 320 320" fill="none">
  <g style="stroke:rgb(var(--accent) / .45);stroke-width:1.5"><circle cx="160" cy="160" r="150"/><circle cx="160" cy="160" r="100" stroke-dasharray="3 7"/><circle cx="160" cy="160" r="44"/></g>
  <path d="M160 0V120M160 200V320M0 160H120M200 160H320" style="stroke:rgb(var(--accent) / .7);stroke-width:1.5"/>
  <circle cx="160" cy="160" r="4" style="${D}"/>
</svg>`;

export const blueprintBg = () => `
  <div class="bp" aria-hidden="true">
    <div class="bp-grid"></div>
    <div class="bp-glow"></div>
    <div class="bp-trace bp-trace-l">${traceL}</div>
    <div class="bp-trace bp-trace-r">${traceR}</div>
    <div class="bp-reticle">${reticle}</div>
  </div>`;

// ---------- Skill: kisi heksagon (kepingan teknologi) ----------
export const hexBg = () => {
  const r = 34, w = Math.sqrt(3) * r, W = 1700, H = 1500;
  let d = '', fill = '', seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let row = 0; row * r * 1.5 < H + r; row++) {
    for (let col = 0; col * w < W + w; col++) {
      const cx = col * w + (row % 2 ? w / 2 : 0), cy = row * r * 1.5;
      const pts = [0, 1, 2, 3, 4, 5].map((i) => {
        const a = Math.PI / 6 + (i * Math.PI) / 3;
        return `${(cx + (r - 2) * Math.cos(a)).toFixed(1)} ${(cy + (r - 2) * Math.sin(a)).toFixed(1)}`;
      });
      const path = `M${pts.join('L')}Z`;
      d += path;
      const v = rnd();
      if (v < 0.07) fill += `<path d="${path}" style="fill:rgb(var(--accent) / ${(0.14 + rnd() * 0.16).toFixed(2)});stroke:rgb(var(--accent) / .7)"/>`;
    }
  }
  return `
  <div class="bp" aria-hidden="true">
    <div class="bp-fade-y"><div class="bp-hex"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none"><path d="${d}" style="stroke:rgb(var(--accent) / .22);stroke-width:1.2"/>${fill}</svg></div></div>
    <div class="bp-glow"></div>
  </div>`;
};

// ---------- Pendidikan: kertas catatan bergaris + jalur menuju lulus ----------
export const notebookBg = () => `
  <div class="bp" aria-hidden="true">
    <div class="bp-fade-y"><div class="bp-ruled"></div><div class="bp-margin"></div></div>
    <div class="bp-path"><svg viewBox="0 0 900 640" fill="none" stroke-linecap="round">
      <path d="M-10 600C160 590 250 480 380 440S640 380 740 250 860 90 910 60" style="stroke:rgb(var(--accent) / .55);stroke-width:2;stroke-dasharray:2 9"/>
      <g style="fill:rgb(var(--bg));stroke:rgb(var(--accent));stroke-width:2"><circle cx="190" cy="568" r="7"/><circle cx="380" cy="440" r="7"/><circle cx="640" cy="372" r="7"/><circle cx="780" cy="190" r="7"/></g>
      <g style="stroke:rgb(var(--accent) / .75);stroke-width:2;stroke-linejoin:round">
        <path d="M740 40 842 78 740 116 638 78Z"/><path d="M682 100V142C682 162 798 162 798 142V100"/><path d="M842 78V132"/>
      </g>
      <circle cx="842" cy="138" r="5" style="fill:rgb(var(--accent));stroke:none"/>
    </svg></div>
    <div class="bp-glow"></div>
  </div>`;

// ---------- Kontak: gelombang sinyal + pesawat kertas ----------
export const signalBg = () => {
  const rings = [90, 170, 250, 330, 410, 490].map((r, i) => `<circle cx="1180" cy="400" r="${r}" style="stroke:rgb(var(--accent) / ${(0.42 - i * 0.05).toFixed(2)})"/>`).join('');
  return `
  <div class="bp" aria-hidden="true">
    <div class="bp-signal"><svg viewBox="0 0 1500 800" fill="none" stroke-width="1.5">
      ${rings}
      <circle class="bp-ping" cx="1180" cy="400" r="90" style="stroke:rgb(var(--accent));stroke-width:2"/>
      <circle cx="1180" cy="400" r="6" style="fill:rgb(var(--accent));stroke:none"/>
      <path d="M-20 700C200 720 380 560 560 590S880 700 1040 520 1120 420 1160 402" style="stroke:rgb(var(--accent) / .6);stroke-width:2;stroke-dasharray:3 10"/>
      <g style="stroke:rgb(var(--accent));stroke-width:2;stroke-linejoin:round;fill:rgb(var(--bg))" transform="translate(560 590) rotate(-18)">
        <path d="M-26 -14 30 0 -26 14 -16 0Z"/><path d="M-16 0 30 0" />
      </g>
    </svg></div>
    <div class="bp-glow" style="left:78%;top:50%"></div>
  </div>`;
};
