import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span';
}

export default function GlitchText({ text, className = '', as: Tag = 'h1' }: GlitchTextProps) {
  return (
    <Tag className={`relative inline-block ${className}`}>
      {/* Main text */}
      <span className="relative z-10">{text}</span>

      {/* Glitch layers — only animate on hover for desktop */}
      <motion.span
        className="absolute inset-0 z-0 text-neon-cyan opacity-0 group-hover:opacity-100 pointer-events-none select-none"
        aria-hidden
        animate={{}}
        whileInView={{}}
        style={{ clipPath: 'inset(0)' }}
      >
        {text}
      </motion.span>
    </Tag>
  );
}

export function GlitchTextStatic({ text, className = '', as: Tag = 'h1' }: GlitchTextProps) {
  return (
    <Tag className={`relative inline-block ${className}`}>
      {/* Subtle cyan offset for static glitch feel */}
      <span
        aria-hidden
        className="absolute top-0 left-0 text-neon-cyan/20 select-none pointer-events-none"
        style={{ transform: 'translateX(2px) translateY(-1px)', clipPath: 'inset(40% 0 20% 0)' }}
      >
        {text}
      </span>
      {/* Purple offset */}
      <span
        aria-hidden
        className="absolute top-0 left-0 text-neon-purple/20 select-none pointer-events-none"
        style={{ transform: 'translateX(-2px) translateY(1px)', clipPath: 'inset(60% 0 10% 0)' }}
      >
        {text}
      </span>
      {/* Main text */}
      <span className="relative z-10">{text}</span>
    </Tag>
  );
}
