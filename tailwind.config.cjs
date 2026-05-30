module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,css,scss}"],
  theme: {
    extend: {
      border: {
        primary: "1px solid var(--border-primary)",
        secondary: "1px solid var(--border-secondary)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
