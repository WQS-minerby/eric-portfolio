import { ArrowUp } from 'lucide-react';
import Wordmark from './Wordmark.jsx';
import { profile, nav } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Wordmark />
          <p className="footer-tag">{profile.tagline}</p>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          {nav.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a href="#home" className="icon-btn to-top" aria-label="Back to top"><ArrowUp size={18} /></a>
      </div>
      <p className="container footer-copy">© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
    </footer>
  );
}
