import { about, aboutBelief, identity } from '../data/portfolio.js';
import { img } from '../config.js';

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-photo reveal">
          <img src={img('eric-profile.jpg')} alt="Eric, professional headshot" width="800" height="800" loading="lazy" decoding="async" />
          <span className="about-frame" aria-hidden="true" />
        </div>
        <div className="about-copy">
          <p className="kicker reveal">About me</p>
          <h2 id="about-title" className="reveal">Technology that <span className="gold-ink">teaches</span>, solutions that <span className="gold-ink">serve</span>.</h2>
          {about.map((p) => <p key={p} className="reveal">{p}</p>)}
          <blockquote className="belief reveal">{aboutBelief}<cite>— Eric</cite></blockquote>
          <ul className="chips reveal" aria-label="Professional identity">
            {identity.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
