import { Download, ArrowRight } from 'lucide-react';
import Icon from '../components/Icon.jsx';
import { highlights } from '../data/portfolio.js';
import { PDF_URL, PDF_NAME } from '../config.js';

export default function Highlights() {
  return (
    <section className="highlights" aria-label="Professional highlights">
      <div className="container">
        <ul className="hl-grid">
          {highlights.map((h, i) => (
            <li key={h.title} className="hl reveal" style={{ '--d': `${i * 80}ms` }}>
              <Icon name={h.icon} size={34} strokeWidth={1.4} className="hl-icon" />
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
        {PDF_URL ? (
          <a className="strip-btn reveal" href={PDF_URL} download={PDF_NAME}>
            <Download size={16} aria-hidden="true" /> Download My Full Portfolio (PDF)
          </a>
        ) : (
          <a className="strip-btn reveal" href="#projects">Explore My Projects <ArrowRight size={16} aria-hidden="true" /></a>
        )}
      </div>
    </section>
  );
}
