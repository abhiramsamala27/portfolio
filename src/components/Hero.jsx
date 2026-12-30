import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import FullStackDiagram from './FullStackDiagram';
import MagneticButton from './MagneticButton';
import './Hero.css';

const ROLE_TEXT = 'Full Stack Developer';

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [typedLength, setTypedLength] = useState(prefersReduced ? ROLE_TEXT.length : 0);
  const [typingDone, setTypingDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setTypedLength(ROLE_TEXT.length);
      setTypingDone(true);
      return undefined;
    }

    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setTypedLength(i);
      if (i >= ROLE_TEXT.length) {
        window.clearInterval(interval);
        setTypingDone(true);
      }
    }, 52);

    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  return (
    <section id="home" className="hero">
      <div className="hero__aurora" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero__pulse" aria-hidden="true" />
            <span>Open to Internships &amp; Junior Roles</span>
          </motion.div>

          <h1 className="hero__title">{siteConfig.name}</h1>

          <p className="hero__role-line">
            <span className="sr-only">{ROLE_TEXT}</span>
            <span className="gradient-text" aria-hidden="true">
              {ROLE_TEXT.slice(0, typedLength)}
            </span>
            {!prefersReduced && !typingDone && (
              <span className="hero__caret" aria-hidden="true" />
            )}
          </p>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            I build web apps with React, Node.js and Flask.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticButton href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </MagneticButton>

            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>

            {siteConfig.resumeUrl && (
              <a href={siteConfig.resumeUrl} className="btn btn-secondary" download>
                <Download size={16} aria-hidden="true" />
                Resume
              </a>
            )}
          </motion.div>
        </div>

        <motion.div
          className="hero__stage"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <FullStackDiagram />
        </motion.div>
      </div>

      <motion.a
        href="#projects"
        className="hero__scroll-cue"
        aria-label="Scroll to Projects section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
      >
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
