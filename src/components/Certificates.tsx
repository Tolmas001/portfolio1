import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Award, Eye, X } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { CERTIFICATES, type Certificate } from '../data/profile';
import { popIn, stagger, viewportOnce } from '../lib/motion';
import './Certificates.css';

/** Sertifikat rasmini ko'rsatuvchi modal (native <dialog>: fokus va Escape avtomatik) */
const CertificateModal: React.FC<{ cert: Certificate | null; onClose: () => void }> = ({ cert, onClose }) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (cert && !dialog.open) dialog.showModal();
    if (!cert && dialog.open) dialog.close();
  }, [cert]);

  return (
    <dialog
      ref={ref}
      className="cert-modal"
      aria-labelledby="cert-modal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {cert && (
        <div className="cert-modal-inner">
          <div className="cert-modal-head">
            <div>
              <p id="cert-modal-title" className="cert-modal-title">{cert.name}</p>
              <p className="cert-modal-issuer">{cert.issuer}</p>
            </div>
            <button type="button" className="cert-modal-close" onClick={onClose} aria-label={t('certificates.close')}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          {cert.image && <img src={cert.image} alt={`${cert.name} — ${cert.issuer}`} className="cert-modal-img" />}
        </div>
      )}
    </dialog>
  );
};

const Certificates: React.FC = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="section certificates" aria-labelledby="certificates-title">
      <div className="container">
        <SectionHeader
          id="certificates-title"
          index="06"
          eyebrow={t('certificates.eyebrow')}
          title={t('certificates.title')}
          subtitle={t('certificates.subtitle')}
        />

        <motion.ul
          className="certs-grid"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {CERTIFICATES.map((cert, i) => (
            <motion.li
              key={cert.name}
              className="card card-interactive shimmer cert"
              variants={popIn}
              style={{ '--delay': `${i * 0.9}s` } as React.CSSProperties}
            >
              <div className="cert-top">
                <span className="icon-tile cert-icon" aria-hidden="true" style={{ animationDelay: `${i * -0.7}s` }}>
                  <Award size={20} />
                </span>
                <span className="cert-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="cert-label">{t('certificates.label')}</p>
              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-issuer">
                <span className="cert-issuer-label">{t('certificates.issuer_label')}:</span> {cert.issuer}
              </p>
              {cert.image && (
                <button type="button" className="btn btn-ghost btn-sm cert-preview" onClick={() => setActive(cert)}>
                  <Eye size={16} aria-hidden="true" />
                  {t('certificates.preview')}
                  <span className="sr-only"> — {cert.name}</span>
                </button>
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <CertificateModal cert={active} onClose={() => setActive(null)} />
    </section>
  );
};

export default Certificates;
