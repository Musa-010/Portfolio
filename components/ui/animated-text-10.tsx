"use client";

// Adapted from ShadcnSpace's Text Scanner: https://21st.dev/@shadcnspace/components/animated-text-10
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./animated-text-10.module.css";

export interface TextScannerProps {
  text?: string;
  className?: string;
  inkColor?: string;
  accentColor?: string;
  duration?: number;
}

export function TextScanner({
  text = "SCANNER",
  className,
  inkColor = "var(--ink)",
  accentColor = "var(--accent)",
  duration = 2.6,
}: TextScannerProps) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  // Keep server markup and the first client render identical.
  useEffect(() => setMounted(true), []);
  const baseClass = [styles.scanner, className].filter(Boolean).join(" ");
  if (!mounted || reducedMotion) {
    return <span className={baseClass} style={{ color: inkColor }}>{text}</span>;
  }
  const transition = {
    duration,
    ease: "easeInOut" as const,
    repeat: Infinity,
    repeatType: "reverse" as const,
  };
  return (
    <motion.span
      className={baseClass}
      style={{
        backgroundImage: `linear-gradient(90deg, color-mix(in srgb, ${inkColor} 65%, transparent) 0 40%, ${inkColor} 50%, color-mix(in srgb, ${inkColor} 65%, transparent) 60% 100%)`,
        backgroundSize: "240% 100%",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
      animate={{ backgroundPosition: ["100% 0", "0% 0"] }}
      transition={transition}
    >
      {text}
      <motion.span
        aria-hidden="true"
        className={styles.beam}
        style={{ background: accentColor }}
        animate={{ left: ["0%", "100%"], x: ["0%", "-100%"] }}
        transition={transition}
      />
    </motion.span>
  );
}

export default TextScanner;
