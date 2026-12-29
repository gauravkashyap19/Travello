import { useEffect } from 'react'
import { Heart, X } from '../../icons.jsx'

function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 2600);
    return () => clearTimeout(timer);
  }, [message, onClose]);
  return message ? (
    <div className="toast" role="status">
      <Heart size={15} fill="currentColor" />
      {message}
      <button onClick={onClose} aria-label="Dismiss">
        <X size={15} />
      </button>
    </div>
  ) : null;
}

export default Toast
