import { useState } from 'react';
import { motion } from 'framer-motion';
import StarfieldPulse from '../components/backgrounds/StarfieldPulse';
import { siteData } from '../data/siteData';
import { Music, Video, MessageCircle, Code, Camera, Send, Mail, MapPin } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Music,
  Video,
  MessageCircle,
  Code,
  Camera,
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('表单提交:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-noir py-20"
    >
      {/* Canvas: Starfield + Ripple */}
      <StarfieldPulse />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* Scan line */}
      <div className="scan-line" />

      <div className="relative z-10 w-full max-w-site mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-cyan mb-6 block">
              &lt; 联络 /&gt;
            </span>

            <h2 className="font-display text-4xl lg:text-5xl font-bold text-text-primary mb-6 tracking-tight">
              保持{' '}
              <span className="text-neon-purple animate-glow-pulse">
                联系
              </span>
            </h2>

            <p className="text-text-secondary text-base lg:text-lg leading-relaxed mb-10 font-light max-w-md">
              合作邀约、作品定制、或者只是想打个招呼？发个消息，或通过以下平台找到我。
            </p>

            {/* Email */}
            <div className="flex items-center gap-4 mb-8 group cursor-default">
              <div className="w-10 h-10 flex items-center justify-center border border-neon-purple/20 group-hover:border-neon-purple/50 transition-all duration-300">
                <Mail size={16} className="text-neon-purple" />
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.15em] text-text-secondary block mb-1">
                  邮箱
                </span>
                <a
                  href={`mailto:${siteData.artist.email}`}
                  className="font-mono text-sm text-text-primary hover:text-neon-purple transition-colors"
                >
                  {siteData.artist.email}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 mb-12 group cursor-default">
              <div className="w-10 h-10 flex items-center justify-center border border-neon-cyan/20 group-hover:border-neon-cyan/50 transition-all duration-300">
                <MapPin size={16} className="text-neon-cyan" />
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.15em] text-text-secondary block mb-1">
                  所在地
                </span>
                <span className="font-mono text-sm text-text-primary">
                  广州
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5">
              {siteData.socialLinks.map((social) => {
                const IconComponent = iconMap[social.icon] || Code;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center border border-neon-purple/15 text-text-secondary
                      hover:border-neon-purple/50 hover:text-neon-purple hover:glow-border-purple
                      transition-all duration-300"
                    title={social.platform}
                  >
                    <IconComponent size={16} />
                  </a>
                );
              })}
            </div>

            {/* Decorative element */}
            <div className="mt-12 flex items-center gap-4">
              <div className="h-px w-16 bg-neon-cyan/30" />
              <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_6px_#00F0FF]" />
              <div className="h-px w-8 bg-neon-cyan/20" />
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="corner-decoration p-8 lg:p-10 bg-noir-card/40 backdrop-blur-sm border border-neon-purple/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] text-text-secondary block mb-2">
                  姓名
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-neon-purple/20 px-0 py-3 font-mono text-sm text-text-primary
                    placeholder:text-text-secondary/40 focus:outline-none focus:border-neon-purple
                    transition-colors duration-300"
                  placeholder="你的名字"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] text-text-secondary block mb-2">
                  邮箱
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-neon-purple/20 px-0 py-3 font-mono text-sm text-text-primary
                    placeholder:text-text-secondary/40 focus:outline-none focus:border-neon-purple
                    transition-colors duration-300"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] tracking-[0.2em] text-text-secondary block mb-2">
                  留言
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b border-neon-purple/20 px-0 py-3 font-mono text-sm text-text-primary
                    placeholder:text-text-secondary/40 focus:outline-none focus:border-neon-purple
                    transition-colors duration-300 resize-none"
                  placeholder="聊聊你的想法或项目..."
                />
              </div>

              <button
                type="submit"
                className="group flex items-center gap-3 px-8 py-3 border border-neon-purple/50 text-neon-purple font-mono text-xs tracking-[0.2em]
                  hover:bg-neon-purple/10 hover:border-neon-purple hover:glow-border-purple
                  transition-all duration-300"
              >
                {submitted ? '已发送！' : '发送消息'}
                <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-neon-purple/5 text-center">
          <p className="font-mono text-[10px] tracking-[0.15em] text-text-secondary/50">
            &copy; {new Date().getFullYear()} {siteData.artist.name}. 保留所有权利。
            <span className="mx-2 text-neon-purple/30">|</span>
            用代码与声音构建
          </p>
        </div>
      </div>
    </section>
  );
}
