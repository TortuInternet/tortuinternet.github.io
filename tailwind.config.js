/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./src/**/*.{html,js}", "./index.html"],
  theme: {
    extend: {
      fontFamily: {
        redHat: ['"Red Hat Display"', "sans-serif"],
        lato: ['"Lato"', "sans-serif"],
      },
      colors: {
        "accent-green": "#1FA83A",
        "sec-green": "#0E3B22",
        "light-green": "#E3F1E4",
        negative: "#040404",
        positive: "#f3f3f3",
      },
    },
  },
  plugins: [require("@tailwindcss/aspect-ratio")],
};
