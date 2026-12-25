import { motion } from 'framer-motion';
import { Code2, Globe, Plug, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import './Skills.css';

const iconMap = {
  code: Code2,
  globe: Globe,
  plug: Plug,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Tech Stack</span>
          <h2 className="section-title">
            Skills &amp; <span>Tools</span>
          </h2>
          <p className="section-subtitle">
            Core languages, web technologies, APIs, and workflow tools I use across projects.
          </p>
        </div>

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.iconName] || Code2;
            return (
              <motion.article
                key={group.category}
                className="skill-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="skill-card__header">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="skill-card__title">{group.category}</h3>
                </div>

                <ul className="skill-card__list" aria-label={`${group.category} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <span className="tag">{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
