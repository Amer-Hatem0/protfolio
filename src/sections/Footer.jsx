import React from 'react';
import { profile } from '../data';

export default function Footer() {
  return (
    <footer className="pf-footer">
      <div className="pf-wrap pf-footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top">Back to top <i className="fa-solid fa-arrow-up" /></a>
      </div>
    </footer>
  );
}
