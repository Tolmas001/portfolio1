import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BarChart3, Bot, Code2, Megaphone, Server } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Marquee from './ui/Marquee';
import { EASE, popIn, stagger, viewportOnce } from '../lib/motion';
import './Skills.css';

interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

const ICONS: Record<string, React.ReactNode> = {
  marketing: <Megaphone size={20} />,
  analytics: <BarChart3 size={20} />,
  frontend: <Code2 size={20} />,
  backend: <Server size={20} />,
  ai: <Bot size={20} />,
};

const Skills: React.FC = () => {
  const { t } = useTranslation();
  const groups = t('skills.groups', { returnObjects: true }) as SkillGroup[];
  const all = groups.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          id="skills-title"
          index="03"
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />
        <div className="skills-marquees" aria-hidden="true">
          <Marquee items={all.slice(0, half)} duration={34} className="skills-marquee" />
          <Marquee items={all.slice(half)} duration={30} reverse className="skills-marquee skills-marquee--outline" />
        </div>

        <motion.ul
          className="skills-grid"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {groups.map((group) => (
            <motion.li key={group.id} className="card card-interactive skill-group" variants={popIn}>
              <div className="skill-group-head">
                <span className="icon-tile icon-bob" aria-hidden="true">{ICONS[group.id]}</span>
                <h3>{group.title}</h3>
                <span className="skill-group-count" aria-hidden="true">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>
              <ul className="skill-chips">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    className="chip skill-chip"
                    initial={{ opacity: 0, scale: 0.4, y: 12 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.4 + i * 0.08 }}
                    style={{ animationDelay: `${i * 0.35}s` }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Skills;
