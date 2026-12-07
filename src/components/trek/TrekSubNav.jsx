import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { CalendarDays, Compass, HelpCircle, Image as ImageIcon, ListChecks, Map, Star } from 'lucide-react';

export const SUBNAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'media', label: 'Media', icon: ImageIcon },
  { id: 'itinerary', label: 'Itinerary', icon: Map },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'includes', label: 'Includes', icon: ListChecks },
];

const TrekSubNav = ({ trek, activeSection, onSelectSection, selectedDeparture }) => {
  const sentinelRef = useRef(null);
  const tabRefs = useRef({});
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const activeBtn = tabRefs.current[activeSection];
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    }
  }, [activeSection]);

  const contactHref = selectedDeparture
    ? `/contact?trek=${encodeURIComponent(trek.id)}&date=${encodeURIComponent(selectedDeparture.startDate)}`
    : `/contact?trek=${encodeURIComponent(trek.id)}`;

  return (
    <>
      <div ref={sentinelRef} className="td-subnav-sentinel" aria-hidden="true" />
      <nav
        className={`td-subnav ${isStuck ? 'is-stuck' : ''}`}
        aria-label="Trek section navigation"
      >
        <div className="site-container td-subnav-inner">
          <div className="td-subnav-brand">
            <span className="td-subnav-region">{trek.region}</span>
            <strong className="td-subnav-title">{trek.shortTitle}</strong>
          </div>

          <div className="td-subnav-links" role="tablist" aria-label="Itinerary sections">
            {SUBNAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    if (el) tabRefs.current[id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`td-subnav-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => onSelectSection(id)}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="td-subnav-cta">
            <div className="td-subnav-price">
              <small>From</small>
              <strong>{selectedDeparture ? selectedDeparture.price : trek.price}</strong>
            </div>
            <Link to={contactHref} className="btn btn-secondary td-subnav-book">
              <CalendarDays size={14} aria-hidden="true" />
              <span>{selectedDeparture ? 'Reserve Date' : 'Check Dates'}</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default TrekSubNav;
