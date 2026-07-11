/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071425",
          900: "#0b1f36",
          800: "#123152",
        },
        gold: {
          500: "#b99555",
          300: "#d7c19a",
        },
        cream: {
          50: "#fbf7ef",
          100: "#f4eadb",
        },
        charcoal: "#20242b",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
      boxShadow: {
        premium: "0 24px 70px rgba(7, 20, 37, 0.12)",
        soft: "0 16px 50px rgba(7, 20, 37, 0.08)",
      },
    },
  },
  plugins: [],
};
