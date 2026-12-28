/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: '#3B0613',
        crimson: '#6E0D25',
        rose: { 600: '#a41b38' },
        gold: '#D4AF37',
        cream: '#FDF6EE',
        parchment: '#F6E8D6',
        charcoal: '#3d2b22',
      },
      fontFamily: {
        script: ['Great Vibes', 'Tiro Devanagari Hindi', 'cursive'],
        serif: ['Cormorant Garamond', 'Tiro Devanagari Hindi', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Mukta', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
