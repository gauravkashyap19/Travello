import { useMemo, useState } from 'react'
import { ArrowRight, Compass, Search, Sparkles } from '../icons.jsx'
import { destinations } from '../data/travel.js'
import DestinationCard from '../components/destination/DestinationCard.jsx'
import DestinationMap from '../components/destination/DestinationMap.jsx'

function Explore({ saved, onToggle }) {
  const [query, setQuery] = useState(
    new URLSearchParams(location.hash.split("?")[1] || "").get("q") || "",
  );
  const [category, setCategory] = useState("All places");
  const [sort, setSort] = useState("Recommended");
  const [visible, setVisible] = useState(6);
  const [view, setView] = useState("grid");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = destinations.filter(
      (d) =>
        (!q ||
          `${d.name} ${d.country} ${d.category}`.toLowerCase().includes(q)) &&
        (category === "All places" || d.category === category),
    );
    if (sort === "Price: low to high")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "Top rated")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [query, category, sort]);
  return (
    <main className="page-shell">
      <div className="page-intro">
        <span className="eyebrow">A WORLD OF POSSIBILITIES</span>
        <h1>
          Find your <em>somewhere.</em>
        </h1>
        <p>Considered places for whatever youâ€™re looking for.</p>
      </div>
      <div className="explore-toolbar">
        <label className="explore-search">
          <Search size={18} />
          <input
            placeholder="Search places or countries"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd>âŒ˜ K</kbd>
        </label>
        <div className="filter-selects">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {[
              "All places",
              ...new Set(destinations.map((d) => d.category)),
            ].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            aria-label="Sort destinations"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {["Recommended", "Price: low to high", "Top rated"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <div className="view-toggle">
            <button
              className={view === "grid" ? "active" : ""}
              onClick={() => setView("grid")}
            >
              Grid
            </button>
            <button
              className={view === "map" ? "active" : ""}
              onClick={() => setView("map")}
            >
              Map
            </button>
          </div>
        </div>
      </div>
      <div className="results-label">
        <span>{filtered.length} places to fall for</span>
        <span>
          Curated with care <Sparkles size={13} />
        </span>
      </div>
      {view === "map" ? (
        <DestinationMap places={filtered} />
      ) : filtered.length ? (
        <div className="destination-grid">
          {filtered.slice(0, visible).map((d) => (
            <DestinationCard
              key={d.id}
              destination={d}
              saved={saved.includes(d.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Compass size={30} />
          <h2>Not quite finding it?</h2>
          <p>Try a different place or clear your search.</p>
          <button
            className="button button-dark"
            onClick={() => {
              setQuery("");
              setCategory("All places");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      {view === "grid" && visible < filtered.length && (
        <button className="load-more" onClick={() => setVisible(visible + 3)}>
          A few more places <ArrowRight size={16} />
        </button>
      )}
    </main>
  );
}

export default Explore
