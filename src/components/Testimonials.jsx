import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const reviews = [
  {
    name: 'Alice W.',
    country: 'United Kingdom',
    trek: 'Everest Base Camp Trek',
    review:
      'Our guide made the challenge feel manageable. Daily check-ins, a steady pace, and thoughtful acclimatization gave us confidence from arrival to base camp.',
  },
  {
    name: 'Novy C.',
    country: 'Indonesia',
    trek: 'Annapurna Circuit',
    review:
      'The route, permits, lodges, and transport were organized clearly. We could focus on the scenery and enjoy the journey without worrying about every small detail.',
  },
  {
    name: 'Denzel R.',
    country: 'Australia',
    trek: 'Langtang Valley Trek',
    review:
      'The team was kind, prepared, and always honest about changing weather. We felt supported and welcomed throughout the trip.',
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.testimonial-grid',
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-forest" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Traveler stories</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }}>
              They Came for the Mountains.
              <br />
              <em>They Left with Stories.</em>
            </h2>
          </div>
          <p className="section-intro">
            Read more about our guests’ experiences with local guides, safe planning,
            warm hospitality, and life-changing Himalayan views.
          </p>
        </div>

        <div className="testimonial-grid">
          {reviews.map((review) => (
            <article className="testimonial" key={review.name}>
              <blockquote>“{review.review}”</blockquote>
              <footer>
                {review.name} · {review.country}
                <br />
                {review.trek}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;