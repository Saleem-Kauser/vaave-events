import { Link } from 'react-router-dom';
import { handleImageError } from '../utils/images';
import { getAvailableSeats } from '../utils/seats';
import { getEventStatus } from '../utils/eventTime';
import '../styles/EventCard.css';

function EventCard({ event }) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const status = getEventStatus(event, getAvailableSeats(event));

  return (
    <Link to={`/events/${event.id}`} className="event-card-link">
      <article className="event-card">
        <div className="event-card-image-wrap">
          <img
            src={event.image}
            alt={event.title}
            className="event-card-image"
            loading="lazy"
            onError={handleImageError}
          />
          <span className="event-card-badge">{event.category}</span>
          {status && (
            <span className={`event-card-status ${status.type}`}>{status.label}</span>
          )}
        </div>

        <div className="event-card-body">
          <div className="event-card-meta">
            <span>{formattedDate}</span>
            <span>{event.location}</span>
          </div>

          <h3 className="event-card-title">{event.title}</h3>
          <p className="event-card-desc">
            {event.description.length > 95
              ? `${event.description.slice(0, 95)}...`
              : event.description}
          </p>

          <div className="event-card-footer">
            <span className="event-card-price">
              {event.price === 0 ? 'Free' : `₹${event.price.toLocaleString('en-IN')}`}
            </span>
            <span className="event-card-btn">View Details</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default EventCard;