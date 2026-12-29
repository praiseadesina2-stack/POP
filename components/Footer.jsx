'use client';
import { MessageCircle, Play, Flame, BookOpen } from 'lucide-react';
import { WHATSAPP_LINK, YOUTUBE_CHANNEL_URL, DEVOTIONAL_URL } from '../lib/data';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        {/* Brand + Scripture */}
        <div className={styles.brand}>
          <a href="#awakening" className={styles.logoRow} aria-label="Place of Pentecost Home">
            <svg width="36" height="56" viewBox="0 0 40 62" aria-hidden="true" className={styles.flame}>
              <defs>
                <linearGradient id="pop-fire-footer" x2="0" y2="1">
                  <stop stopColor="#ffd229" />
                  <stop offset=".58" stopColor="#ff8e00" />
                  <stop offset="1" stopColor="#de2020" />
                </linearGradient>
              </defs>
              <path fill="url(#pop-fire-footer)" d="M17 39C1 35 1 23 13 10Q7 22 13 26C11 15 25 12 22 0Q30 6 28 17L35 12C30 21 46 31 25 40Q32 34 26 26Q27 31 23 31Q20 27 23 20Q11 30 17 39" />
              <path fill="#e10f24" d="M3 32Q10 43 22 40Q31 40 36 33Q40 45 28 52L18 62C20 51-3 52 3 32" />
              <path fill="#99091b" d="M3 32Q6 45 24 47L18 62C20 51-3 52 3 32" />
            </svg>
            <span className={styles.wordmark}>THE PLACE<br />OF PENTECOST</span>
          </a>
          <blockquote className={styles.scripture}>
            &ldquo;This is the generation of them that seek him,<br />
            That seek thy face, O Jacob. Selah.&rdquo;
            <cite>Psalm 24:6</cite>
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
            <a href="#coming-soon" className={styles.link}>Coming Soon</a>
            <a href="#devotionals" className={styles.link}>Devotionals</a>
          </div>
          <div className={styles.linkGroup}>
            <span className={styles.groupLabel}>Connect</span>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.link}><MessageCircle size={15} aria-hidden="true" /> WhatsApp Community</a>
            <a href={DEVOTIONAL_URL} target="_blank" rel="noopener noreferrer" className={styles.link}><BookOpen size={15} aria-hidden="true" /> Devotionals</a>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={styles.link}><Play size={15} aria-hidden="true" /> YouTube Channel</a>
          </div>
        </nav>

        {/* CTA */}
        <div className={styles.ctaBlock}>
          <p className={styles.ctaText}>
            800+ young people are already<br />on fire for God.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            id="footer-join-btn"
            aria-label="Join the movement on WhatsApp"
          >
            <Flame size={18} strokeWidth={2.2} aria-hidden="true" />
            <span>Join the Movement</span>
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
