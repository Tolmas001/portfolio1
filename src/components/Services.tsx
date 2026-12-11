import React, { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Code2, Megaphone, Plus, Search, Share2, Target } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { EASE, popIn, stagger, viewportOnce } from '../lib/motion';
import './Services.css';

interface Service {
  id: string;
  title: string;
  desc: string;
  points: string[];
}

const ICONS: Record<string, React.ReactNode> = {
  meta: <Target size={22} />,
  google: <Search size={22} />,
  yandex: <Megaphone size={22} />,
  smm: <Share2 size={22} />,
  fullstack: <Code2 size={22} />,
  ai: <Bot size={22} />,
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <motion.li
      className={`card card-interactive glow-border service${open ? ' is-open' : ''}`}
      variants={popIn}
      style={{ animationDelay: `${index * -1}s` } as React.CSSProperties}
    >
      <div className="service-top">
        <span className="icon-tile service-icon" aria-hidden="true">
          <span className="service-icon-inner" style={{ animationDelay: `${index * -0.6}s` }}>
            {ICONS[service.id]}
          </span>
        </span>
        <span className="service-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <span className="service-big-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-desc">{service.desc}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="service-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <ul className="service-points">
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="service-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{open ? t('services.less') : t('services.more')}</span>
        <span className="service-toggle-icon" aria-hidden="true">
          <Plus size={16} />
        </span>
        <span className="sr-only"> — {service.title}</span>
      </button>
    </motion.li>
  );
};

const Services: React.FC = () => {
  const { t } = useTranslation();
  const services = t('services.items', { returnObjects: true }) as Service[];

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader
          id="services-title"
          index="02"
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />
        <motion.ul
          className="services-grid"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default Services;
