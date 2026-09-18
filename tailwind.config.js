/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#064e3b', // Deep Emerald
        secondary: '#0f766e', // Rich Teal
        accent: '#d97706', // Amber/Gold accent
        obsidian: '#0f172a', // Dark Slate/Obsidian
        muted: '#64748b',
        heading: '#020617',
        bglite: '#f8fafc',
        borderlite: '#e2e8f0',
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
