import { useRef } from 'react';
import { ArrowUpRight, Clock3, Mountain, Activity } from 'lucide-react';
import { Link } from 'wouter';
import { treks } from '../../data/treks';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';
import { useTilt } from '../../lib/tilt';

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
 * Featured treks as a pinned horizontal expedition showcase on desktop
 * (with a persistent top bar, live progress counter, and per-card image
 * parallax) and a native scroll-snap rail on touch / narrow screens.
 */
const SignatureTreks = () => {
  const ref = useRef(null);
  const counterRef = useRef(null);

  useMotion(ref, (scope) => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = scope.querySelector('.sig-track');
      const pin = scope.querySelector('.sig-pin');
      const bar = scope.querySelector('.sig-progress-bar');
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      let lastCard = 1;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${Math.round(distance() * 0.82)}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar, { scaleX: self.progress });
            const next = Math.min(featured.length, Math.max(1, Math.round(self.progress * (featured.length - 1)) + 1));
            if (next !== lastCard && counterRef.current) {
              lastCard = next;
              counterRef.current.textContent = `0${next}`;
            }
          },
        },
      });

      scope.querySelectorAll('.sig-card').forEach((card) => {
        const img = card.querySelector('.sig-card-media img');
        gsap.fromTo(
          img,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  });

  useTilt(ref, '.sig-card-inner', { max: 5 });

  return (
    <section className="sig" ref={ref} id="treks" aria-labelledby="sig-title">
      <div className="sig-pin">
        <div className="site-container sig-topbar">
          <div className="sig-topbar-left">
            <span className="eyebrow">Featured Treks · 2026 Season</span>
            <h2 id="sig-title" className="sig-title" data-split="chars">
              Choose the trail <em>that fits you.</em>
            </h2>
            <p className="sig-lead">
              From a one-week ridge walk above Pokhara to high-altitude circuits and the desert trails of Upper Mustang.
            </p>
          </div>

          <div className="sig-topbar-right">
            <div className="sig-counter tabular-nums">
              <span ref={counterRef} className="sig-counter-cur">01</span>
              <span className="sig-counter-sep">/</span>
              <span>0{featured.length}</span>
            </div>
            <span className="sig-progress" aria-hidden="true">
              <span className="sig-progress-bar" />
            </span>
            <Link to="/treks" className="sig-all-link" data-magnetic="0.25">
              <span>Explore all 20+ treks</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="sig-track">
          {featured.map((trek) => (
            <article className="sig-card" key={trek.id}>
              <Link to={`/treks/${trek.id}`} className="sig-card-inner" data-cursor="View trek">
                <div className="sig-card-media">
                  <img
                    src={trek.cardImage}
                    alt={`${trek.shortTitle} trail in the ${trek.region} region`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sig-card-badge">{trek.badge}</span>
                  <span className="sig-card-price tabular-nums">From {trek.price}</span>
                </div>

                <div className="sig-card-body">
                  <span className="sig-card-region">{trek.region} Region</span>
                  <h3>{trek.shortTitle}</h3>
                  <p>{trek.description}</p>

                  <ul className="sig-card-meta">
                    <li className="tabular-nums"><Clock3 size={13} aria-hidden="true" />{trek.duration}</li>
                    <li className="tabular-nums"><Mountain size={13} aria-hidden="true" />{trek.altitude}</li>
                    <li><Activity size={13} aria-hidden="true" />{trek.difficulty}</li>
                  </ul>

                  <div className="sig-card-foot">
                    <span>View itinerary</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureTreks;
