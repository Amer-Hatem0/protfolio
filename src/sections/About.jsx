import React from 'react';
import { profile } from '../data';

export default function About() {
  return (
    <section id="about" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-head">
          <span className="pf-kicker">About me</span>
          <h2 className="pf-title">I build the systems teams run their day on</h2>
        </div>

        <div className="pf-about-grid">
          <div className="pf-about-text">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <dl className="pf-info">
            <div><dt>Name</dt><dd>{profile.name}</dd></div>
            <div><dt>Location</dt><dd>{profile.location}</dd></div>
            <div><dt>Nationality</dt><dd>{profile.nationality}</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={profile.whatsapp} target="_blank" rel="noreferrer">{profile.phone}</a></dd></div>
            <div><dt>Languages</dt><dd>{profile.languages}</dd></div>
            <div><dt>Freelance</dt><dd className="is-ok">Available</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
