import { Link } from 'wouter';

const departures = [
  { trek: 'Everest Base Camp', start: 'Oct 15, 2026', end: 'Oct 30, 2026', duration: '16 Days', price: '$1,499', type: 'Group', spots: '4 spots left' },
  { trek: 'Annapurna Base Camp', start: 'Nov 02, 2026', end: 'Nov 15, 2026', duration: '14 Days', price: '$1,250', type: 'Group', spots: 'Available' },
  { trek: 'Langtang Valley', start: 'Oct 10, 2026', end: 'Oct 19, 2026', duration: '10 Days', price: '$760', type: 'Group', spots: '2 spots left' },
  { trek: 'Manaslu Circuit', start: 'Nov 01, 2026', end: 'Nov 18, 2026', duration: '18 Days', price: '$1,350', type: 'Group', spots: 'Available' },
];

const FixedDepartures = () => <section className="section section-white" id="departures"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Travel with company</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Fixed<br /><em>Departures.</em></h2></div><p className="section-intro">For solo travelers and friends who want a defined date, a small group, and transparent pricing.</p></div><div className="departure-wrap"><table className="departure-table"><thead><tr><th>Trek</th><th>Start</th><th>End</th><th>Duration</th><th>Price</th><th>Availability</th><th>Type</th><th /></tr></thead><tbody>{departures.map((departure) => <tr key={departure.trek}><td>{departure.trek}</td><td>{departure.start}</td><td>{departure.end}</td><td>{departure.duration}</td><td className="price">{departure.price}</td><td>{departure.spots}</td><td>{departure.type}</td><td><Link to="/contact" className="text-link">Join <span aria-hidden="true">↗</span></Link></td></tr>)}</tbody></table></div></div></section>;

export default FixedDepartures;