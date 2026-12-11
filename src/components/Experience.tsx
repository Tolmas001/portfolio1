import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useSpring } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { EASE, viewportOnce } from '../lib/motion';
import './Experience.css';

interface Job {
  company: string;
  role: string;
  start: string;
  end: string;
  startISO: string;
  endISO: string;
  tasks: string[];
}

const Experience: React.FC = () => {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true }) as Job[];
  // Timeline chizig'i scroll bilan birga chiziladi
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          id="experience-title"
          index="04"
          eyebrow={t('experience.eyebrow')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <ol className="timeline" ref={listRef}>
          <span className="timeline-track" aria-hidden="true" />
          <motion.span className="timeline-line" aria-hidden="true" style={{ scaleY: lineScale }}>
            <span className="timeline-line-head" />
          </motion.span>
          {jobs.map((job, i) => (
            <motion.li
              key={job.company}
              className="timeline-item"
              initial={{ opacity: 0, x: 80, rotate: 2, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, rotate: 0, filter: 'blur(0px)' }}
              viewport={viewportOnce}
              transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
            >
              <div className="timeline-date">
                <span className="timeline-dot" aria-hidden="true" />
                <p>
                  <time dateTime={job.startISO}>{job.start}</time>
                  <span aria-hidden="true"> — </span>
                  <span className="sr-only"> – </span>
                  <time dateTime={job.endISO}>{job.end}</time>
                </p>
              </div>

              <article className="card card-interactive glow-border timeline-card" style={{ animationDelay: `${i * -3}s` }}>
                <header className="timeline-card-head">
                  <h3>{job.company}</h3>
                  <p className="timeline-role">{job.role}</p>
                </header>
                <p className="timeline-label">{t('experience.tasks_label')}</p>
                <ul className="timeline-tasks">
                  {job.tasks.map((task, k) => (
                    <motion.li
                      key={task}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.3 + k * 0.07 }}
                    >
                      {task}
                    </motion.li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
