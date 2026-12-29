import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Star } from '../icons.jsx'
import { packages, imageUrl } from '../data/travel.js'
import { formatINR } from '../utils/currency.js'

function PackageDetail() {
  const id = useLocation().pathname.split("/").pop();
  const p = packages.find((x) => x.id === id) || packages[0];
  const [people, setPeople] = useState(2);
  const [sent, setSent] = useState(false);
  return (
    <main className="page-shell detail-page">
      <div className="breadcrumbs">
        <Link to="/packages">Journeys</Link>
        <span>/</span>
        <span>{p.title}</span>
      </div>
      <div className="detail-head">
        <div>
          <span className="eyebrow">
            TRAVELLO ORIGINAL · {p.duration.toUpperCase()}
          </span>
          <h1>
            {p.title}
            <em>.</em>
          </h1>
        </div>
        <span className="rating">
          <Star size={16} fill="currentColor" /> {p.rating} · Loved by travelers
        </span>
      </div>
      <div className="package-detail-hero">
        <img src={imageUrl(p.image, 1500)} alt={p.place} />
        <div>
          <span className="eyebrow">A JOURNEY IN {p.place.toUpperCase()}</span>
          <h2>
            Room to wander.
            <br />
            <em>Everything in place.</em>
          </h2>
        </div>
      </div>
      <div className="detail-layout">
        <article>
          <h2>The feeling of it</h2>
          <p>
            A considered week that gives you the best of this place without
            rushing through it. Thoughtful stays, people who know the
            neighborhood, and enough breathing room to make it your own.
          </p>
          <h3>Your days, at a glance</h3>
          <div className="itinerary">
            {[
              "Arrive & settle in",
              "Find your bearings",
              "A day with local eyes",
              "Open roads, open plans",
              "A slower morning",
              "One last favorite",
              "Until next time",
            ]
              .slice(0, Number.parseInt(p.duration))
              .map((day, i) => (
                <div key={day}>
                  <span>DAY {String(i + 1).padStart(2, "0")}</span>
                  <b>{day}</b>
                  <small>
                    {i === 2
                      ? "A local host shares their favorite corners."
                      : "A gentle plan, with time to make it yours."}
                  </small>
                </div>
              ))}
          </div>
          <h3>Included in the journey</h3>
          <ul className="tip-list">
            <li>Handpicked boutique accommodation</li>
            <li>Daily breakfast and one memorable local meal</li>
            <li>Local host and thoughtfully paced experiences</li>
            <li>Flexible time to explore at your own rhythm</li>
          </ul>
        </article>
        <aside className="detail-aside booking-card">
          <span className="eyebrow">YOUR JOURNEY</span>
          <div className="booking-price">
            {formatINR(p.price)} <small>/ person</small>
          </div>
          <span className="booking-meta">
            {p.duration} · {p.place}
          </span>
          <label className="booking-label">
            Travelers
            <select
              value={people}
              onChange={(e) => setPeople(Number(e.target.value))}
            >
              <option value="1">1 traveler</option>
              <option value="2">2 travelers</option>
              <option value="3">3 travelers</option>
              <option value="4">4 travelers</option>
            </select>
          </label>
          <div className="booking-total">
            <span>Estimated total</span>
            <b>{formatINR(p.price * people)}</b>
          </div>
          <button className="button button-dark" onClick={() => setSent(true)}>
            {sent ? "Request received" : "Ask about this journey"}{" "}
            <ArrowRight size={16} />
          </button>
          <p className="booking-fine">
            A real person will help you tailor the details.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default PackageDetail
