"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import styles from "./AutomationFactory.module.css";

const Factory = dynamic(() => import("./ui/agentic-factory-3d"), {
  ssr: false,
  loading: () => <p className={styles.loading}>Preparing the workshop…</p>,
});
const STATIONS = [
  ["engine", "Script"],
  ["admin", "Video"],
  ["storefront", "Publish"],
  ["cabinet", "Orders"],
  ["cashdesk", "Payment"],
];

export default function AutomationFactory() {
  const section = useRef(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="automation"
      ref={section}
      className={styles.section}
      aria-labelledby="factory-title"
    >
      <div className={styles.heading}>
        <div>
          <p className={styles.label}>An interactive interlude</p>
          <h2 id="factory-title">
            Automation,
            <br />
            made visible.
          </h2>
        </div>
        <p className={styles.description}>
          Small steps, connected into one system. Explore this 3D workshop to
          see a sample journey from an order to a finished video and payment.
        </p>
      </div>
      <div className={styles.frame}>
        {load ? (
          <Factory
            height="100%"
            onReady={() => setReady(true)}
            onStation={setSelected}
          />
        ) : (
          <p className={styles.loading}>Interactive workshop</p>
        )}
      </div>
      <div className={styles.explore}>
        <span>Explore a station</span>
        <div className={styles.stations}>
          {STATIONS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              disabled={!ready}
              aria-pressed={selected === id}
              onClick={() => {
                if (window.__machine?.focusStation(id)) setSelected(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.credit}>
        An illustrative demo, adapted from{" "}
        <a
          href="https://21st.dev/@eugeneshilow/components/agentic-factory-3d"
          target="_blank"
          rel="noopener noreferrer"
        >
          Agentic Factory by Evgeny Shilov
        </a>
        .
      </p>
    </section>
  );
}
