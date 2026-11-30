import React from 'react';
import { skills } from '../data';

export default function Skills() {
  const total = skills.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="skills" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-head">
          <span className="pf-kicker">Skills</span>
          <h2 className="pf-title">The tools I use across the stack</h2>
          <p className="pf-lead">{total} technologies and practices, grouped by where they sit in a product.</p>
        </div>

        <div className="pf-skills">
          {skills.map((g) => (
            <div key={g.title} className="pf-skill">
              <div className="pf-skill-head">
                <i className={g.icon} aria-hidden="true" />
                <h3>{g.title}</h3>
              </div>
              <div className="pf-skill-list">
                {g.items.map((s) => (
                  <span key={s} className="pf-chip">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
