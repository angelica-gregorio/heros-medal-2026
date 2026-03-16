import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { timeline } from '../data/eventData';
import './Timeline.css';

function TimelineNode({ status }) {
  if (status === 'done') return <span className="node-check" aria-hidden="true" />;
  if (status === 'active') return <span className="node-star" aria-hidden="true" />;
  if (status === 'upcoming') return <span className="node-play" aria-hidden="true" />;
  return <span className="node-bang" aria-hidden="true">!</span>;
}

function TimelineItem({ item, delay }) {
  const ref = useReveal(delay);
  return (
    <div className={`timeline-item ${item.status} reveal`} ref={ref}>
      <div className="timeline-node" aria-label={item.status}>
        <TimelineNode status={item.status} />
      </div>
      <div className="timeline-content">
        <div className="timeline-date">{item.date}</div>
        <div className="timeline-event">{item.event}</div>
        <div className="timeline-detail">{item.detail}</div>
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="bg-alt">
      <div className="section-inner">
        <PixelHeading>Event <em>Timeline</em></PixelHeading>
        <div className="timeline-wrap">
          <div className="timeline-track" aria-hidden="true" />
          {timeline.map((item, i) => (
            <TimelineItem key={item.id} item={item} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
