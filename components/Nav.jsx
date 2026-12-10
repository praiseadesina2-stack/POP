'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { WHATSAPP_LINK, YOUTUBE_CHANNEL_URL } from '../lib/data';
import styles from './Nav.module.css';

const navLinks = [
  { href: '#awakening', label: 'Home' },
  { href: '#dna', label: 'Who We Are' },
  { href: '#frontlines', label: 'Frontlines' },
  { href: '#media', label: 'Media' },
  { href: '#visionaries', label: 'Team' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="navigation" aria-label="Main navigation">
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#awakening" className={styles.logo} aria-label="Place of Pentecost Home">
          <Image src="/logo-gen.png" alt="Place of Pentecost Logo" width={160} height={52} loading="eager" style={{ objectFit: 'contain' }} />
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
          Join the Movement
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
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
          Join the Movement 🔥
        </a>
      </div>
    </nav>
  );
}
