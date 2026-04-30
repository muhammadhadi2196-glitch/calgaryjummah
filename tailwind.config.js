/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#faf8f4',
        ink: '#0c0c0c',
        charcoal: '#1c1c1e',
        stone: '#6b6560',
        dust: '#a39e98',
        gold: '#c9a84c',
        'gold-light': '#e8d5a3',
        'gold-faint': '#fdf7e8',
        'gold-dark': '#8b6914',
        border: '#ede8e0',
        'border-gold': '#d4b86a',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'sans-serif'],
        arabic: ['Amiri', 'serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
