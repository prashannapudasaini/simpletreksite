import { useState } from 'react';
import { Activity, ArrowDownRight, Calendar, MapPin, Search } from 'lucide-react';
import { Link } from 'wouter';

const Hero = () => {
  const [region, setRegion] = useState('Any Region');
  const [duration, setDuration] = useState('Any Duration');
  const [difficulty, setDifficulty] = useState('Any Difficulty');

  return (
    <section className="hero" id="home">
      <img className="hero-image" src="/images/hero.jpg" alt="Majestic Nepal Himalayas" />
      <div className="site-container hero-content">
        <div className="hero-copy">
          <span className="eyebrow">Discover · Explore · Experience</span>
          <h1>Turn Himalayan Dreams<br /><em>into Real Journeys.</em></h1>
          <p>Plan safe, memorable treks and tours across Nepal, Bhutan, and Tibet with local experts, reliable service, and care at every step.</p>
          <div className="hero-actions">
            <Link to="/treks" className="btn btn-secondary">Find your adventure <ArrowDownRight size={16} /></Link>
            <Link to="/contact" className="btn btn-light">Talk to an expert <ArrowDownRight size={16} /></Link>
          </div>
        </div>
        <div className="finder" aria-label="Find your trek">
          <div className="finder-field">
            <MapPin size={18} />
            <div><label htmlFor="hero-region">Destination</label><select id="hero-region" value={region} onChange={(event) => setRegion(event.target.value)}><option>Any Region</option><option>Everest Region</option><option>Annapurna Region</option><option>Langtang Region</option></select></div>
          </div>
          <div className="finder-field">
            <Calendar size={18} />
            <div><label htmlFor="hero-duration">Duration</label><select id="hero-duration" value={duration} onChange={(event) => setDuration(event.target.value)}><option>Any Duration</option><option>Under 7 Days</option><option>7 - 14 Days</option><option>14+ Days</option></select></div>
          </div>
          <div className="finder-field">
            <Activity size={18} />
            <div><label htmlFor="hero-difficulty">Difficulty</label><select id="hero-difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}><option>Any Difficulty</option><option>Easy</option><option>Moderate</option><option>Challenging</option></select></div>
          </div>
          <Link to="/treks" className="btn btn-secondary"><Search size={17} /> Find a trek</Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;