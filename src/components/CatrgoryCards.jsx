import './CategoryCards.css';
import hpLed1 from '../assets/images/hp-led-1.png';
import lap1 from '../assets/images/lap1.png';
import chromebook1 from '../assets/images/chromebook1.png';
const CATEGORIES = [
  {
    id: 'catalog-leds',
    label: 'LEDs',
    tag: 'PANELS , MONITORS',
    desc: 'Bright, energy-efficient LED monitors for home and commercial use.',
    accent: 'amber',
    image: hpLed1,
    // TODO: replace with <img src="/assets/category-led.jpg" alt="LED Lights" />
  },
  {
    id: 'laptops',
    label: 'Laptops',
    tag: 'POWERFUL · PORTABLE · RELIABLE',
    desc: 'High-performance laptops for work, study, and entertainment.',
    accent: 'cyan',
    image: lap1,
  },
  {
    id: 'chromebooks',
    label: 'Chromebooks',
    tag: 'LAPTOPS · FAST · RELIABLE',
    desc: 'Lightweight, reliable Chromebooks for school, work and everyday use.',
    accent: 'blue',
    image: chromebook1,
  },
];

function CategoryCards() {
  return (
    <section className="categories">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">SHOP BY CATEGORY</span>
          <h2>What are you looking for?</h2>
        </div>



        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <a href={`#${cat.id}`} key={cat.id} className="category-card">
              <div className={`category-thumb category-thumb--${cat.accent}`}>
              {cat.image ? (
              <img src={cat.image} alt={cat.label} className="category-image" />
                      ) : (
              <span>{cat.label} Photo</span>
                 )}
                    </div>



              <div className="category-body">
                <span className="category-tag">{cat.tag}</span>
                <h3>{cat.label}</h3>
                <p>{cat.desc}</p>
                <span className="category-cta">Shop Now →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryCards;