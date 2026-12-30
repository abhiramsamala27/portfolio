import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Route } from 'lucide-react';
import { journeySteps } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import MaskHeading from './MaskHeading';
import './Journey.css';

export default function Journey() {
  const wrapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Route size={13} aria-hidden="true" />
            My Path
          </span>
          <MaskHeading className="section-title">
            Learning <span className="gradient-text">Journey</span>
          </MaskHeading>
          <p className="section-subtitle">
            From my first lines of C and C++ after 10th grade to shipping full-stack apps and refining UI/UX.
          </p>
        </div>

        <div ref={wrapRef} className="timeline-wrap">
          <span className="timeline__rail" aria-hidden="true" />
          <motion.span className="timeline__beam" style={{ scaleY }} aria-hidden="true" />

          <ol className="timeline">
            {journeySteps.map((item, index) => (
              <motion.li
                key={item.step}
                className={`timeline__item ${index % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="timeline__node" aria-hidden="true">
                  {item.step}
                </span>

                <SpotlightCard as="div" className="timeline__card">
                  <div className="timeline__meta">
                    <span className="timeline__stage">{item.stage}</span>
                  </div>
                  <h3 className="timeline__title">{item.title}</h3>
                  <p className="timeline__desc">{item.description}</p>
                  <ul className="timeline__tags" aria-label={`Skills from ${item.stage}`}>
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <span className="tag tag--accent">{tag}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
