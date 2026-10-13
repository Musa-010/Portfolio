"use client";

import { useState, type ReactNode } from "react";
import styles from "./image-zoom.module.css";

export function ImageZoom({ children }: { children: ReactNode }) {
  const [enlarged, setEnlarged] = useState(false);
  return (
    <button
      type="button"
      className={styles.zoom}
      aria-label="Enlarge portrait"
      aria-pressed={enlarged}
      onClick={() => setEnlarged(value => !value)}
      onKeyDown={event => { if (event.key === "Escape") setEnlarged(false); }}
    >
      {children}
    </button>
  );
}
