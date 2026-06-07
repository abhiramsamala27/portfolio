import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4 glass shadow-lg' : 'py-8 bg-transparent'
      }`}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '2px', color: 'var(--text-primary)' }}>
          ABHIRAM<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="desktop-menu" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: '600', 
                  color: scrolled ? 'var(--text-primary)' : 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}
                className="nav-link"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, backgroundColor: 'var(--accent)', color: 'var(--bg-primary)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '0.8rem 1.8rem',
              border: '1px solid var(--accent)',
              borderRadius: '4px',
              color: 'var(--accent)',
              fontWeight: '700',
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              display: 'none', /* Shown via media query in style tag */
              textAlign: 'center'
            }}
            className="hire-btn"
          >
            Hire Me
          </motion.a>

          {/* Mobile Toggle */}
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: 'var(--text-primary)', display: 'none' }}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '100%',
              height: '100vh',
              backgroundColor: 'var(--bg-primary)',
              zIndex: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2rem'
            }}
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              style={{ position: 'absolute', top: '2rem', right: '2rem', color: 'var(--text-primary)' }}
            >
              <X size={32} />
            </button>
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)', textTransform: 'uppercase' }}
              >
                {link.name}
              </a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: '2rem',
                padding: '1rem 3rem',
                backgroundColor: 'var(--accent)',
                color: 'var(--bg-primary)',
                fontWeight: '800',
                borderRadius: '4px',
                fontSize: '1.2rem',
                textAlign: 'center'
              }}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style jsx>{`
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -5px;
          left: 0;
          background-color: var(--accent);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: var(--accent) !important;
        }
        
        @media (min-width: 769px) {
          .hire-btn { display: block !important; }
        }

        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
          .hire-btn { display: none !important; }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;
