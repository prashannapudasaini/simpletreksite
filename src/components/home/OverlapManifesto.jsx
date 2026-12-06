import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';
import Manifesto from './Manifesto';
import PeaksMarquee from './PeaksMarquee';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Keeps Manifesto + PeaksMarquee sticky at the viewport bottom via native
 * compositor `position: sticky` (no GSAP pin reparenting) and gently scales
 * them back as SignatureTreks rises over them.
 * Uses gsap.context directly instead of useMotion so initReveals is never
 * run a second time over Manifesto's children.
 */
const OverlapManifesto = () => {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const scope = ref.current;
    if (!scope || prefersReducedMotion()) return undefined;

    const inner = scope.querySelector('.overlap-under-inner');
    const nextSection = scope.nextElementSibling;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const updateTop = () => {
        scope.style.top = `${Math.min(0, window.innerHeight - scope.offsetHeight)}px`;
      };

      updateTop();
      window.addEventListener('resize', updateTop, { passive: true });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateTop) : null;
      ro?.observe(scope);

      const ctx = gsap.context(() => {
        if (!nextSection || !inner) return;
        gsap.to(inner, {
          scale: 0.96,
          yPercent: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: nextSection,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        });
      }, scope);

      return () => {
        window.removeEventListener('resize', updateTop);
        ro?.disconnect();
        scope.style.removeProperty('top');
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="overlap-under" ref={ref}>
      <div className="overlap-under-inner">
        <Manifesto />
        <PeaksMarquee />
      </div>
    </div>
  );
};

export default OverlapManifesto;
