import React from 'react';
import { profile, stats } from '../data';

export default function Hero() {
  return (
    <section id="top" className="pf-hero">
      <div className="pf-wrap">
        <div className="pf-hero-grid">
          <div>
            <span className="pf-status">
              <span className="pf-status-dot" />
              Open to full-time roles and freelance projects
            </span>
            <h1>{profile.name}</h1>
            <p className="pf-hero-role">{profile.role}</p>
            <p className="pf-hero-intro">{profile.intro}</p>

            <div className="pf-hero-actions">
              <a href="#projects" className="pf-btn pf-btn-primary">
                View my projects <i className="fa-solid fa-arrow-down" />
              </a>
              <a href="#contact" className="pf-btn pf-btn-ghost">
                Contact me
              </a>
            </div>

            <div className="pf-hero-social">
              <a className="pf-icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github" />
              </a>
              <a className="pf-icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in" />
              </a>
              <a className="pf-icon-btn" href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp" />
              </a>
              <a className="pf-icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
                <i className="fa-solid fa-envelope" />
              </a>
            </div>
          </div>

          <div className="pf-portrait">
            <div className="pf-portrait-frame">
              <img src={profile.photo} alt={profile.name} />
            </div>
            <div className="pf-portrait-card">
              <i className="fa-solid fa-briefcase" />
              <div>
                <strong>Full-Stack Developer</strong>
                <span>Zone Technologies</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pf-stats">
          {stats.map((s) => (
            <div key={s.label} className="pf-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
