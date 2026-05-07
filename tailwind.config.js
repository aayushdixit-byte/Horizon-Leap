// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Based on the provided design
        horizonBlack: "#000000",
        horizonBlue: "#1D4ED8", // Primary vibrant blue CTA
        horizonBlueDull: "#373F71", // The muted blue from the gradient shape
      },
      // Optional: Add fonts here if you setup custom ones
    },
  },
  plugins: [],
};
