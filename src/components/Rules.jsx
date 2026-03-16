import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { rules } from '../data/eventData';
import './Rules.css';

function RuleGroup({ group, delay }) {
  const ref = useReveal(delay);
  return (
    <div className="rule-group reveal" ref={ref}>
      <div className="rule-group-title">{group.title}</div>
      <ul className="rule-list">
        {group.items.map((item, i) => (
          <li key={i} className={item.allowed ? '' : 'no'}>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Rules() {
  return (
    <section id="rules" className="bg-dark">
      <div className="section-inner">
        <PixelHeading>Hackathon <em>Rulebook</em></PixelHeading>
        <div className="rules-grid">
          {rules.map((group, i) => (
            <RuleGroup key={group.id} group={group} delay={(i % 2) * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
