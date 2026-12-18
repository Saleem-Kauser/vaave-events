import { Link } from 'react-router-dom';
import '../styles/EventCard.css';

function EventCard({ event }) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className="event-card">
      <div className="event-card-image-wrap">
        <img
          src={event.image}
          alt={event.title}
          className="event-card-image"
          loading="lazy"
        />
        <span className="event-card-badge">{event.category}</span>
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
          <Link to={`/events/${event.id}`} className="event-card-btn">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;