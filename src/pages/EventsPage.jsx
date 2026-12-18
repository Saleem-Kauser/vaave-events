import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, EVENTS } from '../data/events';
import EventCard from '../components/EventCard';
import '../styles/EventsPage.css';

function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Pull unique cities directly from EVENTS so we don't hardcode them
  const locations = ['All', ...new Set(EVENTS.map((e) => e.location))];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');
  const [priceRange, setPriceRange] = useState('all');

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    if (value === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', value);
    }
    setSearchParams(searchParams);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSelectedDate('');
    setPriceRange('all');
    setSearchParams({});
  };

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
  });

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
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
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
              onChange={(e) => setSelectedLocation(e.target.value)}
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
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="price">Ticket Price</label>
            <select
              id="price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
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

        <p className="results-count">
          Showing <strong>{filteredEvents.length}</strong> of {EVENTS.length} events
        </p>

        {filteredEvents.length > 0 ? (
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