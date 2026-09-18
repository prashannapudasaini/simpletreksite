import { Route, Switch } from 'wouter';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import TrekList from './pages/TrekList';
import TrekDetail from './pages/TrekDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Destination from './pages/Destination';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
        <Header />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/treks" component={TrekList} />
          <Route path="/treks/:id" component={TrekDetail} />
          <Route path="/destinations" component={Destination} />
          <Route path="/about-us" component={About} />
          <Route path="/contact" component={Contact} />
        </Switch>
        <Footer />
      </div>
  );
}

export default App;
