import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from '../components/shared/TrekCard';

const treks = [
  { id: 'everest-base-camp', title: '14 Days Everest Base Camp Trek', image: '/images/everest.jpg', price: '$1,499', region: 'Everest', duration: '14 Days', altitude: '5,364m', difficulty: 'Challenging', accommodation: 'Tea House', description: "The classic journey to the foot of the world's highest peak, passing through iconic Sherpa villages and stunning glaciers." },
  { id: 'annapurna-base-camp', title: 'Annapurna Base Camp', image: '/images/annapurna.jpg', price: '$1,250', region: 'Annapurna', duration: '12 Days', altitude: '4,130m', difficulty: 'Moderate', accommodation: 'Tea House', description: 'Trek directly into the heart of the Annapurna Sanctuary, surrounded by towering Himalayan peaks and rich cultural heritage.' },
  { id: 'manaslu-circuit', title: 'Manaslu Circuit Trek', image: '/images/manaslu.jpg', price: '$1,350', region: 'Manaslu', duration: '16 Days', altitude: '5,106m', difficulty: 'Challenging', accommodation: 'Tea House', description: 'A spectacular and less-crowded alternative to Annapurna, featuring diverse landscapes and Tibetan-influenced culture.' },
  { id: 'langtang-valley', title: 'Langtang Valley Trek', image: '/images/langtang.jpg', price: '$899', region: 'Langtang', duration: '8 Days', altitude: '4,984m', difficulty: 'Moderate', accommodation: 'Tea House', description: 'A relatively short but stunning trek known for its glaciers, snow-capped peaks, and Tibetan Buddhist culture.' },
  { id: 'annapurna-circuit', title: 'Annapurna Circuit Trek', image: '/images/annapurna.jpg', price: '$1,399', region: 'Annapurna', duration: '15 Days', altitude: '5,416m', difficulty: 'Challenging', accommodation: 'Tea House', description: "One of the world's most famous trekking routes, crossing the formidable Thorong La Pass with diverse climatic zones." },
  { id: 'gokyo-lakes', title: 'Gokyo Lakes Trek', image: '/images/everest.jpg', price: '$1,350', region: 'Everest', duration: '13 Days', altitude: '5,357m', difficulty: 'Challenging', accommodation: 'Tea House', description: 'A breathtaking alternative to EBC, featuring turquoise glacial lakes and incredible panoramic views of Everest from Gokyo Ri.' },
  { id: 'mardi-himal', title: 'Mardi Himal Trek', image: '/images/annapurna.jpg', price: '$750', region: 'Annapurna', duration: '7 Days', altitude: '4,500m', difficulty: 'Moderate', accommodation: 'Tea House', description: 'A newly opened, short ridge trek offering spectacular, up-close views of Machhapuchhre (Fishtail) and Annapurna South.' },
  { id: 'everest-three-passes', title: 'Everest Three Passes Trek', image: '/images/everest.jpg', price: '$1,799', region: 'Everest', duration: '20 Days', altitude: '5,535m', difficulty: 'Strenuous', accommodation: 'Tea House', description: 'The ultimate Everest experience for experienced trekkers, crossing Kongma La, Cho La, and Renjo La passes.' },
  { id: 'tsum-valley', title: 'Tsum Valley Trek', image: '/images/manaslu.jpg', price: '$1,250', region: 'Manaslu', duration: '15 Days', altitude: '3,700m', difficulty: 'Moderate to Challenging', accommodation: 'Tea House', description: "Discover the hidden 'Valley of Happiness', a sacred Himalayan pilgrimage valley situated in northern Gorkha." },
];

const TrekList = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Everest', 'Annapurna', 'Langtang', 'Manaslu'];
  const filteredTreks = activeFilter === 'All' ? treks : treks.filter((trek) => trek.region.includes(activeFilter));

  return <main>
    <section className="page-hero"><img src="/images/everest.jpg" alt="Himalayan mountain landscape" /><div className="site-container page-hero-content"><span className="eyebrow">The collection</span><h1>Explore Himalayan<br /><em>treks.</em></h1><p>From the legendary trails of Everest to the hidden valleys of Manaslu, find your perfect adventure.</p></div></section>
    <section className="list-page"><div className="site-container">
      <div className="list-intro"><h2>Trekking in Nepal</h2><div className="prose-copy"><p>Nepal is globally recognized as the ultimate destination for trekking. Offering a staggering variety of trails, from short, gentle hikes through terraced foothills to strenuous, multi-week expeditions over high mountain passes, there is an adventure suited for every level of experience and fitness.</p><p> The <strong>Everest</strong> and <strong>Annapurna</strong> regions are the most famous, boasting well-developed “tea house” trekking routes where you can enjoy hot meals and comfortable beds every night. For those seeking off-the-beaten-path experiences, regions like <strong>Manaslu</strong> and <strong>Langtang</strong> offer pristine wilderness, deep cultural immersion in Tibetan-influenced villages, and significantly fewer crowds.</p><p>Whether you are looking to stand at the base of the world's highest peak, cross dramatic suspended bridges over raging glacial rivers, or simply find peace among the giant peaks of the Himalayas, Nepal High Trek has curated the perfect itinerary for you. Browse our top packages below.</p></div></div>
      <div className="filter-row" aria-label="Filter treks">{filters.map((filter) => <button className={`filter ${activeFilter === filter ? 'active' : ''}`} key={filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
      {filteredTreks.length > 0 ? <div className="trek-grid">{filteredTreks.map((trek) => <TrekCard key={trek.id} {...trek} />)}</div> : <div className="empty-state"><h3>No treks found</h3><p>We couldn't find any treks matching your current filter.</p><button className="btn btn-primary" onClick={() => setActiveFilter('All')}>View all treks <ArrowUpRight size={15} /></button></div>}
      <div style={{ marginTop: '4rem', textAlign: 'center' }}><Link to="/contact" className="text-link">Need help choosing? Talk to a trek expert <ArrowUpRight size={15} /></Link></div>
    </div></section>
  </main>;
};

export default TrekList;