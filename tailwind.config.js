/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#082B45',
        secondary: '#145A3A',
        accent: '#F2A900',
        mountain: '#17618C',
        obsidian: '#101820',
        muted: '#687782',
        heading: '#082B45',
        bglite: '#F6F3EA',
        borderlite: '#D9DFE2',
        snow: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
