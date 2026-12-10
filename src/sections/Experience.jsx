import SectionHeading from '../components/SectionHeading.jsx';
import Icon from '../components/Icon.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section id="experience" className="section cream" aria-label="Experience and community engagement">
      <div className="container">
        <SectionHeading kicker="Experience" title="Experience &" accent="community engagement" />
        <ol className="xp">
          {experience.map((x) => (
            <li key={x.title} className="xp-item reveal">
              <span className="xp-dot"><Icon name={x.icon} size={20} /></span>
              <div className="xp-card">
                <p className="xp-context">{x.context}</p>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
