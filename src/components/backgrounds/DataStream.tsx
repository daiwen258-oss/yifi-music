import { useEffect, useRef } from 'react';
import { resizeCanvas, randomBetween, COLORS, hexToRgba } from '../../utils/canvasUtils';

interface StreamParticle {
  x: number;
  y: number;
  speed: number;
  size: number;
  color: string;
  alpha: number;
  lane: number;
  trail: { x: number; y: number }[];
}

interface CircuitLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  alpha: number;
  phase: number;
}

export default function DataStream() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: StreamParticle[] = [];
    let circuits: CircuitLine[] = [];
    const PARTICLE_COUNT = 50;
    const CIRCUIT_COUNT = 8;

    function init() {
      resizeCanvas(canvas!, container!);
      const rect = container!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Create stream particles
      particles = [];
      const laneCount = 12;
      const laneHeight = h / laneCount;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const lane = Math.floor(randomBetween(0, laneCount));
        particles.push({
          x: randomBetween(-w * 0.5, w),
          y: lane * laneHeight + randomBetween(-15, 15),
          speed: randomBetween(0.8, 2.5),
          size: randomBetween(1, 3.5),
          color: Math.random() < 0.7 ? COLORS.cyan : COLORS.purple,
          alpha: randomBetween(0.3, 0.8),
          lane,
          trail: [],
        });
      }

      // Create circuit-like vertical/horizontal lines
      circuits = [];
      for (let i = 0; i < CIRCUIT_COUNT; i++) {
        const isVertical = Math.random() > 0.4;
        if (isVertical) {
          circuits.push({
            x1: randomBetween(0, w),
            y1: randomBetween(0, h * 0.3),
            x2: randomBetween(0, w),
            y2: randomBetween(h * 0.7, h),
            alpha: randomBetween(0.03, 0.08),
            phase: randomBetween(0, Math.PI * 2),
          });
        } else {
          const y = randomBetween(0, h);
          circuits.push({
            x1: randomBetween(0, w * 0.3),
            y1: y,
            x2: randomBetween(w * 0.7, w),
            y2: y,
            alpha: randomBetween(0.03, 0.08),
            phase: randomBetween(0, Math.PI * 2),
          });
        }
      }
    }

    let time = 0;

    function draw() {
      time += 0.008;
      const rect = container!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const dpr = window.devicePixelRatio || 1;

      // Semi-transparent clear for trail effect
      ctx!.fillStyle = 'rgba(10, 10, 15, 0.15)';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      // Draw circuit lines
      for (const cl of circuits) {
        const pulse = Math.sin(time * 0.5 + cl.phase) * 0.5 + 0.5;
        const alpha = cl.alpha * pulse;
        ctx!.beginPath();
        ctx!.moveTo(cl.x1 * dpr, cl.y1 * dpr);
        ctx!.lineTo(cl.x2 * dpr, cl.y2 * dpr);
        ctx!.strokeStyle = hexToRgba(COLORS.cyan, alpha);
        ctx!.lineWidth = 0.5 * dpr;
        ctx!.stroke();

        // Draw small dots at endpoints
        ctx!.beginPath();
        ctx!.arc(cl.x1 * dpr, cl.y1 * dpr, 1.5 * dpr, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(COLORS.cyan, alpha * 2);
        ctx!.fill();
        ctx!.beginPath();
        ctx!.arc(cl.x2 * dpr, cl.y2 * dpr, 1.5 * dpr, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(COLORS.cyan, alpha * 2);
        ctx!.fill();
      }

      // Draw particles
      for (const p of particles) {
        // Store trail
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 12) p.trail.shift();

        // Draw trail
        for (let i = 0; i < p.trail.length; i++) {
          const t = p.trail[i];
          const trailAlpha = (i / p.trail.length) * p.alpha * 0.3;
          ctx!.beginPath();
          ctx!.arc(t.x * dpr, t.y * dpr, p.size * 0.6 * dpr, 0, Math.PI * 2);
          ctx!.fillStyle = hexToRgba(p.color, trailAlpha);
          ctx!.fill();
        }

        // Draw particle
        ctx!.beginPath();
        ctx!.arc(p.x * dpr, p.y * dpr, p.size * dpr, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(p.color, p.alpha);
        ctx!.fill();

        // Glow for larger particles
        if (p.size > 2) {
          ctx!.beginPath();
          ctx!.arc(p.x * dpr, p.y * dpr, p.size * 3 * dpr, 0, Math.PI * 2);
          ctx!.fillStyle = hexToRgba(p.color, p.alpha * 0.2);
          ctx!.fill();
        }

        // Move
        p.x += p.speed * (p.size * 0.8);
        if (p.x > w + 50) {
          p.x = -50;
          p.y = randomBetween(0, h);
        }

        // Occasional vertical drift
        if (Math.random() < 0.01) {
          p.y += randomBetween(-20, 20);
          p.y = Math.max(0, Math.min(h, p.y));
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    const observer = new ResizeObserver(() => {
      init();
    });
    observer.observe(container);

    init();
    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0" style={{ opacity: 0.45 }} />
    </div>
  );
}
