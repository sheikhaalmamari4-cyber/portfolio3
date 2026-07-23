"use client";

import { forwardRef, useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  driftX: number;
};

type ParticleFieldProps = {
  className?: string;
  count?: number;
};

/** Softly glowing drifting light-speck field, used behind the sunlit clearing. */
const ParticleField = forwardRef<HTMLDivElement, ParticleFieldProps>(
  function ParticleField({ className, count = 42 }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      const container = canvas?.parentElement;
      if (!canvas || !container) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      let width = 0;
      let height = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let particles: Particle[] = [];

      const makeParticles = () => {
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.8 + Math.random() * 1.8,
          baseAlpha: 0.35 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.15 + Math.random() * 0.3,
          driftX: (Math.random() - 0.5) * 0.3,
        }));
      };

      const resize = () => {
        width = container.clientWidth;
        height = container.clientHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        makeParticles();
      };

      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(container);

      let raf = 0;
      let t = 0;

      const drawStatic = () => {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          ctx.beginPath();
          const gradient = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.r * 4
          );
          gradient.addColorStop(0, `rgba(255, 231, 168, ${p.baseAlpha})`);
          gradient.addColorStop(1, "rgba(255, 231, 168, 0)");
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      if (reduceMotion) {
        drawStatic();
        return () => ro.disconnect();
      }

      const tick = () => {
        t += 0.016;
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.y -= p.speed;
          p.x += p.driftX + Math.sin(t + p.phase) * 0.2;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          const alpha = p.baseAlpha * (0.5 + 0.5 * Math.sin(t * 1.5 + p.phase));
          ctx.beginPath();
          const gradient = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.r * 4
          );
          gradient.addColorStop(0, `rgba(255, 231, 168, ${alpha})`);
          gradient.addColorStop(1, "rgba(255, 231, 168, 0)");
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      };
    }, [count]);

    return (
      <div ref={ref} className={className}>
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    );
  }
);

export default ParticleField;
