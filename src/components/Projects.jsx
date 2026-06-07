import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Mock Test Platform',
      type: 'Assessment Engine',
      description: 'A professional-grade assessment tool for secure mock exams and candidate screening. Built with a dynamic quiz engine, real-time proctoring, and an advanced proctoring dashboard.',
      link: 'https://quiz-site-sigma.vercel.app/',
      image: '/projects/mocktest.png',
      mobileImage: false,
      comingSoon: false,
      tags: []
    },
    {
      title: 'MedTrack Pro',
      type: 'Healthcare Dashboard',
      description: 'A premium healthcare platform for medication management. Features smart dose tracking, adherence analytics, and cross-device synchronization with a sophisticated glassmorphism interface.',
      link: 'https://medtrack-backend-zqbl.onrender.com/',
      image: '/projects/medtrack.png',
      mobileImage: false,
      comingSoon: false,
      tags: []
    },
    {
      title: 'Saree Finance Manager',
      type: 'Native Business App',
      description: 'A native mobile finance management app built for traditional saree businesses. Features real-time collection & expense tracking, net profit calculation, a 6-month revenue comparison chart, customer logs, and pending bill alerts — all wrapped in a clean, intuitive UI.',
      link: null,
      image: '/projects/saree-finance.png',
      mobileImage: true,
      comingSoon: true,
      tags: ['Flutter', 'Dart', 'Firebase', 'Mobile']
    },
  ];

  return (
    <section id="projects" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '5rem' }}>
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              style={{ color: 'var(--accent)', letterSpacing: '3px', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '600' }}
            >
              Selected Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              style={{ fontSize: '3rem', marginTop: '1rem', fontFamily: "'Playfair Display', serif" }}
            >
              Featured <span style={{ color: 'var(--accent)' }}>Projects</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            style={{ color: 'var(--text-secondary)', maxWidth: '400px', textAlign: 'right' }}
          >
            A collection of premium digital products built with precision and passion.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="project-card-wrapper"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
            >
              <div className="project-card">

                {/* Image Area — fixed 16/9 for all cards */}
                <div className="project-image-area" style={{
                  backgroundColor: project.mobileImage ? '#F5F0EB' : '#F0ECE3',
                }}>
                  {project.mobileImage ? (
                    /* Mobile screenshot: centered, auto-width, no crop */
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image mobile-screenshot"
                    />
                  ) : (
                    /* Web screenshot: full cover */
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image web-screenshot"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <h3 className="project-title">{project.title}</h3>

                  {/* Tech Tags */}
                  {project.tags.length > 0 && (
                    <div className="project-tags">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  )}

                  <p className="project-desc">{project.description}</p>

                  {!project.comingSoon && (
                    <div className="project-footer">
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 5, color: 'var(--accent)' }}
                        className="project-link"
                      >
                        Project Overview <ExternalLink size={14} />
                      </motion.a>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* ── Grid ── */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          align-items: stretch;
        }

        /* ── Card wrapper stretches to fill row height ── */
        .project-card-wrapper {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        /* ── Card ── */
        .project-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          border-radius: 12px;
          overflow: hidden;
          background-color: var(--bg-primary);
          border: 1px solid var(--glass-border);
          transition: var(--transition);
          cursor: default;
        }
        .project-card:hover {
          border-color: var(--accent);
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(26,26,46,0.12);
        }

        /* ── Image area — FIXED 16/9 for every card ── */
        .project-image-area {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Web screenshot: fill the box */
        .web-screenshot {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.85;
          transition: var(--transition);
        }
        .project-card:hover .web-screenshot {
          transform: scale(1.05);
          opacity: 1;
        }

        /* Mobile screenshot: centered, contained, no crop */
        .mobile-screenshot {
          height: 90%;
          width: auto;
          max-width: 55%;
          object-fit: contain;
          border-radius: 8px;
          box-shadow: 0 6px 24px rgba(0,0,0,0.15);
          transition: var(--transition);
        }
        .project-card:hover .mobile-screenshot {
          transform: scale(1.04);
        }

        /* ── Content ── */
        .project-content {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .project-type {
          color: var(--accent);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .project-title {
          font-size: 1.4rem;
          margin: 0.75rem 0 0;
          line-height: 1.3;
        }

        /* Tags */
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: 0.75rem;
        }
        .project-tag {
          font-size: 0.68rem;
          font-weight: 600;
          padding: 0.2rem 0.65rem;
          border-radius: 999px;
          background: rgba(212,175,55,0.1);
          color: var(--accent);
          border: 1px solid rgba(212,175,55,0.25);
          letter-spacing: 0.4px;
        }

        .project-desc {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.7;
          margin-top: 1rem;
          flex: 1;
        }

        /* Footer link */
        .project-footer {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--glass-border);
        }
        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-primary);
          text-decoration: none;
        }
        .project-link.disabled {
          opacity: 0.35;
          cursor: not-allowed;
          user-select: none;
          pointer-events: none;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .project-content {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
