import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from '../components/shared/TrekCard';
import { treks } from '../data/treks';
import SEO from '../components/SEO';

const TrekList = () => {
  const initialFilter = new URLSearchParams(window.location.search).get('region') || 'All';
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const filters = ['All', 'Everest', 'Annapurna', 'Langtang', 'Manaslu', 'Mustang'];
  const filteredTreks = activeFilter === 'All' ? treks : treks.filter((trek) => trek.region.includes(activeFilter));

  return <main>
    <SEO title="Nepal Trekking Packages" description="Compare professionally planned Nepal trekking packages in the Everest, Annapurna, Langtang, Manaslu, and Mustang regions." path="/treks" />
    <section className="page-hero"><img src="/images/everest.jpg" alt="Himalayan mountain landscape" /><div className="site-container page-hero-content"><span className="eyebrow">The collection</span><h1>Explore Himalayan<br /><em>treks.</em></h1><p>From the legendary trails of Everest to the hidden valleys of Manaslu, find your perfect adventure.</p></div></section>
    <section className="list-page"><div className="site-container">
      <div className="list-intro"><h2>Treks in Nepal for different goals and paces</h2><div className="prose-copy"><p>Nepal offers an unusually wide range of trekking experiences. Lower foothill routes move through terraced farms and forest, while high Himalayan journeys cross glacial valleys, mountain passes, and remote settlements. The right itinerary depends on your available time, previous walking experience, comfort with altitude, and interest in culture or scenery.</p><p>Everest and Annapurna have the broadest teahouse networks. Langtang is a practical choice for a shorter trek from Kathmandu. Manaslu and Upper Mustang offer quieter, more regulated routes with additional permit planning. Every package below includes a clear route structure, realistic acclimatization, and practical advice before you travel.</p><p>Use the region filters to narrow the collection, then open a trek for the full route, altitude notes, permits, equipment guidance, and inclusions.</p></div></div>
      <div className="filter-row" aria-label="Filter treks">{filters.map((filter) => <button className={`filter ${activeFilter === filter ? 'active' : ''}`} key={filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
      {filteredTreks.length > 0 ? <div className="trek-grid">{filteredTreks.map((trek) => <TrekCard key={trek.id} {...trek} />)}</div> : <div className="empty-state"><h3>No treks found</h3><p>We could not find a route for this region yet.</p><button className="btn btn-primary" onClick={() => setActiveFilter('All')}>View all treks <ArrowUpRight size={15} /></button></div>}
      <div style={{ marginTop: '4rem', textAlign: 'center' }}><Link to="/contact" className="text-link">Need help choosing? Talk to a trek expert <ArrowUpRight size={15} /></Link></div>
    </div></section>
  </main>;
};

export default TrekList;