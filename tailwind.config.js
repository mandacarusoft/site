/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Extraído da logo da MandacaruSoft
        cactus: {
          50: '#eef5f1',
          100: '#d3e6db',
          200: '#a7cdb8',
          300: '#6fac8c',
          400: '#3c8362',
          500: '#1f5c41',
          600: '#123f2c',
          700: '#0b2e22', // verde principal do cacto
          800: '#082419',
          900: '#041a10',
          950: '#020f0a',
        },
        sunset: {
          50: '#fff6ed',
          100: '#ffe9d2',
          200: '#fecda3',
          300: '#fdac6b',
          400: '#fb8438',
          500: '#f7721d', // laranja principal (destaque/CTA)
          600: '#e2530f',
          700: '#bc3c0f',
          800: '#953014',
          900: '#792a14',
        },
        sand: {
          50: '#fdfcfa',
          100: '#f8f5ef',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1240px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        drawLine: {
          '0%': { strokeDashoffset: 400 },
          '100%': { strokeDashoffset: 0 },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out both',
        drawLine: 'drawLine 2.4s ease-out forwards',
      },
    },
  },
  plugins: [],
}
