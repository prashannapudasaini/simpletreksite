import { Compass, HeartHandshake, MessageCircle, Route, ShieldCheck, Waypoints } from 'lucide-react';

const reasons = [
  ['Local Guides', 'Travel with guides who understand the trails, communities, weather patterns and practical realities of trekking in Nepal.', Compass],
  ['Thoughtful Itineraries', 'Routes are designed accounting for daily walking distance, elevation gain, acclimatization and realistic physical pacing.', Route],
  ['Clear Communication', 'You will always know exactly what is included, what you need to prepare, and what to expect before departure.', MessageCircle],
  ['Flexible Travel', 'We offer private trips, group departures and fully customized itineraries tailored to your dates and preferences.', Waypoints],
  ['Responsible Tourism', 'We prioritize fair local employment, community benefits, environmental responsibility and respectful cultural interaction.', HeartHandshake],
  ['Practical Support', 'Airport assistance, reliable accommodation, transportation, permits, and trekking documentation are handled for you.', ShieldCheck],
];

const WhyChooseUs = () => <section className="section section-paper"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Why choose us</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Why <em>Choose Us.</em></h2></div><p className="section-intro">A great trek is more than a beautiful route. It is the quiet confidence that someone experienced is thinking three steps ahead.</p></div><div className="feature-grid">{reasons.map(([title, desc, Icon]) => <div className="feature" key={title}><div className="feature-icon"><Icon size={19} /></div><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>;

export default WhyChooseUs;