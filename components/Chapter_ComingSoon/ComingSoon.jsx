'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Clock, Sparkles, ArrowRight, X, ZoomIn } from 'lucide-react';
import { comingSoonEvents, WHATSAPP_LINK } from '../../lib/data';
import styles from './ComingSoon.module.css';

export default function ComingSoon() {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e) => e.key === 'Escape' && setPreview(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preview]);

  return (
    <section id="coming-soon" className={`chapter ${styles.section}`} aria-label="Coming Soon">
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className="section-container">
        <div className={styles.header}>
          <p className="chapter-label">Up Next</p>
          <h2 className={`text-display text-chapter ${styles.title}`}>
            Coming <span className="gradient-fire">Soon.</span>
          </h2>
          <div className="fire-divider" />
          <p className={`text-sub ${styles.intro}`}>
            What the Lord is preparing next — join our WhatsApp community to stay updated, volunteer, or sow toward upcoming outreaches.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {comingSoonEvents.map((ev) => (
            <article
              key={ev.id}
              className={`aura-card ${styles.card} ${ev.featured ? styles.featured : ''}`}
              role="listitem"
            >
              <button
                type="button"
                className={styles.flyerWrap}
                onClick={() => setPreview(ev)}
                aria-label={`View full flyer for ${ev.title}`}
              >
                <Image loading="eager"
                  src={ev.image}
                  alt={ev.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
                <div className={styles.flyerOverlay} />
                <span className={styles.comingBadge}>
                  <Clock size={13} aria-hidden="true" />
                  {ev.badge}
                </span>
                <span className={styles.zoomHint} aria-hidden="true">
                  <ZoomIn size={15} /> View Flyer
                </span>
              </button>

              <div className={styles.body}>
                <span className="aura-chip">
                  <Sparkles size={12} aria-hidden="true" />
                  Upcoming Outreach
                </span>
                <h3 className={styles.cardTitle}>{ev.title}</h3>
                <p className={styles.cardSub}>{ev.subtitle}</p>
                <p className={styles.cardDetails}>{ev.details}</p>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.notifyLink}
                >
                  <span>Join WhatsApp for updates</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div
          className={styles.lightbox}
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
        >
          <button className={styles.lightboxClose} onClick={() => setPreview(null)} aria-label="Close flyer">
            <X size={20} aria-hidden="true" />
          </button>
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <Image loading="eager"
              src={preview.image}
              alt={preview.title}
              width={1024}
              height={1280}
              sizes="(max-width: 700px) 92vw, 560px"
              className={styles.lightboxImg}
            />
          </div>
        </div>
      )}
    </section>
  );
}

