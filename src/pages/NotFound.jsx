import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from '../icons.jsx'

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">A LITTLE DETOUR</span>
      <div className="not-found-number">404</div>
      <h1>
        This page took
        <br />
        <em>the scenic route.</em>
      </h1>
      <p>
        We couldnâ€™t find where you were headed. Letâ€™s get you somewhere lovely.
      </p>
      <Link className="button button-dark" to="/">
        Back to the beginning <ArrowRight size={16} />
      </Link>
      <Compass className="not-found-compass" size={50} />
    </main>
  );
}

export default NotFound
