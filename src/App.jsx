import { MotionConfig } from 'framer-motion';
import ParticleNetwork from './components/ParticleNetwork';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import About from './components/About';
import Journey from './components/Journey';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ParticleNetwork />
      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Journey />
        <Services />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
