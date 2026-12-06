import { useEffect, useRef } from 'react';
import { Route, Switch, useLocation } from 'wouter';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollProgressRidge from './components/ScrollProgressRidge';
import Home from './pages/Home';
import TrekList from './pages/TrekList';
import TrekDetail from './pages/TrekDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Destination from './pages/Destination';
import { gsap, prefersReducedMotion } from './lib/gsapConfig';

function App() {
  const [location] = useLocation();
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (prefersReducedMotion() || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0.92 },
        { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity,transform' }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen app-shell">
      <ScrollProgressRidge />
      <Header />
      <div ref={pageRef} className="page-transition-wrap">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/treks" component={TrekList} />
          <Route path="/treks/:id" component={TrekDetail} />
          <Route path="/destinations" component={Destination} />
          <Route path="/about-us" component={About} />
          <Route path="/contact" component={Contact} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

export default App;
