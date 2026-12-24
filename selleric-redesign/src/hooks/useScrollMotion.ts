import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animaciones declarativas dentro de `scope`:
 *  data-lines    líneas de titular que suben desde su máscara
 *  data-rise     bloque que aparece al entrar en pantalla
 *  data-mask     imagen revelada con máscara
 *  data-parallax="n"  desplazamiento sutil (porcentaje) ligado al scroll
 * No usar `once: true`: ScrollTrigger falla al destruir disparadores durante un
 * refresh si la página se monta ya desplazada (p. ej. al volver atrás).
 * Con prefers-reduced-motion no se crea nada y todo queda visible.
 */
export function useScrollMotion(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(el);
      q('[data-lines]').forEach((block) => {
        gsap.from(block.querySelectorAll('.line > span'), {
          yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09,
          scrollTrigger: { trigger: block, start: 'top 90%' },
        });
      });
      q('[data-rise]').forEach((node) => {
        gsap.from(node, {
          y: 28, autoAlpha: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all',
          scrollTrigger: { trigger: node, start: 'top 92%' },
        });
      });
      q('[data-mask]').forEach((node) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: node, start: 'top 88%' } });
        tl.fromTo(node, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'expo.inOut', clearProps: 'clipPath' });
        const inner = node.querySelector('.photo__media');
        if (inner) tl.from(inner, { scale: 1.18, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, 0.15);
      });
      q('[data-parallax]').forEach((node) => {
        const amount = Number(node.getAttribute('data-parallax'));
        gsap.fromTo(node, { yPercent: -amount / 2 }, {
          yPercent: amount / 2, ease: 'none',
          scrollTrigger: { trigger: node.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      });
    }, el);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => mm.revert();
  }, [scope]);
}
