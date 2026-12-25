import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">
            Practical <span>Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on internship work that sharpened my delivery speed and frontend execution.
          </p>
        </div>

        <div className="experience__list">
          {experience.map((item) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              className="exp-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <div className="exp-card__top">
                <div className="exp-card__heading">
                  <span className="exp-card__icon" aria-hidden="true">
                    <Briefcase size={20} />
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

              <div className="exp-card__columns">
                <div>
                  <h4 className="exp-card__subhead">Responsibilities</h4>
                  <ul className="exp-card__bullets">
                    {item.responsibilities.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="exp-card__subhead">Key Lessons</h4>
                  <ul className="exp-card__bullets">
                    {item.lessons.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
