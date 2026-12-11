import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import Marquee from './ui/Marquee';
import './MarqueeBand.css';

interface Item {
  title: string;
}

/** Hero'dan keyin bir-birini kesib o'tuvchi ikki aylanuvchi lenta */
const MarqueeBand: React.FC = () => {
  const { t } = useTranslation();
  const services = (t('services.items', { returnObjects: true }) as Item[]).map((s) => s.title);
  const directions = t('hero.directions', { returnObjects: true }) as string[];

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotateA = useTransform(scrollYProgress, [0, 1], [-5, -1]);
  const rotateB = useTransform(scrollYProgress, [0, 1], [4, 1]);

  return (
    <div ref={ref} className="band" aria-hidden="true">
      <motion.div className="band-strip band-strip--accent" style={{ rotate: rotateA }}>
        <Marquee items={services} duration={28} className="band-marquee" separator="✺" />
      </motion.div>
      <motion.div className="band-strip band-strip--dark" style={{ rotate: rotateB }}>
        <Marquee items={[...directions, 'Google Ads', 'Meta Ads', 'React JS', 'AI']} duration={36} reverse className="band-marquee band-marquee--outline" />
      </motion.div>
    </div>
  );
};

export default MarqueeBand;
