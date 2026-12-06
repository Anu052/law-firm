/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101C32',
          dark: '#0A1324',
          light: '#1A2C4D',
          muted: '#2A3B5C',
        },
        gold: {
          DEFAULT: '#C6A15B',
          hover: '#B28C45',
          light: '#DFC58D',
          tint: '#F9F5EC',
        },
        surface: {
          DEFAULT: '#F5F6F8',
          alt: '#ECEEF2',
        },
        border: {
          subtle: '#E2E6EE',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(16, 28, 50, 0.14)',
        card: '0 8px 30px -12px rgba(16, 28, 50, 0.08)',
      },
    },
  },
  plugins: [],
};
