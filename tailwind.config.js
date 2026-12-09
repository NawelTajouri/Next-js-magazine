/** @type {import('tailwindcss').Config} */

const { theme } = require("./theme");

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: "var(--font-ubuntu)",
        body: "var(--font-poppins)",
      },
      colors: {
        ...theme,
      },
    },
  },
    plugins: [
    require("@tailwindcss/typography"),
  ],
};
