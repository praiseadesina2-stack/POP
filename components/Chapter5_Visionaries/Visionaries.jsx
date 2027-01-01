'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { Flame } from 'lucide-react';
import Icon from '../Icon';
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
    const x = ((e.clientX - cx) / (rect.width / 2)) * 6;
    const y = -((e.clientY - cy) / (rect.height / 2)) * 6;
    setTilt({ x, y });
  };

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovering(false);
  };

  return (
    <article
      ref={cardRef}
      className={`aura-card ${styles.card} ${person.featured ? styles.featured : ''} ${hovering ? styles.cardHovered : ''}`}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: hovering ? 'transform 0.08s ease' : 'transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
      aria-label={`${person.name} — ${person.role}`}
    >
      {/* Portrait */}
      <div className={styles.portrait}>
        <Image loading="eager"
          src={person.image}
          alt={`Portrait of ${person.name}`}
          fill
          sizes={person.featured ? '(max-width: 900px) 100vw, 38vw' : '(max-width: 900px) 100vw, 30vw'}
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
        />
        <div className={styles.portraitOverlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={`aura-chip ${person.featured ? styles.founderChip : ''}`}>
          <Icon name={person.icon} size={13} />
          {person.role}
        </div>
        <h3 className={styles.name}>{person.name}</h3>
        <p className={styles.bio}>{person.bio}</p>
      </div>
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

        {/* Flank (Co-Lead) — Center Elevated (Founder) — Flank (Co-Lead) */}
        <div className={styles.grid} role="list">
          {visionaries.map((person) => (
            <div key={person.id} role="listitem" className={person.featured ? styles.featuredSlot : styles.flankSlot}>
              <VisionaryCard person={person} />
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className={`aura-card ${styles.joinBlock}`}>
          <div className={styles.joinText}>
            <h3 className={`text-display ${styles.joinTitle}`}>
              Your story belongs<br />in this movement.
            </h3>
            <p className="text-sub">
              800+ young people are already walking this path. The seat next to them is yours.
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
            <Flame size={18} strokeWidth={2.2} aria-hidden="true" />
            <span>Join the Movement</span>
          </a>
        </div>
      </div>
    </section>
  );
}
