import { Compass, HeartHandshake, ShieldCheck, UsersRound } from 'lucide-react';

const signals = [
  ['Local expertise', 'Experienced guides with firsthand knowledge', Compass],
  ['Safety first', 'Thoughtful pacing and altitude management', ShieldCheck],
  ['Flexible trips', 'Private, group, and custom itineraries', UsersRound],
  ['Responsible travel', 'Fair local employment and lighter footprints', HeartHandshake],
];

const TrustSignals = () => <section className="trust-strip"><div className="site-container trust-grid">{signals.map(([title, desc, Icon]) => <div className="trust-item" key={title}><Icon className="icon" size={19} /><strong>{title}</strong><span>{desc}</span></div>)}</div></section>;

export default TrustSignals;