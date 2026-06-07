import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Background Glows */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
        zIndex: 0,
        filter: 'blur(60px)'
      }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ 
              color: 'var(--accent)', 
              fontWeight: '600', 
              letterSpacing: '4px', 
              fontSize: '0.9rem', 
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '1.5rem'
            }}
          >
            Full Stack Developer
          </motion.span>
          
          <h1 style={{ 
            fontSize: 'clamp(3.5rem, 8vw, 6rem)', 
            lineHeight: '1', 
            marginBottom: '2rem',
            fontFamily: "'Playfair Display', serif",
            letterSpacing: '-2px'
          }}>
            ABHIRAM <br />
            <span style={{ color: 'var(--accent)' }}>SAMALA</span>
          </h1>
          
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'var(--text-secondary)', 
            maxWidth: '500px', 
            marginBottom: '3rem',
            lineHeight: '1.8'
          }}>
            I build premium websites, scalable web apps, dashboards and business solutions that help businesses grow.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: '0 15px 40px var(--accent-glow)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '1.2rem 3rem',
                backgroundColor: 'var(--accent)',
                color: 'var(--bg-primary)',
                fontWeight: '800',
                borderRadius: '4px',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                transition: 'var(--transition)'
              }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, borderColor: 'var(--accent)', color: 'var(--accent)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '1.2rem 3rem',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-primary)',
                fontWeight: '700',
                borderRadius: '4px',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                transition: 'var(--transition)'
              }}
            >
              Let's Talk
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
        >
          {/* Premium Abstract Visual */}
          <div style={{
            width: '450px',
            height: '450px',
            position: 'relative'
          }}>
            <motion.div
              animate={{ 
                rotate: 360,
                borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "60% 40% 30% 70% / 60% 30% 70% 40%", "30% 70% 70% 30% / 30% 30% 70% 70%"]
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              style={{
                width: '100%',
                height: '100%',
                border: '2px solid var(--accent)',
                position: 'absolute',
                top: 0,
                left: 0,
                opacity: 0.3
              }}
            />
            <motion.div
              animate={{ 
                rotate: -360,
                borderRadius: ["50%", "40% 60% 70% 30% / 40% 50% 60% 50%", "50%"]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                width: '80%',
                height: '80%',
                border: '1px solid var(--text-primary)',
                position: 'absolute',
                top: '10%',
                left: '10%',
                opacity: 0.06
              }}
            />
            <div style={{
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle, var(--accent) 0%, transparent 60%)',
              opacity: 0.1,
              filter: 'blur(40px)'
            }} />
            
            {/* Center Content / Logo-ish */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '10rem',
              fontWeight: '900',
              opacity: 0.10,
              color: 'var(--text-primary)',
              userSelect: 'none'
            }}>
              AS
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 992px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          .container > div { display: flex; flex-direction: column; align-items: center; }
          p { margin-left: auto; margin-right: auto; }
          div[style*="width: 450px"] { width: 300px !important; height: 300px !important; margin-top: 2rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
