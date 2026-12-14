import { profile, projects } from '../data/content.js';
import { icons } from './ui.js';

// Hero layar penuh: foto sebagai pemandangan, nama berada DI BELAKANG orangnya (lapisan: foto -> nama -> siluet orang -> fade ke background halaman).
// Dua gambar harus dari foto yang sama dan ukuran sama supaya siluetnya pas menimpa foto:
//   public/images/hero-bg.jpg   (foto penuh)
//   public/images/hero-orang.webp (siluet orang, latar transparan)
const POS = '51.6% 45%'; // titik fokus gambar (x, y)


// Intro "klik untuk masuk": jendela terminal yang mengetik sendiri di atas dua panel gelap berisi potongan kode.
const tline = (txt, delay, dur, cls = '') =>
  `<span class="tt ${cls}" style="--n:${txt.length};--d:${dur}s;--delay:${delay}s">${txt}</span>`;
const PROMPT = '<span class="mr-2 shrink-0"><span class="text-emerald-400">fahri@portfolio</span><span class="text-white/50">:</span><span class="text-sky-400">~</span><span class="text-white/50">$</span></span>';
const cmd = (txt, delay, dur) => `<div class="flex"><span class="tfade shrink-0" style="--delay:${Math.max(delay - 0.15, 0)}s">${PROMPT}</span>${tline(txt, delay, dur)}</div>`;
const out = (html, delay, cls = '') => `<div class="tfade ${cls}" style="--delay:${delay}s">${html}</div>`;
const ok = (txt, delay) => out(`<span class="text-emerald-400">[ ok ]</span> <span class="text-white/70">${txt}</span>`, delay);

const JAVA = `public class QueueActivity extends AppCompatActivity {
  private FirebaseFirestore db;

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    setContentView(R.layout.activity_queue);
    db = FirebaseFirestore.getInstance();
    loadQueue();
  }

  private void loadQueue() {
    db.collection("antrian")
      .orderBy("nomor")
      .addSnapshotListener((s, e) -> {
        if (e != null) return;
        adapter.submit(s.toObjects(Antrian.class));
      });
  }
}
`;
const PHP = `Route::get('/absensi', function () {
    $qr = QrCode::size(240)->generate($token);
    return view('absensi.scan', compact('qr'));
});

class AbsensiController extends Controller
{
    public function store(Request $r)
    {
        $data = $r->validate(['nim' => 'required']);
        Absensi::create($data + ['waktu' => now()]);
        return response()->json(['ok' => true]);
    }
}
`;
const codeCol = (src, align) => `<div class="gate-code" style="text-align:${align}">${`<pre>${src}</pre>`.repeat(6)}</div>`;
const hud = 'absolute font-mono text-[10px] uppercase tracking-[0.22em] text-white/60';

