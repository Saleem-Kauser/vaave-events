import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/config';
import '../styles/Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{SITE_CONFIG.brandName}</h3>
            <p>{SITE_CONFIG.tagline}</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/events">All Events</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <p>{SITE_CONFIG.officeAddress}</p>
            <p>{SITE_CONFIG.displayPhone}</p>
            <p>{SITE_CONFIG.email}</p>
          </div>
        </div>

        <div className="footer-bottom">
          © {CURRENT_YEAR} {SITE_CONFIG.brandName}.
        </div>
      </div>
    </footer>
  );
}

export default Footer;