import { useState } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/config';
import '../styles/ContactPage.css';

function ContactPage() {
  const [enquiry, setEnquiry] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.email.trim() || !enquiry.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    SITE_CONFIG.officeAddress
  )}`;

  const whatsAppMsg = enquiry.message
    ? `Hello ${SITE_CONFIG.brandName}, my name is ${enquiry.name}. ${enquiry.message}`
    : `Hello ${SITE_CONFIG.brandName}, I have a general enquiry about your upcoming events.`;

  return (
    <div>
      <section className="events-page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Reach out for group bookings, corporate sponsorships, or general enquiries.</p>
        </div>
      </section>

      <div className="container contact-layout">
        <div className="contact-info-card">
          <h2>Organizer Details</h2>
          <ul className="contact-detail-list">
            <li>
              <strong>Office Address</strong>
              {SITE_CONFIG.officeAddress}
            </li>
            <li>
              <strong>Phone</strong>
              <a href={`tel:${SITE_CONFIG.displayPhone.replace(/\s/g, '')}`}>{SITE_CONFIG.displayPhone}</a>
            </li>
            <li>
              <strong>Email</strong>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </li>
            <li>
              <strong>Office Hours</strong>
              {SITE_CONFIG.officeHours}
            </li>
          </ul>

          <iframe
            title="Office Location Map"
            src={SITE_CONFIG.officeMapEmbedUrl}
            className="map-frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="directions-btn"
          >
            Get Directions ↗
          </a>
        </div>

        <div className="contact-form-card">
          <h2>Send an Enquiry</h2>

          {submitted ? (
            <div className="confirmation-card">
              <h3>Enquiry Ready to Send!</h3>
              <p className="confirmation-meta">
                Thanks, <strong>{enquiry.name}</strong>. Because this is a frontend demo,
                no email is sent automatically—click below to send your message directly via WhatsApp.
              </p>
              <a
                href={buildWhatsAppUrl(whatsAppMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link-btn"
              >
                Continue on WhatsApp
              </a>
              <button
                type="button"
                className="book-another-btn"
                onClick={() => {
                  setSubmitted(false);
                  setEnquiry({ name: '', email: '', message: '' });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Your name"
                  value={enquiry.name}
                  onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={80}
                  placeholder="you@example.com"
                  value={enquiry.email}
                  onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  required
                  maxLength={500}
                  placeholder="How can we help you?"
                  value={enquiry.message}
                  onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                />
                <small>{enquiry.message.length}/500</small>  
              </div>

              <button type="submit" className="booking-submit-btn">
                Submit Enquiry
              </button>

              <a
                href={buildWhatsAppUrl(whatsAppMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link-btn"
              >
                Chat Directly on WhatsApp
              </a>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactPage;