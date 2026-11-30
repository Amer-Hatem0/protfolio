import React, { useState } from 'react';
import { projects, projectCategories } from '../data';

function ProjectCard({ p }) {
  return (
    <article className="pf-project">
      <div className={`pf-project-media ${p.image ? '' : 'is-icon'}`}>
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} /> : <i className={p.icon} aria-hidden="true" />}
        {p.status && <span className="pf-project-badge">{p.status}</span>}
      </div>
      <div className="pf-project-body">
        <span className="pf-project-cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p className="pf-project-kind">{p.kind}</p>
        <p className="pf-project-desc">{p.description}</p>
        {p.points && (
          <ul className="pf-project-points">
            {p.points.map((pt) => (
              <li key={pt}><i className="fa-solid fa-check" />{pt}</li>
            ))}
          </ul>
        )}
        <div className="pf-project-stack">
          {p.stack.map((s) => (
            <span key={s} className="pf-chip">{s}</span>
          ))}
        </div>
        <div className="pf-project-links">
          {p.links.length > 0 ? (
            p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                <i className={l.code ? 'fa-brands fa-github' : 'fa-solid fa-arrow-up-right-from-square'} />
                {l.label}
              </a>
            ))
          ) : (
            <span className="pf-no-link"><i className="fa-solid fa-lock" /> Private client system</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length);

  return (
    <section id="projects" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-head">
          <span className="pf-kicker">Projects</span>
          <h2 className="pf-title">{projects.length} projects, from live client systems to course work</h2>
          <p className="pf-lead">Professional projects are in daily use by real businesses. The rest are academic and personal projects with code on GitHub.</p>
        </div>

        <div className="pf-filters" role="tablist" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              className={`pf-filter ${filter === c ? 'is-active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}<span>{count(c)}</span>
            </button>
          ))}
        </div>

        <div className="pf-projects">
          {visible.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
