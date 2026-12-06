import { useRef } from 'react';
import { ArrowUpRight, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const stats = [
  { value: 19, suffix: '+', label: 'Years guiding in the Himalaya' },
  { value: 3700, suffix: '+', label: 'Independent traveler reviews' },
  { value: 5, suffix: '', label: 'Major Nepal trekking regions' },
  { value: 3, suffix: '', label: 'Himalayan countries: Nepal, Bhutan & Tibet' },
];

const pillars = [
  { label: 'Licensed Local Guides', Icon: Compass },
  { label: 'Sustainable Eco-Tourism', Icon: HeartHandshake },
  { label: '24/7 On-Trail Care', Icon: ShieldCheck },
];

const Manifesto = () => {
  const ref = useRef(null);

  useMotion(ref, (scope) => {
    scope.querySelectorAll('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count);
      const proxy = { v: 0 };
      el.textContent = '0';
      gsap.to(proxy, {
        v: end,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => {
          el.textContent = Math.round(proxy.v).toLocaleString();
        },
      });
    });

    gsap.fromTo(
      scope.querySelectorAll('.mf-stat-rule'),
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.05,
        ease: 'expo.inOut',
        stagger: 0.08,
        scrollTrigger: { trigger: scope.querySelector('.mf-stats'), start: 'top 92%', once: true },
      }
    );
  });

  return (
    <section className="mf" ref={ref} id="about" aria-labelledby="mf-title">
      <div className="site-container">
        <div className="mf-split">
          <div className="mf-media-col">
            <div className="mf-photo-main" data-reveal="clip">
              <img
                src="/images/home/basecamp-group.jpg"
                alt="Trekkers celebrating with their Nepali guide beside prayer flags at base camp"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="mf-photo-inset" data-parallax="10">
              <img
                src="/images/home/sunrise-viewpoint.jpg"
                alt="Nepali guide and trekker watching sunrise over Everest and Nuptse"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="mf-badge" aria-label="Government and tourism affiliations">
              <span className="mf-badge-dot" aria-hidden="true" />
              <span>Gov. Registered · NTB · TAAN · NMA Affiliated</span>
            </div>
          </div>

          <div className="mf-copy-col">
            <div className="mf-top">
              <span className="eyebrow" data-scramble>
                Our Story · Kathmandu, Nepal
              </span>
              <span className="mf-coords tabular-nums" data-scramble>
                27.7172° N · 85.3240° E
              </span>
            </div>

            <h2 id="mf-title" className="mf-heading" data-split="lines">
              Born in the Himalaya. <em>Built on Local Trust.</em>
            </h2>

            <div className="mf-prose" data-blur>
              <p>
                Founded by seasoned Nepalese mountain leaders in Thamel, Kathmandu, Eco
                Summit creates tailor-made and small-group expeditions across Nepal,
                Bhutan, and Tibet. From classic teahouse treks and peak climbs to
                cultural valley tours and helicopter flights, every route is led by
                government-licensed guides trained in wilderness first aid.
              </p>
              <p>
                We practice responsible eco-tourism that protects fragile alpine trails
                and keeps fair wages and lodge spending directly inside mountain
                villages—backed by transparent upfront pricing and 24/7 Kathmandu support.
              </p>
            </div>

            <div className="mf-chips">
              {pillars.map(({ label, Icon }) => (
                <span className="mf-chip" key={label}>
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                </span>
              ))}
            </div>

            <div className="mf-actions">
              <Link to="/about-us" className="btn btn-primary mf-cta" data-magnetic="0.25">
                <span>Read Our Story</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="mf-secondary-link">
                Meet our Kathmandu team <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <dl className="mf-stats">
          {stats.map((s) => (
            <div className="mf-stat" key={s.label}>
              <span className="mf-stat-rule" aria-hidden="true" />
              <dt className="mf-stat-label">{s.label}</dt>
              <dd className="mf-stat-value tabular-nums">
                <span data-count={s.value}>{s.value.toLocaleString()}</span>
                <span className="mf-stat-suffix">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Manifesto;
