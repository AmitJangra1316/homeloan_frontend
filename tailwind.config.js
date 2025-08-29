/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This line ensures Tailwind scans all your React component files
  ],
  theme: {
    extend: {
      fontFamily: {
        // Ensure Inter font is available, or add it via a CDN in index.html
        inter: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
