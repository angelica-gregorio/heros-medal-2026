import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { whyJoin, techTags } from '../data/eventData';
import './WhyJoin.css';

const ICONS = {
  bolt: (
    <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
      <polygon points="16,0 4,20 14,20 12,36 24,14 14,14" fill="#f5c842" />
    </svg>
  ),
  wrench: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="13" y="2" width="6" height="10" rx="3" fill="#f5c842" />
      <rect x="2" y="20" width="16" height="6" rx="2" transform="rotate(-45 2 20)" fill="#f5c842" />
      <rect x="14" y="10" width="5" height="18" rx="2" transform="rotate(-45 14 10)" fill="#f5c842" />
    </svg>
  ),
  trophy: (
    <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
      <rect x="4" y="0" width="24" height="4" rx="2" fill="#f5c842" />
      <rect x="6" y="4" width="20" height="16" rx="10" fill="#f5c842" />
      <rect x="14" y="20" width="4" height="8" fill="#b88c22" />
      <rect x="8" y="28" width="16" height="4" rx="2" fill="#f5c842" />
      <rect x="2" y="4" width="4" height="10" rx="2" fill="#b88c22" />
      <rect x="26" y="4" width="4" height="10" rx="2" fill="#b88c22" />
    </svg>
  ),
  people: (
    <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
      <circle cx="12" cy="8" r="6" fill="#f5c842" />
      <rect x="4" y="16" width="16" height="14" rx="4" fill="#f5c842" />
      <circle cx="28" cy="8" r="6" fill="#b88c22" />
      <rect x="20" y="16" width="16" height="14" rx="4" fill="#b88c22" />
    </svg>
  ),
  world: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="13" stroke="#f5c842" strokeWidth="3" fill="none" />
      <ellipse cx="16" cy="16" rx="6" ry="13" stroke="#f5c842" strokeWidth="2" fill="none" />
      <line x1="3" y1="16" x2="29" y2="16" stroke="#f5c842" strokeWidth="2" />
      <line x1="6" y1="9" x2="26" y2="9" stroke="#f5c842" strokeWidth="1.5" />
      <line x1="6" y1="23" x2="26" y2="23" stroke="#f5c842" strokeWidth="1.5" />
    </svg>
  ),
};

function FeatureCard({ item, delay }) {
  const ref = useReveal(delay);
  return (
    <div className="feature-card reveal" ref={ref}>
      <div className="feature-icon" aria-hidden="true">{ICONS[item.icon]}</div>
      <span className="feature-label">{item.label}</span>
      <p className="feature-desc">{item.desc}</p>
    </div>
  );
}

export default function WhyJoin() {
  const whoRef  = useReveal(100);
  const tagsRef = useReveal(0);

  return (
    <section id="why" className="bg-dark">
      <div className="section-inner">
        <PixelHeading>Why <em>You</em> Should Join</PixelHeading>

        <div className="feature-grid">
          {whyJoin.map((item, i) => (
            <FeatureCard key={item.id} item={item} delay={i * 80} />
          ))}
        </div>

        <div className="who-box reveal" ref={whoRef}>
          <p>
            Open to <strong>all undergraduate students</strong> regardless of degree program or
            prior hackathon experience. No specific program or specialization required.
          </p>
          <p>
            Whether you come from an engineering, computing, or non-technical background,
            what matters most is <strong>curiosity, teamwork, and the drive to create</strong>.
          </p>
        </div>

        <p className="tag-section-title">Allowed Technologies</p>

        <div className="tag-row reveal" ref={tagsRef}>
          {techTags.map((t, i) => (
            <span key={i} className={`tag ${t.type === 'red' ? 'tag-red' : ''}`}>
              {t.label}
            </span>
          ))}
        </div>

        <p className="tag-note">
          No restrictions on programming languages or platforms &mdash; all tools must be
          disclosed during the final presentation.
        </p>
      </div>
    </section>
  );
}
