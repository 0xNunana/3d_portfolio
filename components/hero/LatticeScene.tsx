"use client";

import { useEffect, useRef, useState } from "react";
import LatticeFallback from "./LatticeFallback";

/**
 * The hero object: a 28 × 28 lattice (the DermaMNIST input size) folded into a surface
 * that cycles between a smooth, full-precision state and a stepped, quantized one.
 * It is a quiet visual statement of the research: what happens to a signal when
 * you take precision away.
 *
 * - three.js is imported only after the page is idle, so it never blocks first paint.
 * - Two draw calls (points + grid lines); every vertex is animated in the shader.
 * - Pauses when off-screen or the tab is hidden; one static frame with reduced motion.
 * - Falls back to a static SVG if WebGL is unavailable.
 */

const N = 28;
const CYCLE = 9; // seconds for a full FP32 → INT8 → FP32 cycle
const MASK = "radial-gradient(ellipse 68% 62% at 55% 48%, #000 52%, transparent 100%)";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uQuant;
  uniform vec2 uPointer;
  uniform float uSize;
  attribute vec2 aGrid;
  varying float vHeight;
  varying float vEdge;

  float surface(vec2 p, float t) {
    float h = sin(p.x * 2.3 + t * 0.55) * 0.22
            + cos(p.y * 2.9 - t * 0.42) * 0.18
            + sin((p.x + p.y) * 3.7 + t * 0.8) * 0.08;
    float d = distance(p, uPointer);
    h += 0.32 * exp(-d * d * 3.2);
    return h;
  }

  void main() {
    vec2 p = aGrid * 2.0 - 1.0;
    float h = surface(p * 1.4, uTime);
    float levels = 7.0;
    float q = floor(h * levels + 0.5) / levels;
    float z = mix(h, q, uQuant);
    vHeight = z;
    vEdge = 1.0 - smoothstep(0.65, 1.0, max(abs(p.x), abs(p.y)));
    vec4 mv = modelViewMatrix * vec4(p.x * 1.6, p.y * 1.6, z, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.9 + z * 1.4) * (3.2 / -mv.z);
  }
`;

const pointsFragment = /* glsl */ `
  uniform vec3 uPaper;
  uniform vec3 uAccent;
  uniform float uQuant;
  varying float vHeight;
  varying float vEdge;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.32, r);
    float lift = smoothstep(0.05, 0.42, vHeight);
    vec3 col = mix(uPaper, uAccent, lift * (0.55 + 0.45 * uQuant));
    gl_FragColor = vec4(col, a * (0.35 + 0.65 * vEdge));
  }
`;

const linesFragment = /* glsl */ `
  uniform vec3 uPaper;
  uniform vec3 uAccent;
  uniform float uQuant;
  varying float vHeight;
  varying float vEdge;
  void main() {
    vec3 col = mix(uPaper, uAccent, uQuant * smoothstep(0.1, 0.4, vHeight));
    gl_FragColor = vec4(col, 0.11 * vEdge);
  }
