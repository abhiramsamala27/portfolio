import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderKanban, Github, Smartphone, X } from 'lucide-react';
import { projects } from '../data/portfolioData';
import './Projects.css';

const categories = ['All', 'Full Stack', 'Mobile'];

function slugFromUrl(url, fallback) {
  if (!url) return fallback;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return fallback;
  }
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const gridVariant =
    filtered.length === 1
      ? 'single'
      : filtered.length === 5
        ? 'five'
        : 'six';

  const handleCardMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 6;
    const ry = (px - 0.5) * 6;
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    e.currentTarget.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  }, []);

  const handleCardLeave = useCallback((e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-top">
          <div className="section-header section-header--center projects-top__header">
            <span className="section-eyebrow">
              <FolderKanban size={13} aria-hidden="true" />
              Selected Work
            </span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              Six curated builds framed as interactive browser decks — click any project to inspect the full case study.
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

        <motion.div layout className={`deck-grid deck-grid--${gridVariant}`}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const num = String(index + 1).padStart(2, '0');
              const isHero = filtered.length === 5 && index === 0;
              const addressLabel = project.mobileMockup
                ? 'mobile-app'
                : slugFromUrl(project.liveUrl, `${project.id}.local`);

              return (
                <motion.article
                  key={project.id}
                  layout
                  className={`deck-card spotlight-card ${isHero ? 'deck-card--hero' : ''}`}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  initial={{ opacity: 0, y: 22, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.36, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Browser / Device Chrome Bar */}
                  <div className="deck-card__chrome">
                    <div className="deck-card__dots" aria-hidden="true">
                      <span className="deck-dot deck-dot--r" />
                      <span className="deck-dot deck-dot--y" />
                      <span className="deck-dot deck-dot--g" />
                    </div>
                    <span className="deck-card__url">
                      {project.mobileMockup && <Smartphone size={11} aria-hidden="true" />}
                      {addressLabel}
                    </span>
                    <span className="deck-card__num" aria-hidden="true">
                      {num}
                    </span>
                  </div>

                  {/* Interactive Visual Stage */}
                  <button
                    type="button"
                    className={`deck-card__stage ${
                      project.mobileMockup ? 'deck-card__stage--mobile' : ''
                    }`}
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} details`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className={
                        project.mobileMockup
                          ? 'deck-card__img deck-card__img--mobile'
                          : 'deck-card__img'
                      }
                    />
                    <span className="deck-card__overlay" aria-hidden="true">
                      <span className="deck-card__overlay-pill">
                        View Case Study <ArrowUpRight size={14} />
                      </span>
                    </span>
                    {project.status && (
                      <span className="deck-card__status">{project.status}</span>
                    )}
                  </button>

                  {/* Structured Body */}
                  <div className="deck-card__body">
                    <div className="deck-card__meta">
                      <span className="deck-card__type">{project.type}</span>
                      <span className="deck-card__index" aria-hidden="true">
                        #{num}
                      </span>
                    </div>

                    <h3 className="deck-card__title">{project.title}</h3>
                    <p className="deck-card__desc">{project.problem}</p>

                    <ul
                      className="deck-card__tech"
                      aria-label={`Technologies used in ${project.title}`}
                    >
                      {project.tech.slice(0, 4).map((item) => (
                        <li key={item}>
                          <span className="tag tag--accent">{item}</span>
                        </li>
                      ))}
                      {project.tech.length > 4 && (
                        <li>
                          <span className="tag">+{project.tech.length - 4}</span>
                        </li>
                      )}
                    </ul>

                    <div className="deck-card__actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        Details
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          aria-label={`Open live demo of ${project.title} (opens in new tab)`}
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          Live
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          aria-label={`View ${project.title} on GitHub (opens in new tab)`}
                        >
                          <Github size={14} aria-hidden="true" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div
                className={`modal-media ${
                  selectedProject.mobileMockup ? 'deck-card__stage--mobile' : ''
                }`}
              >
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className={
                    selectedProject.mobileMockup
                      ? 'deck-card__img deck-card__img--mobile'
                      : 'deck-card__img'
                  }
                />
              </div>

              <div className="modal-body">
                <div className="deck-card__meta">
                  <span className="deck-card__type">{selectedProject.type}</span>
                  <span className="tag">{selectedProject.role}</span>
                </div>

                <h3 id="project-modal-title" className="modal-title">
                  {selectedProject.title}
                </h3>
                <p className="modal-problem">{selectedProject.problem}</p>

                <div>
                  <h4 className="modal-subhead">Key Features</h4>
                  <ul className="modal-features">
                    {selectedProject.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="modal-subhead">Tech Stack</h4>
                  <ul className="deck-card__tech">
                    {selectedProject.tech.map((item) => (
                      <li key={item}>
                        <span className="tag tag--accent">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                  <div className="modal-actions">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        Open Live Demo
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                      >
                        <Github size={16} aria-hidden="true" />
                        View Source on GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
