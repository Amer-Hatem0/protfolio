import React, { useState } from 'react';
import { profile } from '../data';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject || 'Hello Amer')}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="pf-section">
      <div className="pf-wrap">
        <div className="pf-contact">
          <div>
            <span className="pf-kicker">Contact</span>
            <h2 className="pf-title" style={{ marginTop: 12 }}>Let's build something together</h2>
            <p className="pf-lead" style={{ marginTop: 12 }}>
              I'm open to full-time roles and freelance projects. Email or WhatsApp is the fastest way to reach me.
            </p>

            <div className="pf-contact-list">
              <a className="pf-contact-item" href={`mailto:${profile.email}`}>
                <i className="fa-solid fa-envelope" />
                <span><small>Email</small><strong>{profile.email}</strong></span>
              </a>
              <a className="pf-contact-item" href={profile.whatsapp} target="_blank" rel="noreferrer">
                <i className="fa-brands fa-whatsapp" />
                <span><small>Phone & WhatsApp</small><strong>{profile.phone}</strong></span>
              </a>
              <div className="pf-contact-item">
                <i className="fa-solid fa-location-dot" />
                <span><small>Location</small><strong>{profile.location}</strong></span>
              </div>
            </div>
          </div>

          <form className="pf-form" onSubmit={submit}>
            <div className="pf-form-row">
              <div className="pf-field">
                <label htmlFor="cf-name">Your name</label>
                <input id="cf-name" name="name" value={form.name} onChange={update} required />
              </div>
              <div className="pf-field">
                <label htmlFor="cf-email">Your email</label>
                <input id="cf-email" name="email" type="email" value={form.email} onChange={update} required />
              </div>
            </div>
            <div className="pf-field">
              <label htmlFor="cf-subject">Subject</label>
              <input id="cf-subject" name="subject" value={form.subject} onChange={update} />
            </div>
            <div className="pf-field">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" name="message" value={form.message} onChange={update} required />
            </div>
            <div>
              <button type="submit" className="pf-btn pf-btn-primary">
                Send message <i className="fa-solid fa-paper-plane" />
              </button>
            </div>
            <p className="pf-form-note">This opens your email app with the message ready to send.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
