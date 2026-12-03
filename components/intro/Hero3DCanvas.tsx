"use client";

import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
}

// Vertices of a regular icosahedron
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTICES: Point3D[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
];

const EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [4, 5], [2, 11], [6, 10], [8, 7], [9, 1],
  [5, 9], [11, 4], [10, 2], [7, 6], [1, 8],
];

function rotatePoint(p: Point3D, ax: number, ay: number): Point3D {
  // Rotate around Y
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate around X
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let angleX = 0.35;
    let angleY = 0;

    const particles: Particle[] = Array.from({ length: 65 }, (_, i) => {
      // Deterministic pseudo-random spread for clean initial distribution
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 7919 + 104729) % 233280) / 233280;
      const r3 = ((i * 3571 + 29989) % 233280) / 233280;
      return {
        x: (r1 - 0.5) * 900,
        y: (r2 - 0.5) * 600,
        z: (r3 - 0.5) * 600,
        vx: (r1 - 0.5) * 0.25,
        vy: (r2 - 0.5) * 0.25,
        vz: (r3 - 0.5) * 0.25,
        size: 1 + r3 * 2,
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.8;
      targetMouseY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.8;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      angleY += 0.004;
      angleX += 0.002;

      const totalAx = angleX + currentMouseY;
      const totalAy = angleY + currentMouseX;

      const cx = width * 0.5;
      const cy = height * 0.48;
      const fov = 520;

      // Draw background 3D particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.x > 450 || p.x < -450) p.vx *= -1;
        if (p.y > 300 || p.y < -300) p.vy *= -1;
        if (p.z > 300 || p.z < -300) p.vz *= -1;

        const rp = rotatePoint(p, currentMouseY * 0.3, currentMouseX * 0.3);
        const depth = fov / (fov + rp.z + 320);
        if (depth <= 0) continue;

        const sx = cx + rp.x * depth;
        const sy = cy + rp.y * depth;
        const alpha = Math.max(0.08, Math.min(0.65, depth * 0.55));

        ctx.beginPath();
        ctx.arc(sx, sy, p.size * depth, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(129, 140, 248, ${alpha})`;
        ctx.fill();
      }

      // Draw central 3D wireframe icosahedron
      const scale = Math.min(width, height) * 0.19;
      const projected = RAW_VERTICES.map((v) => {
        const r = rotatePoint(
          { x: v.x * scale, y: v.y * scale, z: v.z * scale },
          totalAx,
          totalAy
        );
        const perspective = fov / (fov + r.z + 280);
        return {
          x: cx + r.x * perspective,
          y: cy + r.y * perspective,
          z: r.z,
          scale: perspective,
        };
      });

      // Edges
      ctx.lineWidth = 1.2;
      for (const [a, b] of EDGES) {
        const pa = projected[a];
        const pb = projected[b];
        const avgZ = (pa.z + pb.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.45, 0.28 - avgZ / 700));
        ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Vertices
      for (const pt of projected) {
        const alpha = Math.max(0.2, Math.min(0.85, 0.55 - pt.z / 500));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1.8, 3.2 * pt.scale), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 180, 252, ${alpha})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
