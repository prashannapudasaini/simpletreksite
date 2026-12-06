const services = [
  ['Best-Selling Treks', '/images/everest.jpg', 'Tried-and-loved Himalayan routes with proven schedules, expert guides, and strong acclimatization plans.'],
  ['Luxury Adventures', '/images/trekkers.jpg', 'Premium lodges, larger rooms, private transfers, thoughtful meals, and more comfort on the trail.'],
  ['Peak Climbing', '/images/everest.jpg', 'Guided climbing journeys for established trekking peaks, led by experienced and safety-trained mountain staff.'],
  ['Short Treks', '/images/annapurna.jpg', 'Beginner-friendly walks and quick escapes with spectacular views and plenty of time to enjoy local villages.'],
  ['Bhutan Journeys', '/images/cultural.jpg', 'Culture-rich tours and scenic treks through monasteries, valleys, festivals, and the Himalayan kingdom of Bhutan.'],
  ['Private & Group Trips', '/images/manaslu.jpg', 'Choose a private itinerary or join a confirmed group departure designed around one clear, shared plan.'],
];

const TrekkingServices = () => <section className="section section-white" id="services"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Ways to explore</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Trips for Every<br /><em>Kind of Traveler.</em></h2></div><p className="section-intro">Whether you want a classic trek, extra comfort, or a cultural journey, our team helps you choose a route that matches your time and pace.</p></div><div className="service-grid">{services.map(([title, image, desc]) => <article className="service-card" key={title}><img src={image} alt={title} /><div className="service-card-body"><h3>{title}</h3><p>{desc}</p></div></article>)}</div></div></section>;

export default TrekkingServices;