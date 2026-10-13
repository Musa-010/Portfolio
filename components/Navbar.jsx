"use client";
import { useEffect, useRef, useState } from "react";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";
import { FlowButton } from "@/components/ui/flow-button";
import ThemeSelect from "./ThemeSelect";
import { SITE } from "@/lib/site";
import styles from "./Navbar.module.css";
const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Background" },
  { href: "#contact", label: "Contact" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const nav = useRef(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const links = Array.from(nav.current.querySelectorAll("a"));
    links[0]?.focus();
    const keydown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = [...links, ...nav.current.parentElement.querySelectorAll("[data-theme-select] button"), button.current];
        const index = focusable.indexOf(document.activeElement);
        event.preventDefault();
        focusable[
          (index + (event.shiftKey ? -1 : 1) + focusable.length) %
            focusable.length
        ]?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 1101px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", resize);
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keydown);
      media.removeEventListener("change", resize);
    };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={styles.nav}>
      <a
        href="#top"
        className={styles.logo}
        onClick={close}
        aria-label="Musa Khan home"
      >
        musa khan<span className={styles.logoDot}>.</span>
      </a>
      <nav
        ref={nav}
        id="site-navigation"
        aria-label="Main navigation"
        className={`${styles.links} ${open ? styles.linksOpen : ""}`}
      >
        {LINKS.map((link) => (
          <RandomLetterSwap
            label={link.label}
            staggerDuration={0.025}
            transition={{ duration: 0.6, type: "spring", bounce: 0.15 }}
            key={link.href}
            href={link.href}
            onClick={close}
            className={styles.link}
          />
        ))}
        <FlowButton href={SITE.resume} download onClick={close} className={styles.resume} text="Résumé" />
      </nav>
      <ThemeSelect />
      <button
        ref={button}
        className={styles.burger}
        aria-expanded={open}
        aria-controls="site-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true">{open ? "×" : "="}</span>
      </button>
    </header>
  );
}
