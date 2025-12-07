/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'off-white': '#F3F3F3',
        'jet-black': '#050505',
        'silver': '#E5E5E5',
        'dim-grey': '#888888',
        'charcoal': '#1A1A1A',
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      spacing: {
        '128': '32rem',
      }
    },
  },
  plugins: [],
}
