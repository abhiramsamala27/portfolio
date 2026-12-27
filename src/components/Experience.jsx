import { Briefcase, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { experience } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Briefcase size={13} aria-hidden="true" />
            Experience
          </span>
          <h2 className="section-title">
            Practical <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Real-world remote internship work that sharpened delivery speed and UI execution.
          </p>
        </div>

        <div className="experience__list">
          {experience.map((item) => (
            <SpotlightCard
              key={`${item.company}-${item.role}`}
              as="article"
              className="exp-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="exp-card__accent" aria-hidden="true" />

              <div className="exp-card__top">
                <div className="exp-card__heading">
                  <span className="exp-card__icon" aria-hidden="true">
                    <Briefcase size={22} />
                  </span>
                  <div>
                    <h3 className="exp-card__role">{item.role}</h3>
                    <p className="exp-card__company">
                      {item.company}
                      {item.mode && <span className="exp-card__mode"> · {item.mode}</span>}
                    </p>
                  </div>
                </div>

                {item.duration && <span className="tag tag--accent">{item.duration}</span>}
              </div>

              <p className="exp-card__summary">{item.summary}</p>

              {item.url && (
                <div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    View Internship Link
                  </a>
                </div>
              )}

              <div className="exp-card__columns">
                <div className="exp-card__col">
                  <h4 className="exp-card__subhead">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    Responsibilities
                  </h4>
                  <ul className="exp-card__bullets">
                    {item.responsibilities.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="exp-card__col">
                  <h4 className="exp-card__subhead">
                    <Sparkles size={14} aria-hidden="true" />
                    Key Lessons
                  </h4>
                  <ul className="exp-card__bullets">
                    {item.lessons.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
