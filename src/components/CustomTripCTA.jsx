import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const CustomTripCTA = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-panel',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.cta-panel',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-white cta-section-bottom" id="plan" ref={sectionRef}>
      <div className="site-container">
        <div className="cta-panel">
          <div>
            <span className="eyebrow">Not sure which trek is right for you?</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              Not Sure Which Trek
              <br />
              <em>Is Right for You?</em>
            </h2>
          </div>
          <div>
            <p>
              Tell us your travel dates, experience, fitness level and interests. Our
              team can help you identify suitable routes and build a practical
              itinerary.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">
                Talk to a trek expert <ArrowUpRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Request an itinerary
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomTripCTA;