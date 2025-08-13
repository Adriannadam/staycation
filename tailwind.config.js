/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        "brand-blue": "#3252DF",
        "brand-dark-blue": "#152C5B",
        "brand-gray": "#B0B0B0",
        "brand-pink": "#FF498B",
        "brand-teal": "#1ABC9C",
      },
      borderRadius: {
        "extra-large": "150px",
        "special-curve": "80px",
      },
    },
  },
  plugins: [],
};
