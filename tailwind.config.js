/** @type {import('tailwindcss').Config} */
export default {
  // Enable dark mode by toggling the 'dark' class on the <html> element
  darkMode: 'class',

  // Tell Tailwind where to look for class names (prevents unused CSS in production)
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],

  theme: {
    extend: {
      // Custom font family using Inter from Google Fonts
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      // Custom colours for a cohesive studio palette
      colors: {
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },

      // Smooth scroll animation timing
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },

  plugins: [],
}
