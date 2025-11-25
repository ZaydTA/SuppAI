import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f1f7ff",
          100: "#e1ecff",
          200: "#bdd7ff",
          300: "#8ab7ff",
          400: "#5291ff",
          500: "#2f6de6",
          600: "#1f51b4",
          700: "#184190",
          800: "#153671",
          900: "#112b58"
        }
      }
    }
  },
  plugins: []
};

export default config;
