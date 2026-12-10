import { profile } from '../data/portfolio.js';

export default function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`} aria-label={profile.wordmark}>
      Eric<span className="gold">|</span>
    </span>
  );
}
