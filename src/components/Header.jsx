import { useState, useEffect, useRef } from 'react';
import './Header.css';
import logo from '../assets/final.png';
import { WhatsAppIcon } from './SocialIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'LEDs', href: '#catalog-leds' },
  { label: 'Laptops', href: '#laptops' },
  { label: 'ChromeBooks', href: '#chromebooks' },
  { label: 'Contact Us', href: '#contact' },
];

const WHATSAPP_NUMBER = '923315866667';

function handleNavClick(e, href) {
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
}

function Header({ onMenuClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;

      setScrolled(currentY > 16);

      if (currentY > lastScrollY.current && currentY > 120) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}>
        <div className="container header-inner">
          <button
            className="hamburger"
            aria-label="Open menu"
            onClick={onMenuClick}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <a href="#home" className="logo" onClick={(e) => handleNavClick(e, '#home')}>
            <img src={logo} alt="Al-Azeem Traders" className="logo-image" />
            <span className="logo-pulse" aria-hidden="true"></span>
          </a>

          <nav className="nav-desktop">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className="whatsapp-btn-mobile"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="whatsapp-btn-mobile-icon" />
          </a>

          <a
            className="whatsapp-btn"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </header>

      {/* Floating hamburger — only visible on mobile, only when main header is hidden */}
      <button
        className={`hamburger-floating ${hidden ? 'is-visible' : ''}`}
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </>
  );
}

export default Header;