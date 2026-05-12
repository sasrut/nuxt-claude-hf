import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        blush:       '#f9d5e5',
        petal:       '#f4a8c7',
        'rose-mist': '#e879a0',
        periwinkle:  '#b8c8ee',
        cornflower:  '#8faee0',
        lavender:    '#d4b8ee',
        lilac:       '#c3a0e0',
        cream:       '#fdf8f5',
        ink:         '#4a3060',
        'ink-soft':  '#7a5c96',
      },
      fontFamily: {
        serif:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', 'cursive'],
        body:   ['Lato', 'sans-serif'],
      },
      backgroundImage: {
        'watercolor': `
          radial-gradient(ellipse 80% 60% at 10% 0%,   rgba(249,213,229,0.85) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 90% 10%,  rgba(184,200,238,0.75) 0%, transparent 55%),
          radial-gradient(ellipse 70% 50% at 50% 100%, rgba(212,184,238,0.65) 0%, transparent 65%),
          radial-gradient(ellipse 50% 40% at 80% 60%,  rgba(244,168,199,0.45) 0%, transparent 50%)
        `,
      },
      boxShadow: {
        'glass':     '0 8px 32px rgba(140,80,180,0.08)',
        'dreamy':    '0 12px 40px rgba(200,100,200,0.18)',
        'petal':     '0 6px 24px rgba(232,121,160,0.2)',
      },
      animation: {
        'drift': 'drift1 18s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'shimmer': 'gradient-shift 4s ease infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
