"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from "lucide-react";
import styles from "./image-fan-carousel.module.css";

export function Carousel360({ images }: { images: { src: string; previewSrc?: string; blurDataURL?: string; title: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const [reduced, setReduced] = useState(false);
  const [step, setStep] = useState(0);
  const [radius, setRadius] = useState(100);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const selected = ((step % images.length) + images.length) % images.length;
  const active = images[selected];
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const playing = !paused && !hovered && !focused && !hidden && !reduced && visible && !!loaded[active.src];
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(preference.matches);
    updateMotion(); preference.addEventListener("change", updateMotion);
    const observer = new ResizeObserver(([entry]) => setRadius(Math.min(210, entry.contentRect.width * .34)));
    if (ref.current) observer.observe(ref.current);
    const update = () => setHidden(document.hidden);
    update(); document.addEventListener("visibilitychange", update);
    return () => { preference.removeEventListener("change", updateMotion); observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep(value => value + 1), 3200);
    return () => clearInterval(timer);
  }, [playing, active.src]);
  const transition = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 60, damping: 16, mass: .7 };
  return (
    <div ref={ref} className={styles.carousel} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className={styles.header}><span>Inside DeafAlert AI</span><a href={active.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${active.title} screenshot full size`}><Maximize2 size={15} aria-hidden="true" /> Full size</a></div>
      <div className={styles.stage}>
        <a className={styles.featured} href={active.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${active.title} screenshot full size`}>
          <div key={active.src} className={styles.fade}>
            <Image src={active.previewSrc ?? active.src} unoptimized={!!active.previewSrc} loading="eager" placeholder={active.blurDataURL ? "blur" : "empty"} blurDataURL={active.blurDataURL}
              onLoad={() => setLoaded(previous => previous[active.src] ? previous : ({ ...previous, [active.src]: true }))} width={1440} height={3200} sizes="(max-width: 640px) 145px, 190px" alt={`DeafAlert AI: ${active.title}`} />
          </div>
        </a>
        <div className={styles.ring} style={{ perspective: radius * 3.8 }}>
          {images.map((item, index) => {
            const angle = (index - step) * 360 / images.length;
            return <motion.div className={styles.orbit} key={item.src} animate={{ rotateY: angle }} transition={transition}>
              <motion.button className={styles.thumb} type="button" aria-label={item.title} aria-pressed={selected === index}
                animate={{ rotateY: -angle, rotateX: 38, z: radius }} transition={transition}
                onClick={() => { setPaused(true); setStep(value => value + ((index - selected + images.length + images.length / 2) % images.length - images.length / 2)); }}>
                <Image src={item.src} alt="" width={1440} height={3200} sizes="60px" />
              </motion.button>
            </motion.div>;
          })}
        </div>
      </div>
      <div className={styles.caption} aria-live={playing ? "off" : "polite"} aria-atomic="true">{active.title}<span>{selected + 1} / {images.length}</span></div>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous screenshot" onClick={() => { setPaused(true); setStep(value => value - 1); }}><ArrowLeft size={18} aria-hidden="true" /></button>
        <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} disabled={!!reduced} onClick={() => setPaused(value => !value)}>{paused || reduced ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}</button>
        <button type="button" aria-label="Next screenshot" onClick={() => { setPaused(true); setStep(value => value + 1); }}><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
export default Carousel360;
