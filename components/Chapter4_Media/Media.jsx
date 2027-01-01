'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Play, CalendarDays, MapPin, Mic, X, ExternalLink, BookOpen } from 'lucide-react';
import { featuredVideo, teachings, galleryImages, guestMinisters, YOUTUBE_CHANNEL_URL } from '../../lib/data';
import styles from './Media.module.css';

function TeachingCard({ item, onOpen, index }) {
  return (
    <button
      className={`aura-card ${styles.teachingCard}`}
      onClick={() => onOpen({ type: 'poster', item })}
      aria-label={`View flyer: ${item.title} ${item.subtitle} with ${item.minister}`}
      style={{ '--i': index }}
    >
      <div className={styles.poster}>
        <Image loading="eager" src={item.image} alt={`${item.title} — ${item.minister}`} fill sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 25vw" style={{ objectFit: 'cover', objectPosition: 'center top' }} />
        <div className={styles.posterShade} />
      </div>
      <div className={styles.teachingMeta}>
        <p className={styles.teachingTitle}>{item.title}</p>
        <p className={styles.teachingSub}>{item.subtitle}</p>
        <div className={styles.teachingRow}>
          <span><Mic size={13} aria-hidden="true" /> {item.minister}</span>
        </div>
        <div className={styles.teachingRow}>
          <span><CalendarDays size={13} aria-hidden="true" /> {item.date}</span>
          <span><MapPin size={13} aria-hidden="true" /> {item.venue}</span>
        </div>
      </div>
    </button>
  );
}

function GuestMinisterCard({ minister }) {
  return (
    <article className={`aura-card ${styles.ministerCard}`} aria-label={`Guest minister: ${minister.name}`}>
      <div className={styles.ministerImg}>
        <Image loading="eager" src={minister.image} alt={minister.name} fill sizes="(max-width: 768px) 100vw, 25vw" style={{ objectFit: 'cover', objectPosition: minister.pos }} />
        <div className={styles.ministerOverlay} />
      </div>
      <div className={styles.ministerContent}>
        <span className="aura-chip"><Mic size={12} aria-hidden="true" /> Ministered</span>
        <div className={styles.ministerName}>{minister.name}</div>
        <div className={styles.ministerTitle}>{minister.title}</div>
        <p className={styles.ministerSession}>
          <BookOpen size={14} aria-hidden="true" /> {minister.session}
        </p>
      </div>
    </article>
  );
}

export default function Media() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section id="media" className={`chapter ${styles.media}`} aria-label="Chapter 4: The Word and Worship">
      <div className="section-container">
        <p className="chapter-label">Chapter 04 — Media Hub</p>
        <h2 className={`text-display text-chapter ${styles.title}`}>
          The Word &amp; <span className="gradient-fire">Worship.</span>
        </h2>
        <div className="fire-divider" />

        {/* Featured worship recording */}
        <div className={styles.subSection}>
          <div className={styles.subHeader}>
            <h3 className={styles.subTitle}>Worship</h3>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={styles.channelLink} id="youtube-channel-link">
              View Full Channel <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
          <button
            className={`aura-card ${styles.featured}`}
            onClick={() => setActive({ type: 'video', item: featuredVideo })}
            aria-label={`Play: ${featuredVideo.title}`}
            id="featured-video"
          >
            <div className={styles.featuredThumb}>
              <Image loading="eager" src={featuredVideo.thumbnail} alt={featuredVideo.title} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: 'cover' }} />
              <div className={styles.videoOverlay} />
              <span className={styles.playBtn} aria-hidden="true"><Play size={26} fill="currentColor" /></span>
            </div>
            <div className={styles.featuredMeta}>
              <span className="aura-chip"><Play size={12} aria-hidden="true" /> Live Recording</span>
              <p className={styles.featuredTitle}>{featuredVideo.title}</p>
              <p className={styles.featuredText}>The sound of a generation that seeks His face — worship from The Place of Pentecost.</p>
            </div>
          </button>
        </div>

        {/* Teaching meetings */}
        <div className={styles.subSection}>
          <div className={styles.subHeader}>
            <h3 className={styles.subTitle}>Teachings &amp; Sessions</h3>
          </div>
          <div className={styles.teachingGrid} role="list">
            {teachings.map((t, i) => (
              <div key={t.image} role="listitem">
                <TeachingCard item={t} onOpen={setActive} index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className={styles.subSection}>
          <h3 className={styles.subTitle}>The Gallery</h3>
          <div className={styles.masonry} role="list" aria-label="Photo gallery">
            {galleryImages.map((img, i) => (
              <div key={i} className={styles.masonryItem} style={{ '--i': i }} role="listitem">
                <Image loading="eager" src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
                <div className={styles.masonryOverlay} />
                <p className={styles.masonryCaption}>{img.alt}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Guest Ministers */}
        <div className={styles.subSection}>
          <h3 className={styles.subTitle}>Guest Ministers</h3>
          <div className={styles.ministersGrid} role="list">
            {guestMinisters.map((m) => (
              <div key={m.id} role="listitem">
                <GuestMinisterCard minister={m} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className={styles.lightbox}
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.item.title}
        >
          <button className={styles.lightboxClose} onClick={() => setActive(null)} aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
          {active.type === 'video' ? (
            <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <iframe
                src={`https://www.youtube.com/embed/${active.item.id}?autoplay=1&rel=0`}
                title={active.item.title}
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className={styles.youtubeFrame}
              />
            </div>
          ) : (
            <div className={styles.posterLightbox} onClick={(e) => e.stopPropagation()}>
              <Image loading="eager" src={active.item.image} alt={`${active.item.title} — ${active.item.minister}`} width={1024} height={1280} sizes="(max-width: 700px) 92vw, 560px" className={styles.posterFull} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
