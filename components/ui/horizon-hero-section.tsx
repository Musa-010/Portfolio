"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./horizon-hero-section.module.css";

gsap.registerPlugin(ScrollTrigger);

// Landscape and camera journey adapted from Scott Clayton's Horizon on 21st.dev.
export default function HorizonHeroSection() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = root.current!;
    const viewport = stage.current!;
    const surface = canvas.current!;
    let disposed = false;
    let started = false;
    let cleanup = () => {};

    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const THREE = await import("three");
      if (disposed) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: surface, antialias: true, alpha: true });
      } catch {
        section.dataset.fallback = "true";
        return; // Keep all three text panels available without WebGL.
      }
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x292b29, 0.0018);
      const camera = new THREE.PerspectiveCamera(65, 1, 0.1, 2000);
      const mountains: InstanceType<typeof THREE.Mesh>[] = [];
      [0x887c69, 0x6f716c, 0x50534c, 0x343632].forEach((color, layer) => {
        const points = [];
        for (let i = 0; i <= 100; i++) {
          points.push(new THREE.Vector2((i / 100 - 0.5) * 2400,
            -85 + Math.sin(i * 0.21 + layer) * 32 + Math.sin(i * 0.53 + layer * 2) * 14));
        }
        points.push(new THREE.Vector2(1200, -700), new THREE.Vector2(-1200, -700));
        const mesh = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(points)),
          new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
        mesh.position.z = -600 + layer * 150;
        scene.add(mesh);
        mountains.push(mesh);
      });
      const state = { progress: 0 };
      const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-horizon-panel]"));
      const progressBar = section.querySelector<HTMLElement>("[data-horizon-progress]");
      const render = () => {
        if (document.hidden) return;
        const p = state.progress;
        camera.position.set(Math.sin(p * Math.PI) * 18, 30 + p * 25, 300 - p * 700);
        camera.lookAt(0, 10, -900);
        renderer.render(scene, camera);
      };
      const resize = new ResizeObserver(() => {
        const { width, height } = viewport.getBoundingClientRect();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        render();
      });
      resize.observe(viewport);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ scrollTrigger: {
          trigger: section, start: "top top", end: "bottom bottom", scrub: 0.7,
          onUpdate: () => { section.dataset.progress = state.progress.toFixed(3); },
        }});
        timeline.to(state, { progress: 1, duration: 3, ease: "none", onUpdate: render }, 0);
        timeline.fromTo(progressBar, { scaleX: 0 }, { scaleX: 1, duration: 3, ease: "none" }, 0);
        panels.forEach((panel, i) => {
          if (i > 0) timeline.fromTo(panel, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.45 }, i - 0.15);
          if (i < 2) timeline.to(panel, { autoAlpha: 0, y: -48, duration: 0.4 }, i + 0.6);
        });
        return () => { state.progress = 0; render(); };
      });
      document.addEventListener("visibilitychange", render);
      render();
      section.dataset.ready = "true";
      cleanup = () => {
        media.revert();
        resize.disconnect();
        document.removeEventListener("visibilitychange", render);
        mountains.forEach(mesh => {
          mesh.geometry.dispose();
          (mesh.material as InstanceType<typeof THREE.MeshBasicMaterial>).dispose();
        });
        renderer.dispose();
      };
    }, { rootMargin: "300px" });
    observer.observe(section);
    return () => { disposed = true; observer.disconnect(); cleanup(); };
  }, []);

  return (
    <section ref={root} className={styles.journey} aria-label="From idea to everyday software" id="horizon">
      <div ref={stage} className={styles.stage}>
        <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
        <div className={styles.topline}><span>Musa Khan / A wider perspective</span><a href="#about">Skip ahead ↓</a></div>
        <div className={styles.panels}>
          <div data-horizon-panel className={styles.panel}><p>It starts with a possibility.</p><h2>Beyond<br />the obvious.</h2></div>
          <div data-horizon-panel className={styles.panel}><p>Mobile apps. Connected workflows.</p><h2>Ideas into<br />working software.</h2></div>
          <div data-horizon-panel className={styles.panel}><p>Built around the people who use it.</p><h2>For the<br />everyday.</h2></div>
        </div>
        <div className={styles.bottom}><span>Scroll to explore</span><div className={styles.track}><span data-horizon-progress /></div><span>From idea to everyday</span></div>
      </div>
    </section>
  );
}
