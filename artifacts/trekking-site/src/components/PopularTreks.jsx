import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from './shared/TrekCard';

const treks = [
  { id: 'everest-base-camp', title: 'Everest Base Camp Trek', image: '/images/everest.jpg', price: '$1,499', region: 'Everest', duration: '14 Days', altitude: '5,364m', difficulty: 'Challenging', accommodation: 'Tea House', description: "The classic journey to the foot of the world's highest peak, passing through iconic Sherpa villages and stunning glaciers." },
  { id: 'annapurna-base-camp', title: 'Annapurna Base Camp', image: '/images/annapurna.jpg', price: '$1,250', region: 'Annapurna', duration: '12 Days', altitude: '4,130m', difficulty: 'Moderate', accommodation: 'Tea House', description: 'Trek directly into the heart of the Annapurna Sanctuary, surrounded by towering Himalayan peaks and rich cultural heritage.' },
  { id: 'manaslu-circuit', title: 'Manaslu Circuit Trek', image: '/images/manaslu.jpg', price: '$1,350', region: 'Manaslu', duration: '16 Days', altitude: '5,106m', difficulty: 'Challenging', accommodation: 'Tea House', description: 'A spectacular and less-crowded alternative to Annapurna, featuring diverse landscapes and Tibetan-influenced culture.' },
];

const PopularTreks = () => <section className="section section-white" id="treks"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Most popular</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Best Selling<br /><em>Packages.</em></h2></div><Link to="/treks" className="text-link">View all treks <ArrowUpRight size={15} /></Link></div><div className="trek-grid">{treks.map((trek) => <TrekCard key={trek.id} {...trek} />)}</div></div></section>;

export default PopularTreks;