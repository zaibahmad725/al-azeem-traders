import './PromoBanner.css';

const PROMOS = [
  {
    id: 'led',
    eyebrow: 'LIMITED TIME',
    title: 'LEDs up to 30% off',
    desc: 'App-controlled lighting, voice-ready, easy setup. Grab the deal before stock runs out.',
    cta: 'Shop LEDs',
    href: 'led',
    theme: 'dark',
    icon: '⚡',
  },
  {
    id: 'laptops-new',
    eyebrow: 'JUST ARRIVED',
    title: 'New Laptops in stock',
    desc: 'Powerful performance, sleek design, and long battery life — perfect for work or play.',
    cta: 'Shop Laptops',
    href: 'laptops',
    theme: 'light',
    icon: '💻',
  },
];

function PromoBanner() {
  return (
    <section className="promo">
      <div className="container">
        <div className="promo-grid">
          {PROMOS.map((p) => (
            <div className={`promo-card promo-card--${p.theme}`} key={p.id}>
              <span className="promo-icon">{p.icon}</span>
              <span className="promo-eyebrow">{p.eyebrow}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <a href={p.href} className="promo-cta">
                {p.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;