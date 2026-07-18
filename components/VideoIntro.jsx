"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./VideoIntro.module.css";

/* lazy chunk: three.js never blocks first paint */
const CinematicLayer = dynamic(() => import("./CinematicLayer"), {
  ssr: false,
});

gsap.registerPlugin(ScrollTrigger);

const VIDEO_SRC = "/video/hero-1080.mp4";
const VIDEO_AMBIENT_SRC = "/video/hero-720.mp4";
const POSTER_SRC = "/video/poster.jpg";

/* ---------- glass icon buttons ---------- */

function PlayPauseIcon({ playing }) {
  return playing ? (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.52.86l10.2-6.5a1 1 0 0 0 0-1.72L9.52 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

function SoundIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5.5 6.5 9H3.8a.8.8 0 0 0-.8.8v4.4a.8.8 0 0 0 .8.8h2.7L11 18.5V5.5Z" fill="currentColor" stroke="none" />
      {muted ? (
        <>
          <line x1="15" y1="9.5" x2="20.5" y2="15" />
          <line x1="20.5" y1="9.5" x2="15" y2="15" />
        </>
      ) : (
        <>
          <path d="M15 9.2a4 4 0 0 1 0 5.6" />
          <path d="M17.6 6.8a7.4 7.4 0 0 1 0 10.4" />
        </>
      )}
    </svg>
  );
}

/* ---------- component ---------- */

