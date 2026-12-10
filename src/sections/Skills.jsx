import { CodeXml, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Icon from '../components/Icon.jsx';
import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="section alt" aria-label="Technical skills">
      <div className="container">
        <SectionHeading kicker="Technical skills" title="Skills I’m" accent="developing" lead={skills.note} />
        <div className="skills-grid">
          <div className="skill-panel reveal">
            <h3><CodeXml size={22} aria-hidden="true" /> Programming languages & technologies</h3>
            <ul className="lang-list">
              {skills.languages.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </div>
          <div className="skill-panel reveal">
            <h3><Layers size={22} aria-hidden="true" /> Additional areas</h3>
            <ul className="area-list">
              {skills.areas.map((a) => (
                <li key={a.name}><Icon name={a.icon} size={20} />{a.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
