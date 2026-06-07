import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Wrench, Layout, Rocket } from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    {
      title: 'Frontend',
      icon: <Layout size={24} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    },
    {
      title: 'Backend',
      icon: <Server size={24} />,
      skills: ['Node.js', 'Express.js', 'Python']
    },
    {
      title: 'Database',
      icon: <Database size={24} />,
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Tools',
      icon: <Wrench size={24} />,
      skills: ['Git', 'Vercel', 'Railway']
    },
    {
      title: 'Expertise',
      icon: <Code2 size={24} />,
      skills: ['REST APIs', 'Deployment', 'Responsive Design']
    }
  ];

  return (
    <section id="skills" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            style={{ color: 'var(--accent)', letterSpacing: '3px', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '600' }}
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3rem', marginTop: '1rem', fontFamily: "'Playfair Display', serif" }}
          >
            My <span style={{ color: 'var(--accent)' }}>Expertise</span>
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10, borderColor: 'var(--accent)' }}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: '2.5rem',
                borderRadius: '8px',
                border: '1px solid var(--glass-border)',
                transition: 'var(--transition)'
              }}
            >
              <div style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>
                {group.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{group.title}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {group.skills.map(skill => (
                  <span 
                    key={skill} 
                    style={{ 
                      fontSize: '0.85rem', 
                      backgroundColor: '#F0ECE3', 
                      padding: '0.4rem 1rem', 
                      borderRadius: '4px',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--glass-border)'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
