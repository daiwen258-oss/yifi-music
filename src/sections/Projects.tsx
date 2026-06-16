import { motion } from 'framer-motion';
import DataStream from '../components/backgrounds/DataStream';
import MusicPlayer from '../components/MusicPlayer';
import { siteData } from '../data/siteData';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full min-h-screen py-32 lg:py-40 overflow-hidden bg-noir"
    >
      {/* Canvas: Data Stream */}
      <DataStream />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* Scan line */}
      <div className="scan-line" />

      <div className="relative z-10 max-w-site mx-auto px-8 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-purple mb-4 block">
            &lt; 精选作品 /&gt;
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-text-primary tracking-tight">
            精选{' '}
            <span className="text-neon-cyan animate-glow-pulse-cyan">
              项目
            </span>
          </h2>

          {/* Divider */}
          <div className="mt-6 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent" />
        </motion.div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {siteData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="group"
            >
              <div
                className="relative overflow-hidden border border-neon-purple/10 bg-noir-card/60 backdrop-blur-sm
                  group-hover:border-neon-purple/30 group-hover:glow-border-purple
                  transition-all duration-500"
              >
                {/* Project Image */}
                <div className="relative h-56 lg:h-64 overflow-hidden">
                  <img
                    src={project.coverUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-noir-card via-transparent to-transparent" />

                  {/* Title overlay on image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-2xl lg:text-3xl font-bold text-text-primary tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Corner accent overlay */}
                  <div className="absolute top-3 left-3 w-6 h-6 border-l border-t border-neon-cyan/0 group-hover:border-neon-cyan/40 transition-all duration-500" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-r border-b border-neon-purple/0 group-hover:border-neon-purple/40 transition-all duration-500" />
                </div>

                {/* Card Content */}
                <div className="p-6 lg:p-8">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 font-mono text-[10px] tracking-[0.1em] uppercase border border-neon-purple/20 text-neon-purple/80"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-text-secondary text-sm lg:text-base leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* Music Player */}
                  <div className="mt-4">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-text-secondary mb-3 block">
                      ▸ 试听
                    </span>
                    <MusicPlayer
                      platform={project.platform}
                      trackId={project.trackId}
                    />
                  </div>
                </div>

                {/* Hover glow effect bar at bottom */}
                <div className="h-px bg-gradient-to-r from-transparent via-neon-purple/0 to-transparent group-hover:via-neon-purple/50 transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
