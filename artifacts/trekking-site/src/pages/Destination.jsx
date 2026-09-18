import { Cloud, Globe2, Languages, MapPin, Users, Wind } from 'lucide-react';
import TrekCard from '../components/shared/TrekCard';

const topTreks = [
  { id: 'everest-base-camp', title: 'Everest Base Camp Trek', image: '/images/everest.jpg', price: '$1,499', region: 'Everest', duration: '14 Days', altitude: '5,364m', difficulty: 'Challenging', accommodation: 'Tea House', description: "The classic journey to the foot of the world's highest peak, passing through iconic Sherpa villages and stunning glaciers." },
  { id: 'annapurna-base-camp', title: 'Annapurna Base Camp', image: '/images/annapurna.jpg', price: '$1,250', region: 'Annapurna', duration: '12 Days', altitude: '4,130m', difficulty: 'Moderate', accommodation: 'Tea House', description: 'Trek directly into the heart of the Annapurna Sanctuary, surrounded by towering Himalayan peaks and rich cultural heritage.' },
  { id: 'manaslu-circuit', title: 'Manaslu Circuit Trek', image: '/images/manaslu.jpg', price: '$1,350', region: 'Manaslu', duration: '16 Days', altitude: '5,106m', difficulty: 'Challenging', accommodation: 'Tea House', description: 'A spectacular and less-crowded alternative to Annapurna, featuring diverse landscapes and Tibetan-influenced culture.' },
];

const facts = [['Capital', 'Kathmandu', MapPin], ['Population', 'Approx. 30 Million', Users], ['Language', 'Nepali (English widely spoken in tourism)', Languages], ['Currency', 'Nepalese Rupee (NPR)', Globe2], ['Highest Point', 'Mt. Everest (8,364m)', Wind]];

const Destination = () => <main>
  <section className="page-hero"><img src="/images/mustang.jpg" alt="Nepal Himalaya" /><div className="site-container page-hero-content"><span className="eyebrow">Destinations</span><h1>Discover<br /><em>Nepal.</em></h1><p>The ultimate paradise for trekkers, adventurers, and spiritual seekers.</p></div></section>
  <section className="section section-paper"><div className="site-container">
    <div className="detail-layout" style={{ padding: 0, gridTemplateColumns: 'minmax(0, 1.5fr) minmax(280px, .75fr)' }}><div>
      <span className="eyebrow">The country between</span><h2 className="section-heading" style={{ margin: '.8rem 0 1.5rem' }}>Welcome to<br /><em>the Himalayas.</em></h2>
      <div className="prose-copy"><p>Nepal is widely known for being the best destination for trekking and mountaineering in the world. It’s a tiny, beautiful landlocked country nestled between India to the south, east, and west, and Tibet (China) to the north. Home to eight of the world's fourteen highest peaks, including Mount Everest, it draws thousands of adventurers every year.</p><p>Beyond its majestic mountains, Nepal is incredibly rich in culture, biodiversity, and history. From the bustling ancient streets of Kathmandu, filled with centuries-old temples and stupas, to the tranquil jungles of Chitwan National Park where rhinos and Bengal tigers roam, the country offers unparalleled experiences.</p><p>Trekking in Nepal is more than just a walk in the mountains; it’s an opportunity to connect with warm, hospitable locals (like the Sherpas and Gurungs), explore remote monasteries, and witness landscapes that dramatically shift from lush subtropical valleys to stark, high-altitude deserts.</p></div>
      <h3 style={{ margin: '3rem 0 1rem', font: '400 2rem var(--serif)' }}>Best time to visit</h3><div className="season-grid"><div className="season-card"><h3>Autumn (Sep - Nov)</h3><p>The absolute best time for trekking. The weather is stable, skies are crystal clear, and the mountain views are spectacular following the monsoon season.</p></div><div className="season-card"><h3>Spring (Mar - May)</h3><p>The second best trekking season. The weather is warmer, and the trails are vibrant with blooming rhododendrons and lush green valleys.</p></div></div>
    </div><aside className="content-card" style={{ alignSelf: 'start' }}><h3 style={{ marginBottom: '1.4rem' }}>Nepal at a glance</h3><div className="glance-list">{facts.map(([label, value, Icon]) => <div className="glance" key={label}><Icon className="glance-icon" size={18} /><div><small>{label}</small><strong>{value}</strong></div></div>)}</div></aside></div>
    <div style={{ marginTop: '7rem' }}><span className="eyebrow">Top routes</span><h2 className="section-heading" style={{ margin: '.8rem 0 2rem' }}>Popular treks in <em>Nepal.</em></h2><div className="trek-grid">{topTreks.map((trek) => <TrekCard key={trek.id} {...trek} />)}</div></div>
  </div></section>
</main>;

export default Destination;