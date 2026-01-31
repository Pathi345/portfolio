/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000", // Pure Black
        surface: "#121212",    // Slightly lighter for cards
        primary: "#ffffff",
        secondary: "#a3a3a3",
        accent: "#3b82f6", 
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        signature: ['Great Vibes', 'cursive'], 
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
