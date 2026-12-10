import { Mail, MapPin, Download, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { contact, profile, socials } from '../data/portfolio.js';
import { PDF_URL, PDF_NAME } from '../config.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { /* clipboard unavailable — the address is visible as text */ }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="reveal">
          <p className="kicker">Contact</p>
          <h2 id="contact-title">{contact.heading.replace('Meaningful Together.', '')}<span className="gold">Meaningful Together.</span></h2>
          <p className="contact-text">{contact.text}</p>
          <div className="hero-cta">
            <a className="btn btn-gold" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> Email Me</a>
            {PDF_URL && <a className="btn btn-outline" href={PDF_URL} download={PDF_NAME}><Download size={18} aria-hidden="true" /> Download PDF</a>}
          </div>
        </div>
        <div className="contact-card reveal">
          <dl>
            <div><dt>Name</dt><dd>{profile.name}</dd></div>
            <div>
              <dt>Email</dt>
              <dd className="email-row">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" className="icon-btn sm" onClick={copy} aria-label="Copy email address">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </dd>
            </div>
            <div><dt>Location</dt><dd><MapPin size={15} aria-hidden="true" /> {profile.location}</dd></div>
          </dl>
          <ul className="socials" aria-label="Social and contact links">
            {socials.filter((s) => s.id !== 'email').map((s) => (
              <li key={s.id}>
                {s.href ? (
                  <a href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    <Icon name={s.id} size={18} /> <span>{s.id === 'phone' ? `${s.label}: ${s.value}` : s.label}</span>
                  </a>
                ) : (
                  <span className="soon" title={`${s.label} link coming soon`}>
                    <Icon name={s.id} size={18} /> <span>{s.label}</span><em>Coming soon</em>
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="sr-only" role="status" aria-live="polite">{copied ? 'Email address copied' : ''}</p>
        </div>
      </div>
    </section>
  );
}
