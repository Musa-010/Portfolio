"use client";

import type { ComponentProps, CSSProperties } from "react";
import styles from "./spotlight-card.module.css";

type GlowCardProps = ComponentProps<"div"> & {
  glowColor?: "blue" | "purple" | "green" | "red" | "orange";
};
const colors = { blue: "105 158 225", purple: "171 135 219", green: "112 171 131", red: "217 128 123", orange: "198 160 105" };

export function GlowCard({ children, className = "", glowColor = "orange", style, onPointerMove, ...props }: GlowCardProps) {
  return (
    <div {...props} data-glow-card className={`${styles.card} ${className}`}
      style={{ "--glow-color": colors[glowColor], ...style } as CSSProperties}
      onPointerMove={event => {
        if (event.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
          event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        }
        onPointerMove?.(event);
      }}>
      <span aria-hidden="true" className={styles.spotlight} />
      {children}
    </div>
  );
}
