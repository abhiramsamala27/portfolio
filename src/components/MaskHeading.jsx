import { motion } from 'framer-motion';
import './MaskHeading.css';

/**
 * Smooth mask reveal heading: clips content and glides it upward when scrolled into view.
 */
export default function MaskHeading({ children, className = '', as = 'h2' }) {
  const Tag = as;

  return (
    <Tag className={`mask-heading ${className}`.trim()}>
      <motion.span
        className="mask-heading__inner"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </Tag>
  );
}
