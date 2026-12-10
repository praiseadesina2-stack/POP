'use client';
import Image from 'next/image';
import { WHATSAPP_LINK } from '../../lib/data';
import styles from './Frontlines.module.css';

const streetPoints = [
  'On-the-ground gospel sharing with everyday Nigerians',
  'Collaboration with the Jesus Must Be Seen (JMBS) Movement led by Ayomide Adetoro',
  'Tracts, personal testimonies, and prayer on street corners',
  'Market workers, students, and okada riders reached weekly',
];

const busVision = [
  { icon: '🚌', title: 'Board the Bus', desc: 'Volunteers pay bus fares of passengers — a radical act of love.' },
  { icon: '📖', title: 'Open the Word', desc: 'The journey becomes a pulpit. The gospel goes where the people are.' },
  { icon: '🙌', title: 'Invite Response', desc: 'Passengers encounter the gospel in the most ordinary moments of their day.' },
  { icon: '🔥', title: 'Repeat', desc: 'Every route. Every day. Until every person has heard the name of Jesus.' },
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
          <div className={styles.panel} id="street-panel">
            <div className={styles.panelImgWrap}>
              <Image src="/salvation.jpg" alt="Street evangelism — young man sharing the gospel" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
              <div className={styles.panelOverlay} />
              <div className={styles.panelTag}>🌍 Street Evangelism</div>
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
            <div className={styles.dividerFlame}>🔥</div>
            <div className={styles.dividerLine} />
          </div>

          {/* Bus Evangelism Vision */}
          <div className={styles.panel} id="bus-panel">
            <div className={styles.panelImgWrap}>
              <Image src="/all.jpg" alt="Community walking together — bus evangelism vision" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: 'cover', objectPosition: 'center' }} />
              <div className={`${styles.panelOverlay} ${styles.overlayBlue}`} />
              <div className={styles.panelTag}>🚌 Vision: Bus Evangelism</div>
            </div>
            <div className={styles.panelContent}>
              <h3 className={styles.panelTitle}>The Next Frontier</h3>
              <p className={styles.panelText}>
                Our boldest vision yet: board public buses, pay the fares of every passenger, and preach the gospel for the entire journey. This is radical generosity meeting radical proclamation.
              </p>
              {/* Vision Board Cards */}
              <div className={styles.visionBoard} role="list">
                {busVision.map((item, i) => (
                  <div key={i} className={styles.visionCard} style={{ '--i': i }} role="listitem">
                    <span className={styles.visionIcon} aria-hidden="true">{item.icon}</span>
                    <div>
                      <div className={styles.visionCardTitle}>{item.title}</div>
                      <div className={styles.visionCardDesc}>{item.desc}</div>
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
          </a>
        </div>
      </div>
    </section>
  );
}
