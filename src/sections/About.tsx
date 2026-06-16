import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ParticleNetwork from '../components/backgrounds/ParticleNetwork';
import { siteData } from '../data/siteData';

// 数字滚动动画 Hook
function useCountUp(end: number, duration: number, startCounting: boolean) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!startCounting) return;
    let startTime: number | null = null;
    const startVal = 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(startVal + (end - startVal) * eased);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [end, duration, startCounting]);

  return count;
}

function StatItem({ value, label, suffix, inView }: { value: number; label: string; suffix: string; inView: boolean }) {
  const count = useCountUp(value, 2, inView);
  const isDecimal = value % 1 !== 0;

  return (
    <div className="text-center">
      <div className="font-mono text-4xl lg:text-5xl font-bold text-text-primary tracking-tight">
        <span className="text-neon-purple">
          {isDecimal ? count.toFixed(1) : Math.floor(count)}
        </span>
        <span className="text-neon-purple/60">{suffix}</span>
      </div>
      <div className="mt-2 font-mono text-xs tracking-[0.15em] text-text-secondary">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-noir-light py-32 lg:py-40 overflow-hidden"
    >
      {/* Canvas: Particle Network */}
      <ParticleNetwork />

      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-50" />

      {/* Diagonal accent */}
      <div className="absolute top-20 left-1/2 diagonal-line opacity-30 hidden lg:block" />

      <div className="relative z-10 max-w-site mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Artist Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section label */}
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-cyan mb-6 block">
              &lt; 关于 /&gt;
            </span>

            <h2 className="font-display text-4xl lg:text-5xl font-bold text-text-primary mb-8 tracking-tight">
              关于{' '}
              <span className="text-neon-purple animate-glow-pulse">
                音乐人
              </span>
            </h2>

            <div className="space-y-6">
              {siteData.artist.description.split('\n').map((line, i) => (
                <p
                  key={i}
                  className="text-text-secondary text-base lg:text-lg leading-relaxed font-light"
                >
                  {line.trim()}
                </p>
              ))}
            </div>

            {/* Decorative line */}
            <div className="mt-10 flex items-center gap-4">
              <div className="h-px w-16 bg-neon-purple/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-neon-purple shadow-[0_0_6px_#C44FFF]" />
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="corner-decoration p-10 lg:p-12 bg-noir-card/50 border border-neon-purple/5"
          >
            <div className="grid grid-cols-2 gap-10 lg:gap-12">
              {siteData.stats.map((stat) => (
                <StatItem
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  suffix={stat.suffix}
                  inView={inView}
                />
              ))}
            </div>

            {/* Bottom accent */}
            <div className="mt-12 pt-8 border-t border-neon-purple/10">
              <p className="font-mono text-xs text-text-secondary leading-relaxed">
                <span className="text-neon-cyan">{'>'}</span> 用 AI 重新定义音乐制作流程。从 Beat 分析到后期混音，让技术为声音服务。
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scan line */}
      <div className="scan-line" />
    </section>
  );
}
