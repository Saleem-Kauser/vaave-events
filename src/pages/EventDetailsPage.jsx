import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEvent } from '../hooks/useEvents';
import { deleteEvent } from '../services/eventsService';
import PageLoader from '../components/PageLoader';
import { buildWhatsAppUrl } from '../data/config';
import BookingForm from '../components/BookingForm';
import '../styles/EventDetailsPage.css';
import { safeParse } from '../utils/storage';
import { handleImageError } from '../utils/images';
import { getEventRange, isPastEvent } from '../utils/eventTime';
import { downloadIcs, googleCalendarUrl } from '../utils/calendar';
import Countdown from '../components/Countdown';
import ShareButton from '../components/ShareButton';

function EventDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { event, loading, error } = useEvent(id);

  const [bookedSeatsMap, setBookedSeatsMap] = useState(() =>
    safeParse('vaave_booked_seats', {})
  );

  if (loading || error) return <PageLoader error={error} />;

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

  const isPast = isPastEvent(event);
  const isSoldOut = !isPast && availableSeats <= 0;
  const isPending = event.status === 'pending';
  const bookingClosed = isPending || isPast || isSoldOut;

  const handleRemove = async () => {
    if (!window.confirm('Remove this event from this browser?')) return;
    await deleteEvent(event.id);
    navigate('/events');
  };

  const quickWhatsAppMsg = isSoldOut
    ? `Hello, "${event.title}" on ${formattedDate} shows as sold out. Could you add me to the waitlist?`
    : `Hello, I have a question about the event "${event.title}" scheduled on ${formattedDate}.`;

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

          <div className="details-actions">
            {!isPast && <Countdown target={getEventRange(event).start} />}
            <ShareButton
              title={event.title}
              text={`${event.title} on ${formattedDate} — ${event.location}`}
            />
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

          {event.schedule.length > 0 && (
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
          )}

          {event.speakers.length > 0 && (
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
          )}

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

          {bookingClosed ? (
            <span className="seat-badge closed">
              {isPending ? 'Pending review' : isPast ? 'Event completed' : 'Sold out'}
            </span>
          ) : (
            <span className={`seat-badge ${availableSeats <= 20 ? 'low' : ''}`}>
              {availableSeats} of {event.totalSeats} seats available
            </span>
          )}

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

          {bookingClosed ? (
            <div className="booking-closed">
              <strong>
                {isPending ? 'Awaiting approval' : isPast ? 'Registration closed' : 'This event is sold out'}
              </strong>
              <p>
                {isPending
                  ? 'This event was submitted for review. Booking opens once the organizer team approves it.'
                  : isPast
                    ? 'This event has already taken place. Browse our upcoming events to find your next session.'
                    : 'All seats have been booked. Message the organizer to join the waitlist.'}
              </p>
              {isPast && !isPending && (
                <Link to="/events" className="directions-btn">
                  View Upcoming Events
                </Link>
              )}
            </div>
          ) : (
            <BookingForm
              event={event}
              availableSeats={availableSeats}
              onBookingComplete={handleBookingComplete}
            />
          )}

          {!isPast && (
            <div className="calendar-actions">
              <a
                href={googleCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                className="calendar-btn"
              >
                + Google Calendar
              </a>
              <button type="button" className="calendar-btn" onClick={() => downloadIcs(event)}>
                Download .ics
              </button>
            </div>
          )}

          <a
            href={buildWhatsAppUrl(quickWhatsAppMsg, event.organizer?.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-link-btn"
          >
            {isSoldOut ? 'Join Waitlist on WhatsApp' : 'Enquire on WhatsApp'}
          </a>

          {event.source === 'user' && (
            <button type="button" className="remove-event-btn" onClick={handleRemove}>
              Remove this event
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

export default EventDetailsPage;