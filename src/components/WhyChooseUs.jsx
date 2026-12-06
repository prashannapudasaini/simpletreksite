import { Compass, HeartHandshake, MessageCircle, Route, ShieldCheck, Waypoints } from 'lucide-react';

const reasons = [
  ['Local Himalayan Experts', 'Our guides live and work in the regions we visit. Their trail knowledge, local connections, and practical care create a deeper journey.', Compass],
  ['Safety Comes First', 'Licensed guides, slow ascent plans, first-aid support, weather checks, and clear emergency procedures keep safety at the center.', ShieldCheck],
  ['Good Value, Clear Pricing', 'We create complete itineraries with carefully chosen services, fair costs, and details shared before you arrive.', Route],
  ['Friendly Personal Service', 'From your first question until the day you fly home, our team stays available and responds with clear advice.', MessageCircle],
  ['Travel That Gives Back', 'Fair staff pay, local spending, waste reduction, and respect for culture help each trip support the communities it visits.', HeartHandshake],
  ['Dependable Departures', 'Private and small-group trips are confirmed with a clear schedule, so your plans stay simple and reliable.', Waypoints],
];

const WhyChooseUs = () => <section className="section section-paper"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Why travel with us</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>More Confidence.<br /><em>Better Memories.</em></h2></div><p className="section-intro">A rewarding trek needs more than a map. You need prepared people, honest guidance, and a plan that respects both your pace and the mountain.</p></div><div className="feature-grid">{reasons.map(([title, desc, Icon]) => <div className="feature" key={title}><div className="feature-icon"><Icon size={19} /></div><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>;

export default WhyChooseUs;