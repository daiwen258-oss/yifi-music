import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ['hero', 'about', 'projects', 'contact'];
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-noir/90 backdrop-blur-xl border-b border-neon-purple/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-site mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="hero"
            smooth
            duration={800}
            className="cursor-pointer font-display text-lg font-bold tracking-widest text-text-primary hover:text-neon-purple transition-colors duration-300"
          >
            <span className="text-neon-purple">{'<'}</span>
            Yi Fi
            <span className="text-neon-cyan">{'/>'}</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {siteData.nav.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                smooth
                duration={800}
                offset={-80}
                className={`cursor-pointer font-mono text-xs tracking-[0.2em] transition-all duration-300 relative group ${
                  activeSection === item.target
                    ? 'text-neon-purple glow-purple'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {/* Hover underline effect */}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-neon-purple transition-all duration-300 group-hover:w-full" />
                {/* Active indicator */}
                {activeSection === item.target && (
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-neon-purple shadow-[0_0_4px_#C44FFF]" />
                )}
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="contact"
              smooth
              duration={800}
              className="cursor-pointer px-5 py-2 font-mono text-xs tracking-[0.15em] border border-neon-purple/50 text-neon-purple
                hover:bg-neon-purple/10 hover:border-neon-purple hover:glow-border-purple
                transition-all duration-300"
            >
              联系
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-text-primary p-2"
            aria-label="切换菜单"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-noir/95 backdrop-blur-xl border-b border-neon-purple/10">
          <div className="px-8 py-6 flex flex-col gap-5">
            {siteData.nav.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                smooth
                duration={800}
                offset={-60}
                onClick={() => setMobileOpen(false)}
                className={`font-mono text-sm tracking-[0.15em] transition-colors cursor-pointer ${
                  activeSection === item.target
                    ? 'text-neon-purple'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
