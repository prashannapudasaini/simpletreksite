const services = [
  ['Trekking', '/images/trekkers.jpg', 'Multi-day Himalayan trekking routes from short introductory hikes to demanding high-altitude journeys.'],
  ['Peak Climbing', '/images/everest.jpg', 'Supported climbing programs for appropriate trekking peaks with experienced Sherpa guides.'],
  ['Cultural Tours', '/images/cultural.jpg', 'Heritage, wildlife and sightseeing experiences across Kathmandu, Pokhara, and Chitwan.'],
  ['Helicopter Tours', '/images/heli.jpg', 'Scenic and destination-based helicopter experiences to Everest Base Camp and other regions.'],
  ['Customized Trips', '/images/manaslu.jpg', 'Private itineraries designed completely around your time, fitness, interests and budget.'],
  ['Fixed Departures', '/images/annapurna.jpg', 'Scheduled group departures with defined dates and transparent pricing for solo travelers.'],
];

const TrekkingServices = () => <section className="section section-white" id="services"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Ways to travel</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Our<br /><em>Services.</em></h2></div><p className="section-intro">Choose the style of journey that fits your time, energy, and curiosity. We will take care of the practical details.</p></div><div className="service-grid">{services.map(([title, image, desc]) => <article className="service-card" key={title}><img src={image} alt={title} /><div className="service-card-body"><h3>{title}</h3><p>{desc}</p></div></article>)}</div></div></section>;

export default TrekkingServices;