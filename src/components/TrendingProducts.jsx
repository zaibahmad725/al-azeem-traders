import './TrendingProducts.css';
import lap1 from '../assets/images/lap1.png';
import chromebook1 from '../assets/images/chromebook1.png';
import hero1 from '../assets/images/products/hero-1.jpeg';
import acermonitor from '../assets/images/acer-monitor.png';

const WHATSAPP_NUMBER = '923315866667';

const PRODUCTS = [
  {
    id: 'samsung-led',
    name: 'Samsung LED monitor',
    category: 'LEDs',
    price: 1499,
    oldPrice: 1899,
    accent: 'amber',
    badge: 'Best Seller',
    image: hero1,
  },
  {
    id: 'acer-led',
    name: 'Acer LED monitor',
    category: 'LEDs',
    price: 999,
    oldPrice: null,
    accent: 'cyan',
    badge: 'New',
    image: acermonitor,
  },
  {
    id: 'hp-laptops',
    name: 'HP Laptop',
    category: 'Laptops',
    price: 1299,
    oldPrice: 1599,
    accent: 'amber',
    badge: null,
    image: lap1,
  },
  {
    id: 'asus-chromebook',
    name: '11.6" Asus Chromebook 4GB/32GB',
    category: 'Chromebooks',
    price: 34999,
    oldPrice: 38999,
    accent: 'blue',
    badge: 'Limited Stock',
    image: chromebook1,
  },
];

function formatPKR(n) {
  return `Rs. ${n.toLocaleString('en-PK')}`;
}

function waLink(productName) {
  const msg = `Hi! I'm interested in the ${productName}. Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function TrendingProducts() {
  return (
    <section className="trending">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">TRENDING NOW</span>
          <h2>Popular this week</h2>
        </div>

        <div className="product-grid">
          {PRODUCTS.map((p) => (
            <div className="product-card" key={p.id}>
              <div className="product-thumb">
                    <img src={p.image} alt={p.name} className="product-image" />

                    {p.badge && (
                      <span className="product-badge">
                        {p.badge}
                      </span>
                    )}
                  </div>

              <div className="product-body">
                <span className="product-category">{p.category}</span>
                <h3>{p.name}</h3>

                <div className="product-price">
                  <span className="price-now">{formatPKR(p.price)}</span>
                  {p.oldPrice && (
                    <span className="price-old">{formatPKR(p.oldPrice)}</span>
                  )}
                </div>

                <a
                  href={waLink(p.name)}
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
      </div>
    </section>
  );
}

export default TrendingProducts;