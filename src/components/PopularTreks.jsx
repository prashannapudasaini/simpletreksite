import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from './shared/TrekCard';
import { treks } from '../data/treks';

const PopularTreks = () => <section className="section section-white" id="treks"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Popular journeys for 2026</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Choose the Adventure<br /><em>That Fits You.</em></h2></div><Link to="/treks" className="text-link">Explore all trips <ArrowUpRight size={15} /></Link></div><p className="section-intro" style={{ maxWidth: '620px', marginBottom: '2.5rem' }}>Explore classic treks, private journeys, luxury stays, short walks, and high mountain challenges. Each route includes a practical pace and local support.</p><div className="trek-grid">{treks.slice(0, 6).map((trek) => <TrekCard key={trek.id} {...trek} />)}</div></div></section>;

export default PopularTreks;