import { motion } from 'framer-motion';
import { journeySteps } from '../data/portfolioData';
import './Journey.css';

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">My Path</span>
          <h2 className="section-title">
            Learning <span>Journey</span>
          </h2>
          <p className="section-subtitle">
            How I moved from writing my first lines of C to building full-stack web apps and refining UI/UX.
          </p>
        </div>

        <ol className="timeline">
          {journeySteps.map((item, index) => (
            <motion.li
              key={item.step}
              className="timeline__item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
            >
              <span className="timeline__marker" aria-hidden="true">
                {item.step}
              </span>

              <div className="timeline__card">
                <span className="timeline__stage">{item.stage}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__desc">{item.description}</p>
                <ul className="timeline__tags" aria-label={`Skills from ${item.stage}`}>
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <span className="tag tag--accent">{tag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
