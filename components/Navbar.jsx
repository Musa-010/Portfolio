"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import styles from "./Navbar.module.css";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body scroll while the mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`${styles.nav} ${scrolled ? styles.navScrolled : ""} ${
        open ? styles.navOpen : ""
      }`}
    >
      <a href="#top" className={styles.logo} onClick={close}>
        MK<span className={styles.logoDot}>.</span>
      </a>

      <nav className={`${styles.links} ${open ? styles.linksOpen : ""}`}>
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.link}
            onClick={close}
          >
            {link.label}
          </a>
        ))}
        <a
          href={SITE.resume}
          download
          className={styles.resume}
          onClick={close}
        >
          Résumé
        </a>
        <a
          href="mailto:musaktanoli@gmail.com"
          className={styles.cta}
          onClick={close}
        >
          Hire Me
        </a>
      </nav>

      <button
        type="button"
        className={styles.burger}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span className={styles.burgerLine} />
        <span className={styles.burgerLine} />
      </button>
    </header>
  );
}
