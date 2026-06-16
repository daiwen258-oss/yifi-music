import { useEffect, useRef } from 'react';
import { resizeCanvas, randomBetween, randomPick, COLORS, hexToRgba } from '../../utils/canvasUtils';

// Characters for the rain: katakana + digits + hex
const CHARS = 'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF';

interface Drop {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  headIndex: number;
  color: string;
  fontSize: number;
}

export default function CyberRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let drops: Drop[] = [];
    let lastTime = 0;

    function init() {
      resizeCanvas(canvas!, container!);
      const w = container!.getBoundingClientRect().width;
      // Moderate density: ~1 column per 30px
      const colWidth = 28;
      const cols = Math.floor(w / colWidth);
      drops = [];

      for (let i = 0; i < cols; i++) {
        const fontSize = randomBetween(14, 18);
        const charCount = randomBetween(8, 20);
        const chars: string[] = [];
        for (let j = 0; j < charCount; j++) {
          chars.push(randomPick(CHARS.split('')));
        }

        drops.push({
          x: i * colWidth + randomBetween(-5, 5),
          y: randomBetween(-w * 1.5, 0), // stagger start positions
          speed: randomBetween(1.5, 3.5),
          chars,
          headIndex: 0,
          color: Math.random() < 0.7 ? COLORS.purple : COLORS.cyan,
          fontSize,
        });
      }
    }

    function draw(timestamp: number) {
      const delta = timestamp - lastTime;
      lastTime = timestamp;

      const h = container!.getBoundingClientRect().height;

      // Clear with fade effect for trail
      ctx!.fillStyle = 'rgba(10, 10, 15, 0.08)';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      // Clear full every 50ms to prevent ghost accumulation
      if (delta > 50) {
        ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      }

      const dpr = window.devicePixelRatio || 1;

      for (const drop of drops) {
        // Draw each character in the drop with fading
        for (let i = 0; i < drop.chars.length; i++) {
          const charY = drop.y - i * drop.fontSize;
          if (charY < -drop.fontSize || charY > h + drop.fontSize) continue;

          const alpha = i === 0 ? 1 : Math.max(0, 1 - i / drop.chars.length);
          ctx!.font = `${drop.fontSize * dpr}px "JetBrains Mono", monospace`;

          if (i === 0) {
            // Head character — bright with glow
            ctx!.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx!.shadowColor = drop.color;
            ctx!.shadowBlur = 12 * dpr;
            ctx!.fillText(drop.chars[(drop.headIndex + i) % drop.chars.length], drop.x * dpr, charY * dpr);
            ctx!.shadowBlur = 0;
          } else if (i <= 2) {
            // Near-head — colored
            ctx!.fillStyle = hexToRgba(drop.color, alpha);
            ctx!.fillText(drop.chars[(drop.headIndex + i) % drop.chars.length], drop.x * dpr, charY * dpr);
          } else {
            // Tail — dim
            ctx!.fillStyle = hexToRgba(drop.color, alpha * 0.4);
            ctx!.fillText(drop.chars[(drop.headIndex + i) % drop.chars.length], drop.x * dpr, charY * dpr);
          }
        }

        // Move drop
        drop.y += drop.speed * (delta / 16);

        // Cycle head character periodically
        if (Math.random() < 0.02) {
          drop.headIndex = (drop.headIndex + 1) % drop.chars.length;
        }

        // Reset drop when it goes off screen
        if (drop.y - drop.chars.length * drop.fontSize > h) {
          drop.y = randomBetween(-drop.chars.length * drop.fontSize, -drop.fontSize);
          drop.x = drop.x; // keep same column
          drop.speed = randomBetween(1.5, 3.5);
          // Occasionally switch color
          if (Math.random() < 0.15) {
            drop.color = Math.random() < 0.7 ? COLORS.purple : COLORS.cyan;
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    // Resize observer
    const observer = new ResizeObserver(() => {
      init();
    });
    observer.observe(container);

    init();
    lastTime = performance.now();
    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ opacity: 0.35 }}
      />
      {/* Dark overlay for text readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg,
            rgba(10,10,15,0.6) 0%,
            rgba(10,10,15,0.3) 40%,
            rgba(10,10,15,0.3) 60%,
            rgba(10,10,15,0.7) 100%)`,
        }}
      />
    </div>
  );
}
