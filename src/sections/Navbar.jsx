import React, { useEffect, useState } from 'react';
import { profile } from '../data';
import Logo from './Logo';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ['top', ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`pf-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="pf-wrap pf-nav-inner">
        <a href="#top" className="pf-logo" onClick={() => setOpen(false)}>
          <Logo size={40} />
          {profile.shortName}
        </a>

        <nav aria-label="Main">
          <ul className="pf-nav-links">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'is-active' : ''}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={profile.cv} target="_blank" rel="noreferrer" className="pf-btn pf-btn-primary pf-nav-cta">
          <i className="fa-solid fa-file-arrow-down" /> Download CV
        </a>

        <button
          type="button"
          className="pf-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <i className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
        </button>
      </div>

      <div className={`pf-mobile-menu ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href={profile.cv} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          Download CV
        </a>
      </div>
    </header>
  );
}
