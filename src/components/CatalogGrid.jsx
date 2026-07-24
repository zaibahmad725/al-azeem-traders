import { useState, useEffect } from 'react';
import './CatalogGrid.css';
import acermonitor from '../assets/images/acer-monitor.png';
import hpled1 from '../assets/images/hp-led-1.png';
import dellp2422 from '../assets/images/dell-p2422.png';
import dellp2419 from '../assets/images/dell-p2419.png';
import lenovoimage from '../assets/images/lenovoimage.png';
import hp360 from '../assets/images/hp360.png';
import delllattitude from '../assets/images/dell-lattitude.jpeg';
import lenovothinkpad from '../assets/images/lenovo-thinkpad.jpeg';
import hpprobook from '../assets/images/hp-probook.jpeg';
import aceraspire from '../assets/images/acer-aspire.jpeg';
import chromebook1 from '../assets/images/chromebook1.png';

const WHATSAPP_NUMBER = '923315866667'; 

const CATALOG = [
  // LEDs
  { id: 'acer-monitor-24', name: 'Acer 24" LED Monitor', category: 'LEDs', price: 35000, oldPrice: 38000, accent: 'amber', image: acermonitor },
  { id: 'hp-monitor', name: 'HP 24" LED Monitor', category: 'LEDs', price: 29999, oldPrice: 32999, accent: 'amber', image: hpled1 },
  { id: 'hp-monitor-30', name: 'HP 30" LED Monitor', category: 'LEDs', price: 15000, oldPrice: 13500, accent: 'amber', image: hpled1 },
  { id: 'acer-monitor-30', name: 'Acer 30" LED Monitor', category: 'LEDs', price: 14000, oldPrice: 13500, accent: 'amber', image: acermonitor },
  { id: 'dell-monitor-24', name: 'Dell 24" LED Monitor', category: 'LEDs', price: 14000, oldPrice: 13500, accent: 'amber', image: dellp2422 },
  { id: 'dell-monitor-p2419', name: 'Dell P2419 24" LED Monitor', category: 'LEDs', price: 15000, oldPrice: 13500, accent: 'amber', image: dellp2419 },
  { id: 'lenovo-monitor', name: 'Lenovo LED Monitor', category: 'LEDs', price: 15000, oldPrice: 13500, accent: 'amber', image: lenovoimage },

  // Laptops
  { id: 'hp-laptop-360', name: 'HP 360 Touch', category: 'Laptops', price: 124999, oldPrice: 134999, accent: 'cyan', image: hp360 },
  { id: 'dell-laptop-lattitude', name: 'Dell Latitude ', category: 'Laptops', price: 99999, oldPrice: 109999, accent: 'cyan', image: delllattitude },
  { id: 'hp-probook-laptop', name: 'HP ProBook', category: 'Laptops', price: 114999, oldPrice: null, accent: 'cyan', image: hpprobook },
  { id: 'acer-aspire-laptop', name: 'Acer Aspire', category: 'Laptops', price: 114999, oldPrice: null, accent: 'cyan', image: aceraspire },
  { id: 'lenovo-thinkpad-laptop', name: 'Lenovo ThinkPad E14', category: 'Laptops', price: 114999, oldPrice: null, accent: 'cyan', image: lenovothinkpad },


  // Chromebooks
  { id: 'chromebook-11', name: '11.6" Chromebook 4GB/32GB', category: 'Chromebooks', price: 34999, oldPrice: 38999, accent: 'blue', image: chromebook1 },
  { id: 'chromebook-14', name: '14" Chromebook 8GB/64GB', category: 'Chromebooks', price: 49999, oldPrice: null, accent: 'blue', image: chromebook1 },
];

const TABS = ['All', 'LEDs', 'Laptops', 'Chromebooks'];

function formatPKR(n) {
  return `Rs. ${n.toLocaleString('en-PK')}`;
}

function waLink(productName) {
  const msg = `Hi! I'm interested in the ${productName}. Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function CatalogGrid() {
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      let matched = true;

      if (hash === '#catalog-leds') {
        setActiveTab('LEDs');
      } else if (hash === '#laptops') {
        setActiveTab('Laptops');
      } else if (hash === '#chromebooks') {
        setActiveTab('Chromebooks');
      } else {
        matched = false;
        setActiveTab('All');
      }

      if (matched) {
        document.getElementById('catalog')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    };

    handleHash();

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const filtered =
    activeTab === 'All'
      ? CATALOG
      : CATALOG.filter((product) => product.category === activeTab);

  return (
    <section id="catalog" className="catalog">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">FULL CATALOG</span>
          <h2>Browse all products</h2>
        </div>

        {activeTab === 'LEDs' && (
        <div className="catalog-note">
      <div className="catalog-note-track">
      <span className="catalog-note-text">
        📺 All LED monitors also available in <strong>32", 40", 50", 55" and 60"</strong> sizes — message us on WhatsApp for the size you need.
      </span>
      <span className="catalog-note-text" aria-hidden="true">
        📺 All LED monitors also available in <strong>32", 40", 50", 55" and 60"</strong> sizes — message us on WhatsApp for the size you need.
      </span>
    </div>
  </div>
)}

        <div className="catalog-tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`catalog-tab ${activeTab === tab ? 'catalog-tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered.map((product) => (
            <div className="product-card" key={product.id}>
              <div className={`product-thumb product-thumb--${product.accent} img-frame img-frame--4-3`}>
                {product.image ? (
                  <img src={product.image} alt={product.name} className="img-cover" />
                ) : (
                  <span>{product.name} Photo</span>
                )}
              </div>

              <div className="product-body">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>

                <div className="product-price">
                  <span className="price-now">{formatPKR(product.price)}</span>
                  {product.oldPrice && (
                    <span className="price-old">{formatPKR(product.oldPrice)}</span>
                  )}
                </div>

                <a
                  href={waLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  Purchase on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="catalog-empty">No products in this category yet.</p>
        )}
      </div>
    </section>
  );
}

export default CatalogGrid;