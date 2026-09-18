import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from './shared/TrekCard';
import { treks } from '../data/treks';

const PopularTreks = () => <section className="section section-white" id="treks"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Curated routes</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Journeys worth<br /><em>making time for.</em></h2></div><Link to="/treks" className="text-link">View all treks <ArrowUpRight size={15} /></Link></div><p className="section-intro" style={{ maxWidth: '620px', marginBottom: '2.5rem' }}>From an introductory ridge walk to a high-pass expedition, each itinerary is built around realistic pacing, good local lodges, and the kind of mountain experience you came to Nepal for.</p><div className="trek-grid">{treks.slice(0, 6).map((trek) => <TrekCard key={trek.id} {...trek} />)}</div></div></section>;

export default PopularTreks;