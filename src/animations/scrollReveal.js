import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initScrollReveal() {
  gsap.utils.toArray('[data-reveal]').filter((el) => !el.closest('[data-portal-next]')).forEach((el) => {
    gsap.from(el, { y: 32, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  gsap.utils.toArray('[data-stagger]').filter((el) => !el.closest('[data-portal-next]')).forEach((group) => {
    gsap.from(group.children, { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 85%', once: true } });
  });
  gsap.utils.toArray('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.fromTo(o, { v: 0 }, { v: end, duration: 1.2, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)) }),
    });
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
