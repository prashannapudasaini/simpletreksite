import { useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const chapters = [
  {
    day: 'Day 02',
    place: 'Lukla → Phakding',
    alt: 2860,
    title: 'Into the Khumbu',
    text: 'A short mountain flight lands you in Lukla. The first days follow the Dudh Kosi river over long suspension bridges strung with prayer flags, walking just three to four hours to let your body settle.',
    facts: ['Sagarmatha National Park permit', 'Porter for every two trekkers'],
    image: '/images/home/bridge.jpg',
    alt_text: 'Two trekkers crossing a suspension bridge with prayer flags over the Dudh Kosi gorge',
  },
  {
    day: 'Day 03–04',
    place: 'Namche Bazaar',
    alt: 3440,
    title: 'Namche, the Sherpa capital',
    text: 'Two nights in the horseshoe-shaped trading town. On the rest day we hike above the village for a first look at Everest and Ama Dablam, then return to sleep lower: climb high, sleep low.',
    facts: ['First acclimatization day', 'Bakeries, gear shops & ATMs'],
    image: '/images/home/namche.jpg',
    alt_text: 'Namche Bazaar village amphitheatre with colorful roofs below snow peaks',
  },
  {
    day: 'Day 05–07',
    place: 'Tengboche → Dingboche',
    alt: 4410,
    title: 'Above the treeline',
    text: 'Past Tengboche Monastery the forest gives way to stone-walled yak pastures. A second rest day in Dingboche includes a slow hike towards Nangkartshang for views of Makalu and Lhotse.',
    facts: ['Second acclimatization day', 'Daily oxygen saturation checks'],
    image: '/images/home/acclimatize.jpg',
    alt_text: 'Small group of trekkers walking slowly on a stone-walled alpine trail near Dingboche',
  },
  {
    day: 'Day 08–09',
    place: 'Lobuche → Gorak Shep',
    alt: 5164,
    title: 'Evenings by the yak-dung stove',
    text: 'High teahouses are simple and warm. Your guide checks in over dinner, adjusts the next day’s start time to the weather and keeps the plan flexible. Safety always comes before the schedule.',
    facts: ['Everest Base Camp visit', 'Flexible turnaround rules'],
    image: '/images/home/teahouse.jpg',
    alt_text: 'Stone teahouse lodge with warm lit windows at dusk beneath a snow peak',
  },
  {
    day: 'Day 10',
    place: 'Kala Patthar',
    alt: 5545,
    title: 'Sunrise over Everest',
    text: 'A pre-dawn climb to Kala Patthar rewards you with the classic close-up of Everest, Nuptse and the Khumbu Glacier glowing gold. Then the long, easy descent begins.',
    facts: ['Highest point of the trek', 'Descent via Pheriche'],
    image: '/images/home/sunrise-viewpoint.jpg',
    alt_text: 'Guide and trekker on a rocky ridge at sunrise looking towards Everest',
  },
];

// Elevation profile (viewBox 0 0 100 300) drawn top to bottom alongside the story.
const PROFILE = 'M 20 6 C 24 40, 42 52, 38 72 S 30 110, 52 132 S 70 170, 58 196 S 66 236, 78 252 S 86 280, 84 294';

const JourneyStory = () => {
  const ref = useRef(null);

  useMotion(ref, (scope) => {
    const figures = gsap.utils.toArray(scope.querySelectorAll('.story-figure'));
    const steps = gsap.utils.toArray(scope.querySelectorAll('.story-step'));
    const readout = scope.querySelector('.story-readout-alt');
    const readoutPlace = scope.querySelector('.story-readout-place');
    const path = scope.querySelector('.story-profile-line');
    const proxy = { alt: chapters[0].alt };
    let active = 0;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      gsap.set(figures, { opacity: 0, scale: 1.08 });
      gsap.set(figures[0], { opacity: 1, scale: 1 });
      steps[0].classList.add('is-active');

      const show = (i) => {
        if (i === active) return;
        const prev = active;
        active = i;
        steps.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
        // Cinematic crossfade: incoming settles from a slight zoom, outgoing drifts on
        gsap.to(figures[prev], { opacity: 0, scale: 1.04, duration: 0.9, ease: 'power2.inOut', overwrite: true });
        gsap.fromTo(
          figures[i],
          { opacity: 0, scale: 1.1 },
          { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out', overwrite: true }
        );
        readoutPlace.textContent = `${chapters[i].day} · ${chapters[i].place}`;
        gsap.to(proxy, {
          alt: chapters[i].alt,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: true,
          onUpdate: () => {
            readout.textContent = Math.round(proxy.alt).toLocaleString();
          },
        });
      };

      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && show(i),
        });
      });

      // SVG path drawing tied to scroll through the chapters
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: scope.querySelector('.story-steps'),
          start: 'top 55%',
          end: 'bottom 55%',
          scrub: 0.6,
        },
      });

      return () => {
        figures.forEach((f) => gsap.set(f, { clearProps: 'opacity,transform' }));
        steps.forEach((s) => s.classList.remove('is-active'));
        active = 0;
      };
    });
    return () => mm.revert();
  });

  return (
    <section className="story" ref={ref} aria-labelledby="story-title">
      <div className="site-container story-head">
        <span className="eyebrow">How a journey unfolds</span>
        <h2 id="story-title" className="story-title" data-split="lines">
          Fourteen days in the Khumbu, <em>one careful step at a time.</em>
        </h2>
        <p className="story-intro" data-blur>
          Follow our classic Everest Base Camp itinerary. Every Eco Summit trek is
          built the same way: gentle first days, planned rest days, and guides who
          read the mountain and the people walking it.
        </p>
      </div>

      <div className="site-container story-grid">
        <div className="story-visual" aria-hidden="true">
          <div className="story-frame">
            {chapters.map((c) => (
              <figure className="story-figure" key={c.title}>
                <img src={c.image} alt="" loading="lazy" decoding="async" />
              </figure>
            ))}
            <div className="story-readout">
              <span className="story-readout-place">{`${chapters[0].day} · ${chapters[0].place}`}</span>
              <span className="story-readout-num tabular-nums">
                <span className="story-readout-alt">{chapters[0].alt.toLocaleString()}</span>
                <small>m</small>
              </span>
            </div>
          </div>
          <svg className="story-profile" viewBox="0 0 100 300" preserveAspectRatio="none">
            <path className="story-profile-base" d={PROFILE} />
            <path className="story-profile-line" d={PROFILE} />
          </svg>
        </div>

        <ol className="story-steps">
          {chapters.map((c, i) => (
            <li className="story-step" key={c.title}>
              <figure className="story-step-media" data-reveal="clip">
                <img src={c.image} alt={c.alt_text} loading="lazy" decoding="async" />
              </figure>
              <div className="story-step-meta tabular-nums">
                <span className="story-step-num">0{i + 1}</span>
                <span>{c.day} · {c.place}</span>
                <span className="story-step-alt">{c.alt.toLocaleString()}m</span>
              </div>
              <h3 className="story-step-title">{c.title}</h3>
              <p className="story-step-text">{c.text}</p>
              <ul className="story-step-facts">
                {c.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default JourneyStory;
