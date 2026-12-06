import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from './shared/TrekCard';
import { treks } from '../data/treks';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapConfig';

const regions = ['All', 'Everest', 'Annapurna', 'Manaslu', 'Langtang', 'Mustang'];

const PopularTreks = () => {
  const [activeRegion, setActiveRegion] = useState('All');
  const sectionRef = useRef(null);

  const visibleTreks =
    activeRegion === 'All'
      ? treks.slice(0, 6)
      : treks.filter((t) => t.region.includes(activeRegion));

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.trek-card', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, stagger: 0.07, ease: 'power3.out' }
          ),
      });
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [activeRegion]);

  return (
    <section className="section section-white" id="treks" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Popular journeys for 2026</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              Choose the Adventure
              <br />
              <em>That Fits You.</em>
            </h2>
          </div>
          <Link to="/treks" className="text-link">
            Explore all trips <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="popular-controls">
          <p className="section-intro">
            Explore classic treks, private journeys, luxury stays, short walks, and high
            mountain challenges. Each route includes a practical pace and local support.
          </p>
          <div className="home-filter-tabs" role="tablist" aria-label="Filter popular treks by region">
            {regions.map((reg) => (
              <button
                key={reg}
                type="button"
                role="tab"
                aria-selected={activeRegion === reg}
                className={`home-filter-tab ${activeRegion === reg ? 'active' : ''}`}
                onClick={() => setActiveRegion(reg)}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="trek-grid">
          {visibleTreks.map((trek) => (
            <TrekCard key={trek.id} {...trek} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularTreks;