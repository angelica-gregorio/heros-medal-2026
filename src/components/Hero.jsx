import React, { useEffect, useRef } from 'react';
import { eventData } from '../data/eventData';
import './Hero.css';

function StarCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const STARS = Array.from({ length: 140 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() < 0.65 ? 1 : Math.random() < 0.85 ? 1.5 : 2,
      phase: Math.random() * Math.PI * 2,
      speed: 1.5 + Math.random() * 2.5,
    }));

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let last = 0;
    const draw = (ts) => {
      const dt = (ts - last) / 1000;
      last = ts;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      STARS.forEach(s => {
        s.phase += dt * s.speed;
        const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,237,223,${alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="star-canvas" aria-hidden="true" />;
}

function PixelScene() {
  const grassRef = useRef(null);

  useEffect(() => {
    const container = grassRef.current;
    if (!container) return;
    const heights = [18,24,28,20,32,22,26,18,30,24,16,28,22,32,20];
    const count = Math.ceil(window.innerWidth / 14) + 6;
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const blade = document.createElement('div');
      blade.className = 'grass-blade';
      blade.style.height = heights[i % heights.length] + 'px';
      blade.style.width  = '10px';
      container.appendChild(blade);
    }
  }, []);

  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="scene-bricks" />
      <div className="scene-grass" ref={grassRef} />
      <div className="scene-ground" />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero-section" aria-label="Hero section">
      <StarCanvas />

      <div className="hero-content">
        <div className="hud-bar" aria-hidden="true">
          <span>1P &nbsp; 0052413</span>
          <span>SCORE &nbsp; 0012367</span>
          <span className="hud-lives-bar">
            <span className="heart" /><span className="heart" /><span className="heart" />
          </span>
        </div>

        <h1 className="hero-title">{eventData.title}</h1>
        <p className="hero-subtitle">{eventData.subtitle}</p>

        <div className="medal-wrap" aria-hidden="true">
          <div className="medal-ribbon" />
          <div className="medal-body" />
        </div>

        <p className="insert-coin" aria-hidden="true">— INSERT COIN —</p>
        <p className="hero-org">{eventData.org}</p>

        <div className="btn-row">
          <a href={eventData.registrationLink} target="_blank" rel="noopener noreferrer" className="btn btn-red">
            Register Now
          </a>
          <a href={eventData.ideathonLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            Join Ideathon
          </a>
        </div>
      </div>

      <PixelScene />
    </section>
  );
}
