import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '150px 0', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: '5rem 2rem',
            borderRadius: '24px',
            textAlign: 'center',
            border: '1px solid var(--glass-border)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Animated Background Glow */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle, var(--accent) 0%, transparent 60%)',
              zIndex: 0
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', fontFamily: "'Playfair Display', serif" }}>
              Let's Build Something <br />
              <span style={{ color: 'var(--accent)' }}>Great Together</span>
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3.5rem', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
              Need a website, web app or custom solution? Let's talk about how I can help your business grow.
            </p>

            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.a
                href="https://wa.me/918369756381"
                whileHover={{ scale: 1.05, y: -5 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1rem 2.5rem',
                  backgroundColor: '#25D366',
                  color: 'white',
                  borderRadius: '100px',
                  fontWeight: '700',
                  fontSize: '1rem'
                }}
              >
                <MessageCircle size={20} /> WhatsApp
              </motion.a>

              <motion.a
                href="mailto:abhiramsamala27@gmail.com"
                whileHover={{ scale: 1.05, y: -5, boxShadow: '0 10px 30px rgba(26,26,46,0.3)' }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1rem 2.5rem',
                  backgroundColor: '#1A1A2E',
                  color: '#FFFFFF',
                  borderRadius: '100px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  boxShadow: '0 4px 15px rgba(26,26,46,0.15)'
                }}
              >
                <Mail size={20} /> Email Me
              </motion.a>

              <motion.a
                href="https://instagram.com/abhiram__samala"
                whileHover={{ scale: 1.05, y: -5 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1rem 2.5rem',
                  background: 'linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)',
                  color: 'white',
                  borderRadius: '100px',
                  fontWeight: '700',
                  fontSize: '1rem'
                }}
              >
                <Instagram size={20} /> Instagram
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
