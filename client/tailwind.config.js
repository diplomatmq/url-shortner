/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#ffd6e8',
          blue: '#d6e9ff',
          purple: '#e8d6ff',
          green: '#d6ffe9',
          yellow: '#fff9d6',
          peach: '#ffe9d6',
        }
      }
    },
  },
  plugins: [],
}
