import { Link } from 'react-router-dom';
import '../styles/EventCard.css';

function EventCard({ event }) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect fill='%230f172a' width='800' height='450'/%3E%3Ctext fill='%23cbd5e1' font-family='sans-serif' font-size='28' x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle'%3EVaave Events%3C/text%3E%3C/svg%3E";

  return (
    <Link to={`/events/${event.id}`} className="event-card-link">
      <article className="event-card">
        <div className="event-card-image-wrap">
          <img
            src={event.image}
            alt={event.title}
            className="event-card-image"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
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
            <span className="event-card-btn">View Details</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default EventCard;