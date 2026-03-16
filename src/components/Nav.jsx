import React, { useState, useEffect } from 'react';
import './Nav.css';

const NAV_LINKS = [
  { href: '#about',    label: 'About'    },
  { href: '#why',      label: 'Why Join' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#criteria', label: 'Criteria' },
  { href: '#prizes',   label: 'Prizes'   },
  { href: '#rules',    label: 'Rules'    },
  { href: '#register', label: 'Register' },
  { href: '#contact',  label: 'Contact'  },
];

export default function Nav() {
  const [open, setOpen]       = useState(false);
  const [active, setActive]   = useState('');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const onScroll = () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <div className="nav-logo">HERO'S MEDAL<br />HACKATHON</div>

      <button
        className={`nav-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        <span /><span /><span />
      </button>

      <ul className={`nav-links ${open ? 'open' : ''}`} role="list">
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={active === href.slice(1) ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-hud" aria-label="Game HUD">
        <div>1P &nbsp;<span className="hud-score">0052413</span></div>
        <div>SCORE &nbsp;<span className="hud-score">0012367</span></div>
        <div className="hud-lives">
          LIVES&nbsp;
          <span className="lives-row" aria-label="3 lives">
            <span className="heart" aria-hidden="true" />
            <span className="heart" aria-hidden="true" />
            <span className="heart" aria-hidden="true" />
          </span>
        </div>
      </div>
    </nav>
  );
}