export function hero() {
  const demos = projects.filter((x) => x.demo);
  const base = import.meta.env.BASE_URL;
  const social = (href, label, icon) =>
    `<a href="${href}" target="_blank" rel="noopener" class="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/90 text-muted transition-colors hover:border-accent hover:text-accent" aria-label="${label}">${icon}</a>`;
  const [first, ...rest] = profile.name.split(' ');
  const half = rest.length > 1 ? Math.ceil(rest.length / 2) : rest.length;
  const left = rest.slice(0, half).join(' ');
  const right = rest.slice(half).join(' ');

  return `
  <section id="top" class="relative h-[100svh] min-h-[620px] overflow-hidden">
    <!-- 1. Foto latar -->
    <div data-scene class="hero-layer absolute inset-0">
      <img data-hero-photo src="${base}images/hero-bg.jpg" alt="" class="absolute inset-0 h-full w-full object-cover" style="object-position:${POS}" fetchpriority="high" />
    </div>
    <div class="hero-sky pointer-events-none absolute inset-0"></div>

    <!-- 2. Nama (di belakang orang) -->
    <div data-title class="hero-layer pointer-events-none absolute inset-x-0 top-[33%] -translate-y-1/2 pl-[calc(1.25rem+5vw)] pr-5 text-center">
      <p data-hero class="mb-3 font-mono text-[11px] uppercase tracking-[0.34em] text-white/80 sm:text-sm">${profile.role}</p>
      <h1 class="hero-title font-display font-semibold uppercase leading-[0.92] tracking-tight text-white" style="font-size:clamp(2rem,8.4vw,7.8rem)">
        <span class="block overflow-hidden pb-[0.06em]"><span class="block" data-line>${first}</span></span>
        <!-- Nama belakang dipisah kiri/kanan, celah di tengah untuk badan orang supaya tidak ada huruf yang tertutup -->
        <span class="block overflow-hidden pb-[0.06em]"><span class="flex items-baseline justify-center gap-[22vw] sm:gap-[27vw]" data-line><span>${left}</span>${right ? `<span>${right}</span>` : ''}</span></span>
      </h1>
    </div>

    <!-- 3. Siluet orang (menimpa nama) -->
    <div data-scene class="hero-layer pointer-events-none absolute inset-0">
      <img data-hero-photo src="${base}images/hero-orang.webp" alt="Foto ${profile.name}" class="absolute inset-0 h-full w-full object-cover" style="object-position:${POS}" />
    </div>

    <!-- 4. Lebur ke background halaman -->
    <div class="hero-fade pointer-events-none absolute inset-0"></div>

    <!-- 4b. Gerbang intro: terminal mengetik, klik untuk membuka -->
    <button type="button" data-gate class="absolute inset-0 z-20 cursor-pointer overflow-hidden" aria-label="Klik untuk masuk ke portofolio">
      <div data-gate-vignette class="absolute inset-0" style="background:repeating-linear-gradient(0deg, rgb(255 255 255 / .025) 0 1px, transparent 1px 3px)"></div>
      <div data-gate-left class="gate-panel absolute inset-y-0 left-0 w-1/2 overflow-hidden" style="border-right:1px solid rgb(var(--accent) / .6);box-shadow:1px 0 24px rgb(var(--accent) / .35)">
        <div class="gate-codewrap" style="-webkit-mask-image:linear-gradient(to right,#000 10%,transparent 95%);mask-image:linear-gradient(to right,#000 10%,transparent 95%)">${codeCol(JAVA, 'left')}</div>
        <span class="${hud} left-5 top-5 sm:left-8 sm:top-7">portfolio.sys &middot; v1.0</span>
        <span class="${hud} bottom-5 left-5 sm:bottom-7 sm:left-8">${profile.city}</span>
      </div>
      <div data-gate-right class="gate-panel absolute inset-y-0 right-0 w-1/2 overflow-hidden" style="border-left:1px solid rgb(var(--accent) / .6);box-shadow:-1px 0 24px rgb(var(--accent) / .35)">
        <div class="gate-codewrap" style="-webkit-mask-image:linear-gradient(to left,#000 10%,transparent 95%);mask-image:linear-gradient(to left,#000 10%,transparent 95%)">${codeCol(PHP, 'right')}</div>
        <span class="${hud} right-5 top-5 inline-flex items-center gap-2 sm:right-8 sm:top-7"><i class="gate-live"></i>online</span>
        <span class="${hud} bottom-5 right-5 sm:bottom-7 sm:right-8">klik untuk masuk</span>
      </div>
      <div data-gate-hint class="absolute inset-0 flex items-center justify-center px-4" style="background:radial-gradient(ellipse 55% 45% at 50% 50%, rgb(var(--accent) / .2), transparent 70%)">
        <div class="gate-win w-full max-w-xl overflow-hidden rounded-xl border border-white/15 text-left" style="background:rgb(6 10 15 / .88);box-shadow:0 0 0 1px rgb(var(--accent) / .25), 0 30px 80px -20px rgb(0 0 0 / .8), 0 0 70px -15px rgb(var(--accent) / .55)">
          <div class="flex items-center gap-1.5 border-b border-white/10 bg-white/[.04] px-4 py-2.5">
            <span class="h-3 w-3 rounded-full bg-red-400/90"></span><span class="h-3 w-3 rounded-full bg-yellow-400/90"></span><span class="h-3 w-3 rounded-full bg-emerald-400/90"></span>
            <span class="mx-auto font-mono text-[11px] text-white/45">fahri@portfolio: ~</span>
            <span class="w-12"></span>
          </div>
          <div class="min-h-[15.5rem] space-y-1.5 px-5 py-5 font-mono text-[13px] leading-relaxed text-white/90 sm:text-[15px]">
            ${cmd('whoami', 0.4, 0.5)}
            ${out(profile.name, 1.0, 'text-white')}
            ${cmd('./portfolio --start', 1.5, 1.0)}
            ${ok('memuat proyek', 2.7)}
            ${ok('memuat skill &amp; sertifikat', 2.95)}
            ${ok('menyiapkan tampilan', 3.2)}
            <div class="tfade flex items-center gap-3 pt-1" style="--delay:3.3s"><span class="gate-bar" style="--d:1s;--delay:3.3s"><i></i></span><span class="text-xs text-white/50">100%</span></div>
            <div class="flex pt-2">${tline('› klik untuk masuk', 4.4, 0.8, 'tt--last text-accent')}</div>
          </div>
        </div>
      </div>
    </button>

    <!-- Demo web live -->
    <div data-hero class="absolute right-5 top-24 z-20 hidden w-56 rounded-xl border border-line bg-surface/90 p-3 shadow-xl shadow-black/25 backdrop-blur lg:block">
      <p class="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Demo web live</p>
      <div class="mt-2 flex flex-col gap-1.5">
        ${demos.map((d) => `<a href="${d.demo}" target="_blank" rel="noopener" class="group flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"><span>${d.title}</span><span class="text-muted transition-colors group-hover:text-accent">${icons.arrow}</span></a>`).join('')}
      </div>
    </div>

    <!-- 5. Info bawah -->
    <div class="absolute inset-x-0 bottom-0">
      <div class="relative mx-auto max-w-5xl px-5 pb-8 text-center sm:pb-10">
        <div data-ticket class="absolute bottom-10 left-5 hidden w-40 rounded-xl border border-line bg-surface shadow-xl shadow-black/25 lg:block">
          <div class="px-3 pb-1.5 pt-2 text-left">
            <p class="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">Nomor antrian</p>
            <p class="font-mono text-2xl font-medium leading-tight text-accent">A-001</p>
          </div>
          <div class="border-t border-dashed border-line px-3 py-1 text-left">
            <p class="font-mono text-[9px] text-muted">Sedang dilayani: portofolio</p>
          </div>
        </div>

        <div data-hero class="flex flex-wrap items-center justify-center gap-3">
          <a href="#proyek" class="btn btn-primary" data-magnetic>Lihat proyek ${icons.arrow}</a>
          <a href="${profile.cvFile}" class="btn btn-ghost hidden bg-surface/90 sm:inline-flex" data-magnetic>Unduh CV ${icons.download}</a>
          ${social(profile.github, 'GitHub', icons.github)}
          ${social(profile.linkedin, 'LinkedIn', icons.linkedin)}
        </div>
        <p data-hero class="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-fg/75 sm:text-base lg:max-w-md">${profile.tagline}</p>
        <div data-hero class="mt-4 flex flex-wrap justify-center gap-2 lg:hidden">
          ${demos.map((d) => `<a href="${d.demo}" target="_blank" rel="noopener" class="hero-pill inline-flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Demo ${d.title} ${icons.arrow}</a>`).join('')}
        </div>

        <div data-hero class="mt-5 flex flex-wrap justify-center gap-2 lg:absolute lg:bottom-10 lg:right-5 lg:mt-0 lg:flex-col lg:items-end">
          <span class="hero-pill">${profile.city}</span>
          <span class="hero-pill">Universitas Pamulang &middot; Sem. 7</span>
          <span class="hero-pill inline-flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Mencari magang / entry-level</span>
        </div>
      </div>
    </div>
  </section>`;
}
