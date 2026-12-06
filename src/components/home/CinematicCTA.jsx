import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const CinematicCTA = () => {
  const ref = useRef(null);

  useMotion(ref, (scope) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope.querySelector('.ccta-frame'),
          start: 'top 82%',
          end: 'top 30%',
          scrub: 0.5,
        },
      });
      tl.fromTo(scope.querySelector('.ccta-curtain-l'), { xPercent: 0 }, { xPercent: -100, ease: 'none' }, 0)
        .fromTo(scope.querySelector('.ccta-curtain-r'), { xPercent: 0 }, { xPercent: 100, ease: 'none' }, 0)
        .fromTo(scope.querySelector('.ccta-bg'), { scale: 1.14 }, { scale: 1, ease: 'none' }, 0);
    });
    return () => mm.revert();
  });

  return (
    <section className="ccta" ref={ref} id="plan" aria-labelledby="ccta-title">
      <div className="site-container">
        <div className="ccta-frame">
          <img
            className="ccta-bg"
            src="/images/home/namche.jpg"
            alt="Namche Bazaar mountain village nestled beneath Himalayan peaks"
            loading="lazy"
            decoding="async"
          />
          <div className="ccta-shade" aria-hidden="true" />
          <div className="ccta-curtain ccta-curtain-l" aria-hidden="true" />
          <div className="ccta-curtain ccta-curtain-r" aria-hidden="true" />

          <div className="ccta-content">
            <span className="eyebrow">Plan your Himalayan journey</span>
            <h2 id="ccta-title" className="ccta-title" data-split="lines">
              Not Sure Which Trek <em>Is Right for You?</em>
            </h2>
            <p className="ccta-copy" data-blur>
              Share your travel window, walking experience, and pace. Our Kathmandu
              route planners will recommend suitable trails and prepare a clear,
              obligation-free itinerary.
            </p>
            <div className="ccta-actions">
              <Link to="/contact" className="btn btn-primary" data-magnetic="0.25">
                Talk to a trek expert <ArrowUpRight size={15} />
              </Link>
              <Link to="/treks" className="btn btn-outline" data-magnetic="0.25">
                Browse all treks
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicCTA;
