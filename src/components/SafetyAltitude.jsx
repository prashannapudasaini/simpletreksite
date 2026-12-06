import { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const pillars = [
  {
    code: '01 / Pace',
    alt: '2,500m – 3,500m',
    oxygen: 72,
    meter: 32,
    text: 'Our itineraries are designed to allow your body time to adjust. Acclimatization days are built into high-altitude treks.',
  },
  {
    code: '02 / Awareness',
    alt: '3,500m – 4,500m',
    oxygen: 62,
    meter: 58,
    text: 'Trekking above 2,500m requires awareness of altitude-related illness. Our guides are trained to monitor trekkers.',
  },
  {
    code: '03 / Flexibility',
    alt: '4,500m – 5,500m',
    oxygen: 53,
    meter: 82,
    text: 'Itinerary changes may be necessary because of weather or health. Safety always supersedes the schedule.',
  },
  {
    code: '04 / Cover',
    alt: '5,500m+ Passes',
    oxygen: 49,
    meter: 100,
    text: 'Comprehensive travel insurance that covers high-altitude trekking and emergency helicopter evacuation is strictly required.',
  },
];

const SafetyAltitude = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.number-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!barRef.current) return;
    const targetScale = pillars[activeIndex].meter / 100;
    if (prefersReducedMotion()) {
      gsap.set(barRef.current, { scaleX: targetScale });
      return;
    }
    gsap.to(barRef.current, {
      scaleX: targetScale,
      duration: 0.45,
      ease: 'power3.out',
    });
  }, [activeIndex]);

  const activePillar = pillars[activeIndex];

  return (
    <section className="section section-forest" ref={sectionRef}>
      <div className="site-container number-grid">
        <div>
          <span className="eyebrow">Safety &amp; altitude</span>
          <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
            Trekking safely
            <br />
            <em>above 2,500m.</em>
          </h2>
          <p className="section-intro" style={{ marginTop: '1rem' }}>
            Trekking safely above 2,500m starts with an itinerary built for the person
            walking it.
          </p>

          <div className="altitude-gauge" aria-live="polite">
            <div className="altitude-gauge-head">
              <span className="tabular-nums">
                <ShieldCheck size={14} aria-hidden="true" />
                {activePillar.alt}
              </span>
              <span className="tabular-nums">O₂ Availability · {activePillar.oxygen}%</span>
            </div>
            <div className="altitude-gauge-track">
              <div ref={barRef} className="altitude-gauge-fill" />
            </div>
          </div>
        </div>

        <div className="number-list">
          {pillars.map((pillar, idx) => (
            <button
              type="button"
              className={`number-item ${activeIndex === idx ? 'is-active' : ''}`}
              key={pillar.code}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <div className="number-item-head">
                <strong>{pillar.code}</strong>
                <span className="tabular-nums">{pillar.alt}</span>
              </div>
              <p>{pillar.text}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SafetyAltitude;