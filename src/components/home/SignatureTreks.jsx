import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Clock3, Mountain, Activity } from 'lucide-react';
import { Link } from 'wouter';
import { treks } from '../../data/treks';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsapConfig';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const featuredConfig = [
  ['everest-base-camp', '/images/everest.jpg', 'Best Seller'],
  ['annapurna-base-camp', '/images/annapurna.jpg', 'Classic Sanctuary'],
  ['mardi-himal', '/images/home/rhododendron.jpg', 'Short Ridge'],
  ['manaslu-circuit', '/images/manaslu.jpg', 'Restricted Circuit'],
  ['langtang-valley', '/images/langtang.jpg', 'Near Kathmandu'],
  ['upper-mustang', '/images/home/mustang-cliffs.jpg', 'High Desert'],
];

const featured = featuredConfig
  .map(([id, image, badge]) => {
    const trek = treks.find((t) => t.id === id);
    return trek ? { ...trek, cardImage: image, badge } : null;
  })
  .filter(Boolean);

/**
 * Featured treks presented as a pinned horizontal trail-timeline experience:
 * a single scrubbed timeline translates the track while drawing a continuous
 * connecting line across all six Himalayan route milestones and photos.
 */
const SignatureTreks = () => {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const scrollRef = useRef(null);
  const lineRef = useRef(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = scrollRef.current;
    const line = lineRef.current;
    if (!section || !pin || !track || !line || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const syncHeight = () => {
        const travel = Math.round(getDistance() * 1.15);
        section.style.height = `${window.innerHeight + travel}px`;
        ScrollTrigger.refresh();
      };

      syncHeight();
      window.addEventListener('resize', syncHeight, { passive: true });
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncHeight) : null;
      ro?.observe(track);

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          track,
          {
            x: () => -getDistance(),
            ease: 'none',
            duration: 1,
          },
          0
        )
          .to(
            line,
            {
              scaleX: 1,
              ease: 'none',
              duration: 1,
            },
            0
          )
          .to({}, { duration: 0.1 });
      }, section);

      return () => {
        window.removeEventListener('resize', syncHeight);
        ro?.disconnect();
        section.style.removeProperty('height');
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="treks" className="sig" aria-labelledby="sig-title">
      <div ref={pinRef} className="sig-viewport">
        <div ref={scrollRef} className="sig-track">
          <header className="sig-intro-slide">
            <span className="eyebrow">Featured Treks · 2026 Season</span>
            <h2 id="sig-title" className="sig-title">
              Choose the trail
              <br />
              <em>that fits you.</em>
            </h2>
            <p className="sig-lead">
              Six routes our guides return to every season, from a one-week ridge walk
              above Pokhara to the high desert of Upper Mustang. Each itinerary includes
              acclimatization days, licensed guides and permits.
            </p>
            <div className="sig-intro-actions">
              <Link to="/treks" className="btn btn-primary">
                <span>Explore all 20+ treks</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <span className="sig-scroll-cue">
                <span>Scroll along the trail</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </header>

          <div className="sig-stages-wrap">
            <div className="sig-line-base" aria-hidden="true" />
            <div ref={lineRef} className="sig-line-fill" aria-hidden="true" />

            {featured.map((trek, idx) => (
              <article className="sig-stage" key={trek.id}>
                <div className="sig-stage-top">
                  <Link to={`/treks/${trek.id}`} className="sig-photo-card" aria-label={`View ${trek.shortTitle}`}>
                    <img
                      src={trek.cardImage}
                      alt={`${trek.shortTitle} trail in the ${trek.region} region`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="sig-card-badge">{trek.badge}</span>
                    <span className="sig-card-price tabular-nums">From {trek.price}</span>
                  </Link>
                </div>

                <div className="sig-stage-node" aria-hidden="true" />

                <div className="sig-stage-bottom">
                  <span className="sig-stage-kicker tabular-nums">
                    Trail {String(idx + 1).padStart(2, '0')} · {trek.region} Region
                  </span>
                  <h3>
                    <Link to={`/treks/${trek.id}`}>{trek.shortTitle}</Link>
                  </h3>
                  <p>{trek.description}</p>
                  <ul className="sig-stage-meta">
                    <li className="tabular-nums"><Clock3 size={13} aria-hidden="true" />{trek.duration}</li>
                    <li className="tabular-nums"><Mountain size={13} aria-hidden="true" />{trek.altitude}</li>
                    <li><Activity size={13} aria-hidden="true" />{trek.difficulty}</li>
                  </ul>
                  <Link to={`/treks/${trek.id}`} className="sig-stage-link">
                    <span>View itinerary</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="sig-spacer" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default SignatureTreks;
