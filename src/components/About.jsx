import { Briefcase, Compass, Sparkles } from 'lucide-react';
import { aboutContent } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import './About.css';

const highlightIcons = [Compass, Briefcase];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            About
          </span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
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
            {aboutContent.highlights.map((item, index) => {
              const Icon = highlightIcons[index] || Compass;
              const isAccent = index === aboutContent.highlights.length - 1;
              return (
                <SpotlightCard
                  key={item.label}
                  as="article"
                  className={`about-bento__tile ${isAccent ? 'about-bento__tile--accent' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.08 + index * 0.06 }}
                >
                  <span className="about-bento__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="about-bento__tile-label">{item.label}</h3>
                  <p className="about-bento__tile-value">{item.value}</p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
