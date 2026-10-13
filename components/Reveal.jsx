"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Wraps children and fades/rises them in when scrolled into view.
 * `stagger` targets direct children instead of the wrapper.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  y = 16,
  duration = 0.6,
  delay = 0,
  stagger = 0,
  variant = "rise",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = stagger ? Array.from(el.children) : [el];
      const animations = targets.map((target, index) => gsap.from(target, {
        opacity: 0,
        y,
        duration,
        delay: delay + (index % 3) * stagger,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: target, start: "top 92%", once: true },
      }));
      if (variant === "project") {
        const artwork = el.querySelector("[data-project-art]");
        if (artwork) {
          animations.push(gsap.fromTo(artwork, { y: 18, scale: 0.94 }, {
            y: -18, scale: 1.04, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
          }));
        }
      }
      // Keyboard navigation must never land on an invisible link during its entrance.
      const revealFocus = () => animations.forEach(animation => {
        if (!animation.scrollTrigger?.vars.scrub) animation.progress(1);
      });
      el.addEventListener("focusin", revealFocus);
      if (el.contains(document.activeElement)) revealFocus();
      return () => el.removeEventListener("focusin", revealFocus);
    }, el);
    return () => media.revert();
  }, [y, duration, delay, stagger, variant]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
