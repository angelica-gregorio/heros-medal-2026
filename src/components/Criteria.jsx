import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { criteria } from '../data/eventData';
import './Criteria.css';

function CriteriaCard({ item, delay }) {
  const ref = useReveal(delay);
  return (
    <div className="criteria-card reveal" ref={ref}>
      <div className="criteria-watermark" aria-hidden="true">{item.pct}</div>
      <span className="criteria-pct">{item.pct}%</span>
      <span className="criteria-name">{item.name}</span>
      <p className="criteria-desc">{item.desc}</p>
    </div>
  );
}

export default function Criteria() {
  const tableRef = useReveal(100);

  return (
    <section id="criteria" className="bg-dark">
      <div className="section-inner">
        <PixelHeading>Criteria for <em>Judging</em></PixelHeading>

        <div className="criteria-grid">
          {criteria.map((item, i) => (
            <CriteriaCard key={item.id} item={item} delay={i * 80} />
          ))}
        </div>

        <div className="pres-table reveal" ref={tableRef}>
          <div className="pres-table-head">
            <div>Segment</div>
            <div>Time Allotted</div>
          </div>
          <div className="pres-row">
            <div>Preparation</div>
            <div>2 minutes</div>
          </div>
          <div className="pres-row highlight">
            <div>Presentation</div>
            <div>5 minutes</div>
          </div>
          <div className="pres-row">
            <div>Q&amp;A with Judges</div>
            <div>3 minutes</div>
          </div>
          <div className="pres-total">
            Total per team: 10 minutes &nbsp;&middot;&nbsp; Strict time limits enforced
          </div>
        </div>
      </div>
    </section>
  );
}
