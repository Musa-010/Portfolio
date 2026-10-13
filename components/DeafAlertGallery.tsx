"use client";

import { GlowCard } from "./ui/spotlight-card";
import { Carousel360 } from "./ui/image-fan-carousel";

import screen0 from "../public/projects/deafalert/monitoring-active.jpeg";
import screen1 from "../public/projects/deafalert/sound-alert.jpeg";
import screen2 from "../public/projects/deafalert/monitoring-ready.jpeg";
import screen3 from "../public/projects/deafalert/welcome.jpeg";
import screen4 from "../public/projects/deafalert/sound-detection.jpeg";
import screen5 from "../public/projects/deafalert/instant-alerts.jpeg";
import screen6 from "../public/projects/deafalert/smart-recognition.jpeg";
import screen7 from "../public/projects/deafalert/stay-connected.jpeg";
import screen8 from "../public/projects/deafalert/login.jpeg";
import screen9 from "../public/projects/deafalert/signup.jpeg";
import screen10 from "../public/projects/deafalert/reset-password.jpeg";
import screen11 from "../public/projects/deafalert/splash.jpeg";

const screens = [
  ["welcome", screen3, "Welcome"],
  ["splash", screen11, "App launch"],
  ["monitoring-active", screen0, "Live sound monitoring"],
  ["sound-alert", screen1, "Sound detection alert"],
  ["monitoring-ready", screen2, "Monitoring dashboard"],
  ["sound-detection", screen4, "Sound detection"],
  ["instant-alerts", screen5, "Instant alerts"],
  ["smart-recognition", screen6, "Smart recognition"],
  ["stay-connected", screen7, "Stay connected"],
  ["login", screen8, "Login"],
  ["signup", screen9, "Create an account"],
  ["reset-password", screen10, "Reset password"],
] as const;

export default function DeafAlertGallery({ className }: { className?: string }) {
  return (
    <GlowCard className={className} glowColor="orange"
      role="region" aria-label="DeafAlert AI screenshots"
      style={{ padding: "20px 12px", minWidth: 0, color: "var(--ink)", backgroundColor: "var(--secondary)" }}>
      <Carousel360 images={screens.map(([name, image, title]) => ({ src: `/projects/deafalert/${name}.jpeg`, blurDataURL: image.blurDataURL, previewSrc: name === "monitoring-active" ? "/projects/deafalert/monitoring-active-preview.webp" : undefined, title }))} />
    </GlowCard>
  );
}
