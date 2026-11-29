import React, { useState } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { useToast } from '../../context/ToastContext';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name, value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'This field is required.';
  }
  if (name === 'email' && !emailRegex.test(trimmed)) {
    return 'Enter a valid email address.';
  }
  if (name === 'message' && trimmed.length < 10) {
    return 'Please share at least a brief message (10+ characters).';
  }
  return '';
}

export function Contact({ onCopyEmail }) {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [copiedJustNow, setCopiedJustNow] = useState(false);
  const [lastDraft, setLastDraft] = useState(null);

  const handleCopyClick = () => {
    onCopyEmail();
    setCopiedJustNow(true);
    setTimeout(() => setCopiedJustNow(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextTouched = { name: true, email: true, subject: true, message: true };
    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      subject: validateField('subject', formData.subject),
      message: validateField('message', formData.message)
    };

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      showToast('Please fix the highlighted form fields.', 'error');
      return;
    }

    const bodyText = `Hi Saiteja,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}\n(${formData.email.trim()})`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setLastDraft({
      subject: formData.subject.trim(),
      body: bodyText,
      mailtoUrl
    });

    window.location.href = mailtoUrl;
    showToast('Opening your email client with a pre-filled draft.', 'success');
  };

  const handleCopyDraft = () => {
    if (!lastDraft) return;
    const text = `To: ${personalInfo.email}\nSubject: ${lastDraft.subject}\n\n${lastDraft.body}`;
    navigator.clipboard
      .writeText(text)
      .then(() => showToast('Formatted message copied to clipboard!', 'success'))
      .catch(() => showToast('Unable to access clipboard.', 'error'));
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <div className="section-heading-group">
            <span className="section-eyebrow">07 / Contact</span>
            <h2 className="section-title">Let&apos;s Connect</h2>
          </div>
          <p className="section-subtitle">
            Available for software engineering roles, full-stack projects, and technical collaboration.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card" data-aos="fade-up">
            <h3>Direct Channels</h3>
            <p className="contact-lead">
              Prefer direct email or LinkedIn? Reach out anytime—typically replies within 24 hours.
            </p>

            <div className="contact-methods">
              <button
                type="button"
                className="contact-method-item contact-method-btn"
                onClick={handleCopyClick}
              >
                <div className="method-icon" aria-hidden="true">
                  <i className={`fas ${copiedJustNow ? 'fa-check' : 'fa-envelope'}`}></i>
                </div>
                <div className="method-info">
                  <h5>{copiedJustNow ? 'Copied to Clipboard' : 'Email · Click to Copy'}</h5>
                  <p>{personalInfo.email}</p>
                </div>
                <span className="method-action-tag">
                  {copiedJustNow ? 'Copied' : 'Copy'}
                </span>
              </button>

              <div className="contact-method-item">
                <div className="method-icon" aria-hidden="true">
                  <i className="fas fa-location-dot"></i>
                </div>
                <div className="method-info">
                  <h5>Location &amp; Mode</h5>
                  <p>{personalInfo.location} · Remote / On-Site</p>
                </div>
              </div>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method-item contact-method-btn"
              >
                <div className="method-icon" aria-hidden="true">
                  <i className="fab fa-linkedin-in"></i>
                </div>
                <div className="method-info">
                  <h5>LinkedIn</h5>
                  <p>linkedin.com/in/busa-saiteja</p>
                </div>
                <span className="method-action-tag">Open ↗</span>
              </a>
            </div>
          </div>

          <div className="contact-form-card" data-aos="fade-up" data-aos-delay="80">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    placeholder="Alex Rivera"
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="field-error" role="alert">
                      <i className="fas fa-circle-exclamation" aria-hidden="true"></i>
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="alex@company.com"
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="field-error" role="alert">
                      <i className="fas fa-circle-exclamation" aria-hidden="true"></i>
                      {errors.email}
                    </span>
                  )}
                </div>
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
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  placeholder="Software Engineering Role / Collaboration"
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className="field-error" role="alert">
                    <i className="fas fa-circle-exclamation" aria-hidden="true"></i>
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Share role details, project scope, or a quick hello..."
                  rows="4"
                  required
                ></textarea>
                {errors.message && (
                  <span id="error-message" className="field-error" role="alert">
                    <i className="fas fa-circle-exclamation" aria-hidden="true"></i>
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <span>Compose Email Draft</span>
                <i className="fas fa-paper-plane" aria-hidden="true"></i>
              </button>

              {lastDraft && (
                <div className="draft-fallback-banner" role="status">
                  <div className="draft-fallback-text">
                    <strong>No mail app opened?</strong> Copy the formatted message or retry mailto.
                  </div>
                  <div className="draft-fallback-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopyDraft}
                    >
                      <i className="fas fa-copy" aria-hidden="true"></i>
                      <span>Copy Message</span>
                    </button>
                    <a href={lastDraft.mailtoUrl} className="btn btn-ghost btn-sm">
                      Open Mail
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
