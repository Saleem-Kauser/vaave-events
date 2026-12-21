import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/config';
import { createEvent } from '../services/eventsService';
import {
  EMPTY_EVENT_FORM,
  EVENT_CATEGORIES,
  EVENT_FIELD_ORDER,
  todayIso,
  validateEventForm,
} from '../utils/eventForm';
import '../styles/BookingForm.css';
import '../styles/AddEventPage.css';

function buildSubmissionMessage(event) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return [
    'Hello, I have submitted a new event on Vaave Events for review:',
    `Event ID: ${event.id}`,
    `Title: ${event.title}`,
    `Category: ${event.category}`,
    `Date: ${formattedDate}, ${event.time}`,
    `Location: ${event.location === 'Online' ? 'Online' : `${event.venue}, ${event.location}`}`,
    `Price: ${event.price === 0 ? 'Free' : `₹${event.price.toLocaleString('en-IN')}`}`,
    `Seats: ${event.totalSeats}`,
    `Organizer: ${event.organizer.name}`,
    `Phone: ${event.organizer.displayPhone}`,
    `Email: ${event.organizer.email}`,
  ].join('\n');
}

function AddEventPage() {
  const [form, setForm] = useState(EMPTY_EVENT_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedEvent, setSubmittedEvent] = useState(null);
  const fieldRefs = useRef({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const setRef = (name) => (el) => {
    fieldRefs.current[name] = el;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEventForm(form);
    setErrors(validationErrors);
    setSubmitError('');

    const firstInvalid = EVENT_FIELD_ORDER.find((name) => validationErrors[name]);
    if (firstInvalid) {
      const el = fieldRefs.current[firstInvalid];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus({ preventScroll: true });
      }
      return;
    }

    setSubmitting(true);
    try {
      const created = await createEvent(form);
      setSubmittedEvent(created);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(EMPTY_EVENT_FORM);
    setErrors({});
    setSubmittedEvent(null);
  };

  const field = (name, label, input, hint) => (
    <div className="form-field">
      <label htmlFor={`host-${name}`}>{label}</label>
      {input}
      {hint && <small className="field-hint">{hint}</small>}
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </div>
  );

  const inputProps = (name) => ({
    id: `host-${name}`,
    name,
    ref: setRef(name),
    value: form[name],
    onChange: handleChange,
    className: errors[name] ? 'input-error' : '',
    'aria-invalid': errors[name] ? 'true' : 'false',
  });

  if (submittedEvent) {
    return (
      <div>
        <section className="events-page-header host-header">
          <div className="container">
            <h1>Event submitted</h1>
            <p>Thanks! Your event is saved and waiting for organizer review.</p>
          </div>
        </section>
        <section className="container host-layout">
          <div className="confirmation-card">
            <h3>Submission received</h3>
            <span className="confirmation-id">{submittedEvent.id}</span>
            <p className="confirmation-meta">
              <strong>{submittedEvent.title}</strong> is now listed with a{' '}
              <em>Pending review</em> label and booking is closed until it is approved. Send the
              details to our team on WhatsApp to get it reviewed.
            </p>
            <p className="confirmation-meta host-demo-note">
              Demo note: this site has no server yet, so the event is stored in this browser only
              and other visitors will not see it.
            </p>
            <a
              href={buildWhatsAppUrl(buildSubmissionMessage(submittedEvent), SITE_CONFIG.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-link-btn"
            >
              Send for Approval on WhatsApp →
            </a>
            <Link to={`/events/${submittedEvent.id}`} className="directions-btn">
              View Your Event
            </Link>
            <button type="button" className="book-another-btn" onClick={resetForm}>
              Submit Another Event
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="events-page-header host-header">
        <div className="container">
          <h1>Host an Event</h1>
          <p>
            Organizing a workshop, seminar or webinar? Submit the details and our team will review
            it before it goes live.
          </p>
        </div>
      </section>

      <section className="container host-layout">
        <form className="booking-form host-form" onSubmit={handleSubmit} noValidate>
          <h2 className="host-section-title">Event details</h2>

          {field('title', 'Event title', (
            <input type="text" maxLength={100} placeholder="e.g. Cloud Cost Optimization Workshop" {...inputProps('title')} />
          ))}

          {field('category', 'Category', (
            <select {...inputProps('category')}>
              {EVENT_CATEGORIES.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          ))}

          <div className="host-grid">
            {field('date', 'Date', (
              <input type="date" min={todayIso()} {...inputProps('date')} />
            ))}
            {field('startTime', 'Start time', (
              <input type="time" {...inputProps('startTime')} />
            ))}
            {field('endTime', 'End time', (
              <input type="time" {...inputProps('endTime')} />
            ))}
          </div>
          <small className="field-hint">All times are in Indian Standard Time (IST).</small>

          <label className="host-checkbox">
            <input type="checkbox" name="isOnline" checked={form.isOnline} onChange={handleChange} />
            This is an online event
          </label>

          {!form.isOnline && (
            <>
              <div className="host-grid host-grid-2">
                {field('location', 'City', (
                  <input type="text" maxLength={60} placeholder="e.g. Chennai" {...inputProps('location')} />
                ))}
                {field('venue', 'Venue name', (
                  <input type="text" maxLength={100} placeholder="e.g. Hotel Leela Palace, Hall B" {...inputProps('venue')} />
                ))}
              </div>
              {field('venueAddress', 'Venue address', (
                <input type="text" maxLength={160} placeholder="Street, area, city, PIN" {...inputProps('venueAddress')} />
              ), 'Used for the map and Get Directions button.')}
            </>
          )}

          <div className="host-grid host-grid-2">
            {field('price', 'Ticket price (₹)', (
              <input type="number" min="0" step="1" {...inputProps('price')} />
            ), 'Enter 0 for a free event.')}
            {field('totalSeats', 'Total seats', (
              <input type="number" min="1" max="5000" step="1" {...inputProps('totalSeats')} />
            ))}
          </div>

          {field('description', 'Description', (
            <textarea rows="5" maxLength={600} placeholder="What will attendees learn or experience?" {...inputProps('description')} />
          ), `${form.description.length}/600`)}

          {field('speakers', 'Speakers (optional)', (
            <textarea rows="3" placeholder={'One per line: Name, Role\nAsha Raman, CTO at CloudScale'} {...inputProps('speakers')} />
          ))}

          {field('image', 'Banner image link (optional)', (
            <input type="url" placeholder="https://..." {...inputProps('image')} />
          ), 'Leave blank to use a default image for the category.')}

          <h2 className="host-section-title">Organizer contact</h2>

          {field('organizerName', 'Organizer or company name', (
            <input type="text" maxLength={80} {...inputProps('organizerName')} />
          ))}
          <div className="host-grid host-grid-2">
            {field('organizerPhone', 'WhatsApp / mobile number', (
              <input type="tel" inputMode="numeric" maxLength={14} placeholder="10-digit number" {...inputProps('organizerPhone')} />
            ))}
            {field('organizerEmail', 'Email', (
              <input type="email" maxLength={80} {...inputProps('organizerEmail')} />
            ))}
          </div>

          {submitError && (
            <div className="form-error-banner" role="alert">{submitError}</div>
          )}

          <button type="submit" className="booking-submit-btn" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit Event for Review'}
          </button>
        </form>

        <aside className="host-aside">
          <h3>How it works</h3>
          <ol>
            <li>Fill in the event details and your contact information.</li>
            <li>Submit the form. Your event appears with a “Pending review” label.</li>
            <li>Send the details to our team on WhatsApp for approval.</li>
          </ol>
          <p className="host-aside-note">
            Demo build: submitted events are stored in this browser only, and bookings stay closed
            until an event is approved.
          </p>
        </aside>
      </section>
    </div>
  );
}

export default AddEventPage;