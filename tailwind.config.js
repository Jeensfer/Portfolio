/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cyber-bg':      '#0a0a0f',
        'cyber-surface': '#111120',
        'cyber-border':  '#1e1e3a',
        'cyber-blue':    '#00d4ff',
        'cyber-blue-dim':'#0099bb',
        'cyber-purple':  '#a855f7',
        'cyber-green':   '#39ff14',
        'cyber-text':    '#cbd5e1',
        'cyber-muted':   '#475569',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-blue':    'pulseBlue 2s ease-in-out infinite',
        'glitch':        'glitch 3s infinite',
        'blink':         'blink 1s step-end infinite',
        'float':         'float 6s ease-in-out infinite',
        'scan':          'scan 4s linear infinite',
      },
      keyframes: {
        pulseBlue: {
          '0%, 100%': { boxShadow: '0 0 8px #00d4ff44, 0 0 20px #00d4ff22' },
          '50%':      { boxShadow: '0 0 20px #00d4ff88, 0 0 60px #00d4ff44' },
        },
        glitch: {
          '0%, 90%, 100%': { transform: 'translate(0)' },
          '92%':           { transform: 'translate(-2px, 1px)', filter: 'hue-rotate(90deg)' },
          '94%':           { transform: 'translate(2px, -1px)', filter: 'hue-rotate(-90deg)' },
          '96%':           { transform: 'translate(-1px, 0)' },
          '98%':           { transform: 'translate(1px, 0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      backdropBlur: { xs: '2px' },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)',
        'cyber-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #0a0a1a 100%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
