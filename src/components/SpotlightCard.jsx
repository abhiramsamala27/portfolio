import { useCallback } from 'react';
import { motion } from 'framer-motion';

export default function SpotlightCard({
  as = 'div',
  className = '',
  children,
  onClick,
  ...props
}) {
  const Component = motion[as] || motion.div;

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  return (
    <Component
      className={`spotlight-card ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      {...props}
    >
      {children}
    </Component>
  );
}
