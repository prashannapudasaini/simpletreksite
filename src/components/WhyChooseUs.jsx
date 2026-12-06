import { useEffect, useRef } from 'react';
import { Compass, HeartHandshake, MessageCircle, Route, ShieldCheck, Waypoints } from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapConfig';

const reasons = [
  ['Local Himalayan Experts', 'Our guides live and work in the regions we visit. Their trail knowledge, local connections, and practical care create a deeper journey.', Compass],
  ['Safety Comes First', 'Licensed guides, slow ascent plans, first-aid support, weather checks, and clear emergency procedures keep safety at the center.', ShieldCheck],
  ['Good Value, Clear Pricing', 'We create complete itineraries with carefully chosen services, fair costs, and details shared before you arrive.', Route],
  ['Friendly Personal Service', 'From your first question until the day you fly home, our team stays available and responds with clear advice.', MessageCircle],
  ['Travel That Gives Back', 'Fair staff pay, local spending, waste reduction, and respect for culture help each trip support the communities it visits.', HeartHandshake],
  ['Dependable Departures', 'Private and small-group trips are confirmed with a clear schedule, so your plans stay simple and reliable.', Waypoints],
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.feature', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out' }
          ),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-paper" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Why travel with us</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              More Confidence.
              <br />
              <em>Better Memories.</em>
            </h2>
          </div>
          <p className="section-intro">
            A rewarding trek needs more than a map. You need prepared people, honest
            guidance, and a plan that respects both your pace and the mountain.
          </p>
        </div>

        <div className="feature-grid">
          {reasons.map(([title, desc, Icon], index) => (
            <article className="feature" key={title}>
              <div className="feature-head">
                <div className="feature-icon">
                  <Icon size={19} aria-hidden="true" />
                </div>
                <span className="feature-index tabular-nums">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;