import { useRef } from 'react';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const rowOne = [
  {
    type: 'quote',
    name: 'Alice W.',
    country: 'United Kingdom',
    trek: 'Everest Base Camp Trek',
    quote: 'Our guide made the challenge feel manageable. Daily check-ins, a steady pace, and thoughtful acclimatization gave us confidence from arrival to base camp.',
  },
  {
    type: 'photo',
    image: '/images/home/basecamp-group.jpg',
    caption: 'Base Camp arrival · Khumbu Glacier',
    alt: 'Trekkers celebrating with their guide beside prayer flags at base camp',
  },
  {
    type: 'quote',
    name: 'Novy C.',
    country: 'Indonesia',
    trek: 'Annapurna Circuit',
    quote: 'The route, permits, lodges, and transport were organized clearly. We could focus on the scenery and enjoy the journey without worrying about every small detail.',
  },
  {
    type: 'photo',
    image: '/images/home/dalbhat.jpg',
    caption: 'Hot dal bhat & ginger tea along the trail',
    alt: 'Warm plate of dal bhat and milk tea at a mountain teahouse',
  },
];

const rowTwo = [
  {
    type: 'photo',
    image: '/images/home/yaks.jpg',
    caption: 'High-altitude supply caravan above Namche',
    alt: 'Yak caravan carrying trekking duffels along a mountain trail',
  },
  {
    type: 'quote',
    name: 'Denzel R.',
    country: 'Australia',
    trek: 'Langtang Valley Trek',
    quote: 'The team was kind, prepared, and always honest about changing weather. We felt supported and welcomed throughout the trip.',
  },
  {
    type: 'photo',
    image: '/images/home/sunrise-viewpoint.jpg',
    caption: 'First light on Everest & Nuptse from the ridge',
    alt: 'Guide and trekker looking at sunrise over Everest peaks',
  },
  {
    type: 'quote',
    name: 'Hannah M.',
    country: 'Canada',
    trek: 'Manaslu Circuit Trek',
    quote: 'Quiet valleys, patient guidance over Larkya La, and warm tea waiting at every stone lodge. Everything felt grounded and well cared for.',
  },
];

const standards = [
  'NTB Registered',
  'TAAN Member',
  'NMA Affiliated',
  'Licensed Local Guides',
  'Responsible Eco-Tourism',
  '24/7 Trip Support',
  'Secure Booking',
];

const StoriesBand = () => {
  const ref = useRef(null);

  useMotion(ref, (scope) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      gsap.fromTo(
        scope.querySelector('.sb-track-1'),
        { xPercent: -6 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.querySelector('.sb-gallery'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        scope.querySelector('.sb-track-2'),
        { xPercent: 5 },
        {
          xPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.querySelector('.sb-gallery'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
    return () => mm.revert();
  });

  const renderCard = (item, key) =>
    item.type === 'quote' ? (
      <article className="sb-card sb-card-quote" key={key}>
        <blockquote>“{item.quote}”</blockquote>
        <footer>
          <strong>{item.name}</strong>
          <span>{item.country} · {item.trek}</span>
        </footer>
      </article>
    ) : (
      <figure className="sb-card sb-card-photo" key={key}>
        <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
        <figcaption>{item.caption}</figcaption>
      </figure>
    );

  return (
    <section className="sb" ref={ref} aria-labelledby="sb-title">
      <div className="site-container sb-head">
        <div>
          <span className="eyebrow">Traveler stories</span>
          <h2 id="sb-title" className="sb-title" data-split="chars">
            They came for the peaks, <em>left with stories.</em>
          </h2>
        </div>
        <p className="sb-intro" data-blur>
          Notes from independent travelers who walked Nepal’s trails with our local
          guides, porters, and Kathmandu planning team.
        </p>
      </div>

      <div className="sb-gallery">
        <div className="sb-track sb-track-1">
          {rowOne.map((item, idx) => renderCard(item, `r1-${idx}`))}
        </div>
        <div className="sb-track sb-track-2">
          {rowTwo.map((item, idx) => renderCard(item, `r2-${idx}`))}
        </div>
      </div>

      <div className="trust-marquee-section sb-marquee" aria-label="Standards and associations">
        <div className="trust-marquee-track">
          {[0, 1].map((dup) => (
            <div className="trust-marquee-group" key={dup} aria-hidden={dup === 1}>
              {standards.map((item) => (
                <span className="trust-marquee-item" key={`${dup}-${item}`}>
                  {item}
                  <span className="trust-marquee-sep" aria-hidden="true">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoriesBand;
