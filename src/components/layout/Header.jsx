import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Heart, Menu, X } from '../../icons.jsx'

function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={closeMenu}>
        <span className="brand-mark">
          <Compass size={19} strokeWidth={2.2} />
        </span>
        travello<span className="brand-period">.</span>
      </Link>
      <nav
        className={open ? "main-nav is-open" : "main-nav"}
        aria-label="Main navigation"
      >
        <Link to="/explore" onClick={closeMenu}>
          Explore
        </Link>
        <Link to="/packages" onClick={closeMenu}>
          Journeys
        </Link>
        <Link to="/plan-trip" onClick={closeMenu}>
          Plan a trip
        </Link>
        <Link to="/about" onClick={closeMenu}>
          Our story
        </Link>
        <Link className="nav-mobile" to="/wishlist" onClick={closeMenu}>
          Saved places
        </Link>
      </nav>
      <div className="header-actions">
        <Link
          className="saved-link"
          aria-label="Wishlist"
          to="/wishlist"
          onClick={closeMenu}
        >
          <Heart size={18} />
        </Link>
        <Link
          className="profile-link"
          to="/dashboard"
          aria-label="Open your travel space"
          onClick={closeMenu}
        >
          <span className="avatar-link">T</span>
          <span className="profile-link-label">My travel space</span>
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Header
