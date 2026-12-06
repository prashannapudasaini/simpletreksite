import { useEffect, useRef, useState } from 'react';
import { BadgeDollarSign, Compass, HeartHandshake, Star } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const signals = [
  { title: 'years of experience', target: 19, suffix: '', desc: 'Local knowledge from planning to the trail', Icon: Compass },
  { title: 'traveler reviews', target: 3700, suffix: '+', desc: 'Trusted feedback from independent guests', Icon: Star },
  { title: 'Best price promise', target: null, desc: 'Clear quotes with no hidden surprises', Icon: BadgeDollarSign },
  { title: 'Responsible journeys', target: null, desc: 'Support for communities and natural places', Icon: HeartHandshake },
];

const TrustSignals = () => {
  const stripRef = useRef(null);
  const [counts, setCounts] = useState([19, 3700]);

  useEffect(() => {
    if (prefersReducedMotion() || !stripRef.current) return;

    const proxy = { years: 0, reviews: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.trust-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.to(proxy, {
        years: 19,
        reviews: 3700,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: stripRef.current,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          setCounts([Math.round(proxy.years), Math.round(proxy.reviews)]);
        },
      });
    }, stripRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="trust-strip" ref={stripRef}>
      <div className="site-container trust-grid">
        {signals.map(({ title, target, suffix, desc, Icon }, idx) => (
          <div className="trust-item" key={title}>
            <div className="trust-item-top">
              <Icon className="icon" size={18} aria-hidden="true" />
              <strong className="tabular-nums">
                {target !== null ? `${counts[idx].toLocaleString()}${suffix} ${title}` : title}
              </strong>
            </div>
            <span>{desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustSignals;