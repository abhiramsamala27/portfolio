import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Cpu, Smartphone, Briefcase, HeartHandshake } from 'lucide-react';

const WhyMe = () => {
  const reasons = [
    { title: 'Fast Delivery', icon: <Zap />, text: 'Optimized workflows for quick turnaround without quality compromise.' },
    { title: 'Full Stack Solutions', icon: <Cpu />, text: 'Solving complex problems across the entire technology stack.' },
    { title: 'Premium UI/UX', icon: <Briefcase />, text: 'Creating elite digital experiences that resonate with your brand.' },
    { title: 'Responsive Design', icon: <Smartphone />, text: 'Flawless performance across mobile, tablet, and desktop devices.' },
    { title: 'Business Focus', icon: <ShieldCheck />, text: 'Building real solutions that drive growth and business value.' },
    { title: 'Dedicated Support', icon: <HeartHandshake />, text: 'Commitment to your project long after the initial launch.' }
  ];

  return (
    <section id="why-me" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ fontSize: '3rem', fontFamily: "'Playfair Display', serif" }}>
            Why <span style={{ color: 'var(--accent)' }}>Work With Me</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                padding: '2.5rem',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'flex-start'
              }}
            >
              <div style={{ 
                color: 'var(--accent)', 
                backgroundColor: 'rgba(212,175,55,0.1)', 
                padding: '1rem', 
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {reason.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>{reason.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{reason.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
