import { motion } from 'framer-motion';

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20">
      <span className="font-mono text-[10px] tracking-[0.3em] text-text-secondary">
        向下滚动
      </span>
      <motion.div
        className="w-px h-8 bg-gradient-to-b from-neon-purple/60 to-transparent"
        animate={{
          scaleY: [1, 1.5, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      {/* Glow dot */}
      <motion.div
        className="w-1.5 h-1.5 rounded-full bg-neon-purple"
        animate={{
          opacity: [0.4, 1, 0.4],
          boxShadow: [
            '0 0 4px #C44FFF, 0 0 8px rgba(196,79,255,0.3)',
            '0 0 8px #C44FFF, 0 0 16px rgba(196,79,255,0.6)',
            '0 0 4px #C44FFF, 0 0 8px rgba(196,79,255,0.3)',
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
