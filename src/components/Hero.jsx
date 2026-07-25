import './Hero.css';
import heroupdated from '../assets/images/heroupdated.png';

const WHATSAPP_NUMBER = '923315866667'; 

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="eyebrow">LEDs &middot;  LAPTOPS &middot; CHROMEBOOKS</span>
          <h1 className="hero-title">
            Power Your Space.
            <br />
            Light It. <span className="text-blue">Smart</span>-en It.
            <br />
            Compute Fast.
          </h1>
          <p className="hero-sub">
            Al-Azeem Traders brings you quality Brand LEDs, reliable
            Laptops, and dependable
            Chromebooks — genuine products, fair prices, fast delivery.
          </p>
          
          <div className="hero-actions">
            <a href="#catalog" className="btn btn-primary">Shop Now</a>
            
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="hero-visual">
         <img src={heroupdated} alt="LED lights, smart LEDs and Chromebooks" className="hero-image" />
        </div>
      </div>
    </section>
  );
}

export default Hero;