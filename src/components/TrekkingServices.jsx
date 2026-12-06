import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapConfig';

const services = [
  ['Best-Selling Treks', '/images/everest.jpg', 'Tried-and-loved Himalayan routes with proven schedules, expert guides, and strong acclimatization plans.', '/treks'],
  ['Luxury Adventures', '/images/trekkers.jpg', 'Premium lodges, larger rooms, private transfers, thoughtful meals, and more comfort on the trail.', '/contact'],
  ['Peak Climbing', '/images/everest.jpg', 'Guided climbing journeys for established trekking peaks, led by experienced and safety-trained mountain staff.', '/treks?difficulty=Strenuous'],
  ['Short Treks', '/images/annapurna.jpg', 'Beginner-friendly walks and quick escapes with spectacular views and plenty of time to enjoy local villages.', '/treks?duration=under-10'],
  ['Bhutan Journeys', '/images/cultural.jpg', 'Culture-rich tours and scenic treks through monasteries, valleys, festivals, and the Himalayan kingdom of Bhutan.', '/contact'],
  ['Private & Group Trips', '/images/manaslu.jpg', 'Choose a private itinerary or join a confirmed group departure designed around one clear, shared plan.', '/treks'],
];

const TrekkingServices = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.service-card', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, stagger: 0.06, ease: 'power3.out' }
          ),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-white" id="services" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Ways to explore</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              Trips for Every
              <br />
              <em>Kind of Traveler.</em>
            </h2>
          </div>
          <p className="section-intro">
            Whether you want a classic trek, extra comfort, or a cultural journey, our
            team helps you choose a route that matches your time and pace.
          </p>
        </div>

        <div className="service-grid">
          {services.map(([title, image, desc, to]) => (
            <Link to={to} className="service-card" key={title}>
              <div className="service-card-media">
                <img src={image} alt={title} loading="lazy" referrerPolicy="no-referrer" />
              </div>
              <div className="service-card-body">
                <div className="service-card-title-row">
                  <h3>{title}</h3>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
                <p>{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrekkingServices;