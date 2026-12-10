import { useEffect, useState } from 'react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';
import { img } from '../config.js';

export default function Hero() {
  const greetingPrefix = 'Hi, I’m ';
  const greetingName = 'Eric.';
  const greeting = `${greetingPrefix}${greetingName}`;
  const titleEnd = greeting.length + profile.title.length;
  const fullTextLength = titleEnd + profile.intro.length;
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedLength(fullTextLength);
      return;
    }

    const timer = window.setInterval(() => {
      setTypedLength((current) => {
        const next = Math.min(current + 1, fullTextLength);
        if (next === fullTextLength) window.clearInterval(timer);
        return next;
      });
    }, 45);

    return () => window.clearInterval(timer);
  }, [fullTextLength]);

  const typedGreeting = greeting.slice(0, typedLength);
  const typedGreetingPrefix = typedGreeting.slice(0, greetingPrefix.length);
  const typedGreetingName = typedGreeting.slice(greetingPrefix.length);
  const typedTitle = profile.title.slice(0, Math.max(0, typedLength - greeting.length));
  const typedIntro = profile.intro.slice(0, Math.max(0, typedLength - titleEnd));

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-loc"><MapPin size={16} aria-hidden="true" /> {profile.location} · University of Rwanda</p>
          <h1 id="hero-title">
            <span className="sr-only">{greeting}</span>
            <span aria-hidden="true">
              {typedGreetingPrefix}<span className="gold">{typedGreetingName}</span>
              {typedLength < greeting.length && <span className="type-cursor" />}
            </span>
          </h1>
          <p className="hero-title">
            <span className="sr-only">{profile.title}</span>
            <span aria-hidden="true">
              {typedTitle}
              {typedLength >= greeting.length && typedLength < titleEnd && <span className="type-cursor" />}
            </span>
          </p>
          <p className="hero-intro">
            <span className="sr-only">{profile.intro}</span>
            <span aria-hidden="true">
              {typedIntro}
              {typedLength >= titleEnd && typedLength < fullTextLength && <span className="type-cursor" />}
            </span>
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-gold">Explore My Work <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="#contact" className="btn btn-outline"><Mail size={18} aria-hidden="true" /> Contact Me</a>
          </div>
          <p className="hero-tagline">{profile.tagline}</p>
        </div>
        <div className="hero-photo">
          <div className="photo-shape" aria-hidden="true">
            <span className="shape-back" />
            <span className="shape-front" />
          </div>
          <picture>
            <source srcSet={img('eric-cutout.webp')} type="image/webp" />
            <img src={img('eric-cutout.png')} alt="Portrait of Eric in a dark suit and tie"
              width="900" height="893" fetchPriority="high" decoding="async" />
          </picture>
        </div>
      </div>
    </section>
  );
}
