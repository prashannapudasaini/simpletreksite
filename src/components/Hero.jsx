import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  MapPin,
  Pause,
  Play,
  Search,
} from 'lucide-react';
import { Link, useLocation } from 'wouter';
import heroDawn from '../assets/images/hero_himalayan_dawn_1796537771303.jpg';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const corridors = [
  {
    id: 'everest-base-camp',
    name: 'Everest',
    image: heroDawn,
    routeTitle: 'Everest Base Camp & Kala Patthar',
    duration: '14 Days',
    maxAlt: 5545,
    season: 'Mar–May · Sep–Nov',
    curve: 'M 10 74 C 48 70, 74 54, 114 48 C 154 42, 186 24, 232 14 C 264 7, 294 34, 326 56',
    waypoints: [
      { day: 'Day 02', place: 'Lukla', alt: 2860, progress: 0.08, note: 'Mountain flight arrival and first suspension bridge crossing along the Dudh Kosi.' },
      { day: 'Day 04', place: 'Namche', alt: 3440, progress: 0.34, note: 'Sherpa capital acclimatization hike above town with views of Ama Dablam.' },
      { day: 'Day 07', place: 'Dingboche', alt: 4410, progress: 0.56, note: 'Alpine valley rest day above the treeline for steady oxygen adaptation.' },
      { day: 'Day 10', place: 'Kala Patthar', alt: 5545, progress: 0.75, note: 'Pre-dawn summit panorama facing Everest, Nuptse, and the Khumbu Glacier.' },
    ],
  },
  {
    id: 'annapurna-base-camp',
    name: 'Annapurna',
    image: '/images/annapurna.jpg',
    routeTitle: 'Annapurna Sanctuary & Base Camp',
    duration: '12 Days',
    maxAlt: 4130,
    season: 'Mar–May · Sep–Nov',
    curve: 'M 10 76 C 48 68, 86 58, 126 45 C 166 32, 206 18, 242 16 C 276 14, 300 44, 326 62',
    waypoints: [
      { day: 'Day 03', place: 'Ghandruk', alt: 1940, progress: 0.14, note: 'Terraced Gurung village trail framed by Annapurna South and Hiunchuli.' },
      { day: 'Day 05', place: 'Himalaya', alt: 2920, progress: 0.38, note: 'Deep Modi Khola bamboo and rhododendron gorge climbing toward the sanctuary.' },
      { day: 'Day 07', place: 'Base Camp', alt: 4130, progress: 0.72, note: '360-degree high-mountain amphitheatre beneath Machhapuchhre and Annapurna I.' },
      { day: 'Day 09', place: 'Jhinu Danda', alt: 1780, progress: 0.92, note: 'Warm riverside descent and natural mountain hot springs recovery stop.' },
    ],
  },
  {
    id: 'manaslu-circuit',
    name: 'Manaslu',
    image: '/images/manaslu.jpg',
    routeTitle: 'Manaslu Circuit & Larkya La Pass',
    duration: '16 Days',
    maxAlt: 5106,
    season: 'Mar–May · Sep–Nov',
    curve: 'M 10 78 C 52 72, 92 56, 134 42 C 176 28, 212 16, 248 15 C 282 14, 304 40, 326 60',
    waypoints: [
      { day: 'Day 02', place: 'Jagat', alt: 1340, progress: 0.1, note: 'Restricted-area checkpoint beside steep Budhi Gandaki river waterfalls.' },
      { day: 'Day 06', place: 'Samagaon', alt: 3530, progress: 0.42, note: 'Tibetan-influenced alpine valley and glacial lake acclimatization walk.' },
      { day: 'Day 10', place: 'Larkya La', alt: 5106, progress: 0.74, note: 'High glacial pass crossing between Manaslu walls and Cheo Himal.' },
      { day: 'Day 11', place: 'Bimthang', alt: 3590, progress: 0.9, note: 'Quiet pine-bordered meadow descent into the Marsyangdi corridor.' },
    ],
  },
  {
    id: 'upper-mustang',
    name: 'Mustang',
    image: '/images/mustang.jpg',
    routeTitle: 'Upper Mustang & Lo Manthang',
    duration: '15 Days',
    maxAlt: 3810,
    season: 'Mar–Oct',
    curve: 'M 10 66 C 56 60, 98 48, 142 36 C 184 25, 224 20, 260 22 C 288 24, 308 38, 326 52',
    waypoints: [
      { day: 'Day 03', place: 'Kagbeni', alt: 2810, progress: 0.16, note: 'Medieval mud-brick gateway into the Kali Gandaki rain-shadow corridor.' },
      { day: 'Day 06', place: 'Ghami', alt: 3520, progress: 0.44, note: 'Ochre cliffs, sky-carved caves, and Nepal’s longest historic mani wall.' },
      { day: 'Day 08', place: 'Lo Manthang', alt: 3810, progress: 0.72, note: 'The walled former Himalayan kingdom with ancient monasteries and murals.' },
      { day: 'Day 11', place: 'Drakmar', alt: 3820, progress: 0.88, note: 'Red wind-carved sandstone canyons along the return ridge trail.' },
    ],
  },
];

