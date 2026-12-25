import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero__eyebrow">{siteConfig.heroLabel}</p>
          <h1 className="hero__title">
            Hi, I&apos;m <span>{siteConfig.name}</span>
          </h1>
          <p className="hero__role">{siteConfig.role}</p>
          <p className="hero__summary">{siteConfig.heroSummary}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                className="btn btn-secondary"
                download
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero__card-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="hero__monogram-card">
            <span className="hero__monogram-ring" />
            <span className="hero__monogram">{siteConfig.initials}</span>
            <span className="hero__monogram-caption">Build · Refine · Ship</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
