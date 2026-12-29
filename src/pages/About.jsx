import { Link } from 'react-router-dom'
import { ArrowRight } from '../icons.jsx'
import { imageUrl } from '../data/travel.js'

function About() {
  return (
    <main className="page-shell about-page">
      <div className="page-intro">
        <span className="eyebrow">WEâ€™RE GLAD YOUâ€™RE HERE</span>
        <h1>
          Travel can change
          <br />
          <em>the shape of a day.</em>
        </h1>
        <p>And sometimes, the shape of you.</p>
      </div>
      <div className="about-hero">
        <img
          src={imageUrl("photo-1500530855697-b586d89ba3ee", 1500)}
          alt="A traveler walking into a wide open landscape"
        />
        <span>GO WITH AN OPEN HEART</span>
      </div>
      <div className="about-story">
        <span className="eyebrow">WHY WE STARTED</span>
        <div>
          <h2>
            We wanted travel to feel like <em>being there.</em>
          </h2>
          <p>
            Not a checklist. Not a race to the next landmark. Travello began
            with a simple thought: a good journey brings you closer to the life
            of a place. The corner cafÃ©, the unplanned conversation, the long
            way back.
          </p>
          <p>
            So we make space for those moments. With local knowledge, thoughtful
            details, and plans that leave room to breathe.
          </p>
        </div>
      </div>
      <div className="values-grid">
        {[
          [
            "01",
            "Stay curious",
            "Follow the question. Take the side street. Keep looking.",
          ],
          [
            "02",
            "Leave it better",
            "Travel with care for the people and places that welcome us.",
          ],
          [
            "03",
            "Make room",
            "The best moments rarely need a booking confirmation.",
          ],
        ].map(([n, t, p]) => (
          <article key={n}>
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{p}</p>
          </article>
        ))}
      </div>
      <div className="team-note">
        <span className="eyebrow">A NOTE FROM OUR LITTLE TEAM</span>
        <h2>
          Weâ€™re travelers first.
          <br />
          <em>And always learning.</em>
        </h2>
        <Link className="text-link" to="/contact">
          Come say hello <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}

export default About
