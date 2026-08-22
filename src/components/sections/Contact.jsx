import React, { useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { useToast } from '../../context/ToastContext';

export function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(personalInfo.email)
      .then(() => {
        showToast(`Copied ${personalInfo.email} to clipboard!`, 'success');
      })
      .catch(() => {
        window.location.href = `mailto:${personalInfo.email}`;
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      showToast('Please fill out all fields', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please provide a valid email address', 'error');
      return;
    }

    showToast(`Thank you, ${name}! Your message has been received.`, 'success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">
            Let's Connect & <span className="gradient-text">Collaborate</span>
          </h2>
          <p className="section-subtitle">
            Feel free to reach out for software engineering roles, technical discussions, or collaboration inquiries.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Direct Contact Information */}
          <div className="contact-info-card" data-aos="fade-right">
            <h3>Get in Touch</h3>
            <p className="contact-lead">
              I am open to full-time Software Engineering roles, technical discussions, and exciting opportunities.
            </p>

            <div className="contact-methods">
              <div
                className="contact-method-item"
                onClick={handleCopyEmail}
                title="Click to copy email"
              >
                <div className="method-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="method-info">
                  <h5>Direct Email (Click to Copy)</h5>
                  <p>{personalInfo.email}</p>
                </div>
              </div>

              <div className="contact-method-item" style={{ cursor: 'default' }}>
                <div className="method-icon">
                  <i className="fas fa-location-dot"></i>
                </div>
                <div className="method-info">
                  <h5>Location & Availability</h5>
                  <p>{personalInfo.location} &bull; Open to Remote & On-Site</p>
                </div>
              </div>

              <div className="contact-method-item" style={{ cursor: 'default' }}>
                <div className="method-icon">
                  <i className="fas fa-bolt" style={{ color: 'var(--amber)' }}></i>
                </div>
                <div className="method-info">
                  <h5>Response Time</h5>
                  <p>Typically replies within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="contact-form-card" data-aos="fade-left">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Your Full Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. Sarah Connor"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. sarah@company.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. Software Engineering Opportunity / Inquiry"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Describe the opportunity, project, or message..."
                  rows="4"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <span>Send Message</span>
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
