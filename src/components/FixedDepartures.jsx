import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const departures = [
  { trek: 'Everest Base Camp', start: 'Oct 15, 2026', end: 'Oct 30, 2026', duration: '16 Days', price: '$1,499', type: 'Group', spots: '4 spots left' },
  { trek: 'Annapurna Base Camp', start: 'Nov 02, 2026', end: 'Nov 15, 2026', duration: '14 Days', price: '$1,250', type: 'Group', spots: 'Available' },
  { trek: 'Langtang Valley', start: 'Oct 10, 2026', end: 'Oct 19, 2026', duration: '10 Days', price: '$760', type: 'Group', spots: '2 spots left' },
  { trek: 'Manaslu Circuit', start: 'Nov 01, 2026', end: 'Nov 18, 2026', duration: '18 Days', price: '$1,350', type: 'Group', spots: 'Available' },
];

const FixedDepartures = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.departure-row-anim',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-white" id="departures" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Travel with company</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              Fixed
              <br />
              <em>Departures.</em>
            </h2>
          </div>
          <p className="section-intro">
            For solo travelers and friends who want a defined date, a small group, and
            transparent pricing.
          </p>
        </div>

        <div className="departure-wrap">
          <table className="departure-table">
            <thead>
              <tr>
                <th>Trek</th>
                <th>Start</th>
                <th>End</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Availability</th>
                <th>Type</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {departures.map((departure) => (
                <tr key={departure.trek} className="departure-row-anim">
                  <td>{departure.trek}</td>
                  <td className="tabular-nums">{departure.start}</td>
                  <td className="tabular-nums">{departure.end}</td>
                  <td className="tabular-nums">{departure.duration}</td>
                  <td className="price tabular-nums">{departure.price}</td>
                  <td>{departure.spots}</td>
                  <td>{departure.type}</td>
                  <td>
                    <Link to="/contact" className="text-link">
                      Join <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile-first stacked departure cards */}
        <div className="departure-mobile-list">
          {departures.map((departure) => (
            <article className="departure-mobile-card departure-row-anim" key={departure.trek}>
              <div className="departure-mobile-top">
                <h3>{departure.trek}</h3>
                <span className="departure-mobile-price tabular-nums">{departure.price}</span>
              </div>
              <div className="departure-mobile-meta tabular-nums">
                <span>{departure.start} – {departure.end}</span>
                <span aria-hidden="true">·</span>
                <span>{departure.duration}</span>
              </div>
              <div className="departure-mobile-foot">
                <span>{departure.spots} · {departure.type}</span>
                <Link to="/contact" className="text-link">
                  Join <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FixedDepartures;