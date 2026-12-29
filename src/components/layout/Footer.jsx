import { Link } from 'react-router-dom'
import { Compass } from '../../icons.jsx'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark">
              <Compass size={18} />
            </span>
            travello<span className="brand-period">.</span>
          </Link>
          <p>
            Go a little further.
            <br />
            Come back a little different.
          </p>
        </div>
        <div>
          <b>Discover</b>
          <Link to="/explore">Destinations</Link>
          <Link to="/packages">Curated journeys</Link>
          <Link to="/plan-trip">Trip planner</Link>
        </div>
        <div>
          <b>Travello</b>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Get in touch</Link>
          <Link to="/wishlist">Your wishlist</Link>
        </div>
        <div className="footer-note">
          <span className="eyebrow">A good way to go</span>
          <p>Thoughtful travel, made personal.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Â© 2025 Travello Travel Co.</span>
        <span>Made for the curious, everywhere.</span>
      </div>
    </footer>
  );
}

export default Footer
