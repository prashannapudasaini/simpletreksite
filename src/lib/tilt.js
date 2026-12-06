import { useEffect } from 'react';
import { gsap, canHover, prefersReducedMotion } from './gsapConfig';

/**
 * 3D card tilt for every `selector` match inside `ref`.
 * Uses quickTo (no per-frame allocations) and a CSS variable driven glare.
 */
export function useTilt(ref, selector, { max = 7, deps = [] } = {}) {
  useEffect(() => {
    const scope = ref.current;
    if (!scope || !canHover() || prefersReducedMotion()) return undefined;
    const cards = Array.from(scope.querySelectorAll(selector));
    const cleanups = cards.map((card) => {
      gsap.set(card, { transformPerspective: 900 });
      const rx = gsap.quickTo(card, 'rotateX', { duration: 0.5, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotateY', { duration: 0.5, ease: 'power3.out' });
      let rect = null;
      const enter = () => {
        rect = card.getBoundingClientRect();
      };
      const move = (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        ry((px - 0.5) * max * 2);
        rx((0.5 - py) * max * 2);
        card.style.setProperty('--gx', `${px * 100}%`);
        card.style.setProperty('--gy', `${py * 100}%`);
      };
      const leave = () => {
        rect = null;
        rx(0);
        ry(0);
      };
      card.addEventListener('pointerenter', enter);
      card.addEventListener('pointermove', move, { passive: true });
      card.addEventListener('pointerleave', leave);
      return () => {
        card.removeEventListener('pointerenter', enter);
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
        gsap.set(card, { clearProps: 'transform' });
      };
    });
    return () => cleanups.forEach((fn) => fn());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
