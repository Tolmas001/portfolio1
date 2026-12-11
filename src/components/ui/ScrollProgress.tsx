import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Sahifa yuqorisidagi neon progress chizig'i */
const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
};

export default ScrollProgress;
