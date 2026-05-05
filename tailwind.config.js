/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#1E88E5",
          DEFAULT: "#1565C0",
          dark: "#0D47A1",
        },
        secondary: {
          light: "#00E5FF",
          DEFAULT: "#00BCD4",
          dark: "#0097A7",
        },
      }
    },
  },
  plugins: [],
}
