/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF7F4',
        'primary-rose': '#C4717A',
        'deep-mauve': '#7B3F52',
        blush: '#F2C4CE',
        'warm-grey': '#9E9189',
        champagne: '#E8D8C0',
        'text-dark': '#1A0F0F',
        'text-medium': '#6B4E4E',
        'card-bg': '#FFFFFF',
        border: '#EDE0D8',
        'gold-detail': '#BFA07A'
      },
      fontFamily: {
        heading: ['"Noto Naskh Arabic"', 'serif'],
        body: ['"Cairo"', 'sans-serif'],
        numbers: ['"Cormorant Garamond"', 'serif'],
        labels: ['"EB Garamond"', 'serif']
      }
    },
  },
  plugins: [],
}
