import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import MaskHeading from './MaskHeading';
import MagneticButton from './MagneticButton';
import './Contact.css';

const initialForm = { name: '', email: '', message: '', company: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.company) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (siteConfig.contactFormEndpoint) {
      setStatus('submitting');
      try {
        const response = await fetch(siteConfig.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
          }),
        });
        if (!response.ok) throw new Error('Request failed');
        setStatus('success');
        setFeedback('Thanks for reaching out! Your message has been sent.');
        setValues(initialForm);
      } catch {
        setStatus('error');
        setFeedback(`Could not send right now. Please email me at ${siteConfig.email}.`);
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
    setFeedback(
      `Your email app should open with a pre-filled draft to ${siteConfig.email}. You can also copy the email on the left.`
    );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SpotlightCard
          as="div"
          className="contact-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="contact-panel__glow" aria-hidden="true" />

          <div className="contact__grid">
            <div className="contact__info">
              <span className="section-eyebrow">
                <Mail size={13} aria-hidden="true" />
                Contact
              </span>
              <MaskHeading className="section-title">
                Let&apos;s Build <span className="gradient-text">Together</span>
              </MaskHeading>
              <p className="section-subtitle contact__subtitle">
                Looking for an engineering intern, junior developer, or collaborator for your next web project? Reach out directly or drop a message.
              </p>

              <ul className="contact__links">
                <li className="contact-link-row">
                  <a href={`mailto:${siteConfig.email}`} className="contact-link">
                    <span className="contact-link__icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <span>
                      <span className="contact-link__label">Email</span>
                      <span className="contact-link__value">{siteConfig.email}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                    title={copied ? 'Copied!' : 'Copy email'}
                  >
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  </button>
                </li>

                {siteConfig.githubUrl && (
                  <li>
                    <a
                      href={siteConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      <span className="contact-link__icon" aria-hidden="true">
                        <Github size={18} />
                      </span>
                      <span>
                        <span className="contact-link__label">GitHub</span>
                        <span className="contact-link__value">github.com/abhiramsamala27</span>
                      </span>
                    </a>
                  </li>
                )}

                {siteConfig.linkedinUrl && (
                  <li>
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      <span className="contact-link__icon" aria-hidden="true">
                        <Linkedin size={18} />
                      </span>
                      <span>
                        <span className="contact-link__label">LinkedIn</span>
                        <span className="contact-link__value">Connect on LinkedIn</span>
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`form-input ${errors.name ? 'is-invalid' : ''}`}
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about the internship, role, or project..."
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`form-input form-textarea ${errors.message ? 'is-invalid' : ''}`}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="form-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <MagneticButton
                as="button"
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="btn btn-primary contact-form__submit"
                disabled={status === 'submitting'}
              >
                <Send size={16} aria-hidden="true" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </MagneticButton>

              {feedback && (
                <p
                  className={`form-feedback ${
                    status === 'error' ? 'form-feedback--error' : 'form-feedback--success'
                  }`}
                  role={status === 'error' ? 'alert' : 'status'}
                >
                  {status === 'error' ? (
                    <AlertCircle size={16} aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={16} aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
