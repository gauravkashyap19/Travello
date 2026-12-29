import { useState } from 'react'
import { CalendarDays, MapPin, Search, Users } from '../../icons.jsx'
import { destinations } from '../../data/travel.js'

function SearchPanel() {
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travelers, setTravelers] = useState("2 travelers");
  const [category, setCategory] = useState("Any kind of trip");
  return (
    <form
      className="search-panel"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (destination) params.set("q", destination);
        if (category !== "Any kind of trip") params.set("category", category);
        location.href = `#/explore?${params}`;
      }}
    >
      <label className="search-field">
        <span>
          <MapPin size={16} /> WHERE TO?
        </span>
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          list="destination-suggestions"
          placeholder="Anywhere you dream of"
        />
        <datalist id="destination-suggestions">
          {destinations.map((d) => (
            <option key={d.id} value={d.name} />
          ))}
        </datalist>
      </label>
      <label className="search-field">
        <span>
          <CalendarDays size={16} /> WHEN?
        </span>
        <input
          aria-label="Travel dates"
          value={dates}
          onChange={(e) => setDates(e.target.value)}
          placeholder="Add your dates"
          onFocus={(e) => (e.target.type = "date")}
        />
      </label>
      <label className="search-field">
        <span>
          <Users size={16} /> WHOâ€™S COMING?
        </span>
        <select
          value={travelers}
          onChange={(e) => setTravelers(e.target.value)}
        >
          <option>1 traveler</option>
          <option>2 travelers</option>
          <option>3 travelers</option>
          <option>4+ travelers</option>
        </select>
      </label>
      <label className="search-field search-category">
        <span>THE FEELING</span>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Any kind of trip</option>
          <option>Beaches</option>
          <option>Mountains</option>
          <option>Adventure</option>
          <option>Cultural Experiences</option>
        </select>
      </label>
      <button className="search-submit" aria-label="Search destinations">
        <Search size={20} />
      </button>
    </form>
  );
}

export default SearchPanel
