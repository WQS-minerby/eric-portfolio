import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import { projects } from '../data/portfolio.js';
import { mockups } from '../assets/mockups/index.js';

export default function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container">
        <SectionHeading kicker="Project portfolio" title="Selected" accent="work & initiatives"
          lead="Software projects and community initiatives — each labelled with its current status." />
        <div className="proj-grid">
          {projects.map((p, i) => (
            <article key={p.id} className="proj reveal" style={{ '--d': `${(i % 2) * 90}ms` }}>
              <button type="button" className="proj-media" onClick={() => setOpen(p)} aria-label={`Open details for ${p.name}`}>
                <img src={mockups[p.mockup]} alt="" width="640" height="400" loading="lazy" />
              </button>
              <div className="proj-body">
                <div className="proj-meta"><StatusBadge status={p.status} /><span>{p.kind}</span></div>
                <h3>{p.name}</h3>
                <p className="proj-sub">{p.subtitle}</p>
                <p>{p.description}</p>
                <ul className="tags small">{p.tech.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>
                <button type="button" className="link-btn" onClick={() => setOpen(p)}>
                  View project details <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
