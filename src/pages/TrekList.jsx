import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useSearch } from 'wouter';
import TrekCard from '../components/shared/TrekCard';
import { treks } from '../data/treks';
import SEO from '../components/SEO';

const getDays = (durationStr) => parseInt(durationStr, 10) || 0;

const matchesDuration = (trek, duration) => {
  if (!duration || duration === 'All') return true;
  const days = getDays(trek.duration);
  if (duration === 'under-10') return days <= 10;
  if (duration === '10-15') return days >= 10 && days <= 15;
  if (duration === '16-plus') return days >= 16;
  return true;
};

const matchesDifficulty = (trek, difficulty) => {
  if (!difficulty || difficulty === 'All') return true;
  return trek.difficulty.toLowerCase().includes(difficulty.toLowerCase());
};

const TrekList = () => {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const urlRegion = params.get('region') || 'All';
  const urlDuration = params.get('duration') || 'All';
  const urlDifficulty = params.get('difficulty') || 'All';

  const [activeFilter, setActiveFilter] = useState(urlRegion);
  const [durationFilter, setDurationFilter] = useState(urlDuration);
  const [difficultyFilter, setDifficultyFilter] = useState(urlDifficulty);

  useEffect(() => {
    setActiveFilter(urlRegion);
    setDurationFilter(urlDuration);
    setDifficultyFilter(urlDifficulty);
  }, [urlRegion, urlDuration, urlDifficulty]);

  const filters = ['All', 'Everest', 'Annapurna', 'Langtang', 'Manaslu', 'Mustang'];

  const filteredTreks = treks.filter((trek) => {
    const regionOk = activeFilter === 'All' || trek.region.includes(activeFilter);
    const durationOk = matchesDuration(trek, durationFilter);
    const difficultyOk = matchesDifficulty(trek, difficultyFilter);
    return regionOk && durationOk && difficultyOk;
  });

  const hasExtraFilters = durationFilter !== 'All' || difficultyFilter !== 'All';

  const resetAllFilters = () => {
    setActiveFilter('All');
    setDurationFilter('All');
    setDifficultyFilter('All');
  };

  return (
    <main>
      <SEO
        title="Nepal Trekking Packages"
        description="Compare professionally planned Nepal trekking packages in the Everest, Annapurna, Langtang, Manaslu, and Mustang regions."
        path="/treks"
      />
      <section className="page-hero">
        <img src="/images/everest.jpg" alt="Himalayan mountain landscape" />
        <div className="site-container page-hero-content">
          <span className="eyebrow">The collection</span>
          <h1>
            Explore Himalayan
            <br />
            <em>treks.</em>
          </h1>
          <p>
            From the legendary trails of Everest to the hidden valleys of Manaslu, find
            your perfect adventure.
          </p>
        </div>
      </section>
      <section className="list-page">
        <div className="site-container">
          <div className="list-intro">
            <h2>Nepal treks for every pace and interest</h2>
            <div className="prose-copy">
              <p>
                Nepal offers gentle village walks, dramatic mountain circuits, quiet
                valleys, and challenging high passes. The right trek depends on your
                available time, walking experience, comfort with altitude, preferred
                accommodation, and reason for traveling.
              </p>
              <p>
                Everest is known for famous trails and close mountain views. Annapurna
                combines rich culture with varied landscapes. Langtang is a practical
                option near Kathmandu, while Manaslu and Mustang offer quieter routes
                with more careful permit planning.
              </p>
              <p>
                Use the region filters below, then open a package to review the route,
                daily plan, altitude guidance, permits, packing list, and what is
                included.
              </p>
            </div>
          </div>
          <div className="filter-row" aria-label="Filter treks">
            {filters.map((filter) => (
              <button
                className={`filter ${activeFilter === filter ? 'active' : ''}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
            {hasExtraFilters && (
              <button
                type="button"
                className="filter"
                onClick={resetAllFilters}
              >
                Clear search filters ({[durationFilter !== 'All' ? durationFilter : null, difficultyFilter !== 'All' ? difficultyFilter : null].filter(Boolean).join(' · ')})
              </button>
            )}
          </div>
          {filteredTreks.length > 0 ? (
            <div className="trek-grid">
              {filteredTreks.map((trek) => (
                <TrekCard key={trek.id} {...trek} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No treks found</h3>
              <p>No itineraries matched that exact combination of region, duration, and difficulty.</p>
              <button className="btn btn-primary" onClick={resetAllFilters}>
                View all treks <ArrowUpRight size={15} />
              </button>
            </div>
          )}
          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <Link to="/contact" className="text-link">
              Need help choosing? Talk to a trek expert <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TrekList;