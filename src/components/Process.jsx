import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    { num: '01', title: 'Understand Your Goal', text: 'Deep dive into your requirements and business objectives.' },
    { num: '02', title: 'Design Clean UI', text: 'Crafting high-fidelity mockups with focus on user experience.' },
    { num: '03', title: 'Build Fast & Smart', text: 'Development with modern tech stack and scalable architecture.' },
    { num: '04', title: 'Launch & Support', text: 'Seamless deployment and ongoing maintenance for success.' }
  ];

  return (
    <section id="process" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '3rem', fontFamily: "'Playfair Display', serif" }}>
            How <span style={{ color: 'var(--accent)' }}>I Work</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                padding: '3rem 2rem',
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '12px',
                border: '1px solid var(--glass-border)',
                textAlign: 'center',
                position: 'relative'
              }}
            >
              <span style={{ 
                fontSize: '4rem', 
                fontWeight: '900', 
                color: 'var(--accent)', 
                opacity: 0.1,
                position: 'absolute',
                top: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                lineHeight: '1'
              }}>
                {step.num}
              </span>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>{step.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', position: 'relative', zIndex: 1 }}>{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