const quickRoutes = [
  { label: 'Everest Base Camp', to: '/treks/everest-base-camp' },
  { label: 'Annapurna Base Camp', to: '/treks/annapurna-base-camp' },
  { label: 'Langtang Valley', to: '/treks/langtang-valley' },
  { label: 'Upper Mustang', to: '/treks/upper-mustang' },
];

const Hero = () => {
  const [, setLocation] = useLocation();
  const [region, setRegion] = useState('All');
  const [duration, setDuration] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [activeCorridor, setActiveCorridor] = useState(0);
  const [activeWaypoint, setActiveWaypoint] = useState(3);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [displayAlt, setDisplayAlt] = useState(corridors[0].waypoints[3].alt);

  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const cartographyRef = useRef(null);
  const stageRef = useRef(null);
  const pathRef = useRef(null);
  const areaRef = useRef(null);
  const trekkerDotRef = useRef(null);
  const altProxy = useRef({ val: corridors[0].waypoints[3].alt });

  const selected = corridors[activeCorridor];
  const waypoint = selected.waypoints[activeWaypoint];

  // Pause background video when Hero scrolls out of view to keep scrolling lag-free
  useEffect(() => {
    const video = videoRef.current;
    const node = heroRef.current;
    if (!video || !node) return undefined;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    if (prefersReducedMotion()) {
      video.pause();
      return undefined;
    }

    const tryPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(node);
    return () => {
      video.removeEventListener('canplay', tryPlay);
      observer.disconnect();
    };
  }, []);

  // Initial hero entrance choreography + mouse faux-3D parallax
  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-kicker',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 }
      )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.25'
        )
        .fromTo(
          '.hero-lead',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '.hero-actions .btn',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 },
          '-=0.3'
        )
        .fromTo(
          '.hero-stage',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.4'
        )
        .fromTo(
          '.finder',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45 },
          '-=0.35'
        );

      // Subtle continuous ambient compass orbit
      gsap.to('.hero-compass-ring', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 90,
        repeat: -1,
        ease: 'none',
      });
    }, heroRef);

    // Faux-3D cursor parallax via quickTo (zero allocations per frame)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return () => ctx.revert();

    const moveCartoX = gsap.quickTo(cartographyRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
    const moveCartoY = gsap.quickTo(cartographyRef.current, 'y', { duration: 0.65, ease: 'power3.out' });
    const tiltStageX = gsap.quickTo(stageRef.current, 'rotateY', { duration: 0.55, ease: 'power2.out' });
    const tiltStageY = gsap.quickTo(stageRef.current, 'rotateX', { duration: 0.55, ease: 'power2.out' });

    const onPointerMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      moveCartoX(nx * -22);
      moveCartoY(ny * -14);
      tiltStageX(nx * 4.5);
      tiltStageY(ny * -4.5);
    };

    const onPointerLeave = () => {
      moveCartoX(0);
      moveCartoY(0);
      tiltStageX(0);
      tiltStageY(0);
    };

    const node = heroRef.current;
    node.addEventListener('pointermove', onPointerMove, { passive: true });
    node.addEventListener('pointerleave', onPointerLeave);

    return () => {
      node.removeEventListener('pointermove', onPointerMove);
      node.removeEventListener('pointerleave', onPointerLeave);
      ctx.revert();
    };
  }, []);

  // Self-drawing ridge line when corridor changes
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const totalLength = path.getTotalLength();
    gsap.killTweensOf(path);

    if (prefersReducedMotion()) {
      gsap.set(path, { strokeDasharray: totalLength, strokeDashoffset: 0 });
      return;
    }

    gsap.fromTo(
      path,
      { strokeDasharray: totalLength, strokeDashoffset: totalLength },
      { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }
    );
    if (areaRef.current) {
      gsap.killTweensOf(areaRef.current);
      gsap.fromTo(areaRef.current, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power2.out' });
    }
  }, [activeCorridor]);

  // Animate trekker marker smoothly along SVG ridge + live altitude readout when waypoint changes
  useEffect(() => {
    const targetAlt = waypoint.alt;
    const path = pathRef.current;
    const dot = trekkerDotRef.current;

    gsap.killTweensOf(altProxy.current);
    if (dot) gsap.killTweensOf(dot);

    if (prefersReducedMotion()) {
      altProxy.current.val = targetAlt;
      setDisplayAlt(targetAlt);
      if (path && dot) {
        const pt = path.getPointAtLength(path.getTotalLength() * waypoint.progress);
        gsap.set(dot, { x: pt.x, y: pt.y });
      }
      return;
    }

    gsap.to(altProxy.current, {
      val: targetAlt,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => setDisplayAlt(Math.round(altProxy.current.val)),
    });

    if (path && dot) {
      const total = path.getTotalLength();
      const pt = path.getPointAtLength(total * waypoint.progress);
      gsap.to(dot, {
        x: pt.x,
        y: pt.y,
        duration: 0.55,
        ease: 'power3.out',
      });
    }
  }, [activeCorridor, activeWaypoint, waypoint.alt, waypoint.progress]);

  // Optional auto-step trail playback
  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActiveWaypoint((prev) => {
        if (prev < selected.waypoints.length - 1) return prev + 1;
        setActiveCorridor((c) => (c + 1) % corridors.length);
        return 0;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, selected.waypoints.length]);

  const handleSelectCorridor = (idx) => {
    setActiveCorridor(idx);
    setActiveWaypoint(corridors[idx].waypoints.length - 1);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (region !== 'All') params.set('region', region);
    if (duration !== 'All') params.set('duration', duration);
    if (difficulty !== 'All') params.set('difficulty', difficulty);
    const query = params.toString();
    setLocation(query ? `/treks?${query}` : '/treks');
  };

  const oxygenPercent = Math.max(48, Math.round(100 - (displayAlt / 5545) * 49));

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-media-fallback" aria-hidden="true" />

      {/* GPU-friendly looping hero video paused offscreen via IntersectionObserver */}
      <video
        ref={videoRef}
        className="hero-video"
        poster={heroDawn}
        autoPlay={!prefersReducedMotion()}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/hero_trek.mp4" type="video/mp4" />
      </video>

      {/* Ambient horizon glow & cartographic compass overlay */}
      <div className="hero-ambient-glow" aria-hidden="true" />
      <svg
        ref={cartographyRef}
        className="hero-cartography"
        viewBox="0 0 640 420"
        fill="none"
        aria-hidden="true"
      >
        <g className="hero-compass-ring">
          <circle cx="470" cy="145" r="192" stroke="rgba(255,226,163,0.14)" strokeWidth="1" />
          <circle cx="470" cy="145" r="142" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="470" cy="145" r="88" stroke="rgba(255,226,163,0.16)" strokeWidth="1" />
          <path d="M 470 42 L 474 52 L 466 52 Z" fill="rgba(242,169,0,0.55)" />
        </g>
        <line x1="250" y1="145" x2="625" y2="145" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <line x1="470" y1="0" x2="470" y2="355" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      </svg>

      <div className="site-container hero-content">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span>Kathmandu, Nepal</span>
              <span aria-hidden="true">·</span>
              <span>Nepal, Bhutan &amp; Tibet</span>
              <span aria-hidden="true">·</span>
              <span>Local Guides Since 2007</span>
            </p>

            <h1>
              <span className="hero-line-mask">
                <span className="hero-line-inner">Turn Himalayan Dreams</span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner">
                  into <em>Real Journeys.</em>
                </span>
              </span>
            </h1>

            <p className="hero-lead">
              Plan safe, thoughtfully paced treks and cultural expeditions across the
              Himalayas with licensed local leaders, transparent logistics, and calm
              care at every altitude.
            </p>

            <div className="hero-actions">
              <Link to="/treks" className="btn btn-secondary hero-primary-cta" data-magnetic="0.25">
                Explore all treks <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-hero-ghost" data-magnetic="0.25">
                Talk to an expert <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <aside
            ref={stageRef}
            className="hero-stage"
            aria-label="Interactive Himalayan trail altitude simulator"
          >
            <div className="hero-stage-head">
              <span className="hero-stage-label">
                <Compass size={14} aria-hidden="true" />
                Trail Altitude Simulator
              </span>
              <button
                type="button"
                className="hero-play-btn"
                onClick={() => setIsAutoPlaying((v) => !v)}
                aria-label={isAutoPlaying ? 'Pause route walkthrough' : 'Play route walkthrough'}
              >
                {isAutoPlaying ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
                <span>{isAutoPlaying ? 'Pause' : 'Walk route'}</span>
              </button>
            </div>

            <div className="hero-corridor-tabs" role="tablist" aria-label="Select Himalayan corridor">
              {corridors.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCorridor === idx}
                  className={`hero-corridor-tab ${activeCorridor === idx ? 'active' : ''}`}
                  onClick={() => handleSelectCorridor(idx)}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="hero-stage-metrics">
              <div>
                <span className="hero-metric-kicker">{waypoint.day} · {waypoint.place}</span>
                <div className="hero-metric-alt tabular-nums">
                  {displayAlt.toLocaleString()}<span>m</span>
                </div>
              </div>
              <div className="hero-metric-right">
                <span className="hero-metric-kicker">Effective O₂</span>
                <div className="hero-metric-o2 tabular-nums">{oxygenPercent}%</div>
              </div>
            </div>

            <div className="hero-elevation-chart">
              <svg viewBox="0 0 336 88" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="heroRidgeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F2A900" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#F2A900" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="78" x2="336" y2="78" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                <line x1="0" y1="46" x2="336" y2="46" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" strokeWidth="1" />
                <path ref={areaRef} d={`${selected.curve} L 326 82 L 10 82 Z`} fill="url(#heroRidgeGrad)" />
                <path
                  ref={pathRef}
                  d={selected.curve}
                  stroke="#FFE2A3"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Trekker position marker moved along curve via GSAP */}
                <g ref={trekkerDotRef}>
                  <circle r="9" fill="rgba(242,169,0,0.22)" />
                  <circle r="4.5" fill="#F2A900" stroke="#082B45" strokeWidth="1.5" />
                </g>
              </svg>

              <div className="hero-waypoint-btns" role="group" aria-label="Trail checkpoints">
                {selected.waypoints.map((wp, idx) => (
                  <button
                    key={wp.place}
                    type="button"
                    className={`hero-waypoint-btn ${activeWaypoint === idx ? 'active' : ''}`}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveWaypoint(idx);
                    }}
                  >
                    <span className="wp-name">{wp.place}</span>
                    <span className="wp-alt tabular-nums">{wp.alt}m</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="hero-stage-note">{waypoint.note}</p>

            <div className="hero-stage-foot">
              <span className="tabular-nums">{selected.duration} · {selected.season}</span>
              <Link to={`/treks/${selected.id}`} className="hero-stage-link">
                Full itinerary <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>
        </div>

        <form className="finder" onSubmit={handleSearch} aria-label="Find your trek">
          <div className="finder-field">
            <MapPin size={18} aria-hidden="true" />
            <div className="finder-field-inner">
              <label htmlFor="hero-region">Destination</label>
              <select
                id="hero-region"
                value={region}
                onChange={(event) => setRegion(event.target.value)}
              >
                <option value="All">All Regions</option>
                <option value="Everest">Everest Region</option>
                <option value="Annapurna">Annapurna Region</option>
                <option value="Langtang">Langtang Region</option>
                <option value="Manaslu">Manaslu Region</option>
                <option value="Mustang">Mustang Region</option>
              </select>
            </div>
          </div>

          <div className="finder-field">
            <Calendar size={18} aria-hidden="true" />
            <div className="finder-field-inner">
              <label htmlFor="hero-duration">Duration</label>
              <select
                id="hero-duration"
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
              >
                <option value="All">Any Duration</option>
                <option value="under-10">Up to 10 Days</option>
                <option value="10-15">10 – 15 Days</option>
                <option value="16-plus">16+ Days</option>
              </select>
            </div>
          </div>

          <div className="finder-field">
            <Activity size={18} aria-hidden="true" />
            <div className="finder-field-inner">
              <label htmlFor="hero-difficulty">Difficulty</label>
              <select
                id="hero-difficulty"
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
              >
                <option value="All">Any Pace</option>
                <option value="Moderate">Moderate</option>
                <option value="Challenging">Challenging</option>
                <option value="Strenuous">Strenuous</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-secondary finder-submit">
            <Search size={16} aria-hidden="true" /> Find a trek
          </button>
        </form>

        <div className="hero-quick-links">
          <span className="hero-quick-label">Direct trails:</span>
          {quickRoutes.map((route, index) => (
            <span key={route.to} className="hero-quick-item">
              {index > 0 && <span className="hero-quick-sep" aria-hidden="true">·</span>}
              <Link to={route.to}>{route.label}</Link>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;