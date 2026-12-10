import { useEffect, useRef } from 'react';
import { X, CircleCheck, ExternalLink } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import Icon from './Icon.jsx';
import { mockups } from '../assets/mockups/index.js';

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (project && d && !d.open) d.showModal();
    if (!project && d?.open) d.close();
  }, [project]);

  if (!project) return <dialog ref={ref} className="modal" onClose={onClose} />;
  const p = project;
  const hasLinks = p.github || p.demo;

  return (
    <dialog ref={ref} className="modal" onClose={onClose} aria-labelledby="modal-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="modal-body">
        <button type="button" className="icon-btn modal-close" onClick={() => ref.current.close()} aria-label="Close project details">
          <X size={22} />
        </button>
        <img className="modal-img" src={mockups[p.mockup]} alt={`${p.name} illustration`} width="640" height="400" />
        <div className="modal-content">
          <div className="modal-meta"><StatusBadge status={p.status} /><span className="muted">{p.kind}</span></div>
          <h3 id="modal-title">{p.name}</h3>
          <p className="modal-sub">{p.subtitle}</p>
          <p>{p.description}</p>
          <div className="ps-grid">
            <div><h4>Problem addressed</h4><p>{p.problem}</p></div>
            <div><h4>Proposed solution</h4><p>{p.solution}</p></div>
          </div>
          <h4>{p.featuresLabel || 'Main features'}</h4>
          <ul className="check-list">
            {p.features.map((f) => <li key={f}><CircleCheck size={17} aria-hidden="true" />{f}</li>)}
          </ul>
          <h4>{p.techLabel || 'Technologies used'}</h4>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="modal-links">
            {p.github && <a className="btn btn-dark" href={p.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} /> View on GitHub</a>}
            {p.demo && <a className="btn btn-gold" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} /> Live demo</a>}
            {!hasLinks && <p className="muted small">Public repository and live demo are not available yet.</p>}
          </div>
        </div>
      </div>
    </dialog>
  );
}
