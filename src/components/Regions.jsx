import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { regions } from '../data/regions';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const Regions = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.region-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.region-grid',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // Subtle GPU-only vertical parallax depth on secondary region cards (desktop only)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        gsap.to('.region-card-offset', {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.region-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-paper" id="destinations" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Destinations</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              Explore by
              <br />
              <em>region.</em>
            </h2>
          </div>
          <p className="section-intro">
            Five distinct Himalayan regions, each with a different landscape, culture,
            season, and level of challenge.
          </p>
        </div>

        <div className="region-grid">
          {regions.slice(0, 3).map((region, idx) => (
            <Link
              to={`/destinations#${region.id}`}
              className={`region-card ${idx > 0 ? 'region-card-offset' : ''}`}
              key={region.title}
            >
              <img
                src={region.image}
                alt={`${region.title} trekking landscape`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="region-card-content">
                <span className="count">0{idx + 1} · Explore region</span>
                <h3>{region.title}</h3>
                <p>{region.description}</p>
                <span className="text-link region-card-link">
                  Read destination guide <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="region-sub-strip">
          {regions.slice(3).map((region, idx) => (
            <Link
              to={`/destinations#${region.id}`}
              className="region-mini-card"
              key={region.id}
            >
              <img
                src={region.image}
                alt={`${region.title} landscape`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="region-mini-body">
                <span className="count" style={{ marginBottom: '.3rem' }}>
                  0{idx + 4} · Restricted Trail
                </span>
                <h3>{region.title}</h3>
                <p>{region.description}</p>
              </div>
              <ArrowUpRight size={18} className="region-mini-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div style={{ marginTop: '1.35rem', textAlign: 'center' }}>
          <Link to="/destinations" className="text-link">
            See all five regions <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Regions;