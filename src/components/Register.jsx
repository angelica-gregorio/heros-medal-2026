import React from 'react';
import PixelHeading from './PixelHeading';
import { useReveal } from '../hooks/useReveal';
import { eventData, regSteps } from '../data/eventData';
import './Register.css';

function RegStep({ step }) {
  return (
    <div className="reg-step">
      <span className="step-num">{step.num}</span>
      <span className="step-text">
        {step.text}
        {step.link && (
          <>
            {' '}
            <a href={step.link} target="_blank" rel="noopener noreferrer" className="step-link">
              {step.linkText}
            </a>
          </>
        )}
      </span>
    </div>
  );
}

export default function Register() {
  const ref = useReveal(0);

  return (
    <section id="register" className="bg-panel">
      <div className="section-inner">
        <PixelHeading>How to <em>Register</em></PixelHeading>

        <div className="reg-box reveal" ref={ref}>
          <p className="reg-deadline">
            DEADLINE: {eventData.registrationDeadline}
          </p>

          <p className="reg-fee">
            Registration fee: <strong>{eventData.fee}</strong>
            &nbsp;&mdash;&nbsp;qualified finalists only, payment details sent via email
          </p>

          <div className="reg-steps">
            {regSteps.map((step, i) => (
              <RegStep key={i} step={step} />
            ))}
          </div>

          <div className="btn-row">
            <a
              href={eventData.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red"
            >
              Register Your Team
            </a>
            <a
              href={eventData.ideathonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Ideathon Sign-Up
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
