import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, Info, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Marquee from './ui/Marquee';
import { TelegramIcon } from './ui/BrandIcons';
import { CONTACT } from '../data/profile';
import { EASE, fadeUp, stagger, viewportOnce } from '../lib/motion';
import './Contact.css';

interface Service {
  id: string;
  title: string;
}

const EMPTY = { name: '', contact: '', service: '', message: '' };

type Status = 'idle' | 'sending' | 'success' | 'error';
type Field = keyof typeof EMPTY;

interface ApiResponse {
  ok: boolean;
  error?: string;
  field?: Field | 'body';
}

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const services = t('services.items', { returnObjects: true }) as Service[];
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [errorKey, setErrorKey] = useState('error');
  const [badField, setBadField] = useState<Field | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(Date.now());

  const update = (field: Field) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (badField === field) setBadField(null);
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  // Backend ishlamay qolsa: tayyor xat bilan email ilovasi
  const mailtoFallback = () => {
    const subject = `${t('contact.form.mail_subject')}: ${form.service || '—'}`;
    const body = [
      `${t('contact.form.name')}: ${form.name}`,
      `${t('contact.form.contact')}: ${form.contact}`,
      `${t('contact.form.service')}: ${form.service || '—'}`,
      '',
      form.message,
    ].join('\n');
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setBadField(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({ ok: false }))) as ApiResponse;

      if (res.ok && data.ok) {
        setStatus('success');
        setForm(EMPTY);
        startedAt.current = Date.now();
        return;
      }
      if (data.error === 'invalid' && data.field && data.field !== 'body') {
        setBadField(data.field);
        setErrorKey(`invalid_${data.field}`);
      } else if (data.error === 'rate_limited') {
        setErrorKey('rate_limited');
      } else {
        setErrorKey('error');
      }
      setStatus('error');
    } catch {
      setErrorKey('error');
      setStatus('error');
    }
  };

  const fieldProps = (field: Field) => ({
    'aria-invalid': badField === field || undefined,
    'aria-describedby': badField === field ? 'contact-status' : undefined,
  });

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
                minLength={2}
                maxLength={80}
                {...fieldProps('name')}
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
                maxLength={120}
                {...fieldProps('contact')}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-service">{t('contact.form.service')}</label>
            <div className="select-wrap">
              <select id="cf-service" name="service" value={form.service} onChange={update('service')} {...fieldProps('service')}>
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
              minLength={5}
              maxLength={3000}
              {...fieldProps('message')}
            />
          </div>

          {/* Botlar uchun tuzoq: odamlarga ko'rinmaydi */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="cf-website">Website</label>
            <input
              id="cf-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className={`btn btn-primary contact-submit${status === 'idle' ? ' btn-shine' : ''}`}
            disabled={status === 'sending'}
            aria-busy={status === 'sending'}
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={18} className="spin" aria-hidden="true" />
                {t('contact.form.sending')}
              </>
            ) : (
              <>
                {t('contact.form.submit')}
                <Send size={16} className="btn-arrow" aria-hidden="true" />
              </>
            )}
          </button>

          <div id="contact-status" role="status" aria-live="polite" className="contact-status-wrap">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' && (
                <motion.div
                  key="success"
                  className="contact-alert contact-alert--success"
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <CheckCircle2 size={20} aria-hidden="true" className="contact-alert-icon" />
                  <p>{t('contact.form.success')}</p>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  key={`error-${errorKey}`}
                  className="contact-alert contact-alert--error"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0, x: [0, -6, 6, -3, 0] }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <AlertCircle size={20} aria-hidden="true" className="contact-alert-icon" />
                  <div>
                    <p>{t(`contact.form.errors.${errorKey}`, { defaultValue: t('contact.form.errors.error') })}</p>
                    {!badField && (
                      <p className="contact-alert-actions">
                        <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer">
                          Telegram
                        </a>
                        <span aria-hidden="true">·</span>
                        <a href={mailtoFallback()}>{t('contact.email_btn')}</a>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
              {(status === 'idle' || status === 'sending') && (
                <motion.p
                  key="note"
                  className="contact-note"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Info size={16} aria-hidden="true" />
                  {t('contact.form.note')}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
