import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { CONTACT, NAV_SECTIONS, SOCIALS } from '../data/profile';
import { SocialIcon } from './ui/BrandIcons';
import './Footer.css';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              TOLMAS<span>.</span>
            </a>
            <p className="footer-tagline">{t('footer.tagline')}</p>
            <ul className="footer-social" aria-label={t('footer.social_title')}>
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="footer-social-link">
                    <SocialIcon id={s.id} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-col" aria-label={t('footer.nav_title')}>
            <p className="footer-col-title">{t('footer.nav_title')}</p>
            <ul>
              {NAV_SECTIONS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>{t(`nav.${id}`)}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-col-title">{t('footer.contact_title')}</p>
            <ul>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer">Telegram</a></li>
              <li><span>{t('contact.location')}</span></li>
            </ul>
          </div>
        </div>

        <p className="footer-giant" aria-hidden="true">
          TOLMAS<span>.</span>
        </p>

        <div className="footer-bottom">
          <p>© {year} Tolmas Urinov. {t('footer.rights')}</p>
          <a href="#home" className="footer-top-link">
            {t('footer.top')}
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
