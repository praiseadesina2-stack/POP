'use client';
import Image from 'next/image';
import { Globe, Bus, BookOpen, HeartHandshake, Repeat, Flame, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../../lib/data';
import styles from './Frontlines.module.css';

const streetPoints = [
  'On-the-ground gospel sharing with everyday Nigerians',
  'Collaboration with the Jesus Must Be Seen (JMBS) Movement led by Ayomide Adetoro',
  'Tracts, personal testimonies, and prayer on street corners',
  'Market workers, students, and okada riders reached weekly',
];

const busVision = [
  { Icon: Bus, title: 'Board the Bus', desc: 'Volunteers pay bus fares of passengers — a radical act of love.' },
  { Icon: BookOpen, title: 'Open the Word', desc: 'The journey becomes a pulpit. The gospel goes where the people are.' },
  { Icon: HeartHandshake, title: 'Invite Response', desc: 'Passengers encounter the gospel in the most ordinary moments of their day.' },
  { Icon: Repeat, title: 'Repeat', desc: 'Every route. Every day. Until every person has heard the name of Jesus.' },
];

export default function Frontlines() {
  return (
    <section id="frontlines" className={`chapter ${styles.frontlines}`} aria-label="Chapter 3: The Frontlines">
      <div className="section-container">
        <p className="chapter-label">Chapter 03 — The Frontlines</p>
        <h2 className={`text-display text-chapter ${styles.title}`}>
          Taking the Gospel<br /><span className="gradient-fire">to the Streets.</span>
        </h2>
        <div className="fire-divider" />

        {/* Split Screen */}
        <div className={styles.split}>
          {/* Street Evangelism */}
          <div className={`aura-card ${styles.panel}`} id="street-panel">
            <div className={styles.panelImgWrap}>
              <Image loading="eager" src="/salvation.jpg" alt="Street evangelism — praying with an okada rider" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
              <div className={styles.panelOverlay} />
              <div className={`aura-chip ${styles.panelTag}`}><Globe size={13} aria-hidden="true" /> Street Evangelism</div>
            </div>
            <div className={styles.panelContent}>
              <h3 className={styles.panelTitle}>Jesus in the Streets</h3>
              <p className={styles.panelText}>
                Partnering with the <strong>Jesus Must Be Seen (JMBS) Movement</strong> — led by evangelist and gospel artist <strong>Ayomide Adetoro</strong> — we carry the gospel beyond comfortable walls and into the pulse of daily Nigerian life.
              </p>
              <ul className={styles.bulletList} role="list">
                {streetPoints.map((point, i) => (
                  <li key={i} className={styles.bulletItem}>
                    <span className={styles.bulletDot} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className={styles.splitDivider} aria-hidden="true">
            <div className={styles.dividerLine} />
            <div className={`aura-icon ${styles.dividerFlame}`}><Flame size={20} strokeWidth={1.75} /></div>
            <div className={styles.dividerLine} />
          </div>

          {/* Bus Evangelism Vision */}
          <div className={`aura-card ${styles.panel}`} id="bus-panel">
            <div className={styles.panelImgWrap}>
              <Image loading="eager" src="/events/street-evangelism-bus.jpg" alt="Preaching with a megaphone beside a yellow danfo bus" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover', objectPosition: 'center 88%' }} />
              <div className={`${styles.panelOverlay} ${styles.overlayEmber}`} />
              <div className={`aura-chip ${styles.panelTag}`}><Bus size={13} aria-hidden="true" /> Vision: Bus Evangelism</div>
            </div>
            <div className={styles.panelContent}>
              <h3 className={styles.panelTitle}>The Next Frontier</h3>
              <p className={styles.panelText}>
                Our boldest vision yet: board public buses, pay the fares of every passenger, and preach the gospel for the entire journey. This is radical generosity meeting radical proclamation.
              </p>
              <div className={styles.visionBoard} role="list">
                {busVision.map(({ Icon, title, desc }, i) => (
                  <div key={i} className={styles.visionCard} style={{ '--i': i }} role="listitem">
                    <span className={`aura-icon ${styles.visionIcon}`}><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></span>
                    <div>
                      <div className={styles.visionCardTitle}>{title}</div>
                      <div className={styles.visionCardDesc}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className={styles.ctaRow}>
          <p className="text-sub" style={{ textAlign: 'center' }}>
            Want to be part of the next outreach? Join the movement.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-cta" id="frontlines-join-btn">
            <span>Join the Frontlines</span>
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
