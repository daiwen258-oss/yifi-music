import { useEffect, useRef } from 'react';
import { resizeCanvas, randomBetween, COLORS, hexToRgba } from '../../utils/canvasUtils';

interface Star {
  x: number;
  y: number;
  radius: number;
  color: string;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

export default function StarfieldPulse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    let ripples: Ripple[] = [];
    const STAR_COUNT = 200;
    let time = 0;
    let lastRippleTime = 0;

    function init() {
      resizeCanvas(canvas!, container!);
      const rect = container!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: randomBetween(0, w),
          y: randomBetween(0, h),
          radius: randomBetween(0.5, 2.5),
          color: Math.random() < 0.55 ? COLORS.purple : COLORS.cyan,
          baseAlpha: randomBetween(0.15, 0.7),
          twinkleSpeed: randomBetween(0.3, 1.5),
          twinklePhase: randomBetween(0, Math.PI * 2),
        });
      }

      ripples = [];
      lastRippleTime = 0;
    }

    function spawnRipple(w: number, h: number) {
      ripples.push({
        x: randomBetween(w * 0.2, w * 0.8),
        y: randomBetween(h * 0.2, h * 0.8),
        radius: 0,
        maxRadius: randomBetween(w * 0.15, w * 0.35),
        alpha: randomBetween(0.08, 0.15),
        speed: randomBetween(0.3, 0.6),
      });
    }

    function draw() {
      time += 0.01;
      const rect = container!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const dpr = window.devicePixelRatio || 1;

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      // Draw stars
      for (const star of stars) {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.5 + 0.5;
        const alpha = star.baseAlpha * twinkle;

        // Only draw if visible enough
        if (alpha < 0.05) continue;

        // Larger stars get a subtle glow
        if (star.radius > 1.5 && twinkle > 0.7) {
          ctx!.beginPath();
          ctx!.arc(star.x * dpr, star.y * dpr, star.radius * 4 * dpr, 0, Math.PI * 2);
          ctx!.fillStyle = hexToRgba(star.color, alpha * 0.1);
          ctx!.fill();
        }

        ctx!.beginPath();
        ctx!.arc(star.x * dpr, star.y * dpr, star.radius * dpr, 0, Math.PI * 2);
        ctx!.fillStyle = hexToRgba(star.color, alpha);
        ctx!.fill();

        // Slow drift for a subtle living feel
        if (Math.random() < 0.001) {
          star.x += randomBetween(-0.5, 0.5);
          star.y += randomBetween(-0.5, 0.5);
          star.x = Math.max(0, Math.min(w, star.x));
          star.y = Math.max(0, Math.min(h, star.y));
        }
      }

      // Spawn ripples periodically (every ~4-7 seconds)
      if (time - lastRippleTime > randomBetween(4, 7) && ripples.length < 3) {
        spawnRipple(w, h);
        lastRippleTime = time;
      }

      // Draw ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += ripple.speed;

        const progress = ripple.radius / ripple.maxRadius;
        const alpha = ripple.alpha * (1 - progress) * (1 - progress); // ease out

        if (alpha < 0.003) {
          ripples.splice(i, 1);
          continue;
        }

        ctx!.beginPath();
        ctx!.arc(ripple.x * dpr, ripple.y * dpr, ripple.radius * dpr, 0, Math.PI * 2);
        ctx!.strokeStyle = hexToRgba(COLORS.cyan, alpha);
        ctx!.lineWidth = 1 * dpr;
        ctx!.stroke();

        // Inner glow ring
        if (alpha > 0.02) {
          ctx!.beginPath();
          ctx!.arc(ripple.x * dpr, ripple.y * dpr, ripple.radius * dpr, 0, Math.PI * 2);
          ctx!.strokeStyle = hexToRgba(COLORS.purple, alpha * 0.5);
          ctx!.lineWidth = 2.5 * dpr;
          ctx!.stroke();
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
      <canvas ref={canvasRef} className="absolute inset-0" style={{ opacity: 0.6 }} />
    </div>
  );
}
