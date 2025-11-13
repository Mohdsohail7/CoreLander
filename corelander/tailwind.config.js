/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1a1a",
        accent: "#ff7b00",
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
