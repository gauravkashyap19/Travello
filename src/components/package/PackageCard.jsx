import { Link } from 'react-router-dom'
import { Sparkles, Star } from '../../icons.jsx'
import { imageUrl } from '../../data/travel.js'
import { formatINR } from '../../utils/currency.js'

function PackageCard({ pack }) {
  return (
    <Link to={`/package/${pack.id}`} className="package-card">
      <div className="package-photo">
        <img src={imageUrl(pack.image, 720)} alt={pack.place} loading="lazy" />
        <span>
          <Sparkles size={13} /> A TRAVELLO ORIGINAL
        </span>
      </div>
      <div className="package-info">
        <div className="package-title-row">
          <h3>{pack.title}</h3>
          <span className="rating">
            <Star size={14} fill="currentColor" /> {pack.rating}
          </span>
        </div>
        <p>{pack.place}</p>
        <div className="package-bottom">
          <span>
            {pack.duration} <i>·</i> {pack.detail}
          </span>
          <b>from {formatINR(pack.price)}</b>
        </div>
      </div>
    </Link>
  );
}

export default PackageCard
