"use client";

import { useState, type ComponentProps } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import styles from "./random-letter-swap.module.css";

type Props = Omit<ComponentProps<"a">, "children"> & {
  label: string;
  staggerDuration?: number;
  transition?: Transition;
};

export function RandomLetterSwap({
  label, staggerDuration = 0.025,
  transition = { duration: 0.6, type: "spring", bounce: 0.15 },
  className = "", onPointerEnter, onPointerLeave, onFocus, onBlur, ...props
}: Props) {
  const letters = Array.from(label);
  const [order, setOrder] = useState(() => letters.map((_, i) => i));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();
  const active = (hovered || focused) && !reducedMotion;
  const shuffle = () => {
    // Randomize only after interaction so server and client markup match.
    const next = letters.map((_, i) => i);
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
  };
  return (
    <a {...props} aria-label={label} className={`${styles.link} ${className}`}
      onPointerEnter={event => { if (event.pointerType === "mouse") { shuffle(); setHovered(true); } onPointerEnter?.(event); }}
      onPointerLeave={event => { setHovered(false); onPointerLeave?.(event); }}
      onFocus={event => { shuffle(); setFocused(true); onFocus?.(event); }}
      onBlur={event => { setFocused(false); onBlur?.(event); }}>
      <span aria-hidden="true" className={styles.word}>
        {letters.map((letter, i) => (
          <span className={styles.clip} key={i}>
            <motion.span className={styles.letter} initial={false}
              animate={{ y: active ? "-100%" : "0%" }}
              transition={reducedMotion ? { duration: 0, delay: 0 } : { ...transition, delay: active ? order[i] * staggerDuration : 0 }}>
              {letter === " " ? "\u00a0" : letter}
              <span className={styles.copy}>{letter === " " ? "\u00a0" : letter}</span>
            </motion.span>
          </span>
        ))}
      </span>
    </a>
  );
}
