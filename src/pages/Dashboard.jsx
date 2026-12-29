import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Compass, Heart } from '../icons.jsx'
import { readStore } from '../utils/storage.js'

function Dashboard() {
  const plans = readStore("travello-trips", []);
  const saved = readStore("travello-wishlist", []);
  const [name, setName] = useState(() => readStore("travello-profile", { name: "Traveler" })?.name || "Traveler");
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");
  const plannedDays = plans.reduce((total, trip) => total + Number(trip.days || 0), 0);
  return (
    <main className="page-shell dashboard-page">
      <div className="dashboard-top">
        <div>
          <span className="eyebrow">YOUR TRAVEL JOURNAL</span>
          <h1>
            A little space <em>for you.</em>
          </h1>
          <p>Your travel ideas, all in one place.</p>
        </div>
        <div className="profile-badge">{name.slice(0, 1).toUpperCase()}</div>
      </div>
      <div className="dashboard-stats">
        <div>
          <span>PLANS IN THE MAKING</span>
          <b>{plans.length}</b>
        </div>
        <div>
          <span>PLACES ON YOUR LIST</span>
          <b>{saved.length}</b>
        </div>
        <div>
          <span>DAYS IN YOUR PLANS</span>
          <b>{plannedDays}</b>
        </div>
      </div>
      <div className="dashboard-columns">
        <section>
          <span className="eyebrow">YOUR NEXT CHAPTER</span>
          <h2>Trips taking shape</h2>
          {plans.length ? (
            plans.map((t) => (
              <article className="dashboard-trip" key={t.id}>
                <span className="eyebrow">
                  {t.destination} Â· {t.days} DAYS
                </span>
                <h3>{t.title}</h3>
                <p>
                  {t.activities.join(" Â· ") || "Your ideas are taking shape."}
                </p>
                <Link to="/plan-trip">
                  Keep planning <ArrowRight size={14} />
                </Link>
              </article>
            ))
          ) : (
            <div className="dashboard-empty">
              <p>Every journey starts with a thought.</p>
              <Link to="/plan-trip">
                Give yours a little shape <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </section>
        <section>
          <span className="eyebrow">YOUR TRAVEL SPACE</span>
          <h2>A little about you</h2>
          <div className="profile-panel">
            <label>
              What should we call you?
              <input
                value={name}
                readOnly={!editing}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <button
              className="outline-button"
              onClick={() => {
                if (editing) {
                  localStorage.setItem("travello-profile", JSON.stringify({ name: name.trim() || "Traveler" }));
                  setName(name.trim() || "Traveler");
                  setNotice("Your travel space is up to date.");
                }
                setEditing(!editing);
              }}
            >
              {editing ? "Save profile" : "Edit profile"}
            </button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </div>
          <p className="profile-storage-note">Your plans, saved places, and name stay in this browser. No account needed.</p>
        </section>
      </div>
      <div className="dashboard-quick">
        <Link to="/explore">
          <Compass size={18} /> Find a new somewhere <ArrowRight size={15} />
        </Link>
        <Link to="/wishlist">
          <Heart size={18} /> Revisit saved places <ArrowRight size={15} />
        </Link>
        <Link to="/plan-trip">
          <CalendarDays size={18} /> Start a fresh plan <ArrowRight size={15} />
        </Link>
      </div>
    </main>
  );
}

export default Dashboard
