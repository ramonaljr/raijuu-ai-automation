"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ReactorProps = { className?: string };

/** A self-contained, transparent WebGL sculpture. */
export default function Reactor({ className }: ReactorProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = host.current;
    const element = canvas.current;
    if (!container || !element) return;

    const context = element.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "high-performance" });
    if (!context) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: element, context, alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8.8);
    const system = new THREE.Group();
    system.rotation.set(0.22, -0.25, -0.16);
    scene.add(system);
    const inner = new THREE.Group();
    system.add(inner);

    scene.add(new THREE.AmbientLight(0xffb084, 0.8));
    const key = new THREE.PointLight(0xff6734, 42, 16);
    key.position.set(2, 2, 4);
    scene.add(key);
    const rim = new THREE.PointLight(0xff3412, 30, 14);
    rim.position.set(-3, -1, -1);
    scene.add(rim);

    const coreGeometry = new THREE.IcosahedronGeometry(0.72, 15);
    const surface = coreGeometry.attributes.position;
    const dark = new THREE.Color(0x441008);
    const hot = new THREE.Color(0xff6427);
    const shade = new THREE.Color();
    const colors = new Float32Array(surface.count * 3);
    for (let i = 0; i < surface.count; i++) {
      const x = surface.getX(i);
      const y = surface.getY(i);
      const z = surface.getZ(i);
      const band = Math.sin(x * 17 + Math.sin(y * 10 - z * 8)) * Math.cos(y * 22 + z * 12);
      const fault = Math.pow(1 - Math.abs(band), 4);
      shade.copy(dark).lerp(hot, fault * 0.68);
      shade.toArray(colors, i * 3);
    }
    coreGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const core = new THREE.Mesh(coreGeometry, new THREE.MeshStandardMaterial({
      vertexColors: true,
      emissive: 0x5e1609,
      emissiveIntensity: 0.75,
      roughness: 0.38,
      metalness: 0.25,
    }));
    inner.add(core);
    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.735, 3),
      new THREE.MeshBasicMaterial({ color: 0xffb078, wireframe: true, transparent: true, opacity: 0.15 }),
    );
    inner.add(coreWire);

    // Fine, imperfectly aligned orbital paths give the silhouette its depth.
    const rings = new THREE.Group();
    system.add(rings);
    const ringColors = [0xff7340, 0xc94a25, 0xffad72, 0x822f1e];
    for (let i = 0; i < 26; i++) {
      const radius = 1.12 + (i % 9) * 0.115;
      const points: THREE.Vector3[] = [];
      const start = (i * 1.73) % (Math.PI * 2);
      const arc = i % 5 === 0 ? Math.PI * 2 : Math.PI * (0.55 + (i % 6) * 0.23);
      for (let j = 0; j <= 160; j++) {
        const a = start + (j / 160) * arc;
        points.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, Math.sin(a * 3 + i) * 0.012));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: ringColors[i % ringColors.length], transparent: true, opacity: i % 5 === 0 ? 0.36 : 0.16 + (i % 3) * 0.07, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      line.rotation.set(i * 0.63, i * 1.13, i * 0.31);
      line.position.set(Math.sin(i * 2.3) * 0.055, Math.cos(i * 1.7) * 0.055, 0);
      rings.add(line);
    }

    // Short radial marks and nodes form a restrained instrument-like outer shell.
    const marks: number[] = [];
    const nodePositions: number[] = [];
    for (let i = 0; i < 180; i++) {
      const theta = i * 2.399963;
      const y = 1 - (i / 179) * 2;
      const radial = Math.sqrt(1 - y * y);
      const v = new THREE.Vector3(Math.cos(theta) * radial, y, Math.sin(theta) * radial);
      const r = 1.9 + (i % 7) * 0.055;
      if (i % 3 === 0) {
        marks.push(v.x * r, v.y * r, v.z * r, v.x * (r + 0.06), v.y * (r + 0.06), v.z * (r + 0.06));
      }
      if (i % 2 === 0) nodePositions.push(v.x * r, v.y * r, v.z * r);
    }
    const markGeometry = new THREE.BufferGeometry();
    markGeometry.setAttribute("position", new THREE.Float32BufferAttribute(marks, 3));
    system.add(new THREE.LineSegments(markGeometry, new THREE.LineBasicMaterial({ color: 0xff7444, transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending })));
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(nodePositions, 3));
    system.add(new THREE.Points(nodeGeometry, new THREE.PointsMaterial({ color: 0xffaa75, size: 0.025, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })));

    // A soft additive halo makes the center feel luminous without an opaque backdrop.
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = glowCanvas.height = 128;
    const glowContext = glowCanvas.getContext("2d");
    if (glowContext) {
      const gradient = glowContext.createRadialGradient(64, 64, 3, 64, 64, 64);
      gradient.addColorStop(0, "rgba(255,120,50,0.55)");
      gradient.addColorStop(0.2, "rgba(255,65,20,0.22)");
      gradient.addColorStop(1, "rgba(255,45,10,0)");
      glowContext.fillStyle = gradient;
      glowContext.fillRect(0, 0, 128, 128);
      const texture = new THREE.CanvasTexture(glowCanvas);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.scale.set(4.1, 4.1, 1);
      glow.position.z = -0.5;
      system.add(glow);
    }

    let frame = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let scroll = 0;
    let last = 0;
    let elapsed = 0;
    let cameraDistance = 8.8;
    let contextLost = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep the entire sculpture visible across narrow and wide layouts.
      cameraDistance = Math.max(7.7, 7.3 / camera.aspect);
      camera.position.z = cameraDistance;
      camera.updateProjectionMatrix();
      if (!contextLost) {
        renderer.render(scene, camera);
        element.dataset.webglReady = "true";
      }
    };
    const render = (time: number) => {
      frame = 0;
      if (!visible || document.hidden || contextLost) return;
      if (!motion.matches) {
        if (last) elapsed += Math.min((time - last) / 1000, 0.05);
        last = time;
        camera.position.z += ((cameraDistance - scroll * 2.4) - camera.position.z) * 0.075;
        camera.position.x += ((scroll * 0.6) - camera.position.x) * 0.075;
        camera.lookAt(0, 0, 0);
        system.rotation.y += ((-0.25 + pointerX * 0.18 + scroll * 0.75) - system.rotation.y) * 0.045;
        system.rotation.x += ((0.22 + pointerY * 0.12) - system.rotation.x) * 0.035;
        rings.rotation.y = elapsed * 0.055;
        rings.rotation.z = elapsed * 0.025;
        inner.rotation.y = -elapsed * 0.09;
        core.scale.setScalar(1 + Math.sin(elapsed * 1.2) * 0.025);
      } else {
        camera.position.set(0, 0, cameraDistance);
        camera.lookAt(0, 0, 0);
        system.rotation.set(0.22, -0.25, -0.16);
        rings.rotation.set(0, 0, 0);
        inner.rotation.set(0, 0, 0);
        core.scale.setScalar(1);
      }
      renderer.render(scene, camera);
      if (!motion.matches) frame = requestAnimationFrame(render);
    };
    const start = () => {
      last = 0;
      if (!frame && visible && !document.hidden && !contextLost) frame = requestAnimationFrame(render);
    };
    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scroll = THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight * 0.7, 1), 0, 1);
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      delete element.dataset.webglReady;
    };
    const onContextRestored = () => {
      contextLost = false;
      resize();
      start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    observer.observe(container);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);
    element.addEventListener("webglcontextlost", onContextLost);
    element.addEventListener("webglcontextrestored", onContextRestored);
    onScroll();
    resize();
    start();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
      element.removeEventListener("webglcontextlost", onContextLost);
      element.removeEventListener("webglcontextrestored", onContextRestored);
      delete element.dataset.webglReady;
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points || object instanceof THREE.Sprite) {
          if ("geometry" in object) object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
            material.dispose();
          });
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={host} className={className} aria-hidden="true" style={{ width: "100%", height: "100%", pointerEvents: "none", background: "radial-gradient(circle at 50% 50%, rgba(129, 38, 19, 0.2), transparent 48%)" }}>
      <canvas ref={canvas} data-testid="reactor-canvas" style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
