import { useEffect, useRef } from 'react';
import './ParticleNetwork.css';

/**
 * Full-viewport canvas particle network:
 * - Strongest in the hero, gently masked/faded behind lower content sections
 * - Drifting emerald nodes joined by thin lines, subtly reacting to the cursor
 * - Occasional bright emerald signal pulses travelling along connected lines
 * - Pauses automatically when the tab is hidden; draws 1 static frame for reduced motion
 */
export default function ParticleNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = null;
    let particles = [];
    let pulses = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let heroStrength = 1; // 1.0 in hero, smoothly drops to ~0.18 in lower sections
    let isTabHidden = document.hidden;

    const configForWidth = (w) => {
      const mobile = w < 768;
      return {
        count: mobile ? 26 : w < 1200 ? 46 : 62,
        linkDist: mobile ? 115 : 150,
        pointerDist: mobile ? 0 : 175,
        speed: mobile ? 0.22 : 0.3,
        maxPulses: mobile ? 2 : 5,
      };
    };

    let cfg = configForWidth(width);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cfg = configForWidth(width);
      particles = Array.from({ length: cfg.count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * cfg.speed * 2,
        vy: (Math.random() - 0.5) * cfg.speed * 2,
        r: Math.random() * 1.6 + 1.1,
        alpha: Math.random() * 0.45 + 0.35,
      }));
      pulses = [];
    };

    const updateHeroStrength = () => {
      const scrollY = window.scrollY;
      const fadeEnd = Math.max(window.innerHeight * 0.9, 520);
      const t = Math.min(1, Math.max(0, scrollY / fadeEnd));
      heroStrength = 1 - t * 0.82; // 1.0 in hero -> 0.18 elsewhere
    };

    const spawnPulse = (edges) => {
      if (pulses.length >= cfg.maxPulses || edges.length === 0) return;
      if (Math.random() > 0.045) return;
      const edge = edges[Math.floor(Math.random() * edges.length)];
      pulses.push({
        a: edge.a,
        b: edge.b,
        progress: 0,
        speed: Math.random() * 0.014 + 0.012,
      });
    };

    const renderFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      const opacityBoost = 0.25 + heroStrength * 0.75;
      const lineBase = 0.2 * heroStrength + 0.03;

      if (animate) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (pointer.active && cfg.pointerDist > 0) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < cfg.pointerDist && dist > 1) {
              const force = (1 - dist / cfg.pointerDist) * 0.018;
              p.x -= dx * force;
              p.y -= dy * force;
            }
          }
        }
      }

      const activeEdges = [];
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cfg.linkDist) {
            const strength = 1 - dist / cfg.linkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${(strength * lineBase).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            if (animate && strength > 0.25 && heroStrength > 0.35) {
              activeEdges.push({ a, b });
            }
          }
        }

        if (pointer.active && cfg.pointerDist > 0) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cfg.pointerDist) {
            const strength = 1 - dist / cfg.pointerDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(52, 211, 153, ${(strength * 0.36 * opacityBoost).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Signal light pulses running along connected edges
      if (animate) {
        spawnPulse(activeEdges);
        for (let i = pulses.length - 1; i >= 0; i -= 1) {
          const pulse = pulses[i];
          pulse.progress += pulse.speed;
          if (pulse.progress >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const x = pulse.a.x + (pulse.b.x - pulse.a.x) * pulse.progress;
          const y = pulse.a.y + (pulse.b.y - pulse.a.y) * pulse.progress;
          const glow = Math.sin(pulse.progress * Math.PI);
          const grad = ctx.createRadialGradient(x, y, 0, x, y, 10);
          grad.addColorStop(0, `rgba(167, 243, 208, ${(0.95 * glow * opacityBoost).toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(16, 185, 129, ${(0.55 * glow * opacityBoost).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw particle dots
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52, 211, 153, ${(p.alpha * opacityBoost).toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = () => {
      if (isTabHidden) return;
      renderFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced || isTabHidden || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibility = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) stopLoop();
      else startLoop();
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      resize();
      if (prefersReduced) renderFrame(false);
    };

    resize();
    updateHeroStrength();

    if (prefersReduced) {
      renderFrame(false);
    } else {
      startLoop();
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
    }

    window.addEventListener('scroll', updateHeroStrength, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', updateHeroStrength);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
