'use client';
import { useState } from 'react';
import Image from 'next/image';
import { videos, galleryImages, guestMinisters, YOUTUBE_CHANNEL_URL } from '../../lib/data';
import styles from './Media.module.css';

function VideoCard({ video, onClick }) {
  return (
    <button
      className={styles.videoCard}
      onClick={() => onClick(video)}
      aria-label={`Play: ${video.title}`}
      id={`video-card-${video.id}`}
    >
      <div className={styles.videoThumb}>
        <Image src={video.thumbnail} alt={video.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
        <div className={styles.videoOverlay} />
        <div className={styles.playBtn} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="white" width="28" height="28">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <div className={styles.videoMeta}>
        <p className={styles.videoTitle}>{video.title}</p>
        <span className={styles.videoChannel}>The Place of Pentecost</span>
      </div>
    </button>
  );
}

function GuestMinisterCard({ minister }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`${styles.ministerCard} ${hovered ? styles.hovered : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="article"
      aria-label={`Guest minister: ${minister.name}`}
    >
      <div className={styles.ministerImg}>
        <Image src={minister.image} alt={minister.name} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
        <div className={styles.ministerOverlay} />
      </div>
      <div className={styles.ministerContent}>
        <div className={styles.ministerName}>{minister.name}</div>
        <div className={styles.ministerTitle}>{minister.title}</div>
        <p className={`${styles.ministerQuote} ${hovered ? styles.quoteVisible : ''}`}>
          "{minister.quote}"
        </p>
      </div>
    </div>
  );
}

export default function Media() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section id="media" className={`chapter ${styles.media}`} aria-label="Chapter 4: The Word and Worship">
      <div className="section-container">
        <p className="chapter-label">Chapter 04 — Media Hub</p>
        <h2 className={`text-display text-chapter ${styles.title}`}>
          The Word &amp; <span className="gradient-fire">Worship.</span>
        </h2>
        <div className="fire-divider" />

        {/* Video Grid */}
        <div className={styles.subSection}>
          <div className={styles.subHeader}>
            <h3 className={styles.subTitle}>Teachings &amp; Sessions</h3>
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className={styles.channelLink} id="youtube-channel-link">
              View Full Channel →
            </a>
          </div>
          <div className={styles.videoGrid} role="list">
            {videos.map((video, i) => (
              <div key={i} role="listitem">
                <VideoCard video={video} onClick={setActiveVideo} />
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
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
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

      {/* Video Lightbox */}
      {activeVideo && (
        <div
          className={styles.lightbox}
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Playing: ${activeVideo.title}`}
        >
          <button className={styles.lightboxClose} onClick={() => setActiveVideo(null)} aria-label="Close video">✕</button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
              title={activeVideo.title}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className={styles.youtubeFrame}
            />
          </div>
        </div>
      )}
    </section>
  );
}
