import './Footer.css';
import { WhatsAppIcon, FacebookIcon, InstagramIcon, TikTokIcon } from './SocialIcons';

const WHATSAPP_NUMBER = '923315866667'; 
const YEAR = new Date().getFullYear();

const SOCIALS = [
  { label: 'WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: WhatsAppIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/share/198Ao2JzXy/?mibextid=wwXIfr', Icon: FacebookIcon }, 
  { label: 'Instagram', href: 'https://www.instagram.com/al.azeem.traders?igsh=MTJmMG9jNnY4dWlmeQ%3D%3D&utm_source=qr', Icon: InstagramIcon }, 
  { label: 'TikTok', href: 'https://www.tiktok.com/@al.azeem.traders?_r=1&_t=ZS-9820C9mKKcz', Icon: TikTokIcon }, 
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>
              Al-Azeem <span>Traders</span>
            </h3>
            <p>
              Quality Brand LEDs, reliable
              Laptops, and dependable
              Chromebooks — genuine products, fair prices, fast delivery.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#led">LEDs</a></li>
              <li><a href="#laptops">Laptops</a></li>
              <li><a href="#chromebooks">Chromebooks</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="#led">LEDs</a></li>
              <li><a href="#laptops">Laptops</a></li>
              <li><a href="#chromebooks">Chromebooks</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>📞 +92 3315866667</li>
              <li>📍 Lahore, Pakistan</li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>

            <div className="footer-socials">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="footer-social-link"
                >
                  <Icon className="footer-social-icon" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {YEAR} Al-Azeem Traders. All rights reserved.</p>
          <p>Designed and developed by Zewix Solutions</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;