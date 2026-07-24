import './Sidebar.css';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './SocialIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'LEDs', href: '#catalog-leds' },
  { label: 'Laptops', href: '#laptops' },
  { label: 'ChromeBooks', href: '#chromebooks' },
  { label: 'Contact Us', href: '#contact' },
];

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/share/198Ao2JzXy/?mibextid=wwXIfr', Icon: FacebookIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/al.azeem.traders?igsh=MTJmMG9jNnY4dWlmeQ%3D%3D&utm_source=qr', Icon: InstagramIcon },
  { label: 'TikTok', href: 'https://www.tiktok.com/@al.azeem.traders?_r=1&_t=ZS-9820C9mKKcz', Icon: TikTokIcon },
];

const WHATSAPP_NUMBER = '923315866667';

function handleNavClick(e, href, onClose) {
  e.preventDefault();
  const targetId = href.replace('#', '');

  if (window.location.hash === href) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = href;
  }

  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onClose();
}

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="sidebar-head">
          <span className="logo">
            Al-Azeem <span className="logo-accent">Traders</span>
          </span>
          <button className="sidebar-close" aria-label="Close menu" onClick={onClose}>
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => handleNavClick(e, link.href, onClose)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="sidebar-whatsapp"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp
        </a>

        <div className="sidebar-socials">
          <span className="sidebar-socials-label">Follow Us</span>
          <div className="sidebar-socials-links">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="sidebar-social-link"
              >
                <Icon className="sidebar-social-icon" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;