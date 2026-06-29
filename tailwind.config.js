/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#01AEE7',
          dark: '#0A1A2A',
          navy: '#0E2A3F',
        },
        accent: {
          yellow: '#FFD400',
          teal: '#0FA89C',
        },
      },
      fontFamily: {
        sans: ['Roboto Condensed', 'Arial', 'sans-serif'],
        heading: ['Oswald', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
