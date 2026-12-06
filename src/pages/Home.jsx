import Hero from '../components/Hero';
import TrustSignals from '../components/TrustSignals';
import PopularTreks from '../components/PopularTreks';
import Regions from '../components/Regions';
import WhyChooseUs from '../components/WhyChooseUs';
import AboutCompany from '../components/AboutCompany';
import TrekkingServices from '../components/TrekkingServices';
import SafetyAltitude from '../components/SafetyAltitude';
import TravelGuide from '../components/TravelGuide';
import FixedDepartures from '../components/FixedDepartures';
import Testimonials from '../components/Testimonials';
import TrustAssociations from '../components/TrustAssociations';
import FAQ from '../components/FAQ';
import CustomTripCTA from '../components/CustomTripCTA';
import SEO from '../components/SEO';

const Home = () => {
  return (
    <main>
      <SEO title="Himalayan Treks and Tours in Nepal" description="Explore guided Nepal treks, Bhutan tours, Tibet journeys, luxury trips, peak climbs, and private Himalayan adventures with a trusted local team." path="/" />
      <Hero />
      <TrustSignals />
      <PopularTreks />
      <Regions />
      <WhyChooseUs />
      <AboutCompany />
      <TrekkingServices />
      <SafetyAltitude />
      <TravelGuide />
      <FixedDepartures />
      <Testimonials />
      <TrustAssociations />
      <FAQ />
      <CustomTripCTA />
    </main>
  );
};

export default Home;
