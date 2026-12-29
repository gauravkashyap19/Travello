import { Link } from 'react-router-dom'
import { ArrowRight } from '../../icons.jsx'

function SectionHeading({ eyebrow, title, action, to = "/explore" }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <Link className="text-link" to={to}>
        {action}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export default SectionHeading
