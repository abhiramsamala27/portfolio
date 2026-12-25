import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-group">
          <a href="#home" className="footer__brand">
            {siteConfig.brandMark}
            <span className="footer__dot" aria-hidden="true">
              .
            </span>
          </a>
          <p className="footer__copy">
            &copy; {year} {siteConfig.name}. Built with React &amp; Vite.
          </p>
        </div>

        <div className="footer__links">
          <a
            href={`mailto:${siteConfig.email}`}
            className="footer__icon-link"
            aria-label="Send email to Abhiram Samala"
          >
            <Mail size={18} aria-hidden="true" />
          </a>

          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__icon-link"
              aria-label="GitHub profile (opens in new tab)"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          )}

          {siteConfig.linkedinUrl && (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__icon-link"
              aria-label="LinkedIn profile (opens in new tab)"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          )}

          <a href="#home" className="footer__top-link">
            <ArrowUp size={15} aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
