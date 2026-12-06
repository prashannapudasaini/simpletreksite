import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { regions as baseRegions } from '../../data/regions';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';
import RollText from './RollText';

const regionList = baseRegions.map((r) =>
  r.id === 'mustang' ? { ...r, image: '/images/home/mustang-cliffs.jpg' } : r
);

const RegionsSplit = () => {
  const ref = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const firstRender = useRef(true);

  useMotion(ref, (scope) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      gsap.fromTo(
        scope.querySelector('.reg-left'),
        { y: 40 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.querySelector('.reg-layout'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        scope.querySelector('.reg-right'),
        { y: -24 },
        {
          y: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.querySelector('.reg-layout'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
    return () => mm.revert();
  });

  // Wipe-in animation when switching active region
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (prefersReducedMotion() || !frameRef.current || !imgRef.current) return;
    gsap.killTweensOf([frameRef.current, imgRef.current]);
    gsap.fromTo(
      frameRef.current,
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'expo.out' }
    );
    gsap.fromTo(
      imgRef.current,
      { scale: 1.12 },
      { scale: 1, duration: 0.9, ease: 'power3.out' }
    );
  }, [activeIndex]);

  const current = regionList[activeIndex];

  return (
    <section className="reg" ref={ref} id="destinations" aria-labelledby="reg-title">
      <div className="site-container">
        <div className="reg-head">
          <div>
            <span className="eyebrow">Destinations across Nepal</span>
            <h2 id="reg-title" className="reg-title" data-split="lines">
              Five valleys, <em>five distinct worlds.</em>
            </h2>
          </div>
          <p className="reg-intro" data-blur>
            From subtropical rhododendron ridges to rain-shadow canyon trails, pick the
            Himalayan corridor that matches your season and pace.
          </p>
        </div>

        <div className="reg-layout">
          <div className="reg-left">
            <div className="reg-sticky">
              <div className="reg-viewport" ref={frameRef}>
                <img
                  ref={imgRef}
                  src={current.image}
                  alt={`${current.title} mountain scenery`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="reg-viewport-shade" aria-hidden="true" />
                <div className="reg-viewport-caption">
                  <span className="reg-cap-eyebrow tabular-nums">
                    0{activeIndex + 1} · {current.title}
                  </span>
                  <p className="reg-cap-season">Best season: {current.bestSeason}</p>
                  <p className="reg-cap-diff">{current.difficulty}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="reg-right">
            <ul className="reg-list">
              {regionList.map((region, idx) => {
                const active = idx === activeIndex;
                return (
                  <li
                    key={region.id}
                    className={`reg-row ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                  >
                    <Link
                      to={`/destinations#${region.id}`}
                      className="reg-row-link roll-host"
                      data-cursor="Explore"
                      onFocus={() => setActiveIndex(idx)}
                    >
                      <span className="reg-row-num tabular-nums">0{idx + 1}</span>
                      <div className="reg-row-copy">
                        <h3>
                          <RollText text={region.title} />
                        </h3>
                        <p>{region.description}</p>
                      </div>
                      <span className="reg-row-arrow" aria-hidden="true">
                        <ArrowUpRight size={20} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="reg-footer-cta">
              <Link to="/destinations" className="text-link" data-magnetic="0.25">
                Compare all five destination guides <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionsSplit;
