/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1E3D',
          light: '#122A52',
          dark: '#071429',
        },
        royal: {
          DEFAULT: '#1E3A8A',
          light: '#2451B0',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E4C158',
          dark: '#9C7C1B',
        },
        paper: '#F7F5F0',
        ink: '#1B2430',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        ledger: '0 1px 0 rgba(201,162,39,0.35)',
      },
    },
  },
  plugins: [],
}
