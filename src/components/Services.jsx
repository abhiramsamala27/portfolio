import { motion } from 'framer-motion';
import { Layout, Palette, Plug, Sparkles } from 'lucide-react';
import { services } from '../data/portfolioData';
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
        <div className="section-header">
          <span className="section-eyebrow">What I Do</span>
          <h2 className="section-title">
            Services &amp; <span>Focus Areas</span>
          </h2>
          <p className="section-subtitle">
            Areas where I can contribute immediately to teams, internships, and web projects.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.iconName] || Layout;
            return (
              <motion.article
                key={service.title}
                className="service-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <span className="service-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
