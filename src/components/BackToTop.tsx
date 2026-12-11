import React from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import useScrolled from '../hooks/useScrolled';
import './BackToTop.css';

const BackToTop: React.FC = () => {
  const { t } = useTranslation();
  const visible = useScrolled(700);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          className="back-to-top"
          aria-label={t('footer.top')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUp size={18} aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
