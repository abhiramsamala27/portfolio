import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Database, Monitor, Server } from 'lucide-react';
import './FullStackDiagram.css';

const LAYERS = [
  {
    id: 'frontend',
    label: 'Frontend',
    tech: 'React',
    icon: Monitor,
    tag: 'UI Layer',
  },
  {
    id: 'api',
    label: 'API',
    tech: 'Node.js, Flask',
    icon: Server,
    tag: 'Logic Layer',
  },
  {
    id: 'database',
    label: 'Database',
    tech: 'MongoDB, PostgreSQL',
    icon: Database,
    tag: 'Data Layer',
  },
];

// Full round-trip sequence: down through stack and back up
const SEQUENCE = [
  { layer: 0, badge: 'click', wire: null, dir: 'down' },
  { layer: 1, badge: 'POST /api', wire: 0, dir: 'down' },
  { layer: 2, badge: 'query', wire: 1, dir: 'down' },
  { layer: 1, badge: '200 OK', wire: 1, dir: 'up' },
  { layer: 0, badge: 'UI updated', wire: 0, dir: 'up' },
];

export default function FullStackDiagram() {
  const wrapperRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(1); // default to middle API highlight for static reduced-motion view
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );

  // Subtle 3D tilt following cursor
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 170, damping: 20 });
  const rotateY = useSpring(rawY, { stiffness: 170, damping: 20 });

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (prefersReduced || !inView || !tabVisible) return undefined;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % SEQUENCE.length);
    }, 1350);
    return () => window.clearInterval(timer);
  }, [prefersReduced, inView, tabVisible]);

  const handlePointerMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch' || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 12);
    rawY.set(px * 12);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const current = SEQUENCE[step];

  return (
    <div
      ref={wrapperRef}
      className="fsd-wrap"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <div className="fsd-ambient" />

      <motion.div
        className="fsd-stage"
        style={prefersReduced ? undefined : { rotateX, rotateY }}
      >
        <div className="fsd-status-bar">
          <span className="fsd-status-bar__dot" />
          <span className="fsd-status-bar__label">REQUEST FLOW</span>
          <span className={`fsd-signal-pill fsd-signal-pill--${current.dir}`}>
            {current.dir === 'down' ? '↓' : '↑'} {current.badge}
          </span>
        </div>

        <div className="fsd-layers">
          {LAYERS.map((layer, index) => {
            const Icon = layer.icon;
            const isActive = current.layer === index;
            const wireActive = current.wire === index;
            const isUp = current.dir === 'up';

            return (
              <div key={layer.id} className="fsd-layer-group">
                <div
                  className={`fsd-layer ${isActive ? 'is-active' : ''}`}
                  data-layer={layer.id}
                >
                  <div className="fsd-layer__sheen" />
                  <span className="fsd-layer__icon">
                    <Icon size={20} />
                  </span>

                  <div className="fsd-layer__copy">
                    <div className="fsd-layer__row">
                      <span className="fsd-layer__title">{layer.label}</span>
                      <span className="fsd-layer__tag">{layer.tag}</span>
                    </div>
                    <span className="fsd-layer__tech">{layer.tech}</span>
                  </div>

                  {isActive && (
                    <motion.span
                      layoutId="fsd-active-badge"
                      className={`fsd-layer__packet fsd-layer__packet--${current.dir}`}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    >
                      {current.badge}
                    </motion.span>
                  )}
                </div>

                {index < LAYERS.length - 1 && (
                  <div className="fsd-connector">
                    <span className="fsd-wire" />
                    {!prefersReduced && wireActive && (
                      <motion.span
                        key={`${step}-${index}`}
                        className="fsd-pulse"
                        initial={{ top: isUp ? '100%' : '0%', opacity: 0.4 }}
                        animate={{ top: isUp ? '0%' : '100%', opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.55, ease: 'easeInOut' }}
                      />
                    )}
                    <span className={`fsd-connector__dot ${wireActive ? 'is-lit' : ''}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
