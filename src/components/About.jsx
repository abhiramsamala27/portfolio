import { motion } from 'framer-motion';
import { aboutContent } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section section--surface">
      <div className="container">
        <motion.div
          className="about__grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-header about__header">
            <span className="section-eyebrow">About</span>
            <h2 className="section-title">
              About <span>Me</span>
            </h2>
          </div>

          <div className="about__body">
            {aboutContent.paragraphs.map((text, index) => (
              <p key={index} className="about__text">
                {text}
              </p>
            ))}

            <dl className="about__facts">
              {aboutContent.highlights.map((item) => (
                <div key={item.label} className="about__fact">
                  <dt className="about__fact-label">{item.label}</dt>
                  <dd className="about__fact-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
