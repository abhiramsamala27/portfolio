import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  Github,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import MaskHeading from './MaskHeading';
import MagneticButton from './MagneticButton';
import './Projects.css';

const categories = ['All', 'Full Stack', 'Mobile'];

/** Shortest signed circular distance between card `index` and `active` */
function getCircularOffset(index, active, total) {
  if (total <= 1) return 0;
  if (total === 2) return index === active ? 0 : 1;
  let delta = index - active;
  const half = Math.floor(total / 2);
  if (delta > half) delta -= total;
  if (delta < -half) delta += total;
  return delta;
}

/** Compute 3D transform targets per slot, responding to viewport width & reduced motion */
function getCardPose(offset, total, isMobile, prefersReduced) {
  const abs = Math.abs(offset);
  const sign = offset < 0 ? -1 : offset > 0 ? 1 : 0;

  // Flat 2D slider for prefers-reduced-motion
  if (prefersReduced) {
    const gap = isMobile ? 310 : 520;
    const hidden = abs > (isMobile ? 1 : 2);
    return {
      x: offset * gap,
      y: 0,
      z: 0,
      scale: abs === 0 ? 1 : 0.9,
      rotateY: 0,
      opacity: hidden ? 0 : abs === 0 ? 1 : 0.45,
      zIndex: 10 - abs,
    };
  }

  // With 4 cards, keep offset ±2 tucked symmetrically behind center so looping never flashes
  if (total === 4 && abs >= 2) {
    return {
      x: 0,
      y: 12,
      z: -300,
      scale: 0.62,
      rotateY: 0,
      opacity: 0,
      zIndex: 1,
    };
  }

  if (abs === 0) {
    return {
      x: 0,
      y: 0,
      z: 0,
      scale: 1,
      rotateY: 0,
      opacity: 1,
      zIndex: 10,
    };
  }

  if (abs === 1) {
    return isMobile
      ? {
          x: sign * 228,
          y: 8,
          z: -115,
          scale: 0.79,
          rotateY: -sign * 18,
          opacity: 0.6,
          zIndex: 6,
        }
      : {
          x: sign * 350,
          y: 10,
          z: -170,
          scale: 0.78,
          rotateY: -sign * 30,
          opacity: 0.58,
          zIndex: 6,
        };
  }

  if (abs === 2 && !isMobile) {
    return {
      x: sign * 590,
      y: 20,
      z: -310,
      scale: 0.62,
      rotateY: -sign * 42,
      opacity: 0.28,
      zIndex: 3,
    };
  }

  return {
    x: sign * 640,
    y: 24,
    z: -360,
    scale: 0.55,
    rotateY: -sign * 46,
    opacity: 0,
    zIndex: 1,
  };
}

