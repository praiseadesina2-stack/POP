'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { MapPin, MoveRight } from 'lucide-react';
import Icon from '../Icon';
import { impactStats, timelineItems } from '../../lib/data';
import styles from './DNA.module.css';

function useCountUp(target, ref) {
  useEffect(() => {
    const num = parseInt(target);
    if (isNaN(num)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let current = 0;
        const step = Math.ceil(num / 50);
        const el = entry.target.querySelector('[data-count]');
        if (!el) return;
        const timer = setInterval(() => {
          current = Math.min(current + step, num);
          el.textContent = current + (target.includes('+') ? '+' : '');
          if (current >= num) clearInterval(timer);
        }, 30);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, ref]);
}

function StatCard({ number, label, icon, index }) {
  const ref = useRef(null);
  useCountUp(number, ref);
  const isNum = !isNaN(parseInt(number));

  return (
    <div className={`aura-card ${styles.statCard}`} ref={ref} style={{ '--delay': `${index * 0.1}s` }}>
      <span className={`aura-icon ${styles.statIcon}`}><Icon name={icon} size={20} /></span>
      <div className={styles.statNumber}>
        {isNum
          ? <span data-count>{number}</span>
          : <span>{number}</span>
        }
      </div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

export default function DNA() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    let isDown = false;
    let startX, scrollLeft;

    const onDown = (e) => {
      isDown = true;
      startX = (e.pageX || e.touches?.[0]?.pageX) - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    };
    const onUp = () => { isDown = false; };
    const onMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = (e.pageX || e.touches?.[0]?.pageX) - el.offsetLeft;
      el.scrollLeft = scrollLeft - (x - startX) * 1.5;
    };

    el.addEventListener('mousedown', onDown);
    el.addEventListener('mouseleave', onUp);
    el.addEventListener('mouseup', onUp);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('touchstart', onDown, { passive: true });
    el.addEventListener('touchend', onUp);
    el.addEventListener('touchmove', onMove, { passive: false });
    return () => {
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('mouseleave', onUp);
      el.removeEventListener('mouseup', onUp);
      el.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section id="dna" className={`chapter ${styles.dna}`} aria-label="Chapter 2: Who We Are">
      <div className="section-container">
        {/* Header */}
        <div className={styles.header}>
          <p className="chapter-label">Chapter 02 — The DNA</p>
          <h2 className={`text-display text-chapter ${styles.title}`}>
            Who We Are
          </h2>
          <div className="fire-divider" />
          <p className={`text-sub ${styles.narrative}`}>
            We are a company of young believers learning the Word of God together and praying with everything we have.
            Born out of a hunger for revival, The Place of Pentecost is not a programme — it is a people.
            A generation refusing to be spiritually mediocre. A family taking the gospel beyond church walls,
            to orphanages, to street corners, to bus stops. <strong style={{ color: 'var(--white-pure)' }}>800+ strong. And growing.</strong>
          </p>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid} role="list" aria-label="Impact statistics">
          {impactStats.map((stat, i) => (
            <StatCard key={stat.label} number={stat.number} label={stat.label} icon={stat.icon} index={i} />
          ))}
        </div>
      </div>

      {/* Timeline — horizontal scroll */}
      <div className={styles.timelineWrap}>
        <div className={styles.timelineLabel}>
          <span className={styles.timelineTitle}><MapPin size={15} aria-hidden="true" /> Our Footprints</span>
          <span className={styles.dragHint}>drag to explore <MoveRight size={15} aria-hidden="true" /></span>
        </div>
        <div className={styles.timeline} ref={timelineRef} role="list" aria-label="Impact timeline">
          {timelineItems.map((item, i) => (
            <div key={i} className={`aura-card ${styles.timelineCard}`} role="listitem">
              <div className={styles.cardImgWrap}>
                <Image loading="eager" src={item.image} alt={item.label} fill sizes="(max-width: 900px) 280px, 340px" style={{ objectFit: 'cover' }} />
                <div className={styles.cardImgOverlay} />
                <span className={`aura-chip ${styles.cardYear}`}><Icon name={item.icon} size={13} />{item.tag}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{item.label}</h3>
                <p className={styles.cardCaption}>{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
