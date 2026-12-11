import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { GithubIcon } from './ui/BrandIcons';
import { PROJECT_CATEGORIES, PROJECTS, type Project, type ProjectCategory } from '../data/profile';
import { EASE } from '../lib/motion';
import './Projects.css';

type Filter = 'all' | ProjectCategory;

/** Haqiqiy rasm bo'lmaganda: loyiha nomidan generativ muqova (soxta skrinshot emas) */
const ProjectCover: React.FC<{ project: Project; title: string }> = ({ project, title }) => {
  if (project.image) {
    return (
      <img src={project.image} alt={title} loading="lazy" decoding="async" className="project-cover-img" />
    );
  }
  const host = project.live ? new URL(project.live).host : '';
  return (
    <div className="project-cover-art" aria-hidden="true">
      <div className="project-browser">
        <span className="project-browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="project-browser-url">{host}</span>
      </div>
      <span className="project-scan" />
      <span className="project-orb" />
      <span className="project-monogram">{title.charAt(0)}</span>
      <span className="project-cover-tech">{project.tech.slice(0, 3).join(' · ')}</span>
    </div>
  );
};

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const filters: Filter[] = ['all', ...PROJECT_CATEGORIES];

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          index="05"
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="project-filters" role="group" aria-label={t('projects.filter_label')}>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`project-filter${filter === f ? ' is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {filter === f && (
                <motion.span layoutId="project-filter-pill" className="project-filter-pill" transition={{ duration: 0.4, ease: EASE }} />
              )}
              <span className="project-filter-text">{t(`projects.filters.${f}`)}</span>
            </button>
          ))}
        </div>

        <div aria-live="polite">
          {visible.length === 0 ? (
            <motion.div
              key={`empty-${filter}`}
              className="card projects-empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="icon-tile" aria-hidden="true">
                <FolderOpen size={20} />
              </span>
              <div>
                <p className="projects-empty-title">{t('projects.empty_title')}</p>
                <p className="projects-empty-text">{t('projects.empty_text')}</p>
              </div>
              <a href="#contact" className="btn btn-ghost btn-sm">
                {t('nav.contact')}
              </a>
            </motion.div>
          ) : (
            <motion.ul layout className={`projects-grid${visible.length % 2 === 1 ? ' has-featured' : ''}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((project) => {
                  const title = t(`projects.items.${project.id}.title`);
                  return (
                    <motion.li
                      key={project.id}
                      layout
                      className="card glow-border project"
                      initial={{ opacity: 0, y: 80, rotateX: -18, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 1, ease: EASE }}
                      style={{ animationDelay: `${PROJECTS.indexOf(project) * -2}s` }}
                    >
                      <article className="project-inner">
                        <div className="project-cover">
                          <ProjectCover project={project} title={title} />
                          {project.demo && <span className="project-demo">{t('projects.demo_badge')}</span>}
                        </div>
                        <div className="project-body">
                          <p className="project-categories">
                            <span className="sr-only">{t('projects.categories_label')}: </span>
                            {project.categories.map((c) => t(`projects.filters.${c}`)).join(' / ')}
                          </p>
                          <h3 className="project-title">{title}</h3>
                          <p className="project-desc">{t(`projects.items.${project.id}.desc`)}</p>
                          <ul className="project-tech">
                            {project.tech.map((tech) => (
                              <li key={tech} className="chip">{tech}</li>
                            ))}
                          </ul>
                          <div className="project-actions">
                            {project.live && (
                              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                                {t('projects.view')}
                                <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
                                <span className="sr-only"> — {title}</span>
                              </a>
                            )}
                            {project.github && (
                              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                                <GithubIcon size={16} />
                                {t('projects.code')}
                                <span className="sr-only"> — {title} (GitHub)</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
