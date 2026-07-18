"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./CinematicLayer.module.css";

const PARTICLE_COUNT = 220;

/* Soft radial bokeh sprite drawn once on a small offscreen canvas —
   cheaper and softer than any texture asset. */
function createBokehTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(
    size / 2, size / 2, 0,
    size / 2, size / 2, size / 2
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.55)");
  gradient.addColorStop(0.6, "rgba(255,255,255,0.12)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/* Critically-damped spring — organic motion instead of a linear lerp */
class Spring {
  constructor(stiffness = 24, damping = 9) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.position = 0;
    this.velocity = 0;
    this.target = 0;
  }

  update(dt) {
    const force = -this.stiffness * (this.position - this.target);
    const dampingForce = -this.damping * this.velocity;
    this.velocity += (force + dampingForce) * dt;
    this.position += this.velocity * dt;
    return this.position;
  }
}

const vertexShader = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // dreamy sine-wave drift — amplitudes large enough to actually read
    pos.y += sin(uTime * aSpeed + aPhase) * 1.4;
    pos.x += cos(uTime * aSpeed * 0.7 + aPhase * 1.3) * 1.1;
    pos.z += sin(uTime * aSpeed * 0.5 + aPhase * 2.1) * 0.9;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // perspective size attenuation → depth-rich bokeh
    gl_PointSize = aScale * uPixelRatio * (52.0 / -mvPosition.z);

    // breathe: alpha slowly pulses per particle
    vAlpha = 0.5 + 0.35 * sin(uTime * aSpeed * 1.4 + aPhase);
    vColor = aColor;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    gl_FragColor = vec4(vColor, tex.a * vAlpha * uFade);
  }
`;

export default function CinematicLayer() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* scale workload to the device: fewer particles + lower DPR on mobile */
    const isSmallScreen = window.innerWidth < 768;
    const particleCount = isSmallScreen ? 90 : PARTICLE_COUNT;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    const pixelRatio = Math.min(window.devicePixelRatio, isSmallScreen ? 1.25 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      mount.clientWidth / mount.clientHeight,
      0.1,
      50
    );

    /* camera rig: the mixer animates the rig (dolly + sway),
       springs move the camera inside it (parallax) */
    const rig = new THREE.Group();
    rig.add(camera);
    scene.add(rig);

    // ---- particle geometry ----
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    const warm = new THREE.Color("#ff9a3c");
    const ember = new THREE.Color("#ff6b1a");
    const white = new THREE.Color("#fff6ea");
    const blue = new THREE.Color("#7aa8e8");

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;

      scales[i] = 6 + Math.pow(Math.random(), 2.2) * 42;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.25 + Math.random() * 0.45;

      // mostly warm orange + white, a whisper of monitor blue
      const roll = Math.random();
      const color =
        roll < 0.5 ? warm : roll < 0.72 ? white : roll < 0.92 ? ember : blue;
      colors[i * 3 + 0] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));

    const texture = createBokehTexture();

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uMap: { value: texture },
        uFade: { value: prefersReducedMotion ? 1 : 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    /* ---------- keyframe animation (AnimationMixer) ---------- */

    const rigMixer = new THREE.AnimationMixer(rig);
    const pointsMixer = new THREE.AnimationMixer(points);

    if (!prefersReducedMotion) {
      // 1. Cinematic dolly-in: camera glides from far to near, once.
      const dollyTrack = new THREE.VectorKeyframeTrack(
        ".position",
        [0, 4.5],
        [0, 1.2, 17.5, 0, 0, 10]
      );
      dollyTrack.setInterpolation(THREE.InterpolateSmooth);
      const dollyClip = new THREE.AnimationClip("dolly-in", 4.5, [dollyTrack]);
      const dollyAction = rigMixer.clipAction(dollyClip);
      dollyAction.loop = THREE.LoopOnce;
      dollyAction.clampWhenFinished = true;
      dollyAction.play();

      // 2. Endless gentle roll sway — like a handheld camera breathing.
      const swayTrack = new THREE.NumberKeyframeTrack(
        ".rotation[z]",
        [0, 7, 14],
        [-0.035, 0.035, -0.035]
      );
      swayTrack.setInterpolation(THREE.InterpolateSmooth);
      const swayClip = new THREE.AnimationClip("sway", 14, [swayTrack]);
      const swayAction = rigMixer.clipAction(swayClip);
      swayAction.play();

      // 3. Whole particle field breathes — slow scale pulse, ping-pong.
      const breatheTrack = new THREE.VectorKeyframeTrack(
        ".scale",
        [0, 7],
        [1, 1, 1, 1.12, 1.12, 1.12]
      );
      breatheTrack.setInterpolation(THREE.InterpolateSmooth);
      const breatheClip = new THREE.AnimationClip("breathe", 7, [breatheTrack]);
      const breatheAction = pointsMixer.clipAction(breatheClip);
      breatheAction.loop = THREE.LoopPingPong;
      breatheAction.play();
    } else {
      rig.position.set(0, 0, 10);
    }

    /* ---------- spring-physics mouse parallax ---------- */

    const springX = new Spring(22, 8.5);
    const springY = new Spring(22, 8.5);
    const mouse = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // ---- render loop ----
    const timer = new THREE.Timer();
    let rafId = 0;
    let running = true;

    const tick = () => {
      if (!running) return;
      timer.update();
      const delta = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      material.uniforms.uTime.value = elapsed;
      // particles bloom in over the first ~3s
      if (material.uniforms.uFade.value < 1) {
        material.uniforms.uFade.value = Math.min(elapsed / 3, 1);
      }

      rigMixer.update(delta);
      pointsMixer.update(delta);

      if (!prefersReducedMotion) {
        springX.target = mouse.x * 1.8;
        springY.target = -mouse.y * 1.2;
        camera.position.x = springX.update(delta);
        camera.position.y = springY.update(delta);
        camera.lookAt(0, 0, -2);
        points.rotation.y = elapsed * 0.02;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // pause rendering when tab is hidden
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else {
        running = true;
        timer.reset();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onResize = () => {
      const { clientWidth, clientHeight } = mount;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      rigMixer.stopAllAction();
      pointsMixer.stopAllAction();
      rigMixer.uncacheRoot(rig);
      pointsMixer.uncacheRoot(points);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={styles.layer} aria-hidden="true" />;
}
