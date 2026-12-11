import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { EASE } from '../lib/motion';
import './Hero.css';

const ORBIT_BADGES = ['Google Ads', 'Meta Ads', 'React JS', 'Prompt Engineering', 'Yandex Ads', 'Node.js'];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

/** Sarlavha qatorini harflarga bo'lib, 3D aylantirib chiqaradi */
const CharLine: React.FC<{ text: string; lineIndex: number; accent?: boolean }> = ({ text, lineIndex, accent }) => (
  <span className={`hero-title-line${accent ? ' hero-title-line--accent' : ''}`} aria-hidden="true">
    {Array.from(text).map((ch, i) => (
      <motion.span
        key={i}
        className={accent ? 'hero-char text-gradient' : 'hero-char'}
        style={accent ? { animationDelay: `${-i * 0.18}s` } : undefined}
        initial={{ opacity: 0, y: '80%', rotateX: -90 }}
        animate={{ opacity: 1, y: '0%', rotateX: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.15 + lineIndex * 0.18 + i * 0.025 }}
      >
        {ch === ' ' ? ' ' : ch}
      </motion.span>
    ))}
  </span>
);

/** Har 2.4 soniyada almashinuvchi so'z */
const useCycle = (length: number, ms = 2400) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms]);
  return index;
};

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const heading = t('hero.heading', { returnObjects: true }) as string[];
  const directions = t('hero.directions', { returnObjects: true }) as string[];
  const roleIndex = useCycle(directions.length);

  // Scroll parallax: kontent va portret turli tezlikda siljiydi
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const visualY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const visualRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-beam hero-beam--1" />
        <div className="hero-beam hero-beam--2" />
        <div className="hero-glow" />
      </div>

      <div className="container hero-inner">
        <motion.div className="hero-content" style={{ y: contentY, opacity: fade }}>
          <motion.p
            className="label-accent hero-label"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="status-dot" aria-hidden="true" />
            {t('hero.label')}
          </motion.p>

          <h1 id="hero-title" className="hero-title">
            <span className="sr-only">{heading.join(' ')}</span>
            {heading.map((line, i) => (
              <CharLine key={line} text={line} lineIndex={i} accent={i === heading.length - 1} />
            ))}
          </h1>

          <motion.div variants={container} initial="hidden" animate="visible">
            <motion.p className="hero-lead" variants={item}>
              {t('hero.lead')}
            </motion.p>
            <motion.p className="hero-description" variants={item}>
              {t('hero.description')}
            </motion.p>

            <motion.div className="hero-cta" variants={item}>
              <a href="#projects" className="btn btn-primary btn-shine">
                {t('hero.cta_projects')}
                <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                {t('hero.cta_contact')}
              </a>
            </motion.div>

            <motion.ul className="hero-directions" variants={item} aria-label={t('hero.directions_label')}>
              {directions.map((d, i) => (
                <li key={d} className={i === roleIndex ? 'is-active' : undefined}>
                  {d}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: visualY, rotate: visualRotate }}>
          <motion.div
            className="hero-visual-inner"
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          >
            <div className="hero-ring hero-ring--1" aria-hidden="true" />
            <div className="hero-ring hero-ring--2" aria-hidden="true" />

            <figure className="hero-portrait">
              <motion.img
                src="/images/portrait.jpg"
                alt={t('hero.portrait_alt')}
                width={800}
                height={1000}
                fetchPriority="high"
                decoding="async"
                initial={{ scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: EASE, delay: 0.3 }}
              />
              <span className="hero-portrait-scan" aria-hidden="true" />
              <figcaption className="hero-caption">
                <span className="hero-caption-name">{t('hero.name')}</span>
                <span className="hero-caption-role">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {directions[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </figcaption>
            </figure>

            {/* Portret atrofida aylanuvchi orbita */}
            <div className="hero-orbit" aria-hidden="true">
              {ORBIT_BADGES.map((label, i) => (
                <span
                  key={label}
                  className="hero-orbit-item"
                  style={{ '--angle': `${(360 / ORBIT_BADGES.length) * i}deg` } as React.CSSProperties}
                >
                  <span className="hero-badge">
                    <span className="hero-badge-dot" />
                    {label}
                  </span>
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll"
        aria-label={t('hero.scroll')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="hero-scroll-wheel" aria-hidden="true" />
        <ArrowDown size={14} aria-hidden="true" />
      </motion.a>
    </section>
  );
};

export default Hero;
