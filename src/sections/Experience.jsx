import React from 'react';
import { experience, education, certificates } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-head">
          <span className="pf-kicker">Experience</span>
          <h2 className="pf-title">Where I have worked and studied</h2>
        </div>

        <div className="pf-exp-grid">
          <div>
            <h3 className="pf-col-title"><i className="fa-solid fa-briefcase" /> Work experience</h3>
            <ol className="pf-timeline">
              {experience.map((job) => (
                <li key={job.role + job.org} className={`pf-job ${job.current ? 'is-current' : ''}`}>
                  <span className="pf-job-dot" aria-hidden="true" />
                  <div className="pf-job-top">
                    <h4>{job.role}</h4>
                    {job.period && <span className="pf-job-period">{job.period}</span>}
                  </div>
                  <p className="pf-job-org">
                    {job.org}<span>, {job.place}</span>
                  </p>
                  <ul>
                    {job.points.map((p) => (
                      <li key={p.slice(0, 30)}>{p}</li>
                    ))}
                  </ul>
                  {job.tags.length > 0 && (
                    <div className="pf-tags">
                      {job.tags.map((t) => (
                        <span key={t} className="pf-chip">{t}</span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="pf-col-title"><i className="fa-solid fa-graduation-cap" /> Education</h3>
            <div className="pf-edu">
              {education.map((e) => (
                <div key={e.title} className="pf-card">
                  <h4>{e.title}</h4>
                  <p className="pf-card-meta">{e.org}, <b>{e.period}</b></p>
                  {e.note && <p className="pf-card-note">{e.note}</p>}
                </div>
              ))}
            </div>

            <h3 className="pf-col-title pf-subtitle-gap"><i className="fa-solid fa-award" /> Certificates</h3>
            <div className="pf-edu">
              {certificates.map((c) => (
                <a key={c.name} href={c.href} target="_blank" rel="noreferrer" className="pf-card pf-cert">
                  <div>
                    <h4>{c.name}</h4>
                    <p className="pf-card-meta">{c.org}, {c.year}</p>
                  </div>
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
