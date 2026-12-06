import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Mail, Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Treks', path: '/treks' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Contact', path: '/contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span><Mail size={12} aria-hidden="true" /> info@nepalhightrek.com</span>
          <span>Local knowledge. Thoughtful pacing. Clear advice.</span>
          <span className="tabular-nums"><Phone size={12} aria-hidden="true" /> +977 9851142116</span>
        </div>
      </div>
      <div className="site-container nav-row">
        <Link to="/" className="brand-mark" aria-label="Eco Summit home">
          <img className="brand-logo" src={logo} alt="Eco Summit logo" />
          <span className="brand-word">Eco Summit<small>Himalayan journeys</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className={location === item.path ? 'active' : ''}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="btn btn-primary nav-cta">
          Plan a journey <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <div className={`site-container mobile-menu ${open ? 'open' : ''}`}>
        {navItems.map((item) => (
          <Link key={item.path} to={item.path}>
            {item.label}
            <ArrowUpRight size={15} />
          </Link>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
          Plan a journey <ArrowUpRight size={15} />
        </Link>
      </div>
    </header>
  );
};

export default Header;