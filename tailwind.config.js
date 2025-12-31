/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        taupe: "var(--color-classic-taupe)",
        black: "var(--color-black)",
        umber: "var(--color-umber)",
        dune: "var(--color-soft-dune)",
        vanilla: "var(--color-vanilla)",
      },
    },
  },
  plugins: [],
};
