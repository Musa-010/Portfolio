"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import styles from "./motion-scroll-word-reveal.module.css";

const REST_OPACITY = 0.3;
export function getWordOpacity(progress: number, { start, end }: { start: number; end: number }, rest = REST_OPACITY) {
  if (progress <= start) return rest;
  if (progress >= end) return 1;
  return rest + (1 - rest) * ((progress - start) / (end - start));
}

function Word({ text, index, count, progress, enabled }: {
  text: string; index: number; count: number; progress: MotionValue<number>; enabled: boolean;
}) {
  const start = count <= 1 ? 0 : (index / (count - 1)) * 0.8;
  const opacity = useTransform(progress, value => getWordOpacity(value, { start, end: Math.min(1, start + 0.2) }));
  return <motion.span className={styles.word} style={{ opacity: enabled ? opacity : 1 }}>{text}</motion.span>;
}

function mapText(node: ReactNode, visit: (text: string) => ReactNode): ReactNode {
  return Children.map(node, child => {
    if (typeof child === "string" || typeof child === "number") return visit(String(child));
    if (isValidElement<{ children?: ReactNode }>(child)) {
      return cloneElement(child, {}, mapText(child.props.children, visit));
    }
    return child;
  });
}

export function ScrollWordReveal({ text, children, as: Tag = "h2", className, id }: {
  text?: string; children?: ReactNode; as?: "h2" | "p"; className?: string; id?: string;
}) {
  const target = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const { scrollYProgress } = useScroll({ target, offset: ["start 90%", "start 50%"] });
  const content = text ?? children;
  let count = 0;
  mapText(content, value => { count += (value.match(/\S+/g) ?? []).length; return value; });
  let index = 0;
  const words = mapText(content, value => value.split(/(\s+)/).map((part, key) => {
    if (!part.trim()) return part;
    return <Word key={key} text={part} index={index++} count={count} progress={scrollYProgress} enabled={mounted && !reduced} />;
  }));
  return (
    <Tag ref={target} id={id} className={className} aria-label={Tag === "h2" ? text : undefined} data-word-reveal>
      <span aria-hidden={Tag === "h2" && text ? true : undefined}>{words}</span>
    </Tag>
  );
}
export default ScrollWordReveal;
