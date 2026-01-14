/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1a1a",
        softGray: "#f7f7f7",
      },
      letterSpacing: {
        wide: "0.2em",
      },
    },
  },
  plugins: [],
};
