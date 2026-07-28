/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F1E3',
        ink: '#2B2438',
        amber: {
          DEFAULT: '#D9A441',
          light: '#E8B559',
        },
        teal: {
          DEFAULT: 'var(--accent, #2F6F6E)',
          light: 'var(--accent-light, #4FA3A0)',
        },
        rose: {
          DEFAULT: '#E4837E',
          light: '#F0918C',
        },
        charcoal: '#3A2E2E',
        dusk: {
          bg: '#1B1523',
          surface: '#241B2F',
          text: '#F3ECDD',
        },
      },
      fontFamily: {
        display: ['"Kanit"', 'sans-serif'],
        body: ['"Sarabun"', 'sans-serif'],
        stamp: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        polaroid: '0 6px 16px rgba(43, 36, 56, 0.18), 0 2px 4px rgba(43, 36, 56, 0.12)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--tilt, 0deg))' },
          '50%': { transform: 'translateY(-10px) rotate(var(--tilt, 0deg))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
