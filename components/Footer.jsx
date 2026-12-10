'use client';
import Image from 'next/image';
import { WHATSAPP_LINK, YOUTUBE_CHANNEL_URL } from '../lib/data';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        {/* Logo + Scripture */}
        <div className={styles.brand}>
          <Image src="/logo-gen.png" alt="Place of Pentecost Logo" width={160} height={54} style={{ objectFit: 'contain' }} />
          <blockquote className={styles.scripture}>
            "This is the generation of them that seek him,<br />
            That seek thy face, O Jacob. Selah."
            <cite> — Psalm 24:6 🤍</cite>
          </blockquote>
        </div>

        {/* Links */}
        <nav className={styles.links} aria-label="Footer navigation">
          <div className={styles.linkGroup}>
            <span className={styles.groupLabel}>Navigate</span>
            <a href="#awakening" className={styles.link}>Home</a>
            <a href="#dna" className={styles.link}>Who We Are</a>
            <a href="#frontlines" className={styles.link}>Frontlines</a>
            <a href="#media" className={styles.link}>Media</a>
            <a href="#visionaries" className={styles.link}>Team</a>
          </div>
          <div className={styles.linkGroup}>
            <span className={styles.groupLabel}>Connect</span>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.link}>WhatsApp Community</a>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>YouTube Channel</a>
          </div>
        </nav>

        {/* CTA */}
        <div className={styles.ctaBlock}>
          <p className={styles.ctaText}>
            600+ young people are already<br />on fire for God.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            id="footer-join-btn"
            aria-label="Join the movement on WhatsApp"
          >
            <span>Join the Movement 🔥</span>
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.dividerFire} aria-hidden="true" />
        <p className={styles.copy}>
          © {year} The Place of Pentecost. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
