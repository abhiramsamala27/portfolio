import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Code2, Download, Sparkles, Terminal } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';
import './Hero.css';

const stackStrip = ['React', 'Node.js', 'Python', 'MongoDB', 'REST APIs'];

const codeLines = [
  { ln: '01', content: <><span className="tok-kw">const</span> <span className="tok-id">dev</span> = {'{'}</> },
  { ln: '02', content: <>&nbsp;&nbsp;<span className="tok-key">name</span>: <span className="tok-str">&quot;Abhiram Samala&quot;</span>,</> },
  { ln: '03', content: <>&nbsp;&nbsp;<span className="tok-key">role</span>: <span className="tok-str">&quot;Full Stack Dev&quot;</span>,</> },
  { ln: '04', content: <>&nbsp;&nbsp;<span className="tok-key">languages</span>: [</> },
  { ln: '05', content: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="tok-str">&quot;C&quot;</span>, <span className="tok-str">&quot;C++&quot;</span>, <span className="tok-str">&quot;Python&quot;</span>, <span className="tok-str">&quot;Java&quot;</span>, <span className="tok-str">&quot;PHP&quot;</span></> },
  { ln: '06', content: <>&nbsp;&nbsp;],</> },
  { ln: '07', content: <>&nbsp;&nbsp;<span className="tok-key">focus</span>: <span className="tok-str">&quot;Full Stack Engineering&quot;</span>,</> },
  { ln: '08', content: <>&nbsp;&nbsp;<span className="tok-key">openToWork</span>: <span className="tok-bool">true</span>,</> },
  { ln: '09', content: <>{'};'}</> },
];

export default function Hero() {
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero__pulse" aria-hidden="true" />
            <span>Open to Internships &amp; Junior Roles</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="gradient-text">{siteConfig.heroHeadlinePrefix}</span>{' '}
            {siteConfig.heroHeadlineBody}
          </motion.h1>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <Code2 size={18} aria-hidden="true" />
            <span>{siteConfig.heroLabel}</span>
          </motion.p>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {siteConfig.heroSummary}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#projects" className="btn btn-primary">
              <Sparkles size={16} aria-hidden="true" />
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>

            {siteConfig.resumeUrl && (
              <a href={siteConfig.resumeUrl} className="btn btn-secondary" download>
                <Download size={16} aria-hidden="true" />
                Download Resume
              </a>
            )}
          </motion.div>
        </div>

        <motion.div
          className="hero__stage"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="code-card">
            <div className="code-card__chrome">
              <div className="code-card__dots">
                <span className="code-card__dot code-card__dot--red" />
                <span className="code-card__dot code-card__dot--amber" />
                <span className="code-card__dot code-card__dot--green" />
              </div>
              <span className="code-card__filename">
                <Terminal size={13} />
                developer.js
              </span>
              <span className="code-card__lang">JS</span>
            </div>

            <div className="code-card__body">
              {codeLines.map((line, i) => (
                <motion.div
                  key={line.ln}
                  className="code-line"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                >
                  <span className="code-line__num">{line.ln}</span>
                  <span className="code-line__text">{line.content}</span>
                </motion.div>
              ))}
              <div className="code-card__prompt">
                <span className="tok-bool">&gt;</span> ready to build &amp; ship
                <span className="code-cursor" />
              </div>
            </div>
          </div>

          <div className="hero__stack-row">
            {stackStrip.map((label) => (
              <span key={label} className="hero__stack-pill">
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#projects"
        className="hero__scroll-cue"
        aria-label="Scroll to Projects section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
      >
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
