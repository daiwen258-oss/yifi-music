/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#0A0A0F',
          light: '#111118',
          card: '#16161F',
        },
        neon: {
          purple: '#C44FFF',
          cyan: '#00F0FF',
        },
        text: {
          primary: '#E8E8ED',
          secondary: '#8888A0',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Orbitron"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1700px',
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
        'glow-pulse-cyan': 'glowPulseCyan 2s ease-in-out infinite alternate',
        'scan-line': 'scanLine 8s linear infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-up-delayed': 'slideUp 0.8s ease-out 0.2s forwards',
      },
      keyframes: {
        glowPulse: {
          '0%': { textShadow: '0 0 7px #C44FFF, 0 0 20px rgba(196,79,255,0.5), 0 0 40px rgba(196,79,255,0.2)' },
          '100%': { textShadow: '0 0 3px #C44FFF, 0 0 10px rgba(196,79,255,0.3), 0 0 20px rgba(196,79,255,0.1)' },
        },
        glowPulseCyan: {
          '0%': { textShadow: '0 0 7px #00F0FF, 0 0 20px rgba(0,240,255,0.5), 0 0 40px rgba(0,240,255,0.2)' },
          '100%': { textShadow: '0 0 3px #00F0FF, 0 0 10px rgba(0,240,255,0.3), 0 0 20px rgba(0,240,255,0.1)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
