import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import CyberRain from '../components/backgrounds/CyberRain';
import Navbar from '../components/Navbar';
import ScrollIndicator from '../components/ScrollIndicator';
import { GlitchTextStatic } from '../components/GlitchText';
import { siteData } from '../data/siteData';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-noir"
    >
      {/* Canvas: Code Rain Background */}
      <CyberRain />

      {/* Scan Line */}
      <div className="scan-line" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-8">
        {/* Top accent line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '120px' }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="h-px mb-8"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(196,79,255,0.6), transparent)',
          }}
        />

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          className="text-center"
        >
          <GlitchTextStatic
            text={siteData.artist.name}
            className="font-display text-7xl lg:text-9xl font-black tracking-[0.05em] text-text-primary mb-6 select-none"
          />

          {/* Tagline */}
          <p className="font-mono text-sm lg:text-base tracking-[0.3em] uppercase text-text-secondary mb-12">
            {siteData.artist.tagline}
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          <Link
            to="projects"
            smooth
            duration={800}
            className="cursor-pointer group flex items-center gap-3 px-8 py-3 border border-neon-cyan/40 text-neon-cyan font-mono text-xs tracking-[0.2em] uppercase
              hover:bg-neon-cyan/10 hover:border-neon-cyan hover:glow-border-cyan
              transition-all duration-300"
          >
            探索作品
            <ChevronRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="contact"
            smooth
            duration={800}
            className="cursor-pointer px-8 py-3 border border-neon-purple/50 text-neon-purple font-mono text-xs tracking-[0.2em] uppercase
              hover:bg-neon-purple/10 hover:border-neon-purple hover:glow-border-purple
              transition-all duration-300"
          >
            取得联系
          </Link>
        </motion.div>

        {/* Bottom accent line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '120px' }}
          transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
          className="h-px mt-12"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.6), transparent)',
          }}
        />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 lg:top-10 lg:left-10 w-12 h-12 border-l border-t border-neon-purple/20 pointer-events-none" />
      <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 w-12 h-12 border-r border-b border-neon-cyan/20 pointer-events-none" />

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
}
