import SectionHeading from '../components/SectionHeading.jsx';
import Icon from '../components/Icon.jsx';
import { values } from '../data/portfolio.js';

export default function Values() {
  return (
    <section className="section" aria-label="Leadership and professional values">
      <div className="container">
        <SectionHeading kicker="Leadership" title="Professional" accent="values" center />
        <ul className="values">
          {values.map((v, i) => (
            <li key={v.name} className="reveal" style={{ '--d': `${i * 50}ms` }}>
              <Icon name={v.icon} size={26} strokeWidth={1.5} />
              <span>{v.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
