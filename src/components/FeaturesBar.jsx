import './FeaturesBar.css';

const FEATURES = [
  
  {
    id: 'genuine',
    icon: '✅',
    title: 'Genuine Products',
    desc: '100% authentic, quality checked',
  },
  {
    id: 'whatsapp',
    icon: '💬',
    title: 'Order on WhatsApp',
    desc: 'Fast replies, easy checkout',
  },
  {
    id: 'support',
    icon: '🛠️',
    title: 'After-Sales Support',
    desc: 'We\'re here if something goes wrong',
  },
];

function FeaturesBar() {
  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div className="feature-item" key={f.id}>
              <span className="feature-icon">{f.icon}</span>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesBar;