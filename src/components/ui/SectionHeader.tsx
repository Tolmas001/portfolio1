import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitText from './SplitText';
import { fadeUp, viewportOnce } from '../../lib/motion';

interface Props {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

const SectionHeader: React.FC<Props> = ({ id, index, eyebrow, title, subtitle }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Katta fon raqami scroll bilan tezroq siljiydi (parallax)
  const ghostY = useTransform(scrollYProgress, [0, 1], ['40%', '-60%']);
  const ghostRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <header ref={ref} className="section-head">
      <motion.span className="section-ghost" style={{ y: ghostY, rotate: ghostRotate }} aria-hidden="true">
        {index}
      </motion.span>
      <motion.p className="eyebrow" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <span className="eyebrow-num">{index}</span>
        {eyebrow}
        <motion.span
          className="eyebrow-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.p>
      <h2 id={id} className="section-title">
        <SplitText text={title} />
      </h2>
      {subtitle && (
        <motion.p
          className="section-subtitle"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          transition={{ delay: 0.3 }}
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
};

export default SectionHeader;