`;

// True only for hardware-accelerated WebGL on a device with some headroom. Software
// renderers (SwiftShader, llvmpipe) would animate the lattice on the CPU and make the page
// sluggish, so those visitors keep the static lattice instead.
function webglAvailable() {
  try {
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (memory !== undefined && memory <= 2) return false;
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export default function LatticeScene() {
  const host = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || !webglAvailable()) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;

      const renderer = new THREE.WebGLRenderer({ antialias: !coarse, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.className = "block size-full";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
      camera.position.set(0, -4.6, 3.4);
      camera.lookAt(0, 0, 0);

      // Lattice vertices: only the grid coordinate is stored; height is computed on the GPU.
      const grid = new Float32Array(N * N * 2);
      const pos = new Float32Array(N * N * 3);
      for (let j = 0; j < N; j++)
        for (let i = 0; i < N; i++) {
          const k = j * N + i;
          grid[k * 2] = i / (N - 1);
          grid[k * 2 + 1] = j / (N - 1);
        }
      const pointsGeo = new THREE.BufferGeometry();
      pointsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      pointsGeo.setAttribute("aGrid", new THREE.BufferAttribute(grid, 2));

      const lineIdx: number[] = [];
      for (let j = 0; j < N; j++)
        for (let i = 0; i < N; i++) {
          const k = j * N + i;
          if (i < N - 1) lineIdx.push(k, k + 1);
          if (j < N - 1) lineIdx.push(k, k + N);
        }
      const linesGeo = pointsGeo.clone();
      linesGeo.setIndex(lineIdx);

      const uniforms = {
        uTime: { value: 0 },
        uQuant: { value: 0 },
        uPointer: { value: new THREE.Vector2(10, 10) },
        uSize: { value: coarse ? 7 : 9 },
        uPaper: { value: new THREE.Color("#f1eee8") },
        uAccent: { value: new THREE.Color("#c9f53b") },
      };
      const common = { uniforms, vertexShader: vertex, transparent: true, depthWrite: false };
      const points = new THREE.Points(pointsGeo, new THREE.ShaderMaterial({ ...common, fragmentShader: pointsFragment }));
      const lines = new THREE.LineSegments(linesGeo, new THREE.ShaderMaterial({ ...common, fragmentShader: linesFragment }));
      const group = new THREE.Group();
      group.add(lines, points);
      group.rotation.z = -0.5;
      scene.add(group);

      const resize = () => {
        const { width, height } = el.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // Pointer: tilt the object a little and raise a bump under the cursor.
      const target = { x: 0, y: 0, px: 10, py: 10 };
      const onPointer = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        target.x = Math.max(-1, Math.min(1, nx));
        target.y = Math.max(-1, Math.min(1, ny));
        const inside = Math.abs(nx) < 1.1 && Math.abs(ny) < 1.1;
        target.px = inside ? nx * 1.1 : 10;
        target.py = inside ? -ny * 1.1 : 10;
      };
      if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true });

      let mode = "";
      const setMode = (q: number) => {
        const next = q > 0.5 ? "INT8" : "FP32";
        if (next !== mode && readout.current) {
          mode = next;
          readout.current.textContent = next;
        }
      };

      const clock = new THREE.Clock();
      let raf = 0;
      let running = false;
      const frame = () => {
        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;
        // Hold each state for a while, then ease across.
        const phase = (t % CYCLE) / CYCLE;
        const q = 0.5 - 0.5 * Math.cos(Math.PI * 2 * phase);
        uniforms.uQuant.value = Math.min(1, Math.max(0, (q - 0.25) * 2));
        setMode(uniforms.uQuant.value);
        const p = uniforms.uPointer.value;
        p.x += (target.px - p.x) * 0.06;
        p.y += (target.py - p.y) * 0.06;
        group.rotation.x += (target.y * 0.12 - group.rotation.x) * 0.05;
        group.rotation.z += (-0.5 + target.x * 0.18 + Math.sin(t * 0.12) * 0.08 - group.rotation.z) * 0.05;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(frame);
      };
      const play = () => {
        if (running || reduced) return;
        running = true;
        clock.start();
        raf = requestAnimationFrame(frame);
      };
      const pause = () => {
        running = false;
        cancelAnimationFrame(raf);
        clock.stop();
      };

      if (reduced) {
        uniforms.uTime.value = 2.2;
        uniforms.uQuant.value = 1;
        setMode(1);
        renderer.render(scene, camera);
      }

      const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()));
      io.observe(el);
      const onVisibility = () => (document.hidden ? pause() : play());
      document.addEventListener("visibilitychange", onVisibility);

      setReady(true);

      cleanup = () => {
        pause();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pointermove", onPointer);
        pointsGeo.dispose();
        linesGeo.dispose();
        points.material.dispose();
        lines.material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Wait until the browser is idle so the hero text and first paint are never delayed.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle
      ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
      : setTimeout(() => void start(), 400);

    return () => {
      disposed = true;
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      cleanup();
    };
  }, []);

  return (
    <div className="relative size-full">
      {/* Only the lattice is masked, so its edges dissolve but the label stays legible. */}
      <div className="absolute inset-0" style={{ maskImage: MASK, WebkitMaskImage: MASK }}>
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
          aria-hidden="true"
        >
          <LatticeFallback />
        </div>
        <div
          ref={host}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <p className="label absolute bottom-0 right-0 flex items-center gap-2" aria-hidden="true">
        <span>Input lattice 28 × 28</span>
        <span className="text-faint">/</span>
        <span>
          precision <span ref={readout} className="text-accent">FP32</span>
        </span>
      </p>
    </div>
  );
}
