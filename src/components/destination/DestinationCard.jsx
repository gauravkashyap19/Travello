import { Link } from 'react-router-dom'
import { Heart, MapPin, Star } from '../../icons.jsx'
import { imageUrl } from '../../data/travel.js'
import { formatINR } from '../../utils/currency.js'

function DestinationCard({ destination, saved, onToggle }) {
  return (
    <article className="destination-card">
      <div className="card-photo-wrap">
        <Link
          to={`/destination/${destination.id}`}
          aria-label={`Explore ${destination.name}`}
        >
          <img
            className="card-photo"
            src={imageUrl(destination.image, 680)}
            alt={`${destination.name}, ${destination.country}`}
            loading="lazy"
          />
        </Link>
        <span className="photo-tag">{destination.tag}</span>
        <button
          className={`heart-button ${saved ? "is-saved" : ""}`}
          aria-label={
            saved
              ? `Remove ${destination.name} from wishlist`
              : `Save ${destination.name}`
          }
          onClick={() => onToggle(destination.id)}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-copy">
        <div>
          <Link className="card-title" to={`/destination/${destination.id}`}>
            {destination.name}
          </Link>
          <span className="card-location">
            <MapPin size={13} /> {destination.country}
          </span>
        </div>
        <span className="rating">
          <Star size={14} fill="currentColor" /> {destination.rating}
        </span>
      </div>
      <p className="card-description">{destination.description}</p>
      <div className="card-foot">
        <span>{destination.days}</span>
        <span>
          from <b>{formatINR(destination.price)}</b>{" "}
          <small>/ person</small>
        </span>
      </div>
    </article>
  );
}

export default DestinationCard
