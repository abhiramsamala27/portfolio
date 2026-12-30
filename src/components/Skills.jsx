import { motion } from 'framer-motion';
import { Code2, Globe, Layers, Plug, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import MaskHeading from './MaskHeading';
import './Skills.css';

const iconMap = {
  code: Code2,
  globe: Globe,
  plug: Plug,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Layers size={13} aria-hidden="true" />
            Tech Stack
          </span>
          <MaskHeading className="section-title">
            Skills &amp; <span className="gradient-text">Tools</span>
          </MaskHeading>
          <p className="section-subtitle">
            Languages, web technologies, APIs, and tools I use across projects — neatly organized, no percentage bars.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.iconName] || Code2;
            return (
              <SpotlightCard
                key={group.category}
                as="article"
                className="skill-card-v"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: index * 0.06 }}
              >
                <Icon
                  className="skill-card-v__watermark"
                  size={104}
                  strokeWidth={1.1}
                  aria-hidden="true"
                />

                <div className="skill-card-v__head">
                  <span className="skill-card-v__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="skill-card-v__title">{group.category}</h3>
                    <span className="skill-card-v__count">{group.skills.length} skills</span>
                  </div>
                </div>

                <ul className="skill-card-v__list" aria-label={`${group.category} skills`}>
                  {group.skills.map((skill, sIdx) => (
                    <motion.li
                      key={skill}
                      className="skill-card-v__row"
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.25, delay: Math.min(sIdx * 0.025, 0.25) }}
                    >
                      <span className="skill-card-v__dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
