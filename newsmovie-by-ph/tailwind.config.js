/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0A0A0A', 
        'dark-card': '#1a1a1a', 
        'primary': '#E50914', 
        'light-text': '#f3f4f6', 
      },
    },
  },
  plugins: [],
}