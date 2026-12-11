// Hover di foto "Tentang": lingkaran lembut mengikuti kursor menampilkan versi Spiderman (foto-tentang-spiderman.png).
export function initPhotoReveal() {
  // Decode foto di waktu senggang supaya saat bagian Tentang masuk layar tidak ada kerja decode di main thread
  const warm = () => document.querySelectorAll('[data-reveal-photo] img').forEach((im) => im.decode && im.decode().catch(() => {}));
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 800));
  window.addEventListener('load', () => idle(warm, { timeout: 3000 }));
  document.querySelectorAll('[data-reveal-photo]').forEach((box) => {
    const layer = box.querySelector('[data-reveal-layer]');
    if (!layer) return;
    let x = 0, y = 0, tx = 0, ty = 0, r = 0, tr = 0, raf = 0;
    const maxR = () => Math.max(80, box.clientWidth * 0.5);

    const tick = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2; r += (tr - r) * 0.15;
      box.style.setProperty('--x', x.toFixed(1) + 'px');
      box.style.setProperty('--y', y.toFixed(1) + 'px');
      box.style.setProperty('--r', Math.max(0, r).toFixed(1) + 'px');
      raf = (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.3) ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => {
      if (box.dataset.off) return;
      const b = box.getBoundingClientRect();
      tx = e.clientX - b.left; ty = e.clientY - b.top;
      if (tr === 0) { x = tx; y = ty; }
      tr = maxR();
      kick();
    };
    box.addEventListener('pointerenter', move);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', () => { tr = 0; kick(); });
    box.addEventListener('pointercancel', () => { tr = 0; kick(); });
  });
}
