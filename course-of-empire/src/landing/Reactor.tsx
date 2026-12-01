"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import bookingImage from "./media/frame-booking.webp";
import financeImage from "./media/frame-invoice.webp";
import leadImage from "./media/frame-lead.webp";
import onboardingImage from "./media/frame-onboarding.webp";
import stockImage from "./media/frame-stock.webp";
import supportImage from "./media/frame-support.webp";

type ReactorProps = { className?: string; mode?: "showreel" | "cube"; shot?: number; paused?: boolean };

/** A scroll-directed sculpture: separate parts become a connected system. */
export default function Reactor({ className, mode = "showreel", shot, paused = false }: ReactorProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const setShot = useRef<((next: number | undefined, paused: boolean) => void) | null>(null);

  useEffect(() => {
    const container = host.current;
    const element = canvas.current;
    if (!container || !element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: element, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    const sculpture = new THREE.Group();
    scene.add(sculpture);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x696457, 2.4));
    const key = new THREE.DirectionalLight(0xffffff, 3.5);
    key.position.set(-4, 6, 8);
    scene.add(key);
    const side = new THREE.DirectionalLight(0xb4c6df, 2.2);
    side.position.set(5, -2, 3);
    scene.add(side);
    const back = new THREE.DirectionalLight(0xffffff, 2);
    back.position.set(0, 2, -6);
    scene.add(back);

    const pearl = new THREE.MeshStandardMaterial({ color: 0xd8d9d4, metalness: 0.48, roughness: 0.26 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x171b1a, metalness: 0.48, roughness: 0.3 });
    const accent = new THREE.MeshStandardMaterial({ color: 0xe0f243, emissive: 0x8c990d, emissiveIntensity: 0.24, metalness: 0.2, roughness: 0.3 });
    const pieces: { object: THREE.Object3D; origin: THREE.Vector3; spread: THREE.Vector3 }[] = [];
    const add = (object: THREE.Object3D, x: number, y: number, z: number, spread = 1) => {
      object.position.set(x, y, z);
      sculpture.add(object);
      pieces.push({ object, origin: object.position.clone(), spread: new THREE.Vector3(x * spread, y * spread, z * spread) });
      return object;
    };

    if (mode === "showreel") {
      // Three interlocking stations suggest inputs, decisions, and output.
      const body = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.42, 1.12), pearl);
      body.add(base);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.08, 0.2), dark);
      rail.position.y = -0.29;
      body.add(rail);
      add(body, 0, -0.42, 0, 0.4);
      for (let i = 0; i < 3; i++) {
        const station = new THREE.Group();
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.16, 48), dark);
        station.add(plate);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.095, 16, 64), pearl);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.14;
        station.add(ring);
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 32), i === 1 ? accent : pearl);
        core.position.y = 0.14;
        station.add(core);
        add(station, (i - 1) * 0.83, 0.02, 0, 1.4);
      }
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.13, 20, 80, Math.PI), pearl);
      arch.rotation.z = 0;
      add(arch, 0, 0.05, -0.19, 0.5);
      for (let i = 0; i < 5; i++) {
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.065, 20, 20), i === 2 ? accent : pearl);
        const angle = Math.PI * (0.14 + i * 0.18);
        add(bead, Math.cos(angle) * 1.12, Math.sin(angle) * 1.12 + 0.05, 0.03, 1.1);
      }
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.05, 0.1), accent);
      fin.rotation.z = -0.55;
      add(fin, 0, 0.54, 0.35, 1.1);
    } else {
      const loader = new THREE.TextureLoader();
      const images: readonly (string | { src: string })[] = [leadImage, bookingImage, onboardingImage, stockImage, financeImage, supportImage];
      const faces = images.map((image) => {
        const url = typeof image === "string" ? image : image.src;
        const texture = loader.load(url, () => start());
        texture.colorSpace = THREE.SRGBColorSpace;
        return new THREE.MeshBasicMaterial({ map: texture });
      });
      const cube = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 1.7), faces);
      add(cube, 0, 0, 0);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.705, 1.705, 1.705)), new THREE.LineBasicMaterial({ color: 0x383d39, transparent: true, opacity: 0.45 }));
      sculpture.add(edges);

    }

    let frame = 0;
    let visible = true;
    let lost = false;
    let progress = 0;
    let current = 0;
    let elapsed = 0;
    let last = 0;
    let distance = 9;
    let selected: number | undefined;
    let resting = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const track = container.closest<HTMLElement>("[data-scene-track]") || container;
    const measure = () => {
      const rect = track.getBoundingClientRect();
      const travel = Math.max(rect.height - window.innerHeight, 1);
      progress = mode === "showreel" && selected !== undefined
        ? THREE.MathUtils.clamp(selected, 0, 4) / 4
        : THREE.MathUtils.clamp(-rect.top / travel, 0, 1);
    };
    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      distance = Math.max(mode === "cube" ? 7.5 : 8.5, (mode === "cube" ? 5.5 : 6.8) / camera.aspect);
      camera.updateProjectionMatrix();
      measure();
      start();
    };
    const render = (time: number) => {
      frame = 0;
      if (!visible || document.hidden || lost) return;
      if (!motion.matches) {
        if (last && !resting) elapsed += Math.min((time - last) / 1000, 0.05);
        last = time;
        current += (progress - current) * 0.07;
      } else current = mode === "showreel" ? progress : 0;
      const p = current;
      if (mode === "showreel") {
        sculpture.position.y = Math.sin(elapsed * 0.65) * 0.075;
        sculpture.rotation.set(0.38 - p * 0.26, -0.48 + p * 2.2 + Math.sin(elapsed * 0.25) * 0.06, -0.08 + p * 0.13);
        const separation = Math.sin(Math.PI * p) * 0.52;
        pieces.forEach(({ object, origin, spread }) => object.position.copy(origin).addScaledVector(spread, separation));
        camera.position.set(Math.sin(p * Math.PI) * 0.45, 0.15 + p * 0.4, distance - Math.sin(p * Math.PI) * 1.6);
      } else {
        const turn = THREE.MathUtils.smoothstep(p, 0.15, 0.75);
        sculpture.rotation.set(turn * 0.38, turn * 1.25, turn * 0.08);
        const size = p < 0.3 ? 0.72 - p * 0.7 : 0.51 + THREE.MathUtils.smoothstep(p, 0.3, 0.9) * 1.65;
        sculpture.scale.setScalar(size);
        camera.position.set(0, 0, distance);
      }
      camera.lookAt(0, 0.25, 0);
      renderer.render(scene, camera);
      element.dataset.webglReady = "true";
      if (!motion.matches && (!resting || Math.abs(progress - current) > 0.001)) frame = requestAnimationFrame(render);
    };
    const start = () => {
      if (!frame && visible && !document.hidden && !lost) {
        last = 0;
        frame = requestAnimationFrame(render);
      }
    };
    setShot.current = (next, paused) => {
      selected = next;
      resting = paused;
      measure();
      start();
    };
    const onScroll = () => { measure(); if (!motion.matches) start(); };
    const onLost = (event: Event) => { event.preventDefault(); lost = true; delete element.dataset.webglReady; };
    const onRestored = () => { lost = false; resize(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    observer.observe(container);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);
    element.addEventListener("webglcontextlost", onLost);
    element.addEventListener("webglcontextrestored", onRestored);
    resize();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      setShot.current = null;
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
      element.removeEventListener("webglcontextlost", onLost);
      element.removeEventListener("webglcontextrestored", onRestored);
      delete element.dataset.webglReady;
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
    };
  }, [mode]);

  useEffect(() => { setShot.current?.(shot, paused); }, [mode, shot, paused]);

  return <div ref={host} className={className} aria-hidden="true" style={{ width: "100%", height: "100%", pointerEvents: "none" }}><canvas ref={canvas} data-testid="reactor-canvas" style={{ display: "block", width: "100%", height: "100%" }} /></div>;
}
