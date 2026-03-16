import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { prizes } from '../data/eventData';
import './Prizes.css';

const BAR_HEIGHTS = { 1: 120, 2: 90, 3: 65 };
const PLACE_CLASS = { 1: 'place-gold', 2: 'place-silver', 3: 'place-bronze' };

function TrophyCup({ color }) {
  return (
    <svg width="48" height="56" viewBox="0 0 48 56" fill="none" aria-hidden="true">
      <rect x="6" y="0" width="36" height="6" rx="3" fill={color} />
      <rect x="9" y="6" width="30" height="24" rx="15" fill={color} />
      <rect x="21" y="30" width="6" height="12" fill={color} opacity="0.7" />
      <rect x="12" y="42" width="24" height="6" rx="3" fill={color} />
      <rect x="3" y="6" width="6" height="14" rx="3" fill={color} opacity="0.6" />
      <rect x="39" y="6" width="6" height="14" rx="3" fill={color} opacity="0.6" />
    </svg>
  );
}

function PodiumBlock({ item, delay }) {
  const ref = useReveal(delay);
  const cls = PLACE_CLASS[item.rank];
  const barH = BAR_HEIGHTS[item.rank];

  return (
    <div className={`podium-block ${cls} reveal`} ref={ref}>
      <div className="trophy-wrap">
        <TrophyCup color={item.color} />
      </div>
      <div className="podium-place">{item.place}</div>
      <div className="podium-amount" style={{ color: item.color }}>
        {item.amount}
      </div>
      <div
        className="podium-bar"
        style={{ height: barH, borderColor: item.color, background: `${item.color}0f` }}
        aria-hidden="true"
      >
        <span className="podium-rank">{item.rank}</span>
      </div>
    </div>
  );
}

export default function Prizes() {
  // Sort: 2nd, 1st, 3rd for podium visual order
  const ordered = [
    prizes.find(p => p.rank === 2),
    prizes.find(p => p.rank === 1),
    prizes.find(p => p.rank === 3),
  ];

  return (
    <section id="prizes" className="bg-panel">
      <div className="section-inner">
        <PixelHeading><em>Prize</em> Pool</PixelHeading>
        <div className="podium-outer">
          {ordered.map((item, i) => (
            <PodiumBlock key={item.id} item={item} delay={i === 1 ? 0 : (i + 1) * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