export default function VideoIntro() {
  const heroRef = useRef(null);
  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const taglineRef = useRef(null);
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const roleRef = useRef(null);
  const availRef = useRef(null);
  const controlsRef = useRef(null);
  const hintRef = useRef(null);
  const scrollRef = useRef(null);
  const veilRef = useRef(null);
  const contentRef = useRef(null);
  const barTopRef = useRef(null);
  const barBottomRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showHint, setShowHint] = useState(true);
  const [enableFx, setEnableFx] = useState(false);

  /* mount the Three.js layer only on devices that can afford it */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    const lowEnd =
      (navigator.hardwareConcurrency || 8) < 4 ||
      (navigator.deviceMemory || 8) < 4 ||
      !window.WebGLRenderingContext;
    const saveData = navigator.connection?.saveData === true;
    setEnableFx(!reduced && !lowEnd && !saveData);
  }, []);

  /* user's explicit intent — an offscreen auto-pause must not override it */
  const userPausedRef = useRef(false);

  /* keep the blurred ambient layer in lockstep with the foreground video */
  const syncVideos = useCallback((action) => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;
    if (action === "play") {
      bg.currentTime = fg.currentTime;
      fg.play().catch(() => {});
      bg.play().catch(() => {});
    } else {
      fg.pause();
      bg.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      userPausedRef.current = prev; // pausing → remember it was the user
      syncVideos(prev ? "pause" : "play");
      return !prev;
    });
  }, [syncVideos]);

  const toggleMute = useCallback(() => {
    const fg = fgVideoRef.current;
    if (!fg) return;
    const next = !fg.muted;
    fg.muted = next;
    setIsMuted(next);
    setShowHint(false);
  }, []);

  /* ---------- entrance choreography ---------- */
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            veilRef.current,
            taglineRef.current,
            firstNameRef.current,
            lastNameRef.current,
            roleRef.current,
            availRef.current,
            controlsRef.current,
            hintRef.current,
            scrollRef.current,
          ],
          { clearProps: "all", opacity: 1, y: 0 }
        );
        gsap.set(veilRef.current, { opacity: 0 });
        gsap.set([barTopRef.current, barBottomRef.current], { scaleY: 0 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.2,
      });

      // slow cinematic fade from black + Ken Burns push-in on the video
      tl.to(veilRef.current, { opacity: 0, duration: 2.2, ease: "power2.inOut" })
        .fromTo(
          fgVideoRef.current,
          { scale: 1.16 },
          { scale: 1, duration: 5, ease: "power2.out" },
          0
        )
        // letterbox bars retract once the shot has settled
        .to(
          [barTopRef.current, barBottomRef.current],
          { scaleY: 0, duration: 1.6, ease: "power3.inOut" },
          1.4
        )
        .from(
          taglineRef.current,
          { opacity: 0, y: 24, letterSpacing: "1.2em", duration: 1.4 },
          1.5
        )
        .from(
          [firstNameRef.current, lastNameRef.current],
          {
            opacity: 0,
            y: 90,
            skewY: 3,
            duration: 1.6,
            stagger: 0.18,
            ease: "power4.out",
          },
          2.0
        )
        .from(roleRef.current, { opacity: 0, y: 30, duration: 1.2 }, 2.8)
        .from(availRef.current, { opacity: 0, y: 20, duration: 1 }, 3.2)
        .from(controlsRef.current, { opacity: 0, y: 16, duration: 1 }, 3.5)
        .from(hintRef.current, { opacity: 0, scale: 0.9, duration: 0.9 }, 3.8)
        .from(scrollRef.current, { opacity: 0, y: -12, duration: 1 }, 4.0);

      /* scroll-scrubbed exit: as the next section arrives, the content
         drifts up and fades while the video pushes in and dims */
      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        gsap.to(contentRef.current, {
          y: -110,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: aboutEl,
            start: "top bottom",
            end: "top 35%",
            scrub: true,
          },
        });
        gsap.fromTo(
          fgVideoRef.current,
          { scale: 1 },
          {
            scale: 1.1,
            filter: "brightness(0.55)",
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: aboutEl,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  /* auto-hide the sound hint after a few seconds */
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  /* ---------- pause when scrolled past the hero, resume when back ----------
     The hero is position: sticky, so it never leaves the viewport —
     sections slide over it. Track scroll depth instead of intersection. */
  useEffect(() => {
    let ticking = false;
    let coveredPrev = null;

    const evaluate = () => {
      ticking = false;
      const hero = heroRef.current;
      if (!hero) return;
      // hero is covered once we've scrolled past ~65% of its height
      const covered = window.scrollY > hero.offsetHeight * 0.65;
      if (covered === coveredPrev) return;
      coveredPrev = covered;

      if (covered) {
        syncVideos("pause");
        setIsPlaying(false);
      } else if (!userPausedRef.current) {
        syncVideos("play");
        setIsPlaying(true);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(evaluate);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    evaluate();
    return () => window.removeEventListener("scroll", onScroll);
  }, [syncVideos]);

  useEffect(() => {
    if (showHint || !hintRef.current) return;
    gsap.to(hintRef.current, {
      opacity: 0,
      y: 8,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        if (hintRef.current) hintRef.current.style.visibility = "hidden";
      },
    });
  }, [showHint]);

  const scrollToNext = useCallback(() => {
    const next = document.getElementById("about");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Introduction">
      {/* blurred ambient duplicate — fills edges, glows behind everything.
          720p muted variant: it's blurred 48px, resolution is invisible */}
      <video
        ref={bgVideoRef}
        className={styles.videoAmbient}
        src={VIDEO_AMBIENT_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* foreground talking-head video */}
      <video
        ref={fgVideoRef}
        className={styles.videoMain}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* cinematic dark gradients for readability + mood */}
      <div className={styles.gradientVignette} aria-hidden="true" />
      <div className={styles.gradientBottom} aria-hidden="true" />
      <div className={styles.warmLight} aria-hidden="true" />
      <div className={styles.blueGlow} aria-hidden="true" />

      {/* floating Three.js bokeh — capable devices only */}
      {enableFx && <CinematicLayer />}

      {/* film grain */}
      <div className={styles.grain} aria-hidden="true" />

      {/* cinematic letterbox bars — retract after the opening shot */}
      <div ref={barTopRef} className={`${styles.bar} ${styles.barTop}`} aria-hidden="true" />
      <div ref={barBottomRef} className={`${styles.bar} ${styles.barBottom}`} aria-hidden="true" />

      {/* ---------- landing content ---------- */}
      <div ref={contentRef} className={styles.content}>
        <p ref={taglineRef} className={styles.tagline}>
          Flutter Developer · Automation Engineer
        </p>

        <h1 className={styles.name}>
          <span ref={firstNameRef} className={styles.nameLine}>
            Musa
          </span>
          <span ref={lastNameRef} className={`${styles.nameLine} ${styles.nameLineAccent}`}>
            Khan
          </span>
        </h1>

        <p ref={roleRef} className={styles.role}>
          I build cross-platform mobile apps and AI-powered automation
          workflows —<br />
          turning complex problems into products that save hundreds of hours.
        </p>

        <a ref={availRef} href="#contact" className={styles.availability}>
          <span className={styles.availabilityDot} />
          Available for freelance &amp; full-time
        </a>
      </div>

      {/* ---------- controls ---------- */}
      <div ref={controlsRef} className={styles.controls}>
        <button
          type="button"
          className={styles.glassButton}
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          <PlayPauseIcon playing={isPlaying} />
        </button>
        <button
          type="button"
          className={styles.glassButton}
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          <SoundIcon muted={isMuted} />
        </button>
      </div>

      {/* "tap for sound" badge */}
      {isMuted && (
        <button
          ref={hintRef}
          type="button"
          className={styles.soundHint}
          onClick={toggleMute}
          style={{ visibility: showHint ? "visible" : undefined }}
        >
          <span className={styles.soundHintDot} />
          Tap for sound
        </button>
      )}

      {/* scroll indicator */}
      <button
        ref={scrollRef}
        type="button"
        className={styles.scrollIndicator}
        onClick={scrollToNext}
        aria-label="Scroll to next section"
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollTrack}>
          <span className={styles.scrollPulse} />
        </span>
      </button>

      {/* fade-from-black veil */}
      <div ref={veilRef} className={styles.veil} aria-hidden="true" />
    </section>
  );
}
