/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f6f3e8',
        gold: '#6b7f4f',
        cocoa: '#4b5d3a',
        mocha: '#7a8f5f',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(79, 52, 39, 0.35)',
      },
    },
  },
  plugins: [],
};
