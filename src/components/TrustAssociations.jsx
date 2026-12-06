const items = [
  'Professional standards',
  'Licensed local guides',
  'Responsible tourism',
  '24/7 trip support',
  'Secure booking',
];

const TrustAssociations = () => (
  <section className="trust-marquee-section" aria-label="Standards and associations">
    <div className="trust-marquee-track">
      {[0, 1].map((dup) => (
        <div className="trust-marquee-group" key={dup} aria-hidden={dup === 1}>
          {items.map((item) => (
            <span className="trust-marquee-item" key={`${dup}-${item}`}>
              {item}
              <span className="trust-marquee-sep" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </section>
);

export default TrustAssociations;