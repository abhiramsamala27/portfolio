import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            Full-stack applications, early engineering builds, and mini-projects ordered from strongest to foundational.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
            >
              {project.image && (
                <div
                  className={`project-card__media ${
                    project.mobileMockup ? 'project-card__media--mobile' : ''
                  }`}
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
                        ? 'project-card__img project-card__img--mobile'
                        : 'project-card__img'
                    }
                  />
                </div>
              )}

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__type">{project.type}</span>
                  {project.status && (
                    <span className="project-card__status">{project.status}</span>
                  )}
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__role">
                  <strong>Role:</strong> {project.role}
                </p>

                <p className="project-card__problem">{project.problem}</p>

                <ul className="project-card__features">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <ul className="project-card__tech" aria-label={`Technologies used in ${project.title}`}>
                  {project.tech.map((item) => (
                    <li key={item}>
                      <span className="tag tag--accent">{item}</span>
                    </li>
                  ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="project-card__links">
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
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
