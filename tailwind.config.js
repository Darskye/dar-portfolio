/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          900: "#07080c",
          800: "#0b0f16",
          700: "#111723",
          600: "#192032",
        },
        neon: {
          400: "#4ef0b2",
          500: "#2de4c6",
        },
        aqua: {
          400: "#5ee7ff",
          500: "#35c8ff",
        },
        ash: {
          200: "#c7d0da",
          300: "#a9b4c2",
          400: "#8895a6",
        },
      },
      boxShadow: {
        glow: "0 0 25px rgba(78, 231, 191, 0.28)",
        soft: "0 12px 40px rgba(5, 8, 14, 0.65)",
      },
      fontFamily: {
        display: ["Sora", "Space Grotesk", "system-ui", "sans-serif"],
        body: ["Manrope", "Space Grotesk", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
