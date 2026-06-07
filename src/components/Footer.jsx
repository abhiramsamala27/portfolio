import React from 'react';

const Footer = () => {
  return (
    <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '1px' }}>
          ABHIRAM<span style={{ color: 'var(--accent)' }}>.</span>
        </div>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} Abhiram Samala. All rights reserved.
        </p>
        
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#home" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Privacy</a>
          <a href="#home" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Terms</a>
        </div>
      </div>
      
      <style jsx>{`
        @media (max-width: 768px) {
          .container { flex-direction: column !important; gap: 2rem; text-align: center; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
