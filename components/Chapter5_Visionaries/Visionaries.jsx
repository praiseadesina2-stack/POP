'use client';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { visionaries, WHATSAPP_LINK } from '../../lib/data';
import styles from './Visionaries.module.css';

function VisionaryCard({ person }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = ((e.clientX - cx) / (rect.width / 2)) * 8;
    const y = -((e.clientY - cy) / (rect.height / 2)) * 8;
    setTilt({ x, y });
  };

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovering(false);
  };

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${hovering ? styles.cardHovered : ''}`}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: hovering ? 'transform 0.05s ease' : 'transform 0.5s cubic-bezier(0.4,0,0.2,1)',
      }}
      aria-label={`${person.name} — ${person.role}`}
    >
      {/* Portrait */}
      <div className={styles.portrait}>
        <Image src={person.image} alt={`Portrait of ${person.name}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        <div className={styles.portraitOverlay} />
        <div className={styles.glow} aria-hidden="true" />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.roleChip}>{person.emoji} {person.role}</div>
        <h3 className={styles.name}>{person.name}</h3>
        <p className={styles.bio}>{person.bio}</p>
      </div>

      {/* Border glow */}
      <div className={styles.borderGlow} aria-hidden="true" />
    </article>
  );
}

export default function Visionaries() {
  return (
    <section id="visionaries" className={`chapter ${styles.visionaries}`} aria-label="Chapter 5: Meet the Visionaries">
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className="section-container">
        <div className={styles.header}>
          <p className="chapter-label">Chapter 05 — The Visionaries</p>
          <h2 className={`text-display text-chapter ${styles.title}`}>
            Meet the People<br />Behind the <span className="gradient-fire">Fire.</span>
          </h2>
          <div className="fire-divider" />
          <p className="text-sub" style={{ maxWidth: 540, marginTop: '1rem' }}>
            Three young people who said yes to a vision. A community of hundreds who joined them.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {visionaries.map((person) => (
            <div key={person.id} role="listitem">
              <VisionaryCard person={person} />
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className={styles.joinBlock}>
          <div className={styles.joinText}>
            <h3 className={`text-display ${styles.joinTitle}`}>
              Your story belongs<br />in this movement.
            </h3>
            <p className="text-sub">
              600+ young people are already walking this path. The seat next to them is yours.
            </p>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            id="visionaries-join-btn"
            aria-label="Join the Place of Pentecost movement on WhatsApp"
          >
            <span>Join the Movement 🔥</span>
          </a>
        </div>
      </div>
    </section>
  );
}
