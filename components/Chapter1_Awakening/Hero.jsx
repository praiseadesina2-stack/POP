'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { WHATSAPP_LINK } from '../../lib/data';
import styles from './Hero.module.css';

const SCRIPTURE = '"This is the generation of them that seek him, That seek thy face, O Jacob. Selah."';
const SCRIPTURE_REF = 'Psalm 24:6';

// Real Place of Pentecost video — standard embeddable YouTube video
const YT_VIDEO_ID = '7pgBrNcvlgc'; // "Min Olojo Mofiyin Live at the New wine 2026"

// Ken Burns slideshow — visible while video loads, or on mobile
const BG_IMAGES = [
  { src: '/all.jpg', pos: 'center top' },
  { src: '/salvation.jpg', pos: 'center center' },
  { src: '/607273933_17998334042852346_8240175330017151757_n.jpg', pos: 'center center' },
  { src: '/gifts.jpg', pos: 'center center' },
];

const SLIDE_DURATION = 5000;

export default function Hero() {
  const heroRef = useRef(null);
  const audioRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  // Attempt autoplay immediately on load; user can click to stop anytime
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const userStoppedRef = useRef(false);
  const [particles, setParticles] = useState([]);
  const [videoReady, setVideoReady] = useState(false);
  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let unlocked = false;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryPlay, true);
      window.removeEventListener('click', tryPlay, true);
      window.removeEventListener('touchstart', tryPlay, true);
      window.removeEventListener('keydown', tryPlay, true);
    };

    const tryPlay = (e) => {
      if (e?.target?.closest?.('[data-audio-toggle]')) return;
      if (unlocked || userStoppedRef.current || !audioRef.current) return;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            unlocked = true;
            setIsAudioPlaying(true);
            removeUnlockListeners();
          })
          .catch(() => {
            // Browser blocked autoplay before first gesture — keep listeners active
          });
      }
    };

    // Try immediately on mount and again once audio data is buffered
    tryPlay();
    audio.addEventListener('canplay', tryPlay, { once: true });

    // Start immediately on the very first user gesture anywhere if browser blocked initial autoplay
    window.addEventListener('pointerdown', tryPlay, { capture: true, passive: true });
    window.addEventListener('click', tryPlay, { capture: true, passive: true });
    window.addEventListener('touchstart', tryPlay, { capture: true, passive: true });
    window.addEventListener('keydown', tryPlay, { capture: true, passive: true });

    return () => {
      audio.removeEventListener('canplay', tryPlay);
      removeUnlockListeners();
    };
  }, []);

  const toggleAudio = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userStoppedRef.current = true;
      audio.pause();
      setIsAudioPlaying(false);
    } else {
      userStoppedRef.current = false;
      audio.play()
        .then(() => setIsAudioPlaying(true))
        .catch(() => setIsAudioPlaying(false));
    }
  };

  useEffect(() => {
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
        } catch { }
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
            } catch { }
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
        src="/chant.mp3"
        autoPlay
        loop
        preload="auto"
        onPlay={() => setIsAudioPlaying(true)}
        onPause={() => setIsAudioPlaying(false)}
      />

      {/* Audio Toggle Button */}
      <button
        type="button"
        data-audio-toggle="true"
        className={`${styles.audioToggle} ${isAudioPlaying ? styles.audioPlaying : ''}`}
        onClick={toggleAudio}
        aria-label={isAudioPlaying ? 'Stop spiritual sound' : 'Play spiritual sound'}
      >
        <div className={styles.audioBars}>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </div>
        <span className={styles.audioText}>
          {isAudioPlaying ? 'Sound of Revival ON · Stop' : 'Play Sound of Revival'}
        </span>
      </button>

      {/* Content — dramatic centered layout matching webpop.vercel.app */}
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
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </a>
          <a href="#dna" className={styles.learnMore}>
            Discover our story <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

    </section>
  );
}
