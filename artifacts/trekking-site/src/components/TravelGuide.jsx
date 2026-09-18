const guides = [
  ['Nepal Visa & Entry', 'Most nationalities can obtain a tourist visa upon arrival at Kathmandu airport. Ensure your passport is valid for at least 6 months.'],
  ['Best Time to Trek', 'Spring (March-May) and Autumn (September-November) offer the most stable weather and clearest mountain views.'],
  ['What to Pack', 'Layered clothing is essential. Temperatures vary drastically from warm valleys to freezing high-altitude passes.'],
  ['Accommodation & Food', 'Tea houses offer basic rooms and hearty local meals like Dal Bhat, pasta, and potatoes along the major routes.'],
  ['Permits', 'We arrange all necessary TIMS cards, National Park permits, and Restricted Area permits before your trek begins.'],
  ['Currency & Payments', 'Bring cash in Nepalese Rupees for the trail. ATMs are scarce outside major cities like Kathmandu and Pokhara.'],
];

const TravelGuide = () => <section className="section section-paper" id="guide"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Before you go</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Practical<br /><em>Travel Guide.</em></h2></div><p className="section-intro">A few useful things to know before the trail begins.</p></div><div className="guide-grid">{guides.map(([title, desc], index) => <article className="guide-card" key={title}><span className="eyebrow">0{index + 1}</span><strong>{title}</strong><p>{desc}</p></article>)}</div></div></section>;

export default TravelGuide;