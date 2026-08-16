/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        readex: ['"Readex Pro"', 'sans-serif'],
      },
      colors: {
        dzgreen: {
          50: '#eefdf5',
          100: '#d7fae6',
          500: '#008751', // Algerian flag green
          600: '#007545',
          700: '#005f37',
          800: '#034c2d',
          900: '#043e26',
        },
        dzred: {
          500: '#D21034', // Algerian flag red
          600: '#B80D2D',
        }
      },
      animation: {
        'pulse-subtle': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
