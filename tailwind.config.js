/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0b0e14",
          900: "#11151d",
          800: "#1a2029",
          700: "#262e3a",
        },
        ember: {
          50: "#fff4ed",
          100: "#ffe6d5",
          400: "#ff9152",
          500: "#f9701c",
          600: "#ea5a0c",
          700: "#c2450a",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at top, rgba(249,112,28,0.12), transparent 60%)",
      },
    },
  },
  plugins: [],
};
