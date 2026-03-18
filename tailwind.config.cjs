/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B0E14",
          900: "#0F1522",
          800: "#172033",
          200: "#D9E2F2"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.22)"
      },
    },
  },
  plugins: [],
};

