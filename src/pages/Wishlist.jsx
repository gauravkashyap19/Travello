import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from '../icons.jsx'
import { destinations } from '../data/travel.js'
import DestinationCard from '../components/destination/DestinationCard.jsx'

function Wishlist({ saved, onToggle }) {
  const items = destinations.filter((d) => saved.includes(d.id));
  return (
    <main className="page-shell">
      <div className="page-intro">
        <span className="eyebrow">THE PLACES ON YOUR MIND</span>
        <h1>
          Your little <em>maybe list.</em>
        </h1>
        <p>Keep the places youâ€™re dreaming about close.</p>
      </div>
      {items.length ? (
        <div className="destination-grid">
          {items.map((d) => (
            <DestinationCard
              key={d.id}
              destination={d}
              saved
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={30} />
          <h2>A page with potential.</h2>
          <p>Save a place when it catches your eye. Youâ€™ll find it here.</p>
          <Link className="button button-dark" to="/explore">
            Find a place <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </main>
  );
}

export default Wishlist
