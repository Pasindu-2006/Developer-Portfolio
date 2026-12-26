import { motion, useReducedMotion } from "motion/react";

/**
 * Lightweight scroll-reveal wrapper used across sections.
 * Respects prefers-reduced-motion.
 */
export default function Reveal({ children, delay = 0, className, y = 28 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