function CenterTilt({ enabled, children }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 22 });

  const onPointerMove = (e) => {
    if (!enabled || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 7);
    rawY.set(px * 8);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      className="carousel-tilt"
      style={enabled ? { rotateX, rotateY } : undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [dragOffset, setDragOffset] = useState(0);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, locked: false, id: null });
  const didDragRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const total = filtered.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const activeProject = filtered[safeIndex] || filtered[0];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(0);
    setDragOffset(0);
  };

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e) => {
    if (total <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(total - 1);
    }
  };

  // Horizontal swipe/drag that NEVER traps vertical page scrolling
  const handlePointerDown = (e) => {
    if (total <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      locked: false,
      id: e.pointerId,
    };
  };

  const handlePointerMove = (e) => {
    const state = dragRef.current;
    if (!state.active) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.locked) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.locked = true;
      } else if (Math.abs(dy) > 10) {
        state.active = false;
        setDragOffset(0);
        return;
      }
    }

    if (state.locked) {
      setDragOffset(Math.max(-140, Math.min(140, dx * 0.6)));
    }
  };

  const finishDrag = (e) => {
    const state = dragRef.current;
    if (!state.active) return;
    const dx = e.clientX - state.startX;
    const wasLocked = state.locked;
    state.active = false;
    state.locked = false;
    setDragOffset(0);

    if (wasLocked && Math.abs(dx) >= 46) {
      didDragRef.current = true;
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const springTransition = prefersReduced
    ? { duration: 0.01 }
    : { type: 'spring', stiffness: 210, damping: 26, mass: 0.85 };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-head">
          <div className="section-header section-header--center projects-head__text">
            <span className="section-eyebrow">
              <FolderKanban size={13} aria-hidden="true" />
              Selected Work
            </span>
            <MaskHeading className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </MaskHeading>
            <p className="section-subtitle">
              Full-stack web apps and mobile builds from my GitHub — swipe, click, or use arrow keys to explore.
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
                  onClick={() => handleCategoryChange(cat)}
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

        {/* Accessible screen-reader announcement */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {activeProject
            ? `Showing project ${safeIndex + 1} of ${total}: ${activeProject.title}`
            : 'No projects in this category'}
        </p>

        {/* 3D Carousel Stage */}
        <div
          className="carousel-region"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {total > 1 && (
            <button
              type="button"
              className="carousel-arrow carousel-arrow--prev"
              onClick={goPrev}
              aria-label="Previous project"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}

          <div
            className="carousel-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={finishDrag}
          >
            <div className="carousel-floor-glow" aria-hidden="true" />

            <div className="carousel-track">
              {filtered.map((project, idx) => {
                const offset = getCircularOffset(idx, safeIndex, total);
                const pose = getCardPose(offset, total, isMobile, prefersReduced);
                const isCenter = offset === 0;
                const isVisibleSide =
                  Math.abs(offset) === 1 && !(total === 4 && Math.abs(offset) >= 2);
                const isHidden = pose.opacity === 0;

                const targetUrl = project.liveUrl || project.githubUrl;
                const linkLabel = project.liveUrl
                  ? `Open ${project.title} live demo (opens in new tab)`
                  : `View ${project.title} source code on GitHub (opens in new tab)`;

                const cardContent = (
                  <div className={`c-card ${isCenter ? 'c-card--center' : 'c-card--side'}`}>
                    <div
                      className={`c-card__media ${project.mobileMockup ? 'c-card__media--mobile' : ''}`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        draggable={false}
                        loading={isCenter ? 'eager' : 'lazy'}
                        decoding="async"
                        className="c-card__img"
                      />
                      {isCenter && targetUrl && (
                        <span className="c-card__launch-badge" aria-hidden="true">
                          <ExternalLink size={12} />
                          {project.liveUrl ? 'Open Live' : 'View Code'}
                          <ArrowUpRight size={12} />
                        </span>
                      )}
                    </div>

                    <div className="c-card__body">
                      <span className="c-card__type">{project.type}</span>
                      <h3 className="c-card__title">{project.title}</h3>
                      <ul className="c-card__tags" aria-label={`Technologies used in ${project.title}`}>
                        {project.tech.slice(0, 4).map((tech) => (
                          <li key={tech}>
                            <span className="c-tag">{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {isCenter && !prefersReduced && (
                      <div className="c-card__reflection" aria-hidden="true" />
                    )}
                  </div>
                );

                return (
                  <motion.div
                    key={project.id}
                    className={`carousel-slot ${isCenter ? 'is-center' : ''}`}
                    initial={false}
                    animate={{
                      x: pose.x + dragOffset,
                      y: pose.y,
                      z: pose.z,
                      scale: pose.scale,
                      rotateY: pose.rotateY,
                      opacity: pose.opacity,
                    }}
                    transition={springTransition}
                    style={{
                      zIndex: pose.zIndex,
                      pointerEvents: isHidden ? 'none' : 'auto',
                    }}
                    aria-hidden={!isCenter}
                  >
                    {isCenter ? (
                      <CenterTilt enabled={!prefersReduced}>
                        {targetUrl ? (
                          <a
                            href={targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="carousel-center-link"
                            aria-label={linkLabel}
                            onClick={(e) => {
                              if (didDragRef.current) e.preventDefault();
                            }}
                          >
                            {cardContent}
                          </a>
                        ) : (
                          cardContent
                        )}
                      </CenterTilt>
                    ) : (
                      <button
                        type="button"
                        className="carousel-side-btn"
                        tabIndex={isVisibleSide ? 0 : -1}
                        disabled={isHidden}
                        aria-label={`View ${project.title}`}
                        onClick={() => {
                          if (didDragRef.current) return;
                          setActiveIndex(idx);
                        }}
                      >
                        {cardContent}
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {total > 1 && (
            <button
              type="button"
              className="carousel-arrow carousel-arrow--next"
              onClick={goNext}
              aria-label="Next project"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Dots + Mobile arrows */}
        {total > 1 && (
          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-arrow-sm"
              onClick={goPrev}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <div className="carousel-dots" role="tablist" aria-label="Choose a project slide">
              {filtered.map((project, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to project ${idx + 1}: ${project.title}`}
                    className={`carousel-dot ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="carousel-arrow-sm"
              onClick={goNext}
              aria-label="Next project"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Active Project Details Below Carousel */}
        <AnimatePresence mode="wait">
          {activeProject && (
            <motion.article
              key={`${activeCategory}-${activeProject.id}`}
              className="carousel-details spotlight-card"
              initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReduced ? 0 : -10 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="carousel-details__top">
                <div className="carousel-details__heading">
                  <span className="carousel-details__counter">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    {' · '}
                    {activeProject.role}
                  </span>
                  <h3 className="carousel-details__title">{activeProject.title}</h3>
                </div>

                {(activeProject.liveUrl || activeProject.githubUrl) && (
                  <div className="carousel-details__actions">
                    {activeProject.liveUrl && (
                      <MagneticButton
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                        aria-label={`Open live demo of ${activeProject.title} (opens in new tab)`}
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        Live Demo
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </MagneticButton>
                    )}

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        aria-label={`View ${activeProject.title} source code on GitHub (opens in new tab)`}
                      >
                        <Github size={15} aria-hidden="true" />
                        View Source
                      </a>
                    )}
                  </div>
                )}
              </div>

              <p className="carousel-details__desc">{activeProject.problem}</p>

              {activeProject.challenge && (
                <div className="carousel-details__challenge">
                  <h4 className="carousel-details__subhead">Challenge &amp; Solution</h4>
                  <p>{activeProject.challenge}</p>
                </div>
              )}

              <div>
                <h4 className="carousel-details__subhead">Key Features</h4>
                <ul className="carousel-details__features">
                  {activeProject.features.map((feat) => (
                    <li key={feat} className="carousel-details__feature">
                      <span className="carousel-details__check" aria-hidden="true">
                        <Check size={13} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
