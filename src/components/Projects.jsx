import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  FolderKanban,
  Github,
  Layers,
  Terminal,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './Projects.css';

const categories = ['All', 'Full Stack', 'Mobile'];

function ProjectSpecSheet({ project, index, total }) {
  const num = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');

  return (
    <div className="spec-sheet">
      <div className="spec-sheet__top">
        <div className="spec-sheet__id">
          <Terminal size={13} aria-hidden="true" />
          <span>
            PROJECT {num} / {totalLabel}
          </span>
        </div>

        <div className="spec-sheet__badges">
          {project.liveUrl ? (
            <span className="spec-status spec-status--live">
              <span className="spec-status__dot" aria-hidden="true" />
              Live
            </span>
          ) : project.status ? (
            <span className="spec-status spec-status--wip">{project.status}</span>
          ) : (
            <span className="spec-status spec-status--repo">Source Available</span>
          )}
        </div>
      </div>

      <div className="spec-sheet__heading">
        <span className="spec-sheet__type">{project.type}</span>
        <h3 className="spec-sheet__title">{project.title}</h3>
        <p className="spec-sheet__role">Role: {project.role}</p>
      </div>

      <p className="spec-sheet__problem">{project.problem}</p>

      {/* Architectural tech pipeline ribbon */}
      <div className="spec-pipeline" aria-label="Technology flow">
        <div className="spec-pipeline__label">
          <Layers size={13} aria-hidden="true" />
          <span>Stack</span>
        </div>
        <ul className="spec-pipeline__nodes">
          {project.tech.map((tech, idx) => (
            <li key={tech} className="spec-pipeline__item">
              <span className="spec-node">{tech}</span>
              {idx < project.tech.length - 1 && (
                <ArrowRight size={12} className="spec-arrow" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      </div>

      {project.challenge && (
        <div className="spec-challenge">
          <h4 className="spec-subhead">Challenge &amp; Solution</h4>
          <p className="spec-challenge__text">{project.challenge}</p>
        </div>
      )}

      <div className="spec-section">
        <h4 className="spec-subhead">Key Features</h4>
        <ul className="spec-features">
          {project.features.map((feat) => (
            <li key={feat} className="spec-features__item">
              <span className="spec-check" aria-hidden="true">
                <Check size={13} />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {(project.liveUrl || project.githubUrl) && (
        <div className="spec-actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              aria-label={`Open live demo of ${project.title} (opens in new tab)`}
            >
              <ExternalLink size={15} aria-hidden="true" />
              Live Demo
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
            >
              <Github size={15} aria-hidden="true" />
              View Source
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeId, setActiveId] = useState(projects[0]?.id ?? null);
  const [mobileOpenId, setMobileOpenId] = useState(projects[0]?.id ?? null);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  // Keep selected project valid when category filter changes
  useEffect(() => {
    if (!filtered.length) return;
    if (!filtered.some((p) => p.id === activeId)) {
      setActiveId(filtered[0].id);
    }
    if (mobileOpenId && !filtered.some((p) => p.id === mobileOpenId)) {
      setMobileOpenId(filtered[0].id);
    }
  }, [filtered, activeId, mobileOpenId]);

  const activeIndex = Math.max(
    0,
    filtered.findIndex((p) => p.id === activeId)
  );
  const activeProject = filtered[activeIndex] || filtered[0];

  const handleIndexKeyDown = (e, idx) => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % filtered.length;
      setActiveId(filtered[next].id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + filtered.length) % filtered.length;
      setActiveId(filtered[prev].id);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveId(filtered[0].id);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveId(filtered[filtered.length - 1].id);
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-head">
          <div className="section-header section-header--center projects-head__text">
            <span className="section-eyebrow">
              <FolderKanban size={13} aria-hidden="true" />
              Selected Work
            </span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              Full-stack web apps and mobile builds from my GitHub — select any project to explore its stack and features.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-pill__bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="filter-pill__label">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: Interactive Editorial Index + Live Blueprint Spec Console */}
        <div className="showcase-desktop">
          <div
            className="project-index"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Project list"
          >
            {filtered.map((project, idx) => {
              const isActive = project.id === activeProject?.id;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  id={`project-tab-${project.id}`}
                  aria-selected={isActive}
                  aria-controls={`project-panel-${project.id}`}
                  className={`index-row ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(project.id)}
                  onMouseEnter={() => setActiveId(project.id)}
                  onKeyDown={(e) => handleIndexKeyDown(e, idx)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="index-active-bg"
                      className="index-row__bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="index-active-bar"
                      className="index-row__bar"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}

                  <span className="index-row__num">{num}</span>

                  <span className="index-row__content">
                    <span className="index-row__title">{project.title}</span>
                    <span className="index-row__meta">
                      <span>{project.type}</span>
                      {project.liveUrl && (
                        <span className="index-row__live">
                          <span className="spec-status__dot" aria-hidden="true" />
                          Live
                        </span>
                      )}
                      {!project.liveUrl && project.status && (
                        <span className="index-row__wip">{project.status}</span>
                      )}
                    </span>
                  </span>

                  <ArrowUpRight size={18} className="index-row__arrow" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <SpotlightCard as="div" className="spec-console">
            <div className="spec-console__grid-bg" aria-hidden="true" />
            <div className="spec-console__watermark" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, '0')}
            </div>

            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.div
                  key={activeProject.id}
                  id={`project-panel-${activeProject.id}`}
                  role="tabpanel"
                  aria-labelledby={`project-tab-${activeProject.id}`}
                  className="spec-console__content"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectSpecSheet
                    project={activeProject}
                    index={activeIndex}
                    total={filtered.length}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </div>

        {/* Mobile & Tablet: Expanding Accordion Blueprint Deck */}
        <div className="showcase-mobile">
          {filtered.map((project, idx) => {
            const isOpen = mobileOpenId === project.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <SpotlightCard
                key={project.id}
                as="article"
                className={`accordion-card ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="accordion-card__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-spec-${project.id}`}
                  onClick={() => setMobileOpenId(isOpen ? null : project.id)}
                >
                  <span className="index-row__num">{num}</span>
                  <span className="index-row__content">
                    <span className="index-row__title">{project.title}</span>
                    <span className="index-row__meta">
                      <span>{project.type}</span>
                      {project.liveUrl && (
                        <span className="index-row__live">
                          <span className="spec-status__dot" aria-hidden="true" />
                          Live
                        </span>
                      )}
                      {!project.liveUrl && project.status && (
                        <span className="index-row__wip">{project.status}</span>
                      )}
                    </span>
                  </span>
                  <ChevronDown
                    size={19}
                    className={`accordion-card__chevron ${isOpen ? 'is-open' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`mobile-spec-${project.id}`}
                      className="accordion-card__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="accordion-card__inner">
                        <ProjectSpecSheet
                          project={project}
                          index={idx}
                          total={filtered.length}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
