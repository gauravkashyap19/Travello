import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Heart, ShieldCheck } from '../icons.jsx'
import { destinations, imageUrl } from '../data/travel.js'
import DestinationCard from '../components/destination/DestinationCard.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { formatINR } from '../utils/currency.js'

function Details({ saved, onToggle }) {
  const id = useLocation().pathname.split("/").pop();
  const d = destinations.find((item) => item.id === id) || destinations[0];
  return (
    <main className="page-shell detail-page">
      <div className="breadcrumbs">
        <Link to="/explore">Explore</Link>
        <span>/</span>
        <span>{d.name}</span>
      </div>
      <div className="detail-head">
        <div>
          <span className="eyebrow">
            {d.country.toUpperCase()} · {d.category.toUpperCase()}
          </span>
          <h1>
            {d.name}
            <em>.</em>
          </h1>
        </div>
        <div className="detail-actions">
          <button className="outline-button" onClick={() => onToggle(d.id)}>
            <Heart
              size={16}
              fill={saved.includes(d.id) ? "currentColor" : "none"}
            />{" "}
            {saved.includes(d.id) ? "Saved" : "Save place"}
          </button>
          <button
            className="outline-button"
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
          >
            Share <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div className="detail-gallery">
        <img src={imageUrl(d.image, 1400)} alt={d.name} />
        <img
          src={imageUrl("photo-1470770841072-f978cf4d019e", 700)}
          alt="A view from the region"
        />
        <img
          src={imageUrl("photo-1470252649378-9c29740c9fa8", 700)}
          alt="Morning light over the landscape"
        />
      </div>
      <div className="detail-layout">
        <article>
          <span className="eyebrow">A PLACE TO GET LOST IN</span>
          <h2>Meet {d.name}</h2>
          <p>
            {d.description} There is a certain kind of magic here that reveals
            itself slowly: in a morning coffee, a winding side street, and the
            generous pace of local life.
          </p>
          <div className="detail-facts">
            <div>
              <span>BEST TIME TO GO</span>
              <b>April — October</b>
            </div>
            <div>
              <span>IDEAL STAY</span>
              <b>{d.days}</b>
            </div>
            <div>
              <span>EST. FROM</span>
              <b>{formatINR(d.price)} / person</b>
            </div>
          </div>
          <h3>Little things worth knowing</h3>
          <ul className="tip-list">
            <li>
              Leave an afternoon open. The best discovery might be the one you
              didn’t schedule.
            </li>
            <li>
              Ask a local where they go for breakfast, then follow that
              recommendation.
            </li>
            <li>Bring comfortable shoes and a little curiosity.</li>
          </ul>
        </article>
        <aside className="detail-aside">
          <span className="eyebrow">MAKE IT YOURS</span>
          <h3>Somewhere calling?</h3>
          <p>We’ll help you turn the idea into a thoughtful journey.</p>
          <Link
            className="button button-dark"
            to={`/plan-trip?destination=${d.id}`}
          >
            Plan a trip <ArrowRight size={16} />
          </Link>
          <div className="aside-note">
            <ShieldCheck size={17} />
            <span>Made thoughtfully, with local insight.</span>
          </div>
        </aside>
      </div>
      <section className="home-section">
        <SectionHeading
          eyebrow="KEEP WANDERING"
          title="You might also fall for"
          action="All destinations"
        />
        <div className="destination-grid">
          {destinations
            .filter((x) => x.id !== d.id)
            .slice(0, 3)
            .map((x) => (
              <DestinationCard
                key={x.id}
                destination={x}
                saved={saved.includes(x.id)}
                onToggle={onToggle}
              />
            ))}
        </div>
      </section>
    </main>
  );
}

export default Details
