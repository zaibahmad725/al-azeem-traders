import { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import SectionDivider from './components/SectionDivider';
import FeaturesBar from './components/FeaturesBar';
import CategoryCards from './components/CatrgoryCards';
import TrendingProducts from './components/TrendingProducts';
import PromoBanner from './components/PromoBanner';
import CatalogGrid from './components/CatalogGrid';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import ContactSection from './components/ContactSection';
import './index.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main>
        <Hero />
        <SectionDivider />
        <FeaturesBar />
        <CategoryCards />
        <TrendingProducts />
        <PromoBanner />
        <CatalogGrid />
        <ContactSection />
        <FloatingWhatsApp />
        <Footer />
      </main>
    </>
  );
}

export default App;