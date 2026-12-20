import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EVENTS } from '../data/events';
import { buildWhatsAppUrl } from '../data/config';
import BookingForm from '../components/BookingForm';
import '../styles/EventDetailsPage.css';
import { safeParse } from '../utils/storage';
import { handleImageError } from '../utils/images';

function EventDetailsPage() {
  const { id } = useParams();
  const event = EVENTS.find((item) => item.id === id);

  const [bookedSeatsMap, setBookedSeatsMap] = useState(() =>
    safeParse('vaave_booked_seats', {})
  );

  if (!event) {
    return (
      <div className="container not-found-box">
        <h1>Event Not Found</h1>
        <p>The event you are looking for doesn&apos;t exist or may have been removed.</p>
        <Link to="/events" className="btn-primary">
          Back to All Events
        </Link>
      </div>
    );
  }

  const alreadyBooked = bookedSeatsMap[event.id] || 0;
  const availableSeats = Math.max(event.availableSeats - alreadyBooked, 0);

  const handleBookingComplete = (ticketsBooked) => {
    const updatedMap = {
      ...bookedSeatsMap,
      [event.id]: alreadyBooked + ticketsBooked,
    };
    setBookedSeatsMap(updatedMap);
    try {
      localStorage.setItem('vaave_booked_seats', JSON.stringify(updatedMap));
    } catch {
      // Storage is full or blocked (e.g. private mode). Seats still update on screen for this visit.
    }
  };

  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    event.venueAddress
  )}`;

  const quickWhatsAppMsg = `Hello, I have a question about the event "${event.title}" scheduled on ${formattedDate}.`;

  return (
    <div>
      {/* Header Banner */}
      <section className="details-hero">
        <div className="container">
          <Link to="/events" className="back-link">
            ← Back to Events
          </Link>
          <div>
            <span className="details-badge">{event.category}</span>
          </div>
          <h1>{event.title}</h1>
          <div className="details-meta-row">
            <span>{formattedDate}</span>
            <span>{event.time}</span>
            <span>{event.location}</span>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="container details-layout">
        <div>
          <img
            src={event.image}
            alt={event.title}
            onError={handleImageError}
            className="details-banner"
          />

          <section className="details-section">
            <h2>About This Event</h2>
            <p>{event.description}</p>
          </section>

          <section className="details-section">
            <h2>Event Schedule</h2>
            <ul className="schedule-list">
              {event.schedule.map((slot, index) => (
                <li key={index} className="schedule-item">
                  <span className="schedule-time">{slot.time}</span>
                  <span className="schedule-topic">{slot.topic}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="details-section">
            <h2>Speakers</h2>
            <div className="speakers-grid">
              {event.speakers.map((speaker) => {
                const initials = speaker.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <div key={speaker.name} className="speaker-card">
                    <div className="speaker-avatar" aria-hidden="true">
                      {initials}
                    </div>
                    <div>
                      <div className="speaker-name">{speaker.name}</div>
                      <div className="speaker-role">{speaker.role}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="details-section">
            <h2>{event.location === 'Online' ? 'Session Access' : 'Venue & Directions'}</h2>
            {event.location === 'Online' ? (
              <div className="online-event-box">
                <h3>Live Online Session (Zoom)</h3>
                <p>
                  This is a virtual event—no travel required. Submit your booking
                  enquiry and confirm on WhatsApp to receive the joining link.
                </p>
              </div>
            ) : (
              <>
                <p>
                  <strong>{event.venue}</strong>
                  <br />
                  {event.venueAddress}
                </p>
                <iframe
                  title={`Map for ${event.venue}`}
                  src={event.mapEmbedUrl}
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
                  Get Directions on Google Maps ↗
                </a>
              </>
            )}
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="booking-sidebar">
          <div className="sidebar-price">
            {event.price === 0 ? 'Free' : `₹${event.price.toLocaleString('en-IN')}`}
          </div>
          <p className="sidebar-price-note">per participant</p>

          <span className={`seat-badge ${availableSeats <= 20 ? 'low' : ''}`}>
            {availableSeats} of {event.totalSeats} seats available
          </span>

          <ul className="sidebar-info-list">
            <li><strong>Date:</strong> {formattedDate}</li>
            <li><strong>Time:</strong> {event.time}</li>
            <li><strong>Location:</strong> {event.location}</li>
            {event.organizer && (
              <>
                <li><strong>Organizer:</strong> {event.organizer.name}</li>
                <li>
                  <strong>Contact:</strong>{' '}
                  <a href={`tel:${event.organizer.displayPhone.replace(/\s/g, '')}`}>
                    {event.organizer.displayPhone}
                  </a>
                </li>
                <li>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${event.organizer.email}`}>{event.organizer.email}</a>
                </li>
              </>
            )}
          </ul>

          <BookingForm
            event={event}
            availableSeats={availableSeats}
            onBookingComplete={handleBookingComplete}
          />

          <a
            href={buildWhatsAppUrl(quickWhatsAppMsg, event.organizer?.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-link-btn"
          >
            Enquire on WhatsApp
          </a>
        </aside>
      </div>
    </div>
  );
}

export default EventDetailsPage;