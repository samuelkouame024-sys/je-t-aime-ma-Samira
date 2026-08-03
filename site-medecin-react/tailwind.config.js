/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          light: '#00b4d8',
          DEFAULT: '#0077b6',
          dark: '#03045e',
        }
      }
    },
  },
  plugins: [],
}
