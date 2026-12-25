/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "Segoe UI", "sans-serif"],
      },
      colors: {
        ink: "#f7f2ff",
        violet: "#a78bfa",
        coral: "#fb7185",
        midnight: "#100d1c",
      },
      boxShadow: {
        glow: "0 0 70px rgba(167, 139, 250, .19)",
      },
    },
  },
  plugins: [],
};
