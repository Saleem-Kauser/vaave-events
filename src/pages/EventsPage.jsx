import { useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../data/events';
import { useEvents } from '../hooks/useEvents';
import PageLoader from '../components/PageLoader';
import EventCard from '../components/EventCard';
import '../styles/EventsPage.css';

const PRICE_LABELS = {
  free: 'Free',
  'under-1500': 'Under ₹1,500',
  '1500-plus': '₹1,500 & above',
};

const SORT_OPTIONS = {
  date: 'Date: soonest first',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
};

// Every filter lives in the URL, so a filtered view can be shared or bookmarked
// and survives a refresh or the browser back button.
function EventsPage() {
  const { events: EVENTS, loading, error } = useEvents();
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || 'All';
  const selectedLocation = searchParams.get('location') || 'All';
  const selectedDate = searchParams.get('date') || '';
  const priceRange = searchParams.get('price') || 'all';
  const sortBy = SORT_OPTIONS[searchParams.get('sort')] ? searchParams.get('sort') : 'date';

  // Pull unique cities directly from EVENTS so we don't hardcode them
  const locations = ['All', ...new Set(EVENTS.map((e) => e.location))];

  const updateParam = (key, value, defaultValue = '') => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => setSearchParams({}, { replace: true });

  const filteredEvents = EVENTS.filter((event) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.description.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;

    const matchesLocation =
      selectedLocation === 'All' || event.location === selectedLocation;

    const matchesDate = !selectedDate || event.date >= selectedDate;

    const matchesPrice =
      priceRange === 'all' ||
      (priceRange === 'free' && event.price === 0) ||
      (priceRange === 'under-1500' && event.price > 0 && event.price < 1500) ||
      (priceRange === '1500-plus' && event.price >= 1500);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation &&
      matchesDate &&
      matchesPrice
    );
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return a.date.localeCompare(b.date);
  });

  const activeFilters = [
    searchQuery.trim() && { key: 'q', label: `Search: "${searchQuery.trim()}"` },
    selectedCategory !== 'All' && { key: 'category', label: selectedCategory },
    selectedLocation !== 'All' && { key: 'location', label: selectedLocation },
    selectedDate && {
      key: 'date',
      label: `From ${new Date(selectedDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}`,
    },
    priceRange !== 'all' && { key: 'price', label: PRICE_LABELS[priceRange] },
  ].filter(Boolean);

  return (
    <div>
      <section className="events-page-header">
        <div className="container">
          <h1>All Events &amp; Workshops</h1>
          <p>Browse upcoming corporate sessions, filter by your preferences, and reserve your seat.</p>
        </div>
      </section>

      <section className="container">
        {/* Search & Filter Bar */}
        <div className="filters-bar">
          <div className="filter-group">
            <label htmlFor="search">Search Event</label>
            <input
              id="search"
              type="text"
              placeholder="Search by title or topic..."
              value={searchQuery}
              onChange={(e) => updateParam('q', e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => updateParam('category', e.target.value, 'All')}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="location">Location</label>
            <select
              id="location"
              value={selectedLocation}
              onChange={(e) => updateParam('location', e.target.value, 'All')}
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="date">From Date</label>
            <input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => updateParam('date', e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="price">Ticket Price</label>
            <select
              id="price"
              value={priceRange}
              onChange={(e) => updateParam('price', e.target.value, 'all')}
            >
              <option value="all">All Prices</option>
              <option value="free">Free</option>
              <option value="under-1500">Under ₹1,500</option>
              <option value="1500-plus">₹1,500 &amp; above</option>
            </select>
          </div>

          <button type="button" className="filter-reset-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        {activeFilters.length > 0 && (
          <div className="active-filters" aria-label="Active filters">
            {activeFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className="filter-chip"
                onClick={() => updateParam(filter.key, '')}
                aria-label={`Remove filter: ${filter.label}`}
              >
                {filter.label} <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
        )}

        <div className="results-bar">
          <p className="results-count" role="status" aria-live="polite">
            Showing <strong>{filteredEvents.length}</strong> of {EVENTS.length} events
          </p>

          <div className="sort-group">
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value, 'date')}
            >
              {Object.entries(SORT_OPTIONS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading || error ? (
          <PageLoader error={error} />
        ) : filteredEvents.length > 0 ? (
          <div className="events-grid">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No events match your filters</h3>
            <p>Try clearing a filter or searching with a broader keyword.</p>
            <button type="button" className="filter-reset-btn" onClick={resetFilters}>
              Show All Events
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default EventsPage;