export const SITE_CONFIG = {
  brandName: 'Vaave Events',
  tagline: 'Modern Corporate Events, Workshops & Training Programs',
  // Replace with your own test number (with country code, no + or spaces) when testing WhatsApp
  whatsappNumber: '919000000000',
  displayPhone: '+91 90000 00000',
  email: 'events@vaave-demo.com',
  officeName: 'Vaave Events HQ (Demo)',
  officeAddress: 'Guindy Industrial Estate, Chennai, Tamil Nadu 600032',
  officeMapEmbedUrl:
    'https://www.google.com/maps?q=Guindy+Industrial+Estate+Chennai&output=embed',
  officeHours: 'Mon – Fri, 09:30 AM – 06:30 PM IST',
};

// Reusable helper so every WhatsApp button builds a clean, safe URL
export function buildWhatsAppUrl(message, phone = SITE_CONFIG.whatsappNumber) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}