import { useState } from 'react'
import { ArrowRight } from '../icons.jsx'

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <main className="page-shell contact-page">
      <div className="page-intro">
        <span className="eyebrow">A REAL PERSON, ON THE OTHER SIDE</span>
        <h1>
          Letâ€™s talk <em>travel.</em>
        </h1>
        <p>Questions, daydreams, half-formed plans. Weâ€™re listening.</p>
      </div>
      <div className="contact-layout">
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label>
            Your name
            <input required placeholder="What should we call you?" />
          </label>
          <label>
            Email address
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            Whatâ€™s on your mind?
            <select>
              <option>A trip Iâ€™m dreaming about</option>
              <option>A question about a journey</option>
              <option>Just saying hello</option>
            </select>
          </label>
          <label>
            Your note
            <textarea
              required
              placeholder="Tell us a little about it..."
              rows="5"
            />
          </label>
          <button className="button button-dark">
            {sent ? "Note received â€” thank you" : "Send us a note"}{" "}
            <ArrowRight size={16} />
          </button>
          {sent && (
            <p className="form-notice">
              Thanks for writing. This demo has saved your submission locally
              for this session.
            </p>
          )}
        </form>
        <aside className="contact-aside">
          <span className="eyebrow">HERE WHEN YOU NEED US</span>
          <h2>
            Good conversations
            <br />
            make good trips.
          </h2>
          <p>
            We usually get back within one working day. Our favorite questions
            are the ones that start with â€œwhat if...â€
          </p>
          <div>
            <span>GENERAL HELLO</span>
            <b>hello@travello.example</b>
          </div>
          <div>
            <span>OUR HOURS</span>
            <b>Monday â€” Friday, 9 to 5</b>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Contact
