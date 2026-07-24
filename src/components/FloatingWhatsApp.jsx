import './FloatingWhatsApp.css';
import { WhatsAppIcon } from './SocialIcons';

const WHATSAPP_NUMBER = '923315866667'; 

function FloatingWhatsApp() {
  const msg = "Hi! I'd like to know more about your products.";
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="floating-whatsapp-icon" />
    </a>
  );
}

export default FloatingWhatsApp;