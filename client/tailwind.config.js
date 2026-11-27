/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Legacy palette (kept for existing subpages)
        black: '#0B1B14',
        gold: '#C9A96A',
        goldDark: '#A8874A',
        goldLight: '#E9DCC8',
        cream: '#F7F4EF',
        creamDark: '#EFEAE0',
        // New luxury palette
        forest: {
          DEFAULT: '#102B23',
          dark: '#0B1E18',
          darker: '#071411',
          light: '#1A4736',
          muted: '#2E6B56',
        },
        champagne: {
          DEFAULT: '#C6A56B',
          light: '#DDCAA8',
          dark: '#A88549',
        },
        ivory: '#F7F3EA',
        beige: {
          DEFAULT: '#E9E0D1',
          dark: '#D9CCBB',
          deep: '#DED3BE',
        },
        white: '#FFFFFF',
        ink: '#102B23',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.2em',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'scroll-dot': 'scrollDot 2.2s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scrollDot: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '70%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}