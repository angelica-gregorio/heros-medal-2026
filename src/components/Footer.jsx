import React from 'react';
import { eventData } from '../data/eventData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        ACCESS DLSU &nbsp;&middot;&nbsp; The Hero's Medal Hackathon 2026
      </div>
      <div className="footer-links">
        De La Salle University Manila &nbsp;&middot;&nbsp; Council of Student Organizations
        <br />
        <a href={eventData.registrationLink} target="_blank" rel="noopener noreferrer">Register</a>
        &nbsp;&middot;&nbsp;
        <a href={eventData.ideathonLink} target="_blank" rel="noopener noreferrer">Ideathon</a>
        &nbsp;&middot;&nbsp;
        <a href="#hero">Back to Top</a>
      </div>
      <p className="footer-tagline">PRESS START TO BEGIN</p>
    </footer>
  );
}
