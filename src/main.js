import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { navbar, initNavbar } from './components/navbar.js';
import { hero } from './components/hero.js';
import { about } from './components/about.js';
import { projectsSection, initProjects } from './components/projects.js';
import { marquee } from './components/marquee.js';
import { skillsSection } from './components/skills.js';
import { initTimeline } from './components/education.js';
import { contact, initContact } from './components/contact.js';
import { certificatesSection, initCertificates } from './components/sertifikat.js';
import { footer } from './components/footer.js';
import { transitionBand } from './components/transition.js';
import { portalZoom, curtain } from './components/portal.js';

import { initTheme } from './animations/theme.js';
import { initSmoothScroll } from './animations/smoothScroll.js';
import { initHeroIntro } from './animations/heroIntro.js';
import { initScrollReveal } from './animations/scrollReveal.js';
import { initCardHover } from './animations/cardHover.js';
import { initCursor } from './animations/cursor.js';
import { initPhotoReveal } from './animations/photoReveal.js';
import { initSectionTransitions } from './animations/sectionTransition.js';
import { initPortalZoom } from './animations/portalZoom.js';
import { initPageTransition } from './animations/pageTransition.js';

// Setiap refresh / buka ulang selalu mulai dari atas (gerbang "klik untuk masuk"), bukan di posisi scroll terakhir
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
window.scrollTo(0, 0);
window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true }); // toolbar browser HP naik-turun tidak memicu refresh di tengah animasi

document.getElementById('app').innerHTML =
  navbar() + `<main>${hero()}${marquee()}${about()}${portalZoom('Portfolio', 'Selanjutnya — Proyek', '01')}${projectsSection()}${transitionBand('Skill', 'Selanjutnya — Teknologi', '02')}${skillsSection()}${transitionBand('Sertifikat', 'Selanjutnya — Sertifikat', '03')}${certificatesSection()}${transitionBand('Kontak', 'Selanjutnya — Hubungi saya', '04')}${contact()}</main>` + footer() + curtain();

initTheme();
initNavbar();
initContact();
initProjects();
initCertificates();

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  document.querySelector('[data-gate]')?.remove();
} else {
  const lenis = initSmoothScroll();
  initHeroIntro(lenis);
  initPortalZoom();
  initScrollReveal();
  initSectionTransitions();
  initPageTransition(lenis);
  if (window.matchMedia('(hover: hover)').matches) { initCardHover(); initCursor(); }
}
initTimeline(reduce);
initPhotoReveal();
