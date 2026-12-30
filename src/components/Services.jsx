import { Layout, Palette, Plug, Sparkles } from 'lucide-react';
import { services } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import MaskHeading from './MaskHeading';
import './Services.css';

const iconMap = {
  layout: Layout,
  sparkles: Sparkles,
  palette: Palette,
  plug: Plug,
};

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            What I Do
          </span>
          <MaskHeading className="section-title">
            Services &amp; <span className="gradient-text">Focus Areas</span>
          </MaskHeading>
          <p className="section-subtitle">
            Where I bring clean craftsmanship to teams, internships, and web products.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.iconName] || Layout;
            return (
              <SpotlightCard
                key={service.title}
                as="article"
                className="service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="service-card__top">
                  <span className="service-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="service-card__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
