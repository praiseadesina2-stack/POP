'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { WHATSAPP_LINK } from '../../lib/data';
import styles from './Hero.module.css';

const SCRIPTURE = '"This is the generation of them that seek him, That seek thy face, O Jacob. Selah."';
const SCRIPTURE_REF = '— Psalm 24:6 🤍';

// Real Place of Pentecost video — standard embeddable YouTube video
const YT_VIDEO_ID = '7pgBrNcvlgc'; // "Min Olojo Mofiyin Live at the New wine 2026"

// Ken Burns slideshow — visible while video loads, or on mobile
const BG_IMAGES = [
  { src: '/all.jpg', pos: 'center top' },
  { src: '/salvation.jpg', pos: 'center center' },
  { src: '/praise.jpg', pos: 'center center' },
  { src: '/608730316_17998334033852346_8676876878279396284_n.jpg', pos: 'center center' },
];

const SLIDE_DURATION = 5000;

export default function Hero() {
  const heroRef = useRef(null);
  const audioRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  // Default to true for autoplay
  const [isAudioPlaying, setIsAudioPlaying] = useState(true);
  const [particles, setParticles] = useState([]);
  const [videoReady, setVideoReady] = useState(false);
  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.currentTime = 1730;
        audioRef.current.play().catch(e => {
          console.log("Autoplay blocked by browser. Awaiting interaction...");
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    // Global interaction listener to bypass browser autoplay blocks
    const handleFirstInteraction = () => {
      if (isAudioPlaying && audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
    };
    
    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });
    
    setLoaded(true);

    // Generate truly random fire particles
    const arr = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // random position 0-100vw
      size: Math.random() * 3 + 2, // 2px to 5px
      duration: Math.random() * 3 + 2.5, // 2.5s to 5.5s
      delay: Math.random() * 5, // 0s to 5s delay
    }));
    setParticles(arr);

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onMouse = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', onMouse);

    // Cycle Ken Burns slides while video loads (or when video is unavailable)
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BG_IMAGES.length);
    }, SLIDE_DURATION);

    // Only fade in YouTube video once it is genuinely playing; fall back to images on offline/error
    let cancelled = false;

    const destroyPlayer = () => {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {}
        ytPlayerRef.current = null;
      }
      if (ytContainerRef.current) {
        ytContainerRef.current.innerHTML = '';
      }
    };

    const initYouTube = () => {
      if (cancelled || !navigator.onLine || !ytContainerRef.current) return;
      if (!window.YT || !window.YT.Player) return;
      destroyPlayer();

      const mountEl = document.createElement('div');
      mountEl.className = styles.ytFrame;
      ytContainerRef.current.appendChild(mountEl);

      ytPlayerRef.current = new window.YT.Player(mountEl, {
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          iv_load_policy: 3,
          cc_load_policy: 0,
          start: 26,
          loop: 1,
          playlist: YT_VIDEO_ID,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            try {
              e.target.mute();
              e.target.playVideo();
            } catch {}
          },
          onStateChange: (e) => {
            if (cancelled) return;
            // 1 === YT.PlayerState.PLAYING, 0 === ENDED
            if (e.data === 1) {
              setVideoReady(true);
            } else if (e.data === 0) {
              try {
                e.target.seekTo(26, true);
                e.target.playVideo();
              } catch {
                setVideoReady(false);
              }
            } else if (e.data === -1 || e.data === 5) {
              setVideoReady(false);
            }
          },
          onError: () => {
            setVideoReady(false);
          },
        },
      });
    };

    const loadYouTubeApi = () => {
      if (!navigator.onLine) {
        setVideoReady(false);
        return;
      }
      if (window.YT && window.YT.Player) {
        initYouTube();
        return;
      }

      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        initYouTube();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
          setVideoReady(false);
        };
        document.head.appendChild(tag);
      }
    };

    const handleOffline = () => {
      setVideoReady(false);
    };

    const handleOnline = () => {
      loadYouTubeApi();
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    const videoTimer = setTimeout(loadYouTubeApi, 1500);

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      clearInterval(interval);
      clearTimeout(videoTimer);
      destroyPlayer();
    };
  }, []);

  const parallaxStyle = {
    transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px) translateY(${scrollY * 0.3}px)`,
    opacity: Math.max(0, 1 - scrollY / 600),
    transition: 'transform 0.1s ease-out',
  };

  return (
    <section id="awakening" className={styles.hero} ref={heroRef} aria-label="The Awakening — Hero Section">

      {/* Layer 1: Ken Burns photo slideshow — always visible as poster */}
      <div className={styles.bgWrap} aria-hidden="true">
        {BG_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className={`${styles.slide} ${i === activeSlide ? styles.slideActive : ''}`}
          >
            <Image
              src={img.src}
              alt=""
              fill
              preload={i === 0}
              loading={i === 0 ? undefined : 'eager'}
              quality={85}
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: img.pos }}
            />
          </div>
        ))}

        {/* Layer 2: YouTube video — only fades in once playback is confirmed */}
        <div ref={ytContainerRef} className={`${styles.videoWrap} ${videoReady ? styles.videoVisible : ''}`} aria-hidden="true" />

        {/* Overlays — sit above both video layers */}
        <div className={styles.gradient1} />
        <div className={styles.gradient2} />
        <div className={styles.vignetteBottom} />
      </div>

      {/* Fire particles - truly randomized */}
      <div className={styles.particles} aria-hidden="true">
        {particles.map((p) => (
          <span 
            key={p.id} 
            className={styles.particle} 
            style={{ 
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`
            }} 
          />
        ))}
      </div>

      {/* Native HTML5 Audio Player */}
      <audio 
        ref={audioRef}
        src="/chant.mp3#t=1730" 
        loop 
        preload="auto"
      />

      {/* Audio Toggle Button */}
      <button 
        className={`${styles.audioToggle} ${isAudioPlaying ? styles.audioPlaying : ''}`}
        onClick={() => setIsAudioPlaying(!isAudioPlaying)}
        aria-label="Toggle spiritual sound"
      >
        <div className={styles.audioBars}>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </div>
        <span className={styles.audioText}>
          {isAudioPlaying ? 'Sound of Revival ON' : 'Play Sound of Revival'}
        </span>
      </button>

      {/* Content */}
      <div className={`${styles.content} ${loaded ? styles.visible : ''}`} style={parallaxStyle}>
        <h1 className={`${styles.headline} text-display`}>
          <span className={`${styles.word} gradient-fire`}>A Generation</span>
          <span className={styles.word}>Ablaze</span>
          <span className={`${styles.word} ${styles.wordFire}`}>for God.</span>
        </h1>

        <div className={styles.scripture}>
          <p className={styles.scriptureText}>{SCRIPTURE}</p>
          <p className={styles.scriptureRef}>{SCRIPTURE_REF}</p>
        </div>

        <div className={styles.actions}>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            id="hero-join-btn"
            aria-label="Join the Place of Pentecost WhatsApp community"
          >
            <span>Join the Movement</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#dna" className={styles.learnMore}>
            Discover our story ↓
          </a>
        </div>
      </div>

    </section>
  );
}
