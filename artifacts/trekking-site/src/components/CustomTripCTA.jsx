import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';

const CustomTripCTA = () => <section className="section section-white" id="plan"><div className="site-container"><div className="cta-panel"><div><span className="eyebrow">Not sure which trek is right for you?</span><h2 className="section-heading" style={{ marginTop: '.8rem' }}>Not Sure Which Trek<br /><em>Is Right for You?</em></h2></div><div><p>Tell us your travel dates, experience, fitness level and interests. Our team can help you identify suitable routes and build a practical itinerary.</p><div className="cta-actions"><Link to="/contact" className="btn btn-primary">Talk to a trek expert <ArrowUpRight size={15} /></Link><Link to="/contact" className="btn btn-outline">Request an itinerary</Link></div></div></div></div></section>;

export default CustomTripCTA;