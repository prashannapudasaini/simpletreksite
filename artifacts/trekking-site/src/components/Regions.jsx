import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';

const regions = [
  { title: 'Everest Region', image: '/images/everest.jpg', description: 'High-altitude Sherpa settlements, Sagarmatha National Park, and iconic viewpoints.', count: '12 treks' },
  { title: 'Annapurna Region', image: '/images/annapurna.jpg', description: 'Diverse landscapes ranging from subtropical forests to arid high-altitude deserts.', count: '15 treks' },
  { title: 'Langtang & Manaslu', image: '/images/langtang.jpg', description: 'Remote mountain landscapes, ancient Tibetan-influenced communities, and walled cities.', count: '8 treks' },
];

const Regions = () => <section className="section section-paper" id="destinations"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Destinations</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Explore by<br /><em>Region.</em></h2></div><p className="section-intro">Discover the most beautiful and culturally rich trekking regions in the Himalayas, each offering a unique adventure.</p></div><div className="region-grid">{regions.map((region) => <Link to="/destinations" className="region-card" key={region.title}><img src={region.image} alt={region.title} /><div className="region-card-content"><span className="count">{region.count}</span><h3>{region.title}</h3><p>{region.description}</p><span className="text-link" style={{ color: 'var(--brass-soft)' }}>Explore region <ArrowUpRight size={15} /></span></div></Link>)}</div></div></section>;

export default Regions;