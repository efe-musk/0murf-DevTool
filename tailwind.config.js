/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/renderer/index.html",
    "./src/renderer/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Özel 0murF kırmızısını buraya tanımlayabilirsin
        brandRed: '#b71c1c',
      }
    },
  },
  plugins: [],
}