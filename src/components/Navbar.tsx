import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_SECTIONS } from '../data/profile';
import useActiveSection from '../hooks/useActiveSection';
import useScrolled from '../hooks/useScrolled';
import { EASE } from '../lib/motion';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(NAV_SECTIONS);
  const nextLang = i18n.language === 'uz' ? 'en' : 'uz';

  // Mobil menyu ochiq bo'lsa: sahifa scroll'ini bloklash va Escape bilan yopish
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 960 && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const links = NAV_SECTIONS.map((id) => ({ id, href: `#${id}`, label: t(`nav.${id}`) }));

  return (
    <header className={`nav${scrolled || open ? ' nav--scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo" aria-label="Tolmas — bosh sahifa">
          TOLMAS<span className="nav-logo-dot">.</span>
        </a>

        <nav className="nav-desktop" aria-label={t('nav.primary')}>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`nav-link${active === link.id ? ' is-active' : ''}`}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  {active === link.id && (
                    <motion.span layoutId="nav-pill" className="nav-pill" transition={{ duration: 0.45, ease: EASE }} />
                  )}
                  <span className="nav-link-text">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-lang"
            onClick={() => i18n.changeLanguage(nextLang)}
            aria-label={t('nav.switch_lang')}
          >
            {i18n.language === 'uz' ? 'UZ' : 'EN'}
          </button>
          <a href="#contact" className="btn btn-primary btn-sm nav-cta">
            {t('nav.cta')}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.close_menu') : t('nav.open_menu')}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="nav-mobile"
            aria-label={t('nav.primary')}
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <motion.ul
              className="nav-mobile-links"
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
            >
              {links.map((link, i) => (
                <motion.li
                  key={link.id}
                  variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                >
                  <a
                    href={link.href}
                    className={`nav-mobile-link${active === link.id ? ' is-active' : ''}`}
                    aria-current={active === link.id ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span className="nav-mobile-num">{String(i + 1).padStart(2, '0')}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <a href="#contact" className="btn btn-primary nav-mobile-cta" onClick={() => setOpen(false)}>
              {t('nav.cta')}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
