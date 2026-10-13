"use client";

import { useEffect, useRef, useState } from "react";
import { Smartphone, Sun, MoonStar } from "lucide-react";
import styles from "./ThemeSelect.module.css";

type Theme = "light" | "dark" | "system";
const valid = (value: string | null): Theme => value === "light" || value === "dark" ? value : "system";
const options = [
  { value: "system", label: "System", Icon: Smartphone },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: MoonStar },
] as const;
const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme === "system"
    ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
};

export default function ThemeSelect() {
  const [theme, setTheme] = useState<Theme>("system");
  const selected = useRef<Theme>("system");
  useEffect(() => {
    try { selected.current = valid(localStorage.getItem("portfolio-theme")); } catch {}
    const update = () => { apply(selected.current); setTheme(selected.current); };
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = (event: StorageEvent) => {
      if (event.key === "portfolio-theme" || event.key === null) {
        selected.current = valid(event.newValue);
        update();
      }
    };
    media.addEventListener("change", update);
    window.addEventListener("storage", sync);
    update();
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const choose = (value: Theme) => {
    selected.current = value;
    setTheme(value);
    apply(value);
    try { localStorage.setItem("portfolio-theme", value); } catch {}
  };
  return (
    <div data-theme-select data-selected={theme} role="group" aria-label="Color theme" className={styles.switcher}>
      <span aria-hidden="true" data-theme-indicator className={styles.indicator} />
      {options.map(({ value, label, Icon }) => (
        <button key={value} type="button" aria-label={label} title={`${label} theme`}
          aria-pressed={theme === value} className={styles.option} onClick={() => choose(value)}>
          <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
