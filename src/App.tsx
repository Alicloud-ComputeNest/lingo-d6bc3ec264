import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import mockData from './mock.json';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <div className={`fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-900 to-dark-900 -z-10 ${scrolled ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}></div>
      
      <Navbar />
      <Hero />
      <Features features={mockData.features} />
      <Pricing pricingPlans={mockData.pricingPlans} />
      <Testimonials testimonials={mockData.testimonials} />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;