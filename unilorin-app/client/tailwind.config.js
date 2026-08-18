/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefcf5",
          100: "#d5f7e4",
          200: "#adeecb",
          300: "#75deac",
          400: "#3ec78c",
          500: "#1aab71",
          600: "#0f8a5c",
          700: "#0d6e4c",
          800: "#0d573f",
          900: "#0c4835",
          950: "#052a1f",
        },
        ink: {
          50: "#f5f6f7",
          100: "#e7e9ec",
          200: "#cdd2d9",
          300: "#a6aeba",
          400: "#788396",
          500: "#5b667a",
          600: "#485266",
          700: "#3c4353",
          800: "#2b303b",
          900: "#181b22",
          950: "#0d0f13",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
