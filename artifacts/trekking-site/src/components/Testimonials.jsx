const reviews = [
  { name: 'Sarah Jenkins', country: 'United Kingdom', trek: 'Everest Base Camp Trek', review: 'The local guides were incredibly knowledgeable and prioritized our safety above all. The acclimatization days were perfectly placed.' },
  { name: 'David Chen', country: 'Australia', trek: 'Annapurna Circuit', review: 'A breathtaking experience. The team handled all logistics, permits, and accommodation seamlessly. Highly recommend this authentic local agency.' },
  { name: 'Emma Mueller', country: 'Germany', trek: 'Langtang Valley Trek', review: 'Very clear communication before the trip and excellent support during the trek. It felt like we were traveling with friends rather than a company.' },
];

const Testimonials = () => <section className="section section-forest"><div className="site-container"><div className="section-head"><div><span className="eyebrow">From the trail</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>What Our<br /><em>Travelers Say.</em></h2></div></div><div className="testimonial-grid">{reviews.map((review) => <article className="testimonial" key={review.name}><blockquote>“{review.review}”</blockquote><footer>{review.name} · {review.country}<br />{review.trek}</footer></article>)}</div></div></section>;

export default Testimonials;