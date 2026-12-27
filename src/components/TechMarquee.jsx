import { skillGroups } from '../data/portfolioData';
import './TechMarquee.css';

const allItems = skillGroups.flatMap((g) => g.skills);

export default function TechMarquee() {
  return (
    <div className="marquee" aria-label="Technologies marquee">
      <div className="marquee__fade marquee__fade--left" aria-hidden="true" />
      <div className="marquee__fade marquee__fade--right" aria-hidden="true" />

      <div className="marquee__track" aria-hidden="true">
        {[...allItems, ...allItems].map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee__item">
            <span className="marquee__dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
