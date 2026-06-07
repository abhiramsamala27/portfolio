import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ 
            textAlign: 'center', 
            maxWidth: '800px', 
            margin: '0 auto' 
          }}
        >
          <h2 style={{ fontSize: '3.5rem', marginBottom: '2.5rem', fontFamily: "'Playfair Display', serif" }}>
            About <span style={{ color: 'var(--accent)' }}>Me</span>
          </h2>
          
          <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '1.8rem', lineHeight: '1.8' }}>
            I am a passionate Full Stack Developer focused on building practical and modern digital solutions. I create responsive websites, full stack applications, dashboards and business tools with clean UI and strong performance.
          </p>
          
          <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: '1.8' }}>
            I can build small websites quickly, and for larger custom projects I always aim to deliver the best possible result with dedication and smart execution.
          </p>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '2.5rem',
            marginTop: '3.5rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ color: 'var(--accent)', fontSize: '1.8rem', marginBottom: '0.6rem' }}>01.</h4>
              <p style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>Precision Coding</p>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>Clean, scalable and maintainable codebase.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ color: 'var(--accent)', fontSize: '1.8rem', marginBottom: '0.6rem' }}>02.</h4>
              <p style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.5rem' }}>Modern UI</p>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>Premium aesthetics and intuitive user experiences.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
