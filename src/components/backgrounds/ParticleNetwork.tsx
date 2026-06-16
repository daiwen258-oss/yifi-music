import { useEffect, useRef } from 'react';
import { resizeCanvas, randomBetween, COLORS, hexToRgba } from '../../utils/canvasUtils';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  baseAlpha: number;
  pulsePhase: number;
}

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const CONNECT_DIST = 150;
    const PARTICLE_COUNT = 100;

    function init() {
      resizeCanvas(canvas!, container!);
      const rect = container!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: randomBetween(0, w),
          y: randomBetween(0, h),
          vx: randomBetween(-0.3, 0.3),
          vy: randomBetween(-0.3, 0.3),
          radius: randomBetween(1, 3),
          color: Math.random() < 0.6 ? COLORS.purple : COLORS.cyan,
          baseAlpha: randomBetween(0.3, 0.7),
          pulsePhase: randomBetween(0, Math.PI * 2),
        });
      }
    }

    let time = 0;

    function draw() {
      time += 0.005;
      const rect = container!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const dpr = window.devicePixelRatio || 1;

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      // Update & draw particles
      for (const p of particles) {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges with margin
        if (p.x < -50) p.x = w + 50;
        if (p.x > w + 50) p.x = -50;
        if (p.y < -50) p.y = h + 50;
        if (p.y > h + 50) p.y = -50;

        // Pulse glow
        const pulse = Math.sin(time * 2 + p.pulsePhase) * 0.3 + 0.7;
        const alpha = p.baseAlpha * pulse;

        // Draw particle glow
        ctx!.beginPath();
        ctx!.arc(p.x * dpr, p.y * dpr, p.radius * 3 * dpr, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(p.color, alpha * 0.15);
        ctx!.fill();

        // Draw particle core
        ctx!.beginPath();
        ctx!.arc(p.x * dpr, p.y * dpr, p.radius * dpr, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(p.color, alpha);
        ctx!.fill();
      }

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.15;
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x * dpr, particles[i].y * dpr);
            ctx!.lineTo(particles[j].x * dpr, particles[j].y * dpr);
            ctx!.strokeStyle = hexToRgba(COLORS.purple, alpha);
            ctx!.lineWidth = 0.5 * dpr;
            ctx!.stroke();
          }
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
      <canvas ref={canvasRef} className="absolute inset-0" style={{ opacity: 0.5 }} />
    </div>
  );
}
