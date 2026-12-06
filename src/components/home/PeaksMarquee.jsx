const peaks = [
  ['Everest', '8,849m'],
  ['Lhotse', '8,516m'],
  ['Makalu', '8,485m'],
  ['Cho Oyu', '8,188m'],
  ['Manaslu', '8,163m'],
  ['Annapurna I', '8,091m'],
  ['Ama Dablam', '6,812m'],
  ['Machhapuchhre', '6,993m'],
  ['Langtang Lirung', '7,227m'],
];

const Row = ({ hidden }) => (
  <div className="pm-group" aria-hidden={hidden || undefined}>
    {peaks.map(([name, alt]) => (
      <span className="pm-item" key={name}>
        <span className="pm-name">{name}</span>
        <span className="pm-alt tabular-nums">{alt}</span>
        <svg className="pm-star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" />
        </svg>
      </span>
    ))}
  </div>
);

/** Infinite GPU-composited marquee showcasing major Himalayan peaks. */
const PeaksMarquee = () => (
  <section className="pm" aria-label="Himalayan peaks seen on our routes">
    <div className="pm-track">
      <Row />
      <Row hidden />
    </div>
  </section>
);

export default PeaksMarquee;
