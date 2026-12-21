import { Link } from 'react-router-dom';
import { CATEGORIES, TESTIMONIALS } from '../data/events';
import { useEvents } from '../hooks/useEvents';
import PageLoader from '../components/PageLoader';
import EventCard from '../components/EventCard';
import Countdown from '../components/Countdown';
import { getEventRange, getNextEventInfo } from '../utils/eventTime';
import '../styles/HomePage.css';

function HomePage() {
  const { events, loading, error } = useEvents();

  if (loading || error) return <PageLoader error={error} />;

  const approvedEvents = events.filter((event) => event.status !== 'pending');
  const featuredEvents = approvedEvents.filter((event) => event.featured);
  const { event: nextEvent, sameTimeCount } = getNextEventInfo(events);
  const categoryList = CATEGORIES.filter((cat) => cat !== 'All');

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero">
        <div className="container">
          <span className="hero-eyebrow">Corporate Events &amp; Workshops 2026–2027</span>
          <h1>Discover &amp; Book High-Impact Corporate Events</h1>
          <p>
            Upskill your team with hands-on technology workshops, executive seminars,
            and curated networking programs across India.
          </p>
          <div className="hero-actions">
            <Link to="/events" className="btn-primary">
              Explore Events
            </Link>
            <Link to="/contact" className="btn-outline">
              Talk to Organizers
            </Link>
          </div>

          {nextEvent && (
            <div className="hero-next-wrap">
              <Link to={`/events/${nextEvent.id}`} className="hero-next-event">
                <span className="hero-next-label">Next up: {nextEvent.title}</span>
                <Countdown target={getEventRange(nextEvent).start} />
              </Link>
              {sameTimeCount > 0 && (
                <Link to={`/events?date=${nextEvent.date}`} className="hero-next-more">
                  +{sameTimeCount} other {sameTimeCount === 1 ? 'event' : 'events'} starting at
                  the same time →
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Popular Categories</h2>
              <p>Jump straight into the format that fits your goals.</p>
            </div>
          </div>

          <div className="category-grid">
            {categoryList.map((category) => (
              <Link
                key={category}
                to={`/events?category=${encodeURIComponent(category)}`}
                className="category-pill"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section section-grey">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Featured Events</h2>
              <p>Handpicked upcoming workshops, summits, and seminars.</p>
            </div>
            <Link to="/events" className="section-link">
              View all events →
            </Link>
          </div>

          <div className="events-grid">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Event Highlights */}
      <section className="section">
        <div className="container">
          <div className="highlights-grid">
            <div className="highlight-card">
              <div className="highlight-number">50+</div>
              <div className="highlight-label">Industry Speakers</div>
            </div>
            <div className="highlight-card">
              <div className="highlight-number">{approvedEvents.length}</div>
              <div className="highlight-label">Upcoming Programs</div>
            </div>
            <div className="highlight-card">
              <div className="highlight-number">4</div>
              <div className="highlight-label">Cities &amp; Online</div>
            </div>
            <div className="highlight-card">
              <div className="highlight-number">4.9/5</div>
              <div className="highlight-label">Attendee Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-grey">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>What Participants Say</h2>
              <p>Feedback from engineers, founders, and teams who attended.</p>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="testimonial-card">
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <div>
                  <div className="testimonial-author">{item.name}</div>
                  <div className="testimonial-role">{item.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;