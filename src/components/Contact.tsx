import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowUpRight, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Marquee from './ui/Marquee';
import { TelegramIcon } from './ui/BrandIcons';
import { CONTACT } from '../data/profile';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';
import './Contact.css';

interface Service {
  id: string;
  title: string;
}

const EMPTY = { name: '', contact: '', service: '', message: '' };

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const services = t('services.items', { returnObjects: true }) as Service[];
  const [form, setForm] = useState(EMPTY);
  const [opened, setOpened] = useState(false);

  const update = (field: keyof typeof EMPTY) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  // Backend yo'q: forma email ilovasini tayyor xat bilan ochadi (yolg'on "yuborildi" ko'rsatilmaydi)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${t('contact.form.mail_subject')}: ${form.service || '—'}`;
    const body = [
      `${t('contact.form.name')}: ${form.name}`,
      `${t('contact.form.contact')}: ${form.contact}`,
      `${t('contact.form.service')}: ${form.service || '—'}`,
      '',
      form.message,
    ].join('\n');
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const info = [
    { icon: <Phone size={18} />, label: t('contact.phone_label'), value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
    { icon: <Mail size={18} />, label: t('contact.email_label'), value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: <MapPin size={18} />, label: t('contact.location_label'), value: t('contact.location') },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-marquee" aria-hidden="true">
        <Marquee items={[t('contact.title'), t('nav.cta'), t('contact.title'), 'Telegram · Email']} duration={40} separator="✦" />
      </div>
      <div className="container contact-grid">
        <div className="contact-intro">
          <SectionHeader
            id="contact-title"
            index="07"
            eyebrow={t('contact.eyebrow')}
            title={t('contact.title')}
            subtitle={t('contact.desc')}
          />

          <motion.div
            className="contact-actions"
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.a variants={fadeUp} href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-shine">
              <TelegramIcon size={18} />
              {t('contact.telegram_btn')}
            </motion.a>
            <motion.a variants={fadeUp} href={`mailto:${CONTACT.email}`} className="btn btn-ghost">
              <Mail size={18} aria-hidden="true" />
              {t('contact.email_btn')}
            </motion.a>
            <motion.a variants={fadeUp} href={CONTACT.phoneHref} className="btn btn-ghost">
              <Phone size={18} aria-hidden="true" />
              {t('contact.call_btn')}
            </motion.a>
          </motion.div>

          <motion.dl
            className="contact-info"
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {info.map((row) => (
              <motion.div key={row.label} className="contact-info-row" variants={fadeUp}>
                <dt>
                  <span className="icon-tile icon-bob" aria-hidden="true">{row.icon}</span>
                  {row.label}
                </dt>
                <dd>
                  {row.href ? (
                    <a href={row.href} className="contact-link">
                      {row.value}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <motion.form
          className="card glow-border contact-form"
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          aria-labelledby="contact-form-title"
        >
          <h3 id="contact-form-title" className="contact-form-title">{t('contact.form.title')}</h3>

          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-name">{t('contact.form.name')}</label>
              <input
                id="cf-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={update('name')}
                placeholder={t('contact.form.placeholder_name')}
              />
            </div>
            <div className="field">
              <label htmlFor="cf-contact">{t('contact.form.contact')}</label>
              <input
                id="cf-contact"
                name="contact"
                type="text"
                autoComplete="email"
                required
                value={form.contact}
                onChange={update('contact')}
                placeholder={t('contact.form.placeholder_contact')}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-service">{t('contact.form.service')}</label>
            <div className="select-wrap">
              <select id="cf-service" name="service" value={form.service} onChange={update('service')}>
                <option value="">{t('contact.form.service_placeholder')}</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value={t('contact.form.service_other')}>{t('contact.form.service_other')}</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-message">{t('contact.form.message')}</label>
            <textarea
              id="cf-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={update('message')}
              placeholder={t('contact.form.placeholder_message')}
            />
          </div>

          <button type="submit" className="btn btn-primary contact-submit">
            {t('contact.form.submit')}
            <Send size={16} className="btn-arrow" aria-hidden="true" />
          </button>

          <p className={`contact-note${opened ? ' is-opened' : ''}`} role="status">
            <Info size={16} aria-hidden="true" />
            {opened ? t('contact.form.opened') : t('contact.form.note')}
          </p>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
