import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Code2, GraduationCap, MapPin, Megaphone } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import SplitText from './ui/SplitText';
import { fadeUp, popIn, stagger, viewportOnce } from '../lib/motion';
import './About.css';

interface Direction {
  id: string;
  title: string;
  text: string;
}

const DIRECTION_ICONS: Record<string, React.ReactNode> = {
  marketing: <Megaphone size={20} />,
  fullstack: <Code2 size={20} />,
  ai: <Bot size={20} />,
};

const About: React.FC = () => {
  const { t } = useTranslation();
  const bio = t('about.bio', { returnObjects: true }) as string[];
  const directions = t('about.directions', { returnObjects: true }) as Direction[];

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          index="01"
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="about-grid">
          {/* Profil kartasi */}
          <motion.aside
            className="card glow-border about-profile"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            aria-label={t('about.profile.name')}
          >
            <div className="about-profile-head">
              <span className="about-avatar-ring" aria-hidden="true" />
              <img
                src="/images/portrait.jpg"
                alt=""
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="about-avatar"
              />
              <div>
                <p className="about-profile-name">{t('about.profile.name')}</p>
                <p className="about-profile-role">{t('about.profile.role')}</p>
              </div>
            </div>

            <dl className="about-facts">
              <div className="about-fact">
                <dt>
                  <MapPin size={16} aria-hidden="true" />
                  {t('about.profile.location_label')}
                </dt>
                <dd>{t('about.profile.location')}</dd>
              </div>
              <div className="about-fact">
                <dt>
                  <GraduationCap size={16} aria-hidden="true" />
                  {t('about.profile.education_label')}
                </dt>
                <dd>
                  {t('about.profile.education')}
                  <span className="about-fact-sub">{t('about.profile.education_period')}</span>
                </dd>
              </div>
              <div className="about-fact">
                <dt>
                  <span className="status-dot" aria-hidden="true" />
                  {t('about.profile.status_label')}
                </dt>
                <dd className="about-fact-accent">{t('about.profile.status')}</dd>
              </div>
            </dl>

            <a href="#contact" className="btn btn-primary about-cta">
              {t('about.cta')}
              <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
            </a>
          </motion.aside>

          {/* Bio + yo'nalishlar */}
          <div className="about-main">
            <motion.div
              className="about-bio"
              variants={stagger(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {bio.map((p, i) =>
                i === 0 ? (
                  <p key={p} className="about-bio-lead">
                    <SplitText text={p} step={0.025} />
                  </p>
                ) : (
                  <motion.p key={p} variants={fadeUp}>
                    {p}
                  </motion.p>
                ),
              )}
            </motion.div>

            <h3 className="about-directions-title">{t('about.directions_title')}</h3>
            <motion.ul
              className="about-directions"
              variants={stagger(0.15)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {directions.map((d, i) => (
                <motion.li
                  key={d.id}
                  className="card card-interactive shimmer about-direction"
                  variants={popIn}
                  style={{ '--delay': `${i * 1.2}s` } as React.CSSProperties}
                >
                  <div className="about-direction-top">
                    <span className="icon-tile icon-bob" aria-hidden="true" style={{ animationDelay: `${i * -0.8}s` }}>
                      {DIRECTION_ICONS[d.id]}
                    </span>
                    <span className="about-direction-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
