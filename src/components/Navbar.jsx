import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SITE_CONFIG } from '../data/config';
import '../styles/Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          {SITE_CONFIG.brandName.split(' ')[0]}
          <span className="brand-accent">
            {SITE_CONFIG.brandName.split(' ').slice(1).join(' ')}
          </span>
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <NavLink to="/" end className="nav-link" onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/events" className="nav-link" onClick={closeMenu}>
              Events
            </NavLink>
          </li>
          <li>
            <NavLink to="/host-event" className="nav-link" onClick={closeMenu}>
              Host an Event
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
              Contact
            </NavLink>
          </li>
          <li>
            <Link to="/events" className="nav-cta" onClick={closeMenu}>
              Book a Seat
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;