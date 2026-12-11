import React from 'react';
import { motion } from 'framer-motion';
import { EASE } from '../../lib/motion';

interface Props {
  text: string;
  className?: string;
  /** so'zlar orasidagi kechikish */
  step?: number;
  delay?: number;
  /** true: sahifa ochilganda; false: scroll'da ko'ringanda */
  immediate?: boolean;
}

/** Matnni so'zlarga bo'lib, har birini niqob ostidan ko'tarib chiqaradi */
const SplitText: React.FC<Props> = ({ text, className, step = 0.06, delay = 0, immediate = false }) => {
  const words = text.split(' ');
  const trigger = immediate
    ? { animate: 'visible' }
    : { whileInView: 'visible', viewport: { once: true, amount: 0.6 } };

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" initial="hidden" {...trigger} className="split">
        {words.map((word, i) => (
          <React.Fragment key={`${word}-${i}`}>
            <span className="split-mask">
              <motion.span
                className="split-word"
                variants={{
                  hidden: { y: '110%', rotate: 6 },
                  visible: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE, delay: delay + i * step } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </React.Fragment>
        ))}
      </motion.span>
    </span>
  );
};

export default SplitText;
