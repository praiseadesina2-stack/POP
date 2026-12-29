'use client';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, YOUTUBE_CHANNEL_URL } from '../lib/data';
import styles from './Nav.module.css';

const navLinks = [
  { href: '#awakening', label: 'Home' },
  { href: '#dna', label: 'Who We Are' },
  { href: '#frontlines', label: 'Frontlines' },
  { href: '#media', label: 'Media' },
  { href: '#visionaries', label: 'Team' },
  { href: '#coming-soon', label: 'Coming Soon' },
  { href: '#devotionals', label: 'Devotionals' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="navigation" aria-label="Main navigation">
      <div className={styles.inner}>
        {/* Brand mark matching pop-devotionals.vercel.app */}
        <a href="#awakening" className={styles.logo} aria-label="Place of Pentecost Home">
          <svg width="34" height="52" viewBox="0 0 40 62" aria-hidden="true" className={styles.flame}>
            <defs>
              <linearGradient id="pop-fire-nav" x2="0" y2="1">
                <stop stopColor="#ffd229" />
                <stop offset=".58" stopColor="#ff8e00" />
                <stop offset="1" stopColor="#de2020" />
              </linearGradient>
            </defs>
            <path fill="url(#pop-fire-nav)" d="M17 39C1 35 1 23 13 10Q7 22 13 26C11 15 25 12 22 0Q30 6 28 17L35 12C30 21 46 31 25 40Q32 34 26 26Q27 31 23 31Q20 27 23 20Q11 30 17 39" />
            <path fill="#e10f24" d="M3 32Q10 43 22 40Q31 40 36 33Q40 45 28 52L18 62C20 51-3 52 3 32" />
            <path fill="#99091b" d="M3 32Q6 45 24 47L18 62C20 51-3 52 3 32" />
          </svg>
          <span className={styles.wordmark}>THE PLACE<br />OF PENTECOST</span>
        </a>

        {/* Desktop Links */}
        <ul className={styles.links} role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>YouTube</a>
          </li>
        </ul>

        {/* CTA */}
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.ctaBtn} id="nav-cta-btn" aria-label="Join the WhatsApp community">
          <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
          Join Us
        </a>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.menuOpen : ''}`} aria-hidden={!menuOpen}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
          YouTube
        </a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
          Join the Movement
        </a>
      </div>
    </nav>
  );
}
