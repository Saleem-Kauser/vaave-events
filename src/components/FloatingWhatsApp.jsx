import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config';

function FloatingWhatsApp() {
  const message = `Hello ${SITE_CONFIG.brandName}, I have a question about your upcoming events.`;

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat on WhatsApp"
    >
      WhatsApp Us
    </a>
  );
}

export default FloatingWhatsApp;