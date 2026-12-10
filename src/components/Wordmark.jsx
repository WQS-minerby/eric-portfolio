export default function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`} aria-label="ERIC.">
      ERIC<span className="gold">.</span>
    </span>
  );
}
