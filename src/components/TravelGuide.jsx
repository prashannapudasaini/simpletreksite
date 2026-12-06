import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsapConfig';

const guides = [
  ['Booking Your Trip', 'Share your dates, preferred route, group size, and fitness level. We will send a clear itinerary, price, and answer any questions before you confirm.'],
  ['Visa and Arrival', 'Most visitors receive a tourist visa on arrival in Nepal. Keep a valid passport and bring a small passport photo, though online pre-registration may also be used.'],
  ['Best Trekking Seasons', 'Spring and autumn usually offer the clearest views and the most stable trails. Winter suits lower routes, while rain-shadow areas can work during the monsoon.'],
  ['Packing Essentials', 'Pack warm layers, rain protection, broken-in boots, a daypack, sunglasses, sunscreen, a headlamp, and a reusable water bottle.'],
  ['Drinking Water', 'Use a filter or purification method wherever safe water is available. It lowers cost and helps reduce plastic waste on busy mountain routes.'],
  ['Money and Insurance', 'Carry enough Nepalese rupees for small purchases on the trail. Travel insurance with high-altitude medical evacuation cover is required for treks.'],
];

const TravelGuide = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.guide-card', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, stagger: 0.06, ease: 'power2.out' }
          ),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-paper" id="guide" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Before you go</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              Practical
              <br />
              <em>Travel Guide.</em>
            </h2>
          </div>
          <p className="section-intro">
            A few useful things to know before the trail begins.
          </p>
        </div>
        <div className="guide-grid">
          {guides.map(([title, desc], index) => (
            <article className="guide-card" key={title}>
              <span className="eyebrow tabular-nums">0{index + 1}</span>
              <strong>{title}</strong>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelGuide;