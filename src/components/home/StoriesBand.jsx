import { Link } from 'wouter';

const storyCards = [
  {
    type: 'quote',
    name: 'Alice W.',
    country: 'United Kingdom',
    trek: 'Everest Base Camp Trek',
    trekId: 'everest-base-camp',
    quote:
      'Our guide made the challenge feel manageable. Daily check-ins, a steady pace, and thoughtful acclimatization gave us confidence from arrival to base camp.',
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
    trekId: 'annapurna-circuit',
    quote:
      'The route, permits, lodges, and transport were organized clearly. We could focus on the scenery and enjoy the journey without worrying about every small detail.',
  },
  {
    type: 'photo',
    image: '/images/home/dalbhat.jpg',
    caption: 'Hot dal bhat & ginger tea along the trail',
    alt: 'Warm plate of dal bhat and milk tea at a mountain teahouse',
  },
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
    trekId: 'langtang-valley',
    quote:
      'The team was kind, prepared, and always honest about changing weather. We felt supported and welcomed throughout the trip.',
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
    trekId: 'manaslu-circuit',
    quote:
      'Quiet valleys, patient guidance over Larkya La, and warm tea waiting at every stone lodge. Everything felt grounded and well cared for.',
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

const StoriesBand = () => (
  <section className="sb" aria-labelledby="sb-title">
    <div className="site-container">
      <header className="sb-head">
        <div>
          <span className="eyebrow">Traveler stories</span>
          <h2 id="sb-title" className="sb-title">
            They came for the peaks, <em>left with stories.</em>
          </h2>
        </div>
        <p className="sb-intro">
          Notes from independent travelers who walked Nepal’s trails with our local
          guides, porters, and Kathmandu planning team.
        </p>
      </header>

      <div className="sb-grid">
        {storyCards.map((item, idx) =>
          item.type === 'quote' ? (
            <article className="sb-card sb-card-quote" key={`story-${idx}`}>
              <blockquote>“{item.quote}”</blockquote>
              <footer>
                <strong>{item.name}</strong>
                <span>
                  {item.country} ·{' '}
                  <Link to={`/treks/${item.trekId}`} className="sb-trek-link">
                    {item.trek}
                  </Link>
                </span>
              </footer>
            </article>
          ) : (
            <figure className="sb-card sb-card-photo" key={`story-${idx}`}>
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
              <figcaption>{item.caption}</figcaption>
            </figure>
          )
        )}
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

export default StoriesBand;
