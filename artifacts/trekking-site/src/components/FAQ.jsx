import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  ['Do I need previous trekking experience?', 'For moderate treks like Langtang or Ghorepani, no previous experience is required, just a reasonable level of fitness. For challenging treks like Everest Base Camp or Manaslu, previous hiking experience is highly recommended.'],
  ['What happens in case of an emergency?', 'Our guides are trained in wilderness first aid and carry comprehensive medical kits. In case of severe altitude sickness or injury, we coordinate immediate helicopter evacuation, which is why comprehensive travel insurance is mandatory.'],
  ['Are the meals and drinking water safe?', 'Yes. Tea houses provide safe, freshly cooked meals. For drinking water, we recommend bringing a reusable bottle and water purification tablets or a UV filter to treat local tap or stream water, reducing plastic waste.'],
  ['How heavy will my backpack be?', 'If you hire a porter, you only need to carry a daypack (around 5-7 kg) with your daily essentials (water, camera, jacket, snacks). The porter will carry your main duffel bag (up to 15 kg).'],
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  return <section className="section section-paper"><div className="site-container"><div className="section-head"><div><span className="eyebrow">Good to know</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Frequently Asked<br /><em>Questions.</em></h2></div></div><div className="faq-list">{faqs.map(([question, answer], index) => { const isOpen = openIndex === index; return <div className="faq-item" key={question}><button className="faq-button" onClick={() => setOpenIndex(isOpen ? -1 : index)} aria-expanded={isOpen}>{question}<ChevronDown size={19} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', flex: '0 0 auto' }} /></button>{isOpen && <div className="faq-answer">{answer}</div>}</div>; })}</div></div></section>;
};

export default FAQ;