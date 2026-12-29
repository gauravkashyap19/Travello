import { useState } from 'react'
import { packages } from '../data/travel.js'
import PackageCard from '../components/package/PackageCard.jsx'

function Packages() {
  const [sort, setSort] = useState("Recommended");
  const list =
    sort === "Price: low to high"
      ? [...packages].sort((a, b) => a.price - b.price)
      : packages;
  return (
    <main className="page-shell">
      <div className="page-intro">
        <span className="eyebrow">THOUGHTFULLY PUT TOGETHER</span>
        <h1>
          Journeys with <em>a little soul.</em>
        </h1>
        <p>More than a booking. A better way to be somewhere.</p>
      </div>
      <div className="results-label">
        <span>{list.length} considered journeys</span>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option>Recommended</option>
          <option>Price: low to high</option>
        </select>
      </div>
      <div className="package-grid package-grid-page">
        {list.map((p) => (
          <PackageCard key={p.id} pack={p} />
        ))}
      </div>
    </main>
  );
}

export default Packages
