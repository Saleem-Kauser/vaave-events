import { useRef, useState } from 'react';
import { buildWhatsAppUrl } from '../data/config';
import '../styles/BookingForm.css';

const FIELD_ORDER = ['name', 'email', 'phone', 'tickets'];

function buildBookingMessage(record, event) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
  return [
    `Hello, I'd like to confirm my registration enquiry on Vaave Events:`,
    `Enquiry ID: ${record.bookingId}`,
    `Event: ${record.eventTitle}`,
    `Date: ${formattedDate}`,
    `Venue: ${event.venue}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
    `Tickets: ${record.tickets}`,
    `Estimated Total: ${record.totalAmount === 0 ? 'Free' : `₹${record.totalAmount.toLocaleString('en-IN')}`}`,
  ].join('\n');
}

function BookingForm({ event, availableSeats, onBookingComplete }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tickets: 1,
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  // Stores direct references to the input DOM elements so we can scroll & focus them
  const fieldRefs = useRef({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'tickets' ? Number(value) : value,
    }));
    // Clear error for the field as soon as user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!Number.isInteger(formData.tickets) || formData.tickets < 1 || formData.tickets > availableSeats) {
      newErrors.tickets = `Choose between 1 and ${availableSeats} tickets.`;
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      // Find the first invalid field from top to bottom and scroll straight to it
      const firstInvalidField = FIELD_ORDER.find((field) => validationErrors[field]);
      const targetEl = fieldRefs.current[firstInvalidField];

      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.focus({ preventScroll: true });
      }
      return;
    }

    const bookingId = `VV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const totalAmount = event.price * formData.tickets;

    const bookingRecord = {
      bookingId,
      eventId: event.id,
      eventTitle: event.title,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      tickets: formData.tickets,
      totalAmount,
      createdAt: new Date().toISOString(),
    };

    onBookingComplete(formData.tickets);
    setConfirmation(bookingRecord);
    setErrors({});
    setFormData({ name: '', email: '', phone: '', tickets: 1 });

    window.open(
      buildWhatsAppUrl(
        buildBookingMessage(bookingRecord, event),
        event.organizer?.whatsappNumber
      ),
      '_blank',
      'noopener,noreferrer'
    );
  };

  if (confirmation) {
    const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const whatsAppMessage = buildBookingMessage(confirmation, event);

    return (
      <div className="confirmation-card">
        <h3>Registration Enquiry Received!</h3>
        <div>
          <span className="confirmation-id">{confirmation.bookingId}</span>
        </div>
        <p className="confirmation-meta">
          Thanks, <strong>{confirmation.name}</strong>! Your enquiry for{' '}
          <strong>{confirmation.tickets}</strong>{' '}
          {confirmation.tickets === 1 ? 'seat' : 'seats'} is saved in this demo.
          <br />
          <strong>Event:</strong> {confirmation.eventTitle}
          <br />
          <strong>Date:</strong> {formattedDate} · {event.time}
          <br />
          <strong>Venue:</strong> {event.venue}
        </p>

        <a
          href={buildWhatsAppUrl(whatsAppMessage, event.organizer?.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-link-btn"
        >
          Confirm via WhatsApp →
        </a>

        <button
          type="button"
          className="book-another-btn"
          onClick={() => setConfirmation(null)}
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const totalCost = event.price * (formData.tickets || 0);
  const errorCount = Object.keys(errors).length;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="booking-name">Full Name</label>
        <input
          ref={(el) => {
            fieldRefs.current.name = el;
          }}
          id="booking-name"
          name="name"
          type="text"
          maxLength={80}
          placeholder="e.g. Arun Kumar"
          className={errors.name ? 'input-error' : ''}
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="booking-email">Email Address</label>
        <input
          ref={(el) => {
            fieldRefs.current.email = el;
          }}
          id="booking-email"
          name="email"
          type="email"
          maxLength={80}
          placeholder="you@example.com"
          className={errors.email ? 'input-error' : ''}
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="booking-phone">Phone Number (10 digits)</label>
        <input
          ref={(el) => {
            fieldRefs.current.phone = el;
          }}
          id="booking-phone"
          name="phone"
          type="tel"
          placeholder="9876543210"
          className={errors.phone ? 'input-error' : ''}
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <span className="field-error">{errors.phone}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="booking-tickets">Number of Tickets</label>
        <input
          ref={(el) => {
            fieldRefs.current.tickets = el;
          }}
          id="booking-tickets"
          name="tickets"
          type="number"
          min="1"
          max={Math.max(availableSeats, 1)}
          className={errors.tickets ? 'input-error' : ''}
          value={formData.tickets}
          onChange={handleChange}
          disabled={availableSeats === 0}
        />
        {errors.tickets && <span className="field-error">{errors.tickets}</span>}
      </div>

      <div className="booking-total-row">
        <span>Estimated Total</span>
        <strong>
          {totalCost === 0 ? 'Free' : `₹${totalCost.toLocaleString('en-IN')}`}
        </strong>
      </div>

      {errorCount > 0 && (
        <div className="form-error-banner" role="alert">
          Please fix the {errorCount} highlighted{' '}
          {errorCount === 1 ? 'field' : 'fields'} above to continue.
        </div>
      )}

      <button
        type="submit"
        className="booking-submit-btn"
        disabled={availableSeats === 0}
      >
        {availableSeats === 0 ? 'Sold Out' : 'Submit Booking Enquiry'}
      </button>
    </form>
  );
}

export default BookingForm;