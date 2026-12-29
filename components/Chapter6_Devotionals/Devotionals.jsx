'use client';
import { BookOpen, ArrowUpRight, Sparkles, Clock, Flame } from 'lucide-react';
import { DEVOTIONAL_URL } from '../../lib/data';
import styles from './Devotionals.module.css';

const highlights = [
  { Icon: BookOpen, title: 'Rooted in Scripture', desc: 'Daily passages unpacked simply so the Word meets you right where you are.' },
  { Icon: Clock, title: 'A Quiet Moment Daily', desc: 'Short, intentional reflections you can read on the way to class, work, or prayer.' },
  { Icon: Flame, title: 'Keep the Fire Burning', desc: 'Stay spiritually grounded between meetings and carry the presence into your week.' },
];

export default function Devotionals() {
  return (
    <section id="devotionals" className={`chapter ${styles.devotionals}`} aria-label="Daily Devotionals">
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className="section-container">
        <div className={`aura-card ${styles.card}`}>
          <div className={styles.left}>
            <span className="aura-chip">
              <Sparkles size={13} aria-hidden="true" />
              Daily Devotionals
            </span>
            <h2 className={`text-display text-chapter ${styles.title}`}>
              Start Every Day<br />in the <span className="gradient-fire">Word.</span>
            </h2>
            <p className={`text-sub ${styles.text}`}>
              Our devotional platform is built to keep the altar burning every single day. Read fresh teachings, reflect on scripture, and grow deeper with the Place of Pentecost family.
            </p>
            <div className={styles.actions}>
              <a
                href={DEVOTIONAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                id="devotionals-cta-btn"
                aria-label="Open Place of Pentecost Devotionals website"
              >
                <span>Read Today&apos;s Devotional</span>
                <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <span className={styles.urlHint}>pop-devotionals.vercel.app</span>
            </div>
          </div>

          <div className={styles.right} role="list" aria-label="Devotional highlights">
            {highlights.map(({ Icon, title, desc }) => (
              <div key={title} className={styles.item} role="listitem">
                <span className={`aura-icon ${styles.itemIcon}`}>
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className={styles.itemTitle}>{title}</h3>
                  <p className={styles.itemDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

