import { Briefcase, Compass, Sparkles } from 'lucide-react';
import { aboutContent } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import MaskHeading from './MaskHeading';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            About
          </span>
          <MaskHeading className="section-title">
            About <span className="gradient-text">Me</span>
          </MaskHeading>
        </div>

        <div className="about-bento">
          <SpotlightCard
            as="article"
            className="about-bento__main"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="about-bento__copy">
              {aboutContent.paragraphs.map((text, index) => (
                <p key={index} className={index === 0 ? 'about-bento__lead' : 'about-bento__text'}>
                  {text}
                </p>
              ))}
            </div>
          </SpotlightCard>

          <div className="about-bento__side">
            <SpotlightCard
              as="article"
              className="about-bento__tile"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <span className="about-bento__icon" aria-hidden="true">
                <Compass size={20} />
              </span>
              <h3 className="about-bento__tile-label">Current Focus</h3>
              <p className="about-bento__tile-value">
                Learning full-stack engineering end-to-end — frontend, backend, databases, and clean architecture.
              </p>
            </SpotlightCard>

            <SpotlightCard
              as="article"
              className="about-bento__tile about-bento__tile--accent"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <span className="about-bento__icon" aria-hidden="true">
                <Briefcase size={20} />
              </span>
              <h3 className="about-bento__tile-label">Availability</h3>
              <p className="about-bento__tile-value">
                Open to software engineering internships &amp; junior developer roles.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
