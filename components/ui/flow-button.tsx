"use client";

import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import styles from "./flow-button.module.css";

type FlowButtonProps = ComponentProps<"a"> & {
  text: string;
  tone?: "light" | "dark";
};

export function FlowButton({ text, tone = "light", className = "", ...props }: FlowButtonProps) {
  return (
    <a {...props} className={`${styles.button} ${tone === "dark" ? styles.dark : ""} ${className}`}>
      <ArrowRight className={styles.left} aria-hidden="true" />
      <span className={styles.text}>{text}</span>
      <span className={styles.fill} aria-hidden="true" />
      <ArrowRight className={styles.right} aria-hidden="true" />
    </a>
  );
}
