import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from '../icons.jsx'
import { destinations, packages, imageUrl } from '../data/travel.js'
import DestinationCard from '../components/destination/DestinationCard.jsx'
import PackageCard from '../components/package/PackageCard.jsx'
import SearchPanel from '../components/home/SearchPanel.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'

function Home({ saved, onToggle }) {
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={imageUrl("photo-1476514525535-07fb3b4ae5f1", 2200)}
          alt="A still alpine lake surrounded by mountains"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker">
            <span className="kicker-line" /> THE WORLD, A LITTLE CLOSER
          </span>
          <h1>
            Discover your
            <br />
            <em>next adventure.</em>
          </h1>
          <p>
            Good journeys stay with you. Find the places
            <br className="desktop-only" /> and experiences that feel like
            yours.
          </p>
          <Link className="button button-light" to="/explore">
            Find your somewhere <ArrowRight size={17} />
          </Link>
        </div>
        <div className="hero-caption">
          <span>01 / 06</span>
          <span>Lake Bled, Slovenia</span>
          <span>46Â°21â€™N â€” 14Â°06â€™E</span>
        </div>
        <div className="hero-stamp">
          <span>
            TRAVEL
            <br />
            SLOWLY
          </span>
          <Compass size={29} />
        </div>
      </section>
      <div className="search-wrap">
        <SearchPanel />
      </div>
      <section className="home-section destination-section">
        <SectionHeading
          eyebrow="PLACES THAT STAY WITH YOU"
          title="Somewhere worth the journey"
          action="Explore all places"
        />
        <div className="destination-grid">
          {destinations.slice(0, 3).map((d) => (
            <DestinationCard
              key={d.id}
              destination={d}
              saved={saved.includes(d.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      </section>
      <section className="manifesto">
        <div className="manifesto-image">
          <img
            src={imageUrl("photo-1469854523086-cc02fe5d8800", 1100)}
            alt="Open road through a beautiful mountain valley"
            loading="lazy"
          />
          <span className="image-note">TAKE THE SCENIC ROUTE</span>
        </div>
        <div className="manifesto-copy">
          <span className="eyebrow">A DIFFERENT WAY TO SEE THE WORLD</span>
          <h2>
            Less itinerary.
            <br />
            <em>More intuition.</em>
          </h2>
          <p>
            We believe the best trips leave room for the unexpected. Our
            local-minded journeys bring you closer to a place, its people, and
            the little moments you didnâ€™t plan for.
          </p>
          <Link className="text-link" to="/about">
            The Travello point of view <ArrowRight size={16} />
          </Link>
          <div className="manifesto-values">
            <span>
              <b>01</b> Thoughtful by design
            </span>
            <span>
              <b>02</b> Local at heart
            </span>
          </div>
        </div>
      </section>
      <section className="home-section curated-section">
        <SectionHeading
          eyebrow="GOOD PLANS, ALREADY MADE"
          title="Journeys with a point of view"
          action="See all journeys"
          to="/packages"
        />
        <div className="package-grid">
          {packages.map((p) => (
            <PackageCard key={p.id} pack={p} />
          ))}
        </div>
      </section>
      <section className="quote-band">
        <span className="quote-mark">â€œ</span>
        <blockquote>
          The best souvenirs are the stories you didnâ€™t know you were going to
          collect.
        </blockquote>
        <span className="quote-byline">â€” A TRAVELLO KIND OF TRAVELER</span>
        <div className="quote-decoration">T</div>
      </section>
      <section className="home-section final-cta">
        <span className="eyebrow">YOUR NEXT CHAPTER IS OUT THERE</span>
        <h2>
          Letâ€™s make a little
          <br />
          <em>room for wonder.</em>
        </h2>
        <Link className="button button-dark" to="/plan-trip">
          Start planning <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}

export default Home
