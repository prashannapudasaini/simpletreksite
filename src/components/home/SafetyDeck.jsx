import { useRef } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const deckCards = [
  {
    code: '01 / Pace',
    zone: '2,500m – 3,500m',
    oxygen: 72,
    style: 'Short & Classic Treks',
    headline: 'Time for your body to adapt before you climb higher.',
    text: 'Our itineraries limit daily sleeping-altitude gain and schedule dedicated acclimatization days at towns like Namche Bazaar and Manang. Short treks in the foothills keep every day approachable for first-time Himalayan walkers.',
    to: '/treks?duration=under-10',
    cta: 'Explore short treks',
    image: '/images/home/acclimatize.jpg',
    alt: 'Trekkers walking slowly along a high alpine pasture trail',
  },
  {
    code: '02 / Awareness',
    zone: '3,500m – 4,500m',
    oxygen: 62,
    style: 'Luxury Lodge Journeys',
    headline: 'Trained guides monitoring health, warmth, and recovery.',
    text: 'Guides check oxygen saturation and resting heart rate morning and evening, watching closely for early signs of altitude illness. On comfort-focused routes, upgraded lodges, heated dining rooms, and private transfers preserve your energy.',
    to: '/contact',
    cta: 'Plan a luxury trek',
    image: '/images/home/teahouse.jpg',
    alt: 'Stone Himalayan lodge glowing warmly at dusk below snow peaks',
  },
  {
    code: '03 / Flexibility',
    zone: '4,500m – 5,500m',
    oxygen: 53,
    style: 'Cultural & Bhutan Tours',
    headline: 'Weather changes the ridge; safety always overrides the timetable.',
    text: 'High passes demand judgment. Our leaders build buffer days into long circuits and adjust routes calmly when snow or health requires it. Across Bhutan and restricted valleys, local ties keep logistics dependable.',
    to: '/destinations',
    cta: 'See regional routes',
    image: '/images/home/monastery.jpg',
    alt: 'Buddhist monastery with prayer flags beneath snow-covered peaks',
  },
  {
    code: '04 / Cover & Rescue',
    zone: '5,500m+ High Passes',
    oxygen: 49,
    style: 'Peak Climbing & Heli Support',
    headline: 'Satellite contact, oxygen backup, and verified rescue cover.',
    text: 'Comprehensive travel insurance covering high-altitude trekking and helicopter evacuation is mandatory on every trip above 2,500m. Our Kathmandu desk coordinates directly with mountain rescue pilots if rapid descent is ever needed.',
    to: '/treks?difficulty=Strenuous',
    cta: 'View high-altitude routes',
    image: '/images/heli.jpg',
    alt: 'Mountain helicopter flying near snowy Himalayan peaks',
  },
];

const SafetyDeck = () => {
  const ref = useRef(null);

  useMotion(ref, (scope) => {
    const cards = gsap.utils.toArray(scope.querySelectorAll('.sdeck-card'));
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const nextCard = cards[i + 1];
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.68,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 75%',
            end: 'top 18%',
            scrub: true,
          },
        });
      });
    });

    return () => mm.revert();
  });

  return (
    <section className="sdeck" ref={ref} id="safety" aria-labelledby="sdeck-title">
      <div className="site-container">
        <header className="sdeck-head">
          <div>
            <span className="eyebrow">Safety &amp; ways to explore</span>
            <h2 id="sdeck-title" className="sdeck-title" data-split="lines">
              Trekking safely <em>above 2,500m.</em>
            </h2>
          </div>
          <p className="sdeck-intro" data-blur>
            From gentle foothill walks to 5,500m passes and peak climbs, each altitude
            zone pairs practical safety protocols with the travel style that suits you.
          </p>
        </header>

        <div className="sdeck-stack">
          {deckCards.map((card, idx) => (
            <article
              className="sdeck-card"
              style={{ '--idx': idx }}
              key={card.code}
            >
              <div className="sdeck-card-copy">
                <div className="sdeck-card-top">
                  <span className="sdeck-code tabular-nums">{card.code}</span>
                  <span className="sdeck-zone tabular-nums">
                    <ShieldCheck size={14} aria-hidden="true" /> {card.zone}
                  </span>
                </div>

                <span className="sdeck-style">{card.style}</span>
                <h3>{card.headline}</h3>
                <p>{card.text}</p>

                <div className="sdeck-o2">
                  <div className="sdeck-o2-labels tabular-nums">
                    <span>Effective O₂ Availability</span>
                    <strong>{card.oxygen}%</strong>
                  </div>
                  <div className="sdeck-o2-track" aria-hidden="true">
                    <div
                      className="sdeck-o2-fill"
                      style={{ width: `${card.oxygen}%` }}
                    />
                  </div>
                </div>

                <Link to={card.to} className="sdeck-cta" data-magnetic="0.25">
                  <span>{card.cta}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className="sdeck-card-media">
                <img src={card.image} alt={card.alt} loading="lazy" decoding="async" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SafetyDeck;
