import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { contacts } from '../data/eventData';
import './Contact.css';

function Avatar() {
  return (
    <div className="avatar" aria-hidden="true">
      <svg width="48" height="52" viewBox="0 0 48 52" fill="none">
        <circle cx="24" cy="16" r="14" fill="var(--gold-dim)" stroke="var(--gold)" strokeWidth="2" />
        <rect x="4" y="34" width="40" height="18" rx="8" fill="var(--gold-dim)" stroke="var(--gold)" strokeWidth="2" />
      </svg>
    </div>
  );
}

function ContactCard({ person, delay }) {
  const ref = useReveal(delay);
  return (
    <div className="contact-card reveal" ref={ref}>
      <Avatar />
      <span className="contact-role">{person.role}</span>
      <div className="contact-name">{person.name}</div>
      <div className="contact-info">
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <br />
        {person.phone}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="bg-dark">
      <div className="section-inner">
        <PixelHeading><em>Contact</em> Us</PixelHeading>
        <div className="contact-grid">
          {contacts.map((person, i) => (
            <ContactCard key={person.id} person={person} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
