import { useState } from 'react';
import { ArrowUpRight, Calendar, Compass, Mountain, ShieldCheck, Thermometer } from 'lucide-react';
import { Link } from 'wouter';
import { treks } from '../../data/treks';

const seasons = [
  { id: 'spring', label: 'Spring', months: 'Mar–May' },
  { id: 'autumn', label: 'Autumn', months: 'Sep–Nov' },
  { id: 'winter', label: 'Winter', months: 'Dec–Feb' },
  { id: 'monsoon', label: 'Monsoon', months: 'Jun–Aug' },
];

const paces = [
  { id: 'short', label: '7–10 Days' },
  { id: 'mid', label: '12–15 Days' },
  { id: 'long', label: '16+ Days' },
];

const routeMatrix = {
  spring: {
    short: {
      trekId: 'mardi-himal',
      sky: 'Blooming red rhododendron forests and warm ridge mornings.',
      temp: '1°C to 8°C',
      acclim: 'Built-in forest ascent',
      permits: 'ACAP + TIMS',
    },
    mid: {
      trekId: 'annapurna-base-camp',
      sky: 'Clear amphitheatre views beneath Annapurna I and Machhapuchhre.',
      temp: '-4°C to 5°C',
      acclim: 'Gradual stair & valley gain',
      permits: 'ACAP + TIMS',
    },
    long: {
      trekId: 'manaslu-circuit',
      sky: 'Stable snow conditions across Larkya La with quiet teahouse valleys.',
      temp: '-8°C to 2°C',
      acclim: '2 planned rest days',
      permits: 'MCAP + ACAP + RAP',
    },
  },
  autumn: {
    short: {
      trekId: 'langtang-valley',
      sky: 'Crisp post-monsoon skies beneath Langtang Lirung glaciers.',
      temp: '-4°C to 6°C',
      acclim: '1 Kyanjin Gompa rest day',
      permits: 'Langtang NP + TIMS',
    },
    mid: {
      trekId: 'everest-base-camp',
      sky: 'Dry mountain air and sharp sunrise light on Everest and Ama Dablam.',
      temp: '-10°C to 2°C',
      acclim: '2 rest days (Namche & Dingboche)',
      permits: 'Sagarmatha NP + Khumbu',
    },
    long: {
      trekId: 'everest-three-passes',
      sky: 'Peak visibility for crossing Kongma La, Cho La, and Renjo La.',
      temp: '-13°C to -1°C',
      acclim: '3 staged rest days',
      permits: 'Sagarmatha NP + Khumbu',
    },
  },
  winter: {
    short: {
      trekId: 'mardi-himal',
      sky: 'Quiet trails, uncrowded lodges, and crisp morning horizons.',
      temp: '-6°C to 4°C',
      acclim: 'Flexible low-camp stops',
      permits: 'ACAP + TIMS',
    },
    mid: {
      trekId: 'langtang-valley',
      sky: 'Bright midday sunshine along Tamang villages and snow-dusted pines.',
      temp: '-8°C to 3°C',
      acclim: '1 Kyanjin Gompa rest day',
      permits: 'Langtang NP + TIMS',
    },
    long: {
      trekId: 'tsum-valley',
      sky: 'Lower-elevation Tibetan monasteries stay open and snow-free longer.',
      temp: '-5°C to 4°C',
      acclim: 'Steady river-gorge pacing',
      permits: 'MCAP + Tsum RAP',
    },
  },
  monsoon: {
    short: {
      trekId: 'langtang-valley',
      sky: 'Lush green alpine meadows and active mountain waterfalls.',
      temp: '4°C to 12°C',
      acclim: '1 Kyanjin Gompa rest day',
      permits: 'Langtang NP + TIMS',
    },
    mid: {
      trekId: 'upper-mustang',
      sky: 'Dry Himalayan rain-shadow corridor with dramatic ochre canyon skies.',
      temp: '5°C to 14°C',
      acclim: 'Gentle plateau gain',
      permits: 'Upper Mustang RAP + ACAP',
    },
    long: {
      trekId: 'annapurna-circuit',
      sky: 'Northern Manang & Mustang valleys stay sheltered from heavy rain.',
      temp: '2°C to 11°C',
      acclim: '2 rest days (Manang)',
      permits: 'ACAP + TIMS',
    },
  },
};

const TrekPlannerWidget = () => {
  const [season, setSeason] = useState('autumn');
  const [pace, setPace] = useState('mid');

  const config = routeMatrix[season][pace];
  const trek = treks.find((t) => t.id === config.trekId) || treks[0];

  return (
    <div className="czp" aria-label="Interactive seasonal trek matcher">
      <div className="czp-controls">
        <div className="czp-group">
          <span className="czp-label">
            <Calendar size={12} aria-hidden="true" />
            Select Season
          </span>
          <div className="czp-pills" role="tablist" aria-label="Trekking season">
            {seasons.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={season === s.id}
                className={`czp-pill ${season === s.id ? 'is-active' : ''}`}
                onClick={() => setSeason(s.id)}
              >
                <span>{s.label}</span>
                <small>{s.months}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="czp-group">
          <span className="czp-label">
            <Compass size={12} aria-hidden="true" />
            Trip Length
          </span>
          <div className="czp-pills czp-pills-pace" role="tablist" aria-label="Trip duration">
            {paces.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={pace === p.id}
                className={`czp-pill ${pace === p.id ? 'is-active' : ''}`}
                onClick={() => setPace(p.id)}
              >
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="czp-result" aria-live="polite">
        <div className="czp-result-top">
          <span className="czp-region">{trek.region} Region · {trek.duration}</span>
          <span className="czp-price tabular-nums">From {trek.price}</span>
        </div>

        <h3 className="czp-trek-title">{trek.shortTitle}</h3>
        <p className="czp-sky">{config.sky}</p>

        <dl className="czp-telemetry">
          <div className="czp-stat">
            <dt><Mountain size={12} aria-hidden="true" /> Max Altitude</dt>
            <dd className="tabular-nums">{trek.altitude}</dd>
          </div>
          <div className="czp-stat">
            <dt><Thermometer size={12} aria-hidden="true" /> Night Temp</dt>
            <dd className="tabular-nums">{config.temp}</dd>
          </div>
          <div className="czp-stat">
            <dt><ShieldCheck size={12} aria-hidden="true" /> Acclimatization</dt>
            <dd>{config.acclim}</dd>
          </div>
          <div className="czp-stat">
            <dt>Permits</dt>
            <dd>{config.permits}</dd>
          </div>
        </dl>

        <div className="czp-actions">
          <Link to={`/treks/${trek.id}`} className="btn btn-secondary czp-btn">
            Explore itinerary <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="czp-custom-link">
            Customize dates <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TrekPlannerWidget;
