"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextScanner } from "@/components/ui/animated-text-10";
import { FlowButton } from "@/components/ui/flow-button";
import styles from "./VideoIntro.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function VideoIntro() {
  const heroRef = useRef(null);
  const introRef = useRef(null);
  const filmRef = useRef(null);
  const videoRef = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = navigator.connection?.saveData;
    let inView = false;
    const update = () => {
      if (
        !inView ||
        document.hidden ||
        motion.matches ||
        saveData ||
        userPaused.current
      )
        video.pause();
      else video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      { desktop: "(min-width: 801px)", mobile: "(max-width: 800px)", reduce: "(prefers-reduced-motion: reduce)" },
      (context) => {
        if (context.conditions.reduce) return;
        const desktop = context.conditions.desktop;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: desktop ? heroRef.current : filmRef.current,
            start: desktop ? "top top" : "top 80%",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        timeline.fromTo(videoRef.current, { scale: 1 }, {
          scale: desktop ? 1.1 : 1.045,
          ease: "none",
        }, 0);
        if (desktop) {
          timeline.fromTo(introRef.current, { y: 0, opacity: 1 }, {
            y: -64, opacity: 0.45, ease: "none",
          }, 0);
          timeline.fromTo(filmRef.current, { y: 0 }, {
            y: -28, ease: "none",
          }, 0);
        }
      },
      heroRef,
    );
    return () => media.revert();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Introduction">
      <div ref={introRef} className={styles.intro}>
        <p className={styles.hello}>Independent developer, based in Pakistan</p>
        <h1 aria-label="Musa Khan. Software for the everyday.">
          <TextScanner text="Musa Khan" />
          <span className={styles.headline}>
            <TextScanner text={"Software for\nthe everyday."} />
          </span>
        </h1>
        <p className={styles.role}>
          Flutter Developer &amp; AI Automation Engineer
        </p>
        <p className={styles.description}>
          I build mobile apps people enjoy using and practical automations that
          give businesses their time back.
        </p>
        <div className={styles.actions}>
          <FlowButton href="#projects" text="View Projects" />
          <a className={styles.secondary} href="#contact">
            Contact Me
          </a>
        </div>
        <a className={styles.availability} href="#contact">
          <span /> Available for freelance &amp; full-time
        </a>
      </div>
      <figure ref={filmRef} className={styles.film}>
        <div className={styles.videoFrame}>
          <video
            ref={videoRef}
            poster="/video/poster.jpg"
            loop
            muted
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
            aria-label="Musa Khan video introduction"
          >
            <source
              src="/video/hero-720.mp4"
              media="(max-width: 768px)"
              type="video/mp4"
            />
            <source src="/video/hero-1080.mp4" type="video/mp4" />
          </video>
          <div className={styles.controls}>
            <button
              type="button"
              onClick={togglePlay}
              disabled={failed}
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              disabled={failed}
              onClick={() => {
                const next = !videoRef.current.muted;
                videoRef.current.muted = next;
                setMuted(next);
              }}
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? "Sound off" : "Sound on"}
            </button>
          </div>
          {failed && (
            <p className={styles.error}>
              Video unavailable. Please try again later.
            </p>
          )}
        </div>
        <figcaption>
          <span>A little introduction</span>
          <span>Apps. Automation. A human behind both.</span>
        </figcaption>
      </figure>
      <div className={styles.bottom}>
        <span>Thoughtfully built. Ready for the real world.</span>
        <a href="#about">
          Get to know me <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
