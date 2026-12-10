import { Eye, Target, CircleCheck } from 'lucide-react';
import { vision, mission } from '../data/portfolio.js';

export default function Vision() {
  return (
    <section id="vision" className="vision" aria-label="Professional vision and mission">
      <div className="container vision-grid">
        <div className="reveal">
          <p className="kicker"><Eye size={16} aria-hidden="true" /> Vision</p>
          <blockquote className="vision-quote">“{vision}”</blockquote>
        </div>
        <div className="mission reveal">
          <p className="kicker"><Target size={16} aria-hidden="true" /> Mission</p>
          <ul>
            {mission.map((m) => <li key={m}><CircleCheck size={19} aria-hidden="true" />{m}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
