import { GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { education } from '../data/portfolio.js';

export default function Education() {
  const e = education;
  return (
    <section id="education" className="section" aria-labelledby="edu-h">
      <div className="container">
        <SectionHeading kicker="Education" title="Academic" accent="foundation" />
        <div className="edu reveal">
          <div className="edu-card">
            <span className="edu-icon"><GraduationCap size={30} strokeWidth={1.5} aria-hidden="true" /></span>
            <p className="edu-status">{e.status}</p>
            <h3 id="edu-h">{e.university}</h3>
            <p className="edu-college"><MapPin size={15} aria-hidden="true" /> {e.college}</p>
            <p className="edu-prog"><span className="muted">Programme</span><strong>{e.programme}</strong></p>
          </div>
          <div className="edu-areas">
            <h4>Academic areas</h4>
            <ol className="timeline">
              {e.areas.map((a) => <li key={a}><span>{a}</span></li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
