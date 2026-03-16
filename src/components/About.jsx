import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import './About.css';

function PixelCard({ title, children, delay = 0 }) {
  const ref = useReveal(delay);
  return (
    <div className="pixel-card reveal" ref={ref}>
      <div className="card-title">{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default function About() {
  const sdgRef = useReveal(200);

  return (
    <section id="about" className="bg-panel">
      <div className="section-inner">
        <PixelHeading>About the <em>Event</em></PixelHeading>

        <div className="about-grid">
          <PixelCard title="What Is It?" delay={0}>
            <p>
              A <strong>high-intensity, time-bound</strong> hardware or software hackathon where
              participants design and build engineering solutions inspired by{' '}
              <strong>real-world heroism and service</strong>.
            </p>
            <br />
            <p>
              Teams are given a limited timeframe to ideate, prototype, and refine a working
              solution. By the end, they present a functional prototype and pitch explaining
              the problem addressed, the solution design, and its real-world impact.
            </p>
            <br />
            <p>
              <strong>Execution over theory.</strong> Work under pressure, make engineering
              trade-offs, and deliver solutions that are both innovative and practical.
            </p>
          </PixelCard>

          <PixelCard title="About ACCESS DLSU" delay={120}>
            <p>
              The <strong>Association of Computer Engineering Students (ACCESS)</strong> is the
              professional student organization representing Computer Engineering students of{' '}
              <strong>De La Salle University Manila</strong>.
            </p>
            <br />
            <p>
              Built on the values of <strong>growth, innovation, and collaboration</strong>,
              ACCESS delivers academic initiatives, professional development programs, and
              high-impact events that prepare future-ready engineers.
            </p>
            <br />
            <p>
              Part of the Council of Student Organizations, ACCESS plays an active role
              in student life through community engagement and an active digital presence.
            </p>
          </PixelCard>
        </div>

        <div className="sdg-banner reveal" ref={sdgRef}>
          <div className="sdg-label">Hackathon Theme</div>
          <div className="sdg-title">SDG 9 &mdash; Industry, Innovation, and Infrastructure</div>
          <p className="sdg-desc">
            Build solutions that promote technological advancement, sustainable industrial
            development, resilient infrastructure, and engineering that serves communities.
            All projects must clearly demonstrate alignment with SDG 9 in both concept and execution.
          </p>
        </div>
      </div>
    </section>
  );
}
