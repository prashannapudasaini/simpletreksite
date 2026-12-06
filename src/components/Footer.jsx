import { Link } from 'wouter';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => (
  <footer className="site-footer">
    <div className="site-container">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand-mark">
            <img className="brand-logo" src={logo} alt="Eco Summit logo" />
            <span className="brand-word">Eco Summit<small>Himalayan journeys</small></span>
          </Link>
          <p>We create authentic Himalayan journeys with local expertise, experienced guides, and genuine hospitality. Discover Nepal safely, comfortably, and memorably.</p>
          <Link to="/contact" className="text-link" style={{ color: 'var(--brass-soft)' }}>Talk to a trek expert <ArrowUpRight size={15} /></Link>
        </div>
        <div>
          <h3 className="footer-title">Explore</h3>
          <div className="footer-links">
            <Link to="/treks">All treks</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/about-us">Our story</Link>
            <Link to="/contact">Contact us</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Regions</h3>
          <div className="footer-links">
            <Link to="/treks">Everest region</Link>
            <Link to="/treks">Annapurna region</Link>
            <Link to="/treks">Langtang region</Link>
            <Link to="/treks">Manaslu region</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Find us</h3>
          <div className="footer-contact">
            <span><MapPin size={15} /> Nayabazar, Kathmandu, Nepal</span>
            <span><Phone size={15} /> +977 9851142116</span>
            <span><Mail size={15} /> info@nepalhightrek.com</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Eco Summit Trekking & Himalayan Adventures</span>
        <span>Registered in Nepal · Privacy · Terms</span>
      </div>
    </div>
  </footer>
);

export default Footer;