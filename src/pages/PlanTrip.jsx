import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, X } from '../icons.jsx'
import { destinations, imageUrl } from '../data/travel.js'
import { readStore } from '../utils/storage.js'
import { formatINR } from '../utils/currency.js'

function Planner() {
  const [trips, setTrips] = useState(() => readStore("travello-trips", []));
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("Bali");
  const [days, setDays] = useState(5);
  const [activity, setActivity] = useState("");
  const [notes, setNotes] = useState("");
  const [activities, setActivities] = useState([]);
  const [notice, setNotice] = useState("");
  useEffect(
    () => localStorage.setItem("travello-trips", JSON.stringify(trips)),
    [trips],
  );
  const add = () => {
    if (!activity.trim()) return;
    setActivities([...activities, activity.trim()]);
    setActivity("");
  };
  const save = () => {
    if (!title.trim()) {
      setNotice("Give your trip a name first.");
      return;
    }
    setTrips([
      { id: Date.now(), title, destination, days, activities, notes },
      ...trips,
    ]);
    setNotice("Your trip is saved.");
    setTitle("");
    setActivities([]);
    setNotes("");
  };
  return (
    <main className="page-shell">
      <div className="page-intro">
        <span className="eyebrow">YOUR TRIP, YOUR RHYTHM</span>
        <h1>
          Make a little <em>room to roam.</em>
        </h1>
        <p>Start with an idea. The details will find their way.</p>
      </div>
      <div className="planner-layout">
        <section className="planner-form">
          <div className="planner-step">
            <span>01</span>
            <div>
              <h2>Give it a name</h2>
              <p>Every good story starts somewhere.</p>
            </div>
          </div>
          <input
            className="line-input"
            placeholder="e.g. A week in the sun"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="planner-step">
            <span>02</span>
            <div>
              <h2>Pick your somewhere</h2>
              <p>We can always change our minds.</p>
            </div>
          </div>
          <div className="planner-row">
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              {destinations.map((d) => (
                <option key={d.id}>{d.name}</option>
              ))}
            </select>
            <label>
              <CalendarDays size={15} />{" "}
              <input
                type="number"
                min="1"
                max="30"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
              />{" "}
              days
            </label>
          </div>
          <div className="planner-step">
            <span>03</span>
            <div>
              <h2>Collect the good bits</h2>
              <p>Add a few things you’d love to do.</p>
            </div>
          </div>
          <div className="activity-add">
            <input
              placeholder="A morning at the market..."
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && (e.preventDefault(), add())
              }
            />
            <button onClick={add}>
              <span>Add</span>
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="activity-list">
            {activities.map((a, i) => (
              <div key={`${a}-${i}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {a}
                <button
                  aria-label={`Remove ${a}`}
                  onClick={() =>
                    setActivities(activities.filter((_, j) => i !== j))
                  }
                >
                  <X size={15} />
                </button>
              </div>
            ))}
          </div>
          <label className="notes-label">
            A NOTE TO YOURSELF
            <textarea
              placeholder="A place someone mentioned, a feeling you’re after..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <button className="button button-dark" onClick={save}>
            Save this trip <ArrowRight size={16} />
          </button>
          {notice && <p className="form-notice">{notice}</p>}
        </section>
        <aside className="planner-aside">
          <img
            src={imageUrl(
              destinations.find((d) => d.name === destination)?.image,
              700,
            )}
            alt={destination}
          />
          <div>
            <span className="eyebrow">A LITTLE INSPIRATION</span>
            <h3>{destination} is waiting.</h3>
            <p>
              From slow mornings to just-one-more sunsets, let the days find
              their own pace.
            </p>
            <span className="estimate-label">A gentle estimate</span>
            <b className="estimate">
              {formatINR((
                (destinations.find((d) => d.name === destination)?.price ||
                  900) * Math.max(1, Math.ceil(days / 5))
              ))}{" "}
              <small>per traveler</small>
            </b>
          </div>
        </aside>
      </div>
      {trips.length > 0 && (
        <section className="saved-trips">
          <span className="eyebrow">THE PLANS YOU’VE STARTED</span>
          <h2>Little adventures in the making</h2>
          <div className="trip-list">
            {trips.map((t) => (
              <article key={t.id}>
                <span className="eyebrow">
                  {t.destination} · {t.days} DAYS
                </span>
                <h3>{t.title}</h3>
                <p>
                  {t.activities.join(" · ") || "A little room for discovery"}
                  {t.notes ? ` — ${t.notes}` : ""}
                </p>
                <button
                  onClick={() => setTrips(trips.filter((x) => x.id !== t.id))}
                >
                  Remove plan
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Planner
